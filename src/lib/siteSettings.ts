import { useEffect, useState } from 'react'
import { getSupabase } from '@/lib/supabase'

export interface SiteSettings {
  /** Announcement popup shown to visitors. */
  announcementVisible: boolean
  announcementTitle: string
  announcementSubtitle: string
  announcementUrdu: string
  announcementNote: string
  announcementNoteUrdu: string
  /** Apply Now buttons. */
  floatingApplyVisible: boolean
  homeApplyVisible: boolean
  microApplyVisible: boolean
  incubationApplyVisible: boolean
  /** Where each Apply button goes: full URL (Google Form etc.) or an internal path like /apply/founder. */
  announcementApplyUrl: string
  floatingApplyUrl: string
  homeApplyUrl: string
  microApplyUrl: string
  /** Empty = open the 'applications closed' dialog. */
  incubationApplyUrl: string
  /** Generic "applications closed" dialog text. */
  closedTitle: string
  closedMessage: string
  closedMessageUrdu: string
  /** Optional schedule per item, in Pakistan time (YYYY-MM-DDTHH:mm). Empty = no limit. */
  announcementStartAt: string
  announcementEndAt: string
  announcementAfterEnd: 'hide' | 'closed'
  floatingStartAt: string
  floatingEndAt: string
  floatingAfterEnd: 'hide' | 'closed'
  homeStartAt: string
  homeEndAt: string
  homeAfterEnd: 'hide' | 'closed'
  microStartAt: string
  microEndAt: string
  microAfterEnd: 'hide' | 'closed'
  incubationStartAt: string
  incubationEndAt: string
  incubationAfterEnd: 'hide' | 'closed'
}

export const DEFAULT_SETTINGS: SiteSettings = {
  announcementVisible: true,
  announcementTitle: 'Micro-Entrepreneurship Bootcamp',
  announcementSubtitle: 'A free one-month training programe for women-led businesses.',
  announcementUrdu:
    'خواتین کے زیرِ انتظام چھوٹے اور گھریلو کاروبار کے لیے وائز لیب کا ایک ماہ کا مفت تربیتی پروگرام۔ ابھی اپلائی کریں!',
  announcementNote: 'You can also visit any Mobilink Bank branch for help',
  announcementNoteUrdu: 'آپ مدد کے لیے موبی لنک بینک کی کسی بھی برانچ میں بھی جا سکتی ہیں۔',
  floatingApplyVisible: true,
  homeApplyVisible: true,
  microApplyVisible: true,
  incubationApplyVisible: true,
  announcementApplyUrl: 'https://redmarker.io/apply',
  floatingApplyUrl: 'https://redmarker.io/apply',
  homeApplyUrl: 'https://redmarker.io/apply',
  microApplyUrl: 'https://redmarker.io/apply',
  incubationApplyUrl: '',
  closedTitle: 'Applications Are Currently Closed',
  closedMessage:
    'Applications for this cycle are currently closed. Please keep visiting our website or follow our social platforms for updates on upcoming cohorts and announcements.',
  closedMessageUrdu:
    'درخواستیں فی الحال بند ہیں۔ آنے والے بیچز اور نئی اپڈیٹس کے لیے ہماری ویب سائٹ یا سوشل میڈیا پلیٹ فارمز وزٹ کرتے رہیں۔',
  announcementStartAt: '',
  announcementEndAt: '',
  announcementAfterEnd: 'closed',
  floatingStartAt: '',
  floatingEndAt: '',
  floatingAfterEnd: 'closed',
  homeStartAt: '',
  homeEndAt: '',
  homeAfterEnd: 'closed',
  microStartAt: '',
  microEndAt: '',
  microAfterEnd: 'closed',
  incubationStartAt: '',
  incubationEndAt: '',
  incubationAfterEnd: 'closed',
}

const KEY = 'main'

/** True while SEO/generate-seo-pages.mjs is capturing static HTML snapshots. */
function isPrerendering(): boolean {
  return typeof window !== 'undefined' && Boolean((window as unknown as { __WISE_PRERENDER__?: boolean }).__WISE_PRERENDER__)
}

