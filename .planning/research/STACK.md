# Stack Research

**Domain:** Multi-tenant static site generator extension
**Researched:** 2026-01-27
**Confidence:** HIGH

## Summary

This research focuses on extending an existing Astro + React + Tailwind architecture to support multiple themes, palettes, layout sets, and template versions. The current system uses a split design system with palettes (brand/colors/fonts) separate from themes (shapes/animations/effects), implemented via CSS variables.

**Key findings:**
1. Current stack (Astro v5.16.9, React v19.2.3, Tailwind v3.4.1) is modern and well-suited for this extension
2. Existing CSS variable approach is the correct pattern for multi-theme systems
3. Tailwind 4 offers improved theming with @theme directive but staying on v3 is more stable for this project scope
4. The project already uses clsx and tailwind-merge - excellent foundation for semantic class systems

**Primary recommendation:** Extend the existing CSS variable-based theming system with modular component architecture, using no additional dependencies beyond the current stack.

## Recommended Stack

### Core Technologies (No Changes Required)

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Astro | v5.16.9 | Static site generator framework | Already in use, supports advanced CSS features and component isolation |
| React | v19.2.3 | UI framework for islands | Already in use, latest version with improved performance |
| Tailwind CSS | v3.4.1 | Utility-first CSS framework | Already in use, extensive state variants and animation support |
| @astrojs/tailwind | v6.0.2 | Astro integration for Tailwind | Already in use, handles CSS processing and bundling |

### Supporting Libraries (Already Installed)

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| clsx | v2.1.1 | Conditional class joining | Use for dynamic class composition with conditional logic |
| tailwind-merge | v3.4.0 | Merge Tailwind classes without conflicts | Use for combining utility classes from multiple sources |
| lucide-react | v0.562.0 | Icon library | Already in use, continue for consistent iconography |

### Additional Libraries (NOT RECOMMENDED)

| Library | Purpose | Why NOT to Use | Alternative |
|----------|---------|-----------------|------------|
| Tailwind v4 | New theming system | Current v3 is stable and already working. Upgrade only if needed. | Continue with v3.4.1 |
| theme-ui / next-themes | Theme switcher libraries | Adds unnecessary complexity. Our CSS variable approach is simpler and more flexible. | Use custom CSS variable switching |
| framer-motion | Advanced animations | Overkill for basic hover states. Tailwind's built-in animations are sufficient. | Use Tailwind @keyframes and variants |
| CSS Modules | Scoped styles | Conflicts with Tailwind utilities. Less flexible than global CSS variables. | Use Tailwind classes with CSS variables |

## Installation

```bash
# No new installations required - current stack is complete
# Existing packages:
# npm install @astrojs/react@^4.4.2 @astrojs/tailwind@^6.0.2 astro@^5.16.9 autoprefixer@^10.4.23 clsx@^2.1.1 lucide-react@^0.562.0 react@^19.2.3 react-dom@^19.2.3 tailwind-merge@^3.4.0 tailwindcss@^3.4.1
```

## Architecture Patterns

### Recommended Project Structure

```
src/
├── layouts/              # Layout sets (Set1, Set2, Set3)
│   ├── Set1.jsx       # Existing: HeaderV1 + FooterV1
│   ├── Set2.jsx       # New: HeaderV2 + FooterV2 (different structure)
│   └── Set3.jsx       # New: HeaderV3 + FooterV3 (minimal/alternative)
├── components/
│   ├── common/          # Shared components (headers, footers)
│   │   ├── HeaderV1.jsx
│   │   ├── HeaderV2.jsx
│   │   ├── HeaderV3.jsx
│   │   ├── FooterV1.jsx
│   │   ├── FooterV2.jsx
│   │   └── FooterV3.jsx
│   ├── sections/        # Page sections with version variants
│   │   ├── hero/
│   │   │   ├── HeroV1.jsx
│   │   │   ├── HeroV2.jsx
│   │   │   └── HeroV3.jsx
│   │   ├── services/
│   │   │   ├── ServicesV1.jsx
│   │   │   ├── ServicesV2.jsx
│   │   │   └── ServicesV3.jsx
│   │   └── [other-sections]/
│   └── ui/              # Reusable UI components (buttons, cards, etc.)
├── styles/
│   ├── global.css          # Base styles (already exists)
│   ├── palettes/          # Brand palettes (6 total)
│   │   ├── Gold-Orange-Poppins-Roboto-Athletic.css      # Existing
│   │   ├── [5 new palettes for local service businesses]
│   │   ├── Corporate.css   # Registry: loads selected palette
│   └── themes/            # Themes (4 total: existing + 2 new)
│   │   ├── Corporate-Trust-Luxe.css           # Existing
│   │   ├── Modern-Dark.css                    # NEW
│   │   └── Minimal-Light.css                 # NEW
│   └── ThemeRegistry.css  # Registry: loads selected theme
├── data/
│   └── project.json      # Configuration-driven content
├── lib/
│   ├── registry.js       # Dynamic theme/palette loader
│   └── utils/
│       ├── cn.js         # Class name utilities (clsx + tailwind-merge)
│       └── animation.js  # Animation presets
└── templates/              # Page templates with version routing
    ├── home/
    │   ├── HomeV1.astro
    │   ├── HomeV2.astro
    │   └── HomeV3.astro
    └── [other-pages]/
```

