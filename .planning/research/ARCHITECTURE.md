# Architecture Research

**Domain:** Multi-Tenant Static Site Generator with Astro + React + Tailwind CSS
**Researched:** January 27, 2026
**Confidence:** HIGH

## Summary

This research documents the optimal architecture for extending a multi-tenant static site generator built with Astro, React, and Tailwind CSS. The existing codebase demonstrates a well-designed split styling system with palettes (brand colors/fonts) and themes (visual shapes/effects). The architecture prioritizes build-time CSS injection via Node.js filesystem, a registry pattern for component imports, and monolithic templates wrapped in layout sets.

**Key architectural decisions:**
- **Strict directory structure** following ARCH_RULES.md prevents scope confusion and maintains build predictability
- **Split styling system** separates brand identity (palettes) from visual personality (themes)
- **RGB triplet format** for CSS variables enables Tailwind opacity modifiers (`bg-primary/50`)
- **Registry pattern** centralizes component imports, preventing relative path chaos in templates
- **Static imports** in Astro pages avoid bundler limitations and ensure build-time safety
- **Monolithic templates** contain full page structure wrapped in layout sets for flexibility

**Primary recommendation:** Follow the existing architectural patterns exactly—add new themes, palettes, layouts, and templates without breaking the established conventions. The system is designed for extensibility: each addition slots cleanly into the existing build pipeline without requiring changes to other components.

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                    BUILD LAYER (Astro + Node.js fs)            │
│  ┌────────────────────────────────────────────────────────┐     │
│  │ pages/index.astro (Build Controller)        │     │
│  │ - Reads project.json                      │     │
│  │ - Injects palette + theme CSS               │     │
│  │ - Static imports: HomeV1, V2, V3        │     │
│  │ - Renders template with client:load       │     │
│  └────────────────────────────────────────────────────────┘     │
├─────────────────────────────────────────────────────────────┤
│                  PRESENTATION LAYER (React)           │
│  ┌────────────────────────────────────────────────────────┐     │
│  │ Templates (Monolithic)                         │     │
│  │  ┌──────────────────────────────────────────┐   │     │
│  │  │ HomeV1.jsx │ HomeV2 │ HomeV3 │   │     │
│  │  │ (Layouts)  │ (Layouts) │ (Layouts)│   │     │
│  │  └──────────────────────────────────────────┘   │     │
│  │ Layouts (Compositional Wrappers)            │     │
│  │  ┌──────────────────────────────────────────┐   │     │
│  │  │ Set1 │ Set2 │ Set3 │           │     │
│  │  │ (H1+F1)│(H2+F2)│(H3+F3)│   │     │
│  │  └──────────────────────────────────────────┘   │     │
│  └────────────────────────────────────────────────────────┘     │
├─────────────────────────────────────────────────────────────┤
│                  COMPONENT LAYER                      │
│  ┌────────────────────────────────────────────────────────┐     │
│  │ registry.js (Central Export)                   │     │
│  │  ┌──────────────────────────────────────────┐     │     │
│  │  │ Features │ Services │ Common       │     │     │
│  │  │ Grid     │ List     │ H1, F1       │     │
│  │  └──────────────────────────────────────────┘     │     │
│  └────────────────────────────────────────────────────────┘     │
├─────────────────────────────────────────────────────────────┤
│                  STYLE LAYER (CSS + Fonts)             │
│  ┌────────────────────────────────────────────────────────┐     │
│  │ tailwind.config.mjs (Semantic Mapping)          │     │
│  │ - Maps CSS vars to utility classes           │     │
│  │ - Enables rgb(var(--color) / <alpha>)   │     │
│  │                                            │     │
│  │ Palettes (Brand Identity)                      │     │
│  │  - Palette1.css (6 new needed)              │     │
│  │  - Palette2.css                              │     │
│  │  - ...                                      │     │
│  │                                            │     │
│  │ Themes (Visual Personality)                     │     │
│  │  - Modern-Dark.css (NEW)                  │     │
│  │  - Minimal-Light.css (NEW)                  │     │
│  │  - Corporate-Trust-Luxe (existing)           │     │
│  │                                            │     │
│  │ public/fonts/ (WOFF2 files)                  │     │
│  └────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|---------------|------------------------|
| **pages/index.astro** | Build controller - reads project.json, injects CSS via fs.readFileSync(), imports templates statically, renders template with client:load | Astro frontmatter + Node.js fs module |
| **Templates (HomeV1/V2/V3)** | Monolithic page structures - hardcode section HTML, wrap in layout, use optional chaining for data, import from registry | React JSX components |
| **Layouts (Set1/Set2/Set3)** | Compositional wrappers - combine header + footer variants, pass through meta/content props, render children slot | React wrapper components |
| **registry.js** | Central export point - import all section components, export as nested UI object, provide single import path for templates | JavaScript module export |
| **Common (Header/Footer)** | Reusable header/footer variants - display navigation, links, contact info, use semantic classes | React functional components |
| **Sections (Features/Services)** | Reusable UI parts - Grid layouts, list displays, accept items as props | React functional components |
| **Palettes (.css)** | Define brand colors + fonts in RGB triplet format, @font-face declarations, full variable schema | CSS files with :root variables |
| **Themes (.css)** | Define shapes, shadows, spacing, animations, hover effects, visual polish | CSS files with component overrides |

## Recommended Project Structure

Based on existing codebase analysis, strict adherence to ARCH_RULES.md:

