# ACTIVE.md — In-Flight Work
> Agent updates this file at the start and end of every session.
> Only one task block should be "In Progress" at a time.

---

## Session — 2026-12-01 14:21
**Role:** ARCHITECT / BUILDER
**Task:** V3.1 — Flagship Curation Alignment, Operational Metrics & Runtime Clarification (`specs/PORTFOLIO_V3_REFACTOR.md`)
**Status:** Done

### Steps
- [x] Verified live Vercel deployment (`https://jostinlopez-github-io.vercel.app`) via headless Chromium Playwright check (`HTTP 200`, 0 console/network errors, 0 broken images, valid PDF downloads, clean mobile layout).
- [x] Curated `src/data/projects.json` so ONLY the 3 GitHub flagships (`ClearDock`, `Mod Localization Workbench`, `Lumina`) have `"featured": true`, placing the remaining 7 repositories under secondary cards.
- [x] Updated `Projects.jsx` grid columns (`lg:grid-cols-3` for 3 featured flagships), `ContentContext.jsx` seed versioning (`CONTENT_SCHEMA_VERSION = '2026-12-01-v3.1'`), `src/locales/en/common.json` subtitle, and `src/App.test.jsx`.
- [x] Rewrote `README.md` accurately for React 19.2 / Vite 7.2 / Tailwind 3.4 / Vitest 4.0 / Vercel and documented `.NET 9` (`net9.0`, SDK `9.0.312`; `.NET 10 LTS` retargeting planned) across projects, GitHub profile README, and dual-track CVs.
- [x] Regenerated both 2-page PDF CVs and re-verified ESLint, Vitest, Vite production build, and Playwright preview checks.

### Blockers
None

---

## Session — 2026-12-01 13:46
**Role:** ARCHITECT / BUILDER
**Task:** V3-001 (`specs/PORTFOLIO_V3_REFACTOR.md`) — Professional Portfolio, Career & Dual-Track CV Refactor
**Status:** Done

### Steps
- [x] Audit `portfolio-site` codebase, baseline lint/vitest/build, and all public 2026 GitHub repositories.
- [x] Author `specs/PORTFOLIO_V3_REFACTOR.md` and `ADR-003` in `audit/DECISIONS.md`.
- [x] Fetch verified UI screenshots from flagship repositories into `public/assets/projects/` and create bespoke architectural SVG diagrams.
- [x] Diagnose Windows drive-letter casing nuance for Vitest (`D:/`) and update `package.json` + unit/E2E tests.
- [x] Refactor theme, layout, components, i18n (`en`/`es`), `projects.json`, `timeline.json`, and `constants.js`.
- [x] Generate dual-track PDF CVs (`resume-software-ai.pdf`, `resume-operations-erp.pdf`, `resume.pdf`) and Markdown equivalents.
- [x] Verify `npm run lint`, `npx vitest run`, `npm run build`, Playwright visual verification, and log to `audit/CHANGELOG.md`.

### Blockers
None

## Session End — 2026-12-01 13:46
**Completed:** Full V3 portfolio redesign, authentic career/project sync (including ClearDock, OpsFlow 360, RADAR, Mod Localization Workbench, Lumina, Fulcrum, La Mente del Guerrero, Enterprise AI CRM, The Vault, NebulaView), and dual-track CV generation.
