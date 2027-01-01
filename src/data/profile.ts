import type { LocalizedText } from '@/types/localization';

interface Profile {
  name: string;
  title: LocalizedText;
  introduction: LocalizedText;
  about: LocalizedText;
  github: string;
  portfolio: string;
  previousPortfolio: string;
  languages: {
    name: LocalizedText;
    level: LocalizedText;
  }[];
}

export const profile: Profile = {
  name: 'Eunice Ligeiro',

  title: {
    en: 'Computer Science Student & Software Developer',
    fr: 'Étudiante en informatique et développeuse logiciel',
  },

  introduction: {
    en: 'Welcome to my little world of technology, curiosity and creativity.',
    fr: 'Bienvenue dans mon univers de technologie, de curiosité et de créativité.',
  },

  about: {
    en: "I'm a third-year computer science student at the University of Lorraine. I enjoy exploring different areas of technology, from software development and artificial intelligence to robotics and interactive 3D experiences. My international journey has shaped the way I learn, adapt and collaborate.",
    fr: "Je suis étudiante en troisième année de BUT Informatique à l'Université de Lorraine. J'aime explorer différents domaines technologiques, du développement logiciel à l'intelligence artificielle, en passant par la robotique et les expériences 3D interactives. Mon parcours international a façonné ma manière d'apprendre, de m'adapter et de collaborer.",
  },

  github: 'https://github.com/euligeiro',

  portfolio: 'https://eunice-city.vercel.app/',

  previousPortfolio: 'https://euligeiro.github.io/Portfolio_BUT2/',

  languages: [
    {
      name: {
        en: 'Portuguese',
        fr: 'Portugais',
      },
      level: {
        en: 'Native',
        fr: 'Langue maternelle',
      },
    },
    {
      name: {
        en: 'English',
        fr: 'Anglais',
      },
      level: {
        en: 'B2',
        fr: 'B2',
      },
    },
    {
      name: {
        en: 'French',
        fr: 'Français',
      },
      level: {
        en: 'B2',
        fr: 'B2',
      },
    },
  ],
};
