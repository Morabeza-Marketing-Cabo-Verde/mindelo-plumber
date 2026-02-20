# Roadmap: Multi-Tenant Static Site Generator

## Overview

This roadmap transforms the Multi-Tenant Static Site Generator from concept to production-ready system by establishing validation infrastructure first, then implementing core architecture, styling system, template system, and final deployment. The approach prevents cascading bugs through early validation, enables flexible multi-tenancy via split theming architecture, and delivers a Home page demonstration with contrasting themes.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation** - Validation infrastructure and strict conventions ✅
- [ ] **Phase 2: Core Architecture** - Build-time CSS injection and registry pattern
- [ ] **Phase 3: Split Styling System** - Themes, palettes, and semantic classes
- [ ] **Phase 4: Template & Content** - Home page templates and JSON-driven content
- [ ] **Phase 5: Deployment** - Cloudflare Pages deployment and optimization
- [ ] **Phase 10: About & Contact Pages Extension** - Enhanced templates with Motion, social media, and SEO

## Phase Details

### Phase 1: Foundation

**Goal**: Establish validation infrastructure and strict conventions to prevent cascading CSS variable and architecture bugs

**Depends on**: Nothing (first phase)

**Requirements**: None (infrastructure phase, enables all downstream work)

**Success Criteria** (what must be TRUE):
  1. RGB triplet format validation catches invalid color formats before build
  2. Namespace prefix schema prevents palette/theme variable name collisions
  3. Registry pattern enforcement prevents relative imports in templates
  4. Semantic class mapping prevents hardcoded Tailwind classes in components
     5. Tailwind configuration generation matches CSS variable declarations
   6. Cross-browser testing validates rendering in all modern browsers
   7. Theme/palette compatibility validates both themes work with all 6 palettes
   8. All semantic classes render correctly with no hardcoded colors

**Plans**: 9 plans (5 original + 4 gap closure)

Plans:
- [x] 01-01: RGB triplet format validation and namespace schema — ✅ Completed
- [x] 01-02: Registry pattern enforcement and ESLint rules — ✅ Completed
- [x] 01-03: Semantic class mapping system and Tailwind config generation — ✅ Completed
- [x] 01-04: Cross-browser testing infrastructure — ✅ Completed
- [x] 01-05: Theme-palette compatibility validation — ✅ Completed
- [ ] 01-06: Restructure modern-dark.css for split architecture — 🔧 Gap closure
- [ ] 01-07: Create minimal-light theme — 🔧 Gap closure
- [ ] 01-08: Create 4 additional brand palettes — 🔧 Gap closure
- [ ] 01-09: Add dev script and verify cross-browser tests — 🔧 Gap closure

### Phase 2: Core Architecture

**Goal**: Implement build-time CSS injection, layout sets, and registry pattern to enable multi-tenant architecture

**Depends on**: Phase 1

**Requirements**: LAYOUT-01, LAYOUT-02, BUILD-01

**Success Criteria** (what must be TRUE):
  1. Astro build controller reads project.json and injects palette/theme CSS via Node.js fs
  2. Layout sets (Set1, Set2, Set3) provide distinct header/footer combinations
  3. Registry pattern exports all UI sections from single entry point (no relative imports)
  4. Build-time validation checks template keys match available templates
  5. Layout compatibility matrix ensures templates pair with compatible layout sets

**Plans**: 3 plans

Plans:
- [x] 02-01: Build-time CSS injection pipeline with validation — ✅ Completed
- [x] 02-02: Registry pattern implementation and UI exports — ✅ Completed
- [x] 02-03: Layout sets (Set1, Set2, Set3) with compatibility matrix — ✅ Completed

### Phase 3: Split Styling System

**Goal**: Create themes, palettes, and semantic class system delivering flexible visual differentiation

**Depends on**: Phase 2

**Requirements**: THEME-01, THEME-02, PALETTE-01, STYLE-01

**Success Criteria** (what must be TRUE):
  1. Modern-Dark theme demonstrates dark mode visual patterns (shapes, effects, spacing)
  2. Minimal-Light theme demonstrates light mode visual patterns (clean, spacious, minimal)
  3. Six brand palettes cover local service business types (plumbing, electrical, dental, consulting, moving, cleaning)
  4. 70+ semantic Tailwind utilities map to CSS variables (bg-primary, text-foreground, font-heading)
  5. Effects engine provides hover states, basic animations (pulse-slow, blink), and 3D transforms

