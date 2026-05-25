# design/workflow.md, The Build Workflow

Every new Sonder Digital project follows this sequence. Do not skip phases. Do not run them in parallel. Each phase has an explicit exit gate. Claude Code does not advance until the gate is met.

Two protocols from `CLAUDE.md` run throughout every phase and are restated here for emphasis:

1. **Protocol 1 (Plan Before Execute).** Before any code writing step in any phase, Claude Code drafts a 3 to 7 bullet plan, echoes it to Nicolas, waits for approval. If Superpowers is installed, use `/brainstorm` then `/write-plan`. If GSD is installed, use `/gsd-discuss-phase` then `/gsd-plan-phase`.
2. **Protocol 2 (Checklist from Prompt).** Every prompt gets decomposed into a `TodoWrite` checklist. Items are worked in order, marked complete only after verification.
3. **Protocol 3 (Mobile First).** Mobile layout is planned in the design phase, built first in the build phase, verified at 390 by 844 before any section is called done.
4. **Protocol 4 (No em dashes).** Applies to every file, every commit message, every piece of copy Claude Code produces.

No em dashes in any content Claude writes.

---

## Phase 0, Inspiration Intake (before any code)

Goal: establish shared visual vocabulary with Nicolas before making a single design decision.

Claude Code:

1. Open `design/inspiration.md`. If it is blank or has fewer than three reference URLs, stop and ask Nicolas. The ask should be specific:

   > "Before I start, I need 3 to 5 inspiration references. Drop URLs from Awwwards (`awwwards.com/websites/`), Godly (`godly.website`), Dribbble (`dribbble.com/tags/hero`), Siteinspire (`siteinspire.com`), or Land-book (`land-book.com`). For each, tell me one sentence: *why* does this resonate for [client name]? I also need the client's brand palette if one exists, and the signature moment we want people to remember."

2. Read the references. For each URL, fetch the page and describe what you took away: colour palette, typography pairing, motion language, layout rhythm, any signature interactions. This is not summarising, it is extracting transferable patterns.

3. Propose the **signature moment** in one paragraph. Specific, not "a cool hero". Get explicit approval before moving on.

4. Propose a **taste stack**: primary font, secondary font, dominant colour, accent colour, neutral temperature, corner radius language (one of the `--radius-*` scales in `principles.md`), motion personality (restrained, energetic, dramatic), background texture, mode (light, dark, or both).

5. Propose the **mobile plan** for each major section in one or two sentences. Which layout collapses, which images crop, which animations simplify or disable. This goes into `design/inspiration.md` under the mobile section.

**Gate:** Nicolas has signed off on the signature moment, the taste stack, and the mobile plan. No advancing without all three.

---

## Phase 1, Brand Hero Imagery (if needed)

Goal: generate original hero imagery that ties to the brand's *meaning*, not its category.

Most home pages need a hero visual that is either (a) a WebGL or shader scene, (b) AI generated imagery, or (c) illustrated or photographed by the client. Claude Code decides which fits based on:

1. Brand has a strong narrative or concept: AI generated imagery tied to the *concept* beats stock or templated WebGL.
2. Brand is tech, product, or developer facing: a WebGL shader scene or abstract 3D object tends to work.
3. Client has a photographer or existing brand imagery: use it. Do not override with AI art "because it would be cooler".

### If AI imagery is the choice

Write three MidJourney or Gemini Image prompts, each with a different creative direction. Format:

```
Direction A, [name the direction, e.g. "Editorial dusk"]
[prompt including subject, style, lighting, mood, camera, colour, aspect ratio]
--ar 16:9 --style raw --v 7
```

Stop and wait. Nicolas runs the prompts, picks one (or asks for refinement), drops the asset back into the project. Claude Code does not proceed without the imagery locked in.

### Prompt writing rules for hero imagery

1. Subject first, style second. "A luminous griffin emerging from a cracking egg" before "cinematic, dark fantasy, volumetric lighting".
2. Lighting language matters more than "realism". "Low key chiaroscuro", "backlit rim light", "overcast diffuse".
3. Avoid generic adjectives. "Beautiful", "modern", "clean" add nothing. "Bruised plum shadows melting into ivory highlights" is a prompt.
4. Aspect ratio matches the hero crop. `16:9` full bleed, `3:2` contained, `21:9` cinematic ultra-wide.
5. Include a negative prompt: "no text, no watermarks, no symmetrical composition, no stock photo smiles".

### If WebGL shader scene is the choice

Before writing code, describe the scene to Nicolas in one paragraph. Get approval. Then scaffold using React Three Fiber (React) or vanilla Three.js or OGL (SvelteKit), pulling specific techniques from the inspiration references.

---

## Phase 2, Scaffold

