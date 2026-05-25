# design/principles.md, The Design Laws

This file teaches Claude Code the actual principles that separate award winning work from generic output. These are not preferences, they are laws. Violate one only if you can articulate why, and document that decision in a comment.

Reference touchstones: Apple's Human Interface Guidelines (iOS 26, Liquid Glass: hierarchy, harmony, consistency), Dieter Rams' Ten Principles, the Swiss International Typographic Style, Refactoring UI (Tailwind team), and the Awwwards or FWA judging rubric (creativity 40%, usability 30%, content 15%, mobile 15%).

No em dashes in any content written from this kit. See `CLAUDE.md` Protocol 4.

---

## 1. Colour

### The rules

1. **One dominant colour, one sharp accent, everything else is a neutral.** Evenly distributed palettes look like Bootstrap templates. Pick a 70 / 20 / 10 split: dominant, neutral, accent. The accent is where the eye lands. Use it for CTAs and exactly one other moment per viewport.
2. **Neutrals are never pure black or pure white.** `#000000` and `#FFFFFF` are sterile. Shift them warm or cool by 3 to 8 points. Cool neutrals: `#0A0B0E`, `#F5F6F7`. Warm neutrals: `#0E0B08`, `#F7F5F2`. Match the temperature to the brand.
3. **Contrast is a tool, not a constant.** Body copy must be WCAG AA against its background (4.5:1 minimum). Decorative type can drop to 3:1 if it is large and repeated. Use the WebAIM contrast checker, do not eyeball it.
4. **Dark mode is not "invert the colours".** If the brand goes dark, design it dark first. The accent hue usually needs to shift warmer, and the saturation needs to rise by 5 to 10 points to hold up.
5. **Gradients have two failure modes: the "muddy middle" and the "purple on white cliché".** To avoid the muddy middle, pick colours adjacent on the wheel. To avoid the cliché, never use purple to blue on a white hero unless you can justify it with a locked in brand book.

### Palette patterns that age well

1. **Editorial mono.** One hero hue (often a desaturated jewel tone: oxblood, forest, navy) against a warm off white, with a single crisp accent. Think *The New York Times Magazine* online.
2. **Dark OLED luxury.** Near black background (`#08080B`), gold or brass accent, off white type. Spotlight cursor effects land well here.
3. **Brutalist RGB.** Saturated primary blocks (`#FF4500`, `#0047FF`, `#FFE600`) with thick black borders. Works for creative industry brands, does not work for fintech.
4. **Organic or biomorphic.** Earth palette (terracotta, moss, sand) with morphing blobs and wavy dividers. Wellness, skincare, agencies.
5. **Technical monochrome with one signal colour.** Near black, three greys, and one vivid signal (a toxic green or a Klein blue). Engineering firms, developer tools, research labs.

### Tokens, not values

Every colour goes in CSS variables (or Tailwind v4 `@theme` block). Never hardcode a hex in a component. Name them semantically (`--color-surface-raised`, `--color-text-primary`, `--color-accent-500`), not descriptively (`--color-dark-blue`). See §Component System for the full token hierarchy.

---

## 2. Typography

### Never use these for a Sonder Digital home page

Inter, Roboto, Arial, Helvetica (default system), Open Sans, Lato, system-ui. They are competent, safe, and invisible. None of which serves us. The whole point is to feel intentional.

### Use these

Free (Google Fonts or open source): **Fraunces**, **Instrument Serif**, **Playfair Display** (new weights), **Cormorant Garamond**, **PP Editorial New** (free tier), **Bricolage Grotesque**, **Geist**, **Geist Mono**, **JetBrains Mono** (for dev tooling brands), **Inter Tight** (rare exception, only if paired with a distinctive display face).

Premium worth paying for on the right project: **Söhne** (Klim), **Untitled Sans** (Klim), **GT America**, **Pangram Sans**, **Object Sans** (Pangram Pangram), **PP Neue Montreal**, **PP Mori**, **Migra** (Pangram Pangram), **ABC Ginto**.

### Pairing rules

