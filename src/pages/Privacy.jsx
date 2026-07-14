import { Link } from 'react-router-dom'
import styles from './Pages.module.css'

export function Privacy({ t }) {
  const p = t.pages.privacy

  return (
    <main className={styles.wrap}>
      <Link to="/" className={styles.backLink}>
        <span aria-hidden="true">←</span> {t.pages.back}
      </Link>

      <div className="section-label">{p.label}</div>
      <h1 className="section-title">{p.title}</h1>
      <div className={styles.updated}>{p.updated}</div>
      <p className={styles.intro}>{p.intro}</p>

      {p.sections.map((s) => (
        <div key={s.title} className={styles.block}>
          <h2 className={styles.blockTitle}>{s.title}</h2>
          <p className={styles.blockBody}>{s.body}</p>
        </div>
      ))}
    </main>
  )
}
