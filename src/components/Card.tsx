import type { ReactNode } from 'react'

type CardProps = {
  children: ReactNode
  className?: string
  as?: 'div' | 'article' | 'li'
  /** Inner padding; pass 'p-0' for edge-to-edge content like images */
  padding?: string
  /** 'featured' gives the card a mint border to set it apart */
  tone?: 'default' | 'featured'
}

const borders = {
  default: 'border-border',
  featured: 'border-accent-2/40',
}

/** Surface panel used by every card on the page */
export default function Card({ children, className = '', as: Tag = 'div', padding = 'p-6', tone = 'default' }: CardProps) {
  return <Tag className={`rounded-2xl border ${borders[tone]} bg-surface ${padding} ${className}`}>{children}</Tag>
}
