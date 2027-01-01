import type { LocalizedText } from '@/types/localization';

interface Education {
  id: string;
  institution: string;
  degree: LocalizedText;
  country: LocalizedText;
  graduationYear: number;
  ongoing: boolean;
  description?: LocalizedText;
}

export const education: Education[] = [
  {
    id: 'but-informatique',
    institution: 'Université de Lorraine - IUT de Saint-Dié',
    degree: {
      en: 'Bachelor of Technology in Computer Science (BUT)',
      fr: 'Bachelor Universitaire de Technologie en Informatique',
    },
    country: {
      en: 'France',
      fr: 'France',
    },
    graduationYear: 2027,
    ongoing: true,
    description: {
      en: 'Application development, software engineering, databases, systems and computer science.',
      fr: "Réalisation d'applications, génie logiciel, bases de données, systèmes et informatique.",
    },
  },
  {
    id: 'high-school',
    institution: 'Indian River High School',
    degree: {
      en: 'High School Diploma',
      fr: 'Diplôme de fin d’études secondaires',
    },
    country: {
      en: 'United States',
      fr: 'États-Unis',
    },
    graduationYear: 2022,
    ongoing: false,
  },
];
