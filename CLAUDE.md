# Master Sound: instructions for Claude Code

Read `AGENTS.md` too: this is Next.js 16, check `node_modules/next/dist/docs/` before using an API you are unsure of.

## What this is
mastersound.ge: event sound, lighting, stage, stage roofing and LED screens in Tbilisi. One landing page in Georgian. Goal of the site: get a request on WhatsApp.

## Stack and deploy
- Next.js 16 (App Router, Cache Components), TypeScript, Tailwind v4, pnpm.
- Vercel deploys every push to `main` automatically. Domain DNS is at Namespace.ge (A @ 76.76.21.21, CNAME www to cname.vercel-dns.com). Do not suggest changing nameservers.
- Supabase is OFF for now (owner's decision). Data comes from `lib/fallback.ts`. The `/admin` panel and DB code stay in the repo, ready for later. Do not create a Supabase project unless asked.

## Where to change things
| Change | File |
|---|---|
| Equipment, sets S/M/L, phones, WhatsApp, social links | `lib/fallback.ts` |
| Services texts | `components/site/ServicesCarousel.tsx` |
| Who we serve, how we work | `components/site/How.tsx` |
| FAQ (also feeds the FAQPage schema) | `components/site/Faq.tsx` |
| SEO title/description | `app/layout.tsx`; LocalBusiness schema in `app/(site)/page.tsx` |
| Colors, fonts, layout CSS | `app/globals.css` (all site CSS lives inside `@layer components`) |

Social links that are empty strings are hidden automatically. Put full URLs when the accounts exist.

## Brand rules (brand book)
- Colors: black #0E0E0E, paper #F4F4F2, red #E5352B (accent only, never large backgrounds except the contact section), console #161616.
- Use the CSS variables in `app/globals.css` `:root`, never new hex values. Greys on dark: `--t1` #E4E4E2, `--t2` #B5B5B5, `--t3` #A3A3A3, `--t4` #8A8A8A (lowest allowed for text). Lines: `--line`, `--line-2`, `--line-strong`. On light: `--ink-2`, `--ink-3`, `--paper-line`, `--paper-line-2`.
- White text on red uses `--red-600` #CC2C23 (hover `--red-700`), because white on #E5352B is only 4.3:1. Keep #E5352B for accents, faders and large type.
- Minimum text size 12px. Radii: 4px controls, 8px cards and panels, 999px pills only.
- Fonts: Noto Sans Georgian for all text; Michroma only for Latin uppercase labels and numbers.
- Buttons radius 4px, cards 8px. Mobile first, tap targets at least 44px. Respect `prefers-reduced-motion`.
- Logo: two identical faders with ticks, no red, no frame.

## Copy rules
- Georgian UI everywhere. Short, plain sentences.
- Never invent prices, quantities, client names, reviews, years of experience or event counts. If the owner has not given a fact, leave it out.
- Prices are given on request unless the owner provides "from" prices.

## Workflow
1. `pnpm install --frozen-lockfile`
2. `pnpm lint && pnpm exec tsc --noEmit && pnpm build`. In a sandbox without internet, `pnpm build` can fail on Google Fonts (403); that is not a code error.
3. Small commits, push to `main`, then check https://mastersound.ge shows the change.
4. Never commit `.env*`, tokens or keys. Telegram token/chat id live only in Vercel env vars.

## Open items (waiting on the owner)
- Real photos of equipment and past events (portfolio section).
- Instagram, Facebook, TikTok URLs.
- Real inventory quantities and confirmed models.
- Optional "from" prices for sets S/M/L.
- Optional English version.
