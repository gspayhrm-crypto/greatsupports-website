import { useEffect, useState, type ReactNode } from 'react'
import { useBlobUrl } from './store'
import heroImg from '../assets/photos/hero.webp'
import socialImg from '../assets/photos/social.webp'
import techImg from '../assets/photos/tech.webp'
import qualityImg from '../assets/photos/quality.webp'
import foodImg from '../assets/photos/food.webp'
import teamImg from '../assets/photos/team.webp'
import floorImg from '../assets/photos/floor.webp'

export const PHOTOS: Record<string, string> = { hero: heroImg, social: socialImg, tech: techImg, quality: qualityImg, food: foodImg, team: teamImg, floor: floorImg }

/* ---------- hash router: #course--id, #learn--course--lesson, #studio, #studio--id ---------- */
export type Route =
  | { name: 'home' } | { name: 'course'; id: string } | { name: 'learn'; id: string; lesson?: string }
  | { name: 'studio' } | { name: 'edit'; id: string }
const parse = (h: string): Route => {
  const [a, b, c] = h.replace(/^#/, '').split('--')
  if (a === 'course' && b) return { name: 'course', id: b }
  if (a === 'learn' && b) return { name: 'learn', id: b, lesson: c }
  if (a === 'studio' && b) return { name: 'edit', id: b }
  if (a === 'studio') return { name: 'studio' }
  return { name: 'home' }
}
export const href = (r: Route) =>
  r.name === 'home' ? '#home' : r.name === 'course' ? `#course--${r.id}` : r.name === 'learn' ? `#learn--${r.id}${r.lesson ? `--${r.lesson}` : ''}`
  : r.name === 'studio' ? '#studio' : `#studio--${r.id}`
export function useRoute() {
  const [route, setRoute] = useState<Route>(() => parse(location.hash))
  useEffect(() => {
    const on = () => { setRoute(parse(location.hash)); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
export const go = (r: Route) => { location.hash = href(r) }

/* ---------- primitives ---------- */
export const Label = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <p className={`text-micro font-medium uppercase tracking-[0.22em] text-fog-mute ${className}`}>{children}</p>
)

export function Btn({ children, onClick, href: h, kind = 'pill', type = 'button', disabled, className = '' }: {
  children: ReactNode; onClick?: () => void; href?: string; kind?: 'pill' | 'ghost' | 'line' | 'danger'; type?: 'button' | 'submit'; disabled?: boolean; className?: string
}) {
  const cls = {
    pill: 'h-9 rounded-full bg-pill px-[18px] font-medium text-pill-ink hover:bg-fog',
    line: 'h-9 rounded-full border border-line px-[18px] text-fog hover:border-fog/40 hover:bg-white/[0.04]',
    ghost: 'h-9 px-2 text-fog/80 hover:text-white',
    danger: 'h-9 rounded-full border border-rose-400/30 px-[18px] text-rose-200 hover:bg-rose-400/10',
  }[kind]
  const all = `inline-flex items-center justify-center gap-2 whitespace-nowrap text-nav transition disabled:pointer-events-none disabled:opacity-40 ${cls} ${className}`
  return h ? <a href={h} onClick={onClick} className={all}>{children}</a> : <button type={type} onClick={onClick} disabled={disabled} className={all}>{children}</button>
}

export function Bar({ value, className = '' }: { value: number; className?: string }) {
  return (
    <div className={`h-[3px] w-full overflow-hidden rounded-full bg-white/10 ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-fog transition-[width] duration-700" style={{ width: `${value}%` }} />
    </div>
  )
}

/** Course cover: built-in photo key or an uploaded image ("blob:<id>"). */
export function Cover({ cover, className = '', children }: { cover: string; className?: string; children?: ReactNode }) {
  const blobUrl = useBlobUrl(cover.startsWith('blob:') ? cover.slice(5) : undefined)
  const src = cover.startsWith('blob:') ? blobUrl : PHOTOS[cover] ?? PHOTOS.tech
  return (
    <div className={`grain relative isolate overflow-hidden bg-ink-3 ${className}`}>
      {src && <img src={src} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover" />}
      <div className="scrim absolute inset-0 -z-10" />
      {children}
    </div>
  )
}

export const fmtMin = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? `${m % 60} min` : ''}`.trim() : `${m} min`)
export const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
export const fmtSize = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`)

/* ---------- markdown-lite: ## headings, - bullets, **bold**, paragraphs. Escapes all HTML. ---------- */
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
const inline = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-fog">$1</strong>')
export function Markdown({ text }: { text: string }) {
  const html: string[] = []
  let list: string[] = []
  const flush = () => { if (list.length) { html.push(`<ul class="my-4 grid gap-2.5">${list.map((l) => `<li class="flex gap-3"><span class="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-fog-mute"></span><span>${inline(l)}</span></li>`).join('')}</ul>`); list = [] } }
  for (const raw of text.split('\n')) {
    const l = raw.trimEnd()
    if (/^[-*] /.test(l)) { list.push(l.slice(2)); continue }
    flush()
    if (l.startsWith('### ')) html.push(`<h4 class="mt-7 text-[17px] text-fog">${inline(l.slice(4))}</h4>`)
    else if (l.startsWith('## ')) html.push(`<h3 class="mt-8 first:mt-0 text-[22px] tracking-[-0.015em] text-fog">${inline(l.slice(3))}</h3>`)
    else if (l.startsWith('# ')) html.push(`<h2 class="mt-8 first:mt-0 text-[28px] tracking-[-0.02em] text-fog">${inline(l.slice(2))}</h2>`)
    else if (l.trim()) html.push(`<p class="my-3">${inline(l)}</p>`)
  }
  flush()
  return <div className="text-[15.5px] leading-[1.75] text-fog/85" dangerouslySetInnerHTML={{ __html: html.join('') }} />
}

export const field = 'w-full rounded-[6px] border border-line bg-ink-3 px-3.5 py-2.5 text-[14px] text-fog outline-none transition placeholder:text-fog-mute focus:border-fog/50'
