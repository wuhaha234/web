import React from 'react'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'
import './App.css'

const App: React.FC = () => {
  return (
    <div className="app">
      <Hero />
      <Features />
      <Footer />
    </div>
  )
}

export default App
