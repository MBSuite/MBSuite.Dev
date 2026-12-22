import { LINE_OA_URL, track } from '../config'

const REGISTER_URL = 'https://micro-business-suite.vercel.app/register'

export default function DecisionStrip({ compact = false }: { compact?: boolean }) {
  return (
    <section className="decision-strip" aria-label="ให้ช่วยดูว่าแก้ปัญหาได้ไหม">
      <div className="decision-strip-inner">
        <div>
          <p className="decision-strip-kicker">ไม่ต้องตัดสินใจตอนนี้ก็ได้</p>
          <h2>
            {compact
              ? 'อยากให้ช่วยดูว่าปัญหาของคุณแก้ได้ไหม?'
              : 'ยังไม่แน่ใจว่าแอปไหนตรงปัญหาของคุณ?'}
          </h2>
          <p>
            บอกเราว่าตอนนี้ติดตรงไหน แล้วเราจะช่วยดูว่ามีระบบไหนแก้ได้บ้าง — ไม่บังคับให้ซื้อ
            หรือจะลองใช้งานเองก่อนก็ได้
          </p>
        </div>
        <div className="decision-strip-actions">
          <a href={LINE_OA_URL} target="_blank" rel="noopener noreferrer" className="btn-neon" onClick={() => track('cta_line', { location: 'decision_strip' })}>
            เล่าปัญหาให้เราฟัง (LINE)
          </a>
          <a href={REGISTER_URL} className="btn-neon btn-neon-fill" onClick={() => track('cta_register', { location: 'decision_strip' })}>
            {compact ? 'ลองใช้เองก่อน' : 'ลองใช้ฟรี 30 วัน'}
          </a>
        </div>
      </div>
    </section>
  )
}
