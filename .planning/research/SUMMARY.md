# Project Research Summary

**Project:** Multi-Tenant Static Site Generator Extension
**Domain:** Static site generator with multi-tenant theming
**Researched:** 2026-01-27
**Confidence:** HIGH

## Executive Summary

This project extends an existing Astro + React + Tailwind architecture to support multiple themes, palettes, layout sets, and template versions for local service businesses. Experts in multi-tenant static sites build this type of system using a **split design architecture** that separates brand identity (palettes: colors, fonts) from visual personality (themes: shapes, effects, animations) via CSS custom properties. The recommended approach is to **extend the existing CSS variable-based theming system** with modular component architecture, using no additional dependencies beyond the current stack (Astro v5.16.9, React v19.2.3, Tailwind v3.4.1). Build-time CSS injection via Node.js `fs` ensures zero runtime overhead and truly static output.

The key risk is **CSS variable format violations and naming collisions** that break Tailwind's opacity modifiers and cause unpredictable visual bugs. Mitigation requires establishing strict RGB triplet format (`255 0 0` not `rgb(255, 0, 0)`), namespace prefixes for palettes/themes, and automated validation via pre-commit hooks. Additionally, **monolithic template duplication** can lead to maintenance nightmares—templates must compose sections from the registry, not copy-paste entire files. The architecture is designed for extensibility: each new palette, theme, layout, or template slots cleanly into the existing build pipeline without requiring changes to other components.

## Key Findings

### Recommended Stack

**Summary:** Current stack is modern, stable, and well-suited for multi-tenant extension. No new dependencies required—extend existing CSS variable-based theming system with modular component architecture. Tailwind v3.4.1 preferred over v4 for stability in this project scope.

**Core technologies:**
- **Astro v5.16.9** — Static site generator framework — Already in use, supports advanced CSS features and component isolation with zero-JavaScript philosophy
- **React v19.2.3** — UI framework for islands — Already in use, latest version with improved performance and component composition
- **Tailwind CSS v3.4.1** — Utility-first CSS framework — Already in use, extensive state variants, animation support, and CSS variable mapping
- **@astrojs/tailwind v6.0.2** — Astro integration for Tailwind — Already in use, handles CSS processing and bundling with build optimization

**Supporting libraries (already installed):**
- **clsx v2.1.1** — Conditional class joining — Use for dynamic class composition with conditional logic
- **tailwind-merge v3.4.0** — Merge Tailwind classes without conflicts — Use for combining utility classes from multiple sources
- **lucide-react v0.562.0** — Icon library — Continue for consistent iconography

### Expected Features

**Summary:** Table stakes center on split theming architecture, semantic class system, and build-time multi-tenancy. Differentiators include RGB triplet color format for opacity support and monolithic templates for developer ergonomics. Anti-features to avoid: runtime theme switching, headless CMS integration, and all 12 themes (ship 2 polished themes instead).

**Must have (table stakes):**
- **Split styling system** — Separates palettes (brand colors/fonts) from themes (visual shapes/effects/animations)
- **RGB triplet color format** — CSS variables as `255 0 0` not `rgb(255, 0, 0)` for Tailwind opacity support (`bg-primary/50`)
- **2 themes** — Modern-Dark and Minimal-Light demonstrating maximum visual contrast
- **6 brand palettes** — Cover local service business types (plumbing, electrical, dental, consulting, moving, cleaning)
- **3 layout sets** — Pre-configured header/footer combos (Set1, Set2, Set3) for structural consistency
- **HomeV1 template** — Complete monolithic Home page structure demonstrating template system
- **Semantic class system (70+ utilities)** — Tailwind classes mapped to CSS variables (`bg-primary`, `text-foreground`, `font-heading`)
- **Core effects engine** — Hover states, basic animations (pulse-slow, blink), 3D transforms
- **Build-time CSS injection** — Astro pages read `project.json` and inject CSS via `fs.readFileSync()`
- **JSON configuration** — `src/data/project.json` defines palette, theme, template, and content
- **Registry pattern** — All sections imported from `src/components/registry.js`, no relative imports
- **WOFF2 fonts** — All font files in WOFF2 format for optimal performance
- **Responsive design** — Mobile-first layouts with Tailwind responsive classes
- **Cloudflare Pages deployment** — Static build deployed to Cloudflare Pages

