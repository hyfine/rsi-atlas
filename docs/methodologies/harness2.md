# Harness²：开放世界无标答双层递归：任务内对照探测 + 跨任务经验库

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](harness2.html) · [原始论文 (arxiv:2610.14224)](https://arxiv.org/abs/2610.14224) · [官方仓库](https://github.com/google-research/harness2)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2026-10-09 |
| 核验机构 / 发布者 | Northwestern University · Google Cloud AI Research |
| 归属家族 | C / D / F |
| 递归深度坐标 | L2 (Context Library) |
| 核心特色 | 无真值 Propose–Probe–Compose 行为对照 + 跨任务经验库（但每项新任务仍从干净 H0 重启防过拟合） |

## 1. 一语中的：为什么这个方法值得深读？

直面真实世界“没有在线评分器和标准答案”的难题：任务内同时提出跨域通用（Invariant）与领域专用（Domain）两路修改并实际探测行为差异，再选择性组合；任务后把有实证支持的改动写入经验库，下个任务从公共基线 H0 启动并按需检索，兼顾跨任务积累与防特化污染。

> **English summary:** Solves label-free open-world tasks via contrastive Propose–Probe–Compose over invariant and domain candidates, persisting evidence-backed lessons into an improvement library while resetting each new task from common baseline H0.

## 2. 运行架构图（Runtime Architecture）

![Harness² 运行架构图](../../pics/methodologies/harness2-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](harness2.html?view=arch)

- **可变持久对象：** 任务内：8 类 Harness 组件（提示/护栏/记忆/技能/工具引导/脚本/子智能体/中间件）；跨任务：可执行 Harness 库与 EXPERIENCE.md
- **冻结与安全边界：** 执行模型与编辑模型权重；阶段指令与决策规则；公共起点基线 H0；在线严禁接触评分器或答案

## 3. 六阶段执行流程图（Execution Flow）

![Harness² 执行流程图](../../pics/methodologies/harness2-flow.svg)

[交互式播放每一步执行回流 →](harness2.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **H0 参考执行** | 新任务统一从公共基线 H0 启动运行，获得初始轨迹与交付物作为行为对照基点。 |
| STEP 02 | **INV / DOM 双轨提案** | 按需检索经验库后，分别提出跨域通用（Invariant）和领域专用（Domain）可执行 Harness 修改。 |
| STEP 03 | **匹配环境探测** | 在相同任务、模型与沙箱下真实运行各候选，直接对比行为差异而非靠纯文字打分。 |
| STEP 04 | **对照组合执行** | 依据全部轨迹与产物差异，合并有效部分、选用单候选或安全保留 H0，并再次实跑交付。 |
| STEP 05 | **预算扩展与匿名择优** | 并行 k 路生成多组独立组合交付物，当 k>1 时由匿名选择器仅凭产物质量返回最终结果。 |
| STEP 06 | **证据门控入库** | 复盘任务内改动，仅将有执行对照支持的组件与经验写入 Library（严禁写入评分信息），反哺未来任务。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** GLM-5 / OpenCode（k=1）：WorkBuddy-Bench 64.2 → 75.7（+11.5），LAB Partial 59.6% → 71.4%（+11.8pp）；k=5 并行预算再涨 2.9–6.7 点；去掉经验库 WorkBuddy 掉 3.1 点（作者报告，未独立复现）。
- **关键局限与审慎边界：** 行为对照不等于正确性证明（共享模型偏见可能误导多候选）；k 增大带来多倍执行开销；第二层递归更新的是上下文经验库而非重写改进算法。
