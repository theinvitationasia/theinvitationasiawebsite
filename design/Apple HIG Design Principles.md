# Apple Human Interface Guidelines — Design Principles Reference

## Core Design Themes

### Clarity
Every element in the interface should be immediately understandable. Text must be legible at all sizes, icons should be precise and recognizable, and the visual hierarchy should make the most important elements obvious at a glance.

### Deference
The UI should step back and let user content take center stage. Controls support rather than compete with content. Translucent and subtle UI elements help content shine without distraction.

### Depth
Visual layers, realistic motion, and translucency convey hierarchy and spatial relationships. Users should understand where they are, how they got there, and what lies beneath surfaces. Smooth transitions and logical layering create intuitive navigation.

### Consistency
Applications should leverage familiar patterns and system components so users can apply existing platform knowledge. Consistent behavior across the platform reduces cognitive load.

### Feedback
Provide clear, immediate responses to user actions so people always know the result of their interaction.

---

## Typography Guidelines

**Font Family:**
- **San Francisco (SF)** — Apple's system typeface, designed for screen legibility
- **SF Pro Text** — body text at 19pt or smaller
- **SF Pro Display** — display text at 20pt or larger
- **SF Mono** — monospaced text for code
- **New York** — serif alternative for editorial contexts

**Standard Text Styles:**

| Style       | Size | Weight    |
|-------------|------|-----------|
| Large Title | 34pt | Regular   |
| Title 1     | 28pt | Regular   |
| Title 2     | 22pt | Regular   |
| Title 3     | 20pt | Regular   |
| Headline    | 17pt | Semibold  |
| Body        | 17pt | Regular   |
| Callout     | 16pt | Regular   |
| Subhead     | 15pt | Regular   |
| Footnote    | 13pt | Regular   |
| Caption 1   | 12pt | Regular   |
| Caption 2   | 11pt | Regular   |

**Font Weights (9 levels, matching SF Symbols):**

| Weight     | CSS font-weight |
|------------|-----------------|
| Ultralight | 100             |
| Thin       | 200             |
| Light      | 300             |
| Regular    | 400             |
| Medium     | 500             |
| Semibold   | 600             |
| Bold       | 700             |
| Heavy      | 800             |
| Black      | 900             |

**Best Practices:**
- Minimum font size of 11pt
- Avoid mixing too many fonts; use one font family with a few styles and sizes
- Use font weight, size, and color to establish clear information hierarchy
- Left-aligned typography preferred in critical moments

---

## Color System — Exact Values

### System Tint Colors

| Color           | Light Mode                        | Dark Mode                          |
|-----------------|-----------------------------------|------------------------------------|
| **systemBlue**  | `#007AFF` / rgb(0, 122, 255)     | `#0A84FF` / rgb(10, 132, 255)     |
| **systemGreen** | `#34C759` / rgb(52, 199, 89)     | `#30D158` / rgb(48, 209, 88)      |
| **systemRed**   | `#FF3B30` / rgb(255, 59, 48)     | `#FF453A` / rgb(255, 69, 58)      |
| **systemOrange**| `#FF9500` / rgb(255, 149, 0)     | `#FF9F0A` / rgb(255, 159, 10)     |
| **systemYellow**| `#FFCC00` / rgb(255, 204, 0)     | `#FFD60A` / rgb(255, 214, 10)     |
| **systemPurple**| `#AF52DE` / rgb(175, 82, 222)    | `#BF5AF2` / rgb(191, 90, 242)     |
| **systemPink**  | `#FF2D55` / rgb(255, 45, 85)     | `#FF375F` / rgb(255, 55, 95)      |
| **systemTeal**  | `#5AC8FA` / rgb(90, 200, 250)    | `#64D2FF` / rgb(100, 210, 255)    |
| **systemIndigo**| `#5856D6` / rgb(88, 86, 214)     | `#5E5CE6` / rgb(94, 92, 230)      |

### System Gray Colors

| Color           | Light Mode                         | Dark Mode                          |
|-----------------|------------------------------------|------------------------------------|
| **systemGray**  | `#8E8E93` / rgb(142, 142, 147)    | `#8E8E93` / rgb(142, 142, 147)    |
| **systemGray2** | `#AEAEB2` / rgb(174, 174, 178)    | `#636366` / rgb(99, 99, 102)      |
| **systemGray3** | `#C7C7CC` / rgb(199, 199, 204)    | `#48484A` / rgb(72, 72, 74)       |
| **systemGray4** | `#D1D1D6` / rgb(209, 209, 214)    | `#3A3A3C` / rgb(58, 58, 60)       |
| **systemGray5** | `#E5E5EA` / rgb(229, 229, 234)    | `#2C2C2E` / rgb(44, 44, 46)       |
| **systemGray6** | `#F2F2F7` / rgb(242, 242, 247)    | `#1C1C1E` / rgb(28, 28, 30)       |

