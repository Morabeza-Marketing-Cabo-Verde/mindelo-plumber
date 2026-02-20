# Multi-Tenant Static Site Generator

## What This Is

A high-end static site generator that produces production-quality websites with maximum flexibility and reusability. The system combines multiple layers—themes, palettes, templates, and layout sets—to create unique website experiences for local service businesses. V1 focuses on the Home page with 2 contrasting themes demonstrating the architecture's potential.

## Core Value

Generate complete, production-ready static websites through a flexible JSON-driven configuration system with rich semantic styling and effects.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] **CORE-01**: Two fully functional themes (Modern-Dark and Minimal-Light) with complete effect systems
- [ ] **CORE-02**: Six brand palettes tailored to local service businesses (plumbers, electricians, dentists, consultants, etc.)
- [ ] **CORE-03**: Three layout sets (Set1, Set2, Set3) with distinct header/footer combinations
- [ ] **CORE-04**: Home page with three layout variants (HomeV1, HomeV2, HomeV3) demonstrating different structures
- [ ] **CORE-05**: Rich semantic class system (70+ utilities) enabling theme-specific effects via CSS classes
- [ ] **CORE-06**: Effects engine with hover states, basic animations, and interactive feedback
- [ ] **CORE-07**: JSON-driven content system with designHints for theme compatibility
- [ ] **CORE-08**: Astro page manager injecting palette + theme CSS at build time
- [ ] **CORE-09**: Placeholder content demonstrating local business (plumbing in Nairobi, Kenya)
- [ ] **CORE-10**: Deployed to Cloudflare Pages with static assets optimized
- [ ] **CORE-11**: Registry pattern for component imports (no relative paths in templates)
- [ ] **CORE-12**: Monolithic templates wrapped in layout sets

### Out of Scope

- **About and Contact pages** — Deferred to v2 to focus on Home page quality first
- **Advanced effects** — Glitch, scanlines, cyberpunk effects deferred to v2 (keep v1 clean)
- **All 12 themes** — Only 2 themes for v1 (demonstrate architecture, not exhaust it)
- **CMS integration** — JSON file system only (no headless CMS, databases)
- **Dynamic features** — No runtime theme switching, user accounts, or database queries
- **Authentication** — Static public websites only

## Context

**Technical Environment:**
- Node.js 18.20.8 || ^20.3.0 || >=22.0.0
- Astro 5.16.9 as build tool and SSG
- React 19.2.3 for component architecture
- Tailwind CSS 3.4.1 with RGB variable mapping for opacity support
- WOFF2 fonts for optimal performance

**Architecture Decisions:**
- **Split styling system:** Palettes control brand (colors/fonts), themes control visuals (shapes/effects/animations)
- **RGB triplet format:** Colors defined without `rgb()` wrapper to enable Tailwind opacity modifiers (e.g., `bg-primary/50`)
- **Build-time CSS injection:** Astro pages read palette/theme CSS via Node.js `fs` and inject as inline styles
- **Monolithic templates:** Each template contains full page structure, wrapped in layout sets
- **Registry pattern:** All section components imported from `src/components/registry.js` (no relative paths)

**Design Philosophy:**
- **Modern & sleek:** Contemporary design with clean lines and standout elements
- **Semantic classes only:** No hardcoded colors in React components—everything maps to CSS variables
- **Multi-tenant architecture:** Same codebase generates multiple unique websites through different configurations
- **Accessibility-first:** WCAG AA contrast ratios documented in palettes, respects `prefers-reduced-motion`

**Business Context:**
- **Target audience:** Local service businesses and SMBs in Kenya and globally
- **Use cases:** Plumbers, electricians, dentists, consultants, movers, etc.
- **Example deployment:** Nairobi plumbing business placeholder content
- **Quality focus:** Build robust, maintainable system before scaling to full feature set

## Constraints

- **Tech stack:** Astro + React + Tailwind CSS fixed (no alternative frameworks in v1)
- **Static-only:** No server-side rendering, no databases, no runtime API calls
- **CSS variable format:** MUST use RGB triplets (e.g., `255 0 0`) without `rgb()` wrapper
- **File structure:** Follow strict directory structure defined in ARCH_RULES.md
- **Registry pattern:** Templates MUST import from `src/components/registry.js`, not relative paths
- **Performance:** WOFF2 fonts only, minimal CSS file sizes, optimized assets
- **Deployment:** Cloudflare Pages (static hosting)
- **No external services:** No headless CMS, CDN for fonts, or third-party APIs
- **Semantic classes:** All styling through Tailwind config mapping to CSS variables

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Start with 2 themes instead of 12 | Demonstrate architecture with quality vs. quantity | — Pending |
| Focus on Home page only for v1 | Ship one perfect page before expanding scope | — Pending |
| Core effects only for v1 (no glitch/scanlines) | Keep implementation clean, add advanced effects in v2 | — Pending |
| 6 palettes for local service businesses | Cover main client types (plumbers, electricians, dentists, etc.) | — Pending |
| Modern-Dark + Minimal-Light theme pair | Show maximum visual contrast in v1 | — Pending |
| Quality over urgency for timeline | Build robust foundation before scaling | — Pending |
| Cloudflare Pages deployment | Static hosting with global CDN, perfect for this use case | — Pending |

---
*Last updated: 2026-01-26 after initialization*
