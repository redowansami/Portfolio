import type { Highlight } from '../data/highlights'
import Card from './Card'

type StatCardProps = Highlight & { className?: string }

export default function StatCard({ title, subtitle, icon: Icon, className = '' }: StatCardProps) {
  return (
    <Card as="li" padding="p-5" className={`flex items-start gap-4 ${className}`}>
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-bg text-accent">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div>
        <p className="font-heading font-semibold text-fg">{title}</p>
        <p className="mt-0.5 text-sm text-fg-muted">{subtitle}</p>
      </div>
    </Card>
  )
}
