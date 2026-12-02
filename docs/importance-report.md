# importance 重算报告 · src/data

> 本文件由 `npm run rescore` 生成，请勿手改。口径见脚本里的 `WEIGHTS` 与 `TIER_SHARE`。

改前分布：{"2":31,"3":38,"4":25,"5":10}
改后分布：{"2":30,"3":39,"4":25,"5":10}

重要性的唯一来源是结构信号，不接受手改 JSON。要调整，改权重后重跑，让所有人都能复核结论。

| # | 方法 | 方向 | 结构分 | 变化 | 依据 |
|---|---|---|---|---|---|
| 1 | DFlash | draft-architecture | 343.8 | 5 → **5** | 被 69 篇用作基线 · 被 61 篇后续工作继承 · 被库内 14 篇引用 · 1 组可核验实验 · 方向首篇 · 主流引擎已适配 · 一线机构工作 |
| 2 | DSpark | intra-block-causality | 127.6 | 5 → **5** | 被 31 篇用作基线 · 被 18 篇后续工作继承 · 被库内 5 篇引用 · 2 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 3 | DDTree | tree-search | 43.7 | 5 → **5** | 被 11 篇用作基线 · 被 5 篇后续工作继承 · 被库内 1 篇引用 · 1 组可核验实验 · 方向首篇 |
| 4 | DFlash 2 | intra-block-causality | 34.3 | 5 → **5** | 被 6 篇用作基线 · 被 5 篇后续工作继承 · 被库内 2 篇引用 · 2 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 5 | Domino | intra-block-causality | 26 | 5 → **5** | 被 8 篇用作基线 · 被 1 篇后续工作继承 · 被库内 1 篇引用 · 1 组可核验实验 · 方向首篇 · 主流引擎已适配 |
| 6 | D-PACE | training-objective | 25.6 | 5 → **5** | 被 5 篇用作基线 · 被 3 篇后续工作继承 · 被库内 2 篇引用 · 1 组可核验实验 · 方向首篇 |
| 7 | DARTree | tree-search | 11.4 | 5 → **5** | 被 2 篇用作基线 · 被 1 篇后续工作继承 · 1 组可核验实验 · 一线机构工作 |
| 8 | DFlare | draft-architecture | 11.1 | 5 → **5** | 被 1 篇用作基线 · 被 2 篇后续工作继承 · 1 组可核验实验 · 一线机构工作 |
| 9 | LoopSpec | looped-transformer | 11 | 5 → **5** | 被 1 篇用作基线 · 被 1 篇后续工作继承 · 1 组可核验实验 · 方向首篇 · 主流引擎已适配 |
| 10 | Fast-dVLM | multimodal | 10.9 | 5 → **5** | 被 1 篇后续工作继承 · 1 组可核验实验 · 方向首篇 · 主流引擎已适配 · 一线机构工作 |
| 11 | JetSpec | tree-search | 10.9 | 4 → **4** | 被 1 篇用作基线 · 被 1 篇后续工作继承 · 1 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 12 | Draft-OPD | post-training-opd | 9.3 | 4 → **4** | 被 2 篇用作基线 · 被 1 篇后续工作继承 · 1 组可核验实验 |
| 13 | CaDDTree | tree-search | 9.3 | 4 → **4** | 被 2 篇用作基线 · 被 1 篇后续工作继承 · 1 组可核验实验 |
| 14 | D-CUT | dynamic-budgeting | 8.3 | 4 → **4** | 被 1 篇后续工作继承 · 1 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 15 | AngelSpec / DFly | dynamic-budgeting | 6.9 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 16 | CPA | intra-block-causality | 6.4 | 4 → **4** | 2 组可核验实验 · 主流引擎已适配 |
| 17 | LongSpark | long-context-memory | 6.1 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 18 | D-PAL | training-objective | 6.1 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 19 | DynaDFlash | draft-architecture | 6.1 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 20 | UBTree | tree-search | 5.9 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 21 | D-REAL | training-objective | 5.9 | 4 → **4** | 2 组可核验实验 · 主流引擎已适配 |
| 22 | Fast-dDrive | multimodal | 5.8 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 · 一线机构工作 |
| 23 | AdaFlash | dynamic-budgeting | 5.7 | 4 → **4** | 被 1 篇用作基线 · 1 组可核验实验 · 主流引擎已适配 |
| 24 | GLANCE | multimodal | 5.6 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 25 | FOLD | long-context-memory | 5.6 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 26 | TableTune | dynamic-budgeting | 5.6 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 27 | MMFlash | multimodal | 5.6 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 28 | DNeo | draft-architecture | 5.6 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 29 | DLite | long-context-memory | 5.5 | 4 → **4** | 2 组可核验实验 |
| 30 | Wavefront | looped-transformer | 5.4 | 4 → **4** | 2 组可核验实验 · 主流引擎已适配 |
| 31 | PaPaSpec | macro-parallel-loop | 5.4 | 4 → **4** | 2 组可核验实验 · 主流引擎已适配 |
| 32 | BlockPilot | dynamic-budgeting | 5 | 3 → **4** | 1 组可核验实验 · 一线机构工作 |
| 33 | CoPyro | retrieval-grammar | 4.9 | 4 → **4** | 2 组可核验实验 · 主流引擎已适配 |
| 34 | DFlow | rejected-state-reuse | 4.7 | 4 → **4** | 被 1 篇用作基线 · 1 组可核验实验 |
| 35 | NCP-ArchPreview | draft-architecture | 4.7 | 3 → **3** | 1 组可核验实验 |
| 36 | H-Spec | long-context-memory | 4.7 | 3 → **3** | 1 组可核验实验 · 方向首篇 |
| 37 | DPara | macro-parallel-loop | 4.7 | 3 → **3** | 1 组可核验实验 · 方向首篇 |
| 38 | Carryover Drafting | rejected-state-reuse | 4.6 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 39 | RecGuide | dynamic-budgeting | 4.6 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 40 | ForeSpark | dynamic-budgeting | 4.6 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 41 | DICE | tree-search | 4.6 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 42 | xPress | intra-block-causality | 4.3 | 3 → **3** | 被 1 篇用作基线 · 1 组可核验实验 |
| 43 | DLoop | macro-parallel-loop | 4.3 | 3 → **3** | 2 组可核验实验 · 一线机构工作 |
| 44 | BASTION | tree-search | 4.2 | 3 → **3** | 1 组可核验实验 |
| 45 | ReTrace | rejected-state-reuse | 4.2 | 3 → **3** | 1 组可核验实验 · 方向首篇 |
| 46 | GravityOCR | multimodal | 4.2 | 3 → **3** | 1 组可核验实验 |
| 47 | CAST | tree-search | 4.2 | 3 → **3** | 1 组可核验实验 |
| 48 | ALR + IRA | training-objective | 4.2 | 3 → **3** | 1 组可核验实验 |
| 49 | AdaSpark | dynamic-budgeting | 4.2 | 3 → **3** | 1 组可核验实验 |
| 50 | ReaDy | draft-architecture | 4.2 | 3 → **3** | 1 组可核验实验 |
| 51 | FlashMap | intra-block-causality | 4.2 | 3 → **3** | 1 组可核验实验 |
| 52 | Target Regeneration | training-objective | 4.2 | 3 → **3** | 1 组可核验实验 |
| 53 | Hybrid Spark | retrieval-grammar | 4.2 | 3 → **3** | 方向首篇 · 一线机构工作 |
| 54 | D3D | macro-parallel-loop | 4.2 | 3 → **3** | 1 组可核验实验 |
| 55 | ChainFlow | draft-architecture | 4.2 | 3 → **3** | 1 组可核验实验 |
| 56 | DSpine | intra-block-causality | 4.1 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 57 | DRelay | intra-block-causality | 4.1 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 58 | SharpDraft | long-context-memory | 4.1 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 59 | Only Accepted Tokens Count | other | 4.1 | 4 → **4** | 1 组可核验实验 · 主流引擎已适配 |
| 60 | Weights That Stay | intra-block-causality | 4.1 | 3 → **3** | 主流引擎已适配 · 一线机构工作 |
| 61 | NarrowSpec | draft-architecture | 4.1 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 62 | Grammar-as-a-Draft | retrieval-grammar | 4.1 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 63 | DMTP | draft-architecture | 4.1 | 4 → **3** | 主流引擎已适配 · 一线机构工作 |
| 64 | Online Draft Co-Training | post-training-opd | 4 | 3 → **3** | 1 组可核验实验 · 一线机构工作 |
| 65 | SpecOPD | post-training-opd | 4 | 3 → **3** | 2 组可核验实验 |
| 66 | DominoTree | tree-search | 3.7 | 3 → **3** | 1 组可核验实验 · 主流引擎已适配 |
| 67 | D3Tree | tree-search | 3.7 | 3 → **3** | 1 组可核验实验 |
| 68 | JetSpec++ | macro-parallel-loop | 3.5 | 3 → **3** | 1 组可核验实验 · 一线机构工作 |
| 69 | ReAnchor | rejected-state-reuse | 3.5 | 3 → **3** | 2 组可核验实验 |
| 70 | TAPS | tree-search | 3.2 | 3 → **3** | 1 组可核验实验 |
| 71 | LibraSpec | dynamic-budgeting | 3.2 | 3 → **3** | 1 组可核验实验 |
| 72 | DForkTree | tree-search | 3.2 | 2 → **3** | 1 组可核验实验 |
| 73 | Multi-Future Drafting | tree-search | 3.2 | 2 → **3** | 1 组可核验实验 |
| 74 | WhiFlash | dynamic-budgeting | 3.1 | 2 → **3** | 1 组可核验实验 · 方向首篇 · 一线机构工作 |
| 75 | ASD | other | 3.1 | 2 → **2** | 1 组可核验实验 |
| 76 | Frozen Short Drafter | long-context-memory | 3 | 2 → **2** | 1 组可核验实验 · 主流引擎已适配 |
| 77 | PRESTO | tree-search | 2.7 | 2 → **2** | 1 组可核验实验 |
| 78 | Multimodal Diffusion SD Diagnosis | other | 2.7 | 2 → **2** | 一线机构工作 |
| 79 | DScale | dynamic-budgeting | 2.7 | 2 → **2** | 1 组可核验实验 |
| 80 | D-Loop | intra-block-causality | 2.7 | 2 → **2** | 1 组可核验实验 |
| 81 | DScout | training-objective | 2.7 | 2 → **2** | 1 组可核验实验 |
| 82 | EDR | training-objective | 2.7 | 2 → **2** | 1 组可核验实验 |
| 83 | DCOCO | intra-block-causality | 2.7 | 2 → **2** | 1 组可核验实验 |
| 84 | TreeSpark | tree-search | 2.7 | 2 → **2** | 1 组可核验实验 |
| 85 | DStill | training-objective | 2.7 | 2 → **2** | 1 组可核验实验 |
| 86 | MDraft | post-training-opd | 2.7 | 2 → **2** | 1 组可核验实验 |
| 87 | HybridSpec | dynamic-budgeting | 2.7 | 2 → **2** | 1 组可核验实验 |
| 88 | VisHead-Spec | multimodal | 2.7 | 3 → **2** | 一线机构工作 |
| 89 | VAT | training-objective | 2.4 | 2 → **2** | 2 组可核验实验 · 一线机构工作 |
| 90 | Test-Time Speculation | post-training-opd | 2.3 | 2 → **2** | 1 组可核验实验 · 方向首篇 |
| 91 | TreeFlash | intra-block-causality | 2.3 | 2 → **2** | 1 组可核验实验 |
| 92 | D²SD | tree-search | 2.3 | 2 → **2** | 1 组可核验实验 |
| 93 | Speculative Correction | other | 2.3 | 2 → **2** | 1 组可核验实验 · 方向首篇 |
| 94 | DeLS-Spec | intra-block-causality | 2.3 | 2 → **2** | 1 组可核验实验 |
| 95 | LiLiCorr | intra-block-causality | 2.2 | 2 → **2** | 1 组可核验实验 · 主流引擎已适配 |
| 96 | LoopAhead | looped-transformer | 2.1 | 2 → **2** | 1 组可核验实验 |
| 97 | Speculative Diffusion Tradeoffs | other | 1.9 | 2 → **2** | 暂无结构与实验证据，层级由时间与来源定位 |
| 98 | TVP | training-objective | 1.9 | 3 → **2** | 暂无结构与实验证据，层级由时间与来源定位 |
| 99 | Adversarial Speculative Reasoning | other | 1.9 | 2 → **2** | 暂无结构与实验证据，层级由时间与来源定位 |
| 100 | Spec-AUF | training-objective | 1.6 | 2 → **2** | 2 组可核验实验 |
| 101 | Teaching L2R | training-objective | 0.8 | 2 → **2** | 1 组可核验实验 |
| 102 | HyperDFlash | draft-architecture | 0.8 | 2 → **2** | 1 组可核验实验 |
| 103 | DBLAST | intra-block-causality | 0.8 | 2 → **2** | 1 组可核验实验 |
| 104 | DBloom | draft-architecture | 0.8 | 2 → **2** | 1 组可核验实验 |

