# Validators

This directory contains validation scripts for the multi-tenant static site generator.

## RGB Triplet Validator

**File:** `rgb-triplet.js`

**Purpose:** Validates that all color CSS variables use RGB triplet format (`255 0 0`), not hex codes (`#FF0000`) or rgb() wrapper format (`rgb(255, 0, 0)`).

### Why RGB Triplet Format?

The RGB triplet format is required for:
1. **Tailwind opacity modifiers** - Classes like `bg-primary/50` work correctly only when CSS variables use space-separated RGB values
2. **Theme swapping** - Prevents cascading bugs when themes are swapped at build time
3. **CSS custom properties** - Enables dynamic color manipulation in modern browsers

### Usage

```bash
# Validate a single file
npm run validate:colors path/to/theme.css

# Validate all styles in src/styles/
npm run validate:colors

# Run all validators
npm run validate:all
```

### What It Validates

✅ **Valid Format:**
```css
--color-primary: 255 0 0;
--color-secondary: 0 255 0;
--color-background: 255 255 255;
```

❌ **Invalid Format:**
```css
--color-bad-hex: #FF0000;
--color-bad-wrapped: rgb(255, 0, 0);
--color-bad-comma: 255,0,0;
```

### Namespace Collision Detection

The validator also checks for namespace collisions between color and font variables:

✅ **Valid:**
```css
--color-brand: 100 100 100;
--font-ui: Inter;
```

❌ **Collision:**
```css
--color-brand: 100 100 100;
--font-brand: Inter;
/* Error: prefix "brand" used by both color and font */
```

### Exit Codes

- `0` - All validations passed
- `1` - Validation failed, fix errors and run again