**Should have (competitive):**
- **Monolithic templates** — Developers get complete page structures wrapped in layout sets, not component puzzles
- **Build-time multi-tenancy** — Single codebase generates unlimited unique websites via config, no CMS or database
- **Local service business focus** — Out-of-box content for plumbers, electricians, dentists, etc.
- **No external dependencies** — Self-contained, no API keys, no vendor lock-in

**Defer (v2+):**
- **HomeV2 and HomeV3 templates** — Add after HomeV1 validates template versioning
- **About and Contact pages** — Add after Home page quality validated
- **Additional palettes** — Cover more business types in v1.x after core system validated
- **Advanced effects (glitch, scanlines)** — Add after core effects validated
- **All 12 themes** — Expand in v2 after 2 polished themes validated
- **Headless CMS integration** — Defer until product-market fit established
- **Runtime theme switching** — Defer until multi-theme per deployment use case validated

### Architecture Approach

**Summary:** Four-layer architecture with build-time CSS injection, registry pattern for component imports, and split styling system. Strict directory structure prevents scope confusion and maintains build predictability. Static imports in Astro pages avoid bundler limitations—never use dynamic imports with string interpolation.

**Major components:**
1. **Build Layer (pages/index.astro)** — Build controller that reads project.json, injects palette/theme CSS via Node.js fs, statically imports all templates, renders selected template with client:load
2. **Presentation Layer (templates/layouts)** — Monolithic templates contain full page HTML structure, layout sets are compositional wrappers combining header/footer variants, templates import layouts (not vice versa)
3. **Component Layer (registry.js)** — Central export point for all UI sections, prevents relative import chaos, templates import from registry only
4. **Style Layer (palettes/themes/tailwind.config.mjs)** — Palettes define brand colors/fonts in RGB triplet format, themes define shapes/shadows/spacing/animations, Tailwind config maps CSS variables to semantic utility classes

**Key patterns:**
- **Split styling system** — Palettes (brand identity) and themes (visual personality) separate, enabling 2 × 6 = 12 visual combinations
- **Build-time CSS injection** — Node.js fs reads CSS files at build time, injects via `<style set:html={...}>`, zero runtime config loading
- **Registry pattern** — `src/components/registry.js` exports nested UI object, templates use `UI.Features.Grid` never relative imports
- **Layout composition** — Layout sets (Set1, Set2, Set3) wrap templates, combine header/footer variants, render children slot
- **Tailwind variable mapping** — `rgb(var(--color-primary) / <alpha-value>)` enables semantic classes with opacity modifiers

### Critical Pitfalls

**Summary:** Top pitfalls center on CSS variable format violations, naming collisions, and architecture pattern violations. Prevention requires automated validation, strict naming conventions, and ESLint rules.

1. **RGB Triplet Format Violation** — CSS variables must use `255 0 0` not `rgb(255, 0, 0)` or `#ff0000` format—Tailwind opacity modifiers (`bg-primary/50`) fail with wrapped values. Prevention: Pre-commit hook with regex validation `^\d{1,3}\s\d{1,3}\s\d{1,3}$`, ESLint rule to catch `rgb()` wrappers or hex codes.

2. **Palette/Theme Variable Name Collisions** — Similar variable names across palette/theme files cause unpredictable visual bugs due to cascade order. Prevention: Strict namespace prefixes (`--p-*` for palettes, `--t-*` for themes), build-time checker for conflicts, variable naming schema document.

3. **Build-Time CSS Injection Race Conditions** — File modifications during build can cause stale CSS or partial file reads. Prevention: Validate file content matches expected schema after read, add checksum validation, log warnings if timestamp changed during build.

4. **Monolithic Template Duplication Hell** — Copying entire template files creates massive code duplication—changes must be manually replicated. Prevention: Extract shared sections to registry, templates should compose sections not duplicate HTML, "monolithic" means self-contained not copy-paste.

