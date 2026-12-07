# Project After Dark

A dark-luxury, adults-only media community foundation.

## Stack
- Next.js App Router
- React
- TypeScript
- PostgreSQL planned for persistent application data
- Private object storage planned for media uploads

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill values only in your local environment.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Important launch gates
This repository is a UI foundation, not a production-ready upload service. Do not upload videos to this public GitHub repository.

Before enabling accounts or media uploads, implement and test:
- Reliable age assurance that prevents minors from accessing the service.
- Adult identity and consent verification for every person depicted.
- Explicit uploader rights and documented consent.
- Private media storage with signed, short-lived access URLs.
- Reporting, moderation, takedown, and appeal workflows.
- Secure authentication, rate limits, audit logs, and data-retention controls.
- Legal review for the jurisdictions where the service operates.

Never upload non-consensual intimate imagery, content involving minors, or material shared without the depicted person's informed permission.