---
created: 2026-01-27T12:18
title: Fix Tailwind opacity modifier syntax issue
area: tooling
files:
  - tailwind.config.mjs
  - postcss.config.js
  - tests/e2e/browser-rendering.spec.ts
  - dist/output.css
---

## Problem

Tailwind CSS opacity modifiers (e.g., `bg-primary/50`, `text-primary/75`) generate invalid CSS syntax that browsers cannot parse:

- Generated syntax: `rgb(var(--color-primary) / 0.5)`
- Expected syntax: `rgba(255 0 0 / 0.5)` or valid CSS that browsers can understand
- Result: 3/12 Playwright tests fail (25% failure rate)
- Browsers ignore the invalid CSS rule entirely, returning `rgba(0,0,0,0)` (transparent)

This prevents the multi-tenant color system from fully working with Tailwind's opacity modifier feature, which is a key requirement for flexible theme-palette combinations.

**Context from Phase 1 execution:**
- CSS variables use RGB triplet format (space-separated): `--color-primary: 255 0 0`
- Tailwind config maps semantic classes to CSS variables: `.bg-primary { background-color: rgb(var(--color-primary)); }`
- Opacity modifiers should create: `bg-primary/50 { background-color: rgb(var(--color-primary) / 0.5); }`
- PostCSS outputs the literal string to `dist/output.css`, but browsers reject the `/` syntax when used with `var()`

## Solution

Investigate Tailwind CSS v3/v4 configuration options:

1. **Try Tailwind v4**: May handle opacity syntax differently with CSS variables
2. **PostCSS plugin**: Create custom plugin to transform `rgb(var(--x) / alpha)` to valid CSS
3. **Tailwind config**: Explore `theme.extend.opacity` or custom value parsers
4. **Alternative approach**: Use CSS `@property` (if supported) or different variable structure

Investigation needed in `tailwind.config.mjs` configuration around opacity modifiers with CSS variables.
