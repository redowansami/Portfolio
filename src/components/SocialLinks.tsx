import type { Social } from '../data/socials'
import IconLink from './IconLink'

type SocialLinksProps = {
  links: Social[]
  className?: string
}

export default function SocialLinks({ links, className = '' }: SocialLinksProps) {
  return (
    <ul className={`flex gap-3 ${className}`}>
      {links.map((link) => (
        <li key={link.label}>
          <IconLink href={link.href} label={link.label} icon={link.icon} />
        </li>
      ))}
    </ul>
  )
}
