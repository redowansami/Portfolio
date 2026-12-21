import type { IconType } from 'react-icons'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { FiMail } from 'react-icons/fi'
import { profile } from './profile'

export type Social = {
  label: string
  href: string
  icon: IconType
}

export const github: Social = {
  label: 'GitHub',
  href: 'https://github.com/redowansami',
  icon: FaGithub,
}

export const linkedin: Social = {
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/redowan-billah-sami',
  icon: FaLinkedin,
}

export const email: Social = {
  label: 'Email',
  href: `mailto:${profile.email}`,
  icon: FiMail,
}

export const socials: Social[] = [github, linkedin, email]
