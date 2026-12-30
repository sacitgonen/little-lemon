# Little Lemon — Table Reservations

A responsive restaurant website with an accessible table-booking flow. Built with React, React Router 6 and Create React App, with Jest and React Testing Library for testing.

[Home screenshot](docs/screenshots/home.jpeg) · [Confirmation screenshot](docs/screenshots/confirmation.jpeg) · [Verification results](docs/VERIFICATION.md)

## Quick start

Use a supported Node.js LTS release (Node 22 recommended) and npm.

```bash
cd little-lemon-cra
npm ci
npm start
```

Open **http://localhost:3000**. If port 3000 is occupied, accept the alternative port offered by CRA.

| Command | Purpose |
| --- | --- |
| `npm start` | CRA development server with hot reload |
| `npm test` | Jest in interactive watch mode |
| `npm run test:ci -- --runInBand` | Run all tests once |
| `npm run test:coverage -- --runInBand` | Tests and coverage report in `coverage/` |
| `npm run lint` | ESLint, including accessibility and testing-library rules |
| `npm run build` | Optimized production bundle in `build/` |

## Features

- Home page with branded hero, weekly specials, testimonials and restaurant story.
- `/booking`: name, email, date, time, guests, occasion, seating and special requests.
- Date-dependent availability managed by `useReducer`, `initializeTimes` and `updateTimes`.
- Required fields, native HTML constraints and JavaScript validation with helpful inline errors.
- `/confirmed`: reservation summary and keyboard focus on the confirmation heading.
- Persisted demo reservations; booked slots are removed from that date's availability.
- No-availability, invalid-route, direct-confirmation and blocked/corrupt-storage states.
- Responsive navigation, mobile-first layout and reduced-motion support.
- 73 Jest/React Testing Library unit and integration tests across seven suites.

## Accessibility

Semantic landmarks, labeled controls, fieldsets and legends, descriptive image alternatives, and visible keyboard focus support accessible navigation. Form errors use `aria-invalid`, `aria-describedby` and live alerts. A skip link bypasses navigation, and focus moves to the confirmation heading after a successful booking.

## Structure

```text
public/                    # CRA HTML template, favicon and manifest
src/
  index.js                 # CRA entry point and BrowserRouter
  App.jsx                  # Skip link and page shell
  api/                     # Local reservation API and persistence tests
  assets/                  # SVG illustrations
  components/
    booking/               # Controlled booking form and tests
    home/                  # Hero, specials, testimonials and about section
    layout/                # Header, navigation, routes, footer and scroll handling
  data/                    # Restaurant, menu and testimonial data
  pages/                   # Home, booking, confirmation, about and fallback pages
  reducers/                # Availability initialization and updates
  utils/                   # Date helpers and shared validation rules
  setupTests.js            # jest-dom setup, storage isolation and mock cleanup
  index.css                # Responsive styles and design tokens
docs/                      # Design notes, verification results and screenshots
```

### Validation rules

| Field | Rules |
| --- | --- |
| Full name | Required; 2–50 characters; letters, spaces, apostrophes, dots and hyphens |
| Email | Required; valid email format |
| Date | Real calendar date, today through 90 days ahead |
| Time | Required; one of the available slots for the selected date |
| Guests | Required; integer from 1 to 10 |
| Occasion | Optional; must match a listed option |
| Seating | Indoor or outdoor |
| Requests | Optional; up to 200 characters |

Errors appear after leaving a field. Invalid forms cannot be submitted. Changing the date clears the selected time. Today’s already-started slots are excluded. A failed booking refreshes availability, clears the time and shows a retry/call message. Failed persistence never produces a false confirmation.

### How the demo API works

`fetchAPI(date)` provides reproducible dinner slots from 17:00 through 23:30. `submitAPI(formData)` rechecks availability and saves a reservation in the browser's `localStorage` under **`littleLemonCraBookings`**.

This is a **front-end demo**, not a restaurant backend: reservations exist only in that browser/origin; no email is sent; simultaneous multi-user bookings are not transactionally protected. Do not enter sensitive real personal data. For production, replace this module with a server API that validates data and atomically allocates tables.

To reset demo availability, open browser DevTools → Application → Local Storage and remove `littleLemonCraBookings`. Blocked storage causes a visible booking error. Malformed stored records are ignored rather than crashing the page.

Menu, Order Online and Login are currently placeholder pages. Contact information is fictional. Fonts load from Google Fonts with local serif/system fallbacks; the booking flow itself needs no remote API.

## Tests

| Suite | Coverage |
| --- | --- |
| `BookingForm.test.jsx` | Labels, native constraints, validation, button states, date dispatch, normalized submission and retry errors |
| `validation.test.js` | Required values, calendar bounds, guest limits, unavailable slots and optional-field constraints |
| `timesReducer.test.js` | Initialization, date updates, invalid dates and past-time filtering |
| `bookingApi.test.js` | Deterministic slots, persistence, duplicate bookings, invalid slots, corrupt records and storage read/write errors |
| `BookingPage.test.jsx` | Date-dependent options and complete booking-to-confirmation flow |
| `ConfirmedBooking.test.jsx` | Summary, heading focus and direct visit without a reservation |
| `App.test.jsx` | Landmarks, image alternatives, skip link, navigation, menu toggle and unknown route |

Automated tests do not replace keyboard, screen-reader and real-device checks.

## Deployment

Deploy the generated `build/` directory to a static host. Configure all non-asset paths to serve `index.html` so direct visits to `/booking` and `/confirmed` work with `BrowserRouter`. For local production preview, `npx serve -s build` provides this fallback. This configuration assumes deployment at the domain root.

## CRA maintenance note

Create React App is deprecated and its old build/test dependency tree has npm audit advisories. A successful build is not a security audit; do not run `npm audit fix --force` blindly because it can break `react-scripts`. Review and modernize the toolchain before production deployment.
