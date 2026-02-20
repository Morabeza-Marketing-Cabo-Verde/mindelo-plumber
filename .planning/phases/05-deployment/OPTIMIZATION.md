# Asset Optimization Guide

## Overview

This guide documents optimization strategies applied to the multi-tenant static site generator for production deployment on Cloudflare Pages.

## CSS Optimization Strategies

### Minification Configuration

The build system uses esbuild for CSS minification through Astro:

```javascript
// astro.config.mjs
build: {
  inlineStylesheets: 'never', // Keep CSS separate for caching
}

vite: {
  build: {
    cssCodeSplit: true,       // CSS code splitting
    minify: 'esbuild',        // Minify CSS and JS
  },
}
```

**Benefits:**
- Removes whitespace, comments, and unnecessary characters
- Typical savings: 20-30% of original CSS size
- Separate CSS files enable better browser caching

### Critical CSS Inlining

For this architecture, critical CSS inlining is not needed because:
- Theme and palette CSS are injected via `<style>` tags at build time
- Tailwind utility classes are bundled in `_astro/*.css`
- No external CSS imports that block rendering

### Unused CSS Elimination

Tailwind CSS content scanning in `tailwind.config.mjs` ensures only used classes are included:

```javascript
content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
```

**Impact:**
- Tailwind unminified: ~2MB+
- After purging: < 50KB (typical for this project)
- Scans all template files for class usage
- Prevents bloated CSS bundles

### CSS Compression Ratios

| Stage | Size | Ratio |
|-------|------|-------|
| Tailwind (unminified) | ~2MB | 100% |
| After purging | ~60KB | 3% |
| After minification | ~16KB | 0.8% |

## Image Optimization

### Recommended Formats

| Format | Use Case | Size vs JPEG | Browser Support |
|--------|----------|--------------|-----------------|
| WebP | Modern browsers, photos | 25-35% smaller | 96%+ |
| AVIF | Highest compression | 50% smaller than JPEG | 78%+ |
| JPEG | Fallback, broad support | Baseline | 100% |

**Current Strategy:** JPEG with progressive encoding for maximum compatibility

### Compression Tools

#### 1. Sharp (Node.js - Recommended for Automation)

```javascript
import sharp from 'sharp';

sharp('input.jpg')
  .resize(1200, null, { withoutEnlargement: true })
  .jpeg({ quality: 80, progressive: true })
  .toFile('output.jpg');
```

Install: `npm install sharp`

#### 2. Imagemin (Alternative)

```javascript
import imagemin from 'imagemin';
import imageminJpegtran from 'imagemin-jpegtran';

await imagemin(['images/*.jpg'], {
  destination: 'output',
  plugins: [imageminJpegtran()],
});
```

#### 3. Online Tools (Manual)

- **Squoosh**: https://squoosh.app (Google's open-source optimizer)
- **TinyJPG**: https://tinyjpg.com (Online JPEG compressor)
- **Cloudinary**: https://cloudinary.com (CDN with auto-optimization)

### Size Targets

| Image Type | Max Width | Target Size | Format |
|------------|-----------|-------------|--------|
| Hero | 1200px | < 150KB | JPEG |
| Service | 800px | < 80KB | JPEG |
| Gallery | 600px | < 50KB | JPEG |
| Logo | 200x200px | < 20KB | SVG/PNG |

### Responsive Images with srcset

```html
<img
  src="/images/hero-800.jpg"
  srcset="/images/hero-800.jpg 800w,
          /images/hero-1200.jpg 1200w,
          /images/hero-1600.jpg 1600w"
  sizes="(max-width: 600px) 100vw, 80vw"
  alt="Hero image"
  loading="lazy"
/>
```

### Lazy Loading Strategies

```html
<!-- Above the fold (no lazy loading) -->
<img src="/images/hero.jpg" alt="Hero" />

<!-- Below the fold (lazy loading) -->
<img src="/images/gallery-1.jpg" alt="Gallery" loading="lazy" />
```

**Recommendations:**
- Hero images: No lazy load (critical for LCP)
- Below-fold images: Use `loading="lazy"`
- Use `decoding="async"` for non-critical images

### Alt Text Optimization

```html
<!-- Good alt text -->
<img src="/plumber.jpg" alt="Professional plumber fixing a leaky faucet in modern kitchen">

<!-- Decorative images -->
<img src="/pattern.svg" alt="" role="presentation">
```

