import type { LocalizedText } from '@/types/localization';

interface Experience {
  id: string;
  company: string;
  role: LocalizedText;
  startDate: string;
  endDate?: string;
  type: 'internship' | 'employment' | 'volunteering';
  description: LocalizedText;
  responsibilities: LocalizedText[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 'datacup-internship',
    company: 'DataCup',
    role: {
      en: 'Software Developer Intern',
      fr: 'Stagiaire développeuse informatique',
    },
    startDate: '2026-02',
    endDate: '2026-04',
    type: 'internship',
    description: {
      en: 'An eight-week software development internship.',
      fr: 'Un stage de huit semaines en développement logiciel.',
    },
    responsibilities: [
      {
        en: 'Developed reusable Angular and TypeScript components.',
        fr: 'Développement de composants réutilisables Angular et TypeScript.',
      },
      {
        en: 'Worked on accessibility and responsive interfaces.',
        fr: "Travail sur l'accessibilité et les interfaces responsives.",
      },
      {
        en: 'Investigated content moderation solutions.',
        fr: 'Étude de solutions de modération de contenu.',
      },
      {
        en: 'Worked on a prototype using Java, Spring Boot and Flowable.',
        fr: 'Travail sur un prototype Java, Spring Boot et Flowable.',
      },
    ],
    technologies: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'Flowable'],
  },
];
