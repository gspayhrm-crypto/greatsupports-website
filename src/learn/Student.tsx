import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Clock, Download, FileText, ListChecks, PlayCircle, PlayIcon, Trash2, X } from 'lucide-react'
import { allLessons, courseMinutes, db, pct, uid, useBlobUrl, useStore, type Course, type Lesson, type QuizQ } from './store'
import { Bar, Btn, Cover, Label, Markdown, field, fmtMin, fmtSize, fmtTime, href } from './ui'

const typeIcon = { video: PlayCircle, notes: FileText, quiz: ListChecks }

/* ================= Home: my learning + catalog ================= */
export function Home() {
  const { courses, progress } = useStore()
  const pub = courses.filter((c) => c.published)
  const started = pub.filter((c) => progress[c.id]?.last)
  const resume = started[0]
  return (
    <>
      <Cover cover={resume?.cover ?? 'hero'} className="min-h-[440px]">
        <div className="mx-auto flex min-h-[440px] max-w-[1520px] flex-col justify-end gap-8 px-6 pb-12 md:px-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <Label>{resume ? 'Continue learning' : 'GS Academy'}</Label>
            <h1 className="mt-4 text-[36px] font-normal leading-[1.05] tracking-[-0.021em] sm:text-display">{resume ? resume.title : 'Learn to audit. Get certified.'}</h1>
            <p className="mt-4 text-body text-fog-dim">{resume ? `You’re ${pct(resume, progress[resume.id])}% through. Pick up where you left off.` : 'Video lectures, notes and practice quizzes from Great Supports’ auditors, built for the GS-CSA certification.'}</p>
            <div className="mt-6 flex gap-4">
              {resume ? <Btn href={href({ name: 'learn', id: resume.id, lesson: progress[resume.id]?.last })}>Resume course <ArrowRight className="h-4 w-4" /></Btn>
                : pub[0] && <Btn href={href({ name: 'course', id: pub[0].id })}>Start {pub[0].title.split(':')[0]}</Btn>}
              <Btn kind="ghost" href="#catalog">Browse courses</Btn>
            </div>
          </div>
          {resume && <div className="w-full max-w-[320px]"><Bar value={pct(resume, progress[resume.id])} /><p className="mt-3 text-micro text-fog-dim">{allLessons(resume).filter((l) => progress[resume.id]?.completed[l.id]).length} of {allLessons(resume).length} lessons complete</p></div>}
        </div>
      </Cover>

      <section id="catalog" className="mx-auto max-w-[1520px] px-6 py-20 md:px-14">
        <div className="flex items-end justify-between gap-6">
          <div><Label>Catalog</Label><h2 className="mt-4 text-[30px] font-normal tracking-[-0.02em] sm:text-[38px]">Courses</h2></div>
          <p className="text-micro text-fog-mute">{pub.length} published</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pub.map((c) => <CourseCard key={c.id} c={c} />)}
          {!pub.length && <p className="text-body text-fog-dim">No published courses yet. Open the Studio to create one.</p>}
        </div>
      </section>
    </>
  )
}

function CourseCard({ c }: { c: Course }) {
  const { progress } = useStore()
  const p = pct(c, progress[c.id])
  return (
    <a href={href({ name: 'course', id: c.id })} className="group block overflow-hidden rounded-[6px] border border-line bg-ink-2 transition hover:border-fog/25">
      <Cover cover={c.cover} className="aspect-[16/9]">
        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-2.5 py-1 text-micro text-fog backdrop-blur">{c.category}</span>
      </Cover>
      <div className="p-5">
        <h3 className="text-[18px] leading-snug tracking-[-0.01em] group-hover:text-white">{c.title}</h3>
        <p className="mt-2 line-clamp-2 text-[14px] text-fog-dim">{c.subtitle}</p>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-micro text-fog-mute">
          <span>{c.level}</span><span>{allLessons(c).length} lessons</span><span>{fmtMin(courseMinutes(c))}</span>
        </p>
        {progress[c.id]?.last && <div className="mt-4"><Bar value={p} /><p className="mt-2 text-micro text-fog-dim">{p}% complete</p></div>}
      </div>
    </a>
  )
}

