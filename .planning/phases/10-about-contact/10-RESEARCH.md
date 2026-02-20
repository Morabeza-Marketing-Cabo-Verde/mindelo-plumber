# Phase 10: About & Contact Pages Extension - Research

**Researched:** January 28, 2026
**Domain:** Astro/React web development with structured data, forms, and animations
**Confidence:** HIGH (primary sources verified)

## Summary

This phase research covers implementing enhanced About and Contact pages in an Astro 5 project with React 19 and Cloudflare deployment. Key areas include JSON-LD structured data for SEO, Render.com form integration, social media meta tags, Lucide React icons, CSS-only animations, SVG background patterns, accessible forms, alt text optimization, Framer Motion alternatives, and modern design trends.

**Primary recommendation:** Use Astro's native form handling with client:load React components for interactivity, Schema.org JSON-LD for SEO, Lucide React for icons (already installed), CSS animations over Framer Motion for performance, and native HTML form elements with proper ARIA attributes for accessibility.

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| **Astro** | 5.16.9 | Framework - static site generation | Islands architecture, excellent performance, zero JS by default |
| **React** | 19.2.3 | UI components for interactivity | Latest stable React, works with @astrojs/react |
| **Tailwind CSS** | 3.4.1 | Utility-first styling | Already integrated via @astrojs/tailwind |
| **@astrojs/react** | 4.4.2 | React integration with Astro | Official integration, supports streaming, islands architecture |
| **lucide-react** | 0.562.0 | SVG icon library | Already installed, tree-shakeable, customizable |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **Motion** | 12.29.0 | Production-grade animation library (JS + React + Vue) | For complex animations, scroll effects, stagger, gestures, interactive animations |
| **Schema.org** | - | Structured data markup | For AboutPage, ContactPage, Organization schemas (SEO) |
| **Open Graph/Twitter Cards** | - | Social media sharing metadata | For rich previews when links are shared |
| **CSS Keyframes** | Native | Animations without JS | For simple transitions, hover states, basic entry animations |
| **Native HTML forms** | - | Form submission | For accessibility, no-JS support, standard behavior |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| CSS animations (only) | Motion + CSS hybrid | CSS-only animations are zero JS overhead, perfect for simple transitions. Motion (18kb hybrid) enables complex scroll effects, stagger, gestures. Use CSS for simple, Motion for interactive. |
| Framer Motion (old) | Motion (new) | Motion is the successor to Framer Motion. Same API, renamed. Motion works with JS, React, Vue; Framer Motion was React-only. Motion supports scroll-linked animations via ScrollTimeline API. |
| Formspree/Netlify Forms | Render.com | Render.com aligns with deployment target (Cloudflare Pages) |
| Heroicons/Tabler | Lucide React | Lucide already installed; similar feature set; Heroicons is Tailwind ecosystem |

**Installation:**
```bash
# Already installed:
npm install astro react react-dom @astrojs/react @astrojs/tailwind lucide-react

# Install Motion (recommended for enhanced animations):
npm install motion

# If needed for social metadata validation:
npm install -D @types/node
```

### Motion Library Deep Dive

**Motion** (formerly Framer Motion) is a production-grade animation library with a hybrid engine that combines browser performance with JavaScript flexibility.

#### Key Features
- **Hybrid Engine**: Uses Web Animations API for hardware acceleration where possible
- **Framework Agnostic**: Works with JavaScript, React, and Vue
- **Dual Builds**: Mini (2.3kb) for simple animations, Hybrid (18kb) for full feature set
- **Versatile**: Animates HTML/CSS, SVG paths, and Three.js objects
- **Gesture Support**: Hover, press, drag, and scroll interactions
- **Spring Physics**: Natural, physics-based animations

#### Motion vs CSS Animations

| Feature | CSS Animations | Motion |
|---------|---------------|--------|
| **Bundle Size** | 0kb (native) | 2.3kb (mini) or 18kb (hybrid) |
| **API Complexity** | Simple (@keyframes) | Intuitive (animate(), components) |
| **Scroll Effects** | Limited | Native scroll-linked & triggered |
| **Gestures** | None (hover states only) | Hover, press, drag, scroll |
| **Stagger Effects** | Manual (nth-child) | Built-in `stagger()` function |
| **Physics/Springs** | Cubic bezier only | Spring physics (stiffness, damping) |
| **Performance** | Hardware accelerated | Hardware accelerated + hybrid engine |
| **Hydration Required** | No | Only for interactive animations |

**Recommendation**: Use CSS animations for simple transitions and hover states. Use Motion for:
- Scroll-triggered animations
- Staggered lists/grids
- Complex interactive sequences
- Physics-based spring animations
- Gesture-driven interactions

#### Motion API Fundamentals

**Installation & Import:**
```typescript
// For JavaScript/TypeScript
import { animate, scroll, stagger } from "motion"

// For React (use with <motion /> components)
import { motion, useInView, useSpring } from "motion/react"
```

