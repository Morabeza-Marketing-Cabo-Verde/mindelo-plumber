# Home Templates Index

## Format
- **Version**: v1/v2/v3/v4
- **Path**: Relative path to file
- **Layout Structure**: Section arrangement
- **Visual Hierarchy**: Scale and typographic approach
- **Component Usage**: Key UI components used
- **Design Philosophy**: Core design principle
- **Animation/Motion**: Motion characteristics
- **Sections**: List of sections
- **Best For**: Use cases
- **Palettes That Work Well**: Suggested pairings

---

## HomeV1 - Standard Landing

**Version**: v1
**Path**: `project/src/templates/home/HomeV1.jsx`
**Layout Structure**: Hero → Services → Features → Testimonials → Contact → Contact Form
**Visual Hierarchy**: Standard scale (4xl-6xl headlines), centered hero with side-by-side image, grid layouts for content sections
**Component Usage**: UI.Services.List, UI.Features.Grid, UI.ContactForm, standard card components, inline CTAs
**Design Philosophy**: Clean, professional, and straightforward. Focus on clear value proposition with minimal distractions. Traditional landing page structure optimized for conversion with balanced typography.
**Animation/Motion**: Minimal - fade-up animations (duration-normal), hover states only
**Sections**:
1. Hero - Headline, subheadline, primary CTA, image
2. Services - Service listings using UI.Services.List component
3. Features - Key benefits using UI.Features.Grid component
4. Testimonials - Customer testimonials in 3-column card grid
5. Contact - Phone and email in 2-column grid
6. Contact Form - Rendered via UI.ContactForm
**Best For**: Professional services, B2B businesses, consulting firms, established companies needing a clean, trustworthy presence
**Palettes That Work Well**: Blue-Teal (fresh/clean), Corporate Light Slate-Indigo (professional), Elegant Purple-Pink (modern), Academia-Classical (established), Green-Earth (natural/organic)

---

## HomeV2 - Conversion Focus

**Version**: v2
**Path**: `project/src/templates/home/HomeV2.jsx`
**Layout Structure**: Hero → Social Proof → Benefits → Pricing → Strong CTA → Contact → Contact Form
**Visual Hierarchy**: Large headlines (5xl-6xl), dual CTAs, trust indicators (stars, customer counts), featured pricing tier with scale-105
**Component Usage**: UI.ContactForm, custom testimonial cards with star ratings, 3-tier pricing cards with highlighted "Recommended" badge, strong CTA section with gradient background
**Design Philosophy**: Conversion-optimized with strong emphasis on social proof, benefits, and pricing. Multiple CTAs throughout page create conversion funnel. Trust indicators (ratings, customer counts) build credibility immediately. Pricing section with highlighted tier drives decision-making.
**Animation/Motion**: Minimal - hover states only, subtle border transitions
**Sections**:
1. Hero - Large headline, benefit-focused subheadline, trust indicators (ratings, customer count), dual CTAs, image
2. Social Proof - Testimonials with star ratings, partner logos
3. Benefits - Detailed feature benefits with icons in 2-column grid
4. Pricing - 3-tier comparison cards with highlighted "Recommended" tier, feature lists
5. Strong CTA - Full-width gradient section with compelling offer
6. Contact - Minimal phone and email in 2-column grid
7. Contact Form - Rendered via UI.ContactForm
**Best For**: SaaS products, subscription services, membership programs, businesses with pricing tiers, lead generation
**Palettes That Work Well**: Corporate Light Slate-Indigo (trust), DarkNavy-Lavender (modern SaaS), Midnight-ElectricOrange (premium), Gold-Orange (action-oriented)

---

## HomeV3 - Brand Building

**Version**: v3
**Path**: `project/src/templates/home/HomeV3.jsx`
**Layout Structure**: Hero → Story → Values → Team → Gallery → Community → Contact → Contact Form
**Visual Hierarchy**: Centered layouts, emotional storytelling, full-width images (60-70vh), large imagery focus, centered content in sections
**Component Usage**: UI.ContactForm, custom team profile cards, gallery with hover zoom effects, impact metrics display, timeline components, value cards with icons, social media links
**Design Philosophy**: Story-driven brand building with emotional connection. Focus on narrative, values, and people to build brand identity. Full-width hero and story images create visual impact. Centered layouts feel personal and welcoming. Metrics showcase impact and credibility.
**Animation/Motion**: Minimal - hover zoom on gallery images (scale-110), standard hover states
**Sections**:
1. Hero - Mission/values headline, brand story subheadline, minimal CTA, full-width hero image with gradient overlay (max-h 60-70vh)
2. Story - Brand narrative with founding story, timeline with milestones (year + event), emotional paragraphs
3. Values - Core values in 2x2 grid with icon cards
4. Team - Team member profiles in 2-column grid with photos, names, roles, bios
5. Gallery - Image gallery in 4-column grid with hover zoom effects
6. Community - Social proof, testimonials in 3-column grid, impact metrics in 4-column grid (value + label)
7. Contact - Warm contact info with phone, email, address, social links, map placeholder
8. Contact Form - Rendered via UI.ContactForm
**Best For**: Service businesses, consultancies, agencies, brands wanting to tell their story, companies focused on people and values
**Palettes That Work Well**: Purple-Pink (sophisticated), Violet-Fuchsia (magical), Brown-Cream (warm/craft), Elegant Purple-Pink (creative), Blue-Teal (fresh/trustworthy)

