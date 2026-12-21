import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Pricing.css'
import { LINE_OA_URL, track } from '../config'

export default function Pricing() {
  const { t, i18n } = useTranslation()
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly')
  const pricing = t('pricing', { returnObjects: true }) as any
  const tiers = pricing.tiers as Array<{
    id: string
    name: string
    tagline: string
    description: string
    priceMonthly: number
    priceYearly: number
    currencySymbol: string
    features: string[]
    ctaText: string
    ctaLink: string
    highlighted: boolean
    badge?: string
  }>

  // Helper: Get localized period label
  const getPeriodLabel = (cycle: 'monthly' | 'yearly'): string => {
    if (i18n.language === 'th') {
      return cycle === 'monthly' ? '/เดือน' : '/ปี'
    }
    return cycle === 'monthly' ? '/month' : '/year'
  }

  // Helper: Get monthly estimate for yearly billing
  const getMonthlyEstimate = (yearlyPrice: number): string => {
    const monthly = Math.round(yearlyPrice / 12)
    if (i18n.language === 'th') {
      return `≈ ${monthly} บาท/เดือน`
    }
    return `≈ ฿${monthly.toLocaleString()}/month`
  }

  return (
    <section id="pricing" className="pricing-section section-pad">
      <div className="content-wrap">
        <div className="section-heading">
          <span className="section-kicker">{pricing.kicker}</span>
          <h2>{pricing.title}</h2>
          <p>{pricing.subtitle}</p>
        </div>

        {/* Billing Toggle */}
        <div className="pricing-toggle">
          <button
            className={`toggle-btn ${billingCycle === 'monthly' ? 'active' : ''}`}
            onClick={() => setBillingCycle('monthly')}
          >
            {pricing.billingToggle.monthly}
          </button>
          <button
            className={`toggle-btn ${billingCycle === 'yearly' ? 'active' : ''}`}
            onClick={() => setBillingCycle('yearly')}
          >
            {pricing.billingToggle.yearly}
            <span className="toggle-badge">{pricing.billingToggle.saveBadge}</span>
          </button>
        </div>

        {/* Pricing Cards Grid */}
        <div className="pricing-grid">
          {tiers.map((tier) => {
            const currentPrice =
              billingCycle === 'monthly' ? tier.priceMonthly : tier.priceYearly

            return (
              <article
                key={tier.id}
                className={`pricing-card neon-glass-card ${tier.highlighted ? 'pricing-card-highlighted' : ''}`}
              >
                {tier.badge && (
                  <div className="pricing-card-badge">
                    <span className="badge-star">⭐</span>
                    {tier.badge}
                  </div>
                )}

                <div className="pricing-card-header">
                  <h3>{tier.name}</h3>
                  <p className="pricing-tagline">{tier.tagline}</p>
                </div>

                <p className="pricing-description">{tier.description}</p>

                <div className="pricing-price-section">
                  <div className="pricing-price">
                    <span className="currency">{tier.currencySymbol}</span>
                    <span className="amount">{currentPrice.toLocaleString()}</span>
                    <span className="period">{getPeriodLabel(billingCycle)}</span>
                  </div>
                  {tier.priceMonthly && (
                    <p className="pricing-subtext">
                      {billingCycle === 'yearly' && getMonthlyEstimate(tier.priceYearly)}
                    </p>
                  )}
                </div>

                <ul className="pricing-features neon-features">
                  {tier.features.map((feature) => (
                    <li key={feature}>
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a href={tier.ctaLink} className="btn-neon btn-neon-fill" onClick={() => track('cta_register', { location: 'pricing', plan: tier.name })}>
                  {tier.ctaText}
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            )
          })}
        </div>

        <p className="pricing-note">{pricing.notes.supportNote}</p>
        <p className="pricing-note" style={{ marginTop: '0.75rem' }}>
          ยังไม่แน่ใจว่าแพ็กเกจไหนเหมาะ?{' '}
          <a href={LINE_OA_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('cta_line', { location: 'pricing' })} style={{ color: 'var(--neon-cyan)', fontWeight: 700 }}>
            คุยกับทีมใน LINE
          </a>
        </p>
      </div>
    </section>
  )
}