**Plans**: 3 plans

Plans:
- [ ] 03-01: Two themes (Modern-Dark, Minimal-Light) with effect definitions
- [ ] 03-02: Six brand palettes with RGB triplet color format and business-appropriate schemes
- [ ] 03-03: Semantic class system (70+ utilities) and effects engine

### Phase 4: Template & Content

**Goal**: Create Home page templates with JSON-driven content demonstrating multi-tenant generation

**Depends on**: Phase 3

**Requirements**: LAYOUT-03, TMPL-01, BUILD-02, CONTENT-01

**Success Criteria** (what must be TRUE):
  1. HomeV1, HomeV2, and HomeV3 templates demonstrate distinct page structures
  2. Templates are monolithic (full page structure) wrapped in layout sets
  3. JSON-driven content system reads from project.json and populates templates
  4. designHints ensure content elements display correctly with different themes
  5. Placeholder content demonstrates Nairobi plumbing business with realistic sections

**Plans**: 3 plans

Plans:
- [ ] 04-01: Monolithic Home page templates (HomeV1, HomeV2, HomeV3)
- [ ] 04-02: JSON-driven content system with designHints
- [ ] 04-03: Local business placeholder content (Nairobi plumbing)

### Phase 5: Deployment

**Goal**: Deploy to Cloudflare Pages with optimized static assets and production-ready performance

**Depends on**: Phase 4

**Requirements**: DEPLOY-01

**Success Criteria** (what must be TRUE):
  1. Site deploys successfully to Cloudflare Pages with build pipeline configured
  2. Static assets (CSS, JS, fonts, images) optimized for production performance
  3. WOFF2 fonts load with optimal size and rendering quality
  4. Build process completes without errors and produces valid static HTML
  5. Published site renders correctly in browsers with all themes and palettes working

**Plans**: 2 plans

Plans:
- [ ] 05-01-PLAN.md — Cloudflare Pages deployment configuration
- [ ] 05-02-PLAN.md — Static asset optimization and production validation

### Phase 10: About & Contact Pages Extension

**Goal**: Create About and Contact pages with modern animations, enhanced accessibility, and production-ready features

**Depends on**: Phase 5

**Requirements**: Motion animation library, social media integration, Open Graph/Twitter Card meta tags

**Success Criteria** (what must be TRUE):
  1. 3 About Page Templates (AboutV1, AboutV2, AboutV3) work with all themes and palettes
  2. 3 Contact Page Templates (ContactV1, ContactV2, ContactV3) work with all themes and palettes
  3. Contact Forms on All Home Pages with Render integration and success/error states
  4. 2 New Themes (Iconic-Motion-Modern, SVG-Animated-Gradient) with Motion animations
  5. 2 New Palettes (Rose-Indigo, Violet-Fuchsia) in RGB triplet format
  6. Social Media Integration with Facebook, Instagram, Twitter, LinkedIn links
  7. Image Optimization with alt text format "[company name] - [description]"
  8. Motion Animation Integration with scroll-triggered effects and reduced-motion support
  9. SEO Enhancement with JSON-LD structured data for all 9 page types
  10. Performance & Accessibility with Lighthouse 90+ score and WCAG compliance

**Plans**: 7 plans

Plans:
- [ ] 10-01-PLAN.md — Motion library installation and reduced-motion support
- [ ] 10-02-PLAN.md — Social media icon links component with accessibility
- [ ] 10-03-PLAN.md — React contact form with validation and success/error states
- [ ] 10-04-PLAN.md — Social media integration in header/footer components
- [ ] 10-05-PLAN.md — Open Graph and Twitter Card meta tags on all pages
- [ ] 10-06-PLAN.md — Motion scroll-triggered animations in templates
- [ ] 10-07-PLAN.md — Documentation, validation, and performance testing

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5 → 10

  | Phase | Plans Complete | Status | Completed |
  |-------|----------------|--------|-----------|
  | 1. Foundation | 5/5 | Phase complete | 2026-01-27 (01-05) |
  | 2. Core Architecture | 3/3 | Phase complete | 2026-01-27 (02-03) |
  | 3. Split Styling System | 3/3 | Phase complete | 2026-01-27 (03-03) |
  | 4. Template & Content | 3/3 | Phase complete | 2026-01-27 (04-03) |
  | 5. Deployment | 0/2 | Planned | - |
  | 10. About & Contact Pages Extension | 0/7 | Planned | - |
