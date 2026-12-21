import type { IconType } from 'react-icons'
import { iconButton } from './styles'

type IconLinkProps = {
  href: string
  label: string
  icon: IconType
}

const isExternal = (href: string) => href.startsWith('http')

/** Round icon-only link, e.g. for GitHub or LinkedIn */
export default function IconLink({ href, label, icon: Icon }: IconLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(isExternal(href) && { target: '_blank', rel: 'noreferrer' })}
      className={iconButton}
    >
      <Icon className="size-5" aria-hidden="true" />
    </a>
  )
}
