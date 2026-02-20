# Feature Research

**Domain:** Multi-Tenant Static Site Generator
**Researched:** 2026-01-27
**Confidence:** MEDIUM

## Feature Landscape

### Table Stakes (Users Expect These)

Features users assume exist. Missing these = product feels incomplete.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Theme System** | Professional sites need consistent visual identity across all pages | MEDIUM | Split architecture: palettes (colors/fonts) + themes (shapes/effects/animations). Build-time CSS injection via Node.js fs reads project.json config. |
| **Palette Management** | Local businesses need brand customization (colors, fonts, logo) | LOW | RGB triplet format required for Tailwind opacity support (`bg-primary/50`). 6 brand identities for different business types (plumbers, electricians, dentists, consultants, movers, etc.). |
| **Template System** | Users need to switch between page layouts without rewriting HTML | MEDIUM | Monolithic templates with layout set wrappers (Set1, Set2, Set3). Static import map pattern required—dynamic imports via string interpolation forbidden by bundler. |
| **Semantic CSS Classes** | Hardcoded colors break when themes change | MEDIUM | All styling must use Tailwind classes mapped to CSS variables (e.g., `bg-primary`, `text-foreground`, `font-heading`). No hex codes or `bg-blue-500` allowed. |
| **JSON Configuration** | Developers expect declarative, file-based configuration | LOW | Single source of truth: `src/data/project.json` defines palette, theme, template, and content for each build. |
| **Layout Sets** | Sites need consistent headers/footers across pages | LOW | Pre-configured header/footer combos (Set1, Set2, Set3). Wrappers ensure structural consistency. |
| **Build-Time CSS Injection** | Static sites must optimize CSS without runtime overhead | MEDIUM | Astro pages read palette/theme CSS files via `fs.readFileSync()` and inject as inline styles at build time. Enables zero runtime config loading. |
| **WOFF2 Font Loading** | Modern web performance standards require optimal font formats | LOW | All font files in `public/fonts/` must be WOFF2 format for smallest size and best browser support. |
| **Responsive Design** | Mobile traffic requires mobile-first layouts | MEDIUM | Tailwind responsive classes (`md:`, `lg:`, `xl:`) required for all components. Breakpoints defined in tailwind.config.mjs. |
| **Registry Pattern for Components** | Maintainable codebases avoid relative import spaghetti | LOW | All sections imported from `src/components/registry.js` (`import { UI } from '../../components/registry'`). Forbidden: `import Hero from '../../components/sections/heroes/Hero.jsx'`. |
| **Core Effects Engine** | Interactive feedback expected on modern websites | MEDIUM | Tailwind CSS animations (scan-down, glitch-skew, blink, pulse-slow), 3D transforms (rotate-y, perspective), and text masking (bg-clip-text). |

### Differentiators (Competitive Advantage)

Features that set the product apart. Not required, but valuable.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Split Styling Architecture** | Separate concerns: brand vs. visuals. Change colors without breaking effects. | MEDIUM | Palettes control brand identity (colors, fonts, @font-face). Themes control visual language (radius, shadows, spacing, animations). 2 themes × 6 palettes = 12 visual combinations. |
| **Monolithic Templates** | Developers get complete page structures, not component puzzles. | MEDIUM | Each template file (HomeV1.jsx, HomeV2.jsx, HomeV3.jsx) contains full page HTML wrapped in layout set. Simplifies content authoring. |
| **Build-Time Multi-Tenancy** | Single codebase generates unlimited unique websites via config. | MEDIUM | Change `project.json` → different site output. No CMS, database, or runtime API calls. Pure static generation. |
| **RGB Triplet Color Format** | Native Tailwind opacity support (`bg-primary/50`) without preprocessing. | MEDIUM | CSS custom properties defined as RGB numbers: `--color-primary: 0 120 255;` NOT `rgb(0, 120, 255)` or `#0000FF`. Enables direct opacity modifiers. |
| **Semantic 70+ Class Utilities** | Rich design system without custom CSS. | MEDIUM | Tailwind config maps `bg-primary`, `text-primary-foreground`, `border-border`, `font-heading`, `rounded-lg`, `shadow-md`, etc., to CSS variables. Full design token coverage. |
| **Local Service Business Focus** | Out-of-box content for plumbers, electricians, dentists, etc. | LOW | Placeholder content tailored to local services (e.g., "Nairobi plumbing business"). Industry-specific palettes. |
| **Cloudflare Pages Deployment** | Global CDN, automatic HTTPS, zero-config static hosting. | LOW | Build artifacts in `dist/` deployed to Cloudflare Pages. Fastest static hosting with DDoS protection. |
| **No External Dependencies** | Self-contained, no API keys, no vendor lock-in. | MEDIUM | Fonts served from `/public/fonts/`, no Google Fonts CDN. No headless CMS, no database. Pure local development. |

