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


## Supabase setup for accounts and private media

1. Create a Supabase project.
2. In Project Settings → API, copy the Project URL and anon/public key into Netlify environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Set `SUPABASE_MEDIA_BUCKET=creator-media`.
4. In Supabase Authentication → URL Configuration, add your deployed site URL and the matching redirect URL.
5. In Supabase Authentication → Providers, enable Email and configure email confirmation.
6. Run `supabase/setup.sql` in the Supabase SQL Editor. This creates a private video bucket with a 250 MB cap and per-user folder policies.
7. Redeploy the Netlify site after setting the variables.

The app supports verified email sign-up, password sign-in, account profile metadata, sign-out, and private signed video uploads. Uploads are restricted to MP4, WebM, and MOV, require a signed-in account and rights/content declarations, and are not automatically published. Only non-explicit creative uploads are supported by this workflow.

The public homepage was intentionally left unchanged. No Supabase secrets belong in GitHub. Use only the anon/public key in the browser environment; never expose a service-role key.
