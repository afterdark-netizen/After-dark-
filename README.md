# Project After Dark

Dark-luxury creator platform foundation built with Next.js, TypeScript, and PostgreSQL.

## Stack
- Next.js App Router
- Node.js route handlers
- PostgreSQL
- Prisma ORM

## Local setup
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set a private PostgreSQL connection string.
4. Run `npm run db:generate`.
5. Run `npm run db:push` to create the development schema.
6. Run `npm run dev`.

## Current status
- Dark-luxury landing page: scaffolded.
- PostgreSQL data model: scaffolded.
- API health endpoint: available at `/api/health`.
- Media submission endpoint: intentionally disabled (HTTP 503).

## Upload safety
Media uploads must not be enabled until authentication, independent adult-age verification, documented consent for every person depicted, rights checks, moderation, reporting, and takedown procedures are implemented and tested. See [video safety requirements](docs/video-safety.md).

Never commit `.env.local`, passwords, API keys, private identity documents, or signed upload URLs.
