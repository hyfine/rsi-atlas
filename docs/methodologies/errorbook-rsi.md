# ErrorBook-RSI：双账本错误书 + 外科修复：根治 RSI 中的“附带退化失控”

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](errorbook-rsi.html) · [原始论文 (arxiv:2612.16674)](https://arxiv.org/abs/2612.16674) · [官方仓库](https://github.com/zampttt/rsi-recursion-audit)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2026-12-10 |
| 核验机构 / 发布者 | 哈尔滨工业大学 · 哈工大北京研究院 · 腾讯 |
| 归属家族 | C / D / E / F |
| 递归深度坐标 | L3 (Zero-Shot Meta Transfer) |
| 核心特色 | 同起点审计揭示 HyperAgents 附带退化黑洞 → 双账本（待修退化 vs 待保收益）+ 单步外科修复 + 噪声校准门控 |

## 1. 一语中的：为什么这个方法值得深读？

切中 2026 年底 RSI 最痛的实证发现：演化后的元智能体虽然更能攻克新题（16.3% vs 10.5%），却把原本做对的题改错 17.8% 导致留出净退步！ErrorBook-RSI 把父子逐题差异编译为“退化修复账本 + 收益保护账本”，执行定点外科修复并在元层级（EB-Meta）实现零样本跨领域迁移。

> **English summary:** Exposes an asymmetric failure in HyperAgents (higher newly-solved rate cancelled by uncontrolled collateral regressions), then introduces a Two-Ledger Error Book + surgical repair + noise-calibrated gate transferring zero-shot at the meta level.

## 2. 运行架构图（Runtime Architecture）

![ErrorBook-RSI 运行架构图](../../pics/methodologies/errorbook-rsi-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](errorbook-rsi.html?view=arch)

- **可变持久对象：** 任务级（EB-Task）：任务智能体代码与 Error Book；元级（EB-Meta）：领域无关的元改进器源码
- **冻结与安全边界：** 底层基础模型权重；盲测留出集与同起点噪声标定基线；锁定搜索预算

## 3. 六阶段执行流程图（Execution Flow）

![ErrorBook-RSI 执行流程图](../../pics/methodologies/errorbook-rsi-flow.svg)

[交互式播放每一步执行回流 →](errorbook-rsi.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **生成候选与配对跑分** | 由当前父代产出候选修改，并在同批评估题上对比父代与候选逐题结果。 |
| STEP 02 | **编译双账本 Error Book** | 拆出“父对子错（待修退化）”与“父错子对（待保收益）”两份结构化账本。 |
| STEP 03 | **单步定点外科修复** | 对照双账本执行一次精准补丁修复，专门消除附带退化而不破坏新获能力。 |
| STEP 04 | **噪声校准门控** | 结合预先测量的模型自噪声尺度判定真实净提升，拒绝噪声带内的虚假涨分。 |
| STEP 05 | **盲测验证与留档** | 晋级版本成为下一代父代，在完全隔离的盲测集审计净收益与退化率。 |
| STEP 06 | **EB-Meta 元层递归** | 在锁定预算下用相同反退化机制演化元改进器自身，并零样本迁移至未见任务领域。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** EB-Task 在 IMO-GradingBench 击败贪心选择（8 胜 2 平 0 负，+3.6pp，p=0.0039），三代 Peer Review 退化降 4.0pp；EB-Meta 仅在 Peer Review 演化却将未见父代超额损失砍掉近 90% 并零样本迁移至 IMO-GradingBench（作者报告）。
- **关键局限与审慎边界：** 当前实验聚焦 IMO-GradingBench 与 Peer Review 评审任务，底层模型权重冻结，对大型多文件软件仓库的泛化仍待进一步验证。
