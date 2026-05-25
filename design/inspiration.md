# design/inspiration.md — Project Brief (fill in before coding)

Claude Code: if this file is still template-filled or empty, stop and ask Nicolas. Do not proceed to code until the sections marked with a warning are filled with real content.

No em dashes in anything you write here. See `CLAUDE.md` Protocol 4.

---

## Client

- **Client or brand name:** The Invitation Asia (TIA)
- **Product or service in one sentence:** A curated, application-only private gathering for ambitious, globally-minded founders, creatives, investors, and tastemakers across Asia.
- **Who this site is for (audience in one sentence):** High-performing individuals seeking extraordinary conversation, meaningful connection, and intimate luxury social experiences in Asia.
- **What they are deciding when they land on the home page:** Whether to request consideration (apply) or join the waitlist.
- **Existing brand assets:** Full brand kit delivered in design folder (logo, typography, colour palette, moodboard, visual language PDF). Logo mark: TAN Pearl custom "tiA" letterform on both dark olive and bone ivory backgrounds. Wordmark: Aileron wide-tracked. Hero headline font: Cormorant Garamond. Body: Inter.
- **Existing site we are replacing:** No existing site. New build from scratch.

---

## The Signature Moment

A full-viewport hero that feels like arriving at the door before it opens. Deep olive or obsidian background. The TIA "tiA" logo mark fades in first, unhurried. A single editorial headline (Cormorant Garamond italic, large, bone ivory) assembles word by word via a slow SplitText entrance. Below it, a two-word subline fades: "Da Nang. 2026." A ghost-line "Request Consideration" link appears last, not a button, a sentence. No imagery above the fold. Just type, silence, and the feeling that you are already being observed before you have decided whether to apply.

On scroll, a cinematic full-bleed photograph (architectural, natural-light driven, intimate) reveals via a vertical clip-path wipe. The image does not explain. It evokes.

On mobile, the same sequence plays at reduced type scale. No motion degradation needed since there is no WebGL. The entrance is entirely typographic and therefore hardware-agnostic.

---

## Inspiration References (minimum 3)

For each reference, the URL and one sentence on what we are stealing. "It looks good" does not count. Be specific about the transferable pattern.

### Reference 1: Aman Hotels

- **URL:** https://www.aman.com
- **Source:** Ultra-luxury hospitality brand, consistent global benchmark for quiet luxury
- **What we are stealing:** Restraint as positioning. The page never shouts. Long horizontal whitespace, generous vertical breathing room between sections, architecture photography used as mood not explanation, and the feeling that less copy means more confidence. The navigation disappears unless summoned. Every element earns its place.
- **What we are explicitly NOT copying:** The booking-engine UX, the image carousel, the room-grid layout. Those are hotel patterns. TIA is an experience, not a room reservation.

### Reference 2: Soho House

- **URL:** https://www.sohohouse.com
- **Source:** Private members club, gold standard for application-based digital experiences
- **What we are stealing:** The language of selectivity without arrogance. The application flow that feels considered rather than bureaucratic. The way the brand presents its community as the product, not the venue. Copy that says "for our members" rather than "sign up now". The waitlist mechanic used as social proof.
- **What we are explicitly NOT copying:** The warm bohemian aesthetic, the busy grid of houses, the social-feed energy. TIA is quieter and more singular.

### Reference 3: Femme Fatale Paris (Awwwards SOTD)

- **URL:** https://www.femmefatale.paris
- **Source:** Awwwards Site of the Day, French creative studio for culture, luxury, and editorial
- **What we are stealing:** The editorial darkness. Full-bleed cinematic sections that sit at the intersection of a film poster and a luxury campaign. The way type and imagery share the frame without competing. Unhurried section transitions. The sense that every frame was art-directed.
- **What we are explicitly NOT copying:** The portfolio structure, the video-heavy production, the French creative-agency positioning. TIA is a destination, not a studio showreel.

### Reference 4: Kinfolk Magazine

- **URL:** https://www.kinfolk.com
- **Source:** Independent lifestyle magazine, benchmark for breathable editorial design
- **What we are stealing:** The white (bone ivory) version of this same energy. Radical negative space. Type set with restraint. Photography that is intimate and human without being posed. The feeling of reading a magazine spread, not scanning a website. Paragraphs that stop before they overstay. The sense that the editor trusts the reader.
- **What we are explicitly NOT copying:** The magazine subscription flow, the food and home content focus, the light Scandinavian palette. TIA's palette is deeper and more nocturnal.

### Reference 5: Monocle

- **URL:** https://www.monocle.com
- **Source:** Global affairs and quality-of-life media brand, editorial benchmark
- **What we are stealing:** The considered pacing of a site that has nothing to prove. Clean typographic hierarchy where headlines do the heavy lifting and body copy never rambles. The channel and section architecture that implies a world, not a page. The understated global intelligence of a brand that assumes its audience is already calibrated.
- **What we are explicitly NOT copying:** The news-feed density, the shop-first layout, the radio widget. TIA is singular and event-focused, not a media hub.

---

## Taste Stack

