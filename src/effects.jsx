import React, { useEffect, useRef, useState } from 'react'

/* ============================================================
   1) Typewriter — код «печатается» сам, с мигающим курсором
   ============================================================ */
export function Typewriter({ text, speed = 18, delay = 300, className = '' }) {
  const [shown, setShown] = useState('')

  useEffect(() => {
    setShown('')
    let i = 0
    let interval = null
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 2
        setShown(text.slice(0, i))
        if (i >= text.length) clearInterval(interval)
      }, speed)
    }, delay)
    return () => {
      clearTimeout(timeout)
      if (interval) clearInterval(interval)
    }
  }, [text, speed, delay])

  return (
    <pre className={className}>
      {shown}
      <span className="caret" />
    </pre>
  )
}

/* ============================================================
   2) JsDemo — живая кнопка: toast + счётчик кликов
   ============================================================ */
export function JsDemo() {
  const [count, setCount] = useState(0)
  const [toast, setToast] = useState(false)

  const handleClick = () => {
    setCount((c) => c + 1)
    setToast(true)
    setTimeout(() => setToast(false), 1700)
  }

  return (
    <div className="demo-box">
      <p className="demo-label">⚡ JavaScript in action — try to click!</p>
      <button className="demo-btn" onClick={handleClick}>
        Click me!
      </button>
      <span className="demo-count">clicks: <b>{count}</b></span>
      {toast && <div className="toast">Hello! 👋 It works because of JavaScript!</div>}
    </div>
  )
}

/* ============================================================
   3) CssDemo — «магическая» смена цвета
   ============================================================ */
const DEMO_COLORS = [
  ['#e84393', 'Pink'],
  ['#4f9dff', 'Blue'],
  ['#2ecc71', 'Green'],
  ['#ffd23f', 'Yellow'],
  ['#7c5cff', 'Violet'],
  ['#ff7a45', 'Orange'],
]

export function CssDemo() {
  const [i, setI] = useState(0)
  const [color, name] = DEMO_COLORS[i]

  return (
    <div className="demo-box">
      <p className="demo-label">🎨 CSS in action — click the ball!</p>
      <div className="demo-css-row">
        <button
          className="demo-orb"
          style={{ background: color, boxShadow: `0 0 42px ${color}` }}
          onClick={() => setI((v) => (v + 1) % DEMO_COLORS.length)}
        />
        <code className="demo-code-line">background: {color}; /* {name} */</code>
      </div>
    </div>
  )
}

/* ============================================================
   4) ReactCounter — настоящий React-компонент на слайде
   ============================================================ */
export function ReactCounter() {
  const [n, setN] = useState(0)
  return (
    <div className="react-counter">
      <span className="react-counter-label">🧩 Real React component — click it!</span>
      <button className="demo-btn" onClick={() => setN((v) => v + 1)}>
        👍 {n}
      </button>
    </div>
  )
}

/* ============================================================
   5) Confetti — салют на финальном слайде 🎉
   ============================================================ */
const CONFETTI_COLORS = ['#7c5cff', '#61dafb', '#ffd23f', '#ff7a45', '#e84393', '#4f9dff', '#2ecc71']

export function Confetti({ burst = 130 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1

    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const parts = Array.from({ length: burst }, () => ({
      x: window.innerWidth / 2 + (Math.random() - 0.5) * 200,
      y: window.innerHeight * 0.38,
      vx: (Math.random() - 0.5) * 16,
      vy: Math.random() * -13 - 4,
      w: 6 + Math.random() * 9,
      h: 8 + Math.random() * 11,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.32,
    }))

    let raf
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      let alive = false
      for (const p of parts) {
        p.vy += 0.22
        p.vx *= 0.992
        p.x += p.vx
        p.y += p.vy
        p.rot += p.vr
        if (p.y < window.innerHeight + 60) alive = true
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      }
      if (alive) raf = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [burst])

  return <canvas ref={canvasRef} className="confetti-canvas" />
}
