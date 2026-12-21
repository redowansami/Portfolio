import type { ReactNode } from 'react'
import Container from './Container'

type GridProps = {
  children: ReactNode
  className?: string
  width?: 'default' | 'wide'
}

/** 12-column layout grid inside the page container */
export default function Grid({ children, className = '', width }: GridProps) {
  return (
    <Container width={width}>
      <div className={`grid grid-cols-12 gap-x-6 ${className}`}>{children}</div>
    </Container>
  )
}