- **Logo font:** TAN Pearl (delivered in brand kit, custom editorial serif with oversized "A")
- **Display / headline font:** Cormorant Garamond (luxury editorial, high contrast, deliberate slowness)
- **Wordmark font:** Aileron (wide-tracked, architectural restraint, modern clarity)
- **Body font:** Inter (clean, intelligent, legible at small sizes)
- **Dominant background:** Bone Ivory `#F5F2EB` (light mode, primary)
- **Dark surface:** Obsidian Black `#0B0B0B` (hero, cinematic sections)
- **Mid tone:** Deep Olive `#4A5244` (brand signature from logo background)
- **Neutrals:** Stone `#D7D1C7`, Smoke `#A7A29B`
- **Corner radius language:** 0 (no radius, architectural precision, every edge is intentional)
- **Button style:** No button. Ghost links and text CTAs only. "Request Consideration" is a sentence, not a component.
- **Motion personality:** Unhurried. Slow clip-path reveals. Long-duration SplitText type entrances (800ms to 1200ms per line). Nothing bounces. Nothing snaps. Everything arrives.
- **Background texture:** Flat. No grain, no noise, no gradients. Negative space is the texture.
- **Mode:** Light mode primary (bone ivory), with full-bleed dark sections for cinematic moments.

---

## Hero Strategy

- [x] **Typographic entrance.** No WebGL. No video. No imagery above the fold. The logo and headline do the work. The visitor feels observed before they decide.

Notes on hero direction:

Bone ivory background. TIA "tiA" logo mark (from brand kit, SVG) fades in over 600ms. One beat of silence. Then a Cormorant Garamond headline assembles word-by-word via GSAP SplitText. Recommended headline: "The room everyone wishes they were invited into." Below, a single italic subline: "Da Nang. 2026." Both in `#0B0B0B` obsidian. After the type settles, a ghost-rule horizontal line draws left to right over 400ms. Then the CTA link appears: "Request Consideration" in Aileron tracked-wide, size sm, above a soft underline that appears on hover. No chevron. No arrow. No button.

Scroll trigger: the first full-bleed photograph (architectural, candlelight, architecture or intimate dining) reveals from bottom via `clip-path: inset(0 0 100% 0)` animating to `inset(0 0 0% 0)`. Slow. The image takes four seconds to fully arrive.

---

## Mobile Plan

### Hero mobile (390x844)

- Layout: Single column. Logo mark centered. Headline at 36px Cormorant Garamond (from 64px desktop). SplitText entrance continues unchanged.
- Subline: "Da Nang. 2026." at 14px Aileron tracked-wide.
- CTA: "Request Consideration" link centered, 44px minimum tap target height via padding.
- The ghost-rule draw animation is retained. Clip-path image reveal is retained.
- No sticky bottom bar needed since the CTA is above the fold on mobile.

### About / Who This Is For section mobile

- Single column vertical stack. Type-driven. No multi-column grids.
- Section padding: 64px top/bottom (comfortable breathing room at mobile scale).

### Application section mobile

- Form stack: full width, 48px minimum tap height per input.
- Submit CTA: full-width ghost button, border `#0B0B0B`, text Aileron tracked-wide.

---

## The "Small but Impactful" Picks

From `principles.md` section 5. Pre-approve or veto before building:

- [x] **Scroll progress bar** (ultra-thin, bone ivory on dark sections, obsidian on light sections, 1px)
- [ ] Animated stat counters
- [ ] Marquee or infinite scroll ticker
- [ ] Custom cursor (with magnetic pull on links)
- [ ] Hover image distortion (WebGL displacement)
- [x] **Image scroll triggered clip-path reveals** (core to the cinematic entrance pattern)
- [ ] Drag and drop physics sticker
- [ ] Live local context element
- [x] **View transition morphs on nav** (subtle, page-to-page only, not within page)
- [x] **Designed 404 page** (in brand voice: "This page was not meant for you.")
- [ ] Easter egg

Other ideas worth considering:

The application form questions should animate in one at a time as the user progresses, not all visible at once. This reinforces the feeling of a real conversation, not a Google Form.

---

## Accessibility and Mobile Targets (confirmed at Phase 0)

- **Lighthouse Accessibility floor:** 95
- **Lighthouse Performance floor:** 90 on mobile 4G
- **Mobile tap target minimum:** 44 by 44 CSS pixels (iOS HIG)
- **Reduced motion:** all SplitText and clip-path animations wrapped in `prefers-reduced-motion: reduce`, replaced with simple opacity fade
- **Keyboard path:** every interactive element reachable by Tab, every modal traps focus, Escape dismisses overlays
- **Tooltip policy:** no hover-only tooltips

---

## Copy (ready to use, from brand kit)

All copy is pre-written in the marketing copy document. Key lines below for immediate use in build.

**Hero headline options:**
1. "The room everyone wishes they were invited into."
2. "A private gathering for ambitious, globally-minded individuals shaping culture across Asia."
3. "Curated intentionally. Not publicly."
4. "A quiet global institution in the making."

**Hero subtext:** "The Invitation Asia is a private gathering designed for founders, creatives, investors, operators, tastemakers, and culturally intelligent individuals seeking extraordinary conversations, meaningful connections, and beautiful environments. This is not mass networking. This is room chemistry."

**Primary CTA:** Request Consideration
**Secondary CTA:** Join the Waitlist

**Application page intro:** "Attendance is intentionally limited. Every application is reviewed carefully to create balanced room chemistry across industries, backgrounds, perspectives, and personalities. Selection is not based solely on titles or achievements. Presence matters. Curiosity matters. Conversation matters."

