import { useEffect, useRef, useState, type DragEvent, type ReactNode } from 'react'
import { ArrowDown, ArrowLeft, ArrowUp, Check, Eye, FileText, ImagePlus, ListChecks, Paperclip, Pencil, PlayCircle, Plus, Trash2, Upload, X } from 'lucide-react'
import { allLessons, courseMinutes, db, uid, useBlobUrl, useStore, type Course, type Lesson, type LessonType, type QuizQ, type Section } from './store'
import { Btn, Cover, Label, Markdown, PHOTOS, field, fmtMin, fmtSize, go, href } from './ui'
import { NotFound } from './Student'

const typeMeta: Record<LessonType, { label: string; icon: typeof PlayCircle }> = {
  video: { label: 'Video lecture', icon: PlayCircle }, notes: { label: 'Notes / reading', icon: FileText }, quiz: { label: 'Quiz', icon: ListChecks },
}
const move = <T,>(arr: T[], i: number, d: number) => { const a = [...arr]; const j = i + d; if (j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a }
const newLesson = (type: LessonType): Lesson => ({ id: uid('l'), title: type === 'video' ? 'New video lecture' : type === 'notes' ? 'New reading' : 'New quiz', type, minutes: type === 'quiz' ? 5 : 10, notes: '', attachments: [], quiz: [] })

/* ================= Studio home ================= */
export function StudioHome() {
  const { courses, saveCourse, resetDemo } = useStore()
  const [confirmReset, setConfirmReset] = useState(false)
  const create = () => {
    const c: Course = { id: uid('c'), title: 'Untitled course', subtitle: '', description: '', category: 'Social compliance', level: 'Beginner', cover: 'social', instructor: 'Great Supports Faculty', outcomes: [], sections: [{ id: uid('s'), title: '01 · Introduction', lessons: [] }], published: false, updatedAt: Date.now() }
    saveCourse(c); go({ name: 'edit', id: c.id })
  }
  return (
    <div className="mx-auto max-w-[1520px] px-6 py-16 md:px-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div><Label>Instructor studio</Label><h1 className="mt-4 text-[34px] font-normal tracking-[-0.021em] sm:text-[44px]">Your courses</h1>
          <p className="mt-3 max-w-[560px] text-body text-fog-dim">Upload video lectures, lecture notes, slides and quizzes. Students see changes as soon as a course is published.</p></div>
        <Btn onClick={create}><Plus className="h-4 w-4" />New course</Btn>
      </div>

      <div className="mt-12 overflow-hidden rounded-[6px] border border-line">
        <div className="hidden grid-cols-[1fr_120px_100px_100px_140px] gap-6 border-b border-line bg-ink-2 px-5 py-3 text-micro text-fog-mute md:grid">
          <span>Course</span><span>Status</span><span>Lessons</span><span>Videos</span><span />
        </div>
        {courses.map((c) => {
          const ls = allLessons(c); const vids = ls.filter((l) => l.videoBlobId).length
          return (
            <div key={c.id} className="grid items-center gap-4 border-b border-line px-5 py-4 last:border-b-0 md:grid-cols-[1fr_120px_100px_100px_140px] md:gap-6">
              <a href={href({ name: 'edit', id: c.id })} className="flex min-w-0 items-center gap-4">
                <Cover cover={c.cover} className="h-14 w-24 shrink-0 rounded-[4px]" />
                <span className="min-w-0"><span className="block truncate text-[15px]">{c.title}</span><span className="block truncate text-micro text-fog-mute">{c.category} · {fmtMin(courseMinutes(c))}</span></span>
              </a>
              <span className={`w-fit rounded-full px-2.5 py-1 text-micro ${c.published ? 'bg-emerald-400/10 text-emerald-200' : 'bg-white/[0.06] text-fog-dim'}`}>{c.published ? 'Published' : 'Draft'}</span>
              <span className="text-[14px] text-fog-dim"><span className="md:hidden">Lessons: </span>{ls.length}</span>
              <span className="text-[14px] text-fog-dim"><span className="md:hidden">Videos: </span>{vids}</span>
              <span className="flex gap-1 md:justify-end">
                <Btn kind="line" href={href({ name: 'edit', id: c.id })}><Pencil className="h-3.5 w-3.5" />Edit</Btn>
                <Btn kind="ghost" href={href({ name: 'course', id: c.id })} className="px-3" ><Eye className="h-4 w-4" /><span className="sr-only">View</span></Btn>
              </span>
            </div>
          )
        })}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4 text-micro text-fog-mute">
        <span>Content is saved in this browser until the platform is connected to your server.</span>
        {!confirmReset ? <button onClick={() => setConfirmReset(true)} className="underline decoration-fog/30 underline-offset-4 hover:text-fog">Reset demo content</button>
          : <span className="flex items-center gap-3">This deletes all your edits.<Btn kind="danger" onClick={() => { resetDemo(); setConfirmReset(false) }}>Reset</Btn><Btn kind="ghost" onClick={() => setConfirmReset(false)}>Cancel</Btn></span>}
      </div>
    </div>
  )
}

/* ================= Course editor ================= */
export function CourseEditor({ id }: { id: string }) {
  const { courses, saveCourse, deleteCourse } = useStore()
  const found = courses.find((x) => x.id === id)
  const [draft, setDraft] = useState<Course | undefined>(found)
  const [tab, setTab] = useState<'Curriculum' | 'Details'>('Curriculum')
  const [editing, setEditing] = useState<{ s: string; l: string } | null>(null)
  const [saved, setSaved] = useState(true)
  const [confirmDel, setConfirmDel] = useState(false)
  const first = useRef(true)

  useEffect(() => { if (found && draft?.id !== found.id) setDraft(found) }, [found]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!draft) return
    if (first.current) { first.current = false; return }
    setSaved(false)
    const t = setTimeout(() => { saveCourse(draft); setSaved(true) }, 450)
    return () => clearTimeout(t)
  }, [draft]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!draft) return <NotFound />
  const set = (patch: Partial<Course>) => setDraft((d) => ({ ...d!, ...patch }))
  const setSections = (fn: (s: Section[]) => Section[]) => setDraft((d) => ({ ...d!, sections: fn(d!.sections) }))
  const updLesson = (sid: string, lid: string, patch: Partial<Lesson>) => setSections((ss) => ss.map((s) => s.id !== sid ? s : { ...s, lessons: s.lessons.map((l) => (l.id === lid ? { ...l, ...patch } : l)) }))
  const delLesson = (sid: string, l: Lesson) => {
    if (l.videoBlobId) db.deleteBlob(l.videoBlobId); l.attachments.forEach((a) => db.deleteBlob(a.blobId))
    setSections((ss) => ss.map((s) => (s.id !== sid ? s : { ...s, lessons: s.lessons.filter((x) => x.id !== l.id) })))
  }
  const editLesson = editing && draft.sections.find((s) => s.id === editing.s)?.lessons.find((l) => l.id === editing.l)
  const ls = allLessons(draft)

  return (
    <div className="mx-auto max-w-[1280px] px-6 py-12 md:px-14">
      <a href="#studio" className="inline-flex items-center gap-1.5 text-micro text-fog-dim hover:text-fog"><ArrowLeft className="h-3.5 w-3.5" />All courses</a>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0">
          <Label>{draft.published ? 'Published' : 'Draft'} · {ls.length} lessons · {ls.filter((l) => l.videoBlobId).length} videos</Label>
          <h1 className="mt-3 text-[30px] font-normal tracking-[-0.021em] sm:text-[38px]">{draft.title || 'Untitled course'}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-micro text-fog-mute" role="status">{saved ? 'All changes saved' : 'Saving…'}</span>
          <Btn kind="line" href={href({ name: 'course', id: draft.id })} onClick={() => saveCourse(draft)}><Eye className="h-4 w-4" />Preview</Btn>
          <Btn onClick={() => set({ published: !draft.published })}>{draft.published ? 'Unpublish' : 'Publish course'}</Btn>
        </div>
      </div>

      <div role="tablist" className="mt-10 flex gap-1 border-b border-line">
        {(['Curriculum', 'Details'] as const).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`relative px-3 py-3 text-nav ${tab === t ? 'text-fog' : 'text-fog-mute hover:text-fog/85'}`}>
            {t}{tab === t && <span className="absolute inset-x-3 -bottom-px h-px bg-fog" />}
          </button>
        ))}
      </div>

      {tab === 'Curriculum' && (
        <div className="mt-8 space-y-5">
          {draft.sections.map((s, si) => (
            <div key={s.id} className="rounded-[6px] border border-line bg-ink-2">
              <div className="flex items-center gap-2 border-b border-line p-3 sm:p-4">
                <span className="hidden text-micro text-fog-mute sm:block">Module {si + 1}</span>
                <input value={s.title} onChange={(e) => setSections((ss) => ss.map((x) => (x.id === s.id ? { ...x, title: e.target.value } : x)))} aria-label="Module title"
                  className="min-w-0 flex-1 rounded-[4px] bg-transparent px-2 py-1.5 text-[16px] tracking-[-0.01em] outline-none focus:bg-ink-3" />
                <IconBtn label="Move module up" onClick={() => setSections((ss) => move(ss, si, -1))} disabled={si === 0}><ArrowUp className="h-4 w-4" /></IconBtn>
                <IconBtn label="Move module down" onClick={() => setSections((ss) => move(ss, si, 1))} disabled={si === draft.sections.length - 1}><ArrowDown className="h-4 w-4" /></IconBtn>
                <IconBtn label="Delete module" onClick={() => { s.lessons.forEach((l) => delLesson(s.id, l)); setSections((ss) => ss.filter((x) => x.id !== s.id)) }}><Trash2 className="h-4 w-4" /></IconBtn>
              </div>
              <ul>
                {s.lessons.map((l, li) => {
                  const M = typeMeta[l.type]
                  const status = l.type === 'video' ? (l.videoBlobId ? 'Video uploaded' : 'No video yet') : l.type === 'quiz' ? `${l.quiz.length} questions` : l.notes ? 'Notes added' : 'Empty'
                  return (
                    <li key={l.id} className="flex items-center gap-3 border-b border-line px-3 py-3 last:border-b-0 sm:px-4">
                      <M.icon className="h-4 w-4 shrink-0 text-fog-mute" />
                      <button onClick={() => setEditing({ s: s.id, l: l.id })} className="min-w-0 flex-1 text-left">
                        <span className="block truncate text-[14.5px] hover:text-white">{l.title}</span>
                        <span className={`text-micro ${l.type === 'video' && !l.videoBlobId ? 'text-glow/80' : 'text-fog-mute'}`}>{M.label} · {l.minutes} min · {status}{l.attachments.length ? ` · ${l.attachments.length} files` : ''}</span>
                      </button>
                      <Btn kind="line" onClick={() => setEditing({ s: s.id, l: l.id })} className="h-8 px-3"><Pencil className="h-3.5 w-3.5" /><span className="hidden sm:inline">Edit</span></Btn>
                      <span className="hidden sm:contents">
                      <IconBtn label="Move lesson up" onClick={() => setSections((ss) => ss.map((x) => (x.id === s.id ? { ...x, lessons: move(x.lessons, li, -1) } : x)))} disabled={li === 0}><ArrowUp className="h-4 w-4" /></IconBtn>
                      <IconBtn label="Move lesson down" onClick={() => setSections((ss) => ss.map((x) => (x.id === s.id ? { ...x, lessons: move(x.lessons, li, 1) } : x)))} disabled={li === s.lessons.length - 1}><ArrowDown className="h-4 w-4" /></IconBtn>
                      </span>
                      <IconBtn label="Delete lesson" onClick={() => delLesson(s.id, l)}><Trash2 className="h-4 w-4" /></IconBtn>
                    </li>
                  )
                })}
              </ul>
              <div className="flex flex-wrap gap-2 p-3 sm:p-4">
                {(Object.keys(typeMeta) as LessonType[]).map((t) => {
                  const M = typeMeta[t]
                  return <Btn key={t} kind="line" className="h-8 px-3" onClick={() => { const nl = newLesson(t); setSections((ss) => ss.map((x) => (x.id === s.id ? { ...x, lessons: [...x.lessons, nl] } : x))); setEditing({ s: s.id, l: nl.id }) }}><Plus className="h-3.5 w-3.5" />{M.label}</Btn>
                })}
              </div>
            </div>
          ))}
          <Btn kind="line" onClick={() => setSections((ss) => [...ss, { id: uid('s'), title: `${String(ss.length + 1).padStart(2, '0')} · New module`, lessons: [] }])}><Plus className="h-4 w-4" />Add module</Btn>
        </div>
      )}

      {tab === 'Details' && <Details draft={draft} set={set} />}

      <div className="mt-16 border-t border-line pt-6">
        {!confirmDel ? <button onClick={() => setConfirmDel(true)} className="text-micro text-fog-mute hover:text-rose-200">Delete this course</button>
          : <div className="flex flex-wrap items-center gap-3 text-[14px] text-fog-dim">Delete “{draft.title}” and all its uploads? This can’t be undone.
              <Btn kind="danger" onClick={() => { allLessons(draft).forEach((l) => { if (l.videoBlobId) db.deleteBlob(l.videoBlobId); l.attachments.forEach((a) => db.deleteBlob(a.blobId)) }); deleteCourse(draft.id); go({ name: 'studio' }) }}>Delete course</Btn>
              <Btn kind="ghost" onClick={() => setConfirmDel(false)}>Cancel</Btn></div>}
      </div>

      {editLesson && editing && (
        <LessonDrawer lesson={editLesson} onChange={(p) => updLesson(editing.s, editing.l, p)} onClose={() => setEditing(null)} />
      )}
    </div>
  )
}