---

## HomeV4 - Kinetic Brutalist

**Version**: v4
**Path**: `project/src/templates/home/HomeV4.jsx`
**Layout Structure**: Hero → Stats Marquee → Services → Features → Testimonials Marquee → Contact CTA → Contact Form
**Visual Hierarchy**: Extreme scale (12vw-14rem hero headlines, 8-10rem section headings), uppercase text with tracking-tighter, massive background numbers, marquee scrolling, hard 2px borders, full-width sections
**Component Usage**: UI.ContactForm, marquee containers with infinite scroll, sticky feature cards (8rem stacking), noise texture overlay, massive number backgrounds, Lucide icons, hard-border buttons with aggressive hover transforms
**Design Philosophy**: Brutalist kinetic typography where text is image and motion is rhythm. Nothing is ever still - marquees scroll, elements flood with color, typography dominates at extreme scales. Sharp corners, hard borders, aggressive hover effects create visual tension and energy. Typography as primary visual element.
**Animation/Motion**: Extreme - infinite marquees (fast/slow), aggressive hover transforms (scale-105, translate-8px), hard color floods (hover-bg-flood), massive background numbers, noise texture overlay, 25+ animation classes (fade-up, drift, pulse, shimmer, parallax)
**Sections**:
1. Hero - Massive viewport-width headline (12vw clamp to 14rem), massive background number "24/7", aggressive scale subheadline, hard-border primary CTA with arrow icon, parallax hero image
2. Stats Marquee - Fast infinite scrolling marquee with stats (value + label), primary background, massive-number-sm headings
3. Services - Massive section heading (8vw clamp to 10rem), grid with hard color inversion on hover (background floods to primary), 2px hairline grid borders
4. Features - Massive section heading, sticky cards that stack and overlap (8rem top spacing), aggressive hover transforms (translate-x-8), scale on hover
5. Testimonials Marquee - Slower marquee for reading, massive section heading, testimonials in scrolling container, primary background with card borders
6. Contact CTA - Massive section heading (10vw), massive background number "CALL", phone CTA with pulse animation, aggressive scale transforms
7. Contact - Brutalist form via UI.ContactForm, massive section headings, 2-column contact grid with hard borders, aggressive hover transforms
**Best For**: Music festivals, creative agencies, design studios, experimental brands, entertainment events, startups wanting maximum impact, street art/urban culture brands
**Palettes That Work Well**: acid-yellow-black (kinetic brutalist), NeonCyber-Green-Pink (cyberpunk), Midnight-ElectricOrange (aggressive tech), Gold-Orange (energetic/athletic)

---

## HomeV5 - Modern Dark v2 (Linear/Modern)