**Application questions (7, sequential):**
1. What kind of conversations energize you most?
2. What do you value in the rooms you choose to enter?
3. What makes someone unforgettable to you?
4. What are you currently building, exploring, or becoming?
5. What draws you to The Invitation Asia?
6. What type of people do you naturally connect well with?
7. Tell us something about yourself that cannot be understood through your resume or social media.

---

## Constraints

- **Framework:** SvelteKit (default Sonder stack)
- **Hosting:** Vercel
- **Browser support:** Last 2 Chrome, Safari, Firefox, Edge. iOS 16 or later. Android Chrome.
- **CMS needed:** None at launch. Content is static. May add Sanity later.
- **JavaScript required:** Yes. Type animations are core to experience.
- **Internationalisation:** No. English only at launch.
- **Forms:** Resend for email capture. Form submissions go to a Notion database via API, or to Resend only at MVP.
- **Third-party services:** Resend (email), no paid fonts beyond what is in brand kit delivery.
- **Budget signal:** Mid. Premium output, lean infrastructure.

---

## Competitive Landscape

Sites to be aware of so TIA does not accidentally look like them:

1. https://www.sohohouse.com (reference, not competitor in Asia yet)
2. https://www.thecoreclubnyc.com (reference for members-only positioning)
3. Any generic event-ticketing or networking platform aesthetic (avoid entirely)

**How TIA is different in one sentence:** TIA is not an event company or a networking platform. It is a curated private ecosystem where the quality of the room is the product.

---

## Pages Required at Launch

1. **Homepage** — arrival, signature moment, brief about, who this is for, primary CTA
2. **Apply** — "Request Consideration" application form with sequential question reveal
3. **Waitlist** — single field, bone ivory, minimal
4. **FAQ** — accordion, typographic, no card components
5. **404** — in brand voice

---

## Session Log

### Session 1 (2026-05-24, Phase 0)

- **Date or session:** 2026-05-24, Session 1 (Phase 0 complete)
- **Decided:** Typographic hero (no WebGL), bone ivory primary with obsidian dark sections, Cormorant Garamond plus Inter, slow SplitText entrance, clip-path image reveal on scroll. Application form with sequential question reveal. Five inspiration references confirmed (Aman, Soho House, Femme Fatale Paris, Kinfolk, Monocle). Ghost links as CTAs, no button components. Zero border radius. Five pages at launch.
- **Built:** Phase 0 brief complete. All kit files read. Inspiration references verified. Copy ready from brand kit.
- **Next up:** Phase 1: SvelteKit scaffold, design tokens in CSS custom properties (no Tailwind for this project, use plain CSS with tokens), GSAP SplitText hero entrance, Lenis smooth scroll, first two sections (hero and about).
- **Blocked on:** Font licensing confirmation for TAN Pearl and Cormorant Garamond (check if Cormorant Garamond is available on Google Fonts, confirm TAN Pearl delivery in brand kit).

### Session 2 (2026-05-24, Phase 1)

- **Date or session:** 2026-05-24, Session 2 (Phase 1 complete)
- **Decided:** SvelteKit (Svelte 5.55), TypeScript, no Tailwind, vanilla CSS with custom properties only. Vercel adapter. Prettier and ESLint configured. Em-dash check runs via `pnpm lint:em-dash` (a bash script, not husky, since this is not yet a git repo). Fonts self-hosted from `/static/fonts/` (TAN Pearl woff2, Aileron OTF weights, Cormorant Garamond and Inter via Fontsource). Brand mark assets in `/static/brand/` as PNGs (no SVG version was delivered, flagged for Nicolas).
- **Built:**
  - SvelteKit scaffold with vercel adapter, prettier, eslint
  - `src/lib/styles/tokens.css` (TIA palette, radius 0 everywhere, type scale, motion tokens, focus ring)
  - `src/lib/styles/fonts.css` (TAN Pearl, Aileron 4 weights)
  - `src/app.css` (Fontsource imports, reset, typography defaults, reduced-motion respect, focus-visible ring)
  - `src/app.html` (theme-color, favicon, font preload, format-detection)
  - `src/routes/+layout.svelte` (Lenis init/destroy, OG + Twitter Card + canonical meta)
  - `src/routes/+page.svelte` (homepage placeholder, italic Cormorant marker, ghost link to styleguide)
  - `src/routes/styleguide/+page.svelte` (full token demo: palette, type scale, type stacks, ghost CTAs light + dark, form input, ghost rule)
  - `src/lib/scroll/lenis.ts` (singleton synced with GSAP ticker)
  - `static/robots.txt` (permits Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot, Google-Extended)
  - `static/llms.txt` (TIA brand summary for AI crawlers)
  - `src/routes/sitemap.xml/+server.ts` (4 routes, dynamic lastmod)
  - `scripts/check-no-em-dash.sh` (recursive grep with file and dir excludes, wired into `pnpm lint`)
  - Brand assets copied: TAN Pearl woff2 to `static/fonts/`, Aileron 4 weights to `static/fonts/`, logo PNGs to `static/brand/`
  - Verified: `pnpm check` returns 0 errors 0 warnings, em-dash check passes, dev server boots clean (only Vite HMR debug in console), all 3 viewports render correctly (1440x900, 768x1024, 390x844), all SEO endpoints serve. Screenshots saved to `design/screenshots/phase-1/`.
