import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, Search, X } from 'lucide-react'
import { CONTACT, STRENGTHS, SUPPORTS, TRAINING, STANDARDS, type Group } from './data'
import Certification from './Certification'
import heroImg from './assets/photos/hero.webp'
import heroSm from './assets/photos/hero-sm.webp'
import socialImg from './assets/photos/social.webp'
import techImg from './assets/photos/tech.webp'
import qualityImg from './assets/photos/quality.webp'
import foodImg from './assets/photos/food.webp'
import teamImg from './assets/photos/team.webp'
import floorImg from './assets/photos/floor.webp'

// which photograph backs each support area
const PHOTO: Record<string, string> = {
  social: socialImg, legal: floorImg, hs: socialImg, env: techImg, ctpat: techImg, food: foodImg,
  tech: teamImg, product: qualityImg, qi: qualityImg, ms: teamImg, lean: teamImg, kbsg: floorImg, hr: floorImg,
}

const ACADEMY_URL = import.meta.env.VITE_ACADEMY_URL || 'learn.html'
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || ''

const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#supports', label: 'Supports', caret: true },
  { href: '#training', label: 'Training' },
  { href: '#certification', label: 'Certification' },
  { href: ACADEMY_URL, label: 'Academy' },
  { href: '#enquiry', label: 'Contact' },
]

