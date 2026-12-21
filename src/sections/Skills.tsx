import Card from '../components/Card'
import Section from '../components/Section'
import TagList from '../components/TagList'
import { skillGroups } from '../data/skills'

/** Bento layout: column and row spans for each card, in the order of skillGroups */
const spans = [
  'lg:col-span-7 lg:row-span-2',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-6',
  'lg:col-span-6',
]

export default function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <ul className="grid grid-cols-12 gap-4">
        {skillGroups.map((group, i) => (
          <Card as="li" key={group.title} className={`col-span-12 md:col-span-6 ${spans[i] ?? ''}`}>
            <h3 className="text-lg font-semibold">{group.title}</h3>
            <TagList tags={group.skills} size="md" className="mt-4" />
          </Card>
        ))}
      </ul>
    </Section>
  )
}
