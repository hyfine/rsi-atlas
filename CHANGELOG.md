# Changelog

All notable dataset updates, architectural refactors and verification milestones in **RSI Atlas** are documented in this file.

## [2026-12-24] — Autonomous Daily Update (+8 Papers, +3 Repos) & Dynamic Count Refactor

### Research & Engineering Updates
- Advanced public snapshot cutoff from `2026-12-21` to `2026-12-24` (`recent_window_start: 2025-12-24`).
- Added **8 primary-source verified arXiv papers** (108 → **116** curated records; 38 → **46** directly verified records; 202 → **213** institutions):
  - *CLS-RSI* (`arxiv:2612.35114`), *TreeHarness* (`arxiv:2612.34417`), *RAS: Recursive Autonomous Science* (`arxiv:2612.33746`), *RHE: Behavioral Rubrics for Self-Evolving Agent Harnesses* (`arxiv:2612.33053`), *Recurva* (`arxiv:2612.29132`), *GigaBrain-R0* (`arxiv:2612.26856`), *RSI-Index* (`arxiv:2612.23623`), and *DriveRSI* (`arxiv:2612.22613`).
- Added **3 GitHub-API verified Apache-2.0 open-source repositories** (163 → **166** searchable entries, preserving all 147 original workbook rows and 44 exclusions verbatim):
  - `openJiuwen-ai/co-rsi` (112★), `ARSI-LAB/ARSI` (103★), and `LARK-AI-Lab/Recurva` (59★, official repo of `arxiv:2612.29132`).
- Explicitly verified and documented HTTP 404 status on `github.com/Novix-Lab/RSI-Index` and `github.com/open-gigaai/giga-brain-r0` as of `2026-12-24` rather than ingesting broken links.

### Refactoring & Maintainability
- Eliminated hardcoded methodology (`11`) and engineering repository (`163`) counts in `scripts/viewer.template.html` (`#implementations-intro` and `#method-dd-index-link`), rendering them dynamically from embedded `atlas` data so the UI never drifts on future updates.
- Added curated short labels and institution monogram chips in `scripts/build-development-visuals.mjs` so all **116** temporal evolution tree pills maintain zero overlap and zero text/chip collision in real Chrome.

## [2026-12-21] — Full 45-Page Deep Dive: Anthropic Institute WP 2026-04

### Research & Deep-Dive Additions
- Advanced public snapshot cutoff from `2026-12-16` to `2026-12-21` (`recent_window_start: 2025-12-21`; **108** curated records, **202** verified institutions, **38** direct primary-source checks).
- Completed full 45-page reading of Charles I. Jones et al., *Recursive Self-Improvement and the Pace of AI Progress* (The Anthropic Institute Working Paper No. 2026-04, published `2026-12-10`), adding:
  - Comprehensive Chinese technical deep dive at `docs/zh/15_Anthropic_RSI_Economic_Model.md` with GitHub-verified TeX derivations (Equations 1–20 & Appendices A–D), complete Table 1 policy comparisons, and exact page-pinned citations to the official PDF.
  - Two original, copyright-safe analytical SVG figures faithfully visualizing the paper's published numbers: `pics/anthropic-rsi-aeci-and-paths.svg` (Figure 1/2/16 AECI regime break & 2028 scenario breakdown) and `pics/anthropic-rsi-pacing-and-weaklinks.svg` (Table 1 pacing levers & 4-parameter net feedback ratio).
  - 11th landmark methodology entry (`anthropic-rsi-pace`) on `#implementations` with custom dynamics architecture SVG, 6-stage modeling flow SVG, and offline interactive walkthrough (`docs/methodologies/anthropic-rsi-pace.html`), plus dedicated `#reading` room & temporal evolution tree integration.

## [2026-12-16] — Frontier Methodology Update & Full Visual / UX Redesign

### Research & Engineering Updates
- Advanced public snapshot cutoff from `2026-12-14` to `2026-12-16` (`recent_window_start: 2025-12-16`).
- Added **7 primary-source verified papers** (100 → **107** curated records; 30 → **37** directly verified arXiv records; 192 → **201** institutions):
  - *MDL-Gate + RSI-Verifier* (`arxiv:2612.19209`), *RSI-Compass* (`arxiv:2612.18769`), *ErrorBook-RSI* (`arxiv:2612.16674`), *PESCO-RSI* (`arxiv:2612.11856`), *CoEvo-RSI (Long-Horizon)* (`arxiv:2612.06756`), *LoopEngine* (`arxiv:2612.06147`), and *WB-RSI* (`arxiv:2611.41697`).
- Added **5 GitHub-API verified open-source repositories** (158 → **163** searchable entries):
  - `Yanyin-Guo/EVoDSH`, `hypervolve-ai/rsi-compass`, `BofangJia/LoopEngine`, `Ytydt-Reuz/WB-RSI`, and `zampttt/rsi-recursion-audit`.

