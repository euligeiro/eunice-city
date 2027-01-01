import type { Project } from '@/types/project';

export const personalProjects: Project[] = [
  {
    id: 'eunice-city',
    title: {
      en: 'Eunice City',
      fr: 'Eunice City',
    },
    summary: {
      en: 'An immersive developer portfolio designed as an interactive virtual city.',
      fr: 'Un portfolio immersif conçu comme une ville virtuelle interactive.',
    },
    origin: 'personal',
    year: 2026,
    status: 'in-progress',
    category: 'computer-graphics',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GitHub Actions', 'Vercel'],
    buildings: ['construction-site', 'software-studio'],
    featured: true,
    links: {
      repository: 'https://github.com/euligeiro/eunice-city',
      demo: 'https://eunice-city.vercel.app/',
    },
    evidence: [],
  },
  {
    id: 'portfolio-but2',
    title: {
      en: 'Academic Portfolio - Year 2',
      fr: 'Portfolio académique - BUT2',
    },
    summary: {
      en: 'A website documenting my second-year computer science projects, skills and academic progress.',
      fr: 'Un site documentant mes projets, compétences et progrès durant ma deuxième année de BUT Informatique.',
    },
    origin: 'academic',
    academicYear: 2,
    year: 2026,
    status: 'completed',
    category: 'web',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    buildings: ['university', 'software-studio'],
    featured: false,
    links: {
      repository: 'https://github.com/euligeiro/Portfolio_BUT2',
      demo: 'https://euligeiro.github.io/Portfolio_BUT2/',
    },
    evidence: [],
  },
];
