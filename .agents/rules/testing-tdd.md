# Testing & TDD Rules

## Workflow (Red -> Green -> Refactor)

1. Write concise `Given / When / Then` acceptance criteria before implementing a feature or hook.
2. Add failing Vitest tests covering pure logic and user-visible component behavior.
3. Implement the minimal clean solution until tests pass.
4. Refactor while keeping all quality gates green.

## Testing Guidelines

- Use **Vitest** + **React Testing Library** (`@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`).
- Query elements the way users find them: `getByRole`, `getByLabelText`, `getByText` — avoid brittle CSS class selectors.
- Wrap component tests with the shared `renderWithProviders()` helper (`QueryClientProvider` + `I18nProvider`) so components behave identically to production.
- Mock `src/api/recsysClient.ts` in component tests; never make real network calls in unit/component tests.
- Keep unit tests fast and deterministic (no arbitrary `setTimeout` sleeps; use `findBy*` or `waitFor`).