```
project/
├── astro.config.mjs              # Astro configuration (integrations, adapters)
├── tailwind.config.mjs            # Tailwind config with CSS var mappings
├── package.json
│
├── public/
│   └── fonts/                   # WOFF2 font files only
│       ├── inter-v20-latin-regular.woff2
│       ├── poppins-v24-latin-regular.woff2
│       ├── roboto-v50-latin-regular.woff2
│       └── [existing fonts]
│
├── src/
│   ├── pages/
│   │   └── index.astro            # BUILD CONTROLLER (CSS injection + template rendering)
│   │
│   ├── layouts/                   # LAYOUT WRAPPERS
│   │   ├── Set1.jsx               # HeaderV1 + FooterV1 (EXISTING)
│   │   ├── Set2.jsx               # HeaderV2 + FooterV2 (NEW)
│   │   └── Set3.jsx               # HeaderV3 + FooterV3 (NEW)
│   │
│   ├── templates/                  # MONOLITHIC TEMPLATES
│   │   └── home/
│   │       ├── HomeV1.jsx         # Full home page, wrapped in Set1 (EXISTING)
│   │       ├── HomeV2.jsx         # Different structure, wrapped in Set2 (NEW)
│   │       └── HomeV3.jsx         # Another structure, wrapped in Set3 (NEW)
│   │
│   ├── components/                 # REACT COMPONENTS
│   │   ├── registry.js            # CENTRAL EXPORT (no relative imports in templates)
│   │   │
│   │   ├── common/                # SHARED HEADER/FOOTER
│   │   │   ├── HeaderV1.jsx     # Professional nav (EXISTING)
│   │   │   ├── HeaderV2.jsx     # New header variant (NEW)
│   │   │   ├── FooterV1.jsx     # Professional footer (EXISTING)
│   │   │   └── FooterV2.jsx     # New footer variant (NEW)
│   │   │
│   │   └── sections/              # REUSABLE UI SECTIONS
│   │       ├── features/
│   │       │   └── Grid.jsx        # Feature cards grid (EXISTING)
│   │       │
│   │       └── services/
│   │           └── List.jsx        # Services list (EXISTING)
│   │
│   ├── styles/                     # SPLIT STYLING SYSTEM
│   │   ├── global.css              # @tailwind directives (EXISTING)
│   │   │
│   │   ├── palettes/              # BRAND IDENTITY (colors + fonts)
│   │   │   ├── Palette1.css       # NEW - RGB triplet format, @font-face
│   │   │   ├── Palette2.css       # NEW
│   │   │   ├── Palette3.css       # NEW
│   │   │   ├── Palette4.css       # NEW
│   │   │   ├── Palette5.css       # NEW
│   │   │   ├── Palette6.css       # NEW
│   │   │   ├── Gold-Orange-Poppins-Roboto-Athletic.css (EXISTING)
│   │   │   └── Slate-Indigo-Jakarta-CorporateLight.css (EXISTING)
│   │   │
│   │   └── themes/                # VISUAL PERSONALITY (shapes, effects, animations)
│   │       ├── Modern-Dark.css   # NEW - Dark theme with modern effects
│   │       ├── Minimal-Light.css  # NEW - Minimal light theme
│   │       └── Corporate-Trust-Luxe.css (EXISTING)
│   │
│   └── data/
│       └── project.json           # SINGLE SOURCE OF TRUTH (config + content)
```

### Structure Rationale

