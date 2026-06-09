import React from 'react'
import './Hero.css'

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-logo">
          <span className="logo-icon">📊</span>
          <h1 className="logo-text">InfoPin</h1>
        </div>
        <h2 className="hero-title">Your Financial Instruments Companion</h2>
        <p className="hero-subtitle">
          Stay updated with the latest forex news, convert currencies, and track market trends all in one place.
        </p>
      </div>
      <div className="hero-visual">
        <div className="app-mockup">
          <div className="phone-frame">
            <div className="phone-screen">
              <div className="mock-header">
                <div className="mock-indicator"></div>
                <div className="mock-title">Forex News</div>
              </div>
              <div className="mock-content">
                <div className="mock-news-item">
                  <div className="mock-news-header">
                    <span className="mock-category">News</span>
                    <span className="mock-time">2h ago</span>
                  </div>
                  <div className="mock-news-title"></div>
                  <div className="mock-news-summary"></div>
                </div>
                <div className="mock-news-item">
                  <div className="mock-news-header">
                    <span className="mock-category">Analysis</span>
                    <span className="mock-time">4h ago</span>
                  </div>
                  <div className="mock-news-title"></div>
                  <div className="mock-news-summary"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
