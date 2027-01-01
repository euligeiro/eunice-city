import type { LocalizedText } from '@/types/localization';

interface JourneyChapter {
  id: string;
  country: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  countryCode?: string;
  current: boolean;
}

export const journey: JourneyChapter[] = [
  {
    id: 'mozambique',
    country: {
      en: 'Mozambique',
      fr: 'Mozambique',
    },
    title: {
      en: 'My Roots',
      fr: 'Mes racines',
    },
    description: {
      en: 'Where my story began, shaping my curiosity, values and connection to community.',
      fr: 'Là où mon histoire a commencé, façonnant ma curiosité, mes valeurs et mon engagement collectif.',
    },
    countryCode: 'MZ',
    current: false,
  },
  {
    id: 'united-states',
    country: {
      en: 'United States',
      fr: 'États-Unis',
    },
    title: {
      en: 'Beyond Borders',
      fr: 'Au-delà des frontières',
    },
    description: {
      en: 'An educational exchange that introduced me to new cultures, perspectives and ways of learning.',
      fr: 'Un échange éducatif qui m’a fait découvrir de nouvelles cultures, perspectives et méthodes d’apprentissage.',
    },
    countryCode: 'US',
    current: false,
  },
  {
    id: 'france',
    country: {
      en: 'France',
      fr: 'France',
    },
    title: {
      en: 'Building My Future',
      fr: 'Construire mon avenir',
    },
    description: {
      en: 'Studying computer science, developing technical projects and gaining professional experience.',
      fr: 'Études en informatique, développement de projets techniques et acquisition d’expérience professionnelle.',
    },
    countryCode: 'FR',
    current: true,
  },
  {
    id: 'future',
    country: {
      en: 'To be discovered',
      fr: 'À découvrir',
    },
    title: {
      en: "What's Next?",
      fr: 'Et après ?',
    },
    description: {
      en: 'The next chapter is still being written.',
      fr: 'Le prochain chapitre reste à écrire.',
    },
    current: false,
  },
];
