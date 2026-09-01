---
name: Solutech EdVantage
colors:
  surface: '#faf8ff'
  surface-dim: '#d0d9ff'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#ebedff'
  surface-container-high: '#e3e7ff'
  surface-container-highest: '#dbe1ff'
  on-surface: '#00174c'
  on-surface-variant: '#434655'
  inverse-surface: '#132c6b'
  inverse-on-surface: '#eff0ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#003ea8'
  on-primary: '#ffffff'
  primary-container: '#0053db'
  on-primary-container: '#ced8ff'
  inverse-primary: '#b4c5ff'
  secondary: '#712ae2'
  on-secondary: '#ffffff'
  secondary-container: '#8a4cfc'
  on-secondary-container: '#fffbff'
  tertiary: '#044a7b'
  on-tertiary: '#ffffff'
  tertiary-container: '#2b6294'
  on-tertiary-container: '#c0dcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#eaddff'
  secondary-fixed-dim: '#d2bbff'
  on-secondary-fixed: '#25005a'
  on-secondary-fixed-variant: '#5a00c6'
  tertiary-fixed: '#d0e4ff'
  tertiary-fixed-dim: '#9ccaff'
  on-tertiary-fixed: '#001d35'
  on-tertiary-fixed-variant: '#03497a'
  background: '#faf8ff'
  on-background: '#00174c'
  surface-variant: '#dbe1ff'
  solutech-deep: '#003AAA'
  vibrant-purple: '#A855F7'
  surface-soft: '#F8FAFC'
  gradient-start: '#0053DB'
  gradient-end: '#A855F7'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 64px
    fontWeight: '800'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-padding: 80px
---

## Brand & Style

The design system is engineered for a modern e-learning platform that bridges the gap between professional corporate reliability and the vibrant energy of digital education. The brand personality is **visionary, empowering, and precise**. It targets lifelong learners and professionals who value structured growth but desire an inspiring, modern interface.

The visual style is a sophisticated blend of **Corporate Modern** and **Glassmorphism**. It utilizes the deep, trustworthy blues of the Solutech brand, enhanced by high-energy purple-to-blue gradients inspired by the reference imagery. This "Vibrant Tech" aesthetic uses translucent layers and soft background blurs to create depth without clutter, ensuring the educational content remains the primary focus while the interface feels cutting-edge and fluid.

## Colors

The palette is anchored by the core Solutech Blue (`#0053DB`), which provides a foundation of professional trust. To inject the requested energy, a "Vibrant Purple" (`#A855F7`) is introduced as a secondary accent, often used in conjunction with the primary blue to create signature gradients.

- **Primary & Secondary:** Used for high-impact actions and brand moments. Linear gradients moving from 135° (Blue to Purple) should be used for hero backgrounds, primary buttons, and active states.
- **Tertiary:** A light, airy blue (`#93C5FD`) used for subtle backgrounds, secondary chips, and decorative elements that require less visual weight.
- **Neutral:** A deep navy (`#001E5E`) is reserved for high-contrast typography and iconography to ensure maximum legibility against light surfaces.
- **Surface:** The background remains predominantly white or off-white (`#F8FAFC`) to maintain a clean, academic feel.

## Typography

This design system utilizes **Plus Jakarta Sans** for headings to provide a friendly, optimistic, and modern geometric character. Its slightly rounded terminals complement the "roundedness" of the UI components. **Inter** is used for body text and labels to maintain a professional, utilitarian clarity essential for learning materials.

- **Scale:** A tight typographic scale ensures hierarchy is immediate. Display styles are used sparingly for hero sections to make a bold statement.
- **Hierarchy:** Use the deep neutral color for body text and headlines. For secondary information or meta-data, use a 60% opacity of the neutral color.
- **Gradients in Type:** For "eyebrow" text or specific keywords in hero sections, the Blue-to-Purple brand gradient may be applied to the text fill.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop and a **Fluid** model for mobile. It uses a 12-column grid on desktop (1280px max-width) with generous 24px gutters to allow the "glass" elements room to breathe.

- **Vertical Rhythm:** Sections are separated by large 80px to 120px padding blocks to emphasize the minimalist, clean aesthetic. 
- **Content Density:** Maintain a "Medium-Low" density. White space is treated as a functional element to prevent cognitive overload—critical for an educational context.
- **Mobile Adaptation:** At 768px and below, the grid collapses to a single column with 16px horizontal margins. Headline sizes scale down as defined in the typography tokens.

## Elevation & Depth

Depth is conveyed through **Glassmorphism** and **Ambient Shadows**. This design system avoids harsh, black shadows in favor of tinted, diffused elevations that feel lightweight.

- **Glass Surfaces:** Used for cards and navigation bars. Apply a 16px - 24px backdrop-blur with a semi-transparent white fill (e.g., `rgba(255, 255, 255, 0.7)`).
- **Shadow Character:** Use "Soft Blue" shadows. Instead of neutral grays, shadows should use a very low-opacity version of the Primary Blue (`#0053DB`).
- **Tonal Layers:** Backgrounds use subtle gradients or light-blue washes (`#F0F7FF`) to differentiate sections without using hard borders.
- **Interactive Depth:** On hover, cards should subtly lift (increased shadow spread) rather than change color, maintaining the translucent aesthetic.

## Shapes

The design system employs a **Rounded** shape language to evoke a friendly and approachable educational environment.

- **Base Radius:** Elements like input fields and small cards use a 0.5rem (8px) radius.
- **Large Radius:** Course cards, featured containers, and modal windows use a 1rem (16px) radius to emphasize the soft, modern feel.
- **Pill Shapes:** Buttons, tags, and "Join Now" CTAs use a fully rounded (pill-shaped) radius to maximize clickability and contrast against rectangular content blocks.
- **Image Treatment:** Avatars are strictly circular, while course thumbnails follow the 1rem container radius.

## Components

### Buttons
- **Primary:** Pill-shaped with the brand gradient (Blue to Purple). White text. Subtle blue outer glow on hover.
- **Secondary:** Transparent background with a 1.5px border in Primary Blue. High-legibility Inter SemiBold text.
- **Ghost:** No border or background. Used for navigation and secondary actions.

### Cards
- **Course Cards:** White background or light glassmorphism. 1rem corner radius. 1px stroke in 10% opacity blue. Imagery should have a 1rem radius at the top.
- **Testimonial Cards:** Slightly more pronounced glassmorphism (higher blur) to stand out against colored backgrounds.

### Input Fields
- **Search & Forms:** 0.5rem radius, light grey background (`#F1F5F9`). On focus, the border transitions to Primary Blue with a soft 4px blue halo.

### Chips & Tags
- Used for categories (e.g., "Design," "Coding"). Pill-shaped, using the Tertiary Blue background with Primary Blue text at a small label size.

### Progress Indicators
- For e-learning tracking, use rounded bars with the brand gradient to visualize completion, reinforcing the energetic visual theme.