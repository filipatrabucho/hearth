import { Link } from 'react-router-dom'
import styles from './Pages.module.css'

export function Docs({ t }) {
  const p = t.pages.docs

  return (
    <main className={styles.wrap} style={{ maxWidth: '900px' }}>
      <Link to="/" className={styles.backLink}>
        <span aria-hidden="true">←</span> {t.pages.back}
      </Link>

      <div className={styles.comingSoon}>
        <span aria-hidden="true">🛠️</span> {p.comingSoon}
      </div>

      <div className="section-label">{p.label}</div>
      <h1 className="section-title">{p.title}</h1>
      <p className={styles.intro}>{p.sub}</p>

      <div className={styles.docsGrid}>
        {p.sections.map((s) => (
          <div key={s.title} className={styles.docsCard}>
            <span className={styles.docsIcon} aria-hidden="true">{s.icon}</span>
            <h3 className={styles.docsCardTitle}>{s.title}</h3>
            <p className={styles.docsCardDesc}>{s.desc}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
