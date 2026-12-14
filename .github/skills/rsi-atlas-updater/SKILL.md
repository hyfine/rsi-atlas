---
name: rsi-atlas-updater
description: Use when asked to perform routine/daily autonomous updates, paper/repo discovery, or holistic auditing and refactoring of the RSI Atlas repository (hyfine/rsi-atlas). Searches the web and GitHub for new recursive self-improvement (RSI) papers and runnable open-source repositories since the current snapshot cutoff, verifies primary sources/dates/affiliations/metrics, applies schema-safe updates, audits and refactors build/UI/test code, and verifies the full offline build, math rendering, and real-Chrome regression suite.
---

# RSI Atlas Autonomous Update & Refactor Skill

Keep **RSI Atlas** the single most rigorous, current, and engineering-clean public repository on Recursive Self-Improvement (RSI). Every update must preserve the project's strict evidence discipline, deterministic offline build, and zero-regression test suite.

Before editing any data file or script, read [references/schema-and-invariants.md](references/schema-and-invariants.md).

## When to Use

- Routine daily/weekly update of RSI Atlas with newly published RSI papers and open-source repositories.
- Holistic repository audit and refactoring to eliminate technical debt, hardcoded counts, stale artifacts, or UX issues.
- Responding to user prompts such as: "日常更新 rsi-atlas", "检索最新 RSI 论文和仓库并更新", "使用 rsi-atlas-updater skill", or "update and refactor RSI Atlas".

## Non-Negotiable Evidence & Engineering Guardrails

1. **Primary sources only — never fabricate**:
   - Every paper's `date` (`first_public_date`) MUST be verified from its arXiv `v1` UTC submission history (or primary publisher page). Never move an existing paper's `v1` node when a revision (`v2`/`v3`) arrives; record revisions in `latest_version` and `version_date`.
   - Every institutional attribution MUST come from the cited paper version's actual HTML/PDF author-affiliation block (`author_affiliation`) or official release publisher (`publisher`). Never infer institutions from email domains, author memory, model vendors, or funding chairs. If page 1 lists no affiliation, explicitly set `affiliation_status: "unverified"` with an `unresolved_reason`.
   - Every newly added GitHub repository MUST be verified live via `gh api repos/<owner>/<repo>` and `gh api repos/<owner>/<repo>/contents` to confirm real runnable code (not 404, not pure awesome lists or empty shells).
2. **Preserve historical provenance verbatim**:
   - Never delete or overwrite any of the 35 `source_overview_ids`, the 147 original `2026-11-06` workbook rows (`evidence: "workbook_summary_not_new_source_audit"`), or the 44 retained workbook exclusion entries.
   - Label newly added papers with `selection_role: "autonomous_update"` and newly added repos with `evidence: "curated_web_update_not_full_source_audit"`.
3. **Offline purity & zero leaks**:
   - `node scripts/build-atlas.mjs` MUST make zero network requests and require zero npm runtime dependencies.
   - Never force-add `.local/`, PDFs, spreadsheets, symlinks, credentials, or personal `/Users/<name>/` paths.
   - Every new tracked file outside `docs/`, `catalog/`, `licenses/`, `pics/`, and `.github/` must be explicitly allowlisted in both `.gitignore` and `scripts/validate-delivery.mjs` (`publicationFiles()`).

---

## End-to-End Workflow

### Phase 1: Baseline Audit & Cutoff Inspection

1. Confirm working directory is the `rsi-atlas` repository root and inspect `git status` and `git log -n 5 --oneline`.
2. Read `data/collection.json` to get the current `as_of` cutoff date and `recent_window_start`.
3. Load existing IDs from `data/atlas-methods.json` and `data/engineering-projects.json` (both `projects` and `excluded`) so discovery never duplicates existing entries.
4. Run a quick baseline check if starting from an unfamiliar state:
   ```sh
   node scripts/build-atlas.mjs && node scripts/validate-delivery.mjs
   ```

### Phase 2: Web & GitHub Discovery (Since `as_of`)