- **Next up:** Phase 3 (Hero section). Per workflow.md Phase 2 gate is met. Phase 3 will build the homepage hero in this order: TIA logo fade-in, Cormorant headline SplitText word-by-word reveal, "Da Nang. 2026." subline, ghost-rule horizontal draw, "Request Consideration" ghost link, scroll-triggered clip-path image reveal. Mobile first.
- **Blocked on:** (1) "tiA" logo as SVG (only PNG delivered; PNG is usable but SVG is preferable for crispness at any size); (2) hero photography asset (the architectural full-bleed photograph for the clip-path reveal); (3) decision on Notion form integration timing (MVP confirmed as Resend email only). None block Phase 3 hero build, since hero is type-only above the fold.

### Session 3 (2026-05-24, Phase 3 hero)

- **Date or session:** 2026-05-24, Session 3 (Phase 3 hero section shipped)
- **Decided:**
  - Headline locked to option 1: "The room everyone wishes they were invited into."
  - Logo mark is the TAN Pearl "tiA" rendered as live type (not the PNG), which is sharper at any DPR and matches the typographic-first brief. The PNG is still on standby for OG cards and favicons.
  - Arrival sequence runs once per page load, ~4.8s total: logo fade at t=0.2s, headline SplitText word-by-word reveal starting at t=1.2s with 140ms stagger, "Da Nang. 2026." subline at t=2.6s, ghost rule scale-X draw at t=3.0s, "Request Consideration" link at t=3.4s, scroll cue at t=4.0s, then a 1.2s yoyo pulse on the vertical scroll-cue line.
  - Headline desktop sizing pulled back from `--text-7xl` (152px) to `clamp(2.25rem, 7vw, 4.5rem)` (max 72px) after first screenshot showed the headline overwhelming the composition. Editorial restraint per Aman/Kinfolk references.
  - CTA stays a ghost link (no button), with a `letter-spacing` expansion on hover (0.16em → 0.2em) so the interaction has a felt response without breaking the no-button rule.
- **Built:**
  - `src/lib/components/Hero.svelte` (full hero with GSAP SplitText, reduced-motion fallback, scroll cue with pulsing 1px line)
  - `src/routes/+page.svelte` replaced placeholder with `<Hero />`
  - Performance verified via Chrome DevTools MCP trace: LCP 334ms, CLS 0.00, no long animation frames. Well under the 2.5s LCP and 0.05 CLS budgets in stack.md.
  - Visual verified at 1440x900 (desktop, 3-line headline, settled composition fits viewport with breathing room), 768x1024 (tablet, 3-line headline, all elements visible), 390x844 (mobile, 3-line headline, ghost CTA above the fold, scroll cue at bottom). Screenshots in `design/screenshots/phase-3/`.
  - Type check 0/0, em-dash check clean.
- **Next up:** Phase 3, section 2: the cinematic image reveal. Full-bleed photograph below the hero that animates via clip-path wipe from bottom to top as the user scrolls. Blocked on hero photography asset delivery. While waiting, the next logical builds are: Section 3 (Who this is for: editorial paragraph, type-driven, single column), and Section 4 (Application CTA panel: dark inverse section with the same ghost-link CTA repeated).
- **Blocked on:** hero photograph asset (the architectural, candlelight, intimate dining image referenced in inspiration.md hero strategy notes). Without it, the clip-path section cannot ship.

### Session 3 (continued, Phase 3 section 2: Who this is for)

- **Date or session:** 2026-05-24, Session 3 continued
- **Decided:**
  - Eyebrow: "Who this is for". Section headline: "For the people the room needs." (Cormorant italic).
  - Audience roster is a vertical typographic list with hairline rules, not a grid of cards. Reads like a guest list, not an org chart. Six items: Founders, Creatives, Investors, Operators, Tastemakers, Culturally intelligent.
  - Closing line is a repurposed brief option ("Curated intentionally. Not publicly.") in italic Cormorant, right-aligned on desktop. Acts as section punctuation.
  - Desktop composition is a 2-column editorial grid (eyebrow pinned left, content stacked in right column). Tablet and mobile center everything in single column. This matches the Aman/Monocle reference language: editorial when there is room for it, restrained when there is not.
  - Reveal is scroll-triggered (ScrollTrigger fires at top 75%), not on page load. The section sits dormant until the user scrolls toward it.
- **Built:**
  - `src/lib/components/WhoThisIsFor.svelte` (eyebrow, SplitText headline, lede, 6-item audience roster with hairlines, italic closing). GSAP timeline staggers entrance over ~2.7s once triggered.
  - `src/routes/+page.svelte` now renders `<Hero />` then `<WhoThisIsFor />`.
  - Verified at 1440x900 (editorial 2-column grid), 768x1024 (centered single column), 390x844 (centered single column, scroll-triggered reveal confirmed working). Screenshots in `design/screenshots/phase-3/`.
  - Type check 0/0, em-dash check clean.
- **Next up:** Section 4 (Application CTA panel: dark inverse section repeating the Request Consideration CTA), or jump to /apply route with the sequential question reveal form.
- **Blocked on:** hero photograph (still). Form backend wiring requires Resend API key when /apply is built.

### Session 3 (continued, Phase 3 sections 4, /waitlist, /apply)

