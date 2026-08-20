---
name: stitch-skills
description: >-
  Google Stitch MCP workflow mastery: creating UI design projects, generating screens from text prompts
  (generate_screen_from_text), generating visual variants (generate_variants), editing screens (edit_screens),
  design system creation and syncing (upload_design_md, create_design_system), and translating Stitch UI designs
  into clean, production-grade frontend code.
  Use whenever generating UI screens with Stitch, exploring visual variants, creating design systems, or converting Stitch assets to web code.
---

# Stitch Skills: Google Stitch MCP Design Workflows

This skill guides the invocation and orchestration of the **StitchMCP** server tools to rapidly generate, iterate, and translate UI screens into production web code.

---

## 1. Stitch MCP Tool Suite Overview

The `StitchMCP` server provides the following lazy-loaded tools (invoked via `call_mcp_tool` with `ServerName: "StitchMCP"`):

| Tool Name | Key Arguments | Purpose |
| :--- | :--- | :--- |
| `create_project` | `title` | Initializes a new container project for screens and frontend assets. |
| `list_projects` | `pageSize`, `pageToken` | Lists available Stitch projects. |
| `get_project` | `projectId` or `name` | Fetches details and design system configuration for a project. |
| `generate_screen_from_text` | `projectId`, `prompt`, `deviceType`, `modelId`, `designSystem` | Generates a new screen from a descriptive design prompt. |
| `generate_variants` | `projectId`, `screenId`, `prompt`, `variantCount` | Generates alternative design variants for an existing screen. |
| `edit_screens` | `projectId`, `selectedScreenIds`, `prompt`, `deviceType` | Modifies existing screens using natural language instructions. |
| `list_screens` | `projectId` | Lists all generated screens within a project. |
| `get_screen` | `projectId`, `screenId` or `name` | Retrieves screen metadata, screenshots, and rendered output. |
| `create_design_system` | `projectId`, `name`, tokens | Creates or customizes design tokens (colors, typography, spacing). |
| `upload_design_md` | `projectId`, `designMd` | Synchronizes Markdown-based design system specifications. |

---

## 2. End-to-End Workflow: Text to Production Code

```
┌─────────────────────────┐     ┌─────────────────────────┐     ┌─────────────────────────┐
│ 1. INITIALIZE PROJECT   │ ──> │ 2. GENERATE SCREENS     │ ──> │ 3. EXPLORE VARIANTS     │
│ `create_project`        │     │ `generate_screen_`      │     │ `generate_variants`     │
└─────────────────────────┘     └─────────────────────────┘     └─────────────────────────┘
                                                                             │
                                                                             ▼
┌─────────────────────────┐     ┌─────────────────────────┐     ┌─────────────────────────┐
│ 6. PRODUCTION FRONTEND  │ <── │ 5. EXTRACT & INSPECT    │ <── │ 4. REFINE & EDIT        │
│ HTML/CSS/JS or React    │     │ `get_screen`            │     │ `edit_screens`          │
└─────────────────────────┘     └─────────────────────────┘     └─────────────────────────┘
```

---

## 3. Tool Invocation Recipes

### Step 1: Create a Project
```json
{
  "ServerName": "StitchMCP",
  "ToolName": "create_project",
  "Arguments": {
    "title": "Modern Coffee & Cafe Experience"
  }
}
```

### Step 2: Generate Screen from Text
When calling `generate_screen_from_text`:
- Specify `deviceType`: `"DESKTOP"`, `"MOBILE"`, or `"TABLET"`.
- Use detailed, structured visual prompts specifying layout, typography, colors, and key interactions.
- Set `modelId`: `"GEMINI_3_1_PRO"` or `"GEMINI_3_FLASH"`.

```json
{
  "ServerName": "StitchMCP",
  "ToolName": "generate_screen_from_text",
  "Arguments": {
    "projectId": "<project_id>",
    "deviceType": "DESKTOP",
    "modelId": "GEMINI_3_1_PRO",
    "prompt": "Dark mode luxury cafe dashboard featuring a sleek glassmorphic top navigation bar, a hero product spotlight for artisanal single-origin espresso with floating price badge ($18.50), interactive flavor note tags (Caramel, Cocoa, Citrus), a live brewing timer widget, and an order summary drawer."
  }
}
```

> [!NOTE]
> Screen generation may take 1-2 minutes. If a timeout occurs, do NOT immediately retry generation. Use `get_screen` or `list_screens` to check if the background generation completed.

### Step 3: Generate Variants
Explore multiple visual directions for a generated screen:
```json
{
  "ServerName": "StitchMCP",
  "ToolName": "generate_variants",
  "Arguments": {
    "projectId": "<project_id>",
    "screenId": "<screen_id>",
    "prompt": "Create an ultra-minimalist editorial variant with high-contrast serif typography and warm amber glowing accents."
  }
}
```

### Step 4: Refine with `edit_screens`
Iterate on specific UI elements:
```json
{
  "ServerName": "StitchMCP",
  "ToolName": "edit_screens",
  "Arguments": {
    "projectId": "<project_id>",
    "selectedScreenIds": ["<screen_id>"],
    "prompt": "Increase the hero card padding, add frosted glass backdrop blur (16px), and highlight the 'Add to Bag' CTA with an indigo-to-pink gradient button."
  }
}
```

---

## 4. Translating Stitch Screens into Production Frontend Code

Once the screen design is generated and selected:
1. **Fetch Screen Details**: Call `get_screen` to inspect layout, structure, and output components.
2. **Translate to Tokens**: Map the colors, typography, and spacing from the screen into CSS custom properties (`:root { ... }`).
3. **Assemble Semantic Components**: Build clean, accessible HTML5 elements with CSS Grid and Flexbox.
4. **Add Micro-Interactions**: Implement hover, focus, active, and loading states following the `ui-ux-pro-max` and `antigravity-design-expert` standards.
5. **Verify Responsiveness**: Ensure mobile (375px), tablet (768px), and desktop (1280px+) responsiveness.
