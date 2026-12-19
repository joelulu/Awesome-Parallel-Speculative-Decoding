import { Component, lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Filter, GitBranch, Github, LocateFixed, Search, Sparkles, X } from 'lucide-react';
import PaperCard from './PaperCard';
import DirectionOverview from './DirectionOverview';
import EngineeringRadar from './EngineeringRadar';
import { atlas, briefs as briefsData, categories, engineering as radar, methods as methodsData, relations, stars as starsData } from './lib/dataset';
import {
  QUICK_TAGS,
  chooseBrief,
  dateValue,
  filterMethods,
  filterWorkbenchMethods,
  groupCategories,
  recommend,
  scoreMethod,
  sortDirectionMethods,
  todayInShanghai,
} from './lib/catalog.mjs';
import type { Brief, Method, QuickTagId } from './types';
import './ResearchGlobe.css';

const ResearchMap = lazy(() => import('./ResearchMap'));
const ResearchGlobe = lazy(() => import('./ResearchGlobe'));

class MapBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <div className="map-loading">地图暂时无法载入，可以使用下方大纲和方法卡片继续阅读。</div>
      : this.props.children;
  }
}

type ViewMode = 'directions' | 'globe' | 'timeline' | 'radar';

const methods = methodsData as Method[];
const stars = starsData;
const briefs = briefsData as Brief[];
const repository = atlas.repository;
const categoryMap = Object.fromEntries(categories.map(c => [c.id, c]));
const parentGroups = groupCategories(categories);
const lastUpdated = atlas.updatedAt ?? methods.map(m => m.updatedAt).sort().at(-1) ?? todayInShanghai();
const motion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' as const : 'smooth' as const;

function scrollToId(id: string) {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: motion(), block: 'start' });
    el?.focus({ preventScroll: true });
  }));
}

