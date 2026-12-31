<div align="center">

# DFlash Atlas 🪐

**从一篇论文出发，看清一个研究方向的全部后续工作。**

DFlash（Block Diffusion for Flash Speculative Decoding）之后，并行投机解码在不到一年里衍生出九十多个方法。
这里把它们的**问题、机制、正交属性、实验基线、工程 PR 与彼此关系**整理成一套交互式研究工作台，并持续更新。

### [→ 打开交互地图](https://joelulu.github.io/Awesome-Parallel-Speculative-Decoding/)

<a href="https://joelulu.github.io/Awesome-Parallel-Speculative-Decoding/">
<img src="assets/atlas-globe.png" width="880" alt="DFlash Atlas 星际图：按研究主线组织的方法围绕 DFlash 中心，按五大类与十二细分方向着色，虚线表示已核验的研究关系">
</a>

143 个方法 · 180 条已核验关系 · 151 组基准对照 · 5 大类 12+1 细分方向 · 42 条工程雷达 PR/Issue · 数据更新至 2026-12-31

每个节点都带证据等级：**实心 = 已核验，空心 = 论文身份或实验数字尚未二次核对**。不确定的条目不藏起来，但也不假装确定。

</div>

---

## 📑 Contents

- [📘 草稿怎么生成 (47)](#draft-generation)
  - [草稿器结构与特征注入 (12)](#draft-architecture)
  - [块内因果修正 (15)](#intra-block-causality)
  - [树与多路径 (17)](#tree-search)
  - [检索与语法辅助 (3)](#retrieval-grammar)
- [📙 草稿怎么训练 (18)](#draft-training)
  - [改损失与训练目标 (12)](#training-objective)
  - [后训练与 OPD (6)](#post-training-opd)
- [📕 跨轮复用与循环 (11)](#cross-round-loop)
  - [被拒状态复用 (4)](#rejected-state-reuse)
  - [多轮循环与边验边猜 (7)](#macro-parallel-loop)
- [📗 长度调度与显存 (22)](#budget-memory)
  - [动态预算与调度 (14)](#dynamic-budgeting)
  - [长上下文与去草稿 KV (8)](#long-context-memory)
- [📓 特殊模型与多模态 (13)](#special-multimodal)
  - [Looped Transformer (5)](#looped-transformer)
  - [多模态 (8)](#multimodal)
- [📒 其他 (6)](#other-group)
  - [有损验证 / 评测 / 相邻路线 (6)](#other)
- [🗓️ Daily Briefs](#daily-briefs)
- [🗂️ 仓库里有什么](#仓库里有什么)

<div id="draft-generation"></div>

## 📘 草稿怎么生成 (60)

<div id="draft-architecture"></div>

### 草稿器结构与特征注入 · Draft Architecture (18)

> 改并行草稿器骨干、宽度或目标隐藏层特征注入，提升单次前向的草稿上限

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.02 | [**DFlash** ★] Block Diffusion for Flash Speculative Decoding (@UCSD) | 以轻量块扩散模型，一次前向并行生成整块草稿。 | [[paper]](https://arxiv.org/abs/2602.06036) | [[code]](https://github.com/z-lab/dflash) ![](https://img.shields.io/github/stars/z-lab/dflash.svg?style=social) |
| 2026.06 | [**DFlare** ★] Scaling Up Draft Capacity for Block Diffusion Speculative Decoding (@北大) | 逐层融合 target 特征，提高扩展 drafter 容量的收益。 | [[paper]](https://arxiv.org/abs/2606.02091) | [[code]](https://github.com/Tencent/AngelSlim) ![](https://img.shields.io/github/stars/Tencent/AngelSlim.svg?style=social) |
| 2026.06 | [**HyperDFlash**] HyperDFlash (@字节) | DFlash 适配 Hyper-Connection 模型 | [[paper]](https://arxiv.org/abs/2606.26744) | — |
| 2026.08 | [**DBloom**] Ceiling-Clipped Acceptance Histograms / DBloom (@AMD) | 研究 block size ceiling | [[paper]](https://arxiv.org/abs/2608.30427) | — |
| 2026.09 | [**NCP-ArchPreview**] NCP-ArchPreview Technical Report: Moving towards Latent Space Language Models through Next Concept Prediction (@上海AI Lab) | 将已验证前缀的概念表示注入 DFlash2/DFlare drafter，改善块内预测一致性。 | [[paper]](https://arxiv.org/abs/2609.10715) | [[code]](https://github.com/LUMIA-Group/ncp_olmo_eval) ![](https://img.shields.io/github/stars/LUMIA-Group/ncp_olmo_eval.svg?style=social) |
| 2026.10 | [**ReaDy**] Recurrent States as Dynamic Context for Speculative Drafting in Hybrid Linear Attention Large Language Models (@StartLux) | 从 target 混合线性注意力的压缩 recurrent state 中读取位置相关的动态上下文，增强 DSpark 草稿。 | [[paper]](https://arxiv.org/abs/2610.20503) | [[code]](https://github.com/StartLuxLabs/ReaDy) ![](https://img.shields.io/github/stars/StartLuxLabs/ReaDy.svg?style=social) |
| 2026.11 | [**ChainFlow**] Few-Step Latent Flow Matching for Speculative Decoding (@YTU) | 一步 latent flow 草拟，token feedback 与候选树补足块内依赖。 | [[paper]](https://arxiv.org/abs/2611.08669) | [[code]](https://github.com/Cosmos-YTU/chain-flow) ![](https://img.shields.io/github/stars/Cosmos-YTU/chain-flow.svg?style=social) |
| 2026.11 | [**DynaDFlash**] Dynamic Feature Projection for Block Diffusion Speculators (@滑铁卢大学) | 按 token 动态调节五层 target hidden 特征，再投影给 DFlash 草稿模型。 | [[paper]](https://arxiv.org/abs/2611.19085) | [[code]](https://github.com/midas-llm-research/DynaDFlash) ![](https://img.shields.io/github/stars/midas-llm-research/DynaDFlash.svg?style=social) |
| 2026.11 | [**DNeo**] Your Parallel Draft Model Needs Better Target Feature Encoding (@UVA) | 用逐坐标跨层融合和拒绝记忆强化并行草稿的条件特征。 | [[paper]](https://arxiv.org/abs/2611.21925) | [[code]](https://github.com/J-sandler/DNeo) ![](https://img.shields.io/github/stars/J-sandler/DNeo.svg?style=social) |
| 2026.11 | [**NarrowSpec**] Draft Hidden Width Need Not Match the Target in Speculative Decoding (@NVIDIA) | 缩窄整个草稿残差流，降低每轮草拟成本，同时大体保留接受长度。 | [[paper]](https://arxiv.org/abs/2611.23835) | — |
| 2026.11 | [**DMTP** ★] A Better First Token for Block Drafting via MTP (@阿里) | 用目标模型原生 MTP 提出首 token 并注入其隐状态，再由 DFlash 并行起草剩余块，兼得首 token 精度与块并行速度。 | [[paper]](https://arxiv.org/abs/2611.37561) | — |
| 2026.12 | [**Spancast**] Native Draft Architectures for Speculative Decoding in the Coding Era (@复旦) | 轻量草稿从纯文本生成并行候选树，同一草稿可跨目标模型使用。 | [[paper]](https://arxiv.org/abs/2612.05048) | [[code]](https://github.com/Hoyant-Su/Spancast) |
| 2026.12 | [**DFusion**] Feeding Draft Models Richer Target Features: Sparse Feature Fusion and Slot Mixing for Speculative Decoding (@SiOrigin) | 在目标前向内稀疏混合层特征，并用按槽位区分的算子改善块草稿。 | [[paper]](https://arxiv.org/abs/2612.23699) | — |
| 2026.12 | [**DraftPort**] Reusing Parallel Drafters Across Models and Tokenizers for Speculative Decoding (@HKUST) | 通过小规模特征校准，把现成 DFlash 草稿器迁移到其他目标模型和分词器。 | [[paper]](https://arxiv.org/abs/2612.39087) | — |
| 2026.12 | [**DASH**] DASH: Drafting from Activations and State of Hybrids (@Celeris) | 同时读目标激活和 GDN 循环状态，并把拒绝位置的目标隐藏状态带入下一轮。 | [[paper]](https://arxiv.org/abs/2612.38234) | — |
| 2026.12 | [**Uno-Half**] Making Self-Drafting Fast on a Hybrid Model: A Study of Uno on Qwen3.8-27B (@Celeris) | 把 Uno 自草拟适配到 GDN 混合模型，再把草稿侧计算裁到半深度。 | [[paper]](https://arxiv.org/abs/2612.33910) | [[code]](https://github.com/ai-celeris/vllm-uno) |
| 2026.12 | [**FLASHLight**] FLASHLight: Preserving Accepted Prefixes in Low-Bit Speculative Decoding (@Sungkyunkwan University) | 让 W4A4 草稿量化直接对齐量化后目标的连续接受前缀，缓解块后段一致性下滑。 | [[paper]](https://arxiv.org/abs/2612.46042) | — |
| 2026.12 | [**DSpine2**] DSpine2: Scaling Speculative Decoding with Hybrid Linear-Sparse Context and Layer-Wise Propagation (@Tencent / Shanghai Jiao Tong University) | 同时共享目标注意力 KV、延拓目标线性状态，并让草稿槽位传递 token 级信息。 | [[paper]](https://arxiv.org/abs/2612.42290) | — |

<div id="intra-block-causality"></div>

### 块内因果修正 · Intra-block Causality (16)

> 在保持并行起草的同时补回块内 token 依赖，减少独立预测拼出的错误前缀

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.05 | [**Domino** ★] Decoupling Causal Modeling from Autoregressive Drafting (@上交) | 给并行 DFlash 补回因果依赖 | [[paper]](https://arxiv.org/abs/2605.29707) | [[code]](https://github.com/jianuo-huang/Domino) ![](https://img.shields.io/github/stars/jianuo-huang/Domino.svg?style=social) |
| 2026.06 | [**TreeFlash**] Parallel AR-Approximation for Faster Speculative Decoding (@ETH) | 用并行结构逼近 AR dependency | [[paper]](https://arxiv.org/abs/2606.03819v1) | [[code]](https://github.com/ETH-DISCO/TreeFlash) ![](https://img.shields.io/github/stars/ETH-DISCO/TreeFlash.svg?style=social) |
| 2026.07 | [**DSpark** ★] Confidence-Scheduled Speculative Decoding with Semi-Autoregressive Generation (@DeepSeek) | 用 Markov head 补偿块内依赖，用置信度安排验证长度。 | [[paper]](https://arxiv.org/abs/2607.05147) | [[code]](https://github.com/deepseek-ai/DeepSpec) ![](https://img.shields.io/github/stars/deepseek-ai/DeepSpec.svg?style=social) |
| 2026.07 | [**DeLS-Spec**] Decoupled Long-Short Contexts (@南航) | 不重训 DFlash 的因果增强方案 | [[paper]](https://arxiv.org/abs/2607.07409) | [[code]](https://github.com/dt-3t/DeLS-Spec) ![](https://img.shields.io/github/stars/dt-3t/DeLS-Spec.svg?style=social) |
| 2026.08 | [**xPress**] Parallel Refinement for Diffusion Drafters (@UIUC) | 用轻量并行修正器改善整块草稿的联合一致性。 | [[paper]](https://arxiv.org/abs/2608.02438) | [[code]](https://github.com/Supercomputing-System-AI-Lab/xPress) ![](https://img.shields.io/github/stars/Supercomputing-System-AI-Lab/xPress.svg?style=social) |
| 2026.08 | [**DBLAST**] Dependent Block Drafting for Stochastic Speculative Decoding (@华为) | 让 block token 显式相关 | [[paper]](https://arxiv.org/abs/2608.05448) | — |
| 2026.08 | [**DFlash 2** ★] Keep Drafting Parallel (@Inco AI) | 保持并行草稿生成，通过候选路径选择改善 token 组合。 | [[blog]](https://inco.ai/blog/dflash2/) | [[code]](https://github.com/z-lab/dflash) ![](https://img.shields.io/github/stars/z-lab/dflash.svg?style=social) |
| 2026.08 | [**LiLiCorr**] Lightweight Likelihood Correlation of Parallel Drafts (@NVIDIA) | 估计相邻候选的兼容性，从边际概率中选择联合路径。 | [[paper]](https://arxiv.org/abs/2608.20530) | — |
| 2026.09 | [**DSpine**] Draft in Parallel, Condition Through Depth: Adjacent Causal Injection for Speculative Decoding (@上交) | 逐层把前驱预测特征注入后继，在并行 DFlash 骨干内部建立相邻因果依赖。 | [[paper]](https://arxiv.org/abs/2609.36173) | — |
| 2026.10 | [**DRelay**] Global Draft Context for Prefix-Aware Parallel Speculative Decoding Repair (@港科大(广州)) | 读取整块候选分布，用实际已选前缀决定 KEEP/REPAIR，在 target 验证前修复早期选错。 | [[paper]](https://arxiv.org/abs/2610.01439) | — |
| 2026.10 | [**D-Loop**] Looped Diffusion Drafting for Speculative Decoding (@港城大) | 共享同一 diffusion drafter 两次前向：先提出候选，再暴露可信前缀、重采样后缀，弥补块内依赖。 | [[paper]](https://arxiv.org/abs/2610.06011) | — |
| 2026.10 | [**DCOCO**] Contextual Correction of Parallel Drafts for Speculative Decoding (@特拉维夫大学) | 对 DFlash 的相邻位置 top-k 候选一次性并行打分，再低开销选择连续路径，补充块内上下文。 | [[paper]](https://arxiv.org/abs/2610.12570) | — |
| 2026.10 | [**FlashMap**] Flow Map Speculative Decoding (@Princeton) | 用 target hidden 条件化的连续 flow map 一次生成整块候选，保留块内 token 相关性。 | [[paper]](https://arxiv.org/abs/2610.24365) | [[code]](https://github.com/al-jshen/flashmap) ![](https://img.shields.io/github/stars/al-jshen/flashmap.svg?style=social) |
| 2026.10 | [**Weights That Stay**] On-Chip Megakernels for Serial Heads in Speculative Decoding (@UCSD) | 用片上常驻持久 Megakernel 消除 DSpark / Domino 串行因果头每步重复搬运词表投影权重的显存带宽瓶颈。 | [[paper]](https://arxiv.org/abs/2611.00506) | — |
| 2026.11 | [**CPA**] Look Back, Draft Ahead: Corrective Prefix Attention for Parallel Speculative Decoding (@华为) | 并行预计算块内候选对相互作用，以查表和累加进行全前缀校正。 | [[paper]](https://arxiv.org/abs/2611.31112) | [[code]](https://github.com/MohammadMahdi1375/vLLM_NPU) ![](https://img.shields.io/github/stars/MohammadMahdi1375/vLLM_NPU.svg?style=social) |
| 2026.12 | [**DSpruce**] DSpruce: Shortlist-Restricted Serial Correction for Parallel Block Speculative Decoding (@关西学院大学) | 只串行修正各位置的候选短名单，同时保留词表尾部的概率质量。 | [[paper]](https://arxiv.org/abs/2612.25909) | [[code]](https://github.com/Piyo-fluck/DSpruce) |

<div id="tree-search"></div>

### 树与多路径 · Tree & Multi-path (22)

> 从单链走向前缀闭合候选树，在固定验证预算下把概率质量押在更高收益路径

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.04 | [**DDTree** ★] Accelerating Speculative Decoding with Block Diffusion Draft Trees (@以色列理工) | 把 DFlash 从“一条路径”变成“候选树” | [[paper]](https://arxiv.org/abs/2604.12989) | [[code]](https://github.com/liranringel/ddtree) ![](https://img.shields.io/github/stars/liranringel/ddtree.svg?style=social) |
| 2026.05 | [**BASTION** ★] Budget-Aware Speculative Decoding with Tree-structured Block Diffusion Drafting (@KAIST) | 用 DFlash 的并行位置分布动态构造查询相关候选树，并让树预算随接受收益与硬件验证成本在线变化。 | [[paper]](https://arxiv.org/abs/2605.29727) | [[code]](https://github.com/kaist-ai-osi-lab/BASTION) ![](https://img.shields.io/github/stars/kaist-ai-osi-lab/BASTION.svg?style=social) |
| 2026.05 | [**TAPS**] Target-Aware Prefix Tree Selection for Diffusion-Drafted Speculative Decoding (@港科大(广州)) | 将扩散草稿的逐位置概率转为路径条件接受估计，在验证预算内选择紧凑的前缀闭合树。 | [[paper]](https://arxiv.org/abs/2606.00487) | — |
| 2026.06 | [**CaDDTree**] Cost-Aware Diffusion Draft Trees (@浙大) | DDTree 的系统版升级 | [[paper]](https://arxiv.org/abs/2606.01813) | [[code]](https://github.com/ZhangShuai1230/CaDDTree) ![](https://img.shields.io/github/stars/ZhangShuai1230/CaDDTree.svg?style=social) |
| 2026.06 | [**D²SD**] Dual Diffusion Draft Models (@北大) | 两级 diffusion drafter | [[paper]](https://arxiv.org/abs/2606.04446) | [[code]](https://github.com/catnanami/D2-SD) ![](https://img.shields.io/github/stars/catnanami/D2-SD.svg?style=social) |
| 2026.06 | [**JetSpec**] Breaking the Scaling Ceiling of Speculative Decoding with Parallel Tree Drafting (@UCSD) | 并行生成带因果依赖的候选树，减少串行建树开销。 | [[paper]](https://arxiv.org/abs/2606.18394) | [[code]](https://github.com/hao-ai-lab/JetSpec) ![](https://img.shields.io/github/stars/hao-ai-lab/JetSpec.svg?style=social) |
| 2026.06 | [**PRESTO**] Prefix-Aligned Tree Drafting for Diffusion Speculative Decoding (@UIUC) | 将 diffusion marginals 与轻量前缀条件分数结合，以优先级搜索选取更可能被验证接受的树。 | [[paper]](https://arxiv.org/abs/2607.22634) | — |
| 2026.07 | [**DominoTree**] DominoTree (@台大) | Domino + DDTree | [[paper]](https://arxiv.org/abs/2607.08642) | [[code]](https://github.com/slin-zhq/Domino-Tree) ![](https://img.shields.io/github/stars/slin-zhq/Domino-Tree.svg?style=social) |
| 2026.08 | [**DARTree**] Speculative Diffusion Decoding with Autoregressive Draft Trees (@MBZUAI) | 把单链因果校正扩展到候选树，兼顾路径依赖与分支覆盖。 | [[paper]](https://arxiv.org/abs/2608.13524) | [[code]](https://github.com/VILA-Lab/DARTree) ![](https://img.shields.io/github/stars/VILA-Lab/DARTree.svg?style=social) |
| 2026.09 | [**CAST**] Cost-Aware Speculative Trees from One-Pass Block Drafters (@高丽大学) | 把 DFlash 已评分的替代候选组为树，用实测验证增量成本决定树宽。 | [[paper]](https://arxiv.org/abs/2610.00321) | [[code]](https://github.com/js-lee-AI/CAST) ![](https://img.shields.io/github/stars/js-lee-AI/CAST.svg?style=social) |
| 2026.09 | [**UBTree**] Parallel Tree Drafting via Unigram and Bigram Models for Speculative Decoding (@蚂蚁) | DFlash 并行提出 unigram 候选，以可查表的 bigram 兼容分数构建更有条件相关性的树。 | [[paper]](https://arxiv.org/abs/2609.39972) | — |
| 2026.10 | [**TreeSpark** ★] Learning to Draft the Trees You Verify for Speculative Decoding (@人大) | 让 DSpark 的训练直接复现实际建树、裁剪及预算打包步骤，优化真正被验证的树分支。 | [[paper]](https://arxiv.org/abs/2610.20175) | — |
| 2026.11 | [**D3Tree**] Learning to Prune Block-Diffusion Draft Trees for Efficient Verification (@中科大) | 学习候选节点的条件存活率，并随并发负载裁剪共享验证预算。 | [[paper]](https://arxiv.org/abs/2611.11371) | — |
| 2026.11 | [**DForkTree**] Accelerating Speculative Decoding with Fork-Aware Block Diffusion Draft Trees (@港科大(广州)) | 用目标输出的 n-gram 路径统计修正分叉后草稿分布，并精确构造预算内候选树。 | [[paper]](https://arxiv.org/abs/2611.12356) | — |
| 2026.11 | [**Multi-Future Drafting**] Mixture Block Drafters for Tree-Verified Speculative Decoding (@北航) | 单次前向生成多种连贯未来，用混合树避免候选预算消耗在拼接假路径上。 | [[paper]](https://arxiv.org/abs/2611.13017) | — |
| 2026.11 | [**DICE**] Speculative Decoding Is Less Speculative Than You Think (@CMU) | 预先同步验证的随机抽样，用实际将使用的随机数指导候选树和预取预算。v2 实测与 DARTree、DominoTree 和 JetSpec++ 组合的吞吐收益。 | [[paper]](https://arxiv.org/abs/2611.27891) | — |
| 2026.11 | [**Arbora**] Candidate-Aware Mixture of Speculators for Block Diffusion Drafters (@悉尼大学) | 在冻结 DFlash2 骨干上训练小专家重排候选，并验证完整路径组成的树。 | [[paper]](https://arxiv.org/abs/2611.38735) | [[code]](https://github.com/FutureMLS-Lab/Arbora) |
| 2026.12 | [**PivotDraft**] PivotDraft: Redrafting Beyond the First Tree in Speculative Decoding (@河南大学) | 先用共享目标 KV 的低精度代理预览候选树，再从预测端点续写子树。 | [[paper]](https://arxiv.org/abs/2612.18073) | — |
| 2026.12 | [**Ocyroe**] Ocyroe: Learning and Verifying Draft Trees for Long-Horizon Speculative Decoding (@西安电子科技大学) | 训练可覆盖长接受路径的候选树，并把长前缀和短候选树的注意力验证拆开。 | [[paper]](https://arxiv.org/abs/2612.26162) | [[code]](https://github.com/hzeng2000/Ocyroe) |
| 2026.12 | [**ReTree**] ReTree: Reusing Target-Scored Branches for Training-Free Speculative Decoding to Accelerate LLM Inference (@电子科技大学) | 严格匹配停止后，有条件地复用同一棵树中已打分的兄弟分支。 | [[paper]](https://arxiv.org/abs/2612.26034) | [[code]](https://github.com/Adamlong3/ReTree) |
| 2026.12 | [**PASTree**] PASTree: Pairwise-Scored Tree-Based Speculative Decoding for Block-Parallel Drafters (@Samsung Research) | 用相邻 token 对的条件分数构树，并针对树结构优化验证 kernel。 | [[paper]](https://arxiv.org/abs/2612.38485) | — |
| 2026.12 | [**PlateauTree**] PlateauTree: Hardware-Tile-Aligned Draft-Tree Speculative Decoding on Ascend NPUs (@Huawei R&D) | 让树预算贴合昇腾矩阵算子的低延迟区间，并把验证与缓存提交放进静态图。 | [[paper]](https://arxiv.org/abs/2612.40521) | — |

<div id="retrieval-grammar"></div>

### 检索与语法辅助 · Retrieval & Grammar (4)

> 用上下文 n-gram 检索或确定性语法约束替代无效 mask，减少可预知 token 的草拟与验证开销

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.11 | [**Hybrid Spark**] Adaptive Speculative Decoding That Lets the Content Choose the Drafter (@Cohere) | 根据当前生成内容在 DSpark 神经草稿器与免模型 n-gram 检索草稿器之间自适应切换，兼顾泛化与复制场景。 | [[paper]](https://arxiv.org/abs/2611.05611) | — |
| 2026.11 | [**CoPyro** ★] Feeding Copy Proposals to Parallel Drafters (@南航) | 用 n-gram 检索出的续写替代部分 mask，由并行草稿模型筛改候选。 | [[paper]](https://arxiv.org/abs/2611.27217) | — |
| 2026.11 | [**Grammar-as-a-Draft** ★] More Tokens per Speculative Decoding Step on Grammar-Constrained Structured Outputs (@Google) | 把语法唯一确定的 token 加进草稿行，验证时不为这些位置计算 logits。 | [[paper]](https://arxiv.org/abs/2611.28349) | — |
| 2026.12 | [**DraftBridge**] DraftBridge: Bridging Neural Drafts and Context Reuse for Speculative Decoding (@水华未来（四川）) | 用神经草稿前缀跨过新写片段，再到上下文中检索长续写。 | [[paper]](https://arxiv.org/abs/2612.23924) | — |

<div id="draft-training"></div>

## 📙 草稿怎么训练 (21)

<div id="training-objective"></div>

### 改损失与训练目标 · Training Objectives (14)

> 把静态逐位置 CE 改为对齐连续接受长度、首拒位置与期望解码轮数的目标函数

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.05 | [**D-PACE** ★] Dynamic Position-Aware Cross-Entropy for Parallel Speculative Drafting (@Harvard) | 动态调整位置损失权重，让训练更接近连续接受目标。 | [[paper]](https://arxiv.org/abs/2605.18810) | [[code]](https://github.com/Lucas-TY/D-PACE) ![](https://img.shields.io/github/stars/Lucas-TY/D-PACE.svg?style=social) |
| 2026.06 | [**Teaching L2R**] Teaching Diffusion to Speculate Left-to-Right (@SB Intuitions) | 让训练目标和 verifier 行为一致 | [[paper]](https://arxiv.org/abs/2606.11552) | — |
| 2026.07 | [**Spec-AUF**] Accept-Until-Fail Training (@北大) | 极简单但合理的 loss 修改 | [[paper]](https://arxiv.org/abs/2607.01893) | — |
| 2026.08 | [**VAT**] Verification-Aware Training (VAT) (@NAVER) | 从 verifier 反过来训练 drafter | [[paper]](https://arxiv.org/abs/2608.30135) | — |
| 2026.09 | [**ALR + IRA**] Recovering Off-Policy Supervision for Speculative Decoding (@高丽大学) | 以 target rollout 重标记块内全部位置，并把训练锚点放入 rollout，恢复离策略语料丢失的监督。 | [[paper]](https://arxiv.org/abs/2609.38795) | [[code]](https://github.com/js-lee-AI/ALR-IRA) ![](https://img.shields.io/github/stars/js-lee-AI/ALR-IRA.svg?style=social) |
| 2026.10 | [**DScout**] Factorization-Guided Training and Inference for Diffusion-Drafted Speculative Decoding (@Virginia Tech) | 用前缀接受概率指导块扩散训练，并按接受长度与每轮延迟共同选择推理配置。 | [[paper]](https://arxiv.org/abs/2610.23935) | — |
| 2026.10 | [**EDR** ★] Training Parallel Speculative Draft Models by Directly Minimizing Expected Decoding Rounds (@UMich) | 用马尔可夫奖励过程直接最小化预期解码轮数，使训练权重反映跨轮到达概率和拒绝成本。 | [[paper]](https://arxiv.org/abs/2610.10411) | — |
| 2026.10 | [**DStill**] Trajectory Consistency Distillation for Accelerated One-Step Drafting in Block Diffusion Speculative Decoding (@Capital One) | 把 target 条件化 drafter 的多步细化轨迹蒸馏为一步草拟，保留推理时原有骨干。 | [[paper]](https://arxiv.org/abs/2610.27379) | — |
| 2026.10 | [**D-PAL** ★] Beyond the Point Mass: Acceptance-Derived Weights and Distributional Losses for Speculative Decoding (@Harvard) | 用 target 与 draft 分布重叠计算接受率权重，并用分布损失训练 DFlash drafter。 | [[paper]](https://arxiv.org/abs/2610.28355) | [[code]](https://github.com/Lucas-TY/D-PAL-SpecForge) ![](https://img.shields.io/github/stars/Lucas-TY/D-PAL-SpecForge.svg?style=social) |
| 2026.10 | [**Target Regeneration**] Target Regeneration Shrinks the Gains of Draft-Training Objectives in Speculative Decoding (@高丽大学) | 在 DFlash 式 block drafter 上检验 target 重生成语料后，蒸馏和 verification gate 的增益是否仍成立。 | [[paper]](https://arxiv.org/abs/2610.29013) | [[code]](https://github.com/js-lee-AI/TargetRegeneration) ![](https://img.shields.io/github/stars/js-lee-AI/TargetRegeneration.svg?style=social) |
| 2026.10 | [**TVP**] TV is Almost All You Need for Speculative Decoding (@Baseten) | 在 DFlash / DSpark / DFlash2 等架构上系统验证总变差（TV）损失，指出 TV 几乎足以作为投机草稿器的核心训练目标。 | [[paper]](https://arxiv.org/abs/2611.00588) | — |
| 2026.10 | [**Millrace**] Millrace: Efficient Pipelined Training for Speculative Decoding (@南京大学) | 提前规划训练输入，按需求生成与复用目标隐藏特征，缩短草稿器训练时间。 | [[paper]](https://arxiv.org/abs/2612.17468) | — |
| 2026.11 | [**D-REAL**] Acceptance-Length Optimization with Unbiased Gradients for Speculative Decoding (@AQ MedicalAI) | 在草稿自采样前缀上直接优化固定上下文的一轮期望接受长度。 | [[paper]](https://arxiv.org/abs/2611.10432) | — |
| 2026.12 | [**TorchSpec**] TorchSpec: A Framework for Disaggregated Speculative Decode Training (@LightSeek Foundation) | 拆分目标推理和草稿训练 GPU 池，以有界内存流转长序列隐藏状态。 | [[paper]](https://arxiv.org/abs/2612.40677) | [[code]](https://github.com/lightseekorg/TorchSpec) |

<div id="post-training-opd"></div>

### 后训练与 OPD · Post-training & OPD (7)

> 用 on-policy rollout 蒸馏、在线协同训练或推理期适配消除训练与真实投机分布偏移

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.05 | [**Test-Time Speculation**] Test-Time Speculation (@UT Austin) | 解决长回答下 acceptance 衰减 | [[paper]](https://arxiv.org/abs/2605.09329) | — |
| 2026.05 | [**Draft-OPD** ★] On-Policy Distillation for Speculative Draft Models (@上交) | 用 on-policy 数据训练 drafter | [[paper]](https://arxiv.org/abs/2605.29343) | [[code]](https://github.com/Simplified-Reasoning/Draft-OPD) ![](https://img.shields.io/github/stars/Simplified-Reasoning/Draft-OPD.svg?style=social) |
| 2026.09 | [**Online Draft Co-Training**] Online Draft Co-Training for Speculative Decoding in Large-Scale, Long-Context RL Post-Training (@NVIDIA) | 让 DFlash / DSpark drafter 在 RL policy 持续变化时同步在线训练，并把这种训练扩展到 122B 模型与 256K 长上下文。 | [[paper]](https://arxiv.org/abs/2609.07108) | — |
| 2026.10 | [**MDraft**] Multi-Draft On-Policy Distillation for Diffusion Drafters (@Georgia Tech) | 聚合多个草稿前缀下的 target 全词表分布，改善 DFlash 的 on-policy 蒸馏。 | [[paper]](https://arxiv.org/abs/2610.37778) | — |
| 2026.11 | [**SpecOPD** ★] Branch-Parallel On-Policy Distillation for Speculative Decoding (@阿里) | 并行采集 on-policy 分支并批量获取 target 监督，优化连续接受长度。 | [[paper]](https://arxiv.org/abs/2611.02846) | — |
| 2026.11 | [**SpecZip**] Efficient Speculative Drafter Training on Compressed Hidden-State Caches (@NAVER Cloud) | 压缩离线草稿训练用的目标 hidden-state 数据，使大规模训练缓存能放进单节点本地盘。 | [[paper]](https://arxiv.org/abs/2611.35534) | — |
| 2026.12 | [**SpeCo**] SpeCo: Unifying Draft Model Training for Speculative Decoding (@招商银行) | 复用 RL 已有的旧策略计算采集目标特征，让草稿随策略在线更新。 | [[paper]](https://arxiv.org/abs/2612.23918) | [[code]](https://github.com/verl-project/verl-SpeCo) |

<div id="cross-round-loop"></div>

## 📕 跨轮复用与循环 (14)

<div id="rejected-state-reuse"></div>

### 被拒状态复用 · Rejected State Reuse (5)

> 回收上一轮已计算但被拒绝的 verifier 隐藏状态，作为下一轮草稿的条件或移位锚点

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.08 | [**ReTrace**] Rejected-Trajectory Conditioning for Speculative Decoding (@厦大) | 将上一轮被拒绝后缀的隐藏表示，作为下一轮 DFlash 草稿的条件。 | [[paper]](https://arxiv.org/abs/2608.29748) | — |
| 2026.09 | [**DFlow** ★] Enabling Verifier Information Flow in Block Diffusion Speculative Decoding (@北大) | 复用 first rejection 后的 target verifier hidden states，让上一轮验证信息继续指导下一轮 block drafting。 | [[paper]](https://arxiv.org/abs/2609.06498) | — |
| 2026.09 | [**Carryover Drafting** ★] Recycling Rejected States for Speculative Decoding (@NAVER) | 把 target verification 已计算但被拒绝的 hidden states 作为临时 KV context 交给下一轮 drafter。 | [[paper]](https://arxiv.org/abs/2609.14717) | — |
| 2026.10 | [**ReAnchor**] Reusing Rejected Verifier States for Diffusion Drafting (@KAIST) | 将被拒后缀的 verifier hidden 用作移位锚点，免训练地重新起草和延长候选。 | [[paper]](https://arxiv.org/abs/2610.26531) | — |
| 2026.12 | [**SoloSpec**] SoloSpec: Turning Any LLM into Its Own Diffusion Drafter (@NVIDIA) | 用同一目标模型切换出扩散草稿，并把验证时计算的未用预测分布带入下一块。 | [[paper]](https://arxiv.org/abs/2612.23239) | [[code]](https://github.com/NVlabs/SoloSpec) |

<div id="macro-parallel-loop"></div>

### 多轮循环与边验边猜 · Multi-round & Overlap (9)

> 在验证前连续多轮起草或把下一块草拟与当前验证异步重叠，把草稿器移出关键路径

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.09 | [**DPara**] When Parallel Drafter Meets Parallel Speculative Decoding (@南大) | 预计算所有接受边界，让 diffusion backbone 与验证重叠，消除猜错 bonus token 导致的串行回退。 | [[paper]](https://arxiv.org/abs/2609.27396) | — |
| 2026.10 | [**DLoop** ★] Looped Speculative Decoding (@NAVER) | 在 target 验证之前按置信度连续执行多轮草拟，并将累计候选一次验证，降低验证次数。 | [[paper]](https://arxiv.org/abs/2610.07659) | — |
| 2026.10 | [**JetSpec++**] Foresight Parallel Drafting with Self Refinements (@UCSD) | 结合块内自修复、跨块预投机与草拟/验证流水重叠，在提高接受率时隐藏 draft 关键路径。 | [[paper]](https://arxiv.org/abs/2610.19792) | — |
| 2026.10 | [**Packed-SS**] One Call Ahead: Packed Self-Speculative Decoding with Diffusion Drafting (@密歇根大学) | 同一前向中验证当前草稿并提前生成下一块，保留仍未验证的后缀。 | [[paper]](https://arxiv.org/abs/2610.33379) | [[code]](https://github.com/cyx78/One-Call-Ahead-Packed-Self-Speculative-Decoding-with-Diffusion-Drafting) |
| 2026.11 | [**D3D**] Decoupled Diffusion Drafting for Asynchronous Speculative Decoding (@复旦) | 去掉跨轮 target hidden 依赖，在验证期间异步准备后续扩散草稿。 | [[paper]](https://arxiv.org/abs/2611.06425) | [[code]](https://github.com/fudan-generative-vision/D3D) ![](https://img.shields.io/github/stars/fudan-generative-vision/D3D.svg?style=social) |
| 2026.11 | [**PaPaSpec** ★] Parallel-Parallel Speculative Decoding (@IBM) | 在验证上一块时启动下一块草拟，逐层吸收刚计算出的 target latent。 | [[paper]](https://arxiv.org/abs/2611.37439) | — |
| 2026.12 | [**HeadStart**] Verifier-Guided Parallel Drafting for Speculative Decoding (@Georgia Tech) | 验证尚未完成时预测拒绝位置和纠正 token，提前起草最可能被复用的下一块。 | [[paper]](https://arxiv.org/abs/2612.06227) | — |
| 2026.12 | [**FuseSpec**] FuseSpec: Draft and Verify in Parallel with a Unified Model for Efficient Self-Speculative Decoding (@NVIDIA / Cornell Tech) | 在同一次目标前向中精确验证当前块，并沿少数可能接受的前缀预草拟下一块。 | [[paper]](https://arxiv.org/abs/2612.37709) | — |
| 2026.12 | [**DStream**] DStream: Parallel Speculative Decoding with Streaming Target Features (@AMAP / Nanjing University) | 目标模型还在验证当前块时，就用逐层到达的隐藏特征提前草拟并修订下一块。 | [[paper]](https://arxiv.org/abs/2612.46599) | — |

<div id="budget-memory"></div>

## 📗 长度调度与显存 (27)

<div id="dynamic-budgeting"></div>

### 动态预算与调度 · Dynamic Budgeting (15)

> 按并发负载、请求难度与硬件延迟模型动态分配草稿长度和验证预算，避免高并发浪费

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.06 | [**WhiFlash**] Token-Level Cross-Paradigm Routing (@Samsung) | AR drafter 与 diffusion drafter 动态切换 | [[paper]](https://arxiv.org/abs/2606.07710) | — |
| 2026.06 | [**BlockPilot**] Instance-Adaptive Policy Learning for Diffusion-based Speculative Decoding (@阿里) | 在 prefill 后为每个请求选一次 DFlash 草稿块长。 | [[paper]](https://arxiv.org/abs/2606.31315) | [[code]](https://github.com/AMAP-ML/BlockPilot) ![](https://img.shields.io/github/stars/AMAP-ML/BlockPilot.svg?style=social) |
| 2026.07 | [**D-CUT** ★] Adaptive Verification Depth Pruning for Batched Speculative Decoding (@腾讯) | 按 batch 的验证预算裁剪深度，减少高并发验证浪费。 | [[paper]](https://arxiv.org/abs/2607.14647) | [[code]](https://github.com/vllm-project/vllm/pull/47131) ![](https://img.shields.io/github/stars/vllm-project/vllm.svg?style=social) |
| 2026.07 | [**AdaFlash** ★] Adaptive Speculative Decoding via On-Policy Distilled Diffusion Drafters (@南大) | 结合 on-policy 蒸馏与长度预测，动态调整草稿长度。 | [[paper]](https://arxiv.org/abs/2607.19223) | [[code]](https://github.com/ZinYY/AdaFlash) ![](https://img.shields.io/github/stars/ZinYY/AdaFlash.svg?style=social) |
| 2026.07 | [**AngelSpec / DFly**] AngelSpec: Towards Real-World High Performance Inference with Speculative Decoding (@腾讯) | 把 DFlash 架构增强、块内因果补偿和 D-CUT 式批级自适应验证合成一套面向真实服务负载的 DFly/AngelSpec 方案。 | [[paper]](https://arxiv.org/abs/2607.25852) | [[code]](https://github.com/Tencent/AngelSpec) ![](https://img.shields.io/github/stars/Tencent/AngelSpec.svg?style=social) |
| 2026.08 | [**LibraSpec**] Dynamic Diffusion-Based Speculative Decoding via Marginal-Gain-Driven Optimization (@中科大) | 用边际接受收益与验证成本确定每轮值得验证的候选范围。 | [[paper]](https://arxiv.org/abs/2608.08721) | — |
| 2026.09 | [**RecGuide**] Reciprocal Guidance: Orchestrating Draft and Verify Budgets for Advancing the Diffusion-AR Self-Speculation Frontier (@北大) | 按并发负载联合调度 diffusion 草拟与 AR 验证，改善固定草稿预算的效率。 | [[paper]](https://arxiv.org/abs/2609.34388) | — |
| 2026.09 | [**DScale**] Scaling Block-Diffusion Speculative Decoding with Adaptive Verification (@中科院) | 保留 DFlash 草稿长度与权重，跨请求分配一半验证槽位并消除 padding。 | [[paper]](https://arxiv.org/abs/2609.37532) | — |
| 2026.10 | [**AdaSpark**] Adaptive DSpark with Online Learning for Tree Verification and N-gram Fill (@Zeraix) | 在线学习验证延迟与候选接受率，让 DSpark 树宽和 n-gram 补充分支随负载调整。 | [[paper]](https://arxiv.org/abs/2610.05774) | [[code]](https://github.com/zeraix/imparo) ![](https://img.shields.io/github/stars/zeraix/imparo.svg?style=social) |
| 2026.10 | [**TableTune**] Measured, Self-Correcting Draft-Length Tables for Dynamic Speculative Decoding (@IBM) | 实测各批量与草稿长度的吞吐表，并随在线接受率变化修正；专门评估 DFlash。 | [[paper]](https://arxiv.org/abs/2610.38968) | [[code]](https://github.com/asm582/tabletune) ![](https://img.shields.io/github/stars/asm582/tabletune.svg?style=social) |
| 2026.11 | [**HybridSpec**] Throughput-Aware Speculative Decoding for Hybrid GDN-MoE Models (@Meta) | 按收益和 GDN–MoE 验证成本动态选长度，并在路由边界修正。 | [[paper]](https://arxiv.org/abs/2611.04055) | — |
| 2026.11 | [**CORE-DRAFT**] Cost-Reward Modeling for Draft Length Routing in Batched Speculative Decoding (@港科大) | 把整批验证成本和每条请求的预期 token 收益放进同一个优化问题，逐轮分配验证深度。 | [[paper]](https://arxiv.org/abs/2612.06332) | — |
| 2026.11 | [**ForeSpark** ★] Joint Draft and Verification Budget Scheduling for Parallel Speculative Decoding (@Meta) | 在草拟前预测接受收益，再按请求联合分配草稿长度和验证长度。 | [[paper]](https://arxiv.org/abs/2611.13442) | — |
| 2026.12 | [**Cadence**] Regulating the Speculation Externality in LLM Serving (@Stanford) | 用逐请求的延迟上限约束整批验证开销，避免高吞吐掩盖部分请求变慢。 | [[paper]](https://arxiv.org/abs/2612.04294) | — |
| 2026.12 | [**BudgetSpec**] Reducing Verification and Drafting Costs in Lossless Speculative Decoding (@弗吉尼亚大学) | 按 CUDA Graph 的实际执行代价分配验证预算，并只对入选草稿位置做词表投影和采样。 | [[paper]](https://arxiv.org/abs/2612.17739) | — |

<div id="long-context-memory"></div>

### 长上下文与去草稿 KV · Long Context & No-KV (12)

> 去掉独立草稿 KV 或将草稿注意力收窄为固定成本窗口，解决超长上下文稀释与显存膨胀

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.09 | [**H-Spec** ★] Parallel Speculative Decoding Without a Drafter-Side KV Cache (@Harvard) | 用末位 target hidden state 与原位 target KV 共同条件化并行 drafter，消除独立 drafter KV cache。 | [[paper]](https://arxiv.org/abs/2609.24197) | — |
| 2026.09 | [**LongSpark** ★] Efficient speculative decoding with a fixed-cost parallel drafter (@南大) | 用固定大小的三种 target 上下文视图，让并行 drafter 成本不再随前缀长度增长。 | [[paper]](https://arxiv.org/abs/2609.37029) | [[code]](https://github.com/Hao-Yuan-He/LongSpark) ![](https://img.shields.io/github/stars/Hao-Yuan-He/LongSpark.svg?style=social) |
| 2026.10 | [**SharpDraft**] Accelerating Long-Context Speculative Decoding with Cardinality-Aware Query Scaling (@UNIST) | 按可见 Key 数缩放 DFlash query，无需更新权重即可缓解长生成的 attention mass dilution。 | [[paper]](https://arxiv.org/abs/2610.05106) | — |
| 2026.10 | [**FOLD**] Position-Free Far Memory with Local Order for Long-Context Speculative Decoding (@中山大学) | 保持最近 token 的精确相对位置，把远端 KV 当作无位置记忆单独归一化，免训练扩展 drafter 的上下文。 | [[paper]](https://arxiv.org/abs/2610.20392) | [[code]](https://github.com/NuyoahNasuS/FOLD) ![](https://img.shields.io/github/stars/NuyoahNasuS/FOLD.svg?style=social) |
| 2026.10 | [**Frozen Short Drafter**] Long-Context Drafting Does Not Require Long-Context Drafters (@AMD) | 冻结现有短上下文 drafter，以有界缓存和 RoPE 位置重映射，使草拟开销在超长上下文保持可控。 | [[paper]](https://arxiv.org/abs/2610.20865) | — |
| 2026.10 | [**DLite** ★] History-free Speculative Decoding for Agentic AI (@上交) | 不维护 drafter 历史 KV，直接借用 target 隐状态做局部并行预测，以轻量顺序头恢复块内依赖。 | [[paper]](https://arxiv.org/abs/2610.23787) | [[code]](https://github.com/SJTU-DAI-Sys/DLite) ![](https://img.shields.io/github/stars/SJTU-DAI-Sys/DLite.svg?style=social) |
| 2026.12 | [**FreeLong**] Far, Not Just Long: What Limits Long-Context Speculative Decoding (@TU Darmstadt) | 把与当前生成有关的远处句子放到草稿的近端工作集，目标模型仍保留完整上下文。 | [[paper]](https://arxiv.org/abs/2612.03576) | — |
| 2026.12 | [**HiDraft**] Long Context Speculative Decoding with Hierarchical Drafter KV (@阳明交大) | 用目标验证层的注意力选择远端草稿 KV 页，在 GPU 滑窗预算内恢复远距证据。 | [[paper]](https://arxiv.org/abs/2612.14420) | [[code]](https://github.com/sharar-project/HiDraft) |
| 2026.12 | [**DSparse**] DSparse: A Block Diffusion Drafter with Block-Shared Sparse Attention (@南京大学) | 让整块候选共享同一组动态选出的历史 KV，减少长前缀下的草拟读带宽。 | [[paper]](https://arxiv.org/abs/2612.19852) | — |
| 2026.11 | [**DFly2**] DFly2: Turbocharging Long-Context Speculative Decoding by Sharing the Target's Sparsity (@Tencent) | 草稿层同时复用目标稀疏注意力的 KV 与索引器选定位置，省掉独立草稿 KV。 | [[paper]](https://arxiv.org/abs/2611.34776) | [[code]](https://github.com/Tencent/AngelSpec) |
| 2026.12 | [**Bifocal**] Bifocal: Decoupled Near-Private and Far-Shared KV Drafting for Long-Context Speculative Decoding (@Meituan LongCat Team) | 用固定大小的私有环形缓存看近处，从目标 KV 直接读取筛出的远处证据。 | [[paper]](https://arxiv.org/abs/2612.47059) | — |
| 2026.12 | [**LEND**] LEND: Ultra-Long-Context Speculative Decoding Needs Only One Reader (@TU Darmstadt) | 固定大小的近端 KV 保留局部历史，在很少的头组内从目标缓存读稀疏远端位置。 | [[paper]](https://arxiv.org/abs/2612.45079) | [[code]](https://github.com/TUDa-HWAI/LEND) |

<div id="special-multimodal"></div>

## 📓 特殊模型与多模态 (15)

<div id="looped-transformer"></div>

### Looped Transformer · Looped Transformer (6)

> 面向循环层/迭代精炼骨干的自投机流水线与低秩并行迭代修正

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.09 | [**LoopSpec** ★] Pipelined Self-Speculative Decoding for Looped Transformers (@首尔大学) | 直接把 looped Transformer 的浅层迭代输出当作早期 draft，流水线化与深层验证重叠，无需训练额外 drafter。 | [[paper]](https://arxiv.org/abs/2609.17184) | [[code]](https://github.com/kaist-flexml-lab/loopspec) ![](https://img.shields.io/github/stars/kaist-flexml-lab/loopspec.svg?style=social) |
| 2026.10 | [**LoopAhead**] Speculating Ahead for Faster Decoding in Looped Language Models (@上交) | 利用早期 loop 特征预测多个未来 token，并由深层 loop 反馈决定分支继续或暂停，实现更深 lookahead。 | [[paper]](https://arxiv.org/abs/2610.21594) | — |
| 2026.11 | [**Wavefront** ★] Low-Rank Drafting with Parallel Causal Refinement for Speculative Decoding (@俄勒冈大学) | 用低秩读出给草稿提供初值，再按固定轮数并行修正整个块。 | [[paper]](https://arxiv.org/abs/2611.31638) | — |
| 2026.12 | [**LoopD**] Diffusion Drafting for Looped Language Models (@MPI-IS) | 将循环语言模型的一个浅层循环改为并行扩散草稿，在同一前向步推进更深循环的验证。 | [[paper]](https://arxiv.org/abs/2612.03418) | — |
| 2026.12 | [**LoopMax**] Aggressive Speculative Decoding for Looped Transformers (@NUS) | 以目标循环模型的浅层并行出草稿，借浅层验证决定是否延长，多个草稿块共用一次完整验证。 | [[paper]](https://arxiv.org/abs/2612.11533) | [[code]](https://github.com/haiquanlu/LoopMax) |
| 2026.11 | [**2DSD**] 2DSD: Two-Dimensional Speculative Decoding for Looped Language Models (@UC Berkeley) | 在早期循环层读出 DFlash 块草稿，同时重叠已确认与暂定路径的循环计算。 | [[paper]](https://arxiv.org/abs/2612.35772) | [[code]](https://github.com/SqueezeAILab/2DSD) |

<div id="multimodal"></div>

### 多模态 · Multimodal (9)

> 将并行块扩散投机解码扩展至 VLM、文档 OCR 与自动驾驶 VLA 场景

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.04 | [**Fast-dVLM**] Efficient Block-Diffusion VLM via Direct Conversion from Autoregressive VLM (@港大) | 将完整 AR VLM 直接转为双模式 block-diffusion VLM，以同一模型并行草拟、因果验证。 | [[paper]](https://arxiv.org/abs/2604.06832) | [[code]](https://github.com/NVlabs/Fast-dLLM/tree/main/fast_dvlm) ![](https://img.shields.io/github/stars/NVlabs/Fast-dLLM.svg?style=social) |
| 2026.05 | [**Fast-dDrive**] Efficient Block-Diffusion VLM for Autonomous Driving (@北大) | 驾驶 VLA 按语义段并行起草值 token，固定 JSON scaffold，再由共享 AR 分支验证。 | [[paper]](https://arxiv.org/abs/2605.23163) | [[code]](https://github.com/NVlabs/Fast-dLLM/tree/main/fast_ddrive) ![](https://img.shields.io/github/stars/NVlabs/Fast-dLLM.svg?style=social) |
| 2026.08 | [**GLANCE** ★] Vision Is Not Overhead: One-Pass Block Drafting for Lossless Speculative Decoding in Vision-Language Models (@高丽大学) | 让 DFlash 风格的块扩散 drafter 直接读取 VLM 融合视觉语言状态，一次并行提议整块文本。 | [[paper]](https://arxiv.org/abs/2609.00355) | [[code]](https://github.com/js-lee-AI/GLANCE) ![](https://img.shields.io/github/stars/js-lee-AI/GLANCE.svg?style=social) |
| 2026.09 | [**GravityOCR**] Diffusion Drafts, AR Verifies: Accelerating Document OCR with Self-Speculative Decoding (@Trillion Labs) | 共享参数的 block-diffusion 草稿与 AR 验证，让 OCR 并行生成后再提交可信前缀。 | [[paper]](https://arxiv.org/abs/2609.26638) | [[code]](https://github.com/trillion-labs/GravityOCR) ![](https://img.shields.io/github/stars/trillion-labs/GravityOCR.svg?style=social) |
| 2026.11 | [**MMFlash** ★] Faster Speculative Decoding for Vision-Language Models (@NUS) | 按视觉依赖和草稿错误率重加权 DFlash 训练，改善视觉语言模型的块草稿接受率。 | [[paper]](https://arxiv.org/abs/2611.18482) | [[code]](https://github.com/fscdc/MMFlash) ![](https://img.shields.io/github/stars/fscdc/MMFlash.svg?style=social) |
| 2026.11 | [**VisHead-Spec**] Head-Routed Visual Attention for Multimodal Speculative Decoding (@Meta) | 仅让多模态草稿器中少量固定 KV 头读取目标顶层视觉特征，其余头只看文本，显著降低高并发 VLM 草拟开销。 | [[paper]](https://arxiv.org/abs/2611.21839) | — |
| 2026.12 | [**LinearSpec**] Drafting from the Target’s Memory for Long-Context Speculative Decoding in Hybrid Vision-Language Models (@Meta) | 直接读取混合 VLM 已缓存的 Gated DeltaNet 状态和目标注意力 KV，省去独立草稿 KV 与草稿 prefill。 | [[paper]](https://arxiv.org/abs/2612.02985) | — |
| 2026.12 | [**VistaSpec**] Preventing Speculative Decoding Degradation in Long-Horizon Multimodal Agents (@中科院信工所) | 按轮压缩草稿上下文，再校正历史图像导致的目标隐藏特征漂移。 | [[paper]](https://arxiv.org/abs/2612.14598) | [[code]](https://github.com/Senmo996/VistaSpec-official-code) |
| 2026.12 | [**SparseDFlash**] SparseDFlash: Dynamic Context Retrieval for Long-Video Speculative Decoding (@PYLER) | 保留完整视频上下文，按草拟轮动态取用相关视觉块。 | [[paper]](https://arxiv.org/abs/2612.30324) | — |

<div id="other-group"></div>

## 📒 其他 (6)

<div id="other"></div>

### 有损验证 / 评测 / 相邻路线 · Lossy / Eval / Adjacent (6)

> 收录有损近似验证、高并发能耗实证评测与相邻扩散修正路线，与主流无损 DFlash 脉络区分

| Date | Method & Paper | Core Idea | Paper | Code |
|:---:|---|---|---:|---|
| 2026.07 | [**Speculative Correction**] Draft-then-Refine Decoding for Diffusion LMs (@NUS) | 相邻路线，不是纯 DFlash 改造 | [[paper]](https://arxiv.org/abs/2608.02625) | — |
| 2026.08 | [**ASD** ★] Approximate Speculative Decoding (@北航) | 在可控预算内接受少量不匹配 token，复用已验证的连续后缀。 | [[paper]](https://arxiv.org/abs/2608.03447) | [[code]](https://github.com/Kissmetothemoon/ASD) ![](https://img.shields.io/github/stars/Kissmetothemoon/ASD.svg?style=social) |
| 2026.08 | [**Multimodal Diffusion SD Diagnosis**] Is Multimodal Speculative Decoding Ready for Diffusion-Based Parallel Drafting? A Survey and Empirical Diagnosis (@华为) | 面向多模态 VLM 投机解码的实证诊断与综述，系统评测 DFlash / DSpark 块扩散草稿器在图文任务中的瓶颈。 | [[paper]](https://arxiv.org/abs/2608.20743) | — |
| 2026.10 | [**Speculative Diffusion Tradeoffs**] Speculative Diffusion is a Tale of Two Tradeoffs (@UCLA) | 联合调节扩散去噪步数与验证宽松度两个旋钮，刻画有损投机扩散解码的速度–质量 Pareto 前沿。 | [[paper]](https://arxiv.org/abs/2610.31819) | — |
| 2026.10 | [**Only Accepted Tokens Count**] An Energy Accounting of Speculative Decoding Under Latency Targets (@FAU) | 实测 DFlash 等草稿器在不同并发下的单位 token 能耗，指出长块验证在高并发时可能由节能转为耗能。 | [[paper]](https://arxiv.org/abs/2610.40287) | — |
| 2026.11 | [**Adversarial Speculative Reasoning**] Adversarial Speculative Reasoning Improves Long Horizon Agents (@Subconscious) | 用对抗草稿器在关键决策点主动触发拒绝以重分配上下文编码精度，不改变目标分布却提升长程 Agent 推理通过率。 | [[paper]](https://arxiv.org/abs/2611.05345) | — |

---

<details>
<summary>DFlash 研究路线图</summary>

![DFlash 方法路线图](assets/dflash-method-roadmap.svg)

</details>

## DFlash timeline

[在研究图谱查看时间线](https://joelulu.github.io/Awesome-Parallel-Speculative-Decoding/#research-map)

## Daily Briefs

| 日期 | 方法 | 它解决的问题 |
|---|---|---|
| 12-31 | [Bifocal、DStream、FLASHLight、LEND 与 DSpine2](daily/2026-12-31.md) | 长上下文草稿缓存、重叠草拟与量化保前缀 |
| 12-28 | [TorchSpec、PlateauTree、Uno-Half 与 DFly2](daily/2026-12-28.md) | 长序列训练、昇腾树验证、混合自草拟与索引复用 |
| 12-25 | [DraftPort、PASTree、DASH、FuseSpec 与 2DSD](daily/2026-12-25.md) | 草稿迁移、条件选树、混合状态融合与并行验证 |
| 12-22 | [SparseDFlash、DraftBridge、SoloSpec 与 SGLang](daily/2026-12-22.md) | 长视频动态检索、神经草稿续写、跨轮预测复用 |
| 12-19 | [DSpruce、Ocyroe、ReTree、SpeCo 与 DFusion](daily/2026-12-19.md) | 短名单纠偏、长程树验证、分支复用、在线共训与特征融合 |
| 12-16 | [DSparse、PivotDraft、BudgetSpec 与 Millrace](daily/2026-12-16.md) | 块共享稀疏草拟、同轮扩树、高并发预算与特征流水线 |
| 12-13 | [HiDraft、VistaSpec、Packed-SS 与 E2E-TV](daily/2026-12-13.md) | 远端草稿页、多轮特征校正、单调用调度和接受感知训练 |
| 12-10 | [LoopMax、DICE v2、Spancast、Cadence、CORE-DRAFT](daily/2026-12-10.md) | 循环分层验证、随机构树、迁移草稿与高并发预算 |
| 12-07 | [HeadStart、FreeLong、LoopD、Arbora、SpecZip](daily/2026-12-07.md) | 提前草拟、远距证据、循环模型、候选树和离线训练 |
| 12-04 | [LinearSpec 与 vLLM 草稿部署](daily/2026-12-04.md) | 长文档草稿内存复用与大模型 DSpark／DFlash2 服务 |
| 12-01 | [PaPaSpec、DICE](daily/2026-12-01.md) | 重叠草拟与验证、按验证随机抽样分配候选预算 |
| 11-28 | [Wavefront、ForeSpark、LibraSpec、BlockPilot](daily/2026-11-28.md) | 并行块内校正、联合预算、免训练验证及请求级选块 |
| 11-25 | [CPA、CoPyro、GaaD、D-REAL](daily/2026-11-25.md) | 块内前缀校正、检索候选注入、语法验证、直接优化期望接受长度 |
| 11-22 | [NarrowSpec、DNeo、ReAnchor](daily/2026-11-22.md) | 降低草稿宽度、改善目标特征编码、复用被拒验证状态 |
| 11-19 | [DynaDFlash](daily/2026-11-19.md) | 固定投影无法按当前上下文调整各层 target hidden 的贡献，改为按 token 动态门控 |

完整时间线、方法卡片与全部日报见[交互工作台](https://joelulu.github.io/Awesome-Parallel-Speculative-Decoding/) · [历史目录](archive/README-full-2026-11-19.md)。

## 仓库里有什么

| 路径 | 内容 |
|---|---|
| `src/data/` | 唯一数据源：143 个方法（含 6 组正交 facets、第一单位与标杆标记）、5 大类 12+1 子类、185 条关系、151 组基准对照、49 篇日报、42 条工程雷达 PR/Issue |
| `src/` | 站点实现（React 19 + Vite 7，方法全景思维导图 + 方向总览对比表 / 星球关系图 / 平行时间线 / 工程雷达四视图工作台） |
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
- 网站本地预览与发布：见 [WEBSITE.md](WEBSITE.md)

## 核心参考

> **DFlash: Block Diffusion for Flash Speculative Decoding** — [arXiv:2602.06036](https://arxiv.org/abs/2602.06036)
