import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Cpu, GitMerge, GitPullRequest, Layers } from 'lucide-react';
import type { EngineeringRadar as EngineeringRadarData, Method } from './types';

type Props = {
  radar: EngineeringRadarData;
  methods: Method[];
  onReadMethod: (id: string) => void;
  defaultLimit?: number;
  repository?: string;
  compact?: boolean;
};

const MODEL_PRIORITY = ['DeepSeek-V4/V4.1', 'GLM-5', 'Kimi-K3', 'Qwen3/3.8', '通用'];

export default function EngineeringRadar({
  radar,
  methods,
  onReadMethod,
  defaultLimit,
  repository,
  compact = false,
}: Props) {
  const [selectedRepo, setSelectedRepo] = useState('all');
  const [selectedModel, setSelectedModel] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'merged' | 'open'>('all');
  const [expanded, setExpanded] = useState(!defaultLimit);

  const methodMap = useMemo(() => new Map(methods.map(m => [m.id, m])), [methods]);
  const projectMap = useMemo(() => new Map(radar.projects.map(p => [p.id, p])), [radar.projects]);

  const allModels = useMemo(() => {
    const found = new Set<string>();
    for (const ev of radar.events) {
      for (const model of ev.models ?? []) found.add(model);
    }
    return [...found].sort((a, b) => {
      const ia = MODEL_PRIORITY.indexOf(a);
      const ib = MODEL_PRIORITY.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });
  }, [radar.events]);

  const filtered = useMemo(() => {
    return radar.events.filter(item => {
      if (selectedRepo !== 'all' && item.repo !== selectedRepo) return false;
      if (selectedModel !== 'all' && !(item.models ?? []).includes(selectedModel)) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      return true;
    });
  }, [radar.events, selectedRepo, selectedModel, statusFilter]);

  const repoCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of radar.events) {
      if (selectedModel !== 'all' && !(item.models ?? []).includes(selectedModel)) continue;
      if (statusFilter !== 'all' && item.status !== statusFilter) continue;
      map.set(item.repo, (map.get(item.repo) ?? 0) + 1);
    }
    return map;
  }, [radar.events, selectedModel, statusFilter]);

  const modelCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of radar.events) {
      if (selectedRepo !== 'all' && item.repo !== selectedRepo) continue;
      if (statusFilter !== 'all' && item.status !== statusFilter) continue;
      for (const m of item.models ?? []) map.set(m, (map.get(m) ?? 0) + 1);
    }
    return map;
  }, [radar.events, selectedRepo, statusFilter]);

  const visible = defaultLimit && !expanded ? filtered.slice(0, defaultLimit) : filtered;
  const mergedCount = radar.events.filter(e => e.status === 'merged').length;
  const openCount = radar.events.filter(e => e.status === 'open').length;

  return (
    <div className={`radar-board ${compact ? 'is-compact' : ''}`} data-view="radar">
      <div className="radar-header-note">
        <p className="radar-description">
          独立追踪 {radar.projects.map(project => project.name).join('、')} 的并行投机解码模型适配、训练、KV 管理和 Verify Kernel。
          快照日期 <b>{radar.asOf}</b>（已合并 {mergedCount} 条 / 审查中 {openCount} 条）；PR 自报加速不代表主分支效果。
        </p>
      </div>

      <div className="radar-filter-matrix">
        <div className="radar-filter-row" role="group" aria-label="按推理或训练引擎筛选">
          <span className="radar-filter-label"><Layers size={13} /> 引擎</span>
          <button
            type="button"
            className={selectedRepo === 'all' ? 'selected' : ''}
            onClick={() => setSelectedRepo('all')}
          >
            全部引擎 ({radar.events.filter(e => (selectedModel === 'all' || (e.models ?? []).includes(selectedModel)) && (statusFilter === 'all' || e.status === statusFilter)).length})
          </button>
          {radar.projects.map(project => (
            <button
              key={project.id}
              type="button"
              className={selectedRepo === project.id ? 'selected' : ''}
              onClick={() => { setSelectedRepo(project.id); setExpanded(true); }}
            >
              {project.name} ({repoCounts.get(project.id) ?? 0})
            </button>
          ))}
        </div>

        <div className="radar-filter-row" role="group" aria-label="按旗舰模型筛选">
          <span className="radar-filter-label"><Cpu size={13} /> 模型</span>
          <button
            type="button"
            className={selectedModel === 'all' ? 'selected' : ''}
            onClick={() => setSelectedModel('all')}
          >
            全部模型
          </button>
          {allModels.map(model => (
            <button
              key={model}
              type="button"
              className={selectedModel === model ? 'selected' : ''}
              onClick={() => { setSelectedModel(model); setExpanded(true); }}
            >
              {model} ({modelCounts.get(model) ?? 0})
            </button>
          ))}
          <span className="radar-status-group" role="group" aria-label="按合并状态筛选">
            <button
              type="button"
              className={statusFilter === 'all' ? 'selected' : ''}
              onClick={() => setStatusFilter('all')}
            >
              全部状态
            </button>
            <button
              type="button"
              className={statusFilter === 'merged' ? 'selected' : ''}
              onClick={() => setStatusFilter('merged')}
            >
              <GitMerge size={12} /> 已合并
            </button>
            <button
              type="button"
              className={statusFilter === 'open' ? 'selected' : ''}
              onClick={() => setStatusFilter('open')}
            >
              <GitPullRequest size={12} /> 审查中
            </button>
          </span>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="radar-empty">
          <p>当前引擎 × 模型组合下暂无记录。</p>
          <button
            type="button"
            className="text-button"
            onClick={() => { setSelectedRepo('all'); setSelectedModel('all'); setStatusFilter('all'); }}
          >
            重置筛选
          </button>
        </div>
      ) : (
        <div className="radar-grid">
          {visible.map(item => {
            const project = projectMap.get(item.repo);
            const linkedMethods = (item.methodIds ?? [])
              .map(id => methodMap.get(id))
              .filter((m): m is Method => Boolean(m));
            return (
              <article className="radar-card" key={item.id}>
                <div className="radar-card-meta">
                  <span className="radar-repo-pill">{project?.name ?? item.repo}</span>
                  <span className={`radar-status-pill is-${item.status}`}>
                    {item.kind === 'issue'
                      ? 'Issue'
                      : item.status === 'merged'
                        ? 'PR · 已合并'
                        : 'PR · 审查中'}
                  </span>
                  <span className={`radar-priority-pill is-${item.priority.toLowerCase()}`}>{item.priority}</span>
                  <time>{item.date}</time>
                </div>

                <h3>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.title} <ArrowUpRight size={14} />
                  </a>
                </h3>

                <p>{item.summary}</p>
                <p className="radar-caveat">核验边界：{item.caveat}</p>

                <div className="radar-card-footer">
                  {(item.models?.length ?? 0) > 0 && (
                    <div className="radar-model-tags" aria-label="涉及模型">
                      {item.models!.map(model => (
                        <button
                          key={model}
                          type="button"
                          className="radar-model-tag"
                          onClick={() => setSelectedModel(selectedModel === model ? 'all' : model)}
                          title={`按 ${model} 筛选`}
                        >
                          {model}
                        </button>
                      ))}
                    </div>
                  )}
                  {linkedMethods.length > 0 && (
                    <div className="radar-method-links" aria-label="关联方法卡片">
                      {linkedMethods.map(m => (
                        <button
                          key={m.id}
                          type="button"
                          className="radar-method-jump"
                          onClick={() => onReadMethod(m.id)}
                          title={`跳转到 ${m.name} 方法卡片`}
                        >
                          {m.name} <ArrowRight size={12} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {(defaultLimit || repository) && (
        <div className="radar-footer">
          {defaultLimit && filtered.length > defaultLimit && (
            <button type="button" className="text-button" onClick={() => setExpanded(v => !v)}>
              {expanded ? '收起工程条目' : `查看全部 ${filtered.length} 条记录`} <ArrowRight size={16} />
            </button>
          )}
          {repository && (
            <a href={`${repository}/tree/main/engineering`} target="_blank" rel="noopener noreferrer">
              维护规则与历次快照 <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