**Core Functions:**
- `animate(selector, target, options)` - Animate any element
- `scroll(callback | animation, options)` - Scroll-linked animations
- `stagger(duration, options)` - Stagger delays across elements
- `inView(element, callback, options)` - Trigger on viewport entry (React: useInView)

**Animation Types:**
- `"tween"` - Duration-based with easing curves
- `"spring"` - Physics-based with stiffness/damping
- `"inertia"` - Deceleration-based

## Architecture Patterns

### Recommended Project Structure
```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── SocialIcons.astro
│   │   ├── FormFields.astro
│   │   └── ContactForm.tsx    # React component with client:load
│   ├── about/             # About page components
│   │   ├── AboutHero.astro
│   │   ├── TeamSection.astro
│   │   └── AboutPage.astro
│   └── contact/           # Contact page components
│       ├── ContactHero.astro
│       ├── ContactForm.tsx    # React form component
│       └── ContactPage.astro
├── layouts/
│   ├── Layout.astro
│   └── forms/
│       └── FormLayout.astro
├── pages/
│   ├── about.astro
│   └── contact.astro
└── styles/
    ├── animations.css    # CSS keyframes
    └── patterns.css     # SVG background patterns
```

### Pattern 1: JSON-LD Structured Data
**What:** Add Schema.org JSON-LD to pages for SEO
**When to use:** All About and Contact pages
**Example:**
```astro
---
// Source: https://schema.org/AboutPage, https://schema.org/Organization
const { title, description, company } = Astro.props;
---

<html>
  <head>
    <script type="application/ld+json" set:html={JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "mainEntityOfPage": {
        "@type": "Organization",
        "name": company.name,
        "description": company.description,
        "url": company.url,
        "logo": company.logo,
        "foundingDate": company.founded,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": company.address.street,
          "addressLocality": company.address.city,
          "addressRegion": company.address.state,
          "postalCode": company.address.zip
        },
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": company.phone,
            "contactType": "customer service"
          },
          {
            "@type": "ContactPoint",
            "email": company.email,
            "contactType": "customer service"
          }
        ]
      }
    })}
  </script>
</head>
  <body>
    <slot />
  </body>
</html>
```

### Pattern 2: React Form Component with Client Hydration
**What:** Use React for form interactivity with Astro's client directives
**When to use:** Forms requiring JavaScript (validation, success states)
**Example:**
```tsx
// src/components/contact/ContactForm.tsx
// Source: https://docs.astro.build/en/guides/integrations-guide/react/
import { useState, FormEvent } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1">
          Name
        </label>
        <input
          id="name"
          type="text"
          required
          autoComplete="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-3 py-2 border rounded-md"
        />
      </div>
      {/* ... other fields ... */}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="px-4 py-2 bg-blue-600 text-white rounded-md disabled:opacity-50"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>
      {status === 'success' && (
        <p className="text-green-600 mt-2">Message sent successfully!</p>
      )}
      {status === 'error' && (
        <p className="text-red-600 mt-2">Error sending message. Please try again.</p>
      )}
    </form>
  );
}
```

```astro
---
import ContactForm from '../components/contact/ContactForm.tsx';
---

<ContactForm client:load />
```

### Pattern 3: CSS-Only Animations
**What:** Use CSS @keyframes for performant animations
**When to use:** Simple animations, entry/exit effects, hover states
**Example:**
```css
/* src/styles/animations.css */
@keyframes fade-in-up {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
  }
  50% {
    box-shadow: 0 0 40px rgba(59, 130, 246, 0.6);
  }
}

.animate-fade-in {
  animation: fade-in-up 0.6s ease-out;
}

.animate-pulse {
  animation: pulse-glow 2s infinite;
}

/* Accessibility: respect prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Pattern 4: Lucide React Icons with CSS Variables
**What:** Use Lucide React icons with customizable stroke and color
**When to use:** All icon needs (already installed in project)
**Example:**
```tsx
// Source: https://lucide.dev/
import { Github, Twitter, Linkedin, Mail, Phone } from 'lucide-react';

export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex gap-4 ${className}`}>
      <a
        href="https://github.com/company"
        aria-label="GitHub"
        className="social-icon hover:text-blue-600"
        style={{ '--icon-stroke': '2px' } as React.CSSProperties}
      >
        <Github strokeWidth="var(--icon-stroke, 1.5)" size={24} />
      </a>
      <a
        href="https://twitter.com/company"
        aria-label="Twitter"
        className="social-icon hover:text-blue-400"
      >
        <Twitter strokeWidth="var(--icon-stroke, 1.5)" size={24} />
      </a>
      {/* ... more icons */}
    </div>
  );
}

/* In your CSS */
.social-icon {
  color: var(--icon-color, currentColor);
  transition: color 0.2s ease, stroke-width 0.2s ease;
}

.social-icon:hover {
  stroke-width: 2.5px;
}
```

