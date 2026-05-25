# design/stack.md, The Technical Stack

This is the stack Sonder Digital defaults to in 2026. Every library listed is either the industry standard on Awwwards Site of the Day winners or has been battle tested against that bar. Versions are current as of April 2026. When a client has an existing stack, defer to it. Otherwise, these are the defaults.

No em dashes in any code, comments, copy, or commit messages. See `CLAUDE.md` Protocol 4.

---

## Framework

### Default: SvelteKit (Svelte 5) plus Vercel

Why: SvelteKit is Nicolas's primary framework (Studiio, Sonder Digital), compiles to zero runtime JS, has first class View Transitions support, and ships to Vercel with zero config. Svelte 5's runes make state management as ergonomic as React's hooks without the re-render overhead.

```bash
npx sv create my-client-site
# Choose: SvelteKit app, TypeScript, Prettier plus ESLint, Tailwind, Vitest
cd my-client-site && npm i
```

### Alternative 1: Next.js 15 (App Router) plus Vercel

When to use: client's dev team is React native, content is SEO critical and benefits from React Server Components, or the project uses Shopify or Stripe SDKs that are React first.

```bash
npx create-next-app@latest my-client-site --typescript --tailwind --app --turbopack
```

### Alternative 2: Astro 5 plus Vercel or Cloudflare Pages

When to use: marketing sites where 90% or more of the content is static, content heavy (blogs, docs), or the client needs the most extreme performance scores.

```bash
npm create astro@latest -- --template minimal --typescript strict
```

### Styling

**Tailwind CSS v4** is the default. New `@import "tailwindcss"` syntax and native CSS engine, much faster compiles, first class CSS variable support. Declare custom tokens in `@theme` in the main CSS file, not `tailwind.config.js`.

For editorial projects where Tailwind feels wrong, use vanilla CSS with `@layer` and CSS custom properties. Do not use CSS in JS unless the client's existing stack dictates it.

---

## Animation and Scroll

### Lenis (smooth scroll), 1.3.23 or later

```bash
npm i lenis
```

```javascript
// src/lib/lenis.ts
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll() {
  const lenis = new Lenis({
    autoRaf: true,
    autoToggle: true,
    anchors: true,
    allowNestedScroll: true,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  return lenis;
}
```

Used by GTA VI (Rockstar), Microsoft Design, Shopify Supply, and darkroom.engineering. Pair it with GSAP ScrollTrigger on every site.

### GSAP, 3.13 or later (100% free including all plugins since April 30, 2025)

```bash
npm i gsap
```

Webflow acquired GreenSock in October 2024 and open sourced the whole toolkit. Use freely on commercial work. Plugins we use constantly:

1. **ScrollTrigger.** Heart of scroll driven animation. `scrub: true` for scroll scrubbed timelines, `pin: true` for sticky reveal sections.
2. **SplitText** (rewritten for v3.13, 50% smaller). Hero headline reveals by char, word, or line.
3. **Flip.** Morph between layouts or states without layout thrash.
4. **MorphSVG.** Tween between SVG paths. Logo animations, icon transitions.
5. **Observer.** Unified pointer, wheel, touch event handling.

### Motion (formerly Framer Motion), 12.x

```bash
npm i motion
```

Important: the package is now `motion`, not `framer-motion`. Import path is `motion/react` for React, `motion` for vanilla JS, `motion-v` for Vue. Framer Motion became independent in late 2024.

Use Motion for React component level animation: layout transitions, gesture (`whileHover`, `whileTap`, `drag`), `AnimatePresence` for exit animations, `useScroll` for component level scroll effects. Leave scroll scrubbed page timelines to GSAP.

### View Transitions API

Native browser API, supported in Chrome 111 or later and Safari 18 or later. SvelteKit has `onNavigate` plus `document.startViewTransition`, Next.js has `next-view-transitions`. Use for page to page morphs, cheaper and smoother than any JS router transition library.

### Anime.js 3.x (lighter alternative)

When GSAP feels like overkill for a small animation load, Anime.js gives you 80% of what you need at 7kb.

---

## 3D, WebGL, WebGPU

### Three.js, r171 or later (WebGPU ready)

```bash
npm i three
```

As of 2026, **WebGPU is the standard**. Safari 26 shipped support in September 2025, joining Chrome and Edge. Three.js r171 or later supports WebGPU with automatic WebGL 2 fallback:

```javascript
import { WebGPURenderer } from 'three/webgpu';

const renderer = new WebGPURenderer();
await renderer.init(); // required, requests GPU adapter
```

For most agency projects, WebGPU delivers 40 to 60% better frame rates on complex scenes with no code changes.

