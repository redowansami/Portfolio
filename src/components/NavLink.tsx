type NavLinkProps = {
  href: string
  label: string
  active: boolean
  onClick?: () => void
  block?: boolean
}

const base =
  'relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent'

const states = {
  default: 'text-fg-muted hover:bg-surface hover:text-fg',
  active: 'bg-surface text-accent ring-1 ring-border',
}

export default function NavLink({ href, label, active, onClick, block = false }: NavLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`${base} ${active ? states.active : states.default} ${block ? 'block px-4 py-2.5 text-base' : ''}`}
    >
      {label}
    </a>
  )
}
