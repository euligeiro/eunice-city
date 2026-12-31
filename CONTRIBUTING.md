# Development Guidelines

## Branch Strategy

- main: stable production branch
- develop: integration branch
- feature/*: new features
- fix/*: bug fixes
- release/*: release preparation

## Conventional Commits

Examples:

- feat: add interactive city
- fix: resolve camera movement
- docs: update project documentation
- style: improve component formatting
- refactor: reorganize scene components
- test: add navigation tests
- chore: update development dependencies
- ci: configure GitHub Actions

## Development Workflow

1. Create a branch from develop.
2. Implement the functionality.
3. Run quality checks.
4. Update relevant documentation.
5. Commit the changes.
6. Push the branch.
7. Open a pull request.
8. Merge after validation.

## Quality Checks

    npm run format:check
    npm run lint
    npm run typecheck
    npm run build

## Code Guidelines

- Use English for technical documentation.
- Prefer explicit TypeScript types where useful.
- Use reusable React components.
- Keep business data separate from presentation.
- Avoid unnecessary dependencies.
- Never commit secrets or credentials.

## Next.js Documentation

Consult the documentation bundled with the installed
Next.js version before implementing version-specific
framework features.
