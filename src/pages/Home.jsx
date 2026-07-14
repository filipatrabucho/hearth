import { useRevealAll } from '../hooks/useReveal'
import { Hero } from '../components/Hero'
import { FeaturesSection, PricingSection, MerchSection, CtaSection } from '../components/Sections'

export function Home({ t }) {
  // Ativa animações de scroll reveal nos .reveal desta página
  useRevealAll()

  return (
    <main>
      <Hero t={t} />
      <FeaturesSection t={t} />
      <PricingSection t={t} />
      <MerchSection t={t} />
      <CtaSection t={t} />
    </main>
  )
}
