const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const engine = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const context = { module: { exports: {} } };
vm.runInNewContext(engine, context);
const { totals, best, puzzles, points } = context.module.exports;

// Independent BigInt arithmetic checks exact rounding at the fee boundaries.
for (const rate of [0, 1, 999, 1000, 1001, 1999, 2000, 2001]) {
  assert.equal(totals([[8, rate]]).fee, Number((BigInt(rate) + 999n) / 1000n));
}
assert.equal(totals([[8, 300], [8, 300]]).fee, 1);
assert.equal(totals([]).fee, 0);
assert.equal(totals([[8, 0]]).net, 8);
assert.equal(points(totals([[1, 0]]), puzzles[0]), 0);
assert.equal(points(totals([[8, 1100], [2, 200]]), puzzles[0]), 10);

// Enumerate every subset independently, including empty and insufficient inputs.
let combinations = 0;
for (const puzzle of puzzles) {
  let subsets = [[]];
  for (const proof of puzzle.proofs) {
    subsets = subsets.concat(subsets.map(subset => [...subset, proof]));
  }
  const feasible = [];
  for (const subset of subsets) {
    combinations++;
    const amount = subset.reduce((sum, proof) => sum + BigInt(proof[0]), 0n);
    const rate = subset.reduce((sum, proof) => sum + BigInt(proof[1]), 0n);
    const fee = (rate + 999n) / 1000n;
    const net = amount - fee;
    const actual = totals(subset);
    assert.equal(actual.fee, Number(fee));
    assert.equal(actual.net, Number(net));
    assert.equal(actual.gross, actual.fee + actual.net);
    if (net >= BigInt(puzzle.target)) {
      feasible.push({ fee: Number(fee), change: Number(net) - puzzle.target, count: subset.length });
    } else {
      assert.equal(points(actual, puzzle), 0);
    }
  }
  feasible.sort((a, b) => a.fee - b.fee || a.change - b.change || a.count - b.count);
  const optimal = best(puzzle);
  assert.ok(optimal);
  assert.equal(optimal.fee, feasible[0].fee);
  assert.equal(optimal.change, feasible[0].change);
  assert.equal(optimal.selected.length, feasible[0].count);
  assert.equal(points(optimal, puzzle), 15);
}
assert.equal(best({ target: 100, proofs: [[1, 0]] }), null);
console.log('PASS fee boundaries, scoring and all ' + combinations + ' proof combinations across eight puzzles');
