# HomeV5 - Modern Dark v2 Template

## Overview

HomeV5 is a premium landing page template built with the Linear/Modern design system. It features cinematic ambient lighting, interactive depth, and precision micro-interactions inspired by premium developer tools like Linear, Vercel, and Raycast.

## Design Philosophy

**Core Principles:**
- **Precision**: Every element exists in 3D space with layered shadows
- **Depth**: Ambient light sources breathe and move
- **Fluidity**: Smooth 200-300ms animations with expo-out easing
- **Premium**: "Software feel" like a desktop application, not a website

## Key Features

### 1. Ambient Background System
- **Layered gradients**: 4-stack gradient base for vertical depth
- **Animated blobs**: 4 large, heavily blurred shapes (900-1400px) floating with 8-10s animations
- **Noise texture**: SVG noise pattern at 1.5% opacity for tactile quality
- **Grid overlay**: 64px technical grid at 2% opacity

### 2. Interactive Elements
- **Mouse-tracking spotlights**: Cards respond to cursor with radial gradient glows
- **Parallax hero**: Hero content fades, scales, and translates on scroll
- **Scroll reveal**: Elements animate in with staggered delays
- **Progress bar**: Subtle gradient progress indicator at top

### 3. Visual Effects
- **Multi-layer shadows**: Border highlight + soft diffuse + ambient darkness + accent glow
- **Gradient typography**: Vertical white gradients + animated accent shimmer
- **Glass cards**: Backdrop blur with gradient borders on hover
- **Shine effect**: Pseudo-element gradient sweep on buttons

### 4. Components

#### Navigation
- Fixed position with backdrop blur
- Desktop: Inline links with animated underlines
- Mobile: Animated slide-down panel (Menu/X icons)
- CTA buttons with accent glow

#### Hero Section
- Parallax scroll effect (opacity 1→0.5, scale 1→0.95, translateY 0→100px)
- Badge for new version notification
- Gradient text headline
- Trust indicators (rating, users, enterprise)
- Dual CTAs with hover lift

#### Features (Bento Grid)
- Asymmetric 6-column grid
- Variable card spans (hero: 4×2, others: 2×1, 3×1)
- Glass cards with spotlight tracking
- Icon boxes with hover glow
- Responsive (1→2→6 columns)

#### Pricing
- 3-tier pricing (Starter, Pro, Enterprise)
- Highlighted Pro card with gradient border
- Checkmark icons for features
- CTA buttons (primary/secondary)

#### CTA Section
- Centered glass card
- Gradient headline
- Dual action buttons

