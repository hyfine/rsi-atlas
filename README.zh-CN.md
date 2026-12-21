<p align="center"><a href="README.md">English ←</a> · <strong>简体中文</strong></p>

<a href="https://hyfine.github.io/rsi-atlas/"><img src="pics/project-hero.svg" alt="RSI Atlas：不止于更好的答案，而是更好的改进器——双层递归自改进研究与工程全景图谱"></a>

<p align="center">
  <a href="https://hyfine.github.io/rsi-atlas/"><strong>🌐 在线交互图谱</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#timeline"><strong>📅 家族与机构时间轴</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#loops"><strong>🔁 10 个动态闭环</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#implementations"><strong>🛠️ 163 个开源工程</strong></a> ·
  <a href="CHANGELOG.md"><strong>📝 更新日志 (2026-12-21)</strong></a>
</p>

# RSI Atlas：递归自我改进研究与工程全景图谱

> **一语中的：** 把“更好的单次答案（`L0`）”“跨任务持久状态（`L1`）”“升级资产回流（`L2`）”与“更会改进的改进器（`L3`）”彻底拆清——以 **108 条一手核验论文**、**163 个可筛选开源工程**、**202 个研究机构** 和 **6 套固定版本源码深读** 为单一事实源，纯离线确定性构建。

### 10 秒找到你需要的入口