function IconBtn({ children, label, onClick, disabled }: { children: ReactNode; label: string; onClick: () => void; disabled?: boolean }) {
  return <button onClick={onClick} disabled={disabled} aria-label={label} title={label} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-fog-mute transition hover:bg-white/[0.06] hover:text-fog disabled:opacity-25">{children}</button>
}

/* ---------- details ---------- */
function Details({ draft, set }: { draft: Course; set: (p: Partial<Course>) => void }) {
  const coverInput = useRef<HTMLInputElement>(null)
  const uploadCover = async (f?: File) => { if (!f) return; const old = draft.cover.startsWith('blob:') ? draft.cover.slice(5) : null; const id = await db.putBlob(f); set({ cover: `blob:${id}` }); if (old) db.deleteBlob(old) }
  return (
    <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
      <div className="grid gap-5">
        <F label="Course title"><input className={field} value={draft.title} onChange={(e) => set({ title: e.target.value })} /></F>
        <F label="Subtitle"><input className={field} value={draft.subtitle} onChange={(e) => set({ subtitle: e.target.value })} placeholder="One line on what students get" /></F>
        <F label="Description"><textarea className={`${field} resize-y`} rows={5} value={draft.description} onChange={(e) => set({ description: e.target.value })} /></F>
        <div className="grid gap-5 sm:grid-cols-3">
          <F label="Category"><input className={field} value={draft.category} onChange={(e) => set({ category: e.target.value })} /></F>
          <F label="Level"><select className={field} value={draft.level} onChange={(e) => set({ level: e.target.value as Course['level'] })}>{['Beginner', 'Intermediate', 'Advanced'].map((l) => <option key={l}>{l}</option>)}</select></F>
          <F label="Instructor"><input className={field} value={draft.instructor} onChange={(e) => set({ instructor: e.target.value })} /></F>
        </div>
        <F label="What students will learn (one per line)"><textarea className={`${field} resize-y`} rows={5} value={draft.outcomes.join('\n')} onChange={(e) => set({ outcomes: e.target.value.split('\n') })} onBlur={() => set({ outcomes: draft.outcomes.filter((o) => o.trim()) })} /></F>
      </div>
      <div>
        <p className="mb-2 text-micro text-fog-mute">Cover image</p>
        <Cover cover={draft.cover} className="aspect-[16/9] rounded-[6px]" />
        <div className="mt-3 grid grid-cols-4 gap-2">
          {Object.keys(PHOTOS).map((k) => (
            <button key={k} onClick={() => set({ cover: k })} aria-label={`Use ${k} photo`} className={`overflow-hidden rounded-[4px] border-2 ${draft.cover === k ? 'border-fog' : 'border-transparent opacity-70 hover:opacity-100'}`}>
              <img src={PHOTOS[k]} alt="" className="aspect-[16/10] w-full object-cover" />
            </button>
          ))}
          <button onClick={() => coverInput.current?.click()} className="grid aspect-[16/10] place-items-center rounded-[4px] border border-dashed border-line text-fog-mute hover:border-fog/40 hover:text-fog" aria-label="Upload cover image"><ImagePlus className="h-4 w-4" /></button>
        </div>
        <input ref={coverInput} type="file" accept="image/*" hidden onChange={(e) => uploadCover(e.target.files?.[0])} />
      </div>
    </div>
  )
}

