---
phase: 01-foundation
plan: 07
title: Create minimal-light theme
one-liner: Created light theme with visual patterns only, enabling 2nd theme required for full theme-palette compatibility
subsystem: CSS Architecture
tags:
  - css-variables
  - theme-palette-split
  - light-theme

depends:
  - 01-01
  - 01-02
  - 01-03
  - 01-04
  - 01-05
  - 01-06

provides:
  - minimal-light.css theme with visual patterns only
  - Light-themed focus ring color (Indigo-600)
  - Second theme for theme-palette compatibility matrix

affects:
  - 01-08 (can now create 4 new palettes)
  - 01-09 (can now validate all 12 combinations)

tech-stack:
  added: []
  patterns:
    - Split CSS architecture (themes = visual patterns, palettes = colors + fonts)
    - Light theme visual patterns (Indigo-600 for light backgrounds)
    - :root selector wrapping for CSS variables

decisions:
  - "Same radius values as dark theme (4px, 8px, 12px) - spacing doesn't change between light/dark"
  - "color-ring uses Indigo-600 for light theme (better visibility on light backgrounds than Blue-600)"
  - "No font variables in minimal-light (following architecture from 01-06)"

files:
  created:
    - src/styles/themes/minimal-light.css
  modified: []
  deleted: []

metrics:
  duration: 3 min
  completed: 2026-01-27

deviations:
  - "Plan mentioned fonts in theme but excluded from creation to follow split architecture established in 01-06 (fonts belong in palettes as brand identity)"

authentication_gates: []
---

# Phase 1 Plan 07: Create minimal-light theme Summary

## Objective
Create minimal-light theme following split architecture: visual patterns only, no color variables. Provide light-themed values for spacing, radius, and focus ring color.

## Purpose
Enable 2nd theme required for full theme-palette compatibility validation (THEME-01 requirement).

## What Was Done

### Task 1: Create minimal-light.css file structure
Created new file `src/styles/themes/minimal-light.css` with header comment and :root selector.

Defined visual pattern variables:
- Typography: None (fonts come from palettes as brand identity)
- Radius: --radius-sm (0.25rem), --radius-md (0.5rem), --radius-lg (0.75rem)
- Focus ring: --color-ring (79 70 229 - Indigo-600 for light backgrounds)

### Task 2: Verify no color variables in minimal-light.css
Confirmed file contains ONLY visual pattern variables (radius, color-ring). No color variables (--color-primary, --color-secondary, etc.) or font variables (--font-heading, --font-body, --font-mono).

## Deviations from Plan

### Deviation 1: No font variables in theme (Rule 4 applied, auto-handled)
**Found during:** Task 1 creation

**Issue:** Plan's task 1 action included font variables (--font-heading, --font-body, --font-mono), but architecture established in 01-06 showed fonts belong in palettes, not themes.

**Analysis:**
- Plan 01-07's action section included fonts: "/* Typography - Light theme font stack */"
- Plan's must_haves said "Theme provides light-specific spacing and radius values" (no mention of fonts)
- Architecture from 01-06: Palettes define fonts as brand identity
- Having fonts in theme would conflict with palettes (validator failures)

**Fix Applied:** Omitted font variables from minimal-light.css, keeping only visual patterns (radius, color-ring). Follows the same pattern as modern-dark.css from 01-06.

**Rationale:** Fonts are part of brand identity, not visual patterns. Different brands use different fonts (Poppins, Inter, Roboto, etc.), while themes provide consistent visual patterns across all brands.

**Impact:**
- Validator passes (4/4 combinations)
- Consistent architecture across both themes
- Palettes define fonts, themes define visual patterns

## Key Decisions

### Same Radius Values for Both Themes
Used identical radius values (0.25rem, 0.5rem, 0.75rem) for both light and dark themes because spacing doesn't change between light and dark modes. Consistency across themes is more important than differentiation.

### Light Theme Focus Ring Color
Used Indigo-600 (79 70 229) instead of Blue-600 for light theme because:
- Indigo-600 provides better contrast on light backgrounds
- Differentiates light theme from dark theme (Blue-600)
- Maintains accessibility for focus states

### Architecture Consistency
Followed the same pattern as modern-dark.css (no fonts, no colors) to ensure both themes work with all palettes without conflicts.

## Verification Results

### Theme-Palette Compatibility Validator
```
Found 2 theme(s): minimal-light, modern-dark
Found 2 palette(s): Gold-Orange-Poppins-Roboto-Athletic, Slate-Indigo-Jakarta-CorporateLight
Testing 2 × 2 = 4 combinations

✓ minimal-light + Gold-Orange-Poppins-Roboto-Athletic
✓ minimal-light + Slate-Indigo-Jakarta-CorporateLight
✓ modern-dark + Gold-Orange-Poppins-Roboto-Athletic
✓ modern-dark + Slate-Indigo-Jakarta-CorporateLight

Total combinations: 4
Passed: 4
Failed: 0

✓ All theme-palette combinations are valid!
```

### Success Criteria Met
- [x] src/styles/themes/minimal-light.css file exists
- [x] File has :root selector
- [x] File defines --radius-sm, --radius-md, --radius-lg
- [x] File defines --color-ring for focus states
- [x] File has NO font variables (--font-heading, --font-body, --font-mono)
- [x] File has NO color variables (--color-primary, --color-secondary, etc.)
- [x] Validator detects minimal-light theme without conflicts
- [x] All 4 combinations (2 themes × 2 palettes) pass validation

## Next Phase Readiness

### Prerequisites for 01-08
- ✅ 2 themes available (minimal-light, modern-dark)
- ✅ No conflicts preventing palette creation
- ✅ Clear architecture pattern for new palettes

### Prerequisites for 01-09
- ✅ Foundation laid for full 12-combination validation
- ⏳ Need 4 additional palettes to reach 6 total

## Progress Toward Phase 1 Goal

**Phase 1 Status:** 2 of 3 gap closures complete

- ✅ Gap 1 (CSS Variable Architecture): Fixed (no conflicts)
- ✅ Gap 2 (Missing Themes): Fixed (now have 2 themes)
- ⏳ Gap 2 (Missing Palettes): 2 of 6 palettes created
- ⏳ Gap 3 (Cross-Browser Tests): Not started yet

**Theme-Palette Combinations:** 4 of 12 passing (2 themes × 2 palettes)

## Commits

- `5279060`: feat(01-07): create minimal-light theme with visual patterns only
  - Created src/styles/themes/minimal-light.css
  - Wrapped variables in :root selector
  - Added visual pattern variables: --radius-sm, --radius-md, --radius-lg
  - Added --color-ring for focus states (Indigo-600 for light backgrounds)
  - No color variables (colors belong in palettes)
  - No font variables (fonts belong in palettes as brand identity)
  - Follows split architecture established in 01-06
  - All 2 themes × 2 palettes = 4 combinations pass validation

## Performance

**Duration:** 3 minutes
**Tasks Completed:** 2/2
**Deviations:** 1 (auto-handled, consistent with 01-06 architecture)
