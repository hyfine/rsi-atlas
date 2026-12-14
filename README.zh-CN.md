<p align="center"><a href="README.md">English ←</a> · <strong>简体中文</strong></p>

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

截至 **2026-12-14**，100 条精选研究与相关发布，66 条日期位于 2025-12-14—2026-12-14，99 条具备一手机构/发布者依据，收录 158 个可筛选开源工程。分类不互斥，也不表示算法已复现或机构能力排名。

## 重点方法

- **[Harness²](https://arxiv.org/abs/2610.14224)**：任务内采用 Propose–Probe–Compose：从参考执行分别提出跨域通用和领域专用修改，在相同任务与匹配配置下实际执行候选，再根据轨迹和交付物的行为对照选择性组合修改。任务后保存被采用的可执行 harness 及有证据支持的经验，供后续改进会话按需检索。下一任务仍从共同基线 H0 开始，而非直接继承上一任务的特化 harness。所谓第二层递归实际通过经验库改变后续改进的上下文，不是训练模型或任意重写整个改进算法。
- **[Evo²](https://arxiv.org/abs/2610.13025)**：一个共享参数策略通过不同角色提示同时担任 Proposer 和 Reflector。Proposer 自主编辑或执行 Reflector 的定向修改；Reflector 根据源码、差异、性能变化和执行轨迹选择修订、跨分支策略移植或保留。搜索树积累 harness 和策略库。EvoTIDE 将这些过程转成训练轨迹，通过编辑提取和前缀续写回收有效编辑，先 SFT，再交错进行双角色 GRPO。被训练的是 evolver；任务 executor 在共同演化期间冻结。
- **[RRSI](https://arxiv.org/abs/2609.24972)**：保持可编辑空间开放，只正则化搜索路径：提案侧用余弦退火预算限制单候选独立修改数，记录完整假设与得失，并在停滞时探索未试组件；选择侧先以 critic 筛除泄漏，再用历史最优减噪声容差作为性能底线，按得分增益限制 token 成本增长，并把近期无正收益组件交给 proposer 删除。噪声带内候选有单独的成本/结构新颖性规则，并非一律拒绝。
- **[OO-Harness](https://arxiv.org/abs/2610.28380)**：先从基线在 discovery tasks 上的执行记录聚类共享需求，再由 evolution agent 选择任务簇和父类，生成继承基线或既有特化类的子类，通过覆盖或新增方法实现修改。只在目标簇评估，满足提升和领域检查后保留；成功与失败记录可提炼为设计和路由经验。测试前冻结类层级与经验。新任务先执行基线，路由器依据任务、可观察基线轨迹和冻结经验选择一个完整 harness 类，或直接复用基线结果。

[四篇重点方法详解与流程](docs/zh/10_Harness_Focus.md) · [机构分类与全部增补来源](docs/zh/11_Institutions_and_Updates.md) · [近一年研究前沿](docs/zh/06_Latest_Year_Research.md)。Evo² 是改进器权重—Harness 共演化，不是基因组 Evo 2，也不等同于 CoEvo-RSI。

![真实的非互斥家族计数](pics/project-charts.svg)

## 开源工程导航

[158 个工程的可筛选入口](https://hyfine.github.io/rsi-atlas/#implementations) · [完整对照指南](docs/zh/13_Open_Source_Engineering.md)

保留 10 类目的与 44 个工作簿排除候选，提供双语卡片、检索与筛选（2026-11-06 工作簿快照（147 条）+ 2026-12-14 GitHub API 增量核验（11 条））。工程导航与六个固定源码深读分别呈现，不把数量、Star 或完整度主张当作新源码审计或复现。

## AI 自动日常更新与重构 Skill

本仓库内置了可复用的 AI Agent Skill：[.github/skills/rsi-atlas-updater/SKILL.md](.github/skills/rsi-atlas-updater/SKILL.md)（数据结构与校验不变量参考见 [.github/skills/rsi-atlas-updater/references/schema-and-invariants.md](.github/skills/rsi-atlas-updater/references/schema-and-invariants.md)），让 AI 编码助手能够定期自行检索最新论文与开源仓库、核验一手证据并审计重构仓库。

**如何使用（VS Code Copilot / Copilot CLI / Claude Code / Codex）：**

1. 在 AI 编程助手中打开本仓库（如希望在任意目录全局调用，可将 `.github/skills/rsi-atlas-updater` 复制到 `~/.copilot/skills/rsi-atlas-updater`）。
2. 直接发送以下提示词触发 Skill：

```text
使用 rsi-atlas-updater skill 对本仓库执行日常自动更新与全局审视：全网检索当前截点之后的最新 RSI 论文和高质量开源仓库，逐条核验 arXiv 首发日/机构块与 GitHub 一手元数据，更新数据与文档，按需优化重构脚本和页面，并完整运行构建、公式和真实浏览器回归测试。
```

**Skill 自动执行的闭环与硬性护栏：**

- **全网检索与一手核验**：基于 `data/collection.json` 的 `as_of` 截点增量检索 arXiv 与 GitHub，逐条核验 v1 首发时间、修订版本、HTML/PDF 首页机构块和仓库真实代码结构（自动剔除 404 链接、纯论文清单及未核验归属）。
- **Schema 安全更新**：按规范增量更新 `data/collection.json`、`data/research-updates.json`、`data/institutions.json`、`data/primary-verification.json`、`data/engineering-projects.json`、`docs/zh/06_Latest_Year_Research.md` 和 `CHANGELOG.md`，不篡改既有工作簿行或历史论文 v1 日期。
- **全局审视与重构**：检查硬编码数量、死代码、模板冗余、离线构建纯度、SVG XML 合法性与交互体验。
- **全量验证与自动推送**：执行离线重建、交付物校验、真实 Chrome 浏览器回归测试、GitHub Markdown 公式 API 校验及幂等性检查，全部通过后自动完成 `git commit` 与 `git push origin main`。

也欢迎社区通过 [论文/仓库提交 Issue 模板](.github/ISSUE_TEMPLATE/submit-paper-or-repo.yml) 推荐新成果。

## 阅读入口

- [技术全景](docs/zh/01_RSI_Technical_Panorama.md)与[算法手册](docs/zh/04_Algorithm_Handbook.md)。
- [六家族整体架构](docs/zh/08_Family_Architectures.md)与[原论文图、版本和许可](docs/zh/09_Paper_Figures.md)。
- [训练与环境](docs/zh/chapters/02_Training_Environments_and_AI_Research.md)、[Agent技能与Harness](docs/zh/chapters/03_Agent_Skills_and_Harness.md)、[Meta-RSI与评测](docs/zh/chapters/04_Meta_RSI_Evaluation_and_Safety.md)、[产业与综述](docs/zh/chapters/05_Surveys_Industry_and_Frontiers.md)。
- [六个公开实现的源码深读](docs/repo_deepdive/README.md)与[动态源码路径](docs/repo_deepdive/implementation-atlas.html)。
- [方法数据](data/atlas-methods.json)、[全量目录](catalog/index.md)、[维护规则](CONTRIBUTING.md)、[更新日志](CHANGELOG.md)、[引用信息](CITATION.cff)。

## 一处维护，一套构建

```sh
node scripts/build-atlas.mjs
node scripts/validate-delivery.mjs
npm --prefix scripts ci --ignore-scripts
node --test --test-concurrency=2 scripts/*.test.mjs
```

只维护当前仓库，不再同步外部笔记目录。旧笔记完整移动到本地忽略的不可变归档，公开正文已经融合；PDF、内部工程案例、原始日志和旧采集工具不进入公开 Git。[迁移与验证说明](docs/maintenance/CONSOLIDATION.md)。

微信正文及指定OpenReview来源访问验证受限，未绕过或替换引用。Flint显示日期/站点发布注释存在口径差异，已明确标记。架构动画是机制示意，作者结果不是本项目复现；[第三方署名与复用许可](THIRD_PARTY_NOTICES.md)单列。

离线构建不依赖 npm 包；测试专用的 Markdown/TeX 工具逐条解析并渲染公开公式。
