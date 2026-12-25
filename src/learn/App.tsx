import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { StoreProvider, useStore } from './store'
import { useRoute } from './ui'
import { CoursePage, Home, Player } from './Student'
import { CourseEditor, StudioHome } from './Studio'

const MAIN_URL = import.meta.env.VITE_MAIN_URL || './'

function Header({ studio }: { studio: boolean }) {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [studio])
  const links = studio
    ? [['#studio', 'Courses'], ['#home', 'Student view']]
    : [['#home', 'My learning'], ['#catalog', 'Catalog'], [MAIN_URL, 'Main site']]
  return (
    <header className="sticky top-0 z-50 h-[62px] border-b border-line bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1720px] items-center justify-between gap-6 px-6 md:px-14">
        <a href="#home" className="flex items-baseline gap-3 whitespace-nowrap">
          <span className="text-[15px] font-light uppercase tracking-[0.3em] sm:text-[17px] sm:tracking-[0.36em]">Great&nbsp;Supports</span>
          <span className="hidden text-micro uppercase tracking-[0.22em] text-fog-mute sm:inline">{studio ? 'Studio' : 'Academy'}</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Academy">
          {links.map(([h, t]) => <a key={h} href={h} className="text-nav text-fog/85 transition hover:text-white">{t}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden rounded-full border border-line p-0.5 sm:flex" role="group" aria-label="Switch view">
            <a href="#home" className={`rounded-full px-3.5 py-1.5 text-nav transition ${!studio ? 'bg-pill text-pill-ink' : 'text-fog-dim hover:text-fog'}`}>Learn</a>
            <a href="#studio" className={`rounded-full px-3.5 py-1.5 text-nav transition ${studio ? 'bg-pill text-pill-ink' : 'text-fog-dim hover:text-fog'}`}>Teach</a>
          </div>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="-mr-2 p-2 md:hidden">{open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}</button>
        </div>
      </div>
      {open && (
        <nav className="border-b border-line bg-ink px-6 pb-4 md:hidden">
          {[...links, studio ? ['#home', 'Switch to Learn'] : ['#studio', 'Instructor studio']].map(([h, t]) => <a key={t} href={h} onClick={() => setOpen(false)} className="block border-t border-line py-4 text-[18px]">{t}</a>)}
        </nav>
      )}
    </header>
  )
}

function Routes() {
  const r = useRoute()
  const { ready } = useStore()
  const studio = r.name === 'studio' || r.name === 'edit'
  return (
    <>
      <Header studio={studio} />
      <main className="min-h-[calc(100vh-62px)]">
        {!ready ? <div className="grid h-[60vh] place-items-center text-micro text-fog-mute">Loading…</div>
          : r.name === 'course' ? <CoursePage id={r.id} />
          : r.name === 'learn' ? <Player id={r.id} lessonId={r.lesson} />
          : r.name === 'studio' ? <StudioHome />
          : r.name === 'edit' ? <CourseEditor id={r.id} />
          : <Home />}
      </main>
      {r.name !== 'learn' && (
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-[1720px] flex-col gap-2 px-6 py-8 text-micro text-fog-mute sm:flex-row sm:justify-between md:px-14">
            <p>© {new Date().getFullYear()} Great Supports Academy · Chennai</p>
            <a href={MAIN_URL} className="hover:text-fog">greatsupports.in</a>
          </div>
        </footer>
      )}
    </>
  )
}

export default function LearnApp() {
  return <StoreProvider><Routes /></StoreProvider>
}
