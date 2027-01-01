import type { Project } from '@/types/project';

export const projectDetails: Record<string, Partial<Project>> = {
  myband: {
    description: {
      en: 'A website for a fictional rock band, with dynamic content, database access, sessions, role-based permissions and PDF management.',
      fr: 'Site vitrine pour un groupe de rock fictif, avec contenu dynamique, accès aux données, sessions, gestion des droits et des PDF.',
    },
    technologies: ['PHP', 'MySQL', 'PDO', 'HTML', 'CSS', 'Sessions'],
  },
  wikicoaster: {
    description: {
      en: 'A roller coaster information platform with MVC architecture, Doctrine entities, Twig views, authentication, voters and validated image uploads.',
      fr: 'Plateforme de fiches de montagnes russes avec architecture MVC, entités Doctrine, vues Twig, authentification, voters et validation des images téléversées.',
    },
    technologies: ['PHP', 'Symfony', 'Doctrine', 'Twig', 'Docker Compose', 'MVC'],
  },
  'airport-management': {
    description: {
      en: 'A layered desktop application for managing flights, pilots, aircraft and passengers, using DAO, JDBC prepared statements and Swing interfaces.',
      fr: 'Application de bureau en couches pour gérer les vols, pilotes, avions et passagers, avec DAO, requêtes préparées JDBC et interfaces Swing.',
    },
    technologies: ['Java', 'SQL', 'MySQL', 'JDBC', 'Swing', 'DAO'],
  },
  'cinema-app': {
    description: {
      en: 'A Flutter application with REST-backed actor data, interactive maps with marker clustering, timed quizzes, score persistence and unit tests.',
      fr: 'Application Flutter avec données d’acteurs via API REST, carte interactive avec regroupement de marqueurs, quiz chronométrés, persistance des scores et tests unitaires.',
    },
    technologies: [
      'Flutter',
      'Dart',
      'REST API',
      'SharedPreferences',
      'flutter_map',
      'Unit Testing',
    ],
  },
  'maritime-scene': {
    description: {
      en: 'A team-built maritime sunset scene featuring animated reflective water, sailboats, cloud sprites, particle fog and interactive controls.',
      fr: 'Scène maritime au coucher du soleil réalisée en équipe, avec eau réfléchissante animée, voiliers, nuages en sprites, brouillard de particules et contrôles interactifs.',
    },
    technologies: ['Three.js', 'WebGL', 'GLSL', 'JavaScript', 'Raycaster', 'Shaders'],
    academicYear: 2,
    links: {
      repository: 'https://github.com/Wendy-Patricia/Project-webgl',
    },
    contribution: {
      en: 'Worked on reflective water shaders, visual effects and interactive controls as part of a team.',
      fr: 'Travail en équipe sur les shaders de l’eau réfléchissante, les effets visuels et les contrôles interactifs.',
    },
  },
  toutatix: {
    description: {
      en: 'A containerized image recognition system combining a PHP Slim REST API, Node.js/TensorFlow prediction service, MariaDB and JWT authentication.',
      fr: 'Système conteneurisé de reconnaissance d’images combinant une API REST PHP Slim, un service de prédiction Node.js/TensorFlow, MariaDB et une authentification JWT.',
    },
    technologies: [
      'PHP',
      'Slim Framework',
      'Node.js',
      'TensorFlow',
      'MariaDB',
      'Docker Compose',
      'JWT',
      'OpenAPI',
    ],
  },
  'image-processing': {
    description: {
      en: 'Python and OpenCV experiments to isolate red tulips using bilateral filtering, HSV segmentation, morphological operations and connected components.',
      fr: 'Expérimentations Python et OpenCV pour isoler des tulipes rouges par filtrage bilatéral, segmentation HSV, opérations morphologiques et composantes connexes.',
    },
    technologies: ['Python', 'OpenCV', 'HSV', 'Image Processing', 'Morphology'],
  },
  'network-architecture': {
    description: {
      en: 'Packet Tracer experiments exploring hubs, switches, collisions and half/full-duplex Ethernet transmission.',
      fr: 'Expérimentations Packet Tracer sur les hubs, switches, collisions et transmissions Ethernet half/full-duplex.',
    },
    technologies: ['Cisco Packet Tracer', 'Ethernet', 'Networking', 'Switching'],
  },
};
