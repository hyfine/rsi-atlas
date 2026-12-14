import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const xml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]));
const familyNames={A:'Models & training',B:'Data & environments',C:'Memory & skills',D:'Harness & workflows',E:'Evaluation',F:'Meta-improvement'};

function surveyMap(language){
  const zh=language==='zh',choose=(en,cn)=>zh?cn:en;
  const objects=[
    ['A','Models / training','模型与训练','Parameters / adapters','参数与 adapter','Training recipes','训练配方'],
    ['B','Data / environments','任务与环境','Tasks and curricula','任务池与课程','Environment generators','环境生成器'],
    ['C','Memory / skills','记忆与技能','Experience / procedures','经验与过程记忆','Retrievable tools','可检索程序工具'],
    ['D','Harness / workflows','Harness 与工作流','Runtime and routing','运行时与路由','Editable control code','可编辑控制代码'],
    ['E','Evaluation','评价机制','Judges / tests / rubrics','裁判、测试与标准','Calibration protocols','校准与验证协议'],
    ['F','Meta-improvement','改进器与元过程','Search / operators','搜索策略与算子','Successor handoff','改进机制后继交接'],
  ];
  const axes=[
    ['Responsibility','改进责任','Who defines, proposes, tests, selects and installs the update?','谁定义目标、提出方案、验证、选择和安装更新？','Human, mixed and system ownership are separate from update targets.','人类、混合与系统所有权，不由 A–F 标签决定。'],
    ['Feedback regime','反馈制度','Where does feedback come from, and what information is visible?','反馈来自哪里？改进器看到了哪些外部或特权信息？','Answers, execution, self-judgment and final-only audits differ.','答案、执行真值、自判断和只在终点评价，是不同信息协议。'],
    ['Inheritance','继承与递归','Does a successor actually read, activate and execute the retained change?','后继者是否真正读取、激活并执行保留的改变？','Artifact retention, structural recursion and effective recursion are distinct.','资产保留、结构性递归与有效递归不能互相充当证据。'],
    ['Evidence / cost','证据与完整成本','Does improvement survive matched budgets, held-out tasks and negative controls?','同预算、留出任务、负对照下，收益是否仍然成立？','Task gains, future improvement efficiency and lifecycle cost must be separated.','任务增益、后继改进效率与全生命周期成本需要分别报告。'],
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 820" role="img" aria-labelledby="survey-title-${language}"><title id="survey-title-${language}">${choose('RSI survey coordinates: object families are not autonomy levels','RSI 综述坐标：对象家族不是自治等级')}</title><rect width="1200" height="820" rx="24" fill="#0b1727"/><g font-family="system-ui,sans-serif"><text x="600" y="45" text-anchor="middle" fill="#edf5ff" font-size="27" font-weight="700">${choose('A survey is more than a taxonomy.','综述不只是一套分类。')}</text><text x="600" y="79" text-anchor="middle" fill="#b7cbdc" font-size="15">${choose('Read each method along independent coordinates; never convert family labels into intelligence or autonomy ranks.','沿多个独立坐标阅读每个方法，不把家族标签换算成智力或自治排名。')}</text><text x="30" y="123" fill="#76ddce" font-size="16">${choose('1 · WHAT CHANGES?','1 · 究竟改变什么？')}</text>${objects.map(([code,en,cn,line1,cn1,line2,cn2],i)=>{const x=25+i*195;return `<g><rect x="${x}" y="142" width="175" height="155" rx="14" fill="#142940" stroke="#43647f"/><text x="${x+17}" y="174" fill="#76ddce" font-size="25" font-weight="700">${code}</text><text x="${x+87}" y="205" text-anchor="middle" fill="#edf5ff" font-size="${zh?18:15}">${xml(choose(en,cn))}</text><text x="${x+87}" y="241" text-anchor="middle" fill="#b7cbdc" font-size="13">${xml(choose(line1,cn1))}</text><text x="${x+87}" y="264" text-anchor="middle" fill="#b7cbdc" font-size="13">${xml(choose(line2,cn2))}</text></g>`;}).join('')}${axes.map(([en,cn,q,cnq,note,cnnote],i)=>{const y=327+i*95;return `<g><rect x="25" y="${y}" width="1150" height="80" rx="13" fill="${i%2?'#13283c':'#102238'}" stroke="#35516c"/><text x="46" y="${y+45}" fill="#76ddce" font-size="20" font-weight="650">${xml((i+2)+' · '+choose(en,cn))}</text><path d="M335 ${y+16}V${y+64}" stroke="#43647f"/><text x="355" y="${y+31}" fill="#edf5ff" font-size="15">${xml(choose(q,cnq))}</text><text x="355" y="${y+58}" fill="#b7cbdc" font-size="14">${xml(choose(note,cnnote))}</text></g>`;}).join('')}<text x="600" y="756" text-anchor="middle" fill="#b7cbdc" font-size="14">${choose('AI4AI · Genuine RSI · Self-Developing Agents — complementary questions, not equivalent classifications.','AI4AI · Genuine RSI · Self-Developing Agents：问题互补，不是同义分类。')}</text><text x="600" y="790" text-anchor="middle" fill="#8ea6bb" font-size="13">${choose('Original analytical map · no performance ranking · primary-source scope and limitations remain explicit.','本图为原创分析坐标，不是性能排名；原文版本、证据范围与限制仍需逐项核对。')}</text></g></svg>\n`;
}

function buildEnglishReadme(atlas,recent,attributed,focus){
  const eng=atlas.engineering_projects;
  const curatedEng=eng.source.curated_additions??0;
  const engProvenance=curatedEng
    ?`${eng.source.collected_on} workbook snapshot (${eng.source.included_rows}) + ${eng.source.updated_on} GitHub API curated additions (${curatedEng})`
    :`${eng.source.collected_on} workbook snapshot (${eng.source.included_rows})`;
  return `<p align="center"><a href="README.md"><strong>English</strong></a> · <a href="README.zh-CN.md">简体中文 →</a></p>

<a href="https://hyfine.github.io/rsi-atlas/"><img src="pics/project-hero.svg" alt="RSI Atlas — source-grounded recursive self-improvement research map"></a>

# RSI Atlas

**One source of truth for recursive self-improvement: mechanisms, institutions, timelines and inspectable implementations.**

[Explore the live atlas](https://hyfine.github.io/rsi-atlas/) · [Family timeline](https://hyfine.github.io/rsi-atlas/#timeline) · [Institutions](https://hyfine.github.io/rsi-atlas/#institutions) · [Engineering catalog](https://hyfine.github.io/rsi-atlas/#implementations) · [Changelog](CHANGELOG.md) · [中文切换](README.zh-CN.md)

## Start with a real research synthesis

[Read the cross-survey synthesis · Chinese](docs/zh/12_RSI_Research_Synthesis.md) · [Explore the survey portal](https://hyfine.github.io/rsi-atlas/#survey)

A problem-driven synthesis of AI4AI, Genuine RSI and Self-Developing Agents: definitions, ten algorithm templates, 29 comparative methods, feedback assumptions, frozen layers, negative results, lifecycle cost and open research questions. The A–F object families are not autonomy rankings.

![Independent survey coordinates](pics/rsi-survey-map-en.svg)

## See the whole field grow

[Grow the RSI development tree](https://hyfine.github.io/rsi-atlas/#panorama) · [Unfold the method-family fan](https://hyfine.github.io/rsi-atlas/#survey) · [Survey fulltext review](docs/zh/14_RSI_Survey_Fulltext_Update.md)

Pan, zoom and replay an organic tree of theoretical roots, family routes and dated method leaves generated directly from the public dataset. The horizontal timeline distinguishes first-public evidence from its explicitly compressed early-history segment. The six-sector fan opens to 180° and compares classics with recent methods. Branches express analytical membership, not verified technical ancestry; animation is explanatory, not experimental traffic.

![RSI development tree · complete explanatory canopy](pics/rsi-growth-tree.svg)

## Start with the questions that matter

What changes? What persists? Does the successor actually participate in the next improvement? Who independently checks the result?

The site opens in **English**, with a visible **中文 / English** switch. Browse chronological, **family-lane** and **institution-lane** timelines; choose an inclusive start/end interval, a last-12-month window, a family, an institution and an organization type. Revisions never move a paper's first-submission node. Missing affiliations and ambiguous release dates stay visible.

| Public snapshot | Coverage |
|---|---:|
| Curated research and related release records | ${atlas.methods.length} |
| Records dated within ${atlas.window_start}—${atlas.cutoff} | ${recent} |
| Records with primary affiliation/publisher attribution | ${attributed} |
| Searchable open-source engineering entries | ${eng.projects.length} |
| Operational improvement families | 6 |
| Playable mechanism scenarios | ${atlas.dynamics.scenes.length} |
| Source-pinned open implementation case studies | 6 |
| Snapshot cutoff | ${atlas.cutoff} |

These are evidence and collection counts, **not counts of replicated algorithms**. Institutions reflect the cited author block or release publisher, not ownership, endorsement, current employment or capability rankings. Assignment is non-exclusive; unverified records remain labelled.

## Focus: four ways to improve a harness — or its improver

${focus.map(record=>`- **[${record.method}](${record.primary_url})** — ${record.en?.summary??record.title}`).join('\n')}

[Detailed focus review, flow diagrams and evidence limits](docs/zh/10_Harness_Focus.md) · [All updates and institutional sources](docs/zh/11_Institutions_and_Updates.md) · [Latest-year frontier notes](docs/zh/06_Latest_Year_Research.md)

Evo² here is **weight–harness co-evolution of an evolver**, not the genomic Evo 2 model and not CoEvo-RSI. New code availability is not assumed where no official implementation was verified.

## Explore the landscape

![Actual non-exclusive family counts](pics/project-charts.svg)

| Improvement object | Category architecture | Representative flow |
|---|---|---|
${Object.keys(familyNames).map(id=>`| ${id}. ${familyNames[id]} | [Open architecture](pics/family-${id.toLowerCase()}-architecture.html) | [Play flow](pics/family-${id.toLowerCase()}-flow.html) |`).join('\n')}

Family diagrams are **project-authored conceptual architectures**, not universal algorithms or copied paper figures. [Six family explanations](docs/zh/08_Family_Architectures.md) and [six explicitly licensed paper figures/details](docs/zh/09_Paper_Figures.md) are kept separate.

## Open-source engineering navigation

[Explore ${eng.projects.length} engineering projects](https://hyfine.github.io/rsi-atlas/#implementations) · [Full comparison guide](docs/zh/13_Open_Source_Engineering.md)

${eng.categories.length} purpose categories, ${eng.excluded.length} retained workbook exclusion decisions, bilingual summaries and search/filter controls (${engProvenance}). Counts, popularity and completeness claims are separated from the six source-pinned reviews and are not full source audits or replications.

## From papers to code

[Six implementation deep dives](docs/repo_deepdive/README.md) · [Interactive source walkthroughs](docs/repo_deepdive/implementation-atlas.html)

GenericAgent · GEPA · SoL-Pi · HyperAgents · RRSI · OpenRSI. Fixed commits, 72 module mappings, architecture and branching workflows, setup requirements, limitations and practical comparisons. Source-available/non-commercial licenses are distinguished from permissive open source. These reviews did not execute paid research experiments.

## Autonomous daily update & refactor skill

This repository ships a reusable AI agent skill at [.github/skills/rsi-atlas-updater/SKILL.md](.github/skills/rsi-atlas-updater/SKILL.md) (with schema & invariant references in [.github/skills/rsi-atlas-updater/references/schema-and-invariants.md](.github/skills/rsi-atlas-updater/references/schema-and-invariants.md)) so any AI coding agent can autonomously keep RSI Atlas current and architecturally clean.

**How to use it (VS Code Copilot / Copilot CLI / Claude Code / Codex):**

1. Open this repository in your AI coding assistant (or copy \`.github/skills/rsi-atlas-updater\` to \`~/.copilot/skills/rsi-atlas-updater\` for global availability).
2. Trigger the skill with a direct prompt:

\`\`\`text
Use the rsi-atlas-updater skill to search for the latest RSI papers and open-source repositories since the current cutoff, verify primary sources and affiliations, update the dataset and docs, audit for any needed refactoring, and run the full build + browser + math validation suite.
\`\`\`

**What the skill automates with strict guardrails:**

- **Discovery & primary verification**: Searches arXiv and GitHub since \`data/collection.json\`'s \`as_of\` date, verifies \`v1\` submission history, latest revision, HTML/PDF author-affiliation blocks, and live GitHub repository metadata (rejecting 404 links, pure lists, and unverified claims).
- **Schema-safe incremental updates**: Updates \`data/collection.json\`, \`data/research-updates.json\`, \`data/institutions.json\`, \`data/primary-verification.json\`, \`data/engineering-projects.json\`, \`docs/zh/06_Latest_Year_Research.md\`, and \`CHANGELOG.md\` without altering historical workbook rows or moving existing \`v1\` dates.
- **Holistic refactor audit**: Checks for hardcoded counts, dead code, stale generated assets, broken offline guarantees, or UX/accessibility regressions.
- **Zero-compromise verification & publish**: Runs \`build-atlas.mjs\`, \`validate-delivery.mjs\`, the full real-Chrome regression suite (\`scripts/*.test.mjs\`), GitHub Markdown math API checks, and idempotency checks, then commits and runs \`git push origin main\`.

Community submissions are also welcome via the [paper/repo submission issue template](.github/ISSUE_TEMPLATE/submit-paper-or-repo.yml).

## Read deeper

The interface and summaries are bilingual; the comprehensive technical chapters remain in Chinese and link to original papers.

| Topic | Guide |
|---|---|
| Landscape and chronology | [Panorama](docs/zh/01_RSI_Technical_Panorama.md) · [Method map](docs/zh/03_Method_Map_and_Timeline.md) |
| Theory, mechanisms and implementation choices | [Algorithm handbook](docs/zh/04_Algorithm_Handbook.md) |
| Training and task/environment evolution | [Training and environments](docs/zh/chapters/02_Training_Environments_and_AI_Research.md) |
| Memory, skills and harnesses | [Agent systems](docs/zh/chapters/03_Agent_Skills_and_Harness.md) |
| Meta-improvement, evaluation and safety | [Evidence and evaluation](docs/zh/chapters/04_Meta_RSI_Evaluation_and_Safety.md) |
| Industry and surveys | [Sources and frontiers](docs/zh/chapters/05_Surveys_Industry_and_Frontiers.md) |
| Original source inventory | [Full catalog](catalog/index.md) · [Classic reading list](catalog/classics.md) |
| Maintenance, citation and history | [Contributing](CONTRIBUTING.md) · [Consolidation](docs/maintenance/CONSOLIDATION.md) · [Changelog](CHANGELOG.md) · [Citation](CITATION.cff) |

## Rebuild locally — no runtime dependencies

\`\`\`sh
node scripts/build-atlas.mjs
node scripts/validate-delivery.mjs
npm --prefix scripts ci --ignore-scripts
node --test --test-concurrency=2 scripts/*.test.mjs
\`\`\`

Node.js 22+; Chrome/Chromium enables real-browser checks. Builds use local source data: no CDN, telemetry, translation requests, model calls or paper downloads. The standalone HTML views can be opened offline. Skipped browser checks are never called a visual pass.

**Only this repository is maintained.** Former external notebooks were moved into a verified, local-only immutable archive; richer public prose was integrated here. Raw PDFs, private engineering cases, original logs and old acquisition tools remain ignored under local storage and are not published. See [the consolidation protocol](docs/maintenance/CONSOLIDATION.md).

## Evidence, reuse and limits

- First submissions, revisions, corporate display dates and collection dates are distinct. The official Flint page has an explicitly retained date conflict; a supplied OpenReview reference and WeChat article remain access-challenged rather than substituted or invented.
- Better output, persistent adaptation, recursive reuse and a more effective improver are different claims. An upward score curve is not proof of open-ended acceleration.
- [Third-party notices](THIRD_PARTY_NOTICES.md) preserve runtime/icon terms and six CC BY 4.0 figure attributions. Paper links do not grant redistribution rights.
- All method-level reading scopes, source URLs and caveats are inspectable in [the public dataset](data/atlas-methods.json).

The offline build has no package dependencies; test-only Markdown/TeX tools validate all published formulas.
`;
}

function buildChineseReadme(atlas,recent,attributed,focus){
  const eng=atlas.engineering_projects;
  const curatedEng=eng.source.curated_additions??0;
  const engProvenance=curatedEng
    ?`${eng.source.collected_on} 工作簿快照（${eng.source.included_rows} 条）+ ${eng.source.updated_on} GitHub API 增量核验（${curatedEng} 条）`
    :`${eng.source.collected_on} 工作簿快照（${eng.source.included_rows} 条）`;
  return `<p align="center"><a href="README.md">English ←</a> · <strong>简体中文</strong></p>

<a href="https://hyfine.github.io/rsi-atlas/"><img src="pics/project-hero.svg" alt="RSI Atlas：有来源、可检验的递归自我改进研究图谱"></a>

# RSI Atlas：只维护一份权威内容

**从更好的答案，到持久能力，再到更会改进的改进器。**

[在线图谱](https://hyfine.github.io/rsi-atlas/) · [family 时间轴](https://hyfine.github.io/rsi-atlas/#timeline) · [机构时间轴](https://hyfine.github.io/rsi-atlas/#institutions) · [工程导航](https://hyfine.github.io/rsi-atlas/#implementations) · [更新日志](CHANGELOG.md) · [English](README.md)

首页默认英文，可在旁边切换中文。时间轴支持日期起止、近12个月、算法家族、机构与类型筛选，以及年代/family/机构三种布局。首发、修订、公司网页显示日期分开；未知归属与日期冲突不被隐藏。

## 先读研究综合，再按论文深入

[跨三份材料的 RSI 技术综述](docs/zh/12_RSI_Research_Synthesis.md) · [综述交互入口](https://hyfine.github.io/rsi-atlas/#survey)

系统比较更新对象、责任、反馈和继承，包含十类算法模板、二十九项方法矩阵、负结果、完整成本、评价协议和开放问题；不是把论文列表改名为综述。

![相互独立的综述坐标](pics/rsi-survey-map-zh.svg)

## 从根系到枝叶，看清研究全貌

[RSI 发展树：拖拽、缩放与重放](https://hyfine.github.io/rsi-atlas/#panorama) · [六家族动态折扇](https://hyfine.github.io/rsi-atlas/#survey) · [综述全文复核](docs/zh/14_RSI_Survey_Fulltext_Update.md)

理论根系、家族分流、算法叶片由公开数据集自动生成并沿首次公开时间展开；横向时间线保留首发口径，并明确标注压缩展示的早期历史段。折扇逐片打开到 180°，经典与近期方法并列。树枝表达分析性归类，不冒充已核验的技术继承；动画是解读，不是实测研究流量。

![RSI 发展树 · 完整机制示意](pics/rsi-growth-tree-zh.svg)

## 当前覆盖

截至 **${atlas.cutoff}**，${atlas.methods.length} 条精选研究与相关发布，${recent} 条日期位于 ${atlas.window_start}—${atlas.cutoff}，${attributed} 条具备一手机构/发布者依据，收录 ${eng.projects.length} 个可筛选开源工程。分类不互斥，也不表示算法已复现或机构能力排名。

## 重点方法

${focus.map(record=>`- **[${record.method}](${record.primary_url})**：${record.mechanism}`).join('\n')}

[四篇重点方法详解与流程](docs/zh/10_Harness_Focus.md) · [机构分类与全部增补来源](docs/zh/11_Institutions_and_Updates.md) · [近一年研究前沿](docs/zh/06_Latest_Year_Research.md)。Evo² 是改进器权重—Harness 共演化，不是基因组 Evo 2，也不等同于 CoEvo-RSI。

![真实的非互斥家族计数](pics/project-charts.svg)

## 开源工程导航

[${eng.projects.length} 个工程的可筛选入口](https://hyfine.github.io/rsi-atlas/#implementations) · [完整对照指南](docs/zh/13_Open_Source_Engineering.md)

保留 ${eng.categories.length} 类目的与 ${eng.excluded.length} 个工作簿排除候选，提供双语卡片、检索与筛选（${engProvenance}）。工程导航与六个固定源码深读分别呈现，不把数量、Star 或完整度主张当作新源码审计或复现。

## AI 自动日常更新与重构 Skill

本仓库内置了可复用的 AI Agent Skill：[.github/skills/rsi-atlas-updater/SKILL.md](.github/skills/rsi-atlas-updater/SKILL.md)（数据结构与校验不变量参考见 [.github/skills/rsi-atlas-updater/references/schema-and-invariants.md](.github/skills/rsi-atlas-updater/references/schema-and-invariants.md)），让 AI 编码助手能够定期自行检索最新论文与开源仓库、核验一手证据并审计重构仓库。

**如何使用（VS Code Copilot / Copilot CLI / Claude Code / Codex）：**

1. 在 AI 编程助手中打开本仓库（如希望在任意目录全局调用，可将 \`.github/skills/rsi-atlas-updater\` 复制到 \`~/.copilot/skills/rsi-atlas-updater\`）。
2. 直接发送以下提示词触发 Skill：

\`\`\`text
使用 rsi-atlas-updater skill 对本仓库执行日常自动更新与全局审视：全网检索当前截点之后的最新 RSI 论文和高质量开源仓库，逐条核验 arXiv 首发日/机构块与 GitHub 一手元数据，更新数据与文档，按需优化重构脚本和页面，并完整运行构建、公式和真实浏览器回归测试。
\`\`\`

**Skill 自动执行的闭环与硬性护栏：**

- **全网检索与一手核验**：基于 \`data/collection.json\` 的 \`as_of\` 截点增量检索 arXiv 与 GitHub，逐条核验 v1 首发时间、修订版本、HTML/PDF 首页机构块和仓库真实代码结构（自动剔除 404 链接、纯论文清单及未核验归属）。
- **Schema 安全更新**：按规范增量更新 \`data/collection.json\`、\`data/research-updates.json\`、\`data/institutions.json\`、\`data/primary-verification.json\`、\`data/engineering-projects.json\`、\`docs/zh/06_Latest_Year_Research.md\` 和 \`CHANGELOG.md\`，不篡改既有工作簿行或历史论文 v1 日期。
- **全局审视与重构**：检查硬编码数量、死代码、模板冗余、离线构建纯度、SVG XML 合法性与交互体验。
- **全量验证与自动推送**：执行离线重建、交付物校验、真实 Chrome 浏览器回归测试、GitHub Markdown 公式 API 校验及幂等性检查，全部通过后自动完成 \`git commit\` 与 \`git push origin main\`。

也欢迎社区通过 [论文/仓库提交 Issue 模板](.github/ISSUE_TEMPLATE/submit-paper-or-repo.yml) 推荐新成果。

## 阅读入口

- [技术全景](docs/zh/01_RSI_Technical_Panorama.md)与[算法手册](docs/zh/04_Algorithm_Handbook.md)。
- [六家族整体架构](docs/zh/08_Family_Architectures.md)与[原论文图、版本和许可](docs/zh/09_Paper_Figures.md)。
- [训练与环境](docs/zh/chapters/02_Training_Environments_and_AI_Research.md)、[Agent技能与Harness](docs/zh/chapters/03_Agent_Skills_and_Harness.md)、[Meta-RSI与评测](docs/zh/chapters/04_Meta_RSI_Evaluation_and_Safety.md)、[产业与综述](docs/zh/chapters/05_Surveys_Industry_and_Frontiers.md)。
- [六个公开实现的源码深读](docs/repo_deepdive/README.md)与[动态源码路径](docs/repo_deepdive/implementation-atlas.html)。
- [方法数据](data/atlas-methods.json)、[全量目录](catalog/index.md)、[维护规则](CONTRIBUTING.md)、[更新日志](CHANGELOG.md)、[引用信息](CITATION.cff)。

## 一处维护，一套构建

\`\`\`sh
node scripts/build-atlas.mjs
node scripts/validate-delivery.mjs
npm --prefix scripts ci --ignore-scripts
node --test --test-concurrency=2 scripts/*.test.mjs
\`\`\`

只维护当前仓库，不再同步外部笔记目录。旧笔记完整移动到本地忽略的不可变归档，公开正文已经融合；PDF、内部工程案例、原始日志和旧采集工具不进入公开 Git。[迁移与验证说明](docs/maintenance/CONSOLIDATION.md)。

微信正文及指定OpenReview来源访问验证受限，未绕过或替换引用。Flint显示日期/站点发布注释存在口径差异，已明确标记。架构动画是机制示意，作者结果不是本项目复现；[第三方署名与复用许可](THIRD_PARTY_NOTICES.md)单列。

离线构建不依赖 npm 包；测试专用的 Markdown/TeX 工具逐条解析并渲染公开公式。
`;
}

export function buildProjectPresentation(atlas){
  for(const language of ['en','zh'])fs.writeFileSync(path.join(root,`pics/rsi-survey-map-${language}.svg`),surveyMap(language));
  const recent=atlas.methods.filter(record=>record.in_recent_window).length;
  const attributed=atlas.methods.filter(record=>record.institution_ids.length).length;
  const familyCounts=Object.keys(familyNames).map(id=>({id,label:familyNames[id],count:atlas.methods.filter(record=>record.families.includes(id)).length}));
  const max=Math.max(...familyCounts.map(row=>row.count));
  const hero=`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="490" viewBox="0 0 1440 490" role="img" aria-labelledby="title desc"><title id="title">RSI Atlas — beyond a better answer, a better improver</title><desc id="desc">Bilingual source-grounded research map, ${atlas.methods.length} curated records, six families and institution-aware timelines. Conceptual motion is not an experiment.</desc><defs><linearGradient id="background" x2="1" y2="1"><stop stop-color="#08111f"/><stop offset="1" stop-color="#123335"/></linearGradient><radialGradient id="glow"><stop stop-color="#58d8c1" stop-opacity=".19"/><stop offset="1" stop-color="#58d8c1" stop-opacity="0"/></radialGradient><pattern id="grid" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M38 0H0V38" fill="none" stroke="#8ac4cc" stroke-opacity=".07"/></pattern></defs><style>@keyframes orbit{to{stroke-dashoffset:-96}}@keyframes pulse{50%{opacity:.55}}.orbit{animation:orbit 12s linear infinite}.pulse{animation:pulse 4s ease-in-out infinite}@media(prefers-reduced-motion:reduce){.orbit,.pulse{animation:none}}</style><rect width="1440" height="490" rx="26" fill="url(#background)"/><rect width="1440" height="490" rx="26" fill="url(#grid)"/><circle cx="1120" cy="230" r="290" fill="url(#glow)"/><g fill="none" stroke="#69d8c8"><circle cx="1130" cy="225" r="150" opacity=".25"/><circle class="orbit" cx="1130" cy="225" r="185" stroke-dasharray="7 17" opacity=".65"/><path d="M1075 193L1130 160L1185 193V257L1130 290L1075 257Z" fill="#122638"/><path d="M1050 179L1130 132L1210 179V272L1130 319L1050 272Z" opacity=".4"/></g><g font-family="system-ui,sans-serif"><text x="70" y="77" fill="#74dfca" font-size="16" letter-spacing="4">RESEARCH / SYSTEMS / EVIDENCE</text><text x="65" y="168" fill="#edf5ff" font-size="76" font-weight="750">RSI Atlas</text><text x="70" y="229" fill="#edf5ff" font-size="34">Beyond a better answer.</text><text x="70" y="277" fill="#74dfca" font-size="38" font-style="italic">A better improver.</text><text x="70" y="324" fill="#b9c9d9" font-size="20">Mechanisms, primary sources, persistent state — and the limits of evidence.</text><text x="1130" y="238" text-anchor="middle" fill="#edf5ff" font-size="34">RSI</text><text x="1130" y="43" text-anchor="middle" fill="#9eb8c9" font-size="13">CONCEPTUAL FEEDBACK / NOT A RUN</text>${[['OBSERVE',1130,75],['PROPOSE',1310,223],['EVALUATE',1130,384],['RETAIN',944,223]].map(([label,x,y])=>`<circle class="pulse" cx="${x}" cy="${y-14}" r="4" fill="#74dfca"/><text x="${x}" y="${y+12}" text-anchor="middle" fill="#b9c9d9" font-size="13">${label}</text>`).join('')}<path d="M70 357H1370" stroke="#2b485b"/>${[[atlas.methods.length,'CURATED RECORDS'],[recent,'DATED IN LAST 12 MONTHS'],[attributed,'PRIMARY-ATTRIBUTED RECORDS'],[atlas.cutoff,'PUBLIC SNAPSHOT']].map(([value,label],i)=>`<text x="${70+i*337}" y="408" fill="#edf5ff" font-size="30" font-weight="650">${xml(value)}</text><text x="${70+i*337}" y="440" fill="#9eb8c9" font-size="13" letter-spacing="1">${label}</text>`).join('')}</g></svg>\n`;
  fs.writeFileSync(path.join(root,'pics/project-hero.svg'),hero);
  const charts=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="420" viewBox="0 0 1200 420" role="img" aria-labelledby="chart-title"><title id="chart-title">Actual research-record counts by improvement family; non-exclusive categories, not capability scores</title><rect width="1200" height="420" rx="22" fill="#0c1726"/><g font-family="system-ui,sans-serif"><text x="42" y="48" fill="#edf5ff" font-size="25" font-weight="650">A map, not a leaderboard.</text><text x="42" y="79" fill="#b1c6d9" font-size="15">Family labels overlap. Counts reflect this curated snapshot, not research quality or RSI capability.</text>${familyCounts.map((row,i)=>{const y=117+i*42,w=row.count/max*650;return `<text x="42" y="${y+20}" fill="#b1c6d9" font-size="15">${xml(row.id+' · '+row.label)}</text><rect x="310" y="${y}" width="${w}" height="27" rx="6" fill="${['#6ed8c8','#5bb5d7','#9ea0e9','#d6ae6e','#ba8fcf','#7bb692'][i]}"/><text x="${325+w}" y="${y+20}" fill="#edf5ff" font-size="15">${row.count}</text>`;}).join('')}<text x="42" y="397" fill="#8da8bd" font-size="13">Source: data/atlas-methods.json · ${atlas.cutoff} · ${atlas.methods.length} unique records · no fabricated performance data</text></g></svg>\n`;
  fs.writeFileSync(path.join(root,'pics/project-charts.svg'),charts);
  const focus=atlas.focus_ids.map(id=>atlas.methods.find(record=>record.id===id)).filter(Boolean);
  fs.writeFileSync(path.join(root,'README.md'),buildEnglishReadme(atlas,recent,attributed,focus));
  fs.writeFileSync(path.join(root,'README.zh-CN.md'),buildChineseReadme(atlas,recent,attributed,focus));
  return {presentation_languages:['en','zh-CN'],hero:'pics/project-hero.svg',project_chart:'pics/project-charts.svg',counts_from_actual_records:true};
}
