<div align="center">

# DFlash Atlas

**从一篇论文出发，看清一个研究方向的全部后续工作。**

DFlash（Block Diffusion for Flash Speculative Decoding）之后，并行投机解码在不到一年里衍生出九十多个方法。
这里把它们的**问题、机制、正交属性、实验基线、工程 PR 与彼此关系**整理成一套交互式研究工作台，并持续更新。

### [→ 打开交互地图](https://joelulu.github.io/Awesome-Parallel-Speculative-Decoding/)

<a href="https://joelulu.github.io/Awesome-Parallel-Speculative-Decoding/">
<img src="assets/atlas-globe.png" width="880" alt="DFlash Atlas 星际图：按研究主线组织的方法围绕 DFlash 中心，按五大类与十二细分方向着色，虚线表示已核验的研究关系">
</a>

96 个方法 · 94 条已核验关系 · 109 组基准对照 · 5 大类 12+1 细分方向 · 42 条工程雷达 PR/Issue · 数据更新至 2026-12-02

每个节点都带证据等级：**实心 = 已核验，空心 = 论文身份或实验数字尚未二次核对**。不确定的条目不藏起来，但也不假装确定。

</div>

## 5 大类 → 12 子类总览（覆盖全部 96 篇）

> **加粗**为各细分方向标杆工作（★ 标杆）；在[交互工作台](https://joelulu.github.io/Awesome-Parallel-Speculative-Decoding/)中支持按「免训练 / 高并发 / 长上下文 / Tree / Loop / vLLM·SGLang 已落地」6 个正交快捷标签与「只看标杆与近 30 天新增」全视图联动筛选。

| 一级主题 | 细分方向 | 篇数 | ★ 标杆 | 全部方法（96 篇） |
|---|---|---:|---|---|
| 草稿怎么生成 | 草稿器结构与特征注入 | 10 | **DFlash**、**DFlare** | **DFlash**、**DFlare**、NarrowSpec、DNeo、DynaDFlash、ChainFlow、ReaDy、NCP-ArchPreview、DBloom、HyperDFlash |
| 草稿怎么生成 | 块内因果修正 | 14 | **DFlash 2**、**DSpark**、**Domino** | **DFlash 2**、**DSpark**、**Domino**、CPA、FlashMap、DCOCO、D-Loop、DRelay、DSpine、LiLiCorr、DBLAST、xPress、DeLS-Spec、TreeFlash |
| 草稿怎么生成 | 树与多路径 | 16 | **TreeSpark**、**BASTION**、**DDTree** | **TreeSpark**、**BASTION**、**DDTree**、DICE、DForkTree、Multi-Future Drafting、D3Tree、UBTree、CAST、DARTree、DominoTree、PRESTO、JetSpec、D²SD、CaDDTree、TAPS |
| 草稿怎么生成 | 检索与语法辅助 | 2 | **CoPyro**、**Grammar-as-a-Draft** | **CoPyro**、**Grammar-as-a-Draft** |
| 草稿怎么训练 | 改损失与训练目标 | 11 | **D-PAL**、**EDR**、**D-PACE** | **D-PAL**、**EDR**、**D-PACE**、D-REAL、Target Regeneration、DStill、DScout、ALR + IRA、VAT、Spec-AUF、Teaching L2R |
| 草稿怎么训练 | 后训练与 OPD | 5 | **SpecOPD**、**Draft-OPD** | **SpecOPD**、**Draft-OPD**、MDraft、Online Draft Co-Training、Test-Time Speculation |
| 跨轮复用与循环 | 被拒状态复用 | 4 | **Carryover Drafting**、**DFlow** | **Carryover Drafting**、**DFlow**、ReAnchor、ReTrace |
| 跨轮复用与循环 | 多轮循环与边验边猜 | 5 | **PaPaSpec**、**DLoop** | **PaPaSpec**、**DLoop**、D3D、JetSpec++、DPara |
| 长度调度与显存 | 动态预算与调度 | 12 | **ForeSpark**、**AdaFlash**、**D-CUT** | **ForeSpark**、**AdaFlash**、**D-CUT**、HybridSpec、TableTune、AdaSpark、DScale、RecGuide、LibraSpec、AngelSpec / DFly、BlockPilot、WhiFlash |
| 长度调度与显存 | 长上下文与去草稿 KV | 6 | **DLite**、**LongSpark**、**H-Spec** | **DLite**、**LongSpark**、**H-Spec**、FOLD、Frozen Short Drafter、SharpDraft |
| 特殊模型与多模态 | Looped Transformer | 3 | **Wavefront**、**LoopSpec** | **Wavefront**、**LoopSpec**、LoopAhead |
| 特殊模型与多模态 | 多模态 | 5 | **MMFlash**、**GLANCE** | **MMFlash**、**GLANCE**、GravityOCR、Fast-dDrive、Fast-dVLM |
| 其他 | 有损验证 / 评测 / 相邻路线 | 3 | **ASD** | **ASD**、Only Accepted Tokens Count、Speculative Correction |

<details>
<summary>DFlash 研究路线图</summary>

![DFlash 方法路线图](assets/dflash-method-roadmap.svg)

</details>

## DFlash timeline

[在网站查看完整时间线](https://joelulu.github.io/Awesome-Parallel-Speculative-Decoding/#research-map) · [历史目录](archive/README-full-2026-11-19.md)

## Daily Briefs

| 日期 | 方法 | 它解决的问题 |
|---|---|---|
| 12-01 | [PaPaSpec、DICE](daily/2026-12-01.md) | 重叠草拟与验证、按验证随机抽样分配候选预算 |
| 11-28 | [Wavefront、ForeSpark、LibraSpec、BlockPilot](daily/2026-11-28.md) | 并行块内校正、联合预算、免训练验证及请求级选块 |
| 11-25 | [CPA、CoPyro、GaaD、D-REAL](daily/2026-11-25.md) | 块内前缀校正、检索候选注入、语法验证、直接优化期望接受长度 |
| 11-22 | [NarrowSpec、DNeo、ReAnchor](daily/2026-11-22.md) | 降低草稿宽度、改善目标特征编码、复用被拒验证状态 |
| 11-19 | [DynaDFlash](daily/2026-11-19.md) | 固定投影无法按当前上下文调整各层 target hidden 的贡献，改为按 token 动态门控 |

完整时间线、方法卡片与全部日报见[网站](https://joelulu.github.io/Awesome-Parallel-Speculative-Decoding/)。

## 点开一个节点，先看实验关系

<a href="https://joelulu.github.io/Awesome-Parallel-Speculative-Decoding/">
<img src="assets/atlas-node-relations.png" width="880" alt="以 DSpark 为中心的关系视图：上游为 DFlash，下游为 H-Spec、DPara、LongSpark、TreeSpark、ReaDy、AdaSpark，下方详情卡列出主要基线与对照实验">
</a>

选中任一方法后，卡片按四步回答：**它当时卡在哪 → 它怎么解决 → 主要基线与其他对照（表号、模型、设置、结论）→ 后来谁拿它当基线、谁扩展或复用了它**。
基线与后续都是双向可跳转的，同时直接展示正交属性标签与关联工程 PR 直达入口；证据不足时会明确标为待核实，不写成确定结论。

## 仓库里有什么

| 路径 | 内容 |
|---|---|
| `src/data/` | 唯一数据源：96 个方法（含 6 组正交 facets 与标杆标记）、5 大类 12+1 子类、99 条关系、109 组基准对照、39 篇日报、42 条工程雷达 PR/Issue |
| `src/` | 站点实现（React 19 + Vite 7，方向总览 / 星球关系图 / 平行时间线 / 工程雷达四视图工作台） |
| `daily/` | 每日简报原始记录，含当日的路线判断 |
| `engineering/` | 工程雷达：vLLM、Speculators、SGLang、SpecForge、TensorRT-LLM 的 PR 与 Issue |
| `docs/` | 研究方法论、检索与核验流程、新增一个方法的具体步骤、专题派生规则 |
| `topics/` | 专题：派生式（草稿树，15 个方法）与跨领域自带数据（视频缓存，13 个方法） |
| `archive/` | 历史版本（旧版整页 README 与论文时间线） |

## 参与维护

- 新增或修订一个方法：见 [docs/METHOD.md](docs/METHOD.md)
- 把这套方法复用到新方向：见 [skills/research-atlas/SKILL.md](skills/research-atlas/SKILL.md)
- 做另一个专题（派生：高并发草稿树；跨领域：视频缓存）：见 [docs/TOPICS.md](docs/TOPICS.md)
- 调整重要性口径：改 `scripts/rescore-importance.mjs` 的权重后跑 `npm run rescore`，报告写到 `docs/importance-report.md`，不要手改 JSON
- 提交前跑 `npm ci && npm run validate && npm test`，数据校验会拦截重复论文、断链与非法关系
- 改了界面记得 `npm run shots` 重新生成首页截图，`npm run smoke` 复测交互流程
- 网站本地预览与发布：见 [WEBSITE.md](WEBSITE.md)

## 核心参考

> **DFlash: Block Diffusion for Flash Speculative Decoding** — [arXiv:2602.06036](https://arxiv.org/abs/2602.06036)
