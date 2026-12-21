import type { Education } from '../data/education'

type EducationItemProps = Education & {
  featured?: boolean
}

export default function EducationItem({ degree, school, period, result, featured = false }: EducationItemProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <h3 className={featured ? 'text-xl font-semibold' : 'font-heading font-semibold'}>{degree}</h3>
        <p className="text-sm text-fg-muted">{school}</p>
      </div>
      <div className="shrink-0 text-right text-sm">
        <p className="text-fg-muted">{period}</p>
        <p className="font-semibold text-accent">{result}</p>
      </div>
    </div>
  )
}
