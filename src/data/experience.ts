export type Experience = {
  role: string
  company: string
  period: string
  points: string[]
  tags?: string[]
}

export const experience: Experience[] = [
  {
    role: 'Trainee Software Engineer',
    company: 'Cefalo Bangladesh Ltd',
    period: 'Oct 2025 – Mar 2026',
    points: [
      'Engineered scalable enterprise RESTful APIs with C#, ASP.NET Core, EF Core and React, following OOP, SOLID and Repository / Unit of Work patterns.',
      'Optimized SQL Server operations with advanced LINQ queries.',
      'Built secure role-based access control (RBAC) endpoints in an Agile workflow.',
    ],
    tags: ['C#', 'ASP.NET Core', 'EF Core', 'React', 'SQL Server'],
  },
  {
    role: 'Web Developer',
    company: 'Chemouflage',
    period: '2025 – Present',
    points: [
      "Working as a full-stack web developer at the startup Chemouflage.",
      "Building features across the frontend and backend of the company's web platform.",
    ],
  },
  {
    role: 'Undergrad Researcher',
    company: 'BARTA Lab',
    period: '2025 – Present',
    points: [
      'Researching security vulnerabilities in large language models.',
      'Analyzing prompt injection attacks and how they bypass model safeguards.',
      'Designing defensive mitigation frameworks against these attacks.',
    ],
  },
  {
    role: 'Short Course Instructor',
    company: 'IIT, University of Dhaka',
    period: '2025 – Present',
    points: [
      'Working as a graphics design instructor',
      'Teaching about fundamentals of graphics designing, UI UX, Adobe Illustrator',
    ],
  },
]