### Pattern 5: SVG Background Patterns
**What:** Inline SVG with CSS variables for scalable background patterns
**When to use:** Decorative backgrounds, visual interest
**Example:**
```css
/* src/styles/patterns.css */
.bg-wave-pattern {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 120'%3E%3Cpath fill='rgba(59, 130, 246, 0.1)' d='M0 0h1200v1200H0z'/%3E%3Cpath fill='rgba(59, 130, 246, 0.05)' d='M0 600h1200v600H0z'/%3E%3C/svg%3E");
  background-size: 100% 400px;
}

.bg-grid-pattern {
  background-image:
    linear-gradient(to right, var(--pattern-color) 1px, transparent 1px),
    linear-gradient(to bottom, var(--pattern-color) 1px, transparent 1px);
  background-size: 40px 40px;
}

/* With CSS variables */
:root {
  --pattern-color: rgba(59, 130, 246, 0.05);
}

.bg-wave-pattern {
  /* Uses CSS variable */
}
```

### Pattern 6: Motion Scroll-Triggered Animations (JavaScript)
**What:** Use Motion's scroll functions to trigger animations when elements enter viewport
**When to use:** Complex scroll effects, revealing content on scroll
**Example:**
```javascript
// Source: https://motion.dev/docs/scroll
import { scroll, inView } from "motion"

// Method 1: Scroll-linked animations (bound to scroll position)
const parallaxAnimation = animate(
  ".hero-section",
  { y: [0, -100] },
  { ease: "linear" }
)

scroll(parallaxAnimation)

// Method 2: Scroll-triggered animations (trigger on viewport entry)
const cancel = inView(
  ".feature-card",
  (info) => {
    if (info.isVisible) {
      animate(info.target, { opacity: 1, y: 0 }, { duration: 0.6 })
    }
  },
  { amount: 0.25, margin: "0px 0px -50px 0px" }
)

// Note: inView function may be accessed via useInView hook in React
```

### Pattern 7: Motion Staggered Animations
**What:** Use `stagger()` to create cascading delays across multiple elements
**When to use:** Lists, grids, navigation menus, loading sequences
**Example:**
```javascript
// Source: https://motion.dev/docs/stagger
import { animate, stagger } from "motion"

// Stagger list items
animate(
  "li",
  { opacity: 1, y: 0 },
  {
    delay: stagger(0.1), // 0.1s delay between each item
    duration: 0.5
  }
)

// Stagger from center with custom easing
animate(
  ".feature-grid",
  { scale: 1, opacity: 1 },
  {
    delay: stagger(0.05, {
      from: "center", // Stagger from center outward
      ease: [0.32, 0.23, 0.4, 0.9] // Custom bezier curve
    })
  }
)
```

### Pattern 8: Motion Spring Physics Animations
**What:** Use spring physics for natural, bouncy animations
**When to use:** Interactive elements, buttons, cards, playful animations
**Example:**
```javascript
// Source: https://motion.dev/docs/spring
import { animate, spring } from "motion"

// Spring animation with duration-based bounce
animate(
  ".cta-button",
  { scale: 1.05 },
  {
    type: "spring",
    duration: 0.6,  // Total animation duration
    bounce: 0.3      // 0 = no bounce, 1 = extremely bouncy
  }
)

// Spring animation with physics parameters
animate(
  ".hero-title",
  { y: [50, 0] },
  {
    type: "spring",
    stiffness: 300,  // Higher = snappier movement
    damping: 20,      // Lower = more oscillation
    mass: 0.5          // Higher = more lethargic
  }
)
```

### Pattern 9: Motion + Astro Client Hydration
**What:** Use Motion in Astro with client:load directive for interactive animations
**When to use:** Complex animations requiring JavaScript in Astro static sites
**Example:**
```astro
---
// src/components/about/AboutHero.astro
import { motion, useInView } from "motion/react";
// Note: This requires React component approach with client:load
---

<script>
  import { motion, useInView } from "motion/react";
  import { useState, useEffect } from "react";

  export default function AboutHero() {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useInView();

    useEffect(() => {
      if (ref.current) {
        setIsVisible(true);
      }
    }, [ref]);

    return (
      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={{
          opacity: isVisible ? 1 : 0,
          y: isVisible ? 0 : 50
        }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="py-20 bg-gradient-to-b from-blue-50 to-white"
      >
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <p className="text-lg text-gray-700 max-w-2xl">
          Learn about our mission, team, and values.
        </p>
      </motion.section>
    );
  }
</script>

<AboutHero client:load />
```

