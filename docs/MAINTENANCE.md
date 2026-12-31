# Updating content

Edit the files in `data/`, then run `node tools/check.mjs`. It reports missing fields, broken image paths, unknown links and leftover template text.

| To change | Edit |
|---|---|
| Email, location, social links, typing phrases, CV, footer text | `data/profile.json` |
| Skills | `data/skills.json` |
| Projects and research studies | `data/projects.json` |
| Experience timeline | `data/experience.json` |
| Awards | `data/achievements.json` |
| About text, education, home page introduction, page titles and descriptions | `index.html` |

If the email address changes, also update the About section in `index.html`.

## Hiding an entry

Add `"publish": false` to a skill, project or award. It stays in the file, which is public in the repository, but does not appear on the site. Keep confidential text out of the repository entirely.

## CV

1. Save the PDF as `assets/cv/Le-Duc-Hung-CV.pdf`.
2. In `data/profile.json`, set `"cv": { "url": "assets/cv/Le-Duc-Hung-CV.pdf", ... }`.

The Download CV buttons on the home page appear only when `url` is set.

## Projects

Copy an existing entry in `data/projects.json`. The main fields are:

| Field | Meaning |
|---|---|
| `id` | Used in the address `projects/detail.html?id=...`. Do not change it after publishing. |
| `name` / `title` | Short name for the card / full title for the details page |
| `filters` | Any of `research`, `ai`, `embedded`, `mobility`, `product`, `software` |
| `status` | `Prototype`, `Completed Project`, `Simulation Study`, `Ongoing Research`, `Concept Development` or `Public Demo` |
| `summary` | Card text, up to about 115 characters |
| `featured` | `true` shows the project on the home page. Six fit the grid. |
| `image`, `imageAlt` | File in `assets/images/projects/`, about 1000 x 625 px. Without an image, the card shows `icon` on a colored background. |
| `links` | `demo` or `code` links. Leave the list empty if nothing is public; no button is shown. |
| `note` | Limits of the work, shown in a yellow box |
| `research` | Optional `problem`, `method`, `contribution`, `data`. Adding it puts the project in the Research section. |

## Experience and awards

- Experience: `"home": true` shows an entry on the home page. `points` appear only on the experience page. Leave `period` empty if it is not confirmed.
- Awards: `project` links to a project id. `evidence` links to a certificate file or page.

## Folders

```
data/                  content
assets/css/style.css   styles for all pages
assets/js/common.js    navigation, footer, project cards, timeline, scroll effects
assets/js/script.js    home page
projects/, experience/ sub-pages and their scripts
assets/images/         profile, education, projects, skills
assets/vendor/         third-party libraries and fonts, fixed versions
tools/check.mjs        content check
owner-review/          local review material, ignored by Git
```
