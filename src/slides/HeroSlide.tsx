import { motion } from 'framer-motion'
import { MousePointer2, Sparkles } from 'lucide-react'
import { SlideFrame, pop, rise } from '../components/SlideFrame'

function CodePanel() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.07] bg-[#0A0D14]/90 p-3">
      <div className="mb-2 flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
        <span className="font-mono text-[9px] uppercase tracking-widest text-slate-600">
          App.tsx
        </span>
      </div>
      <div className="space-y-1.5 font-mono text-[9.5px] leading-relaxed md:text-[10.5px]">
        <p>
          <span className="text-violet-300">const</span>{' '}
          <span className="text-electric">App</span>
          <span className="text-slate-400"> = () =&gt; (</span>
        </p>
        <p className="pl-2">
          <span className="text-slate-500">&lt;</span>
          <span className="text-electric">Card</span>{' '}
          <span className="text-emerald-300">glow</span>
          <span className="text-slate-500">&gt;</span>
        </p>
        <p className="pl-4">
          <span className="text-slate-500">&lt;</span>
          <span className="text-electric">Title</span>
          <span className="text-slate-500">&gt;</span>
          <span className="text-amber-200">Design</span>
          <span className="text-slate-500">&lt;/</span>
          <span className="text-electric">Title</span>
          <span className="text-slate-500">&gt;</span>
        </p>
        <p className="pl-4">
          <span className="text-slate-500">&lt;</span>
          <span className="text-electric">Chart</span>{' '}
          <span className="text-emerald-300">data</span>
          <span className="text-slate-400">=</span>
          <span className="text-amber-200">{'{live}'}</span>{' '}
          <span className="text-slate-500">/&gt;</span>
        </p>
        <p className="pl-2">
          <span className="text-slate-500">&lt;/</span>
          <span className="text-electric">Card</span>
          <span className="text-slate-500">&gt;</span>
        </p>
        <p>
          <span className="text-slate-400">)</span>
          <span className="caret ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 rounded-sm bg-electric" />
        </p>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent" />
    </div>
  )
}

