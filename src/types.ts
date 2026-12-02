export type CodeLink = {
  url: string;
  repo: string;
  kind: string;
  label?: string;
  evidenceUrl?: string;
  checkedAt?: string;
  availability?: 'available' | 'unavailable' | 'placeholder' | 'pull-request';
};

export type TrainingCostFacet = 'training_free' | 'light_calibration' | 'post_train_only' | 'train_from_scratch';
export type LosslessnessFacet = 'strict_lossless' | 'greedy_only_lossless' | 'lossy';
export type RegimeFacet = 'high_concurrency' | 'long_context' | 'code_or_structured' | 'rl_rollout';
export type MechanismFacet = 'tree' | 'verify_only_dynamic' | 'joint_dynamic' | 'no_draft_kv' | 'loop';
export type BackboneFacet = 'moe_mla' | 'sparse_attn' | 'linear_hybrid' | 'native_mtp';
export type EngineeringFacet = 'vllm' | 'sglang' | 'trt_llm' | 'specforge' | 'speculators' | 'code_open' | 'tier1_lab';

export type MethodFacets = {
  trainingCost: TrainingCostFacet;
  losslessness: LosslessnessFacet;
  regimes: RegimeFacet[];
  mechanisms: MechanismFacet[];
  backbones: BackboneFacet[];
  engineering: EngineeringFacet[];
};

export type QuickTagId = 'training_free' | 'high_concurrency' | 'long_context' | 'tree' | 'loop' | 'engine_ready';
export type DirectionSortMode = 'default' | 'importance' | 'chronological';

export type Method = {
  id: string;
  benchmarkReview: 'verified' | 'pending';
  name: string;
  title: string;
  date: string | null;
  dateLabel: string;
  affiliation?: string;
  category: string;
  anchor?: boolean;
  tags: string[];
  facets?: MethodFacets;
  summary: string;
  problem: string;
  solution: string;
  paperUrl: string | null;
  sourceUrl: string;
  code: CodeLink[];
  status: string;
  citationStatus: string;
  importance: number;
  /** 由 scripts/rescore-importance.mjs 生成：这个层级是怎么算出来的 */
  importanceBasis?: string;
  pinned: boolean;
  reason: string;
  updatedAt: string;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  color: string;
  english: string;
  groupId?: string;
  groupName?: string;
  groupColor?: string;
  groupOrder?: number;
};

export type CategoryGroup = {
  id: string;
  name: string;
  color: string;
  order: number;
  categories: Category[];
};

export type Relation = {
  source: string;
  target: string;
  type: string;
  status: string;
  evidenceUrl: string;
  note: string;
};

export type Stars = Record<string, { count: number; updatedAt: string }>;

export type Brief = {
  date: string;
  title: string;
  archiveUrl: string;
  items: { title: string; summary: string; sourceUrl: string | null; methodIds: string[] }[];
};

/** 已核验的引用边，与 Relation 分开存放，因为引用层和演进层的箭头方向相反。 */
export type CitationEdge = {
  source: string;
  target: string;
  role?: string;
  location?: string;
  evidenceUrl?: string;
  note?: string;
};

export type BenchmarkPeer = { methodId?: string; label: string; note: string };

/** 一组对照实验：谁和谁比、在什么设置下比、结论是什么。 */
export type Benchmark = {
  methodId: string;
  context: string;
  source: string;
  primary: BenchmarkPeer;
  others: BenchmarkPeer[];
  takeaway: string;
};

/** 由 scripts/build-atlas.mjs 从专题配置编译出的运行时配置。 */
export type AtlasRuntime = {
  slug: string;
  title: string;
  brand: { lead: string; tail: string };
  subtitle: string;
  headline: string;
  tagline: string;
  rootId: string;
  rootName: string;
  rootTitle: string;
  rootDate: string | null;
  repository: string;
  homepage: string;
  base: string;
  updatedAt: string | null;
  categoryIds: string[];
  scope: string;
  features: { briefs: boolean; engineering: boolean; stars: boolean; citations: boolean };
  copy: { dailyLabel: string; dailyNote: string; engineeringTitle: string };
  counts: { methods: number; relations: number; benchmarks: number; briefs: number };
};

/** 工程雷达：可选的第四块内容，只在有数据时渲染。 */
export type RadarProject = { id: string; name: string; url: string; focus: string };

export type RadarEvent = {
  id: string;
  repo: string;
  kind: string;
  status: string;
  topic: string;
  priority: string;
  date: string;
  title: string;
  summary: string;
  caveat: string;
  url: string;
  models?: string[];
  methodIds?: string[];
};

export type EngineeringRadar = {
  asOf: string;
  timezone: string;
  editorial: string;
  projects: RadarProject[];
  events: RadarEvent[];
};