1. **Display plus body, never a single family across the site** unless it is a variable font with real optical sizing (Fraunces, Recoleta).
2. **Scale must be deliberate.** Use a modular scale: 1.250 (major third) for editorial, 1.333 (perfect fourth) for tech and SaaS, 1.500 (perfect fifth) for brutalist or poster style. Do not mix.
3. **Line length on body copy: 60 to 75 characters.** Wider is a reading accessibility failure, narrower looks phone first on desktop.
4. **Line height: 1.5 to 1.6 for body, 1.0 to 1.15 for display.** Display type that breathes like body copy looks amateur.
5. **Tracking: tighten display slightly (-0.01em to -0.03em). Never tighten body.** Loosen small caps and all caps labels (+0.05em to +0.1em).
6. **One italic or one weight contrast per heading, not both.** A semibold display paired with an italic subhead is elegant, semibold italic display with italic body is a mess.

### SplitText moments

GSAP's SplitText (now free) is non negotiable for hero headlines. Split by `chars`, `words`, or `lines`, then stagger the reveal. A well choreographed line by line reveal over 1.2 seconds with a 60ms stagger between lines is the single highest leverage typography animation we have. Do not overuse it, one per page, in the hero.

---

## 3. Spacing and Layout

1. **Use an 8px base grid for components, a 12 column grid for layout.** Gutters scale with viewport: 16px at mobile, 24px at tablet, 32px or more at desktop.
2. **Generous negative space or controlled density, never timid in between.** The most common failure mode is 40px of whitespace where 120px belongs. Editorial breathes, dashboards condense. Pick one.
3. **Asymmetry beats symmetry** for hero sections and feature blocks. A headline aligned left with a visual element pulled to 60% width and bleeding off the right edge of the grid is more memorable than a centred headline over a centred image.
4. **Break the grid once per scroll.** A diagonal element, a negatively margined image, an oversize quote that extends into the sidebar gutter. Breaking the grid three times per scroll is chaos, never breaking it is stock template energy.
5. **Content hierarchy is enforced by size, weight, and spacing, in that order.** Colour is the last lever, not the first. If you are reaching for `color: red` to make something more important, resize and respace first.

### Section rhythm

A long form home page should have a rhythm: hero, proof (logos or stat strip), one immersive section (the signature moment), substance (services, work, philosophy), CTA. Vertical spacing between sections should pulse: generous, tighter, generous, not constant. 160px between hero and proof, 80px between proof and immersive, 200px leading into the immersive section.

---

## 4. Motion

1. **Motion serves meaning, or it does not exist.** Every animation must answer one of: where did this come from, where is this going, what happened, or what can I do now. Decorative motion without an answer to one of those is noise.
2. **Easing is 80% of motion quality.** Default `ease-in-out` is dead. Use `cubic-bezier(0.6, 0.01, 0.05, 1)` for entrances (expo.out style), `cubic-bezier(0.87, 0, 0.13, 1)` for dramatic reveals, and spring physics via Motion for interactive feedback. GSAP's power2 or power3 easings are also reliable.
3. **Durations are shorter than you think.** Micro interactions: 150 to 200ms. Component transitions: 250 to 400ms. Page or section transitions: 600 to 900ms. Hero reveals: 1000 to 1800ms with stagger. Anything over 2 seconds annoys the user.
4. **Stagger is a superpower.** Revealing 5 elements at once looks synchronised. Revealing them with a 60 to 120ms stagger feels alive. GSAP `stagger: { each: 0.08, from: "start" }` is the pattern.
5. **Respect `prefers-reduced-motion`.** Wrap any decorative animation in a media query or `useReducedMotion()` hook. Accessibility is not optional.
6. **60fps or kill the effect.** If a scroll linked animation drops below 55fps on a mid range MacBook (check via Chrome DevTools MCP performance trace), simplify: fewer layers, `will-change: transform`, move the work to GPU (transforms and opacity only), or drop the animation entirely.

### The animation stack we use

1. **Lenis** for smooth scroll. One instance, synced with GSAP's ticker. Every site.
2. **GSAP 3.13 or later with ScrollTrigger and SplitText.** Now fully free including all plugins. Use for anything scrubbed to scroll, typography reveals, and complex timelines.
3. **Motion (formerly Framer Motion) 12.x** for React component level motion: layout transitions, gesture aware interactions, `AnimatePresence` for exit animations, `useScroll` for component level scroll effects. Import from `motion/react`, not `framer-motion`. Leave scroll scrubbed page timelines to GSAP.
4. **View Transitions API** for route transitions. Minimal code, native browser performance.
5. **Rive** for interactive state machine animations (better than Lottie when the animation responds to input). **Lottie** for one shot After Effects exports.

---

## 5. Composition and Visual Texture

