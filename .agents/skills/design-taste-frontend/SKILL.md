---
name: design-taste-frontend
description: >-
  Curation of elite visual taste, editorial rhythm, negative space balance, typographic contrast,
  anti-generic UI patterns, subtle micro-details, badge stylings, and luxury/modern aesthetic sensibility.
  Use when refining layout composition, eliminating boring boilerplate looks, or infusing high taste into frontend interfaces.
---

# Design Taste Frontend: High-Curation Visual Craft

This skill equips the agent with taste heuristics, editorial layout principles, and subtle details that separate world-class products from generic boilerplate templates.

---

## 1. The Anti-Generic Philosophy

Generic AI-generated frontends suffer from:
- Saturated flat colors with zero nuance.
- Monotonous rectangular boxes with identical padding.
- Cluttered layouts with poor visual hierarchy.
- Default browser fonts and standard blue/black buttons.

**The High-Taste Transformation**:
1. **Curate the Palette**: Use softened, deep slate backgrounds, desaturated borders, and selective vibrant focal points.
2. **Vary the Spatial Density**: Alternate between high-density data tables and breathable, spacious hero sections.
3. **Layer Your Textures**: Combine glassmorphism, hairline gradient borders (`1px`), subtle noise overlays, and layered drop shadows.
4. **Editorial Typography**: Pair expressive display titles with utilitarian, ultra-clean body fonts.

---

## 2. The Visual Hierarchy Rules

```
[EYEBROW BADGE]      -> Small, uppercase, tracked-out (+0.05em), glowing border
  ↓
[HERO HEADLINE]      -> Bold, punchy, gradient-text fill or high-contrast white
  ↓
[SUPPORTING COPY]    -> Subdued slate-gray, readable line-height (1.6), generous max-width (580px)
  ↓
[PRIMARY & SECONDARY CTA] -> Glowing primary pill + Ghost frosted secondary
  ↓
[SOCIAL PROOF / STATS] -> High-contrast numbers, muted labels
```

---

## 3. High-Taste Component Details

### Refined Eyebrow Pill / Badge
```html
<div class="taste-badge">
  <span class="taste-badge__dot"></span>
  <span class="taste-badge__text">Next-Gen Interface</span>
</div>
```

```css
.taste-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 9999px;
  backdrop-filter: blur(10px);
}

.taste-badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 10px #10b981;
  animation: pulse-dot 2s infinite ease-in-out;
}

.taste-badge__text {
  font-family: 'Inter', sans-serif;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #cbd5e1;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(0.85); }
}
```

### Gradient Text Masking
```css
.text-gradient {
  background: linear-gradient(135deg, #ffffff 30%, #94a3b8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.text-gradient-accent {
  background: linear-gradient(135deg, #818cf8 0%, #c084fc 50%, #f472b6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

---

## 4. Layout Rhythm & Negative Space Heuristics

1. **The 3:1 Spacing Rule**: Section gaps (`80px - 120px`) should be roughly 3 times larger than internal card gaps (`24px - 32px`).
2. **Asymmetric Grid Balances**:
   - 60/40 Split: Hero headline and interactive preview.
   - 70/30 Split: Main data feed and contextual side rail.
3. **Breathing Room**: Never let text touch borders. Maintain at least `20px - 28px` of interior padding in card components.

---

## 5. Micro-Delight Checklist

- [ ] Smooth cursor hover states with subtle scale (`scale(1.02)`).
- [ ] Refined border highlights on card focus or hover.
- [ ] Thoughtful empty states with custom illustrations or icon badges.
- [ ] Smooth accordion expansions using CSS grid transitions (`grid-template-rows: 0fr -> 1fr`).
- [ ] Sound typography hierarchy with high-contrast numerical metrics.
