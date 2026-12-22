import { LINE_OA_URL, track } from '../config'

const REGISTER_URL = 'https://micro-business-suite.vercel.app/register'

export default function DecisionStrip({ compact = false }: { compact?: boolean }) {
  return (
    <section className="decision-strip" aria-label="พร้อมเริ่มใช้งาน">
      <div className="decision-strip-inner">
        <div>
          <p className="decision-strip-kicker">พร้อมแล้ว?</p>
          <h2>{compact ? 'เริ่มทดลองใช้ฟรี 30 วันเลย' : 'เลือกแอปได้แล้ว — เริ่มใช้งานได้ทันที'}</h2>
          <p>ไม่ต้องรอติดตั้ง ไม่ต้องมีทีม IT · ถ้ายังไม่แน่ใจ คุยกับทีมใน LINE ได้เลย</p>
        </div>
        <div className="decision-strip-actions">
          <a href={REGISTER_URL} className="btn-neon btn-neon-fill" onClick={() => track('cta_register', { location: 'decision_strip' })}>
            ทดลองใช้ฟรี 30 วัน →
          </a>
          <a href={LINE_OA_URL} target="_blank" rel="noopener noreferrer" className="btn-neon" onClick={() => track('cta_line', { location: 'decision_strip' })}>
            สอบถาม/นัดเดโมใน LINE
          </a>
        </div>
      </div>
    </section>
  )
}
