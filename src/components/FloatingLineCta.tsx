import { LINE_OA_URL, track } from '../config'

export default function FloatingLineCta() {
  return (
    <a
      href={LINE_OA_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('cta_line', { location: 'floating' })}
      aria-label="คุยกับทีมขายใน LINE"
      style={{
        position: 'fixed',
        right: 16,
        bottom: 16,
        zIndex: 30,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        minHeight: 48,
        padding: '0 16px',
        borderRadius: 999,
        background: '#06c755',
        color: '#fff',
        fontWeight: 800,
        textDecoration: 'none',
        boxShadow: '0 8px 24px rgba(0,0,0,.35)',
      }}
    >
      <span aria-hidden="true" style={{ fontSize: 18 }}>💬</span>
      <span>คุย LINE</span>
    </a>
  )
}
