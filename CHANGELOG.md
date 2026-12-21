# Decision log — Character Catalog (Task 2)

## 2026-12-22 — Сессия 1: Инициализация

### Сделано

- `pnpm install`, зависимости из стартера.
- Проверены `pnpm dev`, `pnpm lint`, `pnpm format`, `pnpm build`.
- Проверен `pnpm verify:harness`.

### Решения

- Роутер: <выбор> — потому что <обоснование>.
- Режим React Router: <declarative/data> — потому что <...>.
- URL-схема: <...> — потому что <...>.
- E2E структура: <...> — потому что <...>.

### Проблемы

- `pnpm install` занял ~7 минут (медленный registry).
- `oxlint` понижен 1.98.0 → 1.82.0 (lock-файл стартера).
- E2E-скрипт в стартере называется `pnpm e2e`, не `test:e2e`.