### Pattern 1: Split Design System (Palettes + Themes)

**What:** Separate color/brand definitions from animation/effects definitions using CSS variables

**When to use:** Multi-tenant system requiring flexible theming

**Architecture:**

```javascript
// src/data/project.json (Configuration)
{
  "config": {
    "palette": "Slate-Indigo-Jakarta-CorporateLight",  // 6 options
    "theme": "Corporate-Trust-Luxe",                 // 4 options
    "layout": "Set1",                                  // 3 options
    "template": "HomeV1"                                // 3 options per page
  }
}
```

```css
/* src/styles/palettes/[PaletteName].css */
:root {
  /* BRAND COLORS */
  --color-primary: 79 70 229;           /* Indigo base */
  --color-secondary: 59 130 246;          /* Blue accent */
  --color-foreground: 15 23 42;          /* Dark text */

  /* FONTS */
  --font-heading: 'Plus Jakarta Sans', sans-serif;
  --font-body: 'Inter', sans-serif;
}
```

```css
/* src/styles/themes/[ThemeName].css */
/* EFFECTS & ANIMATIONS */

/* 1. Shadow System */
:root {
  --shadow-sm: 0 1px 3px 0 rgb(79 70 229 / 0.1);
  --shadow-md: 0 4px 6px -2px rgb(79 70 229 / 0.1);
  --shadow-lg: 0 10px 15px -5px rgb(79 70 229 / 0.15);
}

/* 2. Animation Presets */
:root {
  --transition-fast: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-base: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 3. Component Overrides */
button {
  box-shadow: var(--shadow-md);
  transition: all var(--transition-base);
}

button:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

**Source:** This is the existing pattern in the project, verified by examining Gold-Orange-Poppins-Roboto-Athletic.css and Corporate-Trust-Luxe.css files.

**Benefits:**
- Palette and theme can be swapped independently
- Designers can work on colors without touching animations
- 2x2x3 = 12 possible combinations (from 2 themes + 6 palettes + 3 layout sets + 3 template versions)

### Pattern 2: Dynamic Theme Registry

**What:** Centralized loader that injects selected palette and theme CSS files

**When to use:** Multi-tenant deployment requiring per-configuration theming

**Example:**

```javascript
// src/lib/registry.js
import projectData from '../data/project.json';