Run focused multi-channel searches covering `as_of` through today (plus notable high-impact omissions from the prior 30 days):

1. **Paper discovery** (web search + arXiv):
   - Search queries covering:
     - `"recursive self-improvement" site:arxiv.org <month> <year>`
     - `"self-improving agent" OR "self-evolving agent" OR "agent harness" site:arxiv.org <month> <year>`
     - `"meta-improvement" OR "weight-harness" OR "self-editing" OR "autoresearch" site:arxiv.org <month> <year>`
   - Prioritize genuine RSI contributions across families **A–F**: weight/parameter self-editing, task/world co-evolution, memory/skill evolution, harness/workflow optimization, RSI evaluation/meta-analysis/safety, and meta-improver recursion. Include negative results and critical evaluations (they strengthen the atlas!).
2. **Open-source repository discovery** (GitHub CLI + web search):
   ```sh
   gh search repos "recursive self-improvement" --sort=stars --limit=25 --json fullName,stargazersCount,forksCount,description,license,pushedAt,createdAt,language,url
   gh search repos "recursive self-improvement" --sort=updated --limit=20 --json fullName,stargazersCount,forksCount,description,license,pushedAt,createdAt,language,url
   gh search repos "self-improving agent" --created=">=$CUTOFF_MINUS_60D" --sort=stars --limit=20 --json fullName,stargazersCount,forksCount,description,license,pushedAt,createdAt,language,url
   ```
   - Also check official repositories linked inside every newly discovered paper's abstract/HTML.
   - **Inclusion bar for curated engineering additions**:
     - Directly implements an RSI / self-improvement loop, harness optimizer, self-modifying agent, or RSI evaluation/safety environment.
     - Contains real executable source code (exclude pure paper lists, demo-only shells, or 404 links).
     - Star ≥ 50, OR verified official repository of an included frontier research paper with runnable code.

### Phase 3: Primary-Source Verification

For **every** candidate paper before adding:
1. Fetch `https://arxiv.org/abs/<id>` to verify exact title, author list, `v1` UTC submission date (`date` / `first_public_date`), latest version (`latest_version`), revision date (`version_date`), and abstract.
2. Fetch `https://arxiv.org/html/<id><latest_version>` (or inspect PDF page 1 via `PDFKit`/text extractor in `/tmp`, deleting `/tmp/*.pdf` immediately) to verify exact institutional affiliation strings.
3. Check `data/institutions.json` for existing institution IDs/aliases before creating a new institution entry to prevent duplicates.
4. Draft honest, concise bilingual summaries (`mechanism` in Chinese, `en.summary` in English), explicit `limitations[]` (including frozen boundaries and verification scope), and an honest `reading_scope`.

For **every** candidate repository before adding:
1. Verify via `gh api repos/<owner>/<repo>` (`stargazers_count`, `forks_count`, `language`, `license`, `pushed_at`, `description`), `gh api repos/<owner>/<repo>/contents` (confirm real code modules), commit count, and README head.
2. Map to one primary category (`c01`–`c10`), write bilingual summaries (`summary_en` ≥ 15 words, `summary_zh`), `target_zh`, `mechanism_zh`, `implementation_zh`, `attribution_zh`, `stack_zh`, `reference_zh`, and explicit `caveat_zh`.

### Phase 4: Schema-Safe Data & Documentation Updates

Update only the canonical source files (never hand-edit generated HTML/SVG/CSV/README):

