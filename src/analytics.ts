import { GA4_MEASUREMENT_ID, META_PIXEL_ID } from './config'

function injectScript(src: string, id: string) {
  if (document.getElementById(id)) return
  const s = document.createElement('script')
  s.async = true
  s.src = src
  s.id = id
  document.head.appendChild(s)
}

export function initAnalytics() {
  if (GA4_MEASUREMENT_ID) {
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`, 'ga4')
    const w = window as Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
    w.dataLayer = w.dataLayer || []
    w.gtag = function gtag(...args: unknown[]) { w.dataLayer?.push(args) }
    w.gtag('js', new Date())
    w.gtag('config', GA4_MEASUREMENT_ID)
  }

  if (META_PIXEL_ID) {
    const w = window as Window & { fbq?: ((...args: unknown[]) => void) & { q?: unknown[]; loaded?: boolean }; _fbq?: unknown }
    if (typeof w.fbq !== 'function') {
      const fbq: ((...args: unknown[]) => void) & { q?: unknown[]; loaded?: boolean } = (...args: unknown[]) => {
        ;(fbq.q = fbq.q || []).push(args)
      }
      fbq.loaded = true
      w.fbq = fbq
      w._fbq = fbq
    }
    injectScript('https://connect.facebook.net/en_US/fbevents.js', 'meta-pixel')
    w.fbq('init', META_PIXEL_ID)
    w.fbq('track', 'PageView')
  }
}
