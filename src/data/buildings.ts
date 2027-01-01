import type { Building } from '@/types/building';

export const buildings: Building[] = [
  {
    id: 'welcome-center',
    name: {
      en: 'Welcome Center',
      fr: "Centre d'accueil",
    },
    description: {
      en: 'Discover who I am and explore my world.',
      fr: 'Découvrez qui je suis et explorez mon univers.',
    },
    category: 'personal',
    icon: 'landmark',
    color: '#F5E4BD',
    available: false,
  },
  {
    id: 'software-studio',
    name: {
      en: 'Software Studio',
      fr: 'Studio logiciel',
    },
    description: {
      en: 'Explore my web, mobile and software projects.',
      fr: 'Explorez mes projets web, mobiles et logiciels.',
    },
    category: 'technical',
    icon: 'code',
    color: '#B9AFE3',
    available: false,
  },
  {
    id: 'robotics-factory',
    name: {
      en: 'Robotics Factory',
      fr: 'Usine robotique',
    },
    description: {
      en: 'Discover robotics and embedded systems.',
      fr: 'Découvrez la robotique et les systèmes embarqués.',
    },
    category: 'technical',
    icon: 'bot',
    color: '#F2BD9A',
    available: false,
  },
  {
    id: 'ai-data-lab',
    name: {
      en: 'AI & Data Lab',
      fr: 'Laboratoire IA et données',
    },
    description: {
      en: 'Explore artificial intelligence, data and algorithms.',
      fr: "Explorez l'intelligence artificielle, les données et les algorithmes.",
    },
    category: 'technical',
    icon: 'flask-conical',
    color: '#A3C9E2',
    available: false,
  },
  {
    id: 'game-3d-studio',
    name: {
      en: 'Game & 3D Studio',
      fr: 'Studio jeux et 3D',
    },
    description: {
      en: 'Discover video games and interactive 3D experiences.',
      fr: 'Découvrez mes jeux vidéo et expériences 3D interactives.',
    },
    category: 'technical',
    icon: 'gamepad-2',
    color: '#CEB6E1',
    available: false,
  },
  {
    id: 'infrastructure-hub',
    name: {
      en: 'Infrastructure Hub',
      fr: 'Centre infrastructure',
    },
    description: {
      en: 'Explore systems, networks and deployment.',
      fr: 'Explorez les systèmes, les réseaux et le déploiement.',
    },
    category: 'technical',
    icon: 'server',
    color: '#B2C7DC',
    available: false,
  },
  {
    id: 'innovation-hub',
    name: {
      en: 'Innovation Hub',
      fr: "Centre d'innovation",
    },
    description: {
      en: 'Discover product ideas, design and project management.',
      fr: 'Découvrez la conception de produits et la gestion de projets.',
    },
    category: 'technical',
    icon: 'lightbulb',
    color: '#D1BFD6',
    available: false,
  },
  {
    id: 'origins-museum',
    name: {
      en: 'Origins Museum',
      fr: 'Musée des origines',
    },
    description: {
      en: 'Travel back to my first programming projects.',
      fr: 'Remontez le temps et découvrez mes premiers projets.',
    },
    category: 'academic',
    icon: 'museum',
    color: '#D9B8A0',
    available: false,
  },
  {
    id: 'business-center',
    name: {
      en: 'Business Center',
      fr: "Centre d'affaires",
    },
    description: {
      en: 'Explore my professional experience.',
      fr: 'Découvrez mes expériences professionnelles.',
    },
    category: 'professional',
    icon: 'briefcase',
    color: '#BDD5A4',
    available: false,
  },
  {
    id: 'university',
    name: {
      en: 'University',
      fr: 'Université',
    },
    description: {
      en: 'Discover my education and academic journey.',
      fr: 'Découvrez ma formation et mon parcours académique.',
    },
    category: 'academic',
    icon: 'graduation-cap',
    color: '#DEC297',
    available: false,
  },
  {
    id: 'international-airport',
    name: {
      en: 'International Airport',
      fr: 'Aéroport international',
    },
    description: {
      en: 'Explore my international journey across cultures.',
      fr: 'Découvrez mon parcours international et multiculturel.',
    },
    category: 'personal',
    icon: 'plane',
    color: '#A3C9E2',
    available: false,
  },
  {
    id: 'library',
    name: {
      en: 'Library',
      fr: 'Bibliothèque',
    },
    description: {
      en: 'Find my resume, certificates and achievements.',
      fr: 'Retrouvez mon CV, mes certificats et distinctions.',
    },
    category: 'academic',
    icon: 'library',
    color: '#C7BADF',
    available: false,
  },
  {
    id: 'eunii-cafe',
    name: {
      en: 'Eunii Cafe',
      fr: 'Café Eunii',
    },
    description: {
      en: 'Get to know the person behind the code.',
      fr: 'Découvrez la personne derrière le code.',
    },
    category: 'personal',
    icon: 'coffee',
    color: '#E7C7BC',
    available: false,
  },
  {
    id: 'construction-site',
    name: {
      en: 'Construction Site',
      fr: 'Chantier',
    },
    description: {
      en: 'Discover what I am currently building.',
      fr: 'Découvrez mes projets en cours de développement.',
    },
    category: 'technical',
    icon: 'construction',
    color: '#E5CF93',
    available: false,
  },
  {
    id: 'post-office',
    name: {
      en: 'Post Office',
      fr: 'Bureau de poste',
    },
    description: {
      en: 'Find my contact information and professional links.',
      fr: 'Retrouvez mes coordonnées et mes liens professionnels.',
    },
    category: 'community',
    icon: 'mail',
    color: '#D9A8B5',
    available: false,
  },
];

export function getBuildingById(id: Building['id']) {
  return buildings.find((building) => building.id === id);
}
