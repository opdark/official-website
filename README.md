# opdark.com: the Opdark official website

A static, bilingual website (English by default, French at `/fr/`), built with [Astro](https://astro.build) on the Opdark design system and deployed to GitHub Pages.

## Run it

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # static site in dist/
npm run check:i18n   # checks that fr.ts has every key en.ts has
```

## How it is organised

| Where | What |
| --- | --- |
| `src/i18n/en.ts`, `src/i18n/fr.ts` | All the words, per language. Pages hold no copy of their own. |
| `src/config/site.ts` | Contact details, socials, form endpoint, platform status, and the open items. A `null` value is hidden on the site. |
| `src/data/arms.ts` | The arms, their pages and design-system colours. |
| `src/data/nav.ts` | The header menu for each section (Group, each arm, Foundation). |
| `src/data/catalog.ts` | Digital platforms and Farms products, with their page addresses. |
| `src/pages/[...lang]/` | One file per page. Each builds once per language: `/about/` and `/fr/about/`. |
| `src/styles/tokens.css` | The design system's `tokens.css`, unchanged except for font paths. |
| `src/styles/site.css` | Site styles, built only from the tokens. |
| `public/brand/` | Approved logo SVGs (on-dark and on-light), byte-identical to the design system's files. |
| `src/assets/fonts/` | Opdark Display and Opdark Text (WOFF2). |

### Adding a language

1. Copy `src/i18n/fr.ts` to `src/i18n/<code>.ts` and translate it.
2. Add the code to `locales` and the maps in `src/i18n/index.ts`, and import the dictionary.
3. Add it to `langs` in `scripts/check-i18n.mjs` and run `npm run check:i18n`.

Every page is then built at `/<code>/…` with no other change.

## Design-system rules this site follows

Opdark design system, version `1797444945-f5b1` (16 Dec 2026).

- Dark-first, with a light mode. Visitors get their system setting, can switch with the sun/moon button in the header, and the choice is remembered. The header, heroes, navy bands and footer stay navy in both modes, as the design system's SiteHeader, Hero and SiteFooter specify. Light surfaces use the design system's `[data-theme="light"]` tokens and the on-light logo files.
- **Opdark Display** only in hero titles, hero eyebrows and page titles. Everything else, including card and section titles, is **Opdark Text**.
- “Opdark” in a header, eyebrow or title is the **wordmark image**, never typed. In body text it stays plain text.
- Logos are the approved SVG files, never redrawn or recoloured. Arm pages use that arm's logo and colour only (header rule, buttons, cards, gradients, footer rule).
- Cards are flat, square, on `surface-2` with a 6px top rule. Controls are 40/45px with 6px corners.
- Pillars always appear in the order Build, Raise, Celebrate.
- **Finance** uses the design system's *Trading* colours and logos until the rename lands there (see `src/data/arms.ts`).
- Footer social logos are the networks' own marks, from Font Awesome Free brand icons (CC BY 4.0, via the `@fortawesome/free-brands-svg-icons` package), shown in one colour. The design system draws no third-party logos itself.

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

1. In the repo, open **Settings → Pages**. Under **Build and deployment**, set the source to **GitHub Actions**.
2. Push to `main`. The site appears at `https://opdark.github.io/official-website/`. The workflow reads the address from Pages, so links and fonts work under that sub-path.
3. For opdark.com: add the domain under **Settings → Pages → Custom domain**, then point DNS at GitHub Pages. The next deploy builds for `/` automatically.

**Private repository:** GitHub Pages can publish from a private repo only if the `opdark` organisation is on **GitHub Team** or **Enterprise**. On GitHub Free, the repo has to be public for Pages to work. The published site is public either way. Only Enterprise Cloud can restrict who can view it.

## Before launch: open items

These come from the content doc's “Still open” list. Fill them in `src/config/site.ts` unless noted.

- [ ] **Contact:** street address, phone, WhatsApp; social pages (`social` in `site.ts`: until each is set, its footer link goes to the Opdark home page); confirm the reply time (`replyWorkingDays`, currently 2).
- [ ] **info@opdark.com:** set up the mailbox before launch. Every form and link uses it.
- [ ] **Forms:** choose a form service (Formspree, Web3Forms, Basin…) and set `formEndpoint`. Until then, forms open the visitor's email app with the message written out.
- [ ] **Registered company name** for the copyright line (`legalName`).
- [ ] **Farms:** marketplace app name, launch month and store links; units and prices for each crop and for poultry; set `processingLive` once processing is live or dated.
- [ ] **Platforms:** mark each one live or soon (`platformStatus`).
- [ ] **Savings app:** decide whether it sits under Digital now or Finance after 2030, and check the Bank of Ghana licence first.
- [ ] **Taglines:** confirm Finance's tagline, and check every tagline against Ghana's trademark register.
- [ ] **Finance colour and logo:** update when the design system ships them.
- [ ] **Foundation:** pledges only until the NPO registration is complete.
- [ ] **Legal:** have a lawyer review the Privacy policy (Data Protection Act, 2012, Act 843) and Terms of use, then set `legalReviewed: true` to remove the draft notice.
- [ ] **French:** have a fluent speaker review `src/i18n/fr.ts`. “Builders” is rendered “Bâtisseurs”; arm brand names stay in English.
- [ ] **News:** write the three launch articles; the page shows the empty state until then.
- [ ] **Photos:** real photos of the farm and the work, with consent; no founder names or faces until January 2028.
- [ ] **Digital sub-pages:** platform statuses (`platformStatus`, now Live / In testing / Coming soon) and links once live (`platformLinks`); budget bands for *Start a project* (`budgetBands`, the field stays hidden until set); confirm the FAQ answer “Yes, we work remotely with clients across Africa”; confirm whether clients also own the code written for them (*How we work* only says “Your data is yours”); final Savings app features depend on licensing.
- [ ] **Farms sub-pages:** units and availability per product (`farms.products`); how-to-order FAQ and farmer FAQ answers (`farms.orderFaq`, `farms.farmerFaq`; both stay hidden until set); confirm payment methods (“mobile money or card”), delivery or pick-up, invoicing terms, regions and minimum farm size, and the farm visit or call; *Our farms* sections (where and how we farm, food safety, photos) are left off until written. The buyers page says the plan is reviewed “regularly” until you choose month or season.
- [ ] **Font licence:** replace `src/assets/fonts/FONTS-LICENSE.md` with the `OFL.txt` from the Opdark Text package.
