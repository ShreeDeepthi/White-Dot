# White Dot Design Company

Next.js site with a public blog (`/blog`) and a password-protected admin panel (`/admin`) for publishing posts.

## Local setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in:
   - `DATABASE_URL` — a Postgres connection string (e.g. Vercel Postgres, Neon, Supabase).
   - `JWT_SECRET` — generate with `openssl rand -base64 32`.
3. `npm run db:migrate` — creates the database tables.
4. Create the admin account (run once, values are not stored anywhere in the repo):
   ```
   ADMIN_EMAIL="you@example.com" ADMIN_PASSWORD="choose-a-strong-password" npm run seed:admin
   ```
5. `npm run dev` and sign in at `/admin/login`.

## Deploying to Vercel

1. Push this repo to GitHub and import it in Vercel.
2. Add a Vercel Postgres (or other Postgres) database and set `DATABASE_URL` in the project's environment variables.
3. Set `JWT_SECRET` in the project's environment variables.
4. After the first deploy, run the migration and admin seed against the production database (e.g. via `vercel env pull` + running the same commands locally, pointed at the production `DATABASE_URL`).
