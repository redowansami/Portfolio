import type { ReactNode } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'

type SectionProps = {
  id: string
  title?: string
  children: ReactNode
  className?: string
}

/** Page section with an anchor id, vertical spacing and an optional heading */
export default function Section({ id, title, children, className = 'py-20 sm:py-24' }: SectionProps) {
  return (
    <section id={id} className={className}>
      <Container>
        {title && <SectionHeading title={title} />}
        {children}
      </Container>
    </section>
  )
}