- **Date or session:** 2026-05-24, Session 3 continued (three shipped in one pass)
- **Decided:**
  - Application CTA panel copy locked to option 2: eyebrow "A first gathering", headline italic Cormorant "Curated intentionally. Not publicly.", body paragraph repurposed from inspiration.md application intro.
  - Form backend: a single helper `src/lib/server/resend.ts` handles both waitlist and application submissions. If `RESEND_API_KEY` is unset (dev/local), the helper logs the structured payload to the server console and returns success. When the key is added in Vercel env vars, it sends via Resend with no code changes.
  - Apply form is one question at a time, 7 questions plus an email step (8 steps). Progress shown top-right ("3 / 8"). Question is italic Cormorant, answer is Inter body. Continue stays disabled until the current answer is non-empty. Back is available from step 2 onward. Enter submits a question (Shift+Enter for newlines). Success state replaces form with italic Cormorant "We have received your application." plus Return home.
  - Waitlist is a single-field page with the same ghost-link visual language. Validates email shape, shows inline error in deep olive (brand warning color, not red), returns italic Cormorant "You are on the list." on success.
- **Built:**
  - `src/lib/server/resend.ts` (env-aware send helper with structured plaintext fallback)
  - `.env.example` (documents RESEND_API_KEY, TO_EMAIL, RESEND_FROM)
  - `src/lib/components/ApplicationCTA.svelte` (dark inverse panel, scroll-triggered SplitText reveal, two ghost CTAs)
  - `src/routes/+page.svelte` now: Hero, WhoThisIsFor, ApplicationCTA
  - `src/routes/waitlist/+page.svelte` and `+page.server.ts` (single-field form, validation, success state, uses SvelteKit form enhance)
  - `src/routes/apply/+page.svelte`, `questions.ts`, `+page.server.ts` (8-step sequential reveal, fade-out + fade-in CSS transition between steps, programmatic focus on the active input, hidden inputs persist answers across step changes, validation, success state)
  - Verified end-to-end on dev: filled all 7 questions + email, submitted, server logged the full structured application body (verified in dev server output). Waitlist submission verified the same way.
  - Visual verified at desktop and mobile for: dark CTA panel, /waitlist (idle + success), /apply (step 1 + step 2 transition + back + success).
  - Type check 0/0, em-dash check clean.
- **Next up:**
  - Hero clip-path image reveal section (blocked on photograph asset).
  - /faq route (accordion, typographic, no cards). 30 to 45 minutes.
  - /404 route in brand voice ("This page was not meant for you."). 15 minutes.
  - Phase 4: detail pass per workflow.md (scroll progress bar, view transitions on nav, smaller touches).
  - Phase 5: SEO and accessibility audits via `/seo audit` and Lighthouse.
- **Blocked on:** Resend API key (for production form delivery), hero photograph asset, TAN Pearl SVG mark (currently rendered as live type, which is sharp at all DPRs, so this is no longer blocking).

### Session 3 (continued, Phase 3 close: /faq, /404, scroll progress, view transitions)

- **Date or session:** 2026-05-24, Session 3 (final pass of the day)
- **Decided:**
  - FAQ uses native `<details name="faq">` for exclusive accordion behavior (only one open at a time, native 2024 HTML feature). Keyboard, screen reader, and browser find-in-page all work out of the box.
  - 6 questions: Who attends, How is selection made, Where and when, What does attendance involve, Is there a fee, Can I bring a guest. Quiet mailto at the bottom to hello@theinvitationasia.com.
  - 404 page lives at `src/routes/+error.svelte` so it covers every unmatched route. Italic Cormorant "This page was not meant for you." with "But the room is still open." as an italic continuation. `noindex` so the page does not get indexed.
  - Scroll progress bar is a 1px fixed bar at top using `mix-blend-mode: difference` so a single bone-colored bar adapts visually against both bone ivory and obsidian sections without needing a JS color switch. Updates via Lenis `scroll` event, transform-only (compositor-friendly).
  - View transitions wired via SvelteKit's `onNavigate` plus `document.startViewTransition`. 500ms editorial crossfade on every route change. Native API respects `prefers-reduced-motion` for free. Graceful no-op in Firefox.
- **Built:**
  - `src/routes/faq/+page.svelte` (6 typographic accordions, hairline rules, "+" rotates to "x" on open, animated reveal)
  - `src/routes/+error.svelte` (brand-voiced 404 covering all unmatched routes)
  - `src/lib/components/ScrollProgress.svelte` (1px progress bar, Lenis-driven, mix-blend-mode adaptive)
  - `src/routes/+layout.svelte` updated to mount ScrollProgress and wrap `onNavigate` in a view transition
- **Bug caught and fixed:** Initial ScrollProgress had a stale `cancelAnimationFrame(raf)` cleanup call from an earlier draft. `cancelAnimationFrame` is undefined during SvelteKit SSR, which crashed every page render with a 500. Removed the dead code, replaced with a tracked cleanup function. Caught immediately during visual verification.
- **Verified:**
  - FAQ desktop: collapsed and expanded states both correct. Click cycles native disclosure. Answer fades in with translateY.
  - FAQ mobile: single column, all questions reachable, tap targets clean.
  - 404: italic Cormorant headline, italic Cormorant continuation, ghost link with letter-spacing expansion on hover. Bone ivory.
  - Scroll progress: confirmed via DOM inspection that the bar transform tracks scroll position exactly (`scaleX(0.659)` at 65.9% scroll). Visible in screenshots at top of viewport.
  - View transitions: verified by intercepting `document.startViewTransition` and clicking a SvelteKit link. The transition fires on every internal nav.
  - Type check 376 files, 0 errors, 0 warnings. Em-dash check clean.