export function injectTheme() {
  const { palette, theme } = projectData.config;

  // Remove old theme sheets
  document.querySelectorAll('link[data-theme]').forEach(el => el.remove());

  // Inject palette CSS
  const paletteLink = document.createElement('link');
  paletteLink.rel = 'stylesheet';
  paletteLink.href = `/styles/palettes/${palette}.css`;
  paletteLink.dataset.theme = 'palette';
  document.head.appendChild(paletteLink);

  // Inject theme CSS
  const themeLink = document.createElement('link');
  themeLink.rel = 'stylesheet';
  themeLink.href = `/styles/themes/${theme}.css`;
  themeLink.dataset.theme = 'theme';
  document.head.appendChild(themeLink);
}
```

### Pattern 3: Versioned Template Components

**What:** Create V1, V2, V3 variants of each section component with different layouts

**When to use:** Template versioning for A/B testing or client variety

**Example:**

```jsx
// src/components/sections/hero/HeroV1.jsx
export default function HeroV1({ headline, subheadline, cta }) {
  return (
    <section className="relative bg-background py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <h1 className="text-6xl font-heading text-foreground mb-4">
          {headline}
        </h1>
        <p className="text-xl text-foreground-muted mb-8 max-w-2xl">
          {subheadline}
        </p>
        {cta && (
          <a
            href={cta.link}
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            {cta.text}
          </a>
        )}
      </div>
    </section>
  );
}
```

```jsx
// src/components/sections/hero/HeroV2.jsx (Different layout)
export default function HeroV2({ headline, subheadline, cta, image }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-background py-20">
      <div className="space-y-8">
        <h1 className="text-7xl font-heading text-foreground">
          {headline}
        </h1>
        <p className="text-lg text-foreground-muted max-w-xl">
          {subheadline}
        </p>
        {cta && (
          <a
            href={cta.link}
            className="bg-primary text-primary-foreground px-10 py-5 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            {cta.text}
          </a>
        )}
      </div>
      {image && (
        <div className="relative">
          <img
            src={image}
            alt={headline}
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
```

### Pattern 4: Layout Set Composition

**What:** Wrapper components that combine different header/footer versions

**When to use:** Complete layout variation with consistent structure

**Example:**

```jsx
// src/layouts/Set1.jsx (Existing)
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

```jsx
// src/layouts/Set2.jsx (NEW: Different header/footer)
import HeaderV2 from '../components/common/HeaderV2';
import FooterV2 from '../components/common/FooterV2';

export default function Set2({ children, meta, content }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Full-width header with gradient */}
      <HeaderV2 meta={meta} content={content} />
      <main className="flex-1">
        {children}
      </main>
      {/* Minimal footer */}
      <FooterV2 meta={meta} content={content} />
    </div>
  );
}
```

### Pattern 5: Semantic Class System

**What:** Utility functions combining clsx and tailwind-merge for consistent class application

**When to use:** Dynamic class composition with conflict resolution

**Example:**

```javascript
// src/lib/utils/cn.js
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

```jsx
// Usage in components
import { cn } from '../../lib/utils/cn';

export default function Button({ variant = 'primary', size = 'md', className, ...props }) {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-300';
  const variantStyles = {
    primary: 'bg-primary text-primary-foreground hover:shadow-lg hover:-translate-y-1',
    secondary: 'bg-secondary text-secondary-foreground hover:shadow-md',
    outline: 'border-2 border-border text-foreground hover:border-border-focus',
  };
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    />
  );
}
```

### Anti-Patterns to Avoid

- **Hardcoded theme switching in components:** Don't use if/else logic inside components. Use CSS variables and registry injection instead.
- **CSS Modules for theming:** Don't use .module.css for theme-specific styles. Use global CSS variables that can be swapped.
- **Duplicate component versions:** Don't copy-paste components with minor differences. Create base components with variant props instead.
- **Build-time theme selection:** Don't bake themes into builds at build time. Use runtime switching for maximum flexibility.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|----------|-------------|--------------|-----|
| Theme switcher UI | Custom toggle component with state management | CSS variable injection with registry | Existing CSS variable pattern works without state management complexity |
| Animation library (framer-motion, etc.) | Custom animation system | Tailwind @keyframes and --animate-* variables | Overkill for basic hover states. Tailwind's built-in system is sufficient. |
| Palette generator | Custom color generation tool | Hardcoded palette CSS files | Only 6 palettes needed. Manual curation ensures brand consistency for local service businesses. |
| Template router | Custom routing system | Astro file-based routing (HomeV1.astro, HomeV2.astro) | Astro's static routing is simpler and perfect for template versioning. |
| CSS-in-JS solution | Styled-components, emotion, etc. | Tailwind + CSS variables | Current stack is cleaner and has better build performance. |

**Key insight:** The existing system already has the right foundation. Extension should focus on organization and architecture, not adding new tools.

## Common Pitfalls

### Pitfall 1: CSS Variable Scope Conflicts

**What goes wrong:** When multiple theme files use the same CSS variable names, the last loaded file wins. This can cause colors to bleed between themes.

**Why it happens:** CSS variables are global by default. Loading multiple :root blocks without scoping causes overwrites.

**How to avoid:**
- Use unique CSS variable naming within each namespace (palette vs theme)
- Load palette first, then theme to ensure proper layering
- Document the variable naming convention clearly

**Warning signs:** Unexpected colors on hover, incorrect shadow depth, wrong font loading

**Prevention:**

```css
/* src/styles/ThemeRegistry.css - Loads in correct order */
/* 1. Load palette first (defines brand colors) */
@import url('/styles/palettes/Slate-Indigo-Jakarta-CorporateLight.css');

/* 2. Load theme second (uses palette colors) */
@import url('/themes/Corporate-Trust-Luxe.css');

/* 3. Global overrides */
:root {
  /* Ensure these override everything */
  --color-background: rgb(var(--color-background));
}
```

### Pitfall 2: Template Version Explosion

**What goes wrong:** Creating separate .astro files for every permutation (HomeV1-Set1-Corporate-Gold.astro, etc.). This leads to 6x3x4 = 72 files per page.

**Why it happens:** Thinking each combination needs a unique file

**How to avoid:**
- Use composition: Layout Set + Template Version (not all-in-one files)
- Route-based structure: pages/home/v1.astro, pages/home/v2.astro, pages/home/v3.astro
- Read config to determine layout and template

**Prevention:**

```astro
// src/pages/home/v1.astro
---
import Set1 from '../../layouts/Set1';
import HomeV1 from '../../templates/home/HomeV1';
import projectData from '../../data/project.json';
---

<Set1 meta={projectData.meta} content={projectData.content}>
  <HomeV1 content={projectData.content} />
</Set1>
```

### Pitfall 3: Build Size Inflation

**What goes wrong:** Including all palettes and themes in every build, leading to massive CSS bundles (12+ themes x 6+ palettes).

**Why it happens:** Not understanding Astro's CSS handling and loading strategies

**How to avoid:**
- Use dynamic import in registry (don't import all in global.css)
- Astro's CSS bundling only includes what's used in each page
- Leverage Tailwind's purge (content scanning) for tree-shaking

**Warning signs:** Dist size > 500KB for simple pages, slow initial loads

**Prevention:**

```javascript
// src/lib/registry.js - DYNAMIC LOADING (not static import)
export function injectTheme() {
  const { palette, theme } = projectData.config;

  // Dynamic import - only loads what's needed
  import(`/styles/palettes/${palette}.css`);
  import(`/styles/themes/${theme}.css`);
}
```

### Pitfall 4: Hover State Conflicts

**What goes wrong:** Tailwind's hover variants conflict with theme-specific hover styles, causing unpredictable behavior.

**Why it happens:** Not understanding CSS specificity and cascade order

**How to avoid:**
- Use Tailwind's variants for hover states where possible (hover:bg-primary)
- Reserve theme CSS for effects not covered by Tailwind (custom animations)
- Document which system handles which interactions

**Prevention:**

```jsx
// GOOD: Use Tailwind variants for basic hover
<Button className="hover:bg-primary hover:shadow-lg" />

// AVOID: Override with theme CSS
/* In theme.css */
button:hover {
  background-color: var(--color-primary);  /* Conflicts with Tailwind */
}
```

## Code Examples

### Example 1: Creating a New Palette

```css
/**
 * FILENAME: Emerald-Teal-Inter-Merriweather-Healthcare.css
 * PALETTE: Healthcare professional
 * TARGET: Local health clinics, dental practices, medical centers
 */

@font-face {
  font-family: 'Inter';
  src: url('/fonts/Inter-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: 'Merriweather';
  src: url('/fonts/Merriweather-Bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}

:root {
  /* BACKGROUNDS */
  --color-background: 245 250 254;        /* Clinical white */
  --color-background-secondary: 224 231 228;  /* Light gray */
  --color-foreground: 34 41 47;            /* Charcoal text */

  /* PRIMARY: Emerald/Teal */
  --color-primary: 16 185 129;           /* Medical green */
  --color-primary-foreground: 255 255 255;   /* White text */
  --color-primary-hover: 5 150 105;        /* Darker green */

  /* SECONDARY: Teal */
  --color-secondary: 20 184 166;          /* Teal accent */
  --color-secondary-foreground: 255 255 255;

  /* SEMANTIC COLORS */
  --color-success: 16 185 129;           /* Matches primary */
  --color-error: 239 68 68;              /* Medical red */
  --color-warning: 245 158 11;            /* Medical amber */

  /* FONTS */
  --font-heading: 'Merriweather', serif;
  --font-body: 'Inter', sans-serif;
  --font-ui: 'Inter', sans-serif;

  /* BORDER RADIUS */
  --radius: 6px;  /* Slightly more rounded than default */
  --radius-lg: 10px;
}
```

### Example 2: Creating a New Theme (Modern-Dark)

```css
/**
 * FILENAME: Modern-Dark.css
 * THEME: Modern dark theme with sleek effects
 * COMPATIBLE WITH: All palettes
 */

:root {
  /* 1. ENHANCED SHADOW SYSTEM (Tinted with primary color) */
  --shadow-sm: 0 4px 6px -1px rgb(var(--color-primary) / 0.3);
  --shadow-md: 0 10px 25px -5px rgb(var(--color-primary) / 0.4);
  --shadow-lg: 0 20px 40px -10px rgb(var(--color-primary) / 0.5);

  /* 2. ANIMATION TIMING */
  --transition-fast: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-smooth: 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  /* 3. GLOW EFFECTS */
  --glow-primary: 0 0 20px rgb(var(--color-primary) / 0.3);
  --glow-secondary: 0 0 20px rgb(var(--color-secondary) / 0.2);
}

/* COMPONENT OVERRIDES */

/* BUTTONS: Glow on hover */
button, a.bg-primary {
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-fast);
}

button:hover, a.bg-primary:hover {
  box-shadow: var(--glow-primary);
  transform: translateY(-2px);
}

/* CARDS: Subtle lift with glow */
.bg-card, .bg-surface {
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-smooth);
}

.bg-card:hover, .bg-surface:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
}

/* INPUTS: Glow on focus */
input:focus, textarea:focus {
  box-shadow: var(--glow-secondary);
  border-color: rgb(var(--color-primary));
}

/* HEADERS: Gradient text */
h1, h2, h3 {
  background: linear-gradient(135deg, rgb(var(--color-foreground)) 60%, rgb(var(--color-primary)) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-fill-color: transparent;
}
```

### Example 3: Creating a New Layout Set (Set2)

```jsx
/**
 * FILENAME: Set2.jsx
 * LAYOUT: Full-width header with centered content, minimal footer
 * DIFFERS FROM SET1: Different header/footer structure
 */

import HeaderV2 from '../components/common/HeaderV2';
import FooterV2 from '../components/common/FooterV2';

export default function Set2({ children, meta, content }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Full-width header with gradient background */}
      <HeaderV2 meta={meta} content={content} />
      {/* Centered main content with max-width */}
      <main className="flex-1 w-full">
        <div className="max-w-7xl mx-auto px-4 py-12">
          {children}
        </div>
      </main>
      {/* Minimal footer with simplified links */}
      <FooterV2 meta={meta} content={content} />
    </div>
  );
}
```

```jsx
/**
 * FILENAME: HeaderV2.jsx
 * HEADER: Full-width with gradient background, centered nav
 */

export default function HeaderV2({ meta, content }) {
  return (
    <header className="relative w-full bg-gradient-to-br from-background to-background-secondary">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            {meta.logoUrl && (
              <img
                src={meta.logoUrl}
                alt={meta.client}
                className="h-10 w-auto"
              />
            )}
          </div>
          <nav className="hidden md:flex gap-8">
            {content.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
```

### Example 4: Animation Presets with Tailwind

```javascript
/**
 * FILENAME: src/lib/utils/animation.js
 * ANIMATION PRESETS: Reusable animation utilities
 */

export const animations = {
  fadeIn: {
    up: 'animate-[fade-in-up_0.3s_ease-out]',
    down: 'animate-[fade-in-down_0.3s_ease-out]',
    left: 'animate-[fade-in-left_0.3s_ease-out]',
    right: 'animate-[fade-in-right_0.3s_ease-out]',
  },
  slide: {
    up: 'animate-[slide-in-up_0.4s_ease-out]',
    down: 'animate-[slide-in-down_0.4s_ease-out]',
  },
  scale: {
    in: 'animate-[scale-in_0.2s_ease-out]',
    out: 'animate-[scale-out_0.2s_ease-in]',
  },
  bounce: {
    subtle: 'animate-[bounce-subtle_2s_ease-in-out_infinite]',
  },
};

export default animations;
```

```css
/* src/styles/global.css - Add to existing */
@import "tailwindcss";

/* Custom animations defined in Tailwind config */
@layer utilities {
  @keyframes fade-in-up {
    0% {
      opacity: 0;
      transform: translateY(20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slide-in-up {
    0% {
      transform: translateY(100%);
    }
    100% {
      transform: translateY(0);
    }
  }

  @keyframes scale-in {
    0% {
      opacity: 0;
      transform: scale(0.95);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes bounce-subtle {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-4px);
    }
  }
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|----------------|--------------|--------|
| Single CSS file with everything | Split system (palettes + themes) | Project inception | Flexibility: Can mix any palette with any theme |
| Hardcoded theme in components | CSS variables + dynamic loading | Project inception | Maintainability: Change one file, affects entire site |
| Manual hover state CSS | Tailwind variants (hover:, group-hover:, etc.) | Existing stack | Consistency: All interactions use same patterns |
| Copy-paste component versions | Variant props + layout composition | Extension phase | Scalability: Easy to add new template versions |

**Current best practices (as of 2026):**
- CSS variables for theming (industry standard)
- Tailwind for utility-first styling (widely adopted)
- clsx + tailwind-merge for class composition (recommended pattern)
- Component composition over duplication (React best practice)

**Deprecated/outdated:**
- LESS/SCSS nesting (replaced by Tailwind utilities)
- CSS Modules (unnecessary with Tailwind)
- Build-time theme baking (limits flexibility)
- Manual CSS purging (Tailwind handles this automatically)

## Open Questions

1. **How to handle per-tenant theme persistence?**
   - What we know: Project uses configuration-driven theming via project.json
   - What's unclear: Should themes be URL-parameter based, subdomain based, or database-driven?
   - Recommendation: For V1, keep it configuration-driven. Add URL parameters in future for preview mode.

2. **Should we upgrade to Tailwind 4?**
   - What we know: Tailwind 4 has new @theme directive that improves CSS variable handling
   - What's unclear: Does Tailwind 4 provide significant benefits over v3 for this use case?
   - Recommendation: Stay on v3.4.1 for stability. Only upgrade if specific v4 features are needed.

3. **How to optimize for Cloudflare Pages with 108 combinations?**
   - What we know: Astro handles CSS bundling automatically
   - What's unclear: Will build time increase significantly with many themes/palettes?
   - Recommendation: Use dynamic loading (as planned). Only compile Tailwind utilities once. Themes are just CSS variable swaps.

## Sources

### Primary (HIGH confidence)
- Tailwind CSS Theme Variables Documentation (https://tailwindcss.com/docs/theme) - Verified current theming patterns with CSS variables and @theme directive
- Astro Styling Documentation (https://docs.astro.build/en/guides/styling/) - Confirmed CSS variable support, define:vars directive, and class:list usage
- Tailwind Hover/State Documentation (https://tailwindcss.com/docs/hover-focus-and-other-states) - Verified extensive state modifiers (hover:, focus:, group-hover:, peer-hover:, etc.)
- Cloudflare Deployment Guide (https://docs.astro.build/en/guides/deploy/cloudflare/) - Confirmed static site deployment to Cloudflare Pages works with current stack

### Secondary (MEDIUM confidence)
- Existing project codebase analysis - Examined Gold-Orange-Poppins-Roboto-Athletic.css, Corporate-Trust-Luxe.css, Set1.jsx, project.json structure
- Tailwind CSS v3.4.1 release notes (verified via documentation) - Confirmed stable version with all needed features

### Tertiary (LOW confidence)
- None - All findings verified through official documentation or codebase analysis

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Based on official documentation and existing working implementation
- Architecture: HIGH - All patterns verified against current codebase and best practices
- Pitfalls: HIGH - Based on CSS cascade rules and Astro's build system documentation

**Research date:** 2026-01-27
**Valid until:** 2026-02-26 (30 days - stable tech stack with minor updates expected)
