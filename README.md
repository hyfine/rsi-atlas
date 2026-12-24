<p align="center"><strong>English</strong> · <a href="README.zh-CN.md">简体中文 →</a></p>

<a href="https://hyfine.github.io/rsi-atlas/"><img src="pics/project-hero.svg" alt="RSI Atlas — Beyond a better answer, a better improver: nested double-loop recursive self-improvement research and engineering atlas"></a>

<p align="center">
  <a href="https://hyfine.github.io/rsi-atlas/"><strong>🌐 Live Interactive Atlas</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#timeline"><strong>📅 Family &amp; Institution Timelines</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#loops"><strong>🔁 10 Playable RSI Loops</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#implementations"><strong>🛠️ 166 Open-Source Repos</strong></a> ·
  <a href="CHANGELOG.md"><strong>📝 Changelog (2026-12-24)</strong></a>
</p>

# RSI Atlas

> **One primary-source map for Recursive Self-Improvement (RSI):** separating *better outputs* (`L0`), *persistent state* (`L1`), *feedback reuse* (`L2`), and *a stronger improver* (`L3`) across **116 verified papers**, **166 open-source repositories**, **213 institutions**, and **6 source-pinned codebases** — built 100% offline with zero external runtime dependencies.

### Start here in 10 seconds

| If you want to… | Go directly to | What you get |
|---|---|---|
| **Grasp RSI core principles** | [Interactive Survey Portal](https://hyfine.github.io/rsi-atlas/#survey) · [Cross-Survey Synthesis (ZH)](docs/zh/12_RSI_Research_Synthesis.md) | 5 independent coordinates, 10 algorithm templates, 29-method matrix, negative results & lifecycle cost |
| **Track frontier papers & timelines** | [Live Timeline](https://hyfine.github.io/rsi-atlas/#timeline) · [Latest-Year Frontier (ZH)](docs/zh/06_Latest_Year_Research.md) | 116 records (81 in last 12 months), `v1` submission dates separated from revisions, institution lanes |
| **Choose an open-source codebase** | [Engineering Catalog (166 repos)](https://hyfine.github.io/rsi-atlas/#implementations) · [Comparison Guide (ZH)](docs/zh/13_Open_Source_Engineering.md) | 10 purpose categories, live search/filters, licenses, caveats & 44 retained exclusions |
| **Inspect real RSI architectures & code** | [11 Methodology Deep Dives](docs/methodologies/README.md) · [Anthropic WP 2026-04 Deep Dive (ZH)](docs/zh/15_Anthropic_RSI_Economic_Model.md) · [6 Pinned Code Deep Dives](docs/repo_deepdive/README.md) | Custom runtime architecture & flow diagrams (Anthropic Pace Model, Evo², Harness², OO-Harness, etc.) + 72 source-pinned code modules |

---

## 1. The Core Essence of RSI: Two Loops, Four Depths, Six Objects

Most "self-improving AI" claims blur four very different mechanisms. RSI Atlas forces every paper and repo through two crisp axes:

- **Loop Depth (`L0 → L3`)**: **L0** refines a single answer → **L1** retains persistent state under a fixed updater → **L2** feeds upgraded artifacts back into subsequent improvement → **L3** modifies the *improver itself* and proves successor advantage under matched budgets.
- **Persistent Object Families (`A–F`, non-exclusive)**:

| Family | What changes & persists | Interactive architecture | Representative flow |
|---|---|---|---|
| **A · Models & training** | Weights, LoRA adapters & training recipes | [Architecture](pics/family-a-architecture.html) | [Play flow](pics/family-a-flow.html) |
| **B · Data & environments** | Synthetic tasks, curricula & simulated worlds | [Architecture](pics/family-b-architecture.html) | [Play flow](pics/family-b-flow.html) |
| **C · Memory & skills** | Episodic reflections, skill libraries & error books | [Architecture](pics/family-c-architecture.html) | [Play flow](pics/family-c-flow.html) |
| **D · Harness & workflows** | Control loops, tools, context folding & routers | [Architecture](pics/family-d-architecture.html) | [Play flow](pics/family-d-flow.html) |
| **E · Evaluation & gating** | Judges, statistical martingales & anti-overfitting gates | [Architecture](pics/family-e-architecture.html) | [Play flow](pics/family-e-flow.html) |
| **F · Meta-improvement** | Search operators, meta-agents & successor handoff | [Architecture](pics/family-f-architecture.html) | [Play flow](pics/family-f-flow.html) |

![Actual non-exclusive family counts](pics/project-charts.svg)

---

## 2. Visual Panorama: Growth Tree & Independent Coordinates

Explore the [living growth tree](https://hyfine.github.io/rsi-atlas/#panorama) (24 analytical reading routes generated directly from `data/atlas-methods.json`) and the [180° folding method fan](https://hyfine.github.io/rsi-atlas/#survey).

![RSI development tree · complete explanatory canopy](pics/rsi-growth-tree.svg)

![Independent survey coordinates](pics/rsi-survey-map-en.svg)

---

## 3. Frontier Pulse (2026-12-24) & Harness Deep Focus

### Latest verified papers & empirical reality checks

| First Public (`v1`) | Method / Work | Families | Core contribution |
|---|---|---|---|
| 2026-12-21 | **[CLS-RSI](https://arxiv.org/abs/2612.35114)** | C, D, E | Applies Complementary Learning Systems theory to frozen-model harness RSI via two update speeds: a fast wake stage admitting scoped skills only when paired failure/solved probes fix more than they break, and a slow sleep stage consolidating skills into the always-on core only if held-out losses stay within re-evaluation noise. |
| 2026-12-21 | **[TreeHarness](https://arxiv.org/abs/2612.34417)** | A, B, C, D | Decomposes long-horizon robot manipulation into Task/Subtask/Manipulation/Step verified search trees that attribute failures to their causal layer, serve as retrievable experience, and act as a causal data engine for fine-tuning World Action Models toward embodied RSI. |
| 2026-12-20 | **[RAS (Recursive Autonomous Science)](https://arxiv.org/abs/2612.33746)** | D, E, F | Closes a scientific harness self-improvement loop over noisy experimental campaigns: grades discovery and predictive learning separately, edits the weaker stage’s planning or modeling code, enforces an answer guard against memorization, and accepts edits only after independent confirmation runs verify the gain. |
| 2026-12-20 | **[RHE (Rubric-Guided Harness Evolution)](https://arxiv.org/abs/2612.33053)** | C, D, E | Introduces implementation-agnostic behavioral rubrics as an intermediate specification decoupling what an agent should do from concrete prompt/memory/tool/middleware realizations, paired with hierarchical provenance memory enabling cross-environment rubric transfer (SWE-bench Verified to AppWorld). |
| 2026-12-17 | **[Recurva](https://arxiv.org/abs/2612.29132)** | D, E, F | Algorithm-independent nested-loops RSI infrastructure separating method-visible feedback (X) from sealed held-out evaluation (Y) with hierarchical resource accounting, immutable snapshots and event logs; case studies expose when inner-loop harness updates generalize vs. overfit visible feedback. |
| 2026-12-16 | **[GigaBrain-R0](https://arxiv.org/abs/2612.26856)** | A, B | Two-stage online RL framework for precise robotic manipulation supporting Agent-in-the-Loop RSI: freezes the VLA prior and uses a fixed frontier supervisor for outcome grading, scene resets and exception handling while updating a lightweight actor-critic with real-time chunking. |
| 2026-12-15 | **[RSI-Index](https://arxiv.org/abs/2612.23623)** | E | Living, versioned evaluation index (v1.0.0: 104 long-horizon tasks from 13 benchmarks) powered by Novix-Infra with isolated container grading; 728 frontier runs reveal 30–50 pt benchmark specialization, budget-sensitive leadership shifts, and reference-answer leakage eliminated by isolation. |
| 2026-12-14 | **[DriveRSI](https://arxiv.org/abs/2612.22613)** | A, B, E | Unifies policy, world simulator and evaluator inside one Mixture-of-Transformers World Action Model for autonomous driving, iterating Failure Mining and joint policy-GRPO + evaluator post-training so internal imagination and evaluation co-evolve without inference-time video generation. |

### Deep focus: four ways to improve a harness — or its improver

- **[Harness²](https://arxiv.org/abs/2610.14224)** — Task-level recursion performs contrastive Propose–Probe–Compose over executable harness edits. Invariant and domain-specific candidates are executed on the current task; their behavioral contrasts guide selective composition. After the task, an improvement library retains the adopted executable harness and supported lessons. Subsequent tasks restart from the common execution harness but use the updated library to guide refinement. Model weights, stage instructions and decision rules remain fixed.
- **[Evo²](https://arxiv.org/abs/2610.13025)** — A shared-parameter policy acts as both Proposer and Reflector. Harness tree search produces autonomous edits, feedback-directed revisions and cross-branch strategy transfers. Evaluated modifications supply training experience for EvoTIDE: trajectory recovery through edit extraction and prefix continuation, an SFT warm start, then interleaved GRPO for both roles. Updated evolver weights guide subsequent search, while the task executor remains fixed.
- **[RRSI](https://arxiv.org/abs/2609.24972)** — RRSI leaves the harness edit space open while regularizing proposal and selection. It anneals the number of independent edits, conditions proposals on an evidence ledger and redirects stalled search toward untried components. A pre-evaluation critic screens leakage; admissibility combines a best-ever noise-adjusted floor, gain-dependent token-cost control, a separate within-noise-band rule and domain guards. Unproductive components become pruning targets.
- **[OO-Harness](https://arxiv.org/abs/2610.28380)** — OO-Harness evolves a hierarchy of executable harness classes on discovery tasks. An evolution agent clusters execution needs, selects a parent and creates subclasses through inheritance, overrides and new methods. Cluster-local evaluations determine acceptance and supply design/routing lessons. Deployment freezes the hierarchy and lessons. A router uses the task and observable base execution to choose one complete specialized class or reuse the base result; ancestor classes are not separately executed agents.

[Four-method focus guide & Mermaid flows (ZH)](docs/zh/10_Harness_Focus.md) · [All 213 institutions & update log (ZH)](docs/zh/11_Institutions_and_Updates.md) · [Latest-year frontier notes (ZH)](docs/zh/06_Latest_Year_Research.md)

---

## 4. Open-Source Engineering Ecosystem (166 Repos + 6 Pinned Deep Dives)

![Open-source engineering category breakdown](pics/engineering-ecosystem.svg)

- **Searchable Catalog**: [166 open-source repositories](https://hyfine.github.io/rsi-atlas/#implementations) across 10 engineering categories (2026-11-06 workbook baseline of 147 + 19 GitHub-API verified additions through 2026-12-24, plus 44 preserved exclusions).
- **Source-Pinned Deep Dives**: [GenericAgent](docs/repo_deepdive/cases/genericagent.md) · [GEPA](docs/repo_deepdive/cases/gepa.md) · [SoL-Pi](docs/repo_deepdive/cases/sol-pi.md) · [HyperAgents](docs/repo_deepdive/cases/hyperagents.md) · [RRSI](docs/repo_deepdive/cases/rrsi.md) · [OpenRSI](docs/repo_deepdive/cases/openrsi.md) — 72 pinned module mappings and [interactive execution walkthroughs](docs/repo_deepdive/implementation-atlas.html).

---

## 5. Autonomous Daily Update & Refactor Skill

This repository ships a reusable AI agent skill at [.github/skills/rsi-atlas-updater/SKILL.md](.github/skills/rsi-atlas-updater/SKILL.md) (schema & invariants: [schema-and-invariants.md](.github/skills/rsi-atlas-updater/references/schema-and-invariants.md)).

1. Open this repository in VS Code Copilot / Copilot CLI / Claude Code / Codex (or copy `.github/skills/rsi-atlas-updater` to `~/.copilot/skills/rsi-atlas-updater`).
2. Run with one prompt:

```text
Use the rsi-atlas-updater skill to search for the latest RSI papers and open-source repositories since the current cutoff, verify primary sources and affiliations, update the dataset and docs, audit for any needed refactoring, run the full build + browser + math validation suite, and commit + git push origin main.
```

- **Discovery & primary verification**: Queries arXiv and GitHub since `data/collection.json`'s `as_of` date, checking `v1` history, HTML/PDF author-affiliation blocks, and live repo structure.
- **Schema-safe updates & refactor audit**: Updates canonical JSON/docs without altering historical workbook rows or moving `v1` dates, and audits scripts/visuals for technical debt.
- **Zero-compromise verification & publish**: Runs `build-atlas.mjs`, `validate-delivery.mjs`, real-Chrome regressions (`scripts/*.test.mjs`), and GitHub Markdown math API checks, then commits and runs `git push origin main`.

Community submissions are also welcome via the [paper/repo submission issue template](.github/ISSUE_TEMPLATE/submit-paper-or-repo.yml).

---

## 6. Deep Reading Chapters & Offline Rebuild

| Topic | Chinese Technical Chapters & Primary Data |
|---|---|
| Panorama & algorithm templates | [Panorama](docs/zh/01_RSI_Technical_Panorama.md) · [Method map](docs/zh/03_Method_Map_and_Timeline.md) · [Algorithm handbook](docs/zh/04_Algorithm_Handbook.md) |
| Core thematic chapters | [Training & environments](docs/zh/chapters/02_Training_Environments_and_AI_Research.md) · [Memory, skills & harness](docs/zh/chapters/03_Agent_Skills_and_Harness.md) · [Meta-RSI, eval & safety](docs/zh/chapters/04_Meta_RSI_Evaluation_and_Safety.md) · [Surveys & industry](docs/zh/chapters/05_Surveys_Industry_and_Frontiers.md) |
| Landmark paper deep dives | [Anthropic WP 2026-04: RSI & Pace of AI Progress (ZH)](docs/zh/15_Anthropic_RSI_Economic_Model.md) · [11 Methodology Architecture & Flow Guides](docs/methodologies/README.md) · [Four Harness Focus](docs/zh/10_Harness_Focus.md) |
| Diagrams & licensed figures | [Six family architectures](docs/zh/08_Family_Architectures.md) · [Six CC BY 4.0 paper figures](docs/zh/09_Paper_Figures.md) · [Survey fulltext review](docs/zh/14_RSI_Survey_Fulltext_Update.md) |
| Data, catalog & governance | [Public JSON dataset](data/atlas-methods.json) · [Full catalog](catalog/index.md) · [Classics](catalog/classics.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [Citation](CITATION.cff) |

```sh
node scripts/build-atlas.mjs
node scripts/validate-delivery.mjs
npm --prefix scripts ci --ignore-scripts
node --test --test-concurrency=2 scripts/*.test.mjs
```

<details>
<summary><strong>Evidence discipline, snapshot boundaries & third-party notices</strong></summary>

- **Snapshot**: 2026-12-24 (116 curated records, 81 within 2025-12-24—2026-12-24, 115 with primary affiliation/publisher attribution, 166 engineering repos). Counts reflect curated evidence, **not replicated algorithms or capability rankings**.
- **Dates & unknowns**: Paper dates follow `v1` submission history; revisions never overwrite first-public nodes. Unresolved dates (e.g., Recursive Flint), missing affiliations (e.g., SELFWRITE v1), and access-challenged references stay explicitly marked rather than invented.
- **Offline & single-source**: Builds require Node.js 22+ and zero runtime npm dependencies or network calls; Chrome/Chromium enables real-browser checks; test-only Markdown/TeX tools validate all published formulas. Former external notebooks are archived locally outside Git ([consolidation protocol](docs/maintenance/CONSOLIDATION.md)).
- **Attribution**: Family diagrams are project-authored analytical views; [third-party notices](THIRD_PARTY_NOTICES.md) preserve Archify MIT terms and six CC BY 4.0 figure credits.

</details>