1. **A solid background colour is a draft, not a deliverable.** Add atmosphere: a subtle noise or grain overlay (SVG `feTurbulence`, or a 0.03 opacity PNG), a gradient mesh, a radial spotlight keyed to mouse position, or a live WebGL shader.
2. **Shadows are never `box-shadow: 0 4px 12px rgba(0,0,0,0.1)`.** That is Material Design circa 2016. Build custom multi layer shadows with tight tinted values: `0 1px 2px rgba(0,0,0,0.12), 0 8px 24px -8px rgba(0,0,0,0.16)`. Tint the shadow with the dominant colour at low opacity for warmth.
3. **Borders can be thick.** 2 to 4px borders on interactive elements. 1px hairlines work for dividers if they are a muted neutral (never pure grey, shift warm or cool).
4. **Corners are a project decision, not a per element decision.** One corner language across the whole site. Pick from the radius scale in §Component System and stick to it.
5. **Custom cursors are a signature move** when they fit (agency, portfolio, creative brand). Keep them performant, do not add 12 DOM elements updating every frame.

### The "small but impactful" detail list

Pick 3 to 5 per project, not all of them: animated counters on stats (IntersectionObserver plus GSAP), scroll progress bar (fixed, top of viewport, updates via Lenis scroll event), marquee or infinite scroll tickers for logos or keywords, magnetic buttons (cursor attracts button by 10 to 20px within a 100px radius), hover states that reveal letter by letter text changes (SplitText plus stagger), image distortion on hover (WebGL displacement shader via OGL, agency favourite), scroll triggered clip-path reveals for images, parallax layers on illustrations (2 layers only, never 4 or more), view transition morphs on navigation (card to detail page), live time or local context elements ("good morning from Da Nang"), click drag sliders with inertia for case study carousels, designed 404 and empty states.

---

## 6. Component System (the consistency law)

One radius scale. One button height. One spacing scale. One set of variants. Define them once, use them everywhere. The three visual failures of AI generated UIs are inconsistent radii, inconsistent button heights, and inconsistent spacing. This section exists to prevent those.

### 6.1 CSS variable hierarchy

Declare all tokens at the root, in this order. Tailwind v4 users put these in the `@theme` block.

```css
:root {
  /* ── Colour (primitive palette, only referenced by semantic tokens below) */
  --color-neutral-0:   #FFFFFF;
  --color-neutral-50:  #F7F5F2; /* example warm neutral */
  --color-neutral-100: #EDEAE4;
  --color-neutral-900: #0E0B08;
  --color-neutral-950: #08070B;
  --color-accent-400:  #FF6B4A; /* example */
  --color-accent-500:  #E84B27;
  --color-accent-600:  #C13915;

  /* ── Semantic tokens (components reference these, never the primitives) */
  --color-bg:              var(--color-neutral-50);
  --color-bg-raised:       var(--color-neutral-0);
  --color-bg-inverse:      var(--color-neutral-900);
  --color-text-primary:    var(--color-neutral-900);
  --color-text-secondary:  color-mix(in srgb, var(--color-neutral-900) 70%, transparent);
  --color-text-on-inverse: var(--color-neutral-50);
  --color-border:          color-mix(in srgb, var(--color-neutral-900) 12%, transparent);
  --color-border-strong:   color-mix(in srgb, var(--color-neutral-900) 24%, transparent);
  --color-accent:          var(--color-accent-500);
  --color-accent-hover:    var(--color-accent-600);
  --color-focus-ring:      var(--color-accent-500);

  /* ── Radius (pick one scale, use it for everything) */
  --radius-xs:  4px;   /* tags, chips */
  --radius-sm:  8px;   /* inputs, small buttons, nested cards */
  --radius-md:  12px;  /* standard buttons, cards */
  --radius-lg:  20px;  /* feature cards, modals */
  --radius-xl:  32px;  /* hero cards, large panels */
  --radius-pill: 999px; /* single line pill buttons, tags */

  /* ── Spacing (8px base, use these only) */
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  24px;
  --space-6:  32px;
  --space-7:  48px;
  --space-8:  64px;
  --space-9:  96px;
  --space-10: 128px;

  /* ── Component heights (buttons, inputs must pick one per variant) */
  --height-sm: 36px;  /* compact contexts, navbars */
  --height-md: 44px;  /* default, also matches iOS tap target */
  --height-lg: 56px;  /* hero CTAs */

  /* ── Typography scale (modular scale 1.333 shown, adjust per project) */
  --font-display: 'Fraunces Variable', serif;
  --font-body:    'PP Neue Montreal', sans-serif;
  --font-mono:    'Geist Mono', monospace;
  --text-xs:   12px;
  --text-sm:   14px;
  --text-base: 16px;
  --text-lg:   21px;
  --text-xl:   28px;
  --text-2xl:  37px;
  --text-3xl:  49px;
  --text-4xl:  66px;
  --text-5xl:  88px;

  /* ── Motion */
  --duration-fast: 150ms;
  --duration-base: 300ms;
  --duration-slow: 600ms;
  --ease-standard: cubic-bezier(0.6, 0.01, 0.05, 1);
  --ease-dramatic: cubic-bezier(0.87, 0, 0.13, 1);

  /* ── Elevation */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.08);
  --shadow-md: 0 1px 2px rgba(0,0,0,0.10), 0 8px 24px -8px rgba(0,0,0,0.14);
  --shadow-lg: 0 2px 4px rgba(0,0,0,0.08), 0 24px 48px -16px rgba(0,0,0,0.18);

  /* ── Focus ring (single spec used everywhere) */
  --focus-ring: 0 0 0 3px color-mix(in srgb, var(--color-focus-ring) 40%, transparent);
}
```