### Label Colors

| Color               | Light Mode                          | Dark Mode                             |
|---------------------|-------------------------------------|---------------------------------------|
| **label**           | `#000000` / rgba(0, 0, 0, 1.0)     | `#FFFFFF` / rgba(255, 255, 255, 1.0)  |
| **secondaryLabel**  | rgba(60, 60, 67, 0.6)              | rgba(235, 235, 245, 0.6)             |
| **tertiaryLabel**   | rgba(60, 60, 67, 0.3)              | rgba(235, 235, 245, 0.3)             |
| **quaternaryLabel** | rgba(60, 60, 67, 0.18)             | rgba(235, 235, 245, 0.18)            |
| **placeholderText** | rgba(60, 60, 67, 0.3)              | rgba(235, 235, 245, 0.3)             |
| **link**            | `#007AFF` / rgb(0, 122, 255)       | `#0984FF` / rgb(9, 132, 255)         |

### Fill Colors

| Color                    | Light Mode                  | Dark Mode                   |
|--------------------------|-----------------------------|-----------------------------|
| **systemFill**           | rgba(120, 120, 128, 0.20)  | rgba(120, 120, 128, 0.36)  |
| **secondarySystemFill**  | rgba(120, 120, 128, 0.16)  | rgba(120, 120, 128, 0.32)  |
| **tertiarySystemFill**   | rgba(118, 118, 128, 0.12)  | rgba(118, 118, 128, 0.24)  |
| **quaternarySystemFill** | rgba(116, 116, 128, 0.08)  | rgba(118, 118, 128, 0.18)  |

### Separator Colors

| Color               | Light Mode                    | Dark Mode                   |
|---------------------|-------------------------------|-----------------------------|
| **separator**       | rgba(60, 60, 67, 0.29)       | rgba(84, 84, 88, 0.6)      |
| **opaqueSeparator** | `#C6C6C8` / rgb(198, 198, 200) | `#38383A` / rgb(56, 56, 58) |

### Background Colors (Flat)

| Color                          | Light Mode                         | Dark Mode                          |
|--------------------------------|------------------------------------|------------------------------------|
| **systemBackground**           | `#FFFFFF` / rgb(255, 255, 255)     | `#000000` / rgb(0, 0, 0)          |
| **secondarySystemBackground**  | `#F2F2F7` / rgb(242, 242, 247)     | `#1C1C1E` / rgb(28, 28, 30)       |
| **tertiarySystemBackground**   | `#FFFFFF` / rgb(255, 255, 255)     | `#2C2C2E` / rgb(44, 44, 46)       |

### Background Colors (Grouped)

| Color                                  | Light Mode                         | Dark Mode                          |
|----------------------------------------|------------------------------------|------------------------------------|
| **systemGroupedBackground**            | `#F2F2F7` / rgb(242, 242, 247)     | `#000000` / rgb(0, 0, 0)          |
| **secondarySystemGroupedBackground**   | `#FFFFFF` / rgb(255, 255, 255)     | `#1C1C1E` / rgb(28, 28, 30)       |
| **tertiarySystemGroupedBackground**    | `#F2F2F7` / rgb(242, 242, 247)     | `#2C2C2E` / rgb(44, 44, 46)       |

### Color Usage Principles
- Use a **limited color palette** — no more than 3–4 primary colors
- Avoid overly bright or saturated colors
- Use color to indicate status (green = success, red = error)
- **4.5:1** contrast ratio minimum for normal text
- **3:1** minimum for large text
- **Never convey information through color alone** — always provide alternative indicators
- Support both Light and Dark mode

---

## Spacing System — 8pt Grid

Apple uses an **8pt grid** as the foundational spacing unit.

| Token | Value | Usage                                        |
|-------|-------|----------------------------------------------|
| 4pt   | 4px   | Half-unit — fine adjustments, icon-to-label gaps |
| 8pt   | 8px   | Base unit                                    |
| 12pt  | 12px  | 1.5× base — compact spacing                 |
| 16pt  | 16px  | 2× base — standard padding, screen edge margins (compact) |
| 20pt  | 20px  | Screen edge margin (regular)                 |
| 24pt  | 24px  | 3× base — section internal spacing           |
| 32pt  | 32px  | 4× base — section-to-section spacing          |
| 40pt  | 40px  | 5× base                                      |
| 48pt  | 48px  | 6× base — large section gaps                  |