### React Three Fiber plus Drei (for React stacks)

```bash
npm i three @react-three/fiber @react-three/drei @react-three/postprocessing
```

Still the go to for declarative 3D in React. Drei's `<Detailed />` for LOD, `<Environment />` for HDRI lighting, `<Float />` for subtle drift, and `<Html />` for layering DOM content over the canvas are the 20% you use 80% of the time.

### OGL (lightweight alternative)

```bash
npm i ogl
```

Used by agency sites that want Three.js level effects at a fraction of the bundle (10kb vs 150kb or more). Better for hero backgrounds and single effect sites where you do not need the full Three.js ecosystem.

### Shader Park

```bash
npm i shader-park-core
```

Write shaders in JavaScript instead of GLSL. Good for background blobs, morphing logos, generative effects.

### Spline

Design 3D scenes in a Figma like editor, export to a runtime viewer. Good for product visualisations and hero scenes that do not need real time physics.

---

## Typography and Text

### Fontsource

```bash
npm i @fontsource-variable/fraunces @fontsource-variable/instrument-sans
```

Self host all fonts, never `<link>` to fonts.googleapis.com on a production site (privacy, performance). Use variable fonts where available.

### SplitType (lightweight splitting if not using GSAP SplitText)

```bash
npm i split-type
```

Only on projects that reject GSAP for bundle reasons. GSAP's SplitText is better.

---

## Components and Registries

### shadcn/ui plus shadcn MCP (React, Next.js projects)

```bash
npx shadcn@latest init
claude mcp add --transport http shadcn https://www.shadcn.io/api/mcp
```

Verify with `/mcp` in Claude Code. The MCP gives Claude Code live component source, no outdated prop hallucinations.

### 21st.dev Magic MCP (premium)

```bash
claude mcp add 21st-magic -- npx -y @21st-dev/magic@latest API_KEY=your_key
```

Use the `/ui` command: `/ui create a glass-morphic pricing card with a pulsing accent dot`.

### Bits UI, Melt UI, Skeleton (SvelteKit)

```bash
npm i bits-ui
```

Bits UI is the shadcn equivalent for Svelte. Headless, composable. Melt UI is the underlying primitive library. Skeleton is an opinionated design system on top.

---

## Claude Code Skills and Plugins (install these once, they work on every project)

This is where most of the leverage lives. Install these globally in Claude Code and you never think about them again. They ride along on every session.

### Install tier 1: mandatory for every Sonder Digital project

Run all of these in Claude Code once. Global install, persists across projects.

```bash
# Chrome DevTools MCP, so Claude Code can screenshot and Lighthouse its own work
/plugin marketplace add ChromeDevTools/chrome-devtools-mcp
/plugin install chrome-devtools-mcp

# Superpowers, the plan + brainstorm + execute workflow Nicolas wants
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace

# Anthropic's official marketplace (frontend-design, code-review, security-guidance)
/plugin marketplace add anthropics/claude-code
/plugin install frontend-design@anthropics-claude-code
/plugin install code-review@anthropics-claude-code
/plugin install security-guidance@anthropics-claude-code

# Anthropic's plugin directory (skill-creator, serena for semantic code analysis, etc.)
/plugin marketplace add anthropics/claude-plugins-official
/plugin install skill-creator@claude-plugins-official

# UI/UX Pro Max, 161 palettes, 67 styles, design system generation
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill

# wondelai's design bundle, contains refactoring-ui, ux-heuristics, hooked-ux,
# ios-hig-design, design-sprint, web-typography, top-design, and more
/plugin marketplace add wondelai/skills
/plugin install ux-design@wondelai-skills
/plugin install product-innovation@wondelai-skills

# shadcn MCP, for live component docs (React projects only, but safe to install globally)
claude mcp add --transport http shadcn https://www.shadcn.io/api/mcp

# Context7, live library docs for GSAP, Three.js, Motion, Svelte 5
claude mcp add context7 -- npx -y @upstash/context7-mcp@latest

# claude-seo (AgriciDaniel), the deepest SEO + GEO skill on the market
# 19 sub-skills, 12 subagents, Google API integrations (GSC, GA4, PageSpeed, CrUX, Indexing)
# Gives you /seo audit, /seo page, /seo schema, /seo sitemap generate, /seo geo
/plugin marketplace add AgriciDaniel/claude-seo
/plugin install claude-seo@AgriciDaniel-claude-seo

# Marketing skills (Corey Haines, Conversion Factory), 26+ skills across
# CRO, copywriting, cold email, analytics, paid ads, programmatic SEO
# Triggers on natural language ("write homepage copy", "audit my signup flow", etc.)
npx skillkit install coreyhaines31/marketingskills
```

