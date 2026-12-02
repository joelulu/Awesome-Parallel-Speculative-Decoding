import { useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Expand,
  LocateFixed,
  Minimize2,
  Minus,
  Network,
  Plus,
  RotateCcw,
} from 'lucide-react';
import type { Category, Method, Stars } from './types';
import { buildMindMap } from './lib/mindmap.mjs';
import { methodFacetChips, relatedRadarEvents } from './lib/facets';

type Props = {
  methods: Method[];
  allMethods: Method[];
  categories: Category[];
  stars: Stars;
  rootId: string;
  rootLabel?: string;
  referenceDate: string;
  hasActiveFilters: boolean;
  onSelectCategory: (categoryId: string) => void;
  onReadMethod: (methodId: string) => void;
  onLocateMethod: (methodId: string) => void;
};

export default function MethodMindMap({
  methods,
  allMethods,
  categories,
  stars,
  rootId,
  rootLabel = 'DFlash Atlas',
  referenceDate,
  hasActiveFilters,
  onSelectCategory,
  onReadMethod,
  onLocateMethod,
}: Props) {
  const [mode, setMode] = useState<'summary' | 'full'>('summary');
  const [collapsed, setCollapsed] = useState(false);
  const [expandedCatIds, setExpandedCatIds] = useState<string[]>([]);
  const [zoom, setZoom] = useState(1);
  const [hoveredMethod, setHoveredMethod] = useState<{
    method: Method;
    x: number;
    y: number;
    color: string;
  } | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);

  const layout = useMemo(
    () =>
      buildMindMap({
        methods,
        allMethods,
        categories,
        stars,
        rootId,
        rootLabel,
        referenceDate,
        mode,
        expandedCategoryIds: expandedCatIds,
        hasActiveFilters,
      }),
    [methods, allMethods, categories, stars, rootId, rootLabel, referenceDate, mode, expandedCatIds, hasActiveFilters],
  );

  function toggleCategoryLeaves(categoryId: string) {
    setExpandedCatIds(prev =>
      prev.includes(categoryId) ? prev.filter(id => id !== categoryId) : [...prev, categoryId],
    );
  }

  function toggleGroupLeaves(groupId: string) {
    const groupCats = layout.categories.filter(c => c.groupId === groupId && !c.dimmed).map(c => c.id);
    if (!groupCats.length) return;
    if (mode === 'full') {
      setMode('summary');
      setExpandedCatIds(groupCats);
      return;
    }
    const allOpen = groupCats.every(id => expandedCatIds.includes(id));
    setExpandedCatIds(prev =>
      allOpen
        ? prev.filter(id => !groupCats.includes(id))
        : [...new Set([...prev, ...groupCats])],
    );
  }

  function handleFitWidth() {
    const el = viewportRef.current;
    if (!el) {
      setZoom(1);
      return;
    }
    const available = el.clientWidth - 8;
    const fitted = Math.max(0.62, Math.min(1, Number((available / layout.width).toFixed(2))));
    setZoom(fitted);
    el.scrollTo({ left: 0, top: 0, behavior: 'smooth' });
  }

  function toggleMode() {
    setMode(prev => {
      const next = prev === 'summary' ? 'full' : 'summary';
      if (next === 'summary') setExpandedCatIds([]);
      return next;
    });
  }

  return (
    <section className="mindmap-shell" aria-label="方法全景思维导图" data-mindmap>
      <div className="mindmap-toolbar">
        <div className="mindmap-title-group">
          <span className="mindmap-icon" aria-hidden="true">
            <Network size={15} />
          </span>
          <strong>方法全景思维导图</strong>
          <span className="mindmap-hint">
            {mode === 'full'
              ? `全量视图 · ${layout.visibleMethodCount} 篇全部展开`
              : `精简总览 · 5+1 大类 → ${layout.categories.length} 子类 → ★ 标杆`}
          </span>
        </div>

        <div className="mindmap-controls">
          {!collapsed && (
            <>
              {mode === 'summary' && expandedCatIds.length > 0 && (
                <button
                  type="button"
                  className="mindmap-mode-btn"
                  data-mindmap-collapse-branches
                  onClick={() => setExpandedCatIds([])}
                >
                  <Minimize2 size={13} />
                  <span>收起已展开 ({expandedCatIds.length})</span>
                </button>
              )}

              <button
                type="button"
                className={`mindmap-mode-btn ${mode === 'full' ? 'is-active' : ''}`}
                aria-pressed={mode === 'full'}
                data-mindmap-mode-toggle
                onClick={toggleMode}
              >
                {mode === 'full' ? <Minimize2 size={13} /> : <Expand size={13} />}
                <span>{mode === 'full' ? '切回精简标杆' : `展开全部 ${layout.visibleMethodCount} 篇`}</span>
              </button>

              <div className="mindmap-zoom-group" role="group" aria-label="导图缩放">
                <button
                  type="button"
                  aria-label="缩小导图"
                  onClick={() => setZoom(z => Math.max(0.6, Number((z - 0.1).toFixed(2))))}
                >
                  <Minus size={13} />
                </button>
                <span className="mindmap-zoom-val">{Math.round(zoom * 100)}%</span>
                <button
                  type="button"
                  aria-label="放大导图"
                  onClick={() => setZoom(z => Math.min(1.3, Number((z + 0.1).toFixed(2))))}
                >
                  <Plus size={13} />
                </button>
                <button type="button" aria-label="适应画布宽度" title="适应画布宽度" onClick={handleFitWidth}>
                  <RotateCcw size={13} />
                </button>
              </div>
            </>
          )}

          <button
            type="button"
            className="mindmap-collapse-btn"
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(v => !v)}
          >
            {collapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            <span>{collapsed ? '展开导图' : '收起导图'}</span>
          </button>
        </div>
      </div>

      {!collapsed && (
        <>
          <div
            ref={viewportRef}
            className="mindmap-viewport"
            onPointerDown={event => {
              if (event.button !== 0 || (event.target as Element).closest('button')) return;
              const el = viewportRef.current;
              if (!el) return;
              dragRef.current = {
                id: event.pointerId,
                x: event.clientX,
                y: event.clientY,
                left: el.scrollLeft,
                top: el.scrollTop,
              };
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={event => {
              const drag = dragRef.current;
              const el = viewportRef.current;
              if (!drag || !el || drag.id !== event.pointerId) return;
              el.scrollLeft = drag.left - (event.clientX - drag.x);
              el.scrollTop = drag.top - (event.clientY - drag.y);
            }}
            onLostPointerCapture={() => {
              dragRef.current = null;
            }}
            onMouseLeave={() => setHoveredMethod(null)}
          >
            <div
              className="mindmap-sizer"
              style={{
                width: Math.ceil(layout.width * zoom),
                height: Math.ceil(layout.height * zoom),
              }}
            >
              <div
                className="mindmap-canvas"
                style={{
                  width: layout.width,
                  height: layout.height,
                  transform: `scale(${zoom})`,
                }}
              >
                <svg
                  className="mindmap-edges"
                  width={layout.width}
                  height={layout.height}
                  viewBox={`0 0 ${layout.width} ${layout.height}`}
                  aria-hidden="true"
                >
                  {layout.edges.map(edge => (
                    <path
                      key={edge.id}
                      d={edge.d}
                      stroke={edge.color}
                      className={`mindmap-edge is-${edge.level} ${edge.dimmed ? 'is-dimmed' : ''}`}
                    />
                  ))}
                </svg>

                {/* L0 Root */}
                <button
                  type="button"
                  className="mindmap-node mindmap-node-root"
                  style={{
                    left: layout.root.x,
                    top: layout.root.y,
                    width: layout.root.width,
                    height: layout.root.height,
                  }}
                  onClick={() => onReadMethod(rootId)}
                  title="点击查看基石方法 DFlash 详情卡片"
                >
                  <strong>{layout.root.label}</strong>
                  <small>{layout.root.sublabel}</small>
                </button>

                {/* L1 Parent Groups */}
                {layout.groups.map(group => (
                  <button
                    key={group.id}
                    type="button"
                    data-mindmap-group={group.id}
                    className={`mindmap-node mindmap-node-group ${group.dimmed ? 'is-dimmed' : ''}`}
                    style={
                      {
                        left: group.x,
                        top: group.y,
                        width: group.width,
                        height: group.height,
                        '--node-color': group.color,
                      } as CSSProperties
                    }
                    onClick={() => toggleGroupLeaves(group.id)}
                    title={`点击展开或收起「${group.name}」下的全部方法叶子`}
                  >
                    <span className="mindmap-node-label">{group.name}</span>
                    <span className="mindmap-node-count">
                      {hasActiveFilters ? `${group.count}/${group.totalCount}` : group.count}
                    </span>
                  </button>
                ))}

                {/* L2 Subcategories */}
                {layout.categories.map(cat => (
                  <button
                    key={cat.id}
                    type="button"
                    data-mindmap-category={cat.id}
                    className={`mindmap-node mindmap-node-category ${cat.dimmed ? 'is-dimmed' : ''} ${cat.expanded ? 'is-expanded' : ''}`}
                    style={
                      {
                        left: cat.x,
                        top: cat.y,
                        width: cat.width,
                        height: cat.height,
                        '--node-color': cat.color,
                      } as CSSProperties
                    }
                    onClick={() => {
                      if (!cat.dimmed && mode === 'summary' && !expandedCatIds.includes(cat.id)) {
                        setExpandedCatIds(prev => [...prev, cat.id]);
                      }
                      onSelectCategory(cat.id);
                    }}
                    title={`${cat.category.name}：${cat.category.description}（点击展开下方卡片）`}
                  >
                    <span className="mindmap-node-label">{cat.category.name}</span>
                    <span className="mindmap-cat-meta">
                      {cat.recentCount > 0 && <em className="mindmap-cat-new">+{cat.recentCount}</em>}
                      <span className="mindmap-node-count">
                        {hasActiveFilters ? `${cat.count}/${cat.totalCount}` : cat.count}
                      </span>
                    </span>
                  </button>
                ))}

                {/* L3 Method Leaves & +More chips */}
                {layout.leaves.map(leaf => {
                  if (leaf.kind === 'more') {
                    const isCollapseChip = leaf.hiddenCount === 0;
                    return (
                      <button
                        key={leaf.id}
                        type="button"
                        data-mindmap-more={isCollapseChip ? undefined : leaf.categoryId}
                        data-mindmap-less={isCollapseChip ? leaf.categoryId : undefined}
                        className={`mindmap-node mindmap-node-more ${isCollapseChip ? 'is-collapse' : ''}`}
                        style={
                          {
                            left: leaf.x,
                            top: leaf.y,
                            width: leaf.width,
                            height: leaf.height,
                            '--node-color': leaf.color,
                          } as CSSProperties
                        }
                        onClick={() => toggleCategoryLeaves(leaf.categoryId)}
                        title={isCollapseChip ? '收起该子类，仅保留标杆' : '原地展开该子类的全部方法'}
                      >
                        {leaf.label}
                      </button>
                    );
                  }
                  const method = leaf.method!;
                  return (
                    <button
                      key={leaf.id}
                      type="button"
                      data-mindmap-method={method.id}
                      className={`mindmap-node mindmap-node-leaf ${leaf.anchor ? 'is-anchor' : ''} ${leaf.recent ? 'is-recent' : ''}`}
                      style={
                        {
                          left: leaf.x,
                          top: leaf.y,
                          width: leaf.width,
                          height: leaf.height,
                          '--node-color': leaf.color,
                        } as CSSProperties
                      }
                      onMouseEnter={() =>
                        setHoveredMethod({
                          method,
                          x: leaf.x,
                          y: leaf.y + leaf.height,
                          color: leaf.color,
                        })
                      }
                      onFocus={() =>
                        setHoveredMethod({
                          method,
                          x: leaf.x,
                          y: leaf.y + leaf.height,
                          color: leaf.color,
                        })
                      }
                      onClick={() => onReadMethod(method.id)}
                    >
                      {leaf.anchor && <span className="mindmap-leaf-star" aria-hidden="true">★</span>}
                      <span>{leaf.label}</span>
                      {leaf.recent && <i className="mindmap-leaf-dot" aria-hidden="true" />}
                    </button>
                  );
                })}

                {/* Floating tooltip on hover */}
                {hoveredMethod && (
                  <div
                    className="mindmap-tooltip"
                    role="tooltip"
                    style={
                      {
                        left: Math.min(hoveredMethod.x, Math.max(12, layout.width - 300)),
                        top:
                          hoveredMethod.y + 130 > layout.height
                            ? Math.max(10, hoveredMethod.y - 135)
                            : hoveredMethod.y + 8,
                        '--node-color': hoveredMethod.color,
                      } as CSSProperties
                    }
                  >
                    <div className="mindmap-tooltip-head">
                      <strong>{hoveredMethod.method.name}</strong>
                      <time>{hoveredMethod.method.dateLabel}</time>
                    </div>
                    <p>{hoveredMethod.method.summary}</p>
                    <div className="mindmap-tooltip-meta">
                      {methodFacetChips(hoveredMethod.method)
                        .slice(0, 3)
                        .map(chip => (
                          <span key={chip.key} className={`facet-chip facet-tone-${chip.tone}`}>
                            {chip.label}
                          </span>
                        ))}
                      {relatedRadarEvents(hoveredMethod.method.id).length > 0 && (
                        <span className="facet-chip facet-tone-pr">
                          {relatedRadarEvents(hoveredMethod.method.id).length} 条 PR
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mindmap-footer-bar">
            <span>
              点击 <b>大类</b> 展开/收起分支 · 点击 <b>子类</b> 联动展开下方详情 · 点击 <b>方法胶囊</b> 直达论文卡片（
              <b className="mindmap-legend-star">★</b> 标杆 · <i className="mindmap-legend-dot" /> 近 30 天新增）
            </span>
            {hoveredMethod && (
              <button
                type="button"
                className="mindmap-locate-btn"
                onClick={() => onLocateMethod(hoveredMethod.method.id)}
              >
                <LocateFixed size={12} /> 在星球图中定位 {hoveredMethod.method.name}
              </button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
