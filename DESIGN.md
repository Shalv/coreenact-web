# Coreenact Website Redesign

## Direction
Vectrfl-inspired editorial enterprise technology design, implemented as an original Coreenact experience. The visual system combines cinematic dark stages, restrained warm-metal accents, ivory editorial sections, large typography, fine rules, and deliberate motion.

## Brand system
- Ink: #171c20
- Night: #11171b
- Secondary night: #1b2429
- Paper: #f3f1eb
- White: #fbfaf6
- Warm metal accent: #b68b4a
- Muted copy: #9ba4a3
- Display typography: existing Sora heading family
- Body typography: existing Poppins family

## Experience principles
1. Lead with business outcomes, not a wall of service cards.
2. Use large editorial headlines and concise supporting copy.
3. Alternate cinematic dark sections with calm ivory content surfaces.
4. Use real navigation and existing enquiry flows for every CTA.
5. Respect reduced-motion preferences and mobile layouts.
6. Keep all claims factual; do not invent customer logos, certifications, performance metrics or case-study outcomes.

## Homepage
1. Fixed navigation and conversion action.
2. Cinematic enterprise hero with connected-enterprise visual, clear consultation CTA and existing CMS-driven content.
3. Capability quick-navigation rail.
4. Four-step delivery framework: understand, architect, implement, improve.
5. Existing solution spotlights and capability portfolio.
6. Existing enterprise proof and customer outcome sections.
7. Interactive FAQ accordion.
8. Existing footer and enquiry/contact mechanisms.

## Site map
- Home
- Products & Business Central
- Services and service detail routes
- AI & Copilot
- Industries and industry detail routes
- Why Coreenact / About
- Customer outcomes / Case studies
- Resources
- Contact / Consultation enquiry
- Privacy policy

## Interaction and accessibility
- Responsive layouts at desktop, tablet and mobile breakpoints.
- Keyboard-operable navigation, buttons and FAQ accordion.
- FAQ uses aria-expanded state.
- Motion is reduced when prefers-reduced-motion is enabled.
- Existing SPA routes, contact modal, email notification workflow, site CMS and SEO metadata are retained.

## Implementation notes
- Existing React 19 + Vite + TypeScript architecture retained.
- Existing route model and page components retained.
- Homepage hero replaced with an original responsive editorial design.
- Global visual tokens and responsive styles added to src/index.css.
- HomeFAQ component added and integrated into the homepage.
- No backend, authentication, enquiry transport or data-storage behaviour changed.
