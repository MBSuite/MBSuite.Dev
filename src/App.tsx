import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import './App.css'
import './components/ContentPages.css'
import Header from './components/Header'
import HeroCyber from './components/HeroCyber'
import BusinessSelector from './components/BusinessSelector'
import BenefitsShowcase from './components/BenefitsShowcase'
import CapabilityShowcase from './components/CapabilityShowcase'
import PluginsModules from './components/PluginsModules'
import BusinessFlow from './components/BusinessFlow'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import InfoContent from './components/InfoContent'
import ArticlesPreview from './components/ArticlesPreview'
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

function App() {
  const { i18n, t } = useTranslation()
  const language = i18n.resolvedLanguage ?? i18n.language
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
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

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{t('common.skipToContent')}</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {pathname === '/marketplace' ? (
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
            <BenefitsShowcase />
            <CapabilityShowcase />
            <PluginsModules />
            <BusinessFlow />
            <InfoContent />
            <ArticlesPreview />
            <HowItWorks />
            <Pricing />
            <FAQ />
            <CTA />
          </>
        ) : (
          <NotFoundPage />
        )}
      </main>
      <Footer />
      <FloatingLineCta />
    </div>
  )
}

export default App
