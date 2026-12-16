# SpecRSI：投机草拟—校验分离：用 VATS 树搜索 + GVO 外层学习打破评测预算瓶颈

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](specrsi.html) · [原始论文 (arxiv:2610.16491)](https://arxiv.org/abs/2610.16491) · [官方仓库](https://github.com/SpecRSI-GPR/SpecRSI)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2026-10-12 |
| 核验机构 / 发布者 | 腾讯 AMS · 小红书 · 中国科学院大学 · 北京大学 · 腾讯混元 · 北航 |
| 归属家族 | D / E / F |
| 递归深度坐标 | L3 (Outer GVO Improver) |
| 核心特色 | 把投机解码思想搬进 Agent 演化：父代未跑完全量评测即提前草拟后继，但严格只采纳完整验证合格版本 |

## 1. 一语中的：为什么这个方法值得深读？

直击 RSI 最大工程瓶颈——全量评估每一步中间候选会迅速烧干预算，而步数太少又错过跨步组合收益。SpecRSI 内层用验证感知树搜索（VATS）动态权衡“继续草拟”与“补做校验”，外层用群体校验优化（GVO）在冻结真实评估契约下更新改进器。

> **English summary:** Breaks the evaluation-budget bottleneck by decoupling speculative drafting from verified adoption: inner VATS allocates budget between drafting and checks, while outer GVO updates the improver from completed searches under a fixed verification contract.

## 2. 运行架构图（Runtime Architecture）

![SpecRSI 运行架构图](../../pics/methodologies/specrsi-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](specrsi.html?view=arch)

- **可变持久对象：** 内层：草拟/验证中的 Agent 搜索树与采纳版本；外层：改进器策略（轮间由 GVO 更新）
- **冻结与安全边界：** 单轮搜索期间改进器冻结；真实外部评估器与校验契约全程冻结

## 3. 六阶段执行流程图（Execution Flow）

![SpecRSI 执行流程图](../../pics/methodologies/specrsi-flow.svg)

[交互式播放每一步执行回流 →](specrsi.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **预测续跑回报** | VATS 根据当前搜索树节点的部分评估与方差，估计继续草拟与补齐校验的预期净回报。 |
| STEP 02 | **投机草拟后继** | 无需等待父代跑完全部测试，提前延伸多步修改链以探索深层协同改进。 |
| STEP 03 | **按需分配真实验证** | 仅对高潜力草拟路径补齐剩余真实评估调用，把昂贵评测集中在胜率最高分支。 |
| STEP 04 | **严格全检采纳** | 草拟不等于采纳——只有跑完全部真实评估且满足合格条件的版本才能取代 incumbent。 |
| STEP 05 | **收集完整搜索反馈** | 一轮搜索结束后汇总全部草拟、剪枝与验证结果，保持真实评估契约不变。 |
| STEP 06 | **GVO 轮间更新改进器** | 外层群体校验优化（GVO）更新改进器参数/策略，提升下一轮投机草拟命中率并迁移跨骨干。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** 等评估调用预算下：5 项科学优化终端收益超 Janus 60.0%–96.3%、AUBC 提升 32.1%–91.6%；跨 20 个骨干模型领先 MetaRSI-v1 1.30–2.70pp；SWE-Pro 胜率 +6.0pp 且省 9.2% token（作者报告）。
- **关键局限与审慎边界：** 单轮搜索内改进器不在线自改；依赖可靠且固定的真实评估契约兜底；本次未执行公开仓库实验复现。
