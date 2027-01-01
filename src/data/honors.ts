import type { LocalizedText } from '@/types/localization';

interface Honor {
  id: string;
  title: LocalizedText;
  issuer: string;
  type: 'scholarship' | 'certificate' | 'recognition';
  description: LocalizedText;
  year?: number;
  credentialUrl?: string;
}

export const honors: Honor[] = [
  {
    id: 'kennedy-lugar-yes',
    title: {
      en: 'Kennedy-Lugar YES Scholarship',
      fr: 'Bourse Kennedy-Lugar YES',
    },
    issuer: 'Kennedy-Lugar Youth Exchange and Study Program',
    type: 'scholarship',
    description: {
      en: 'An international educational exchange experience in the United States.',
      fr: 'Une expérience internationale d’échange éducatif aux États-Unis.',
    },
  },
  {
    id: 'french-government-scholarship',
    title: {
      en: 'French Government Scholarship',
      fr: 'Bourse du Gouvernement français',
    },
    issuer: 'French Government',
    type: 'scholarship',
    description: {
      en: 'Scholarship supporting my higher education in France.',
      fr: 'Bourse soutenant mes études supérieures en France.',
    },
  },
  {
    id: 'icann-certificate',
    title: {
      en: 'Internet Governance Certificate',
      fr: 'Certificat en gouvernance de l’Internet',
    },
    issuer: 'ICANN',
    type: 'certificate',
    description: {
      en: 'Learning about Internet governance and the global Internet ecosystem.',
      fr: 'Découverte de la gouvernance de l’Internet et de son écosystème mondial.',
    },
  },
];
