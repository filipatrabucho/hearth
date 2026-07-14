import { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

function DashboardPreview({ t }) {
  return (
    <div className={styles.previewWrap}>
      <div className={styles.previewFrame}>
        {/* Browser chrome */}
        <div className={styles.previewTopbar}>
          <span className={styles.dot} style={{ background: '#FF5F57' }} />
          <span className={styles.dot} style={{ background: '#FFBD2E' }} />
          <span className={styles.dot} style={{ background: '#28C840' }} />
          <div className={styles.previewUrl}>{t.preview.url}</div>
        </div>

        {/* Body */}
        <div className={styles.previewBody}>
          {/* Sidebar — escondida em mobile via CSS */}
          <div className={styles.previewSidebar}>
            {t.preview.nav.map((item, i) => (
              <div key={i} className={`${styles.navItem} ${i === 0 ? styles.active : ''}`}>
                <span className={styles.navDot} />
                {item}
              </div>
            ))}
          </div>

          {/* Cards */}
          <div className={styles.previewMain}>
            {/* New members */}
            <div className={styles.previewCard}>
              <div className={styles.cardLabel}>{t.preview.cards[0]}</div>
              <div className={`${styles.cardValue} ${styles.up}`}>+47</div>
              <div className={styles.miniBar}>
                {[30, 55, 40, 75, 60, 85, 100].map((h, i) => (
                  <div key={i} className={styles.bar} style={{
                    height: `${h}%`,
                    background: h >= 75 ? 'var(--purple)' : 'rgba(123,97,255,0.35)',
                  }} />
                ))}
              </div>
            </div>

            {/* Retention */}
            <div className={styles.previewCard}>
              <div className={styles.cardLabel}>{t.preview.cards[1]}</div>
              <div className={styles.cardValue} style={{ color: 'var(--mint)' }}>84%</div>
              <div className={styles.miniBar}>
                {[80, 85, 78, 90, 84, 88, 84].map((h, i) => (
                  <div key={i} className={styles.bar} style={{
                    height: `${h}%`,
                    background: h >= 88 ? 'var(--mint)' : 'rgba(0,212,160,0.3)',
                  }} />
                ))}
              </div>
            </div>

            {/* Tickets */}
            <div className={styles.previewCard}>
              <div className={styles.cardLabel}>{t.preview.cards[2]}</div>
              <div className={styles.cardValue}>12</div>
              <div className={styles.ticketBars}>
                <div className={styles.ticketRow}>
                  <span>{t.preview.ticketLabels[0]}</span><span>8</span>
                </div>
                <div className={styles.progressTrack}>
                  <div className={styles.progressFill} style={{ width: '67%', background: 'var(--purple)' }} />
                </div>
                <div className={styles.ticketRow}>
                  <span>{t.preview.ticketLabels[1]}</span><span>4</span>
                </div>
                <div className={styles.progressTrack}>
                  <div className={styles.progressFill} style={{ width: '33%', background: 'var(--mint)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Hero({ t }) {
  const heroRef = useRef(null)

  // Parallax só em desktop
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    if (mq.matches) return

    const handler = () => {
      const video = heroRef.current?.querySelector('video')
      if (video) video.style.transform = `translateY(${window.scrollY * 0.2}px)`
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <section className={styles.hero} ref={heroRef}>
      {/* Video background */}
      <div className={styles.videoBg} aria-hidden="true">
        <video autoPlay muted loop playsInline>
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className={styles.videoOverlay} />
      </div>

      {/* Content */}
      <div className={styles.content}>
        {/* Badge */}
        <div className={styles.badge}>
          <span className={styles.pulseDot} aria-hidden="true" />
          {t.hero.badge}
        </div>

        {/* Headline — separado em duas linhas garantidas */}
        <h1 className={styles.headline}>
          {t.hero.title}
          <span className={styles.headlineAccent}>{t.hero.titleAccent}</span>
        </h1>

        {/* Sub */}
        <p className={styles.sub}>{t.hero.sub}</p>

        {/* Actions */}
        <div className={styles.actions}>
          <a href="#pricing" className="btn-primary">
            {t.hero.btnPrimary} <span aria-hidden="true">→</span>
          </a>
          <a href="#features" className="btn-secondary">{t.hero.btnSecondary}</a>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          {[
            { value: '+500', label: t.stats.communities },
            { value: '2M+',  label: t.stats.members },
            { value: '98%',  label: t.stats.uptime },
          ].map((s) => (
            <div key={s.label} className={styles.stat}>
              <div className={styles.statValue}>
                <span className={styles.statAccent}>{s.value}</span>
              </div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Dashboard preview */}
        <div className="reveal" style={{ width: '100%', maxWidth: '900px' }}>
          <DashboardPreview t={t} />
        </div>
      </div>
    </section>
  )
}
