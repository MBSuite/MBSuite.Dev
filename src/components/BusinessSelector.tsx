import { LINE_OA_URL, track } from '../config'

const items = [
  { icon: '🍽️', label: 'ร้านอาหาร / คาเฟ่', app: 'Micro-Business-FNB', href: '/documents/products/micro-business-fnb' },
  { icon: '🛒', label: 'ร้านค้าปลีก / POS', app: 'Micro-Business-Retail', href: '/documents/products/micro-business-retail' },
  { icon: '💊', label: 'ร้านยา', app: 'Micro-Business-Pharmacy', href: '/documents/products/micro-business-pharmacy' },
  { icon: '🏨', label: 'โรงแรม / ที่พัก', app: 'Micro-Business-Hotel', href: '/documents/products/micro-business-hotel' },
  { icon: '🔧', label: 'งานบริการ / ช่าง', app: 'Micro-Business-Service', href: '/documents/products/micro-business-service' },
  { icon: '🏠', label: 'ธุรกิจเช่า', app: 'Micro-Business-Rental', href: '/documents/products/micro-business-rental' },
  { icon: '📊', label: 'บัญชี / ใบเสนอราคา / ภาษี', app: 'Micro-Business-Suite (Core)', href: '/documents/products/micro-business-suite' },
  { icon: '💬', label: 'ยังไม่แน่ใจ', app: 'คุยกับทีมใน LINE', href: LINE_OA_URL, external: true },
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.9rem' }}>
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="content-card"
              onClick={() => track('select_business_type', { label: item.label, app: item.app })}
              style={{ display: 'grid', gap: '.35rem', textDecoration: 'none', color: 'inherit', minHeight: 44 }}
            >
              <div style={{ fontSize: '1.6rem' }} aria-hidden="true">{item.icon}</div>
              <strong style={{ fontSize: '1rem', lineHeight: 1.4 }}>{item.label}</strong>
              <span style={{ color: 'var(--text-secondary)', fontSize: '.88rem', lineHeight: 1.6 }}>{item.app}</span>
              <span style={{ color: 'var(--neon-cyan)', fontSize: '.85rem', fontWeight: 700, marginTop: '.25rem' }}>
                {item.external ? 'แชท LINE →' : 'ดูรายละเอียด →'}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
