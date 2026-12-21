import { FaGithub } from 'react-icons/fa6'
import type { Project } from '../data/projects'
import Button from './Button'
import Card from './Card'
import ImagePlaceholder from './ImagePlaceholder'
import TagList from './TagList'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Card as="article" padding="p-0" className="flex flex-col overflow-hidden transition-colors hover:border-accent-2/60">
      {project.image ? (
        <img src={project.image} alt={`${project.title} screenshot`} loading="lazy"
          className="aspect-video w-full object-cover object-top" />
      ) : (
        <ImagePlaceholder title={project.title} />
      )}
      <div className="flex flex-1 flex-col gap-4 border-t border-border p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-fg-muted">{project.description}</p>
        <TagList tags={project.tags} />
        <div className="flex flex-wrap gap-3 pt-2">
          {project.links.map((link) => (
            <Button key={link.href} href={link.href} target="_blank" rel="noreferrer" variant="outline" className="lg:px-4 lg:py-2">
              <FaGithub className="size-4" aria-hidden="true" />
              {link.label}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  )
}
