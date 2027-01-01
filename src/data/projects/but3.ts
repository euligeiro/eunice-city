import type { Project } from '@/types/project';

export const but3Projects: Project[] = [
  {
    id: 'agricultural-robot',
    title: {
      en: 'Autonomous Agricultural Robot',
      fr: 'Robot agricole autonome',
    },
    summary: {
      en: 'An agricultural robotics project exploring autonomous navigation and computer vision.',
      fr: 'Un projet de robotique agricole explorant la navigation autonome et la vision par ordinateur.',
    },
    origin: 'academic',
    academicYear: 3,
    year: 2026,
    status: 'in-progress',
    category: 'robotics',
    technologies: ['Python', 'Raspberry Pi', 'Computer Vision', 'Git', 'Robotics'],
    buildings: ['robotics-factory', 'ai-data-lab', 'construction-site'],
    featured: true,
    contribution: {
      en: 'Worked on robot navigation and vision-based detection and localization.',
      fr: 'Travail sur la navigation du robot ainsi que la détection et la localisation par vision.',
    },
    links: {},
    evidence: [],
  },
  {
    id: 'concert-ticketing-api',
    title: {
      en: 'Concert Ticketing REST API',
      fr: 'API REST de billetterie de concerts',
    },
    summary: {
      en: 'A REST API for managing concerts, reservations and customers.',
      fr: 'Une API REST pour gérer les concerts, les réservations et les clients.',
    },
    origin: 'academic',
    academicYear: 3,
    year: 2026,
    status: 'completed',
    category: 'software',
    technologies: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    buildings: ['software-studio'],
    featured: false,
    links: {
      repository: 'https://github.com/euligeiro/Billetterie_de_Concerts',
    },
    evidence: [],
  },
  {
    id: 'ski-pinball',
    title: {
      en: 'Ski Pinball',
      fr: 'Ski Pinball',
    },
    summary: {
      en: 'A 3D pinball game with levels, scoring, lives and animations.',
      fr: 'Un jeu de flipper 3D avec niveaux, score, vies et animations.',
    },
    origin: 'academic',
    year: 2026,
    status: 'completed',
    category: 'game-development',
    technologies: ['Unity', 'C#', '3D'],
    buildings: ['game-3d-studio'],
    featured: true,
    links: {},
    evidence: [],
  },
  {
    id: 'machine-learning-experiments',
    title: {
      en: 'Machine Learning Experiments',
      fr: 'Expérimentations en machine learning',
    },
    summary: {
      en: 'Experiments with machine learning techniques, including clustering and data exploration.',
      fr: 'Expérimentations avec des techniques de machine learning, notamment le clustering et l’exploration de données.',
    },
    origin: 'academic',
    academicYear: 3,
    year: 2026,
    status: 'completed',
    category: 'artificial-intelligence',
    technologies: ['Python', 'Jupyter', 'Machine Learning', 'Clustering'],
    buildings: ['ai-data-lab'],
    featured: false,
    links: {},
    evidence: [],
  },
];
