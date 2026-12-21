export const LINE_OA_URL = import.meta.env.VITE_LINE_OA_URL || 'https://lin.ee/pg0Cn6v'
export const GA4_MEASUREMENT_ID = import.meta.env.VITE_GA4_MEASUREMENT_ID || ''
export const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID || ''

export function track(event: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return
  const w = window as Window & { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void }
  if (GA4_MEASUREMENT_ID && typeof w.gtag === 'function') w.gtag('event', event, params ?? {})
  if (META_PIXEL_ID && typeof w.fbq === 'function') w.fbq('trackCustom', event, params ?? {})
}
