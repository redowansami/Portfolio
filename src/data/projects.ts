import finTalksImage from '../assets/FinTalks.png'
import parkKoroImage from '../assets/parkkoro.png'
import shikhonImage from '../assets/shikhon.gif'

export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  title: string
  description: string
  /** 3–4 tags shown on the card */
  tags: string[]
  links: ProjectLink[]
  /** Import a screenshot from src/assets and put it here */
  image?: string
}

export const projects: Project[] = [
  {
    title: 'FinTalks',
    description:
      'Financial blogging platform with secure authentication, post publishing, search and pagination, plus AI-powered content analysis, summarization and reliability verification.',
    tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'],
    links: [
      { label: 'Frontend', href: 'https://github.com/redowansami/fintalks-frontend' },
      { label: 'Backend', href: 'https://github.com/redowansami/FinTalks' },
    ],
    image: finTalksImage,
  },
  {
    title: 'Shikhon360',
    description:
      'Interactive educational platform offering STEM simulations, AI-driven tutoring, multilingual text-to-speech and collaborative research tools.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Google Generative AI'],
    links: [{ label: 'GitHub', href: 'https://github.com/redowansami/SNBoseHack' }],
    image: shikhonImage,
  },
  {
    title: 'ParkKoro',
    description:
      'Smart parking space sharing app with real-time availability, booking and integrated payments.',
    tags: ['Flutter', 'Flask', 'PostgreSQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/redowansami/ParkKoro' }],
    image: parkKoroImage,
  },
  {
    title: 'Enterprise User Management',
    description:
      'RESTful backend for user registration, profile management and administration, with the repository pattern, transactional multi-entity persistence, soft deletion, request validation and global exception handling.',
    tags: ['ASP.NET Core', 'EF Core', 'SQL Server', 'FluentValidation'],
    links: [{ label: 'GitHub', href: 'https://github.com/redowansami/Fintalks_Backend' }],
  },
]
