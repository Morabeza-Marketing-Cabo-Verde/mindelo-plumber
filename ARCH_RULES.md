# ARCH_RULES.md

## 1. Project Overview
This project is a **Multi-Tenant Static Site Generator**.
*   **Engine:** Astro (Build tool & Routing)
*   **UI Library:** React (Component architecture)
*   **Styling:** Tailwind CSS (Semantic classes only, mapped to CSS variables)
*   **Data Source:** JSON Files (`src/data/project.json`) injected via Node.js filesystem during build.

---

## 2. Directory Structure (STRICT)
You must adhere to this file map. Do not invent new folders without permission.

```text
public/
├── fonts/                   # Local font files (WOFF2 format only)
│   ├── outfit.woff2
│   ├── playfair.woff2
│   └── inter.woff2
│
src/
├── components/
│   ├── registry.js          # EXPORTS { UI } object containing all sections.
│   ├── common/              # Navbar, Footer components
│   └── sections/            # Reusable UI parts (Hero, Features, CTA)
│
├── layouts/                 # Wrappers ensuring Header/Footer consistency
│   ├── Set1.jsx             # Imports HeaderV1 + FooterV1
│   └── Set2.jsx             # Imports HeaderV2 + FooterV2
│
├── templates/               # MONOLITHIC Page Structures
│   ├── home/                # HomeV1.jsx, HomeV2.jsx...
│   ├── about/               # AboutV1.jsx...
│   └── contact/             # ContactV1.jsx...
│
├── styles/
│   ├── global.css           # Tailwind directives & base reset
│   ├── themes/              # SHAPE & LAYOUT RULES (Radius, Shadows, Spacing)
│   │   ├── bauhaus.css      # --radius: 0px; --shadow: solid;
│   │   └── minimal.css      # --radius: 8px; --shadow: none;
│   └── palettes/            # COLOR & FONT RULES (RGB Colors, @font-faces)
│       ├── ocean.css        # --color-primary: 0 120 255;
│       └── forest.css       # --color-primary: 34 139 34;
│
├── data/
│   └── project.json         # The single truth for the current build
│
└── pages/                   # Astro managers (index.astro, about.astro)

3. The Split Styling System
RULE A: The Separation of Concerns
We do NOT use a single variables.css. We inject TWO files per page:

Palette File (styles/palettes/xxx.css): Controls Brand Colors & Fonts.
Theme File (styles/themes/xxx.css): Controls UI Shapes, Radius, Borders, Shadows.
RULE B: CSS Custom Properties (RGB MANDATORY)
To support Tailwind opacity modifiers (e.g., bg-primary/50), all color variables MUST be defined as RGB number triplets without the rgb() wrapper or hash symbols.

❌ WRONG: --color-primary: #0000FF;
❌ WRONG: --color-primary: rgb(0, 0, 255);
✅ RIGHT: --color-primary: 0 0 255;

RULE C: Standard Variable Schema (MANDATORY)
Every Palette and Theme file MUST define these specific keys.
1. Palette Schema (e.g., src/styles/palettes/ocean.css)
Use RGB numbers only (e.g., 255 0 0).
:root {
  /* BACKGROUNDS */
  --color-background: 255 255 255;
  --color-background-secondary: 240 240 240;
  
  /* TEXT */
  --color-foreground: 15 23 42;
  --color-foreground-muted: 100 116 139;
  
  /* PRIMARY BRANDING */
  --color-primary: 0 120 255;
  --color-primary-foreground: 255 255 255;
  --color-primary-hover: 0 100 220;
  
  /* SECONDARY / ACCENTS */
  --color-secondary: 241 245 249;
  --color-secondary-foreground: 15 23 42;
  --color-accent: 255 99 71;
  
  /* UI ELEMENTS */
  --color-border: 226 232 240;
  --color-border-focus: 99 102 241;
  --color-success: 34 197 94;
  --color-warning: 234 179 8;
  --color-error: 239 68 68;

  /* FONTS */
  --font-heading: 'Inter', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-ui: 'Inter', sans-serif;
}
2. Theme Schema (e.g., src/styles/themes/bauhaus.css)
:root {
  /* BORDER RADIUS */
  --radius-sm: 2px;
  --radius: 4px;        /* DEFAULT */
  --radius-lg: 8px;
  --radius-full: 9999px;

  /* SHADOWS */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  
  /* BORDERS */
  --border-width: 1px;
}

RULE D: Tailwind Config Mapping
tailwind.config.mjs must interpret these RGB variables correctly using rgb(var(...) / <alpha-value>).
export default {
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--color-background) / <alpha-value>)',
        foreground: 'rgb(var(--color-foreground) / <alpha-value>)',
        primary: {
          DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
          foreground: 'rgb(var(--color-primary-foreground) / <alpha-value>)',
        },
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
      },
      fontFamily: {
        heading: 'var(--font-heading)',
        body: 'var(--font-body)',
      }
    }
  }
}
RULE E: Semantic Tailwind Classes ONLY
NEVER use hardcoded colors (bg-blue-500) or hex codes.
ALWAYS use the semantic classes mapped above.

bg-primary
text-primary-foreground
rounded-lg
font-heading
5. Coding Rules (Templates & Components)
RULE F: Component Imports (The Registry Pattern)
NEVER import section components via relative paths in templates.
ALWAYS import from the Registry.

❌ WRONG: import Hero from '../../components/sections/heroes/Hero.jsx';
✅ RIGHT: import { UI } from '../../components/registry';

RULE G: Templates are Monolithic & Wrapped
Templates (e.g., HomeV1.jsx) must:

Be self-contained (hardcode the section HTML inside the file).
ALWAYS be wrapped in a Layout Set.
ALWAYS use Optional Chaining (?.) for data access.
import { UI } from '../../components/registry';
import Set1 from '../../layouts/Set1';

export default function HomeV1({ content, meta }) {
  const { hero } = content;
  return (
    <Set1 meta={meta} content={content}>
      <section className="bg-background border-b border-border py-20">
         <h1 className="font-heading text-6xl text-primary">{hero?.headline}</h1>
         {/* Semantic classes only! */}
      </section>
      
      <UI.Features.Grid items={content.features} />
    </Set1>
  );
}
RULE H: Astro Page Managers (CSS Injection & Static Templates)
The Astro pages (pages/index.astro) act as the Build-Time Controller.

CSS Injection: Read src/data/project.json and inject Palette/Theme CSS via fs.
Template Selection: Use a Static Map to select the template. Dynamic imports with string interpolation (e.g. await import) are FORBIDDEN due to bundler limitations.
---
import fs from 'node:fs';
import path from 'node:path';
import data from '../data/project.json';

// 1. Static Imports (Add all templates here)
import HomeV1 from '../templates/home/HomeV1.jsx';
import HomeV2 from '../templates/home/HomeV2.jsx'; 

// 2. Template Map
const TEMPLATES = {
  'HomeV1': HomeV1,
  'HomeV2': HomeV2,
};

// 3. Selection with Safety Fallback
const templateKey = data.config.template || 'HomeV1';
const SelectedTemplate = TEMPLATES[templateKey] || HomeV1;

// 4. Resolve & Read CSS Paths
const palettePath = path.join(process.cwd(), 'src/styles/palettes', `${data.config.palette}.css`);
const themePath = path.join(process.cwd(), 'src/styles/themes', `${data.config.theme}.css`);

const paletteCSS = fs.readFileSync(palettePath, 'utf-8');
const themeCSS = fs.readFileSync(themePath, 'utf-8');
---
<html>
  <head>
    <!-- Inject BOTH Styles -->
    <style set:html={paletteCSS + themeCSS}></style>
  </head>
  <body>
    <SelectedTemplate content={data.content} meta={data.meta} client:load />
  </body>
</html>

6. Summary Reference
ASPECT
RULE
Colors
Defined in styles/palettes/. Format: RGB Triplets (255 0 0).
Fonts
Files in public/fonts/. @font-face in Palette file. Variables: --font-heading.
Shapes
Defined in styles/themes/. Variables: --radius, --shadow-md.
Templates
Monolithic. Use Set1 or Set2 wrappers. No relative imports.
Tailwind
Only use classes defined in tailwind.config.mjs (e.g., bg-primary).
