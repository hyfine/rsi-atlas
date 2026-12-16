# MetaRSI / RSI²：数据 × Harness × 模型三算子联合编排与跨周期元调度器

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](metarsi.html) · [原始论文 (arxiv:2609.06396)](https://arxiv.org/abs/2609.06396)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2026-09-06 |
| 核验机构 / 发布者 | CosmosMind（发布机构） |
| 归属家族 | A / B / C / D / F |
| 递归深度坐标 | L3 (Paired Continuation) |
| 核心特色 | 统一 Data-RSI / Harness-RSI / Model-RSI 三算子内核 + 顺序/提案双轴元更新 + 同起点配对续跑检验 |

## 1. 一语中的：为什么这个方法值得深读？

率先在统一内核中协调“改数据、改 Harness、改模型权重”三类算子，并用“同起点、同预算的跨周期配对续跑实验”正面检验元更新后的改进器是否真的比未更新改进器更会改（第二周期 +7.2 vs +4.9；五周期累计 +26.2 vs +20.7，同时诚实披露边际收益递减）。

> **English summary:** Unifies Data-, Harness-, and Model-RSI under one loop kernel whose meta-policy adapts operator schedules and proposals, explicitly testing meta-improvement via same-start budget-matched paired continuations.

## 2. 运行架构图（Runtime Architecture）

![MetaRSI / RSI² 运行架构图](../../pics/methodologies/metarsi-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](metarsi.html?view=arch)

- **可变持久对象：** 数据算子产物、Harness 配置与模型检查点；内层算子顺序与提案策略；跨 term 元调度策略
- **冻结与安全边界：** 最外层元更新规则与系统框架；评估协议与留出验收边界（非无锚完全自举）

## 3. 六阶段执行流程图（Execution Flow）

![MetaRSI / RSI² 执行流程图](../../pics/methodologies/metarsi-flow.svg)

[交互式播放每一步执行回流 →](metarsi.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **初始化联合状态** | 统一封装当前数据池 D_t、执行框架 H_t 与模型参数 M_t 及当前元调度策略。 |
| STEP 02 | **按序触发 D/H/M 算子** | 依据当前顺序轴与提案策略调用 Data-RSI、Harness-RSI 或 Model-RSI 生成候选修改。 |
| STEP 03 | **统一沙箱校验晋级** | 在受控预算下实测候选系统状态，保留有效更新并记录各算子真实边际贡献。 |
| STEP 04 | **周期末元复盘** | 汇总整个 Term 的算子成败与协同效应，识别组件失配与低效顺序。 |
| STEP 05 | **双轴元策略更新** | 同时修订“先改谁后改谁”的算子顺序轴与各算子内部的提案策略轴。 |
| STEP 06 | **配对续跑检验** | 从同一检查点与相同预算分别运行新旧改进器，量化元改进真实增益与边际递减。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** 同起点同预算配对续跑：元更新后第二周期增益 7.2 点 vs 未更新 4.9 点，五周期累计 26.2 vs 20.7，但两条路径均呈现边际收益递减（作者报告，未独立复现）。
- **关键局限与审慎边界：** 最外层控制律冻结；验证仍以代码与闭式科学任务为主，距离开放世界科学发现仍有鸿沟；项目页 09-03 与论文 v1 09-06 口径需区分。
