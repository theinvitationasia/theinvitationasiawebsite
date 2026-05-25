# Landing Page & UI Design System — Reusable Prompt

> Copy this entire document into a new Claude conversation along with your project files. Fill in the `[PROJECT BRIEF]` section at the bottom for each new project.

---

## Part 1: Design Principles

### Core Philosophy
Every element serves the user. If it doesn't help the user accomplish their goal, remove it. The design should feel like it was made by someone who actually uses the product.

### Visual Hierarchy Rules
1. **One focal point per viewport** — The user's eye should land on exactly one thing
2. **Information density decreases with importance** — Hero is spacious, dashboards are compact
3. **Color signals meaning** — Accent color = primary action, Green = success/positive, Red = danger/negative, Gray = secondary
4. **Typography creates hierarchy without decoration** — Size and weight do the work, not underlines or boxes

### Dark Theme Principles (Premium Fintech Grade)
- **Background layers**: True black base (#000), secondary (#1C1C1E), tertiary (#2C2C2E) — Apple dark mode values
- **Text layers**: Primary (white), Secondary (60% opacity), Tertiary (30% opacity), Quaternary (18% opacity)
- **Glass morphism**: Cards float above background with `backdrop-filter: blur(20px)`, translucent backgrounds (4-5% white), subtle inset top highlight, soft shadow beneath
- **Depth through light**: Subtle gradient spotlights, floating blurred color orbs, animated background grid
- **Accent colors**: Use Apple's system tint palette (systemBlue #0A84FF, systemGreen #30D158, systemRed #FF453A, systemOrange #FF9F0A, etc.) — they're designed for dark backgrounds

### Spacing & Layout
- **8pt grid** — All spacing is multiples of 8px (8, 16, 24, 32, 48)
- **Max content width**: 1280px (max-w-5xl or max-w-7xl)
- **Card padding**: 24px (p-6)
- **Section gaps**: 32px between major sections
- **Card gaps**: 16-24px in grids
- **Border radius**: 16px for cards, 10-12px for buttons, 20px for large containers, full for pills

### Animation & Motion
- **Default easing**: `cubic-bezier(0.25, 0.1, 0.25, 1.0)` (Apple default)
- **Default duration**: 250ms for interactions, 500ms for fade-ins
- **Staggered fade-in**: Each sibling delays 50ms after the previous
- **Hover lift**: `translateY(-2px)` + increased shadow
- **Glow on primary buttons**: `box-shadow: 0 0 20px rgba(accent, 0.25)`, intensifies on hover
- **Background**: Animated CSS grid that pulses opacity, slow-drifting gradient orbs
- **Always respect**: `prefers-reduced-motion` — disable all animations

### Typography
- **Font**: `-apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif`
- **Font smoothing**: `-webkit-font-smoothing: antialiased`
- **Scale**: 11px (captions) → 13px (footnotes) → 15px (body) → 17px (subhead) → 20-22px (titles) → 28-34px (display)
- **Weight hierarchy**: Regular for body, Medium for labels, Semibold for headings, Bold/Extrabold for hero

---

## Part 2: Landing Page Architecture

### Structure (in order)

```
1. HERO
   - Badge (establishes audience)
   - H1 headline (value proposition — what changes for the user)
   - Subtitle (how it works in one sentence)
   - Primary CTA + Secondary CTA
   - Trust badges (privacy, no signup, key stats)

2. APP PREVIEW (CSS mockup of the real dashboard)
   - Shows the actual navigation pattern (tabs, sidebar, etc.)
   - Mock stat cards with realistic domain numbers
   - 2-3 chart mockups using the real color system
   - Must look like a screenshot but be pure CSS/SVG

3. HOW IT WORKS (3 steps)
   - Each step: icon → title → description → mini mockup
   - Mini mockups show the actual UI for that step
   - Steps should flow as a narrative: Input → Process → Output

4. VALUE PROPS (4 cards in 2x2 grid)
   - Icon in tinted circle + title + description
   - Each card lifts on hover
   - Speak to the user's pain points, not your features

5. FEATURE DEEP-DIVES (alternating left-right sections)
   - Left: badge + heading + description + bullet checklist
   - Right: mockup of that specific feature
   - Alternate sides for visual rhythm
   - Each mockup must match the real app UI exactly

6. CAPABILITY SHOWCASE (compact grid, 4 columns)
   - Icon + name + one-line description + tab/section badge
   - Shows breadth of features at a glance
   - ONLY include features that actually exist

7. WORKFLOW / CONTINUITY (if applicable)
   - Visual flow: Step A → connector → Step B → connector → Step C
   - Show file formats, data sizes, what's preserved

8. FINAL CTA
   - Repeated value prop
   - 3 stat cards (social proof / feature counts)
   - Primary CTA button

9. FOOTER
   - Minimal — brand, trust badges
```

### Layout Rules
- All sections use the same `max-width` container
- Grid items within a row MUST have equal height
- Mockup cards side-by-side MUST have consistent padding and radius
- Use loops/arrays for repetitive elements to ensure consistency
- Mobile: everything stacks to single column below 640px

---

## Part 3: CSS Mockup Construction

### How to Build App Mockups Without Screenshots

The landing page's mockups are **static CSS recreations** of your actual app screens. This is the key technique:

1. **Read every page and component of your real app**
2. **Extract the visual patterns**: card styles, color codes, spacing, layout grids
3. **Recreate them in static HTML/CSS** using the same design tokens
4. **Populate with realistic sample data** (not lorem ipsum — use domain numbers)
5. **Add subtle animation** (bars grow on load, fade-in on scroll)

### Mockup Recipes

**Bar Chart Mockup:**
```html
<div class="flex items-end gap-[3px] h-24">
  {#each [35, 60, 25, 80, 45] as h, i}
    <div class="flex-1 rounded-t"
         style="height:{h}%; background:rgba(accent,{0.35+h/200});
                animation:bar-grow 0.8s ease both;
                animation-delay:{i*0.03}s;">
    </div>
  {/each}
</div>
```

**Donut Chart Mockup (SVG):**
```html
<svg viewBox="0 0 36 36" class="w-24 h-24 -rotate-90">
  <circle cx="18" cy="18" r="14" fill="none"
          stroke="#FF9F0A" stroke-width="3.5"
          stroke-dasharray="30 70" stroke-dashoffset="0" />
  <circle cx="18" cy="18" r="14" fill="none"
          stroke="#0A84FF" stroke-width="3.5"
          stroke-dasharray="22 78" stroke-dashoffset="-30" />
  <!-- Add more segments, dashoffset = negative sum of previous dasharray values -->
</svg>
```

**Progress Bar Breakdown:**
```html
<div class="flex items-center gap-2 text-xs">
  <span class="w-2 h-2 rounded-full" style="background:{color}"></span>
  <span>Label</span>
  <div class="flex-1 h-1.5 rounded-full bg-[var(--fill-quaternary)] overflow-hidden">
    <div class="h-full rounded-full" style="width:{pct}%; background:{color}"></div>
  </div>
  <span class="font-mono">{pct}%</span>
</div>
```

**Line/Area Chart Mockup (SVG):**
```html
<svg viewBox="0 0 200 60" class="w-full h-14">
  <defs>
    <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="rgba(accent,0.3)" />
      <stop offset="100%" stop-color="rgba(accent,0)" />
    </linearGradient>
  </defs>
  <path d="M0,45 Q30,40 60,35 T120,25 T200,15" fill="none" stroke="accent" stroke-width="2" />
  <path d="M0,45 Q30,40 60,35 T120,25 T200,15 L200,60 L0,60 Z" fill="url(#fill)" />
</svg>
```

**Transaction Table Mockup:**
```html
{#each rows as row}
  <div class="flex items-center py-2.5 border-b border-[rgba(84,84,88,0.15)] text-xs">
    <span class="text-tertiary w-14">{row.date}</span>
    <span class="text-primary flex-1 font-medium">{row.merchant}</span>
    <span class="px-2 py-0.5 rounded-full text-[10px] font-medium"
          style="background:{row.color}18; color:{row.color};">
      {row.category}
    </span>
    <span class="font-mono text-secondary w-20 text-right">{row.amount}</span>
  </div>
{/each}
```

**Tab Bar Mockup:**
```html
<div class="flex gap-1">
  <span class="glass-pill glass-pill--active text-xs">Active Tab</span>
  <span class="glass-pill text-xs">Other Tab</span>
</div>
```

### Critical Rule
> Before creating any mockup, verify the feature exists in the codebase. Do NOT mock up features that don't exist. Every mockup is a promise to the user.

---

## Part 4: Backend / Data Architecture Decisions

### Design Goals
1. **Client-side only** — No server, no API, no accounts. Everything runs in the browser.
2. **Privacy by default** — Data never leaves the device. IndexedDB for persistence.
3. **Import/Export continuity** — JSON session files let users move data between devices.
4. **Smart defaults, full control** — Auto-categorize with 1,000+ merchant mappings, but let users override anything.
5. **Deduplication** — Upload the same file twice and nothing breaks. ID + content fingerprint matching.

### Architecture Pattern
```
CSV/XLSX file
  → Parser (bank-specific: Wise, Revolut, etc.)
  → Dedup (within-file, by merchant+amount+time proximity)
  → Merchant classifier (1,000+ keyword → category mappings)
  → Transaction store (Svelte writable store + IndexedDB)
  → Derived stores (filtered, grouped by day/week/month, aggregated)
  → Charts consume derived stores reactively
```

### Key Decisions and Why

| Decision | Why |
|----------|-----|
| Client-side only (no backend) | Privacy is the #1 concern for financial data. Also eliminates hosting costs and auth complexity. |
| IndexedDB via idb-keyval | Simple key-value persistence that survives page reloads. No localStorage size limits. |
| Bank-specific parsers | Each bank exports CSVs differently. A generic parser with column mapping handles unknown formats. |
| Content fingerprinting for dedup | Transaction IDs can differ across parses. Fingerprint (bank+timestamp+merchant+amount) catches true duplicates. |
| Keyword-based merchant mapping | Simple `string.includes()` matching is fast, easy to extend (just add to the map), and handles partial matches. |
| Derived stores (not computed in components) | Keeps components pure renderers. All data transformation happens in stores, shared across pages. |
| Session export as JSON | Portable, human-readable, can be version-controlled. Users own their data completely. |
| Svelte 5 runes ($state, $derived) | Reactive by default, minimal boilerplate, excellent performance for real-time chart updates. |
| Chart.js with canvas (not SVG library) | Handles 1,000+ data points without DOM bloat. Direct canvas rendering via a wrapper component. |
| Tabbed page layout | Nomads value their time. Tabs let them jump to what they need (Summary/Daily/Weekly/Monthly) without scrolling through 13 charts. |

### Store Architecture
```
transactions (writable) — raw source of truth
  ├── filtered (derived) — applies bank/category/date filters
  │   ├── expenses (derived) — excludes transfers
  │   │   ├── totalSpent, avgDaily, byCategory
  │   │   ├── dailyTotals, weeklyTotals, monthlyTotals
  │   │   └── topMerchants, rentVsLifestyle
  │   └── transactionCount
  ├── filters (writable) — banks, categories, date range
  ├── categoryOverrides (writable) — merchant → category overrides
  └── focusTransactions (writable) — per-upload analysis
      ├── focusExpenses, focusTotalSpent, focusByCategory
      ├── focusDailyTotals, focusWeeklyTotals, focusMonthlyTotals
      └── focusTopMerchants, focusRentVsLifestyle, focusMostCommon
```

---

## Part 5: Codebase Audit Prompt

> **Copy this prompt and run it in your project to generate the data you need for mockups.**

```
Read through my entire application and produce a structured report with:

1. PAGES: List every route/page. For each page, describe:
   - What UI components are visible (cards, charts, tables, forms, modals)
   - What data is displayed and in what format
   - What interactive elements exist (buttons, dropdowns, filters, tabs)
   - What the empty/loading state looks like

2. DESIGN TOKENS: Extract from CSS/config:
   - All color values (backgrounds, text, accents, category colors)
   - Spacing values (padding, gaps, margins)
   - Border radius values
   - Shadow values
   - Font sizes and weights used
   - Animation/transition values

3. DATA SHAPES: For each chart/visualization:
   - What type of chart (bar, line, donut, heatmap, table)
   - What data drives it (which store/prop)
   - What colors it uses
   - Sample data format with realistic values

4. NAVIGATION: How do users move between pages?
   - Nav structure (top bar, sidebar, tabs, bottom bar)
   - Active state styling
   - Conditional nav items

5. COMPONENT PATTERNS: Recurring UI patterns:
   - Card component (props, styling)
   - Button variants (primary, secondary, danger)
   - Form inputs (styling, focus states)
   - Badge/pill styles
   - Toast/notification patterns
   - Modal patterns

Format this as a reference document I can use to build CSS mockups
of the real app for a marketing landing page.
```

---

## Part 6: Project Brief (EDIT THIS FOR EACH PROJECT)

```
### What is this app?
[One paragraph describing what the app does and who it's for]

### Target audience
[Who are the users? What do they care about? What are their pain points?]

### Core value proposition
[One sentence: "We help [audience] do [thing] without [pain point]"]

### Tone
[Professional/playful/minimal/premium? What feeling should the page evoke?]

### Key features to showcase (in priority order)
1. [Feature name] — [Why it matters to the user]
2. [Feature name] — [Why it matters to the user]
3. [Feature name] — [Why it matters to the user]
4. [Feature name] — [Why it matters to the user]

### Sections I want on the landing page
1. [Section type] — [What it should communicate]
2. [Section type] — [What it should communicate]
3. [Section type] — [What it should communicate]
(Use the architecture from Part 2 as reference)

### Trust signals
- [e.g. "Privacy: no data leaves the browser"]
- [e.g. "Free / open source"]
- [e.g. "Used by X users"]

### CTAs
- Primary: [Text] → [Destination]
- Secondary: [Text] → [Destination]

### Design constraints
- [e.g. "Must be dark theme"]
- [e.g. "Must work on mobile"]
- [e.g. "No external images — CSS/SVG mockups only"]

### Existing design system
- [Link to or describe your app's current CSS/design tokens]
- [What framework? Tailwind, vanilla CSS, etc.]
- [What component library? None, custom, etc.]
```

---

## Part 7: Implementation Checklist

When starting a new project with this system:

- [ ] Fill in Part 6 (Project Brief) with your specifics
- [ ] Run the Codebase Audit Prompt (Part 5) to extract your app's visual language
- [ ] Set up design tokens in CSS (Part 1 principles) or reuse your app's existing tokens
- [ ] Build the landing page following the architecture (Part 2)
- [ ] For each mockup, refer to the recipes (Part 3) and your audit results
- [ ] Verify every mockup matches a real feature (the critical rule)
- [ ] Test on mobile (375px), tablet (768px), desktop (1280px)
- [ ] Verify `prefers-reduced-motion` disables animations
- [ ] Check that clicking the primary CTA leads to an app experience that visually matches the mockups