1. `data/collection.json`: Advance `as_of` to today (`YYYY-MM-DD`) and `recent_window_start` to 1 year earlier (`YYYY-MM-DD`).
2. `data/research-updates.json`: Update `checked_on` and append verified paper objects with `selection_role: "autonomous_update"` (and optional `growth_route` in `A1..F4`). Also update `latest_version`/`version_date` on existing papers if a significant new revision was verified—without changing `date`!
3. `data/institutions.json`: Update `checked_on`, add new unique institutions (sorted by `id`), add `assignments[]` with exact `source_url` & `evidence`, and add one `attribution_reviews[]` entry per new paper.
4. `data/primary-verification.json`: Update `checked_on`, `window_start`, `cutoff`, `latest_verified_first_submission`, prepend new verified paper entries, and append a dated `search_notes` line.
5. `data/engineering-projects.json`: Append verified repos with `evidence: "curated_web_update_not_full_source_audit"` and `source: { sheet: "curated-update-YYYY-MM-DD", row: <n>, collected_on: "YYYY-MM-DD", verified_via: "github_api" }`; update `source.updated_on` and `source.curated_additions`.
6. `docs/zh/06_Latest_Year_Research.md`: Add/refresh the latest update wave table and synthesis trends at the top while keeping historical baseline tables intact.
7. `CHANGELOG.md` and `CITATION.cff`: Record the dated update summary in `CHANGELOG.md` and bump `date-released` in `CITATION.cff`.

### Phase 5: Holistic Repository Audit & Refactoring

Before rebuilding, inspect the repository holistically and fix any concrete defects or structural friction:

- **Hardcoded counts / dates**: Check `scripts/*.mjs`, `scripts/*.js`, and `scripts/*.test.mjs` for stale magic numbers or frozen snapshots.
- **Dead code / template drift**: Check build scripts (`build-atlas.mjs`, `build-research-docs.mjs`, `build-development-visuals.mjs`, `build-engineering-guide.mjs`, `build-project-presentation.mjs`) for unreachable branches, fragile string replacements, or duplicate logic.
- **Growth tree & SVG health**: Verify that all routes stay legible and collision-free as the method count grows, and that every generated SVG is valid standalone XML (all `&` escaped as `&amp;`).
- **GitHub Markdown math compliance**: Any newly added or edited formulas in `docs/**/*.md` must obey GitHub math rules (no `\operatorname`, no literal `<` — use `\lt`, prefer fenced `math` blocks or `` $`...`$ `` inline delimiters).
- **Keep refactors surgical and verified**: Never break offline portability, CI invariants, or existing URLs/anchors.

### Phase 6: Deterministic Build & Full Verification Suite

Run the complete verification pipeline (exact parity with `.github/workflows/validate.yml`):

```sh
node scripts/build-atlas.mjs
node scripts/validate-delivery.mjs
npm --prefix scripts ci --ignore-scripts
node --test --test-concurrency=2 scripts/*.test.mjs
```

When authenticated with `gh`, also run the live GitHub Markdown math check:

```sh
RSI_GITHUB_MATH_CHECK=1 node --test scripts/math.test.mjs
```

Finally, verify deterministic idempotency (re-running the build produces zero diff in generated artifacts):

```sh
node scripts/build-atlas.mjs && node scripts/validate-delivery.mjs
git status -s
```

If any test fails, diagnose and fix the root cause—never weaken assertions to hide a real regression. Clean up any temporary files outside `.delivery-check/` before finishing.

### Phase 7: Commit, Push & Handoff

Once all build, delivery, math, and browser checks pass and `git status` confirms only intended public files changed (never `.local/` or temporary artifacts):

1. Verify the configured remote (`git remote -v`) and active branch (`main`) match the intended `hyfine/rsi-atlas` repository identity without altering credentials.
2. Stage all verified changes (`git add -A`), create a concise, descriptive commit summarizing the snapshot date, added paper/repo counts, and key refactors, and push directly to the remote:
   ```sh
   git add -A
   git commit -m "Update RSI Atlas to YYYY-MM-DD (+N papers, +M repos)"
   git push origin main
   ```
3. Confirm `git status` is clean and the pushed commit SHA is live on `origin/main` (optionally verify GitHub Actions status via `gh run list --limit 3`).
4. Report clearly to the user:
   - Updated snapshot cutoff and record counts (papers, recent window, institutions, engineering repos).
   - Concise table of newly added papers (with v1 dates & verification scope) and repos (with live stars & category).
   - Any refactors or bug fixes applied.
   - Exact validation commands run and their results (including browser tests and GitHub math check).
   - Pushed commit SHA and remote branch (`origin/main`).
