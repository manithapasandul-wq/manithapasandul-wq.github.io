# Manitha Pasandul — Portfolio

A modern, responsive personal portfolio for **Manitha Pasandul**, a Mechanical
Engineering graduate from the University of Moratuwa. Built as a static site
(HTML/CSS/vanilla JS) so it deploys directly to GitHub Pages with no build step.

Live site: <https://manithapasandul-wq.github.io/>

## Structure

```
index.html          Page markup (all sections + icon sprite + project modal)
css/style.css        Design system: theme variables, layout, components, animations
js/data.js           All homepage content in one place (profile, education, experience,
                      skills, projects, awards, interests)
js/main.js           Rendering + interactivity: theme toggle, nav, scroll reveal,
                      project filter/modal, back-to-top
*.html               Detail pages for individual projects and experience
js/detail-page.js    Interactivity for the detail pages
assets/images/        Profile photo, favicon, and experience/project images
assets/cv/            CV PDF
```

Content is data-driven: sections like Skills, Projects, Experience, Education,
Awards, and Interests are rendered from `js/data.js` at runtime, so updating
content never requires touching the HTML or JS logic.

## Running locally

No build tools required — any static file server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository (root of the repo, or a `docs/` folder).
2. In the repo settings → **Pages**, set the source to the branch/folder you pushed to.
3. GitHub Pages will serve `index.html` directly — no build step needed.

## Updating content

Where to edit each part of the site:

| What | Where |
|---|---|
| Profile photo | `assets/images/profile.jpg` — replace the file, or update `profile.profileImage` in `js/data.js` |
| CV / resume | `assets/cv/Manitha_Pasandul_Resume_Portfolio.pdf` — replace the file and update `profile.cvUrl` in `js/data.js` |
| Email / phone / location | `profile` object in `js/data.js` |
| Social links (LinkedIn, GitHub, Twitter/X, Instagram) | `profile.socials` in `js/data.js` |
| Education, experience, skills, awards, interests | Corresponding arrays in `js/data.js` |
| Projects (summary, objectives, challenges, methodology, outcomes, images) | `projectCategories` array in `js/data.js` — set photos with the `image`/`gallery` fields |

## Features

- Sticky glassmorphism navigation with active-section indicator and mobile hamburger menu
- Light/Dark mode toggle with persisted preference (`localStorage`) and system-preference fallback
- Scroll-reveal animations, animated hero background, hover effects on all cards/buttons
- Project filter by category + detail modal (objectives, challenges, methodology, technologies, outcomes, gallery)
- Fully responsive (desktop / tablet / mobile), accessible markup, no external JS dependencies