/* ---------- primitives ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
}

const Wordmark = () => (
  <a href="#top" aria-label="Great Supports home" className="whitespace-nowrap text-[15px] font-light uppercase leading-none tracking-[0.28em] text-fog sm:text-[18px] sm:tracking-[0.38em] lg:tracking-[0.24em] xl:tracking-[0.38em]">Great&nbsp;Supports</a>
)

function Pill({ href, children, onClick, size = 'md' }: { href: string; children: ReactNode; onClick?: () => void; size?: 'sm' | 'md' }) {
  return (
    <a href={href} onClick={onClick}
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-pill font-medium text-pill-ink transition hover:bg-fog ${size === 'sm' ? 'h-8 px-[17px] text-nav' : 'h-10 px-5 text-[14px]'}`}>
      {children}
    </a>
  )
}

function Ghost({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href}
      className="group inline-flex items-center gap-1.5 text-nav text-fog transition hover:text-white">
      <span className="border-b border-fog/30 pb-1 transition group-hover:border-fog">{children}</span>
      <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

const Label = ({ children }: { children: ReactNode }) => (
  <p className="text-micro font-medium uppercase tracking-[0.22em] text-fog-mute">{children}</p>
)

/* ---------- header ---------- */
function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <>
      <header className={`sticky top-0 z-50 h-[62px] transition-colors duration-500 ${solid ? 'bg-ink/90 backdrop-blur-md' : 'bg-ink'}`}>
        <div className="mx-auto flex h-full max-w-[1520px] items-center justify-between gap-6 xl:grid xl:grid-cols-[1fr_auto_1fr] px-6 md:px-14">
          <Wordmark />
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="flex items-center gap-1 text-nav text-fog/90 transition hover:text-white">
                {n.label}{n.caret && <ChevronDown className="h-3 w-3 opacity-60" />}
              </a>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-7">
            <a href={CONTACT.phoneHref} className="hidden whitespace-nowrap text-nav text-fog/90 transition hover:text-white xl:inline">{CONTACT.phone}</a>
            <span className="hidden sm:inline-flex"><Pill href="#enquiry" size="sm">Request an audit</Pill></span>
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="-mr-2 p-2 text-fog lg:hidden"><Menu className="h-5 w-5" strokeWidth={1.5} /></button>
          </div>
        </div>
      </header>

      <div aria-hidden={!open} className={`fixed inset-0 z-[60] bg-ink transition-opacity duration-300 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <div className="flex h-[62px] items-center justify-between px-6">
          <Wordmark />
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="-mr-2 p-2"><X className="h-5 w-5" strokeWidth={1.5} /></button>
        </div>
        <nav className="mt-8 px-6">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-line py-5 text-[28px] font-normal tracking-[-0.02em]">
              {n.label}<ArrowRight className="h-5 w-5 opacity-50" strokeWidth={1.5} />
            </a>
          ))}
        </nav>
        <div className="absolute inset-x-6 bottom-8 space-y-4">
          <a href="#enquiry" onClick={() => setOpen(false)} className="flex h-12 items-center justify-center rounded-full bg-pill font-medium text-pill-ink">Request an audit</a>
          <p className="text-center text-nav text-fog-dim">{CONTACT.phone} · {CONTACT.email}</p>
        </div>
      </div>
    </>
  )
}

/* ---------- hero (Aeonwell composition) ---------- */
function Hero() {
  const stats = [
    ['13 areas', 'Compliance to quality'],
    ['40 hours', 'Lead-auditor training'],
    ['Onsite', 'Reports for your buyers'],
  ]
  return (
    <section id="top" className="grain relative isolate flex min-h-[calc(100svh-62px)] items-end overflow-hidden">
      <img src={heroImg} srcSet={`${heroSm} 960w, ${heroImg} 1672w`} sizes="100vw" alt="An auditor and a site supervisor in a hard hat review inspection findings on a factory floor"
        fetchPriority="high" decoding="async" className="photo-in absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center]" />
      <div className="scrim absolute inset-0 -z-10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-gradient-to-t from-ink/90 via-ink/55 to-transparent lg:hidden" />
      <div className="mx-auto flex w-full max-w-[1520px] flex-col gap-10 px-6 pb-10 pt-40 md:px-14 md:pb-[58px] lg:flex-row lg:items-end lg:justify-between">
        <div className="fade-up max-w-[592px]">
          <h1 className="text-[35px] font-normal leading-[1.05] tracking-[-0.021em] sm:text-display">Audit-ready, all year</h1>
          <p className="mt-4 text-body text-fog-dim">
            In one site visit, we check the labour, legal, safety and quality points your buyers will audit, then help you close every gap we find.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <Pill href="#enquiry" size="sm">Request an audit</Pill>
            <a href="#supports" className="text-nav text-fog/85 transition hover:text-white">See all 13 areas</a>
          </div>
        </div>
        <ul className="fade-up flex items-stretch gap-6 text-center">
          {stats.map(([a, b], i) => (
            <li key={a} className="contents">
              {i > 0 && <span className="vrule" aria-hidden />}
              <div className="py-[3px]">
                <span className="block text-micro font-semibold text-fog">{a}</span>
                <span className="mt-3 block text-micro text-fog-dim">{b}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- standards strip ---------- */
function Standards() {
  return (
    <section aria-label="Standards" className="border-y border-line">
      <div className="mx-auto flex max-w-[1520px] flex-wrap items-center gap-x-10 gap-y-3 px-6 py-6 md:px-14">
        <Label>Standards we audit against</Label>
        {STANDARDS.map((s) => <span key={s} className="text-nav text-fog/70">{s}</span>)}
      </div>
    </section>
  )
}

/* ---------- services ---------- */
function Services() {
  const items = [
    { n: '01', t: 'Independent assessment', d: 'Onsite audits by independent specialists, with a clear, evidence-based report submitted to you and your buyers.' },
    { n: '02', t: 'Sustain supports', d: 'We stay after the audit with resources and training that close gaps and keep your site compliant season after season.' },
    { n: '03', t: 'On-site & off-site training', d: 'Structured training, evaluation and certification for your teams, at your facility or ours in Chennai.' },
  ]
  return (
    <section id="services" className="mx-auto max-w-[1520px] px-6 py-28 md:px-14 lg:py-40">
      <div className="reveal grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h2 className="max-w-[640px] text-[34px] font-normal leading-[1.08] tracking-[-0.021em] sm:text-[44px]">Assess, sustain, train. One partner for the whole cycle.</h2>
        <p className="max-w-[460px] text-body text-fog-dim lg:justify-self-end">To be ethical in person and business. Accurate delivery, quality and speed, backed by long experience in auditing and inspection.</p>
      </div>
      <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-10">
        {items.map((it, i) => (
          <article key={it.n} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
            <div className="hrule" />
            <p className="mt-6 text-micro text-fog-mute">{it.n}</p>
            <h3 className="mt-8 text-[22px] font-normal tracking-[-0.015em]">{it.t}</h3>
            <p className="mt-3 text-body text-fog-dim">{it.d}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- supports explorer ---------- */
let pendingService = ''
const preselect = (v: string) => { pendingService = v; window.dispatchEvent(new CustomEvent('gs:service', { detail: v })) }

function Supports() {
  const [active, setActive] = useState(SUPPORTS[0].id)
  const [q, setQ] = useState('')
  const groups: Group[] = ['Compliance', 'Quality & Operations', 'People & Growth']
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return s ? SUPPORTS.filter((x) => `${x.title} ${x.short} ${x.items.join(' ')}`.toLowerCase().includes(s)) : SUPPORTS
  }, [q])
  const cur = SUPPORTS.find((s) => s.id === active)!

  return (
    <section id="supports" className="border-t border-line bg-ink-2">
      <div className="mx-auto max-w-[1520px] px-6 py-28 md:px-14 lg:py-36">
        <div className="reveal flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Label>Our supports</Label>
            <h2 className="mt-5 max-w-[640px] text-[34px] font-normal leading-[1.08] tracking-[-0.021em] sm:text-[44px]">Thirteen areas. Every checkpoint, listed.</h2>
          </div>
          <label className="relative block w-full md:w-[320px]">
            <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-fog-mute" strokeWidth={1.5} />
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search support areas" placeholder="Search: fire safety, AQL, HACCP"
              className="w-full border-b border-line bg-transparent py-3 pl-7 text-nav text-fog outline-none transition placeholder:text-fog-mute focus:border-fog/60" />
          </label>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(280px,380px)_1fr] lg:gap-16">
          <div className="space-y-10">
            {groups.map((g) => {
              const items = list.filter((s) => s.group === g)
              if (!items.length) return null
              return (
                <div key={g}>
                  <Label>{g}</Label>
                  <ul className="mt-3" role="tablist" aria-label={g}>
                    {items.map((s) => {
                      const on = s.id === active
                      return (
                        <li key={s.id}>
                          <button role="tab" aria-selected={on} onClick={() => setActive(s.id)}
                            className={`group flex w-full items-baseline justify-between gap-4 border-b border-line py-3.5 text-left transition ${on ? 'text-fog' : 'text-fog/55 hover:text-fog/90'}`}>
                            <span className="text-[15px] tracking-[-0.01em]">{s.title}</span>
                            <span className="flex shrink-0 items-center gap-2 text-micro text-fog-mute">
                              {s.items.length}
                              <span className={`h-1.5 w-1.5 rounded-full transition ${on ? 'bg-glow' : 'bg-transparent'}`} />
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )
            })}
            {!list.length && <p className="text-body text-fog-dim">Nothing matches “{q}”. Try “safety” or “ISO”.</p>}
          </div>

          <div key={cur.id} role="tabpanel" className="grain relative isolate min-h-[560px] overflow-hidden rounded-[6px] lg:sticky lg:top-[86px] lg:self-start">
            <img src={PHOTO[cur.id]} alt="" loading="lazy" decoding="async" className="photo-in absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="scrim-heavy absolute inset-0 -z-10" />
            <div className="flex h-full min-h-[560px] flex-col justify-end p-7 sm:p-10">
              <Label>{cur.group} · {cur.short}</Label>
              <h3 className="mt-4 text-[32px] font-normal leading-[1.06] tracking-[-0.021em] sm:text-[40px]">{cur.title}</h3>
              <p className="mt-3 max-w-[520px] text-body text-fog-dim">{cur.lead}</p>
              {cur.extra && (
                <dl className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
                  {cur.extra.map((e) => (
                    <div key={e.label}><dt className="text-micro text-fog-mute">{e.label}</dt><dd className="mt-1 text-micro font-semibold text-fog">{e.value}</dd></div>
                  ))}
                </dl>
              )}
              <div className="hrule mt-8" />
              <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {cur.items.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[14px] text-fog/85">
                    <Check className="mt-[3px] h-3.5 w-3.5 shrink-0 text-fog-mute" strokeWidth={2} />{it}
                  </li>
                ))}
              </ul>
              <div className="mt-9"><Pill href="#enquiry" size="sm" onClick={() => preselect(cur.title)}>Enquire about this audit</Pill></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- photo band: values ---------- */
function Values() {
  const steps = ['Enquire', 'Assess onsite', 'Report', 'Sustain & certify']
  return (
    <section className="grain relative isolate overflow-hidden">
      <img src={floorImg} alt="Garment workers at sewing stations on a factory floor in India" loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="scrim-heavy absolute inset-0 -z-10" />
      <div className="mx-auto max-w-[1520px] px-6 pb-16 pt-48 md:px-14 lg:pt-72">
        <blockquote className="reveal max-w-[820px] text-[34px] font-normal leading-[1.08] tracking-[-0.021em] sm:text-display">
          “To be ethical in person and business.”
        </blockquote>
        <p className="reveal mt-5 max-w-[560px] text-body text-fog-dim">Every audit we run is built on that line: what we observe is what we report.</p>
        <ol className="reveal mt-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s}><div className="hrule" /><p className="mt-4 text-micro text-fog-mute">Step {i + 1}</p><p className="mt-1 text-micro font-semibold">{s}</p></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Strengths() {
  return (
    <section className="mx-auto max-w-[1520px] px-6 py-28 md:px-14 lg:py-36">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
        <div className="reveal">
          <Label>Why Great Supports</Label>
          <h2 className="mt-5 max-w-[460px] text-[34px] font-normal leading-[1.08] tracking-[-0.021em] sm:text-[44px]">Built on integrity, delivered with speed.</h2>
        </div>
        <dl className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {STRENGTHS.map((s, i) => (
            <div key={s.title} className="reveal" style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <div className="hrule" />
              <dt className="mt-5 text-[17px] tracking-[-0.01em]">{s.title}</dt>
              <dd className="mt-2 text-[14px] leading-relaxed text-fog-dim">{s.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------- training ---------- */
function Training() {
  return (
    <section id="training" className="border-t border-line bg-ink-2">
      <div className="mx-auto grid max-w-[1520px] lg:grid-cols-2">
        <div className="grain relative isolate min-h-[420px] overflow-hidden lg:min-h-full">
          <img src={teamImg} alt="Auditors reviewing findings on a laptop on a production floor" loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_center]" />
          <div className="scrim absolute inset-0 -z-10" />
          <dl className="absolute inset-x-6 bottom-8 flex gap-6 text-center md:inset-x-14 md:bottom-12">
            {TRAINING.facts.map((f, i) => (
              <div key={f.l} className="contents">
                {i > 0 && <span className="vrule" aria-hidden />}
                <div><dd className="text-micro font-semibold">{f.k} {f.u}</dd><dt className="mt-3 text-micro text-fog-dim">{f.l}</dt></div>
              </div>
            ))}
          </dl>
        </div>
        <div className="px-6 py-24 md:px-14 lg:py-32">
          <div className="reveal">
            <Label>Training programme · {TRAINING.subtitle}</Label>
            <h2 className="mt-5 text-[34px] font-normal leading-[1.08] tracking-[-0.021em] sm:text-[44px]">{TRAINING.title}</h2>
            <p className="mt-5 max-w-[560px] text-body text-fog-dim">{TRAINING.intro}</p>
          </div>
          <ol className="reveal mt-12">
            {TRAINING.modules.map((m, i) => (
              <li key={m} className="flex gap-6 border-b border-line py-4 text-[15px]"><span className="w-6 text-micro leading-[22px] text-fog-mute">{String(i + 1).padStart(2, '0')}</span>{m}</li>
            ))}
          </ol>
          <p className="reveal mt-8 text-[14px] leading-relaxed text-fog-dim">Includes: {TRAINING.includes.join(' · ')}.</p>
          <div className="reveal mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Pill href="#enquiry" size="sm" onClick={() => preselect('SCS Lead Auditor Training')}>Register interest</Pill>
            <p className="text-micro text-fog-dim">Coordinator <span className="text-fog">{TRAINING.coordinator.name}</span> · {TRAINING.coordinator.phones.join(' · ')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- sector photo strip ---------- */
function Sectors() {
  const s = [
    { img: socialImg, t: 'Apparel & textiles', d: 'Social, legal and H&S compliance' },
    { img: qualityImg, t: 'Electronics & components', d: 'Product safety & AQL inspection' },
    { img: foodImg, t: 'Food processing', d: 'HACCP, BRC & ISO 22000' },
    { img: techImg, t: 'Heavy industry', d: 'Technical audits, ISO 14000, C-TPAT' },
  ]
  return (
    <section className="mx-auto max-w-[1520px] px-6 py-28 md:px-14 lg:py-36">
      <div className="reveal mb-10 flex items-end justify-between gap-6">
        <h2 className="text-[26px] font-normal tracking-[-0.02em] sm:text-[32px]">Where we work</h2>
        <Ghost href="#supports">All support areas</Ghost>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {s.map((x, i) => (
          <a key={x.t} href="#supports" className="reveal grain group relative isolate block aspect-[4/5] overflow-hidden rounded-[6px]" style={{ transitionDelay: `${i * 80}ms` }}>
            <img src={x.img} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-[1.6s] ease-out group-hover:scale-[1.05]" />
            <div className="scrim absolute inset-0 -z-10" />
            <div className="absolute inset-x-5 bottom-5">
              <p className="text-micro font-semibold">{x.t}</p>
              <p className="mt-1.5 text-micro text-fog-dim">{x.d}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

/* ---------- enquiry ---------- */
function Enquiry() {
  const [service, setService] = useState(pendingService)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'mail'>('idle')
  useEffect(() => {
    const on = (e: Event) => setService((e as CustomEvent<string>).detail)
    window.addEventListener('gs:service', on)
    return () => window.removeEventListener('gs:service', on)
  }, [])
  // Where an enquiry goes, in order:
  // 1. VITE_WEB3FORMS_KEY set: Web3Forms emails it to the address that key belongs to.
  // 2. Built on Netlify: Netlify Forms (static twin in index.html).
  // 3. Otherwise: open the visitor's own email app with the enquiry filled in, so nothing is lost silently.
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    if (data['bot-field']) return
    if (!WEB3FORMS_KEY && !__NETLIFY__) {
      const body = [['Name', data.name], ['Company', data.company], ['Email', data.email], ['Phone', data.phone], ['Service', data.service || 'General enquiry']]
        .map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${data.message}`
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Website enquiry: ${data.name}`)}&body=${encodeURIComponent(body)}`
      setStatus('mail')
      return
    }
    setStatus('sending')
    try {
      const res = WEB3FORMS_KEY
        ? await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: WEB3FORMS_KEY, subject: `Website enquiry: ${data.name}`, from_name: 'Great Supports website', replyto: data.email,
              name: data.name, company: data.company, email: data.email, phone: data.phone, service: data.service || 'General enquiry', message: data.message,
            }),
          })
        : await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(data).toString(),
          })
      if (!res.ok) throw new Error(String(res.status))
      form.reset(); setService(''); setStatus('sent')
    } catch {
      setStatus('error')
    }
  }
  const field = 'w-full border-b border-line bg-transparent py-3 text-[15px] text-fog outline-none transition placeholder:text-fog-mute focus:border-fog/70'
  const lab = 'block text-micro text-fog-mute'

  return (
    <section id="enquiry" className="relative isolate overflow-hidden border-t border-line bg-ink-2">
      <div id="contact" className="mx-auto grid max-w-[1520px] gap-16 px-6 py-28 md:px-14 lg:grid-cols-[1fr_1.3fr] lg:py-36">
        <div className="reveal">
          <Label>Enquiry & contact</Label>
          <h2 className="mt-5 text-[34px] font-normal leading-[1.08] tracking-[-0.021em] sm:text-[44px]">Let’s get your site audit-ready.</h2>
          <p className="mt-5 max-w-[420px] text-body text-fog-dim">Tell us your site, your buyer and the standard. We’ll come back with scope, timing and the right specialist.</p>
          <dl className="mt-14 space-y-7">
            {[
              ['Call', CONTACT.phone, CONTACT.phoneHref],
              ['Email', CONTACT.email, `mailto:${CONTACT.email}`],
              ['Visit', CONTACT.address.join(' '), CONTACT.mapsHref],
            ].map(([k, v, h]) => (
              <div key={k}>
                <dt className="text-micro text-fog-mute">{k}</dt>
                <dd className="mt-1.5"><a href={h} {...(k === 'Visit' ? { target: '_blank', rel: 'noopener' } : {})} className="text-[15px] text-fog transition hover:text-white">{v}</a></dd>
              </div>
            ))}
          </dl>
        </div>

        <form name="contact" method="POST" action="/" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit} className="reveal">
          <input type="hidden" name="form-name" value="contact" />
          <p hidden><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
          {status === 'sent' ? (
            <div className="flex min-h-[420px] flex-col justify-center">
              <p className="text-[32px] font-normal tracking-[-0.021em]">Thank you. Your enquiry is in.</p>
              <p className="mt-3 max-w-[440px] text-body text-fog-dim">Our team will get back to you shortly. For anything urgent, call <span className="text-fog">{CONTACT.phone}</span>.</p>
              <button type="button" onClick={() => setStatus('idle')} className="mt-8 w-fit text-nav text-fog underline decoration-fog/30 underline-offset-4">Send another enquiry</button>
            </div>
          ) : (
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              <label><span className={lab}>Full name *</span><input required name="name" autoComplete="name" className={field} placeholder="Your name" /></label>
              <label><span className={lab}>Company</span><input name="company" autoComplete="organization" className={field} placeholder="Factory or brand" /></label>
              <label><span className={lab}>Email *</span><input required type="email" name="email" autoComplete="email" className={field} placeholder="you@company.com" /></label>
              <label><span className={lab}>Phone *</span><input required type="tel" name="phone" autoComplete="tel" className={field} placeholder="+91" /></label>
              <label className="sm:col-span-2"><span className={lab}>Service</span>
                <select name="service" value={service} onChange={(e) => setService(e.target.value)} className={`${field} appearance-none bg-ink-2`}>
                  <option value="">General enquiry</option>
                  <option>GS-CSA Certification</option>
                  <option>SCS Lead Auditor Training</option>
                  {SUPPORTS.map((s) => <option key={s.id}>{s.title}</option>)}
                </select>
              </label>
              <label className="sm:col-span-2"><span className={lab}>Message *</span><textarea required name="message" rows={4} className={`${field} resize-none`} placeholder="Site location, buyer or standard, preferred dates" /></label>
              <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p role="status" className={`text-micro ${status === 'error' ? 'text-glow' : 'text-fog-mute'}`}>
                  {status === 'error' ? <>Couldn’t send just now. Please email <span className="text-fog">{CONTACT.email}</span> or call <span className="text-fog">{CONTACT.phone}</span>.</> : status === 'mail' ? <>Your email app should open with the enquiry filled in. Press send there, or write to <span className="text-fog">{CONTACT.email}</span>.</> : 'We reply to every enquiry personally.'}
                </p>
                <button disabled={status === 'sending'} className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-pill px-6 text-[14px] font-medium text-pill-ink transition hover:bg-fog disabled:opacity-60">{status === 'sending' ? 'Sending…' : <>Send enquiry <ArrowRight className="h-4 w-4" /></>}</button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1520px] px-6 py-16 md:px-14">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-6 max-w-[300px] text-[14px] leading-relaxed text-fog-dim">Social compliance audits, sustain support and lead-auditor training from Chennai.</p>
          </div>
          {[
            ['Compliance', SUPPORTS.filter((s) => s.group === 'Compliance').map((s) => [s.title, '#supports'])],
            ['Quality & growth', SUPPORTS.filter((s) => s.group !== 'Compliance').slice(0, 6).map((s) => [s.title, '#supports'])],
            ['Company', [['Services', '#services'], ['Supports', '#supports'], ['Training', '#training'], ['GS-CSA Certification', '#certification'], ['Enquiry', '#enquiry']]],
          ].map(([h, links]) => (
            <div key={h as string}>
              <p className="text-micro text-fog-mute">{h as string}</p>
              <ul className="mt-5 space-y-3">
                {(links as string[][]).map(([t, href]) => <li key={t}><a href={href} className="text-[14px] text-fog/80 transition hover:text-white">{t}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 text-micro text-fog-mute sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Great Supports · {CONTACT.address.slice(0, 2).join(' ')}</p>
          <p>#MadeInIndia</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <a href="#services" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-pill focus:px-4 focus:py-2 focus:text-pill-ink">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Standards />
        <Services />
        <Supports />
        <Values />
        <Strengths />
        <Training />
        <Certification />
        <Sectors />
        <Enquiry />
      </main>
      <Footer />
    </>
  )
}
