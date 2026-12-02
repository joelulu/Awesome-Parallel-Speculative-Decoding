/** @typedef {import('../types').Method} Method */
/** @typedef {import('../types').Category} Category */
/** @typedef {import('../types').CategoryGroup} CategoryGroup */
/** @typedef {import('../types').Stars} Stars */
/** @typedef {import('../types').Brief} Brief */
/** @typedef {import('../types').QuickTagId} QuickTagId */
/** @typedef {import('../types').DirectionSortMode} DirectionSortMode */

/** @type {ReadonlyArray<{id: QuickTagId; label: string}>} */
export const QUICK_TAGS = [
  { id: 'training_free', label: '免训练' },
  { id: 'high_concurrency', label: '高并发' },
  { id: 'long_context', label: '长上下文' },
  { id: 'tree', label: 'Tree' },
  { id: 'loop', label: 'Loop' },
  { id: 'engine_ready', label: 'vLLM/SGLang 已落地' },
];

/** @param {string | null | undefined} date */
export function dateValue(date) {
  if (!date) return 0;
  return Date.parse(date.length === 7 ? `${date}-01` : date) || 0;
}

/**
 * @param {Method} method
 * @param {Stars} [stars]
 * @param {number} [now]
 */
export function scoreMethod(method, stars = {}, now = Date.now()) {
  const age = Math.max(0, (now - dateValue(method.date)) / 86400000);
  const count = Math.max(0, ...method.code.filter(c => c.kind !== 'integration').map(c => stars[c.repo]?.count ?? 0));
  return method.importance * 20 + (method.status === 'verified' ? 12 : 0)
    + Math.max(0, 15 * (1 - age / 180)) + Math.min(5, Math.log10(count + 1));
}

/**
 * @param {Method[]} methods
 * @param {Stars} [stars]
 * @param {number} [limit]
 * @param {number} [now]
 * @returns {Method[]}
 */
export function recommend(methods, stars = {}, limit = 6, now = Date.now()) {
  const ranked = [...methods].sort((a, b) => Number(b.pinned) - Number(a.pinned) || scoreMethod(b, stars, now) - scoreMethod(a, stars, now) || a.id.localeCompare(b.id));
  const selected = ranked.filter(m => m.pinned).slice(0, limit);
  const categories = new Set(selected.map(m => m.category));
  for (const method of ranked) {
    if (selected.length >= limit) break;
    if (!categories.has(method.category)) { selected.push(method); categories.add(method.category); }
  }
  for (const method of ranked) {
    if (selected.length >= limit) break;
    if (!selected.includes(method)) selected.push(method);
  }
  return selected;
}

/**
 * @param {Method} method
 * @param {QuickTagId | string} tagId
 * @returns {boolean}
 */
export function matchesQuickTag(method, tagId) {
  const facets = method.facets;
  if (!facets) return false;
  switch (tagId) {
    case 'training_free':
      return facets.trainingCost === 'training_free';
    case 'high_concurrency':
      return facets.regimes.includes('high_concurrency');
    case 'long_context':
      return facets.regimes.includes('long_context');
    case 'tree':
      return facets.mechanisms.includes('tree');
    case 'loop':
      return facets.mechanisms.includes('loop');
    case 'engine_ready':
      return facets.engineering.includes('vllm') || facets.engineering.includes('sglang');
    default:
      return false;
  }
}

/**
 * @param {Method} method
 * @param {string} [referenceDate]
 * @param {number} [days]
 * @returns {boolean}
 */
export function isRecentMethod(method, referenceDate = todayInShanghai(), days = 30) {
  const value = dateValue(method.date);
  const ref = dateValue(referenceDate);
  if (!value || !ref) return false;
  const diffDays = (ref - value) / 86400000;
  return diffDays >= -1 && diffDays <= days;
}

/**
 * @param {Method[]} methods
 * @param {string} query
 * @param {string} [category]
 * @param {boolean} [codeOnly]
 * @param {boolean} [verifiedOnly]
 * @returns {Method[]}
 */
export function filterMethods(methods, query, category = 'all', codeOnly = false, verifiedOnly = false) {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return methods.filter(m => (category === 'all' || m.category === category)
    && (!codeOnly || m.code.some(c => !['unavailable', 'placeholder'].includes(c.availability ?? 'available')))
    && (!verifiedOnly || (m.status === 'verified' && m.citationStatus === 'confirmed'))
    && words.every(w => [m.name, m.title, m.summary, m.problem, m.solution, ...m.tags].join(' ').toLocaleLowerCase().includes(w)));
}

