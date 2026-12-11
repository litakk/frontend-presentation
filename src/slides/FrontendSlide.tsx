import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChefHat, Code2, UtensilsCrossed, Wand2 } from 'lucide-react'
import { Eyebrow, Headline, SlideFrame, pop, rise } from '../components/SlideFrame'

type Mode = 'raw' | 'styled'

export default function FrontendSlide() {
  const [mode, setMode] = useState<Mode>('raw')

  return (
    <SlideFrame>
      <Eyebrow icon={<Code2 className="h-3 w-3" />} label="01 · The Basics" />
      <Headline>
        Everything You <span className="text-gradient">See &amp; Touch</span>
      </Headline>

      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        {/* ---------- left: kitchen vs table ---------- */}
        <div className="flex flex-col gap-4">
          <motion.div
            variants={rise}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-colors hover:border-amber-300/25"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-300/[0.07] blur-2xl" />
            <div className="mb-3 flex items-center gap-3">
              <span className="rounded-xl border border-amber-300/20 bg-amber-300/10 p-2 text-amber-200">
                <ChefHat className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-amber-200/70">
                  Behind the Scenes
                </p>
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  Backend = The Kitchen
                </h3>
              </div>
            </div>
            <ul className="space-y-1.5 text-sm leading-relaxed text-slate-400">
              <li>· You never see it.</li>
              <li>· It cooks the data and keeps it safe.</li>
              <li>· Chefs work behind closed doors.</li>
            </ul>
          </motion.div>

          <motion.div
            variants={rise}
            className="group relative overflow-hidden rounded-2xl border border-electric/20 bg-white/[0.03] p-5 backdrop-blur-xl transition-colors hover:border-electric/45"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-electric/[0.09] blur-2xl" />
            <div className="mb-3 flex items-center gap-3">
              <span className="rounded-xl border border-electric/25 bg-electric/10 p-2 text-electric">
                <UtensilsCrossed className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-electric/70">
                  On the Stage
                </p>
                <h3 className="font-display text-lg font-semibold text-slate-100">
                  Frontend = Table &amp; Menu
                </h3>
              </div>
            </div>
            <ul className="space-y-1.5 text-sm leading-relaxed text-slate-400">
              <li>· This is what you touch and read.</li>
              <li>· Colors, layout, motion — the whole vibe.</li>
              <li>· Good design makes food taste better.</li>
            </ul>
          </motion.div>
        </div>

        {/* ---------- right: raw vs styled toggle ---------- */}
        <motion.div
          variants={pop}
          className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-violet-pop" />
              <p className="text-sm font-medium text-slate-200">Live Transform</p>
            </div>

            <div className="flex rounded-full border border-white/10 bg-white/[0.03] p-1">
              {(
                [
                  ['raw', 'Raw HTML'],
                  ['styled', 'Styled + Animated UI'],
                ] as [Mode, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setMode(value)}
                  className={`relative rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
                    mode === value ? 'text-[#07090E]' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {mode === value ? (
                    <motion.span
                      layoutId="transform-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-electric to-violet-pop"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-h-[290px] flex-1 items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#0A0D14]/60 p-5">
            <AnimatePresence mode="wait">
              {mode === 'raw' ? (
                <motion.div
                  key="raw"
                  layoutId="demo-card"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                  className="w-full max-w-[300px] border-2 border-gray-500 bg-white p-4 text-black"
                >
                  <h2 style={{ fontFamily: 'Times New Roman, serif', margin: 0, fontSize: 20 }}>
                    Product Card
                  </h2>
                  <p style={{ fontFamily: 'Times New Roman, serif', fontSize: 14, margin: '8px 0' }}>
                    This is a plain HTML box. No style. No motion.
                  </p>
                  <button
                    type="button"
                    style={{
                      fontFamily: 'Times New Roman, serif',
                      border: '1px solid black',
                      background: '#ddd',
                      padding: '4px 10px',
                      fontSize: 13,
                    }}
                  >
                    Buy now
                  </button>
                  <p className="mt-3 text-center text-[10px] text-gray-500">
                    Click "Styled + Animated UI" →
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="styled"
                  layoutId="demo-card"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                  className="relative w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-5 shadow-[0_25px_60px_-20px_rgba(56,189,248,0.45)] backdrop-blur-xl"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-electric/20 blur-2xl" />
                  <span className="mb-2 inline-block rounded-full border border-emerald-pop/30 bg-emerald-pop/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    New
                  </span>
                  <h2 className="font-display text-xl font-semibold text-slate-50">
                    Product Card
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    Same HTML. Now with CSS and motion. Feels alive.
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.93 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                      className="rounded-xl bg-gradient-to-r from-electric to-violet-pop px-4 py-2 text-sm font-semibold text-[#07090E] shadow-[0_10px_30px_-8px_rgba(56,189,248,0.6)]"
                    >
                      Buy Now
                    </motion.button>
                    <span className="text-lg font-semibold text-gradient-soft">$49</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="text-[11px] leading-relaxed text-slate-500">
            Same content. Totally different feeling. That is the power of frontend.
          </p>
        </motion.div>

      </div>
    </SlideFrame>
  )
}
