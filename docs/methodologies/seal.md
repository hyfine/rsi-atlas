# SEAL：自编辑生成 × 测试时 LoRA 权重更新 × 外层强化学习闭环

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](seal.html) · [原始论文 (arxiv:2506.10943)](https://arxiv.org/abs/2506.10943) · [官方仓库](https://github.com/Continual-Intelligence/SEAL)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2025-06-12 |
| 核验机构 / 发布者 | MIT (Massachusetts Institute of Technology) |
| 归属家族 | A / B / F |
| 递归深度坐标 | L2 / L3 (Weight Self-Edit RL) |
| 核心特色 | 模型自己生成“自适应训练数据 + 微调超参指令（Self-Edit）”，以外层下游得分反过来 RL 训练“怎么写 Self-Edit” |

## 1. 一语中的：为什么这个方法值得深读？

参数级自改进（Family A）的经典范式：将“知识吸收 / 少样本适应”拆成内层梯度更新 θ′=SFT(θ, e) 与外层强化学习（ReST-EM）——不再靠人工写合成数据配方，而是让模型通过真实权重更新后的下游评测回报，学会如何给自己构造最有效的训练样本与学习率。

> **English summary:** Canonical Family-A paradigm coupling inner-loop LoRA fine-tuning θ′=SFT(θ, e) with outer-loop RL (ReST-EM), teaching the model to author optimal synthetic training data and hyperparameters for its own weight updates.

## 2. 运行架构图（Runtime Architecture）

![SEAL 运行架构图](../../pics/methodologies/seal-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](seal.html?view=arch)

- **可变持久对象：** 内层：任务特化 LoRA 权重 θ′；外层：负责生成 Self-Edit 的模型权重 θ
- **冻结与安全边界：** 内层 SFT/LoRA 优化算法本身（仍由 SGD 写入权重）；外层 ReST-EM 训练协议与下游验证任务集

## 3. 六阶段执行流程图（Execution Flow）

![SEAL 执行流程图](../../pics/methodologies/seal-flow.svg)

[交互式播放每一步执行回流 →](seal.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **读入新知识/任务** | 给定一段新文章或少样本推理示例，要求模型把能力内化进自身权重。 |
| STEP 02 | **采样多组 Self-Edit** | 当前策略 θ 生成候选 Self-Edit（包含自拟训练样本、改写逻辑或 LoRA 超参配置）。 |
| STEP 03 | **内层 LoRA SFT 更新** | 对每条 Self-Edit 执行梯度微调 θ′=SFT(θ, e)，得到独立候选权重。 |
| STEP 04 | **脱上下文下游验证** | 移除原始文章提示，直接用 θ′ 回答验证问题，计算每个 Self-Edit 的真实增益奖励。 |
| STEP 05 | **筛选正向编辑轨迹** | ReST-EM 过滤掉无增益或退化的 Self-Edit，仅保留带来实质提升的生成轨迹。 |
| STEP 06 | **外层强化更新 θ** | 在保留的高回报 Self-Edit 上更新生成器 θ，使下一代模型更擅长自我教学。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** 知识内化（SQuAD 无原文问答）准确率从 33.5% 提升至 47.0%（超越 GPT-4.1 合成数据）；ARC 少样本自适应从 20% 提升至 72.5%（作者报告，未独立复现）。
- **关键局限与审慎边界：** 持续多轮自编辑存在灾难性遗忘；外层 RL 每条样本都需触发完整内层微调+评测，算力开销显著；参数更新仍委托 SGD 执行。