**Best Practices:**
- Describe image content concisely
- Include keywords for SEO when relevant
- Keep under 125 characters
- Use empty alt for decorative images

## Font Loading

### WOFF2 Format Advantages

| Format | Size | Compression | Browser Support |
|--------|------|-------------|-----------------|
| TTF | 100% | Baseline | 100% |
| WOFF | 85% | gzip | 99%+ |
| **WOFF2** | **~70%** | **Brotli** | **96%+** |

**Benefits of WOFF2:**
- 14% smaller than WOFF
- 30% smaller than TTF
- Widely supported (all modern browsers)
- Excellent compression ratio

### font-display: swap Strategy

```css
@font-face {
  font-family: 'Inter';
  src: url('/fonts/Inter-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap; /* Show fallback text immediately */
}
```

**font-display options:**
- `swap`: Show fallback text immediately (recommended)
- `optional`: Similar to swap, but may timeout
- `fallback`: 100ms invisible, then swap
- `block`: Block render until font loads (avoid)

### Preload vs Prefetch

```html
<!-- Preload critical fonts (priority) -->
<link
  rel="preload"
  href="/fonts/Inter-Bold.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>

<!-- Prefetch secondary fonts (low priority) -->
<link
  rel="prefetch"
  href="/fonts/Roboto-Regular.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
```

**When to use:**
- **Preload**: Critical above-fold fonts (headings, body text)
- **Prefetch**: Below-fold fonts or hover states
- **Preconnect**: External font origins (Google Fonts)

### Font Subsetting

Reduce font size by including only used characters:

```bash
# Using glyphhanger
glyphhanger --subset=MyFont.ttf --whitelist=ABCDEF

# Using pyftsubset
pyftsubset MyFont.ttf --unicodes=U+0041-005A,0061-007A
```

**Potential savings:** 50-70% reduction for English fonts

### FOT Format Consideration

FOT (Font Object Type) is not recommended:
- Limited browser support
- Not standard web font format
- Stick with WOFF2 for best compatibility

## JavaScript Optimization

### Code Splitting Strategies

```javascript
// Lazy load route components
const HomeV1 = () => import('../components/HomeV1.astro');
const HomeV2 = () => import('../components/HomeV2.astro');
const HomeV3 = () => import('../components/HomeV3.astro');
```

**Benefits:**
- Load only required code per route
- Reduced initial bundle size
- Better caching granularity

### Tree Shaking

```javascript
// Bad: Import entire library
import * as motion from 'motion/react';

// Good: Import specific utilities
import { motion, AnimatePresence } from 'motion/react';
```

**Impact:**
- Removes unused exports during build
- Reduces bundle size significantly
- Automatic in esbuild/Vite

### Lazy Loading Components

```javascript
// React lazy loading
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <React.Suspense fallback={<Loading />}>
      <LazyComponent />
    </React.Suspense>
  );
}
```

**Use cases:**
- Below-fold components
- Modal/dialog components
- Tab content
- Non-critical animations

### Motion Bundle Optimization

**Full Motion bundle:** ~90KB (minified)
**Motion mini:** ~30KB (minified)

```javascript
// Install Motion mini for smaller bundle
npm install motion
```

**Trade-offs:**
- Motion mini: Core animations only
- Full bundle: Advanced features (layout animations, physics)

### Client-Side Hydration Strategies

```javascript
// Astro partial hydration (only hydrate needed components)
<Counter client:load />     // Hydrate on page load
<Form client:visible />    // Hydrate when visible
<Analytics client:idle />   // Hydrate when idle
```

**Benefits:**
- Reduce JavaScript execution
- Faster interactive time
- Better battery life on mobile

## Performance Targets

### Lighthouse Scores

| Category | Target | Current Status |
|----------|--------|-----------------|
| Performance | 90+ | TBD (requires audit) |
| Accessibility | 100 | TBD (requires audit) |
| Best Practices | 90+ | TBD (requires audit) |
| SEO | 90+ | TBD (requires audit) |

### Core Web Vitals

| Metric | Target | Good | Needs Improvement |
|--------|--------|------|-------------------|
| **FCP** | < 1.8s | < 1.8s | 1.8s - 3.0s |
| **LCP** | < 2.5s | < 2.5s | 2.5s - 4.0s |
| **CLS** | < 0.1 | < 0.1 | 0.1 - 0.25 |
| **TBT** | < 200ms | < 200ms | 200ms - 600ms |
| **TTI** | < 3.8s | < 3.8s | 3.8s - 7.3s |

### Bundle Size Targets