function PreviewPanel() {
  const bars = [42, 68, 50, 86, 60, 74, 55]
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-3">
      <div className="mb-2.5 flex items-center justify-between">
        <div className="h-2 w-14 rounded-full bg-white/10" />
        <Sparkles className="h-3 w-3 text-emerald-300" />
      </div>

      <motion.div
        animate={{
          boxShadow: [
            '0 0 18px rgba(56,189,248,0.30)',
            '0 0 38px rgba(129,140,248,0.50)',
            '0 0 18px rgba(56,189,248,0.30)',
          ],
        }}
        transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
        className="mb-2.5 rounded-lg bg-gradient-to-r from-electric to-violet-pop py-1.5 text-center text-[10px] font-semibold text-[#07090E]"
      >
        Get Started
      </motion.div>

      <div className="mb-2.5 flex h-14 items-end gap-1 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2 pb-1.5 pt-2">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-sm bg-gradient-to-t from-electric/60 to-violet-pop/80"
            initial={{ height: `${h * 0.4}%` }}
            animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.6}%`] }}
            transition={{
              repeat: Infinity,
              duration: 2.4 + i * 0.22,
              ease: 'easeInOut',
              repeatType: 'reverse',
            }}
          />
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.03] px-2 py-1.5">
        <motion.div
          className="h-5 w-5 rounded-full bg-gradient-to-br from-emerald-300 to-electric"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
        />
        <div className="flex-1">
          <div className="mb-1 h-1.5 w-2/3 rounded-full bg-white/10" />
          <div className="h-1.5 w-1/3 rounded-full bg-emerald-300/40" />
        </div>
        <svg viewBox="0 0 60 24" className="h-5 w-12">
          <motion.path
            d="M2 20 L12 12 L22 16 L32 6 L42 10 L58 3"
            fill="none"
            stroke="#34D399"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
        </svg>
      </div>
    </div>
  )
}

function CursorBadge({
  label,
  className,
  delay = 0,
  color,
}: {
  label: string
  className: string
  delay?: number
  color: string
}) {
  return (
    <motion.div
      className={`absolute z-20 flex items-start gap-1 ${className}`}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1, y: [0, -10, 0], x: [0, 7, 0] }}
      transition={{
        opacity: { delay, duration: 0.5 },
        scale: { delay, type: 'spring', stiffness: 260, damping: 16 },
        y: { repeat: Infinity, duration: 4.6, ease: 'easeInOut', delay },
        x: { repeat: Infinity, duration: 5.8, ease: 'easeInOut', delay },
      }}
    >
      <MousePointer2
        className="h-3.5 w-3.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
        style={{ color }}
      />
      <span
        className="rounded-full px-2 py-0.5 text-[9.5px] font-medium shadow-lg"
        style={{ backgroundColor: `${color}22`, color, border: `1px solid ${color}55` }}
      >
        {label}
      </span>
    </motion.div>
  )
}

export default function HeroSlide() {
  return (
    <SlideFrame>
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        {/* ---------- text column ---------- */}
        <div className="flex flex-col items-start gap-5">
          <motion.div
            variants={rise}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-300 backdrop-blur-xl"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-pop" />
            Live Web Talk · 2026
          </motion.div>

          <motion.h1
            variants={rise}
            className="font-display text-[clamp(2.3rem,4.8vw,4.2rem)] font-bold leading-[1.03] tracking-tight text-slate-50"
          >
            Modern Frontend:
            <span className="text-gradient text-shadow-glow block">
              Where Design Comes Alive
            </span>
          </motion.h1>

          <motion.p
            variants={rise}
            className="max-w-xl text-base leading-relaxed text-slate-400 md:text-lg"
          >
            How code turns static ideas into fast, interactive web apps.
          </motion.p>

          {/* presenter pill */}
          <motion.div variants={pop} className="relative">
            <div className="absolute -inset-px rounded-full bg-gradient-to-r from-electric/60 via-violet-pop/60 to-emerald-pop/60 opacity-70 blur-[2px]" />
            <div className="relative flex items-center gap-3 rounded-full border border-white/15 bg-[#0B0F17]/90 px-6 py-3 backdrop-blur-xl">
              <motion.span
                className="h-2.5 w-2.5 rounded-full bg-emerald-pop shadow-[0_0_14px_rgba(52,211,153,0.95)]"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              />
              <span className="text-sm text-slate-300">
                Presented by{' '}
                <span className="font-display text-lg font-semibold text-gradient-soft">
                  Feruz Aliev
                </span>
              </span>
            </div>
          </motion.div>

          <motion.p variants={rise} className="text-xs text-slate-600">
            This deck is real React code — not slides from PowerPoint.
          </motion.p>
        </div>

        {/* ---------- browser mockup column ---------- */}
        <motion.div variants={pop} className="relative">
          <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-tr from-electric/15 via-violet-pop/10 to-emerald-pop/10 blur-2xl" />

          <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-3 shadow-[0_40px_100px_-25px_rgba(56,189,248,0.35)] backdrop-blur-xl">
            {/* chrome bar */}
            <div className="mb-3 flex items-center gap-2 px-1">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              <div className="ml-2 flex-1 truncate rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1 font-mono text-[9.5px] text-slate-500">
                https://feruz.dev/live-demo
              </div>
            </div>

            {/* code → UI */}
            <div className="grid grid-cols-2 gap-2.5">
              <CodePanel />
              <PreviewPanel />
            </div>

            {/* morph arrow between panels */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
              <motion.div
                animate={{ x: [-4, 4, -4], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-electric/40 bg-[#0B0F17]/90 text-electric shadow-[0_0_18px_rgba(56,189,248,0.5)]"
              >
                <span className="text-xs">→</span>
              </motion.div>
            </div>
          </div>

          {/* floating cursors */}
          <CursorBadge label="Feruz Aliev" className="-left-3 top-12" color="#38BDF8" />
          <CursorBadge label="Designer" className="-right-2 top-1/3" color="#818CF8" delay={0.8} />
          <CursorBadge label="User" className="bottom-6 left-10" color="#34D399" delay={1.4} />
        </motion.div>
      </div>
    </SlideFrame>
  )
}