### Anti-Features (Commonly Requested, Often Problematic)

Features that seem good but create problems.

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| **Runtime Theme Switching** | Users want to toggle themes live (e.g., dark/light mode) | Requires JavaScript state management, hydration, and increases bundle size. Conflicts with build-time multi-tenancy philosophy. | Build-time theme selection via `project.json`. Each deployment gets fixed theme. |
| **Headless CMS Integration** | Non-developers want visual content editing | Adds database complexity, authentication, API costs, and deployment friction. Breaks pure static benefits. | JSON file system (`src/data/project.json`) with clear schema. Commit changes to Git. |
| **Custom Theme Builder UI** | Clients want to tweak colors visually | Requires building a complex editor, validation logic, and storage. High maintenance overhead. | Manually edit palette/theme CSS files following documented schema. Provide palette/theme generator tool. |
| **All 12 Themes** | More variety seems better | Dilutes engineering focus. Better to ship 2 polished themes than 12 half-baked ones. | Start with Modern-Dark and Minimal-Light. Add more themes in v2 after validation. |
| **Advanced Effects (Glitch, Scanlines)** | Modern trends demand cyberpunk aesthetics | Accessibility concerns (seizure triggers), performance impact, and niche appeal. | Stick to core effects (hover states, basic animations) for v1. Add advanced effects in v2. |
| **About/Contact Pages in V1** | Complete site feels necessary | Bloats MVP. Better to ship one perfect Home page than three mediocre pages. | Focus on Home page quality. Add About/Contact in v2 after Home page validates. |
| **CSS Preprocessors (Sass/Less)** | Developers love nesting and variables | Tailwind eliminates need for preprocessing. Adds build complexity. | Use native CSS with CSS custom properties. Tailwind provides all needed utilities. |

## Feature Dependencies

```
[Registry Pattern]
    └──requires──> [Component Organization]
                    └──requires──> [Monolithic Templates]

[RGB Triplet Color Format]
    └──requires──> [Tailwind CSS Configuration]
                    └──requires──> [Semantic Class System]

[Split Styling System]
    ├──requires──> [Palette Files]
    └──requires──> [Theme Files]

[Build-Time CSS Injection]
    └──requires──> [JSON Configuration]
                    └──requires──> [Astro Page Managers]

[Layout Sets]
    ├──requires──> [Common Components]
    └──enhances──> [Monolithic Templates]

[Core Effects Engine]
    └──enhances──> [Semantic Class System]

[Multi-Tenant Architecture]
    └──requires──> [Build-Time CSS Injection]
    └──requires──> [Split Styling System]
    └──requires──> [JSON Configuration]
```

### Dependency Notes

- **Registry Pattern requires Component Organization:** Centralized export (`src/components/registry.js`) prevents relative path spaghetti across templates.
- **RGB Triplet Color Format requires Tailwind CSS Configuration:** `rgb(var(--color-primary) / <alpha-value>)` mapping in `tailwind.config.mjs` enables opacity modifiers.
- **Split Styling System requires Palette Files & Theme Files:** Palettes (`src/styles/palettes/*.css`) define colors/fonts. Themes (`src/styles/themes/*.css`) define radius/shadows/spacing.
- **Build-Time CSS Injection requires JSON Configuration:** Astro pages read `src/data/project.json` to determine which palette/theme CSS to inject.
- **Layout Sets enhance Monolithic Templates:** Wrappers (Set1.jsx, Set2.jsx) provide consistent header/footer to templates.
- **Core Effects Engine enhances Semantic Class System:** Animations and transforms in `tailwind.config.mjs` add richness to semantic utility classes.
- **Multi-Tenant Architecture requires Build-Time CSS Injection, Split Styling System, and JSON Configuration:** Together they enable single codebase → unlimited sites via config changes.

