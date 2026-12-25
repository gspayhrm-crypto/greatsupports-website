/* GS Academy data layer.
 * Everything the UI needs goes through the `db` adapter at the bottom of the storage section.
 * Today it persists to the browser (IndexedDB, with an in-memory fallback). To go live, replace the
 * adapter's five functions with calls to your LMS API (e.g. Node/Express + MySQL + object storage);
 * no component needs to change. */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { MODULES, CERT } from '../curriculum'
import { TRAINING } from '../data'

/* ---------------- types ---------------- */
export type LessonType = 'video' | 'notes' | 'quiz'
export interface QuizQ { id: string; q: string; options: string[]; answer: number; why: string }
export interface Attachment { id: string; name: string; size: number; mime: string; blobId: string }
export interface Lesson {
  id: string; title: string; type: LessonType
  minutes: number            // estimated length (video lessons: read from the file)
  videoBlobId?: string       // uploaded video
  notes: string              // lecture notes (markdown-lite)
  attachments: Attachment[]  // slides, PDFs, worksheets
  quiz: QuizQ[]
  preview?: boolean          // free preview on the course page
}
export interface Section { id: string; title: string; lessons: Lesson[] }
export interface Course {
  id: string; title: string; subtitle: string; description: string
  category: string; level: 'Beginner' | 'Intermediate' | 'Advanced'
  cover: string              // built-in photo key, or "blob:<id>" for an uploaded image
  instructor: string; outcomes: string[]
  sections: Section[]; published: boolean; updatedAt: number
}
export interface CourseProgress {
  completed: Record<string, true>                  // lessonId
  answers: Record<string, Record<string, number>>  // lessonId -> qId -> option
  notes: { id: string; lessonId: string; t?: number; text: string; at: number }[]
  last?: string                                    // last lessonId opened
}
export type Progress = Record<string, CourseProgress>

export const uid = (p = '') => p + Math.random().toString(36).slice(2, 9)
export const allLessons = (c: Course) => c.sections.flatMap((s) => s.lessons)
export const courseMinutes = (c: Course) => allLessons(c).reduce((a, l) => a + (l.minutes || 0), 0)
export const pct = (c: Course, p?: CourseProgress) => {
  const n = allLessons(c).length
  return n ? Math.round((allLessons(c).filter((l) => p?.completed[l.id]).length / n) * 100) : 0
}
export const emptyProgress = (): CourseProgress => ({ completed: {}, answers: {}, notes: [] })

/* ---------------- seed content ---------------- */
function seedCourses(): Course[] {
  const gs: Course = {
    id: 'gs-csa', title: `${CERT.name}: Social Compliance Auditor`, subtitle: CERT.tagline,
    description: CERT.intro, category: 'Social compliance', level: 'Intermediate', cover: 'tech',
    instructor: 'Great Supports Faculty',
    outcomes: [
      'Audit labour standards: forced & child labour, hours, wages, discrimination and harassment',
      'Assess chemical, electrical, fire, building and machine safety on a factory floor',
      'Know which documents and interviews prove compliance, and which red flags disprove it',
      'Answer exam-style questions with confidence before the GS-CSA certification exam',
    ],
    published: true, updatedAt: Date.now(),
    sections: MODULES.map((m) => ({
      id: `s-${m.id}`, title: `${String(m.no).padStart(2, '0')} · ${m.title}`,
      lessons: [
        { id: `${m.id}-overview`, title: `${m.title}: overview`, type: 'video', minutes: 8, notes:
          `## What this module covers\n${m.summary}\n\n## Key references\n${m.refs.map((r) => `- ${r}`).join('\n')}`,
          attachments: [], quiz: [], preview: m.no === 1 },
        { id: `${m.id}-verify`, title: 'What auditors verify', type: 'notes', minutes: 6,
          notes: `${m.verify.map((r) => `- ${r}`).join('\n')}`, attachments: [], quiz: [] },
        { id: `${m.id}-evidence`, title: 'Evidence & red flags', type: 'notes', minutes: 6,
          notes: `## Evidence to review\n${m.evidence.map((r) => `- ${r}`).join('\n')}\n\n## Red flags\n${m.redFlags.map((r) => `- ${r}`).join('\n')}`, attachments: [], quiz: [] },
        { id: `${m.id}-quiz`, title: 'Practice quiz', type: 'quiz', minutes: 4, notes: '', attachments: [],
          quiz: m.practice.map((q, i) => ({ id: `${m.id}-q${i}`, ...q })) },
      ],
    })),
  }
  const scs: Course = {
    id: 'scs-lead-auditor', title: TRAINING.title, subtitle: TRAINING.subtitle, description: TRAINING.intro,
    category: 'Auditor training', level: 'Advanced', cover: 'team', instructor: TRAINING.coordinator.name,
    outcomes: TRAINING.modules, published: false, updatedAt: Date.now() - 86400000,
    sections: TRAINING.modules.map((t, i) => ({ id: `scs-s${i}`, title: `${String(i + 1).padStart(2, '0')} · ${t}`, lessons: [] })),
  }
  return [gs, scs]
}

