import { Link } from 'react-router-dom'
import styles from './Sections.module.css'

/* ─── FEATURES ─── */
export function FeaturesSection({ t }) {
  return (
    <section className={`${styles.section} reveal`} id="features">
      <div className={styles.sectionHead}>
        <div className="section-label">{t.features.label}</div>
        <h2 className="section-title">{t.features.title}</h2>
        <p className="section-sub">{t.features.sub}</p>
      </div>

      <div className={styles.featGrid}>
        {t.features.items.map((item, i) => (
          <div key={i} className={styles.featCard}>
            <div className={styles.featIcon} aria-hidden="true">{item.icon}</div>
            <h3 className={styles.featTitle}>{item.title}</h3>
            <p className={styles.featDesc}>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── PRICING ─── */
export function PricingSection({ t }) {
  return (
    <section className={`${styles.section} reveal`} id="pricing">
      <div className={styles.sectionHead}>
        <div className="section-label">{t.pricing.label}</div>
        <h2 className="section-title">{t.pricing.title}</h2>
      </div>

      <div className={styles.plansGrid}>
        {t.pricing.plans.map((plan) => (
          <div
            key={plan.name}
            className={`${styles.planCard} ${plan.featured ? styles.featured : ''}`}
          >
            {plan.featured && (
              <div className={styles.planBadge}>{t.pricing.popular}</div>
            )}
            <div className={styles.planName}>{plan.name}</div>
            <div className={styles.planPrice}>
              {plan.price === '0' ? (
                <>0<span className={styles.currency}>€</span></>
              ) : (
                <><span className={styles.currency}>€</span>{plan.price}</>
              )}
            </div>
            <div className={styles.planPeriod}>
              {plan.price === '0' ? t.pricing.forever : t.pricing.perMonth}
            </div>
            <ul className={styles.planFeatures}>
              {plan.features.map((f) => (
                <li key={f}>
                  <span className={styles.checkIcon} aria-hidden="true">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to={`/signup?plan=${encodeURIComponent(plan.name)}`}
              className={plan.featured ? styles.planCtaFeatured : styles.planCta}
            >
              {plan.price === '0' ? t.pricing.ctaFree : t.pricing.ctaTrial}
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── MERCH ─── */
export function MerchSection({ t }) {
  return (
    <div className={styles.merchSection} id="merch">
      <div className={`${styles.merchInner} reveal`}>
        {/* Left */}
        <div className={styles.merchLeft}>
          <div className="section-label">{t.merch.label}</div>
          <h2 className="section-title">{t.merch.title}</h2>
          <p className="section-sub">{t.merch.sub}</p>

          <div className={styles.merchTags}>
            {t.merch.tags.map((tag) => (
              <span key={tag} className={styles.merchTag}>{tag}</span>
            ))}
          </div>

          <a href="#" className="btn-primary" style={{ marginTop: '32px', display: 'inline-flex' }}>
            {t.merch.cta} <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Right — tier cards */}
        <div className={styles.merchGrid}>
          {t.merch.tiers.map((tier, i) => (
            <div key={i} className={`${styles.merchCard} ${i === 3 ? styles.merchCardAccent : ''}`}>
              <span className={styles.merchCardIcon} aria-hidden="true">{tier.icon}</span>
              <span className={styles.merchCardLabel}>{tier.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── CTA FINAL ─── */
export function CtaSection({ t }) {
  return (
    <div className={`${styles.ctaSection} reveal`}>
      <div className={styles.ctaGlow} aria-hidden="true" />
      <h2 className={`${styles.ctaTitle} display`}>
        {t.cta.title}
        <br />
        <em className={styles.ctaAccent}>{t.cta.titleAccent}</em>
      </h2>
      <p className={styles.ctaSub}>{t.cta.sub}</p>
      <div className={styles.ctaActions}>
        <a href="#pricing" className="btn-primary">
          {t.cta.btnPrimary} <span aria-hidden="true">→</span>
        </a>
        <a href="https://discord.gg/hearth" target="_blank" rel="noreferrer" className="btn-secondary">
          {t.cta.btnSecondary}
        </a>
      </div>
    </div>
  )
}

/* ─── FOOTER ─── */
export function Footer({ t }) {
  const footerLinks = [
    { label: t.footer.links[0], href: '/terms', external: false },
    { label: t.footer.links[1], href: '/privacy', external: false },
    { label: t.footer.links[2], href: '/docs', external: false },
    { label: t.footer.links[3], href: 'https://discord.gg/hearth', external: true },
  ]

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerLogo}>
          <div className={styles.footerLogoMark} aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
              <path d="M8 2L13 6V14H10V10H6V14H3V6L8 2Z" fill="white" />
            </svg>
          </div>
          Hearth
        </div>
        <p className={styles.footerCopy}>{t.footer.copy}</p>
        <nav className={styles.footerLinks} aria-label="Footer">
          {footerLinks.map((l) =>
            l.external ? (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
            ) : (
              <Link key={l.label} to={l.href}>{l.label}</Link>
            )
          )}
        </nav>
      </div>
    </footer>
  )
}
