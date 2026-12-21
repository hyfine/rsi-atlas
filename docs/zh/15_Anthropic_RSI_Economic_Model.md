# Anthropic 最新工作论文精读：《递归自我改进与 AI 进步的节奏》

[返回首页](../../README.md) · [近一年研究前沿](06_Latest_Year_Research.md) · [互动方法论剖析](../methodologies/anthropic-rsi-pace.html) · [官方 PDF 原文 (45 页)](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf)

> **文献档案：** Charles I. Jones、Johannes Hermle、Benjamin F. Jones、Anton Korinek、Christopher Tonetti、Peter McCrory，《Recursive Self-Improvement and the Pace of AI Progress》，*The Anthropic Institute Working Paper No. 2026-04*，发布日期 **2026-12-10**（作者机构：Anthropic、Stanford GSB；全文 45 页，含 16 幅图、5 张表与 Appendix A–D 完整推导）。
>
> **阅读与版权声明：** 本文基于本地完整 PDF（物理第 1–45 页）通读撰写。原工作论文未附 CC BY 再分发许可，因此本文**不直接复制 PDF 版权原图**，而是依据论文公开的精确数据与表格原创绘制高解析分析图，并逐处标注原论文图号与精确 PDF 页码（点击链接可直接跳转官方 PDF 对应页）。作者预测与主观判断不代表本图谱独立复现或概率背书。

---

## 1. 一语中的：这篇论文究竟在回答什么？

2025 年 10 月之后，Anthropic 内部用于度量综合能力的前沿指数 **AECI（Anthropic Epoch Capabilities Index）** 发生了清晰的结构性提速：年化斜率从 **15.3 分/年** 翻倍至 **32.3 分/年**（截至 2026-12-04 最新内部模型 Model 7 已达约 **186 分**，甚至位于新趋势线之上）。与此同时，Claude 已写出 Anthropic 代码库新增代码的 **90% 以上**，AI 内部研发提速估计可能已使整体能力进步速率翻倍。

面对这一现象，六位顶尖增长经济学家（含内生增长理论代表学者 Charles I. Jones、Benjamin F. Jones 与 AI 经济学学者 Anton Korinek 等）建立了一个极简但极具解释力的**递归自我改进（RSI）经济学动力学模型**，集中回答三个问题：

1. **为什么斜率翻倍未必等于“奇点已来”，但依然意味着近两年可能极其迅猛？** 加速既可能源于“正反馈主导的爆发（Takeoff）”，也可能源于“投入增长驱动的半内生过渡（Transition）”；但在作者检验的 **216 组核心参数情景**中，若不采取人为减速措施，**69% 的情景在 2028 年底前突破 AECI 300 分**（其中算力弹性上升情形高达 **94%**）。
2. **什么力量会刹车？** 即使 AI 最终接管所有研发任务，只要任务之间是互补的“短板（Weak Links）”且部分任务（如研究品味）进步更慢，算力就会像 Baumol 成本病一样向最慢任务集聚，走出**“先大幅狂飙、后回落收敛”**的路径。
3. **如果要“调控前沿（Pace the Frontier）”，限算力还是设等待期更有效？** 在爆发情形下，**把新模型投入 AI 研发前等待仅仅 1 个月（中位推迟 3.4 个月），其延迟效果就与永久冻结算力和研究员（3.4 个月）相当**；等待 3 个月在爆发情形下推迟 **7.9 个月**，且任何正等待期在数学上都能消除有限时间奇点。

---

## 2. 实证起点：AECI 拐点与“300 分”的直观标尺

![Anthropic WP 2026-04 AECI 加速拐点与 2028 年底情景分布](../../pics/anthropic-rsi-aeci-and-paths.svg)

*图 1（RSI Atlas 原创分析图）：左面板依据原论文 [Figure 1 (p.2)](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=2) 与 [Figure 4 (p.12)](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=12) 公开斜率绘制；右面板汇总 [Figure 2 (p.5)](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=5) 与 [Figure 16 (p.31)](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=31) 的 216 组情景与 1,000 次重采样 95% 置信区间。*

论文用两条参照系把“AECI 从 186 走到 300（+114 分）”变得可感（p.2–6）：

