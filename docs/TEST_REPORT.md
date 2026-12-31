# Test report

Date: 31 December 2026. Branch: `portfolio-content-rebuild`. Browser: Chromium, driven by Playwright, on Windows.

| Area | Coverage | Result |
|---|---|---|
| Layout | Home, projects, two project details, experience and 404 at 360, 390, 768, 1024, 1440 and 1920 px under `/LeDucHung-portfolio/`, and at 1440 px at the domain root (42 combinations) | No horizontal overflow, clipped cards, broken images, console errors or external requests |
| Functions and accessibility | 50 checks: typing, particles, tilt, scroll reveal, hover effects, navigation, filters, all nine detail pages, unknown project id, mobile menu, touch cards, contact form, keyboard use, reduced motion, and axe (WCAG A and AA) on five pages | 50 passed |
| Section links | Seven section links at 390 and 1440 px, with fonts delayed by 0, 0.7 and 1.5 seconds (42 cases) | 42 passed |
| Project grid | Column count at 11 widths from 360 to 1920 px | No empty columns |
| Content | `node tools/check.mjs` | 9 projects, 4 experience entries, 3 awards, no problems |

The home page transferred 910 KB in total.

## Defects found during testing and corrected

- Section links opened from outside the page could stop up to about 270 px away from the section on phones, because fonts loaded after the jump. The position is now corrected until the layout settles or the visitor interacts.
- The projects page showed one column with an empty half at 768 px, because of rounding.
- The 404 page requested files from wrong addresses before finding the correct folder.

## Not tested

- Safari, Firefox and physical phones.
- Screen readers. Automated checks do not cover all accessibility needs.
- The contact form in a real email app, and the LinkedIn link.
- The published site. All tests ran on a local server.
