import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ArrowRight, Check, X, RotateCcw } from 'lucide-react'
import { CERT, MODULES, TRACKS, type Module } from './curriculum'
import techImg from './assets/photos/tech.webp'

const STORE = 'gs-csa-progress-v1'
type Progress = Record<string, Record<number, number>> // moduleId -> questionIndex -> chosen option

function loadProgress(): Progress {
  try { return JSON.parse(localStorage.getItem(STORE) || '{}') } catch { return {} }
}
function saveProgress(p: Progress) {
  try { localStorage.setItem(STORE, JSON.stringify(p)) } catch { /* storage unavailable: progress lives for this visit only */ }
}

const Label = ({ children }: { children: ReactNode }) => (
  <p className="text-micro font-medium uppercase tracking-[0.22em] text-fog-mute">{children}</p>
)

function enrol() {
  window.dispatchEvent(new CustomEvent('gs:service', { detail: 'GS-CSA Certification' }))
}

/* ---------- intro band ---------- */
function CertHero() {
  const stats = [['12 modules', 'Social & H&S topics'], ['24 practice Qs', 'With explanations'], ['Certificate', 'On your results']]
  return (
    <div className="grain relative isolate overflow-hidden">
      <img src={techImg} alt="An inspector in a hard hat checks large steel pipes on a factory floor" loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center]" />
      <div className="scrim-heavy absolute inset-0 -z-10" />
      <div className="mx-auto flex max-w-[1520px] flex-col gap-10 px-6 pb-14 pt-44 md:px-14 lg:flex-row lg:items-end lg:justify-between lg:pt-64">
        <div className="reveal max-w-[640px]">
          <Label>Certification programme</Label>
          <h2 className="mt-5 text-[38px] font-normal leading-[1.05] tracking-[-0.021em] sm:text-display">{CERT.title}</h2>
          <p className="mt-4 text-body text-fog-dim">{CERT.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <a href="#enquiry" onClick={enrol} className="inline-flex h-8 items-center rounded-full bg-pill px-[17px] text-nav font-medium text-pill-ink transition hover:bg-fog">Enrol for {CERT.name}</a>
            <a href={import.meta.env.VITE_ACADEMY_URL || 'learn.html'} className="text-nav text-fog/85 transition hover:text-white">Study in GS Academy</a>
            <a href="#modules" className="text-nav text-fog/60 transition hover:text-white">Preview modules</a>
          </div>
        </div>
        <ul className="reveal flex items-stretch gap-6 text-center">
          {stats.map(([a, b], i) => (
            <li key={a} className="contents">
              {i > 0 && <span className="vrule" aria-hidden />}
              <div className="py-[3px]"><span className="block text-micro font-semibold">{a}</span><span className="mt-3 block text-micro text-fog-dim">{b}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ---------- practice question ---------- */
function PracticeQ({ m, qi, chosen, onChoose }: { m: Module; qi: number; chosen?: number; onChoose: (o: number) => void }) {
  const q = m.practice[qi]
  const done = chosen !== undefined
  const right = chosen === q.answer
  return (
    <div className="border-t border-line pt-6">
      <p className="text-micro text-fog-mute">Question {qi + 1} of {m.practice.length}</p>
      <p className="mt-2 text-[17px] leading-snug tracking-[-0.01em]">{q.q}</p>
      <div className="mt-4 grid gap-2">
        {q.options.map((o, oi) => {
          const isAns = oi === q.answer
          const isPick = oi === chosen
          const tone = !done ? 'border-line hover:border-fog/40 hover:bg-white/[0.03]'
            : isAns ? 'border-emerald-400/50 bg-emerald-400/[0.08]'
            : isPick ? 'border-rose-400/50 bg-rose-400/[0.08]' : 'border-line opacity-60'
          return (
            <button key={o} disabled={done} onClick={() => onChoose(oi)}
              className={`flex items-center justify-between gap-4 rounded-[6px] border px-4 py-3 text-left text-[14px] transition ${tone}`}>
              <span><span className="mr-3 text-fog-mute">{String.fromCharCode(65 + oi)}</span>{o}</span>
              {done && isAns && <Check className="h-4 w-4 shrink-0 text-emerald-300" />}
              {done && isPick && !isAns && <X className="h-4 w-4 shrink-0 text-rose-300" />}
            </button>
          )
        })}
      </div>
      {done && (
        <p role="status" className="mt-4 text-[14px] leading-relaxed text-fog-dim">
          <span className={`font-semibold ${right ? 'text-emerald-300' : 'text-rose-300'}`}>{right ? 'Correct. ' : 'Not quite. '}</span>{q.why}
        </p>
      )}
    </div>
  )
}

/* ---------- module explorer ---------- */
const TABS = ['Overview', 'What to verify', 'Evidence', 'Red flags', 'Practice'] as const
type Tab = typeof TABS[number]

function Explorer() {
  const [activeId, setActiveId] = useState(MODULES[0].id)
  const [tab, setTab] = useState<Tab>('Overview')
  const [progress, setProgress] = useState<Progress>({})
  useEffect(() => { setProgress(loadProgress()) }, [])

  const m = MODULES.find((x) => x.id === activeId)!
  const idx = MODULES.indexOf(m)
  const answered = (id: string) => Object.keys(progress[id] || {}).length
  const completed = MODULES.filter((x) => answered(x.id) === x.practice.length).length
  const score = useMemo(() => MODULES.reduce((s, x) => s + x.practice.filter((q, i) => progress[x.id]?.[i] === q.answer).length, 0), [progress])

  const choose = (qi: number, o: number) => {
    const next = { ...progress, [m.id]: { ...(progress[m.id] || {}), [qi]: o } }
    setProgress(next); saveProgress(next)
  }
  const resetModule = () => { const next = { ...progress }; delete next[m.id]; setProgress(next); saveProgress(next) }
  const go = (id: string) => { setActiveId(id); setTab('Overview'); if (window.innerWidth < 1024) document.getElementById('module-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

  const list = (items: string[]) => (
    <ul className="grid gap-3">
      {items.map((it) => <li key={it} className="flex gap-3 text-[15px] leading-relaxed text-fog/85"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-fog-mute" />{it}</li>)}
    </ul>
  )

  return (
    <div id="modules" className="mx-auto max-w-[1520px] px-6 py-24 md:px-14 lg:py-32">
      {/* path */}
      <ol className="reveal grid grid-cols-2 gap-6 md:grid-cols-4">
        {CERT.path.map((p, i) => (
          <li key={p.t}><div className="hrule" /><p className="mt-4 text-micro text-fog-mute">Step {i + 1}</p><p className="mt-1 text-micro font-semibold">{p.t}</p><p className="mt-2 text-[14px] leading-relaxed text-fog-dim">{p.d}</p></li>
        ))}
      </ol>

      <div className="reveal mt-24 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <Label>Study modules</Label>
          <h3 className="mt-5 max-w-[640px] text-[34px] font-normal leading-[1.08] tracking-[-0.021em] sm:text-[44px]">Twelve modules. Exam-ready.</h3>
        </div>
        <div className="flex items-center gap-6 text-center">
          <div><p className="text-micro font-semibold">{completed} / {MODULES.length}</p><p className="mt-2 text-micro text-fog-dim">Modules practised</p></div>
          <span className="vrule self-stretch" aria-hidden />
          <div><p className="text-micro font-semibold">{score} / {MODULES.length * 2}</p><p className="mt-2 text-micro text-fog-dim">Correct answers</p></div>
        </div>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(280px,360px)_1fr] lg:gap-16">
        <nav aria-label="Modules" className="space-y-10">
          {TRACKS.map((t) => (
            <div key={t}>
              <Label>{t}</Label>
              <ul className="mt-3">
                {MODULES.filter((x) => x.track === t).map((x) => {
                  const on = x.id === activeId
                  const done = answered(x.id) === x.practice.length
                  return (
                    <li key={x.id}>
                      <button onClick={() => go(x.id)} aria-current={on}
                        className={`flex w-full items-baseline gap-4 border-b border-line py-3.5 text-left transition ${on ? 'text-fog' : 'text-fog/55 hover:text-fog/90'}`}>
                        <span className="w-6 text-micro text-fog-mute">{String(x.no).padStart(2, '0')}</span>
                        <span className="flex-1 text-[15px] tracking-[-0.01em]">{x.title}</span>
                        {done ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <span className={`h-1.5 w-1.5 rounded-full ${on ? 'bg-glow' : ''}`} />}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        <article id="module-panel" key={m.id} className="scroll-mt-20 rounded-[6px] border border-line bg-ink-2 p-6 sm:p-10 lg:sticky lg:top-[86px] lg:self-start">
          <Label>Module {String(m.no).padStart(2, '0')} · {m.track}</Label>
          <h4 className="mt-4 text-[30px] font-normal leading-[1.08] tracking-[-0.021em] sm:text-[38px]">{m.title}</h4>

          <div role="tablist" className="-mx-1 mt-7 flex gap-1 overflow-x-auto border-b border-line pb-px">
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                className={`relative shrink-0 px-3 pb-3 text-nav transition ${tab === t ? 'text-fog' : 'text-fog-mute hover:text-fog/85'}`}>
                {t}{t === 'Practice' && <span className="ml-1.5 text-fog-mute">{answered(m.id)}/{m.practice.length}</span>}
                {tab === t && <span className="absolute inset-x-3 -bottom-px h-px bg-fog" />}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="mt-8 min-h-[320px]">
            {tab === 'Overview' && (
              <div>
                <p className="text-[17px] leading-relaxed text-fog/90">{m.summary}</p>
                <p className="mt-8 text-micro text-fog-mute">Key references</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {m.refs.map((r) => <li key={r} className="rounded-full border border-line px-3 py-1.5 text-micro text-fog/80">{r}</li>)}
                </ul>
              </div>
            )}
            {tab === 'What to verify' && list(m.verify)}
            {tab === 'Evidence' && list(m.evidence)}
            {tab === 'Red flags' && list(m.redFlags)}
            {tab === 'Practice' && (
              <div className="space-y-8">
                {m.practice.map((_, qi) => <PracticeQ key={qi} m={m} qi={qi} chosen={progress[m.id]?.[qi]} onChoose={(o) => choose(qi, o)} />)}
                {answered(m.id) > 0 && (
                  <button onClick={resetModule} className="inline-flex items-center gap-2 text-micro text-fog-mute transition hover:text-fog"><RotateCcw className="h-3.5 w-3.5" />Try this module again</button>
                )}
              </div>
            )}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-line pt-6">
            <button disabled={idx === 0} onClick={() => go(MODULES[idx - 1].id)} className="text-nav text-fog-mute transition hover:text-fog disabled:opacity-30">Previous</button>
            {tab !== 'Practice'
              ? <button onClick={() => setTab(TABS[TABS.indexOf(tab) + 1])} className="inline-flex items-center gap-2 text-nav text-fog transition hover:text-white">Next: {TABS[TABS.indexOf(tab) + 1]} <ArrowRight className="h-3.5 w-3.5" /></button>
              : idx < MODULES.length - 1
                ? <button onClick={() => go(MODULES[idx + 1].id)} className="inline-flex items-center gap-2 text-nav text-fog transition hover:text-white">Module {idx + 2}: {MODULES[idx + 1].title} <ArrowRight className="h-3.5 w-3.5" /></button>
                : <a href="#enquiry" onClick={enrol} className="inline-flex h-8 items-center rounded-full bg-pill px-[17px] text-nav font-medium text-pill-ink">Enrol for the {CERT.name} exam</a>}
          </div>
        </article>
      </div>

      <div className="reveal mt-20 grid gap-10 border-t border-line pt-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-[22px] tracking-[-0.015em]">Who it’s for</p>
          <ul className="mt-4 flex flex-wrap gap-2">{CERT.forWho.map((w) => <li key={w} className="rounded-full border border-line px-3 py-1.5 text-micro text-fog/80">{w}</li>)}</ul>
        </div>
        <p className="text-[14px] leading-relaxed text-fog-mute md:pt-1">
          Practice questions are for self-study and are not the certification exam. Legal references reflect India’s Labour Codes (in force from 21 November 2025) and ILO conventions; state rules and buyer codes vary, so always check the requirement that applies to the site you audit.
        </p>
      </div>
    </div>
  )
}

export default function Certification() {
  return (
    <section id="certification" className="border-t border-line">
      <CertHero />
      <Explorer />
    </section>
  )
}
