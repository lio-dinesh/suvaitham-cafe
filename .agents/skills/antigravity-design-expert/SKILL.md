---
name: antigravity-design-expert
description: >-
  Antigravity elite visual design standards, rich aesthetics, sleek dark modes, glassmorphism,
  curated typography (Google Fonts like Outfit, Syne, Inter, Plus Jakarta Sans), neon/ambient lighting,
  tactile micro-animations, and production-grade web application craft.
  Use when designing cutting-edge web apps, creating wow-factor visual experiences, or upgrading basic UI to premium standards.
---

# Antigravity Design Expert: The Elite Aesthetic Standard

This skill defines the visual excellence and aesthetic rules required for Antigravity web applications.

> **CRITICAL RULE**: Minimum Viable Products that look basic, flat, or unstyled are considered unacceptable. Every application must create an immediate **"WOW"** impression.

---

## 1. Visual Signatures of Antigravity Apps

```
┌──────────────────────────────────────────────────────────────┐
│                    THE ANTIGRAVITY AESTHETIC                 │
├──────────────────┬────────────────────┬──────────────────────┤
│ 1. GLASSMORPHISM │ 2. AMBIENT GLOWS   │ 3. MODERN TYPE       │
│ - Frosted glass  │ - Radial gradients │ - Google Fonts       │
│ - Multi borders  │ - Edge luminosity  │ - Tight kerning      │
│ - Depth layering │ - Colored shadows  │ - Expressive scales  │
└──────────────────┴────────────────────┴──────────────────────┘
```

---

## 2. Typography Mastery

Never use default browser fonts (Arial, Times New Roman, system sans-serif without tuning).

### Recommended Modern Font Pairings
1. **Tech / Modern SaaS**:
   - Primary Headings: `'Outfit', sans-serif` (Weights: 600, 700, 800)
   - Body & Controls: `'Inter', sans-serif` or `'Plus Jakarta Sans', sans-serif` (Weights: 400, 500)
   - Code & Metrics: `'JetBrains Mono', monospace`
2. **Luxury / Editorial / Creative**:
   - Primary Headings: `'Syne', sans-serif` or `'Cinzel', serif`
   - Body: `'Plus Jakarta Sans', sans-serif`

### Google Font Import Snippet
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

---

## 3. Dark Theme & Ambient Glow Recipes

### Surface Depth Layers (Dark Mode Canvas)
```css
:root {
  /* Deep void background with subtle tint */
  --bg-app: #07090e;
  --bg-surface-1: #0f141e;
  --bg-surface-2: #161e2e;
  --bg-surface-3: #1f2a3f;

  /* Glass background variables */
  --glass-bg: rgba(18, 24, 38, 0.7);
  --glass-border: rgba(255, 255, 255, 0.08);
  --glass-border-hover: rgba(99, 102, 241, 0.35);

  /* Gradient Accents */
  --grad-primary: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%);
  --grad-surface: linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0) 100%);
  --grad-glow: radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
}
```

### Ambient Background Mesh Recipe
```html
<div class="ambient-glow ambient-glow--top"></div>
<div class="ambient-glow ambient-glow--bottom"></div>
```

```css
.ambient-glow {
  position: fixed;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  filter: blur(120px);
  opacity: 0.4;
}
.ambient-glow--top {
  top: -200px;
  left: 20%;
  background: radial-gradient(circle, #6366f1, #8b5cf6, transparent);
}
.ambient-glow--bottom {
  bottom: -200px;
  right: 15%;
  background: radial-gradient(circle, #ec4899, #6366f1, transparent);
}
```

---

## 4. Polished Interactive Components

### Glowing Hero Button
```css
.btn-antigravity {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: 9999px;
  font-family: 'Outfit', sans-serif;
  font-weight: 600;
  font-size: 15px;
  letter-spacing: 0.02em;
  color: #ffffff;
  background: var(--grad-primary);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.4),
              0 0 0 1px rgba(255, 255, 255, 0.1) inset;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-antigravity:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 16px 35px -5px rgba(99, 102, 241, 0.55),
              0 0 20px rgba(236, 72, 153, 0.35);
}

.btn-antigravity:active {
  transform: translateY(1px) scale(0.98);
}
```

### Frosted Metric KPI Card
```css
.kpi-card {
  position: relative;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  padding: 24px;
  overflow: hidden;
}

.kpi-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
}
```

---

## 5. Micro-Animations & Dynamic Delight

- Use subtle entry staggering (`animation-delay: calc(var(--i) * 60ms)`).
- Apply smooth hover translations (`translateY(-2px)` to `-4px`).
- Include animated borders or gradient shimmer effects on key call-to-actions.