### Visual Identity, Diagrams & GitHub Pages Refactor
- **Iconic RSI Nested Double-Loop Cover (`pics/project-hero.svg`)**: Redesigned the repository banner to highlight the core essence of RSI at a glance—an inner Task Execution Loop ($S_t$) nested inside an outer Meta-Improvement Loop ($I_k$) with `L0 → L3` progression and live snapshot KPIs.
- **Sharp, High-Signal Bilingual READMEs (`README.md` & `README.zh-CN.md`)**: Reorganized homepage narrative around an immediate one-sentence thesis, 4-path quick-start matrix, `L0–L3` + `A–F` core framework, December 2026 empirical frontier, engineering navigation, and consolidated evidence discipline.
- **GitHub Pages (`index.html`) Information Architecture & Visual Overhaul**: Restored the Hero + Double-Loop schematic + KPI bar above the fold, unified dark/light theme synchronization across the Growth Tree and Method Fan (eliminating jarring bright-cream blocks on dark pages), upgraded typography/cards/charts, and redesigned the Live Loops Mechanism Theater.
- **Elevated Architecture, Flow & Statistical Diagrams**: Upgraded all 6 family architecture SVGs, 6 family representative flow SVGs, standalone family viewers, survey coordinate maps, family bar chart, engineering ecosystem chart, and folding method fan with refined gradients, per-family palettes, edge pill badges, and cleaner visual hierarchy.
- **Temporal Evolution Tree with Dynamic Left Time Axis**: Redesigned `pics/rsi-growth-tree.svg` / `pics/rsi-growth-tree-zh.svg` and `#rsi-growth-tree` into a publication-grade vertical A–F ribbon evolution tree with a dynamic publication-density left chronological axis (`2003–22` through `2026 Q4`), horizontal dashed era dividers, institution monogram chips, and Chrome-verified zero pill/chip overlaps across all 107 records.
- **10 Landmark Methodology Deep Dives on `#implementations`**: Added `data/methodology-deepdives.json`, `scripts/build-methodology-deepdives.mjs`, `scripts/methodology.template.html`, 20 custom Runtime Architecture & Execution Flow SVGs (`pics/methodologies/`), 10 interactive offline HTML walkthroughs, and 10 Chinese technical deep dives (`docs/methodologies/`) covering *Evo²*, *Harness²*, *OO-Harness*, *MetaRSI / RSI²*, *DGM*, *AlphaEvolve*, *SEAL*, *SELFWRITE*, *ErrorBook-RSI*, and *SpecRSI*.

## [2026-12-14] — Autonomous Update, Data-Driven Refactor & Reusable Skill

### Research & Engineering Updates
- Advanced public snapshot cutoff from `2026-11-06` to `2026-12-14` (`recent_window_start: 2025-12-14`).
- Added **12 primary-source verified papers** (88 → **100** curated records; 18 → **30** directly verified arXiv records; 175 → **192** institutions):
  - *RSI Meta-Analysis* (`arxiv:2612.14864`), *MinRSI* (`arxiv:2612.07676`), *Waiting for Gödel* (`arxiv:2612.06167`), *GroundedRSI* (`arxiv:2611.39595`), *What Improves, Who Drives It* (`arxiv:2611.37168`), *Real2Worlds2Real* (`arxiv:2611.31098`), *SELFWRITE* (`arxiv:2611.29513`, affiliation explicitly marked unverified), *MLEvolver* (`arxiv:2611.28244`), *Modular Gated Harness Evolution* (`arxiv:2611.22299`), *The Trinity* (`arxiv:2610.36077`), *HarnessMM / HarnessMinusMinus* (`arxiv:2610.32813`), and *SpecRSI* (`arxiv:2610.16491`).
- Added **11 GitHub-API verified open-source engineering repositories** (147 → **158** searchable entries, preserving all 147 original workbook rows and 44 excluded candidates verbatim):
  - `eelbaz/Recursive-Self-Improving-Loopers`, `Infini-AI-Lab/hermit`, `brucewang123456789/Voder`, `YuhuaJiang2002/HarnessMM`, `real2worlds2real/real2worlds2real`, `DeepNeuron/open-recursion`, `WenyiWU0111/RSIGame`, `evolvent-ai/RSIGym`, `InfRec-Cardinal/The-Trinity`, `FibonaAI/fibona-agent`, and `lisresearchgroup/math-rsi`.

### Architectural Refactors & Bug Fixes
- **Data-driven growth tree**: Replaced the 215 KB frozen `grtPublicData` blob in `scripts/growth-tree.js` (now ~19 KB) and 176 hardcoded leaf/twig SVG lines in `scripts/growth-tree.html` with deterministic generation in `scripts/build-development-visuals.mjs` driven directly by `data/atlas-methods.json`.
- **Incremental engineering catalog**: Extended `scripts/build-engineering-guide.mjs`, `scripts/engineering-panel.js`, and `scripts/engineering.test.mjs` to support provenance-labeled `curated_web_update_not_full_source_audit` additions alongside the immutable `2026-11-06` workbook snapshot.
- **Fixed dead code**: Restored the unreachable `### 公开实现与可复现性` section in `scripts/build-research-docs.mjs` and added automatic rendering of `autonomous_update` records in `docs/zh/11_Institutions_and_Updates.md`.
- **Fixed brittle test assumptions**: Removed hardcoded `88` / `147` / `54` assertions in `scripts/development.test.mjs` and `scripts/engineering.test.mjs`, and guarded optional external PDF hash verification in `scripts/development.test.mjs` when historical local PDFs are absent.
- **Modular README builder**: Refactored `scripts/build-project-presentation.mjs` from chained `.replace()` patches into clean bilingual builders and fixed the `to180°` spacing typo.

### Repository Excellence & Automation
- Added the reusable autonomous update & refactor skill at `.github/skills/rsi-atlas-updater/SKILL.md` with schema & invariant references, documented in both `README.md` and `README.zh-CN.md`.
- Added `CITATION.cff`, `CHANGELOG.md`, and `.github/ISSUE_TEMPLATE/submit-paper-or-repo.yml`.

## [2026-11-06] — Single-Source Consolidation & Interactive Atlas

- Consolidated external notes into `rsi-atlas` as the single canonical repository with 88 curated research records, 147 workbook engineering entries, 6 source-pinned repository deep dives, 6 family architectures, 10 playable mechanism loops, bilingual growth tree, folding method fan, and GitHub-verified TeX math regression checks.