- **历史跨度参照**：2024 年至 2026 年，模型从“数不清 `strawberry` 有几个 r”进化到产出 Anthropic 90%+ 新增代码与攻克高难数学/生物问题，AECI 上升了 **53 分**（133 → 186）。300 分距当前有 **114 分**，至少大于“当前前沿距 2019 年 GPT-2”的距离（按 METR 任务时长 2 秒 → 约 1 周人类工作，对应约 16 次翻倍、约 **80 分**）。
- **任务时长标尺**：历史上 AECI 每增加 **5 分**，模型以 50% 成功率完成的软件任务人类时长约翻倍。若机械外推至 300 分，理论时长会从约 1 周拉长到 **10 万年以上**——这正说明 300 分已远远超出当前任何人类基准的测量区间。

---

## 3. 核心理论模型：四参数决定“爆发”还是“收敛”

论文将 Romer (1990) / Jones (1995) 的研发增长方程与任务型自动化模型合二为一（Section 2, p.7–10）：

### 3.1 想法生产函数与研发自动化

```math
\frac{\dot{Q}_t}{Q_t} = \bar{q}\, R_t^{\lambda}\, Q_t^{-\beta}, \qquad R_t = F(Q_t K_t, L_t)
```

其中 $`Q_t`$ 是 AI 能力存量，$`K_t`$ 是研发算力，$`L_t`$ 是人类 AI 研究员数量，$`Q_t K_t`$ 是能力增强后的**有效算力**。对两式取对数求时间导数，定义 $`g_{x t} \equiv \dot{x}_t / x_t`$ 及**算力弹性** $`s_{K t} \equiv \partial \ln R_t / \partial \ln K_t`$（在成本最小化下等于算力占研发总支出的份额），即可得到全篇最核心的**能力加速方程（Equation 6, p.9）**：

```math
\frac{d \ln g_{Q t}}{dt} = \underbrace{\lambda g_{\kappa t}}_{\text{更多算力与研究员}} + \Big(\underbrace{\lambda s_{K t}}_{\text{AI 自动化研发正反馈}} - \underbrace{\beta}_{\text{想法越来越难找}}\Big) g_{Q t}
```

其中 $`g_{\kappa t} \equiv s_{K t} g_{K t} + (1 - s_{K t}) g_{L t}`$ 是外生研发投入的加权增速。引入短板任务异质性（Section 5, Eq. 14）后，反馈强度受限于算力加权平均任务弹性 $`\bar{\theta}_t`$（长期收敛至最慢任务 $`\underline{\theta}`$），于是决定系统命运的**净反馈比（Equation 1, p.4）**为：

```math
\text{Net Feedback Ratio} = \frac{\lambda s_K \theta}{\beta}
```

| 通道参数 | 经济学含义 | 方向与关键作用 |
|---|---|---|
| $`\lambda \in (0, 1]`$ | 瞬时研发投入回报（Stepping on toes） | $`\lambda \lt 1`$ 表示同时间投入翻倍无法令想法产出翻倍；同时缩放外生投入和内生正反馈 |
| $`\beta \gt 0`$ | 想法越来越难找（Ideas get harder to find） | 对应 Bloom et al. (2020) 的研发阻力；不削弱正反馈系数，但构成正反馈必须跨越的门槛 |
| $`s_{K t} \in (0, 1]`$ | 算力弹性（研发自动化正反馈源） | AI 接管人类研发任务越多，算力占研发成本份额越高，正反馈越强 |
| $`\theta_i \gt 0`$（长期 $`\underline{\theta}`$） | 短板任务进步弹性（Weak links） | 刻画“代码/数学容易提速、研究品味难以提速”的异质性；长期增速被最低 $`\underline{\theta}`$ 锁死 |

在 $`s_K`$ 与 $`g_\kappa`$ 恒定时，令 $`a \equiv \lambda g_\kappa \gt 0`$、$`b \equiv \lambda s_K - \beta`$（Equation 7）：

- **爆发型（Explosive，$`b \gt 0`$，即 $`\lambda s_K \gt \beta`$）**：更高增速进一步推高增速，模型在有限时间 $`t_\infty = \frac{1}{\lambda g_\kappa}\ln\!\left(1 + \frac{\lambda g_\kappa}{(\lambda s_K - \beta) g_{Q 0}}\right)`$ 发散至奇点（论文明确将其解释为远超人类顶尖专家的超人智能，而非字面无穷大）。
- **半内生过渡型（Semi-endogenous，$`b \lt 0`$，即 $`\lambda s_K \lt \beta`$）**：增速不会无限爆炸，而是沿着过渡路径先加速，最终收敛至有限稳态速率 $`g_Q^\star = \frac{\lambda g_\kappa}{\beta - \lambda s_K}`$（Equation 8）。**关键警示：仅凭看到斜率加速，无法区分我们处于爆发路径还是过渡路径！**

---

## 4. 实证识别的核心张力：为何 2024–2026 拟合几乎一样，2028 却天壤之别？