/* ---------------- storage adapter ---------------- */
const mem = new Map<string, unknown>()
let dbp: Promise<IDBDatabase | null> | null = null
function idb(): Promise<IDBDatabase | null> {
  if (!dbp) dbp = new Promise((res) => {
    try {
      const r = indexedDB.open('gs-academy', 1)
      r.onupgradeneeded = () => r.result.createObjectStore('kv')
      r.onsuccess = () => res(r.result)
      r.onerror = () => res(null)
    } catch { res(null) }
  })
  return dbp
}
async function kvGet<T>(k: string): Promise<T | undefined> {
  const d = await idb()
  if (!d) return mem.get(k) as T | undefined
  return new Promise((res) => {
    try { const r = d.transaction('kv').objectStore('kv').get(k); r.onsuccess = () => res(r.result as T); r.onerror = () => res(mem.get(k) as T) }
    catch { res(mem.get(k) as T) }
  })
}
async function kvSet(k: string, v: unknown) {
  mem.set(k, v)
  const d = await idb(); if (!d) return
  await new Promise<void>((res) => {
    try { const t = d.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = () => res(); t.onerror = () => res() }
    catch { res() }
  })
}
async function kvDel(k: string) {
  mem.delete(k)
  const d = await idb(); if (!d) return
  try { d.transaction('kv', 'readwrite').objectStore('kv').delete(k) } catch { /* ignore */ }
}

/** Swap these for your LMS API. Blobs = uploaded videos, PDFs, images. */
export const db = {
  loadCourses: async () => (await kvGet<Course[]>('courses')) ?? seedCourses(),
  saveCourses: (c: Course[]) => kvSet('courses', c),
  loadProgress: async () => (await kvGet<Progress>('progress')) ?? {},
  saveProgress: (p: Progress) => kvSet('progress', p),
  putBlob: async (file: Blob) => { const id = uid('b_'); await kvSet(`blob:${id}`, file); return id },
  getBlob: (id: string) => kvGet<Blob>(`blob:${id}`),
  deleteBlob: (id: string) => kvDel(`blob:${id}`),
}

/* ---------------- React store ---------------- */
interface Store {
  ready: boolean
  courses: Course[]
  progress: Progress
  saveCourse: (c: Course) => void
  deleteCourse: (id: string) => void
  updateProgress: (courseId: string, fn: (p: CourseProgress) => CourseProgress) => void
  resetDemo: () => void
}
const Ctx = createContext<Store | null>(null)
export const useStore = () => useContext(Ctx)!

export function StoreProvider({ children }: { children: ReactNode }) {
  const [courses, setCourses] = useState<Course[]>([])
  const [progress, setProgress] = useState<Progress>({})
  const [ready, setReady] = useState(false)
  useEffect(() => { Promise.all([db.loadCourses(), db.loadProgress()]).then(([c, p]) => { setCourses(c); setProgress(p); setReady(true) }) }, [])

  const saveCourse = useCallback((c: Course) => setCourses((all) => {
    const next = all.some((x) => x.id === c.id) ? all.map((x) => (x.id === c.id ? { ...c, updatedAt: Date.now() } : x)) : [...all, { ...c, updatedAt: Date.now() }]
    db.saveCourses(next); return next
  }), [])
  const deleteCourse = useCallback((id: string) => setCourses((all) => { const next = all.filter((x) => x.id !== id); db.saveCourses(next); return next }), [])
  const updateProgress = useCallback((courseId: string, fn: (p: CourseProgress) => CourseProgress) => setProgress((all) => {
    const next = { ...all, [courseId]: fn(all[courseId] ?? emptyProgress()) }; db.saveProgress(next); return next
  }), [])
  const resetDemo = useCallback(() => { const c = seedCourses(); setCourses(c); setProgress({}); db.saveCourses(c); db.saveProgress({}) }, [])

  const value = useMemo(() => ({ ready, courses, progress, saveCourse, deleteCourse, updateProgress, resetDemo }), [ready, courses, progress, saveCourse, deleteCourse, updateProgress, resetDemo])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

/** Object URL for a stored blob, revoked on change/unmount. */
export function useBlobUrl(blobId?: string) {
  const [url, setUrl] = useState<string>()
  const cur = useRef<string | undefined>(undefined)
  useEffect(() => {
    let live = true
    setUrl(undefined)
    if (blobId) db.getBlob(blobId).then((b) => { if (live && b) { cur.current = URL.createObjectURL(b); setUrl(cur.current) } })
    return () => { live = false; if (cur.current) URL.revokeObjectURL(cur.current); cur.current = undefined }
  }, [blobId])
  return url
}
