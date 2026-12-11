import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Accessibility,
  Cpu,
  Database,
  Gauge,
  Monitor,
  MonitorSmartphone,
  Smartphone,
} from 'lucide-react'
import { Eyebrow, Headline, SlideFrame, pop, rise } from '../components/SlideFrame'

const cards = [
  {
    icon: MonitorSmartphone,
    title: 'Responsive Design',
    desc: 'Looks great on a 4K monitor and on a small phone.',
    accent: '#38BDF8',
  },
  {
    icon: Gauge,
    title: 'Performance',
    desc: 'Fast loading, zero lag.',
    accent: '#818CF8',
  },
  {
    icon: Database,
    title: 'Live Data',
    desc: 'Talking to servers and APIs in real time.',
    accent: '#34D399',
  },
  {
    icon: Accessibility,
    title: 'Accessibility',
    desc: 'Easy to use for everyone.',
    accent: '#FBBF24',
  },
]

type Device = 'desktop' | 'mobile'

export default function UnderHoodSlide() {
  const [device, setDevice] = useState<Device>('desktop')

  return (
    <SlideFrame>
      <Eyebrow icon={<Cpu className="h-3 w-3" />} label="04 · Real Engineering" />
      <Headline>
        What Happens <span className="text-gradient">Under the Hood</span>
      </Headline>

      <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_1fr]">
        {/* ---------- left: 4 work cards ---------- */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <motion.div
                key={card.title}
                variants={rise}
                whileHover={{ y: -6, rotateX: 4, rotateY: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div
                  className="absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-60 blur-2xl transition-opacity group-hover:opacity-100"
                  style={{ backgroundColor: `${card.accent}22` }}
                />
                <span
                  className="mb-2.5 inline-flex rounded-xl border p-2"
                  style={{
                    borderColor: `${card.accent}40`,
                    backgroundColor: `${card.accent}16`,
                    color: card.accent,
                  }}
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h3 className="font-display text-[15px] font-semibold text-slate-100">
                  {card.title}
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-slate-400">{card.desc}</p>
              </motion.div>
            )
          })}
        </div>

        {/* ---------- right: resizable preview ---------- */}
        <motion.div
          variants={pop}
          className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-slate-200">Resizable Preview</p>

            <div className="flex rounded-full border border-white/10 bg-white/[0.03] p-1">
              {(
                [
                  ['desktop', 'Desktop', Monitor],
                  ['mobile', 'Mobile', Smartphone],
                ] as [Device, string, typeof Monitor][]
              ).map(([value, label, Icon]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setDevice(value)}
                  className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
                    device === value ? 'text-[#07090E]' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {device === value ? (
                    <motion.span
                      layoutId="device-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-electric to-emerald-pop"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                  <Icon className="relative h-3.5 w-3.5" />
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-h-[320px] items-start justify-center rounded-xl border border-dashed border-white/10 bg-[#0A0D14]/60 p-4">
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 190, damping: 24 }}
              className={
                device === 'desktop' ? 'w-full max-w-[520px]' : 'w-[252px]'
              }
            >
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.02] shadow-[0_25px_60px_-22px_rgba(52,211,153,0.4)]">
                {/* mini browser chrome */}
                <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
                  <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
                  <span className="h-2 w-2 rounded-full bg-[#28C840]" />
                  <div className="ml-2 h-3.5 flex-1 rounded-full bg-white/[0.05]" />
                </div>

                {/* mini page */}
                <motion.div layout className="p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <motion.span
                        layout
                        className="h-4 w-4 rounded-md bg-gradient-to-br from-electric to-violet-pop"
                      />
                      <span className="font-display text-[11px] font-semibold text-slate-100">
                        Feruz App
                      </span>
                    </div>
                    <div className="flex gap-2 text-[8.5px] text-slate-500">
                      <span>Home</span>
                      <span>Pricing</span>
                      <span>Blog</span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <h4 className="font-display text-[13px] font-bold text-gradient">
                      Build for every screen
                    </h4>
                    <p className="mt-1 text-[9.5px] leading-relaxed text-slate-500">
                      One codebase. Any device. No extra work.
                    </p>
                    <motion.span
                      layout
                      className="mt-2 inline-block rounded-lg bg-gradient-to-r from-electric to-emerald-pop px-2.5 py-1 text-[9px] font-semibold text-[#07090E]"
                    >
                      Try it free
                    </motion.span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {['Fast', 'Clean', 'Alive'].map((label, i) => (
                      <motion.div
                        key={label}
                        layout
                        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                        className="min-w-[88px] flex-1 rounded-lg border border-white/[0.07] bg-white/[0.04] p-2"
                      >
                        <div
                          className="mb-1.5 h-3 w-3 rounded-md"
                          style={{
                            backgroundColor: ['#38BDF833', '#818CF833', '#34D39933'][i],
                          }}
                        />
                        <p className="text-[9px] font-medium text-slate-300">{label}</p>
                        <div className="mt-1 h-1 w-2/3 rounded-full bg-white/[0.08]" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          <p className="text-[11px] leading-relaxed text-slate-500">
            Click the buttons — same page, new layout, smooth move. That is responsive design.
          </p>
        </motion.div>

      </div>
    </SlideFrame>
  )
}