- **Site now has all 5 launch pages plus /styleguide.** Home (Hero + WhoThisIsFor + ApplicationCTA), /apply (7-step sequential form), /waitlist (single field), /faq (6-question accordion), /404 (covers all unmatched). Plus Phase 4 touches: scroll progress bar, view transitions on nav, scroll-triggered section reveals throughout.
- **Next up:**
  - Hero clip-path image reveal section (still blocked on photograph).
  - Phase 5: full Lighthouse audit on staging, `/seo audit` and `/seo geo` passes, manual keyboard pass, reduced-motion pass.
  - Vercel deploy with env vars wired (RESEND_API_KEY, TO_EMAIL, RESEND_FROM).
- **Blocked on:** Resend API key for production, hero photograph for the clip-path section, Vercel project link.

### Session 3 (continued, Phase 3 close 2: site header, footer, tertiary CTA link)

- **Date or session:** 2026-05-24, Session 3 continued (nav layer added)
- **Decided:**
  - Add a global site header (wordmark + 3 nav links) and a global footer (wordmark + links + colophon). Reason: /faq and the other pages were orphaned; the home page ended abruptly at the dark CTA panel.
  - Header on the home page is `position: absolute` so it overlays the hero without breaking the 100dvh composition. On other pages it is `position: relative` in the normal flow.
  - Header fades in on the home page at t=4400ms (after the hero arrival completes), so it does not compete with the typographic moment. Other pages render the header immediately.
  - Mobile header hides the "THE INVITATION ASIA" wordmark text and keeps only the small tiA logo to save space; nav links collapse to a tighter gap.
  - Footer is a three-part editorial layout on desktop (wordmark left, links centered, colophon right), stacks vertically on mobile.
  - Added a third "Read frequent questions" italic Cormorant link under the two primary CTAs in the dark Application CTA panel. Smoke color, surfaces /faq from the home page without breaking the panel hierarchy.
  - Removed the duplicate local headers on /apply, /faq, and /waitlist. Apply kept its progress indicator ("3 / 8") but lost the wordmark.
- **Built:**
  - `src/lib/components/SiteHeader.svelte` (wordmark + nav with aria-current, absolute on home, fade-in delay configurable)
  - `src/lib/components/SiteFooter.svelte` (wordmark, 3 links, colophon, responsive 3-column on desktop)
  - `src/routes/+layout.svelte` updated to wrap children in app shell with header + footer, header delayed by 4400ms
  - `src/lib/components/ApplicationCTA.svelte` updated with tertiary link and timeline extension
  - `src/routes/apply/+page.svelte`, `/faq/+page.svelte`, `/waitlist/+page.svelte` cleaned of duplicate wordmarks
- **Verified:**
  - Home desktop: header fades in cleanly after hero arrival, tiA mark left + "THE INVITATION ASIA" wordmark + 3 nav links right. Footer at bottom in 3-column editorial layout. Tertiary "Read frequent questions" italic link in the dark CTA panel.
  - /apply, /faq, /waitlist: global header present, aria-current="page" underlines the active nav link, footer at bottom.
  - Mobile: tiA logo only in header (wordmark text hidden), tight nav links, footer stacks vertically. Hero composition stays intact below the header.
  - Type check 378 files 0/0, em-dash check clean.
- **Next up:** Hero photograph just landed (`static/images/Hero.jpg`), so the clip-path image reveal section is now unblocked.
- **Blocked on:** Resend API key, Vercel project link.

### Session 3 (continued, Phase 3 final beat: cinematic image reveal)

- **Date or session:** 2026-05-24, Session 3 (final)
- **Decided:**
  - Hero image direction A delivered (long communal table, Vietnamese courtyard, deep olive runner, brass candle lanterns, no faces). Matches the prompt exactly. File: `static/images/hero.jpg` (renamed from Hero.jpg for lowercase URL convention).
  - Cinematic image section sits between WhoThisIsFor and ApplicationCTA. Full-bleed, 80vh mobile / 88vh tablet / 90vh desktop. Image inside a frame that clips from `inset(0 0 100% 0)` to `inset(0 0 0 0)` as the user scrolls past, with a slow Ken Burns scale (1.06 → 1.0) and Y drift (3% → 0) during the same scroll window. Caption "A table set for the room." in italic Cormorant bone-on-image bottom-left with text-shadow for legibility, fades in once the wipe is mostly complete.
  - `object-position: 50% 60%` on mobile biases the composition to the table and candles rather than the architecture above.
  - Image weighs 2.8MB. Documented as Phase 5 optimization target (AVIF/WebP conversion).
- **Built:**
  - `src/lib/components/CinematicImage.svelte` (clip-path scrub, Ken Burns scrub, caption fade-in trigger, reduced-motion fallback to instant full reveal + caption fade)
  - `src/routes/+page.svelte` now: Hero → WhoThisIsFor → CinematicImage → ApplicationCTA
- **Verified:**
  - Desktop and mobile: section reveals correctly on real user scroll (verified via WheelEvent dispatch which is the real Lenis path). Programmatic `window.scrollTo` bypasses Lenis and was not used for visual verification.
  - Caption renders italic Cormorant bone-on-image with text-shadow, stays legible against the warm candle-lit photograph.
  - Type check 379 files 0/0, em-dash check clean.
