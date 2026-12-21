import Section from '../components/Section'
import TimelineItem from '../components/TimelineItem'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <Section id="experience" title="Where I've Worked">
      <ol>
        {experience.map((item) => (
          <TimelineItem key={`${item.role}-${item.company}`} {...item} />
        ))}
      </ol>
    </Section>
  )
}
