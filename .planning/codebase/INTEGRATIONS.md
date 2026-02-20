# External Integrations

**Analysis Date:** 2026-01-26

## APIs & External Services

**None detected** - This is a purely static website with no external API integrations or third-party service dependencies.

## Data Storage

**Databases:**
- None - This is a static site generator

**File Storage:**
- Local filesystem only - Static assets stored in `public/` directory (images in `public/images/`, fonts in `public/fonts/`)
- Font files: WOFF2 format recommended for optimal performance

**Caching:**
- None - No caching layer configured (relies on browser caching and CDN caching when deployed)

## Authentication & Identity

**Auth Provider:**
- None - No authentication required

**Implementation:**
- No user accounts, sessions, or authentication flows
- Public-facing static website only

## Monitoring & Observability

**Error Tracking:**
- None - No error tracking service configured

**Logs:**
- Console logging during build process only
- No server-side logging (static site)
- Build logs output to terminal during `npm run build` and `npm run dev`

## CI/CD & Deployment

**Hosting:**
- Not configured - Deployment platform not specified
- Static site compatible with any hosting service (Netlify, Vercel, GitHub Pages, Cloudflare Pages, etc.)

**CI Pipeline:**
- None - No CI/CD pipeline configured
- No GitHub Actions, GitLab CI, or other automation detected

## Environment Configuration

**Required env vars:**
- None - No environment variables required for operation

**Secrets location:**
- N/A - No secrets or credentials used in this project

## Webhooks & Callbacks

**Incoming:**
- None - No webhook endpoints configured

**Outgoing:**
- None - No outgoing HTTP requests or webhooks

## Content Management System

**Architecture:** Multi-Tenant Static Site Generator

**Data Source:**
- Local JSON file - `src/data/project.json` contains all site content and configuration
- File system-based - Content read during build process via Node.js `fs` module
- No headless CMS or external content delivery system

**Configuration Structure:**
```json
{
  "config": {
    "palette": "Gold-Orange-Poppins-Roboto-Athletic",
    "theme": "Corporate-Trust-Luxe",
    "template": "HomeV1"
  },
  "meta": {
    "title": "Site Title",
    "description": "Site Description"
  },
  "content": {
    "navigation": [...],
    "hero": {...},
    "services": {...},
    "features": {...},
    "testimonials": {...},
    "contact": {...},
    "footer": {...}
  }
}
```

**Build-Time Injection:**
- Astro pages (`src/pages/index.astro`) read `project.json` at build time
- Palette and Theme CSS files are loaded via `fs.readFileSync()` and injected as inline styles
- Template selection via static map (no dynamic imports to avoid bundler issues)

## Split Styling System Integration

**Architecture Overview:**
The project uses a sophisticated split styling system where colors/fonts are separated from shapes/layout.

**Component 1: Palettes** (`src/styles/palettes/`)
- **Purpose:** Control brand identity (colors + fonts)
- **Files:** `.css` files with RGB color variables and @font-face declarations
- **Schema:** All palettes MUST define:
  ```
  --color-background: RGB triplet (e.g., 255 255 255)
  --color-primary: RGB triplet (e.g., 0 120 255)
  --color-foreground: RGB triplet (e.g., 15 23 42)
  --font-heading: 'FontName', sans-serif
  --font-body: 'FontName', sans-serif
  ```

**Component 2: Themes** (`src/styles/themes/`)
- **Purpose:** Control UI personality (shapes, shadows, spacing)
- **Files:** `.css` files with border radius, shadows, and spacing variables
- **Schema:** All themes MUST define:
  ```
  --radius: 8px
  --radius-lg: 12px
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
  --border-width: 1px
  ```

**Component 3: Tailwind Mapping** (`tailwind.config.mjs`)
- **Purpose:** Maps CSS variables to semantic Tailwind classes
- **Pattern:**
  ```javascript
  colors: {
    background: 'rgb(var(--color-background) / <alpha-value>)',
    primary: {
      DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
      foreground: 'rgb(var(--color-primary-foreground) / <alpha-value>)',
    }
  },
  borderRadius: {
    DEFAULT: 'var(--radius)',
    lg: 'var(--radius-lg)'
  }
  ```

