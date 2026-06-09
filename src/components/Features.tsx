import React from 'react'
import './Features.css'

const Features: React.FC = () => {
  const features = [
    {
      icon: '📰',
      title: 'Forex News',
      description: 'Stay informed with the latest financial news and market updates from trusted sources around the world.'
    },
    {
      icon: '💱',
      title: 'Currency Converter',
      description: 'Convert between multiple currencies with real-time exchange rates at your fingertips.'
    },
    {
      icon: '📊',
      title: 'Market Overview',
      description: 'Track major market indices and get a quick glance at the financial market performance.'
    },
    {
      icon: '⚡',
      title: 'Fast & Reliable',
      description: 'Designed for speed and reliability, providing you with information when you need it most.'
    },
    {
      icon: '📱',
      title: 'Mobile First',
      description: 'Optimized for both iOS and Android, giving you the best experience on any device.'
    },
    {
      icon: '🔒',
      title: 'Privacy First',
      description: 'Your data is protected. We respect your privacy and never share your information.'
    }
  ]

  return (
    <section className="features">
      <div className="features-container">
        <h2 className="features-title">Powerful Features</h2>
        <p className="features-subtitle">
          Everything you need to stay on top of the financial markets
        </p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