**Version**: v5
**Path**: `project/src/templates/home/HomeV5.jsx`
**Layout Structure**: Parallax Hero → Features (Bento Grid) → Pricing (3-tier) → CTA Section → Footer
**Visual Hierarchy**: Large display headlines (7xl-8xl with gradient text), ambient lighting system, spotlight effects on cards, multi-layer shadows, precision micro-interactions (200-300ms expo-out)
**Component Usage**: Custom bento grid with asymmetric layout, glass cards with mouse-tracking spotlights, gradient border cards, ambient blob system (4 animated blobs), noise overlay, grid overlay, parallax hero with scroll effects, progress bar indicator
**Design Philosophy**: Premium developer tools aesthetic - precision, depth, and fluidity. Every surface exists in 3D space illuminated by soft ambient light sources. "Software feel" like desktop application with instant, precise interactions. Cinematic atmosphere through layered backgrounds and floating gradient shapes. Mouse-tracking spotlights create magical interaction feel.
**Animation/Motion**: Advanced - ambient blob float (8-10s), parallax hero scroll (opacity 1→0.5, scale 1→0.95, translateY 0→100px), mouse-tracking spotlights (radial gradient at cursor position), scroll reveal with staggered delays, gradient text shimmer (3s), hover lift (-4px) and scale (1.02), shine effect on buttons
**Sections**:
1. Parallax Hero - Badge notification, gradient text headline (7xl-8xl), trust indicators (rating, users, enterprise), dual CTAs, scroll parallax effects
2. Features - Asymmetric bento grid (6-column base, variable spans), glass cards with spotlight tracking, icon boxes with hover glow, 5 feature cards with different sizes
3. Pricing - 3-tier pricing (Starter/Pro/Enterprise), highlighted Pro card with gradient border, feature lists with checkmarks, CTA buttons
4. CTA - Centered glass card, gradient headline, dual action buttons
5. Footer - 4-column grid (Brand, Product, Company, Legal), dark background, social media links, copyright text
**Best For**: Developer tools, SaaS platforms, tech startups, premium B2B software, products wanting to convey sophistication and precision
**Palettes That Work Well**: Modern-Dark-v2-Palette (perfect match - specifically designed for this theme), DarkNavy-Lavender (dark mode), Midnight-ElectricOrange (dark SaaS)

---

## Template Comparison

| Template | Layout Style | Motion Level | Typography Scale | Primary Goal | Complexity |
|----------|--------------|---------------|------------------|---------------|------------|
| HomeV1 | Standard | Minimal | Standard (4xl-6xl) | Clean presentation | Low |
| HomeV2 | Conversion | Minimal | Large (5xl-6xl) | Lead generation/sales | Low |
| HomeV3 | Brand Story | Minimal | Standard to Large (5xl-6xl) | Brand building/identity | Medium |
| HomeV4 | Kinetic Brutalist | Extreme | Massive (12vw-14rem) | Visual impact/memorability | High |
| HomeV5 | Modern Premium | Advanced | Large (7xl-8xl) | Premium developer experience | High |

---

## Choosing the Right Template

### Based on Business Type

**Service-Based Businesses** (restaurants, local services, consulting):
- **HomeV1** - Clean, trustworthy, easy to navigate
- **HomeV3** - If you have a strong story and team to feature
- **HomeV2** - If you have clear pricing tiers and want to drive conversions

**Company/Corporate** (B2B, professional firms, agencies):
- **HomeV1** - Professional and straightforward
- **HomeV2** - Conversion-focused with social proof
- **HomeV3** - For agencies wanting to showcase team and culture

**E-commerce** (product-focused, retail):
- **HomeV2** - Conversion-optimized with pricing section
- **HomeV3** - For brand-focused e-commerce with storytelling

**Creative/Portfolios** (artists, designers, entertainment):
- **HomeV3** - Story-driven with gallery and team showcase
- **HomeV4** - For bold, memorable portfolio with maximum impact

**Developer Tools/Tech Products** (SaaS, platforms, APIs):
- **HomeV5** - Premium developer experience with ambient lighting and precision interactions
- **HomeV2** - For conversion-focused SaaS with pricing tiers
- **HomeV1** - For clean, professional tech presence

**Events/Entertainment** (festivals, concerts, venues):
- **HomeV4** - Kinetic energy and visual impact

### Based on Design Goals

**Quick Professional Presence**:
- **HomeV1** - Simple, fast setup, professional look

**Lead Generation & Sales**:
- **HomeV2** - Optimized conversion funnel with pricing, social proof, strong CTAs

**Brand Identity Building**:
- **HomeV3** - Story, values, team, gallery create complete brand picture

**Maximum Visual Impact**:
- **HomeV4** - Unforgettable, aggressive, kinetic design

**Premium Developer Experience**:
- **HomeV5** - Ambient lighting, precision interactions, cinematic depth, "software feel"

---

## Template + Theme Compatibility

| Template | Best Themes | Why |
|----------|-------------|-----|
| HomeV1 | minimal-light, Iconic-Motion-Modern, Corporate-Trust-Luxe | Clean, professional themes match standard template |
| HomeV2 | Corporate-Trust-Luxe, modern-dark, Iconic-Motion-Modern | Professional, conversion-focused themes complement sales template |
| HomeV3 | SVG-Animated-Gradient, Iconic-Motion-Modern, minimal-light | Fluid, creative themes match story-driven template |
| HomeV4 | kinetic, Cyberpunk-Neon-Dark | Brutalist, high-motion themes match kinetic template |
| HomeV5 | Modern-Dark-v2 (required), modern-dark, Corporate-Trust-Luxe | Premium, depth-focused themes with ambient lighting features |