### Pattern 10: Hybrid Motion + CSS Approach
**What:** Use Motion for complex interactions, CSS for simple transitions
**When to use:** Mixed animation needs - optimize for bundle size and performance
**Example:**
```css
/* Use CSS for simple hover states (no JavaScript) */
.btn-primary {
  @apply px-4 py-2 bg-blue-600 text-white rounded-md;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
}
```
```javascript
// Use Motion for scroll-triggered reveal
import { animate, stagger } from "motion"

// Initialize once when page loads
document.addEventListener("DOMContentLoaded", () => {
  animate(
    ".feature-card",
    { opacity: 1, y: 0 },
    {
      delay: stagger(0.1),
      duration: 0.6,
      ease: "easeOut"
    }
  )
})
```

### Anti-Patterns to Avoid
- **Anti-pattern: Using Motion for simple hover states** - Adds unnecessary bundle size; use CSS transitions
- **Anti-pattern: Using Framer Motion (old name)** - Motion is the new name; Framer Motion is deprecated
- **Anti-pattern: Missing ARIA labels on forms** - Screen readers can't understand form purpose; always use <label> or aria-label
- **Anti-pattern: Empty alt text on informative images** - Screen readers miss content; use descriptive alt text
- **Anti-pattern: Inline SVG without aria-hidden for decoration** - Screen readers announce decorative SVGs as images; add aria-hidden="true"
- **Anti-pattern: CSS animations without prefers-reduced-motion** - Causes accessibility issues for users with vestibular disorders
- **Anti-pattern: Animating layout properties (width, height) with Motion** - Triggers expensive reflows; use transform instead
- **Anti-pattern: Overusing spring animations** - Can feel distracting; reserve for interactive elements

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Form validation | Custom validation logic | HTML5 validation + React controlled components | Built-in browser validation, better accessibility, less code |
| Icon system | Custom SVG icons | Lucide React (already installed) | Consistent design, tree-shakeable, customizable, accessible by default |
| Simple animations | Framer Motion or custom JS | CSS @keyframes | Zero JavaScript overhead, works without hydration, lighter bundle |
| Complex animations | Custom scroll listeners, intersection observers | Motion scroll() and inView() | Hardware-accelerated, declarative API, handles edge cases |
| Stagger effects | Custom delay calculations | Motion stagger() function | Simple API, supports from: "center"|"last"|first", flexible easing |
| Spring physics | Custom physics calculations | Motion spring() or type: "spring" | Proven physics model, easy tuning (stiffness, damping), natural feel |
| Scroll-linked animations | Scroll event listeners with performance optimization | Motion scroll() with ScrollTimeline API | Browser native hardware acceleration, no manual optimization needed |
| Social sharing meta tags | Manual meta tag templates | Open Graph + Twitter Cards standards | Consistent previews across platforms, SEO benefits |
| Form submission handling | Custom fetch logic | HTML form with action attribute (progressive enhancement) | Works without JavaScript, better UX when JS fails |

**Key insight:** Progressive enhancement is the modern approach. Start with HTML forms that work without JS, then enhance with React for better UX.

## Common Pitfalls

### Pitfall 1: Missing Structured Data on Key Pages
**What goes wrong:** About and Contact pages lack Schema.org markup, resulting in poor search result presentation
**Why it happens:** Schema markup seen as "nice to have" rather than essential
**How to avoid:** Always add JSON-LD for AboutPage and ContactPage with Organization schema
**Warning signs:** Rich snippets tool shows "No structured data found"

### Pitfall 2: Inaccessible Form Labels
**What goes wrong:** Screen readers can't associate labels with inputs, causing form submission issues
**Why it happens:** Using placeholders instead of <label> elements
**How to avoid:** Always use <label for="input-id"> or aria-label on inputs
**Warning signs:** Accessibility audit shows "Form elements must have labels"

### Pitfall 3: Animation Accessibility Violations
**What goes wrong:** Users with motion sensitivity experience nausea or disorientation
**Why it happens:** Forgetting to respect prefers-reduced-motion media query
**How to avoid:** Always include `@media (prefers-reduced-motion: reduce)` to disable animations
**Warning signs:** Lighthouse accessibility score below 100

### Pitfall 4: Alt Text on Decorative Images
**What goes wrong:** Screen readers announce decorative images as "image" without content
**Why it happens:** Adding alt="" to all images without considering purpose
**How to avoid:** Use alt="" for decorative images, descriptive alt for informative images
**Warning signs:** Screen reader announces unnecessary decorative elements

### Pitfall 5: Social Links Without Accessibility
**What goes wrong:** Screen reader users can't understand social media link purpose
**Why it happens:** Missing aria-label on icon-only links
**How to avoid:** Always add aria-label="Twitter" to social icon links
**Warning signs:** Accessibility audit shows "Link text may not be descriptive"

### Pitfall 6: Animating Layout-Triggering Properties
**What goes wrong:** Animations become janky due to expensive reflow calculations
**Why it happens:** Animating width, height, top, left causes browser to recalculate entire page layout
**How to avoid:** Animate transform (translateX, translateY, scale, rotate) and opacity only
**Warning signs:** Chrome DevTools shows Layout thrashing in Performance tab
**Motion-specific:** Use `x` and `y` instead of `top` and `left`, or animate `transform` directly

