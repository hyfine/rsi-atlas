<p align="center"><a href="README.md">English ←</a> · <strong>简体中文</strong></p>

<a href="https://hyfine.github.io/rsi-atlas/"><img src="pics/project-hero.svg" alt="RSI Atlas：不止于更好的答案，而是更好的改进器——双层递归自改进研究与工程全景图谱"></a>

<p align="center">
  <a href="https://hyfine.github.io/rsi-atlas/"><strong>🌐 在线交互图谱</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#timeline"><strong>📅 家族与机构时间轴</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#loops"><strong>🔁 10 个动态闭环</strong></a> ·
  <a href="https://hyfine.github.io/rsi-atlas/#implementations"><strong>🛠️ 166 个开源工程</strong></a> ·
  <a href="CHANGELOG.md"><strong>📝 更新日志 (2026-12-24)</strong></a>
</p>

# RSI Atlas：递归自我改进研究与工程全景图谱

> **一语中的：** 把“更好的单次答案（`L0`）”“跨任务持久状态（`L1`）”“升级资产回流（`L2`）”与“更会改进的改进器（`L3`）”彻底拆清——以 **116 条一手核验论文**、**166 个可筛选开源工程**、**213 个研究机构** 和 **6 套固定版本源码深读** 为单一事实源，纯离线确定性构建。

### 10 秒找到你需要的入口