| 如果你想… | 直接进入 | 你会看到什么 |
|---|---|---|
| **快速建立 RSI 分析框架** | [交互式综述门户](https://hyfine.github.io/rsi-atlas/#survey) · [跨综述深度综合](docs/zh/12_RSI_Research_Synthesis.md) | 5 个独立坐标、10 类算法模板、29 项方法矩阵、负结果与全生命周期成本 |
| **追踪最新论文与机构脉络** | [交互时间轴](https://hyfine.github.io/rsi-atlas/#timeline) · [近一年前沿综述](docs/zh/06_Latest_Year_Research.md) | 108 条精选记录（近一年 73 条），v1 首发与修订分离，支持家族/机构泳道 |
| **挑选可落地的开源工程** | [工程导航（163 个项目）](https://hyfine.github.io/rsi-atlas/#implementations) · [完整对照指南](docs/zh/13_Open_Source_Engineering.md) | 10 大改进目的分类、实时检索筛选、许可证与边界提醒、44 个保留排除记录 |
| **深读前沿方法论与真实源码** | [11 项方法论架构/流程拆解](docs/methodologies/README.md) · [Anthropic WP 2026-04 完整精读](docs/zh/15_Anthropic_RSI_Economic_Model.md) · [6 套固定源码深读](docs/repo_deepdive/README.md) | Anthropic RSI 经济学模型、Evo²、Harness²、OO-Harness 等 11 项专属架构/流程图 + 72 个固定源码模块映射 |

---

## 1. RSI 的核心要义：双层闭环 × 四级深度 × 六类对象

绝大多数“自进化 AI”宣传混为一谈，本图谱用两条正交主轴把每个系统钉死：

- **闭环深度（`L0 → L3`）**：**L0** 只改本次回答 → **L1** 保留跨任务持久状态（更新程序固定） → **L2** 升级产物回流参与后续改进 → **L3** 改写*改进器自身*并在同起点同预算下证明后继更会改进。
- **持久更新对象（`A–F`，非互斥）**：

| 家族 | 究竟改变并持久化什么 | 交互架构图 | 代表流程图 |
|---|---|---|---|
| **A · 模型与训练** | 模型权重、LoRA 与训练配方 | [打开架构](pics/family-a-architecture.html) | [播放流程](pics/family-a-flow.html) |
| **B · 数据与环境** | 合成任务、课程与可验证模拟世界 | [打开架构](pics/family-b-architecture.html) | [播放流程](pics/family-b-flow.html) |
| **C · 记忆与技能** | 反思记忆、技能库与双账本错误库 | [打开架构](pics/family-c-architecture.html) | [播放流程](pics/family-c-flow.html) |
| **D · Harness 与工作流** | 控制循环、工具封装、上下文折叠与路由 | [打开架构](pics/family-d-architecture.html) | [播放流程](pics/family-d-flow.html) |
| **E · 评价与门控** | 裁判器、统计鞅门控与防过拟合验证 | [打开架构](pics/family-e-architecture.html) | [播放流程](pics/family-e-flow.html) |
| **F · 元改进器** | 搜索算子、元智能体与后继交接 | [打开架构](pics/family-f-architecture.html) | [播放流程](pics/family-f-flow.html) |

![真实的非互斥家族计数](pics/project-charts.svg)

---

## 2. 全景视图：生长发展树与五维综述坐标

在在线图谱中可交互体验[生长发展树](https://hyfine.github.io/rsi-atlas/#panorama)（由 `data/atlas-methods.json` 自动生成 24 条阅读支路）与[六家族 180° 动态折扇](https://hyfine.github.io/rsi-atlas/#survey)。

![RSI 发展树 · 完整机制示意](pics/rsi-growth-tree-zh.svg)

![相互独立的综述坐标](pics/rsi-survey-map-zh.svg)

---

## 3. 前沿脉搏（截至 2026-12-21）与四篇 Harness 精读

### 近期一手核验前沿与冷静实证

| 首发 (`v1`) | 方法 / 成果 | 家族 | 核心机制与边界 |
|---|---|---|---|
| 2026-12-11 | **[MDL-Gate + RSI-Verifier](https://arxiv.org/abs/2612.19209)** | D, E | 把 Harness 过拟合拆为“信息低效记忆”与“信息紧凑捷径（绕过校验/前置条件）”两类，在单个冻结 Qwen3-1.7B 底座上构建零额外 rollout 的两阶段验证级联：阶段一 MDL-Gate 计算无参 Shannon 先验与非退化界，阶段二 RSI-Verifier 以校准 LoRA 头加单次批量 LOHO 剪枝拦截捷径修改。 |
| 2026-12-11 | **[RSI-Compass](https://arxiv.org/abs/2612.18769)** | E, F | 构建无泄漏容器化评测套件，将“改进轮数（Tier 0 静态研究 / Tier 1 单轮自改进 / Tier 2 留出受控递归加速）”与“配对任务泛化跨度”解耦，覆盖后训练、多模态配方、Harness 工程与 AI4S 十项长程研究任务；实测表明外循环自改进可令中档智能体追平强静态模型，但激进演化会在放大目标模型时触发负迁移。 |
| 2026-12-10 | **[Anthropic RSI Pace Model](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf)** | E, F | 建立四参数（研发回报 λ、算力弹性/自动化 s_K、短板任务 θ、想法难度 β）RSI 经济学模型解释 AECI 在 2025-10 后斜率翻倍（15.3→32.3 分/年）：无调控时 69% 情景（上升弹性 94%）在 2028 年底前破 300 分；爆发情形下新模型 1 个月研发等待期（推迟 3.4 月）等效于永久冻结算力与研究员。 |
| 2026-12-10 | **[ErrorBook-RSI](https://arxiv.org/abs/2612.16674)** | C, D, E, F | 同起点审计 HyperAgents（DGM-H）发现非对称双通道失效：演化后的元智能体提高了新解出题比例，却未抑制附带退化导致留出净收益为负；为此提出 ErrorBook-RSI，将父子差异编译为“待修复退化 / 待保留收益”双账本 Error Book，执行定点外科修复与噪声校准门控，并可在元层级（EB-Meta）零样本迁移。 |
| 2026-12-09 | **[RSI Meta-Analysis](https://arxiv.org/abs/2612.14864)** | A, E | 对 55 项可验证数学与编程权重更新 RSI 研究（720 条结果序列）进行配对对数优势比统计元分析：多轮自训练平均 +0.35 log-odds、在线 RL +0.63，但所有预测区间均包含负收益，且三轮增量递减未见加速。 |
| 2026-12-07 | **[PESCO-RSI](https://arxiv.org/abs/2612.11856)** | D, E, F | 宪法式多阶 RSI 架构：以不可变 SHA-256 锁定验证内核（Ring 0）隔离可变任务策略（Order 1）、演化提议档案与多文件补丁合成器（Order 2）及遥测驱动元优化器（Order 3），并用单次暴露留出账本、ONS 投注鞅、SAFFRON 在线 FDR 与七道故障闭锁急停控制晋级。 |
| 2026-12-04 | **[CoEvo-RSI (Long-Horizon)](https://arxiv.org/abs/2612.06756)** | A, D | 针对长达 40 轮的模型—Harness 共演化中“全量轨迹互喂导致噪声坍塌、固定归因规则中途失配”问题，依据另一方最新更新的零校正效应和由历史干预结果加权的失败归因，动态为模型和 Harness 分配各自最该学习的任务。 |
| 2026-12-04 | **[MinRSI](https://arxiv.org/abs/2612.07676)** | A, B | 对比脚手架监督自训练（ScafRSI）与极简方案 MinRSI（直接从基座模型出发，仅用二值答案校验、rank-32 LoRA 与 Dr. GRPO）；记录了代码推理呈倒 U 型瞬态脚手架现象以及在线工具演化至第 17 轮时的准确率坍塌。 |

### 重点精读：改进 Harness 及其改进器的四条路线

- **[Harness²](https://arxiv.org/abs/2610.14224)**：任务内采用 Propose–Probe–Compose：从参考执行分别提出跨域通用和领域专用修改，在相同任务与匹配配置下实际执行候选，再根据轨迹和交付物的行为对照选择性组合修改。任务后保存被采用的可执行 harness 及有证据支持的经验，供后续改进会话按需检索。下一任务仍从共同基线 H0 开始，而非直接继承上一任务的特化 harness。所谓第二层递归实际通过经验库改变后续改进的上下文，不是训练模型或任意重写整个改进算法。
- **[Evo²](https://arxiv.org/abs/2610.13025)**：一个共享参数策略通过不同角色提示同时担任 Proposer 和 Reflector。Proposer 自主编辑或执行 Reflector 的定向修改；Reflector 根据源码、差异、性能变化和执行轨迹选择修订、跨分支策略移植或保留。搜索树积累 harness 和策略库。EvoTIDE 将这些过程转成训练轨迹，通过编辑提取和前缀续写回收有效编辑，先 SFT，再交错进行双角色 GRPO。被训练的是 evolver；任务 executor 在共同演化期间冻结。
- **[RRSI](https://arxiv.org/abs/2609.24972)**：保持可编辑空间开放，只正则化搜索路径：提案侧用余弦退火预算限制单候选独立修改数，记录完整假设与得失，并在停滞时探索未试组件；选择侧先以 critic 筛除泄漏，再用历史最优减噪声容差作为性能底线，按得分增益限制 token 成本增长，并把近期无正收益组件交给 proposer 删除。噪声带内候选有单独的成本/结构新颖性规则，并非一律拒绝。
- **[OO-Harness](https://arxiv.org/abs/2610.28380)**：先从基线在 discovery tasks 上的执行记录聚类共享需求，再由 evolution agent 选择任务簇和父类，生成继承基线或既有特化类的子类，通过覆盖或新增方法实现修改。只在目标簇评估，满足提升和领域检查后保留；成功与失败记录可提炼为设计和路由经验。测试前冻结类层级与经验。新任务先执行基线，路由器依据任务、可观察基线轨迹和冻结经验选择一个完整 harness 类，或直接复用基线结果。

[四篇重点方法详解与流程](docs/zh/10_Harness_Focus.md) · [202 个机构归属与全部更新](docs/zh/11_Institutions_and_Updates.md) · [近一年研究前沿](docs/zh/06_Latest_Year_Research.md)

---

## 4. 开源工程生态（163 个项目 + 6 套固定源码深读）

![开源工程分类组成](pics/engineering-ecosystem.svg)

- **可筛选工程导航**：[163 个开源仓库](https://hyfine.github.io/rsi-atlas/#implementations)，覆盖 10 类改进目的（保留 2026-11-06 工作簿全部 147 条与 44 条排除候选 + 截至 2026-12-16 的 16 条 GitHub API 增量核验）。
- **固定版本源码深读**：[GenericAgent](docs/repo_deepdive/cases/genericagent.md) · [GEPA](docs/repo_deepdive/cases/gepa.md) · [SoL-Pi](docs/repo_deepdive/cases/sol-pi.md) · [HyperAgents](docs/repo_deepdive/cases/hyperagents.md) · [RRSI](docs/repo_deepdive/cases/rrsi.md) · [OpenRSI](docs/repo_deepdive/cases/openrsi.md)（72 个源码模块映射与[交互式源码路径](docs/repo_deepdive/implementation-atlas.html)）。

---

## 5. AI 自动日常更新与重构 Skill

本仓库内置可复用 Skill：[.github/skills/rsi-atlas-updater/SKILL.md](.github/skills/rsi-atlas-updater/SKILL.md)（数据结构与校验不变量参考：[schema-and-invariants.md](.github/skills/rsi-atlas-updater/references/schema-and-invariants.md)）。

1. 在 VS Code Copilot / Copilot CLI / Claude Code / Codex 中打开本仓库（如需全局调用，可复制到 `~/.copilot/skills/rsi-atlas-updater`）。
2. 发送一条指令即可完成全流程闭环：

```text
使用 rsi-atlas-updater skill 对本仓库执行日常自动更新与全局审视：全网检索当前截点之后的最新 RSI 论文和高质量开源仓库，逐条核验 arXiv 首发日/机构块与 GitHub 一手元数据，更新数据与文档，按需优化重构脚本和页面，完整运行构建、公式和真实浏览器回归测试，并完成 git commit 与 git push origin main。
```

- **全网检索与一手核验**：从 `data/collection.json` 的 `as_of` 截点增量检索 arXiv 与 GitHub，核验 v1 首发历史、HTML/PDF 机构块与仓库代码结构。
- **Schema 安全更新与架构审视**：不篡改历史工作簿行或既有论文 v1 日期，同时检查硬编码、死代码与视觉一致性。
- **全量验证与自动推送**：运行离线重建、交付校验、真实 Chrome 浏览器回归测试及 GitHub Markdown 公式 API 校验，全部通过后自动 `git commit` 与 `git push origin main`。

也欢迎社区通过[论文/仓库提交 Issue 模板](.github/ISSUE_TEMPLATE/submit-paper-or-repo.yml)推荐新成果。

---

## 6. 深度阅读目录与本地构建

| 主题 | 中文专题章节与机器可读数据 |
|---|---|
| 全景与算法手册 | [技术全景](docs/zh/01_RSI_Technical_Panorama.md) · [方法时间地图](docs/zh/03_Method_Map_and_Timeline.md) · [算法手册](docs/zh/04_Algorithm_Handbook.md) |
| 四大核心专题 | [训练与环境](docs/zh/chapters/02_Training_Environments_and_AI_Research.md) · [记忆、技能与 Harness](docs/zh/chapters/03_Agent_Skills_and_Harness.md) · [Meta-RSI、评测与安全](docs/zh/chapters/04_Meta_RSI_Evaluation_and_Safety.md) · [综述与产业前沿](docs/zh/chapters/05_Surveys_Industry_and_Frontiers.md) |
| 重磅论文与方法论深读 | [Anthropic WP 2026-04：RSI 与 AI 进步节奏（45 页全文精读）](docs/zh/15_Anthropic_RSI_Economic_Model.md) · [11 项方法论架构/流程总索引](docs/methodologies/README.md) · [四篇 Harness 精读](docs/zh/10_Harness_Focus.md) |
| 架构图与授权原图 | [六家族整体架构](docs/zh/08_Family_Architectures.md) · [六幅 CC BY 4.0 原论文图](docs/zh/09_Paper_Figures.md) · [综述全文复核](docs/zh/14_RSI_Survey_Fulltext_Update.md) |
| 数据集与仓库治理 | [公开 JSON 数据集](data/atlas-methods.json) · [全量目录](catalog/index.md) · [经典书单](catalog/classics.md) · [维护规则](CONTRIBUTING.md) · [更新日志](CHANGELOG.md) · [引用信息](CITATION.cff) |

```sh
node scripts/build-atlas.mjs
node scripts/validate-delivery.mjs
npm --prefix scripts ci --ignore-scripts
node --test --test-concurrency=2 scripts/*.test.mjs
```

<details>
<summary><strong>证据边界、口径声明与第三方署名</strong></summary>

- **当前快照**：截至 **2026-12-21**，共 108 条精选研究与发布记录（2025-12-21—2026-12-21 区间 73 条，107 条具备一手机构/发布者依据）及 163 个开源工程。计数仅表达核验收藏范围，**不代表已复现算法数或机构能力排名**。
- **日期与未知项**：论文按 arXiv v1 首发定位，修订另列；Flint 日期冲突、SELFWRITE v1 无机构声明、访问受限来源均显式保留，不编造替代。
- **单一事实源与离线构建**：离线构建仅需 Node.js 22+ 且零运行期 npm 依赖；测试专用 Markdown/TeX 工具逐条校验全部公开公式；历史外部笔记已归档至本地忽略目录（[迁移与验证说明](docs/maintenance/CONSOLIDATION.md)）。
- **许可与署名**：六家族图为原创分析视图；[第三方署名与复用许可](THIRD_PARTY_NOTICES.md)单列 Archify MIT 声明与六幅 CC BY 4.0 论文原图署名。

</details>
