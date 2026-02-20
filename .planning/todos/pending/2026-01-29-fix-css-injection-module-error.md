---
created: 2026-01-29T00:58
title: Fix CSS injection causing module undefined error
area: tooling
files:
  - src/pages/index.astro:29-75
  - src/templates/home/HomeV2.jsx
  - src/components/
---

## Problem

The "module is not defined" error occurs when dev server starts. Initially thought to be caused by using fs.readFileSync() and set:html to inject CSS from src/pages/index.astro. Switched to direct CSS imports (import '../styles/palettes/NeonCyber-Green-Pink-Dark-Cyberpunk.css') but error persists.

Error stack trace:
```
[ERROR] module is not defined
Stack trace:
  at C:\Users\Admin\Desktop\wazibiz code\project\eval at runInlinedModule (file:\C:\Users\Admin\Desktop\wazibiz%20code\project\node_modules\vite\dist\node\module-runner.js:1062:11
```

This suggests the actual error source is in React templates (HomeV2.jsx) or components that use Node.js APIs incompatible with browser, or CommonJS syntax (module.exports/require) in JSX files.

## Solution

1. Investigate HomeV2.jsx template for CommonJS syntax or Node.js-only APIs
2. Check all components in src/components/ for browser-incompatible code
3. Verify React component exports use ES module syntax (export default)
4. If found in templates: Update HomeV1/HomeV3.jsx to match HomeV2 pattern if similar issue exists
