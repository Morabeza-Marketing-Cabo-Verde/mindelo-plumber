# Requirements: Multi-Tenant Static Site Generator

**Defined:** 2026-01-27
**Core Value:** Generate complete, production-ready static websites through a flexible JSON-driven configuration system with rich semantic styling and effects.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Themes

- [ ] **THEME-01**: Two fully functional themes (Modern-Dark and Minimal-Light) with complete effect systems
- [ ] **THEME-02**: Effects engine with hover states, basic animations, and interactive feedback

### Palettes

- [ ] **PALETTE-01**: Six brand palettes tailored to local service businesses (plumbers, electricians, dentists, consultants, etc.)

### Layouts

- [ ] **LAYOUT-01**: Three layout sets (Set1, Set2, Set3) with distinct header/footer combinations
- [ ] **LAYOUT-02**: Registry pattern for component imports (no relative paths in templates)
- [ ] **LAYOUT-03**: Monolithic templates wrapped in layout sets

### Templates

- [ ] **TMPL-01**: Home page with three layout variants (HomeV1, HomeV2, HomeV3) demonstrating different structures

### Styling

- [ ] **STYLE-01**: Rich semantic class system (70+ utilities) enabling theme-specific effects via CSS classes

### Build

- [ ] **BUILD-01**: Astro page manager injecting palette + theme CSS at build time
- [ ] **BUILD-02**: JSON-driven content system with designHints for theme compatibility

### Content

- [ ] **CONTENT-01**: Placeholder content demonstrating local business (plumbing in Nairobi, Kenya)

### Deployment

- [ ] **DEPLOY-01**: Deployed to Cloudflare Pages with static assets optimized

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Advanced Features

- **ADV-01**: About and Contact pages
- **ADV-02**: Additional 10 themes (expanding beyond initial 2)
- **ADV-03**: Advanced effects (glitch, scanlines, cyberpunk)
- **ADV-04**: Headless CMS integration

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Runtime theme switching | Static-only architecture, build-time multi-tenancy |
| User accounts and authentication | Static public websites only |
| Dynamic features or databases | No server-side rendering or API calls |
| All 12 themes | Focus on 2 polished themes to demonstrate architecture |
| Advanced effects in v1 | Keep v1 clean, add in v2 after validation |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| THEME-01 | Phase 3 | Pending |
| THEME-02 | Phase 3 | Pending |
| PALETTE-01 | Phase 3 | Pending |
| LAYOUT-01 | Phase 2 | Pending |
| LAYOUT-02 | Phase 2 | Pending |
| LAYOUT-03 | Phase 4 | Pending |
| TMPL-01 | Phase 4 | Pending |
| STYLE-01 | Phase 3 | Pending |
| BUILD-01 | Phase 2 | Pending |
| BUILD-02 | Phase 4 | Pending |
| CONTENT-01 | Phase 4 | Pending |
| DEPLOY-01 | Phase 5 | Pending |

**Coverage:**
- v1 requirements: 12 total
- Mapped to phases: 12
- Unmapped: 0 ✓

---
*Requirements defined: 2026-01-27*
*Last updated: 2026-01-27 after roadmap creation*
