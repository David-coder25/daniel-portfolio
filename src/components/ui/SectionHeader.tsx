interface SectionHeaderProps {
  eyebrow: string

  title: string

  copy?: string
}

export function SectionHeader({
  eyebrow,

  title,

  copy,
}: SectionHeaderProps) {
  return (
    <div className="section-head reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}
