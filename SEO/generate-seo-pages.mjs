#!/usr/bin/env node
/**
 * Build-time prerendering.
 *
 * This is a plain CSR SPA (no SSR framework) — `dist/index.html` ships an
 * empty <div id="root">. That's invisible to anything that fetches a page
 * without executing JS: raw crawlers, and critically ChatGPT/Perplexity/
 * Claude's web-fetch tools, which don't run JS at all.
 *
 * This script boots each public route in headless Chromium against the
 * already-built `dist/`, waits for real content to render (including the
 * blog list/detail pages' async Supabase fetch), and writes the fully
 * rendered HTML to `dist/<route>/index.html`. The page's own <script> tags
 * are still in that captured HTML, so real users get the same static
 * content on first paint and then React hydrates on top of it exactly as
 * before — nothing about the live app changes, this only changes what a
 * non-JS fetch of the URL returns.
 *
 * /admin/* is deliberately never in the route list — it's an authenticated
 * portal and must never be prerendered or crawlable (also blocked in
 * robots.txt).
 */
import { chromium } from 'playwright'
import { preview } from 'vite'
import { mkdirSync, writeFileSync, readFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const DIST = join(ROOT, 'dist')

const STATIC_ROUTES = [
  '/',
  '/vision',
  '/mission',
  '/incubation',
  '/micro-entrepreneurship',
  '/startups',
  '/our-partners',
  '/behind-the-wings',
  '/become-a-mentor',
  '/connect',
  '/events',
  '/blog',
  '/faqs',
]

function getSupabaseConfig() {
  const envPath = join(ROOT, '.env')
  let url, key
  try {
    const env = readFileSync(envPath, 'utf-8')
    url = env.match(/^VITE_SUPABASE_URL=(.*)$/m)?.[1]?.trim()
    key = env.match(/^VITE_SUPABASE_ANON_KEY=(.*)$/m)?.[1]?.trim()
  } catch {
    // .env not present (e.g. CI) — fall through to env vars below
  }
  return {
    url: url || process.env.VITE_SUPABASE_URL,
    key: key || process.env.VITE_SUPABASE_ANON_KEY,
  }
}

/** Returns published posts as { slug, updatedAt } so both the prerender
 *  route list and the sitemap's <lastmod> can use real data. */
async function getPublishedBlogPosts() {
  const { url, key } = getSupabaseConfig()
  if (!url || !key) {
    console.warn('[prerender] No Supabase config found — skipping blog post routes.')
    return []
  }

  try {
    const res = await fetch(
      `${url}/rest/v1/blog_posts?select=slug,published_at,updated_at&status=eq.published`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } }
    )
    if (!res.ok) {
      console.warn(`[prerender] Blog post fetch failed (${res.status}) — skipping blog post routes.`)
      return []
    }
    const rows = await res.json()
    return rows.map((r) => ({
      slug: r.slug,
      updatedAt: r.updated_at || r.published_at || new Date().toISOString(),
    }))
  } catch (err) {
    console.warn('[prerender] Blog post fetch errored — skipping blog post routes.', err.message)
    return []
  }
}

