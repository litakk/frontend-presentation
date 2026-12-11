import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Code2, Palette, RotateCcw, Zap } from 'lucide-react'
import { Eyebrow, Headline, SlideFrame, pop, rise } from '../components/SlideFrame'

type Layers = { html: boolean; css: boolean; js: boolean }

const layerDefs = [
  {
    key: 'html' as const,
    icon: Code2,
    title: 'HTML',
    role: 'The Skeleton',
    desc: 'Structure and text.',
    accent: '#38BDF8',
  },
  {
    key: 'css' as const,
    icon: Palette,
    title: 'CSS / Tailwind',
    role: 'The Style',
    desc: 'Colors, layout, beauty.',
    accent: '#818CF8',
  },
  {
    key: 'js' as const,
    icon: Brain,
    title: 'JavaScript / React',
    role: 'Brain & Muscles',
    desc: 'Clicks, data, live updates.',
    accent: '#34D399',
  },
]

export default function BuildingBlocksSlide() {
  const [layers, setLayers] = useState<Layers>({ html: false, css: false, js: false })
  const [count, setCount] = useState(0)

  const toggle = (key: keyof Layers) =>
    setLayers((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      // keep layers cumulative: style needs structure, interactivity needs structure
      if (key === 'html' && !next.html) return { html: false, css: false, js: false }
      if (key !== 'html' && next[key] && !next.html) return { ...next, html: true }
      return next
    })

  const activeCount = Object.values(layers).filter(Boolean).length

  return (
    <SlideFrame>
      <Eyebrow icon={<Zap className="h-3 w-3" />} label="02 · The Toolkit" />
      <Headline>
        The Building Blocks <span className="text-gradient">of the Web</span>
      </Headline>

      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        {/* ---------- left: clickable layers ---------- */}
        <div className="flex flex-col gap-3">
          {layerDefs.map((layer, i) => {
            const active = layers[layer.key]
            const Icon = layer.icon
            return (
              <motion.button
                key={layer.key}
                type="button"
                variants={rise}
                onClick={() => toggle(layer.key)}
                whileHover={{ scale: 1.015, x: 4 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left backdrop-blur-xl"
                style={{
                  borderColor: active ? `${layer.accent}66` : 'rgba(255,255,255,0.10)',
                  backgroundColor: active ? `${layer.accent}12` : 'rgba(255,255,255,0.03)',
                  boxShadow: active ? `0 18px 50px -18px ${layer.accent}55` : 'none',
                }}
              >
                <span
                  className="rounded-xl border p-2.5"
                  style={{
                    borderColor: `${layer.accent}44`,
                    backgroundColor: `${layer.accent}18`,
                    color: layer.accent,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </span>

                <span className="flex-1">
                  <span className="flex items-center gap-2">
                    <span className="font-display text-base font-semibold text-slate-100">
                      {layer.title}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor: `${layer.accent}1A`,
                        color: layer.accent,
                        border: `1px solid ${layer.accent}44`,
                      }}
                    >
                      {layer.role}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-400">{layer.desc}</span>
                </span>

                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold"
                  style={{
                    borderColor: active ? layer.accent : 'rgba(255,255,255,0.15)',
                    backgroundColor: active ? layer.accent : 'transparent',
                    color: active ? '#07090E' : 'rgba(148,163,184,0.7)',
                  }}
                >
                  {i + 1}
                </span>
              </motion.button>
            )
          })}

          <motion.div variants={rise} className="flex items-center justify-between px-1">
            <p className="text-xs text-slate-500">
              Tap the layers to build the widget →{' '}
              <span className="text-slate-400">{activeCount}/3 on</span>
            </p>
            <button
              type="button"
              onClick={() => {
                setLayers({ html: false, css: false, js: false })
                setCount(0)
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-slate-400 transition-colors hover:border-white/25 hover:text-slate-200"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </motion.div>
        </div>

        {/* ---------- right: live mini-widget ---------- */}
        <motion.div
          variants={pop}
          className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-200">Live Mini-Widget</p>
            <div className="flex gap-1.5">
              {layerDefs.map((layer) => (
                <span
                  key={layer.key}
                  className="rounded-full border px-2.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider transition-colors"
                  style={{
                    borderColor: layers[layer.key] ? `${layer.accent}55` : 'rgba(255,255,255,0.10)',
                    backgroundColor: layers[layer.key] ? `${layer.accent}1A` : 'transparent',
                    color: layers[layer.key] ? layer.accent : 'rgba(148,163,184,0.55)',
                  }}
                >
                  {layer.key}
                </span>
              ))}
            </div>
          </div>

          <div className="flex min-h-[300px] flex-1 items-center justify-center rounded-xl border border-dashed border-white/10 bg-[#0A0D14]/60 p-5">
            {!layers.html ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-white/15 text-slate-600">
                  <Code2 className="h-5 w-5" />
                </div>
                <p className="text-sm text-slate-500">
                  Nothing here yet. Turn on the layers!
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="widget"
                layout
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className={
                  layers.css
                    ? 'relative w-full max-w-[320px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-6 shadow-[0_25px_60px_-20px_rgba(56,189,248,0.4)] backdrop-blur-xl'
                    : 'w-full max-w-[320px] border-2 border-gray-500 bg-white p-4 text-black'
                }
              >
                {layers.css ? (
                  <>
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-pop/25 blur-2xl" />
                    <h3 className="font-display text-2xl font-bold text-gradient">Hello, World!</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      This is my first widget.
                    </p>
                    <motion.button
                      type="button"
                      onClick={() => layers.js && setCount((c) => c + 1)}
                      whileHover={layers.js ? { scale: 1.05 } : undefined}
                      whileTap={layers.js ? { scale: 0.92 } : undefined}
                      transition={{ type: 'spring', stiffness: 420, damping: 17 }}
                      className={`mt-4 rounded-xl px-4 py-2 text-sm font-semibold ${
                        layers.js
                          ? 'bg-gradient-to-r from-emerald-300 to-electric text-[#07090E] shadow-[0_10px_30px_-8px_rgba(52,211,153,0.6)]'
                          : 'cursor-not-allowed border border-white/10 bg-white/[0.05] text-slate-500'
                      }`}
                    >
                      {layers.js ? 'Click me!' : 'Click me (JS is off)'}
                    </motion.button>
                    {layers.js ? (
                      <p className="mt-3 text-xs text-slate-400">
                        Clicks:{' '}
                        <motion.span
                          key={count}
                          initial={{ y: -8, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                          className="font-display text-base font-bold text-emerald-300"
                        >
                          {count}
                        </motion.span>{' '}
                        — live state, no page reload
                      </p>
                    ) : null}
                  </>
                ) : (
                  <>
                    <h3
                      style={{ fontFamily: 'Times New Roman, serif', margin: 0, fontSize: 22, fontWeight: 700 }}
                    >
                      Hello, World!
                    </h3>
                    <p style={{ fontFamily: 'Times New Roman, serif', fontSize: 14, margin: '8px 0' }}>
                      This is my first widget.
                    </p>
                    <button
                      type="button"
                      style={{
                        fontFamily: 'Times New Roman, serif',
                        border: '1px solid black',
                        background: '#ddd',
                        padding: '4px 12px',
                        fontSize: 13,
                      }}
                    >
                      Click me!
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </div>

          <p className="text-[11px] leading-relaxed text-slate-500">
            HTML builds it. CSS makes it pretty. JavaScript makes it think.
          </p>
        </motion.div>

      </div>
    </SlideFrame>
  )
}
