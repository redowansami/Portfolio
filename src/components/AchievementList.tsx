import type { Achievement } from '../data/achievements'
import Card from './Card'

type AchievementListProps = {
  title: string
  items: Achievement[]
}

export default function AchievementList({ title, items }: AchievementListProps) {
  return (
    <Card className="h-full">
      <h3 className="text-xl font-semibold">{title}</h3>
      <ul className="mt-6 divide-y divide-border">
        {items.map((item) => (
          <li key={item.detail} className="py-3 first:pt-0 last:pb-0">
            <p className="font-heading font-semibold text-accent">{item.label}</p>
            <p className="mt-0.5 text-sm text-fg-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
    </Card>
  )
}
