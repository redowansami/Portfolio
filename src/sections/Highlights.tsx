import Container from '../components/Container'
import StatCard from '../components/StatCard'
import { highlights } from '../data/highlights'

export default function Highlights() {
  return (
    <section id="highlights" aria-label="Highlights" className="pb-8">
      <Container>
        <ul className="grid grid-cols-12 gap-4">
          {highlights.map((h) => (
            <StatCard key={h.title} {...h} className="col-span-12 sm:col-span-6 lg:col-span-3" />
          ))}
        </ul>
      </Container>
    </section>
  )
}
