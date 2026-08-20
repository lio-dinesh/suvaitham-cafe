---
name: ui-ux-pro-max
description: >-
  Expert UI/UX design heuristics, design systems, WCAG accessibility (AAA), 8-point spatial systems,
  typographic scaling, micro-interactions, user journey mapping, and comprehensive usability checklists.
  Use when designing or reviewing digital user interfaces, evaluating UX flows, refining design tokens,
  or crafting intuitive user experiences.
---

# UI/UX Pro Max: Master Interface & Experience Engineering

This skill provides comprehensive instructions, frameworks, and checklists for crafting world-class user interfaces and user experiences.

---

## Core Pillars of UI/UX Mastery

```
┌─────────────────────────────────────────────────────────────┐
│                     UI/UX PRO MAX ENGINE                    │
├─────────────────┬───────────────────┬───────────────────────┤
│  1. HEURISTICS  │ 2. DESIGN TOKENS  │ 3. MICRO-INTERACTION  │
│  - Visibility   │ - 8pt Spacing Grid│ - State Feedback      │
│  - Error Buffer │ - Typographic Hie │ - Tactile Micro-moves │
│  - User Control │ - WCAG AAA Colors │ - Choreographed Motion│
└─────────────────┴───────────────────┴───────────────────────┘
```

---

## 1. The 10 Essential Usability Heuristics (Applied)

When building or reviewing any UI component or view, systematically apply these 10 rules:

1. **Visibility of System Status**:
   - Provide instantaneous visual feedback for all interactive states (`idle`, `hover`, `active`, `loading`, `disabled`, `success`, `error`).
   - Use skeleton loaders instead of blank spinners for content-heavy components.
2. **Match Between System and the Real World**:
   - Use language, icons, and metaphors familiar to the user (e.g., standard basket/cart, bookmark, folder icons).
3. **User Control and Freedom**:
   - Always provide a clear way out: "Cancel", "Undo", "Back", modal backdrop click-to-close, and `Escape` key listeners.
4. **Consistency and Standards**:
   - Stick to platform conventions. Primary action buttons on the right/bottom-right of modal footers, navigation on top or left drawer.
5. **Error Prevention**:
   - Disable submission if mandatory inputs are invalid, with helper tooltips explaining what is missing.
   - Use destructive action confirmation modals (with red accent and explicit text verification for high-risk actions).
6. **Recognition Rather than Recall**:
   - Minimize memory load. Keep labels visible; don't rely on placeholder text as input labels.
7. **Flexibility and Efficiency of Use**:
   - Support keyboard shortcuts (`Cmd/Ctrl+K` for search palette, `Tab` focus ring management).
8. **Aesthetic and Minimalist Design**:
   - Eliminate clutter. Every element must serve a purpose. Emphasize negative space (whitespace) to guide attention.
9. **Help Users Recognize, Diagnose, and Recover from Errors**:
   - Error messages must be human-readable, specific, and actionable: "Password must be at least 8 characters" instead of "Error Code 422".
10. **Help and Documentation**:
    - Provide contextual tooltips, empty state guidance with clear CTAs, and onboarding micro-tours.

---

## 2. Spatial System & Layout Rhythm (The 8-Point Grid)

Use an 8-point spatial system (`8px`, `16px`, `24px`, `32px`, `40px`, `48px`, `64px`, `80px`, `96px`):

```css
:root {
  --space-xxs: 4px;   /* Fine inline padding, border badges */
  --space-xs:  8px;   /* Tight element spacing, chips */
  --space-sm:  12px;  /* Compact card padding, icon gap */
  --space-md:  16px;  /* Standard component padding, list gap */
  --space-lg:  24px;  /* Section spacing, card interiors */
  --space-xl:  32px;  /* Section gap, grid spacing */
  --space-2xl: 48px;  /* Major page section dividers */
  --space-3xl: 64px;  /* Hero padding, container margins */
}
```

### Layout Grid Rules
- **Container Max-Widths**:
  - `sm`: 640px (Form containers, narrow reading)
  - `md`: 768px (Article body, settings panel)
  - `lg`: 1024px (Standard app dashboard)
  - `xl`: 1280px (Wide dashboard with sidebars)
  - `2xl`: 1440px (Ultra-wide desktop canvas)
