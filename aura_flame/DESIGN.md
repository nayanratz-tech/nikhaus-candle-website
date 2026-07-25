---
name: Aura & Flame
colors:
  surface: '#fdf9ee'
  surface-dim: '#dedacf'
  surface-bright: '#fdf9ee'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3e8'
  surface-container: '#f2eee3'
  surface-container-high: '#ece8dd'
  surface-container-highest: '#e6e2d7'
  on-surface: '#1c1c15'
  on-surface-variant: '#4d4635'
  inverse-surface: '#323129'
  inverse-on-surface: '#f5f0e5'
  outline: '#7f7663'
  outline-variant: '#d0c5af'
  surface-tint: '#735c00'
  primary: '#735c00'
  on-primary: '#ffffff'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#e9c349'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e4e2e1'
  on-secondary-container: '#656464'
  tertiary: '#5f5e5a'
  on-tertiary: '#ffffff'
  tertiary-container: '#b5b3ae'
  on-tertiary-container: '#464541'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e4e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e5e2dc'
  tertiary-fixed-dim: '#c9c6c1'
  on-tertiary-fixed: '#1c1c18'
  on-tertiary-fixed-variant: '#474743'
  background: '#fdf9ee'
  on-background: '#1c1c15'
  surface-variant: '#e6e2d7'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 84px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style

The design system embodies a "Modern Editorial Luxury" aesthetic, specifically tailored for the high-end artisanal candle market. It balances the warmth of a flickering flame with the crisp, structured layout of a luxury fashion magazine. 

The brand personality is sophisticated, intentional, and evocative. It targets a discerning audience that values aesthetics and sensory experiences. The visual narrative relies on high-contrast storytelling—combining deep charcoals with champagne golds—to create a sense of exclusivity and timelessness. 

**Visual Pillars:**
- **Minimalism:** Use of generous whitespace to let product photography breathe.
- **Glassmorphism:** Subtle use of frosted overlays for navigation menus to mimic candle jars.
- **High-Contrast:** Deep charcoal backgrounds for hero sections to make gold accents and cream surfaces pop.

## Colors

The palette is rooted in the physical materials of the brand: wax, flame, and artisanal packaging.

- **Primary (Champagne Gold):** Used for interactive states, borders, and decorative accents. It represents the "Flame."
- **Secondary (Deep Charcoal):** Used for primary text and high-contrast sections. It provides the "Aura" and grounding.
- **Tertiary (Soft Ivory):** The primary background color for a warm, natural feel.
- **Neutral (Warm Cream):** Used for container surfaces and subtle UI separation.

**Usage Note:** Use the Deep Charcoal for immersive hero sections with white/gold text to create a dramatic entry point, transitioning into Ivory for the shopping experience.

## Typography

The typography strategy pairs the romantic, high-contrast strokes of **Playfair Display** with the technical precision of **Manrope**.

- **Headlines:** Should always use Playfair Display. For primary headers, use italics sparingly to highlight key evocative words (e.g., "The *Scent* of Midnight").
- **Body:** Manrope provides a clean, neutral counterpoint that ensures readability in product descriptions and checkout flows.
- **Micro-copy:** Labels, prices, and navigation items use Manrope with increased letter spacing and uppercase styling to mimic luxury brand tagging.

## Layout & Spacing

The layout follows a **Fluid Grid** model with an emphasis on "Editorial Asymmetry." 

- **Grid:** A 12-column system is used for desktop. However, content should frequently span 10 columns and be centered to create wide gutters that feel like premium margins.
- **Rhythm:** A base-8 spacing scale is strictly enforced. Vertical rhythm between sections should be large (80px, 120px, or 160px) to maintain the "High-Fashion" feel.
- **Mobile:** Transition to a 4-column grid with reduced margins. Full-width imagery is preferred on mobile to maintain immersion.

## Elevation & Depth

Depth is achieved through "Soft Ambient Layers" rather than traditional shadows.

- **Product Cards:** Use a very diffused, low-opacity shadow (`y: 10, blur: 30, color: rgba(43, 43, 43, 0.05)`) to make products appear as if they are sitting on a soft surface.
- **Borders:** Utilize 1px "Ghost Borders" in Champagne Gold or a slightly darker Cream to define sections without adding visual weight.
- **Overlays:** Use backdrop blurs (12px to 20px) for navigation headers and modals, creating a "frosted glass" effect reminiscent of high-quality candle vessels.

## Shapes

The shape language is "Softly Architectural." 

- **Corners:** While the overall brand feels structured, a 4px (Soft) radius is applied to buttons and input fields to prevent the UI from feeling "sharp" or aggressive. 
- **Product Imagery:** Can alternate between sharp 90-degree corners for editorial spreads and soft rounded corners for interactive cards.
- **Iconography:** Use thin-stroke (1px) linear icons to match the gold border aesthetic.

## Components

### Buttons
- **Primary:** Deep Charcoal background, White text, 4px radius. Hover state: Background shifts to Champagne Gold with a smooth 300ms transition.
- **Secondary:** Transparent background, 1px Champagne Gold border, Charcoal text.

### Product Cards
- Cards should have no visible border by default. The image should be the hero. 
- On hover, a subtle gold border appears inside the frame, and the image scales slightly (1.05x).

### Input Fields
- Underline style preferred over boxed inputs for a more "boutique" feel. 
- Focus state: The 1px Charcoal underline transitions to 2px Champagne Gold.

### Chips/Tags
- Use for scent notes (e.g., "Bergamot," "Sandalwood"). 
- Styling: Soft Ivory background, Charcoal text, 100px pill radius, 1px Cream border.

### Hero Sections
- Should feature high-resolution lifestyle photography with text overlays using "Display-lg" typography. 
- Incorporate "Scroll-triggered transitions" where text fades in as the user moves down the page.