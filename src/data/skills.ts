export type SkillGroup = {
  title: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Web & Frameworks',
    skills: [
      'ASP.NET Core',
      'Entity Framework',
      'LINQ',
      'RESTful Web Services',
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Flask',
      'Spring Boot',
      'jQuery',
    ],
  },
  {
    title: 'Languages',
    skills: ['C#', 'JavaScript', 'Java', 'Python', 'Dart', 'C++', 'C', 'HTML', 'CSS'],
  },
  {
    title: 'Databases',
    skills: ['Microsoft SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    title: 'AI Engineering',
    skills: ['RAG', 'Prompt Engineering', 'Context Engineering', 'Token Optimization', 'LangChain'],
  },
  {
    title: 'Tools & Design',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Illustrator', 'Canva'],
  },
]