- **Fluid Layout**: Use `clamp()` for responsive spacing and typography.

---

## 3. Typographic Hierarchy & Scale

Maintain a distinct visual contrast ratio between headings, subheadings, body text, and captions:

| Role | Font Size (Desktop) | Font Size (Mobile) | Line Height | Weight | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display / Hero** | `48px - 64px` | `32px - 40px` | `1.1` | 700 / 800 | `-0.025em` |
| **Heading 1 (H1)** | `36px - 40px` | `28px - 32px` | `1.2` | 700 | `-0.02em` |
| **Heading 2 (H2)** | `28px - 32px` | `24px` | `1.25` | 600 | `-0.015em` |
| **Heading 3 (H3)** | `20px - 24px` | `18px - 20px` | `1.3` | 600 | `-0.01em` |
| **Body Large** | `18px` | `16px` | `1.5` | 400 / 500 | `0` |
| **Body Regular** | `15px - 16px` | `14px - 15px` | `1.55` | 400 | `0` |
| **Body Small / Meta** | `13px - 14px` | `12px - 13px` | `1.4` | 500 | `+0.01em` |
| **Caption / Badge** | `11px - 12px` | `11px` | `1.3` | 600 / 700 | `+0.04em` (Uppercase) |

---

## 4. Color Science & Accessibility (WCAG AAA)

### Color Palette Architecture
```css
:root {
  /* Surface Tokens (Dark Mode First) */
  --bg-primary: #0a0d14;
  --bg-secondary: #121824;
  --bg-tertiary: #1b2333;
  --bg-elevated: rgba(27, 35, 51, 0.7);

  /* Border & Dividers */
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-prominent: rgba(255, 255, 255, 0.16);

  /* Typography Colors */
  --text-primary: #f8fafc;    /* High contrast > 12:1 against bg-primary */
  --text-secondary: #94a3b8;  /* Contrast > 4.5:1 against bg-primary */
  --text-muted: #64748b;      /* Helper text & icons */

  /* Primary Accent & States */
  --accent-primary: #6366f1;   /* Indigo 500 */
  --accent-hover: #4f46e5;     /* Indigo 600 */
  --accent-glow: rgba(99, 102, 241, 0.25);

  /* Semantic Feedback */
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
  --color-info: #06b6d4;
}
```

### Contrast & Accessibility Checklist
- [ ] Text contrast ratio meets **at least 4.5:1** for regular text and **3:1** for large text (Aim for **7:1** for WCAG AAA).
- [ ] Interactive elements have a visible, high-contrast `:focus-visible` outline (`2px solid var(--accent-primary)`).
- [ ] All icon-only buttons include `aria-label` attributes.
- [ ] Color is never the sole indicator of state (always pair red borders with an error icon and descriptive text).

---

## 5. Micro-Interactions & State Architecture

Every interactive component MUST implement the full state spectrum:

```
[IDLE] ──hover──> [HOVER] ──click──> [ACTIVE / PRESS] ──async──> [LOADING] ──done──> [SUCCESS / RECOVERY]
```

### CSS Micro-Interaction Template
```css
.btn-interactive {
  position: relative;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;
  user-select: none;
}

.btn-interactive:hover {
  transform: translateY(-1.5px);
  box-shadow: 0 8px 24px var(--accent-glow);
}

.btn-interactive:active {
  transform: translateY(0.5px) scale(0.98);
  box-shadow: 0 2px 8px var(--accent-glow);
}

.btn-interactive:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 3px;
}
```

---

## 6. Pre-Delivery UI/UX Audit Checklist

Before considering a UI/UX layout complete, verify:
- [ ] **Mobile Responsiveness**: Layout gracefully adapts across 375px (mobile), 768px (tablet), and 1280px+ (desktop).
- [ ] **Touch Targets**: All mobile touch targets are at least **44x44px**.
- [ ] **Information Scent**: Primary CTA is visually dominant above the fold.
- [ ] **Data Density**: Balance white space with content so dashboards feel neither barren nor overwhelming.
- [ ] **Animation Performance**: All transitions use GPU-accelerated properties (`transform`, `opacity`, `filter`).
