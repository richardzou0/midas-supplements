# Midas

> Not just burnout. Vitamin D in the morning, gentle iron at night: the Daily Pair, for women who spend their best hours indoors.

Midas is a fictional direct-to-consumer supplement brand, built as a portfolio concept from the design brief (`design/Design Brief.pdf`). The site's job is to turn a tired visitor into a Daily Pair subscriber. The second goal is a Starter Kit sale.

## Links
- **Live site:** https://midas-supplements.vercel.app (hosted on Vercel)
- **Code:** https://github.com/richardzou0/midas-supplements (public)

## Brand Identity
- **Personality:** a sharp colleague who has read the research. Warm, direct, a little wry, never preachy. Morning sun through an office window, not a beige spa.
- **Colours** (set at the top of `app/globals.css`):
  - Cream `#FAF5EC`: page background
  - Sand `#EFE3CF`: cards and section bands
  - Ink `#1F1A17`: text
  - Midas Gold `#C8962E`: only for the drop, the capsules and the main buttons. Never small text.
  - Gold Deep `#8F6417`: small gold-toned text and links
  - Dawn `#F6D48A`: sun glow
  - Ember `#8A4B2A`: iron and evening accents
- **Fonts:** Fraunces in a light weight (big serif headlines and numbers) + Inter (body text, labels, supplement facts), as in the designer's mockups
- **Texture:** a light film-grain over every page, plus soft gold glows. No hard gradients.

## Design mockups
The designer's mockups sit in `design/` as `*.dc.html` files (kept out of the live site) (Home, the four hero scenes, every page and a mobile home). The site follows them for layout, order, copy and styling. Where a mockup shows a placeholder like [PRICE], [STAT] or a photo box, the site uses the real prices from `lib/products.ts` and the real photos.

## Pages
- **Homepage** (`/`):
  1. The scroll story at the top. The sun and the drop stay in the centre the whole time, and the text appears beside them:
     - A big, glowing sun rises from the horizon at the bottom of the screen, under "Not just burnout.".
     - The sun lifts and a bead of gold swells on its underside, stretches, lets go and falls.
     - The drop turns glassy, with three cards around it: AM vitamin D3 + K2, PM gentle iron, and benefits.
     - The drop falls once more and splashes like water: a thin sheet of gold spreads almost edge to edge with ripples and a fine spray, all fading away. Two capsules rise out of the splash: gold for AM and copper for PM. On the right, a line from each capsule leads to a note on when to take it (AM: Midas Sun with breakfast; PM: Midas Iron before bed). "Sun in the morning. Iron at night." sits on the left. On phones the notes become simple AM/PM labels.
     - A thin bar on the right shows which of the four scenes you're on.
  2. The problem in numbers: "Tired isn't always a mood. Sometimes it's a number." (90% indoors, 1 in 4 low on vitamin D, 38% of young women low on iron)
  3. How the Pair works: "Two capsules, timed around your coffee." A morning-to-evening timeline (7:30, 9:00, 15:00, 20:30) that fills in as you scroll.
  4. "Not sure? Find out first.": Starter Kit photo panel and quiz link
  5. "Six weeks in.": 4 short customer video clips and reviews
  6. "Pause anytime.": subscription terms (pause anytime, from $1.00/day, free shipping)
  7. FAQ preview: "The ones everyone asks."
- **Shop** (`/shop`): "Two products. That's the whole shop."
  - First row: the Daily Pair (Most chosen) and the Starter Kit.
  - Second row: Sun, Iron and a dark Teams card.
- **Product pages** (`/products/daily-pair`, `/products/sun`, `/products/iron`, `/products/starter-kit`):
  - Gallery, then size rows with cost per day, with Subscribe & save chosen by default.
  - AM/PM timing cards and an "Upgrade to the Pair" box.
  - "Exactly what's inside" with the Supplement Facts panels, then the iron warning box (iron products only).
  - Reviews and Questions.
- **Quiz** (`/quiz`): opens straight on question 1 of 6, with three possible results (Pair, Sun or Starter Kit) and an email box.
  - "No / post-menopausal" points to Sun plus a test.
  - "I'm pregnant or breastfeeding" points to a doctor.
- **What's inside** (`/whats-inside`): "No proprietary blends. Every milligram, listed."
  - A Sun card and an Iron card with each dose, followed by the iron warning.
  - A dark "Tested twice" band.
- **Midas for Teams** (`/teams`):
  - Hero, then "Two ways to give it." (team subscriptions and gift boxes).
  - "Built for people and HR teams.", then a dark quote form.
  - The only page that uses the word "corporate".
- **FAQ** (`/faq`): "Fair questions."
  - Heading and a Starter Kit card on the left; 9 questions in 4 groups on the right.
  - The first question is open, and opening one closes the others.
- **Account** (`/account`): demo subscription card with pause, skip and change size, plus Ships to, Payment and "Week 8 of 12" cards.
- **Iron for women who train** (`/training`): the landing page for runners and gym-goers (linked from the footer).

