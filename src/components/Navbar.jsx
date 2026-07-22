import { useState, useEffect, useCallback } from 'react'
import './Navbar.css'

const NAV_LINKS = [
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const smoothScroll = useCallback((e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const id = href.slice(1)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  useEffect(() => {
    setLoaded(true)

    document.documentElement.style.setProperty('--nav-height', '76px')

    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = NAV_LINKS.map((link) => link.href.slice(1))
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(id)
          return
        }
      }
      setActiveSection('')
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on escape
  useEffect(() => {
    if (!menuOpen) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [menuOpen])

  return (
    <>
      <nav
        className={`site-nav${scrolled ? ' site-nav--scrolled' : ''}${loaded ? ' site-nav--loaded' : ''}${menuOpen ? ' site-nav--menu-open' : ''}`}
        aria-label="Primary navigation"
      >
        <a className="brand" href="#home" onClick={(e) => smoothScroll(e, '#home')}>
          <span className="brand__icon" aria-hidden="true">{'</>'}</span>
          <span className="brand__text">
            Dravya <span className="brand__highlight">Shah</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="nav-links nav-links--desktop">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => smoothScroll(e, link.href)}
              className={activeSection === link.href.slice(1) ? 'nav-link--active' : ''}
            >
              <span className="nav-link__dot" aria-hidden="true" />
              <span className="nav-link__label">{link.label}</span>
              <span className="nav-link__underline" aria-hidden="true" />
            </a>
          ))}
          <a
            className="nav-resume-btn"
            href="https://drive.google.com/file/d/1TrKjL8hswVoDIXHg4NH5kxznuycamZMr/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Resume
          </a>
        </div>

        {/* Hamburger toggle (mobile) */}
        <button
          className={`nav-hamburger${menuOpen ? ' nav-hamburger--open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="nav-hamburger__line" />
          <span className="nav-hamburger__line" />
          <span className="nav-hamburger__line" />
        </button>
      </nav>

      {/* Mobile drawer overlay */}
      <div
        className={`nav-overlay${menuOpen ? ' nav-overlay--visible' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <aside
        className={`nav-drawer${menuOpen ? ' nav-drawer--open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="nav-drawer__links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => smoothScroll(e, link.href)}
              className={activeSection === link.href.slice(1) ? 'nav-drawer__link nav-drawer__link--active' : 'nav-drawer__link'}
            >
              <span className="nav-drawer__link-label">{link.label}</span>
              <span className="nav-drawer__link-arrow" aria-hidden="true">&rarr;</span>
            </a>
          ))}
          <a
            className="nav-drawer__resume"
            href="https://drive.google.com/file/d/1TrKjL8hswVoDIXHg4NH5kxznuycamZMr/view?usp=sharing"
            target="_blank"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Resume
          </a>
        </div>
        <div className="nav-drawer__footer">
          <p>&copy; {new Date().getFullYear()} Dravya Shah</p>
        </div>
      </aside>
    </>
  )
}

