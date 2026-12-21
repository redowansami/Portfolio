import AchievementList from '../components/AchievementList'
import Section from '../components/Section'
import { achievements, leadership } from '../data/achievements'

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements & Leadership">
      <div className="grid gap-6 md:grid-cols-2">
        <AchievementList title="Achievements & Hackathons" items={achievements} />
        <AchievementList title="Organizing & Volunteering" items={leadership} />
      </div>
    </Section>
  )
}
