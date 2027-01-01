import type { Project } from '@/types/project';
import type { BuildingId } from '@/types/building';

export const projects: Project[] = [
  {
    id: 'eunice-city',
    title: {
      en: 'Eunice City',
      fr: 'Eunice City',
    },
    summary: {
      en: 'An interactive developer portfolio designed as a virtual city.',
      fr: 'Un portfolio interactif conçu comme une ville virtuelle.',
    },
    origin: 'personal',
    status: 'in-progress',
    category: 'computer-graphics',
    year: 2026,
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
    id: 'text-adventure-engine',
    title: {
      en: 'Text Adventure Engine',
      fr: "Moteur de jeu d'aventure textuelle",
    },
    summary: {
      en: 'A console-based adventure game written in C.',
      fr: "Un jeu d'aventure en ligne de commande développé en C.",
    },
    description: {
      en: 'A virtual world composed of interconnected locations that players explore using text commands.',
      fr: 'Un monde virtuel composé de lieux interconnectés que le joueur explore avec des commandes textuelles.',
    },
    origin: 'academic',
    academicYear: 1,
    status: 'completed',
    category: 'game-development',
    technologies: ['C', 'Git', 'Pointers', 'Data Structures'],
    buildings: ['origins-museum', 'game-3d-studio'],
    featured: false,
    links: {},
    evidence: [],
  },
  {
    id: 'energy-aware-route-optimization',
    title: {
      en: 'Energy-Aware Route Optimization',
      fr: 'Optimisation énergétique des itinéraires',
    },
    summary: {
      en: 'Route optimization with energy constraints.',
      fr: "Optimisation d'itinéraires avec contraintes énergétiques.",
    },
    contribution: {
      en: 'Generated random coordinates, calculated distance matrices and developed an energy-aware heuristic.',
      fr: 'Génération de coordonnées aléatoires, calcul de matrices de distances et développement d’une heuristique tenant compte de la consommation énergétique.',
    },
    origin: 'academic',
    academicYear: 1,
    status: 'completed',
    category: 'algorithms',
    technologies: ['C', 'Algorithms', 'Mathematics', 'GitLab'],
    buildings: ['ai-data-lab', 'origins-museum'],
    featured: true,
    links: {},
    evidence: [],
  },
  {
    id: 'contact-agenda',
    title: {
      en: 'Contact Agenda',
      fr: 'Agenda de contacts',
    },
    summary: {
      en: 'A full-stack web application for contact management.',
      fr: 'Une application web full-stack de gestion de contacts.',
    },
    description: {
      en: 'A responsive application supporting contact creation, consultation, editing and deletion with persistent database storage.',
      fr: 'Une application responsive permettant de créer, consulter, modifier et supprimer des contacts avec stockage en base de données.',
    },
    origin: 'academic',
    status: 'completed',
    category: 'web',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    buildings: ['software-studio'],
    featured: false,
    links: {
      repository: 'https://github.com/euligeiro/contact_agenda',
    },
    evidence: [],
  },
];

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id);
}

export function getProjectsByBuilding(buildingId: BuildingId) {
  return projects.filter((project) => project.buildings.includes(buildingId));
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}
