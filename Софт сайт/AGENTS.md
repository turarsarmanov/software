# AGENTS.md — Repository Instructions & Acceptance Criteria

This file guides AI coding assistants and human reviewers working on this KBTU Software Engineering **TSIS #01** personal website.

## Scope

Build and maintain an original, responsive, trilingual (Kazakh, Russian, English) personal academic portfolio website for Turar Sarmanov, ready for static HTTPS hosting on Cloudflare Pages (or any static web root).

Required content sections:
1. Home introduction and always-accessible language selector (`kk`, `ru`, `en`).
2. Education (KBTU, major at KBTU, previous high school).
3. Completed subjects / learning portfolio (descriptions only; **no grades**).
4. Projects and technical skills (safe public links only).
5. Achievements, extracurricular activities, and hobbies.
6. Future study and career plans.
7. Contact channels, validated contact form, and Privacy Statement.

## Conventions

- **Stack**: Plain semantic HTML5, modular CSS (`css/styles.css`), vanilla ES6 JavaScript (`js/app.js`, `js/scene.js`), and centralized content data (`js/content.js`). No bundler or paid dependencies.
- **Separation of Concerns**: Put all copy and structured items in `js/content.js`. Keep DOM rendering and interaction logic in `js/app.js` using safe DOM APIs (`textContent`, `createElement`) rather than unsanitized `innerHTML`.
- **Encoding & Typography**: UTF-8 everywhere. Use `Tektur`, `Inter`, and `JetBrains Mono` (full `cyrillic-ext`) and verify Kazakh Cyrillic characters (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`) render accurately without broken glyphs.
- **Accessibility**: Maintain logical heading hierarchy (`h1` -> `h2` -> `h3`), keyboard navigability, visible focus rings, ARIA labels/states, descriptive `alt` text, WCAG AA contrast across Dark, Light, and Winter themes, and `prefers-reduced-motion` support.
- **Privacy & Security**: Never commit secrets, personal phone numbers, home addresses, private IDs, grades, or official documents. External links with `target="_blank"` must include `rel="noopener noreferrer"`.

## Verification Checklist (Acceptance Criteria)

- [x] **AC-01**: Switching between `ҚАЗ`, `РУС`, and `ENG` translates all visible text, `<title>`, `<meta name="description">`, `<html lang>`, and form errors without losing scroll position.
- [x] **AC-02**: All required sections (KBTU education, School #6 high school, subjects, live projects, experience/hobbies, future plans, contact, privacy statement) render cleanly with no untranslated leftovers.
- [x] **AC-03**: Layout adapts cleanly across desktop (`>= 860px`) and mobile (`360px`–`430px`) viewports without horizontal overflow.
- [x] **AC-04**: Subject category filters accurately filter cards and preserve active state across language switches.
- [x] **AC-05**: Contact form blocks invalid submissions with localized inline errors and generates a valid `mailto:t_sarmanov@kbtu.kz` draft when valid.
- [x] **AC-06**: 3-way theme switcher (Dark / Light / Winter) persists via `localStorage` and maintains readable contrast.
- [x] **AC-07**: No broken relative asset paths when served from static HTTPS root (Cloudflare Pages).
