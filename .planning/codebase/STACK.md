# Technology Stack

**Analysis Date:** 2026-01-26

## Architecture Fit Analysis

**Assessment:** ✅ **EXCELLENT FIT** for Multi-Tenant Static Site Generator

The current tech stack is ideal for the architectural goals defined in `ARCH_RULES.md`:

1. **Multi-tenant Architecture** - JSON-driven content (`src/data/project.json`) enables easy site configuration without code changes
2. **Split Styling System** - Tailwind's CSS variable mapping supports palette/theme separation perfectly
3. **Template System** - React components in `src/templates/` allow rapid layout switching
4. **Build-time Optimization** - Astro's static generation provides fast, SEO-friendly output

## Languages

**Primary:**
- TypeScript 5.x - Used for all components and configuration files. Files in `src/**/*.jsx` and `src/**/*.astro` support TypeScript syntax.

**Secondary:**
- JavaScript (ES modules) - Used for configuration files (`.mjs` files)
- CSS - Used for global styles, palettes, and themes in `src/styles/`

## Runtime

**Environment:**
- Node.js 18.20.8 || ^20.3.0 || >=22.0.0

**Package Manager:**
- npm - Primary package manager
- Lockfile: package-lock.json present

## Frameworks

**Core:**
- Astro 5.16.9 - Static site generator and framework. Core framework powering the entire application. Provides build-time template selection and CSS injection.
- React 19.2.3 - UI component library. Used for client-side interactive components in `src/components/` and `src/templates/`. Enables monolithic template structure with layout sets.
- React DOM 19.2.3 - React rendering for the web

**Testing:**
- Not detected - No test framework configured in the project

**Build/Dev:**
- Vite - Development server and build tool (bundled with Astro). Provides fast HMR and optimized production builds.
- esbuild - Fast bundler for development

## Key Dependencies

**Critical:**
- @astrojs/react 4.4.2 - React integration for Astro. Enables React components in Astro pages with `client:load` hydration.
- @astrojs/tailwind 6.0.2 - Tailwind CSS integration for Astro. Provides Tailwind utilities and configuration.

**Infrastructure:**
- Tailwind CSS 3.4.1 - Utility-first CSS framework with **Technical Effects Engine** configured in `tailwind.config.mjs`. Supports semantic class system with CSS variable mapping.
- autoprefixer 10.4.23 - PostCSS plugin for vendor prefixes. Automatically adds browser prefixes to CSS.
- clsx 2.1.1 - Utility for constructing className strings conditionally.
- tailwind-merge 3.4.0 - Utility for merging Tailwind CSS classes without conflicts.
- lucide-react 0.562.0 - Icon library. Provides SVG icons for the UI.

## Technical Effects Engine (Tailwind)

**Status:** ✅ **IMPLEMENTED** in `tailwind.config.mjs`

**Animations:**
- `scan-down` - 8s linear infinite scan effect (top: -5% to 105%)
- `glitch-skew` - 4s infinite linear alternate-reverse skew effect (0deg, 3deg, -3deg, 0deg)
- `blink` - 2s infinite opacity effect (50%: 0.2)
- `pulse-slow` - 4s cubic-bezier(0.4, 0, 0.6, 1) infinite pulse

**3D Transforms:**
- `.perspective-2000` - 2000px perspective for 3D effects
- `.rotate-y-12` - rotateY(12deg)
- `.rotate-x-6` - rotateX(6deg)
- `.rotate-x-5` - rotateX(5deg)
- `.-rotate-y-12` - rotateY(-12deg)

**Text Effects:**
- `.bg-clip-text` - WebKit background-clip for text masking

**Usage:** Add classes directly to components:
```jsx
<div className="animate-scan-down perspective-2000 rotate-y-12 bg-clip-text text-transparent bg-gradient-to-r">
  Content with effects
</div>
```

## Semantic Class System

**Status:** ✅ **IMPLEMENTED** with proper CSS variable mapping

**Pattern:** All Tailwind classes map to CSS custom properties defined in palette/theme CSS files.

**Color Classes:**
- `bg-background`, `bg-primary`, `bg-secondary`, `bg-accent`
- `text-foreground`, `text-primary-foreground`, `text-muted`
- `border-border`, `border-focus`
- Supports opacity: `bg-primary/50`, `bg-primary/10`, etc.

**Typography:**
- `font-heading` - Semantic heading font
- `font-body` - Body text font
- `font-ui` - UI elements font
- `font-mono` - Monospace font

**Layout Shapes:**
- `rounded`, `rounded-sm`, `rounded-lg`, `rounded-full`
- `shadow-sm`, `shadow-md`, `shadow-lg`

**Data Attributes:** ⚠️ **RECOMMENDED ADDITION**
For layout mixing/matching, consider adding data attributes to components:
```jsx
<header data-layout="header-v1" data-variant="sticky">
<nav data-layout="nav-v1">
```

## Configuration

**Environment:**
- Static site with no server-side environment
- Configuration via `astro.config.mjs`, `tsconfig.json`, and `tailwind.config.mjs`
- Key configs required: `project/src/data/project.json` for content

**Build:**
- `astro.config.mjs` - Main Astro configuration with React and Tailwind integrations
- `tsconfig.json` - TypeScript strict mode configuration extending Astro's base config
- `tailwind.config.mjs` - Tailwind CSS configuration with:
  - RGB color variable mapping for opacity support
  - Custom animation keyframes (scan, glitch, blink)
  - 3D transform utilities (perspective, rotate)
  - Custom border radius from CSS variables
  - Custom font families from CSS variables

## Platform Requirements

**Development:**
- Node.js 18.20.8+, 20.3.0+, or 22.0.0+
- npm (for package management)
- Modern web browser for preview

**Production:**
- Static file hosting (any web server, CDN, or static hosting platform)
- No server-side requirements (static HTML/CSS/JS output)
- Build artifacts in `dist/` directory
- Compatible with Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.

---

*Stack analysis: 2026-01-26*
