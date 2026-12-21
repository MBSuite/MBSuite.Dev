import { LINE_OA_URL, track } from '../config'
import './FloatingLineCta.css'

export default function FloatingLineCta() {
  return (
    <a
      href={LINE_OA_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('cta_line', { location: 'floating' })}
      aria-label="คุยกับทีมขายใน LINE"
      className="floating-line-cta"
    >
      <span className="floating-line-cta-icon" aria-hidden="true">💬</span>
      <span className="floating-line-cta-text">คุย LINE</span>
    </a>
  )
}
