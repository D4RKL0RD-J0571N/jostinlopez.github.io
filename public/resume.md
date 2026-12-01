# JOSTIN MAURICIO LÓPEZ SOBALBARRO
**Software Engineer | Full-Stack Development, .NET 9 Desktop Systems & Applied AI**
San José, Costa Rica (GMT-6, Remote / Hybrid) | +506 7261-8694 | jostinlopezsobalbarro@gmail.com
LinkedIn: [linkedin.com/in/jostin-lopez-b761261bb](https://www.linkedin.com/in/jostin-lopez-b761261bb) | GitHub: [github.com/D4RKL0RD-J0571N](https://github.com/D4RKL0RD-J0571N) | Portfolio: [jostinlopez-github-io.vercel.app](https://jostinlopez-github-io.vercel.app)

---

## Professional Summary
Software engineer combining full-stack development (TypeScript, React 19, C#/.NET 9, Python/FastAPI) with current enterprise inventory operations experience (Inventory Analyst at Tiendas Ekono). Independently designed and shipped deterministic supply-chain reconciliation engines, clean-room .NET 9 binary/SQLite desktop IDEs, OpenXML document pipelines, and guardrail-enforced LLM applications with automated xUnit, pytest, Vitest, and Playwright test suites.

## Technical Skills
- **Languages:** TypeScript, C#, Python, JavaScript, SQL, HTML5, CSS3
- **Frontend & Desktop:** React 19, Next.js 14, Vite, Tailwind CSS 4, WPF / MVVM (.NET 9), Dockview, CodeMirror 6, Tauri v2, PWA
- **Backend & Persistence:** .NET 9 (`net9.0`, SDK `9.0.312`; `.NET 10 LTS` retargeting planned), FastAPI, Express, Node.js, SQLite (WAL / FTS5), PostgreSQL, Supabase RLS, SQLAlchemy, Docker
- **Applied AI & Tooling:** Ollama, LM Studio, MCP (`stdio`), deterministic compliance guardrails, regex PII redaction, HITL workflows, Qdrant, Tree-sitter AST
- **Data Processing & Testing:** `DocumentFormat.OpenXml`, SheetJS, ExcelJS, JSZip, SHA-256 integrity checks, xUnit, pytest, Vitest, Node test runner, Playwright, GitHub Actions CI

## Selected Software Engineering Projects

### Mod Localization Workbench — Binary Engine & HITL Desktop IDE (`v0.4.0`)
`C#` · `.NET 9` · `SQLite WAL/FTS5` · `React 18` · `Dockview` · `CodeMirror 6` · `MCP (14 Tools)` · `xUnit`
[github.com/D4RKL0RD-J0571N/mod-localization-workbench](https://github.com/D4RKL0RD-J0571N/mod-localization-workbench)
- Built a clean-room `.NET 9` binary and audio engine parsing `ESP`/`ESM`/`ESL` TLV records (with bit-for-bit zero-edit passthrough), `.BSA` v104/v105 archives (LZ4), Media Foundation `.FUZ`/`.XWM` voice files, and Papyrus `.PEX` scripts guarded by a 3-tier call-site allowlist.
- Engineered an SQLite WAL + FTS5 workspace schema with unbypassable `HITL_GUARD` triggers, paired with a 7-panel React 18 + Dockview IDE and a 14-tool `stdio` MCP server (`40` deterministic xUnit tests, automated GitHub Releases).

### ClearDock — 3-Way Inventory Reconciliation Suite (`v1.0.0`)
`C#` · `.NET 9 WPF` · `React 19` · `TypeScript` · `OpenXML` · `SheetJS` · `Python CLI` · `xUnit` · `pytest`
[github.com/D4RKL0RD-J0571N/cleardock-3way-reconciliation](https://github.com/D4RKL0RD-J0571N/cleardock-3way-reconciliation)
- Unified Web, Desktop (`.NET 9` WPF), and Python CLI editions under shared deterministic rules reconciling `PO 43`, customs invoice `41`, and dock QC past `600+` streaming OpenXML rows on synthetic fixtures (superseding `ACR`, not employer-deployed).
- Caught `Cardinal Discrepancy`, `Revuelto` swap, `Layout #4`, `IMP-207`, and SAP clipboard coercion failures, enforced blind-receiving `$0.00` NCR locks and Largest-Remainder BOM splitting, and preserved `.xlsm` VBA binaries via SHA-256 (`203` xUnit + `55` pytest + Web tests).

### Lumina — Context-Aware AI Orchestration & Compliance Engine
`TypeScript` · `React` · `Supabase Edge Functions (Deno)` · `FastAPI` · `LM Studio` · `Docker` · `Prometheus`
[lumina-engine-two.vercel.app](https://lumina-engine-two.vercel.app) · [GitHub](https://github.com/D4RKL0RD-J0571N/Lumina-Automated-Context-Aware-Engagement---Compliance-Engine)
- Built a domain-isolated LLM orchestration layer enforcing an L1/L2/L3 prompt hierarchy to prevent cross-domain context bleed-through across multi-tenant personas.
- Implemented deterministic compliance checks (security, legal, medical, ad-policy), regex PII redaction, per-chunk SSE streaming validation, and Prometheus observability (`6` backend pytest & `3` frontend test suites).

### OpsFlow 360 & RADAR Audit & Ledger (`v1.0.0`)
`React 19` · `TypeScript` · `Vite 8` · `Tailwind CSS 4` · `ExcelJS` · `SheetJS` · `PWA` · `Firebase OAuth`
[opsflow-360](https://github.com/D4RKL0RD-J0571N/opsflow-360) · [radar-audit-ledger](https://github.com/D4RKL0RD-J0571N/radar-audit-ledger)
- **OpsFlow 360:** Offline-first 6-stage import container control tower (Customs/DUA through SAP EWM `VL31N`/`HU`, Quality Control, `Mov 101`, `Mov 641`) with split-shipment matching, data hygiene diagnostics, 3-tab ExcelJS reports, optional Google Sheets sync, and single-file portable HTML build.
- **RADAR Audit & Ledger:** Multi-year RADAR spreadsheet audit engine (`22` passing unit tests) recovering 1900 Excel date serial corruption, tracing cross-container PO chains, and reconciling ordered, invoiced, physical, and Credit Note (`NC`) quantities.

### La Mente del Guerrero — Digital Academy, LMS & Commerce Platform (`v1.0.0`)
`React 19` · `TypeScript` · `Express` · `Tailwind CSS 4` · `Supabase PostgreSQL (RLS)` · `Node Test Runner`
[github.com/D4RKL0RD-J0571N/la-mente-del-guerrero](https://github.com/D4RKL0RD-J0571N/la-mente-del-guerrero)
- Built a modular full-stack platform unifying a 21-day interactive diary, PNL Basic/PRO LMS tracks, Zoom mentorship scheduling, Student CRM, and ONVO commerce with 4-tier RBAC, IDOR guards, and HMAC-SHA256 webhook verification (`52` passing tests).

### Additional Engineering Systems
- **Fulcrum** ([GitHub](https://github.com/D4RKL0RD-J0571N/Fulcrum)): Multi-tier warehouse simulation monorepo pairing Next.js 14 and TypeScript `@fulcrum/sim-engine` with a `.NET 9` simulation worker (`Fulcrum.SimWorker`) verified by golden-file parity tests and Supabase PostgreSQL RLS.
- **The Vault** ([GitHub](https://github.com/D4RKL0RD-J0571N/the-vault)) & **Enterprise AI CRM** ([GitHub](https://github.com/D4RKL0RD-J0571N/Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator)): Local-first Tree-sitter + Qdrant + Ollama code archaeology backend (`98%` pytest coverage) and FastAPI/WebSocket WhatsApp HITL orchestrator.

## Professional Experience

**Inventory Analyst** | Tiendas Ekono — San José, Costa Rica | *Sep 2026 – Present*
*Promoted to Inventory Analyst (Oct 2026 – Present) after starting as E-commerce Order Picker (Sep 2026 – Oct 2026).*
- Manage import container receiving controls, purchase order (`43`) and nationalization invoice (`41`) tracking, Handling Unit verification, and DUA documentation workflows.
- Operate daily SAP S/4HANA and Embedded EWM workflows via SAP GUI 7.00 (`ME80FN`, `SE16N`, `MB51`, movements `101`/`641`) and maintain operational reconciliation controls and supplier credit note (`NCR`) analysis.

**Customer Support & Technical Advisor** | ExtremeTech — Heredia, Costa Rica | *Nov 2023 – Jun 2025*
- Diagnosed Windows hardware, software, networking, and VoIP (`MicroSIP`) connectivity issues across high-volume phone and remote sessions via structured root-cause analysis.
- Authored troubleshooting guides and resolution templates for the company's first dedicated support division and mentored incoming support technicians.

**AI / Computer Vision Data Annotation Contractor** | Confidential Client (Project-Based) — Remote | *2023*
- Created and audited segmentation masks, object classifications, bounding labels, and multi-frame tracking sequences across autonomous and robotic perception video datasets under strict quality rubrics.

**Prior Operations Roles** | Caccio's Rock Bar-Restaurant (*Jan 2022 – Nov 2023*) & Almacenes SIMAN (*Jan 2018 – Dec 2020*) — San José, Costa Rica
- Progressed to bar operations lead documenting inventory and cash procedures; previously supported high-volume retail logistics, inventory handling, and facility maintenance.

## Education & Languages
- **Computer Systems Engineering (University Coursework, Paused)** — Universidad Fidélitas *(completed coursework; no completed university degree)*
- **Animation & Visual Design (University Coursework, Incomplete)** — Universidad LCI Veritas
- **CCNAv7: Introduction to Networks (Coursework)** — Cisco Networking Academy
- **Languages:** Spanish (Native) · English (C1 Reading, Writing, and Listening; Basic/Developing Spoken — proficient in technical documentation and written/async collaboration)