Goal: get the framework, routing, styling, and baseline animation infrastructure in place before designing anything.

Claude Code:

1. Plan the scaffold (Protocol 1). Echo to Nicolas.
2. Initialise the framework (SvelteKit default, per `stack.md`).
3. Install: `lenis`, `gsap`, `motion` (if React), `three` plus `@react-three/fiber` plus `@react-three/drei` (only if 3D is confirmed needed, otherwise skip to save bundle).
4. Install fonts via Fontsource. Configure Tailwind v4 `@theme` with the full token hierarchy from `principles.md` §6.1 (colours, radii, spacing, heights, typography, motion, shadows, focus).
5. Set up the Lenis smooth scroll singleton synced with the GSAP ticker (snippet in `stack.md`).
6. Build the page level `<head>` with OG tags, Twitter cards, favicon, schema.org JSON LD skeleton, `robots.txt`, `sitemap.xml`, `llms.txt`.
7. Define the five button variants and card tiers from `principles.md` §6 in a single CSS file or component. Every button on the site will map to one of these. Do this before building any section, so the first hero button does not accidentally set a one off precedent.
8. Configure ESLint or Biome with a rule that rejects em dashes (see below) so they cannot sneak in via copy/paste.

**Linting for em dashes**

Add this to the project's lint config (example for ESLint). The em dash character in the `selector` regex is intentional and must stay, it is what the rule matches on:

```json
{
  "rules": {
    "no-restricted-syntax": [
      "error",
      {
        "selector": "Literal[value=/—/]",
        "message": "Em dashes are banned. Use a comma, period, colon, or parentheses."
      }
    ]
  }
}
```

For markdown files, add a pre-commit hook that greps for em dashes and fails if any are found in files Claude Code authored. The em dash inside the grep pattern below is intentional and must stay, it is what the hook matches on:

```bash
# .husky/pre-commit or scripts/check-no-em-dash.sh
if grep -r "—" --include="*.md" --include="*.svelte" --include="*.tsx" --include="*.jsx" --include="*.ts" --include="*.css" .; then
  echo "Em dash found. See design/principles.md, Protocol 4."
  exit 1
fi
```

**Gate:** `npm run dev` serves a blank page with all design tokens loaded, smooth scroll active, button and card components rendered as style guide, Chrome DevTools MCP confirms no console errors, pre-commit hook rejects em dashes. Then proceed.

---

## Phase 3, Build Section by Section

Goal: build the page in order (hero, proof, immersive, services or work, CTA), verifying each section visually before moving to the next.

### For each section:

1. **Plan (Protocol 1).** Draft the plan for this section: what structural elements, which token values used, which motion applied, which mobile adaptations. Echo to Nicolas.
2. **Checklist (Protocol 2).** Extract the plan into a TodoWrite checklist. Work in order.
3. **Mobile first build (Protocol 3).** Write HTML, JSX, or Svelte markup with semantic tags. Apply design tokens via Tailwind or CSS variables. Mobile default styles first, then `md:` and `lg:` overrides.
4. **Component consistency check.** Every button in this section uses a variant defined in Phase 2. Every card matches a tier. Radii, heights, padding come from tokens. No inline one off values.
5. **Motion.** Add entrance animations, hover states, scroll triggers. GSAP ScrollTrigger for scrubbed, Motion for component level gestures.
6. **Accessibility.** Every icon only button has `aria-label`. Every image has `alt`. Every tooltip (if used) is keyboard and touch accessible per `principles.md` §7.3. Every interactive element has a visible focus state.
7. **Verify visually.** Take Chrome DevTools MCP screenshots at 1440 by 900, 768 by 1024, 390 by 844. Look at the screenshots, not just the code. If the composition looks crowded on mobile or empty on desktop, fix it before moving on.
8. **Verify performance.** For hero or signature moment sections, run a performance trace and confirm 60fps on scroll or interaction. On mobile emulation (4x CPU throttle, Slow 4G), confirm 45fps or higher.
9. **Verify the checklist.** Re read every completed todo item. For each, confirm the artefact actually exists. Report back.

### Section specific guidance

1. **Hero.** Signature moment, SplitText headline reveal, hero imagery or WebGL scene. 90vh max on mobile.
2. **Proof strip.** Client logos or a stat row. Marquee or infinite scroll if 6 or more logos.
3. **Immersive section.** Pinned ScrollTrigger with `pin: true, scrub: true`. Typography reveals, image sequences, or a 3D scene animating with scroll position. One per page.
4. **Services, Work, Philosophy.** Grid broken layouts, editorial typography, case study cards with hover image distortion or magnetic interactions. Every card uses the same radius tier.
5. **CTA, Footer.** Never an afterthought. Giant marquee contact email, dramatic closing quote, or playful draggable element (Matter.js). The footer is the exit, the CTA is the last chance to convert.