Rules:

1. Components never reference primitives. They reference semantic tokens. Change the primitive, the whole site updates.
2. Radius picks are fixed per component family. A standard button is `--radius-md`. Every standard button in the site is `--radius-md`. Do not vary within a variant.
3. Heights map to `--height-sm`, `--height-md`, `--height-lg`. Every button of size `md` is exactly 44px tall.
4. Spacing only uses the scale. No arbitrary values like `padding: 13px`.

### 6.2 Button variants (define once, use everywhere)

Five variants cover 95% of agency site needs. Define all five in a single CSS file or component. Every button in the site maps to one of these.

| Variant | Purpose | Background | Text | Border | Hover |
|---|---|---|---|---|---|
| `primary` | Main CTA, one per viewport max | `var(--color-accent)` | `var(--color-text-on-inverse)` | none | `--color-accent-hover` |
| `secondary` | Supporting CTA next to primary | transparent | `var(--color-text-primary)` | 1.5px `var(--color-border-strong)` | fill with 8% `var(--color-text-primary)` |
| `ghost` | Tertiary, inline actions | transparent | `var(--color-text-primary)` | none | background 8% `var(--color-text-primary)` |
| `inverse` | On dark backgrounds | `var(--color-neutral-0)` | `var(--color-neutral-900)` | none | 90% opacity |
| `link` | Text style, flows inline | transparent | `var(--color-accent)` | underline offset 4px | underline thickness increases |

Every button variant, regardless of where it sits, obeys:

1. **Height:** one of `--height-sm`, `--height-md`, `--height-lg`. Every `primary` button on the site with size `md` is exactly 44px. No exceptions.
2. **Radius:** `--radius-md` by default for rectangular buttons, `--radius-pill` for pill style. Pick one language per project. If the brand uses pills, every button is a pill. Do not mix rectangles and pills in the same site unless you can articulate why.
3. **Horizontal padding:** `--space-5` (24px) for `md`, `--space-4` (16px) for `sm`, `--space-6` (32px) for `lg`. Consistent.
4. **Focus ring:** always `var(--focus-ring)`. Never custom per button. Same ring everywhere.
5. **Transition:** `all var(--duration-fast) var(--ease-standard)` for hover states. Never longer than 200ms on a button, that feels slow.
6. **Disabled state:** 40% opacity, `cursor: not-allowed`, no hover changes. `aria-disabled="true"` if the button is truly disabled, not just visually greyed out.

### 6.3 Card, container, and surface consistency

Every card in a given tier has the same radius. The tiers are:

- **Content cards** (case studies, blog cards, team members): `--radius-lg`.
- **Input containers** (forms, search bars, small tiles): `--radius-sm`.
- **Feature cards** (pricing tiers, service highlights, hero sub panels): `--radius-xl`.
- **Nested elements inside a card** (avatars, chips, tags inside a content card): `--radius-sm` or `--radius-xs`, and always smaller than the parent's radius (concentricity rule from iOS Liquid Glass).

Rule: no card on the site uses a one off radius. If a new pattern needs a new tier, add it to this list first, then use it.

### 6.4 Inputs and form controls

All text inputs share:

