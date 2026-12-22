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
          สำหรับเจ้าของธุรกิจ SME ไทย
        </p>
        <h1 className="hero-cyber-title">ปิดวันยังรวมยอดไม่เสร็จ? คีย์ข้อมูลซ้ำอยู่ทุกเดือน?</h1>
        <span className="hero-cyber-rule" aria-hidden="true" />
        <p className="hero-cyber-subtitle">
          ปัญหาของร้านแต่ละแบบไม่เหมือนกัน เรามีแอปที่ออกแบบมาแก้ตรงจุดนั้น ๆ
          บอกเราว่าตอนนี้ติดอะไร แล้วดูว่าแก้ได้ยังไงก่อนตัดสินใจ
        </p>
        <div className="hero-cyber-cta">
          <a href="#choose-app" className="btn-neon btn-neon-fill" onClick={() => track('cta_choose_app')}>
            ดูว่าปัญหาของคุณตรงกับแอปไหน
          </a>
          <a href={LINE_OA_URL} className="btn-neon" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_line', { location: 'hero' })}>
            เล่าปัญหาให้เราฟัง
          </a>
        </div>
      </div>
    </section>
  )
}
