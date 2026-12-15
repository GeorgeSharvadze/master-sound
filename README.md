# Master Sound

ხმა, განათება, სცენა, გადახურვა და LED ეკრანი ღონისძიებებისთვის — თბილისი. Live: https://mastersound.ge

- **Stack:** Next.js 16 (App Router, Cache Components) + TypeScript + Tailwind CSS v4, pnpm. Supabase (Postgres, Auth, Storage). Hosted on Vercel.
- **UI language:** Georgian. Brand tokens are in `app/globals.css` (`@theme`).
- **Old static site:** `legacy/index.html`, kept for reference until parity is confirmed.

## Structure

| Path | What |
|---|---|
| `app/(site)/page.tsx` | Public landing page (static, revalidates every 60 s) |
| `components/site/*` | Header, Hero, ServicesCarousel, Sets (master-fader console), Catalog (tech rider + floating list), How, Contact, Footer |
| `app/actions/request.ts` | Contact form → `requests` table + Telegram notification |
| `app/admin/*` | Admin panel: requests, equipment (CRUD + photos), sets, settings |
| `lib/data.ts` | Cached reads from Supabase (`"use cache"`, tag `catalog`), with a static fallback |
| `lib/fallback.ts` | Original catalog and set texts (seed source and offline fallback) |
| `supabase/migrations/` | Schema, RLS, storage bucket, seed |
| `proxy.ts` | Refreshes the admin session (`/admin`, `/auth`) |

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Example | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxx.supabase.co` | Project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_…` | Publishable (anon) key, safe for the browser |
| `ADMIN_EMAILS` | `a@example.com,b@example.com` | Who may sign in to `/admin` (also add them to the `admins` table) |
| `TELEGRAM_BOT_TOKEN` | `123456:ABC…` | Secret, server-only |
| `TELEGRAM_CHAT_ID` | `123456789` | Chat that receives new requests |

No service-role key is used anywhere. Admin writes go through the signed-in admin's session and RLS.

Without the Supabase variables the site still works: it shows the built-in catalog, and the form falls back to WhatsApp plus Telegram.

## Supabase setup

1. Apply `supabase/migrations/*.sql` in order (SQL editor or `supabase db push`).
2. Add the admins: `insert into public.admins (email) values ('you@example.com');`
3. Auth → URL configuration: Site URL `https://mastersound.ge`, and add `https://mastersound.ge/auth/callback` to the redirect URLs.

Regenerate the seed after changing `lib/fallback.ts`: `node scripts/gen-seed.mts > supabase/migrations/<timestamp>_seed.sql`.

## Develop

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build && pnpm lint
```
