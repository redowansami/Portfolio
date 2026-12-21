import type { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
  /** 'wide' lets content sit closer to the window edges on large screens */
  width?: 'default' | 'wide'
}

const widths = {
  default: 'max-w-6xl',
  wide: 'max-w-[80rem]',
}

/** Centers content and sets the page width and side padding */
export default function Container({ children, className = '', width = 'default' }: ContainerProps) {
  return <div className={`mx-auto w-full ${widths[width]} px-6 lg:px-8 ${className}`}>{children}</div>
}
