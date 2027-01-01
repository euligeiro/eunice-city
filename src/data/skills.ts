import type { LocalizedText } from '@/types/localization';

export interface SkillGroup {
  id: string;
  name: LocalizedText;
  technologies: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'software',
    name: {
      en: 'Software engineering',
      fr: 'Génie logiciel',
    },
    technologies: ['Java', 'C', 'Python', 'C#', 'OOP', 'SOLID', 'MVC', 'Design Patterns'],
  },
  {
    id: 'web',
    name: {
      en: 'Web development',
      fr: 'Développement web',
    },
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'PHP',
      'Angular',
      'React',
      'Next.js',
      'Symfony',
    ],
  },
  {
    id: 'data',
    name: {
      en: 'Databases and data',
      fr: 'Bases de données et données',
    },
    technologies: ['SQL', 'MySQL', 'PostgreSQL', 'MariaDB', 'JDBC', 'Doctrine', 'Data Modeling'],
  },
  {
    id: 'ai',
    name: {
      en: 'AI and computer vision',
      fr: 'IA et vision par ordinateur',
    },
    technologies: ['TensorFlow', 'OpenCV', 'Machine Learning', 'Clustering', 'Image Processing'],
  },
  {
    id: 'infra',
    name: {
      en: 'Infrastructure and DevOps',
      fr: 'Infrastructure et DevOps',
    },
    technologies: ['Linux', 'Docker', 'Apache', 'GitHub Actions', 'VMware ESXi', 'KVM', 'Proxmox'],
  },
  {
    id: 'security',
    name: {
      en: 'Application security',
      fr: 'Sécurité applicative',
    },
    technologies: [
      'JWT',
      'HTTPS',
      'Authentication',
      'Access Control',
      'SQL Injection Prevention',
      'XSS Prevention',
    ],
  },
  {
    id: 'interactive',
    name: {
      en: 'Games, mobile and 3D',
      fr: 'Jeux, mobile et 3D',
    },
    technologies: ['Unity', 'Three.js', 'WebGL', 'GLSL', 'Flutter', 'Dart'],
  },
  {
    id: 'quality',
    name: {
      en: 'Quality and project management',
      fr: 'Qualité et gestion de projet',
    },
    technologies: ['Git', 'UML', 'BPMN', 'TDD', 'PHPUnit', 'Mockito', 'Agile', 'Figma'],
  },
];