- **Site is now complete.** Home: Hero → WhoThisIsFor → CinematicImage → ApplicationCTA. Plus /apply, /waitlist, /faq, /404, /styleguide. Plus global header (absolute on home, fades after hero arrival), global footer, scroll progress bar, view transitions on nav. All within performance budget (Phase 1 measured LCP 334ms, CLS 0).
- **Next up:** Phase 5 (Lighthouse, SEO audit, image optimization, manual keyboard pass), then Vercel deploy with Resend env vars.
- **Blocked on:** Resend API key, Vercel project link.

### Session 4 (2026-05-25, cinematic section polish)

- **Date or session:** 2026-05-25, quick polish pass
- **Feedback caught:** Nicolas flagged that the hero image was "sitting randomly in the middle of the page" and looked like "alt text on top." Diagnosis: (1) the section had `padding-block: 96px 128px` of bone ivory wrapping the full-bleed image, which made it feel boxed in and dropped-in rather than cinematic; (2) the caption was outside the frame's positioning context, so it positioned awkwardly; (3) the alt-text-on-top sighting was likely a transient state where the image was still loading and the alt text rendered as plain text inside the broken `<img>` element.
- **Fixed in CinematicImage.svelte:**
  - Removed the section's top/bottom bone-ivory padding entirely. The image now sits edge-to-edge against the WhoThisIsFor section above and the ApplicationCTA section below. Those sections have their own breathing room, so the image lands with intention.
  - Simplified the DOM: removed the extra `<figure>` + `<div.frame>` nesting and made the `<figure>` itself the clip-path frame. Caption is now a direct child of the figure as required by HTML spec.
  - Scaled the caption up: `--text-xl` mobile, `--text-2xl` tablet, `--text-3xl` desktop. The italic Cormorant now reads as a real editorial credit rather than a footnote.
  - Added a soft bottom vignette (40% height linear gradient from rgba(11,11,11,0.6) to transparent) to ground the caption against varied image areas without darkening the whole frame.
  - Bumped caption text-shadow blur to 24px for stronger legibility against the warm candle-lit background.
- **Verified:** Desktop and mobile. Image full-bleed, sits cleanly in page flow without bone padding wrapping it. Caption renders italic Cormorant bone-on-image bottom-left at the right scale. Type check 379/0/0, em-dash clean.
- **Next up:** Phase 5 (Lighthouse + image optimization, the 2.8MB hero.jpg will be the biggest LCP win).

### Session 5 (2026-05-25, Phase 5 close + two new sections)

