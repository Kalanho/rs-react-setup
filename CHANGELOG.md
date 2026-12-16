# Decision log — Weather Dashboard (Task 1)

## 2026-12-15 — Project setup (Vite + TS + Oxlint + Oxfmt + Husky)

- **Did:** Verified starter branch and working branch `functional-components_Kalanho`; cleaned `package.json` (removed stray package, aligned `engines.node`, locked pnpm via `packageManager`); confirmed Oxlint, Oxfmt, Husky pre-commit, Vitest, and build are green.
- **Options considered:** N/A — tooling is fixed by task requirements; compared npm vs pnpm workflow and kept pnpm per starter contract.
- **Decision & justification:** Kept pnpm and Husky pre-commit as provided by the starter, because the course harness and `verify:harness` script expect the pnpm lockfile and hooks.
- **Concepts explained:** How Husky pre-commit/pre-push hooks work; why `preinstall` `only-allow pnpm` matters; TypeScript strictness (no `any`/`ts-ignore`).
- **TODO:** Domain types.

## 2026-12-16 — Weather domain types

- **Did:** Added `src/types/weather.ts` with `Units`, `Status`, `WeatherData`, `SavedLocation` (exact shape from task spec), plus Open-Meteo DTOs (`GeocodingResult`, `GeocodingResponse`, `ForecastCurrent`, `ForecastResponse`).
- **Options considered:** (a) one flat type reusing raw API response shapes; (b) separate domain types (`SavedLocation`) and API DTOs. Criteria: strictness, decoupling components/reducer from raw API, matching the fixed `SavedLocation` contract.
- **Decision & justification:** Chose separate domain and API DTO types, because the task fixes the stored `SavedLocation` shape and forbids `any`/`ts-ignore`, and separating DTOs keeps the reducer and UI decoupled from Open-Meteo's raw field names.
- **Concepts explained:** Literal union types for `Units`/`Status`, optional fields for cached `weather`/`error`, DTO vs domain modeling.
- **TODO:** Choose state tool for saved locations.

## 2026-12-16 — State tool for saved locations: useState vs useReducer

- **Did:** Chose and implemented state management for the saved-locations collection and per-item fetch lifecycle (`idle → loading → success/error`).
- **Options considered:** `useState` with multiple functional updates vs `useReducer` with pure reducer and explicit actions (`ADD`, `REMOVE`, `REFETCH_START`, `REFETCH_SUCCESS`, `REFETCH_ERROR`). Criteria: consistency of add/remove/refetch as collection changes; how explicitly the per-item lifecycle is expressed; how easily update logic can be unit-tested in isolation. Reading: `docs/hooks.md` → Basic Hooks (`useState`), Advanced Hooks (`useReducer`).
- **Decision & justification:** Chose `useReducer`, because multi-step per-item lifecycle transitions are cleaner as explicit actions handled by one pure reducer, and the pure reducer can be unit-tested in isolation without rendering components.
- **Concepts explained:** Pure reducer function, action objects, immutable updates, why reducers centralize transition logic vs scattered `setState` calls.
- **TODO:** Implement reducer and its unit tests.

## 2026-12-16 — Custom hook boundary: useLocalStorage

- **Did:** Extracted persistence logic into `src/hooks/useLocalStorage.ts` and wired it to the saved-locations state; added unit tests with `renderHook`.
- **Options considered:** Inline `localStorage` calls in `App` vs reusable custom hook `useLocalStorage<T>`. Criteria: reusability, testability, separation of persistence from UI. Reading: `docs/hooks.md` → Custom Hooks.
- **Decision & justification:** Extracted `useLocalStorage`, because persistence is a reusable concern that can be tested in isolation and keeps `App` focused on orchestration rather than storage details.
- **Concepts explained:** Custom hooks as reusable stateful logic; lazy initializer reading from `localStorage`; handling malformed JSON with fallback; syncing state to storage on change.
- **TODO:** API layer and effects.

## 2026-12-16 — API layer and useEffect fetching with cleanup

- **Did:** Added `src/api/weatherApi.ts` (`geocodeCity`, `fetchWeather` on Open-Meteo); implemented search fetch and per-item refetch through `useEffect` with cleanup; loading indicator and human-readable errors.
- **Options considered:** Fetch in event handlers only vs `useEffect`-driven fetch; cleanup via `AbortController` vs `cancelled` flag. Criteria: no duplicate requests, no state updates after unmount, ignoring stale responses, clean console on errors. Reading: `docs/hooks.md` → Basic Hooks (`useEffect`).
- **Decision & justification:** Chose `useEffect`-driven fetching with cleanup, because status transitions (`loading → success/error`) belong to state lifecycle and cleanup prevents stale-response updates and duplicate requests.
- **Concepts explained:** Effect dependency arrays, cleanup functions, aborting/ignoring stale responses, avoiding updates after unmount, converting API errors to user-readable messages.
- **TODO:** Error Boundary and tests.

## 2026-12-16 — Error Boundary design and test trigger

- **Did:** Implemented class `ErrorBoundary` with `getDerivedStateFromError` / `componentDidCatch`, fallback UI with recovery action, and a test button/component that throws in render to demonstrate the boundary.
- **Options considered:** Where to place the boundary (root vs specific subtree); what fallback shows and how to recover; what to log vs surface; how to trigger the error for demonstration. Criteria: catching render errors where they happen, clean recovery UX, logging error while keeping console clean in normal operation.
- **Decision & justification:** Placed the boundary at the app root with a fallback UI and retry, and a dedicated throw-trigger button, because it demonstrates catching render errors and gives the user a way to recover.
- **Concepts explained:** Why hooks can't catch render errors, so Error Boundary must be a class component; lifecycle methods `getDerivedStateFromError` and `componentDidCatch`.
- **TODO:** Testing strategy.

## 2026-12-16 — Testing strategy

- **Did:** Added Vitest + RTL tests for the reducer, `useLocalStorage`, components (`SearchBar`, `WeatherCard`, `SavedLocations`, `ErrorBoundary`) and integration flow in `App`; mocked all external API calls; verified coverage ≥80%.
- **Options considered:** What counts as user-visible behavior vs implementation detail; asserting behavior via RTL/`userEvent` vs checking internal state/props; mocking network with `vi.mock` vs MSW. Criteria: tests should survive refactoring of internals, no real network in tests, focus on observable UI outcomes. Reading: `docs/README.md` → Vitest / RTL links.
- **Decision & justification:** Tested user-visible behavior (rendered text, buttons, loading/error states, fallback UI) and mocked the API layer with Vitest, because behavior-focused tests are robust to implementation changes and guarantee no real network calls in tests.
- **Concepts explained:** Behavior vs implementation detail in tests; RTL queries and `userEvent`; `vi.mock` for API modules; suppressing expected `console.error` in Error Boundary tests; coverage reporting with `@vitest/coverage-v8`.
- **TODO:** Deploy and PR description.

## 2026-12-16 — Deploy and PR

- **Did:** Deployed the dashboard and added the live link to the PR description targeting `functional-components`.
- **Options considered:** GitHub Pages vs Netlify vs Vercel. Criteria: static Vite build support, simple connection to GitHub repo, preview/live link.
- **Decision & justification:** Chose the simplest static deploy for Vite `dist` output, because the task requires only a live link and no backend.
- **Concepts explained:** Build output (`dist`), SPA deploy settings, adding live link to PR.
- **TODO:** Final review.