由于 AECI 本身是对数尺度（$`\mathrm{AECI}_t = \mathrm{const} + c \ln Q_t`$，其中 $`c`$ 是每对数单位能力对应的 AECI 分数），将 $`g_{Q t} = \Delta \mathrm{AECI}_t / c`$ 代入得估计方程（Equation 10–11, p.11–13）：

```math
\frac{d \ln \Delta\mathrm{AECI}_t}{dt} = a + \tilde{b}\,\Delta\mathrm{AECI}_t, \qquad \tilde{b} \equiv \frac{b}{c}, \qquad 0.48 \approx \lambda g_\kappa + \tilde{b}\,\overline{\Delta\mathrm{AECI}}
```

- **全样本平均加速度**：约 **0.48/年**（斜率每年扩大约 $`e^{0.48} \approx 1.62`$ 倍；2025 年 10 月前后分别为 0.53 与 0.44，样本过小无法区分，故取统一加速度）。
- **外生投入增速标定**：依据 Epoch AI 与公开披露数据，设定前沿算力约 **5×/年**（$`\ln 5 \approx 1.6`$）、研究员约 **2×/年**（$`\ln 2 \approx 0.7`$）；基线算力份额取 OpenAI 2024 预算区间上限 $`s_K = 0.75`$（使 $`g_\kappa = 1.38`$，刻意偏向较弱反馈）。
- **识别权衡（关键洞见）**：外生投入贡献 $`\lambda g_\kappa`$ 与正反馈贡献 $`\tilde{b}\,\overline{\Delta\mathrm{AECI}}`$ 必须加总等于 **0.48**！
  - 当 **$`\lambda \lt 0.35`$**（研发边际递减严重）：仅靠算力和招人解释不了 0.48 的加速度，模型被迫推出**正反馈 $`\tilde{b} \gt 0`$ → 有限时间爆发**（如 Table D1 中 $`s_K=0.75`$：$`\lambda=0.1`$ 于 2028-05 奇点，$`\lambda=0.25`$ 于 2029-07 奇点）。
  - 当 **$`\lambda \gt 0.35`$**：高速投入增长足以覆盖加速度，推出 **$`\tilde{b} \lt 0`$ → 半内生收敛**（$`\lambda=0.5`$ 收敛于 **80 分/年** ≈ 5.2 倍 2025 速率；$`\lambda=1`$ 收敛于 **38 分/年** ≈ 2.5 倍 2025 速率）。
- **恒定弹性下的 300 分时间窗口**（[Figure 6, p.15](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=15)）：跨 108 组参数落在 **2027 年 11 月至 2030 年 2 月**，**44%** 在 2028 年底前破 300（中位 **2029 年 2 月**）。

---

## 5. 上升的算力弹性（Section 4）：为何 94% 情形在 2028 年底前破 300？

Section 3 假设算力份额 $`s_K`$ 永远固定，这在 AI 不断接管研发任务的现实中偏保守。Appendix A–B 证明：即使底层研究任务彼此强互补（$`\sigma_\tau \lt 1`$），只要 AI 随能力增长不断跨过比较优势阈值 $`i_t^\star`$ 接管原本由人类执行的任务，宏观加总函数 $`F(Q_t K_t, L_t)`$ 依然可以呈现替代弹性 $`\sigma = \sigma_\tau + 1/\mu \gt 1`$ 的 CES 形式，推动 $`s_{K t} \to 1`$！

此时长期爆发条件从 $`\lambda s_{K 0} \gt \beta`$ 放松为 **$`\lambda \gt \beta`$**（Equation 12, p.16）：

```math
\lambda \gt \beta \iff c\tilde{b}_0 + \lambda(1 - s_{K 0}) \gt 0
```

由于拟合出的 $`\tilde{b}_0`$ 绝对值很小，只要 $`s_{K 0} \lt 1`$，新增的 $`\lambda(1 - s_{K 0})`$ 几乎总能把系统推入爆发区！作者用两条独立证据标定尺度因子 $`c \in \{4, 6, 8\}`$（同族模型训练算力斜率 4–6 分、算法效率 6×–10×/年推出 6.6–7.3 分、METR 翻倍标尺 $`5/\ln 2 \approx 7`$ 分）。结果令人震动（Table D2–D3, [Figure 7–9, p.18–20](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=18)）：

