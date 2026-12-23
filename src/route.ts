export function getRoutePath(): string | null {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash.startsWith('/')) return null
  return hash.replace(/\/+$/, '') || '/'
}
