# RSI Atlas Schema & Invariants Reference

Quick reference for the `rsi-atlas-updater` skill. Always cross-check against `scripts/build-atlas.mjs`, `scripts/validate-delivery.mjs`, and `scripts/build-engineering-guide.mjs` if scripts change.

## 1. Canonical Source Files (Edit These)

| File | Purpose | Key Invariants |
| --- | --- | --- |
| `data/collection.json` | Global snapshot window | `as_of` and `recent_window_start` are `YYYY-MM-DD`; no method `date > as_of`. |
| `data/research-updates.json` | Curated paper additions & revisions | Unique `id` (e.g. `arxiv:2612.14864`); `date` is v1 UTC date; `families` subset of `A..F`; `kind` in `method`, `benchmark`, `framework`, `theory`, `survey`, `boundary`, `announcement`; `primary_url` is `https://`; `limitations` is non-empty string array; `chapter` points to an existing file in `docs/zh/`; `en.summary` required; `selection_role: "autonomous_update"` for new autonomous additions; optional `growth_route` in `A1..F4`. |
| `data/institutions.json` | Verified affiliations & publishers | Unique `institutions[].id` (kebab-case, sorted); `type` in `company`, `university`, `lab`, `research_institute`, `nonprofit`, `unknown`; every `assignments[]` entry has `relation` in `author_affiliation`, `publisher`, valid `https://` `source_url`, and non-empty `evidence`; every new paper needs an `attribution_reviews[]` record (`primary_verified`, `publisher_verified`, or `unverified` + `unresolved_reason`). |
| `data/primary-verification.json` | Direct primary-source audit log | Every `papers[].id` must exist in merged `atlas.methods` with identical `date`. |
| `data/engineering-projects.json` | Searchable open-source repo catalog | Keep all 147 workbook rows (`evidence: "workbook_summary_not_new_source_audit"`, `source.sheet === "全部项目"`, `row` 3..149) and 44 `excluded` rows verbatim. Append new repos with `evidence: "curated_web_update_not_full_source_audit"`, unique lowercase `id` = `owner/repo`, `url === "https://github.com/" + repository`, valid `category_id` (`c01`–`c10`), `summary_en` ≥ 15 words, `activity` in `active`/`moderate`/`low`/`unknown`, and update `source.updated_on` + `source.curated_additions`. |
| `docs/zh/06_Latest_Year_Research.md` | Narrative frontier summary | Keep latest wave table at top; preserve historical baseline waves below. |
| `CHANGELOG.md` & `CITATION.cff` | Release history & citation metadata | Record each update cycle and bump `date-released`. |

## 2. Generated Files (Never Hand-Edit — Built by `scripts/build-atlas.mjs`)

- `index.html`
- `README.md`, `README.zh-CN.md`
- `data/atlas-methods.json`, `data/atlas-methods.csv`, `data/method-map.csv`, `data/paper-figures.json`
- `docs/zh/03_Method_Map_and_Timeline.md`, `docs/zh/10_Harness_Focus.md`, `docs/zh/11_Institutions_and_Updates.md`, `docs/zh/13_Open_Source_Engineering.md`
- `docs/repo_deepdive/**` (rebuilt via `build-repo-deepdives.mjs`)
- `pics/project-hero.svg`, `pics/project-charts.svg`, `pics/rsi-survey-map-{en,zh}.svg`, `pics/rsi-growth-tree.svg`, `pics/rsi-growth-tree-zh.svg`, `pics/rsi-method-fan.svg`, `pics/engineering-ecosystem.svg`, `pics/family-*`

## 3. Growth Tree Route Codes (`A1`–`F4`)

- **A**: `A1` Self-training · `A2` Weights & adaptation · `A3` Reasoning boundaries · `A4` Training coordination
- **B**: `B1` Self-play & curricula · `B2` Task generation · `B3` Evolution & simulation · `B4` Environment benchmarks
- **C**: `C1` Reflection & experience · `C2` Skills & programs · `C3` Persistent adaptation · `C4` Skill orchestration
- **D**: `D1` Prompts & graph search · `D2` Self-modifying control · `D3` Harness optimization · `D4` Collaboration & routing
- **E**: `E1` Rewards & judges · `E2` Checks & promotion · `E3` Training & environment tests · `E4` Harness tests
- **F**: `F1` Theory & boundaries · `F2` Improver search · `F3` Research loops · `F4` Meta-improvement systems

## 4. Engineering Categories (`c01`–`c10`)

- `c01` Harness & system optimization
- `c02` Self-modifying agents
- `c03` Algorithm & program discovery
- `c04` Model-weight learning
- `c05` Prompt & context optimization
- `c06` Experience, skills & memory
- `c07` Automated AI research
- `c08` Embodiment & environment exploration
- `c09` RSI & AI-R&D evaluation
- `c10` Safety, governance & verification

## 5. Validation & CI Invariants

- **Allowlist**: `consolidation.test.mjs` asserts every `git ls-files` path is returned by `publicationFiles()` in `scripts/validate-delivery.mjs`. Files under `.github/`, `docs/`, `catalog/`, `licenses/`, and `pics/` are walked automatically; new root files or `data/`/`scripts/` files must be added to both `.gitignore` and `validate-delivery.mjs`.
- **No external runtime dependencies**: `index.html` and standalone viewers must not contain `<script src=...>` or external stylesheet/font `<link>` tags.
- **Standalone SVG XML**: Every `.svg` in `publicationFiles()` is parsed by Chrome's `DOMParser("image/svg+xml")` with zero `parsererror`, and every image referenced in `README.md` / `README.zh-CN.md` must load cleanly with `naturalWidth > 0`.
- **GitHub Markdown math**: No `\operatorname`, no literal `<` (use `\lt`), no control characters, and 1-to-1 `<math-renderer>` parity via `RSI_GITHUB_MATH_CHECK=1 node --test scripts/math.test.mjs`.
- **Idempotency**: CI runs `git diff --exit-code -- . ':!data/delivery-audit.json'` after `build-atlas.mjs` and `validate-delivery.mjs`.
