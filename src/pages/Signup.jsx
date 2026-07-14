import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import styles from './Signup.module.css'

export function Signup({ t }) {
  const [searchParams] = useSearchParams()
  const [email, setEmail] = useState('')
  const [discordServer, setDiscordServer] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const p = t.pages.signup

  // Match o plano vindo da query string (?plan=Pro) com os planos existentes.
  const plan = useMemo(() => {
    const requested = (searchParams.get('plan') || '').toLowerCase()
    return (
      t.pricing.plans.find((pl) => pl.name.toLowerCase() === requested) ||
      t.pricing.plans[0]
    )
  }, [searchParams, t])

  const isFree = plan.price === '0'

  function handleSubmit(e) {
    e.preventDefault()

    // TODO(stripe): quando a integração estiver pronta, substituir isto por:
    // 1. POST para a tua Netlify Function (ex: /.netlify/functions/create-checkout-session)
    //    enviando { plan: plan.name, email, discordServer }
    // 2. A function cria a Stripe Checkout Session e devolve a session.url
    // 3. window.location.href = session.url  (redireciona para o Stripe Checkout)
    // Para o plano Free, mantém este fluxo (sem Stripe) e cria o workspace diretamente.
    setSubmitted(true)
  }

  return (
    <main className={styles.wrap}>
      <div className={styles.inner}>
        <Link to="/#pricing" className={styles.backLink}>
          <span aria-hidden="true">←</span> {t.pages.back}
        </Link>

        <div className={styles.card}>
          {submitted ? (
            <>
              <div className={styles.successIcon} aria-hidden="true">✓</div>
              <h1 className={styles.title}>{p.successTitle}</h1>
              <p className={styles.sub}>{p.successBody}</p>
              <Link to="/" className="btn-secondary" style={{ marginTop: '24px', width: '100%' }}>
                {p.backHome}
              </Link>
            </>
          ) : (
            <>
              <h1 className={styles.title}>{p.title}</h1>
              <p className={styles.sub}>
                {isFree ? p.subFree : p.subPlan.replace('{plan}', plan.name).replace('{price}', plan.price)}
              </p>
              <Link to="/#pricing" className={styles.changePlan}>{p.changePlan}</Link>

              <form onSubmit={handleSubmit}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="signup-email">{p.emailLabel}</label>
                  <input
                    id="signup-email"
                    type="email"
                    required
                    className={styles.input}
                    placeholder={p.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="signup-discord">{p.discordLabel}</label>
                  <input
                    id="signup-discord"
                    type="text"
                    required
                    className={styles.input}
                    placeholder={p.discordPlaceholder}
                    value={discordServer}
                    onChange={(e) => setDiscordServer(e.target.value)}
                  />
                </div>

                <button type="submit" className={`btn-primary ${styles.submit}`}>
                  {isFree ? p.submitFree : p.submitPaid}
                </button>
              </form>

              {!isFree && <p className={styles.disclaimer}>{p.disclaimer}</p>}
            </>
          )}
        </div>
      </div>
    </main>
  )
}
