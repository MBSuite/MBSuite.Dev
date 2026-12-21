import { useTranslation } from 'react-i18next'
import './CTA.css'
import { LINE_OA_URL, track } from '../config'

export default function CTA() {
  const { t } = useTranslation()

  return (
    <section className="cta-section">
      <div className="content-wrap cta-inner">
        <h2>{t('cta.title')}</h2>
        <p>{t('cta.subtitle')}</p>
        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="https://micro-business-suite.vercel.app/register" className="btn-neon btn-neon-fill" onClick={() => track('cta_register', { location: 'bottom_cta' })}>
            {t('cta.button')}
          </a>
          <a href={LINE_OA_URL} className="btn-neon" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_line', { location: 'bottom_cta' })}>
            คุยกับทีมใน LINE
          </a>
        </div>
      </div>
    </section>
  )
}
