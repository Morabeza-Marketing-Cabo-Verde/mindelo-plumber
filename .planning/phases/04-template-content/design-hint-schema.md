# Design Hint Schema

Design hints enable theme-specific rendering without code changes. They are JSON properties in project.json that control how sections look and behave across different templates.

## Purpose

Design hints provide:
- **Layout control**: Grid columns, alignment, layout type
- **Size control**: Section padding and spacing
- **Style control**: Content density and presentation
- **Animation control**: Entrance animations and transitions

Design hints are applied via the content mapper (`project/src/utils/content-mapper.js`) and become either:
- **className modifiers**: Converted to Tailwind utility classes
- **Component props**: Used by templates for conditional rendering

## Design Hint Types

### size

Controls section padding and overall sizing.

**Values:**
- `small` - Compact sections with minimal padding (`py-8`)
- `medium` - Standard spacing (`py-12`)
- `large` - Generous spacing for emphasis (`py-20`)

**Example:**
```json
{
  "hero": {
    "headline": "Welcome",
    "designHints": { "size": "large" }
  }
}
```

### align

Controls text and flex alignment.

**Values:**
- `left` - Left-aligned text and flex items
- `center` - Centered text and flex items
- `right` - Right-aligned text and flex items

**Example:**
```json
{
  "hero": {
    "headline": "Welcome",
    "designHints": { "align": "center" }
  }
}
```

### layout

Controls how component items are arranged.

**Values:**
- `grid` - Grid layout with configurable columns
- `list` - Vertical list layout
- `cards` - Card-based layout

**Example:**
```json
{
  "services": {
    "title": "Our Services",
    "designHints": { "layout": "grid", "columns": 3 }
  }
}
```

### columns

Controls grid column count for responsive layouts.

**Values:**
- `2` - 1 column mobile, 2 columns desktop (`grid-cols-1 md:grid-cols-2`)
- `3` - 1 column mobile, 3 columns desktop (`grid-cols-1 md:grid-cols-3`)
- `4` - 1 column mobile, 4 columns desktop (`grid-cols-1 md:grid-cols-4`)
- `6` - 2 columns mobile, 6 columns desktop (`grid-cols-2 md:grid-cols-6`)

**Example:**
```json
{
  "features": {
    "title": "Features",
    "designHints": { "layout": "grid", "columns": 4 }
  }
}
```

### style

Controls content density and presentation.

**Values:**
- `minimal` - Clean, minimal content with essential info only
- `detailed` - Full content with descriptions and details
- `compact` - Dense information presentation

**Example:**
```json
{
  "features": {
    "title": "Features",
    "designHints": { "style": "minimal" }
  }
}
```

### animation

Controls entrance animations.

**Values:**
- `none` - No animation
- `fade-in` - Fade in animation
- `slide-up` - Slide up animation

**Example:**
```json
{
  "hero": {
    "headline": "Welcome",
    "designHints": { "animation": "fade-in" }
  }
}
```

## Design Hint Application

### How Hints Are Applied

Design hints are processed by `content-mapper.js`:

1. **Raw JSON**: Design hints exist in `project.json` content sections
2. **Mapper Extracts**: `mapContent()` extracts section data with hints
3. **Hints Applied**: `applyDesignHints()` adds hints to content object
4. **Class Name**: `classNameFromHints()` converts hints to Tailwind classes
5. **Template Uses**: Template reads `_className` and `_designHints` props

### classNameFromHints()

The mapper converts design hints to Tailwind classes:

```javascript
// Input hints
{ size: 'large', align: 'center', columns: 3 }

// Output className
'py-20 text-center items-center grid-cols-1 md:grid-cols-3'
```

### Template Integration

Templates use hints via two mechanisms:

**1. Direct className injection:**
```jsx
<section className={`bg-background ${content._className}`}>
  {/* Content */}
</section>
```

**2. Conditional rendering based on hints:**
```jsx
{content._designHints?.layout === 'cards' ? (
  <div className="grid grid-cols-3 gap-6">
    {/* Card items */}
  </div>
) : (
  <div className="list">
    {/* List items */}
  </div>
)}
```

## Examples by Section Type

### Hero Section

Standard hero with emphasis and animation:

```json
{
  "hero": {
    "headline": "Welcome",
    "subheadline": "Our amazing product",
    "cta": { "text": "Learn More", "link": "#contact" },
    "image": "/images/hero.jpg",
    "designHints": {
      "size": "large",
      "align": "center",
      "animation": "fade-in"
    }
  }
}
```

**Result:** `py-20 text-center items-center animate-fade-in` className

### Services Section

Grid layout with detailed cards:

```json
{
  "services": {
    "title": "Our Services",
    "subtitle": "Professional solutions",
    "items": [
      { "title": "Service 1", "description": "..." },
      { "title": "Service 2", "description": "..." }
    ],
    "designHints": {
      "layout": "grid",
      "columns": 3,
      "style": "detailed"
    }
  }
}
```

**Result:** `grid-cols-1 md:grid-cols-3` className, detailed card rendering

### Features Section

Minimal grid layout:

```json
{
  "features": {
    "title": "Features",
    "items": [
      { "title": "Feature 1", "description": "..." }
    ],
    "designHints": {
      "layout": "grid",
      "columns": 4,
      "style": "minimal"
    }
  }
}
```

