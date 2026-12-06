# Personal Academic Website — KBTU Software Engineering (TSIS #01)

A clean, responsive, trilingual (**Kazakh, Russian, English**) personal website built with semantic HTML5, modern CSS, and vanilla JavaScript. Designed to deploy directly onto **Cloudflare Pages** with zero build step and zero server-side dependencies.

## Features

- **Trilingual Support (`ҚАЗ` / `РУС` / `ENG`)**: Complete localized content, navigation, metadata (`<title>`, `<meta name="description">`, `<html lang>`), accessibility labels, and contact form validation messages.
- **Content / Presentation Separation**: All personal details and translations live in `js/content.js`, making updates fast and consistent across all three languages.
- **Responsive Desktop & Mobile Layout**: Mobile navigation drawer, fluid CSS grid layouts, and adaptive typography.
- **Accessibility & UX**: Skip-to-content link, keyboard focus outlines, semantic landmarks, localized `alt` text, light/dark theme toggle, and `prefers-reduced-motion` support.
- **Privacy by Design**: Includes a dedicated Privacy Statement and avoids publishing sensitive identifiers, home addresses, phone numbers, grades, or official documents.

## Project Structure

```text
.
├── index.html                   # Semantic page structure & ARIA landmarks
├── css/
│   └── styles.css               # Design tokens, responsive grids, dark mode & animations
├── js/
│   ├── content.js               # All trilingual text & personal details (EDIT HERE)
│   └── app.js                   # i18n switcher, rendering, course filter, theme & form validation
├── assets/
│   └── avatar-placeholder.svg   # Original geometric placeholder portrait
├── AGENTS.md                    # AI coding assistant scope, rules & acceptance criteria
└── README.md                    # Setup, editing, and Cloudflare Pages deployment guide
```

## How to Replace Placeholder Information

1. Open `js/content.js`.
2. Update `window.SITE_CONFIG` with your initials, public contact email alias, and public developer links (GitHub, LinkedIn, etc.).
3. Update `window.SITE_CONTENT.en`, `window.SITE_CONTENT.ru`, and `window.SITE_CONTENT.kk` with your real KBTU major, high school, completed subjects, projects, achievements, extracurriculars, hobbies, and future plans.
4. *(Optional)* Replace `assets/avatar-placeholder.svg` with your own photo (and update the `src` in `index.html` and `portraitAlt` in `js/content.js`).
5. Remove the placeholder disclaimer from `footer.notice` in `js/content.js` before final submission.

## Local Preview

- Open `index.html` directly in any modern browser, **or**
- Run a local static server from the project folder:
  ```bash
  python -m http.server 8000
  ```
  Then visit `http://localhost:8000`.

## Deploying to Cloudflare Pages

1. Push this repository to GitHub (or use **Direct Upload** in the Cloudflare Dashboard under **Workers & Pages → Create → Pages**).
2. If deploying from Git, leave **Build command** empty and set **Build output directory** to `/`.
3. Visit your public `https://<your-project>.pages.dev` (or custom domain) URL and verify Kazakh, Russian, and English rendering on both desktop and mobile devices.

## Licenses & Attribution

- **Typography**: `Plus Jakarta Sans` and `JetBrains Mono` loaded via Google Fonts (SIL Open Font License 1.1), with system font fallbacks.
- **Icons & Portrait SVG**: Authored directly inside `index.html` and `assets/avatar-placeholder.svg` for this project.
