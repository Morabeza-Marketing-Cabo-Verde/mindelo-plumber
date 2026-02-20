# Performance Audit Framework

## Overview

This framework documents how to conduct performance audits, interpret results, and implement optimizations for the multi-tenant static site generator.

## Lighthouse Audit

### How to Run Lighthouse

#### Option 1: Chrome DevTools (Recommended)

1. Open site in Chrome browser
2. Press `F12` or `Cmd+Option+I` to open DevTools
3. Click the **Lighthouse** tab
4. Configure audit:
   - **Categories**: Performance, Accessibility, Best Practices, SEO
   - **Device**: Desktop or Mobile
   - **Throttling**: Simulated 4G (default)
5. Click **Analyze page load**
6. Wait 30-60 seconds for audit to complete

#### Option 2: PageSpeed Insights

1. Visit https://pagespeed.web.dev
2. Enter site URL
3. Click **Analyze**
4. Review both Lab data (Lighthouse) and Field data (CrUX)

#### Option 3: Lighthouse CI (Automated)

```bash
# Install Lighthouse CI
npm install -g @lhci/cli

# Create lighthouserc.json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:8788"],
      "numberOfRuns": 3
    },
    "assert": {
      "preset": "lighthouse:recommended"
    }
  }
}

# Run audit
lhci autorun
```

### Expected Scores

| Category | Target | Good | Needs Improvement |
|----------|--------|------|-------------------|
| Performance | **90+** | 90-100 | 50-89 |
| Accessibility | **100** | 90-100 | 50-89 |
| Best Practices | **90+** | 90-100 | 50-89 |
| SEO | **90+** | 90-100 | 50-89 |

### Common Lighthouse Issues and Fixes

#### 1. Serve images in next-gen formats

**Issue:** Using JPEG instead of WebP/AVIF

**Fix:**
```javascript
// Convert images to WebP using sharp
sharp('input.jpg')
  .webp({ quality: 80 })
  .toFile('output.webp');
```

#### 2. Minify CSS

**Status:** ✅ Already configured

```javascript
// astro.config.mjs
vite: {
  build: {
    minify: 'esbuild',
  },
}
```

#### 3. Eliminate render-blocking resources

**Issue:** CSS loading blocks rendering

**Fix:**
```html
<!-- Preload critical CSS -->
<link rel="preload" href="/_astro/index.css" as="style" />

<!-- Defer non-critical CSS -->
<link rel="preload" href="/_astro/below-fold.css" as="style" media="print" onload="this.media='all'" />
```

#### 4. Reduce unused JavaScript

**Issue:** Large JavaScript bundles

**Fix:**
- Enable code splitting
- Remove unused dependencies
- Use dynamic imports for lazy loading

#### 5. Enable text compression

**Status:** ✅ Auto-enabled on Cloudflare CDN

#### 6. Use efficient cache policy

**Status:** ✅ Auto-enabled with asset fingerprinting

## Core Web Vitals

### First Contentful Paint (FCP)

**Definition:** Time when first text or image is painted

**Target:** < 1.8s
**Good:** < 1.8s
**Needs Improvement:** 1.8s - 3.0s
**Poor:** > 3.0s

**Optimization:**
- Preload critical CSS
- Use WOFF2 fonts with font-display: swap
- Minimize blocking JavaScript
- Minimize server response time

**Current Status:**
- CSS: 16KB (minified)
- Fonts: WOFF2 with preload
- JS: Minimal (Astro static site)

### Largest Contentful Paint (LCP)

**Definition:** Time when largest content element is painted

**Target:** < 2.5s
**Good:** < 2.5s
**Needs Improvement:** 2.5s - 4.0s
**Poor:** > 4.0s

**Optimization:**
- Optimize hero images (< 150KB)
- Use WebP format with JPEG fallback
- Use responsive images with srcset
- Lazy load below-fold images
- Preload hero image

**Example:**
```html
<link rel="preload" as="image" href="/images/hero.webp" fetchpriority="high">
<img src="/images/hero.webp" srcset="/images/hero-800.webp 800w, /images/hero-1200.webp 1200w" sizes="80vw" alt="Hero">
```

