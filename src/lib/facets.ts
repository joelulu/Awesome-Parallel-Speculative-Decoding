import { benchmarks as benchmarksData, engineering as radar } from './dataset';
import type { Category, Method, MethodFacets, RadarEvent } from '../types';

export const TRAINING_COST_LABELS: Record<MethodFacets['trainingCost'], string> = {
  training_free: '免训练',
  light_calibration: '轻量校准',
  post_train_only: '仅后训练/微调',
  train_from_scratch: '从头训练草稿器',
};

export const LOSSLESSNESS_LABELS: Record<MethodFacets['losslessness'], string> = {
  strict_lossless: '严格无损',
  greedy_only_lossless: '贪心无损',
  lossy: '有损/近似',
};

export const REGIME_LABELS: Record<MethodFacets['regimes'][number], string> = {
  high_concurrency: '高并发',
  long_context: '长上下文',
  code_or_structured: '代码/结构化',
  rl_rollout: 'RL Rollout',
};

export const MECHANISM_LABELS: Record<MethodFacets['mechanisms'][number], string> = {
  tree: 'Tree',
  verify_only_dynamic: '仅动态验证',
  joint_dynamic: '草拟×验证联合动态',
  no_draft_kv: '去草稿 KV',
  loop: 'Loop',
};

export const BACKBONE_LABELS: Record<MethodFacets['backbones'][number], string> = {
  moe_mla: 'MoE / MLA',
  sparse_attn: '稀疏注意力',
  linear_hybrid: '线性/混合架构',
  native_mtp: '原生 MTP',
};

export const ENGINEERING_LABELS: Record<MethodFacets['engineering'][number], string> = {
  vllm: 'vLLM',
  sglang: 'SGLang',
  trt_llm: 'TRT-LLM',
  specforge: 'SpecForge',
  speculators: 'Speculators',
  code_open: '代码开源',
  tier1_lab: '一线机构',
};

export type FacetChip = {
  key: string;
  label: string;
  tone: 'cost' | 'loss' | 'regime' | 'mechanism' | 'backbone' | 'engine';
};

/** 把方法的结构化 facets 展开成有序的展示胶囊。 */
export function methodFacetChips(method: Method): FacetChip[] {
  const facets = method.facets;
  if (!facets) return [];
  const chips: FacetChip[] = [
    { key: `cost:${facets.trainingCost}`, label: TRAINING_COST_LABELS[facets.trainingCost], tone: 'cost' },
  ];
  if (facets.losslessness !== 'strict_lossless') {
    chips.push({ key: `loss:${facets.losslessness}`, label: LOSSLESSNESS_LABELS[facets.losslessness], tone: 'loss' });
  }
  for (const r of facets.regimes) {
    chips.push({ key: `regime:${r}`, label: REGIME_LABELS[r], tone: 'regime' });
  }
  for (const m of facets.mechanisms) {
    chips.push({ key: `mech:${m}`, label: MECHANISM_LABELS[m], tone: 'mechanism' });
  }
  for (const b of facets.backbones) {
    chips.push({ key: `backbone:${b}`, label: BACKBONE_LABELS[b], tone: 'backbone' });
  }
  for (const e of facets.engineering) {
    if (e === 'code_open') continue;
    chips.push({ key: `eng:${e}`, label: ENGINEERING_LABELS[e], tone: 'engine' });
  }
  return chips;
}

/** 格式化「大类 / 子类」面包屑标签。 */
export function categoryBreadcrumb(category?: Category): string {
  if (!category) return '';
  if (category.groupName && category.groupName !== category.name) {
    return `${category.groupName} / ${category.name}`;
  }
  return category.name;
}

const eventsByMethod = new Map<string, RadarEvent[]>();
for (const ev of radar.events) {
  for (const mid of ev.methodIds ?? []) {
    const list = eventsByMethod.get(mid) ?? [];
    list.push(ev);
    eventsByMethod.set(mid, list);
  }
}

const projectNameMap = new Map(radar.projects.map(p => [p.id, p.name]));

export function relatedRadarEvents(methodId: string): RadarEvent[] {
  return eventsByMethod.get(methodId) ?? [];
}

export function radarProjectName(repoId: string): string {
  return projectNameMap.get(repoId) ?? repoId;
}

/** 仅提取「场景与特性」胶囊（regimes + mechanisms + backbones），用于方向对比表。 */
export function methodScenarioChips(method: Method): FacetChip[] {
  const facets = method.facets;
  if (!facets) return [];
  const chips: FacetChip[] = [];
  for (const r of facets.regimes) {
    chips.push({ key: `regime:${r}`, label: REGIME_LABELS[r], tone: 'regime' });
  }
  for (const m of facets.mechanisms) {
    chips.push({ key: `mech:${m}`, label: MECHANISM_LABELS[m], tone: 'mechanism' });
  }
  for (const b of facets.backbones) {
    chips.push({ key: `backbone:${b}`, label: BACKBONE_LABELS[b], tone: 'backbone' });
  }
  return chips;
}

const ENGINE_ONLY_SET = new Set<MethodFacets['engineering'][number]>([
  'vllm',
  'sglang',
  'trt_llm',
  'specforge',
  'speculators',
]);

/** 提取推理/训练框架适配徽章。 */
export function methodEngineBadges(method: Method): string[] {
  const eng = method.facets?.engineering ?? [];
  return eng.filter(e => ENGINE_ONLY_SET.has(e)).map(e => ENGINEERING_LABELS[e]);
}

const primaryBaselineMap = new Map<string, string>();
for (const bm of benchmarksData) {
  if (!primaryBaselineMap.has(bm.methodId) && bm.primary?.label) {
    primaryBaselineMap.set(bm.methodId, bm.primary.label);
  }
}

export function primaryBaselineLabel(methodId: string): string | null {
  return primaryBaselineMap.get(methodId) ?? null;
}
