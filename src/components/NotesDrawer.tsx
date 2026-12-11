import { AnimatePresence, motion } from 'framer-motion'
import { NotebookPen, X } from 'lucide-react'
import { speakerNotes } from '../data/speakerNotes'

type NotesDrawerProps = {
  open: boolean
  index: number
  onClose: () => void
}

export default function NotesDrawer({ open, index, onClose }: NotesDrawerProps) {
  const notes = speakerNotes[index] ?? []

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          key="notes"
          initial={{ opacity: 0, y: 32, scale: 0.97, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: 32, scale: 0.97, filter: 'blur(8px)' }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="fixed bottom-[86px] left-1/2 z-40 w-[min(720px,92vw)] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#0B0F17]/90 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="rounded-lg border border-violet-pop/30 bg-violet-pop/10 p-1.5 text-violet-200">
                <NotebookPen className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">
                  Speaker Notes
                </p>
                <p className="font-display text-sm font-semibold text-slate-100">
                  Slide {String(index + 1).padStart(2, '0')} — press{' '}
                  <kbd className="rounded border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                    N
                  </kbd>{' '}
                  to close
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close speaker notes"
              className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5 text-slate-400 transition-colors hover:border-white/20 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <ul className="max-h-[34vh] space-y-2 overflow-y-auto pr-1">
            {notes.map((note, i) => (
              <motion.li
                key={note}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i, type: 'spring', stiffness: 300, damping: 26 }}
                className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 text-sm leading-relaxed text-slate-300"
              >
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-electric to-violet-pop" />
                {note}
              </motion.li>
            ))}
          </ul>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  )
}
