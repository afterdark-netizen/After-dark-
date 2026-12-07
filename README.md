# Project After Dark

A dark-luxury home for original cartoons, animation, short films, character art, and independent creators.

## Stack
- Next.js App Router
- React and TypeScript
- PostgreSQL and Prisma data model

## Local setup
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set a private PostgreSQL connection string.
4. Run `npm run db:generate`.
5. Run `npm run db:push` for a development database.
6. Run `npm run dev`.

## Routes
- `/` Home
- `/explore` Discovery catalogue
- `/studio` Creator studio foundation
- `/api/health` Service configuration status

## Before real publishing
The interface and data model are a foundation, not a live upload service. Before accepting videos, configure authentication, private object storage, signed uploads, file-type and size validation, malware scanning, copyright reporting, moderation, backups, and takedown procedures. Never store video files in this public GitHub repository.

Never commit `.env.local`, passwords, API keys, private documents, or signed upload URLs.
