import type { IconType } from 'react-icons'
import { FaJava } from 'react-icons/fa6'
import {
  SiCplusplus,
  SiDart,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiGit,
  SiJavascript,
  SiLangchain,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from 'react-icons/si'

export type FloatingIcon = {
  icon: IconType
  label: string
  /** Position inside the Hero, in percent */
  top: number
  left: number
  /** Icon size in px */
  size: number
  /** Seconds for one float cycle; larger is slower */
  duration: number
  /** Negative delay starts each icon at a different point in its cycle */
  delay: number
  /** Show only on wider screens to keep mobile uncluttered */
  desktopOnly?: boolean
}

// Logos from the Technical Skills section, scattered around the Hero
export const heroIcons: FloatingIcon[] = [
  { icon: SiDotnet, label: '.NET', top: 8, left: 4, size: 44, duration: 18, delay: -2 },
  { icon: SiReact, label: 'React', top: 14, left: 46, size: 40, duration: 22, delay: -8, desktopOnly: true },
  { icon: SiPython, label: 'Python', top: 6, left: 88, size: 36, duration: 20, delay: -5 },
  { icon: SiJavascript, label: 'JavaScript', top: 34, left: 92, size: 30, duration: 16, delay: -11, desktopOnly: true },
  { icon: FaJava, label: 'Java', top: 52, left: 2, size: 38, duration: 24, delay: -3, desktopOnly: true },
  { icon: SiNodedotjs, label: 'Node.js', top: 78, left: 8, size: 34, duration: 19, delay: -14 },
  { icon: SiPostgresql, label: 'PostgreSQL', top: 86, left: 40, size: 40, duration: 23, delay: -6, desktopOnly: true },
  { icon: SiDocker, label: 'Docker', top: 82, left: 90, size: 42, duration: 21, delay: -9 },
  { icon: SiTailwindcss, label: 'Tailwind CSS', top: 30, left: 30, size: 28, duration: 17, delay: -12, desktopOnly: true },
  { icon: SiMongodb, label: 'MongoDB', top: 60, left: 50, size: 30, duration: 25, delay: -4, desktopOnly: true },
  { icon: SiGit, label: 'Git', top: 44, left: 70, size: 26, duration: 18, delay: -15, desktopOnly: true },
  { icon: SiCplusplus, label: 'C++', top: 22, left: 66, size: 32, duration: 20, delay: -7, desktopOnly: true },
  { icon: SiDart, label: 'Dart', top: 70, left: 24, size: 28, duration: 22, delay: -10, desktopOnly: true },
  { icon: SiSpringboot, label: 'Spring Boot', top: 92, left: 66, size: 30, duration: 19, delay: -1, desktopOnly: true },
  { icon: SiLangchain, label: 'LangChain', top: 4, left: 24, size: 34, duration: 24, delay: -13, desktopOnly: true },
  { icon: SiExpress, label: 'Express', top: 56, left: 84, size: 30, duration: 17, delay: -6 },
  { icon: SiPostman, label: 'Postman', top: 40, left: 12, size: 28, duration: 21, delay: -16 },
]
