# 高价值 RSI 前沿方法论深度剖析（11 项）

[返回在线门户 · 方法论与实现](../../index.html#implementations) · [返回仓库首页](../../README.md) · [六个固定源码深读](../repo_deepdive/README.md)

本专题甄选 **11 项**来自权威机构、机制最具代表性且横跨 A–F 六大家族的 RSI 方法论（含 **Evo²**、**Harness²**、**OO-Harness**、**MetaRSI / RSI²**、**DGM**、**AlphaEvolve**、**SEAL**、**SELFWRITE**、**ErrorBook-RSI**、**SpecRSI**）。每一项均配有独立绘制的**运行架构图**、**六阶段执行流程图**与**离线交互式讲解页**，并严格区分“可变持久态”与“冻结边界”。

| 方法论 | 首发 (`v1`) | 权威机构 | 家族 | 递归深度 | 核心差异化特色 | 入口 |
|---|---|---|---|---|---|---|
| **Anthropic RSI Pace Model** | 2026-12-10 | Anthropic · Stanford GSB · The Anthropic Institute | E, F | Macro L2–L3 (R&D Feedback) | 净反馈比 (λ·s_K·θ)/β ≷ 1 + CES 算力弹性上升 + Baumol 短板转移 + 新模型研发等待期 τ 政策仿真 | [交互架构/流程](anthropic-rsi-pace.html) · [中文解析](anthropic-rsi-pace.md) |
| **Evo²** | 2026-10-09 | Google DeepMind · UIUC | A, D, F | L3 (Evolver Weights) | 共享参数双角色策略（Proposer + Reflector）+ EvoTIDE 轨迹回收（编辑提取/前缀续写）+ 交错双角色 GRPO | [交互架构/流程](evo2.html) · [中文解析](evo2.md) |
| **Harness²** | 2026-10-09 | Northwestern University · Google Cloud AI Research | C, D, F | L2 (Context Library) | 无真值 Propose–Probe–Compose 行为对照 + 跨任务经验库（但每项新任务仍从干净 H0 重启防过拟合） | [交互架构/流程](harness2.html) · [中文解析](harness2.md) |
| **OO-Harness** | 2026-10-20 | UIUC · Google Cloud AI Research | C, D | L1 / L2 (Class Hierarchy) | 以 OOP 继承（subclass / override / super()）解决多任务冲突 + 部署期先跑基线再路由防 OOD 负迁移 | [交互架构/流程](oo-harness.html) · [中文解析](oo-harness.md) |
| **MetaRSI / RSI²** | 2026-09-06 | CosmosMind（发布机构） | A, B, C, D, F | L3 (Paired Continuation) | 统一 Data-RSI / Harness-RSI / Model-RSI 三算子内核 + 顺序/提案双轴元更新 + 同起点配对续跑检验 | [交互架构/流程](metarsi.html) · [中文解析](metarsi.md) |
| **Darwin Gödel Machine (DGM)** | 2025-05-29 | UBC · Vector Institute · Sakana AI | D, F | L2 / L3 (Open-Ended Archive) | 放弃哥德尔机形式化最优证明，改用“开放式演化档案 + 实证基准评估”，允许保留非即时最优的踏脚石后代 | [交互架构/流程](dgm.html) · [中文解析](dgm.md) |
| **AlphaEvolve** | 2025-06-16 | Google DeepMind | D, F | L1 / L2 (Program + Meta-Prompt) | 可演化代码区块 Diff + MAP-Elites 多样性程序库 + 廉价到昂贵的级联验证 + 独立元提示演化库 | [交互架构/流程](alphaevolve.html) · [中文解析](alphaevolve.md) |
| **SEAL** | 2025-06-12 | MIT (Massachusetts Institute of Technology) | A, B, F | L2 / L3 (Weight Self-Edit RL) | 模型自己生成“自适应训练数据 + 微调超参指令（Self-Edit）”，以外层下游得分反过来 RL 训练“怎么写 Self-Edit” | [交互架构/流程](seal.html) · [中文解析](seal.md) |
| **SELFWRITE** | 2026-11-22 | 未核验（v1 首页仅列作者名） | A, F | L2 / L3 (White-Box Weight Code) | 零反向传播、零梯度工具——模型在 Python 沙箱白盒读取自身激活与奇异方向，编程构造秩一权重编辑并交由编辑后模型续写 | [交互架构/流程](selfwrite.html) · [中文解析](selfwrite.md) |
| **ErrorBook-RSI** | 2026-12-10 | 哈尔滨工业大学 · 哈工大北京研究院 · 腾讯 | C, D, E, F | L3 (Zero-Shot Meta Transfer) | 同起点审计揭示 HyperAgents 附带退化黑洞 → 双账本（待修退化 vs 待保收益）+ 单步外科修复 + 噪声校准门控 | [交互架构/流程](errorbook-rsi.html) · [中文解析](errorbook-rsi.md) |
| **SpecRSI** | 2026-10-12 | 腾讯 AMS · 小红书 · 中国科学院大学 · 北京大学 · 腾讯混元 · 北航 | D, E, F | L3 (Outer GVO Improver) | 把投机解码思想搬进 Agent 演化：父代未跑完全量评测即提前草拟后继，但严格只采纳完整验证合格版本 | [交互架构/流程](specrsi.html) · [中文解析](specrsi.md) |