/**
 * 顶部工作台统一筛选：支持关键词、快捷 Tag 胶囊（多选 AND）、只看标杆与近 30 天新增、分类、代码/核验开关，
 * 传给星球图和平行时间线时可通过 alwaysKeepRootId 始终保留根节点。
 * @param {Method[]} methods
 * @param {{
 *   query?: string;
 *   category?: string;
 *   codeOnly?: boolean;
 *   verifiedOnly?: boolean;
 *   quickTags?: QuickTagId[];
 *   anchorOrRecentOnly?: boolean;
 *   referenceDate?: string;
 *   recentDays?: number;
 *   alwaysKeepRootId?: string | null;
 * }} [options]
 * @returns {Method[]}
 */
export function filterWorkbenchMethods(methods, options = {}) {
  const {
    query = '',
    category = 'all',
    codeOnly = false,
    verifiedOnly = false,
    quickTags = [],
    anchorOrRecentOnly = false,
    referenceDate = todayInShanghai(),
    recentDays = 30,
    alwaysKeepRootId = null,
  } = options;
  const base = filterMethods(methods, query, category, codeOnly, verifiedOnly);
  const filtered = base.filter(method => {
    if (quickTags.length && !quickTags.every(tag => matchesQuickTag(method, tag))) return false;
    if (anchorOrRecentOnly && !method.anchor && !isRecentMethod(method, referenceDate, recentDays)) return false;
    return true;
  });
  if (alwaysKeepRootId && !filtered.some(method => method.id === alwaysKeepRootId)) {
    const root = methods.find(method => method.id === alwaysKeepRootId);
    if (root) return [root, ...filtered];
  }
  return filtered;
}

/**
 * 方向列表排序：
 * - default: dflash 永久第 1 → 标杆置顶 → 时间倒序
 * - importance: 按 importance 降序 → 综合分降序 → 时间倒序（dflash 永久第 1）
 * - chronological: 按时间正序（dflash 最早自然第 1，未定日期排末位）
 * @param {Method[]} methods
 * @param {DirectionSortMode} [mode]
 * @param {Stars} [stars]
 * @param {string} [rootId]
 * @returns {Method[]}
 */
export function sortDirectionMethods(methods, mode = 'default', stars = {}, rootId = 'dflash') {
  return [...methods].sort((a, b) => {
    if (mode === 'chronological') {
      const aDate = dateValue(a.date) || Number.MAX_SAFE_INTEGER;
      const bDate = dateValue(b.date) || Number.MAX_SAFE_INTEGER;
      return aDate - bDate || a.id.localeCompare(b.id);
    }
    const aRoot = a.id === rootId ? 1 : 0;
    const bRoot = b.id === rootId ? 1 : 0;
    if (aRoot !== bRoot) return bRoot - aRoot;
    if (mode === 'importance') {
      return (b.importance - a.importance)
        || (scoreMethod(b, stars) - scoreMethod(a, stars))
        || (dateValue(b.date) - dateValue(a.date))
        || a.id.localeCompare(b.id);
    }
    // default: 标杆置顶 + 时间倒序
    const aAnchor = a.anchor ? 1 : 0;
    const bAnchor = b.anchor ? 1 : 0;
    return (bAnchor - aAnchor)
      || (dateValue(b.date) - dateValue(a.date))
      || (b.importance - a.importance)
      || a.id.localeCompare(b.id);
  });
}

/**
 * 将扁平的 categories 数组按 groupId 聚合成父子两层结构，按 groupOrder 排序。
 * 兼容不含 groupId 的派生/独立专题。
 * @param {Category[]} categories
 * @returns {CategoryGroup[]}
 */
export function groupCategories(categories) {
  /** @type {Map<string, CategoryGroup>} */
  const groups = new Map();
  categories.forEach((cat, index) => {
    const id = cat.groupId ?? cat.id;
    const existing = groups.get(id);
    if (existing) {
      existing.categories.push(cat);
    } else {
      groups.set(id, {
        id,
        name: cat.groupName ?? cat.name,
        color: cat.groupColor ?? cat.color,
        order: cat.groupOrder ?? (index + 1),
        categories: [cat],
      });
    }
  });
  return [...groups.values()].sort((a, b) => a.order - b.order);
}

/** @param {Date} [now] */
export function todayInShanghai(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/**
 * @param {Brief[]} briefs
 * @param {string} [today]
 * @returns {Brief | null}
 */
export function chooseBrief(briefs, today = todayInShanghai()) {
  return [...briefs].filter(b => b.date <= today).sort((a, b) => b.date.localeCompare(a.date))[0] ?? null;
}
