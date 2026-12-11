import type { ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'

export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.12 },
  },
}

export const rise: Variants = {
  hidden: { opacity: 0, y: 26, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 190, damping: 22 },
  },
}

export const pop: Variants = {
  hidden: { opacity: 0, scale: 0.92, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 220, damping: 20 },
  },
}

export function SlideFrame({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="relative z-10 mx-auto flex h-full w-full max-w-[1280px] flex-col justify-center gap-7 px-6 pb-28 pt-8 md:px-10"
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ icon, label }: { icon?: ReactNode; label: string }) {
  return (
    <motion.div
      variants={rise}
      className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-300 backdrop-blur-xl"
    >
      {icon ? <span className="text-electric">{icon}</span> : null}
      {label}
    </motion.div>
  )
}

export function Headline({ children }: { children: ReactNode }) {
  return (
    <motion.h2
      variants={rise}
      className="font-display text-[clamp(2rem,4.6vw,3.9rem)] font-bold leading-[1.04] tracking-tight text-slate-50"
    >
      {children}
    </motion.h2>
  )
}
