# Evo²：权重—Harness 共演化：把“搜索历史”转化为改进器自身权重

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](evo2.html) · [原始论文 (arxiv:2610.13025)](https://arxiv.org/abs/2610.13025)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2026-10-09 |
| 核验机构 / 发布者 | Google DeepMind · UIUC |
| 归属家族 | A / D / F |
| 递归深度坐标 | L3 (Evolver Weights) |
| 核心特色 | 共享参数双角色策略（Proposer + Reflector）+ EvoTIDE 轨迹回收（编辑提取/前缀续写）+ 交错双角色 GRPO |

## 1. 一语中的：为什么这个方法值得深读？

多数 Harness 演化只保存演化出的代码而让改进器原地踏步；Evo² 用同一套可训练参数轮流担任提议者与反思者，把树搜索与跨分支策略移植（Crossover）中验证有效的修改轨迹经 EvoTIDE 回收后做 SFT + 交错 GRPO，使“负责改 Harness 的模型”自身越改越强。

> **English summary:** Most harness evolution leaves the optimizer static; Evo² trains a shared-parameter Proposer/Reflector via EvoTIDE (trajectory recovery → SFT → interleaved GRPO) so the evolver itself improves across rounds while keeping the task executor frozen.

## 2. 运行架构图（Runtime Architecture）

![Evo² 运行架构图](../../pics/methodologies/evo2-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](evo2.html?view=arch)

- **可变持久对象：** 共享 Proposer/Reflector 策略权重 θ；Harness 搜索树与多深度父代池；跨分支供体策略库
- **冻结与安全边界：** 任务执行器 M_exec 权重全程冻结；训练轮内用冻结配对快照稳定双角色互评；外部任务评估器固定

## 3. 六阶段执行流程图（Execution Flow）

![Evo² 执行流程图](../../pics/methodologies/evo2-flow.svg)

[交互式播放每一步执行回流 →](evo2.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **采样父 Harness** | 从多深度父代池采样（根节点永久保留固定比例，非根按 ε+\|V−0.5\| 加权以聚焦不确定区）。 |
| STEP 02 | **Type A 自主编辑** | 共享策略以 Proposer 提示阅读父源码与历史指标，独立提出代码修改并在冻结 Executor 上评估。 |
| STEP 03 | **Reflector 深度诊断** | 切换至 Reflector 提示审查源码、Diff、分数变化与失败轨迹，决策 revise、crossover 或 keep。 |
| STEP 04 | **Type B 定向/跨分支移植** | Proposer 执行定向修改或把供体分支的机制适配到受体代码，再次经冻结 Executor 实测验证。 |
| STEP 05 | **EvoTIDE 轨迹回收** | 从非规范输出中抽取可应用 Diff，对中途出错后缀回退至最后有效前缀续写，仅保留通过实测的轨迹。 |
| STEP 06 | **SFT + 交错双角色 GRPO** | 用冻结配对快照稳定互评，以任务增益计算 Proposer/Reflector 组内优势并共同更新 θ，开启下一轮搜索。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** 固定 Qwen3.8-27B executor：Polyglot held-out pass@1 达 82.1%（最强基线 GEA 62.6%）；SWE-bench Verified 48.3%（HGM 41.0%）；同搜索框架消融中训练 evolver 权重单独带来 Polyglot +16.3 点与 LoCoMo +9.3 点（作者报告，未独立复现）。
- **关键局限与审慎边界：** 被训练的是 evolver 而非任务 executor；依赖外部可执行测试评分；推理成本分析未包含搜索与 RL 全研发开销；官方源码尚未公开。
