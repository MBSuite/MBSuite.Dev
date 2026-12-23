import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const CONTACT_EMAIL = "grids@microtronic.biz"
const COMPANY = 'บริษัท ไมโครทรอนิก (ไทยแลนด์) จำกัด (MICROTRONIC (THAILAND) CO., LTD.)'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="content-card" style={{ marginBottom: '1.25rem' }}>
      <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '.4rem' }}>{title}</h2>
      <div style={{ display: 'grid', gap: '.4rem', lineHeight: 1.6 }}>{children}</div>
    </section>
  )
}

function LegalShell({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) {
  useEffect(() => {
    document.title = `${title} | MBSuite`
  }, [title])
  return (
    <div className="content-wrap" style={{ padding: '2rem 0 4rem', maxWidth: '52rem' }}>
      <a className="article-back-link" href="#/">← กลับหน้าแรก</a>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '1rem 0 .25rem' }}>{title}</h1>
      {updated ? <p style={{ color: '#9ca3af', fontSize: '.85rem', marginBottom: '1.5rem' }}>ปรับปรุงล่าสุด: {updated}</p> : null}
      {children}
    </div>
  )
}

export function TermsPage() {
  return (
    <LegalShell title="ข้อกำหนดการให้บริการ" updated="21 ธันวาคม 2569">
      <Section title="1. การให้บริการ">
        <p>{COMPANY} ให้บริการซอฟต์แวร์แบบสมัครใช้ (SaaS) ภายใต้แบรนด์ MBSuite การใช้งานถือว่ายอมรับข้อกำหนดนี้</p>
      </Section>
      <Section title="2. บัญชีผู้ใช้">
        <p>ผู้ใช้ต้องให้ข้อมูลที่ถูกต้อง รักษารหัสผ่านและคีย์เชื่อมต่อเป็นความลับ และรับผิดชอบการใช้งานภายใต้บัญชีของตน</p>
      </Section>
      <Section title="3. การใช้งานที่ห้าม">
        <p>ห้ามใช้ผิดกฎหมาย พยายามเข้าถึงข้อมูลของร้านอื่น รบกวนระบบ หรือดัดแปลง/ทำสำเนาซอฟต์แวร์โดยไม่ได้รับอนุญาต</p>
      </Section>
      <Section title="4. ค่าบริการและ license">
        <p>ค่าบริการเป็นไปตามแพ็กเกจ จำนวนสาขา และจำนวนผู้ใช้ ณ เวลาสมัครหรือต่ออายุ license ที่หมดอายุจะเข้าสู่โหมดอ่านอย่างเดียว</p>
      </Section>
      <Section title="5. ข้อมูลของร้านค้า">
        <p>ข้อมูลธุรกิจเป็นของร้านค้า ผู้ให้บริการดูแลและประมวลผลให้ตามนโยบายความเป็นส่วนตัว</p>
      </Section>
      <Section title="6. การเชื่อมต่อ Core">
        <p>ร้านที่ไม่ได้เป็นลูกข่ายใช้งาน standalone ได้ ร้านที่เป็นลูกข่ายเป็นผู้กรอกคีย์เชื่อมต่อเอง และส่งข้อมูลได้เฉพาะบริษัทที่ผูกไว้เท่านั้น</p>
      </Section>
      <Section title="7. ทรัพย์สินทางปัญญา">
        <p>ซอฟต์แวร์ เอกสาร และเครื่องหมายการค้าเป็นของผู้ให้บริการ ผู้ใช้ได้เพียงสิทธิ์ใช้งานตามแพ็กเกจ</p>
      </Section>
      <Section title="8. การคืนเงินและยกเลิก">
        <p>ค่าบริการที่ชำระแล้วโดยปกติไม่คืน เว้นแต่เรียกเก็บผิดหรือบริการขัดข้องเกินสมควร ยกเลิกได้ก่อนรอบบิลถัดไป และใช้งานได้จนจบรอบที่ชำระแล้ว</p>
      </Section>
      <Section title="9. ความรับผิด">
        <p>ให้บริการตามสภาพ (as-is) ภายในขอบเขตสูงสุดที่กฎหมายอนุญาต เว้นแต่ความเสียหายจากความจงใจหรือประมาทเลินเล่ออย่างร้ายแรง</p>
      </Section>
      <Section title="10. กฎหมายที่ใช้บังคับ">
        <p>กฎหมายไทย · เขตอำนาจศาล [ระบุ]</p>
      </Section>
    </LegalShell>
  )
}