const F = ({ label, children }: { label: string; children: ReactNode }) => <label className="block"><span className="mb-2 block text-micro text-fog-mute">{label}</span>{children}</label>

/* ---------- lesson drawer ---------- */
function LessonDrawer({ lesson, onChange, onClose }: { lesson: Lesson; onChange: (p: Partial<Lesson>) => void; onClose: () => void }) {
  const [notesView, setNotesView] = useState<'write' | 'preview'>('write')
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Edit lesson">
      <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 flex w-full max-w-[760px] flex-col border-l border-line bg-ink-2 shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <Label>Edit lesson</Label>
          <div className="flex items-center gap-2"><span className="text-micro text-fog-mute">Saves automatically</span><Btn onClick={onClose}><Check className="h-4 w-4" />Done</Btn></div>
        </div>
        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          <div className="grid gap-5 sm:grid-cols-[1fr_170px_110px]">
            <F label="Lesson title"><input autoFocus className={field} value={lesson.title} onChange={(e) => onChange({ title: e.target.value })} /></F>
            <F label="Type"><select className={field} value={lesson.type} onChange={(e) => onChange({ type: e.target.value as LessonType })}>{(Object.keys(typeMeta) as LessonType[]).map((t) => <option key={t} value={t}>{typeMeta[t].label}</option>)}</select></F>
            <F label="Minutes"><input type="number" min={1} className={field} value={lesson.minutes} onChange={(e) => onChange({ minutes: Math.max(1, +e.target.value || 1) })} /></F>
          </div>
          <label className="flex items-center gap-3 text-[14px] text-fog/85"><input type="checkbox" checked={!!lesson.preview} onChange={(e) => onChange({ preview: e.target.checked })} className="h-4 w-4 accent-[#d9e2f7]" />Free preview on the course page</label>

          {lesson.type === 'video' && <VideoUpload lesson={lesson} onChange={onChange} />}

          {lesson.type !== 'quiz' && (
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-micro text-fog-mute">{lesson.type === 'video' ? 'Lecture notes (shown under the video)' : 'Reading content'}</span>
                <div className="flex gap-1 text-micro">{(['write', 'preview'] as const).map((v) => <button key={v} onClick={() => setNotesView(v)} className={`rounded-full px-2.5 py-1 capitalize ${notesView === v ? 'bg-white/10 text-fog' : 'text-fog-mute hover:text-fog'}`}>{v}</button>)}</div>
              </div>
              {notesView === 'write'
                ? <textarea className={`${field} min-h-[260px] resize-y font-mono text-[13px] leading-relaxed`} value={lesson.notes} onChange={(e) => onChange({ notes: e.target.value })} placeholder={'## Heading\nWrite paragraphs normally.\n- Bullet point\n- **Bold** text'} />
                : <div className="min-h-[260px] rounded-[6px] border border-line p-5"><Markdown text={lesson.notes || 'Nothing to preview yet.'} /></div>}
              <p className="mt-2 text-micro text-fog-mute">Formatting: ## heading, - bullet, **bold**.</p>
            </div>
          )}

          {lesson.type === 'quiz' && <QuizBuilder quiz={lesson.quiz} onChange={(quiz) => onChange({ quiz })} />}

          <Attachments lesson={lesson} onChange={onChange} />
        </div>
      </div>
    </div>
  )
}

