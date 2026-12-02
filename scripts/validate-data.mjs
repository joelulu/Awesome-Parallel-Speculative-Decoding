import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export const FACET_ENUMS = {
  trainingCost: new Set(['training_free', 'light_calibration', 'post_train_only', 'train_from_scratch']),
  losslessness: new Set(['strict_lossless', 'greedy_only_lossless', 'lossy']),
  regimes: new Set(['high_concurrency', 'long_context', 'code_or_structured', 'rl_rollout']),
  mechanisms: new Set(['tree', 'verify_only_dynamic', 'joint_dynamic', 'no_draft_kv', 'loop']),
  backbones: new Set(['moe_mla', 'sparse_attn', 'linear_hybrid', 'native_mtp']),
  engineering: new Set(['vllm', 'sglang', 'trt_llm', 'specforge', 'speculators', 'code_open', 'tier1_lab']),
};

export function validateData({methods,categories,relations,citations=[],benchmarks=[],briefs,stars,abstracts={},metadata={}}) {
  const errors=[];const ids=new Set();const cats=new Set(categories.map(c=>c.id));const papers=new Set();
  const hasGroupedTaxonomy = categories.some(c => Boolean(c.groupId));
  const url=(value,label)=>{try{if(new URL(value).protocol!=='https:')errors.push(`${label}: HTTPS required`);}catch{errors.push(`${label}: invalid URL`);}};
  for (const c of categories) {
    if (hasGroupedTaxonomy) {
      if (!c.groupId || !c.groupName || !c.groupColor || !Number.isInteger(c.groupOrder)) {
        errors.push(`Category ${c.id}: missing groupId/groupName/groupColor/groupOrder`);
      }
    }
  }
  for(const m of methods){
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m.id)||ids.has(m.id))errors.push(`Invalid or duplicate method id: ${m.id}`);ids.add(m.id);
    for(const field of ['name','title','summary','problem','solution','dateLabel','sourceUrl','reason','updatedAt'])if(typeof m[field]!=='string'||!m[field].trim())errors.push(`${m.id}: missing ${field}`);
    if(!cats.has(m.category))errors.push(`${m.id}: unknown category`);
    if(!['verified','imported'].includes(m.status))errors.push(`${m.id}: unknown review status`);
    if(!['root','confirmed','unconfirmed'].includes(m.citationStatus))errors.push(`${m.id}: unknown citation status`);
    if(!Number.isInteger(m.importance)||m.importance<1||m.importance>5)errors.push(`${m.id}: importance must be 1–5`);
    if(m.date&&!/^\d{4}-\d{2}(-\d{2})?$/.test(m.date))errors.push(`${m.id}: invalid date`);
    if (m.affiliation !== undefined || hasGroupedTaxonomy) {
      if (typeof m.affiliation !== 'string' || !m.affiliation.trim()) errors.push(`${m.id}: missing affiliation`);
    }
    if (m.anchor !== undefined || hasGroupedTaxonomy) {
      if (typeof m.anchor !== 'boolean') errors.push(`${m.id}: anchor must be boolean`);
    }
    if (m.facets !== undefined || hasGroupedTaxonomy) {
      if (!m.facets || typeof m.facets !== 'object') {
        errors.push(`${m.id}: missing facets object`);
      } else {
        if (!FACET_ENUMS.trainingCost.has(m.facets.trainingCost)) errors.push(`${m.id}: invalid facets.trainingCost (${m.facets.trainingCost})`);
        if (!FACET_ENUMS.losslessness.has(m.facets.losslessness)) errors.push(`${m.id}: invalid facets.losslessness (${m.facets.losslessness})`);
        for (const listKey of ['regimes', 'mechanisms', 'backbones', 'engineering']) {
          const arr = m.facets[listKey];
          if (!Array.isArray(arr)) {
            errors.push(`${m.id}: facets.${listKey} must be an array`);
          } else {
            const seen = new Set();
            for (const val of arr) {
              if (!FACET_ENUMS[listKey].has(val)) errors.push(`${m.id}: invalid facets.${listKey} value (${val})`);
              if (seen.has(val)) errors.push(`${m.id}: duplicate facets.${listKey} value (${val})`);
              seen.add(val);
            }
          }
        }
      }
    }
    url(m.sourceUrl,`${m.id} source`);
    if(m.paperUrl){url(m.paperUrl,`${m.id} paper`);const key=m.paperUrl.replace(/v\d+$/,'');if(papers.has(key))errors.push(`${m.id}: duplicate paper URL`);papers.add(key);}
    for(const c of m.code){url(c.url,`${m.id} code`);if(!/^[\w.-]+\/[\w.-]+$/.test(c.repo)||!c.url.startsWith(`https://github.com/${c.repo}`))errors.push(`${m.id}: invalid repo`);if(!['official','third-party','integration'].includes(c.kind))errors.push(`${m.id}: invalid code kind`);}
  }
  const edgeIds=new Set();
  for(const method of methods) for(const code of method.code){
    if(code.availability){
      if(!['available','unavailable','placeholder','pull-request'].includes(code.availability))errors.push(`${method.id}: invalid code availability`);
      url(code.evidenceUrl,`${method.id} code evidence`);
      if(!/^\d{4}-\d{2}-\d{2}$/.test(code.checkedAt??''))errors.push(`${method.id}: code check date required`);
    }
  }
  for(const r of relations){if(!ids.has(r.source)||!ids.has(r.target)||r.source===r.target)errors.push(`Invalid relation ${r.source} → ${r.target}`);const k=`${r.source}:${r.target}:${r.type}`;if(edgeIds.has(k))errors.push(`Duplicate relation ${k}`);edgeIds.add(k);url(r.evidenceUrl,'Relation evidence');if(!r.note)errors.push('Relation explanation required');if(!['verified','proposed'].includes(r.status))errors.push('Invalid relation status');}
  const citationIds = new Set();
  for (const {source, target, role, location, evidenceUrl, note} of citations) {
    const key = `${source} → ${target}`;
    if (!ids.has(source) || !ids.has(target) || source === target) errors.push(`Invalid citation ${key}`);
    if (citationIds.has(key)) errors.push(`Duplicate citation ${key}`);
    citationIds.add(key);
    url(evidenceUrl, 'Citation evidence');
    if (!evidenceUrl || !role?.trim() || !location?.trim() || !note?.trim()) errors.push(`Missing citation evidence details: ${key}`);
  }
  const dates=new Set();
  const benchmarkIds = new Set();
  const benchmarkMethods = new Set(benchmarks.map(item => item.methodId));
  for (const method of methods) {
    const expected = benchmarkMethods.has(method.id) ? 'verified' : 'pending';
    if (method.benchmarkReview !== expected) errors.push(`${method.id}: benchmarkReview must be ${expected}`);
  }
  const hasText = value => typeof value === 'string' && !!value.trim();
  for (const b of benchmarks) {
    const key = `${b.methodId} · ${b.context}`;
    if (!ids.has(b.methodId) || !hasText(b.context) || !hasText(b.takeaway) || benchmarkIds.has(key)) errors.push(`Invalid or duplicate benchmark: ${key}`);
    benchmarkIds.add(key);
    url(b.source, `Benchmark evidence: ${key}`);
    if (!b.primary || !Array.isArray(b.others)) { errors.push(`Missing benchmark baseline fields: ${key}`); continue; }
    const comparisonIds = new Set();
    for (const baseline of [b.primary, ...b.others]) {
      const id = baseline?.methodId ?? baseline?.label;
      if (!hasText(baseline?.label) || !hasText(baseline?.note) || comparisonIds.has(id) ||
          (baseline?.methodId && (!ids.has(baseline.methodId) || baseline.methodId === b.methodId))) errors.push(`Invalid baseline: ${key}`);
      comparisonIds.add(id);
    }
  }
  for(const b of briefs){if(!/^\d{4}-\d{2}-\d{2}$/.test(b.date)||dates.has(b.date))errors.push(`Invalid or duplicate brief date ${b.date}`);dates.add(b.date);url(b.archiveUrl,'Brief archive');for(const item of b.items){if(!item.title||!item.summary)errors.push('Empty brief item');if(item.sourceUrl)url(item.sourceUrl,'Brief source');for(const id of item.methodIds)if(!ids.has(id))errors.push(`Brief references unknown method ${id}`);}}
  for(const [repo,snapshot] of Object.entries(stars))if(!Number.isInteger(snapshot.count)||snapshot.count<0||!Number.isFinite(Date.parse(snapshot.updatedAt)))errors.push(`Invalid star snapshot: ${repo}`);
  for(const [id,abstract] of Object.entries(abstracts)) {
    if(!ids.has(id)||!abstract.text?.trim())errors.push(`Invalid translated abstract: ${id}`);
    url(abstract.sourceUrl,`${id} abstract source`);
    if(!['translated-summary','source-summary'].includes(abstract.kind))errors.push(`Invalid abstract kind: ${id}`);
    if(metadata[id]?.sourceUrl!==abstract.sourceUrl)errors.push(`Abstract provenance mismatch: ${id}`);
  }
  for(const [id,paper] of Object.entries(metadata)) {
    if(!ids.has(id))errors.push(`Unknown paper metadata: ${id}`);
    if(paper.thumbnail&&!/^papers\/[a-z0-9-]+\.(?:jpg|svg)$/.test(paper.thumbnail))errors.push(`Invalid thumbnail path: ${id}`);
  }
  return errors;
}
export async function loadData(){const names=['methods','categories','relations','citations','benchmarks','briefs','stars','abstracts','paper-metadata'];return Object.fromEntries(await Promise.all(names.map(async n=>[n==='paper-metadata'?'metadata':n,JSON.parse(await readFile(new URL(`../src/data/${n}.json`,import.meta.url),'utf8'))])));}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const data=await loadData();const errors=validateData(data);if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`Validated ${data.methods.length} methods, ${data.relations.length} relations, ${data.briefs.length} briefs.`);}
