import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

export function Navbar({ lang, setLang, t }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      {/* Logo */}
      <Link to="/" className={styles.logo}>
        <div className={styles.logoMark} aria-hidden="true">
          <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
            <path d="M8 2L13 6V14H10V10H6V14H3V6L8 2Z" fill="white" />
          </svg>
        </div>
        Hearth
      </Link>

      {/* Desktop links */}
      <div className={styles.links}>
        <Link to="/#features">{t.nav.features}</Link>
        <Link to="/#pricing">{t.nav.pricing}</Link>
        <Link to="/#merch">{t.nav.merch}</Link>
        <Link to="/docs">{t.nav.docs}</Link>
      </div>

      {/* Right side */}
      <div className={styles.right}>
        {/* Language toggle */}
        <div className={styles.langToggle} role="group" aria-label="Language">
          <button
            className={`${styles.langBtn} ${lang === 'en' ? styles.active : ''}`}
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
          <button
            className={`${styles.langBtn} ${lang === 'pt' ? styles.active : ''}`}
            onClick={() => setLang('pt')}
            aria-pressed={lang === 'pt'}
          >
            PT
          </button>
        </div>

        <Link to="/#pricing" className={`btn-primary ${styles.navCta}`}>
          {t.nav.cta}
        </Link>

        {/* Hamburger (mobile) */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <Link to="/#features" onClick={() => setMenuOpen(false)}>{t.nav.features}</Link>
          <Link to="/#pricing" onClick={() => setMenuOpen(false)}>{t.nav.pricing}</Link>
          <Link to="/#merch" onClick={() => setMenuOpen(false)}>{t.nav.merch}</Link>
          <Link to="/docs" onClick={() => setMenuOpen(false)}>{t.nav.docs}</Link>

          <Link to="/#pricing" onClick={() => setMenuOpen(false)} className={`btn-primary ${styles.mobileCta}`}>
            {t.nav.cta}
          </Link>

          <div className={styles.mobileLang}>
            <button className={lang === 'en' ? styles.active : ''} onClick={() => { setLang('en'); setMenuOpen(false) }}>EN</button>
            <button className={lang === 'pt' ? styles.active : ''} onClick={() => { setLang('pt'); setMenuOpen(false) }}>PT</button>
          </div>
        </div>
      )}
    </nav>
  )
}
