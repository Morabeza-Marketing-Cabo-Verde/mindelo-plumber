---
phase: 04-template-content
plan: 02
subsystem: content-management
tags: [json-driven, validation, mapping, design-hints, tailwind]

# Dependency graph
requires:
  - phase: 04-01
    provides: Three monolithic home templates with content prop pattern
provides:
  - Content validation utility (validateContent, validateField, validateDesignHints)
  - Content mapping utility (mapContent, applyDesignHints, getPlaceholder, classNameFromHints)
  - Design hint schema documentation with all hint types and examples
  - project.json updated with design hints for HomeV1 template
  - Test script for content system validation
affects: [04-03]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - JSON-driven content injection via content prop
    - Design hint application to component props and Tailwind classes
    - Validation-first approach with error and warning arrays
    - Graceful degradation with placeholder content
    - Section-based content architecture

key-files:
  created:
    - project/src/utils/content-validator.js - Content validation with schemas for all sections
    - project/src/utils/content-mapper.js - Content mapping with design hint support
    - .planning/phases/04-template-content/design-hint-schema.md - Design hint documentation
    - project/src/scripts/test-content-system.js - Content system test script
  modified:
    - project/src/data/project.json - Added design hints to all HomeV1 sections

key-decisions:
  - Design hints use type-specific validation (columns: number, others: string)
  - Placeholders provide sensible defaults for missing content
  - Validation returns errors array for flexibility
  - Design hints become _designHints and _className props on mapped content

patterns-established:
  - Pattern 1: Validation-first - Content validated before template rendering
  - Pattern 2: Design hint application - Hints become component props and classes
  - Pattern 3: Fallback content - Placeholders for missing fields enable graceful degradation
  - Pattern 4: Section schemas - Each section type has defined required and optional fields
  - Pattern 5: Graceful validation - Warnings for optional fields, errors for required

# Metrics
duration: 13min
completed: 2026-01-27
---

# Phase 4 Plan 02: JSON-Driven Content System Summary

**Content validation utility, content mapper with design hints, comprehensive design hint schema, and project.json updates enabling theme-specific rendering without code changes**

## Performance

- **Duration:** 13 minutes
- **Started:** 2026-01-27T17:21:51Z
- **Completed:** 2026-01-27T17:34:22Z
- **Tasks:** 5
- **Files modified:** 4

## Accomplishments

- Created comprehensive content validation utility with schemas for all section types
- Implemented content mapper with design hint application and placeholder generation
- Created detailed design hint schema documentation with examples for all hint types
- Updated project.json with design hints for all HomeV1 sections
- Fixed validation bug (columns type handling) and design hint values
- Created test script that validates entire content system
- All design hints validated and converted to Tailwind classes correctly

## Task Commits

Each task was committed atomically:

1. **Task 1: Create content validator utility** - `df06af8` (feat)
2. **Task 2: Create content mapper with design hints support** - `1309d16` (feat)
3. **Task 3: Create design hint schema documentation** - `f48db26` (docs)
4. **Task 4: Update project.json with design hints** - `c09bfdb` (feat)
5. **Task 5: Fix design hints validation and create test script** - `fc46e5b` (fix)

**Plan metadata:** N/A (no final metadata commit needed)

## Files Created/Modified

- `project/src/utils/content-validator.js` - Content validation with schemas for all section types (461 lines)
- `project/src/utils/content-mapper.js` - Content mapping with design hint support (362 lines)
- `.planning/phases/04-template-content/design-hint-schema.md` - Design hint documentation (493 lines)
- `project/src/scripts/test-content-system.js` - Content system test script
- `project/src/data/project.json` - Updated with design hints for all HomeV1 sections

## Decisions Made

- Design hints use type-specific validation (columns: number, other hints: string)
- Design hints stored as separate property in content (not nested in items)
- Mapped content includes _designHints and _className special props for templates
- Validation returns errors array (not single error) for flexibility
- Warnings for optional fields, errors for required fields

## Deviations from Plan

None - plan executed exactly as written

## Issues Encountered

**1. Design hint type validation bug**
- **Issue:** Validator expected all hint values to be strings, but columns should be number
- **Found during:** Task 5 (test script execution)
- **Resolution:** Updated validateDesignHints() to check expected type per hint key
- **Files modified:** project/src/utils/content-validator.js
- **Committed in:** fc46e5b (Task 5 commit)

**2. Invalid design hint value in project.json**
- **Issue:** Used "cards" as style value (should be layout value)
- **Found during:** Task 5 (test script execution)
- **Resolution:** Changed style to "detailed" for testimonials section
- **Files modified:** project/src/data/project.json
- **Committed in:** fc46e5b (Task 5 commit)

## User Setup Required

None - no external service configuration required

## Next Phase Readiness

Ready for Plan 04-03 (Placeholder Content):
- Content validation system in place
- Content mapper working with design hints
- Design hint schema documented
- project.json structure established with design hints
- All tests passing

No blockers or concerns.

---
*Phase: 04-template-content*
*Plan: 02*
*Completed: 2026-01-27*
