# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Simulador Prueba Senescyt — a Next.js 15 (App Router) app that runs a 40-question timed practice exam (Verbal/Lógico/Abstracto reasoning), backed by Google OAuth login and Postgres persistence of each attempt. Score is on a 0–1000 scale.

## Commands

```bash
npm run dev              # start dev server (localhost:3000)
npm run build             # production build
npm run start             # run production build
npm run db:push            # prisma db push — sync schema.prisma to the DB (no migrations dir; schema is pushed directly)
npm run db:generate         # prisma generate — regenerate Prisma Client after editing schema.prisma
```

There is no lint/test script and no test suite in this repo.

## Environment

Local dev needs `.env.local` with: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, and DB vars (`POSTGRES_PRISMA_URL` is what `prisma/schema.prisma` actually reads — it's a Neon Postgres pooled connection string; the other `POSTGRES_*`/`PG*` vars are Vercel/Neon boilerplate but unused by Prisma directly).

## Architecture

**Auth**: NextAuth v4 (Google provider only) configured in `src/lib/auth.js`, wired into the single catch-all route `src/app/api/auth/[...nextauth]/route.js`. `authOptions` uses `PrismaAdapter` and exposes `session.user.id` via the `session` callback (`token.sub`). `RootLayout` (`src/app/layout.js`) fetches the session server-side with `getServerSession` and passes it into `SessionProvider` (client component wrapping NextAuth's `SessionProvider`) so both server and client components can read auth state.

**Data model** (`prisma/schema.prisma`): standard NextAuth `User`/`Account`/`Session`/`VerificationToken` tables plus a custom `Attempt` model (`userId`, `score`, `total`, `score1000`, `answers` and `questions` stored as JSON-encoded strings, `timeSpent`, `completedAt`). There's no migrations folder — schema changes are applied with `prisma db push`, not `prisma migrate`.

**Prisma client**: `src/lib/prisma.js` uses the standard Next.js dev-mode singleton pattern (`globalThis.prisma`) to avoid exhausting connections under hot reload.

**Question bank**: `src/data/questions.js` exports a static array of ~44 questions (`Razonamiento Verbal` / `Lógico` / `Abstracto`), each with `options`, `correctAnswer`, and `explanation`. `SenescytSimulator` (`src/components/SenescytSimulator.jsx`, client component) shuffles and slices 40 of them client-side per attempt, drives the whole exam state machine (`start` → `playing` → `results`) with local React state, and runs the 60-minute countdown with `setInterval`.

**Scoring is server-authoritative**: the client computes a score for immediate display, but `POST /api/attempts` (`src/app/api/attempts/route.js`) independently recomputes `correctCount`/`score1000` from the submitted `questions`/`answers` payload before persisting — don't move that comparison logic client-side only. `GET /api/attempts` returns either a single attempt (`?id=`) or the caller's full history, always scoped to `session.user.id`.

**Pages**: `src/app/simulador/page.js` renders `SenescytSimulator`; `src/app/dashboard/page.js` lists the current user's attempts (server component, queries Prisma directly); `src/app/dashboard/[id]/page.js` shows one attempt's detail; `src/app/admin/page.js` is a global view across *all* users' attempts — note it only checks that a session exists (`redirect('/')` if not authenticated), there is no role/admin check, so any logged-in user can view every user's attempts.

**Path alias**: `@/*` maps to `src/*` (see `jsconfig.json`).

**Styling**: Tailwind CSS 4 via `@tailwindcss/postcss` (no `tailwind.config.js` — v4 uses CSS-based config in `globals.css`).

## Notes on repo history

The app was migrated from a Vite SPA to Next.js (App Router); the old Vite `app.jsx` has been removed. When making changes, there's no need to preserve Vite-era patterns.
