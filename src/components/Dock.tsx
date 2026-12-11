import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, NotebookPen } from 'lucide-react'

type DockProps = {
  index: number
  total: number
  titles: string[]
  notesOpen: boolean
  onPrev: () => void
  onNext: () => void
  onToggleNotes: () => void
  onSelect: (i: number) => void
}

export default function Dock({
  index,
  total,
  titles,
  notesOpen,
  onPrev,
  onNext,
  onToggleNotes,
  onSelect,
}: DockProps) {
  const current = String(index + 1).padStart(2, '0')
  const all = String(total).padStart(2, '0')
  const progress = ((index + 1) / total) * 100

  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-2.5 py-2 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        {/* prev */}
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous slide"
          disabled={index === 0}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-slate-300 transition-colors hover:border-electric/40 hover:bg-electric/10 hover:text-white disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:bg-white/[0.03] disabled:hover:text-slate-300"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* slide dots */}
        <div className="flex items-center gap-1.5 px-1.5">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="group relative flex h-5 items-center"
            >
              <motion.span
                animate={{
                  width: i === index ? 22 : 7,
                  backgroundColor: i === index ? '#38BDF8' : 'rgba(226,232,240,0.22)',
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                className="block h-1.5 rounded-full group-hover:bg-white/50"
              />
            </button>
          ))}
        </div>

        {/* counter */}
        <div className="flex items-baseline gap-1 px-1 font-mono text-xs">
          <motion.span
            key={current}
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            className="text-electric"
          >
            {current}
          </motion.span>
          <span className="text-slate-500">/</span>
          <span className="text-slate-400">{all}</span>
        </div>

        {/* progress bar */}
        <div className="hidden h-1.5 w-28 overflow-hidden rounded-full bg-white/[0.08] md:block lg:w-44">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-electric via-violet-pop to-emerald-pop"
            animate={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 160, damping: 24 }}
          />
        </div>

        {/* slide title */}
        <div className="hidden max-w-[150px] truncate px-1 text-xs text-slate-400 lg:block">
          {titles[index]}
        </div>

        {/* notes */}
        <button
          type="button"
          onClick={onToggleNotes}
          aria-label="Toggle speaker notes"
          aria-pressed={notesOpen}
          className={`rounded-xl border p-2 transition-colors ${
            notesOpen
              ? 'border-violet-pop/50 bg-violet-pop/15 text-violet-200'
              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-violet-pop/40 hover:bg-violet-pop/10 hover:text-white'
          }`}
        >
          <NotebookPen className="h-4 w-4" />
        </button>

        {/* next */}
        <button
          type="button"
          onClick={onNext}
          aria-label="Next slide"
          disabled={index === total - 1}
          className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-slate-300 transition-colors hover:border-electric/40 hover:bg-electric/10 hover:text-white disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:bg-white/[0.03] disabled:hover:text-slate-300"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
