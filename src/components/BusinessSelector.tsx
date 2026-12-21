import { LINE_OA_URL, track } from '../config'
import './BusinessSelector.css'

const items = [
  { icon: '🍽️', label: 'ร้านอาหาร / คาเฟ่', sub: 'ระบบ POS ร้านอาหารและคาเฟ่', href: '/documents/products/micro-business-fnb' },
  { icon: '🛒', label: 'ร้านค้าปลีก / POS', sub: 'ระบบขายหน้าร้านและสต็อก', href: '/documents/products/micro-business-retail' },
  { icon: '💊', label: 'ร้านยา', sub: 'ระบบร้านยาและจัดการยา', href: '/documents/products/micro-business-pharmacy' },
  { icon: '🏨', label: 'โรงแรม / ที่พัก', sub: 'ระบบโรงแรมและห้องพัก', href: '/documents/products/micro-business-hotel' },
  { icon: '🔧', label: 'งานบริการ / ช่าง', sub: 'ระบบงานบริการและนัดหมาย', href: '/documents/products/micro-business-service' },
  { icon: '🏠', label: 'ธุรกิจเช่า', sub: 'ระบบบริหารสัญญาเช่า', href: '/documents/products/micro-business-rental' },
  { icon: '📊', label: 'บัญชี / ใบเสนอราคา / ภาษี', sub: 'Core · บัญชีและเอกสารธุรกิจ', href: '/documents/products/micro-business-suite' },
  { icon: '💬', label: 'ยังไม่แน่ใจ', sub: 'คุยกับทีมใน LINE', href: LINE_OA_URL, external: true },
]

export default function BusinessSelector() {
  return (
    <section className="section-pad" id="choose-app">
      <div className="content-wrap">
        <div className="section-heading">
          <span className="section-kicker">เลือกให้ตรงธุรกิจ</span>
          <h2>ธุรกิจคุณแบบไหน? เลือกแอปที่ใช่</h2>
          <p>เริ่มจากแอปที่ตรงงานของคุณ แล้วค่อยเชื่อมบัญชี/ภาษีตอนพร้อม — ทดลองใช้ฟรี 30 วัน</p>
        </div>
        <div className="business-selector-grid">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="business-selector-card"
              onClick={() => track('select_business_type', { label: item.label })}
            >
              <span className="business-selector-icon" aria-hidden="true">{item.icon}</span>
              <span className="business-selector-label">{item.label}</span>
              <span className="business-selector-sub">{item.sub}</span>
              <span className="business-selector-cta">
                {item.external ? 'แชท LINE →' : 'ดูรายละเอียด →'}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
