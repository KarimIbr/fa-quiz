// Quiz logic shared by index.html and check.js.
// Bank items: single {ch, q, o:[4], a, e}  or  situation {ch, s, qs:[two singles without ch]}.

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Copy of a question with its 4 options shuffled and the answer index remapped.
function shuffleOptions(q) {
  const order = shuffle([0, 1, 2, 3]);
  return { ...q, o: order.map(i => q.o[i]), a: order.indexOf(q.a) };
}

// 20 random singles + 10 random situations (2 questions each), mixed together = 40 questions.
function buildQuiz(bank, singles = 20, situations = 10) {
  const s = shuffle(bank.filter(x => !x.s)).slice(0, singles).map(shuffleOptions);
  const t = shuffle(bank.filter(x => x.s)).slice(0, situations)
    .map(x => ({ ...x, qs: x.qs.map(q => shuffleOptions({ ...q, ch: x.ch })) }));
  return shuffle(s.concat(t));
}

// All questions of a quiz in display order.
function flatten(items) {
  return items.flatMap(x => (x.s ? x.qs : [x]));
}

if (typeof module !== 'undefined') module.exports = { buildQuiz, flatten };
