import { useMemo, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ChevronDown, ChevronRight, Github, LocateFixed, Sparkles, Star } from 'lucide-react';
import type { Category, DirectionSortMode, Method, Stars } from './types';
import { dateValue, groupCategories, isRecentMethod, sortDirectionMethods } from './lib/catalog.mjs';
import {
  methodEngineBadges,
  methodScenarioChips,
  primaryBaselineLabel,
  relatedRadarEvents,
} from './lib/facets';
import EvidenceBadge from './EvidenceBadge';
import MethodMindMap from './MethodMindMap';

type Props = {
  methods: Method[];
  allMethods: Method[];
  categories: Category[];
  stars: Stars;
  rootId: string;
  rootLabel?: string;
  referenceDate: string;
  hasActiveFilters: boolean;
  onRead: (id: string) => void;
  onLocate: (id: string) => void;
};

const SORT_OPTIONS: { id: DirectionSortMode; label: string }[] = [
  { id: 'default', label: '默认（标杆+最新）' },
  { id: 'importance', label: '按影响力' },
  { id: 'chronological', label: '按时间正序' },
];

function formatCompactStars(count?: number): string {
  if (typeof count !== 'number') return '';
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(count);
}

export default function DirectionOverview({
  methods,
  allMethods,
  categories,
  stars,
  rootId,
  rootLabel = 'DFlash Atlas',
  referenceDate,
  hasActiveFilters,
  onRead,
  onLocate,
}: Props) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [highlightedCategory, setHighlightedCategory] = useState<string | null>(null);
  const [sortByCategory, setSortByCategory] = useState<Record<string, DirectionSortMode>>({});

  const groups = useMemo(() => groupCategories(categories), [categories]);

  const byCategory = useMemo(() => {
    const map = new Map<string, Method[]>();
    for (const c of categories) map.set(c.id, []);
    for (const m of methods) {
      const list = map.get(m.category);
      if (list) list.push(m);
    }
    return map;
  }, [methods, categories]);

  const totalByCategory = useMemo(() => {
    const map = new Map<string, number>();
    for (const m of allMethods) map.set(m.category, (map.get(m.category) ?? 0) + 1);
    return map;
  }, [allMethods]);

  const allExpanded = useMemo(
    () => categories.length > 0 && categories.every(c => Boolean(expanded[c.id])),
    [categories, expanded],
  );

  function toggleCategory(id: string) {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function focusCategoryCard(categoryId: string) {
    setExpanded(prev => ({ ...prev, [categoryId]: true }));
    setHighlightedCategory(categoryId);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = document.querySelector(`[data-category-card="${categoryId}"]`);
        if (el instanceof HTMLElement) {
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          el.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
        }
      }),
    );
  }

  function toggleAll() {
    const next = !allExpanded;
    const state: Record<string, boolean> = {};
    for (const c of categories) state[c.id] = next;
    setExpanded(state);
  }

  return (
    <div className="direction-overview" data-view="directions">
      <MethodMindMap
        methods={methods}
        allMethods={allMethods}
        categories={categories}
        stars={stars}
        rootId={rootId}
        rootLabel={rootLabel}
        referenceDate={referenceDate}
        hasActiveFilters={hasActiveFilters}
        onSelectCategory={focusCategoryCard}
        onReadMethod={onRead}
        onLocateMethod={onLocate}
      />

      {!methods.length ? (
        <div className="direction-empty">
          <p>当前筛选条件下暂无匹配方法。可尝试减少快捷标签组合或关闭“只看标杆与近 30 天新增”。</p>
        </div>
      ) : (
        <>
          <div className="direction-overview-bar">
            <p>
              按 <b>{groups.length}</b> 个一级主题、<b>{categories.length}</b> 个互斥方向收纳{' '}
              <b>{methods.length}</b>
              {hasActiveFilters ? ` / ${allMethods.length}` : ''} 篇工作；折叠态先看方向定位、标杆与近 30 天动态，展开后以横向对比表直观看清方法差异。
            </p>
            <button type="button" className="direction-expand-all" onClick={toggleAll}>
              {allExpanded ? '全部收起' : '展开全部子类'}
            </button>
          </div>

          <div className="direction-groups">
            {groups.map(group => {
              const groupMethodCount = group.categories.reduce(
                (sum, cat) => sum + (byCategory.get(cat.id)?.length ?? 0),
                0,
              );
              if (hasActiveFilters && groupMethodCount === 0) return null;

              return (
                <section
                  key={group.id}
                  className="direction-group"
                  style={{ '--group-color': group.color } as CSSProperties}
                  aria-labelledby={`group-${group.id}`}
                >
                  <header className="direction-group-header">
                    <div className="direction-group-title">
                      <span className="direction-group-dot" aria-hidden="true" />
                      <h3 id={`group-${group.id}`}>{group.name}</h3>
                      <span className="direction-group-meta">
                        {group.categories.length} 个子类 · {groupMethodCount} 篇
                      </span>
                    </div>
                  </header>

                  <div className="direction-subgrid">
                    {group.categories.map(cat => {
                      const items = byCategory.get(cat.id) ?? [];
                      if (hasActiveFilters && items.length === 0) return null;

                      const totalCount = totalByCategory.get(cat.id) ?? items.length;
                      const isOpen = Boolean(expanded[cat.id]);
                      const sortMode: DirectionSortMode = sortByCategory[cat.id] ?? 'default';
                      const sorted = sortDirectionMethods(items, sortMode, stars, rootId);
                      const anchors = sortDirectionMethods(
                        items.filter(m => m.anchor),
                        'default',
                        stars,
                        rootId,
                      );
                      const recentItems = [...items]
                        .filter(m => isRecentMethod(m, referenceDate, 30))
                        .sort((a, b) => dateValue(b.date) - dateValue(a.date) || a.id.localeCompare(b.id));
                      const latestTwo = [...items]
                        .filter(m => m.date)
                        .sort((a, b) => dateValue(b.date) - dateValue(a.date) || a.id.localeCompare(b.id))
                        .slice(0, 2);

                      return (
                        <article
                          key={cat.id}
                          className={`direction-card ${isOpen ? 'is-expanded' : ''} ${highlightedCategory === cat.id ? 'is-highlighted' : ''}`}
                          style={{ '--branch': cat.color } as CSSProperties}
                          data-category-card={cat.id}
                        >
                          <div className="direction-card-head">
                            <button
                              type="button"
                              className="direction-card-toggle"
                              aria-expanded={isOpen}
                              onClick={() => toggleCategory(cat.id)}
                            >
                              <span className="direction-card-chevron" aria-hidden="true">
                                {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                              </span>
                              <span className="direction-card-name">
                                <strong>{cat.name}</strong>
                                <small>{cat.english}</small>
                              </span>
                            </button>
                            <div className="direction-card-badges">
                              {recentItems.length > 0 && (
                                <span className="direction-recent-badge" title="近 30 天新增">
                                  <Sparkles size={11} /> 近 30 天 +{recentItems.length}
                                </span>
                              )}
                              <span className="direction-count-badge">
                                {hasActiveFilters ? `${items.length}/${totalCount}` : `${items.length} 篇`}
                              </span>
                            </div>
                          </div>

                          <p className="direction-card-desc">{cat.description}</p>

                          <div className="direction-preview-rows">
                            {anchors.length > 0 && (
                              <div className="direction-preview-line">
                                <span className="direction-preview-label">
                                  <Star size={11} /> 标杆
                                </span>
                                <div className="direction-preview-links">
                                  {anchors.map(m => (
                                    <button
                                      key={m.id}
                                      type="button"
                                      className="direction-anchor-chip"
                                      onClick={() => onRead(m.id)}
                                      title={`${m.name} · ${m.summary}`}
                                    >
                                      ★ {m.name}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}

                            {latestTwo.length > 0 && (
                              <div className="direction-preview-line">
                                <span className="direction-preview-label">最新</span>
                                <div className="direction-preview-links">
                                  {latestTwo.map(m => (
                                    <button
                                      key={m.id}
                                      type="button"
                                      className="direction-latest-chip"
                                      onClick={() => onRead(m.id)}
                                      title={`${m.name} (${m.dateLabel}) · ${m.summary}`}
                                    >
                                      <span>{m.name}</span>
                                      <time>{m.date ? m.date.slice(5) : m.dateLabel}</time>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {isOpen && (
                            <div className="direction-expanded-body">
                              <div className="direction-sort-bar" role="group" aria-label={`${cat.name} 排序方式`}>
                                <span className="direction-sort-label">排序</span>
                                {SORT_OPTIONS.map(opt => (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    className={sortMode === opt.id ? 'selected' : ''}
                                    aria-pressed={sortMode === opt.id}
                                    onClick={() => setSortByCategory(prev => ({ ...prev, [cat.id]: opt.id }))}
                                  >
                                    {opt.label}
                                  </button>
                                ))}
                              </div>

                              <div className="direction-table-wrap">
                                <table className="direction-compare-table" aria-label={`${cat.name} 方法对比表`}>
                                  <thead>
                                    <tr>
                                      <th className="col-method">方法</th>
                                      <th className="col-problem">针对痛点</th>
                                      <th className="col-solution">核心做法</th>
                                      <th className="col-scenario">场景与特性</th>
                                      <th className="col-eng">代码与工程</th>
                                      <th className="col-actions">直达</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {sorted.map(method => {
                                      const recent = isRecentMethod(method, referenceDate, 30);
                                      const scenarioChips = methodScenarioChips(method);
                                      const engineBadges = methodEngineBadges(method);
                                      const prs = relatedRadarEvents(method.id);
                                      const baseline = primaryBaselineLabel(method.id);
                                      const primaryCode = method.code.find(
                                        c => !['unavailable', 'placeholder'].includes(c.availability ?? 'available'),
                                      );
                                      const starText = primaryCode ? formatCompactStars(stars[primaryCode.repo]?.count) : '';

                                      return (
                                        <tr
                                          key={method.id}
                                          className={`direction-method-item ${method.anchor ? 'is-anchor-row' : ''}`}
                                        >
                                          <td className="col-method">
                                            <div className="table-method-head">
                                              <button
                                                type="button"
                                                className="direction-method-name"
                                                onClick={() => onRead(method.id)}
                                              >
                                                {method.name}
                                              </button>
                                              {method.anchor && <span className="anchor-badge">★ 标杆</span>}
                                              {recent && <span className="recent-pill">NEW</span>}
                                            </div>
                                            <div className="table-method-meta">
                                              <time>{method.dateLabel}</time>
                                              {method.affiliation && (
                                                <>
                                                  <span className="meta-sep">·</span>
                                                  <span className="table-affiliation" title="论文第一单位">
                                                    {method.affiliation}
                                                  </span>
                                                </>
                                              )}
                                              <span className="meta-sep">·</span>
                                              <span className="direction-method-imp" title={method.importanceBasis}>
                                                ★{method.importance}
                                              </span>
                                            </div>
                                            <div className="table-method-evidence">
                                              <EvidenceBadge method={method} />
                                            </div>
                                          </td>

                                          <td className="col-problem">
                                            <p className="table-cell-text">{method.problem}</p>
                                          </td>

                                          <td className="col-solution">
                                            <p className="table-cell-text">{method.solution}</p>
                                            {baseline && (
                                              <div className="table-baseline-note">
                                                主要基线：<span>{baseline}</span>
                                              </div>
                                            )}
                                          </td>

                                          <td className="col-scenario">
                                            <div className="table-chip-group">
                                              {scenarioChips.length > 0 ? (
                                                scenarioChips.map(chip => (
                                                  <span key={chip.key} className={`facet-chip facet-tone-${chip.tone}`}>
                                                    {chip.label}
                                                  </span>
                                                ))
                                              ) : (
                                                <span className="table-muted-tag">通用</span>
                                              )}
                                            </div>
                                          </td>

                                          <td className="col-eng">
                                            <div className="table-eng-stack">
                                              {primaryCode ? (
                                                <a
                                                  href={primaryCode.url}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="table-code-link"
                                                  title={primaryCode.repo}
                                                >
                                                  <Github size={12} />
                                                  <span>开源</span>
                                                  {starText && <small>★ {starText}</small>}
                                                  <ArrowUpRight size={11} />
                                                </a>
                                              ) : (
                                                <span className="table-no-code">未开源</span>
                                              )}
                                              {(engineBadges.length > 0 || prs.length > 0) && (
                                                <div className="table-chip-group">
                                                  {engineBadges.map(eng => (
                                                    <span key={eng} className="facet-chip facet-tone-engine">
                                                      {eng}
                                                    </span>
                                                  ))}
                                                  {prs.length > 0 && (
                                                    <a
                                                      href={prs[0].url}
                                                      target="_blank"
                                                      rel="noopener noreferrer"
                                                      className="facet-chip facet-tone-pr table-pr-badge"
                                                      title={prs.map(p => p.title).join('\n')}
                                                    >
                                                      {prs.length} 条 PR
                                                    </a>
                                                  )}
                                                </div>
                                              )}
                                            </div>
                                          </td>

                                          <td className="col-actions">
                                            <div className="table-action-stack">
                                              <button
                                                type="button"
                                                className="direction-action-btn"
                                                onClick={() => onRead(method.id)}
                                                title={`阅读 ${method.name} 详情卡片`}
                                              >
                                                详情 <ArrowUpRight size={12} />
                                              </button>
                                              <button
                                                type="button"
                                                className="direction-action-btn"
                                                onClick={() => onLocate(method.id)}
                                                title={`在星球关系图中定位 ${method.name}`}
                                              >
                                                <LocateFixed size={12} /> 地图
                                              </button>
                                            </div>
                                          </td>
                                        </tr>
                                      );
                                    })}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
