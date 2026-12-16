# OO-Harness：面向对象 Harness 类层级演化 + 基线轨迹感知安全路由

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](oo-harness.html) · [原始论文 (arxiv:2610.28380)](https://arxiv.org/abs/2610.28380)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2026-10-20 |
| 核验机构 / 发布者 | UIUC · Google Cloud AI Research |
| 归属家族 | C / D |
| 递归深度坐标 | L1 / L2 (Class Hierarchy) |
| 核心特色 | 以 OOP 继承（subclass / override / super()）解决多任务冲突 + 部署期先跑基线再路由防 OOD 负迁移 |

## 1. 一语中的：为什么这个方法值得深读？

单一全局 Harness 往往“顾此失彼”——改好代码任务却拖垮表格任务。OO-Harness 用软件工程的面向对象继承把特化逻辑组织成可执行类层级，演化只在目标任务簇内做局部验收；部署冻结后先观察基线轨迹，再路由至一个完整特化类或直接复用基线（OOD 下 100% 安全回退）。

> **English summary:** Prevents single-harness interference by evolving an OOP hierarchy of specialized subclasses evaluated locally per task cluster; at test time, a frozen router inspects the base trace to pick one complete subclass or safely fall back to Base.

## 2. 运行架构图（Runtime Architecture）

![OO-Harness 运行架构图](../../pics/methodologies/oo-harness-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](oo-harness.html?view=arch)

- **可变持久对象：** 发现期：可执行 Harness 类层级源码；任务簇划分与搜索优先级；Design Lessons 与 Routing Lessons
- **冻结与安全边界：** Executor（Gemini 3.5 Flash）与 Router 模型权重；部署前冻结全部类层级与经验；测试期严禁接触评分器

## 3. 六阶段执行流程图（Execution Flow）

![OO-Harness 执行流程图](../../pics/methodologies/oo-harness-flow.svg)

[交互式播放每一步执行回流 →](oo-harness.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **Discovery 聚类** | 用基线 H0 运行发现任务集，按共享执行需求与失败模式划分任务簇。 |
| STEP 02 | **选定簇与父类** | Evolution Agent 选择目标任务簇及任意可复用父类（不限于该簇当前绑定的类）。 |
| STEP 03 | **OOP 子类特化** | 通过继承父类、覆写方法与 super() 复用，生成符合宿主统一接口的新子类代码。 |
| STEP 04 | **簇局部评估验收** | 直接在目标簇评估候选，仅在超越当前类且通过领域检查时接纳，避免全局冲突。 |
| STEP 05 | **经验提炼与重聚类** | 写入 Design/Routing Lessons，降低连败簇优先级，并允许按证据拆分或合并任务簇。 |
| STEP 06 | **冻结部署与轨迹路由** | 冻结类层级；新任务先执行 Base，Router 据基线轨迹选择单一完整子类或直接复用 Base 结果。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** AutomationBench 61.62% → 77.41%（+15.79pp）；Workspace-Bench 25.45% → 39.48%（+14.03pp）；Toolathlon-GYM 31.15% → 37.45%（+6.30pp）；不重叠应用 OOD 测试中路由器全部回退 Base 零负迁移（作者报告）。
- **关键局限与审慎边界：** 测试期需先运行 Base 获取可观察轨迹，因此总推理开销包含基线预跑与路由调用；主表 Steps 仅统计最终选定轨迹；未定位到作者公开源码。