export function PrivacyPage() {
  return (
    <LegalShell title="นโยบายความเป็นส่วนตัว" updated="21 ธันวาคม 2569">
      <Section title="1. ผู้ควบคุมข้อมูล">
        <p>{COMPANY} · 136/34 ถนนประดิพัทธ์ แขวงพญาไท เขตพญาไท กรุงเทพมหานคร 10400 · {CONTACT_EMAIL}</p>
      </Section>
      <Section title="2. ข้อมูลที่เก็บ">
        <p>ข้อมูลบัญชี (ชื่อ อีเมล รหัสผ่าน hash บทบาท), ข้อมูลธุรกิจของร้าน, ข้อมูลที่ร้านบันทึกให้ลูกค้า/ผู้เช่า/พนักงาน, log การใช้งาน, และคีย์เชื่อมต่อ Core (เข้ารหัส)</p>
      </Section>
      <Section title="3. วัตถุประสงค์">
        <p>ให้บริการ ยืนยันตัวตน ให้ร้านดำเนินธุรกิจ ส่งข้อมูลการเงินไป Core เฉพาะร้านลูกข่ายที่กรอกคีย์เอง และตรวจสอบ license/ความปลอดภัย</p>
      </Section>
      <Section title="4. ฐานทางกฎหมาย (PDPA)">
        <p>สัญญา · ความยินยอม · หน้าที่ตามกฎหมาย · ประโยชน์โดยชอบด้วยกฎหมาย</p>
      </Section>
      <Section title="5. การเปิดเผยข้อมูล">
        <p>ไม่ขายข้อมูลให้บุคคลที่สาม เปิดเผยเท่าที่จำเป็นแก่ผู้ให้บริการ Cloud/ฐานข้อมูล หรือเมื่อกฎหมายบังคับ</p>
      </Section>
      <Section title="6. ระยะเวลาเก็บ">
        <p>ตลอดช่วงใช้งานบัญชี และตามนโยบายการเก็บรักษา (เช่น ข้อมูลบัญชี/ภาษี 5 ปีหลังปิดบัญชี)</p>
      </Section>
      <Section title="7. สิทธิของเจ้าของข้อมูล">
        <p>เข้าถึง แก้ไข ลบ ระงับ คัดค้าน ขอสำเนา หรือถอนความยินยอมได้ที่ {CONTACT_EMAIL} หรือร้องเรียนต่อ สคส. (PDPC)</p>
      </Section>
      <Section title="8. ความปลอดภัย">
        <p>HTTPS · รหัสผ่าน hash · แยกข้อมูลตามร้าน · คีย์ต่อร้านเข้ารหัส · สิทธิ์ตามบทบาท</p>
      </Section>
      <Section title="9. Cookies">
        <p>ใช้เพื่อ session การเข้าสู่ระบบ ไม่มีโฆษณาของบุคคลที่สาม</p>
      </Section>
      <Section title="10. ติดต่อ DPO">
        <p>ผู้รับผิดชอบข้อมูล: {CONTACT_EMAIL}</p>
      </Section>
    </LegalShell>
  )
}

export function HelpPage() {
  const { t } = useTranslation()
  return (
    <LegalShell title="ช่วยเหลือและสนับสนุน" updated="21 ธันวาคม 2569">
      <Section title="ช่องทางติดต่อ">
        <p>หรือส่งอีเมลโดยตรง: {CONTACT_EMAIL}</p>
        <p>ช่องทางหลัก (ฟอร์มติดต่อในแอป) กำลังเปิดใช้งาน — Discord / Facebook ผ่านลิงก์ที่ส่วนท้ายของหน้าเว็บ</p>
      </Section>
      <Section title="คำถามที่พบบ่อย">
        <p><strong>ร้านใช้งานได้โดยไม่เชื่อม Core ไหม?</strong> ได้ ร้าน standalone ใช้งานได้ปกติ การเชื่อม Core เป็นทางเลือกสำหรับร้านในเครือ</p>
        <p><strong>license หมดอายุจะเกิดอะไรขึ้น?</strong> เข้าสู่โหมดอ่านอย่างเดียวจนกว่าจะต่ออายุ</p>
        <p><strong>ทำไมยอดไม่ขึ้นที่ Core?</strong> ตรวจว่าร้านผูก Core แล้วและมีคีย์ของร้านในหน้าตั้งค่า</p>
      </Section>
      <Section title="เอกสารที่เกี่ยวข้อง">
        <p><a href="#/terms">ข้อกำหนดการให้บริการ</a> · <a href="#/privacy">นโยบายความเป็นส่วนตัว</a></p>
      </Section>
      <p style={{ display: 'none' }}>{t('nav.mainNavigation')}</p>
    </LegalShell>
  )
}

export function NotFoundPage() {
  return (
    <LegalShell title="ไม่พบหน้านี้">
      <p>ลิงก์อาจเปลี่ยนหรือพิมพ์ที่อยู่ผิด</p>
      <p style={{ marginTop: '1rem' }}>
        <a className="button-primary" href="#/">กลับหน้าแรก</a>
      </p>
    </LegalShell>
  )
}
