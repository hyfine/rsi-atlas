# SELFWRITE：无梯度白盒自权重编辑：LLM 亲自写 Python 程序改写自身参数

[返回方法论总索引](README.md) · [打开交互式架构与动态流程](selfwrite.html) · [原始论文 (arxiv:2611.29513)](https://arxiv.org/abs/2611.29513)

| 属性 | 一手核验记录 |
|---|---|
| 首次公开（v1） | 2026-11-22 |
| 核验机构 / 发布者 | 未核验（v1 首页仅列作者名） |
| 归属家族 | A / F |
| 递归深度坐标 | L2 / L3 (White-Box Weight Code) |
| 核心特色 | 零反向传播、零梯度工具——模型在 Python 沙箱白盒读取自身激活与奇异方向，编程构造秩一权重编辑并交由编辑后模型续写 |

## 1. 一语中的：为什么这个方法值得深读？

打破“只要改权重就必须交给 SGD”的惯例：每代模型在持久 Python 会话中直接比对自身答对与答错题目的中间层激活差异，组合奇异值分解与秩一投影编程算出权重增量，经隐藏门控严格合并后，由权重已被改写的新模型 M_{g+1} 亲自编写下一代修改程序。

> **English summary:** Breaks the assumption that SGD must write every weight change: each generation inspects its own right vs. wrong layer activations in Python, programs a white-box low-rank edit, merges strictly improving edits on a hidden gate, and hands off to M_{g+1}.

## 2. 运行架构图（Runtime Architecture）

![SELFWRITE 运行架构图](../../pics/methodologies/selfwrite-architecture.svg)

[交互式点击查看每个模块的角色与边界 →](selfwrite.html?view=arch)

- **可变持久对象：** 模型自身实际权重矩阵 M_g → M_{g+1}（经由低秩/秩一白盒编辑合并）
- **冻结与安全边界：** 无网络 Python 工具沙箱与白盒原语接口（SVD/激活抽取/张量计算）；隐藏门控验证集与单次评分规则

## 3. 六阶段执行流程图（Execution Flow）

![SELFWRITE 执行流程图](../../pics/methodologies/selfwrite-flow.svg)

[交互式播放每一步执行回流 →](selfwrite.html?view=flow)

| 阶段 | 步骤名称 | 关键执行细节 |
|---|---|---|
| STEP 01 | **新题批量自测** | 当前代模型 M_g 在新鲜训练数学题上采样推理，切分出答对与答错样本集合。 |
| STEP 02 | **白盒激活内省** | 在隔离 Python 会话中调用工具 GPU，抽取各层正误激活对比与权重奇异方向。 |
| STEP 03 | **编程构造低秩 ΔW** | 模型编写 Python 张量计算脚本（如投影剔除错误对比方向），生成多份候选低秩编辑。 |
| STEP 04 | **热加载候选权重** | 通过 vLLM LoRA 热加载接口将候选低秩增量临时挂载到 M_g，无须任何反向传播。 |
| STEP 05 | **隐藏门控严格筛选** | 每个候选仅在隐藏门控集评分一次，只接受严格超越当前 M_g 的最佳编辑。 |
| STEP 06 | **合并交接 M_{g+1}** | 将胜出 ΔW 合并进主权重得到 M_{g+1}，由改写后的新模型开启下一代白盒自编辑。 |

## 4. 作者报告结果与证据边界

- **作者报告结果（非本机独立复现）：** Qwen3.8-27B / DAPO-Math 经过 5 代零梯度自编辑：门控准确率 73.95% → 76.45%，盲测集 avg@4 76.30% → 77.75%、pass@4 82.60% → 84.80%（作者报告，未独立复现）。
- **关键局限与审慎边界：** 依赖外部隐藏门控验证集筛选候选；目前仅验证 5 代数学基准，长期稳定性未知；v1 首页未披露机构且尚无官方公开源码。