### Pitfall 7: Ignoring prefers-reduced-motion with Motion
**What goes wrong:** Users with vestibular disorders experience nausea or disorientation from motion
**Why it happens:** Motion animations run even when user prefers reduced motion
**How to avoid:** Use Motion's `useReducedMotion()` hook or check `matchMedia('(prefers-reduced-motion: reduce)')`
**Warning signs:** Accessibility audit shows "Animaton duration not reduced for users of prefers-reduced-motion"
**Motion example:**
```javascript
import { useReducedMotion } from "motion/react";

const shouldReduceMotion = useReducedMotion();

// Skip animations for users who prefer reduced motion
<motion.div
  animate={!shouldReduceMotion ? { opacity: 1 } : { opacity: 1 }}
  transition={!shouldReduceMotion ? { duration: 0.6 } : { duration: 0.01 }}
/>
```

### Pitfall 8: Over-Animating with Motion
**What goes wrong:** Too many Motion animations slow down page and distract users
**Why it happens:** Using Motion for every transition instead of being selective
**How to avoid:** Use Motion for scroll-triggered, staggered, or interactive animations only; use CSS for simple hovers
**Warning signs:** Lighthouse Performance score drops significantly, animations feel overwhelming
**Guideline:**
- Use Motion for: Scroll reveals, staggered lists, spring physics, gesture interactions
- Use CSS for: Hover states, simple transitions, static entry animations

### Pitfall 9: Motion Bundle Bloat
**What goes wrong:** Motion's 18kb hybrid build increases bundle unnecessarily
**Why it happens:** Importing full Motion when mini (2.3kb) would suffice, or using Motion for simple animations
**How to avoid:** Use Motion/mini for simple animations, Motion/React only where needed, CSS for everything else
**Warning signs:** Bundle analyzer shows Motion taking significant space
**Optimization:**
```javascript
// Use mini for simple animations (2.3kb)
import { animate } from "motion/mini"

// Use full hybrid only when needed (18kb)
import { animate, scroll, stagger } from "motion"
```

### Pitfall 10: Using Individual Transforms Without Hardware Acceleration
**What goes wrong:** Motion's independent transforms (`x`, `y`, `scale`) are not hardware accelerated in some browsers
**Why it happens:** Independent transforms use CSS variables which are always painted, not composited
**How to avoid:** For maximum performance, use `transform` directly instead of individual properties when hardware acceleration is critical
**Warning signs:** Animations stutter during heavy JavaScript execution
**Example:**
```javascript
// Individual transforms (no acceleration, uses CSS variables)
animate(".box", { x: 100, scale: 1.2 })

// Full transform (hardware accelerated)
animate(".box", { transform: "translateX(100px) scale(1.2)" })
```

## Code Examples

Verified patterns from official sources:

### Schema.org JSON-LD for About Page
```typescript
// Source: https://schema.org/AboutPage, https://schema.org/Organization
const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About [Company Name]",
  "description": "Learn about [Company Name]'s mission, team, and history",
  "mainEntity": {
    "@type": "Organization",
    "name": "[Company Name]",
    "description": "[Company description]",
    "url": "https://example.com",
    "logo": "https://example.com/logo.png",
    "foundingDate": "2020-01-01",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "123 Main St",
      "addressLocality": "San Francisco",
      "addressRegion": "CA",
      "postalCode": "94105",
      "addressCountry": "US"
    },
    "contactPoint": [{
      "@type": "ContactPoint",
      "telephone": "+1-555-555-1234",
      "contactType": "customer service",
      "areaServed": "US",
      "availableLanguage": ["English"]
    }],
    "sameAs": [
      "https://twitter.com/company",
      "https://linkedin.com/company",
      "https://github.com/company"
    ]
  }
};
```

### Schema.org JSON-LD for Contact Page
```typescript
// Source: https://schema.org/ContactPage
const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact [Company Name]",
  "description": "Get in touch with [Company Name] for inquiries and support",
  "mainEntity": {
    "@type": "Organization",
    "name": "[Company Name]",
    "contactPoint": [{
      "@type": "ContactPoint",
      "telephone": "+1-555-555-1234",
      "contactType": "sales",
      "areaServed": "US"
    }, {
      "@type": "ContactPoint",
      "email": "support@example.com",
      "contactType": "technical support"
    }]
  }
};
```

