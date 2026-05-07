import { useState } from 'react'
import './index.css'

function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21.5 6.5C21.5 6.5 21.3 5.1 20.7 4.5C19.9 3.7 19.0 3.7 18.6 3.6C16.2 3.5 12 3.5 12 3.5C12 3.5 7.8 3.5 5.4 3.6C5.0 3.7 4.1 3.7 3.3 4.5C2.7 5.1 2.5 6.5 2.5 6.5C2.5 6.5 2.3 8.0 2.3 9.5V11.5C2.3 13.0 2.5 14.5 2.5 14.5C2.5 14.5 2.7 15.9 3.3 16.5C4.1 17.3 5.2 17.3 5.6 17.4C7.0 17.5 12 17.5 12 17.5C12 17.5 16.2 17.5 18.6 17.4C19.0 17.3 19.9 17.3 20.7 16.5C21.3 15.9 21.5 14.5 21.5 14.5C21.5 14.5 21.7 13.0 21.7 11.5V9.5C21.7 8.0 21.5 6.5 21.5 6.5Z" fill="#ff004f"/>
              <path d="M9.5 12.5L15.5 9.5L9.5 6.5V12.5Z" fill="white"/>
          </svg>
          <span className="logo-text">YT Thumb Dummy</span>
        </div>
        <a href="#download" className="btn-secondary">Get Extension</a>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <div className="badge">v1.0 is Live in Chrome</div>
          <h1 className="hero-title">Custom YouTube Thumbnails <span className="highlight">on the Fly</span></h1>
          <p className="hero-subtitle">
            Preview, test, and render your custom YouTube thumbnails and titles directly in your live YouTube feed. See exactly how your videos stack up before you ever publish.
          </p>
          <div className="action-group">
            <button className="btn-primary" onClick={() => window.location.href="#download"}>
              Download for Chrome
            </button>
            <button className="btn-outline">Watch Demo</button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="glass-card">
            {/* The Remotion video will eventually go here */}
            <div className="video-placeholder">
               <video className="promo-video" loop autoPlay muted playsInline>
                  <source src="/promo.mp4" type="video/mp4" />
                  Visual Demo Unavaliable
               </video>
            </div>
          </div>
          
          <div className="decorations">
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
          </div>
        </div>
      </main>

      <section className="features">
        <div className="feature-card">
          <div className="feat-icon">🎯</div>
          <h3>Pixel-Perfect Previews</h3>
          <p>The smartest way to A/B test thumbnail designs seamlessly in true YouTube margins and grids.</p>
        </div>
        <div className="feature-card">
          <div className="feat-icon">⚡</div>
          <h3>Real-time Injection</h3>
          <p>By-pass sluggish network re-loads. Inject high-res thumbnails instantly onto the page without wiping standard DOM.</p>
        </div>
        <div className="feature-card">
          <div className="feat-icon">🛡️</div>
          <h3>100% Client Side</h3>
          <p>Everything renders perfectly through internal browser storage and overlays. Your data never leaves Chrome.</p>
        </div>
      </section>
      
      <footer className="footer">
        <p>&copy; 2026 YT Thumb Dummy. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
