# AlphaEvolve：演化程序数据库 + 级联自动验证器驱动科学算法发现

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](alphaevolve.html) · [原始论文 (arxiv:2506.13131)](https://arxiv.org/abs/2506.13131)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2025-06-16 |
| 核验机构 / 发布者 | Google DeepMind |
| 归属家族 | D / F |
| 递归深度坐标 | L1 / L2 (Program + Meta-Prompt) |
| 核心特色 | 可演化代码区块 Diff + MAP-Elites 多样性程序库 + 廉价到昂贵的级联验证 + 独立元提示演化库 |

## 1. 一语中的：为什么这个方法值得深读？

将 FunSearch 升级为工程级全文件程序演化引擎：协同快模型（广度探索）与强模型（深度突破）生成 Diff，通过级联验证器过滤低效解并同时优化多目标指标，已发现刷新 56 年纪录的 4×4 复矩阵乘法算法并直接优化 Google 数据中心调度与 TPU/Gemini 训练算子。

> **English summary:** Scales LLM evolutionary search to full multi-function codebases with fast/frontier model ensembles, MAP-Elites diversity, evaluation cascades, and optional meta-prompt co-evolution—discovering new matrix multiplication and systems kernels.

## 2. 运行架构图（Runtime Architecture）

![AlphaEvolve 运行架构图](../../pics/methodologies/alphaevolve-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](alphaevolve.html?view=arch)

- **可变持久对象：** 人工标注的 EVOLVE-BLOCK 可变程序源码、演化程序数据库；可选的独立元提示（Meta-Prompt）数据库
- **冻结与安全边界：** Gemini 底层模型权重；人工编写的确定性自动评估函数与级联测试边界；外层分布式调度框架

## 3. 六阶段执行流程图（Execution Flow）

![AlphaEvolve 执行流程图](../../pics/methodologies/alphaevolve-flow.svg)

[交互式播放每一步执行回流 →](alphaevolve.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **采样父代与灵感** | 从 MAP-Elites 程序库抽取高分父程序与若干高多样性灵感程序，并载入当前提示模板。 |
| STEP 02 | **异构模型生成 Diff** | 混合调度低延迟模型与高推理模型，以 SEARCH/REPLACE Diff 形式提出局部算法改写。 |
| STEP 03 | **应用并语法检查** | 将 Diff 精准注入 EVOLVE-BLOCK，第一时间拦截语法与运行时崩溃。 |
| STEP 04 | **级联自动评估** | 由廉价快测逐步升级至昂贵完整验证，在多指标（正确性/速度/复杂度）上打分。 |
| STEP 05 | **多维档案更新** | 依据得分与行为特征写入程序数据库，保留帕累托前沿与跨岛多样性。 |
| STEP 06 | **元提示协同演化** | 可选地根据下游生成成功率演化 Meta-Prompt 数据库，提升后续轮次提案命中率。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** 发现 48 次标量乘法的 4×4 复矩阵乘法算法（打破 Strassen 1969 记录），提升 Gemini 关键算子速度 23% 与 Google 集群调度效率 0.7%（作者报告，未独立复现）。
- **关键局限与审慎边界：** 强依赖可编程、低延迟且防作弊的确定性自动评估器；属于“固定外层优化器驱动的程序发现”，不等于模型自主改写自身训练算法。
