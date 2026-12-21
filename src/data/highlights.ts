import type { IconType } from 'react-icons'
import { FiAward, FiBriefcase, FiMonitor, FiShield } from 'react-icons/fi'

export type Highlight = {
  title: string
  subtitle: string
  icon: IconType
}

export const highlights: Highlight[] = [
  { title: 'Ex-Trainee SWE', subtitle: 'Cefalo Bangladesh Ltd', icon: FiBriefcase },
  { title: 'Graphics Course Instructor', subtitle: 'IIT, University of Dhaka', icon: FiMonitor },
  { title: 'Top 20', subtitle: 'Harvard HSIL Hackathon 2025', icon: FiAward },
  { title: 'LLM Security', subtitle: 'Undergrad Researcher, BARTA Lab', icon: FiShield },
]
