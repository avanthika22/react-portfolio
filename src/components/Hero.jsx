import React from 'react'
import myphoto from '../assets/myphoto.jpg'

export default function Hero() {
  return (
    <div className="container hero">
      <div>
        <span className="badge">
          👋 Hi, I’m <strong style={{ marginLeft: 6 }}>Avanthika Kanna</strong>
        </span>
        <h1>Building delightful digital experiences through code & craft</h1>
        <p>
          Full-stack developer focused on React, Java, and cloud-native systems.
          I believe great software should be fast, intuitive, and thoughtfully
          engineered—where every API, pixel, and interaction works in harmony.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          <a className="cta primary" href="#experience">See My Work →</a>
          <a className="cta secondary" href="#contact">Contact Me</a>
        </div>
      </div>

      <div className="hero-visual">
        <img src={myphoto} alt="Avanthika Kanna" className="profile-photo" />
      </div>
    </div>
  )
}
