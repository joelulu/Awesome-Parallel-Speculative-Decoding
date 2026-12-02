import test from 'node:test';
import assert from 'node:assert/strict';
import { loadData } from '../scripts/validate-data.mjs';
import { filterWorkbenchMethods } from '../src/lib/catalog.mjs';
import { buildMindMap } from '../src/lib/mindmap.mjs';

const { methods, categories, stars } = await loadData();

function assertNoOverlaps(boxes) {
  for (let i = 0; i < boxes.length; i += 1) {
    for (let j = i + 1; j < boxes.length; j += 1) {
      const a = boxes[i];
      const b = boxes[j];
      const overlaps =
        a.x < b.x + b.width - 0.5 &&
        b.x < a.x + a.width - 0.5 &&
        a.y < b.y + b.height - 0.5 &&
        b.y < a.y + a.height - 0.5;
      assert.ok(!overlaps, `Node ${a.id} overlaps ${b.id}`);
    }
  }
}

test('full mind map covers every method once with zero bounding-box overlaps', () => {
  const layout = buildMindMap({
    methods,
    allMethods: methods,
    categories,
    stars,
    mode: 'full',
    referenceDate: '2026-12-02',
  });
  assert.equal(layout.groups.length, 6);
  assert.equal(layout.categories.length, 13);
  const methodLeaves = layout.leaves.filter(l => l.kind === 'method');
  assert.equal(methodLeaves.length, methods.length);
  assert.equal(new Set(methodLeaves.map(l => l.method.id)).size, methods.length);

  // Every edge source & target resolves to an actual node
  const nodeIds = new Set([
    layout.root.id,
    ...layout.groups.map(g => g.id),
    ...layout.categories.map(c => c.id),
    ...layout.leaves.map(l => l.id),
  ]);
  for (const edge of layout.edges) {
    assert.ok(nodeIds.has(edge.sourceId), `Missing edge source ${edge.sourceId}`);
    assert.ok(nodeIds.has(edge.targetId), `Missing edge target ${edge.targetId}`);
  }

  assertNoOverlaps([
    layout.root,
    ...layout.groups,
    ...layout.categories,
    ...layout.leaves,
  ]);
});

test('summary mind map shows anchors plus +more toggles without overlapping', () => {
  const layout = buildMindMap({
    methods,
    allMethods: methods,
    categories,
    stars,
    mode: 'summary',
    referenceDate: '2026-12-02',
  });
  const anchorsInData = methods.filter(m => m.anchor).length;
  const shownMethods = layout.leaves.filter(l => l.kind === 'method');
  const moreChips = layout.leaves.filter(l => l.kind === 'more');
  assert.equal(shownMethods.length, anchorsInData);
  assert.ok(moreChips.length > 0);
  const hiddenTotal = moreChips.reduce((sum, chip) => sum + (chip.hiddenCount ?? 0), 0);
  assert.equal(shownMethods.length + hiddenTotal, methods.length);
  assertNoOverlaps([
    layout.root,
    ...layout.groups,
    ...layout.categories,
    ...layout.leaves,
  ]);
});

test('filtered mind map dims unmatched categories and auto-expands matched leaves', () => {
  const filtered = filterWorkbenchMethods(methods, { quickTags: ['training_free'] });
  const layout = buildMindMap({
    methods: filtered,
    allMethods: methods,
    categories,
    stars,
    mode: 'summary',
    hasActiveFilters: true,
    referenceDate: '2026-12-02',
  });
  const shownMethods = layout.leaves.filter(l => l.kind === 'method');
  assert.equal(shownMethods.length, filtered.length);
  assert.ok(layout.categories.some(c => c.dimmed));
  assert.ok(layout.categories.some(c => !c.dimmed && c.expanded));
});