- **src/pages/index.astro**: Build controller pattern centralizes CSS injection and template selection. Using Node.js `fs` to read CSS files at build time ensures static sites remain static (no runtime CSS switching).
- **src/layouts/**: Separation of layout sets from templates enables mixing header/footer combinations without duplicating template code. Each layout set wraps templates without knowing their internal structure.
- **src/templates/home/**: Monolithic templates contain complete page HTML structure inline. This simplifies build and ensures each page is self-contained. Layout wrappers handle header/footer consistency.
- **src/components/registry.js**: Registry pattern prevents template proliferation of relative import paths. All templates import from a single location, making it easy to add new sections globally.
- **src/styles/palettes/**: Split palettes from themes allows changing brand identity without affecting visual effects. RGB triplet format enables Tailwind opacity modifiers.
- **src/styles/themes/**: Separating themes allows changing visual personality without affecting brand colors. Themes define shapes, shadows, spacing, and animations.
- **public/fonts/**: WOFF2 format provides optimal compression and subsetting. Fonts loaded via @font-face in palette files.

## Architectural Patterns

### Pattern 1: Build-Time CSS Injection

**What:** Astro pages read CSS files from disk using Node.js `fs` module in frontmatter and inject them into the HTML via `<style set:html={...}>`. This happens at build time, not runtime.

**When to use:** Static site generators where themes/palettes are configuration-based and fixed at build time.

**Why it works:**
- Ensures truly static output (no runtime CSS loading)
- Eliminates flash of unstyled content (FOUC)
- Reduces client-side JavaScript
- Enables build-time CSS optimization/minification
- Follows Astro's zero-JavaScript philosophy

**Example:**

Source: `src/pages/index.astro` (existing pattern)

```astro
---
// Import Node.js filesystem module
import fs from 'node:fs';
import path from 'node:path';

// Read project configuration from JSON
const projectDataPath = path.join(process.cwd(), 'src', 'data', 'project.json');
const projectData = JSON.parse(fs.readFileSync(projectDataPath, 'utf-8'));

// Static imports of ALL templates (no dynamic imports)
import HomeV1 from '../templates/home/HomeV1.jsx';
import HomeV2 from '../templates/home/HomeV2.jsx';
import HomeV3 from '../templates/home/HomeV3.jsx';

// Template map for selection
const TEMPLATES = {
  'HomeV1': HomeV1,
  'HomeV2': HomeV2,
  'HomeV3': HomeV3,
};

// Select template from config with fallback
const templateKey = projectData.config?.template || 'HomeV1';
const SelectedTemplate = TEMPLATES[templateKey] || HomeV1;

// Resolve CSS file paths
const palettePath = path.resolve(process.cwd(), 'src/styles/palettes', `${projectData.config?.palette}.css`);
const themePath = path.resolve(process.cwd(), 'src/styles/themes', `${projectData.config?.theme}.css`);

// Read CSS files at build time
const paletteCSS = fs.readFileSync(palettePath, 'utf-8');
const themeCSS = fs.readFileSync(themePath, 'utf-8');

// Import global styles
import '../styles/global.css';
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>{projectData.meta?.title}</title>
    <!-- Inject BOTH palette + theme CSS -->
    <style set:html={paletteCSS + themeCSS}></style>
  </head>
  <body>
    <!-- Render template with client-side hydration -->
    <SelectedTemplate content={projectData.content} meta={projectData.meta} client:load />
  </body>
</html>
```

**Critical constraint:** Never use dynamic template imports like `await import()`. Always statically import all templates and use a map for selection. This is a Vite/bundler limitation, not an Astro limitation.

### Pattern 2: Registry Pattern for Component Imports

**What:** Central export point (`src/components/registry.js`) that imports all section components and exports them as a nested `UI` object. Templates import from registry, not relative paths.

**When to use:** Multi-component React applications with shared sections across multiple templates.

**Trade-offs:**
- **Pros:** Single source of truth for components, prevents relative path errors, easy to add new components globally, clear dependency graph
- **Cons:** Requires manual registration when adding new components, adds one indirection layer

**Example:**

Source: `src/components/registry.js` (existing pattern)

```javascript
// Registry Pattern: Central export point for all UI components

// Import section components from subdirectories
import FeaturesGrid from './sections/features/Grid.jsx';
import ServicesList from './sections/services/List.jsx';

// Future additions:
// import TestimonialsSlider from './sections/testimonials/Slider.jsx';
// import PricingCards from './sections/pricing/Cards.jsx';

// Export as nested object for clean imports
export const UI = {
  Features: {
    Grid: FeaturesGrid,
    // Add more Feature variants here
  },
  Services: {
    List: ServicesList,
    // Add more Service variants here
  },
  // Add new categories as needed
  // Testimonials: {
  //   Slider: TestimonialsSlider,
  // },
  // Pricing: {
  //   Cards: PricingCards,
  // },
};
```

Template usage (CORRECT):

```jsx
// ✅ CORRECT: Import from registry
import { UI } from '../../components/registry';
import Set1 from '../../layouts/Set1';

export default function HomeV1({ content, meta }) {
  return (
    <Set1 meta={meta} content={content}>
      <UI.Features.Grid items={content.features?.items} />
      <UI.Services.List items={content.services?.items} />
    </Set1>
  );
}
```

Template usage (INCORRECT - DO NOT DO):

```jsx
// ❌ WRONG: Relative import - breaks registry pattern
import FeaturesGrid from '../../components/sections/features/Grid.jsx';

export default function HomeV1({ content, meta }) {
  return (
    <Set1 meta={meta} content={content}>
      <FeaturesGrid items={content.features?.items} />
    </Set1>
  );
}
```

### Pattern 3: Layout Composition

**What:** Layout sets are wrapper components that combine header + footer variants. They render children between header and footer. Templates are wrapped in layouts, not the other way around.

**When to use:** When you need multiple header/footer combinations for the same templates.

**Trade-offs:**
- **Pros:** Header/footer combinations can be changed independently of templates, reduces code duplication, clear separation of concerns
- **Cons:** Requires keeping layouts in sync with available header/footer variants

**Example:**

Source: `src/layouts/Set1.jsx` (existing)

```jsx
/**
 * Layout Set1
 * Wrapper combining HeaderV1 and FooterV1
 * All page templates should be wrapped in this layout
 */

import HeaderV1 from '../components/common/HeaderV1';
import FooterV1 from '../components/common/FooterV1';

export default function Set1({ children, meta, content }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <HeaderV1 meta={meta} content={content} />
      <main className="flex-1">
        {children}
      </main>
      <FooterV1 meta={meta} content={content} />
    </div>
  );
}
```

New layout example (`src/layouts/Set2.jsx`):

```jsx
/**
 * Layout Set2
 * Wrapper combining HeaderV2 and FooterV2
 * Different header/footer combination from Set1
 */

import HeaderV2 from '../components/common/HeaderV2';
import FooterV2 from '../components/common/FooterV2';

export default function Set2({ children, meta, content }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <HeaderV2 meta={meta} content={content} />
      <main className="flex-1">
        {children}
      </main>
      <FooterV2 meta={meta} content={content} />
    </div>
  );
}
```

Template usage:

```jsx
import { UI } from '../../components/registry';
import Set1 from '../../layouts/Set1';  // or Set2, Set3

export default function HomeV1({ content, meta }) {
  return (
    <Set1 meta={meta} content={content}>
      {/* Page content goes here */}
    </Set1>
  );
}
```

### Pattern 4: Split Styling System (Palettes + Themes)

**What:** Two separate CSS files injected at build time. Palettes define brand identity (colors, fonts). Themes define visual personality (shapes, shadows, spacing, animations).

**When to use:** Multi-tenant systems where different brands need different visual styles, or where you want A/B test different visual treatments.

**Trade-offs:**
- **Pros:** Complete separation of concerns, brand changes don't affect visual effects, enables color theming without layout changes
- **Cons:** Requires managing two CSS files, CSS variables must be synchronized between files

**Example:**

Palette file: `src/styles/palettes/Modern-Dark-Plumbers.css` (NEW)

```css
/**
 * MODERN-DARK PLUMBER PALETTE
 * RGB triplet format for Tailwind opacity support
 * @font-face for local WOFF2 fonts
 */