/* ================= Course landing ================= */
export function CoursePage({ id }: { id: string }) {
  const { courses, progress } = useStore()
  const c = courses.find((x) => x.id === id)
  const [open, setOpen] = useState<Record<string, boolean>>({})
  if (!c) return <NotFound />
  const p = progress[c.id]
  const lessons = allLessons(c)
  const first = p?.last ?? lessons[0]?.id
  return (
    <>
      <Cover cover={c.cover} className="min-h-[480px]">
        <div className="mx-auto flex min-h-[480px] max-w-[1520px] flex-col justify-end gap-8 px-6 pb-12 md:px-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <a href="#home" className="inline-flex items-center gap-1.5 text-micro text-fog-dim hover:text-fog"><ArrowLeft className="h-3.5 w-3.5" />All courses</a>
            <Label className="mt-6">{c.category} · {c.level}</Label>
            <h1 className="mt-4 text-[34px] font-normal leading-[1.05] tracking-[-0.021em] sm:text-[52px]">{c.title}</h1>
            <p className="mt-4 text-body text-fog-dim">{c.subtitle}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              {lessons.length ? <Btn href={href({ name: 'learn', id: c.id, lesson: first })}>{p?.last ? 'Continue learning' : 'Start course'} <ArrowRight className="h-4 w-4" /></Btn> : <span className="text-micro text-fog-dim">Lessons coming soon</span>}
              {p?.last && <span className="text-micro text-fog-dim">{pct(c, p)}% complete</span>}
            </div>
          </div>
          <ul className="flex items-stretch gap-6 text-center">
            {[[`${c.sections.length}`, 'Modules'], [`${lessons.length}`, 'Lessons'], [fmtMin(courseMinutes(c)), 'Total']].map(([a, b], i) => (
              <li key={b} className="contents">{i > 0 && <span className="vrule" />}<div><span className="block text-micro font-semibold">{a}</span><span className="mt-3 block text-micro text-fog-dim">{b}</span></div></li>
            ))}
          </ul>
        </div>
      </Cover>

      <div className="mx-auto grid max-w-[1520px] gap-16 px-6 py-20 md:px-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Label>What you’ll learn</Label>
          <ul className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {c.outcomes.map((o) => <li key={o} className="flex gap-3 text-[15px] leading-relaxed text-fog/85"><Check className="mt-1 h-4 w-4 shrink-0 text-fog-mute" />{o}</li>)}
          </ul>

          <div className="mt-16 flex items-end justify-between">
            <div><Label>Curriculum</Label><p className="mt-3 text-micro text-fog-dim">{c.sections.length} modules · {lessons.length} lessons · {fmtMin(courseMinutes(c))}</p></div>
            <button onClick={() => setOpen(Object.fromEntries(c.sections.map((s) => [s.id, !Object.values(open).some(Boolean)])))} className="text-micro text-fog-dim hover:text-fog">
              {Object.values(open).some(Boolean) ? 'Collapse all' : 'Expand all'}
            </button>
          </div>
          <div className="mt-5 border-t border-line">
            {c.sections.map((s) => (
              <div key={s.id} className="border-b border-line">
                <button onClick={() => setOpen((o) => ({ ...o, [s.id]: !o[s.id] }))} className="flex w-full items-center justify-between gap-4 py-4 text-left" aria-expanded={!!open[s.id]}>
                  <span className="text-[15px] tracking-[-0.01em]">{s.title}</span>
                  <span className="flex items-center gap-3 text-micro text-fog-mute">{s.lessons.length} lessons<ChevronDown className={`h-4 w-4 transition ${open[s.id] ? 'rotate-180' : ''}`} /></span>
                </button>
                {open[s.id] && (
                  <ul className="pb-4">
                    {s.lessons.map((l) => {
                      const I = typeIcon[l.type]
                      return (
                        <li key={l.id} className="flex items-center gap-3 py-2 pl-1 text-[14px] text-fog/75">
                          <I className="h-4 w-4 shrink-0 text-fog-mute" />
                          {l.preview ? <a href={href({ name: 'learn', id: c.id, lesson: l.id })} className="flex-1 underline decoration-fog/30 underline-offset-4 hover:text-fog">{l.title}</a> : <span className="flex-1">{l.title}</span>}
                          {l.preview && <span className="text-micro text-fog-dim">Preview</span>}
                          <span className="text-micro text-fog-mute">{l.minutes} min</span>
                        </li>
                      )
                    })}
                    {!s.lessons.length && <li className="py-2 text-[14px] text-fog-mute">Lessons coming soon</li>}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
          <div><Label>About this course</Label><p className="mt-5 text-body text-fog-dim">{c.description}</p></div>
          <div><Label>Instructor</Label><p className="mt-4 text-[17px]">{c.instructor}</p><p className="mt-1 text-micro text-fog-dim">Great Supports, Chennai</p></div>
          <div className="rounded-[6px] border border-line p-6">
            <p className="text-[17px] tracking-[-0.01em]">Ready for the exam?</p>
            <p className="mt-2 text-[14px] leading-relaxed text-fog-dim">Finish every module and practice quiz, then book your certification exam with Great Supports.</p>
            <a href={`${import.meta.env.VITE_MAIN_URL || './'}#enquiry`} className="mt-4 inline-block text-nav text-fog underline decoration-fog/30 underline-offset-4">Enquire about the exam</a>
          </div>
        </aside>
      </div>
    </>
  )
}

/* ================= Player ================= */
const PTABS = ['Lecture notes', 'Resources', 'My notes'] as const

export function Player({ id, lessonId }: { id: string; lessonId?: string }) {
  const { courses, progress, updateProgress } = useStore()
  const c = courses.find((x) => x.id === id)
  const lessons = useMemo(() => (c ? allLessons(c) : []), [c])
  const lesson = lessons.find((l) => l.id === lessonId) ?? lessons[0]
  const [tab, setTab] = useState<typeof PTABS[number]>('Lecture notes')
  const [sideOpen, setSideOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => { if (c && lesson) updateProgress(c.id, (p) => ({ ...p, last: lesson.id })) }, [c?.id, lesson?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setTab(lesson?.type === 'video' ? 'Lecture notes' : 'Resources') }, [lesson?.id, lesson?.type])
  if (!c || !lesson) return <NotFound />

  const p = progress[c.id]
  const i = lessons.indexOf(lesson)
  const prev = lessons[i - 1], next = lessons[i + 1]
  const done = !!p?.completed[lesson.id]
  const setDone = (v: boolean) => updateProgress(c.id, (pp) => { const completed = { ...pp.completed }; if (v) completed[lesson.id] = true; else delete completed[lesson.id]; return { ...pp, completed } })
  const sectionOf = c.sections.find((s) => s.lessons.includes(lesson))!

  return (
    <div className="mx-auto grid max-w-[1720px] lg:grid-cols-[1fr_380px]">
      <div className="min-w-0 border-line lg:border-r">
        {/* stage */}
        {lesson.type === 'video' && <VideoStage lesson={lesson} videoRef={videoRef} onEnded={() => setDone(true)} />}
        {lesson.type === 'notes' && (
          <div className="border-b border-line bg-ink-2 px-6 py-12 md:px-14"><div className="mx-auto max-w-[760px]"><Label>Reading · {lesson.minutes} min</Label><h1 className="mt-4 text-[30px] font-normal tracking-[-0.021em] sm:text-[40px]">{lesson.title}</h1><div className="mt-8"><Markdown text={lesson.notes || '_No notes yet._'} /></div></div></div>
        )}
        {lesson.type === 'quiz' && <QuizStage lesson={lesson} courseId={c.id} onAllAnswered={() => setDone(true)} />}

        {/* lesson bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5 md:px-10">
          <div className="min-w-0">
            <p className="truncate text-micro text-fog-mute">{sectionOf.title}</p>
            <h2 className="mt-1 truncate text-[20px] tracking-[-0.015em]">{lesson.title}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Btn kind="line" onClick={() => setDone(!done)}>{done ? <><Check className="h-4 w-4 text-emerald-300" />Completed</> : 'Mark as complete'}</Btn>
            {prev && <Btn kind="ghost" href={href({ name: 'learn', id: c.id, lesson: prev.id })}><ArrowLeft className="h-4 w-4" />Previous</Btn>}
            {next ? <Btn href={href({ name: 'learn', id: c.id, lesson: next.id })} onClick={() => setDone(true)}>Next lesson <ArrowRight className="h-4 w-4" /></Btn>
              : <Btn href={href({ name: 'course', id: c.id })} onClick={() => setDone(true)}>Finish course</Btn>}
          </div>
        </div>

        {/* tabs */}
        <div className="px-6 md:px-10">
          <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-line">
            {PTABS.filter((t) => !(t === 'Lecture notes' && lesson.type !== 'video')).map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`relative shrink-0 px-3 py-4 text-nav transition ${tab === t ? 'text-fog' : 'text-fog-mute hover:text-fog/85'}`}>
                {t}{t === 'Resources' && lesson.attachments.length > 0 && <span className="ml-1.5 text-fog-mute">{lesson.attachments.length}</span>}
                {tab === t && <span className="absolute inset-x-3 -bottom-px h-px bg-fog" />}
              </button>
            ))}
          </div>
          <div className="max-w-[820px] py-8">
            {(tab === 'Lecture notes' && lesson.type === 'video') && <Markdown text={lesson.notes || 'No lecture notes for this lesson yet.'} />}
            {tab === 'Resources' && <Resources lesson={lesson} />}
            {tab === 'My notes' && <MyNotes courseId={c.id} lesson={lesson} videoRef={videoRef} />}
          </div>
        </div>
      </div>

      {/* curriculum sidebar */}
      <aside className="border-t border-line lg:sticky lg:top-[62px] lg:h-[calc(100vh-62px)] lg:overflow-y-auto lg:border-t-0">
        <button onClick={() => setSideOpen(!sideOpen)} className="flex w-full items-center justify-between px-6 py-5 text-left lg:pointer-events-none">
          <span><span className="block text-micro text-fog-mute">Course content</span><span className="mt-1 block text-[15px]">{pct(c, p)}% complete</span></span>
          <ChevronDown className={`h-4 w-4 transition lg:hidden ${sideOpen ? 'rotate-180' : ''}`} />
        </button>
        <div className="px-6"><Bar value={pct(c, p)} /></div>
        <div className={`${sideOpen ? '' : 'hidden'} mt-4 lg:block`}>
          {c.sections.map((s) => (
            <div key={s.id} className="border-t border-line">
              <p className="px-6 pb-2 pt-4 text-micro text-fog-mute">{s.title}</p>
              <ul className="pb-3">
                {s.lessons.map((l) => {
                  const I = typeIcon[l.type]; const on = l.id === lesson.id; const ok = p?.completed[l.id]
                  return (
                    <li key={l.id}>
                      <a href={href({ name: 'learn', id: c.id, lesson: l.id })} aria-current={on ? 'page' : undefined}
                        className={`flex items-start gap-3 px-6 py-2.5 text-[14px] transition ${on ? 'bg-white/[0.05] text-fog' : 'text-fog/65 hover:bg-white/[0.03] hover:text-fog'}`}>
                        <span className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border ${ok ? 'border-emerald-300 bg-emerald-300 text-ink' : 'border-fog/30'}`}>{ok && <Check className="h-2.5 w-2.5" strokeWidth={3} />}</span>
                        <span className="flex-1 leading-snug">{l.title}<span className="mt-1 flex items-center gap-1.5 text-micro text-fog-mute"><I className="h-3 w-3" />{l.minutes} min</span></span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}

function VideoStage({ lesson, videoRef, onEnded }: { lesson: Lesson; videoRef: React.RefObject<HTMLVideoElement | null>; onEnded: () => void }) {
  const url = useBlobUrl(lesson.videoBlobId)
  return (
    <div className="bg-black">
      <div className="mx-auto aspect-video max-h-[calc(100vh-200px)] w-full">
        {lesson.videoBlobId ? (
          url ? <video ref={videoRef} key={url} src={url} controls playsInline onEnded={onEnded} className="h-full w-full bg-black" />
            : <div className="grid h-full place-items-center text-micro text-fog-mute">Loading video…</div>
        ) : (
          <Cover cover="hero" className="h-full">
            <div className="grid h-full place-items-center px-6 text-center">
              <div>
                <PlayIcon className="mx-auto h-10 w-10 text-fog/50" strokeWidth={1.2} />
                <p className="mt-4 text-[18px]">Video lecture coming soon</p>
                <p className="mt-2 text-[14px] text-fog-dim">The lecture notes for this lesson are below.</p>
              </div>
            </div>
          </Cover>
        )}
      </div>
    </div>
  )
}

function QuizStage({ lesson, courseId, onAllAnswered }: { lesson: Lesson; courseId: string; onAllAnswered: () => void }) {
  const { progress, updateProgress } = useStore()
  const ans = progress[courseId]?.answers[lesson.id] ?? {}
  const score = lesson.quiz.filter((q) => ans[q.id] === q.answer).length
  const all = lesson.quiz.length > 0 && lesson.quiz.every((q) => ans[q.id] !== undefined)
  useEffect(() => { if (all) onAllAnswered() }, [all]) // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (q: QuizQ, o: number) => updateProgress(courseId, (p) => ({ ...p, answers: { ...p.answers, [lesson.id]: { ...(p.answers[lesson.id] ?? {}), [q.id]: o } } }))
  const reset = () => updateProgress(courseId, (p) => { const a = { ...p.answers }; delete a[lesson.id]; return { ...p, answers: a } })
  return (
    <div className="border-b border-line bg-ink-2 px-6 py-12 md:px-14">
      <div className="mx-auto max-w-[760px]">
        <Label>Practice quiz · {lesson.quiz.length} questions</Label>
        <h1 className="mt-4 text-[30px] font-normal tracking-[-0.021em] sm:text-[40px]">{lesson.title}</h1>
        <div className="mt-10 space-y-10">
          {lesson.quiz.map((q, qi) => {
            const chosen = ans[q.id]; const isDone = chosen !== undefined
            return (
              <div key={q.id}>
                <p className="text-micro text-fog-mute">Question {qi + 1}</p>
                <p className="mt-2 text-[18px] leading-snug tracking-[-0.01em]">{q.q}</p>
                <div className="mt-4 grid gap-2">
                  {q.options.map((o, oi) => {
                    const tone = !isDone ? 'border-line hover:border-fog/40 hover:bg-white/[0.03]' : oi === q.answer ? 'border-emerald-400/50 bg-emerald-400/[0.08]' : oi === chosen ? 'border-rose-400/50 bg-rose-400/[0.08]' : 'border-line opacity-55'
                    return (
                      <button key={oi} disabled={isDone} onClick={() => pick(q, oi)} className={`flex items-center justify-between gap-4 rounded-[6px] border px-4 py-3 text-left text-[14.5px] transition ${tone}`}>
                        <span><span className="mr-3 text-fog-mute">{String.fromCharCode(65 + oi)}</span>{o}</span>
                        {isDone && oi === q.answer && <Check className="h-4 w-4 text-emerald-300" />}
                        {isDone && oi === chosen && oi !== q.answer && <X className="h-4 w-4 text-rose-300" />}
                      </button>
                    )
                  })}
                </div>
                {isDone && q.why && <p className="mt-3 text-[14px] leading-relaxed text-fog-dim"><span className={chosen === q.answer ? 'text-emerald-300' : 'text-rose-300'}>{chosen === q.answer ? 'Correct. ' : 'Not quite. '}</span>{q.why}</p>}
              </div>
            )
          })}
          {!lesson.quiz.length && <p className="text-body text-fog-dim">No questions in this quiz yet.</p>}
        </div>
        {all && (
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-line p-5">
            <p className="text-[17px]">You scored {score} / {lesson.quiz.length}</p>
            <Btn kind="line" onClick={reset}>Retake quiz</Btn>
          </div>
        )}
      </div>
    </div>
  )
}

function Resources({ lesson }: { lesson: Lesson }) {
  const download = async (blobId: string, name: string) => {
    const b = await db.getBlob(blobId); if (!b) return
    const u = URL.createObjectURL(b); const a = document.createElement('a'); a.href = u; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000)
  }
  if (!lesson.attachments.length) return <p className="text-[14px] text-fog-mute">No downloadable resources for this lesson.</p>
  return (
    <ul className="divide-y divide-line border-y border-line">
      {lesson.attachments.map((a) => (
        <li key={a.id} className="flex items-center gap-4 py-4">
          <FileText className="h-5 w-5 shrink-0 text-fog-mute" />
          <span className="min-w-0 flex-1"><span className="block truncate text-[15px]">{a.name}</span><span className="text-micro text-fog-mute">{fmtSize(a.size)}</span></span>
          <Btn kind="line" onClick={() => download(a.blobId, a.name)}><Download className="h-4 w-4" />Download</Btn>
        </li>
      ))}
    </ul>
  )
}

function MyNotes({ courseId, lesson, videoRef }: { courseId: string; lesson: Lesson; videoRef: React.RefObject<HTMLVideoElement | null> }) {
  const { progress, updateProgress } = useStore()
  const [text, setText] = useState('')
  const notes = (progress[courseId]?.notes ?? []).filter((n) => n.lessonId === lesson.id)
  const isVideo = lesson.type === 'video' && !!lesson.videoBlobId
  const add = () => {
    if (!text.trim()) return
    const t = isVideo ? videoRef.current?.currentTime : undefined
    updateProgress(courseId, (p) => ({ ...p, notes: [...p.notes, { id: uid('n'), lessonId: lesson.id, t, text: text.trim(), at: Date.now() }] }))
    setText('')
  }
  const del = (nid: string) => updateProgress(courseId, (p) => ({ ...p, notes: p.notes.filter((n) => n.id !== nid) }))
  return (
    <div>
      <div className="flex gap-3">
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} placeholder={isVideo ? 'Write a note. It will be saved at the current video time.' : 'Write a note for this lesson'} className={`${field} resize-none`}
          onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) add() }} />
        <Btn onClick={add} disabled={!text.trim()} className="self-end">Save note</Btn>
      </div>
      <ul className="mt-6 space-y-3">
        {notes.map((n) => (
          <li key={n.id} className="group flex gap-4 rounded-[6px] border border-line p-4">
            {n.t !== undefined && <button onClick={() => { if (videoRef.current) { videoRef.current.currentTime = n.t!; videoRef.current.play() } }} className="h-fit rounded-full bg-white/[0.07] px-2.5 py-1 text-micro text-fog hover:bg-white/15"><Clock className="mr-1 inline h-3 w-3" />{fmtTime(n.t)}</button>}
            <p className="flex-1 whitespace-pre-wrap text-[14.5px] leading-relaxed text-fog/85">{n.text}</p>
            <button onClick={() => del(n.id)} aria-label="Delete note" className="h-fit text-fog-mute opacity-0 transition hover:text-rose-300 group-hover:opacity-100 focus:opacity-100"><Trash2 className="h-4 w-4" /></button>
          </li>
        ))}
        {!notes.length && <li className="text-[14px] text-fog-mute">Your notes for this lesson will appear here. Only you can see them.</li>}
      </ul>
    </div>
  )
}

export function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-[1520px] place-items-center px-6 text-center">
      <div><BookOpen className="mx-auto h-8 w-8 text-fog-mute" strokeWidth={1.2} /><p className="mt-4 text-[22px]">This course isn’t available.</p><div className="mt-6"><Btn href="#home">Back to courses</Btn></div></div>
    </div>
  )
}