## Shared Elements
- **Navigation bar** (top): logo on the left, links centred on the page to Shop, What's inside, the quiz, For Teams and FAQ, plus account and a "Start your Daily Pair" button. A cart icon appears once something is in the cart. On phones the links collapse into a menu.
- **Cart** (slides in from the right): if someone adds just Sun or just Iron, it suggests upgrading to the Daily Pair.
- **Footer** (sand band):
  - Links, plus two trust badges clearly labelled as placeholders.
  - The FDA disclaimer that every asterisk (*) links to.
  - The full iron WARNING (exact legal wording) and image credits.

## Images and video
| File | Source |
|------|--------|
| `public/images/pair-hero.jpg`, `sun.jpg`, `iron.jpg`, `kit.jpg`, `teams.jpg` | Generated with Google Gemini |
| `public/images/mug-window.jpg` | Pexels photo 11166310 |
| `public/images/afternoon-crash.jpg` | Pexels photo 8374309 |
| `public/images/desk-window.jpg` | Pexels photo 7078795 |
| `public/images/hand-mug.jpg` | Pexels photo 4929242 |
| `public/images/water-light.jpg` | Pexels photo 10994408 |
| `public/images/runner.jpg` | Pexels photo 16961403 |
| `public/images/morning-stretch.jpg` | Pexels photo 6764178 |
| `public/video/ugc-1.mp4` … `ugc-4.mp4` | Pexels videos 6000605, 5303835, 6967708, 6446178 (trimmed to 8 seconds, sound removed) |

`mug-window`, `afternoon-crash`, `desk-window` and `morning-stretch` are downloaded but not used on a page yet. All 4 clips show on the homepage.

## Accessibility and motion
- Every animation has a calmer version for visitors who turn on "reduce motion" in their device settings. The homepage scroll story becomes four simple panels that fade in.
- On phones the scroll story is shorter (about 250% of the screen height instead of 400%) and the capsules land in one column.
- Gold is never used for small text. Text meets WCAG AA contrast.

## Things to double-check before this goes live
- The statistics on the homepage (sources: US EPA; CDC/NHANES; Weyand et al., JAMA 2023). Confirm the exact figures and add proper citations.
- Doses, prices and the Supplement Facts panels are realistic examples, not a real formula. The formula is now three ingredients (D3, K2, iron); vitamin C was removed to match the designs.
- Reviews, the 4.8 rating and the test results on the Account page are illustrative.
- Checkout, the quiz email form and the Teams form are demos. They show a confirmation on screen but don't send anything. The real build connects them to Shopify and an email tool.

## Recent Changes
- 2026-11-27: Fixed the capsules landing off-centre from their AM/PM labels on the live site (the live build measured the capsules differently from the preview).
- 2026-11-27: On phones, the AM and PM labels now travel with their capsules (always centred underneath) and are a little bigger.
- 2026-11-27: Fixed the opening sun sitting almost entirely below the horizon on the live site (the live build placed it lower than the preview did).
- 2026-11-27: Customer clip cards are shorter (4:5 instead of tall phone shape), and on phones the first card now lines up with the page edge.
- 2026-11-27: Put the code on GitHub and deployed the site to Vercel. Moved the design brief and mockups into `design/` so they aren't on the live site.
- 2026-11-27: QA pass. Fixed a crash on the homepage for visitors with "reduce motion" turned on. Centred the navigation links on the page.
- 2026-11-27: Lined up every section on every page (and the footer) with the left and right edges of the navigation bar. The gold capsule in the scroll story now looks like a translucent amber softgel, matching the Starter Kit photo.
- 2026-11-27: The splash now spreads wide and fades like water, and its spray no longer rejoins the capsules.
- 2026-11-27: Last hero scene now splashes the drop into the two capsules, with AM/PM notes on the right. Brought back the original scroll-filling day timeline on the homepage.
- 2026-11-27: The drop now divides into the two capsules instead of the capsules appearing on top of it.
- 2026-11-27: Made the opening sun much bigger and removed its rays. The drop now hides behind the sun until it bulges out of the underside.
- 2026-11-27: Put the homepage sections below the scroll story back to their earlier layout, keeping the new fonts. The new hero (glowing sun, drip, everything centred) and the "How the Pair works" section with the gold and copper capsules stay.
- 2026-11-27: Rebuilt every page to match the designer's mockups in `design/`. Switched the body font to Inter and lightened the headlines. The footer is now a sand band with the exact iron warning. In the homepage scroll story the sun now glows like light instead of a flat disc, it drips the gold drop from its underside, and everything stays centred.
- 2026-11-27: Built the full site from the design brief: homepage with the scroll story, shop, four product pages, quiz, What's inside, Teams, FAQ, Account and the training page. Added the brand colours and fonts, film grain, cart with Pair upsell, compliance text, and the Gemini and Pexels images and videos.

## How to Customize
- **Page edges:** everything lines up with the navigation bar. The side spacing and maximum width are set once at the top of `app/globals.css` (`--gutter` and `--site-max`). Use the `site-wrap` class on any new section to keep it aligned.
- **Change a price, dose or product description:** edit `lib/products.ts`. Every page picks up the change.
- **Change reviews, video captions or FAQ answers:** edit `lib/content.ts`.
- **Change colours:** edit the values at the top of `app/globals.css`.
- **Change the homepage scroll story text:** it lives in `components/HeroStory.tsx`.
- **Add a new page:** ask Claude, e.g. "add an About page", and it will create the folder in `app/`.
