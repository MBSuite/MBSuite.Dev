import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './App.css'
import './components/ContentPages.css'
import './components/DecisionStrip.css'
import Header from './components/Header'
import HeroCyber from './components/HeroCyber'
import BusinessSelector from './components/BusinessSelector'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import DecisionStrip from './components/DecisionStrip'
import FeaturesPage from './components/FeaturesPage'
import PageIntro from './components/PageIntro'
import ArticlesPage from './components/ArticlesPage'
import DocumentsHome from './components/DocumentsHome'
import CustomerDocsHome from './components/CustomerDocsHome'
import CustomerDocPage from './components/CustomerDocPage'
import Marketplace from './components/Marketplace'
import UserGuide from './components/UserGuide'
import Brochure from './components/Brochure'
import Footer from './components/Footer'
import FloatingLineCta from './components/FloatingLineCta'
import { HelpPage, NotFoundPage, PrivacyPage, TermsPage } from './components/InfoPages'
import { getArticleBySlug } from './data/articles'
import { getCustomerDocBySlug } from './data/customerDocs'
import { getRoutePath } from './route'

function App() {
  const { i18n, t } = useTranslation()
  const language = i18n.resolvedLanguage ?? i18n.language
  const [pathname, setPathname] = useState<string>(() => getRoutePath())
  const articleSlug = pathname.startsWith('/articles/') ? pathname.slice('/articles/'.length) : ''
  const article = articleSlug ? getArticleBySlug(articleSlug, language) : undefined
  const isArticleRoute = pathname === '/articles' || pathname.startsWith('/articles/')
  const productDocSlug = pathname.startsWith('/documents/products/')
    ? pathname.slice('/documents/products/'.length)
    : ''
  const productDoc = productDocSlug ? getCustomerDocBySlug(productDocSlug) : undefined

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    const syncRoute = () => setPathname(getRoutePath())
    window.addEventListener('hashchange', syncRoute)
    window.addEventListener('popstate', syncRoute)
    return () => {
      window.removeEventListener('hashchange', syncRoute)
      window.removeEventListener('popstate', syncRoute)
    }
  }, [])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{t('common.skipToContent')}</a>
      <Header pathname={pathname} />
      <main id="main-content" tabIndex={-1}>
        {pathname === '/features' ? (
          <FeaturesPage />
        ) : pathname === '/pricing' ? (
          <>
            <PageIntro
              kicker="ค่าใช้จ่ายที่โปร่งใส"
              title="ถ้าเริ่มใช้ จะเสียค่าใช้จ่ายเท่าไหร่"
              subtitle="ดูขนาดทีมและปริมาณงานของคุณ แล้วเทียบกับแพ็กเกจ · ทดลองฟรี 30 วันก่อนตัดสินใจ · ราคาไม่รวม VAT 7%"
            />
            <Pricing />
            <FAQ />
          </>
        ) : pathname === '/marketplace' ? (
          <Marketplace />
        ) : pathname === '/documents' ? (
          <DocumentsHome />
        ) : pathname === '/documents/products' ? (
          <CustomerDocsHome />
        ) : pathname.startsWith('/documents/products/') ? (
          productDoc ? <CustomerDocPage doc={productDoc} /> : <NotFoundPage />
        ) : pathname === '/terms' ? (
          <TermsPage />
        ) : pathname === '/privacy' ? (
          <PrivacyPage />
        ) : pathname === '/help' ? (
          <HelpPage />
        ) : pathname === '/guide' ? (
          <UserGuide />
        ) : pathname === '/brochure' ? (
          <Brochure />
        ) : isArticleRoute ? (
          <ArticlesPage article={article} notFound={Boolean(articleSlug) && !article} />
        ) : pathname === '/' ? (
          <>
            <HeroCyber />
            <BusinessSelector />
            <DecisionStrip />
          </>
        ) : (
          <NotFoundPage />
        )}
      </main>
      {pathname !== '/' && pathname !== '/nope' ? <DecisionStrip compact /> : null}
      <Footer />
      <FloatingLineCta />
    </div>
  )
}

export default App
