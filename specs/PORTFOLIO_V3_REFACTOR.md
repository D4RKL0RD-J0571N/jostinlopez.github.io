# PORTFOLIO_V3_REFACTOR.md — Professional Portfolio, Career Alignment & Dual-Track CV Overhaul
**Status:** `DONE`  
**Owner:** Antigravity (@architect / @builder)  
**Priority:** P0  
**Depends on:** `specs/PORTFOLIO_REVAMP.md`

---

## Context

Following a full audit of `jostinlopez.github.io` against live GitHub repositories and real career history:
1. The current portfolio uses cyber-themed visual clichés (`J0571N Cybernetics`, glowing background orbs, mouse-parallax grid, `TypeAnimation` gimmick, `sys:online` badge, spinning floating CMS button) and exaggerated timeline titles (`Principal Systems & Automation Architect`).
2. `src/data/projects.json` is outdated: it highlights legacy prototypes (`RPGMZ`, `ResourceManager`, old Python `ReconcileAI`) and omits recent flagship releases (`ClearDock v1.0.0`, `OpsFlow 360 v1.0.0`, `RADAR Audit & Ledger v1.0.0`, `Mod Localization Workbench v0.4.0`, `Lumina`, `Fulcrum`, `The Vault`, `La Mente del Guerrero v1.0.0`).
3. `src/data/gallery.json` duplicates projects with SVG placeholders rather than adding distinct value.
4. `public/resume.md` and `public/resume.pdf` serve an outdated 4-page legacy CV, and `Contact.jsx` simulates form submission silently when `formEndpoint` is blank.
5. `npx vitest run` currently fails to discover test suites, and `App.jsx` statically bundles `@rjsf/core` causing a >500 KB chunk warning.

---

## Architectural Decisions

1. **Restrained Editorial Engineering Aesthetic**:
   - Neutral graphite-slate dark palette (`#0b0f14` base, `#111827` surface, `#1e293b` hairline borders, `#38bdf8` / `#0ea5e9` restrained accent), `Plus Jakarta Sans` + `IBM Plex Mono` typography, zero neon glows, zero floating orbs, zero gradient text headings, zero redundant showcase sections.
2. **Authentic Career & Project Structure**:
   - Sections: `hero` → `about` → `projects` → `timeline` (Experience & Education) → `contact`.
   - Retire `Gallery` from default `sectionOrder` while preserving `ContentContext` backward compatibility for CMS/schemas.
   - Standardize public contact on `jostinlopezsobalbarro@gmail.com` and omit phone number from public web UI (phone retained in downloadable CVs only).
   - Remove floating public CMS trigger button; keep `Ctrl+Shift+E` access and lazy-load `CMSProjectEditor`.
3. **Dual-Track CV Delivery**:
   - Provide two tailored, ATS-ready PDF CVs (`/resume-software-ai.pdf` and `/resume-operations-erp.pdf`, with `/resume.pdf` serving the Software & Automation track by default) plus Markdown sources and an updated `/resume.md`.
4. **Honest Contact Handling**:
   - Submit via `formEndpoint` when configured; otherwise provide explicit `mailto:` launch + copy-to-clipboard guidance rather than faking a successful send.

---

## Acceptance Criteria

- [x] Real UI screenshots copied locally under `public/assets/projects/` for ClearDock, OpsFlow 360, RADAR, Mod Localization Workbench, and La Mente del Guerrero, plus clean bespoke architectural diagrams/SVGs for Lumina, Fulcrum, Enterprise AI CRM, and The Vault.
- [x] `src/data/projects.json` and `src/data/timeline.json` accurately reflect verified repos, test counts, releases, real paid roles (Tiendas Ekono, ExtremeTech, AI Annotation, prior operations), and education/languages.
- [x] All user-visible text in EN and ES runs through `useTranslation()` (`src/locales/en/common.json`, `src/locales/es/common.json`).
- [x] `npm run lint`, `npx vitest run`, and `npm run build` (without >500KB main bundle warning) all pass cleanly.
- [x] `public/resume.pdf`, `public/resume-software-ai.pdf`, `public/resume-operations-erp.pdf`, and `public/resume.md` generated and visually verified.
- [x] Updated `audit/DECISIONS.md` (ADR-003), `tasks/ACTIVE.md`, `tasks/BACKLOG.md`, and `audit/CHANGELOG.md`.
- [x] **V3.1 Alignment Update:** Narrowed `"featured": true` in `src/data/projects.json` exclusively to the 3 GitHub flagships (`ClearDock`, `Mod Localization Workbench`, `Lumina`), updated `README.md` to match React 19.2 / Vite 7.2 / Vercel, added explicit `.NET 9` (`net9.0`, SDK `9.0.312`; `.NET 10 LTS` retargeting planned) disclosure, and bumped `CONTENT_SCHEMA_VERSION` in `ContentContext.jsx`.
