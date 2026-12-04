# importance 重算报告 · src/data

> 本文件由 `npm run rescore` 生成，请勿手改。口径见脚本里的 `WEIGHTS` 与 `TIER_SHARE`。

改前分布：{"2":30,"3":40,"4":25,"5":10}
改后分布：{"2":30,"3":39,"4":25,"5":11}

重要性的唯一来源是结构信号，不接受手改 JSON。要调整，改权重后重跑，让所有人都能复核结论。

| # | 方法 | 方向 | 结构分 | 变化 | 依据 |
|---|---|---|---|---|---|
| 1 | DFlash | draft-architecture | 351.8 | 5 → **5** | 被 71 篇用作基线 · 被 62 篇后续工作继承 · 被库内 15 篇引用 · 1 组可核验实验 · 方向首篇 · 主流引擎已适配 · 一线机构工作 |
| 2 | DSpark | intra-block-causality | 135.6 | 5 → **5** | 被 33 篇用作基线 · 被 19 篇后续工作继承 · 被库内 6 篇引用 · 2 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 3 | DDTree | tree-search | 43.7 | 5 → **5** | 被 11 篇用作基线 · 被 5 篇后续工作继承 · 被库内 1 篇引用 · 1 组可核验实验 · 方向首篇 |
| 4 | DFlash 2 | intra-block-causality | 34.3 | 5 → **5** | 被 6 篇用作基线 · 被 5 篇后续工作继承 · 被库内 2 篇引用 · 2 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 5 | Domino | intra-block-causality | 26 | 5 → **5** | 被 8 篇用作基线 · 被 1 篇后续工作继承 · 被库内 1 篇引用 · 1 组可核验实验 · 方向首篇 · 主流引擎已适配 |
| 6 | D-PACE | training-objective | 25.6 | 5 → **5** | 被 5 篇用作基线 · 被 3 篇后续工作继承 · 被库内 2 篇引用 · 1 组可核验实验 · 方向首篇 |
| 7 | DARTree | tree-search | 11.4 | 5 → **5** | 被 2 篇用作基线 · 被 1 篇后续工作继承 · 1 组可核验实验 · 一线机构工作 |
| 8 | DFlare | draft-architecture | 11.1 | 5 → **5** | 被 1 篇用作基线 · 被 2 篇后续工作继承 · 1 组可核验实验 · 一线机构工作 |
| 9 | LoopSpec | looped-transformer | 11 | 5 → **5** | 被 1 篇用作基线 · 被 1 篇后续工作继承 · 1 组可核验实验 · 方向首篇 · 主流引擎已适配 |
| 10 | Fast-dVLM | multimodal | 10.9 | 5 → **5** | 被 1 篇后续工作继承 · 1 组可核验实验 · 方向首篇 · 主流引擎已适配 · 一线机构工作 |
| 11 | JetSpec | tree-search | 10.9 | 4 → **5** | 被 1 篇用作基线 · 被 1 篇后续工作继承 · 1 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 12 | Draft-OPD | post-training-opd | 9.3 | 4 → **4** | 被 2 篇用作基线 · 被 1 篇后续工作继承 · 1 组可核验实验 |
| 13 | CaDDTree | tree-search | 9.3 | 4 → **4** | 被 2 篇用作基线 · 被 1 篇后续工作继承 · 1 组可核验实验 |
| 14 | D-CUT | dynamic-budgeting | 8.3 | 4 → **4** | 被 1 篇后续工作继承 · 1 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 15 | AngelSpec / DFly | dynamic-budgeting | 6.9 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 16 | CPA | intra-block-causality | 6.4 | 4 → **4** | 2 组可核验实验 · 主流引擎已适配 |
| 17 | LinearSpec | multimodal | 6.2 | 3 → **4** | 2 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 18 | LongSpark | long-context-memory | 6.1 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 19 | D-PAL | training-objective | 6.1 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 20 | DynaDFlash | draft-architecture | 6.1 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 21 | UBTree | tree-search | 5.9 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 22 | D-REAL | training-objective | 5.9 | 4 → **4** | 2 组可核验实验 · 主流引擎已适配 |
| 23 | Fast-dDrive | multimodal | 5.8 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 24 | AdaFlash | dynamic-budgeting | 5.7 | 4 → **4** | 被 1 篇用作基线 · 1 组可核验实验 · 主流引擎已适配 |
| 25 | GLANCE | multimodal | 5.6 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 26 | FOLD | long-context-memory | 5.6 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 27 | TableTune | dynamic-budgeting | 5.6 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 28 | MMFlash | multimodal | 5.6 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 29 | DNeo | draft-architecture | 5.6 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 30 | DLite | long-context-memory | 5.5 | 4 → **4** | 2 组可核验实验 |
| 31 | Wavefront | looped-transformer | 5.4 | 4 → **4** | 2 组可核验实验 · 主流引擎已适配 |
| 32 | PaPaSpec | macro-parallel-loop | 5.4 | 4 → **4** | 2 组可核验实验 · 主流引擎已适配 |
| 33 | BlockPilot | dynamic-budgeting | 5 | 4 → **4** | 1 组可核验实验 · 一线机构工作 |
| 34 | CoPyro | retrieval-grammar | 4.9 | 4 → **4** | 2 组可核验实验 · 主流引擎已适配 |
| 35 | DFlow | rejected-state-reuse | 4.7 | 4 → **4** | 被 1 篇用作基线 · 1 组可核验实验 |
| 36 | NCP-ArchPreview | draft-architecture | 4.7 | 3 → **3** | 1 组可核验实验 |
| 37 | H-Spec | long-context-memory | 4.7 | 3 → **3** | 1 组可核验实验 · 方向首篇 |
| 38 | DPara | macro-parallel-loop | 4.7 | 3 → **3** | 1 组可核验实验 · 方向首篇 |
| 39 | Carryover Drafting | rejected-state-reuse | 4.6 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 40 | RecGuide | dynamic-budgeting | 4.6 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 41 | ForeSpark | dynamic-budgeting | 4.6 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 42 | DICE | tree-search | 4.6 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 43 | xPress | intra-block-causality | 4.3 | 3 → **3** | 被 1 篇用作基线 · 1 组可核验实验 |
| 44 | DLoop | macro-parallel-loop | 4.3 | 3 → **3** | 2 组可核验实验 · 一线机构工作 |
| 45 | BASTION | tree-search | 4.2 | 3 → **3** | 1 组可核验实验 |
| 46 | ReTrace | rejected-state-reuse | 4.2 | 3 → **3** | 1 组可核验实验 · 方向首篇 |
| 47 | GravityOCR | multimodal | 4.2 | 3 → **3** | 1 组可核验实验 |
| 48 | CAST | tree-search | 4.2 | 3 → **3** | 1 组可核验实验 |
| 49 | ALR + IRA | training-objective | 4.2 | 3 → **3** | 1 组可核验实验 |
| 50 | AdaSpark | dynamic-budgeting | 4.2 | 3 → **3** | 1 组可核验实验 |
| 51 | ReaDy | draft-architecture | 4.2 | 3 → **3** | 1 组可核验实验 |
| 52 | FlashMap | intra-block-causality | 4.2 | 3 → **3** | 1 组可核验实验 |
| 53 | Target Regeneration | training-objective | 4.2 | 3 → **3** | 1 组可核验实验 |
| 54 | Hybrid Spark | retrieval-grammar | 4.2 | 3 → **3** | 方向首篇 · 一线机构工作 |
| 55 | D3D | macro-parallel-loop | 4.2 | 3 → **3** | 1 组可核验实验 |
| 56 | ChainFlow | draft-architecture | 4.2 | 3 → **3** | 1 组可核验实验 |
| 57 | DSpine | intra-block-causality | 4.1 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 58 | DRelay | intra-block-causality | 4.1 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 59 | SharpDraft | long-context-memory | 4.1 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 60 | Only Accepted Tokens Count | other | 4.1 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 61 | Weights That Stay | intra-block-causality | 4.1 | 3 → **3** | 主流引擎已适配 · 一线机构工作 |
| 62 | NarrowSpec | draft-architecture | 4.1 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 63 | Grammar-as-a-Draft | retrieval-grammar | 4.1 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 64 | DMTP | draft-architecture | 4.1 | 3 → **3** | 主流引擎已适配 · 一线机构工作 |
| 65 | Online Draft Co-Training | post-training-opd | 4 | 3 → **3** | 1 组可核验实验 · 一线机构工作 |
| 66 | SpecOPD | post-training-opd | 4 | 3 → **3** | 2 组可核验实验 |
| 67 | DominoTree | tree-search | 3.7 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 68 | D3Tree | tree-search | 3.7 | 3 → **3** | 1 组可核验实验 |
| 69 | JetSpec++ | macro-parallel-loop | 3.5 | 3 → **3** | 1 组可核验实验 · 一线机构工作 |
| 70 | ReAnchor | rejected-state-reuse | 3.5 | 3 → **3** | 2 组可核验实验 |
| 71 | TAPS | tree-search | 3.2 | 3 → **3** | 1 组可核验实验 |
| 72 | LibraSpec | dynamic-budgeting | 3.2 | 3 → **3** | 1 组可核验实验 |
| 73 | DForkTree | tree-search | 3.2 | 3 → **3** | 1 组可核验实验 |
| 74 | Multi-Future Drafting | tree-search | 3.2 | 3 → **3** | 1 组可核验实验 |
| 75 | WhiFlash | dynamic-budgeting | 3.1 | 3 → **3** | 1 组可核验实验 · 方向首篇 · 一线机构工作 |
| 76 | ASD | other | 3.1 | 2 → **2** | 1 组可核验实验 |
| 77 | Frozen Short Drafter | long-context-memory | 3 | 2 → **2** | 1 组可核验实验 · 主流引擎已适配 |
| 78 | PRESTO | tree-search | 2.7 | 2 → **2** | 1 组可核验实验 |
| 79 | Multimodal Diffusion SD Diagnosis | other | 2.7 | 2 → **2** | 一线机构工作 |
| 80 | DScale | dynamic-budgeting | 2.7 | 2 → **2** | 1 组可核验实验 |
| 81 | D-Loop | intra-block-causality | 2.7 | 2 → **2** | 1 组可核验实验 |
| 82 | DScout | training-objective | 2.7 | 2 → **2** | 1 组可核验实验 |
| 83 | EDR | training-objective | 2.7 | 2 → **2** | 1 组可核验实验 |
| 84 | DCOCO | intra-block-causality | 2.7 | 2 → **2** | 1 组可核验实验 |
| 85 | TreeSpark | tree-search | 2.7 | 2 → **2** | 1 组可核验实验 |
| 86 | DStill | training-objective | 2.7 | 2 → **2** | 1 组可核验实验 |
| 87 | MDraft | post-training-opd | 2.7 | 2 → **2** | 1 组可核验实验 |
| 88 | HybridSpec | dynamic-budgeting | 2.7 | 2 → **2** | 1 组可核验实验 |
| 89 | VisHead-Spec | multimodal | 2.7 | 2 → **2** | 一线机构工作 |
| 90 | VAT | training-objective | 2.4 | 2 → **2** | 2 组可核验实验 · 一线机构工作 |
| 91 | Test-Time Speculation | post-training-opd | 2.3 | 2 → **2** | 1 组可核验实验 · 方向首篇 |
| 92 | TreeFlash | intra-block-causality | 2.3 | 2 → **2** | 1 组可核验实验 |
| 93 | D²SD | tree-search | 2.3 | 2 → **2** | 1 组可核验实验 |
| 94 | Speculative Correction | other | 2.3 | 2 → **2** | 1 组可核验实验 · 方向首篇 |
| 95 | DeLS-Spec | intra-block-causality | 2.3 | 2 → **2** | 1 组可核验实验 |
| 96 | LiLiCorr | intra-block-causality | 2.2 | 2 → **2** | 1 组可核验实验 · 主流引擎已适配 |
| 97 | LoopAhead | looped-transformer | 2.1 | 2 → **2** | 1 组可核验实验 |
| 98 | Speculative Diffusion Tradeoffs | other | 1.9 | 2 → **2** | 暂无结构与实验证据，层级由时间与来源定位 |
| 99 | TVP | training-objective | 1.9 | 2 → **2** | 暂无结构与实验证据，层级由时间与来源定位 |
| 100 | Adversarial Speculative Reasoning | other | 1.9 | 2 → **2** | 暂无结构与实验证据，层级由时间与来源定位 |
| 101 | Spec-AUF | training-objective | 1.6 | 2 → **2** | 2 组可核验实验 |
| 102 | Teaching L2R | training-objective | 0.8 | 2 → **2** | 1 组可核验实验 |
| 103 | HyperDFlash | draft-architecture | 0.8 | 2 → **2** | 1 组可核验实验 |
| 104 | DBLAST | intra-block-causality | 0.8 | 2 → **2** | 1 组可核验实验 |
| 105 | DBloom | draft-architecture | 0.8 | 2 → **2** | 1 组可核验实验 |

