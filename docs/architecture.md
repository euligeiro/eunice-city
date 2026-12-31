# Eunice City - Architecture

## Architecture Overview

Eunice City follows a modular, component-based
architecture built with Next.js and React.

The application contains two presentation layers
sharing the same portfolio content.

## Presentation Layer

### Explore Mode

Responsible for the immersive 3D experience:

- Scene rendering
- Camera management
- Building interactions
- Characters and vehicles
- Lighting and environment
- Avatar movement
- Visual effects

### Recruiter Mode

Responsible for the professional portfolio:

- Personal profile
- Project listings
- Technical case studies
- Education
- Professional experience
- CV download
- Contact information

## State Management

Zustand will manage shared interactive state:

- Selected building
- Navigation mode
- Environment preferences
- Audio settings
- Visitor discoveries
- Achievements

Persistent visitor preferences may be stored locally.

## Data Layer

Portfolio content will initially be stored in
typed TypeScript objects and translation files.

A database is not required for the initial release.

## Internationalization

English and French translations will be maintained
using next-intl.

## 3D Asset Pipeline

Blender -> GLB export -> Optimization -> Web rendering

Three.js and React Three Fiber will be responsible
for rendering the virtual environment.

## External Integrations

Future versions may introduce:

- GitHub REST API
- Server-side contact form
- Email delivery provider
- Privacy-conscious visitor analytics

## Deployment Architecture

Local development -> GitHub -> CI checks -> Vercel

## Architectural Principles

- Separation of concerns
- Component reusability
- Progressive enhancement
- Type safety
- Accessibility
- Performance optimization
- Minimal infrastructure complexity
