# 🕶️ smartglass.games — gaming on smart glasses, figured out

An editorial site comparing display glasses for gaming, with setup guides for the Steam Deck, Switch, consoles and phones.

- **Comparison**: 8 pairs with specs, a verdict, points where sources disagree, and links to the sources
- **5 guides**: the basics, Steam Deck, Switch and Switch 2, phone and cloud gaming, and how to choose
- **"The Drop"**: newsletter signup, stored in Postgres

All content is in `src/data/glasses.ts` and `src/data/guides.ts`. To update the site, edit those files and redeploy.

## Editorial rules

- Nobody has tested these products for the site. Pages say "compared from published specs and reviews". Don't add scores or testing claims unless you test.
- **Open the linked sources and confirm the specs before launch**, then again every quarter. Update `CHECKED` in `src/data/glasses.ts` when you do.
- The "Check price" button appears only when a device has a `buyUrl`, and it is labelled as an affiliate link.

**Stack:** Next.js 16 · TypeScript · Tailwind v4 · Prisma + Postgres (newsletter only). No sign-in or AI key needed.

## Local development

```bash
npm install
cp .env.example .env      # optional, only for the newsletter
npx prisma db push        # optional, only for the newsletter
npm run dev
```

## Deploy (Vercel + smartglass.games)

1. Import the repo at vercel.com/new.
2. Optional: add `DATABASE_URL` and run `npx prisma db push`.
3. Add `smartglass.games` under Domains and set the DNS records Vercel shows.