---

## Template + Palette Recommendations

### HomeV1 Pairings
- **Professional**: Corporate Light Slate-Indigo
- **Clean & Fresh**: Blue-Teal
- **Established**: Academia-Classical
- **Natural**: Green-Earth
- **Elegant**: Elegant Purple-Pink

### HomeV2 Pairings
- **Trustworthy**: Corporate Light Slate-Indigo
- **Modern SaaS**: DarkNavy-Lavender
- **Premium**: Midnight-ElectricOrange
- **Action**: Gold-Orange
- **Professional**: Blue-Teal

### HomeV3 Pairings
- **Sophisticated**: Purple-Pink
- **Magical**: Violet-Fuchsia
- **Warm & Craft**: Brown-Cream
- **Creative**: Elegant Purple-Pink
- **Fresh**: Blue-Teal

### HomeV4 Pairings
- **Kinetic Brutalist**: acid-yellow-black (best match)
- **Cyberpunk**: NeonCyber-Green-Pink
- **Aggressive Tech**: Midnight-ElectricOrange
- **Energetic**: Gold-Orange
- **Bold**: Midnight-ElectricOrange

### HomeV5 Pairings
- **Perfect Match**: Modern-Dark-v2-Palette (specifically designed for this theme)
- **Dark SaaS**: DarkNavy-Lavender
- **Premium Tech**: Midnight-ElectricOrange
- **Modern Corporate**: Corporate Light Slate-Indigo (for light mode variant)
- **Clean Dark**: Blue-Teal (modified for dark mode)

---

## Section Availability by Template

| Section | HomeV1 | HomeV2 | HomeV3 | HomeV4 | HomeV5 |
|---------|---------|---------|---------|---------|---------|
| Hero | ✅ | ✅ | ✅ | ✅ | ✅ (parallax) |
| Services | ✅ | ❌ | ❌ | ✅ | ❌ |
| Features | ✅ | ✅ | ❌ | ✅ | ✅ (bento grid) |
| Testimonials | ✅ | ✅ | ✅ | ✅ (marquee) | ❌ |
| Social Proof | ❌ | ✅ | ❌ | ❌ | ✅ (hero) |
| Story | ❌ | ❌ | ✅ | ❌ | ❌ |
| Values | ❌ | ❌ | ✅ | ❌ | ❌ |
| Team | ❌ | ❌ | ✅ | ❌ | ❌ |
| Gallery | ❌ | ❌ | ✅ | ❌ | ❌ |
| Community | ❌ | ❌ | ✅ | ❌ | ❌ |
| Stats Marquee | ❌ | ❌ | ❌ | ✅ | ❌ |
| Benefits | ❌ | ✅ | ❌ | ❌ | ❌ |
| Pricing | ❌ | ✅ | ❌ | ❌ | ✅ (3-tier) |
| Strong CTA | ❌ | ✅ | ❌ | ✅ | ✅ |
| Contact | ✅ | ✅ | ✅ | ✅ | ❌ (footer only) |
| Contact Form | ✅ | ✅ | ✅ | ✅ | ❌ |
| Ambient Blobs | ❌ | ❌ | ❌ | ❌ | ✅ (4 animated) |
| Spotlight Effects | ❌ | ❌ | ❌ | ❌ | ✅ (mouse-tracking) |
| Progress Bar | ❌ | ❌ | ❌ | ❌ | ✅ |

---

## Technical Notes

### Layout System
- **HomeV1, V2, V3, V5**: Monolithic structure (includes all components in single file)
- **HomeV4**: Uses Set4 layout with HeaderV4 + FooterV4 for kinetic design
- **HomeV5**: Standalone component with ambient blobs, noise overlay, grid overlay as global background layers

### Component Registry
All templates use components from `@/components/registry`:
- **UI.Services.List** - Service listings
- **UI.Features.Grid** - Feature grid
- **UI.ContactForm** - Contact form component

### Responsive Design
- **Hero**: Mobile-first with `md:` and `lg:` breakpoints
- **Grids**: Responsive column switching (1 → 2/3/4 columns)
- **Typography**: `clamp()` for fluid scaling (especially HomeV4 with vw units)

### Motion Considerations
- **HomeV1, V2, V3**: Minimal motion, accessibility-friendly
- **HomeV4**: Extreme motion, includes `prefers-reduced-motion` support
- **HomeV5**: Advanced motion (ambient blobs, parallax, spotlights), includes `prefers-reduced-motion` support with disabled animations
