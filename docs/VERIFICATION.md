# Verification results

Verified on December 30, 2026 using Node.js 26.15.0 and npm 11.21.3 on macOS.

| Check | Result |
| --- | --- |
| `CI=true npm run test:coverage -- --runInBand` | 7 suites and 73 tests passed |
| Jest overall statement coverage | 94.73% |
| Jest overall branch coverage | 88.62% |
| Jest overall line coverage | 96.56% |
| `npm run lint` | Passed with no warnings or errors |
| `npm run build` | CRA production build compiled successfully |
| Browser booking smoke test | Filled contact details and time, submitted using Enter, reached confirmation, verified localStorage persistence and heading focus |
| Home Lighthouse accessibility / best practices / SEO | 100 / 100 / 100 |
| Booking Lighthouse accessibility / best practices / SEO | 100 / 100 / 100 |

The Lighthouse checks ran against the local CRA development server. They do not include a performance benchmark or guarantee accessibility conformance. Real-device and assistive-technology checks remain in `REVIEW-CHECKLIST.md`.

The browser smoke test used fictional data (`Demo Guest`, `demo@example.com`) and the local demo API only. Screenshots in `docs/screenshots/` were captured from this CRA app, not copied from the reference project's screenshots.

CRA's legacy dependency tree reports npm audit advisories. This remains a documented toolchain limitation, not a claim that the app has no security risks. No backend, external reservation service, email service or GitHub publishing was used.
