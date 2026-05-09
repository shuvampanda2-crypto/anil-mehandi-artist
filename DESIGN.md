# Design Brief: Rahul Mehandi Artist

## Tone & Purpose
Luxury, cultural, refined — traditional Indian wedding aesthetic meets modern elegance. Premium portfolio and booking platform for professional mehendi artist.

## Differentiation
Warm brown palette (OKLCH 0.45 0.15 32, approx #8B4513) paired with elegant serif typography and cultural authenticity. Deep color hierarchy signals prestige; avoids generic tech defaults.

## Color Palette

| Token | Light (OKLCH) | Dark (OKLCH) | Usage |
|-------|---------------|-------------|-------|
| Primary (Brown) | 0.45 0.15 32 | 0.72 0.22 55 | Buttons, nav, highlights |
| Secondary (Gold) | 0.72 0.22 55 | 0.22 0.04 45 | Accents, badges |
| Accent (Golden) | 0.62 0.22 55 | 0.65 0.24 50 | Links, active states |
| Background | 0.97 0.02 70 | 0.12 0.03 32 | Page surfaces |
| Card | 0.98 0.02 70 | 0.16 0.03 32 | Component surfaces |
| Foreground | 0.25 0.04 45 | 0.95 0.02 70 | Body text |
| Muted | 0.87 0.03 70 | 0.22 0.04 45 | Borders, dividers |

## Typography

| Role | Font | Usage |
|------|------|-------|
| Display | Fraunces | Headings, hero text, badges |
| Body | DM Sans | Body copy, navigation, UI |
| Mono | Geist Mono | Code, pricing, technical |

## Structural Zones

| Zone | Background | Surface Treatment | Purpose |
|------|------------|-------------------|----------|
| Header/Nav | Primary (brown) | Sticky, sharp border-b with muted | Navigation, logo, CTAs |
| Hero | Overlay on image | Dark overlay (0.12 A=0.7), badge highlight | Full-width hero with gradient text |
| Services | Background (cream) | Card layers on muted surface | 4-column service grid |
| Gallery | Background (cream) | Grid of images with subtle borders | Portfolio showcase |
| About | Muted surface | Alternating text/image blocks | Artist bio & credentials |
| Booking | Accent highlight | Semi-transparent card | Call-to-action section |
| Footer | Primary (brown) | Links and contact info | Navigation, copyright |

## Spacing & Rhythm
- Headings: 48-64px (Fraunces), 700 weight, warm brown
- Subheadings: 24-32px (Fraunces), 600 weight
- Body: 16px (DM Sans), 400 weight, line-height 1.6
- Padding: 16px, 24px, 32px, 48px (multiples of 8)
- Gap between sections: 48px–64px

## Component Patterns
- Buttons: dark brown primary, semi-transparent secondary, rounded lg (12px)
- Cards: translucent white / light cream with brown border accent, shadow-md
- Badges: inline, sans-serif, 12px, caps, brown or golden
- Carousel: left/right arrows with hover states

## Motion
- Transitions: smooth 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- Hover effects: color shift, subtle scale (1.02)
- Page load: fade-in over 0.5s

## Constraints
- No vibrant purples or default Tailwind blues
- No generic Web3 gradients
- Warm brown dominates; golden accents sparingly for highlights
- All text tokens via semantic CSS variables (no raw hex)

## Signature Detail
Serif headings (Fraunces) in deep brown over warm cream backgrounds evoke luxury print magazines and traditional Indian wedding invitations — immediately signaling premium positioning.