### Cumulative Layout Shift (CLS)

**Definition:** Measure of visual stability (layout shifts)

**Target:** < 0.1
**Good:** < 0.1
**Needs Improvement:** 0.1 - 0.25
**Poor:** > 0.25

**Optimization:**
- Always include width and height on images
- Reserve space for ads and dynamic content
- Use `min-height` for containers
- Avoid inserting content above existing content

**Example:**
```html
<!-- Bad (causes layout shift) -->
<img src="/hero.jpg" alt="Hero">

<!-- Good (reserves space) -->
<img src="/hero.jpg" alt="Hero" width="1200" height="800" loading="eager">
```

### Total Blocking Time (TBT)

**Definition:** Total time main thread is blocked

**Target:** < 200ms
**Good:** < 200ms
**Needs Improvement:** 200ms - 600ms
**Poor:** > 600ms

**Optimization:**
- Minimize JavaScript execution
- Use code splitting
- Defer non-critical JavaScript
- Use web workers for heavy computations
- Remove unused JavaScript

### Time to Interactive (TTI)

**Definition:** Time when page is fully interactive

**Target:** < 3.8s
**Good:** < 3.8s
**Needs Improvement:** 3.8s - 7.3s
**Poor:** > 7.3s

**Optimization:**
- Reduce JavaScript bundle size
- Minimize main thread work
- Use lazy loading for components
- Optimize third-party scripts

## Performance Bottlenecks

### 1. Large JavaScript Bundles

**Symptoms:**
- TBT > 200ms
- TTI > 3.8s
- Long tasks in performance timeline

**Diagnosis:**
```bash
# Analyze bundle size
npx vite-bundle-visualizer
```

**Solutions:**
- Enable code splitting
- Remove unused dependencies
- Use dynamic imports
- Switch to Motion mini from full Motion bundle

### 2. Unoptimized Images

**Symptoms:**
- LCP > 2.5s
- Slow FCP
- Large payload sizes

**Diagnosis:**
```bash
# Check image sizes
ls -lh project/public/images/*.jpg
```

**Solutions:**
- Convert to WebP/AVIF
- Compress with Sharp
- Use responsive images
- Lazy load below-fold images

### 3. Render-Blocking Resources

**Symptoms:**
- Slow FCP
- Long blank screen time

**Diagnosis:**
- Check Network tab for waterfall
- Look for red "blocking" labels

**Solutions:**
- Preload critical CSS
- Defer non-critical CSS
- Use async/defer for JavaScript
- Inline critical CSS

### 4. Unused CSS

**Symptoms:**
- Large CSS file size (> 50KB)
- Slow CSS parsing

**Diagnosis:**
- Lighthouse "unused CSS" warning
- Check Tailwind purging is working

**Solutions:**
- Verify Tailwind content array
- Remove unused custom CSS
- Enable CSS code splitting

### 5. Third-Party Scripts

**Symptoms:**
- Increased TBT
- Additional network requests
- Privacy concerns

**Solutions:**
- Evaluate if script is necessary
- Defer loading
- Use `loading="lazy"` for iframes
- Consider self-hosting alternatives

## Optimization Recommendations

### Bundle Analysis and Code Splitting

#### Analyze Bundle Size

```bash
# Using vite-bundle-visualizer
npx vite-bundle-visualizer

# Using rollup-plugin-visualizer
npm install rollup-plugin-visualizer -D
```

#### Code Splitting Strategy

```javascript
// Dynamic imports for components
const HomeV1 = () => import('../components/HomeV1.astro');
const HomeV2 = () => import('../components/HomeV2.astro');
const HomeV3 = () => import('../components/HomeV3.astro');

// Route-based code splitting
const routes = [
  { path: '/', component: () => import('./pages/index.astro') },
  { path: '/about', component: () => import('./pages/about.astro') },
  { path: '/contact', component: () => import('./pages/contact.astro') },
];
```

### Image Compression and Format Conversion

#### Convert to WebP

```javascript
import sharp from 'sharp';

sharp('input.jpg')
  .webp({ quality: 80, effort: 4 })
  .toFile('output.webp');
```

