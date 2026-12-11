import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Eye, MousePointer2, Sparkles, Zap } from 'lucide-react'
import { Eyebrow, Headline, SlideFrame, pop, rise } from '../components/SlideFrame'

const points = [
  {
    icon: MousePointer2,
    title: 'Instant feedback',
    desc: 'Every click answers right away.',
    accent: '#38BDF8',
  },
  {
    icon: Eye,
    title: 'Smooth transitions',
    desc: 'Motion guides your eyes to the right place.',
    accent: '#818CF8',
  },
  {
    icon: Zap,
    title: 'Real speed',
    desc: 'Nobody waits 5 seconds anymore.',
    accent: '#34D399',
  },
]

export default function MotionSlide() {
  const [boringMsg, setBoringMsg] = useState('')
  const [coolMsg, setCoolMsg] = useState('')
  const [coolClicks, setCoolClicks] = useState(0)
  const [burst, setBurst] = useState(0)

  return (
    <SlideFrame>
      <Eyebrow icon={<Sparkles className="h-3 w-3" />} label="03 · Feel the Difference" />
      <Headline>
        Static Pages <span className="text-gradient">Feel Dead</span>
      </Headline>

      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        {/* ---------- left: why motion matters ---------- */}
        <div className="flex flex-col justify-center gap-4">
          {points.map((point) => {
            const Icon = point.icon
            return (
              <motion.div
                key={point.title}
                variants={rise}
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl"
              >
                <span
                  className="mt-0.5 rounded-xl border p-2"
                  style={{
                    borderColor: `${point.accent}40`,
                    backgroundColor: `${point.accent}16`,
                    color: point.accent,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-100">
                    {point.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-400">{point.desc}</p>
                </div>
              </motion.div>
            )
          })}

          <motion.p variants={rise} className="px-1 text-sm leading-relaxed text-slate-500">
            Modern apps feel like native mobile apps. Fast, smooth, alive.
          </motion.p>
        </div>

        {/* ---------- right: playground ---------- */}
        <motion.div
          variants={pop}
          className="relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
        >
          <div className="absolute -left-16 top-0 h-48 w-48 rounded-full bg-violet-pop/[0.12] blur-3xl" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="rounded-xl border border-electric/25 bg-electric/10 p-2 text-electric">
                <MousePointer2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
                  Live Playground
                </p>
                <p className="font-display text-base font-semibold text-slate-100">
                  Click both. Feel the gap.
                </p>
              </div>
            </div>
            <div className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-slate-400">
              feedback ·{' '}
              <motion.span
                key={coolClicks}
                initial={{ y: -6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="text-emerald-300"
              >
                {coolClicks}
              </motion.span>{' '}
              good clicks
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {/* boring button */}
            <div className="rounded-xl border border-white/[0.07] bg-[#0A0D14]/60 p-4">
              <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-slate-600">
                Way 1 · No motion
              </p>
              <button
                type="button"
                onClick={() => setBoringMsg('Nothing happened. Kind of sad, right?')}
                style={{
                  border: '1px solid #4b5563',
                  background: '#374151',
                  color: '#d1d5db',
                  padding: '8px 18px',
                  fontSize: 14,
                  borderRadius: 4,
                  cursor: 'pointer',
                }}
              >
                Boring Button
              </button>
              <div className="mt-2.5 min-h-[36px]">
                {boringMsg ? (
                  <p className="text-xs text-slate-500">{boringMsg}</p>
                ) : (
                  <p className="text-xs text-slate-700">Waiting for a click…</p>
                )}
              </div>
            </div>

            {/* frontend engineer button */}
            <div className="relative rounded-xl border border-electric/20 bg-gradient-to-b from-electric/[0.07] to-violet-pop/[0.05] p-4">
              <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-electric/70">
                Way 2 · Spring physics
              </p>

              <div className="relative inline-block">
                <motion.button
                  type="button"
                  onClick={() => {
                    setCoolMsg('That felt good — smooth, fast, alive.')
                    setCoolClicks((c) => c + 1)
                    setBurst((b) => b + 1)
                  }}
                  whileHover={{ scale: 1.06, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 15 }}
                  className="rounded-xl bg-gradient-to-r from-electric via-violet-pop to-emerald-pop px-6 py-2.5 text-sm font-semibold text-[#07090E] shadow-[0_15px_45px_-10px_rgba(56,189,248,0.65)]"
                >
                  Frontend Engineer Button
                </motion.button>

                {/* sparkle burst */}
                <AnimatePresence>
                  {burst > 0 ? (
                    <motion.div
                      key={burst}
                      className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0"
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {Array.from({ length: 10 }).map((_, i) => {
                        const angle = (i / 10) * Math.PI * 2
                        return (
                          <motion.span
                            key={i}
                            className="absolute h-1.5 w-1.5 rounded-full"
                            style={{
                              backgroundColor:
                                i % 3 === 0 ? '#38BDF8' : i % 3 === 1 ? '#818CF8' : '#34D399',
                            }}
                            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                            animate={{
                              x: Math.cos(angle) * (46 + (i % 4) * 12),
                              y: Math.sin(angle) * (38 + (i % 3) * 12),
                              scale: 0.2,
                              opacity: 0,
                            }}
                            transition={{ duration: 0.7, ease: 'easeOut' }}
                          />
                        )
                      })}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <div className="mt-3 min-h-[36px]">
                <AnimatePresence mode="wait">
                  {coolMsg ? (
                    <motion.p
                      key={coolMsg}
                      initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="text-xs text-emerald-200/90"
                    >
                      {coolMsg}
                    </motion.p>
                  ) : (
                    <motion.p
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-xs text-slate-600"
                    >
                      Try this one — watch the spring and the glow.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-slate-500">
            Same click. One feels dead. One feels alive. This is frontend work.
          </p>
        </motion.div>
      </div>
    </SlideFrame>
  )
}
