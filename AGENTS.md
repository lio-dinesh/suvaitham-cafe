# Antigravity Workspace Design & Frontend Rules

## Design Philosophy & Aesthetic Excellence

Every frontend and UI/UX implementation in this workspace must adhere to elite design standards. Never build plain, generic, or boring minimum viable products (MVPs).

### Core Standards:
1. **Rich Aesthetics**: Use dark mode by default, glassmorphism (`backdrop-filter: blur()`), subtle multi-layer drop shadows, gradient accents, and glowing borders.
2. **Typography**: Use modern Google Fonts (`Outfit`, `Syne`, `Inter`, `Plus Jakarta Sans`, `JetBrains Mono`) with intentional weight and line-height scales.
3. **Micro-Interactions**: Every interactive button, card, and input must implement smooth transitions (`cubic-bezier(0.16, 1, 0.3, 1)`), hover transforms (`translateY(-2px)`), focus rings, and active states.
4. **Spacing & Layout**: Follow an 8-point spatial system (`--space-xs: 8px`, `--space-md: 16px`, `--space-lg: 24px`, `--space-xl: 32px`). Ensure generous breathing room and editorial negative space.
5. **Accessibility**: Meet WCAG AAA standards for text contrast (> 7:1 for text, > 3:1 for large display elements) and include descriptive ARIA labels.

---

## Active Workspace Skills

The following 5 specialized skills are active and available in `.agents/skills/`:

| Skill | Path | Focus Area |
| :--- | :--- | :--- |
| **`ui-ux-pro-max`** | [.agents/skills/ui-ux-pro-max/SKILL.md](file:///j:/cafe/.agents/skills/ui-ux-pro-max/SKILL.md) | Usability heuristics, WCAG AAA, 8pt grid, micro-interactions, UX audit checklist. |
| **`frontend-design`** | [.agents/skills/frontend-design/SKILL.md](file:///j:/cafe/.agents/skills/frontend-design/SKILL.md) | Component architecture, CSS custom properties token system, state-driven UI patterns. |
| **`antigravity-design-expert`** | [.agents/skills/antigravity-design-expert/SKILL.md](file:///j:/cafe/.agents/skills/antigravity-design-expert/SKILL.md) | Visual wow-factor, ambient glows, glassmorphism, Google font pairings, tactile feel. |
| **`design-taste-frontend`** | [.agents/skills/design-taste-frontend/SKILL.md](file:///j:/cafe/.agents/skills/design-taste-frontend/SKILL.md) | High-taste curation, editorial layout rhythm, anti-generic styling, refined badges. |
| **`stitch-skills`** | [.agents/skills/stitch-skills/SKILL.md](file:///j:/cafe/.agents/skills/stitch-skills/SKILL.md) | Google Stitch MCP screen generation, variant exploration, screen editing & code translation. |

---

## Stitch MCP Integration

When generating UI screens or design systems, utilize the `StitchMCP` server tools:
- `create_project`: Initialize design workspaces.
- `generate_screen_from_text`: Generate desktop, mobile, or tablet mockups using Gemini 3.1 Pro.
- `generate_variants`: Explore aesthetic and layout variations.
- `edit_screens`: Refine and adjust existing screens.
- `get_screen`: Extract design specifications and translate to production HTML/CSS/JS.
