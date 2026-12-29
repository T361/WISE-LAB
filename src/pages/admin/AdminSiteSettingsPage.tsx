import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  DEFAULT_SETTINGS,
  fetchSiteSettings,
  saveSiteSettings,
  type SiteSettings,
} from '@/lib/siteSettings'

type BoolKey = {
  [K in keyof SiteSettings]: SiteSettings[K] extends boolean ? K : never
}[keyof SiteSettings]

const TOGGLES: { key: BoolKey; url?: keyof SiteSettings; sched?: 'announcement' | 'floating' | 'home' | 'micro' | 'incubation'; label: string; hint: string }[] = [
  { key: 'announcementVisible', sched: 'announcement', url: 'announcementApplyUrl', label: 'Announcement popup', hint: 'Popup shown once per visit on page load.' },
  { key: 'floatingApplyVisible', sched: 'floating', url: 'floatingApplyUrl', label: 'Floating "Apply Now" button', hint: 'Bottom-left button on every public page.' },
  { key: 'homeApplyVisible', sched: 'home', url: 'homeApplyUrl', label: 'Home page "Apply Now"', hint: 'Button in the home page hero banner.' },
  { key: 'microApplyVisible', sched: 'micro', url: 'microApplyUrl', label: 'Micro-Entrepreneurship page "Apply Now"', hint: 'All Apply buttons on that page.' },
  { key: 'incubationApplyVisible', sched: 'incubation', url: 'incubationApplyUrl', label: 'Incubation page "Apply Now"', hint: 'All Apply buttons on that page.' },
]

export function AdminSiteSettingsPage() {
  const [s, setS] = useState<SiteSettings>(DEFAULT_SETTINGS)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)

  useEffect(() => {
    fetchSiteSettings(true).then((v) => {
      setS(v)
      setLoading(false)
    })
  }, [])

  const set = <K extends keyof SiteSettings>(k: K, v: SiteSettings[K]) => setS((p) => ({ ...p, [k]: v }))

  const save = async () => {
    setSaving(true)
    setMsg(null)
    try {
      await saveSiteSettings(s)
      setMsg({ ok: true, text: 'Saved. Changes are live.' })
    } catch (e) {
      setMsg({ ok: false, text: e instanceof Error ? e.message : 'Save failed' })
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="text-plum/60">Loading…</p>

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-plum">Site Settings</h1>
        <p className="mt-1 text-sm text-plum/60">Show or hide announcement and Apply Now buttons, and edit popup text.</p>
      </div>

      <section className="space-y-3 rounded-2xl border border-plum/10 bg-white p-5">
        <h2 className="font-semibold text-plum">Visibility</h2>
        {TOGGLES.map((t) => (
          <div key={t.key} className="border-b border-plum/5 py-3 last:border-0">
            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span>
                <span className="block text-sm font-medium text-plum">{t.label}</span>
                <span className="block text-xs text-plum/60">{t.hint}</span>
              </span>
              <input
                type="checkbox"
                className="h-5 w-5 accent-[#6C1D7A]"
                checked={s[t.key]}
                onChange={(e) => set(t.key, e.target.checked)}
              />
            </label>
            {t.url && (
              <Input
                className="mt-2"
                placeholder={'Link: https://forms.gle/... or /apply/founder (empty = show "applications closed" popup)'}
                value={s[t.url] as string}
                onChange={(e) => set(t.url as 'homeApplyUrl', e.target.value.trim())}
              />
            )}
            {t.sched && (
              <div className="mt-3 grid grid-cols-1 items-end gap-3 md:grid-cols-3">
                <label className="block min-w-0 text-xs font-medium text-plum/70">Show from (PKT)
                  <Input type="datetime-local" className="mt-1 h-11 w-full text-sm" value={s[`${t.sched}StartAt` as keyof SiteSettings] as string}
                    onChange={(e) => set(`${t.sched}StartAt` as 'homeStartAt', e.target.value)} />
                </label>
                <label className="block min-w-0 text-xs font-medium text-plum/70">Hide after (PKT)
                  <Input type="datetime-local" className="mt-1 h-11 w-full text-sm" value={s[`${t.sched}EndAt` as keyof SiteSettings] as string}
                    onChange={(e) => set(`${t.sched}EndAt` as 'homeEndAt', e.target.value)} />
                </label>
                <label className="block min-w-0 text-xs font-medium text-plum/70">After end date
                  <select className="mt-1 h-11 w-full rounded-xl border border-input bg-white px-3 text-sm text-plum"
                    value={s[`${t.sched}AfterEnd` as keyof SiteSettings] as string}
                    onChange={(e) => set(`${t.sched}AfterEnd` as 'homeAfterEnd', e.target.value as 'hide' | 'closed')}>
                    <option value="closed">Closed popup</option>
                    <option value="hide">Hide completely</option>
                  </select>
                </label>
              </div>
            )}
          </div>
        ))}
      </section>

      <section className="space-y-3 rounded-2xl border border-plum/10 bg-white p-5">
        <h2 className="font-semibold text-plum">Announcement popup text</h2>
        <label className="block text-sm text-plum">Title
          <Input value={s.announcementTitle} onChange={(e) => set('announcementTitle', e.target.value)} />
        </label>
        <label className="block text-sm text-plum">Subtitle
          <Input value={s.announcementSubtitle} onChange={(e) => set('announcementSubtitle', e.target.value)} />
        </label>
        <label className="block text-sm text-plum">Urdu message
          <Textarea dir="rtl" rows={3} value={s.announcementUrdu} onChange={(e) => set('announcementUrdu', e.target.value)} />
        </label>
        <label className="block text-sm text-plum">Note (English)
          <Input value={s.announcementNote} onChange={(e) => set('announcementNote', e.target.value)} />
        </label>
        <label className="block text-sm text-plum">Note (Urdu)
          <Input dir="rtl" value={s.announcementNoteUrdu} onChange={(e) => set('announcementNoteUrdu', e.target.value)} />
        </label>
      </section>

      <section className="space-y-3 rounded-2xl border border-plum/10 bg-white p-5">
        <h2 className="font-semibold text-plum">"Applications closed" popup</h2>
        <p className="text-xs text-plum/60">Shown whenever a visible Apply Now button has an empty Link (popup, floating, home, Micro-Entrepreneurship and Incubation).</p>
        <label className="block text-sm text-plum">Title
          <Input value={s.closedTitle} onChange={(e) => set('closedTitle', e.target.value)} />
        </label>
        <label className="block text-sm text-plum">Message (English)
          <Textarea rows={3} value={s.closedMessage} onChange={(e) => set('closedMessage', e.target.value)} />
        </label>
        <label className="block text-sm text-plum">Message (Urdu)
          <Textarea dir="rtl" rows={3} value={s.closedMessageUrdu} onChange={(e) => set('closedMessageUrdu', e.target.value)} />
        </label>
      </section>

      <div className="flex items-center gap-4">
        <Button onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</Button>
        {msg && <span className={msg.ok ? 'text-sm text-green-700' : 'text-sm text-red-600'}>{msg.text}</span>}
      </div>
    </div>
  )
}
