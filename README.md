# Portfolio — Jostin Mauricio López Sobalbarro

Personal engineering portfolio and dual-track CV hub showcasing deterministic business software, ERP workflow tooling, desktop binary pipelines, and compliance-guarded AI applications.

**Live Site:** [jostinlopez-github-io.vercel.app](https://jostinlopez-github-io.vercel.app)

---

## Stack

- **Frontend:** React 19.2, Vite 7.2, Tailwind CSS 3.4, Framer Motion 12.29, `lucide-react`
- **Localization:** `i18next` / `react-i18next` (English and Spanish toggle)
- **Content Validation & Editor:** JSON-schema-driven project catalog (`Ajv` + `@rjsf/core`, lazy-loaded via `Ctrl+Shift+E`)
- **Testing & Quality:** ESLint 9, Vitest 4.0 (`jsdom` + Testing Library), Playwright E2E, GitHub Actions CI (`ubuntu-24.04`)
- **Deployment:** Vercel (root SPA config via `vercel.json`)

---

## Key Structure

- `src/data/projects.json` — Curated catalog pairing 3 flagship projects (`ClearDock`, `Mod Localization Workbench`, `Lumina`) with 7 secondary engineering repositories, schema-validated against `src/config/projects.schema.json`.
- `src/data/timeline.json` — Verified work history (`Tiendas Ekono`, `ExtremeTech`, remote CV annotation, prior operations), coursework, and languages.
- `src/locales/en/common.json` & `src/locales/es/common.json` — Bilingual UI copy and localization mappings.
- `public/assets/projects/` — Local project screenshots and architecture SVG diagrams (no external hotlink dependencies).
- `public/resume-software-ai.pdf`, `public/resume-operations-erp.pdf`, `public/resume.pdf`, `public/resume.md` — Dual-track downloadable CV assets.
- `specs/`, `audit/`, `tasks/` — Architecture decision records (`ADR-003`), changelogs, and workspace specifications.

---

## Local Verification

```bash
npm install
npm run lint
npx vitest run
npm run build
```

> **Windows Note:** Vitest 4 requires running from a canonical uppercase drive working directory (`D:\...`) on Windows so test suite file globs resolve accurately. E2E specs live in `e2e/` and run via `npx playwright test`.

## Runtime Disclosure

Independent `.NET` desktop and worker projects referenced in the portfolio (`ClearDock`, `Mod Localization Workbench`, `Fulcrum`) currently target `net9.0` against the installed `.NET 9.0.312` SDK. Because `.NET 9` STS reached end-of-support in November 2026, retargeting active projects to `.NET 10 LTS` is tracked as planned maintenance. Supply-chain and ERP projects are independent open-source systems built on synthetic/anonymized demonstration data with no proprietary company code or external production deployments.