/* Load local fonts */
@font-face {
  font-family: 'Inter';
  src: url('/fonts/inter-v20-latin-regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: 'Playfair Display';
  src: url('/fonts/playfair-display-v20-latin-regular.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}

:root {
  /* ═════════════════════════════════════
   * BACKGROUNDS (RGB triplets, NO rgb() wrapper)
   * ═════════════════════════════════════ */
  --color-background: 15 23 42;           /* Dark gray */
  --color-background-secondary: 30 41 59;
  --color-background-tertiary: 23 25 35;

  /* ═════════════════════════════════════════
   * TEXT COLORS
   * ═══════════════════════════════════════ */
  --color-foreground: 255 255 255;           /* White text on dark */
  --color-foreground-muted: 163 177 198;
  --color-foreground-subtle: 107 114 128;

  /* ═════════════════════════════════════════
   * PRIMARY BRANDING
   * ═════════════════════════════════════════ */
  --color-primary: 234 179 8;              /* Deep blue */
  --color-primary-foreground: 255 255 255;
  --color-primary-hover: 59 130 246;          /* Lighter blue */
  --color-primary-active: 15 23 42;            /* Darker blue */

  /* ═════════════════════════════════════════════
   * SECONDARY / ACCENTS
   * ═════════════════════════════════════════ */
  --color-secondary: 55 65 81;
  --color-secondary-foreground: 255 255 255;
  --color-accent: 249 115 22;
  --color-accent-hover: 234 88 12;

  /* ═════════════════════════════════════════════
   * UI ELEMENTS
   * ═══════════════════════════════════════ */
  --color-border: 51 65 85;
  --color-border-light: 75 85 99;
  --color-border-focus: 99 102 241;

  /* ═══════════════════════════════════════════════
   * SEMANTIC COLORS
   * ═════════════════════════════════════════ */
  --color-success: 34 197 94;
  --color-success-background: 220 252 231;
  --color-warning: 234 179 8;
  --color-warning-background: 255 243 215;
  --color-error: 239 68 68;
  --color-error-background: 254 226 226;

  /* ═════════════════════════════════════════════
   * SURFACE COLORS
   * ═════════════════════════════════════════ */
  --color-surface: 30 41 59;
  --color-surface-hover: 38 50 56;
  --color-surface-muted: 23 25 35;
  --color-surface-variant: 15 23 42;

  /* ═════════════════════════════════════════════
   * CARD COLORS
   * ═══════════════════════════════════════ */
  --color-card: 30 41 59;
  --color-card-foreground: 255 255 255;

  /* ═══════════════════════════════════════════════════
   * MUTED COLORS
   * ═══════════════════════════════════════════════ */
  --color-muted: 55 65 81;
  --color-muted-foreground: 163 177 198;

  /* ═══════════════════════════════════════════════
   * FONTS
   * ═══════════════════════════════════════════════ */
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  --font-ui: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}
```

Theme file: `src/styles/themes/Modern-Dark.css` (NEW)

```css
/**
 * MODERN-DARK THEME
 * Visual personality: bold shadows, tight spacing, modern hover effects
 */

:root {
  /* ═════════════════════════════════════════
   * BORDER RADIUS (Modern = sharper corners)
   * ═══════════════════════════════════════════ */
  --radius-sm: 2px;
  --radius: 4px;
  --radius-lg: 8px;
  --radius-full: 9999px;

  /* ═════════════════════════════════════════════
   * SHADOWS (Modern = deeper, more dramatic)
   * ═══════════════════════════════════════════════ */
  --shadow-sm: 0 2px 8px 0 rgba(0, 0, 0, 0.12);
  --shadow-md: 0 4px 16px -4px rgba(0, 0, 0, 0.16);
  --shadow-lg: 0 8px 30px -8px rgba(0, 0, 0, 0.24);

  /* ═════════════════════════════════════════════════════
   * BORDERS (Modern = crisp, visible)
   * ═════════════════════════════════════════════ */
  --border-width: 1px;
}

/* ═════════════════════════════════════════════
 * COMPONENT OVERRIDES (Modern Theme Effects)
 * ═══════════════════════════════════════════ */

/* CARDS: Modern lift with subtle border glow */
.bg-surface,
.bg-card {
  box-shadow: var(--shadow-sm) !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.bg-surface:hover,
.bg-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md) !important;
  border-color: rgba(var(--color-primary), 0.3);
}

/* BUTTONS: Modern hover with accent glow */
button,
a[class*="bg-primary"] {
  transition: all 0.2s ease-in-out;
}

button:hover,
a[class*="bg-primary"]:hover {
  transform: translateY(-1px);
  box-shadow: 0 0 0 12px rgba(var(--color-primary), 0.4);
}

/* HERO SECTION: Modern typography treatment */
section:first-of-type h1 {
  letter-spacing: -0.02em;
  line-height: 1.1;
}
```

Minimal Light theme example: `src/styles/themes/Minimal-Light.css` (NEW)

```css
/**
 * MINIMAL-LIGHT THEME
 * Visual personality: clean, airy, subtle effects
 */

:root {
  /* ═════════════════════════════════════════════
   * BORDER RADIUS (Minimal = softer corners)
   * ═════════════════════════════════════════════ */
  --radius-sm: 4px;
  --radius: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* ═════════════════════════════════════════════════
   * SHADOWS (Minimal = subtle, barely visible)
   * ═══════════════════════════════════════════════ */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.04);
  --shadow-md: 0 2px 8px 0 rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 4px 12px 0 rgba(0, 0, 0, 0.12);

  /* ═══════════════════════════════════════════════════
   * BORDERS (Minimal = very subtle)
   * ═══════════════════════════════════════════════ */
  --border-width: 1px;
}

/* ═════════════════════════════════════════════
 * COMPONENT OVERRIDES (Minimal Theme Effects)
 * ═══════════════════════════════════════════════════ */

/* CARDS: Minimal hover with border visibility */
.bg-surface,
.bg-card {
  transition: border-color 0.2s ease-in-out;
}

.bg-surface:hover,
.bg-card:hover {
  border-color: rgba(var(--color-primary), 0.5);
}

/* BUTTONS: Minimal hover with subtle lift */
button,
a[class*="bg-primary"] {
  transition: transform 0.2s ease-in-out;
}

button:hover,
a[class*="bg-primary"]:hover {
  transform: translateY(-1px);
}
```

### Pattern 5: Tailwind CSS Variable Mapping

**What:** Mapping CSS custom properties (defined in palettes/themes) to Tailwind utility classes. Using `rgb(var(--color) / <alpha-value>)` syntax enables opacity modifiers like `bg-primary/50`.

**When to use:** When you want semantic class names that derive values from CSS variables. Enables runtime theme switching (not used in this project, but the architecture supports it).

**Trade-offs:**
- **Pros:** Semantic classes are self-documenting, enables opacity modifiers, separates implementation from design, Tailwind's built-in variants work with custom properties
- **Cons:** Requires maintaining tailwind.config.mjs, opacity modifiers add complexity

**Example:**

Source: `tailwind.config.mjs` (existing pattern)

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  // Content paths for class detection
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],

  theme: {
    extend: {
      // Map CSS variables to Tailwind color utilities
      colors: {
        // Backgrounds
        background: 'rgb(var(--color-background) / <alpha-value>)',
        'background-secondary': 'rgb(var(--color-background-secondary) / <alpha-value>)',
        'background-tertiary': 'rgb(var(--color-background-tertiary) / <alpha-value>)',

        // Text
        foreground: 'rgb(var(--color-foreground) / <alpha-value>)',
        'foreground-muted': 'rgb(var(--color-foreground-muted) / <alpha-value>)',
        'foreground-subtle': 'rgb(var(--color-foreground-subtle) / <alpha-value>)',

        // Primary branding
        primary: {
          DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
          foreground: 'rgb(var(--color-primary-foreground) / <alpha-value>)',
          hover: 'rgb(var(--color-primary-hover) / <alpha-value>)',
          active: 'rgb(var(--color-primary-active) / <alpha-value>)',
        },

        // Secondary / Accents
        secondary: {
          DEFAULT: 'rgb(var(--color-secondary) / <alpha-value>)',
          foreground: 'rgb(var(--color-secondary-foreground) / <alpha-value>)',
          hover: 'rgb(var(--color-secondary-hover) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent) / <alpha-value>)',
          foreground: 'rgb(var(--color-accent-foreground) / <alpha-value>)',
          hover: 'rgb(var(--color-accent-hover) / <alpha-value>)',
        },

        // UI Elements
        border: 'rgb(var(--color-border) / <alpha-value>)',
        'border-light': 'rgb(var(--color-border-light) / <alpha-value>)',
        'border-focus': 'rgb(var(--color-border-focus) / <alpha-value>)',

        // Semantic colors
        success: 'rgb(var(--color-success) / <alpha-value>)',
        'success-bg': 'rgb(var(--color-success-background) / <alpha-value>)',
        warning: 'rgb(var(--color-warning) / <alpha-value>)',
        'warning-bg': 'rgb(var(--color-warning-background) / <alpha-value>)',
        error: 'rgb(var(--color-error) / <alpha-value>)',
        'error-bg': 'rgb(var(--color-error-background) / <alpha-value>)',
        info: 'rgb(var(--color-info) / <alpha-value>)',
        'info-bg': 'rgb(var(--color-info-background) / <alpha-value>)',

        // Surface colors
        surface: {
          DEFAULT: 'rgb(var(--color-surface) / <alpha-value>)',
          hover: 'rgb(var(--color-surface-hover) / <alpha-value>)',
          muted: 'rgb(var(--color-surface-muted) / <alpha-value>)',
          variant: 'rgb(var(--color-surface-variant) / <alpha-value>)',
        },

        // Card colors
        card: 'rgb(var(--color-card) / <alpha-value>)',
        'card-foreground': 'rgb(var(--color-card-foreground) / <alpha-value>)',

        // Muted colors
        muted: {
          DEFAULT: 'rgb(var(--color-muted) / <alpha-value>)',
          foreground: 'rgb(var(--color-muted-foreground) / <alpha-value>)',
        },
      },

      // Map CSS variables to Tailwind spacing utilities
      borderRadius: {
        DEFAULT: 'var(--radius)',
        sm: 'var(--radius-sm)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        full: 'var(--radius-full)',
      },

      // Map CSS variables to Tailwind font families
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        ui: ['var(--font-ui)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },

  // Plugin for 3D transforms and perspective
  plugins: [
    function({ addUtilities }) {
      addUtilities({
        '.perspective-2000': { perspective: '2000px' },
        '.rotate-y-12': { transform: 'rotateY(12deg)' },
        '.rotate-x-6': { transform: 'rotateX(6deg)' },
        '.bg-clip-text': {
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
        },
      })
    }
  ],
};
```

Component usage with semantic classes:

```jsx
// ✅ CORRECT: Using semantic Tailwind classes
export default function Hero({ headline, subheadline, cta }) {
  return (
    <section className="bg-background py-20">
      <h1 className="font-heading text-6xl text-primary leading-tight">
        {headline}
      </h1>
      <p className="font-body text-lg text-foreground-muted mb-8">
        {subheadline}
      </p>
      <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-ui font-medium hover:bg-primary-hover">
        {cta.text}
      </button>
    </section>
  );
}
```

Component usage with HARDCODED COLORS (WRONG):

```jsx
// ❌ WRONG: Hardcoded colors break the theming system
export default function Hero({ headline, subheadline, cta }) {
  return (
    <section className="bg-white py-20">
      <h1 className="text-6xl text-blue-500 leading-tight">
        {headline}
      </h1>
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
        {cta.text}
      </button>
    </section>
  );
}
```

### Pattern 6: Monolithic Templates with Optional Chaining

**What:** Templates contain complete page HTML structure (all sections inline). They use optional chaining (`?.`) for data access to prevent runtime errors if data is missing.

**When to use:** Static site generators where each page is self-contained and data structure may vary.

**Trade-offs:**
- **Pros:** Clear page structure, easy to read, build process is simple, no complex data fetching
- **Cons:** Code duplication between templates, harder to refactor shared sections

**Example:**

Source: `src/templates/home/HomeV2.jsx` (NEW)

```jsx
/**
 * HomeV2 Template
 * Different structure from HomeV1, still monolithic
 * Demonstrates alternative layout and section organization
 */

import { UI } from '../../components/registry';
import Set2 from '../../layouts/Set2';  // Different layout

export default function HomeV2({ content, meta }) {
  const { hero, services, features, testimonials, contact } = content || {};

  return (
    <Set2 meta={meta} content={content}>
      {/* HERO SECTION - Different structure from V1 */}
      <section className="bg-background py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading text-4xl md:text-5xl text-foreground mb-4">
                {hero?.headline}
              </h1>
              <p className="font-body text-lg text-foreground-muted mb-8">
                {hero?.subheadline}
              </p>
              <div className="flex gap-4">
                {hero?.cta && (
                  <a
                    href={hero?.cta?.link || '#contact'}
                    className="inline-flex items-center bg-primary text-primary-foreground px-8 py-3 rounded-lg font-ui font-semibold hover:bg-primary-hover transition-colors"
                  >
                    {hero?.cta?.text}
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4-4" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
            <div className="hidden lg:block">
              <img src={hero?.image} alt={hero?.headline} className="w-full h-auto rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION - Different ordering from V1 */}
      <UI.Services.List
        title={services?.title}
        subtitle={services?.subtitle}
        items={services?.items}
        className="bg-background-secondary"
      />

      {/* FEATURES SECTION - Maybe reorder or change layout */}
      <UI.Features.Grid
        title={features?.title}
        items={features?.items}
      />

      {/* TESTIMONIALS SECTION - Maybe different layout */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl text-foreground text-center mb-12">
            {testimonials?.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials?.items?.map((item, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-lg p-6 hover:border-border-focus transition-colors"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-heading font-semibold">
                    {item?.name?.charAt(0)}
                  </div>
                  <div className="ml-3">
                    <p className="font-heading text-foreground font-medium">
                      {item?.name}
                    </p>
                    <p className="font-body text-foreground-muted text-sm">
                      {item?.location}
                    </p>
                  </div>
                </div>
                <p className="font-body text-foreground-muted">
                  "{item?.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION - Same structure */}
      <section id="contact" className="py-16 bg-background-secondary">
        {/* Contact content */}
      </section>
    </Set2>
  );
}
```

HomeV3 example (NEW):

```jsx
/**
 * HomeV3 Template
 * Third variant, possibly minimalist or different focus
 */

import { UI } from '../../components/registry';
import Set3 from '../../layouts/Set3';  // Third layout

export default function HomeV3({ content, meta }) {
  const { hero, services, features, contact } = content || {};

  return (
    <Set3 meta={meta} content={content}>
      {/* Maybe hero-focused layout */}
      <section className="bg-background py-24">
        {/* Different hero structure */}
      </section>

      {/* Reuse existing sections via registry */}
      <UI.Services.List
        title={services?.title}
        items={services?.items}
      />

      <UI.Features.Grid
        title={features?.title}
        items={features?.items}
      />

      <section id="contact" className="py-16 bg-background">
        {/* Contact content */}
      </section>
    </Set3>
  );
}
```

## Data Flow

### Request Flow

```
Build Trigger (npm run build)
        ↓
[index.astro frontmatter]
        ↓
[Node.js fs: Read project.json]
        ↓
[projectData object: {config, meta, content}]
        ↓
[Node.js fs: Resolve palette + theme paths]
        ↓
[Node.js fs: Read CSS files]
        ↓
[paletteCSS + themeCSS strings]
        ↓
[Astro HTML generation: Inject via <style set:html={...}>]
        ↓
[Build Output: Static HTML with inline CSS]
        ↓
[Client: Browser loads HTML]
        ↓
[Template component hydration: client:load]
        ↓
[UI components render from registry]
```

### Template Selection Flow

```
project.json
    ↓
{ config: { palette: "Palette1", theme: "Modern-Dark", template: "HomeV2" } }
    ↓
[index.astro: Read config]
    ↓
[Template map: TEMPLATES = { 'HomeV1': ..., 'HomeV2': ..., 'HomeV3': ... } ]
    ↓
[Safe selection with fallback: const SelectedTemplate = TEMPLATES[config.template] || HomeV1]
    ↓
[Render template component: <SelectedTemplate content={...} meta={...} client:load />]
```

### Key Data Flows

1. **CSS Injection Flow:** `project.json` → `fs.readFileSync(palettePath)` → `fs.readFileSync(themePath)` → `<style set:html={...}>` → Browser applies styles
2. **Component Import Flow:** `import { UI } from '../../components/registry'` → Registry exports section components → Template uses `<UI.Features.Grid />`
3. **Layout Wrapping Flow:** Template imports layout → Layout imports header/footer → Layout renders children slot
4. **Data Access Flow:** `project.json` content object → Template receives as prop → Optional chaining `content?.hero?.headline` prevents null errors

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|-----------------------|
| **0-10 sites** (current scope) | Monolithic architecture with build-time CSS injection is optimal. Single Astro page handles all routing. No changes needed. |
| **10-50 sites** | Add more templates (About, Contact) without changing architecture. Consider template inheritance to reduce duplication. Add caching strategy for CSS injection if needed. |
| **50-200 sites** | Add page-specific layouts, introduce template partials. Consider splitting registry into page-specific registries. May need build performance optimization (parallel CSS injection). |
| **200+ sites** | Consider separate Astro builds for different sites, add asset CDN for fonts, implement theme validation schema. |

### Scaling Priorities

1. **First bottleneck: CSS injection performance.** Reading multiple CSS files synchronously with `fs.readFileSync` can slow down builds with many pages. Fix: Parallel file reads or build caching strategy.
2. **Second bottleneck: Bundle size.** Injecting full CSS for every page creates duplicate CSS in build output. Current Astro inlining strategy handles this automatically (only >4kB files are external).
3. **Third bottleneck: Template duplication.** Monolithic templates duplicate section code across templates. Fix: Extract shared sections to components, use composition patterns (not needed for v1 scope).

## Anti-Patterns

### Anti-Pattern 1: Dynamic Template Imports

**What people do:** Using dynamic imports like `await import()` or string interpolation in template selection.

**Why it's wrong:**
- Vite bundlers cannot analyze dynamic imports during static build
- Results in build failures or unexpected runtime behavior
- Astro's static optimization doesn't work with dynamic imports
- Breaks the "zero JavaScript" philosophy for static sites

**Do this instead:**
- Statically import all templates at the top of the Astro page
- Use a template map (object) for selection
- Use fallback template if config has typo or missing value

**Example of anti-pattern (WRONG):**

```astro
---
import fs from 'node:fs';
import path from 'node:path';
import data from '../data/project.json';

// ❌ WRONG: Dynamic import - will fail
const templateName = data.config.template;
const Template = await import(`../templates/home/${templateName}.jsx`);
---
```

**Correct approach:**

```astro
---
import fs from 'node:fs';
import path from 'node:path';
import data from '../data/project.json';

// Static imports of ALL templates
import HomeV1 from '../templates/home/HomeV1.jsx';
import HomeV2 from '../templates/home/HomeV2.jsx';
import HomeV3 from '../templates/home/HomeV3.jsx';

// Template map for selection
const TEMPLATES = {
  'HomeV1': HomeV1,
  'HomeV2': HomeV2,
  'HomeV3': HomeV3,
};

// Safe selection with fallback
const templateName = data.config.template || 'HomeV1';
const Template = TEMPLATES[templateName] || HomeV1;
---
```

### Anti-Pattern 2: Hardcoded Colors in Components

**What people do:** Using Tailwind color classes like `bg-blue-500` directly in components instead of semantic classes.

**Why it's wrong:**
- Breaks the entire theme/palette system
- Components cannot switch themes without rewriting code
- Design changes require component updates, not just CSS changes
- Violates the core principle of the architecture (separation of concerns)

**Do this instead:**
- Always use semantic Tailwind classes mapped to CSS variables
- Semantic classes: `bg-primary`, `text-foreground`, `border-border`
- These read from CSS variables defined in palette files
- Theme changes only require updating palette/theme CSS, not components

**Example of anti-pattern (WRONG):**

```jsx
// ❌ WRONG: Hardcoded colors break theming
export default function Card({ title, children }) {
  return (
    <div className="bg-white border-gray-200 rounded-lg p-6 shadow-md">
      <h3 className="text-gray-900 font-semibold mb-2">
        {title}
      </h3>
      {children}
    </div>
  );
}
```

**Correct approach:**

```jsx
// ✅ CORRECT: Semantic classes enable theming
export default function Card({ title, children }) {
  return (
    <div className="bg-surface border-border rounded-lg p-6 shadow-md">
      <h3 className="text-foreground font-heading font-semibold mb-2">
        {title}
      </h3>
      {children}
    </div>
  );
}
```

### Anti-Pattern 3: Wrapping Templates in Layouts

**What people do:** Importing templates inside layouts, creating wrapper-around-wrapper pattern.

**Why it's wrong:**
- Layouts should be unaware of template internal structure
- Templates should be responsible for their own content
- Creates tight coupling between layout and specific template
- Makes templates non-composable with different layouts

**Do this instead:**
- Layouts only know about header/footer components
- Templates are wrapped by layouts, not the other way around
- Layouts render children slot without inspection
- Templates import layouts, layouts don't import templates

**Example of anti-pattern (WRONG):**

```jsx
// ❌ WRONG: Layout importing template
import HeaderV1 from '../components/common/HeaderV1';
import FooterV1 from '../components/common/FooterV1';
import Hero from '../templates/home/HomeV1.jsx';  // WRONG

export default function Set1({ content, meta }) {
  return (
    <div>
      <HeaderV1 meta={meta} />
      <Hero content={content} meta={meta} />  {/* Wrong */}
      <FooterV1 meta={meta} />
    </div>
  );
}
```

**Correct approach:**

```jsx
// ✅ CORRECT: Template imports layout
import HeaderV1 from '../components/common/HeaderV1';
import FooterV1 from '../components/common/FooterV1';

export default function Set1({ children, meta, content }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <HeaderV1 meta={meta} content={content} />
      <main className="flex-1">
        {children}  {/* Layout renders template */}
      </main>
      <FooterV1 meta={meta} content={content} />
    </div>
  );
}
```

```jsx
// Template imports layout
import Set1 from '../../layouts/Set1';
import { UI } from '../../components/registry';

export default function HomeV1({ content, meta }) {
  return (
    <Set1 meta={meta} content={content}>
      {/* Template content */}
      <UI.Features.Grid items={content.features?.items} />
    </Set1>
  );
}
```

### Anti-Pattern 4: Using RGB() Wrapper in CSS Variables

**What people do:** Defining CSS variables with `rgb()` wrapper like `--color-primary: rgb(255, 0, 0)`.

**Why it's wrong:**
- Tailwind opacity modifiers (`bg-primary/50`) won't work
- The `rgb(var(--color-primary) / 50%)` syntax fails with wrapped values
- Locks variables to a specific format that can't be modified
- Requires double-wrapping when mapping in Tailwind config

**Do this instead:**
- Define CSS variables as RGB triplets without `rgb()` wrapper
- Use `255 0 0` format, not `rgb(255, 0, 0)`
- Tailwind config adds the `rgb(var(...))` wrapper
- Opacity modifiers work correctly: `bg-primary` → `bg-primary/50`

**Example of anti-pattern (WRONG):**

```css
/* ❌ WRONG: rgb() wrapper breaks opacity modifiers */
:root {
  --color-primary: rgb(255, 0, 0);
  --color-secondary: rgb(0, 120, 255);
}
```

**Correct approach:**

```css
/* ✅ CORRECT: RGB triplets enable opacity modifiers */
:root {
  --color-primary: 255 0 0;
  --color-secondary: 0 120 255;
}
```

Tailwind config mapping:

```javascript
// Tailwind adds rgb(var(...)) wrapper automatically
colors: {
  primary: 'rgb(var(--color-primary) / <alpha-value>)',  // Works with /50
  secondary: 'rgb(var(--color-secondary) / <alpha-value>)', // Works with /50
}
```

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|------------|------|
| **Runtime theme switching** | JavaScript state management + localStorage | Build-time CSS injection (existing pattern) | Static sites should remain static, no client-side logic needed |
| **Dynamic component loading** | Custom bundle splitting with lazy loading | Astro static imports + template map | Vite bundler limitations, build-time optimization |
| **CSS-in-JS solutions** | Styled-components or Emotion | Split CSS files + Tailwind config | Better performance, works with Astro, easier debugging |
| **Font loading strategy** | Google Fonts CDN or async loading | Local WOFF2 with @font-face | Faster loads, no network requests, offline support |
| **Color manipulation** | Custom utility functions for colors | Tailwind opacity modifiers with RGB variables | Built-in solution, cleaner code |
| **Component state for styling** | useEffect to toggle classes | CSS variables in palettes/themes | Build-time values, no runtime JavaScript |
| **Asset optimization** | Custom image optimization scripts | Astro's built-in asset handling | Automatic optimization, Vite integration |

**Key insight:** The existing architecture already implements industry best practices for static site generation. Adding new themes, palettes, templates, and layouts follows established patterns that scale without requiring architectural changes.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|-------------------|-------|
| **Cloudflare Pages** | Static deployment adapter | Perfect fit for this architecture. Build output is static assets + HTML. Adapter handles CDN, cache, routing. No runtime server needed. |
| **Astro** | Build tool and SSR framework | Core platform. Handles component hydration, CSS injection, asset bundling. Integration with @astrojs/react enables JSX components. |
| **Tailwind CSS** | Styling system | Provides utility classes, CSS variable mapping, build-time optimization. Integrated via Vite plugin. |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| **pages/index.astro ↔ src/data/project.json** | File system read (fs.readFileSync) | Build-time coupling. Single source of truth. |
| **pages/index.astro ↔ src/styles/** | File system read (fs.readFileSync) | Build-time coupling. Injects CSS as strings. |
| **pages/index.astro ↔ templates/home/** | Static import (ESM) | Compile-time dependency. Templates must be statically imported. |
| **templates/home/** ↔ components/registry.js** | Static import (ESM) | Registry provides centralized component access. |
| **components/registry.js ↔ components/sections/** | Static import (ESM) | Registry aggregates section components for export. |
| **layouts/** ↔ components/common/** | Static import (ESM) | Layouts import header/footer components. |
| **palettes/.css ↔ tailwind.config.mjs** | CSS variable definition → Tailwind mapping | Indirect coupling through CSS variables. CSS files define vars, Tailwind reads vars. |
| **themes/.css ↔ React components** | CSS variable application (style injection) → component rendering | Theme styles apply globally via CSS injection, components use semantic classes. |

## Sources

### Primary (HIGH confidence)

- **Architectural Patterns** - Based on analysis of existing codebase structure at `C:\Users\Admin\Desktop\wazibiz code\project\`
- **ARCH_RULES.md** - Project architecture rules (split styling system, RGB triplet format, registry pattern)
- **Astro React Integration Documentation** - https://docs.astro.build/en/guides/integrations-guide/react/
- **Tailwind CSS Documentation** - https://tailwindcss.com/docs/functions-and-directives
- **Astro Styling Documentation** - https://docs.astro.build/en/guides/styling/
- **React Documentation** - https://react.dev/learn/thinking-in-react

### Secondary (MEDIUM confidence)

- **Tailwind RGB Variable Syntax** - Verified via official Tailwind docs: `rgb(var(--color) / <alpha-value>)` syntax enables opacity modifiers
- **CSS Custom Properties Specification** - MDN documentation on CSS custom properties and variable scoping
- **WOFF2 Font Format** - Web typography standards documentation confirming WOFF2 as optimal for web performance

### Tertiary (LOW confidence)

- **Multi-tenant SSG Architecture Patterns** - General industry patterns for static site generators with multiple tenants
- **Build Performance Optimization Strategies** - General best practices for static site build performance

## Metadata

**Confidence breakdown:**
- **Standard Architecture:** HIGH - Verified through existing codebase analysis and documentation review
- **File Organization Patterns:** HIGH - Existing codebase demonstrates proven structure
- **Build Process:** HIGH - Astro + Node.js fs injection pattern is documented and validated
- **Tailwind Integration:** HIGH - RGB triplet format and CSS variable mapping verified in official docs
- **Anti-Patterns:** HIGH - Identified from common mistakes in similar architectures

**Research date:** January 27, 2026
**Valid until:** February 26, 2026 (30 days - stable architecture)