Verify each one with `/plugin list` and `/mcp`. Restart Claude Code after installing. If `/plugin` is not recognised, update Claude Code to 2.0.13 or later.

### Install tier 2: recommended, decide per project

```bash
# claude-mem, persistent session memory (captures + compresses + injects context across sessions)
# Useful for long projects where context continuity matters, not essential for one-off landing pages
npx claude-mem install

# GSD (Get Shit Done), the TACHES spec-driven workflow
# Overlaps with Superpowers but more rigorous. Pick one.
npx get-shit-done-cc --claude --global

# 21st.dev Magic MCP, premium UI blocks (requires paid API key)
claude mcp add 21st-magic -- npx -y @21st-dev/magic@latest API_KEY=your_key

# Midjourney MCP via AceDataCloud (requires paid account)
claude mcp add midjourney --transport http https://midjourney.mcp.acedata.cloud/mcp -h "Authorization: Bearer YOUR_TOKEN"
```

### What each skill does (so Claude Code knows when to invoke)

1. **frontend-design** (Anthropic). Auto activates on any UI build task. Teaches Claude Code to avoid generic AI aesthetics. Pairs perfectly with this kit.
2. **code-review** (Anthropic). Automated PR review with multiple specialised agents (security, performance, readability, testing, error handling) and confidence scoring. Invoke with `/code-review` or it triggers automatically before commits. Supersedes the `/plan-ceo-review` mentioned in the brief (no such plugin exists as named, this is the equivalent).
3. **security-guidance** (Anthropic). Hook that warns about command injection, XSS, unsafe `eval`, unsanitised `dangerouslySetInnerHTML`, Python pickle risks, and `os.system` injection. Fires automatically on Write, Edit, MultiEdit. Zero config.
4. **superpowers** (obra). Forces brainstorm, plan, execute rhythm. `/brainstorm` to refine an idea, `/write-plan` to break into bite-sized tasks, `/execute-plan` to work each task with verification. Solves the "always plan before executing" rule structurally.
5. **ui-ux-pro-max** (nextlevelbuilder). Generates a full design system for a prompt like "luxury wellness dark serif". Use at Phase 0 of a new project to propose a starting palette and typography. Refine with Nicolas.
6. **refactoring-ui** (wondelai). The Tailwind team's book, encoded as a skill. Best for fixing existing UIs that look flat or amateur. Auto activates when improving an existing design.
7. **ux-heuristics** (wondelai). Nielsen's 10 heuristics. Invoke during review passes.
8. **hooked-ux** (wondelai). Nir Eyal's Hook model (trigger, action, variable reward, investment). Good for engagement features.
9. **ios-hig-design** (wondelai). Apple Human Interface Guidelines condensed. Useful even for web if the brand leans premium or Apple-adjacent.
10. **design-sprint** (wondelai). GV design sprint methodology. Good for early project scoping sessions.
11. **top-design** (wondelai). Encodes techniques from Locomotive, Studio Freight, AREA 17, Active Theory, Hello Monday, Dogstudio, Tonik, Instrument, Resn, the same agencies this kit draws from.
12. **web-typography** (wondelai). Typographic pairings, scales, and rhythm.
13. **skill-creator** (Anthropic). For when Nicolas wants to codify his own patterns into a reusable skill later.
14. **chrome-devtools-mcp** (Chrome team). Screenshots, Lighthouse, performance traces, console and network inspection. Non negotiable for the verification protocols in `workflow.md`.
15. **context7** (Upstash). Live library docs injected on demand. Kills outdated API hallucinations.
16. **shadcn MCP** (shadcn). Live component registry access. React projects only.
17. **claude-seo** (AgriciDaniel). Universal SEO skill with 19 sub-skills (technical SEO, on-page, E-E-A-T, schema, GEO and AEO for AI search, backlinks, local SEO, maps intelligence, programmatic SEO, image optimisation, sitemap architecture, SEO drift monitoring, e-commerce SEO, international SEO) and 12 subagents. Slash commands: `/seo audit` (full site), `/seo page` (single URL), `/seo schema` (schema markup review or generation), `/seo sitemap generate`, `/seo geo` (optimise for AI search engines), `/seo programmatic` (build pages at scale from data), `/seo competitor-pages` (build X vs Y pages), `/seo hreflang` (multi language). Integrates with Google APIs: PageSpeed Insights, CrUX, Search Console, URL Inspection, Indexing API, GA4. Four tier credential system so you get value even without API keys. Generates enterprise A4 PDF reports. Use at Phase 0 for content planning, Phase 5 for audit pass, and on an ongoing retainer after launch.
18. **marketingskills** (Corey Haines). 26 skills organised into seven pods. SEO and Discovery: `seo-audit`, `ai-seo` (AEO and GEO and LLMO), `programmatic-seo`, `site-architecture`, `competitor-alternatives`, `schema-markup`. CRO: `page-cro`, `signup-flow-cro`, `onboarding-cro`, `form-cro`, `popup-cro`, `paywall-upgrade-cro`. Content and Copy: `copywriting` (homepage, landing, pricing, feature, about, product), `copy-editing`, `cold-email` (B2B outreach and follow-ups), `email-sequence` (drip, welcome, nurture), `social-content`. Paid and Measurement: `paid-ads` (Google, Meta, LinkedIn), `ad-creative` (bulk variation generation), `ab-test`, `analytics-tracking`. Growth and Retention: `referral`, `free-tool`, `churn-prevent`. Sales and GTM: `revops`, `sales-enable`, `launch`, `customer-research` (ICP, JTBD, VOC, Reddit and G2 mining). Strategy: `mktg-ideas`, `mktg-psych`. All skills reference a shared `product-marketing-context` file so every piece of output is grounded in the same ICP, positioning, and tone. Trigger by natural language: "write homepage copy for my SaaS", "audit my signup flow", "write me a 5 email welcome sequence", "create a Cursor vs Claude Code comparison page".

