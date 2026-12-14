# Changelog

All notable dataset updates, architectural refactors and verification milestones in **RSI Atlas** are documented in this file.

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
