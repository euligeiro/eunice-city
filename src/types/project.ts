import type { LocalizedText } from './localization';
import type { BuildingId } from './building';

export type ProjectStatus = 'completed' | 'in-progress' | 'concept';

export type ProjectOrigin = 'academic' | 'personal' | 'professional';

export type ProjectCategory =
  | 'software'
  | 'web'
  | 'mobile'
  | 'artificial-intelligence'
  | 'data'
  | 'robotics'
  | 'game-development'
  | 'computer-graphics'
  | 'infrastructure'
  | 'algorithms'
  | 'product-design';

export type EvidenceType =
  | 'screenshot'
  | 'diagram'
  | 'code-excerpt'
  | 'video'
  | 'document'
  | 'prototype'
  | 'reconstructed-demo';

export interface ProjectEvidence {
  type: EvidenceType;
  title: LocalizedText;
  description?: LocalizedText;
  src: string;
  original: boolean;
}

export interface ProjectLinks {
  repository?: string;
  demo?: string;
  documentation?: string;
}

export interface Project {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  description?: LocalizedText;

  origin: ProjectOrigin;
  academicYear?: 1 | 2 | 3;
  year?: number;
  status: ProjectStatus;
  category: ProjectCategory;

  technologies: string[];
  buildings: BuildingId[];

  featured: boolean;
  contribution?: LocalizedText;
  challenges?: LocalizedText;
  learnings?: LocalizedText;

  links: ProjectLinks;
  evidence: ProjectEvidence[];
}