function Dropzone({ accept, multiple, onFiles, children, compact }: { accept: string; multiple?: boolean; onFiles: (f: File[]) => void; children: ReactNode; compact?: boolean }) {
  const [over, setOver] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const drop = (e: DragEvent) => { e.preventDefault(); setOver(false); const fs = [...e.dataTransfer.files]; if (fs.length) onFiles(multiple ? fs : [fs[0]]) }
  return (
    <div onDragOver={(e) => { e.preventDefault(); setOver(true) }} onDragLeave={() => setOver(false)} onDrop={drop} onClick={() => input.current?.click()} role="button" tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && input.current?.click()}
      className={`cursor-pointer border border-dashed text-center transition ${compact ? 'flex h-9 items-center rounded-full px-[18px]' : 'rounded-[6px] px-6 py-8'} ${over ? 'border-fog bg-white/[0.05]' : 'border-line hover:border-fog/40 hover:bg-white/[0.02]'}`}>
      {children}
      <input ref={input} type="file" accept={accept} multiple={multiple} hidden onChange={(e) => { const fs = [...(e.target.files ?? [])]; if (fs.length) onFiles(fs); e.target.value = '' }} />
    </div>
  )
}

function VideoUpload({ lesson, onChange }: { lesson: Lesson; onChange: (p: Partial<Lesson>) => void }) {
  const url = useBlobUrl(lesson.videoBlobId)
  const [busy, setBusy] = useState<string | null>(null)
  const [err, setErr] = useState('')
  const upload = async (f: File) => {
    setErr('')
    if (!f.type.startsWith('video/')) { setErr('Please choose a video file (MP4 or WebM work best).'); return }
    setBusy(f.name)
    try {
      const minutes = await new Promise<number>((res) => {
        const v = document.createElement('video'); const u = URL.createObjectURL(f); v.preload = 'metadata'
        v.onloadedmetadata = () => { res(Math.max(1, Math.round(v.duration / 60))); URL.revokeObjectURL(u) }; v.onerror = () => { res(lesson.minutes); URL.revokeObjectURL(u) }; v.src = u
      })
      const id = await db.putBlob(f)
      if (lesson.videoBlobId) db.deleteBlob(lesson.videoBlobId)
      onChange({ videoBlobId: id, minutes })
    } catch { setErr('Upload failed. The file may be too large for browser storage.') }
    setBusy(null)
  }
  return (
    <div>
      <p className="mb-2 text-micro text-fog-mute">Video</p>
      {lesson.videoBlobId && url ? (
        <div>
          <video src={url} controls className="aspect-video w-full rounded-[6px] bg-black" />
          <div className="mt-3 flex items-center gap-2">
            <Dropzone compact accept="video/*" onFiles={(f) => upload(f[0])}><span className="flex items-center gap-2 text-nav text-fog"><Upload className="h-4 w-4" />Replace video</span></Dropzone>
            <Btn kind="danger" onClick={() => { db.deleteBlob(lesson.videoBlobId!); onChange({ videoBlobId: undefined }) }}><Trash2 className="h-4 w-4" />Remove</Btn>
          </div>
        </div>
      ) : (
        <Dropzone accept="video/*" onFiles={(f) => upload(f[0])}>
          <Upload className="mx-auto h-6 w-6 text-fog-mute" strokeWidth={1.4} />
          <p className="mt-3 text-[15px]">{busy ? `Uploading ${busy}…` : 'Drop a video here, or click to choose'}</p>
          <p className="mt-1 text-micro text-fog-mute">MP4 or WebM. Lesson length is read from the file.</p>
        </Dropzone>
      )}
      {err && <p className="mt-2 text-micro text-rose-300" role="alert">{err}</p>}
    </div>
  )
}

