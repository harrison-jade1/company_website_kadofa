# Kadofa Technologies Website

Marketing site for **Kadofa Technologies** — an AI and blockchain company based in San Francisco.

## Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion**

## Run locally

```bash
cd site
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize later

| What | Where |
|------|--------|
| Logo | `public/logo-mark.png` and `src/components/Logo.tsx` |
| Token avatar | `public/katirx-token.svg` |
| Copy | Hero, Solutions, About components |
| Company email | `src/lib/company.ts` (`info@kadofa.com`) |
| Token name | `src/lib/company.ts` (`Katirx`) |
| LinkedIn URL | `COMPANY_LINKEDIN_URL` in `src/lib/company.ts` |
| Founder LinkedIn | `FOUNDER_LINKEDIN_URL` in `src/lib/company.ts` |
| Telegram URL | `COMPANY_TELEGRAM_URL` in `src/lib/company.ts` |
| Book a call | `COMPANY_CALENDLY_URL` in `src/lib/company.ts` |
| Applications sheet | `/applications` with `APPLICATIONS_VIEW_KEY` from `.env.local` |
| Netlify env | Set `APPLICATIONS_VIEW_KEY` in Site configuration → Environment variables, then redeploy. Live forms save through `/.netlify/functions/inbox`. |
