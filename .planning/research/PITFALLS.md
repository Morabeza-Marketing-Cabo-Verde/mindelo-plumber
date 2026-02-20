# Pitfalls Research

**Domain:** Multi-Tenant Static Site Generator with Split Styling System
**Researched:** 2026-01-27
**Confidence:** MEDIUM

## Summary

Research focused on implementation mistakes, performance pitfalls, maintainability issues, and edge cases for multi-tenant static site generators with split styling systems (palettes vs themes), CSS variable mapping, build-time injection, monolithic templates, and semantic class systems.

Key areas investigated:
- CSS custom properties (RGB triplet format, inheritance, scoping)
- Tailwind CSS integration with custom variables
- Split styling architecture (palette/theme separation)
- Build-time CSS injection patterns
- Monolithic template management
- Semantic class mapping

**Primary recommendation:** Establish strict naming conventions, validation pipelines, and automated testing to prevent configuration conflicts and cascade issues before they manifest in production builds.

## Critical Pitfalls

### Pitfall 1: RGB Triplet Format Violation

**What goes wrong:**
CSS variables defined with incorrect format break Tailwind opacity modifiers. When colors use `#hex` or `rgb()` wrapper format, Tailwind's `bg-primary/50` syntax fails to compile or renders incorrectly.

**Why it happens:**
- Developers used to hex codes or `rgb(255, 0, 0)` format
- Tailwind requires RGB triplets without wrapper: `255 0 0`
- Format mismatch causes Tailwind to treat variable as string, not color space
- Without proper format, `rgb(var(--color-primary) / 0.5)` becomes invalid CSS

**How to avoid:**
1. Create pre-commit hook or build-time validation for CSS variable format
2. Enforce schema validation in palette/theme files (regex check for `^\d{1,3}\s\d{1,3}\s\d{1,3}$`)
3. Document format requirement prominently in ARCH_RULES.md with examples
4. Add ESLint/Stylelint custom rule to catch `rgb()` wrappers or hex codes

**Warning signs:**
- Build warnings about invalid CSS values
- Tailwind opacity modifiers (e.g., `/50`, `/75`) not working
- Colors appearing as fallback value (black/white) instead of intended color
- Console errors: "invalid color value" in browser dev tools

**Phase to address:** Phase 1: Foundation - Setup validation infrastructure before creating palettes/themes

---

### Pitfall 2: Palette/Theme Variable Name Collisions

**What goes wrong:**
When multiple palette/theme files use similar or conflicting variable names, unexpected visual bugs occur. Variables from injected CSS override each other in unpredictable ways due to cascade order.

**Why it happens:**
- Both palette and theme files inject CSS into same scope
- Naming convention not enforced (e.g., `--radius` defined in both)
- Browser uses last defined value, which depends on file concatenation order
- No namespace separation between palettes (colors/fonts) and themes (shapes/effects)

**How to avoid:**
1. Establish strict namespace prefixes:
   - Palettes: `--p-*` (e.g., `--p-primary`, `--p-font-heading`)
   - Themes: `--t-*` (e.g., `--t-radius`, `--t-shadow-md`)
2. Create variable naming schema document listing all reserved names
3. Implement build-time checker for variable name conflicts
4. Use CSS scope (`@scope` or specific selectors) to isolate injection points

**Warning signs:**
- One theme's shadows affecting another theme's borders
- Font variables from palette affecting theme-specific border-radius
- Inconsistent rendering when switching between themes/palettes
- DevTools shows variables overriding from unexpected source

**Phase to address:** Phase 1: Foundation - Define namespace schema and validation

---

### Pitfall 3: Build-Time CSS Injection Race Conditions

**What goes wrong:**
Astro pages reading palette/theme files via `fs.readFileSync()` during build can get incorrect file content if files are being modified simultaneously. Result: stale CSS cached or partial file reads.

**Why it happens:**
- No file watching/locking mechanism in build process
- Multiple build processes or hot reload triggering simultaneously
- File system cache not invalidated between reads
- `fs` operations aren't atomic, leading to read-during-write scenarios

**How to avoid:**
1. Validate file content matches expected schema after read
2. Add checksum validation: read file, compute hash, verify before injection
3. Implement retry logic with exponential backoff for file read failures
4. Use build-time only file reads (no runtime `fs` access)
5. Log warnings if file modified timestamp changed during build

