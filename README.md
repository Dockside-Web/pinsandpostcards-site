# Pins & Postcards (marketing site)

The public site for the Pins & Postcards app (`../pinsandpostcards-app`). Static Astro 7 + Tailwind 4,
built from the Dockside `astro-website-template`, deployed to Cloudflare Workers. Every "Log in",
"Get started" and "Try the demo" is a plain link into the app.

## Commands

| Command | |
|---|---|
| `npm run dev` | Dev server at http://localhost:4322 (the app's dev server needs 4321, so they run side by side) |
| `npm run check` | Type-check |
| `npm run build` | Build to `dist/` |
| `npm run deploy` | Build + deploy to Cloudflare |
| `npm run test:screens` | A fresh picture of every page on a phone and a wide screen, in `screens/.shots` (builds the site and serves it on port 4390). Git-ignored, for checking UI work; never committed or kept |

## Where things are

- `src/site.config.ts`: name, description, SEO, and `app.url` (where every app link goes).
- `src/lib/links.ts`: the links into the app (under `npm run dev`, the one on this computer). "Try the demo" goes to the demo's own address
  (`app.demoUrl`, demo.pinsandpostcards.com), which signs the visitor in to the read-only demo account.
- `src/pages/index.astro`: the home page, one component per section in `src/components/home/`.
  The page follows one trip's life: the map in the hero, one trip's spots, all your trips,
  sharing, costs, then the demo. The nav (`Navigation`) goes to pages, not to sections: a
  Features menu with the four feature pages and Blog beside the logo; Log in, Try the demo (an
  outline button) and Sign up on the right (in a row from 840px wide, a menu button under that).
  The page's own big buttons say Get Started. The footer (`Footer.astro`) has the logo and a
  line, three columns (Features; Blog, Changelog and Contact; the app's links), then © with Privacy,
  Terms and Refunds.
  - `Hero`: the lake photo, the app on a laptop, a torn-paper edge (`TornEdge`) and the
    departure board across it (`DepartureBoard`: spins up on load, then flips through the demo's
    trips).
  - `Spots`: the phone (`PhoneTrip`: a real screenshot of the demo's Mexico City trip in a drawn
    phone) and what each spot keeps.
  - `Trips`: the Trips screenshot, hanging down into Sharing.
  - `Sharing`: the demo's Lisbon & Porto share link (`SharedLisbon`: a real screenshot, tall, in a
    drawn browser) and the three ways to share.
  - `Together`: the costs band, with the Lisbon & Porto expenses screenshot.
  - `Demo`: the demo account's real trips as photo cards, each with a passport stamp.
- Feature pages: `src/pages/travel-map.astro`, `countries-visited.astro`, `split-trip-costs.astro`
  and `share-travel-tips.astro`, all on `src/layouts/FeatureLayout.astro` (heading and picture,
  pinned points on mist, the page's own detail, blog posts that link to it, the demo, the closing
  band). Linked from the nav's Features menu and the footer.
- Blog: one Markdown file per post in `src/content/blog/`; the file name is the address
  (`track-countries-visited.md` → `/blog/track-countries-visited`). The header fields are checked in
  `src/content.config.ts`. Put photos in
  `src/assets/` and point `hero:` or `![alt](../../assets/…)` at them. A post shows up under "From
  the blog" on a feature page by linking to it in its text, e.g. `[your travel map](/travel-map)`.
  Its link preview is its hero photo cropped to 1200×630. Pages: `src/pages/blog/`; helpers:
  `src/lib/blog.ts`; RSS at `/rss.xml` once `url` is set (`src/pages/[feed].xml.ts`).
- Changelog (`/changelog`, linked in the footer): one Markdown file per version in
  `src/content/changelog/`, named for it (`1.0.md`, `1.1.md`). The header has `version`, `date`,
  `title`, a one-line `summary` and an optional `image` with `imageAlt`; the text under it is the
  details (short `###` headings and bullets). The newest is shown in full with NEW; earlier ones
  are folded under "Earlier updates" (date, version, title and summary showing). Each has its own
  address, `/changelog#v1-0`, which opens it. Page: `src/pages/changelog.astro`; helpers:
  `src/lib/changelog.ts`.
- Pricing (`/pricing`, in the nav and footer): Free, Plus yearly and Founding member on white cards, then a few questions.
  The same three cards as the app's `/plan`: change them together. Free's button signs up; the paid ones
  sign up or log in, then go straight on to pay (the app's `/plan?buy=`, then Checkout). `FOUNDING_OPEN` in the page shows Founding member: turn it off with the app's.
- Checkout (`/checkout`): only for paying, where the app's Plans page sends people (`?_ptxn=`) and back. Paddle's
  form opens over it; its live client-side token (public) is `app.paddleToken` in `src/site.config.ts`, its sandbox
  one `PUBLIC_PADDLE_SANDBOX_TOKEN` in `.env`, put there by the app's `npm run paddle:sandbox`. Not in Google or
  linked anywhere. Tests: `screens/checkout.spec.ts`.
- `src/components/PageHero.astro`: the hero of every page but the home page (feature pages, the
  blog and its posts, Contact, Privacy, Terms, Refunds, not found): the lake photo behind the nav, the
  title in white, a torn edge into the page. Each page passes its own slice of the photo.
- `src/components/CTA.astro`: the closing band, with the privacy promise and Get Started.
- `src/styles/global.css`: the colours, the app's brand (sage, mist, cream, ink, and terracotta `cta`
  only for the main button and `brand` for the logo's pin and "&") and fonts (Outfit, and Literata for
  the logo's name, self-hosted through `astro.config.mjs`). The logo is always `Wordmark` (the
  app's postcard mark and name, `on` light, dark or a photo). The icons in `public/` and `og-default.png` are the app's, made there by
  `npm run build:brand-images`: copy them over when they change.
- `src/assets/`: photos and app screenshots, optimized at build time.
- `screens/`: takes the screenshots (`pages.spec.ts` lists the pages; blog posts are found by
  themselves). A new page goes in its list. The pictures are never committed.

The site and the app share one brand (the design canvas's "Final" artboards): the app's
screenshots are of the app as it is now, light mode, from the demo account.

## Before launch

- [ ] Photos are free Unsplash stock for now (hero lake, closing fjord, the five trip cards). Swap
      in your own when you have them
- [ ] **Review the legal pages.** Privacy and Terms are live and in Google, but
      are written from what the app does today and still need a review. Update "Last updated" on
      any change
- [ ] Add the email service to Privacy's "How we share information" when the app sends email
- [ ] Re-take the app screenshots in `src/assets/` (`app-*.png`, from the demo account, light, its
      demo strip hidden) when the app's look changes
- [ ] The template's launch list: the custom domain and `workers_dev: false` are done; left are
      Search Console and analytics