#### Create Responsive Images

```javascript
import sharp from 'sharp';

const sizes = [400, 800, 1200, 1600];

await Promise.all(
  sizes.map(size =>
    sharp('input.jpg')
      .resize(size, null, { withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(`output-${size}.webp`)
  )
);
```

### Critical CSS Inlining

#### Extract Critical CSS

```javascript
import critical from 'critical';

critical.generate({
  base: 'dist/',
  src: 'index.html',
  target: 'dist/index-critical.html',
  extract: true,
  inline: true,
  width: 375,
  height: 667,
});
```

#### Manual Critical CSS (Current Approach)

```html
<style is:inline>
  /* Critical CSS for above-fold content */
  /* Already injected via Astro build process */
</style>
```

### Lazy Loading Strategies

#### Native Lazy Loading

```html
<!-- Images -->
<img src="/image.jpg" loading="lazy" alt="..." />

<!-- Iframes -->
<iframe src="..." loading="lazy"></iframe>
```

#### Intersection Observer (Advanced)

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      observer.unobserve(img);
    }
  });
});

document.querySelectorAll('img[data-src]').forEach(img => {
  observer.observe(img);
});
```

### CDN Optimization

#### Cloudflare Pages CDN Benefits

- **Automatic HTTPS**: Free SSL certificates
- **Edge caching**: Content delivered from 300+ locations
- **Image optimization**: Automatic format conversion
- **Brotli compression**: 15-20% better than gzip
- **HTTP/2 and HTTP/3**: Multiplexing support

#### Cache Headers

```javascript
// Wrangler.toml
[headers]
  pattern = "*.woff2"
  headers = [
    { key = "Cache-Control", value = "public, max-age=31536000, immutable" }
  ]
```

## Monitoring Strategy

### PageSpeed Insights

**URL:** https://pagespeed.web.dev

**Benefits:**
- Free Lighthouse audits
- Real user data (CrUX)
- Historical performance tracking
- Mobile and desktop testing

**Usage:**
1. Enter site URL
2. Review Lab data (Lighthouse)
3. Review Field data (CrUX)
4. Track changes over time

### Lighthouse CI Integration

#### Setup

```bash
# Install Lighthouse CI
npm install -g @lhci/cli

# Create lighthouserc.json
cat > lighthouserc.json <<EOF
{
  "ci": {
    "collect": {
      "url": ["http://localhost:8788"],
      "numberOfRuns": 3,
      "staticDistDir": "./dist"
    },
    "upload": {
      "target": "temporary-public-storage"
    },
    "assert": {
      "preset": "lighthouse:recommended",
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "categories:accessibility": ["error", { "minScore": 1.0 }],
        "categories:best-practices": ["error", { "minScore": 0.9 }],
        "categories:seo": ["error", { "minScore": 0.9 }]
      }
    }
  }
}
EOF

# Run audit
lhci autorun
```

#### CI/CD Integration

```yaml
# .github/workflows/lighthouse.yml
name: Lighthouse CI
on: [push, pull_request]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm install -g @lhci/cli
      - run: lhci autorun