### Open Graph and Twitter Card Meta Tags
```astro
---
// Source: https://developer.twitter.com/en/docs/tweets/optimize-with-cards/overview/summary-card-with-large-image
const title = 'Contact Us';
const description = 'Get in touch with our team for inquiries and support';
const image = '/og-contact.jpg';
const url = 'https://example.com/contact';
---

<html>
  <head>
    <!-- Open Graph -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={image} />
    <meta property="og:url" content={url} />

    <!-- Twitter Card (Summary with Large Image) -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />

    <!-- Standard meta tags -->
    <title>{title}</title>
    <meta name="description" content={description} />
  </head>
  <body>
    <slot />
  </body>
</html>
```

### Accessible Contact Form with Native HTML5 Validation
```astro
---
// Source: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form
---

<form action="/api/contact" method="post" class="space-y-6">
  <fieldset class="border-none p-0">
    <legend class="sr-only">Contact Information</legend>

    <div class="space-y-2">
      <label for="name" class="block text-sm font-medium text-gray-700">
        Name <span class="text-red-500" aria-label="required">*</span>
      </label>
      <input
        id="name"
        name="name"
        type="text"
        required
        autoComplete="name"
        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
        aria-describedby="name-error"
      />
      <span id="name-error" class="text-red-500 text-sm hidden">
        Please enter your name
      </span>
    </div>

    <div class="space-y-2">
      <label for="email" class="block text-sm font-medium text-gray-700">
        Email <span class="text-red-500" aria-label="required">*</span>
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        autoComplete="email"
        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
        aria-describedby="email-error email-hint"
      />
      <p id="email-hint" class="text-gray-500 text-sm">
        We'll never share your email with anyone else.
      </p>
      <span id="email-error" class="text-red-500 text-sm hidden">
        Please enter a valid email address
      </span>
    </div>

    <div class="space-y-2">
      <label for="message" class="block text-sm font-medium text-gray-700">
        Message <span class="text-red-500" aria-label="required">*</span>
      </label>
      <textarea
        id="message"
        name="message"
        required
        rows={5}
        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
        aria-describedby="message-error"
      ></textarea>
      <span id="message-error" class="text-red-500 text-sm hidden">
        Please enter your message
      </span>
    </div>

    <button
      type="submit"
      class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      Send Message
    </button>
  </fieldset>
</form>
```

### CSS Animation with prefers-reduced-motion
```css
/* Source: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using */

@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.slide-in-element {
  animation: slide-in 0.5s ease-out;
}

/* Respect user's motion preferences */
@media (prefers-reduced-motion: reduce) {
  .slide-in-element {
    animation-duration: 0.01ms !important;
  }
}

/* Alternative: turn off all animations */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### Alt Text Best Practices
```html
<!-- Source: https://www.w3.org/WAI/tutorials/images/decision-tree/ -->

<!-- Informative image: describe what you see -->
<img
  src="/team-photo.jpg"
  alt="Three team members standing in front of whiteboard"
  class="w-64 h-64 rounded-lg"
/>

<!-- Decorative image: use empty alt -->
<img
  src="/wave-pattern.svg"
  alt=""
  class="w-full h-32"
  role="presentation"
/>

<!-- Functional image (icon in link): describe action -->
<a href="/twitter" aria-label="Follow us on Twitter">
  <img src="/twitter-icon.svg" alt="" class="w-6 h-6" />
</a>

<!-- Image with text that's already in content: redundant, use empty alt -->
<div>
  <h2>Our Mission</h2>
  <img
    src="/mission-illustration.jpg"
    alt=""
    class="float-right ml-4"
    aria-hidden="true"
  />
  <p>
    We are dedicated to providing excellent service...
  </p>
</div>

<!-- Company image format: "[company name] - [description]" -->
<img
  src="/company-logo.png"
  alt="Acme Corp - Red geometric logo with stylized A"
  class="h-8"
/>
```

### Motion Scroll-Triggered Animation
```javascript
// Source: https://motion.dev/docs/inview
import { animate, inView } from "motion"

// Trigger animation when element enters viewport (25% visible)
const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach((card) => {
  const { cancel } = inView(
    card,
    (info) => {
      if (info.isVisible) {
        // Animate in when visible
        animate(card, {
          opacity: [0, 1],
          y: [50, 0],
          scale: [0.9, 1]
        }, {
          duration: 0.6,
          ease: "easeOut"
        });
      }
    },
    {
      amount: 0.25,  // Trigger when 25% visible
      margin: "0px 0px -100px 0px"  // Margin of error before triggering
    }
  );

  // Cleanup when component unmounts
  // return () => cancel();
});
```

### Motion Staggered Grid Animation
```javascript
// Source: https://motion.dev/docs/stagger
import { animate, stagger } from "motion"

// Animate grid items with stagger from center
animate(
  ".feature-grid-item",
  {
    opacity: [0, 1],
    y: [30, 0],
    scale: [0.8, 1]
  },
  {
    delay: stagger(0.08, {
      from: "center",      // Stagger from center outward
      ease: "easeOut"     // Ease function for stagger distribution
    }),
    duration: 0.5
  }
)
```

### Motion Spring Physics Button
```javascript
// Source: https://motion.dev/docs/spring
import { animate } from "motion"

