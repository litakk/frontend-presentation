import { motion } from 'framer-motion'
import { Quote, Rocket, Sparkles } from 'lucide-react'
import { Eyebrow, SlideFrame, pop, rise } from '../components/SlideFrame'

function FutureRings() {
  return (
    <svg
      viewBox="0 0 600 600"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 opacity-60"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#818CF8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      <g className="spin-slow" style={{ transformOrigin: '300px 300px' }}>
        <motion.circle
          cx="300"
          cy="300"
          r="250"
          fill="none"
          stroke="url(#ring-grad)"
          strokeWidth="1"
          strokeDasharray="6 14"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
        />
      </g>

      <g className="spin-slower" style={{ transformOrigin: '300px 300px' }}>
        <motion.circle
          cx="300"
          cy="300"
          r="190"
          fill="none"
          stroke="url(#ring-grad)"
          strokeWidth="1.2"
          strokeDasharray="2 10"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 2.2, delay: 0.25, ease: 'easeInOut' }}
        />
      </g>

      <motion.circle
        cx="300"
        cy="300"
        r="130"
        fill="none"
        stroke="url(#ring-grad)"
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.5 }}
        transition={{ duration: 2, delay: 0.5, ease: 'easeInOut' }}
      />
    </svg>
  )
}

export default function FutureSlide() {
  return (
    <SlideFrame>
      <FutureRings />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-6 text-center">
        <Eyebrow icon={<Rocket className="h-3 w-3" />} label="05 · The Future" />

        <motion.h2
          variants={rise}
          className="font-display text-[clamp(2.1rem,4.6vw,3.7rem)] font-bold leading-[1.06] tracking-tight text-slate-50"
        >
          The Web Has <span className="text-gradient text-shadow-glow">No Limits</span> Anymore
        </motion.h2>

        <div className="grid w-full gap-3 sm:grid-cols-2">
          <motion.div
            variants={rise}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left backdrop-blur-xl"
          >
            <p className="text-sm leading-relaxed text-slate-300">
              Websites today are full apps — <span className="text-electric">Figma</span>,{' '}
              <span className="text-violet-pop">Notion</span>,{' '}
              <span className="text-emerald-pop">Spotify</span>.
            </p>
          </motion.div>
          <motion.div
            variants={rise}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left backdrop-blur-xl"
          >
            <p className="text-sm leading-relaxed text-slate-300">
              AI tools help us build faster. Taste and user experience stay{' '}
              <span className="text-gradient-soft font-medium">human</span>.
            </p>
          </motion.div>
        </div>

        {/* closing quote */}
        <motion.div
          variants={pop}
          className="relative w-full overflow-hidden rounded-2xl border border-violet-pop/20 bg-gradient-to-b from-violet-pop/[0.08] to-white/[0.02] p-6 backdrop-blur-xl"
        >
          <Quote className="absolute right-5 top-4 h-8 w-8 text-violet-pop/25" />
          <p className="font-display text-xl font-medium leading-relaxed text-slate-100 md:text-2xl">
            “Good frontend is invisible —{' '}
            <span className="text-gradient">it just feels right.</span>”
          </p>
        </motion.div>

        {/* thank you */}
        <motion.div variants={rise} className="flex flex-col items-center gap-3">
          <h3 className="font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold tracking-tight text-slate-50">
            Thank You! <span className="text-gradient-soft">Any Questions?</span>
          </h3>

          <motion.div
            whileHover={{ scale: 1.04, y: -2 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
            className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 backdrop-blur-xl"
          >
            <Sparkles className="h-4 w-4 text-emerald-pop" />
            <p className="text-xs text-slate-300">
              Built with <span className="text-electric">React</span>,{' '}
              <span className="text-violet-pop">TypeScript</span> &amp;{' '}
              <span className="text-emerald-pop">Framer Motion</span> by{' '}
              <span className="font-display font-semibold text-gradient-soft">Feruz Aliev</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </SlideFrame>
  )
}