```

### Core Web Vitals Monitoring

#### Google Search Console

**Setup:**
1. Add site to Google Search Console
2. Go to "Enhancements" > "Core Web Vitals"
3. Review URL-level performance data

**Benefits:**
- Real user metrics
- Mobile and desktop data
- URL-level issues
- Search impact data

#### Web Vitals JavaScript API

```javascript
import { getCLS, getFID, getLCP, getFCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getLCP(console.log);
getFCP(console.log);
getTTFB(console.log);
```

### Real User Monitoring (RUM)

#### Cloudflare Web Analytics

**Setup:**
```html
<script defer src='https://static.cloudflareinsights.com/beacon.min.js'
  data-cf-beacon='{"token": "YOUR_TOKEN"}'>
</script>
```

**Benefits:**
- Free for Cloudflare customers
- No configuration needed
- Real user metrics
- Performance insights

#### Custom RUM Implementation

```javascript
// Send metrics to analytics
function reportWebVitals(metric) {
  const { name, value, rating } = metric;

  // Send to analytics
  gtag('event', name, {
    value: Math.round(name === 'CLS' ? value * 1000 : value),
    event_label: rating,
    non_interaction: true,
  });
}

// Initialize web-vitals
import { getCLS, getFID, getLCP } from 'web-vitals';
getCLS(reportWebVitals);
getFID(reportWebVitals);
getLCP(reportWebVitals);
```

## Audit Template

### Performance Audit Report Template

```markdown
# Performance Audit Report - [Date]

## Environment
- URL: [site-url]
- Device: Desktop/Mobile
- Connection: 4G (simulated)
- Browser: Chrome [version]

## Lighthouse Scores

| Category | Score | Status |
|----------|-------|--------|
| Performance | [X]/100 | [PASS/FAIL] |
| Accessibility | [X]/100 | [PASS/FAIL] |
| Best Practices | [X]/100 | [PASS/FAIL] |
| SEO | [X]/100 | [PASS/FAIL] |

## Core Web Vitals

| Metric | Value | Target | Status |
|--------|-------|--------|--------|
| FCP | [X]s | < 1.8s | [PASS/FAIL] |
| LCP | [X]s | < 2.5s | [PASS/FAIL] |
| CLS | [X] | < 0.1 | [PASS/FAIL] |
| TBT | [X]ms | < 200ms | [PASS/FAIL] |
| TTI | [X]s | < 3.8s | [PASS/FAIL] |

## Opportunities

- [List Lighthouse opportunities]

## Diagnostics

- [List Lighthouse diagnostics]

## Asset Analysis

| Asset | Size | Status |
|-------|------|--------|
| HTML | [X]KB | [OK/WARN] |
| CSS | [X]KB | [OK/WARN] |
| JS | [X]KB | [OK/WARN] |
| Images | [X]KB | [OK/WARN] |
| Fonts | [X]KB | [OK/WARN] |

## Recommendations

1. [Priority 1 recommendation]
2. [Priority 2 recommendation]
3. [Priority 3 recommendation]

## Next Steps

- [ ] Implement Priority 1 fixes
- [ ] Re-run audit
- [ ] Monitor improvements
```

## Performance Budgets

### Set Up Budgets in Lighthouse

```json
{
  "budgets": [
    {
      "path": "*.html",
      "timings": [
        {
          "metric": "first-contentful-paint",
          "budget": 1800
        },
        {
          "metric": "largest-contentful-paint",
          "budget": 2500
        }
      ]
    },
    {
      "path": "/*.css",
      "resourceSizes": [
        {
          "resourceType": "stylesheet",
          "budget": 50000
        }
      ]
    },
    {
      "path": "/*.js",
      "resourceSizes": [
        {
          "resourceType": "script",
          "budget": 200000
        }
      ]
    },
    {
      "path": "/*.{png,jpg,jpeg,webp}",
      "resourceSizes": [
        {
          "resourceType": "image",
          "budget": 150000
        }
      ]
    }
  ]
}
```

## Current Project Status

### Verified Optimizations

| Optimization | Status | Details |
|--------------|--------|---------|
| CSS minification | ✅ Complete | esbuild enabled, 16KB output |
| CSS code splitting | ✅ Complete | Astro CSS code splitting |
| Unused CSS purging | ✅ Complete | Tailwind content scanning |
| Image optimization | ✅ Complete | JPEG progressive, < 200KB |
| WOFF2 fonts | ✅ Complete | All fonts WOFF2 format |
| Font preloading | ✅ Complete | Critical fonts preloaded |
| font-display: swap | ✅ Complete | Prevents text flash |
| Asset fingerprinting | ✅ Complete | Automatic with Astro |
| Build validation | ✅ Complete | Script created and working |

### Pending Verification

| Task | Status | Required Action |
|------|--------|-----------------|
| Lighthouse audit | ⏸️ Pending | Run audit and document results |
| Core Web Vitals measurement | ⏸️ Pending | Measure all metrics |
| Theme-palette testing | ⏸️ Pending | Test 12 combinations |
| Performance budget | ⏸️ Pending | Define and enforce budgets |

---

_Last Updated: 2026-01-28_
