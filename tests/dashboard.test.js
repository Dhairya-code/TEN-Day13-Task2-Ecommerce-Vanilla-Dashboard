import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCatalogue, filterCatalogue } from '../src/dashboardLogic.js';

test('filters 5,000 records in real time', () => {
  const data = buildCatalogue(5000);
  const start = performance.now();
  const res = filterCatalogue(data, { query: 'SKU-1042', category: 'All' });
  const elapsed = performance.now() - start;
  assert.equal(res.matched.length, 1);
  assert.ok(elapsed < 200);
});

test('edge case: handles empty, very large query, and wrong-type input', () => {
  assert.equal(filterCatalogue([]).matched.length, 0);
  assert.match(filterCatalogue([], { query: 'x'.repeat(250) }).error, /exceeds 100 characters/);
  assert.match(filterCatalogue(null).error, /must be an array/);
});
