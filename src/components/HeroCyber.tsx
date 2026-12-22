import './HeroCyber.css'
import { LINE_OA_URL, track } from '../config'

export default function HeroCyber() {
  return (
    <section className="hero-cyber">
      <div className="hero-cyber-backdrop" aria-hidden="true">
        <span className="hero-cyber-grid" />
        <span className="hero-cyber-glow" />
        <span className="hero-cyber-vignette" />
      </div>
      <div className="hero-cyber-content">
        <p style={{ color: 'var(--neon-cyan)', fontWeight: 700, marginBottom: '.75rem', letterSpacing: '.04em' }}>
          สำหรับ SME ไทย · 8 แอปตรงธุรกิจ · ทดลองใช้ฟรี 30 วัน
        </p>
        <h1 className="hero-cyber-title">เลือกระบบให้ตรงธุรกิจคุณ เลือกเลย ไม่ต้องเดา</h1>
        <span className="hero-cyber-rule" aria-hidden="true" />
        <p className="hero-cyber-subtitle">
          ร้านอาหาร ร้านยา โรงแรม ร้านค้า งานบริการ ธุรกิจเช่า หรือบัญชี/ภาษี — มีแอปพร้อมใช้ตรงงานคุณ
          พร้อมเชื่อมบัญชีในระบบเดียว
        </p>
        <div className="hero-cyber-cta">
          <a href="#choose-app" className="btn-neon btn-neon-fill" onClick={() => track('cta_choose_app')}>
            เลือกแอปของคุณ →
          </a>
          <a href={LINE_OA_URL} className="btn-neon" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_line', { location: 'hero' })}>
            ให้ทีมช่วยเลือก (LINE)
          </a>
        </div>
      </div>
    </section>
  )
}
