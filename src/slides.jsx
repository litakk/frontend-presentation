import React from 'react'
import { Typewriter, JsDemo, CssDemo, ReactCounter, Confetti } from './effects.jsx'

/*
 * Слайды презентации.
 * time  — рекомендуемое время на слайд (в сумме ~5 минут)
 * note  — подсказка для выступающего (видна внизу экрана маленьким текстом)
 */

export const slides = [
  {
    id: 'title',
    time: '~30 sec',
    render: () => (
      <div className="slide slide-title">
        <div className="badge">5-minute presentation</div>
        <h1 className="mega-title">
          FRONT<span className="accent">END</span>
        </h1>
        <p className="subtitle">
          What is it? And how do <b>HTML</b>, <b>CSS</b>, <b>JavaScript</b> and <b>React</b> work together?
        </p>
        <div className="chip-row">
          <span className="chip chip-html">HTML</span>
          <span className="chip chip-css">CSS</span>
          <span className="chip chip-js">JavaScript</span>
          <span className="chip chip-react">React</span>
        </div>
        <p className="presented-by">Presented by: <b>[your name]</b> · Frontend · 3 years of experience</p>
      </div>
    ),
  },
  {
    id: 'what-is-frontend',
    time: '~45 sec',
    render: () => (
      <div className="slide">
        <h2>What is <span className="accent">frontend</span>?</h2>
        <p className="lead">
          Frontend is everything you <b>see and touch</b> in the browser:
          pages, buttons, pictures, text, animations.
        </p>
        <div className="two-cols">
          <div className="card card-frontend">
            <h3>🖥 Frontend</h3>
            <p className="card-tag">"the visible part"</p>
            <ul>
              <li>Design and layout</li>
              <li>Buttons, menus, forms</li>
              <li>Works in the browser</li>
            </ul>
          </div>
          <div className="card card-backend">
            <h3>⚙️ Backend</h3>
            <p className="card-tag">"the hidden part"</p>
            <ul>
              <li>Server and database</li>
              <li>Saves and sends data</li>
              <li>You never see it</li>
            </ul>
          </div>
        </div>
        <p className="analogy">🍕 Simple example: frontend = the menu and the hall, backend = the kitchen.</p>
      </div>
    ),
  },
  {
    id: 'html',
    time: '~45 sec',
    render: () => (
      <div className="slide">
        <h2><span className="accent accent-html">HTML</span> — the structure</h2>
        <p className="lead"><b>H</b>yper<b>T</b>ext <b>M</b>arkup <b>L</b>anguage</p>
        <div className="two-cols">
          <div>
            <ul className="big-list">
              <li>Builds the "skeleton" of a page 🦴</li>
              <li>Text, headings, images, links</li>
              <li>Made of simple <b>tags</b>: <code>&lt;h1&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;img&gt;</code></li>
              <li>Every website starts with HTML</li>
            </ul>
            <div className="author-card">
              <span className="author-label">Created by</span>
              <b>Tim Berners-Lee</b> <span className="year">· 1991</span>
              <span className="pron">[tim bɜːnɜːz liː]</span>
            </div>
          </div>
          <div className="stack">
            <Typewriter
              className="code code-html"
              text={`<h1>Hello!</h1>
<p>This is my website.</p>
<img src="cat.jpg" />
<a href="google.com">Google</a>`}
            />
            <p className="muted small">👆 This is real HTML — just text with tags.</p>
          </div>
        </div>
      </div>
    ),
  },

  {
    id: 'css',
    time: '~45 sec',
    render: () => (
      <div className="slide">
        <h2><span className="accent accent-css">CSS</span> — the design</h2>
        <p className="lead"><b>C</b>ascading <b>S</b>tyle <b>S</b>heets</p>
        <div className="two-cols">
          <div>
            <ul className="big-list">
              <li>Colors, fonts, size 🎨</li>
              <li>Position of blocks on the page</li>
              <li>Animations and transitions ✨</li>
              <li>One CSS file → new design for the whole site</li>
            </ul>
            <div className="author-card">
              <span className="author-label">Created by</span>
              <b>Håkon Wium Lie</b> <span className="year">· 1996</span>
              <span className="pron">[hoːkun viːm liː]</span>
            </div>
          </div>
          <div className="stack">
            <Typewriter
              className="code code-css"
              text={`h1 {
  color: #e84393;
  font-size: 48px;
}

button {
  background: blue;
  border-radius: 12px;
}`}
            />
            <CssDemo />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'js',
    time: '~45 sec',
    render: () => (
      <div className="slide">
        <h2><span className="accent accent-js">JavaScript</span> — the logic</h2>
        <p className="lead">The programming language of the web</p>
        <div className="two-cols">
          <div>
            <ul className="big-list">
              <li>Makes the page <b>alive</b> and interactive ⚡</li>
              <li>Clicks, forms, sliders, games</li>
              <li>Loads data without reloading the page</li>
              <li>Runs in every browser</li>
            </ul>
            <div className="author-card">
              <span className="author-label">Created by</span>
              <b>Brendan Eich</b> <span className="year">· 1995 · in only 10 days!</span>
              <span className="pron">[brendən aɪk]</span>
            </div>
          </div>
          <div className="stack">
            <Typewriter
              className="code code-js"
              text={`button.addEventListener('click', () => {
  alert('Hello! 👋');
});`}
            />
            <JsDemo />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'house',
    time: '~40 sec',
    render: () => (
      <div className="slide">
        <h2>Together they build a <span className="accent">house</span> 🏠</h2>
        <p className="lead">My favorite analogy — a web page is like a house:</p>
        <div className="three-cols">
          <div className="card card-html">
            <div className="card-emoji">🧱</div>
            <h3>HTML</h3>
            <p>walls, rooms,<br />the structure</p>
          </div>
          <div className="card card-css">
            <div className="card-emoji">🎨</div>
            <h3>CSS</h3>
            <p>paint, colors,<br />furniture</p>
          </div>
          <div className="card card-js">
            <div className="card-emoji">⚡</div>
            <h3>JavaScript</h3>
            <p>electricity,<br />doors that open</p>
          </div>
        </div>
        <p className="analogy">HTML = <b>what</b> is on the page · CSS = <b>how</b> it looks · JS = <b>what</b> it does.</p>
      </div>
    ),
  },
  {
    id: 'react',
    time: '~45 sec',
    render: () => (
      <div className="slide">
        <h2>And what is <span className="accent accent-react">React</span>?</h2>
        <div className="two-cols">
          <div>
            <ul className="big-list">
              <li>A popular <b>JavaScript library</b> for building interfaces</li>
              <li>Made of <b>components</b> — like LEGO blocks 🧩</li>
              <li>Used by Instagram, Facebook, Netflix…</li>
            </ul>
            <div className="author-card">
              <span className="author-label">Created at</span>
              <b>Facebook / Meta</b> <span className="year">· 2013 · Jordan Walke</span>
            </div>
          </div>
          <div className="live-demo">
            <div className="live-demo-label">🔥 Live example</div>
            <p>
              This presentation is <b>a real website</b>, and it is
              written in <b>React</b>!
            </p>
            <p className="muted">
              It works in the browser, on the internet — just like Facebook or YouTube.
            </p>
            <Typewriter
              className="code code-react"
              text={`function Slide() {
  return <h1>Frontend!</h1>;
}`}
            />
            <ReactCounter />
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'summary',
    time: '~30 sec',
    render: () => (
      <div className="slide slide-summary">
        <Confetti />
        <h2>Let's <span className="accent">remember</span> 🔁</h2>
        <div className="summary-grid">
          <div className="summary-item"><b>Frontend</b> — what you see in the browser</div>
          <div className="summary-item"><b>HTML</b> — structure <span className="muted">(Tim Berners-Lee)</span></div>
          <div className="summary-item"><b>CSS</b> — design <span className="muted">(Håkon Wium Lie)</span></div>
          <div className="summary-item"><b>JavaScript</b> — logic <span className="muted">(Brendan Eich)</span></div>
          <div className="summary-item"><b>React</b> — a library for interfaces <span className="muted">(Meta)</span></div>
        </div>
        <h2 className="thanks">Thank you for your attention! 🙌</h2>
        <p className="subtitle">Do you have any questions?</p>
      </div>
    ),
  },
]

export default slides

