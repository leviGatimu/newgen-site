# HANDOFF

## Current Task
Make the site dynamic with a real admin panel: database-backed content,
working public forms, and a full admin (content, inbox, media, settings, users).

## Status
**Solved and verified end to end.** 18/18 browser tests pass against the real
Neon database on a production build (`next start`): login, CRUD, public-page
revalidation, contact + application forms → inbox, uploads, settings, roles,
mobile drawer, sign-out. All QA data and the temporary QA account were deleted
afterwards. Production build clean; `tsc` clean; lint clean on all new code.

Owner account: `admin@nga.ac.rw` (created by the user). **The password was
pasted in chat — the user should change it under My account.**

## How it works
- **Database: Neon** project `new-generation-academy` (`gentle-star-92978302`,
  aws-us-east-1 — same region as Vercel's default functions). `.env` holds
  `DATABASE_URL` (pooled, app) and `DIRECT_URL` (direct, Prisma CLI only —
  PgBouncer can't run migrations). Docker is no longer needed.
- **Public reads**: `lib/data/public.ts` maps rows onto the existing view types,
  so components didn't change. Pages stay **static**; admin writes call
  `revalidatePublic()` (`lib/revalidate.ts` — the one map of entity → public
  pages). Events also revalidate hourly ("upcoming" depends on the clock).
  Blog articles: `/news/blog/[slug]`, exact-path revalidated on publish/rename/delete.
- **Settings** (`site_settings`, single row) feed every email/phone/address on
  the site, footer socials (hidden when blank), the CTA banner, and the
  applications on/off switch. `config/site.ts` is now only a fallback.
- **Admin kit**: `lib/admin/{guard,crud,form,activity}.ts` + `components/admin/*`.
  Each section = `config.ts` (zod schema + field defs) + 3-line `actions.ts` +
  list/new/[id] pages using `ResourceForm`. Every server action re-checks auth.
- **Media**: uploads → sharp (rotate, ≤1600px, WebP) → `media` table → served
  at `/media/<id>` with immutable caching. Isolated in `lib/media.ts` + the
  route, so moving to blob storage only touches those. Image fields accept only
  `/media|/images|/brand` paths — next/image throws on unlisted hosts.
- **Public forms** (`lib/forms/actions.ts`): honeypot + min fill time + 5/hour
  per IP-HMAC rate limit (IP itself never stored). Verified the limiter fires.
- **Forms use `lib/use-form-submit.ts`** — React 19 resets `<form action>`
  after submit, which wiped typed input on validation errors. Any new form
  must use this hook (pattern in the file's doc comment).

## Deploying to Vercel (not done — needs the user)
1. Vercel → Settings → Environment Variables: `DATABASE_URL`, `DIRECT_URL`,
   `AUTH_SECRET` (fresh value for production). Values from Neon console → Connect.
2. Deploy. The DB is already migrated + seeded; future schema changes need
   `npx prisma migrate deploy` (uses DIRECT_URL).
3. Note: one local build failed transiently on `next/font/google` and passed on
   retry — if a Vercel build fails that way, redeploy.

## Commands
`npm run db:seed` (idempotent — only fills empty tables) ·
`npm run db:migrate` · `npm run db:studio` ·
`echo 'PASSWORD' | npm run admin:create -- --email … --name '…' --role OWNER`
(the `!` shell isn't interactive, so pipe the password). Admins can also be
added in the UI: Admin users (owner only) generates a one-time password.

## Content the school should replace (seeded from the old placeholder files)
- Leadership/faculty names (except the founder) — **placeholders**.
- Homepage testimonials — **invented names**; replace or deactivate.
- Announcements marked "(Illustrative notice.)"; jobs are generic examples.
- Events: placeholder dates — only the Carol Service is still upcoming.
- Partner names are "Partner 1…14" (logos have no names in the source).

## Not built (worth doing next)
- Email notifications for new applications/messages (needs a provider, e.g.
  Resend; `site_settings.notifyEmail` column already exists).
- Sidebar badge counts lag one navigation after opening a NEW item (layout and
  page render in parallel). Cosmetic.
- Gallery pages (innovation/student-life) are still hardcoded image lists.

## Out of scope — found, not fixed
- Pre-existing lint errors: unescaped `'` in admissions, downloads, calendar,
  careers, clubs pages; `components/brand/counter.tsx` setState-in-effect.
- Address discrepancy: site says Rugando (KG 642 St); press says Kimihurura; Google Maps pin labels it KG 28 Ave. Confirm.
- `assets/` (7.6MB) duplicates `public/images/`; `public/videos/hero.mp4`
  (122MB LFS) unreferenced.
- `docker-compose.yml` + `db:up/down/reset` scripts are now unused (Neon).

## Dev troubleshooting
- A `PrismaClientKnownRequestError` on `getSettings` (root layout) in dev with
  "Can't reach database server" / "Connection terminated unexpectedly" = this
  machine lost its link to Neon (us-east-1, ~240 ms RTT, ~1.5 s per new
  connection). Not a code bug: it self-recovers, just reload. The full cause
  is in `.next/dev/logs/next-development.log`; the overlay often hides it.
  Production is unaffected (pages are static; failed ISR keeps the old page).
- Port 3000 is usually taken by the separate `study-tracker` app, so NGA's
  dev server lands on **3001**. Hitting :3000 gives a `/welcome` redirect.

## Recently Completed
- 2026-11-19: diagnosed dev Prisma error as a transient Neon connectivity drop (no code change).
- Contact page revamp: split hero (call/email copy, visit), topic-chip form with contextual hints, char count, focus-on-error, "what happens next" success + send another; quick-answer routes; map with directions card. Verified in browser (desktop + 375px, real submit → inbox, test row deleted).
- Admin panel + dynamic site on Neon; 18/18 e2e passing.
- Mega-menu featured panels for Resources and News.
- Site completion pass: 14 pages, `/codingacademy` rebuilt from research, photos.
- Backend foundation; scroll/render performance pass.