**Benefits:**
- **RGB triplet format** enables Tailwind opacity modifiers (e.g., `bg-primary/50`)
- **Complete separation** allows mixing any palette with any theme
- **Semantic class names** (`bg-primary`, `text-foreground`) work across all color schemes

## Technical Effects Engine

**Integration:** Tailwind CSS Plugin System

**Implementation:** Custom plugin in `tailwind.config.mjs` adds utility classes for advanced effects.

**Available Effects:**

**Animations:**
- `animate-scan-down` - Scanning line effect (8s linear infinite)
- `animate-glitch-skew` - Glitch skew effect (4s infinite alternating)
- `animate-blink` - Blinking opacity effect (2s infinite)
- `animate-pulse-slow` - Slow pulse (4s cubic-bezier)

**3D Transforms:**
- `perspective-2000` - Adds perspective for 3D effects
- `rotate-y-12` - Y-axis rotation (12deg)
- `rotate-x-6` - X-axis rotation (6deg)
- `rotate-x-5` - X-axis rotation (5deg)
- `-rotate-y-12` - Negative Y-axis rotation (-12deg)

**Text Effects:**
- `bg-clip-text` - Enables text masking with gradients

**Usage in Components:**
```jsx
<div className="perspective-2000 rotate-y-12">
  <div className="animate-scan-down">
    <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
      Headline
    </h1>
  </div>
</div>
```

## Component Architecture

**Registry Pattern:**
- **Location:** `src/components/registry.js`
- **Purpose:** Central export point for all UI sections
- **Pattern:**
  ```javascript
  export const UI = {
    Features: {
      Grid: FeaturesGrid,
    },
    Services: {
      List: ServicesList,
    },
  };
  ```

**Template System:**
- **Location:** `src/templates/`
- **Structure:** Monolithic page templates (e.g., `HomeV1.jsx`)
- **Requirements:**
  - Wrap in layout set (Set1, Set2, etc.)
  - Import from Registry (not relative paths)
  - Use optional chaining for data (`content?.hero?.headline`)
  - Use semantic Tailwind classes only

**Layout Sets:**
- **Location:** `src/layouts/`
- **Purpose:** Ensure Header/Footer consistency across pages
- **Current Sets:**
  - `Set1.jsx` - HeaderV1 + FooterV1
  - Future: Set2, Set3, etc. for different header/footer combinations

## Font Integration

**Font Files:**
- **Location:** `public/fonts/`
- **Format:** WOFF2 (recommended for performance)
- **Loading:** @font-face declarations in palette CSS files

**Example Palette with Fonts:**
```css
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/custom.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}

:root {
  --font-heading: 'CustomFont', sans-serif;
  --font-body: 'CustomFont', sans-serif;
}
```

**Tailwind Usage:**
```jsx
<h1 className="font-heading text-6xl">Heading</h1>
<p className="font-body text-lg">Body text</p>
```

## Multi-Site Capabilities

**How It Works:**
1. Each site has its own `project.json` with unique config
2. Different palettes/themes can be mixed to create unique looks
3. Different templates can be selected per page type
4. Build-time injection ensures optimal performance (no runtime theme switching)

**Use Cases:**
- Multi-brand websites from single codebase
- A/B testing different designs
- Client-specific branding while sharing templates
- Rapid prototyping of different visual identities

## Third-Party Services

**CDN/Delivery:**
- None detected - No CDN configuration found

**Analytics:**
- None - No analytics tracking code detected

**Comments/Social:**
- None - No social media integration or comment system

**Payment Processing:**
- None - No payment or e-commerce functionality

## Recommendations for Enhancements

**Data Attributes for Layout Mixing:**
Consider adding data attributes to enable CSS-based layout switching:
```jsx
<header data-layout="header-v1" data-variant="sticky">
<nav data-layout="nav-v1">
```

**Benefits:**
- CSS-only layout variations
- Better separation of structure and style
- Easier A/B testing
- Support for dynamic theming without JavaScript

---

*Integration audit: 2026-01-26*