1. Height: `--height-md` (44px).
2. Radius: `--radius-sm` (8px) or `--radius-md` (12px), picked once per project.
3. Border: 1.5px `var(--color-border)`, hover state `var(--color-border-strong)`, focus state `2px var(--color-accent)` plus `var(--focus-ring)`.
4. Padding: horizontal `--space-4` (16px), no vertical padding (height handles it).
5. Label: always present (`<label>`), never placeholder as label. Placeholder is hint text, not label text.
6. Error state: border in a warm accent (not red by default, use the brand's warning token), plus a visible message in `role="alert"`.

Checkboxes and radios share size `20px`, radius `--radius-xs` for checkbox, full circle for radio. Toggles share height `--height-sm` (36px wide).

### 6.5 Implementation check

Before any section is marked complete:

1. Inspect computed styles via Chrome DevTools MCP. Every button in view should have identical `height`, `border-radius`, and `padding-inline`. Grep the DOM snapshot for inconsistencies.
2. Diff the CSS tokens against this section. Every component that declares its own radius or height outside the token system is a violation.
3. If the design calls for something outside the token system, add a new token first, document it, then use it. Never inline a one off value.

---

## 7. Accessibility

Accessibility is a craft constraint, not a compliance afterthought. Lighthouse Accessibility 95 or higher before handover. The following are minimum, not goals.

### 7.1 Semantics

1. One `<h1>` per page. Heading hierarchy in order, no skipping levels.
2. Landmarks: `<main>`, `<nav>`, `<aside>`, `<footer>`. Do not use divs for these.
3. `<button>` for actions, `<a href>` for navigation. Never `<div onClick>`.
4. Lists are `<ul>` or `<ol>`, not divs.

### 7.2 ARIA labels and descriptions

1. Every icon only button gets `aria-label="action description"`. Example: `<button aria-label="Close modal">×</button>`.
2. Every input has a visible `<label for="id">` or, if visually hidden, a `sr-only` label. Placeholder text is not a label.
3. Decorative icons get `aria-hidden="true"` so screen readers skip them.
4. State changes announced: add `aria-live="polite"` to regions that update (cart count, form validation summary, toast notifications).
5. Interactive elements in a card: wrap the whole card in a single `<a>` when possible, not a nested button plus link mess. If multiple actions exist, the card needs a `role="group"` and each action needs its own label.

### 7.3 Tooltips (specific rule, often done wrong)

Tooltips that only appear on hover are inaccessible to keyboard and touch users. Do one of:

1. **Preferred:** use visible supporting text instead of a tooltip. Most tooltips are a design failure.
2. If a tooltip is truly needed (icon only action where the label would crowd the UI), the trigger element must have both `aria-describedby` pointing to the tooltip's `id` and a plain `aria-label` so a touch user gets the same information. The tooltip content sits in a `role="tooltip"` element. It must appear on hover, on keyboard focus, and on tap for mobile. It must dismiss on Escape. It must never use `title` attribute as the only source (browser default tooltips are broken on mobile and ignore styling).
3. Use a headless library that already handles this: Radix UI's Tooltip (for React), Melt UI's Tooltip (for Svelte), or Bits UI's Tooltip.

### 7.4 Focus states

1. Every interactive element has a visible focus ring. Never `outline: none` without a replacement.
2. Use `:focus-visible` to show the ring only for keyboard users, not mouse clicks.
3. The ring spec is `var(--focus-ring)` (§6.1). Same ring across every component.
4. Tab order follows visual order. Modals trap focus inside while open and return focus to the trigger on close.

### 7.5 Motion and colour

1. Wrap decorative animations in `@media (prefers-reduced-motion: reduce)` or use `useReducedMotion()` and short circuit. Essential animations (a scroll bar updating) can stay, decorative ones (parallax, scroll scrubbed reveals) disable or simplify.
2. Contrast: 4.5:1 for body text, 3:1 for large text (24px or 18px bold). Verify with WebAIM or axe DevTools, not by eye.
3. Never convey information with colour alone. Error states need an icon or text, not just red.

### 7.6 Keyboard

1. Every interactive path is reachable by Tab.
2. Escape closes modals, overlays, and dropdowns.
3. Arrow keys navigate within composite widgets (menus, tabs, carousels).
4. Enter and Space activate buttons. Enter alone activates links.
5. Run a manual keyboard pass before handover. Tab from the top of the page to the footer, then back. Note anything you cannot reach or cannot exit.

### 7.7 Forms

1. Labels are visible, tied to inputs with `for` or wrapping.
2. Error messages sit in a `role="alert"` container so they are announced.
3. Required fields are marked both visually and with `aria-required="true"`.
4. Form submit buttons are disabled (with `aria-disabled="true"`) while submitting, with a spinner announced via `aria-live`.
5. `autocomplete` attributes on personal data fields (`autocomplete="email"`, `autocomplete="given-name"`, etc.).

---

## 8. Mobile Composition (designed, not adapted)

Mobile is designed before desktop. The mobile plan goes in the `design/workflow.md` Phase 0 brief, not discovered during the build.

### 8.1 Layout

1. Single column by default. Multi column layouts earn their columns. If you cannot justify why two columns helps, collapse to one.
2. The hero fills no more than 90vh on mobile, so the scroll cue is visible. Full screen heroes trap users.
3. Section padding on mobile: `--space-7` (48px) vertical, `--space-4` (16px) horizontal. Not smaller.
4. Images go full bleed or respect the horizontal padding, no in between. Do not pad images to 70% of screen width.

### 8.2 Typography on mobile

1. Minimum body size 16px (`--text-base`). Below that, iOS Safari auto zooms on focus of inputs.
2. Display type scales down more than body. A 96px hero headline on desktop drops to 40 to 48px on mobile. Body text drops from 18px to 16px.
3. Line length is naturally shorter on mobile, do not fight it with narrower containers. Fight it with shorter copy.

### 8.3 Tap targets and ergonomics

1. Every tap target is at least 44 by 44 CSS pixels (iOS HIG). Icon only buttons still get a 44x44 hit area via padding, even if the icon is 24px.
2. Primary CTA sits in the thumb zone: bottom half of the screen, not the top corners. For a sticky bottom CTA, reserve space and test with and without it.
3. Gestures are discoverable. If swipe or drag is required, show a visible hint (arrow, dot indicator, label).
4. Hover states have tap equivalents. Tooltips, custom cursors, and hover only interactions must have a tap path.

### 8.4 Motion on mobile

1. Scroll scrubbed animations are expensive on mobile. Verify 45fps minimum on a mid range Android (throttled CPU in Chrome DevTools MCP, 4x slowdown, Slow 4G).
2. Parallax layers: two maximum on mobile. Four layer parallax janks on anything below flagship.
3. Drop 3D scenes on mobile if they cost more than 30% of perceived performance. A static fallback image or simpler shader is acceptable. Ask Nicolas before cutting, do not silently omit.

### 8.5 Mobile verification gate

Before any section is marked complete:

1. Screenshot at 390 by 844 via Chrome DevTools MCP.
2. Scroll through the full section via `performance_start_trace` while scrolling, check frame rate in the report.
3. Confirm every tap target is 44x44 or larger. Measure via DOM snapshot computed styles.
4. Confirm every interaction works on touch, not just mouse hover.

---

## 9. The Craft Checklist (run before every handover)

No system fonts. Display plus body pairing chosen from the approved list. Colour palette 70 / 20 / 10, not evenly distributed. Accent appears once per viewport max. Signature moment present above the fold and actually memorable. Hero not static (WebGL, scroll scrubbed, physics, or original AI generated imagery). At least one grid break per page. SplitText (or equivalent) reveal on hero headline. Lenis smooth scroll synced with GSAP ticker. Scroll progress bar OR animated counter OR marquee, at least one "small but impactful" detail. Custom shadows, not default Material. Subtle background texture (grain, noise, or gradient mesh), not flat colour. `prefers-reduced-motion` respected on every animation. Focus states designed, not disabled. Lighthouse: Performance 90 or higher, Accessibility 95 or higher, Best Practices 95 or higher, SEO 100. 60fps verified on desktop via Chrome DevTools MCP performance trace. 45fps verified on mobile via throttled CPU (4x) and Slow 4G. OG image, Twitter card, favicon, robots.txt, sitemap, schema.org JSON LD, `llms.txt` all present. 404 page designed, not default. Every button in a given variant has the same height and radius (verify via computed style diff). Every card in a given tier has the same radius. Every interactive element reachable by keyboard. Every icon only button has `aria-label`. No tooltips that only work on hover. Mobile verified at 390 by 844, every tap target 44x44 or larger. No em dashes in any file or any copy on the site (grep to confirm).

If any of these is not done, the site is not ready.
