import { useEffect } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'

export default function Backdrop() {
  const x = useMotionValue(-600)
  const y = useMotionValue(-600)
  const sx = useSpring(x, { stiffness: 110, damping: 22, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 110, damping: 22, mass: 0.4 })

  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${sx}px ${sy}px, rgba(56, 189, 248, 0.13), rgba(129, 140, 248, 0.06) 42%, transparent 72%)`

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [x, y])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian">
      {/* animated dot grid */}
      <div className="absolute inset-0 dot-grid" />

      {/* mouse spotlight */}
      <motion.div className="absolute inset-0" style={{ background: spotlight }} />

      {/* soft color orbs */}
      <div className="absolute -left-40 -top-44 h-[540px] w-[540px] rounded-full bg-cyan-500/[0.09] blur-[130px]" />
      <div className="absolute -bottom-56 -right-28 h-[580px] w-[580px] rounded-full bg-violet-500/[0.09] blur-[140px]" />
      <div className="absolute left-1/2 top-1/3 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-emerald-500/[0.05] blur-[120px]" />

      {/* vignette */}
      <div className="absolute inset-0 vignette" />
    </div>
  )
}
