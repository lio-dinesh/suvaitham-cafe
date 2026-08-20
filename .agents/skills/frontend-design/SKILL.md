---
name: frontend-design
description: >-
  Advanced frontend engineering, component composition, semantic HTML5, modern CSS architecture
  (tokens, custom properties, modern flex/grid, container queries), state-driven UI patterns,
  lightweight reactive state, accessibility, and web performance optimization.
  Use when architecting frontend codebases, building reusable UI components, or structuring clean frontend applications.
---

# Frontend Design: Master Engineering & Component Architecture

This skill provides direct guidelines, design token patterns, and component engineering standards for building high-performance frontend interfaces.

---

## 1. Component Architecture & Separation of Concerns

Follow the **Atomic & Tokenized Component Model**:

```
src/
├── styles/
│   ├── tokens.css       # Raw & semantic design tokens (CSS variables)
│   ├── reset.css        # Modern CSS reset & base box-sizing
│   ├── typography.css   # Font definitions, scale classes, fluid clamps
│   └── animations.css   # Keyframes, transitions, and easing curves
├── components/
│   ├── ui/              # Primitive design system components (Button, Input, Card, Badge, Modal)
│   ├── layout/          # Structural components (Navbar, Sidebar, Container, Grid)
│   └── features/        # Business-domain composable modules (DashboardFeed, OrderSummary)
└── utils/
    ├── cn.js            # Classname concatenation / conditional helper
    └── formatters.js    # Currency, date, and text formatters
```

---

## 2. CSS Token Architecture (Vanilla CSS Best Practices)

Always establish a robust token system in `:root` before authoring component-specific styles:

```css
/* tokens.css */
:root {
  /* Radii */
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* Shadows (Multi-layered elevation) */
  --shadow-subtle: 0 1px 2px rgba(0, 0, 0, 0.2);
  --shadow-card: 0 4px 20px -2px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05);
  --shadow-elevated: 0 12px 32px -4px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.1);
  --shadow-glow: 0 0 30px -5px rgba(99, 102, 241, 0.3);

  /* Transitions */
  --ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);
  --ease-smooth: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 400ms;

  /* Z-Index Hierarchy */
  --z-base: 1;
  --z-dropdown: 50;
  --z-sticky: 100;
  --z-modal-backdrop: 900;
  --z-modal: 1000;
  --z-toast: 2000;
}
```

---

## 3. Component Design Patterns

### The Modern Card Pattern (Glassmorphism & Depth)
```html
<article class="ui-card">
  <div class="ui-card__header">
    <span class="ui-badge ui-badge--accent">Featured</span>
    <h3 class="ui-card__title">Specialty Espresso Blend</h3>
  </div>
  <p class="ui-card__body">
    Crafted from single-origin beans roasted to perfection with subtle notes of caramel and dark cocoa.
  </p>
  <footer class="ui-card__footer">
    <span class="ui-card__price">$18.50</span>
    <button class="ui-button ui-button--primary" id="btn-add-to-cart">
      <span>Add to Cart</span>
    </button>
  </footer>
</article>
```

```css
.ui-card {
  background: rgba(18, 24, 36, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  transition: transform var(--duration-base) var(--ease-smooth),
              border-color var(--duration-base) var(--ease-smooth),
              box-shadow var(--duration-base) var(--ease-smooth);
}

.ui-card:hover {
  transform: translateY(-3px);
  border-color: rgba(99, 102, 241, 0.35);
  box-shadow: var(--shadow-elevated), var(--shadow-glow);
}
```

---

## 4. State-Driven UI Patterns

When managing UI states (loading, empty, error, active), design for every edge case:

```javascript
// Example: Reactive UI Component Controller
class ComponentState {
  constructor(element, renderFn) {
    this.element = element;
    this.renderFn = renderFn;
    this.state = { loading: false, error: null, data: null };
  }

  setState(partialState) {
    this.state = { ...this.state, ...partialState };
    this.render();
  }

  render() {
    this.element.innerHTML = this.renderFn(this.state);
  }
}
```

---

## 5. Performance & Layout Optimization

1. **Avoid Layout Thrashing**: Never read DOM geometric properties (`offsetHeight`, `clientWidth`) immediately after writing styles.
2. **Use Container Queries**: For modular components that adapt to their container rather than the viewport:
   ```css
   .card-container {
     container-type: inline-size;
   }
   @container (min-width: 400px) {
     .ui-card {
       flex-direction: row;
     }
   }
   ```
3. **Use CSS Subgrid**: For aligned cards within a parent CSS Grid layout:
   ```css
   .grid-parent {
     display: grid;
     grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
     grid-auto-rows: auto;
   }
   ```
