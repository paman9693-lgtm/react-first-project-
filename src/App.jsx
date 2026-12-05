import { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="site-shell">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="brand" href="#" aria-label="Lumora home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          Lumora
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#product" onClick={() => setMenuOpen(false)}>Product</a>
          <a href="#solutions" onClick={() => setMenuOpen(false)}>Solutions</a>
          <a href="#resources" onClick={() => setMenuOpen(false)}>Resources</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
        </div>

        <div className="nav-actions">
          <a className="login-link" href="#login">Log in</a>
          <a className="nav-cta" href="#signup">Start for free</a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="eyebrow">
            <span>New</span>
            Lumora AI is here
            <b aria-hidden="true">→</b>
          </div>
          <h1>Turn ideas into<br /><em>impactful work.</em></h1>
          <p className="hero-copy">
            One calm, connected workspace for planning projects,<br className="desktop-break" />
            sharing ideas, and moving work forward.
          </p>
          <div className="hero-actions" id="signup">
            <a className="primary-button" href="#product">Start creating <span>→</span></a>
            <a className="secondary-button" href="#demo">
              <span className="play-icon" aria-hidden="true">▶</span>
              Watch 90 sec demo
            </a>
          </div>
          <p className="trial-note">Free for 14 days · No credit card required</p>

          <div className="product-stage" id="product">
            <div className="stage-glow" />
            <div className="app-window">
              <aside className="sidebar">
                <div className="workspace-row">
                  <div className="workspace-avatar">A</div>
                  <strong>Acme Studio</strong>
                  <span>⌄</span>
                </div>
                <div className="sidebar-links">
                  <div><span className="side-icon">⌂</span>Home</div>
                  <div><span className="side-icon">◷</span>My tasks <b>4</b></div>
                  <div><span className="side-icon">⌁</span>Inbox <i /></div>
                </div>
                <p>WORKSPACES</p>
                <div className="sidebar-links projects">
                  <div><span className="project-dot purple" />Website launch</div>
                  <div><span className="project-dot coral" />Brand refresh</div>
                  <div><span className="project-dot green" />Mobile app</div>
                </div>
              </aside>

              <div className="app-content">
                <header className="app-header">
                  <div>
                    <span className="project-label">Website launch</span>
                    <h3>Good morning, Alex</h3>
                  </div>
                  <div className="header-actions">
                    <div className="avatars" aria-label="Team members">
                      <span>AM</span><span>JK</span><span>+3</span>
                    </div>
                    <button type="button">Share</button>
                  </div>
                </header>

                <div className="metrics">
                  <article>
                    <div className="metric-top"><span>Tasks completed</span><b>↗ 12%</b></div>
                    <strong>24 <small>/ 32</small></strong>
                    <div className="progress"><span style={{ width: '75%' }} /></div>
                  </article>
                  <article>
                    <div className="metric-top"><span>In progress</span><b className="blue">8 tasks</b></div>
                    <strong className="chart-number">68%</strong>
                    <div className="mini-bars" aria-hidden="true">
                      <i /><i /><i /><i /><i /><i /><i />
                    </div>
                  </article>
                </div>

                <div className="task-board">
                  <div className="board-heading">
                    <h4>Today's focus</h4>
                    <button type="button">+ Add task</button>
                  </div>
                  <div className="task-row done">
                    <span className="checkbox checked">✓</span>
                    <div><strong>Finalize homepage copy</strong><small>Content</small></div>
                    <span className="task-avatar coral-avatar">L</span>
                  </div>
                  <div className="task-row">
                    <span className="checkbox" />
                    <div><strong>Review landing page designs</strong><small>Design</small></div>
                    <span className="task-avatar blue-avatar">M</span>
                  </div>
                  <div className="task-row">
                    <span className="checkbox" />
                    <div><strong>Prepare launch announcement</strong><small>Marketing</small></div>
                    <span className="task-avatar green-avatar">A</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="logo-strip" aria-label="Trusted companies">
          <p>Trusted by thoughtful teams at</p>
          <div className="logos">
            <span><i className="logo-shape circle" />Northstar</span>
            <span><i className="logo-shape diamond" />Vercel</span>
            <span><i className="logo-shape square" />Layers</span>
            <span><i className="logo-shape triangle" />Vertex</span>
            <span><i className="logo-shape hex" />Catalog</span>
          </div>
        </section>

        <section className="features" id="solutions">
          <div className="section-heading">
            <span>Everything in one place</span>
            <h2>Less busywork. More progress.</h2>
          </div>
          <div className="feature-grid">
            <article>
              <div className="feature-icon purple-icon">◎</div>
              <h3>Plan with clarity</h3>
              <p>Turn ambitious goals into clear projects and achievable tasks.</p>
            </article>
            <article>
              <div className="feature-icon coral-icon">↗</div>
              <h3>Move faster together</h3>
              <p>Keep every conversation, decision, and file right where work happens.</p>
            </article>
            <article>
              <div className="feature-icon green-icon">✦</div>
              <h3>Stay in the flow</h3>
              <p>AI-powered summaries and updates keep everyone focused.</p>
            </article>
          </div>
        </section>

        <section className="cta-section" id="pricing">
          <div>
            <span>Start today</span>
            <h2>Make room for your<br />best work.</h2>
          </div>
          <a href="#signup">Get started for free <b>→</b></a>
        </section>
      </main>

      <footer id="resources">
        <a className="brand footer-brand" href="#">
          <span className="brand-mark"><span /><span /><span /></span>
          Lumora
        </a>
        <p>© 2026 Lumora, Inc.</p>
        <div>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
      </footer>
    </div>
  )
}

export default App
