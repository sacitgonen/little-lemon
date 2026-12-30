# UX/UI design notes

## Design reference

The provided example project is the visual reference. Its SVG illustrations, Little Lemon identity and component layout are retained in this CRA implementation. The grading screenshot lists evaluation criteria, rather than a separate pixel-perfect mockup.

## User goal and flow

1. Discover the restaurant and its weekly specials on the home page.
2. Follow the prominent **Reserve a Table** call to action, or Reservations in navigation.
3. Enter contact details, choose a date and available time, and set guest count.
4. Optionally specify an occasion, seating preference and special requests.
5. Correct any inline errors; submit once required fields are valid.
6. Read a confirmation with date, time, guests, seating and contact details.

The booking sidebar provides opening hours, contact information for larger groups and location information. The form makes required fields explicit and explains why its submit button is disabled.

## Visual system

- Primary: `#495e57`; darker green for hover/structure.
- Accent: `#f4ce14` for primary actions and Little Lemon branding.
- Neutral: white, `#edefee`, and `#333333` for clear content hierarchy.
- Error: `#b3261e`, with text rather than color alone conveying the problem.
- Display type: Markazi Text with Georgia fallback.
- Body type: Karla with system sans-serif fallback.
- Shared spacing, rounded cards/buttons and constrained content width.

## Responsive behavior

The CSS is mobile-first. Content starts in a single column and expands into grids at larger widths. Navigation becomes a disclosure menu on small screens. Reservation fields and sidebar stack on narrow screens, while wider screens use a two-column booking layout. Images scale within their containers.

## Accessibility decisions

- Use native links, buttons, inputs and selects rather than custom equivalents.
- Give navigation and content meaningful landmarks and headings.
- Label every control; group seating radios with a legend.
- Keep descriptive labels and instructions visible instead of relying on placeholders.
- Link error text to its input and announce errors through alert roles.
- Expose menu state via `aria-expanded`/`aria-controls`; support Escape dismissal.
- Offer a skip link and visible keyboard focus; move focus to confirmation heading.
- Provide image alternatives and hide purely decorative icons from assistive technology.
- Respect `prefers-reduced-motion`.

These are implementation decisions, not a claim of a completed professional accessibility certification. Manual assistive-technology review is still recommended.
