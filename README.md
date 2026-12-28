# Promobile landing

Marketing site for [promobile.app](https://promobile.app) — Apple Ads and ASO
in one workspace. The landing, pricing, the comparisons, the blog, the legal
pages and "Book a demo", built from the "New Landing" Figma file, English only
for now.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run typecheck
npm run sync-tokens  # diff our tokens against a live platform build
```

## Stack

| | |
|---|---|
| Framework | Next.js 15, App Router, TypeScript |
| Rendering | SSG — every live locale is prerendered (`generateStaticParams` + `setRequestLocale`) |
| Animation | [Motion](https://motion.dev) via `LazyMotion` + `domAnimation` (`strict`, so only `m.*` compiles) |
| Styling | CSS Modules per section, Tailwind v4 for the odd utility |
| i18n | next-intl for routing and locale detection; copy lives in typed modules |
| Fonts | Sora; Rubik for the Cyrillic locales, which Sora cannot set. Self-hosted by `next/font` |

## Layouts

Three frames in Figma, three layouts in the code:

| frame | applies to |
|---|---|
| Desktop 1440 | the base styles, and everything wider |
| Desktop 1280 | `(min-width: 1100px) and (max-width: 1366px)`, one block at the end of each module |
| Mobile 390 | `(max-width: 767px)` |

768–1099 has no frame. It takes the desktop styles and stacks what no longer
fits side by side.

## Design tokens

`src/styles/landing.css` holds the landing's colours and type, 1:1 with the
Figma library. `src/styles/tokens.css` is the platform's own two-theme set; the
wait-list dialog and the parked sections still speak it.

`npm run sync-tokens` compares `tokens.css` with a platform build and prints
what drifted. It never writes — the landing lagging the app is intentional. One
known quirk: the script parses stylesheets statically, so where the platform
overrides a token across two files the computed value in a live tab is the
authority, not the diff.

The design is light only, so `<html>` is pinned to `data-theme="light"`.
`lib/theme.ts` and `ThemeSwitch` still work and can come back once there are
dark frames to build from.

## The hero picture

A poster first, then `public/hero-anim.html` fades in over it: a coded
walkthrough of the product in an iframe. It pauses when the hero scrolls away.
Anyone who asked for reduced motion keeps the poster.

A real capture can replace it with env vars alone:

```
NEXT_PUBLIC_HERO_LOOP_MP4=/media/dashboard-loop.mp4
NEXT_PUBLIC_HERO_LOOP_WEBM=/media/dashboard-loop.webm
NEXT_PUBLIC_HERO_LOOP_POSTER=/media/dashboard-poster.webp
```

It is shown at 1200×680.

## Where it runs

`www.promobile.app` is the Express server of the `promobile-asa-land` repository.
It takes `/`, `/pricing`, `/vs/*`, `/blog/*`, `/book-a-demo`, `/legal/*` and the
assets from this app, deployed on Railway as `asa-lend` on every push to `main`. A
new page here has to be added to `LANDING_PAGES` in that server before it opens on
`www`.

There `/api/demo` and `/api/waitlist` are answered by the server too: requests go
to the team's Telegram chat and Slack channel. The routes in this app only serve
the bare Railway address.

The tags load on `promobile.app` only and wait for the cookie banner
(`components/CookieBanner.tsx`, the one of AppInstalls on `vanilla-cookieconsent`):
Google Tag Manager with GA4 for "Analytics". The container also holds Hotjar for
the platform; `lib/tags.ts` blocks it here. The events are in `lib/analytics.ts`; no
event is recorded without the consent either. The choice is kept in `cc_cookie`
for 12 months, as the Cookie Policy says, and "Cookie settings" in the footer
changes it.

## Log in

The button leads to the platform, `https://ads.promobile.app/login`. Set
`NEXT_PUBLIC_LOGIN_URL` before the build to send a preview to another
environment.

## Languages

Only English is live. `ru` and `uk` are written but hidden: no page, no
hreflang, no sitemap entry, no switcher, and `/ru/…` and `/uk/…` redirect to the
English page (307, so browsers do not remember it). English has no prefix. To bring one back, add it to
`LIVE` in `src/i18n/routing.ts`; the switcher returns to the footer by itself.

## Content

`src/content/{en,ru,uk}.ts`, shape pinned by `src/content/types.ts` — a
translation that drifts from the structure fails `npm run typecheck` rather
than rendering half a page.

English is the copy of the Figma file. **`ru.ts` and `uk.ts` are translations of
it and have not been through marketing.** The product pictures stay in English
in every language.

Copy is passed down as props rather than through a message catalogue, so only
the strings a client component actually needs cross the server boundary.

## Animation inventory

| what | trigger | detail |
|---|---|---|
| Route enter | `app/[locale]/template.tsx` | opacity + 8px, 240 ms. Exit is deliberately absent — see the comment in that file |
| Hero entrance | page load | one `staggerChildren`, 120 ms in, 80 ms apart |
| Headline language swap | locale change | real `AnimatePresence` exit, local to the component where it works properly |
| Buttons | hover, press | lift 1px; sink and shrink to 98% |
| Integrations strip | always | CSS marquee, pauses on hover |
| Funnel, "What Promobile does for your team" | on screen | a bar fills for 4 s and opens the next point; hover holds it |
| Safe, Steps | scroll | pinned stages driven by `useScrollProgress` |
| Bento | hover | a blue field comes up behind the window |
| AI chat | on screen | types a prompt, answers, moves to the next tab; click or arrow keys take over |
| Team chat | on screen | messages arrive one by one, and start over on the way back |
| FAQ | click | every answer starts open, as in the design; height auto, the cross turns into a plus |
| Book a demo | submit | a toast rises from the bottom and leaves after 6 s; hover or focus holds it |

With reduced motion nothing plays by itself and transitions are instant. The
server does not know the preference, so a component must render the same first
frame either way and only change durations: otherwise hydration fails and the
server's offset stays on the page.

`useTallest` reserves the height of the longest item in the lists that play by
themselves, so the page below them does not jump.

## Book a demo

`/book-a-demo`, from the "Log In & Book a demo" page of the Figma file. Every
"Book a demo" button leads there; `NEXT_PUBLIC_DEMO_URL` overrides it with an
outside booking page. 768–1023 has no frame and takes the phone's order in a
560px column.

`POST /api/demo` validates, rate-limits and delivers the same way the wait list
does (`lib/inbox.ts`), to `DEMO_TO` or, without it, `WAITLIST_TO`.

"Monthly Apple Ads spend" starts on "Not running yet", shown muted until
somebody picks a value. It is sent as is and never flagged as missing.

## Pricing

`/pricing`. The copy is in `src/content/pricing.ts`, in English for every
language. It repeats what the terms promise, so change it together with them.

The Yearly switch starts on, as in the design, and changes the price on the card
only: the table shows the monthly price either way, as every frame does. "Talk to sales" opens a short
form that posts to `/api/demo` with `source: "Talk to sales (pricing)"`; the team's
chat titles the request by it. Its frames are on the page "Log In & Book a demo".

`icons/pricing.svg` is a sprite of the Figma icons. `img/plan-bg*.webp` is the sky
of "Safe", baked for the Enterprise card.

## Compare

`/vs` and `/vs/<slug>`, from the "Compare" page of the Figma file. The copy is in
`src/content/compare.ts`, in English for every language: `compare` is what the
pages share, `comparePages` is one entry per competitor. To add one, add its entry
and its logo in `compare/art/MigrateArt.tsx`; the list, the route and the sitemap
follow, the footer has a list of its own.

The figures of a competitor are the ones it publishes, "Not published" is what it
does not. `CHECKED` is the day they were last read: move it together with them. What
the tables say about us repeats `/pricing` and the terms.

The phone has room for one plan of the competitor; the switch over the table is a
pair of radio buttons and `:has()`, no script. The pictures are drawn in CSS at the
size of the Figma frame and scaled with their plate by container units.

"Migrate now" under the steps opens the wait-list form, as accounts are opened on
request.

The table of Asapty is set smaller at 1280 than the other three (`table.compact`),
and the middle card of "What makes Promobile different" is grey: both as drawn.

## Blog

`/blog` and `/blog/<slug>`. Posts are written in the CMS at
`www.promobile.app/studio`; `lib/posts.ts` reads them from
`www.promobile.app/api/posts` and keeps them for a minute, so a new post needs no
deploy. While the CMS is down the last pages stay up.

`lib/article.ts` turns the CMS blocks into the layout of the design. A list where
every item opens with a bold label is not bulleted: two such items are paragraphs,
more are a grey card.

`src/content/blog.ts` holds what the design has and the CMS does not, all optional:
for a post, by slug (`edits`), the drawn covers, the words on its card, the day and
dots in place of the numbers of its lists, and short names for the headings in "On
this page" (`shortHeadings`). They win over the CMS: to change the day of such a
post, change it there. Without them a post shows its CMS cover, title, day, numbers
and full headings.

## 404

`app/[locale]/not-found.tsx`. Next shows it only for addresses some route has
claimed, so `[...rest]` claims the ones nobody has. On www the server sends every
address it does not know here, so this is the 404 of the whole site.

## Legal

`/legal/terms`, `/privacy`, `/refunds`, `/cookies`, `/dpa` and `/sla`, from the
"Legal" page of the Figma file; `/legal` leads to the first of them. The list
and the header around the text live in `app/[locale]/legal/layout.tsx`, so
switching documents swaps only the article. Up to 1023 the list is a strip of
tabs, as on the phone.

The documents are in `src/content/legal/`, one file each, in English for every
language: the texts themselves say that the English version prevails. The only
markup is `[label](href)`. `muted` and `showLede` repeat what the frames of some
documents do and others do not; `columns` are the widths of a table. To add a document, add its file to `index.ts`; the
list, the route and the sitemap follow. Change `updated` together with the text.

## Wait list

`POST /api/waitlist` validates, rate-limits per instance, and sends through
Resend when `RESEND_API_KEY` and `WAITLIST_TO` are set. Without them it accepts
and logs, and answers `{ ok: true, delivered: false }` — it does not pretend to
have sent anything.

The in-memory rate limit is per instance. Move it to a shared store before
running more than one.

## Parked

Not rendered, kept on purpose: `Proof`, `TrustedBy`, `OneDataset`,
`RankedEight`, `InTheBox`, `Pricing`, `MockDashboard`, `ThemeSwitch`, the
charts, and their copy.

## Still open

- `RESEND_API_KEY` and `DEMO_TO` — until both are set a demo request only reaches
  the server log, while the visitor is told it is in.
- `NEXT_PUBLIC_MCP_URL` — what "Copy connection prompt" copies. The design marks
  the address as a placeholder.
- There is no favicon.
- Whether the wait list stays first-party or moves to Tally / Typeform.
- Analytics. Nothing is wired yet; the CTAs are the events worth having.
