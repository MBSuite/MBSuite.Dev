export default function PageIntro({
  kicker,
  title,
  subtitle,
}: {
  kicker: string
  title: string
  subtitle: string
}) {
  return (
    <div className="content-wrap" style={{ paddingTop: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <div className="section-heading" style={{ marginBottom: 0 }}>
        <span className="section-kicker">{kicker}</span>
        <h1 style={{ fontSize: 'clamp(1.8rem, 1.4rem + 2vw, 2.6rem)', margin: 0 }}>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </div>
  )
}