**Component-Specific Spacing:**
- Screen edge insets: **16pt** (compact) / **20pt** (regular)
- Card internal padding: **16pt** all sides
- Button row gap: **8pt**
- Between form fields: **16pt**
- Section spacing: **32pt**
- Navigation bar height: **44pt**
- Tab bar height: **49pt** (phone) / **50pt** (tablet)
- Minimum tap target: **44 × 44pt**

---

## Layout and Responsive Breakpoints

**Touch Targets:**
- Minimum **44×44 points** for all interactive elements

**Responsive Breakpoints (from Apple's own CSS):**

| Context              | Content Width | Vertical Margins        |
|----------------------|---------------|-------------------------|
| Desktop (>1068px)    | 980px fixed   | 92px top / 140px bottom |
| Tablet (735–1068px)  | 692px fixed   | 90px top / 120px bottom |
| Mobile (<735px)      | 87.5% fluid   | 45px top / 60px bottom  |

**Navigation:**
- 3–5 tabs maximum for top-level navigation
- Clear hierarchical drill-down
- Center content horizontally with consistent margins

---

## Corner Radius Values

Apple uses **continuous corners** (squircle/superellipse), not circular arcs.

**UI Component Corner Radii:**

| Component                    | Corner Radius |
|------------------------------|---------------|
| Small rounded buttons        | 6pt           |
| Standard buttons (filled)    | 8–10pt        |
| Pill / capsule buttons       | height / 2    |
| Text fields                  | 6pt           |
| Cards / grouped table cells  | 10pt          |
| Search bars                  | 10pt          |
| Modal sheets                 | 10pt          |
| Large cards / popovers       | 13–20pt       |
| Action sheets                | 13pt          |
| Alerts                       | 14pt          |
| Notifications                | 20–25pt       |

---

## Shadow Values

Shadows are used sparingly. Apple does not publish a formal elevation scale.

| Level      | Offset (x, y) | Blur     | Color/Opacity            | Use Case                    |
|------------|----------------|----------|--------------------------|-----------------------------|
| Subtle     | (0, 1)         | 3pt      | rgba(0, 0, 0, 0.12)     | Cards, slight lift          |
| Medium     | (0, 2–4)       | 8–10pt   | rgba(0, 0, 0, 0.15–0.20)| Popovers, floating elements |
| Prominent  | (0, 8)         | 24–32pt  | rgba(0, 0, 0, 0.20–0.25)| Modals, sheets              |
| Deep       | (0, 16)        | 48pt     | rgba(0, 0, 0, 0.30)     | Drag-and-drop items         |

**Default system shadow:** color `rgba(0, 0, 0, 0.33)`, offset (0, -3), blur 8pt.

**Note:** Apple's `shadowRadius` (Core Animation) = CSS `blur-radius / 2`.

---

## Animation and Motion — Exact Values

### Default Durations

| Context               | Duration |
|-----------------------|----------|
| Default animation     | 350ms    |
| UIView.animate        | 250ms    |
| Keyboard show/hide    | 250ms    |
| Navigation push/pop   | 350ms    |
| Modal present/dismiss | 350ms    |
| Tab switch            | 200ms    |

### Easing Curves (Cubic Bezier)

| Curve                  | cubic-bezier               | CSS Equivalent |
|------------------------|----------------------------|----------------|
| **linear**             | (0, 0, 1, 1)              | `linear`       |
| **easeIn**             | (0.42, 0, 1, 1)           | `ease-in`      |
| **easeOut**            | (0, 0, 0.58, 1)           | `ease-out`     |
| **easeInOut**          | (0.42, 0, 0.58, 1)        | `ease-in-out`  |
| **Apple default**      | (0.25, 0.1, 0.25, 1.0)    | `ease`         |

### Spring Animation Parameters

| Type              | Response | Damping Fraction | Notes                    |
|-------------------|----------|------------------|--------------------------|
| Default spring    | 0.55     | 1.0              | No bounce                |
| Bouncy spring     | 0.5      | 0.7              | Visible overshoot        |
| Snappy spring     | 0.35     | 0.85             | Quick, slight bounce     |
| Interactive spring| 0.15     | 0.86             | Immediate response       |

### Duration Scale

| Category       | Duration |
|----------------|----------|
| Micro/fast     | 100ms    |
| Micro/regular  | 200ms    |
| Micro/slow     | 300ms    |
| Macro/fast     | 400ms    |
| Macro/regular  | 500ms    |
| Macro/slow     | 600ms    |

### Motion Principles
- Motion should convey status, provide feedback, instruct users, and enrich the visual experience
- **Never animate for the sake of animation**
- Prefer quick, precise animations that feel lightweight
- Always respect `prefers-reduced-motion` — replace with dissolve/fade/color shift
- Avoid automatic animation playback that could cause discomfort

---

## Opacity Values

| State / Purpose              | Opacity |
|------------------------------|---------|
| **Disabled controls**        | 0.3–0.4 (typically 0.3) |
| **Pressed/highlighted state**| 0.7–0.8 |
| **Secondary label text**     | 0.6     |
| **Tertiary label text**      | 0.3     |
| **Quaternary label text**    | 0.18    |
| **Separator** (light)        | 0.29    |
| **Separator** (dark)         | 0.6     |
| **systemFill** (light)       | 0.20    |
| **systemFill** (dark)        | 0.36    |
| **secondarySystemFill** (light) | 0.16 |
| **secondarySystemFill** (dark)  | 0.32 |
| **tertiarySystemFill** (light)  | 0.12 |
| **tertiarySystemFill** (dark)   | 0.24 |
| **quaternarySystemFill** (light)| 0.08 |
| **quaternarySystemFill** (dark) | 0.18 |
| **Modal overlay / dimming**  | 0.4 (black at 40%) |

---

## Accessibility

- Every interactive element requires a meaningful accessibility label
- Implement flexible layouts that accommodate all text sizes
- Verify contrast ratios meet minimum thresholds
- Never rely on color alone for critical information
- All functionality must be accessible via multiple input methods (touch, keyboard, etc.)
- **Design for the broadest possible audience from the start**

---

## Liquid Glass (WWDC 2025 — Latest)

Apple's most significant visual redesign since iOS 7.

### Overview
- A translucent material that reflects and refracts its surroundings, simulating real-world glass
- UI components float above content as a distinct layer, creating spatial relationships
- Elements dynamically react to motion, content, and user input with specular highlights

### Three Shape Types
1. **Fixed Shapes** — constant corner radius regardless of container size
2. **Capsules** — radius equals half container height; primary choice for touch interfaces
3. **Concentric Shapes** — radius calculated by subtracting padding from parent

### Key Parameters

| Property              | Value                                |
|-----------------------|--------------------------------------|
| Backdrop blur         | 2px (minimal) to 25px (heavy); **20px default** |
| Saturation boost      | 150%–200%; **180% typical**          |
| Background opacity    | 0.05–0.25; **0.15 standard**         |
| Border opacity        | 0.2–0.8; **0.3 subtle**              |
| Inner highlight opacity | 0.1–0.6                            |
| Outer shadow          | `0 8px 32px rgba(31, 38, 135, 0.2)` |
| Inset shadow          | `inset 0 4px 20px rgba(255, 255, 255, 0.3)` |
| Transition easing     | `cubic-bezier(0.4, 0, 0.2, 1)` — 300ms |

### CSS Implementation — Light Mode

```css
.liquid-glass {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 20px;
  box-shadow:
    0 8px 32px rgba(31, 38, 135, 0.2),
    inset 0 4px 20px rgba(255, 255, 255, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Inner shine / highlight layer */
.liquid-glass::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(1px);
  opacity: 0.6;
  filter: blur(1px) brightness(115%);
  border-radius: inherit;
  box-shadow:
    inset -10px -8px 0px -11px rgba(255, 255, 255, 1),
    inset 0px -9px 0px -8px rgba(255, 255, 255, 1);
  pointer-events: none;
}
```

### CSS Implementation — Dark Mode

```css
.liquid-glass-dark {
  background: rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Three-Layer Architecture
1. **Main element** — borders, base background tint, border-radius
2. **::before pseudo-element** — inner shadows, color tinting
3. **::after pseudo-element** — backdrop blur/distortion effects, highlight shine

### Design Impact
- Eliminate unnecessary backgrounds and borders
- Immersive, borderless experiences
- A single component anatomy works cross-platform

---

## Key Takeaways for Web Design

1. **Content first** — minimize chrome, let content breathe with generous whitespace
2. **Clear hierarchy** — use size, weight, and spacing (not just color) to establish importance
3. **Consistency** — repeat patterns so users learn quickly
4. **Purposeful animation** — animate to inform, not to decorate; respect `prefers-reduced-motion`
5. **Accessible by default** — WCAG contrast, keyboard nav, semantic HTML, alt text
6. **Responsive and fluid** — design for all viewport sizes with 8pt grid spacing
7. **Limited color palette** — 3–4 primary colors with semantic meanings
8. **Legible typography** — minimum ~11px body text, clear type scale
9. **Continuous corners** — use squircle/superellipse, not circular arcs
10. **Liquid Glass effects** — translucent, layered, borderless UI where appropriate

---

*Sources: Apple Human Interface Guidelines (developer.apple.com), WWDC 2025 Liquid Glass Design System, Apple Developer Documentation*
