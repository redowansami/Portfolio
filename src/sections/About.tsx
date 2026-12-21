import Card from '../components/Card'
import EducationItem from '../components/EducationItem'
import Section from '../components/Section'
import { degree, schooling } from '../data/education'
import { profile } from '../data/profile'

export default function About() {
  return (
    <Section id="about" title="About & Education">
      <div className="grid grid-cols-12 gap-6 lg:gap-10">
        <div className="col-span-12 space-y-4 text-lg leading-relaxed text-fg-muted lg:col-span-6">
          {profile.bio.map((sentence) => (
            <p key={sentence}>{sentence}</p>
          ))}
        </div>
        <div className="col-span-12 space-y-4 lg:col-span-6">
          <Card tone="featured">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent-2">Current</p>
            <EducationItem {...degree} featured />
          </Card>
          <Card padding="p-5" className="space-y-4">
            {schooling.map((item) => (
              <EducationItem key={item.degree} {...item} />
            ))}
          </Card>
        </div>
      </div>
    </Section>
  )
}
