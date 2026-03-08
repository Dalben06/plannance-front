# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Type-check + build for production
npm run test:unit    # Run tests in watch mode
npm run test         # Run tests once with coverage
npm run lint         # Lint and auto-fix
npm run lint:check   # Lint without fixing (CI mode, 0 warnings allowed)
npm run type-check   # Run vue-tsc type checking
npm run check        # Full check: lint + type-check + tests
```

To run a single test file:
```sh
npx vitest run src/tests/stores/auth.spec.ts
```

Docker dev environment:
```sh
docker-compose up    # Runs dev server on port 5173 with hot reload
```

## Environment Variables

Create a `.env` file at the project root:
- `VITE_API_BASE_URL` — backend URL (defaults to `http://localhost:3000`)
- `VITE_GOOGLE_CLIENT_ID` — Google OAuth client ID for Google Sign-In
- `VITE_GOOGLE_API_KEY` — fallback Google API key if client ID is not set

## Architecture

**Stack:** Vue 3 (Composition API + `<script setup>`) · TypeScript · Vite · Pinia · Vue Router · Tailwind CSS v4 · Axios · Vee-Validate · Vitest + `@vue/test-utils`

### Layout System

`App.vue` dynamically resolves the layout component based on `route.meta.layout`:
- `'public'` → `layout/PublicLayout.vue` — minimal wrapper for landing/auth pages
- `'app'` → `layout/AppShell.vue` — full shell with `ToolbarMenu` for authenticated views

Routes set `meta: { layout: 'app', requiresAuth: true }` to opt into the authenticated shell.

### Router & Auth Guard

`src/router/index.ts` has a global `beforeEach` guard that:
1. Calls `authStore.hydrateSession()` to revalidate a stored token against the backend
2. Redirects unauthenticated users to `/auth`
3. Redirects authenticated users away from `/auth` to `/calendar`

### Auth Flow

**Token storage:** Access token and user object are persisted in `localStorage` under `access_token` and `auth_user` keys.

**`src/stores/auth.ts` (Pinia):** Central auth state. Key actions:
- `setSession(session)` — stores token + user after successful login
- `hydrateSession()` — called on every navigation; validates the stored token via `GET /api/v1/auth/me`
- `logout()` — clears both state and localStorage
- `loginAsDemo()` — sets a local-only demo user (no backend call)

**`src/components/auth/GoogleAuth.vue`:** Renders the Google Identity Services button. On credential response, calls `POST /api/v1/auth/google` with the Google `idToken`, receives an `AuthSession`, and calls `authStore.setSession()`.

### API Layer

- `src/api/http.ts` — Axios instance with base URL, 30s timeout, Bearer token injection interceptor, and normalized error handling (auto-clears storage on 401)
- `src/api/auth.ts` — Auth-specific API calls (`authenticateWithGoogle`, `getCurrentUser`)
- All API responses are typed as `ResponseAPI<T>` from `src/types/types.p.ts`

The `@` alias resolves to `src/`.

### Testing Conventions

Tests live in `src/tests/` mirroring the `src/` structure. The test environment is `jsdom`.

- Store tests: use `setActivePinia(createPinia())` in `beforeEach` and `localStorage.clear()`
- Component tests: use `vi.hoisted()` for mocks that must be hoisted before imports, then `vi.mock()` for modules
- Env vars in tests: use `vi.stubEnv()` / `vi.unstubAllEnvs()`

### Pre-commit Hooks

Husky + lint-staged run automatically on commit:
- `*.{ts,tsx,js,jsx,vue}` → `eslint --fix`
- `*.{json,md,css,scss,html}` → `prettier --write`

## Quality Gate

After every file edit or write, always run the project quality checks automatically through hooks.

Required checks:
1. Format the codebase
2. Run lint
3. Run TypeScript validation with no emit

Expected commands:
- `npm run format`
- `npm run lint`
- `npx tsc --noEmit`

If any check fails, inspect the output, fix the problem, and rerun the checks until they pass.

## Sensitive Data Policy

Never read, search, inspect, summarize, or expose secrets from sensitive files.

Sensitive files include, but are not limited to:
- `.env`
- `.env.*`
- `secrets/`
- `credentials/`
- private keys such as `id_rsa`, `id_ed25519`, `*.pem`
- service account files
- any file containing tokens, API keys, passwords, or certificates

If access to one of these files is required, stop and ask for explicit user confirmation first.