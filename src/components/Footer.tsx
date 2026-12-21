import { profile } from '../data/profile'
import Container from './Container'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 text-sm text-fg-muted">
      <Container className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
        <p>© {year} {profile.name}</p>
        <p className="text-xs">References included in resume PDF.</p>
      </Container>
    </footer>
  )
}
