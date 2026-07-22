import { useRef, useEffect, useState } from 'react'
import './HeroSection.css'

export default function HeroSection() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={`hero-section${visible ? ' hero-section--visible' : ''}`} id="home" ref={ref}>
      <div className="hero-mesh" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-status">
            <span className="hero-status__dot" />
            <span className="hero-status__text">Available for work</span>
          </div>
          <h1 className="hero-heading">
            <span className="hero-heading__greeting">Hi, I'm</span>
            <span className="hero-heading__name">Dravya Shah</span>
          </h1>
          <div className="hero-role">
            <span className="hero-role__text">Front-End &amp; Shopify Developer</span>
          </div>
          <p className="hero-bio">
            Building responsive storefronts &amp; polished web interfaces
            with modern front-end tools and Shopify expertise.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="mailto:dravyshah9550@gmail.com">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Email Me
            </a>
            <a className="secondary-action" href="https://github.com/Dravyashah05" target="_blank" rel="noreferrer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
              GitHub
            </a>
          </div>
        </div>
      </div>
      <div className="hero-scroll">
        <span className="hero-scroll__text">Scroll</span>
        <svg className="hero-scroll__arrow" width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="8" y1="2" x2="8" y2="18" />
          <polyline points="2,12 8,18 14,12" />
        </svg>
      </div>
    </section>
  )
}