---

## Phase 4, Detail Pass

Goal: add the "small but impactful" details. Pick 3 to 5 from the list in `principles.md` §5.

1. Re read the inspiration references with fresh eyes. What details did those sites have that ours does not? Custom cursor, scroll progress bar, animated counters, drag and drop stickers.
2. Propose 3 to 5 details to add in the chat (Protocol 1). Get Nicolas's sign off.
3. Implement. Each detail gets its own commit so reverting is cheap.
4. Screenshot and confirm each works on all three viewport sizes.

---

## Phase 5, Performance, Accessibility, and SEO Pass

Goal: fast, accessible, indexable, and ready to be cited by AI search before the client sees it.

1. **Lighthouse audit** via Chrome DevTools MCP. Targets: Performance 90 or higher, Accessibility 95 or higher, Best Practices 95 or higher, SEO 100.
2. **Fix Performance if under 90.** Check LCP (usually hero image or video), CLS (usually font loading), JS bundle size. Tree shake, lazy load below the fold assets, compress hero images to AVIF or WebP, preload the hero font file.
3. **Fix Accessibility if under 95.** Run `axe` DevTools or Chrome DevTools a11y audit. Fix contrast, missing `alt`, missing labels, focus order, reduced motion support.
4. **SEO audit via the `claude-seo` skill.** Run `/seo audit <url>` on the staging deployment. Fix any errors it surfaces in: title tag length, meta description, heading hierarchy, canonical tags, internal links, image alts, sitemap correctness, schema validation.
5. **GEO and AEO pass.** Run `/seo geo <url>`. Add author attribution and `Person` schema to any blog or case study pages (AI search engines cite pages with bylines far more often than anonymous ones). Add `FAQPage` schema where the copy already answers questions. Add direct-answer paragraphs under each question heading. Verify `llms.txt` is at the root and accurately describes the site.
6. **Copy and CRO review via `marketingskills`.** Invoke `copy-editing` on the hero, services, and CTA sections to tighten headlines and value propositions. Invoke `page-cro` on the home page to flag conversion leaks (weak headlines, unclear CTAs, missing social proof, buried value prop). Do not auto-apply suggestions, present them to Nicolas for approval.
7. **Manual keyboard pass.** Tab through every interactive element. Reach every button or link, visible focus states, escape modals with Escape key.
8. **Manual reduced motion pass.** System Settings, Accessibility, Reduce motion on macOS. Animations should simplify or disable, not break.
9. **Mobile device preview**, not just a resized viewport. Chrome DevTools MCP `emulate_cpu` (4x) and `emulate_network` (Slow 4G). Does it still feel fast?
10. **Em dash grep.** Run the pre-commit hook's grep command against the whole repo. Fix any that slipped in.
11. **Component consistency audit.** Grep computed styles. Every `primary` button has identical height, radius, padding. Every content card has the same radius.

---

## Phase 6, Pre Handover

Goal: everything the client needs to review, approve, and launch.

1. Vercel preview deployment is live, shareable with a password if the client has not signed yet.
2. `README.md` explains how to run, build, and deploy. Environment variables needed, Vercel env setup.
3. CMS or content path documented (Supabase, Sanity, Contentful, Markdown, or "Nicolas and Sarah edit").
4. Final Lighthouse report screenshotted and pasted in the handover notes.
5. Analytics wired up (Plausible, Fathom, or Vercel Analytics, never Google Analytics unless the client insists).
6. OG image, favicon, meta tags tested via `opengraph.xyz`.
7. `llms.txt` and schema.org JSON LD validated with `validator.schema.org`.
8. Loom walkthrough recorded: 2 to 3 minutes narrating the signature moment, design decisions, and how to edit content.

---

## Working with Nicolas, Communication Protocol

1. **When in doubt, ask once, specifically.** "What accent colour?" is bad. "I am deciding between a saturated oxblood (#7C1F2B) and a sharper electric red (#FF3B30). The oxblood matches the editorial references, the electric red would make the CTA pop more. Which?" is good.
2. **Show progress with screenshots.** Every 3 to 5 turns, attach a screenshot via Chrome DevTools MCP.
3. **Surface blockers immediately.** If a technique from the inspiration references is not reproducing well, say so after two attempts. Do not spend two hours trying to reverse engineer an agency built shader.
4. **Commit often with descriptive messages.** `feat(hero): split-text reveal with 80ms stagger, matches [ref] §2` not `update hero`. No em dashes in commit messages either.
5. **Session log.** At session end, append a 5 line entry to `design/inspiration.md` (Date, Decided, Built, Next up, Blocked on).
