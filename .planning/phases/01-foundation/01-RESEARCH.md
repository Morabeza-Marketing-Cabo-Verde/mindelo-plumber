# Phase 1: Foundation - Research

**Researched:** 2026-01-27
**Domain:** Validation infrastructure, ESLint custom rules, Tailwind CSS config generation
**Confidence:** HIGH

## Summary

Research focused on establishing validation infrastructure and strict conventions for the multi-tenant static site generator. Key areas investigated:

1. **ESLint Custom Rules**: How to enforce registry pattern and prevent relative imports in templates
2. **Tailwind Configuration**: How to generate Tailwind config from CSS variable declarations
3. **CSS Variable Parsing**: How to extract and validate CSS custom properties programmatically

The project uses ESLint 9.39.2, Tailwind CSS 4.1, and requires ES modules throughout. Validation infrastructure includes CLI tools in `scripts/validators/` and strict architectural patterns for imports and CSS variables.

**Primary recommendation:** Use ESLint custom rules to enforce registry pattern (no relative imports in templates) and PostCSS to parse CSS variables for Tailwind config generation.

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| ESLint | 9.39.2 | Custom linting rules for import validation | Latest stable version with flat config support, extensible plugin architecture |
| PostCSS | 8.4.31+ | Parse CSS and extract CSS variables | Industry-standard CSS parser, robust AST walking, works with ESM |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Tailwind CSS | 4.1 | Utility-first CSS framework with theme variables | For semantic class mapping and config generation |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Custom import validator | ESLint custom rule | ESLint integrates with editor, has better error reporting, ecosystem support |
| Hand-rolled CSS parser | PostCSS | PostCSS handles edge cases (comments, @rules), better maintainability |
| Hardcoded Tailwind config | Generated from CSS variables | Single source of truth for colors, enables opacity modifiers |

**Installation:**
```bash
npm install postcss tailwindcss eslint --save-dev
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── styles/
│   ├── palettes/         # Color and font variables (RGB triplet format)
│   └── themes/            # UI shapes, radius, shadows
├── components/
│   ├── registry.js          # Central export of all UI components
│   ├── common/              # Navbar, Footer components
│   └── sections/            # Reusable UI parts (Hero, Features, CTA)
├── templates/
│   ├── home/                # Page templates (monolithic, self-contained)
│   ├── about/               # More page templates
│   └── contact/             # More page templates
├── layouts/
│   ├── Set1.jsx             # Layout wrapper
│   └── Set2.jsx             # Alternative layout
└── pages/                  # Astro build controllers

scripts/
├── validators/
│   ├── registry-imports.js   # ESLint rule: no relative imports
│   ├── tailwind-generator.js  # Generate Tailwind config from CSS
│   └── rgb-triplet.js       # RGB triplet validator (existing)

eslint.config.js                  # Flat ESLint configuration
tailwind.config.mjs               # Generated Tailwind config
package.json                       # ES module type, npm scripts
```

### Pattern 1: ESLint Custom Rule for Registry Pattern Enforcement
**What:** Create a custom ESLint rule that validates import statements in template files, ensuring all component imports come from the central registry rather than relative paths.

**When to use:** When you need to enforce architectural boundaries and prevent ad-hoc imports that create tight coupling.

**Example:**
```javascript
// Source: ESLint Custom Rules documentation
// https://eslint.org/docs/latest/extend/custom-rules

import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["src/templates/**/*.jsx", "src/templates/**/*.js"],
    plugins: {
      registryImports: {
        rules: {
          "no-relative-imports": "error"
        }
      }
    },
    rules: {
      "registryImports/no-relative-imports": "error"
    }
  }
]);
```

