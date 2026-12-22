// Validates the question bank and the quiz draw. Run: node check.js
const fs = require('fs'), vm = require('vm'), assert = require('assert');
const { buildQuiz, flatten } = require('./quiz.js');

const ctx = vm.createContext({ QUESTIONS: [] });
for (let ch = 6; ch <= 11; ch++) {
  const file = `${__dirname}/questions/ch${ch}.js`;
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
}
const bank = ctx.QUESTIONS;

function checkQ(q, where) {
  assert(typeof q.q === 'string' && q.q.trim(), `${where}: missing question text`);
  assert(Array.isArray(q.o) && q.o.length === 4, `${where}: needs exactly 4 options`);
  assert(q.o.every(o => typeof o === 'string' && o.trim()), `${where}: empty option`);
  assert.strictEqual(new Set(q.o).size, 4, `${where}: duplicate options`);
  assert(Number.isInteger(q.a) && q.a >= 0 && q.a <= 3, `${where}: answer index must be 0-3`);
  assert(typeof q.e === 'string' && q.e.trim(), `${where}: missing explanation`);
  // Options get shuffled, so none may refer to another option's position.
  assert(!q.o.some(o => /of the above|of these|both [a-e] and [a-e]\b|listed options/i.test(o)), `${where}: position-dependent option`);
}

const situationsPerCh = { 6: 7, 7: 7, 8: 7, 9: 7, 10: 6, 11: 6 };
for (let ch = 6; ch <= 11; ch++) {
  const mine = bank.filter(x => x.ch === ch);
  const singles = mine.filter(x => !x.s), sits = mine.filter(x => x.s);
  assert.strictEqual(singles.length, 20, `ch${ch}: ${singles.length} singles, want 20`);
  assert.strictEqual(sits.length, situationsPerCh[ch], `ch${ch}: ${sits.length} situations, want ${situationsPerCh[ch]}`);
  singles.forEach((q, i) => checkQ(q, `ch${ch} single ${i + 1}`));
  sits.forEach((t, i) => {
    assert(Array.isArray(t.qs) && t.qs.length === 2, `ch${ch} situation ${i + 1}: needs exactly 2 questions`);
    t.qs.forEach((q, j) => checkQ(q, `ch${ch} situation ${i + 1}.${j + 1}`));
  });
}
const all = flatten(bank);
assert.strictEqual(all.length, 200, `bank holds ${all.length} questions, want 200`);
const key = q => q.q + '|' + q.e;
assert.strictEqual(new Set(all.map(key)).size, 200, 'duplicate question in bank');

// Many draws: right shape, no repeats, shuffled answer still points at the original right text.
const rightText = new Map(all.map(q => [key(q), q.o[q.a]]));
for (let n = 0; n < 500; n++) {
  const items = buildQuiz(bank), qs = flatten(items);
  assert.strictEqual(items.length, 30);
  assert.strictEqual(items.filter(x => x.s).length, 10);
  assert.strictEqual(qs.length, 40);
  assert.strictEqual(new Set(qs.map(key)).size, 40, 'repeated question in a quiz');
  qs.forEach(q => assert.strictEqual(q.o[q.a], rightText.get(key(q)), 'answer remap broke'));
}
console.log('OK: 200 questions (120 singles + 40 situations), 500 quiz draws verified');