function routeToOutputPath(route) {
  if (route === '/') return join(DIST, 'index.html')
  return join(DIST, route.replace(/^\//, ''), 'index.html')
}

const SITE_URL = 'https://wiselab.org.pk'
const STATIC_SITEMAP_ENTRIES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/incubation', changefreq: 'monthly', priority: '0.9' },
  { path: '/micro-entrepreneurship', changefreq: 'monthly', priority: '0.9' },
  { path: '/startups', changefreq: 'monthly', priority: '0.9' },
  { path: '/our-partners', changefreq: 'monthly', priority: '0.8' },
  { path: '/behind-the-wings', changefreq: 'monthly', priority: '0.8' },
  { path: '/become-a-mentor', changefreq: 'monthly', priority: '0.8' },
  { path: '/connect', changefreq: 'monthly', priority: '0.7' },
  { path: '/events', changefreq: 'weekly', priority: '0.8' },
  { path: '/blog', changefreq: 'weekly', priority: '0.8' },
  { path: '/vision', changefreq: 'monthly', priority: '0.6' },
  { path: '/mission', changefreq: 'monthly', priority: '0.6' },
  { path: '/faqs', changefreq: 'monthly', priority: '0.7' },
]

/** Regenerates dist/sitemap.xml with real published blog post URLs and
 *  lastmod dates. public/sitemap.xml (the static baseline, used for local
 *  dev/preview) is untouched — only the deployed dist/ copy is enriched. */
function writeSitemap(blogPosts) {
  const today = new Date().toISOString().slice(0, 10)
  const entries = [
    ...STATIC_SITEMAP_ENTRIES.map(
      (e) => `  <url>\n    <loc>${SITE_URL}${e.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    ),
    ...blogPosts.flatMap((p) => [
      `  <url>\n    <loc>${SITE_URL}/events/${p.slug}</loc>\n    <lastmod>${p.updatedAt.slice(0, 10)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`,
      `  <url>\n    <loc>${SITE_URL}/blog/${p.slug}</loc>\n    <lastmod>${p.updatedAt.slice(0, 10)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`,
      `  <url>\n    <loc>${SITE_URL}/happenings/${p.slug}</loc>\n    <lastmod>${p.updatedAt.slice(0, 10)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`,
    ]),
  ]
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`
  writeFileSync(join(DIST, 'sitemap.xml'), xml)
  console.log(`[prerender] ✓ sitemap.xml (${entries.length} URLs, including ${blogPosts.length} blog post(s))`)
}

async function main() {
  const blogPosts = await getPublishedBlogPosts()
  const blogRoutes = blogPosts.flatMap((p) => [
    `/events/${p.slug}`,
    `/blog/${p.slug}`,
    `/happenings/${p.slug}`,
  ])
  const routes = [...STATIC_ROUTES, ...blogRoutes]

  writeSitemap(blogPosts)

  console.log(`[prerender] Serving dist/ and prerendering ${routes.length} route(s)...`)

  const server = await preview({ root: ROOT, preview: { port: 4173, strictPort: false } })
  const actualPort = server.config.preview.port
  const base = `http://localhost:${actualPort}`

  const browser = await chromium.launch()
  const page = await browser.newPage()

  // Prevent dynamic admin-controlled Apply Now buttons & Announcement popups
  // from being baked into static prerendered HTML (otherwise hidden buttons
  // flash briefly before React boots and fetches live settings from Supabase).
  await page.addInitScript(() => {
    window.__WISE_PRERENDER__ = true
  })

  // Skip downloading external images/media/fonts and analytics during HTML
  // snapshot capture — <img> tags stay in the HTML, while large external
  // gallery photos (e.g. on blog posts) won't stall networkidle for 30s.
  await page.route('**/*', (route) => {
    const req = route.request()
    const url = req.url()
    if (url.includes('googletagmanager.com') || url.includes('google-analytics.com')) {
      return route.abort()
    }
    const type = req.resourceType()
    if (!url.startsWith(base) && (type === 'image' || type === 'media' || type === 'font')) {
      return route.abort()
    }
    return route.continue()
  })

  let ok = 0
  for (const route of routes) {
    try {
      await page.goto(`${base}${route}`, { waitUntil: 'networkidle', timeout: 30_000 })
      // Small settle buffer for anything that updates just after networkidle
      // (e.g. a state update following the last fetch resolving).
      await page.waitForTimeout(300)
      let html = await page.evaluate(() => '<!doctype html>\n' + document.documentElement.outerHTML)

      // Lazy-loaded route chunks (React.lazy/dynamic import) resolve against
      // the page's actual origin at capture time, so the captured DOM has
      // this local preview server's absolute origin baked into their script
      // tags. Strip it back to root-relative so the snapshot works on
      // whatever domain actually serves it (or on any port when testing).
      html = html.split(base).join('')

      const outPath = routeToOutputPath(route)
      mkdirSync(dirname(outPath), { recursive: true })
      writeFileSync(outPath, html)
      ok++
      console.log(`[prerender] ✓ ${route}`)
    } catch (err) {
      console.error(`[prerender] ✗ ${route} — ${err.message}`)
    }
  }

  await browser.close()
  await server.close()

  console.log(`[prerender] Done: ${ok}/${routes.length} routes prerendered.`)
  if (ok < routes.length) {
    // Don't fail the whole build over a prerender miss — the SPA fallback
    // still works for any route that didn't get a static snapshot.
    console.warn('[prerender] Some routes were not prerendered; they will still work as a client-rendered fallback.')
  }
}

main().catch((err) => {
  console.error('[prerender] Fatal error:', err)
  // Non-zero here would fail the whole deploy over a prerender problem —
  // prefer shipping the working CSR build over blocking the deploy.
  process.exit(0)
})