5. **Semantic Class Mapping Gaps** — Developers use hardcoded colors when semantic classes don't exist, defeating theming system. Prevention: Complete semantic class schema, generate Tailwind config from schema file, build-time validation scans for non-semantic classes, custom ESLint rule rejects hardcoded classes.

6. **Template Map Key Mismatches** — `project.json` template key doesn't match `TEMPLATES` object keys causes fallback to default or build errors. Prevention: TypeScript interface for valid template names, build-time check `if (!TEMPLATES[templateKey]) throw error`, extract template keys to constants.

7. **CSS Variable Cascade Leaks** — Variables leak to unintended elements due to insufficient scoping. Prevention: Scope variables by data attribute `[data-theme="modern-dark"]`, use `@property` with `inherits: false`, define clear variable scopes (global vs theme-specific).

8. **Registry Import Pattern Breakdown** — Bypassing registry with relative imports breaks architecture and creates circular dependencies. Prevention: ESLint rule banning relative imports in templates, pre-commit hook checking `import.*from '\.\./` in template files, build fails if non-registry imports detected.

9. **Layout Set Wrapper Mismatch** — Template wrapped in wrong layout set causes header/footer inconsistency. Prevention: Define layout set interface with compatible templates array, build-time validation checks compatibility, document compatibility matrix.

10. **Tailwind Configuration Drift** — Tailwind config diverges from CSS variables, utilities map to non-existent variables. Prevention: Generate `tailwind.config.mjs` from schema file, build step validates config matches CSS declarations, CI check ensures sync.

## Implications for Roadmap

Based on research, suggested phase structure:

### Phase 1: Foundation
**Rationale:** Foundation must address critical pitfalls (RGB format, variable naming, semantic class gaps) before implementing features. Validation infrastructure prevents cascading bugs. Establish strict conventions early.
**Delivers:** CSS variable format validation, namespace schema, semantic class mapping system, registry pattern enforcement, Tailwind config generation pipeline
**Addresses:** RGB Triplet Format Violation, Palette/Theme Variable Name Collisions, Semantic Class Mapping Gaps, CSS Variable Cascade Leaks, Registry Import Pattern Breakdown, Tailwind Configuration Drift
**Avoids:** Configuration conflicts and cascade issues that would break all downstream work

### Phase 2: Core Architecture
**Rationale:** After foundation validation in place, implement core architecture patterns that enable multi-tenant system. Build-time CSS injection and template system are technical foundation for everything else.
**Delivers:** Build-time CSS injection with validation, template map with TypeScript interfaces, monolithic HomeV1 template, layout compatibility matrix, registry pattern implementation, layout sets (Set1, Set2, Set3)
**Uses:** Astro v5.16.9 build layer, React v19.2.3 component layer, Node.js fs for CSS reading
**Implements:** Pattern 1: Build-Time CSS Injection, Pattern 2: Registry Pattern, Pattern 3: Layout Composition, Pattern 6: Monolithic Templates
**Avoids:** Build-Time CSS Injection Race Conditions, Template Map Key Mismatches, Layout Set Wrapper Mismatch

### Phase 3: Split Styling System
**Rationale:** Palette and theme files depend on foundation validation (RGB format, namespace prefixes) and are injected by core architecture. This is the visual system that delivers multi-tenant value.
**Delivers:** 2 themes (Modern-Dark, Minimal-Light), 6 brand palettes (local service business types), CSS variable injection working end-to-end, Tailwind semantic class system (70+ utilities), core effects engine
**Addresses:** All styling architecture, visual differentiation, theming validation
**Avoids:** Variable name collisions, CSS cascade leaks

### Phase 4: Template Expansion & Deployment
**Rationale:** After core system validated, expand templates and validate multi-tenant generation. Deployment confirms production readiness. Phase depends on all previous work.
**Delivers:** HomeV2 and HomeV3 templates, About and Contact pages, Cloudflare Pages deployment, performance monitoring, local service business placeholder content
**Addresses:** Template versioning, multi-page flow, production validation
**Avoids:** Monolithic Template Duplication Hell (templates compose sections via registry)

### Phase Ordering Rationale