/** serverTime - deviceTime, in ms. 0 until measured (or if the call fails). */
let clockOffset = 0
async function syncClock() {
  const supabase = getSupabase()
  if (!supabase) return
  try {
    const t0 = Date.now()
    const { data, error } = await supabase.rpc('server_time')
    const t1 = Date.now()
    if (error || !data) return
    clockOffset = new Date(data as string).getTime() - (t0 + t1) / 2
  } catch {
    /* keep device clock */
  }
}
let cache: SiteSettings | null = null
let inflight: Promise<SiteSettings> | null = null
const listeners = new Set<(s: SiteSettings) => void>()

export async function fetchSiteSettings(force = false): Promise<SiteSettings> {
  if (isPrerendering()) return DEFAULT_SETTINGS
  if (cache && !force) return cache
  if (inflight && !force) return inflight
  const run = (async () => {
    const supabase = getSupabase()
    let result = DEFAULT_SETTINGS
    if (supabase) {
      const [settingsRes] = await Promise.all([
        supabase.from('site_settings').select('value').eq('key', KEY).maybeSingle(),
        syncClock(),
      ])
      if (settingsRes.data?.value) {
        result = { ...DEFAULT_SETTINGS, ...(settingsRes.data.value as Partial<SiteSettings>) }
      }
    }
    cache = result
    listeners.forEach((l) => l(result))
    return result
  })()
  inflight = run
  run.finally(() => {
    if (inflight === run) inflight = null
  })
  return run
}

export async function saveSiteSettings(next: SiteSettings): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase
    .from('site_settings')
    .upsert({ key: KEY, value: next, updated_at: new Date().toISOString() })
  if (error) throw new Error(error.message)
  cache = next
  listeners.forEach((l) => l(next))
}

/** Settings plus whether live values have loaded from the server yet. */
export function useSiteState(): { settings: SiteSettings; ready: boolean } {
  const [state, setState] = useState<SiteSettings | null>(cache)
  useEffect(() => {
    listeners.add(setState)
    fetchSiteSettings().then(setState)
    return () => {
      listeners.delete(setState)
    }
  }, [])
  return { settings: state ?? DEFAULT_SETTINGS, ready: state !== null }
}

export function useSiteSettings(): SiteSettings {
  return useSiteState().settings
}

/** href/target/rel for a configurable link: external URLs open in a new tab, internal paths in the same tab. */
export function linkProps(url: string) {
  const external = /^https?:\/\//i.test(url)
  return external ? { href: url, target: '_blank', rel: 'noopener noreferrer' } : { href: url }
}

export type ApplyItemKey = 'announcement' | 'floating' | 'home' | 'micro' | 'incubation'

const toMs = (s: string) => (s ? new Date(`${s}:00+05:00`).getTime() : NaN)

/**
 * Effective state of one admin-controlled item, honouring its on/off toggle and
 * optional PKT schedule. Stays hidden until live settings load so hidden buttons
 * never flash. `url` is '' when the "applications closed" popup should be used.
 */
export function useApplyItem(key: ApplyItemKey): { visible: boolean; url: string } {
  const { settings: s, ready } = useSiteState()
  const [now, setNow] = useState(() => Date.now() + clockOffset)
  // Re-measure whenever settings (and the synced clock) arrive.
  useEffect(() => {
    setNow(Date.now() + clockOffset)
  }, [s])
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now() + clockOffset), 30_000)
    return () => clearInterval(id)
  }, [])
  if (isPrerendering()) return { visible: false, url: '' }
  const all = s as unknown as Record<string, string | boolean>
  const enabled = all[`${key}${key === 'announcement' ? 'Visible' : 'ApplyVisible'}`] as boolean
  const url = (all[`${key}ApplyUrl`] as string) ?? ''
  const start = toMs(all[`${key}StartAt`] as string)
  const end = toMs(all[`${key}EndAt`] as string)
  if (!ready || !enabled) return { visible: false, url }
  if (!Number.isNaN(start) && now < start) return { visible: false, url }
  if (!Number.isNaN(end) && now >= end) {
    return all[`${key}AfterEnd`] === 'hide' ? { visible: false, url } : { visible: true, url: '' }
  }
  return { visible: true, url }
}