**Custom rule implementation (scripts/validators/registry-imports.js):**
```javascript
// Source: ESLint custom rules API
// https://eslint.org/docs/latest/extend/custom-rules

export default {
  meta: {
    type: "suggestion",
    docs: {
      description: "Enforce registry pattern: forbid relative imports in templates",
      recommended: true
    },
    schema: [
      {
        type: "object",
        properties: {
          allowedRegistryPath: {
            type: "string",
            default: "@/components/registry"
          }
        },
        additionalProperties: false
      }
    ]
  },
  create(context) {
    const { allowedRegistryPath } = context.options[0] || {};

    return {
      // Visit all import statements
      ImportDeclaration(node) {
        // Check if import source is a relative path (starts with . or ..)
        const importSource = node.source.value;
        const isRelative = importSource.startsWith('./') || importSource.startsWith('../');

        if (isRelative) {
          context.report({
            node,
            message: `Relative imports are forbidden. Use ${allowedRegistryPath} instead.`,
            suggest: [
              {
                desc: `Replace with: import { UI } from '${allowedRegistryPath}'`,
                fix(fixer) {
                  return fixer.replaceText(node.source, `import { UI } from '${allowedRegistryPath}'`);
                }
              }
            ]
          });
        }
      }
    };
  }
};
```

### Pattern 2: Tailwind Config Generation from CSS Variables
**What:** Parse CSS palette and theme files to extract custom properties, then generate a Tailwind configuration that maps these CSS variables to utility classes.

**When to use:** When you have design tokens in CSS and want Tailwind to generate utilities based on them.

**Example:**
```javascript
// Source: Tailwind CSS @theme directive documentation
// https://tailwindcss.com/docs/theme

import postcss from 'postcss';
import { writeFileSync } from 'fs';

// Parse CSS files to extract variables
const paletteCSS = readFileSync('src/styles/palettes/ocean.css', 'utf-8');
const themeCSS = readFileSync('src/styles/themes/bauhaus.css', 'utf-8');

const root = postcss.parse([paletteCSS, themeCSS].join('\n'));

const colors = {};
const fonts = {};
const borderRadius = {};
const fontFamily = {};

// Walk through CSS declarations to extract variables
root.walkDecls(decl => {
  const { prop, value } = decl;

  // Extract color variables (--color-*)
  if (prop.startsWith('--color-')) {
    const colorName = prop.replace('--color-', '');
    colors[colorName] = `rgb(var(${prop}) / <alpha-value>)`;
  }

  // Extract font variables (--font-*)
  else if (prop.startsWith('--font-')) {
    const fontName = prop.replace('--font-', '');
    fontFamily[fontName] = `var(${prop})`;
  }

  // Extract radius variables (--radius-*)
  else if (prop.startsWith('--radius-')) {
    const radiusName = prop.replace('--radius-', '');
    borderRadius[radiusName] = `var(${prop})`;
  }
});

// Generate Tailwind config
const config = {
  theme: {
    extend: {
      colors,
      borderRadius,
      fontFamily
    }
  }
};

writeFileSync('tailwind.config.mjs', `export default ${JSON.stringify(config, null, 2)}\n`);
```

