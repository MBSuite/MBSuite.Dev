import { LINE_OA_URL, track } from '../config'
import './BusinessSelector.css'

const REGISTER_URL = 'https://micro-business-suite.vercel.app/register'

const items = [
  { icon: '🍽️', label: 'ร้านอาหาร / คาเฟ่', sub: 'ระบบ POS ร้านอาหารและคาเฟ่', href: '/documents/products/micro-business-fnb' },
  { icon: '🛒', label: 'ร้านค้าปลีก / POS', sub: 'ระบบขายหน้าร้านและสต็อก', href: '/documents/products/micro-business-retail' },
  { icon: '💊', label: 'ร้านยา', sub: 'ระบบร้านยาและจัดการยา', href: '/documents/products/micro-business-pharmacy' },
  { icon: '🏨', label: 'โรงแรม / ที่พัก', sub: 'ระบบโรงแรมและห้องพัก', href: '/documents/products/micro-business-hotel' },
  { icon: '🔧', label: 'งานบริการ / ช่าง', sub: 'ระบบงานบริการและนัดหมาย', href: '/documents/products/micro-business-service' },
  { icon: '🏠', label: 'ธุรกิจเช่า', sub: 'ระบบบริหารสัญญาเช่า', href: '/documents/products/micro-business-rental' },
  { icon: '📊', label: 'บัญชี / ใบเสนอราคา / ภาษี', sub: 'Core · บัญชีและเอกสารธุรกิจ', href: '/documents/products/micro-business-suite' },
]

export default function BusinessSelector() {
  return (
    <section className="section-pad" id="choose-app">
      <div className="content-wrap">
        <div className="section-heading">
          <span className="section-kicker">เลือกให้ตรงธุรกิจ</span>
          <h2>ธุรกิจคุณแบบไหน? กดเลือกเลย</h2>
          <p>คลิกเพื่อดูรายละเอียดแอป · ทดลองใช้ฟรี 30 วัน · หรือให้ทีมช่วยเลือกใน LINE</p>
        </div>
        <div className="business-selector-grid">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="business-selector-card"
              onClick={() => track('select_business_type', { label: item.label })}
            >
              <span className="business-selector-icon" aria-hidden="true">{item.icon}</span>
              <span className="business-selector-label">{item.label}</span>
              <span className="business-selector-sub">{item.sub}</span>
              <span className="business-selector-cta">เลือกแอปนี้ →</span>
            </a>
          ))}
          <a
            href={LINE_OA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="business-selector-card"
            onClick={() => track('cta_line', { location: 'selector' })}
          >
            <span className="business-selector-icon" aria-hidden="true">💬</span>
            <span className="business-selector-label">ยังไม่แน่ใจ</span>
            <span className="business-selector-sub">ให้ทีมช่วยเลือก / นัดเดโมใน LINE</span>
            <span className="business-selector-cta">แชท LINE →</span>
          </a>
        </div>
        <p style={{ marginTop: '1.25rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '.9rem' }}>
          พร้อมเริ่มเลย?{' '}
          <a href={REGISTER_URL} onClick={() => track('cta_register', { location: 'selector' })} style={{ color: 'var(--neon-cyan)', fontWeight: 700 }}>
            สร้างบัญชีทดลองฟรี 30 วัน →
          </a>
        </p>
      </div>
    </section>
  )
}
