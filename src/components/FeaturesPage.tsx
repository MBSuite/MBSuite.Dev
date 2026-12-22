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
        kicker="ดูรายละเอียดก่อนเลือก"
        title="MBSuite ทำอะไรได้บ้าง"
        subtitle="ความสามารถ 8 แอป และขั้นตอนเริ่มต้น — อ่านเมื่ออยากรู้เพิ่ม แล้วกลับไปเลือกแอปได้ทันที"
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
