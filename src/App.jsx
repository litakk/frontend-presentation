import React, { useState, useEffect, useCallback } from 'react'
import slides from './slides.jsx'
import AnimatedBackground from './AnimatedBackground.jsx'

export default function App() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState('slide-right')
  const total = slides.length

  const next = useCallback(() => {
    setDir('slide-right')
    setIndex((i) => Math.min(i + 1, total - 1))
  }, [total])

  const prev = useCallback(() => {
    setDir('slide-left')
    setIndex((i) => Math.max(i - 1, 0))
  }, [])

  const jump = useCallback((n) => {
    setIndex((i) => {
      setDir(n > i ? 'slide-right' : 'slide-left')
      return Math.min(Math.max(n, 0), total - 1)
    })
  }, [total])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.()
    } else {
      document.documentElement.requestFullscreen?.()
    }
  }, [])

  /* --- клавиатура --- */
  useEffect(() => {
    const onKey = (e) => {
      if (['ArrowRight', 'ArrowDown', ' ', 'PageDown'].includes(e.key)) {
        e.preventDefault()
        next()
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        prev()
      } else if (e.key === 'Home') {
        jump(0)
      } else if (e.key === 'End') {
        jump(total - 1)
      } else if (e.key === 'f' || e.key === 'F' || e.key === 'F11') {
        if (e.key !== 'F11') {
          e.preventDefault()
          toggleFullscreen()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, jump, total, toggleFullscreen])

  /* --- луч света за курсором --- */
  useEffect(() => {
    let raf = 0
    const onMove = (e) => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
        document.documentElement.style.setProperty('--my', `${e.clientY}px`)
        raf = 0
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const slide = slides[index]
  const progress = ((index + 1) / total) * 100

  return (
    <div className="app">
      <AnimatedBackground />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="spotlight" />

      <div className="progress-track">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>

      <main className={`stage ${dir}`} key={slide.id}>
        {slide.render()}
      </main>

      <footer className="controls">
        <button className="btn" onClick={prev} disabled={index === 0}>
          ← Prev
        </button>

        <div className="status">
          <span className="counter">
            {index + 1} <span className="counter-total">/ {total}</span>
          </span>
          <span className="timer">⏱ {slide.time}</span>
          <span className="hint">← → · Space · F — fullscreen</span>
          <button className="btn btn-mini" onClick={toggleFullscreen} title="Fullscreen (F)">
            ⛶
          </button>
        </div>

        <button className="btn btn-primary" onClick={next} disabled={index === total - 1}>
          Next →
        </button>
      </footer>
    </div>
  )
}
