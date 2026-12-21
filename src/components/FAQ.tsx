import { useTranslation } from 'react-i18next'
import './FAQ.css'
import { LINE_OA_URL, track } from '../config'

export default function FAQ() {
  const { t } = useTranslation()
  const items = t('faq.items', { returnObjects: true }) as Array<{ q: string; a: string }>

  return (
    <section id="faq" className="faq-section section-pad">
      <div className="content-wrap">
        <div className="section-heading">
          <span className="section-kicker">{t('faq.kicker')}</span>
          <h2>{t('faq.title')}</h2>
          <p>{t('faq.subtitle')}</p>
        </div>
        <div className="faq-list">
          {items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        <p style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          ยังมีคำถาม?{' '}
          <a href={LINE_OA_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('cta_line', { location: 'faq' })} style={{ color: 'var(--neon-cyan)', fontWeight: 700 }}>
            คุยกับทีมใน LINE
          </a>
        </p>
      </div>
    </section>
  )
}

