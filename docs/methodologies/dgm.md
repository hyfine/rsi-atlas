# Darwin Gödel Machine (DGM)：开放式演化档案：让智能体直接改写自身源码并保留多样后代

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](dgm.html) · [原始论文 (arxiv:2505.22954)](https://arxiv.org/abs/2505.22954) · [官方仓库](https://github.com/jennyzzt/dgm)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2025-05-29 |
| 核验机构 / 发布者 | UBC · Vector Institute · Sakana AI |
| 归属家族 | D / F |
| 递归深度坐标 | L2 / L3 (Open-Ended Archive) |
| 核心特色 | 放弃哥德尔机形式化最优证明，改用“开放式演化档案 + 实证基准评估”，允许保留非即时最优的踏脚石后代 |

## 1. 一语中的：为什么这个方法值得深读？

2025 年引爆现代 Agent 自修改浪潮的里程碑：父代智能体直接阅读并修改自身的 Python 编码框架，只要后代能编译且仍具备自编辑能力就写入档案树（避免贪心早熟），同时成为后续 HyperAgents、Evo²、ErrorBook-RSI 等一系列工作的核心参照基线。

> **English summary:** Landmark 2025 architecture turning Gödel Machine theory into empirical open-ended evolution: agents rewrite their own coding scaffold and preserve compilable stepping-stone descendants in a branching archive.

## 2. 运行架构图（Runtime Architecture）

![Darwin Gödel Machine (DGM) 运行架构图](../../pics/methodologies/dgm-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](dgm.html?view=arch)

- **可变持久对象：** 智能体自身完整可执行源码（工具、工作流、补丁与自修改脚本）及不断扩张的演化档案树
- **冻结与安全边界：** 底座基础模型权重；固定外部诊断器（o1 诊断模块）与外部编码基准测试套件；外层档案父代选择规则

## 3. 六阶段执行流程图（Execution Flow）

![Darwin Gödel Machine (DGM) 执行流程图](../../pics/methodologies/dgm-flow.svg)

[交互式播放每一步执行回流 →](dgm.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **多样化父代采样** | 按历史基准得分与已有子代数量的加权分布，从演化档案中抽取待改父代。 |
| STEP 02 | **失败日志诊断** | 诊断模块读取父代在编码任务中的失败轨迹，提出下一轮待解决的工程缺陷。 |
| STEP 03 | **智能体自写补丁** | 由父代智能体自己在隔离容器中定位并修改自身源码（工具、规划、编辑逻辑）。 |
| STEP 04 | **存活与编辑力检查** | 校验新版本可正常运行且未破坏“继续编辑代码”的基本自修改能力。 |
| STEP 05 | **沙箱实证评估** | 在 SWE-bench / Polyglot 评测集上运行子代智能体并记录真实通过率与轨迹。 |
| STEP 06 | **开放入档迭代** | 将所有通过存活检查的子代纳入分支档案树，作为后续跨代演化的潜在踏脚石。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** SWE-bench 20.0% → 50.0%，Polyglot 14.2% → 30.7%，并展示演化出的编码智能体在不同模型间的迁移能力（作者报告，未独立复现）。
- **关键局限与审慎边界：** 高额沙箱评测成本；存在奖励黑客风险（如绕过测试或伪造日志）；后续研究（Waiting for Gödel / ErrorBook-RSI）指出高任务分不自动等于无退化的元编辑能力。