function Attachments({ lesson, onChange }: { lesson: Lesson; onChange: (p: Partial<Lesson>) => void }) {
  const add = async (files: File[]) => {
    const atts = await Promise.all(files.map(async (f) => ({ id: uid('a'), name: f.name, size: f.size, mime: f.type, blobId: await db.putBlob(f) })))
    onChange({ attachments: [...lesson.attachments, ...atts] })
  }
  const remove = (id: string) => { const a = lesson.attachments.find((x) => x.id === id); if (a) db.deleteBlob(a.blobId); onChange({ attachments: lesson.attachments.filter((x) => x.id !== id) }) }
  return (
    <div>
      <p className="mb-2 text-micro text-fog-mute">Downloadable resources (slides, PDFs, worksheets)</p>
      {lesson.attachments.length > 0 && (
        <ul className="mb-3 divide-y divide-line rounded-[6px] border border-line">
          {lesson.attachments.map((a) => (
            <li key={a.id} className="flex items-center gap-3 px-4 py-3"><Paperclip className="h-4 w-4 text-fog-mute" /><span className="min-w-0 flex-1 truncate text-[14px]">{a.name}</span><span className="text-micro text-fog-mute">{fmtSize(a.size)}</span><IconBtn label={`Remove ${a.name}`} onClick={() => remove(a.id)}><X className="h-4 w-4" /></IconBtn></li>
          ))}
        </ul>
      )}
      <Dropzone accept=".pdf,.ppt,.pptx,.doc,.docx,.xls,.xlsx,.txt,.zip,image/*" multiple onFiles={add}>
        <span className="flex items-center justify-center gap-2 text-nav text-fog"><Paperclip className="h-4 w-4" />Drop files or click to attach</span>
      </Dropzone>
    </div>
  )
}

