// Primary routing: clean path via SPA fallback (vercel.json rewrites unknown
// paths to /index.html). Also accepts legacy hash URLs (#/pricing, #/terms, …)
// so links shared during the hash-routing period keep working.
export function getRoutePath(): string {
  const hash = window.location.hash.replace(/^#/, '')
  if (hash.startsWith('/')) {
    return hash.replace(/\/+$/, '') || '/'
  }
  return window.location.pathname.replace(/\/+$/, '') || '/'
}
