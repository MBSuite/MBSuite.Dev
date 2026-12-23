import { LINE_OA_URL, track } from '../config'
import './BusinessSelector.css'

const items = [
  {
    icon: '🍽️',
    label: 'ออเดอร์ครัว กับบิลหน้าร้านไม่ตรงกัน',
    sub: 'เรารวมรับออเดอร์ งานครัว และคิดเงินไว้ในระบบเดียว ของเสีย/ต้นทุนอาหารเห็นได้ทุกวัน',
    href: '#/documents/products/micro-business-fnb',
  },
  {
    icon: '🛒',
    label: 'สต็อกหน้าร้านไม่ตรง ของหมดก่อนรู้ตัว',
    sub: 'เราตัดสต็อกทันทีตอนขาย แล้วสรุปยอดขาย สินค้าใกล้หมดให้ดูได้',
    href: '#/documents/products/micro-business-retail',
  },
  {
    icon: '💊',
    label: 'ล็อตยา วันหมดอายุ ใบสั่งยาตามไม่ทัน',
    sub: 'เราจัดทะเบียนยาตามล็อตและวันหมดอายุ พร้อมเก็บใบสั่งยาให้ตรวจย้อนกลับได้',
    href: '#/documents/products/micro-business-pharmacy',
  },
  {
    icon: '🏨',
    label: 'ห้องว่าง ห้องจอง งานแม่บ้าน สับสน',
    sub: 'เรารวมสถานะห้อง การจอง และงานแม่บ้านไว้ในหน้าเดียว เห็นสิ่งที่ต้องทำทันที',
    href: '#/documents/products/micro-business-hotel',
  },
  {
    icon: '🔧',
    label: 'นัดหมายงานกับสัญญาบริการหลุด',
    sub: 'เราเก็บนัดหมาย สัญญา และแจ้งเตือนไว้ที่เดียว ไม่ต้องพึ่งสมุดหรือแชท',
    href: '#/documents/products/micro-business-service',
  },
  {
    icon: '🏠',
    label: 'งวดค่าเช่า งานซ่อม สัญญากระจัดกระจาย',
    sub: 'เรารวมทรัพย์สิน สัญญา งวดค่าเช่า และงานซ่อมไว้ในระบบเดียว',
    href: '#/documents/products/micro-business-rental',
  },
  {
    icon: '📊',
    label: 'เอกสารขาย ค่าใช้จ่าย ภาษี ต้องคีย์ซ้ำ',
    sub: 'เราทำใบเสนอราคา → ใบแจ้งหนี้ → รับชำระ แล้วจัดทำรายการบัญชีให้โดยอัตโนมัติ',
    href: '#/documents/products/micro-business-suite',
  },
]

export default function BusinessSelector() {
  return (
    <section className="section-pad" id="choose-app">
      <div className="content-wrap">
        <div className="section-heading">
          <span className="section-kicker">เริ่มจากปัญหาของคุณ</span>
          <h2>ตอนนี้ร้านคุณติดตรงไหน?</h2>
          <p>เลือกปัญหาที่เจอ แล้วดูว่าเราแก้ไขให้ได้อย่างไร — ไม่บังคับให้ซื้อ</p>
        </div>
        <div className="business-selector-grid">
          {items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="business-selector-card"
              onClick={() => track('select_problem', { problem: item.label })}
            >
              <span className="business-selector-icon" aria-hidden="true">{item.icon}</span>
              <span className="business-selector-label">{item.label}</span>
              <span className="business-selector-sub">{item.sub}</span>
              <span className="business-selector-cta">ดูวิธีที่เราแก้ →</span>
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
            <span className="business-selector-label">ปัญหาของคุณไม่ตรงในนี้?</span>
            <span className="business-selector-sub">เล่าให้เราฟัง แล้วช่วยดูว่ามีระบบไหนแก้ได้</span>
            <span className="business-selector-cta">คุยกับเราใน LINE →</span>
          </a>
        </div>
      </div>
    </section>
  )
}