**Warning signs:**
- Colors render differently between builds without code changes
- Intermittent missing styles after hot reload
- Build succeeds but output CSS differs from source files
- "ENOENT" or permission errors during `fs.readFileSync()`

**Phase to address:** Phase 2: Core Architecture - Add robust file reading with validation

---

### Pitfall 4: Monolithic Template Duplication Hell

**What goes wrong:**
Creating multiple template versions (HomeV1, HomeV2, HomeV3) by copying entire file content leads to massive code duplication. Changes to shared sections must be manually replicated across all templates, leading to drift.

**Why it happens:**
- Misunderstanding of "monolithic" requirement as "copy-paste"
- No shared section extraction for reusable components
- Templates treated as independent rather than composable
- Fear of breaking layout sets driving full-file duplication

**How to avoid:**
1. Clarify "monolithic" means "self-contained structure", not "no shared code"
2. Identify truly unique sections vs. reusable sections
3. Extract shared sections to `src/components/sections/` registry
4. Templates should compose sections, not duplicate section HTML
5. Use layout sets for header/footer consistency, not section duplication

**Warning signs:**
- Same hero section code appears in HomeV1, HomeV2, HomeV3
- Bug fixes applied to one template but not others
- File sizes growing linearly with each new template version
- `git diff` shows identical sections across multiple files

**Phase to address:** Phase 2: Core Architecture - Refactor template structure before scaling

---

### Pitfall 5: Semantic Class Mapping Gaps

**What goes wrong:**
Developers use hardcoded colors or unmapped classes because semantic classes don't exist in Tailwind config. This defeats the purpose of the split styling system and causes palette/theme coupling.

**Why it happens:**
- Tailwind config incomplete (missing semantic class definitions)
- New semantic class added to components but not in `tailwind.config.mjs`
- Developers fall back to `bg-blue-500` when semantic `bg-primary` doesn't exist
- No automated check for class existence during development

**How to avoid:**
1. Define complete semantic class schema in ARCH_RULES.md with examples
2. Generate Tailwind config programmatically from schema file
3. Add build-time validation: scan components for non-semantic classes
4. Create custom ESLint rule to reject hardcoded Tailwind classes
5. Document all allowed semantic classes with their variable mappings

**Warning signs:**
- Hex codes or arbitrary values like `bg-[#ff0000]` in component files
- `tailwind.config.mjs` missing semantic color/font/spacing definitions
- Theme switching not changing specific UI elements (still using hardcoded colors)
- Linting warnings about unknown utility classes

**Phase to address:** Phase 1: Foundation - Complete semantic class schema and validation

---

### Pitfall 6: Template Map Key Mismatches

**What goes wrong:**
Template selection fails at runtime because `project.json` template key doesn't match `TEMPLATES` object keys. Results in fallback to default template or build errors.

**Why it happens:**
- No TypeScript/interface validation for template keys
- Keys defined in `TEMPLATES` map but added to `project.json`
- Manual key entry leads to typos (e.g., "HomeV1" vs "Homev1")
- No build-time verification that selected template exists

**How to avoid:**
1. Create TypeScript interface for valid template names
2. Add build-time check: `if (!TEMPLATES[templateKey]) throw error`
3. Extract template keys to constants file and import everywhere
4. Implement template validation in pre-build script
5. Document all valid template combinations with their requirements

**Warning signs:**
- "Cannot render undefined" or "Template not found" errors
- Fallback template rendering when expecting specific version
- `project.json` references template that doesn't exist in codebase
- Adding new template file doesn't enable it (must update multiple places)

**Phase to address:** Phase 2: Core Architecture - Build template validation system

---

### Pitfall 7: CSS Variable Cascade Leaks

**What goes wrong:**
CSS variables defined in one scope leak to unintended elements due to insufficient scoping. Theme-specific variables (e.g., `--shadow-md`) affect other theme components, causing visual inconsistency.

**Why it happens:**
- All palette/theme CSS injected into `:root` or global scope
- No scoping via data attributes or specific selectors
- Variables inherit to all descendants regardless of intended use
- `@property` at-rule not used to control inheritance

**How to avoid:**
1. Scope variables by data attribute: `[data-theme="modern-dark"] { ... }`
2. Use `@property` with `inherits: false` for non-inheriting variables
3. Define clear variable scopes in CSS architecture:
   - Global: typography, spacing (inherited)
   - Theme-specific: shadows, borders, effects (non-inherited)