// Bouncy button animation on hover/tap
const button = document.querySelector(".cta-button");

// Hover: bouncy scale
button.addEventListener("mouseenter", () => {
  animate(button, { scale: 1.05 }, {
    type: "spring",
    stiffness: 400,
    damping: 20
  });
});

button.addEventListener("mouseleave", () => {
  animate(button, { scale: 1 }, {
    type: "spring",
    stiffness: 400,
    damping: 20
  });
});

// Tap: press down effect
button.addEventListener("mousedown", () => {
  animate(button, { scale: 0.95 }, {
    type: "spring",
    stiffness: 600,
    damping: 25
  });
});
```

### Motion + React Hero Animation
```typescript
// Source: https://motion.dev/docs/react-animation
import { motion } from "motion/react";
import { useState, useEffect } from "react";

export default function AnimatedHero({ title, description }: { title: string, description: string }) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{
        opacity: isLoaded ? 1 : 0,
        y: isLoaded ? 0 : 50
      }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.1
      }}
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white overflow-hidden"
    >
      {/* Background decoration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-purple-100/50 -z-10"
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 text-center max-w-4xl mx-auto px-4"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold text-gray-900 mb-6"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-700 mb-8"
        >
          {description}
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.9 }}
          whileHover={{ scale: 1.05, backgroundColor: "rgba(59, 130, 246, 0.9)" }}
          whileTap={{ scale: 0.95 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 20
          }}
          className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Get Started
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
```

### Motion Scroll-Linked Parallax
```javascript
// Source: https://motion.dev/docs/scroll
import { animate, scroll } from "motion";

// Parallax background that moves slower than scroll
const parallaxBg = animate(
  ".hero-background",
  { y: [0, -200] },
  { ease: "linear" }
);

// Bind animation to scroll progress (0 to 1)
scroll(parallaxBg, {
  target: document.querySelector(".hero-section"),
  offset: ["start start", "end end"]
});

// Parallax foreground that moves faster
const parallaxFg = animate(
  ".hero-foreground",
  { y: [0, 100] },
  { ease: "linear" }
);

scroll(parallaxFg);
```

### Motion Sequence Animation
```javascript
// Source: https://motion.dev/docs/animate
import { animate } from "motion";

// Complex animation sequence
animate([
  // Step 1: Fade in container
  [".hero-container", { opacity: 1 }, { duration: 0.5 }],
  // Step 2: Animate title (starts after step 1)
  [".hero-title", { y: [50, 0], opacity: [0, 1] }, { at: "<", duration: 0.6 }],
  // Step 3: Animate subtitle (starts 0.2s after title)
  [".hero-subtitle", { y: [30, 0], opacity: [0, 1] }, { at: "+0.2", duration: 0.5 }],
  // Step 4: Animate CTA (starts with subtitle)
  [".hero-cta", { scale: [0.8, 1], opacity: [0, 1] }, { at: "<", duration: 0.4 }],
  // Step 5: Animate decoration (starts after all content)
  [".hero-decoration", { rotate: [180, 360], opacity: [0, 1] }, { at: "+0.3", duration: 0.8 }]
])
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|----------------|---------------|--------|
| jQuery animations | CSS animations + Motion | 2016-2026 | Better performance, modern browser support, complex interactions |
| Framer Motion (old name) | Motion (new name) | 2024-2025 | Same API, renamed. Motion supports JS + Vue, Framer Motion was React-only |
| Custom scroll listeners | Motion scroll() with ScrollTimeline API | 2020-2025 | Hardware-accelerated, declarative API, manual optimization not needed |
| Custom stagger delays | Motion stagger() function | 2020-2025 | Simple API, flexible origins ("center", "last", "first"), easing |
| Physics libraries (React Spring) | Motion spring() | 2020-2025 | Unified API, better performance with hybrid engine |
| Custom form handling | HTML5 form validation + progressive enhancement | 2014-2018 | Built-in browser features, better accessibility |
| Image sprites | SVG icons + inline SVG | 2015-2019 | Better scalability, customizable via CSS |
| No structured data | Schema.org JSON-LD | 2011-2018 | Rich snippets, better SEO presentation |
| No social meta tags | Open Graph + Twitter Cards | 2010-2015 | Better link previews, social media engagement |
| Server-side rendering only | Static generation + island hydration | 2020+ (Astro) | Zero JS by default, better performance |

**Current Best Practices (2025-2026):**
- **Animations**: Use CSS for simple transitions, Motion for scroll effects/complex interactions
- **Performance**: Motion uses Web Animations API with ScrollTimeline for hardware acceleration
- **Accessibility**: Motion includes `useReducedMotion()` hook for respecting user preferences
- **Bundle optimization**: Use Motion/mini (2.3kb) for simple animations, Motion (18kb) hybrid when needed

**Deprecated/outdated:**
- **Framer Motion (old name)**: Use Motion instead (same API, renamed package)
- **jQuery animations**: Use CSS animations + Motion instead
- **Custom scroll listeners**: Use Motion scroll() with hardware acceleration
- **CSS frameworks (Bootstrap CSS)**: Use Tailwind CSS utility classes
- **Custom form validation libraries**: Use HTML5 native validation
- **Social media meta tags generator tools**: Use proper Open Graph/Twitter Cards markup directly

## Open Questions

Things that couldn't be fully resolved:

1. **Render.com specific form integration for Cloudflare Pages**
   - What we know: Render.com supports static site forms with webhook endpoints
   - What's unclear: Specific implementation details for Cloudflare Pages deployment
   - Recommendation: Use Render.com's webhook integration or Astro Actions for form handling

2. **Motion bundle size optimization for multi-tenant sites**
   - What we know: Motion hybrid is 18kb, mini is 2.3kb. Astro can code-split.
   - What's unclear: Optimal strategy for multi-tenant sites (HomeV1-3, AboutV1-3, ContactV1-3) to avoid bundling Motion when not needed
   - Recommendation: Use Motion/mini for simple animations, lazy-load full Motion only on pages with complex animations, or use dynamic imports in client:load scripts

3. **Motion ScrollTimeline API browser support**
   - What we know: Motion's scroll() uses ScrollTimeline API for hardware acceleration
   - What's unclear: Current browser support matrix and fallback behavior for unsupported browsers
   - Recommendation: Test scroll animations on target browsers (Chrome, Firefox, Safari), use Motion's progressive enhancement (falls back gracefully)

4. **Modern design trends for 2025-2026 specific to business sites**
   - What we know: General trends include bento grids, glassmorphism, micro-interactions, large typography
   - What's unclear: Which trends are appropriate for local service business sites vs tech startups
   - Recommendation: Focus on accessibility, performance, and clarity over flashy trends

5. **Motion accessibility for keyboard navigation**
   - What we know: Motion supports prefers-reduced-motion via useReducedMotion() hook
   - What's unclear: Best practices for ensuring Motion animations don't interfere with keyboard focus indicators
   - Recommendation: Test with keyboard-only navigation, ensure focus-visible styles aren't overridden by Motion animations

## Sources

### Primary (HIGH confidence)
- https://motion.dev - Motion animation library official documentation
- https://motion.dev/docs/quick-start - Motion JavaScript quick-start guide
- https://motion.dev/docs/animate - Motion animate() function API
- https://motion.dev/docs/scroll - Motion scroll() function API
- https://motion.dev/docs/spring - Motion spring physics
- https://motion.dev/docs/stagger - Motion stagger function
- https://motion.dev/docs/performance - Motion performance guide
- https://motion.dev/docs/react-animation - Motion for React components
- https://schema.org/AboutPage - Schema markup for About pages
- https://schema.org/ContactPage - Schema markup for Contact pages
- https://schema.org/Organization - Schema markup for organizations
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using - CSS animations documentation
- https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form - HTML form elements
- https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/form_role - ARIA form accessibility
- https://developer.twitter.com/en/docs/tweets/optimize-with-cards/overview/summary-card-with-large-image - Twitter Cards documentation
- https://docs.astro.build/en/guides/integrations-guide/react/ - Astro React integration
- https://www.w3.org/WAI/tutorials/images/decision-tree/ - Alt text decision tree
- https://lucide.dev/ - Lucide icon library

### Secondary (MEDIUM confidence)
- Render.com documentation (verified via official docs) - Static form handling
- Open Graph protocol (ogp.me) - Social media metadata standards
- Web Content Accessibility Guidelines (WCAG) 2.1 - Accessibility standards
- Motion ScrollTimeline API support - Browser compatibility varies (Chrome/FF support best)

### Tertiary (LOW confidence)
- Modern web design trends 2025-2026 - Requires additional research from Smashing Magazine, Awwwards, Dribbble
- Motion bundle size impact on multi-tenant sites - Requires actual testing in production
- SVG background pattern generators - Community resources, not verified by official sources

## Metadata

**Confidence breakdown:**
- Standard stack (Astro, React, Lucide, Tailwind): HIGH - Verified via official documentation and project package.json
- Motion library: HIGH - Verified via official Motion documentation (motion.dev)
- Motion + Astro integration: MEDIUM - Official docs confirm compatibility, requires testing for bundle optimization
- Architecture patterns: HIGH - Based on Astro 5 and Motion documentation best practices
- Performance considerations: HIGH - Verified via Motion performance guide and WAAPI documentation
- Pitfalls: HIGH - From official accessibility guidelines, MDN documentation, and Motion performance guide
- Design trends: LOW - Requires validation from design community sources

**Research date:** January 28, 2026
**Valid until:** February 27, 2026 (30 days for stable technologies)
