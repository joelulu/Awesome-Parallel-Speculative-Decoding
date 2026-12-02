import { groupCategories, isRecentMethod, sortDirectionMethods } from './catalog.mjs';

/** @typedef {import('../types').Method} Method */
/** @typedef {import('../types').Category} Category */
/** @typedef {import('../types').Stars} Stars */

/**
 * @typedef {{
 *   id: string;
 *   label: string;
 *   sublabel: string;
 *   x: number;
 *   y: number;
 *   width: number;
 *   height: number;
 *   cy: number;
 * }} MindMapRootNode
 */

/**
 * @typedef {{
 *   id: string;
 *   name: string;
 *   color: string;
 *   count: number;
 *   totalCount: number;
 *   categoryCount: number;
 *   dimmed: boolean;
 *   x: number;
 *   y: number;
 *   width: number;
 *   height: number;
 *   cy: number;
 * }} MindMapGroupNode
 */

/**
 * @typedef {{
 *   id: string;
 *   groupId: string;
 *   category: Category;
 *   color: string;
 *   count: number;
 *   totalCount: number;
 *   recentCount: number;
 *   expanded: boolean;
 *   hiddenCount: number;
 *   dimmed: boolean;
 *   x: number;
 *   y: number;
 *   width: number;
 *   height: number;
 *   cy: number;
 * }} MindMapCategoryNode
 */

/**
 * @typedef {{
 *   id: string;
 *   kind: 'method' | 'more';
 *   categoryId: string;
 *   groupId: string;
 *   color: string;
 *   label: string;
 *   method?: Method;
 *   anchor?: boolean;
 *   recent?: boolean;
 *   hiddenCount?: number;
 *   x: number;
 *   y: number;
 *   width: number;
 *   height: number;
 *   cy: number;
 *   rowIndex: number;
 * }} MindMapLeafNode
 */

/**
 * @typedef {{
 *   id: string;
 *   sourceId: string;
 *   targetId: string;
 *   d: string;
 *   color: string;
 *   level: 'root-group' | 'group-category' | 'category-leaf';
 *   dimmed: boolean;
 * }} MindMapEdge
 */

/**
 * @typedef {{
 *   root: MindMapRootNode;
 *   groups: MindMapGroupNode[];
 *   categories: MindMapCategoryNode[];
 *   leaves: MindMapLeafNode[];
 *   edges: MindMapEdge[];
 *   width: number;
 *   height: number;
 *   visibleMethodCount: number;
 *   totalMethodCount: number;
 * }} MindMapLayout
 */

/** @param {string} text */
function measureLabelPx(text) {
  let total = 0;
  for (const ch of text) {
    total += /^[\x00-\x7F]$/.test(ch) ? 6.9 : 12.2;
  }
  return Math.ceil(total);
}

/**
 * @param {number} x1
 * @param {number} y1
 * @param {number} x2
 * @param {number} y2
 */