## MVP Definition

### Launch With (v1)

Minimum viable product — what's needed to validate the concept.

- [ ] **Split Styling System** — Separate palette/theme files with CSS custom properties. Enables brand independence from visual language.
- [ ] **RGB Triplet Color Format** — All colors as RGB numbers (`0 120 255`) for Tailwind opacity support. Technical foundation for semantic classes.
- [ ] **2 Themes** — Modern-Dark and Minimal-Light demonstrating maximum visual contrast. Validates architecture flexibility.
- [ ] **6 Brand Palettes** — Cover main local service business types (plumbing, electrical, dental, consulting, moving, cleaning). Validates multi-tenant value.
- [ ] **3 Layout Sets** — Pre-configured header/footer combos (Set1, Set2, Set3). Ensures structural consistency.
- [ ] **HomeV1 Template** — Complete monolithic Home page structure with placeholder content. Demonstrates template system.
- [ ] **Semantic Class System (70+ utilities)** — Tailwind classes mapped to CSS variables. Enables theme/palette swapping without code changes.
- [ ] **Core Effects Engine** — Hover states, basic animations (pulse-slow, blink), 3D transforms (rotate, perspective). Modern, sleek aesthetic.
- [ ] **Build-Time CSS Injection** — Astro pages read `project.json` and inject palette/theme CSS via `fs.readFileSync()`. Zero runtime config loading.
- [ ] **JSON Configuration** — `src/data/project.json` defines palette, theme, template, and content. Single source of truth.
- [ ] **Registry Pattern** — All sections imported from `src/components/registry.js`. No relative imports in templates.
- [ ] **WOFF2 Fonts** — All font files in `public/fonts/` in WOFF2 format. Optimal performance.
- [ ] **Cloudflare Pages Deployment** — Static build deployed to Cloudflare Pages. Validates production readiness.
- [ ] **Local Service Business Placeholder Content** — Nairobi plumbing business example. Demonstrates target use case.

### Add After Validation (v1.x)

Features to add once core is working.

- [ ] **HomeV2 and HomeV3 Templates** — Demonstrate alternative Home page structures. Template versioning validation.
- [ ] **About and Contact Pages** — Complete site flow for multi-page validation.
- [ ] **Additional Palettes** — Cover more business types (HVAC, pest control, landscaping, roofing). Validate palette system scalability.
- [ ] **Advanced Effects** — Glitch, scanlines, cyberpunk effects for v2 design validation.
- [ ] **Performance Monitoring** — Lighthouse CI integration, Core Web Vitals tracking. Validate production performance.

### Future Consideration (v2+)

Features to defer until product-market fit is established.

