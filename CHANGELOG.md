# Decision log — Weather Dashboard (Task 1)
## 2026-12-15 — Project setup and domain types

- **Did:** Verified Vite + React + TypeScript + Oxlint + Oxfmt + Husky setup. Fixed package.json (removed stray "22" package, aligned Node engine). Added weather domain types in `src/types/weather.ts`.
- **Options considered:** N/A for tooling; for domain types, modeled exactly per fixed `SavedLocation` shape from task spec (`Units`, `Status`, `SavedLocation`, plus API response types).
- **Decision & justification:** Chose to model `SavedLocation` explicitly with TypeScript interfaces and separate API response types. Reason: task requires no `any`/`ts-ignore` and strict typing across the app; explicit types make reducer and component contracts clear.
- **Concepts explained:** TypeScript strictness, discriminated unions / literal types (`Units`, `Status`), separation of domain vs API DTO types.
- **TODO:** Proceed to state tool decision (`useState` vs `useReducer`) for saved-locations collection.