- **Foundation first** because all other phases depend on CSS variable format and naming conventions—fixing later would require refactoring everything
- **Core Architecture second** because styling system needs build infrastructure (CSS injection, template selection) to work
- **Split Styling System third** because it's injected by core architecture and requires foundation validation
- **Template Expansion fourth** because templates consume all previous layers (layout sets, semantic classes, registry components)

**Grouping rationale:**
- Foundation groups validation infrastructure (all pitfalls prevented at once)
- Core Architecture groups build patterns (injection, registry, composition)
- Split Styling System groups visual assets (palettes, themes, effects)
- Template Expansion groups content production and deployment

### Research Flags

**Phases likely needing deeper research during planning:**
- **Phase 1:** "Build validation pipeline" — Need to research pre-commit hook implementation, ESLint custom rule development for CSS variable validation
- **Phase 3:** "6 local service business palettes" — Need industry research for color psychology by business type (plumbers, electricians, dentists, etc.)
- **Phase 4:** "Cloudflare Pages deployment" — Need to verify Astro adapter configuration and build optimization for this specific hosting platform

**Phases with standard patterns (skip research-phase):**
- **Phase 2:** "Core Architecture" — Well-documented patterns from existing codebase, Astro and Tailwind official docs provide clear guidance
- **Phase 3:** "Core effects engine" — Tailwind animations and 3D transforms are standard utilities, no niche patterns required

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Based on official Tailwind/Astro documentation and existing working implementation in codebase |
| Features | MEDIUM | Feature prioritization based on competitor analysis (marked for validation), MVP definition is clear but some table stakes assumed from industry patterns |
| Architecture | HIGH | All patterns verified against current codebase (ARCH_RULES.md, existing files) and best practices from official docs |
| Pitfalls | HIGH | Based on CSS cascade rules, Tailwind behavior documented in official docs, and common Node.js patterns |

**Overall confidence:** HIGH

### Gaps to Address

- **Local service business palette research** — Need industry-specific color psychology validation for 6 business types (not technically validated, assumed based on general knowledge). Handle: During Phase 3 planning, research competitor color schemes and interview local business owners or search for industry color studies.
- **Cloudflare Pages Astro integration** — Need to verify Astro adapter configuration and build settings. Handle: During Phase 4 planning, test deployment with minimal site and document exact configuration.
- **Build-time CSS injection performance** — Unclear if reading multiple CSS files with `fs.readFileSync()` scales to 50+ palettes/themes. Handle: Monitor build times in Phase 2, implement parallel file reads or caching if needed (not blocking for v1 scope of 6 palettes × 2 themes).

## Sources

### Primary (HIGH confidence)
- **Tailwind CSS 3.4.1 Documentation** — CSS variable mapping, opacity modifiers, custom animations, 3D transforms, semantic class mapping
- **Astro Styling Documentation** — Scoped styles, CSS variables, build-time CSS injection, define:vars directive, class:list usage
- **MDN - Using CSS custom properties (variables)** — CSS custom properties API, inheritance, scoping, @property at-rule
- **Cloudflare Deployment Guide** — Static site deployment to Cloudflare Pages, build configuration, adapter integration

### Secondary (MEDIUM confidence)
- **Existing project codebase analysis** — Examined Gold-Orange-Poppins-Roboto-Athletic.css, Corporate-Trust-Luxe.css, Set1.jsx, project.json structure to verify patterns
- **PROJECT.md** — Core requirements, constraints, and business context for local service businesses
- **ARCH_RULES.md** — Architecture decisions, directory structure, and coding rules (stack analysis verified these are followed)
- **CSS-Tricks - CSS Custom Properties and Theming** — Real-world theming patterns, common issues, best practices
- **Tailwind CSS v3.4.1 release notes** — Confirmed stable version with all needed features

### Tertiary (LOW confidence)
- **Competitor analysis** — Hugo, Jekyll, Next.js, Gatsby feature comparison based on general knowledge, marked for validation during requirements phase
- **Local service business color psychology** — Assumed based on industry patterns, needs research during Phase 3 planning
- **Multi-tenant static site generator best practices** — Based on general principles, not specifically validated for 50+ site scale

---
*Research completed: 2026-01-27*
*Ready for roadmap: yes*