- **Date or session:** 2026-05-25, big polish + audit pass
- **Decided:**
  - Two new home sections: StatStrip ("14 guests / 3 days / 1 room") and WhatToExpect (three italic Cormorant lines: "Three days in Da Nang. / Intimate dinners. Long conversations. / Light programming. No phones in the room.").
  - New home page rhythm: Hero → WhoThisIsFor → StatStrip → CinematicImage → WhatToExpect → ApplicationCTA. Brand voice → audience → numbers → image → format → apply.
  - Image optimization: sharp generates AVIF (87 KB, 96.9% smaller than the 2.8 MB JPG) and WebP (162 KB) variants. CinematicImage uses a `<picture>` element with AVIF → WebP → JPG fallback. Browser picks AVIF.
  - Slack webhook backup for forms: `SLACK_WEBHOOK_URL` env var gates a parallel POST to a channel for every waitlist signup and application. Fires alongside email send, failures are logged but non-fatal so they never block the user response. Documented in `.env.example`.
  - JSON-LD `Organization` + `WebSite` + `Event` schema (Da Nang 2026) added to layout head. Event marked `availability: InviteOnly`.
  - Token change: `--color-text-muted` was `--color-smoke` (#A7A29B), 2.4:1 contrast on bone, failed WCAG AA. Now derived via `color-mix(in srgb, var(--color-obsidian) 62%, var(--color-bone) 38%)`, passes 4.5:1. `--color-smoke` remains available for non-text decorative use (scroll cue line).
  - Wordmark links updated: removed mismatched aria-label, marked the `tiA` logo span aria-hidden so the visible "The Invitation Asia" is the accessible name. Header wordmark on mobile gets an sr-only fallback since the wordmark-text is `display: none` at small sizes.
  - Homepage wrapped in `<main>` landmark (was missing).
- **Built:**
  - `src/lib/components/StatStrip.svelte` (scroll-triggered, hairlines top and bottom, large Cormorant numbers with tracked labels)
  - `src/lib/components/WhatToExpect.svelte` (scroll-triggered, three italic lines staggered by 300ms)
  - `scripts/optimize-images.mjs` + `pnpm images:optimize` script (sharp-based, generates AVIF + WebP for any JPG/PNG in `static/images/`)
  - `src/lib/server/resend.ts` extended with `notifySlack` (parallel webhook, structured blocks for waitlist vs application)
  - `src/routes/+layout.svelte` extended with JSON-LD `@graph` (Organization, WebSite, Event)
  - `src/app.css` added `.sr-only` utility class
  - `package.json` got `pnpm.onlyBuiltDependencies: ["sharp"]` for sharp's native binaries
- **Verified:**
  - Lighthouse desktop navigation: **Accessibility 100, Best Practices 100, SEO 100, Agentic Browsing 100. 51 passed, 0 failed.**
  - Performance trace: **LCP 56ms, CLS 0.00** (down from 334ms LCP in Phase 1; hero is type-only above fold, image is lazy-loaded and AVIF).
  - Browser picks AVIF: `currentSrc` confirmed as `/images/hero.avif` (87KB) instead of JPG (2.8MB).
  - Type check 381 files 0/0, em-dash check clean.
- **Site is launch-ready.** All five planned pages + style guide + 404 + 6 home page sections (Hero, WhoThisIsFor, StatStrip, CinematicImage, WhatToExpect, ApplicationCTA) + global header (absolute on home, fades in after hero) + global footer. Forms work with Resend (fallback to console log) and Slack webhook. SEO/AEO baseline complete (robots.txt, llms.txt, sitemap.xml, JSON-LD).
- **Next up:** Vercel deploy, wire `RESEND_API_KEY`, `TO_EMAIL`, `RESEND_FROM`, `SLACK_WEBHOOK_URL` env vars, point `theinvitation.asia` DNS.
- **Blocked on:** Vercel project link, Resend API key, Slack webhook URL.

### Session 6 (2026-05-25, websitecopy.md integration)

- **Date or session:** 2026-05-25, copy + structure refresh from final website copy doc
- **Decided:**
  - Integrate the updated copy from `design/websitecopy.md` across the site. Strongest changes were: a new About long-form section, a richer phrased WhoThisIsFor list, a brand new WhoThisIsNotFor section, the waitlist headline shift, and an expanded application form with Basic Information.
  - Apply form expansion: kept the one-question-at-a-time conversation feel but added a Basic Information screen as step 1 (7 fields stacked on mobile, 2-column grid on desktop with paired Name fields, paired City/Occupation, and full-width Socials/Website/Referrer). Step 1 = Basic Info, Steps 2-9 = 8 curated questions, Step 10 = Email. Progress shows "1 / 10" through "10 / 10".
  - Added the 8th curated question: "How do you hope people feel after meeting you?"
  - WhoThisIsFor lede tightened since the long-form copy now lives in AboutSection. New lede is one line: "This may be for you if you are someone who values depth over performance, presence over polish, and conversation over networking."
  - Waitlist headline rewritten to "Not this gathering. _Perhaps the next._" with longer body about room dynamics across Asia.
  - Application success state updated to the new "Applications are reviewed on a rolling basis..." copy.
  - FAQ expanded from 6 to 8 questions per the doc. Mailto kept (hello@theinvitationasia.com).
- **Built:**
  - `src/lib/components/AboutSection.svelte` (eyebrow + italic Cormorant pullquote with SplitText reveal + three Inter body paragraphs)
  - `src/lib/components/WhoThisIsNotFor.svelte` (centered eyebrow + italic headline + 5 italic items + italic closer)
  - Updated `WhoThisIsFor.svelte` with richer phrased audience bullets and tighter lede
  - Updated `/waitlist/+page.svelte` headline + lede
  - Updated `/apply/+page.svelte` with multi-step flow (Basic Info → 8 questions → Email), `/apply/questions.ts` with `BasicInfo` type and `BASIC_INFO_FIELDS` config, `/apply/+page.server.ts` to validate + collect new fields
  - Updated `src/lib/server/resend.ts` `ApplicationPayload` to include `basicInfo`, plus email body + Slack blocks render the full basic info section
  - Updated `/faq/+page.svelte` from 6 to 8 questions
  - Updated `/apply/+page.svelte` success state copy
- **Verified:** Type check 383 files 0/0, em-dash check clean. Visual verify desktop on home (AboutSection between hero and WhoThisIsFor, WhoThisIsFor with richer phrasing, WhoThisIsNotFor sits after WhoThisIsFor), `/apply` (step 1 = basic info screen, step 2 = first question, progress "1 / 10" → "2 / 10" after fill+Continue, Back button correctly enabled on step 2), `/waitlist` (new headline + body), `/faq` (8 questions, mailto present).
- **Home page narrative is now:** Hero → AboutSection (belief) → WhoThisIsFor (audience) → WhoThisIsNotFor (negative space) → StatStrip (numbers) → CinematicImage → WhatToExpect (format) → ApplicationCTA (apply).
- **Next up:** Vercel deploy. Optional: re-run Lighthouse to confirm new sections did not regress accessibility/perf.
- **Blocked on:** same as before (Vercel link, env vars).

### Session 7 (2026-05-25, email domain unification)

- **Date or session:** 2026-05-25, micro polish
- **Decided:** Two domains were floating around inconsistently. Website URLs (canonical, OG, sitemap, llms.txt, JSON-LD) use `theinvitation.asia` (the .asia TLD play). Email contact uses `hello@theinvitationasia.com` (the .com inbox Nicolas and Sarah actually check). The FAQ mailto and the websitecopy.md doc both use the .com email, so that is authoritative.
- **Fixed:**
  - `src/lib/server/resend.ts` defaults updated from `hello@theinvitation.asia` to `hello@theinvitationasia.com`
  - `.env.example` defaults documented with the .com email
- **Already correct:** layout JSON-LD Organization.email, FAQ mailto
- **Verified:** grep confirms 6 references all use `hello@theinvitationasia.com`, 0 references to the old `theinvitation.asia` email form. Website URLs (canonical, sitemap, OG, llms.txt, JSON-LD URLs) untouched. Type check 383 files 0/0, em-dash clean.