| 如果你想… | 直接进入 | 你会看到什么 |
|---|---|---|
| **快速建立 RSI 分析框架** | [交互式综述门户](https://hyfine.github.io/rsi-atlas/#survey) · [跨综述深度综合](docs/zh/12_RSI_Research_Synthesis.md) | 5 个独立坐标、10 类算法模板、29 项方法矩阵、负结果与全生命周期成本 |
| **追踪最新论文与机构脉络** | [交互时间轴](https://hyfine.github.io/rsi-atlas/#timeline) · [近一年前沿综述](docs/zh/06_Latest_Year_Research.md) | 116 条精选记录（近一年 81 条），v1 首发与修订分离，支持家族/机构泳道 |
| **挑选可落地的开源工程** | [工程导航（166 个项目）](https://hyfine.github.io/rsi-atlas/#implementations) · [完整对照指南](docs/zh/13_Open_Source_Engineering.md) | 10 大改进目的分类、实时检索筛选、许可证与边界提醒、44 个保留排除记录 |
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

## 3. 前沿脉搏（截至 2026-12-24）与四篇 Harness 精读

### 近期一手核验前沿与冷静实证

| 首发 (`v1`) | 方法 / 成果 | 家族 | 核心机制与边界 |
|---|---|---|---|
| 2026-12-21 | **[CLS-RSI](https://arxiv.org/abs/2612.35114)** | C, D, E | 借鉴互补学习系统（CLS）理论将 Harness 自改进拆成双速更新：快清醒阶段（wake）在近期失败与已解题配对探针上仅接纳“修多于破”的局部技能与代码（检验有效性与局部性、防负翻转）；慢睡眠阶段（sleep）仅在留出任务退化不超重评噪声时才将技能并入常驻核心（检验泛化性）。 |
| 2026-12-21 | **[TreeHarness](https://arxiv.org/abs/2612.34417)** | A, B, C, D | 把长程仿真机器人操作转化为四层（Task / Subtask / Manipulation / Step）任务分解搜索问题，将每处失败归因到具体层级并存为已验证检查点树；搜索树既充当相似场景的经验检索库，又作为暴露 WAM 能力短板的因果数据引擎微调世界动作模型，推动长程操作向 RSI 演进。 |
| 2026-12-20 | **[RAS (Recursive Autonomous Science)](https://arxiv.org/abs/2612.33746)** | D, E, F | 面向高成本、有噪声的自主科学实验活动提出闭环 Harness 自改进（RAS）：从发现（测什么）与学习（模型预测多准）双维评分，每步针对较弱环节编辑规划或建模代码，通过回放/仿真/新实验筛选并仅在独立确认运行超出一倍标准误且达标时保留，配合答案守卫防止记忆具体实验设计。 |
| 2026-12-20 | **[RHE (Rubric-Guided Harness Evolution)](https://arxiv.org/abs/2612.33053)** | C, D, E | 在执行失败证据与具体 Harness 代码修改之间引入实现无关的中间层——行为准则（Behavioral Rubrics），把“智能体应当做什么及适用边界”与“如何用提示/记忆/工具/中间件实现”解耦，并以层级经验记忆保存证据—准则—实现谱系以支持跨环境迁移。 |
| 2026-12-17 | **[Recurva](https://arxiv.org/abs/2612.29132)** | D, E, F | 提出算法无关的显式嵌套循环 RSI 基础设施协议：每层封装独立自改进循环，外层优化下层改进机制并通过运行内层来评估候选；严格隔离方法可见反馈（X）与密封留出评估（Y），内置分层资源核算、不可变快照与事件日志，并在案例复现中揭露无客观反馈时内层过拟合与噪声门控失效。 |
| 2026-12-16 | **[GigaBrain-R0](https://arxiv.org/abs/2612.26856)** | A, B | 面向精密机器人操作的两阶段在线 RL 框架：离线阶段联合动作与任务进度监督建立先验；在线阶段冻结 VLA 与进度分支，仅更新轻量 Actor-Critic 并结合实时分块（RTC），在 Agent-in-the-Loop（AIL）模式下由固定外部大模型监督器判定成败、重置场景并处理异常，实现真机连续自主练习演化。 |
| 2026-12-15 | **[RSI-Index](https://arxiv.org/abs/2612.23623)** | E | 由 Novix-Infra 驱动的版本化持续评测指数（v1.0.0 汇总 13 个基准共 104 项长程 CPU/GPU 研究工程任务至难度加权 0–100 量表），通过可组合运行时叠加层并发执行并在与工作区完全隔离的容器中评分，显式区分最终结果得分与轨迹级改进诊断。 |
| 2026-12-14 | **[DriveRSI](https://arxiv.org/abs/2612.22613)** | A, B, E | 在单个混合 Transformer（MoT）世界动作模型内统一策略、仿真器与评估器三个角色并通过全层联合注意力交互，迭代执行“失败场景挖掘（Failure Mining）+ 策略 GRPO 与评估器联合后训练”，每轮重选模型自身失败集、加大探索并升级评估器，在推理时无需生成视频即可将选择增益内化到单条轨迹。 |

### 重点精读：改进 Harness 及其改进器的四条路线

- **[Harness²](https://arxiv.org/abs/2610.14224)**：任务内采用 Propose–Probe–Compose：从参考执行分别提出跨域通用和领域专用修改，在相同任务与匹配配置下实际执行候选，再根据轨迹和交付物的行为对照选择性组合修改。任务后保存被采用的可执行 harness 及有证据支持的经验，供后续改进会话按需检索。下一任务仍从共同基线 H0 开始，而非直接继承上一任务的特化 harness。所谓第二层递归实际通过经验库改变后续改进的上下文，不是训练模型或任意重写整个改进算法。
- **[Evo²](https://arxiv.org/abs/2610.13025)**：一个共享参数策略通过不同角色提示同时担任 Proposer 和 Reflector。Proposer 自主编辑或执行 Reflector 的定向修改；Reflector 根据源码、差异、性能变化和执行轨迹选择修订、跨分支策略移植或保留。搜索树积累 harness 和策略库。EvoTIDE 将这些过程转成训练轨迹，通过编辑提取和前缀续写回收有效编辑，先 SFT，再交错进行双角色 GRPO。被训练的是 evolver；任务 executor 在共同演化期间冻结。
- **[RRSI](https://arxiv.org/abs/2609.24972)**：保持可编辑空间开放，只正则化搜索路径：提案侧用余弦退火预算限制单候选独立修改数，记录完整假设与得失，并在停滞时探索未试组件；选择侧先以 critic 筛除泄漏，再用历史最优减噪声容差作为性能底线，按得分增益限制 token 成本增长，并把近期无正收益组件交给 proposer 删除。噪声带内候选有单独的成本/结构新颖性规则，并非一律拒绝。
- **[OO-Harness](https://arxiv.org/abs/2610.28380)**：先从基线在 discovery tasks 上的执行记录聚类共享需求，再由 evolution agent 选择任务簇和父类，生成继承基线或既有特化类的子类，通过覆盖或新增方法实现修改。只在目标簇评估，满足提升和领域检查后保留；成功与失败记录可提炼为设计和路由经验。测试前冻结类层级与经验。新任务先执行基线，路由器依据任务、可观察基线轨迹和冻结经验选择一个完整 harness 类，或直接复用基线结果。

[四篇重点方法详解与流程](docs/zh/10_Harness_Focus.md) · [213 个机构归属与全部更新](docs/zh/11_Institutions_and_Updates.md) · [近一年研究前沿](docs/zh/06_Latest_Year_Research.md)

---

## 4. 开源工程生态（166 个项目 + 6 套固定源码深读）

![开源工程分类组成](pics/engineering-ecosystem.svg)

- **可筛选工程导航**：[166 个开源仓库](https://hyfine.github.io/rsi-atlas/#implementations)，覆盖 10 类改进目的（保留 2026-11-06 工作簿全部 147 条与 44 条排除候选 + 截至 2026-12-24 的 19 条 GitHub API 增量核验）。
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

- **当前快照**：截至 **2026-12-24**，共 116 条精选研究与发布记录（2025-12-24—2026-12-24 区间 81 条，115 条具备一手机构/发布者依据）及 166 个开源工程。计数仅表达核验收藏范围，**不代表已复现算法数或机构能力排名**。
- **日期与未知项**：论文按 arXiv v1 首发定位，修订另列；Flint 日期冲突、SELFWRITE v1 无机构声明、访问受限来源均显式保留，不编造替代。
- **单一事实源与离线构建**：离线构建仅需 Node.js 22+ 且零运行期 npm 依赖；测试专用 Markdown/TeX 工具逐条校验全部公开公式；历史外部笔记已归档至本地忽略目录（[迁移与验证说明](docs/maintenance/CONSOLIDATION.md)）。
- **许可与署名**：六家族图为原创分析视图；[第三方署名与复用许可](THIRD_PARTY_NOTICES.md)单列 Archify MIT 声明与六幅 CC BY 4.0 论文原图署名。

</details>
