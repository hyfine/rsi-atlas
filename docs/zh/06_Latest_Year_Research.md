# 近一年 RSI 研究：最新方法、证据与方向变化

[返回仓库](../../README.md) · [算法详解](04_Algorithm_Handbook.md) · [筛选近期方法](../../index.html#methods)

**当前快照截点：2026-12-24（近一年首发窗口：2025-12-24—2026-12-24）。**

> 本章按核验波次保留历史口径与新增核验。2026-12-24 例行自主更新新增 8 篇 arXiv 一手前沿论文（首发覆盖 2026-12-14—2026-12-21）及 3 个 Apache-2.0 开源工程，总计 **116 条**精选研究记录与 **166 个**可筛选开源工程；Anthropic WP 2026-04 完整精读见[15_Anthropic_RSI_Economic_Model.md](15_Anthropic_RSI_Economic_Model.md)，四篇 Harness 重点精读见[10_Harness_Focus.md](10_Harness_Focus.md)，全部机构与更新表见[11_Institutions_and_Updates.md](11_Institutions_and_Updates.md)。

## 0. 2026-12-24 最新前沿核验（2026-12-14—2026-12-21）

以下 8 篇论文均经 arXiv 提交历史（v1 UTC 首发日）及 HTML/PDF 首页机构块直接核验：

| 首发日期 | 方法/原始来源 | 主要贡献 | 需要保留的限制 |
|---|---|---|---|
| 2026-12-21 | [CLS-RSI](https://arxiv.org/abs/2612.35114) | 互补学习系统双速 Harness RSI：快清醒阶段配对探针控负翻转，慢睡眠阶段以留出重评噪声为闸把技能并入核心；跨 9 项基准胜出 12 种基线 | 模型权重冻结；v2 摘要未列官方开源仓库链接 |
| 2026-12-21 | [TreeHarness](https://arxiv.org/abs/2612.34417) | 将长程机器人仿真操作分解为四层已验证搜索树，兼具经验检索库与暴露 WAM 缺陷的因果微调数据引擎（RoboCasa365 78.7%） | 依赖仿真环境与分层验证检查点；90.6% 需仿真状态回滚 |
| 2026-12-20 | [RAS (Recursive Autonomous Science)](https://arxiv.org/abs/2612.33746) | 面向高噪声自主科学实验的闭环 Harness 演化：分发现/学习双维定位短板、独立确认运行超 1×SE 才接纳并配答案守卫 | 模型权重冻结；~1/30 成本为部署单次推理，未含演化总开销 |
| 2026-12-20 | [RHE (Rubric-Guided Harness Evolution)](https://arxiv.org/abs/2612.33053) | 在执行失败与代码修改间引入实现无关的“行为准则（Behavioral Rubrics）”接口与层级谱系记忆，实现 SWE-bench → AppWorld 跨环境迁移 | 底层参数冻结；v1 摘要未列官方公开仓库 |
| 2026-12-17 | [Recurva](https://arxiv.org/abs/2612.29132) | 算法无关的显式嵌套循环 RSI 基础设施，严格隔离方法可见反馈（X）与密封留出评估（Y）并开源 `LARK-AI-Lab/Recurva` | 实验与审计基础设施；案例实测亦暴露无客观反馈时的内层过拟合 |
| 2026-12-16 | [GigaBrain-R0](https://arxiv.org/abs/2612.26856) | Agent-in-the-Loop 真机精密操作在线 RL：冻结 VLA 先验与固定外部监督器，在线更新轻量 Actor-Critic 与实时分块（RTC） | VLA 与监督器均冻结；摘要所引代码链接核查返回 404 |
| 2026-12-15 | [RSI-Index](https://arxiv.org/abs/2612.23623) | Novix-Infra 驱动的版本化持续评测指数（v1.0.0：13 基准 104 项长程任务、隔离容器防答案泄漏、728 次前沿模型实测） | 作者明确指出高指数分不自动证明递归改进序列成立；所引仓库核查返回 404 |
| 2026-12-14 | [DriveRSI](https://arxiv.org/abs/2612.22613) | 单个 MoT 世界动作模型内统一策略、仿真器与评估器，通过失败场景挖掘与策略 GRPO + 评估器联合后训练实现自动驾驶闭环自改进 | 限于固定轮次自动驾驶基准；尚未定位公开训练仓库 |

**12 月下旬演进脉络：**
- **“局部不退化 + 抽象可迁移”成为 Harness RSI 新范式**：`CLS-RSI`（快慢双速 + 负翻转门控）、`RHE`（行为准则中间层）与 `RAS`（独立确认 + 答案守卫）共同推动 Harness 自改进从“均值贪心”走向“反退化 + 跨环境迁移”。
- **具身世界动作模型（WAM）与评测基础设施齐头并进**：`DriveRSI`、`GigaBrain-R0`、`TreeHarness` 把 RSI 闭环推入自动驾驶与机器人操作，`Recurva` 与 `RSI-Index` 则补齐了显式嵌套审计与隔离评测基础设施。

## 0.2 2026-12-16—2026-12-21 前沿核验波次（2026-11-30—2026-12-11）

以下 8 篇方法论、经济学动力学、统计门控、评测套件与具身 RSI 论文均经一手来源与首页机构块直接核验：

| 首发日期 | 方法/原始来源 | 主要贡献 | 需要保留的限制 |
|---|---|---|---|
| 2026-12-10 | [Anthropic RSI Pace Model (WP 2026-04)](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf) · [45 页全文精读](15_Anthropic_RSI_Economic_Model.md) | 建立四参数（$`\lambda, s_K, \theta, \beta`$）RSI 经济学模型解释 AECI 2025-10 后斜率翻倍（15.3→32.3 分/年）：无调控时 69%（上升弹性 94%）2028 年底破 300 分；爆发情形下新模型 1 月等待期等效永久冻结投入 | 网格占比非主观概率；依赖 AECI 可验证评测口径与生产函数稳定性；智力增益不等同近期 GDP 爆炸 |
| 2026-12-11 | [MDL-Gate + RSI-Verifier](https://arxiv.org/abs/2612.19209) | 将 Harness 过拟合拆为“低效记忆”与“省略校验的紧凑捷径”，提出零额外 rollout 的 Shannon 先验 + 校准 LoRA 级联验证与 LOHO 剪枝 | 任务模型权重冻结；阶段二验证头依赖域外校准训练 |
| 2026-12-11 | [RSI-Compass](https://arxiv.org/abs/2612.18769) | 无泄漏容器化基准框架，解耦 Tier 0/1/2 自改进深度与跨任务泛化，实测中档外循环演化可追平强静态前沿，但激进更新在模型放大时触发负迁移 | 评测框架（v0.1 十任务），非新 RSI 算法 |
| 2026-12-10 | [ErrorBook-RSI](https://arxiv.org/abs/2612.16674) | 同起点审计 HyperAgents 暴露“新解题上升但附带退化失控”，提出双账本 Error Book + 定点修复 + 噪声校准门控并在元层级零样本迁移 | 底层模型冻结；当前评测集中于 IMO-GradingBench 与同行评审 |
| 2026-12-07 | [PESCO-RSI](https://arxiv.org/abs/2612.11856) | 宪法式多阶 RSI（不可变 SHA-256 Ring 0 校验内核 + Order 1/2/3 可变层），以单次暴露留出、ONS 投注鞅、SAFFRON 在线 FDR 与七道急停控晋级 | Ring 0 安全锚由人工锁定，非无锚自举；尚未定位公开源码 |
| 2026-12-04 | [CoEvo-RSI (Long-Horizon)](https://arxiv.org/abs/2612.06756) | 40 轮长程模型—Harness 共演化动态任务路由（依据对手更新零校正效应与历史干预加权失败归因），防止全量轨迹互喂导致的坍塌与饱和 | 与 2026-10 同名论文（arXiv:2610.25078）系独立团队工作，已区分命名 |
| 2026-12-03 | [LoopEngine](https://arxiv.org/abs/2612.06147) | 仅用二值部署结果递归后训练通用机器人策略：成功自模仿 + 跨轮组内相对失败反馈，免去噪声较大的价值模型 | 外层训练算法固定；依赖部署期二值成败反馈 |
| 2026-11-30 | [WB-RSI](https://arxiv.org/abs/2611.41697) | 人形机器人全身操作自演化 Harness：以世界模型预测与主动感知执行，轮间将已验证经验与技能沉淀进记忆库摊销在线模型调用 | 底座模型、世界模型与底层控制器全部冻结 |

**12 月中旬方法论收敛方向：**
- **反过拟合与反附带退化成为一等公民**：`MDL-Gate + RSI-Verifier`、`ErrorBook-RSI` 与 `PESCO-RSI` 共同指出，普通开发集涨分极易被“省略测试的紧凑捷径”“截断假象”和“附带退化”掩盖，必须以信息论/随时有效统计门控和退化账本护栏兜底。
- **具身物理世界 RSI 快速成型**：`Real2Worlds2Real`、`GroundedRSI`、`WB-RSI` 与 `LoopEngine` 分别从仿真世界构建、物理 L0–L5 评测、世界模型记忆摊销与二值部署后训练四条路线推进具身自改进。

## 0.5 2026-12-14 前沿核验波次（2026-10-12—2026-12-09）

以下 12 条均经 arXiv 提交历史（以 v1 UTC 首发日定位）及 HTML/PDF 首页作者机构块直接核验，不声明独立实验复现：

| 首发日期 | 方法/原始来源 | 主要贡献 | 需要保留的限制 |
|---|---|---|---|
| 2026-12-09 | [RSI Meta-Analysis](https://arxiv.org/abs/2612.14864) | 首次汇总 55 项权重更新 RSI 研究（720 条序列）的配对对数优势比元分析：多轮 +0.35、在线 RL +0.63 | 所有预测区间均含负收益；三轮增量递减无加速；算力匹配对照普遍缺失 |
| 2026-12-04 | [MinRSI](https://arxiv.org/abs/2612.07676) | 无监督预热/蒸馏/奖励模型的极简二值校验 LoRA + Dr. GRPO，约 1/10 算力超过 ScafRSI | 限于固定 K12 数学语料；暴露出程序推理倒 U 轨迹与在线第 17 轮工具调用坍塌 |
| 2026-12-03 | [Waiting for Gödel](https://arxiv.org/abs/2612.06167) | 将自修改系统拆为 editor 与 target 配对检验“是否更会改进” | 验证任务分数普遍上升，但演化后的 editor 未稳定产出更优编辑（仅节省编辑 token） |
| 2026-11-29 | [GroundedRSI](https://arxiv.org/abs/2611.39595) | 在仿真六轴机械臂上按物理 RSI L0–L5 实测冻结模型文本 Harness 自改进 | 达 L3（主要学到请求经济性），L4 跨轮未决，L5 未成立；所有桌面碰撞均来自改进后 Harness |
| 2026-11-27 | [What Improves, Who Drives It](https://arxiv.org/abs/2611.37168) | 以“改进什么 × 谁驱动改进”双轴组织可靠 RSI 七大里程碑 | 综述与路线图框架，非新验证算法 |
| 2026-11-23 | [Real2Worlds2Real](https://arxiv.org/abs/2611.31098) | ASTRA 编排数字孪生/表亲构建、仿真策略学习与跨任务技能蒸馏 | 依赖外部仿真工具原语与视觉反馈，非无约束元改进器重写 |
| 2026-11-22 | [SELFWRITE](https://arxiv.org/abs/2611.29513) | 无梯度白盒自权重编辑：模型编写 Python 程序按激活对比构造低秩权重修改并交由后继继续编辑 | 依赖隐藏门控验证集（五代 DAPO-Math）；v1 首页未列作者机构，归属保持未核验 |
| 2026-11-20 | [MLEvolver](https://arxiv.org/abs/2611.28244) | 控制变量消融自研究 Harness 的上下文折叠（context folding）与选择性删除无用技能 | 骨干模型冻结；遗忘冗余技能比盲目堆叠规则更有效，但非元搜索规则自重写 |
| 2026-11-17 | [Modular Gated Harness Evolution](https://arxiv.org/abs/2611.22299) | 四类可编辑运行时组件 × 四阶段外循环框架，证明带门控模块化演化显著胜过无约束全量重写 | 冻结模型权重，实验聚焦 SWE-bench Lite |
| 2026-10-26 | [The Trinity](https://arxiv.org/abs/2610.36077) | Creator/Explorer/Evolver 沿能力树耦合模拟世界生成与 Harness 演化并开源 Trinity Studio v2 | 更新累积在固定能力树拓扑与冻结骨干模型之内 |
| 2026-10-23 | [HarnessMM (HarnessMinusMinus)](https://arxiv.org/abs/2610.32813) | 可执行决策图（EDG）+ 守卫决策复用 + 认证回调替换，用 RSI 压缩 Harness Token 开销 | Actor 权重冻结；需同时核算离线图搜索成本与部署收益 |
| 2026-10-12 | [SpecRSI](https://arxiv.org/abs/2610.16491) | 借鉴投机解码草拟-校验分离：内层 VATS 提前草拟后继，外层 GVO 在固定评估契约下更新改进器 | 单轮搜索内改进器冻结，外层真实评估器保持固定 |

**11—12 月最清晰的三条实证信号：**
1. **对“加速神话”的冷静定量检验**：[RSI Meta-Analysis](https://arxiv.org/abs/2612.14864)、[Waiting for Gödel](https://arxiv.org/abs/2612.06167) 与 [GroundedRSI](https://arxiv.org/abs/2611.39595) 从统计汇总、编辑器/目标解耦和物理安全三个独立维度说明：基准涨分 ≠ 改进器变强 ≠ 安全递归加速。
2. **权重自修改出现无梯度新范式与极简基线**：[SELFWRITE](https://arxiv.org/abs/2611.29513) 探索由模型直接编程写入低秩权重，[MinRSI](https://arxiv.org/abs/2612.07676) 证明去掉重脚手架反而能在更低算力下稳定演化，但也暴露长期在线工具坍塌。
3. **Harness 自改进进入“模块化门控 + 遗忘 + 成本压缩”工程深水区**：[Modular Gated Harness Evolution](https://arxiv.org/abs/2611.22299)、[MLEvolver](https://arxiv.org/abs/2611.28244)、[HarnessMM](https://arxiv.org/abs/2610.32813) 与 [SpecRSI](https://arxiv.org/abs/2610.16491) 共同指向受约束的小步模块化更新、主动清理无效经验以及评估/推理预算优化。

---

## 1. 历史基线波次（截至 2026-11-05，按真实首发日期倒序）

> 下表保留 2026-11-05 核验波次的原始记录与口径说明。优先使用 arXiv submission history 的 v1 日期。旧论文在窗口内发布新版本，记为“近期修订”，不混入“近期首发”。例如 DGM 首发是 2025-05-29；Hyperagents 的 2026-11-01 v2 是修订，首发是 2026-03-19。MetaRSI 的项目页 09-03 与论文首发 09-06 也分开。

| 首发日期 | 方法/原始来源 | 主要贡献 | 需要保留的限制 |
|---|---|---|---|
| 2026-11-02 | [CoworkOS](https://arxiv.org/abs/2611.03178) | 持久工作区、语义记忆、异步委派与共享应用状态；展示五轮自动后训练案例 | 研究运行时与后训练目标模型不同；不能称 Harness 已递归改写自身 |
| 2026-11-02 | [SelfImprove-Bench](https://arxiv.org/abs/2611.02797) | 探索、规划、推理任务；G0–G4 泛化阶梯与可生成难度 | 游戏实例提供可控评测，不代表开放世界通用性；它是 benchmark |
| 2026-10-31 | [CogRSI](https://arxiv.org/abs/2611.01113) | 推理原则演化、反事实测试、程序化规则审计 | 提高准确率与规则语义正确性不等价；这是负面证据的重要来源 |
| 2026-10-29 | [RSI-Dojo](https://arxiv.org/abs/2611.03698) | RSI-Craft 将研究产物转成 281 个可执行种子训练任务，再收集筛选轨迹训练 Agent | 更强教师轨迹属于外部知识贡献；训练会训练模型的模型尚不等于闭合后继链 |
| 2026-10-25 | [ParetoRSI-Gym](https://arxiv.org/abs/2610.34386) | 五领域数据搜索、筛选、SFT、评价循环，测平均收益与局部退化 | 固定模型/任务/工具/训练管线；平均提升不能遮盖能力向量退化 |
| 2026-10-23 | [RSI-Opt](https://arxiv.org/abs/2610.32026) | 跨训练保留 optimizer-agent 的 prompt、playbook、代码与调度 | 固定 meta-agent；标准化分数不是显著性或百分比收益；存在附录需复核的历史暴露记录 |
| 2026-10-23 | [RSIHub](https://arxiv.org/abs/2610.32253) | recipe/operator 可组合演化、保护评价接口、候选谱系和恢复 | 同一框架内方法排名会随设置改变，优化收益不总迁移到留出 |
| 2026-10-19 | [HarnessPro](https://arxiv.org/abs/2610.26770) | 固定生成测试、性能底线与 Pareto 三档 Harness | label-free 不等于真值已解决；费用分母与搜索总成本需分开 |
| 2026-10-18 | [CoEvo-RSI](https://arxiv.org/abs/2610.25078) | 历史 Harness 与模型 checkpoint 双向继承、合并和轨迹 SFT | 需要交叉冻结才能隔离模型/框架/预算贡献 |
| 2026-10-15 | [R2Orch](https://arxiv.org/abs/2610.22740) | 研究编排与轨迹/优化机制；详细结构见训练专题 | 本次监督未独立复核全文，细节以继承证据为界 |
| 2026-10-13 | [AReaL-RSI](https://arxiv.org/abs/2610.18083) | 研究角色、条件化经验分享、campaign 后的技能与方向更新 | 骨干冻结；更多并行资源和角色机制要做独立成本归因 |
| 2026-10-09 | [Harness²](https://arxiv.org/abs/2610.14224) | 在线 probe、持久化改进经验，后续任务继续利用 | 经验继承不是把上一任务完整配置机械复制过去 |
| 2026-09-28 | [RSI-Master](https://arxiv.org/abs/2609.35561) | Experiment OS 约束动作；Reviewer-guided 研究 DAG 抑制方向锁定 | 0% hacking 是作者协议下的报告，不是任意攻击下的证明 |
| 2026-09-25 | [DCE + SRCL](https://arxiv.org/abs/2609.30652) | privileged teacher 随 student 更新，补充短且验证过的自改写 | 教师看到答案；没有外部教师不意味着无外部监督 |
| 2026-09-21 | [RRSI](https://arxiv.org/abs/2609.24972) | 编辑预算退火、历史探索、critic 与 pruner | 正则化缓解过拟合，不能据此证明任意任务泛化 |
| 2026-09-17 | [SoL-Pi](https://arxiv.org/abs/2609.20519) | 自动研究筛选可复用低开销 Harness 机制 | token traffic、API 费用与墙钟不是一个指标 |
| 2026-09-14 | [Dream-RSI](https://arxiv.org/abs/2609.14858) | 用发现历史树回放优化探索策略，再进入在线发现 | 支持集内评价；不是神经世界模型训练 |
| 2026-09-06 | [MetaRSI / RSI²](https://arxiv.org/abs/2609.06396) | 数据、Harness、模型三算子，顺序/提案双轴与跨 term 元调度 | 开放科学是议程；验证主要仍在代码与闭式科学，最外层冻结 |
| 2026-07-30 | [Frontis-MA1 / OpenRSI](https://arxiv.org/abs/2607.28568) | 学习 Draft/Improve/Debug/Crossover 等工程算子，结合长时搜索 | 搜索收益和模型能力分别测；完整研究机器未由最终成绩自动证明 |

更早的窗口内方法包括 Yunjue（01-26）、Hyperagents（03-19）、SkillMOO（04-10）、GenericAgent（04-18）、COS-PLAY（04-22）、AHE（04-28）、Skill1（05-07）、RHO（06-04），以及 S3Gym、Aspire、HarnessDev 等支撑环境。逐篇入口和层级见[动态方法索引](../../index.html#methods)、[方法数据](../../data/atlas-methods.json)和四个专题。

## 2. 五个发展趋势，不是五条已证明定律

### 单对象编辑 → 多对象协调

CoEvo-RSI、MetaRSI 与 Frontis-MA1 把权重、执行结构、数据与改进过程连起来。价值是减少组件不匹配；代价是解释更难。下一步必须以交叉冻结、消融和同预算继续实验替代整机排行榜。

### 获得高分 → 持久迁移与规则正确性

RRSI、CogRSI、SelfImprove-Bench 分别检验泛化、语义与难度迁移。它们说明训练集进步、留出进步、原则正确和长期稳定是不同坐标。

### 验证更便宜 → 验证本身也需要审计

Dream-RSI 的历史回放、RHO 的自偏好、HarnessPro 的生成测试降低选择成本，但引入支持集限制和内生偏差。降低成本不能改变“最终必须独立验收”的要求。

### 单次研究 → 经验与实验制度继承

AReaL-RSI、RSI-Master、Harness²、RSI-Opt 把可重用经验、研究谱系、代码或决策程序作为资产。下一步要对比同量独立提案，隔离继承与更大预算。

### 任务分数 → 多领域 Pareto 与全生命周期收益

ParetoRSI-Gym 与 HarnessPro 强调退化、费用和预算；平均涨分不足以决定生产发布。真实部署还需时延、价格漂移、事故风险、维护和回滚边界。

## 3. 本次核验新增的纠偏与优化建议

1. **MetaRSI 日期纠偏：** 项目日 09-03 不写成论文 v1；使用 submission history 的 09-06。
2. **最新程度纠偏：** CogRSI 的编号是 2611，但首发是 10-31；RSI-Dojo 的编号是 2611，但首发是 10-29。
3. **层级纠偏：** RSI-Opt 的演化策略不是固定 meta-agent 自修改。保留冻结边界，避免标题驱动的 L3 宣传。
4. **收益纠偏：** 作者实验、自动目录、HTML 动画、本文建议分别管理；动画不生成任何“性能上涨”模拟数据。
5. **知识组织优化：** 从巨型论文清单转向“问题—持久对象—更新算子—反馈—冻结边界—迁移”六列机制卡。
6. **阅读优化：** 先读算法手册，再在感兴趣路线下进入长专题；不要求读者先翻几千条链接。

## 4. 证据层级与未完成项

- 日期/摘要直接复核清单见[primary-verification.json](../../data/primary-verification.json)。
- 原有专题的逐条正文阅读记录见[research/](research/)。这证明文档作者先前所记录的阅读范围，不是当前监督者的重新全文审阅。
- RSI-Opt 本次读到方法 §3 与相关正文片段；未完成全部附录、图表图像或复现实验核对。
- 其他近期条目在数据中保留继承阅读级别，未直接复核的条目不升级为本次已审。
- 首发窗口内未必每个月都有精选条目；不为了填月份制造方法。研究搜索可能遗漏未索引稿件、不同术语和非 arXiv 来源。
