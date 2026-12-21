# Anthropic RSI Pace Model：宏观 RSI 经济学动力学：四参数净反馈比、短板效应与前沿调控政策

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](anthropic-rsi-pace.html) · [原始论文 (anthropic:wp-2026-04)](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2026-12-10 |
| 核验机构 / 发布者 | Anthropic · Stanford GSB · The Anthropic Institute |
| 归属家族 | E / F |
| 递归深度坐标 | Macro L2–L3 (R&D Feedback) |
| 核心特色 | 净反馈比 (λ·s_K·θ)/β ≷ 1 + CES 算力弹性上升 + Baumol 短板转移 + 新模型研发等待期 τ 政策仿真 |

## 1. 一语中的：为什么这个方法值得深读？

用宏观内生增长理论把 Anthropic 内部 AECI 指数斜率翻倍（15.3→32.3 分/年）拆解为外生投入与内生正反馈两股力量：指出即便尚未达成全自动无人 L3，AI 接管部分研发释放人类聚焦短板就足以加速；并证明在爆发体制下，把新模型投入研发前等待 1 个月的延迟效果等同于永久冻结算力与研究员。

> **English summary:** Applies endogenous-growth economics to Anthropic’s AECI slope doubling (15.3→32.3 pts/yr), showing rapid acceleration occurs even before full automation and that in explosive regimes a 1-month waiting period before using new models for AI R&D equals permanently freezing compute and researchers.

## 2. 运行架构图（Runtime Architecture）

![Anthropic RSI Pace Model 运行架构图](../../pics/methodologies/anthropic-rsi-pace-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](anthropic-rsi-pace.html?view=arch)

- **可变持久对象：** AI 能力存量 Q_t（对数映射到 AECI）；有效研发算力 Q_t K_t 与任务自动化边界 i_t*；算力弹性 s_K(t) 与加权短板弹性 θ̄_t
- **冻结与安全边界：** 想法生产函数结构参数（λ、β）与任务比较优势分布；外生投入趋势（算力 5×/年、研究员 2×/年，除 §6 政策干预外）

## 3. 六阶段执行流程图（Execution Flow）

![Anthropic RSI Pace Model 执行流程图](../../pics/methodologies/anthropic-rsi-pace-flow.svg)

[交互式播放每一步执行回流 →](anthropic-rsi-pace.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **拟合 AECI 拐点** | 从 18 个内部模型测得 2025-10 后斜率由 15.3 跃至 32.3 分/年，平均加速度 0.48/年。 |
| STEP 02 | **约束识别外生与反馈** | 利用 0.48 = λg_κ + b̃·ΔAECI 权衡：λ 越小越需强正反馈解释加速，恒定弹性分界在 λ≈0.35。 |
| STEP 03 | **引入上升算力弹性** | 基于 CES 任务微观基础令 s_Kt 随有效算力升向 1，爆发条件松弛为 λ>β，94% 破 300。 |
| STEP 04 | **叠加短板任务瓶颈** | 引入异质性 θ_i 与互补弹性 σ_τ<1，触发先冲刺后收敛的 Baumol 算力转移路径。 |
| STEP 05 | **仿真调控政策杠杆** | 对比冻结算力/研究员（爆发仅延 3.4 月）与新模型等待期 τ（3 月等待延 7.9 月且消奇点）。 |
| STEP 06 | **重采样稳健性审计** | 1,000 次基准重采样给出 95% CI（1.7×–2.6× → 39%–96%），并显式列出四大误导风险。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** 无调控时 216 组情景中 69%（上升弹性 94%、恒定弹性 44%，95% CI 为 39%–96%）在 2028 年底前破 AECI 300；爆发情形下 1/2/3 月等待期推迟 3.4/5.9/7.9 月，永久冻结仅推迟 3.4 月，冻结+3 月等待将占比压至 20%（完整中文精读见 docs/zh/15_Anthropic_RSI_Economic_Model.md）。
- **关键局限与审慎边界：** 网格占比不是主观概率；AECI 聚焦可验证基准且联合估计难度存在函数形式误差；智力爆炸不等于近期 GDP 或物理世界同步爆炸；生产函数可能发生结构突变。