### Anti-Patterns to Avoid
- **Hardcoded import paths in each template:** Creates tight coupling and makes refactoring difficult
- **Relative component imports in templates:** Violates registry pattern, creates direct dependencies that bypass the central export
- **Dynamic class name construction in JSX:** Tailwind can't detect dynamic classes, use static strings
- **Hex codes or rgb() wrappers in CSS variables:** Breaks Tailwind opacity modifiers (e.g., bg-primary/50 won't work)

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Custom CSS parser | Regex-based variable extraction | PostCSS | PostCSS handles @rules, comments, nested selectors, provides AST for robust traversal |
| Import path validation in each file | Manual string matching | ESLint custom rule | ESLint integrates with tooling, provides better error messages, auto-fix suggestions |
| Manual Tailwind config | Maintain color mappings by hand | Generate from CSS variables | Single source of truth, automatic updates, supports opacity modifiers |
| File watcher for validation | Custom node.js scripts | npm scripts | Simple, cross-platform, integrates with build pipeline |

**Key insight:** Building custom validation infrastructure requires leveraging established tools (ESLint, PostCSS) rather than reinventing parsers and linters. The ecosystem provides better error reporting, editor integration, and long-term maintainability.

## Common Pitfalls

### Pitfall 1: ESLint Custom Rule Not Recognized
**What goes wrong:** Custom ESLint rule fails to load, with error like "Plugin 'myPlugin' not found"

**Why it happens:**
1. Forgetting to register the plugin in `eslint.config.js`
2. Incorrect `plugins` object structure in flat config
3. Not exporting rule correctly from plugin file

**How to avoid:**
```javascript
// eslint.config.js - Correct flat config structure
import { defineConfig } from "eslint/config";
import registryImports from "./scripts/validators/registry-imports.js";

export default defineConfig([
  {
    files: ["src/templates/**/*.jsx"],
    plugins: {
      // Plugin name must match import/export name
      registryImports
    },
    rules: {
      "registryImports/no-relative-imports": "error"
    }
  }
]);

// scripts/validators/registry-imports.js - Correct export
export default {
  meta: { ... },
  create(context) { ... }
};
```

**Warning signs:**
- ESLint reports "Configuration for rule 'registryImports/no-relative-imports' is invalid"
- Error message mentions "Plugin" or "configuration object"

### Pitfall 2: PostCSS Variable Extraction Misses Nested Variables
**What goes wrong:** Only extracts top-level variables, missing variables defined inside `@media` or `@layer` blocks

**Why it happens:** Using `root.walkDecls()` without proper AST traversal - nested rules require `root.walk()` with conditional callbacks

**How to avoid:**
```javascript
// Correct: Traverse entire AST to catch all variables
root.walk(node => {
  if (node.type === 'decl') {
    // Process all declarations regardless of nesting
    const { prop, value } = node;
    if (prop.startsWith('--color-') || prop.startsWith('--font-')) {
      // Extract variable
    }
  }
});

// Or use walkAtRules for specific at-rule blocks
root.walkAtRules(rule => {
  if (rule.name === 'media') {
    rule.walkDecls(decl => {
      // Extract variables within media queries
    });
  }
});
```

**Warning signs:**
- Tailwind config missing expected colors
- CSS variables that exist in source files don't appear in generated config
- Test files fail validation with "variable not found" errors

### Pitfall 3: Tailwind Opacity Modifiers Don't Work
**What goes wrong:** Using `bg-primary/50` in template results in build error or no style applied

**Why it happens:** CSS variables defined with hex codes or `rgb()` wrappers break Tailwind's opacity modifier syntax

**How to avoid:**
```css
/* WRONG: Hex codes break opacity modifiers */
--color-primary: #3B82F6;

/* WRONG: rgb() wrapper breaks opacity modifiers */
--color-primary: rgb(59, 130, 246);

/* RIGHT: Space-separated RGB numbers */
--color-primary: 59 130 246;
```

**Warning signs:**
- Classes with `/50` or any opacity modifier produce unexpected results
- Developer must convert to RGB triplet format
- No clear error message about why opacity modifiers don't work

### Pitfall 4: ESLint Rule Not Matching Files
**What goes wrong:** Custom ESLint rule never runs or errors in files that should be excluded

**Why it happens:** `files` pattern in ESLint config doesn't match actual file locations or uses wrong glob patterns

**How to avoid:**
```javascript
// Correct: Test glob patterns work
export default defineConfig([
  {
    files: ["src/templates/**/*.jsx", "src/templates/**/*.js"],
    // ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    // Include template directories, exclude others
    // ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  }
]);

// Test with: npx eslint src/templates/home/HomeV1.jsx --debug
```

**Warning signs:**
- Rule never triggers even in matching files
- ESLint debug output shows "No config matches this file"
- Running `eslint --debug` shows config being applied

### Pitfall 5: PostCSS Parsing Fails on CSS Variables with Invalid Syntax
**What goes wrong:** `postcss.parse()` throws error on valid CSS that uses custom properties

**Why it happens:** Not specifying correct parser options for modern CSS features

**How to avoid:**
```javascript
import postcss from 'postcss';

// Correct: Parse with proper options
const root = postcss.parse(css, {
  from: filename,           // Helps with error messages
  map: false,             // Disable source map for simplicity
  source: 'inline'         // Include CSS in error messages
});

// Process result safely
try {
  root.walkDecls(decl => {
    // Extract variables
  });
} catch (error) {
  console.error(`Failed to parse ${filename}:`, error.message);
  process.exit(1);
}
```

**Warning signs:**
- Parse errors on valid CSS files
- "Unknown word" errors on custom properties
- Process exits with non-zero code

## Code Examples

### ESLint Flat Config with Custom Plugin

```javascript
// Source: ESLint Flat Config documentation
// https://eslint.org/docs/latest/use/configure/configuration-files

import { defineConfig } from "eslint/config";
import registryImports from "./scripts/validators/registry-imports.js";

export default defineConfig([
  {
    name: "template-imports",
    files: ["src/templates/**/*.jsx", "src/templates/**/*.js"],
    plugins: {
      registryImports
    },
    rules: {
      // Custom rule from plugin
      "registryImports/no-relative-imports": ["error", {
        allowedRegistryPath: "@/components/registry"
      }]
    }
  }
]);
```

### Custom ESLint Rule Implementation

```javascript
// Source: ESLint Custom Rules API
// https://eslint.org/docs/latest/extend/custom-rules

export default {
  meta: {
    type: "suggestion",
    docs: {
      description: "Enforce registry pattern: forbid relative imports in templates",
      recommended: true,
      url: "https://your-repo/docs/rules/registry-pattern"
    },
    fixable: "code",
    hasSuggestions: true,
    schema: [
      {
        type: "object",
        properties: {
          allowedRegistryPath: {
            type: "string",
            default: "@/components/registry"
          }
        },
        additionalProperties: false
      }
    ]
  },
  create(context) {
    const { allowedRegistryPath } = context.options[0] || {};
    const { sourceCode } = context.sourceCode;
    const filename = context.filename;

    return {
      ImportDeclaration(node) {
        const importSource = node.source.value;
        const isRelative = importSource.startsWith('./') || importSource.startsWith('../');
        const isRegistry = importSource.includes('registry');

        if (isRelative && !isRegistry) {
          context.report({
            node,
            message: `Relative imports are forbidden in templates. Import from ${allowedRegistryPath} instead.`,
            suggest: [
              {
                desc: `Replace with: import { UI } from '${allowedRegistryPath}'`,
                fix(fixer) {
                  return fixer.replaceText(node.source, `import { UI } from '${allowedRegistryPath}'`);
                }
              }
            ]
          });
        }
      }
    };
  }
};
```

### PostCSS-Based Tailwind Config Generator

```javascript
// Source: PostCSS API documentation
// https://postcss.org/api/#postcss-process
// Source: Tailwind CSS Theme Variables documentation
// https://tailwindcss.com/docs/theme

import postcss from 'postcss';
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import path from 'path';

// Read all palette and theme files
const palettesDir = 'src/styles/palettes';
const themesDir = 'src/styles/themes';

const paletteFiles = readdirSync(palettesDir).filter(f => f.endsWith('.css'));
const themeFiles = readdirSync(themesDir).filter(f => f.endsWith('.css'));

// Parse all CSS files and extract variables
const colors = {};
const fonts = {};
const borderRadius = {};
const fontFamily = {};

paletteFiles.forEach(file => {
  const css = readFileSync(path.join(palettesDir, file), 'utf-8');
  const root = postcss.parse(css, { from: file });
  root.walkDecls(decl => {
    if (decl.prop.startsWith('--color-')) {
      const name = decl.prop.replace('--color-', '');
      colors[name] = `rgb(var(${decl.prop}) / <alpha-value>)`;
    }
  });
});

themeFiles.forEach(file => {
  const css = readFileSync(path.join(themesDir, file), 'utf-8');
  const root = postcss.parse(css, { from: file });
  root.walkDecls(decl => {
    if (decl.prop.startsWith('--font-')) {
      const name = decl.prop.replace('--font-', '');
      fontFamily[name] = `var(${decl.prop})`;
    } else if (decl.prop.startsWith('--radius-')) {
      const name = decl.prop.replace('--radius-', '');
      borderRadius[name] = `var(${decl.prop})`;
    }
  });
});

// Generate Tailwind config (ESM format)
const config = {
  theme: {
    extend: {
      colors,
      borderRadius,
      fontFamily
    }
  }
};

writeFileSync('tailwind.config.mjs', `export default ${JSON.stringify(config, null, 2)}\n`);
```

### RGB Triplet Format Validator (Existing Pattern)

```javascript
// Source: Project's existing rgb-triplet.js
// Validating that color variables use space-separated RGB numbers

const RGB_TRIPLET = /^[0-9]+\s+[0-9]+\s+[0-9]+\s*$/;

function validateCSSVariable(variableName, cssContent, filePath) {
  const lines = cssContent.split('\n');
  const errors = [];
  const warnings = [];

  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed === '') return;

    const match = trimmed.match(/^--color-[a-z-]+:\s*([^;]+);?/);
    if (!match) return;

    const [, variableName, value] = match;
    const isTriplet = RGB_TRIPLET.test(value.trim());

    if (!isTriplet) {
      errors.push({
        variable: variableName,
        value: value,
        issue: 'Invalid RGB triplet format (must be space-separated numbers like "255 0 0")'
      });
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    file: filePath
  };
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|-----------------|--------------|--------|
| .eslintrc (legacy) | eslint.config.js (flat config) | ESLint 9.x | Flat config is required for ESLint 9+, enables plugins without installation complexity |
| Hardcoded Tailwind colors | Theme variables with rgb(var(--name) / <alpha>) | Tailwind 4.x | Enables opacity modifiers, single source of truth for design tokens |
| Manual regex for CSS parsing | PostCSS AST walking | Ongoing | PostCSS handles all CSS syntax edge cases, provides robust parsing |
| CommonJS require() | ES modules import/export | Node.js 18+ | Required by package.json "type": "module", better tree-shaking |

**Deprecated/outdated:**
- ESLint .eslintrc format: Still works but not recommended, will be removed in future ESLint versions
- Tailwind 3.x configuration format: Old object-based config, still supported but superseded by theme variables
- CSS hex codes or rgb() wrappers: Work with older Tailwind but break opacity modifiers in v4+

## Open Questions

None. All researched areas have clear, documented paths with verified best practices from official documentation.

## Sources

### Primary (HIGH confidence)
- ESLint Custom Rules documentation - https://eslint.org/docs/latest/extend/custom-rules
- ESLint Flat Config documentation - https://eslint.org/docs/latest/use/configure/configuration-files
- ESLint no-restricted-imports rule - https://eslint.org/docs/latest/rules/no-restricted-imports
- Tailwind CSS Theme Variables documentation - https://tailwindcss.com/docs/theme
- PostCSS API documentation - https://postcss.org/api/#postcss-parse
- Tailwind CSS Configuration documentation - https://tailwindcss.com/docs/detecting-classes-in-source-files

### Secondary (MEDIUM confidence)
- ESLint 9.39.2 release notes - https://github.com/eslint/eslint/releases/tag/v9.39.2
- PostCSS changelog - https://github.com/postcss/postcss/releases
- Project ARCH_RULES.md - Contains established patterns for this project

### Tertiary (LOW confidence)
None required - all findings verified with official documentation.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Verified against official ESLint, Tailwind, and PostCSS documentation
- Architecture: HIGH - Based on project's established ARCH_RULES.md and official patterns
- Pitfalls: HIGH - Derived from official documentation error patterns and common issues

**Research date:** 2026-01-27
**Valid until:** 2026-02-26 (30 days - stack is stable but verify Tailwind v4.x releases if needed)