function External({ href, children, ...rest }: { href: string; children: React.ReactNode; className?: string; title?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
}

export default function App() {
  const [query, setQuery] = useState('');
  const [quickTags, setQuickTags] = useState<QuickTagId[]>([]);
  const [anchorOrRecentOnly, setAnchorOrRecentOnly] = useState(false);
  const [category, setCategory] = useState('all');
  const [all, setAll] = useState(false);
  const [codeOnly, setCodeOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState<'default' | 'importance' | 'newest' | 'stars'>('default');
  const [active, setActive] = useState<string | null>(null);
  const [readKey, setReadKey] = useState(0);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [focusKey, setFocusKey] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('directions');
  const [unknown, setUnknown] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [today, setToday] = useState(todayInShanghai());

  useEffect(() => {
    const timer = setInterval(() => setToday(todayInShanghai()), 60000);
    return () => clearInterval(timer);
  }, []);

  const referenceDate = lastUpdated >= today ? lastUpdated : today;
  const brief = chooseBrief(briefs, today) as Brief | null;
  const isToday = brief?.date === today;
  const previousBriefs = briefs.filter(item => item.date !== brief?.date).slice(0, 8);

  const hasWorkbenchFilter = Boolean(query.trim() || quickTags.length > 0 || anchorOrRecentOnly);
  const searching = Boolean(hasWorkbenchFilter || category !== 'all' || codeOnly || verifiedOnly);

  const workbenchMethods = useMemo(
    () => filterWorkbenchMethods(methods, {
      query,
      quickTags,
      anchorOrRecentOnly,
      referenceDate,
    }),
    [query, quickTags, anchorOrRecentOnly, referenceDate],
  );

  // 星球图和平行时间线共享过滤结果，但始终保留根节点 dflash
  const mapMethods = useMemo(
    () => filterWorkbenchMethods(methods, {
      query,
      quickTags,
      anchorOrRecentOnly,
      referenceDate,
      alwaysKeepRootId: atlas.rootId,
    }),
    [query, quickTags, anchorOrRecentOnly, referenceDate],
  );

  const recommended = useMemo(() => recommend(methods, stars, categories.length), []);
  const newestMethods = useMemo(
    () => [...methods].filter(m => m.date).sort((a, b) => dateValue(b.date) - dateValue(a.date)).slice(0, 2),
    [],
  );
  const featured = useMemo(
    () => [
      ...(brief?.items.flatMap(item => item.methodIds).map(id => methods.find(m => m.id === id)).filter((m): m is Method => Boolean(m)) ?? []),
      ...newestMethods,
      ...recommended,
    ].filter((method, index, list) => list.findIndex(item => item.id === method.id) === index),
    [brief, newestMethods, recommended],
  );

  const visible = useMemo(() => {
    if (!all && !searching && sort === 'default') return featured;
    const filtered = filterWorkbenchMethods(methods, {
      query,
      category,
      codeOnly,
      verifiedOnly,
      quickTags,
      anchorOrRecentOnly,
      referenceDate,
    });
    if (sort === 'default') return sortDirectionMethods(filtered, 'default', stars, atlas.rootId);
    if (sort === 'newest') return [...filtered].sort((a, b) => dateValue(b.date) - dateValue(a.date) || a.id.localeCompare(b.id));
    if (sort === 'stars') {
      return [...filtered].sort(
        (a, b) =>
          Math.max(-1, ...b.code.map(c => stars[c.repo]?.count ?? -1)) -
          Math.max(-1, ...a.code.map(c => stars[c.repo]?.count ?? -1)),
      );
    }
    return [...filtered].sort(
      (a, b) => Number(b.pinned) - Number(a.pinned) || scoreMethod(b, stars) - scoreMethod(a, stars),
    );
  }, [all, searching, sort, featured, query, category, codeOnly, verifiedOnly, quickTags, anchorOrRecentOnly, referenceDate]);

  function toggleQuickTag(tagId: QuickTagId) {
    setQuickTags(prev => (prev.includes(tagId) ? prev.filter(t => t !== tagId) : [...prev, tagId]));
  }

  function clearWorkbenchFilters() {
    setQuery('');
    setQuickTags([]);
    setAnchorOrRecentOnly(false);
  }

  function readMethod(id: string, hash = true) {
    if (!methods.some(m => m.id === id)) { setUnknown(true); return; }
    setUnknown(false);
    setActive(id);
    setAll(true);
    setQuery('');
    setQuickTags([]);
    setAnchorOrRecentOnly(false);
    setCategory('all');
    setCodeOnly(false);
    setVerifiedOnly(false);
    if (hash && window.location.hash !== `#method-${id}`) window.history.pushState(null, '', `#method-${id}`);
    setReadKey(key => key + 1);
  }

  useEffect(() => {
    if (active) scrollToId(`method-${active}`);
  }, [active, readKey]);

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#method-')) {
        try { readMethod(decodeURIComponent(hash.slice(8)), false); } catch { setUnknown(true); }
      } else if (hash) {
        scrollToId(hash.slice(1));
      }
    };
    onHash();
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
    };
  }, []);

  function locate(id: string) {
    setSearchOpen(false);
    if (!mapMethods.some(m => m.id === id)) {
      clearWorkbenchFilters();
    }
    if (viewMode === 'directions' || viewMode === 'radar') {
      setViewMode('globe');
    }
    setFocusId(id);
    setFocusKey(n => n + 1);
    scrollToId('research-map');
  }

  function resetFilters() {
    setQuery('');
    setQuickTags([]);
    setAnchorOrRecentOnly(false);
    setCategory('all');
    setCodeOnly(false);
    setVerifiedOnly(false);
    setSort('default');
    setAll(false);
    setActive(null);
  }

  const searchTerm = query.trim().toLowerCase();
  const matchingMethods = searchTerm ? filterMethods(methods, query) as Method[] : [];
  const exactMatch = matchingMethods.find(method =>
    method.name.toLowerCase() === searchTerm || method.id === searchTerm
  );
  const searchMatches = (
    exactMatch ? [exactMatch, ...matchingMethods.filter(method => method.id !== exactMatch.id)] : matchingMethods
  ).slice(0, 5);
  const showBriefs = atlas.features.briefs && briefs.length > 0;
  const showRadar = atlas.features.engineering && radar.events.length > 0;
  const briefsNumber = showBriefs ? '03' : '';
  const radarNumber = showRadar ? (showBriefs ? '04' : '03') : '';
  const mainGroupCount = parentGroups.filter(g => g.id !== 'other-group').length || parentGroups.length;

  return <>
    <a className="skip-link" href="#featured">跳至方法卡片</a>
    <header className="site-header">
      <a className="brand" href="#">
        <span className="brand-mark"><GitBranch size={23} /></span>
        <span>{atlas.brand.lead} <b>{atlas.brand.tail}</b><small>{atlas.subtitle}</small></span>
      </a>
      <nav aria-label="主导航">
        <a className="nav-active" href="#research-map">研究工作台</a>
        <a href="#featured">方法卡片</a>
        {showBriefs && <a href="#daily">每日简报</a>}
        {showRadar && <a href="#engineering">工程雷达</a>}
      </nav>
      {repository && <External href={repository} className="repo-link"><Github size={18} /><span>GitHub</span><ArrowUpRight size={14} /></External>}
    </header>

    <main>
      <section className="intro">
        <div>
          <div className="eyebrow"><span className="live-dot" /> PAPERS · METHODS · OPEN SOURCE</div>
          <h1>{atlas.headline}</h1>
          <p>{atlas.tagline}</p>
        </div>
        <div className="intro-meta">
          <span><b>{methods.length.toString().padStart(2, '0')}</b> 方法记录</span>
          <span><b>{categories.length.toString().padStart(2, '0')}</b> 细分方向 · {mainGroupCount} 大类</span>
          <small>资料更新于 {lastUpdated}</small>
        </div>
      </section>

      <section id="research-map" className="map-section" tabIndex={-1} aria-labelledby="map-title">
        <div className="section-heading">
          <div className="section-title">
            <span className="section-number">01</span>
            <h2 id="map-title">探索研究脉络</h2>
            <span className="quiet-label">四视图工作台</span>
          </div>
          <div className="search-wrap">
            <Search size={17} />
            <input
              aria-label="搜索方法、问题或关键词"
              placeholder="搜索方法、问题或关键词…"
              value={query}
              onFocus={() => setSearchOpen(true)}
              onChange={e => { setQuery(e.target.value); setAll(true); setSearchOpen(true); }}
              onKeyDown={e => {
                if (e.key === 'Escape') setSearchOpen(false);
                if (e.key === 'Enter' && searchMatches[0]) locate(searchMatches[0].id);
              }}
            />
            {query && <button className="icon-button" aria-label="清空搜索" onClick={() => setQuery('')}><X size={15} /></button>}
            {query && searchOpen && (
              <div className="search-results">
                {searchMatches.length
                  ? searchMatches.map(m => (
                    <button key={m.id} onClick={() => locate(m.id)}>
                      <span>{m.name}<small>{categoryMap[m.category]?.name}</small></span>
                      <LocateFixed size={15} />
                    </button>
                  ))
                  : <p>未找到匹配方法</p>}
              </div>
            )}
          </div>
        </div>

        <div className="workbench-bar">
          <div className="map-mode-switch" role="group" aria-label="研究工作台视图">
            <button
              type="button"
              aria-pressed={viewMode === 'directions'}
              onClick={() => setViewMode('directions')}
            >
              方向总览
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'globe'}
              onClick={() => setViewMode('globe')}
            >
              星球关系图
            </button>
            <button
              type="button"
              aria-pressed={viewMode === 'timeline'}
              onClick={() => setViewMode('timeline')}
            >
              平行时间线
            </button>
            {showRadar && (
              <button
                type="button"
                aria-pressed={viewMode === 'radar'}
                onClick={() => setViewMode('radar')}
              >
                工程雷达
              </button>
            )}
          </div>

          <div className="workbench-filters" aria-label="全视图快捷筛选">
            <span className="workbench-filter-label"><Filter size={13} /> 快捷筛选</span>
            <div className="quick-tag-list" role="group" aria-label="正交属性快捷胶囊">
              {QUICK_TAGS.map(tag => {
                const pressed = quickTags.includes(tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    className={`quick-tag-pill ${pressed ? 'is-active' : ''}`}
                    aria-pressed={pressed}
                    data-quick-tag={tag.id}
                    onClick={() => toggleQuickTag(tag.id)}
                  >
                    {tag.label}
                  </button>
                );
              })}
            </div>
            <label className={`anchor-recent-toggle ${anchorOrRecentOnly ? 'is-active' : ''}`}>
              <input
                type="checkbox"
                checked={anchorOrRecentOnly}
                onChange={e => setAnchorOrRecentOnly(e.target.checked)}
              />
              <span>只看标杆与近 30 天新增</span>
            </label>
            <span className="workbench-match-stat" aria-live="polite">
              {hasWorkbenchFilter ? `匹配 ${workbenchMethods.length} / ${methods.length} 篇` : `共 ${methods.length} 篇`}
            </span>
            {hasWorkbenchFilter && (
              <button type="button" className="workbench-clear-btn" onClick={clearWorkbenchFilters}>
                清空筛选
              </button>
            )}
          </div>
        </div>

        {viewMode === 'directions' && (
          <DirectionOverview
            methods={workbenchMethods}
            allMethods={methods}
            categories={categories}
            stars={stars}
            rootId={atlas.rootId}
            rootLabel={atlas.title}
            referenceDate={referenceDate}
            hasActiveFilters={hasWorkbenchFilter}
            onRead={readMethod}
            onLocate={locate}
          />
        )}

        {viewMode === 'radar' && showRadar && (
          <div className="workbench-radar-panel">
            <EngineeringRadar
              radar={radar}
              methods={methods}
              onReadMethod={readMethod}
              repository={repository}
            />
          </div>
        )}

        {(viewMode === 'globe' || viewMode === 'timeline') && (
          <MapBoundary key={viewMode}>
            <Suspense fallback={<div className="map-loading">正在载入研究地图…</div>}>
              {viewMode === 'timeline'
                ? <ResearchMap methods={mapMethods} categories={categories} relations={relations} focusId={focusId} focusKey={focusKey} onRead={readMethod} />
                : <ResearchGlobe methods={mapMethods} categories={categories} relations={relations} focusId={focusId} focusKey={focusKey} onRead={readMethod} />}
            </Suspense>
          </MapBoundary>
        )}

        {viewMode === 'timeline' && (
          <div className="map-legend">
            <span>按问题分支 · 按时间演进</span>
            {categories.map(c => (
              <button key={c.id} onClick={() => { setCategory(c.id); setAll(true); scrollToId('featured'); }}>
                <i style={{ background: c.color }} />{c.name}
              </button>
            ))}
            <span className="legend-note">实线表示时间顺序，非继承关系</span>
          </div>
        )}

        <details className="map-outline">
          <summary>以大纲浏览全部方法 <ChevronDown size={16} /></summary>
          <div>
            {categories.map(c => (
              <details key={c.id}>
                <summary><i style={{ background: c.color }} />{c.name}</summary>
                {methods.filter(m => m.category === c.id).map(m => (
                  <button key={m.id} onClick={() => readMethod(m.id)}>{m.name}<ArrowUpRight size={14} /></button>
                ))}
              </details>
            ))}
          </div>
        </details>
      </section>

      <section id="featured" className="featured-section" tabIndex={-1} aria-labelledby="featured-title">
        <div className="section-heading">
          <div className="section-title">
            <span className="section-number">02</span>
            <h2 id="featured-title">{all || searching ? '方法库' : '重点阅读'}</h2>
            <span className="quiet-label">{visible.length} 个方法</span>
          </div>
          <button className="text-button" onClick={() => { if (all || searching) resetFilters(); else setAll(true); }}>
            {all || searching ? '返回重点阅读' : '查看全部方法'}<ArrowRight size={16} />
          </button>
        </div>

        <div className="catalog-toolbar">
          <p>{all || searching ? '沿着问题与正交属性寻找方法，也可以一键回到地图中定位。' : '最新新增优先展示，同时保留各条主线的标杆工作。'}</p>
          <label className="sort-select">
            排序
            <select
              aria-label="方法排序"
              value={sort}
              onChange={e => {
                const value = e.target.value as 'default' | 'importance' | 'newest' | 'stars';
                setSort(value);
                if (value !== 'default') setAll(true);
              }}
            >
              <option value="default">标杆优先 + 最新</option>
              <option value="importance">研究重要性</option>
              <option value="newest">最新发布</option>
              <option value="stars">GitHub Star</option>
            </select>
          </label>
        </div>

        {(all || searching) && (
          <div className="filter-row">
            <button className={category === 'all' ? 'selected' : ''} onClick={() => setCategory('all')}>全部方向</button>
            {categories.map(c => (
              <button key={c.id} className={category === c.id ? 'selected' : ''} onClick={() => setCategory(c.id)}>
                {c.name}
              </button>
            ))}
            <label><input type="checkbox" checked={codeOnly} onChange={e => setCodeOnly(e.target.checked)} /> 有代码链接</label>
            <label title="只保留论文身份与实验对照都已核对的条目"><input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} /> 仅看已核验</label>
          </div>
        )}

        {unknown && <div role="status" className="empty-state">没有找到链接中的方法，请搜索名称或浏览方法库。<button onClick={() => setUnknown(false)}>关闭</button></div>}
        <div className="cards-grid">
          {visible.map(m => (
            <PaperCard
              key={m.id}
              method={m}
              category={categoryMap[m.category]}
              highlight={active === m.id}
              onLocate={locate}
              stars={stars}
              relations={relations}
              methods={methods}
            />
          ))}
        </div>
        {!visible.length && (
          <div className="empty-state">
            <Search size={25} />
            <h3>暂时没有匹配的方法</h3>
            <p>试试更短的关键词，或清除筛选条件。</p>
            <button className="primary-button" onClick={resetFilters}>清除筛选</button>
          </div>
        )}
        {!all && !searching && (
          <div className="recommendation-note">
            <Sparkles size={14} /> 综合编辑关注、来源核验、引擎落地、发布时间与方向覆盖推荐；Star 仅作辅助信号。
          </div>
        )}
      </section>

      {showBriefs && (
        <section id="daily" className="daily-section" tabIndex={-1} aria-labelledby="daily-title">
          <div className="section-heading">
            <div className="section-title">
              <span className="section-number">{briefsNumber}</span>
              <h2 id="daily-title">每日简报</h2>
              <span className="quiet-label">{atlas.copy.dailyLabel}</span>
            </div>
            {repository && <External className="text-button" href={`${repository}/tree/main/daily`}>全部往期 <ArrowUpRight size={16} /></External>}
          </div>
          {!isToday && (
            <p className="brief-empty">
              今日暂无值得单独收录的新论文。{brief ? `以下为最近一期：${brief.date}。` : `新的 ${atlas.rootName} 后续研究会出现在这里。`}
            </p>
          )}
          {brief && (
            <div className="brief-layout">
              <div className="brief-intro">
                <span className="eyebrow">{isToday ? 'TODAY’S BRIEF' : 'LATEST BRIEF'}</span>
                <h3>{brief.title}</h3>
                <p>{atlas.copy.dailyNote || `只追踪 ${atlas.rootName} 及直接后续研究；新论文优先。`}</p>
                {brief.archiveUrl && <External href={brief.archiveUrl}>新窗口阅读完整简报 <ArrowUpRight size={15} /></External>}
              </div>
              <ol className="brief-list">
                {brief.items.slice(0, 5).map((item, i) => (
                  <li key={`${brief.date}-${i}`}>
                    <span className="brief-number">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.summary}</p>
                      <div className="brief-links">
                        {item.sourceUrl ? <External href={item.sourceUrl}>来源 <ArrowUpRight size={12} /></External> : <span>来源链接待补充</span>}
                        {item.methodIds.map(id => (
                          <button key={id} onClick={() => readMethod(id)}>
                            {methods.find(m => m.id === id)?.name} <ArrowRight size={12} />
                          </button>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {previousBriefs.length > 0 && (
            <div className="brief-archive">
              <div className="brief-archive-heading"><span>往期简报</span><small>点击后在新窗口打开</small></div>
              <div className="brief-archive-links">
                {previousBriefs.filter(item => item.archiveUrl).map(item => (
                  <External key={item.date} href={item.archiveUrl} title={item.title}>
                    <time>{item.date}</time><span>{item.title}</span><ArrowUpRight size={13} />
                  </External>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {showRadar && (
        <section id="engineering" className="engineering-section" tabIndex={-1} aria-labelledby="engineering-title">
          <div className="section-heading">
            <div className="section-title">
              <span className="section-number">{radarNumber}</span>
              <h2 id="engineering-title">{atlas.copy.engineeringTitle}</h2>
              <span className="quiet-label">PR · ISSUES · SERVING</span>
            </div>
            {repository && <External className="text-button" href={`${repository}/tree/main/engineering`}>完整调查报告 <ArrowUpRight size={16} /></External>}
          </div>
          <EngineeringRadar
            radar={radar}
            methods={methods}
            onReadMethod={readMethod}
            defaultLimit={8}
            repository={repository}
            compact
          />
        </section>
      )}
    </main>

    <footer>
      <a className="footer-brand" href="#">{atlas.brand.lead} {atlas.brand.tail}</a>
      <span>沿着问题，持续阅读。<span className="footer-divider"> / </span>由开放研究连接起来。</span>
      {repository && <External href={repository}>在 GitHub 上参与整理 <ArrowUpRight size={14} /></External>}
    </footer>
  </>;
}