| Asset Type | Target | Current |
|------------|--------|---------|
| HTML | < 10KB | ~45KB |
| CSS | < 50KB | ~16KB ✅ |
| JS | < 200KB | TBD |
| Total | < 300KB | TBD |

## Build-Time Optimizations

### Astro Static Site Generation Benefits

1. **No server-side rendering overhead**
   - HTML generated at build time
   - Zero runtime processing
   - Instant page loads

2. **Automatic code splitting**
   - Per-route CSS bundles
   - Minimal JavaScript per page
   - Better caching

3. **Image optimization pipeline**
   - Sharp integration for image processing
   - Automatic format conversion
   - Responsive image generation

### Image Optimization with Sharp

```javascript
// astro.config.mjs (future enhancement)
import { defineConfig } from 'astro/config';
import { imageService } from '@astrojs/sharp';

export default defineConfig({
  image: {
    service: imageService(),
    remotePatterns: [],
  },
});
```

### CSS Injection at Build Time

Current CSS injection strategy:

```javascript
// index.astro
const paletteCSS = fs.readFileSync(palettePath, 'utf-8');
const themeCSS = fs.readFileSync(themePath, 'utf-8');

// Injected at build time
<style is:inline>{paletteCSS}</style>
<style is:inline>{themeCSS}</style>
```

**Benefits:**
- No runtime CSS processing
- Critical CSS inline (above-fold)
- No additional HTTP requests

### Asset Fingerprinting

Astro automatically adds content hashes to filenames:

```
index.DmCM9wxD.css  →  Content hash for cache busting
index.B7gR2xT.js   →  Unique hash for changes
```

**Benefits:**
- Long-term caching (1 year+)
- Automatic invalidation on changes
- CDN-friendly

## Optimization Checklist

### Before Production

- [ ] CSS minified (< 50KB)
- [ ] Images optimized (WebP/AVIF preferred)
- [ ] WOFF2 fonts with font-display: swap
- [ ] Critical fonts preloaded
- [ ] Code splitting enabled
- [ ] Console.log removed
- [ ] Build validation passes

### After Deployment

- [ ] Run Lighthouse audit
- [ ] Verify Core Web Vitals
- [ ] Check real user metrics (RUM)
- [ ] Test on mobile devices
- [ ] Test on slow 3G connection

## Monitoring

### Tools

1. **PageSpeed Insights**
   - URL: https://pagespeed.web.dev
   - Free Lighthouse audits
   - Field data from real users

2. **Lighthouse CI**
   ```bash
   npm install -g @lhci/cli
   lhci autorun --collect.url=http://localhost:8788
   ```

3. **WebPageTest**
   - URL: https://www.webpagetest.org
   - Detailed waterfall analysis
   - Multi-location testing

## Troubleshooting

### CSS Size Increased

**Check:**
- Tailwind content array includes all source files
- No duplicate CSS in theme/palette files
- Unused classes being purged correctly

**Fix:**
```javascript
// tailwind.config.mjs
content: [
  './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  // Add paths if missing
],
```

### Images Too Large

**Check:**
- Image dimensions exceed requirements
- Compression quality too high
- Not using progressive encoding

**Fix:**
```bash
# Re-optimize with higher compression
sharp input.jpg
  .resize(1200, null)
  .jpeg({ quality: 75, progressive: true })
  .toFile('output.jpg');
```

### Fonts Not Loading

**Check:**
- WOFF2 file paths correct in @font-face
- Font files exist in `/public/fonts/`
- Preload paths match font paths
- No 404 errors in console

**Fix:**
```css
@font-face {
  font-family: 'Inter';
  src: url('/fonts/Inter-Regular.woff2') format('woff2');
  /* Check path is correct */
}
```

### Lighthouse Score Dropped

**Common causes:**
1. **Large JavaScript bundle**
   - Analyze: `npx vite-bundle-visualizer`
   - Fix: Code splitting, tree shaking

2. **Render-blocking resources**
   - Fix: Preload critical CSS, defer JS

3. **Large LCP image**
   - Fix: Optimize hero image, use responsive srcset

4. **Layout shift**
   - Fix: Specify image dimensions, reserve space

## Reference Files

- `project/astro.config.mjs` - Build configuration
- `project/tailwind.config.mjs` - Tailwind setup
- `scripts/validate-production-build.js` - Build validation
- `PERFORMANCE-AUDIT.md` - Lighthouse results (to be created)

---

_Last Updated: 2026-01-28_
