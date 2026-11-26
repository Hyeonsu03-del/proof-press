const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

// A minimal DOM checks event wiring and game state without a rendering engine.
class Element {
  constructor() {
    this.children = [];
    this.hidden = false;
    this.disabled = false;
    this.attributes = {};
    this.textContent = '';
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  append(...children) { this.children.push(...children); }
  replaceChildren() { this.children = []; }
  focus() { this.focused = true; }
}
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const elements = {};
for (const match of html.matchAll(/id="([^"]+)"/g)) {
  elements[match[1]] = new Element();
}
const context = vm.createContext({
  document: {
    getElementById: id => elements[id],
    createElement: () => new Element()
  }
});
for (const match of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) {
  vm.runInContext(match[1], context);
}
assert.equal(elements.submit.disabled, true);
elements.hint.onclick();
assert.equal(elements.hintText.hidden, false);
assert.ok(elements.hintText.textContent.length > 20);
elements.proofs.children[5].onclick();
elements.submit.onclick();
assert.match(elements.status.textContent, /Add 6 more/);
assert.equal(elements.score.textContent, '0 / 120 pts');
elements.clear.onclick();
assert.equal(elements.gross.textContent, 0);
assert.equal(elements.submit.disabled, true);
for (let round = 0; round < 8; round++) {
  const indices = vm.runInContext('best(current()).selected.map(proof => current().proofs.indexOf(proof))', context);
  for (const index of indices) elements.proofs.children[index].onclick();
  elements.submit.onclick();
  assert.equal(elements.score.textContent, ((round + 1) * 15) + ' / 120 pts');
  assert.equal(elements.progress.value, round + 1);
  assert.equal(elements.next.hidden, false);
  assert.equal(elements.receipt.hidden, false);
  assert.match(elements.receipt.textContent, /Combined rate/);
  elements.submit.onclick();
  assert.equal(elements.score.textContent, ((round + 1) * 15) + ' / 120 pts');
  elements.next.onclick();
}
assert.equal(elements.game.hidden, true);
assert.equal(elements.finish.hidden, false);
assert.equal(elements.review.children.length, 8);
assert.match(elements.finalScore.textContent, /120 of 120/);
elements.next.onclick();
assert.equal(elements.review.children.length, 8);
elements.restart.onclick();
assert.equal(elements.score.textContent, '0 / 120 pts');
assert.equal(elements.progress.value, 0);
assert.equal(elements.proofs.children.length, 6);
assert.equal(elements.finish.hidden, true);
assert.equal(elements.hintText.hidden, true);
console.log('PASS eight rounds, hint, insufficient funds, clear, duplicate submit, review, restart');
