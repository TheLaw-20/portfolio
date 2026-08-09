import './hero.css'
import React from 'react'

function Hero({ setActivePage }) {
  return (
    <section className='hero' id="home" aria-label="Hero section">
      <div className='hero__grid' aria-hidden="true" />

      <div className='hero__content'>
        <div className='hero__eyebrow animate-fade-up'>
          <span className='hero__eyebrow-dot' aria-hidden="true" />
          Available for work
        </div>

        <h1 className='hero__title'>
          Got Something<br />
          <span className='hero__title-accent'>to Build?</span>
        </h1>

        <p className='hero__subtitle'>
          I craft clean, purposeful digital experiences — from idea to
          polished product. Let's create something amazing together.
        </p>

        <div className='hero__actions'>
          <button
            id="hero-view-work"
            className='hero__btn-primary'
            onClick={() => setActivePage('Projects')}
          >
            View my work
          </button>
          <button
            id="hero-get-in-touch"
            className='hero__btn-secondary'
            onClick={() => setActivePage('Contact')}
          >
            Get in touch
          </button>
        </div>

        <div className='hero__status'>
          <span>Full-Stack Developer</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '8px' }}>●</span>
          <span>React · Node · UI/UX</span>
        </div>
      </div>

      <div className='hero__scroll' aria-hidden="true">
        <div className='hero__scroll-line' />
        <span>Scroll</span>
      </div>
    </section>
  )
}

export default Hero