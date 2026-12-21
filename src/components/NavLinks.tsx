import { navLinks } from '../data/navLinks'
import NavLink from './NavLink'

type NavLinksProps = {
  activeId: string
  className?: string
  /** Stacked full-width links for the mobile menu */
  block?: boolean
  onNavigate?: () => void
}

export default function NavLinks({ activeId, className = '', block, onNavigate }: NavLinksProps) {
  return (
    <ul className={className}>
      {navLinks.map((link) => (
        <li key={link.id}>
          <NavLink
            href={`#${link.id}`}
            label={link.label}
            active={activeId === link.id}
            onClick={onNavigate}
            block={block}
          />
        </li>
      ))}
    </ul>
  )
}
