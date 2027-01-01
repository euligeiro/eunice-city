import type { LocalizedText } from './localization';

export type BuildingId =
  | 'welcome-center'
  | 'software-studio'
  | 'robotics-factory'
  | 'ai-data-lab'
  | 'game-3d-studio'
  | 'infrastructure-hub'
  | 'innovation-hub'
  | 'origins-museum'
  | 'business-center'
  | 'university'
  | 'international-airport'
  | 'library'
  | 'eunii-cafe'
  | 'construction-site'
  | 'post-office';

export type BuildingCategory = 'personal' | 'technical' | 'professional' | 'academic' | 'community';

export interface Building {
  id: BuildingId;
  name: LocalizedText;
  description: LocalizedText;
  category: BuildingCategory;
  icon: string;
  color: string;
  available: boolean;
}
