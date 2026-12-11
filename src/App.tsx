import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import Backdrop from './components/Backdrop'
import Dock from './components/Dock'
import NotesDrawer from './components/NotesDrawer'
import HeroSlide from './slides/HeroSlide'
import FrontendSlide from './slides/FrontendSlide'
import BuildingBlocksSlide from './slides/BuildingBlocksSlide'
import MotionSlide from './slides/MotionSlide'
import UnderHoodSlide from './slides/UnderHoodSlide'
import FutureSlide from './slides/FutureSlide'
import { slideTitles } from './data/speakerNotes'

const slides = [
  HeroSlide,
  FrontendSlide,
  BuildingBlocksSlide,
  MotionSlide,
  UnderHoodSlide,
  FutureSlide,
]

const TOTAL = slides.length

const pageVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 90,
    scale: 0.97,
    filter: 'blur(10px)',
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 210, damping: 26, mass: 0.9 },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -90,
    scale: 0.97,
    filter: 'blur(10px)',
    transition: { duration: 0.26, ease: 'easeIn' },
  }),
}

export default function App() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [notesOpen, setNotesOpen] = useState(false)

  const goTo = useCallback(
    (next: number) => {
      const target = Math.max(0, Math.min(TOTAL - 1, next))
      if (target === index) return
      setDirection(target > index ? 1 : -1)
      setIndex(target)
    },
    [index],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key
      if (key === 'ArrowRight' || key === ' ' || key === 'Spacebar') {
        event.preventDefault()
        goTo(index + 1)
      } else if (key === 'ArrowLeft') {
        event.preventDefault()
        goTo(index - 1)
      } else if (key === 'n' || key === 'N') {
        event.preventDefault()
        setNotesOpen((open) => !open)
      } else if (key === 'Escape') {
        setNotesOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goTo, index])

  const CurrentSlide = slides[index]

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-obsidian">
      <Backdrop />

      {/* top-left brand tag */}
      <div className="pointer-events-none fixed left-6 top-5 z-40 flex items-center gap-2.5">
        <span className="h-2 w-2 animate-pulse rounded-full bg-electric shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
        <span className="font-display text-sm font-semibold tracking-tight text-slate-200">
          Feruz Aliev <span className="text-slate-500">/ Frontend Talk</span>
        </span>
      </div>

      {/* keyboard hint */}
      <div className="pointer-events-none fixed right-6 top-5 z-40 hidden items-center gap-2 text-[11px] text-slate-500 md:flex">
        <kbd className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono">
          ←
        </kbd>
        <kbd className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono">
          →
        </kbd>
        <span>navigate</span>
        <span className="text-slate-700">·</span>
        <kbd className="rounded-md border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono">
          N
        </kbd>
        <span>notes</span>
      </div>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.section
          key={index}
          custom={direction}
          variants={pageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <CurrentSlide />
        </motion.section>
      </AnimatePresence>

      <NotesDrawer open={notesOpen} index={index} onClose={() => setNotesOpen(false)} />

      <Dock
        index={index}
        total={TOTAL}
        titles={slideTitles}
        notesOpen={notesOpen}
        onPrev={() => goTo(index - 1)}
        onNext={() => goTo(index + 1)}
        onToggleNotes={() => setNotesOpen((open) => !open)}
        onSelect={(i) => goTo(i)}
      />
    </main>
  )
}