- 在基线 $`s_{K 0}=0.75, \sigma=1.1`$ 的 12 条典型路径中，**11 条发生有限时间爆发**（仅 $`c=8, \lambda=1`$ 收敛在惊人的 3,435 分/年）。
- 在 108 组上升弹性情景中，**82% 爆发**，**94% 在 2028 年底前突破 300 分**（中位 **2028 年 1 月**）。
- **对 $`\sigma`$ 极不敏感**（Figure 9）：只要 $`\sigma`$ 略大于 1（如 1.1），结果高度稳定；即便极端取 $`\sigma=1`$，也在 2029 年底前破 300。

---

## 6. 短板效应与不均衡进步（Section 5）：为何会“先狂飙、再放缓”？

现实中代码与数学验证闭环容易提速，但实验设计、研究品味（research taste）等任务可能远更慢。作者引入任务特异性弹性 $`\theta_i \gt 0`$，任务以 $`\sigma_\tau \lt 1`$ 互补组合（Equation 13–16, p.21–22）：

```math
R_t = \left(\int_0^1 R_{i t}^{\frac{\sigma_\tau - 1}{\sigma_\tau}}\, di\right)^{\frac{\sigma_\tau}{\sigma_\tau - 1}}, \qquad R_{i t} = Q_t^{\theta_i} \psi_k(i) K_{i t} + \psi_\ell(i) L_{i t}
```

- **Baumol 算力转移机制**：因为任务互补（$`\sigma_\tau - 1 \lt 0`$），快速任务的算力需求迅速萎缩，成本最小化会把越来越多的算力与研发预算挤向**进步最慢的短板任务**，使加权弹性 $`\bar{\theta}_t \to \underline{\theta}`$。
- **长期瓶颈**：长期爆发条件收紧为 $`\lambda \underline{\theta} \gt \beta`$；若不满足，增速收敛至 $`g_Q^\star = \frac{\lambda g_K}{\beta - \lambda \underline{\theta}}`$。只要 $`\underline{\theta} \lesssim 0.5`$，长期增速可能退回 2026 年乃至 2025 年水平（[Figure 10, p.23](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=23)）。
- **近期的“先狂飙、后放缓”**（[Figure 11, p.23](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=23)）：在 $`\lambda=0.5, c=6, \underline{\theta}=0.5`$ 下，虽然三条含短板路径长期均收敛于 2.1× 2025 速率，但在预算完全转向短板之前，$`s_{K t}`$ 上升先触发一波猛烈冲刺——到 **2028 年底**：
  - **2% 慢任务（均匀分布）**：峰值达 **6.3×** 2025 速率，2028 年底达 **335 分**；
  - **10% 慢任务（均匀分布）**：峰值达 **3.7×**，2028 年底达 **290 分**；
  - **2% 慢任务恰为最难自动化的尾部**：峰值达 **3.5×**，2028 年底达 **260 分**（2030 年方破 300）。

---

## 7. “调控前沿（Pacing the Frontier）”政策仿真（Section 6）

![Anthropic WP 2026-04 调控前沿政策效果与四参数机制对比](../../pics/anthropic-rsi-pacing-and-weaklinks.svg)

