# CLAUDE.md

## Project Overview

Roomer-TS is the TypeScript port of the Go-based Roomer focus pod booking app. It uses Hono (web framework), Drizzle ORM, SQLite (better-sqlite3), and HTMX for UI interactivity.

## Commands

```bash
make dev              # Hot-reload development (tsx watch)
make test             # Run tests (vitest)
make lint             # Type-check (tsc --noEmit)
make build            # Compile TypeScript
make clean            # Remove roomer.db
```

## Routes

| Method | Route | Purpose |
|--------|-------|---------|
| GET | `/` | Booking calendar grid |
| GET | `/bookings/form` | Booking creation form (HTMX fragment) |
| POST | `/bookings` | Create booking |
| DELETE | `/bookings/:id` | Cancel booking (HTMX) |
| GET | `/pods` | Pod management |
| POST | `/pods` | Create pod |

## Architecture

```
src/
├── index.ts              # Entry point — Hono server on :8080
├── app/
│   ├── app.ts            # Hono app setup, middleware, register modules
│   └── database.ts       # Drizzle + better-sqlite3 init, run migrations
├── bookings/             # domain, repository, usecase, handler, templates, routes
├── pods/                 # domain, repository, usecase, handler, templates, routes
└── shared/
    └── templates.ts      # Layout template (HTML shell, nav, CSS, HTMX)
```

## Testing

Tests use in-memory SQLite. Run a single test:
```bash
npx vitest run tests/bookings/usecase.test.ts
```
