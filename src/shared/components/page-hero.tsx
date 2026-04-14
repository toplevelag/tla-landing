type PageHeroProps = {
  tag: string
  title: React.ReactNode
  subtitle?: string
}

/**
 * Hero compacto para páginas internas (no la home).
 */
export function PageHero({ tag, title, subtitle }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-inner">
        <div className="section-tag">{tag}</div>
        <h1 className="page-hero-title">{title}</h1>
        {subtitle && <p className="page-hero-sub">{subtitle}</p>}
      </div>
    </section>
  )
}