function cubicPath(x1, y1, x2, y2) {
  const dx = Math.max(22, (x2 - x1) * 0.5);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

/**
 * 计算「根节点 → 一级主题 → 细分方向 → 方法叶子」四层思维导图的确定性无重叠布局。
 * @param {{
 *   methods: Method[];
 *   allMethods?: Method[];
 *   categories: Category[];
 *   stars?: Stars;
 *   rootId?: string;
 *   rootLabel?: string;
 *   referenceDate?: string;
 *   mode?: 'summary' | 'full';
 *   expandedCategoryIds?: Set<string> | string[];
 *   hasActiveFilters?: boolean;
 * }} options
 * @returns {MindMapLayout}
 */
export function buildMindMap({
  methods,
  allMethods = methods,
  categories,
  stars = {},
  rootId = 'dflash',
  rootLabel = 'DFlash Atlas',
  referenceDate = '2026-12-02',
  mode = 'summary',
  expandedCategoryIds = [],
  hasActiveFilters = false,
}) {
  const expandedSet = expandedCategoryIds instanceof Set
    ? expandedCategoryIds
    : new Set(expandedCategoryIds);

  const grouped = groupCategories(categories);

  /** @type {Map<string, Method[]>} */
  const methodsByCat = new Map();
  /** @type {Map<string, number>} */
  const totalsByCat = new Map();
  for (const cat of categories) {
    methodsByCat.set(cat.id, []);
    totalsByCat.set(cat.id, 0);
  }
  for (const m of methods) {
    const bucket = methodsByCat.get(m.category);
    if (bucket) bucket.push(m);
  }
  for (const m of allMethods) {
    totalsByCat.set(m.category, (totalsByCat.get(m.category) ?? 0) + 1);
  }

  const padX = 24;
  const padY = 20;
  const rootWidth = 158;
  const rootHeight = 64;
  const groupX = 232;
  const groupWidth = 166;
  const groupHeight = 42;
  const catX = 452;
  const catWidth = 224;
  const catHeight = 36;
  const leafStartX = 724;
  const leafMaxRowWidth = 604;
  const leafHeight = 25;
  const leafGapX = 7;
  const leafGapY = 6;
  const catGapY = 8;
  const groupGapY = 16;

  /** @type {MindMapGroupNode[]} */
  const groupNodes = [];
  /** @type {MindMapCategoryNode[]} */
  const categoryNodes = [];
  /** @type {MindMapLeafNode[]} */
  const leafNodes = [];
  /** @type {MindMapEdge[]} */
  const edges = [];

  let cursorY = padY;
  let maxLeafRight = leafStartX + 260;

  grouped.forEach((group, gIndex) => {
    const groupTop = cursorY;
    let groupMatchedCount = 0;
    let groupTotalCount = 0;

    /** @type {MindMapCategoryNode[]} */
    const localCatNodes = [];

    group.categories.forEach((cat, cIndex) => {
      const items = sortDirectionMethods(methodsByCat.get(cat.id) ?? [], 'default', stars, rootId);
      const totalCount = totalsByCat.get(cat.id) ?? items.length;
      const recentCount = items.filter(m => isRecentMethod(m, referenceDate, 30)).length;
      groupMatchedCount += items.length;
      groupTotalCount += totalCount;

      const dimmed = hasActiveFilters && items.length === 0;
      const isExpanded = mode === 'full' || expandedSet.has(cat.id) || (hasActiveFilters && items.length > 0);

      /** @type {Array<{kind: 'method'; method: Method; label: string; anchor: boolean; recent: boolean; width: number} | {kind: 'more'; label: string; hiddenCount: number; width: number}>} */
      const chips = [];
      let hiddenCount = 0;

      if (!dimmed && items.length > 0) {
        const anchors = items.filter(m => m.anchor);
        const summaryShown = anchors.length > 0 ? anchors : items.slice(0, 2);
        const canCollapseInSummary = mode === 'summary' && !hasActiveFilters && expandedSet.has(cat.id) && items.length > summaryShown.length;

        if (isExpanded) {
          for (const m of items) {
            const anchor = Boolean(m.anchor);
            const recent = isRecentMethod(m, referenceDate, 30);
            const width = Math.min(
              leafMaxRowWidth,
              Math.max(66, measureLabelPx(m.name) + (anchor ? 26 : 16) + (recent ? 12 : 0)),
            );
            chips.push({ kind: 'method', method: m, label: m.name, anchor, recent, width });
          }
          if (canCollapseInSummary) {
            const lessLabel = '收起';
            chips.push({
              kind: 'more',
              label: lessLabel,
              hiddenCount: 0,
              width: 52,
            });
          }
        } else {
          hiddenCount = Math.max(0, items.length - summaryShown.length);
          for (const m of summaryShown) {
            const anchor = Boolean(m.anchor);
            const recent = isRecentMethod(m, referenceDate, 30);
            const width = Math.min(
              leafMaxRowWidth,
              Math.max(66, measureLabelPx(m.name) + (anchor ? 26 : 16) + (recent ? 12 : 0)),
            );
            chips.push({ kind: 'method', method: m, label: m.name, anchor, recent, width });
          }
          if (hiddenCount > 0) {
            const moreLabel = `+其余 ${hiddenCount} 篇`;
            chips.push({
              kind: 'more',
              label: moreLabel,
              hiddenCount,
              width: Math.max(76, measureLabelPx(moreLabel) + 18),
            });
          }
        }
      }

      // Pack chips into wrapped rows within leafMaxRowWidth
      /** @type {Array<typeof chips>} */
      const rows = [];
      let currentRow = [];
      let currentRowW = 0;
      for (const chip of chips) {
        const nextW = currentRow.length === 0 ? chip.width : currentRowW + leafGapX + chip.width;
        if (currentRow.length > 0 && nextW > leafMaxRowWidth) {
          rows.push(currentRow);
          currentRow = [chip];
          currentRowW = chip.width;
        } else {
          currentRow.push(chip);
          currentRowW = nextW;
        }
      }
      if (currentRow.length > 0) rows.push(currentRow);

      const leafBlockHeight = rows.length > 0
        ? rows.length * leafHeight + (rows.length - 1) * leafGapY
        : 0;
      const bandHeight = Math.max(catHeight, leafBlockHeight + 4);
      const catTop = cursorY;
      const catY = catTop + (bandHeight - catHeight) / 2;
      const catCy = catY + catHeight / 2;

      /** @type {MindMapCategoryNode} */
      const catNode = {
        id: cat.id,
        groupId: group.id,
        category: cat,
        color: cat.color,
        count: items.length,
        totalCount,
        recentCount,
        expanded: isExpanded,
        hiddenCount,
        dimmed,
        x: catX,
        y: catY,
        width: catWidth,
        height: catHeight,
        cy: catCy,
      };
      categoryNodes.push(catNode);
      localCatNodes.push(catNode);

      // Position leaf chips centered vertically inside bandHeight
      const leafTopStart = catTop + (bandHeight - leafBlockHeight) / 2;
      rows.forEach((row, rIndex) => {
        let rx = leafStartX;
        const ry = leafTopStart + rIndex * (leafHeight + leafGapY);
        const rCy = ry + leafHeight / 2;
        row.forEach((chip, idx) => {
          const leafId = chip.kind === 'method'
            ? `leaf-${chip.method.id}`
            : `more-${cat.id}`;
          /** @type {MindMapLeafNode} */
          const leafNode = {
            id: leafId,
            kind: chip.kind,
            categoryId: cat.id,
            groupId: group.id,
            color: cat.color,
            label: chip.label,
            method: chip.kind === 'method' ? chip.method : undefined,
            anchor: chip.kind === 'method' ? chip.anchor : false,
            recent: chip.kind === 'method' ? chip.recent : false,
            hiddenCount: chip.kind === 'more' ? chip.hiddenCount : undefined,
            x: rx,
            y: ry,
            width: chip.width,
            height: leafHeight,
            cy: rCy,
            rowIndex: rIndex,
          };
          leafNodes.push(leafNode);
          if (idx === 0) {
            edges.push({
              id: `e-cat-${cat.id}-row-${rIndex}`,
              sourceId: cat.id,
              targetId: leafId,
              d: cubicPath(catNode.x + catNode.width, catNode.cy, leafNode.x, leafNode.cy),
              color: cat.color,
              level: 'category-leaf',
              dimmed,
            });
          }
          rx += chip.width + leafGapX;
          if (rx - leafGapX > maxLeafRight) maxLeafRight = rx - leafGapX;
        });
      });

      cursorY += bandHeight + (cIndex < group.categories.length - 1 ? catGapY : 0);
    });

    const groupBottom = Math.max(groupTop + groupHeight, cursorY);
    const groupY = groupTop + (groupBottom - groupTop - groupHeight) / 2;
    const groupCy = groupY + groupHeight / 2;
    const groupDimmed = hasActiveFilters && groupMatchedCount === 0;

    /** @type {MindMapGroupNode} */
    const groupNode = {
      id: group.id,
      name: group.name,
      color: group.color,
      count: groupMatchedCount,
      totalCount: groupTotalCount,
      categoryCount: group.categories.length,
      dimmed: groupDimmed,
      x: groupX,
      y: groupY,
      width: groupWidth,
      height: groupHeight,
      cy: groupCy,
    };
    groupNodes.push(groupNode);

    for (const catNode of localCatNodes) {
      edges.push({
        id: `e-grp-${group.id}-${catNode.id}`,
        sourceId: group.id,
        targetId: catNode.id,
        d: cubicPath(groupNode.x + groupNode.width, groupNode.cy, catNode.x, catNode.cy),
        color: group.color,
        level: 'group-category',
        dimmed: catNode.dimmed,
      });
    }

    cursorY = groupBottom + (gIndex < grouped.length - 1 ? groupGapY : 0);
  });

  const totalHeight = Math.max(240, cursorY + padY);
  const totalWidth = Math.ceil(maxLeafRight + padX);

  const rootY = (totalHeight - rootHeight) / 2;
  const rootCy = rootY + rootHeight / 2;
  const mainGroupCount = grouped.filter(g => g.id !== 'other-group').length || grouped.length;

  /** @type {MindMapRootNode} */
  const rootNode = {
    id: 'mindmap-root',
    label: rootLabel,
    sublabel: hasActiveFilters
      ? `匹配 ${methods.length} / ${allMethods.length} 篇`
      : `${allMethods.length} 篇 · ${mainGroupCount} 大类`,
    x: padX,
    y: rootY,
    width: rootWidth,
    height: rootHeight,
    cy: rootCy,
  };

  for (const groupNode of groupNodes) {
    edges.push({
      id: `e-root-${groupNode.id}`,
      sourceId: rootNode.id,
      targetId: groupNode.id,
      d: cubicPath(rootNode.x + rootNode.width, rootNode.cy, groupNode.x, groupNode.cy),
      color: groupNode.color,
      level: 'root-group',
      dimmed: groupNode.dimmed,
    });
  }

  return {
    root: rootNode,
    groups: groupNodes,
    categories: categoryNodes,
    leaves: leafNodes,
    edges,
    width: totalWidth,
    height: totalHeight,
    visibleMethodCount: methods.length,
    totalMethodCount: allMethods.length,
  };
}
