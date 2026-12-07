# Project After Dark

A dark-luxury home for original cartoons, animation, short films, character art, and independent creators.

## Stack
- Next.js App Router
- React and TypeScript
- PostgreSQL and Prisma data model

## Routes
- `/` Home
- `/explore` Discovery catalogue
- `/studio` Creator workspace
- `/studio/upload` Video publishing setup
- `/api/health` Service configuration status
- `POST /api/uploads` Closed until secure publishing prerequisites are configured

## Local setup
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set a private PostgreSQL connection string.
4. Run `npm run db:generate`.
5. Run `npm run db:push` for a development database.
6. Run `npm run dev`.

## Publishing readiness
The publishing screen and API boundary are in place, but uploads are deliberately disabled. Before accepting videos, configure authenticated creator sessions, private object storage, short-lived signed upload and playback URLs, strict file validation, malware scanning, moderation, copyright reporting, backups, and takedown procedures.

The health endpoint checks whether the database and storage environment variables exist. It does not claim authentication or publishing are ready. Never store video files in this public GitHub repository.

Never commit `.env.local`, passwords, API keys, private documents, or signed upload URLs.
