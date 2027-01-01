import type { Project } from '@/types/project';
import type { BuildingId } from '@/types/building';

import { but1Projects } from './projects/but1';
import { but2Projects } from './projects/but2';
import { but3Projects } from './projects/but3';
import { personalProjects } from './projects/personal';
import { projectDetails } from './project-details';

export const projects: Project[] = [
  ...personalProjects,
  ...but3Projects,
  ...but2Projects,
  ...but1Projects,
].map((project) => ({
  ...project,
  ...projectDetails[project.id],
}));

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id);
}

export function getProjectsByBuilding(buildingId: BuildingId) {
  return projects.filter((project) => project.buildings.includes(buildingId));
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectsByAcademicYear(year: 1 | 2 | 3) {
  return projects.filter((project) => project.academicYear === year);
}

export function getProjectsByCategory(category: Project['category']) {
  return projects.filter((project) => project.category === category);
}

export function getProjectsByTechnology(technology: string) {
  return projects.filter((project) =>
    project.technologies.some((item) => item.toLowerCase() === technology.toLowerCase()),
  );
}

export function getAllTechnologies() {
  return [...new Set(projects.flatMap((project) => project.technologies))].sort((a, b) =>
    a.localeCompare(b),
  );
}
