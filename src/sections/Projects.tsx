import ProjectCard from '../components/ProjectCard'
import Section from '../components/Section'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <Section id="projects" title="Featured Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  )
}