- [ ] **All 12 Themes** — Expand to Bauhaus, Glassmorphism, Brutalist, Neumorphism, etc. Thorough theme system validation.
- [ ] **Headless CMS Integration** — Sanity, Contentful, or Strapi for non-technical users. Validate demand for visual content editing.
- [ ] **Runtime Theme Switching** — Dark/light mode toggle for end-user preference. Validate multi-theme per deployment use case.
- [ ] **Multi-Site Generation CLI** — Command-line tool to batch-generate multiple sites from config. Validate scale needs.
- [ ] **Theme/Palette Generator UI** — Web-based tool to create custom palettes/themes. Validate self-service demand.

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| Split Styling System (Palette + Theme) | HIGH | MEDIUM | P1 |
| RGB Triplet Color Format | HIGH | LOW | P1 |
| 2 Themes (Modern-Dark, Minimal-Light) | HIGH | MEDIUM | P1 |
| 6 Brand Palettes | HIGH | MEDIUM | P1 |
| 3 Layout Sets | MEDIUM | LOW | P1 |
| HomeV1 Template | HIGH | MEDIUM | P1 |
| Semantic Class System (70+ utilities) | HIGH | MEDIUM | P1 |
| Core Effects Engine | MEDIUM | MEDIUM | P1 |
| Build-Time CSS Injection | HIGH | MEDIUM | P1 |
| JSON Configuration (project.json) | HIGH | LOW | P1 |
| Registry Pattern | MEDIUM | LOW | P1 |
| WOFF2 Fonts | MEDIUM | LOW | P1 |
| Cloudflare Pages Deployment | HIGH | LOW | P1 |
| HomeV2 and HomeV3 Templates | MEDIUM | MEDIUM | P2 |
| About and Contact Pages | MEDIUM | MEDIUM | P2 |
| Additional Palettes (v1.x) | MEDIUM | MEDIUM | P2 |
| Advanced Effects | LOW | MEDIUM | P2 |
| Performance Monitoring | MEDIUM | MEDIUM | P2 |
| All 12 Themes | MEDIUM | HIGH | P3 |
| Headless CMS Integration | MEDIUM | HIGH | P3 |
| Runtime Theme Switching | LOW | MEDIUM | P3 |
| Multi-Site Generation CLI | LOW | MEDIUM | P3 |
| Theme/Palette Generator UI | LOW | HIGH | P3 |

**Priority key:**
- P1: Must have for launch
- P2: Should have, add when possible
- P3: Nice to have, future consideration

## Competitor Feature Analysis

| Feature | Static Site Generators (Hugo, Jekyll) | Modern Frameworks (Next.js, Gatsby) | Our Approach |
|---------|--------------------------------------|--------------------------------------|--------------|
| **Theme System** | Template-based, file organization | CSS-in-JS, component-level | Split architecture: palettes (brand) + themes (visuals). Build-time CSS injection. |
| **Multi-Tenancy** | Requires multiple repositories or config per site | Requires routing, API routes | Single codebase + JSON config → unlimited sites. Zero runtime overhead. |
| **Color Management** | SCSS variables, hex codes | CSS-in-JS objects | CSS custom properties (RGB triplets) with Tailwind mapping for opacity support. |
| **CSS Framework** | Framework-agnostic or Bootstrap | Tailwind, styled-components | Tailwind CSS 3.4.1 with semantic class system (no hardcoded colors). |
| **Styling Approach** | Static CSS files, preprocessors | Component-scoped CSS, CSS modules | Build-time CSS injection + semantic utilities. No runtime config loading. |
| **Performance** | Fast static generation, but heavy themes | Server-side rendering, hydration | Pure static generation with zero runtime. WOFF2 fonts, inline CSS optimization. |
| **Deployment** | Static hosting | Vercel, Netlify with SSR | Cloudflare Pages (global CDN, DDoS protection). Optimized for static. |
| **Content Management** | Markdown, frontmatter | Headless CMS APIs | JSON file system (`src/data/project.json`). Simple, version-controlled. |

## Sources

### Primary (HIGH confidence)
- **Tailwind CSS 3.4.1 Documentation** - RGB color variable format, opacity modifiers, custom animations, 3D transforms, semantic class mapping (verified via WebFetch)
- **Next.js Tailwind CSS Guide** - Tailwind integration patterns, CSS ordering, production build optimization (verified via WebFetch)
- **Astro Styling Documentation** - Scoped styles, CSS variables, build-time CSS injection, external stylesheets (verified via WebFetch)

### Secondary (MEDIUM confidence)
- **PROJECT.md** - Core requirements, constraints, and business context for local service businesses
- **ARCH_RULES.md** - Architecture decisions, directory structure, and coding rules
- **STACK.md** - Technology stack analysis, semantic class system implementation, technical effects engine

### Tertiary (LOW confidence)
- WebSearch for multi-tenant static site generators (unavailable tool - marked for validation)
- Competitor analysis of Hugo, Jekyll, Next.js, Gatsby (based on general knowledge - marked for validation)

---
*Feature research for: Multi-Tenant Static Site Generator*
*Researched: 2026-01-27*