**Result:** `grid-cols-1 md:grid-cols-4` className, minimal content display

### Testimonials Section

Card layout with testimonials:

```json
{
  "testimonials": {
    "title": "Testimonials",
    "items": [
      { "name": "Jane", "text": "Great!" }
    ],
    "designHints": {
      "layout": "grid",
      "columns": 3,
      "style": "cards"
    }
  }
}
```

**Result:** `grid-cols-1 md:grid-cols-3` className, card-based layout

### Stats Section

Compact horizontal grid:

```json
{
  "stats": {
    "items": [
      { "label": "Customers", "value": "1000+" }
    ],
    "designHints": {
      "layout": "grid",
      "columns": 4,
      "style": "compact"
    }
  }
}
```

**Result:** `grid-cols-1 md:grid-cols-4` className, compact display

## Fallback Behavior

### Missing Hints

If a design hint is not provided, the template uses defaults:

```json
{
  "hero": {
    "headline": "Welcome",
    // No designHints provided
  }
}
```

**Result:** Template uses default sizing, alignment, and layout

### Invalid Hints

Invalid hint values are ignored, and defaults are used:

```json
{
  "hero": {
    "headline": "Welcome",
    "designHints": {
      "size": "invalid-value" // Will be ignored
    }
  }
}
```

**Result:** Validator warns, template uses default size

### Unknown Hints

Unknown hint keys are logged as warnings but don't break rendering:

```json
{
  "hero": {
    "headline": "Welcome",
    "designHints": {
      "unknownKey": "value" // Will be logged as warning
    }
  }
}
```

## Design Hints vs Semantic Classes

**Design Hints:**
- Section-level layout and behavior control
- Applied via JSON configuration
- Examples: `columns`, `align`, `layout`, `size`

**Semantic Classes:**
- Visual appearance based on theme/palette
- Applied via Tailwind utilities
- Examples: `bg-primary`, `text-foreground`, `font-heading`

**Combined Example:**
```jsx
<section className={`bg-background ${content._className}`}>
  <h2 className="font-heading text-foreground">
    {/* semantic classes for visual appearance */}
    {/* _className for layout/behavior */}
  </h2>
</section>
```

## Validation

Design hints are validated by `project/src/utils/content-validator.js`:

### Known Hint Keys

Only these keys are recognized:
- `size`, `align`, `layout`, `columns`, `style`, `animation`

### Valid Values

Each hint key has specific valid values (see above sections).

### Validation Output

```javascript
const result = validateDesignHints({
  size: 'large',
  align: 'invalid-value'
});

// Result
{
  valid: false,
  errors: ['Invalid design hint value for align: invalid-value. Valid values: left, center, right']
}
```

## Example project.json

Complete example with design hints:

```json
{
  "config": {
    "palette": "Gold-Orange-Poppins-Roboto-Athletic",
    "theme": "modern-dark",
    "template": "HomeV1"
  },
  "content": {
    "hero": {
      "headline": "Welcome",
      "subheadline": "Our amazing product",
      "cta": { "text": "Learn More", "link": "#contact" },
      "image": "/images/hero.jpg",
      "designHints": {
        "size": "large",
        "align": "center",
        "animation": "fade-in"
      }
    },
    "services": {
      "title": "Our Services",
      "subtitle": "Professional solutions",
      "items": [
        { "title": "Service 1", "description": "..." }
      ],
      "designHints": {
        "layout": "grid",
        "columns": 3,
        "style": "detailed"
      }
    },
    "features": {
      "title": "Features",
      "items": [
        { "title": "Feature 1", "description": "..." }
      ],
      "designHints": {
        "layout": "grid",
        "columns": 4,
        "style": "minimal"
      }
    },
    "testimonials": {
      "title": "Testimonials",
      "items": [
        { "name": "Jane", "text": "Great!" }
      ],
      "designHints": {
        "layout": "grid",
        "columns": 3,
        "style": "cards"
      }
    },
    "contact": {
      "title": "Contact",
      "phone": "+1234567890",
      "email": "info@example.com",
      "designHints": {
        "layout": "list",
        "align": "center",
        "style": "minimal"
      }
    }
  }
}
```

## Best Practices

1. **Be consistent** - Use the same hints across similar sections
2. **Think responsive** - `columns` hints automatically provide mobile-first responsive grids
3. **Combine wisely** - Hints work together (e.g., `size` + `align` + `layout`)
4. **Test themes** - Design hints should work across all theme/palette combinations
5. **Document changes** - Update this doc when adding new hint types
6. **Validate often** - Run content validator to catch hint issues early
7. **Use defaults** - Don't specify hints if you want template defaults

## Future Extensions

Potential future design hints:

- `backgroundColor` - Section background color override
- `textColor` - Section text color override
- `spacing` - Custom spacing values
- `border` - Border style and width
- `shadow` - Shadow depth
- `hover` - Hover effect type
- `mobileLayout` - Mobile-specific layout

---

**Last updated:** 2026-01-27
**Related:**
- `project/src/utils/content-mapper.js` - Hint application logic
- `project/src/utils/content-validator.js` - Hint validation
- `project/src/data/project.json` - Design hints in use