4. Add CSS reset between theme/palette blocks
5. Test variable inheritance in isolated DOM elements

**Warning signs:**
- Changing theme affects pages using different themes
- Theme variables persisting after theme switch
- `getComputedStyle()` shows inherited variables where they shouldn't
- Visual artifacts from previous theme in newly loaded theme

**Phase to address:** Phase 1: Foundation - Define CSS scoping strategy

---

### Pitfall 8: Registry Import Pattern Breakdown

**What goes wrong:**
Developers bypass registry pattern and use relative imports directly. Breaks architecture rules, leads to circular dependencies, and makes refactoring impossible.

**Why it happens:**
- Registry pattern documentation not enforced or not understood
- Developers want "quick" import rather than going through registry
- No automated check enforcing registry usage
- Template examples showing wrong import pattern

**How to avoid:**
1. Implement ESLint custom rule banning relative imports in templates
2. Add pre-commit hook checking for `import.*from '\.\./` in template files
3. Document registry pattern with clear examples in ARCH_RULES.md
4. Create VS Code snippet/extension for registry imports only
5. Build fails if non-registry imports detected

**Warning signs:**
- Direct imports like `import Hero from '../../components/sections/Hero.jsx'`
- Circular dependency warnings from bundler
- Moving component requires updating multiple template files
- ESLint not configured to catch import violations

**Phase to address:** Phase 1: Foundation - Enforce registry pattern with tooling

---

### Pitfall 9: Layout Set Wrapper Mismatch

**What goes wrong:**
Template wrapped in wrong layout set (e.g., `HomeV3` using `Set1` with `HeaderV1`). Causes header/footer inconsistency and breaks layout switching logic.

**Why it happens:**
- Layout sets not clearly documented with their component versions
- No TypeScript/interface validation for layout-to-template compatibility
- Manual selection leads to wrong wrapper
- Templates don't document which layout sets they're compatible with

**How to avoid:**
1. Define layout set interface with components:
   ```typescript
   interface LayoutSet {
     Header: React.Component;
     Footer: React.Component;
     compatibleTemplates: string[];
   }
   ```
2. Add build-time validation: check template against layout's `compatibleTemplates`
3. Document compatibility matrix in ARCH_RULES.md
4. Auto-select layout based on template requirements
5. Fail build if incompatible combination detected

**Warning signs:**
- Header/footer styles mismatch selected theme
- Layout components throwing errors from unexpected props
- Switching template doesn't update header/footer
- Design inconsistencies between page sections and wrapper

**Phase to address:** Phase 2: Core Architecture - Build layout compatibility validation

---

### Pitfall 10: Tailwind Configuration Drift

**What goes wrong:**
`tailwind.config.mjs` semantic class definitions diverge from actual CSS variables. Tailwind generates utilities that map to non-existent variables, resulting in broken styles.

**Why it happens:**
- Manual updates to one (CSS files or config) without updating the other
- No single source of truth for variable names
- New semantic classes added to config but not CSS files (or vice versa)
- No automated synchronization between CSS and config

**How to avoid:**
1. Generate `tailwind.config.mjs` from schema file (DRY principle)
2. Add build step that validates config matches CSS variable declarations
3. Use TypeScript for config type safety
4. Create documentation linking semantic classes to their CSS variable sources
5. Implement CI check that CSS files and config are in sync

**Warning signs:**
- Tailwind builds with warnings about unresolved CSS variables
- Styles not applying despite class being present
- Adding CSS variable doesn't enable new Tailwind utility
- Console shows "var(--variable-name)" not found

**Phase to address:** Phase 1: Foundation - Build config generation pipeline

## Technical Debt Patterns

Shortcuts that seem reasonable but create long-term problems.

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|-----------|-------------------|------------------|------------------|
| Copy-paste template files for new versions | Fast iteration, working code | Massive duplication, maintenance nightmare | Never - extract sections to registry instead |
| Hardcoded colors in components for quick prototyping | Immediate visual feedback, works immediately | Defeats theming system, requires manual refactor | Only in throwaway prototypes, must refactor before commit |
| Skip validation in `fs.readFileSync()` | Faster builds, simpler code | Race conditions, corrupted output | Never - always validate file content |
| Use arbitrary Tailwind values like `bg-[#fff]` | Quick fixes, no config changes | Unmaintainable, no theme support | Only for one-off experiments, must convert to semantic |
| Inject all CSS globally without scoping | Simple implementation, works immediately | Variable leaks, theme collisions | Never - proper scoping is critical |
| Manual template mapping without validation | Works as long as no typos | Silent failures, runtime errors | Never - always validate keys exist |