#### Footer
- 4-column grid
- Dark background (#020203)
- Social media links
- Copyright text

### 5. Animation Timing

| Animation | Duration | Easing |
|-----------|----------|---------|
| Quick interactions | 200ms | `[0.16, 1, 0.3, 1]` (expo-out) |
| Standard transitions | 300ms | ease-out |
| Entrance animations | 600ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Blob float | 8-10s | ease-in-out |
| Stagger delay | 80ms | - |

### 6. Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `background-deep` | `#020203` | Footer, deepest layers |
| `background-base` | `#050506` | Primary page canvas |
| `background-elevated` | `#0a0a0c` | Elevated surfaces |
| `surface` | `rgba(255,255,255,0.05)` | Card backgrounds |
| `foreground` | `#EDEDEF` | Primary text |
| `foreground-muted` | `#8A8F98` | Body text, descriptions |
| `accent` | `#5E6AD2` | Primary interactive color |
| `accent-bright` | `#6872D9` | Hover state |
| `accent-glow` | `rgba(94,106,210,0.3)` | Glow effects |
| `border-default` | `rgba(255,255,255,0.06)` | Hairline borders |

### 7. Typography Scale

| Level | Size | Weight | Usage |
|-------|------|--------|-------|
| Display | 4.5rem (72px) | 600 | Hero headlines |
| H1 | 3rem (48px) | 600 | Section headers |
| H2 | 2.25rem (36px) | 600 | Subsection headers |
| H3 | 1.5rem (24px) | 600 | Card titles |
| Body Large | 1.25rem (20px) | 400 | Lead paragraphs |
| Body | 1rem (16px) | 400 | Standard content |
| Label | 0.75rem (12px) | 500 | Tags, metadata |

### 8. Breakpoints

| Breakpoint | Width | Changes |
|------------|-------|---------|
| Mobile | < 768px | Single column, hamburger menu, reduced padding |
| Tablet | 768px - 1024px | 2-3 columns, intermediate grid |
| Desktop | > 1024px | Full asymmetric grid, full feature set |

## Usage

### Requirements
- Palette: `Modern-Dark-v2-Palette.css`
- Theme: `Modern-Dark-v2.css`
- Template: `HomeV5`

### Configuration

In `project/data/project.json`:

```json
{
  "config": {
    "template": "HomeV5",
    "palette": "Modern-Dark-v2-Palette",
    "theme": "Modern-Dark-v2"
  },
  "content": {
    "companyName": "Your Brand",
    "hero": {
      "heading": "Build faster with precision",
      "subheading": "Premium developer tools crafted for speed, reliability, and beautiful design."
    }
  }
}
```

### Props

| Prop | Type | Description |
|------|------|-------------|
| `content` | object | Content data from project.json |
| `meta` | object | Meta data (title, description, etc.) |

### Content Structure

The template uses the following content keys:

```javascript
{
  companyName: string,
  hero: {
    heading: string,
    subheading: string
  }
}
```

## Accessibility

- **Contrast ratios**: 15:1 (primary text), 6:1 (muted text)
- **Focus states**: Visible 2px accent ring with offset
- **Reduced motion**: Respects `prefers-reduced-motion`
- **Semantic HTML**: Proper heading hierarchy, ARIA labels
- **Keyboard navigation**: All interactive elements accessible

## Performance

- **Passive event listeners**: Scroll and mouse events use passive mode
- **Intersection Observer**: Efficient scroll detection
- **CSS transforms**: Hardware-accelerated animations
- **Debounced callbacks**: Optimized mouse tracking

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- IE11: ❌ Not supported (ES6, CSS Grid, Custom Properties)

## Customization

### Changing Colors

Edit `Modern-Dark-v2-Palette.css`:

```css
:root {
  --accent: #5E6AD2; /* Change accent color */
  --background-base: #050506; /* Change base background */
}
```

### Adjusting Animations

Edit `Modern-Dark-v2.css`:

```css
.ambient-blob {
  animation: float 10s ease-in-out infinite; /* Change duration */
}

.hover-lift:hover {
  transform: translateY(-4px); /* Change lift amount */
}
```

### Modifying Layout

Edit `HomeV5.jsx` bento grid classes:

```jsx
// Change card spans
<div className="glass-card bento-grid--item-1"> {/* span 4 cols, 2 rows */}
```

## Dependencies

- **React**: ^18.0.0 (useState, useEffect, useRef)
- **Astro**: ^4.0.0 (client:load directive)

## File Structure

```
src/
├── styles/
│   ├── palettes/
│   │   └── Modern-Dark-v2-Palette.css
│   └── themes/
│       └── Modern-Dark-v2.css
└── templates/
    └── home/
        └── HomeV5.jsx
```

## Changelog

### Version 1.0.0 (2024-02-01)
- Initial release
- Full Linear/Modern design system implementation
- Ambient blobs, spotlight effects, parallax hero
- Bento grid layout with asymmetric cards
- Complete responsive design
- Accessibility features

## Inspiration

- **Linear**: Precision micro-interactions, ambient lighting
- **Vercel**: Developer experience, technical aesthetic
- **Raycast**: Premium software feel, layered depth

## License

Part of the wazibiz code project. See project LICENSE for details.