### Not installed (and why)

1. **"plan-ceo-review"**. Not a real plugin. Use `/code-review` from the Anthropic marketplace, which does exactly this (multi agent review with confidence scoring).
2. **Smithery.ai**. 15 to 18 thousand skills and MCPs, useful as a search layer. Not installed by default because most of what we need is already in the tier 1 and 2 lists. Browse at `smithery.ai/skills` if looking for something specific, install via `smithery skill add namespace/skill-name` after `npm install -g @smithery/cli`.
3. **BehiSecc/awesome-claude-skills, travisvn/awesome-claude-skills, ComposioHQ/awesome-claude-skills**. These are curated directories, not installable collections. Good for browsing what exists.

---

## SEO, AEO, GEO Baseline

Every Sonder Digital site ships with:

1. Semantic HTML (one `<h1>` per page, proper heading hierarchy).
2. `schema.org` JSON LD for Organization, WebSite, and page-specific types (Article, Product, LocalBusiness, FAQPage).
3. OG tags: `og:title`, `og:description`, `og:image` (1200 by 630), `og:url`, `og:type`.
4. Twitter Card: `summary_large_image`.
5. Favicons: 32 by 32, 180 by 180 (apple-touch-icon), 512 by 512 (Android), SVG masked icon.
6. `robots.txt` explicitly permitting `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Googlebot`, `Bingbot`. Block `ChatGPT-User` only if the client wants to keep live search private.
7. `sitemap.xml` auto generated.
8. `llms.txt` at root, a plaintext summary of the site's content for LLM indexing. Format: site name, one-line description, key URLs with descriptions.

Reference: Ahrefs' LLMs.txt spec, Google Search Central's AI crawler documentation.

---

## Performance Budget (enforced via Lighthouse CI or Chrome DevTools MCP)

1. LCP (Largest Contentful Paint) under 2.5 seconds on mobile 4G.
2. CLS (Cumulative Layout Shift) under 0.05.
3. INP (Interaction to Next Paint) under 200ms.
4. JS bundle on first load under 200kb gzipped (excluding fonts).
5. Lighthouse scores: Performance 90 or higher, Accessibility 95 or higher, Best Practices 95 or higher, SEO 100.

If the signature moment needs more, discuss the trade off with Nicolas before shipping. Hero WebGL scenes can cost 300kb, acceptable if it is the one thing the client is paying for.

---

## What We Do Not Use (and why)

1. **Locomotive Scroll**. Lenis replaced it. Same team essentially, better API.
2. **ScrollMagic**. Long abandoned. GSAP ScrollTrigger is its modern successor.
3. **Swiper.js for hero carousels**. A hero carousel is usually a design failure. Build a custom one off if the client insists.
4. **AOS (Animate On Scroll)**. Generic, CSS class based, does not read as crafted. Use GSAP or Motion instead.
5. **Bootstrap, MUI, Chakra, Ant Design**. Fine for admin dashboards, but their aesthetic is instantly recognisable and the opposite of a high end home page.
6. **Tailwind UI (paid blocks)**. Not banned, but use sparingly. Clients often recognise the components from other sites.
7. **Stock photography**. Banned on hero sections. Allowed sparingly on supporting pages if genuinely the best fit. Always preferred: custom illustration, AI generated brand imagery, or real client photography.