## Integration Gotchas

Common mistakes when connecting to external services.

| Integration | Common Mistake | Correct Approach |
|-------------|-----------------|------------------|
| Cloudflare Pages deployment | Uploading `dist/` contents manually or wrong directory | Use Cloudflare build integration with `--dist` flag pointing to correct folder |
| Tailwind PostCSS integration | Using deprecated `@tailwindcss/postcss` plugin | Use `@astrojs/tailwind` v6 or Tailwind Vite plugin (v4+) |
| Astro React integration | Using `client:idle` for static components | Use `client:load` only for interactive components, others stay static |
| Font loading | Using `@font-face` in CSS without WOFF2 fallback | Host WOFF2 files in `public/fonts/`, define in palette CSS |
| Build optimization | Running build without CSS purge/minification | Configure Astro's bundling, Tailwind's `content` paths for purging |

## Performance Traps

Patterns that work at small scale but fail as usage grows.

| Trap | Symptoms | Prevention | When It Breaks |
|------|-----------|-------------|------------------|
| CSS file concatenation without deduplication | Repeated CSS rules, large file sizes | Deduplicate CSS before injection, use CSS modules for isolation | 10+ palettes/themes (v2 planning phase) |
| All templates importing all registry components | Bundle size bloat, slow initial load | Dynamic imports per template usage, code splitting | 20+ templates, 100+ section components |
| Inline CSS for every page variant | Network overhead, no browser caching | Extract shared CSS to external files, inline only variant-specific | 50+ page variations |
| No tree-shaking for unused utilities | Tailwind generates 100KB+ for simple pages | Configure `tailwind.config.mjs content paths, use `safelist` sparingly | Always - enforce from day 1 |
| Hot reload reading entire CSS files on every change | Slow feedback loop, CPU spikes | Implement diff-based reloading, file watching with debounce | 50+ CSS files, frequent edits |

## Security Mistakes

Domain-specific security issues beyond general web security.

| Mistake | Risk | Prevention |
|----------|------|------------|
| Injecting unvalidated CSS from `fs.readFileSync()` | CSS injection attacks if files compromised | Validate CSS syntax and allowed properties before injection |
| Exposing internal variable names in production CSS | Information leak of architecture details | Minify CSS, strip comments, use production build |
| Allowing user-provided template keys | Access to arbitrary files via path traversal | Whitelist valid template keys, sanitize input, use constant-based mapping |
| Reading files from outside `src/styles/` | Bypassing directory restrictions, accessing sensitive files | Resolve paths relative to project root, enforce allow-list of directories |
| No CSP headers for inline styles | XSS via injected style content | Use strict CSP, hash inline styles, prefer external CSS |

## UX Pitfalls

Common user experience mistakes in this domain.

| Pitfall | User Impact | Better Approach |
|----------|-------------|-----------------|
| Theme switching without preview | Users see jarring changes, can't compare | Live preview panel, side-by-side theme comparison |
| No fallback for missing palette | Broken UI, black-on-black text | Always validate palette exists, provide safe fallback before injection |
| Missing accessibility labels | Screen readers can't identify theme changes | ARIA labels on theme controls, announce changes via live regions |
| Hard-coded contrast violations | WCAG failures, unreadable content | Automate contrast checking in palette validation, document ratios |
| No reduced motion support | Vestibular disorders triggered by theme effects | Respect `prefers-reduced-motion`, disable animations in themes |

## "Looks Done But Isn't" Checklist

Things that appear complete but are missing critical pieces.

- [ ] **Palette validation**: Often missing RGB format validation — verify color triplets match `^\d{1,3}\s\d{1,3}\s\d{1,3}$` regex
- [ ] **Theme compatibility**: Often missing variable scoping checks — verify `[data-theme]` selectors prevent leakage
- [ ] **Template mapping**: Often missing existence validation — verify `TEMPLATES[templateKey]` exists before rendering
- [ ] **CSS injection**: Often missing syntax validation — verify injected CSS parses without errors
- [ ] **Semantic class coverage**: Often missing class-to-variable mapping — verify every class in config has CSS definition
- [ ] **Build consistency**: Often missing checksum verification — verify output matches input files
- [ ] **Layout matching**: Often missing compatibility validation — verify template uses correct layout set
- [ ] **Registry enforcement**: Often missing import checks — verify no relative imports in templates
- [ ] **Accessibility**: Often missing contrast ratio tests — verify all palettes meet WCAG AA
- [ ] **Font loading**: Often missing WOFF2 verification — verify all fonts load correctly and display

## Recovery Strategies

When pitfalls occur despite prevention, how to recover.

| Pitfall | Recovery Cost | Recovery Steps |
|----------|---------------|----------------|
| RGB format violation | LOW | 1. Find all hex/rgb() usages via regex
2. Convert to RGB triplets
3. Update palette/theme files
4. Rebuild and validate output |
| Variable name collision | MEDIUM | 1. Identify collision source via DevTools
2. Rename with namespace prefix
3. Update all references
4. Test all affected themes/palettes |
| Template map failure | LOW | 1. Check `project.json` for typos
2. Verify template exists in `TEMPLATES`
3. Update key or add missing template
4. Clear build cache and rebuild |
| CSS injection race condition | MEDIUM | 1. Identify stale CSS in build output
2. Add file locking/checksum validation
3. Rebuild with validation
4. Implement monitoring for future detection |
| Semantic class gap | LOW | 1. Locate hardcoded classes in codebase
2. Add missing definitions to Tailwind config
3. Convert to semantic equivalents
4. Test theme switching with new classes |
| Layout mismatch | LOW | 1. Identify wrong layout set in template
2. Update template wrapper
3. Verify compatibility matrix
4. Test all affected templates |

## Pitfall-to-Phase Mapping

How roadmap phases should address these pitfalls.

| Pitfall | Prevention Phase | Verification |
|----------|------------------|--------------|
| RGB Triplet Format Violation | Phase 1: Foundation | Pre-commit hook rejects non-RGB-triplet formats |
| Palette/Theme Variable Name Collisions | Phase 1: Foundation | Namespace validation enforces prefixes, automated collision detection |
| Build-Time CSS Injection Race Conditions | Phase 2: Core Architecture | File checksum validation prevents partial reads |
| Monolithic Template Duplication Hell | Phase 2: Core Architecture | Section extraction refactored, no duplication in diff |
| Semantic Class Mapping Gaps | Phase 1: Foundation | Config generation from schema, build-time validation |
| Template Map Key Mismatches | Phase 2: Core Architecture | TypeScript interface validates keys before runtime |
| CSS Variable Cascade Leaks | Phase 1: Foundation | Scoping strategy enforced, `@property` with inheritance control |
| Registry Import Pattern Breakdown | Phase 1: Foundation | ESLint rule bans relative imports, pre-commit enforcement |
| Layout Set Wrapper Mismatch | Phase 2: Core Architecture | Compatibility matrix validated, build fails on mismatch |
| Tailwind Configuration Drift | Phase 1: Foundation | Config generated from schema, CI sync check |

## Sources

### Primary (HIGH confidence)
- MDN - "Using CSS custom properties (variables)" - CSS custom properties API, inheritance, scoping
- Tailwind CSS - "Colors" documentation - CSS variable mapping, opacity modifiers, color utilities

### Secondary (MEDIUM confidence)
- CSS-Tricks - "CSS Custom Properties and Theming" - Real-world theming patterns, common issues
- Project ARCH_RULES.md - Split styling system requirements, naming conventions, architecture rules
- Project PROJECT.md - Multi-tenant architecture constraints, tech stack decisions

### Tertiary (LOW confidence)
- Tailwind CSS GitHub Discussions - Common issues with CSS variables and theming (unverified)
- Community patterns for multi-tenant static sites - Not specifically researched due to search limitations

## Metadata

**Confidence breakdown:**
- CSS custom properties & variable behavior: HIGH - Based on MDN official documentation
- Tailwind CSS integration: HIGH - Based on official Tailwind docs
- Split styling architecture pitfalls: MEDIUM - Based on project rules and CSS-Tricks examples
- Build-time injection issues: MEDIUM - Based on common Node.js patterns, not specifically verified
- Performance scaling: LOW - Extrapolated from general principles, not tested at scale

**Research date:** 2026-01-27
**Valid until:** 2026-02-26 (30 days - Tailwind/Astro fast-moving ecosystem)

---
*Pitfalls research for: Multi-Tenant Static Site Generator with Split Styling System*
*Researched: 2026-01-27*