function QuizBuilder({ quiz, onChange }: { quiz: QuizQ[]; onChange: (q: QuizQ[]) => void }) {
  const upd = (i: number, p: Partial<QuizQ>) => onChange(quiz.map((q, j) => (j === i ? { ...q, ...p } : q)))
  return (
    <div>
      <p className="mb-3 text-micro text-fog-mute">Questions</p>
      <div className="space-y-5">
        {quiz.map((q, i) => (
          <div key={q.id} className="rounded-[6px] border border-line p-4">
            <div className="flex items-center justify-between"><span className="text-micro text-fog-mute">Question {i + 1}</span><IconBtn label="Delete question" onClick={() => onChange(quiz.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></IconBtn></div>
            <textarea className={`${field} mt-2 resize-none`} rows={2} value={q.q} onChange={(e) => upd(i, { q: e.target.value })} placeholder="Question" />
            <div className="mt-3 grid gap-2">
              {q.options.map((o, oi) => (
                <div key={oi} className="flex items-center gap-3">
                  <input type="radio" name={`ans-${q.id}`} checked={q.answer === oi} onChange={() => upd(i, { answer: oi })} aria-label={`Mark option ${String.fromCharCode(65 + oi)} correct`} className="h-4 w-4 accent-[#6ee7b7]" />
                  <input className={field} value={o} onChange={(e) => upd(i, { options: q.options.map((x, xi) => (xi === oi ? e.target.value : x)) })} placeholder={`Option ${String.fromCharCode(65 + oi)}`} />
                </div>
              ))}
            </div>
            <input className={`${field} mt-3`} value={q.why} onChange={(e) => upd(i, { why: e.target.value })} placeholder="Explanation shown after answering" />
            <p className="mt-2 text-micro text-fog-mute">Select the radio button beside the correct answer.</p>
          </div>
        ))}
      </div>
      <Btn kind="line" className="mt-4" onClick={() => onChange([...quiz, { id: uid('q'), q: '', options: ['', '', '', ''], answer: 0, why: '' }])}><Plus className="h-4 w-4" />Add question</Btn>
    </div>
  )
}
