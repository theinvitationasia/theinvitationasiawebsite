# Claude Code Kickoff Prompt — The Invitation Asia

## How to use

Copy everything inside the triple-backtick block below and paste it directly into Claude Code. Fill in zero brackets. The brief is complete. Do not modify the prompt before pasting except to change the SvelteKit/framework line if you have already scaffolded.

---

```
I am kicking off a new Sonder Digital client project. Before you do anything
else, read these five files in this order:

1. CLAUDE.md
2. design/principles.md
3. design/stack.md
4. design/workflow.md
5. design/inspiration.md

Confirm out loud that you have read all five.

The four protocols from CLAUDE.md apply to every prompt this session:
1. Plan before you execute (draft a 3 to 7 bullet plan and echo it before coding).
2. Extract a TodoWrite checklist from every prompt (including this one).
3. Mobile is designed before it is built (describe mobile layout in the plan).
4. No em dashes anywhere (code, comments, copy, commit messages).

## What I know about this project

- Client: The Invitation Asia (TIA)
- Current client website: None. New build from scratch.
- What they do: Curated, application-only private gatherings for founders,
  creatives, investors, and tastemakers in Asia. This is not an event company
  and not a networking platform. The room is the product.
- Project scope: Marketing site with application form (5 pages)
- Why they need a new site: Launching the brand and opening applications for
  the first Da Nang gathering in 2026.
- What visitors are deciding on the home page: Whether to request consideration
  (apply) or join the waitlist.
- Framework preference: SvelteKit (default Sonder stack)
- Brand assets available: Full brand kit in design folder. Logo mark: TAN Pearl
  custom "tiA" SVG. Palette: bone ivory, obsidian black, deep olive, stone,
  smoke. Fonts: Cormorant Garamond (display), Aileron (wordmark), Inter (body).
- Deadline: As soon as possible (first prototype for founder review)
- Budget signal: Mid

## Inspiration references

All five references are documented in detail in design/inspiration.md. Summary:

1. aman.com — restraint as positioning, architecture photography as mood
2. sohohouse.com — application flow language, selectivity without arrogance
3. femmefatale.paris (Awwwards SOTD) — cinematic dark editorial sections
4. kinfolk.com — bone ivory negative space, editorial breathing room
5. monocle.com — considered typographic pacing, global intelligence tone

## The signature moment

Full-viewport typographic hero. Bone ivory background. TIA "tiA" logo mark
fades in. One beat of silence. Cormorant Garamond headline assembles
word-by-word via GSAP SplitText (800ms to 1200ms per line). Subline:
"Da Nang. 2026." Ghost-rule draws left to right. CTA appears last as a link
sentence, not a button: "Request Consideration". No imagery above the fold.
On scroll, a full-bleed architectural photograph reveals via slow clip-path
wipe from bottom. Everything is unhurried. Nothing bounces.

## Skills to consider for this project

Based on the scope, use only these skills:

- frontend-design (component and page build, always on)
- web-typography (Cormorant Garamond display pairing, this project is
  type-driven)
- top-design (slow clip-path reveals, SplitText choreography, cinematic
  sections)
- ios-hig-design (the brand reads premium and Apple-adjacent in its restraint)
- claude-seo (Phase 5, schema and GEO after build is stable)
- marketingskills copywriting (copy is pre-written in inspiration.md but use
  for tone-checking and microcopy polish)
- superpowers (always on for Protocol 1)
- chrome-devtools-mcp (visual verification and Lighthouse, always on)
- context7 (live docs for GSAP, Lenis, SvelteKit 5)

Do NOT use ui-ux-pro-max. The design system is already defined and delivered.

## What I want you to do now

1. Confirm you have read all five kit files.
2. Extract a TodoWrite checklist from this prompt including Phase 0 gates.
3. Name the skills you plan to use for this project and why.
4. Confirm the Phase 0 gate is met: inspiration references confirmed, signature
   moment confirmed, taste stack confirmed, mobile plan confirmed. If anything
   is missing from design/inspiration.md, flag it before proceeding.
5. Once Phase 0 is confirmed, propose the Phase 1 scaffold plan (3 to 7 bullets)
   and wait for my approval before touching any files.
6. Do not scaffold any code until I approve the Phase 1 plan.
```

---

## After the kickoff

Once Claude Code confirms Phase 0 and you approve the Phase 1 plan, the build begins. Sequence:

1. SvelteKit scaffold (pnpm create svelte, TypeScript, no Tailwind for this project)
2. CSS custom properties design tokens (colours, type scale, spacing, from brand kit)
3. Fonts loaded (Cormorant Garamond via Google Fonts, Aileron and TAN Pearl as local files)
4. Lenis smooth scroll installed and configured
5. GSAP + SplitText installed
6. Homepage hero section built and verified on mobile first
7. Each subsequent section

## Notes

- No Tailwind on this project. Plain CSS with custom properties only. The
  design is precise enough that utility classes would add noise.
- No border radius anywhere. `--radius: 0` on every component.
- Copy is pre-written in design/inspiration.md. Do not generate new copy from
  scratch. Paste from the brief.
- TAN Pearl is a paid font. Confirm it is in the design folder before loading.
  Fallback: Cormorant Garamond for the logo until confirmed.
