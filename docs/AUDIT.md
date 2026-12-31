# Baseline audit and changes

Baseline: branch `main`, commit `db993014a0e57750c1fc94c8c2c4a1d0c009f2c5` (27 January 2026), clean working tree. Work is on the branch `portfolio-content-rebuild`. The repository is a fork of `jigar-sable/Portfolio-Website`. It has no workflow file, so GitHub Pages is expected to publish directly from `main`.

## Defects found in the baseline

| Area | Finding | Resolution |
|---|---|---|
| Contact form | Sent messages through an EmailJS account set up by the template author | Replaced with a form that opens the visitor's email app |
| Live chat | Tawk.to widget used the template author's account | Removed |
| Projects | All 32 projects belonged to the template author | Replaced with 9 projects |
| Project images | Every image failed to load under `/hung-portfolio-final/`, because paths started at the domain root | Relative paths |
| Navigation | Links on sub-pages, "View All" and the logo led outside the project folder | Relative paths |
| Experience page | Listed the template author's employment and contact details | Replaced |
| 404 page | Styles and scripts did not load | Project root worked out at run time |
| Page titles | "Jigar Sable" on sub-pages, and on the home page after switching tabs | Corrected |
| Metadata | Keywords and description named the template author; no social preview | Rewritten, with Open Graph, canonical address and structured data |
| Footer | "Le Duc Hung" linked to the template author's LinkedIn page | Credit line removed; template credit is in the README |
| Favicon | Script pointed to a file that did not exist | New icon |
| Skills | Broken Tailwind CSS icon; 30 template skills | 36 skills in five groups, icons stored locally |
| Page weight | 1.2 MB photos shown at small size, and used as the icon | Resized |
| Accessibility | No focus outline, no image descriptions, menu not usable by keyboard | Corrected |
| Browser features | Right-click and developer shortcuts blocked | Restriction removed |

## Interface kept from the original

Color scheme, fonts, section layout, typing text, particle background, tilt effect, scroll reveal, sliding project cards, skill cards, education card, orange timeline, category filter, mobile side menu and scroll-to-top button.

## Intended differences

- Navigation has nine items. The mobile menu starts at 900 px instead of 768 px, so the items never crowd.
- New Research and Awards sections use the existing colors, cards and scroll effects.
- New project details page.
- On touch screens, project cards open as they reach the middle of the screen, because hover is not available.
- Visitors who ask their system for reduced motion get a static version.
- The orange in the main heading is slightly darker, for contrast.
- The 404 page uses the particle background instead of an animation loaded from another site.
- Phone number and links to Twitter, Telegram, Instagram and dev.to are no longer shown.
- The message shown in the tab when a visitor switched away is removed.
- High-school entry and grade-level roles removed.
- Libraries and fonts are stored in the repository. Pages make no external requests.
