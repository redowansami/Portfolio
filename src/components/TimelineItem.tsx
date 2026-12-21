import type { Experience } from '../data/experience'
import Card from './Card'
import TagList from './TagList'

export default function TimelineItem({ role, company, period, points, tags }: Experience) {
  return (
    <li className="grid grid-cols-12 gap-x-6">
      <p className="col-span-12 mb-3 text-sm font-medium text-accent-2 md:col-span-3 md:mb-0 md:pt-6 md:text-right">
        {period}
      </p>
      {/* The left border is the timeline line, the dot marks this role */}
      <div className="relative col-span-12 border-l border-border pb-10 pl-6 md:col-span-9 md:pl-8">
        <span aria-hidden="true" className="absolute -left-[7px] top-7 size-3.5 rounded-full border-2 border-accent bg-bg" />
        <Card>
          <h3 className="text-lg font-semibold">{role}</h3>
          <p className="text-sm text-fg-muted">{company}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-muted marker:text-accent-2">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {tags && <TagList tags={tags} className="mt-4" />}
        </Card>
      </div>
    </li>
  )
}
