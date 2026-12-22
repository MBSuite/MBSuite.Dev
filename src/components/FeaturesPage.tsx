import BenefitsShowcase from './BenefitsShowcase'
import CapabilityShowcase from './CapabilityShowcase'
import PluginsModules from './PluginsModules'
import BusinessFlow from './BusinessFlow'
import InfoContent from './InfoContent'
import ArticlesPreview from './ArticlesPreview'
import HowItWorks from './HowItWorks'
import DecisionStrip from './DecisionStrip'
import PageIntro from './PageIntro'

export default function FeaturesPage() {
  return (
    <>
      <PageIntro
        kicker="ทำความเข้าใจก่อนตัดสินใจ"
        title="ปัญหาเหล่านี้ เราแก้อย่างไร"
        subtitle="รายละเอียดวิธีทำงานของแต่ละระบบและขั้นตอนเริ่มต้น — อ่านเพิ่มได้ตามที่สนใจ ไม่ต้องรีบเลือก"
      />
      <BenefitsShowcase />
      <CapabilityShowcase />
      <PluginsModules />
      <BusinessFlow />
      <InfoContent />
      <ArticlesPreview />
      <HowItWorks />
      <DecisionStrip compact />
    </>
  )
}
