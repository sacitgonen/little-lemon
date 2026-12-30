# Peer-review checklist

## Automated checks

```bash
npm ci
npm run lint
npm run test:ci -- --runInBand
npm run build
```

Expected: seven passing test suites, no lint errors, and a successful CRA build.

## Booking flow

- [ ] Open `/`; inspect branding, specials, testimonials and restaurant information.
- [ ] Follow Reserve a Table to `/booking`.
- [ ] Leave name empty and blur it; a helpful required-field error appears.
- [ ] Enter an invalid email and blur it; the input identifies its error.
- [ ] Try a past date or one beyond 90 days; submission stays disabled.
- [ ] Enter 0, 11 or a fractional number of guests; see the relevant error.
- [ ] Enter valid contact details and select a future date with an available time.
- [ ] Change the date; the chosen time clears and availability updates.
- [ ] Choose occasion, seating and requests; submit the valid booking.
- [ ] Confirm the summary matches the submitted details.
- [ ] Return to booking and select the same date; the booked slot is absent.
- [ ] Reload the app; the booked slot stays unavailable.
- [ ] Open `/confirmed` in a fresh tab with no navigation state; a helpful message appears.
- [ ] Open an unknown route; the app shows Page not found.

## Error recovery

- [ ] Block localStorage in browser settings; submission displays an error, not a confirmation.
- [ ] Replace the stored value with malformed JSON; reload without an app crash.
- [ ] Reserve every offered slot on a future date; that date shows no tables available.
- [ ] With two tabs, book a selected time in one before submitting it in the other; the stale submission is rejected and availability refreshed. This is a sequential demo check, not proof of atomic concurrent booking.

## Responsive and accessibility review

- [ ] Check widths around 375 px, 768 px and 1440 px; no horizontal overflow.
- [ ] At mobile width, open and close the navigation disclosure; verify Escape closes it.
- [ ] Navigate the site and form using only Tab, Shift+Tab, Enter and arrow keys.
- [ ] The first Tab reveals Skip to main content; activating it reaches the main area.
- [ ] Focus remains visible and form controls remain readable at browser zoom.
- [ ] Use a screen reader to verify field labels, errors, seating group and confirmation heading.
- [ ] Check all image alternatives and heading order.
- [ ] Enable reduced motion in the operating system; scrolling/animations respect it.

## Submission

- [ ] Review `git log --oneline` and confirm the completed application is committed.
- [ ] Push the repository to your own GitHub account.
- [ ] Verify the repository URL is accessible to your peer reviewers.
- [ ] Include setup instructions and, if requested by the course, your own tested screenshots or deployed URL.