*图 2（RSI Atlas 原创分析图）：左面板精确可视化原论文 [Table 1 (p.29)](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=29) 在 2027-01-01 启动的五类政策效果；右面板总结四参数净反馈比与 [Figure 14 (p.27)](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=27) / [Figure 15 (p.29)](https://www.anthropic.com/research/working-papers/2026-04/recursive-self-improvement-and-the-pace-of-ai-progress.pdf#page=29) 的政策动力学机制。*

论文定量检验了三类“调控前沿”干预（均自 2027-01-01 起实施）：

1. **永久冻结算力与研究员（$`g_K = g_L = 0`$）**：仅消去外生项 $`\lambda g_{\kappa t}`$，**完全不改变爆发条件 $`\lambda s_{K t} \gt \beta`$**。因此在过渡型情景中可推迟 **5.6 年（67.4 月）**，但在爆发型情景中**中位仅推迟 3.4 个月**！
2. **先腰斩、再指数缩减投入（$`g_K = g_L = -\delta`$）**：想要真正阻止爆发，必须让投入持续负增长以压倒自动化正反馈。在基线情景（$`\lambda=0.5, s_{K 0}=0.75, c=6`$）下，止爆阈值是**每年缩减 46%**（每年缩减 75% 才使 AECI 稳定在 246 分，见 Figure 14, p.27）。
3. **新模型用于 AI 研发前强制等待期 $`\tau`$（Equation 19–20, p.27–29）**：

```math
R_t = F(Q_{t-\tau} K_t, L_t), \qquad \frac{d \ln g_{Q t}}{dt} = \lambda g_{\kappa t} + \lambda s_{K t} g_{Q, t-\tau} - \beta g_{Q t}
```

| 政策（2027-01-01 启动） | 2028 年底 ≥ 300 情景占比 | 全部情景中位延迟（月） | 爆发型中位延迟（月） | 过渡型中位延迟（月） |
|---|---:|---:|---:|---:|
| 基线（无调控） | 69% | — | — | — |
| 等待期 1 个月 | 57% | 3.5 | 3.4 | 3.5 |
| 等待期 2 个月 | 47% | 6.4 | 5.9 | 6.5 |
| 等待期 3 个月 | 39% | 9.0 | **7.9** | 9.1 |
| 永久冻结投入 | 42% | 12.6 | **3.4** | **67.4** |
| **冻结投入 + 等待期 3 个月** | **20%** | **30.7** | **15.7** | **95.9** |

*表 1：完整转引自原论文 Table 1（p.29）；百分比为 216 组参数网格占比而非概率。*

**为何等待期 $`\tau`$ 如此巧妙？** 因为想法难度 $`Q_t^{-\beta}`$ 立即上升，而更强 AI 的助力延迟 $`\tau`$ 才到达——**进步越快，手头允许使用的旧模型落后前沿越多（自动收紧）**，且任何 $`\tau \gt 0`$ 都在数学上消除了有限时间奇点（虽然爆发情景下增速仍以 $`g_{Q t}/g_{Q, t-\tau} \to \lambda s_K/\beta`$ 跨期放大）。因为现实中未知我们究竟处于爆发型还是过渡型，**“限投入 + 等待期”组合拳**能同时对冲两种体制（将 2028 年底破 300 占比压低至 **20%**）。

---

## 8. 稳健性与作者坦承的四大“可能误导之处”

1. **AECI 指标本身的测量风险（Section 7 & 8）**：1,000 次评测基准重采样给出斜率翻倍的 95% 置信区间为 **1.7×–2.6×**，对应 2028 年底破 300 占比从 **39%** 跨越到 **96%**。更深层的问题在于：评测集中偏向代码/数学等**可验证领域**，且缺乏独立难度标尺（能力与题目难度联合估计依赖可能失真的函数形式），评测集也非随机抽样。
2. **想法生产函数可能发生结构突变**：若当前能力附近存在尚未撞上的“困难悬崖”（即 $`\beta`$ 骤升或隐性短板 $`\underline{\theta} \to 0`$），基于历史的外推将会失效。
3. **智力爆炸 ≠ GDP 爆炸**：即使“数据中心里的天才之国”在认知任务上实现超人水平，癌症疗法、新材料、能源与机器人仍受限于物理世界实验周期、资本品建设与监管审批。
4. **加速是选择而非自然规律**：论文基线假设“无进一步调控”；而 Anthropic 自身已披露将下一代前沿模型预训练推迟至少 6 周，并试行 14 天研发使用等待期（Amodei, 2026b）。

---

## 9. 在 RSI Atlas 中的坐标：宏观动力学 × 微观机制实证的互补视角

将本文放回 RSI Atlas 全部 **108 条**一手研究记录中，它与近期微观系统/评测论文形成了极有价值的对话：

| 维度 | 微观系统与实证审计（RSI Atlas 近期论文） | 本文宏观经济学模型（Anthropic WP 2026-04） |
|---|---|---|
| **核心观测对象** | 单个 Agent Harness、权重编辑、配对编辑器优势（[Waiting for Gödel](https://arxiv.org/abs/2612.06167)、[ErrorBook-RSI](https://arxiv.org/abs/2612.16674)、[RSI Meta-Analysis](https://arxiv.org/abs/2612.14864)） | 整个前沿实验室的“人 + 算力 + 模型”加总研发生产率与 AECI 轨迹 |
| **为何微观未见自举加速、宏观却已翻倍？** | 单个冻结模型改写 Harness 尚未稳定展现 L3 编辑器优势，权重多轮自训也呈边际递减 | **论文关键洞见（p.6）**：AI 远在实现“全自动 L3 无人 RSI”之前，通过接管编码/实验执行**解放人类研究员聚焦短板与构想**，就足以把宏观 $`s_{K t}`$ 推高并令整体斜率翻倍 |
| **对治理与工程的启示** | 需要同起点配对审计、防附带退化账本（ErrorBook）与随时有效统计门控（PESCO-RSI） | 宏观层面仅靠“限算力增速”在强反馈区收效甚微，必须直接对正反馈环路引入**延迟/门控（等待期 $`\tau`$）** |
