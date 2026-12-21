# Portfolio

Single-page portfolio built with React 19, TypeScript, Vite and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm run build    # type-check and build to dist/
npm run preview  # preview the production build
npm run lint     # lint with oxlint
```

## Structure

```
src/
├── assets/      # Images, project screenshots, resume PDF, icons
├── components/  # Small reusable pieces: Card, Tag, TagList, Section, ProjectCard, Button, ...
├── sections/    # Hero, Highlights, About, Skills, Experience, Projects, Achievements, Contact
├── css/         # fonts, theme tokens, base styles, animations
├── data/        # All page content: profile, highlights, education, skills, experience, projects, achievements, socials
├── hooks/       # useScrollSpy, useTypewriter, useCopyToClipboard
├── App.tsx      # Assembles sections in order
├── main.tsx     # Entry point
└── index.css    # Imports Tailwind and the files in css/
```

Edit the files in `src/data/` to fill in your own content. Colors and fonts are documented in [DESIGN.md](DESIGN.md).
