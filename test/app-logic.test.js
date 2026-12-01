// The web app's logic must reproduce the client's answer key exactly (brief section 6).
// app/src/logic/soulbox_logic.js is the client's reference file, used unchanged by the app (via app/src/lib/logic.js).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');

const L = require('../app/src/logic/soulbox_logic.js');
const key = require('../app/src/logic/answer_key.json');
const archetypes = require('../app/src/data/archetypes.json');
const likely = require('../app/src/data/likely_to.json');

test('answer key: all 31 quiz cases give the exact archetype, house, grade, stance, character, files and readings', () => {
  assert.equal(key.quiz.length, 31);
  for (const c of key.quiz) {
    const r = L.calculate(c.input);
    const got = { archetype: r.archetype, house: r.house, grade: r.grade, stance: r.stance, character: r.character, files: r.files, readings: L.readings(r) };
    assert.deepEqual(got, c.expected, 'case ' + c.case);
    assert.deepEqual(r.log, c.steps, 'routing log, case ' + c.case);
  }
});

test('answer key: all 10 compatibility pairs give the exact scores, level, duo and likely-to winners', () => {
  assert.equal(key.compatibility.length, 10);
  const byCase = (label) => key.quiz[Number(/case (\d+)/.exec(label)[1]) - 1].input;
  for (const pair of key.compatibility) {
    const ia = byCase(pair.A), ib = byCase(pair.B);
    const a = L.calculate(ia), b = L.calculate(ib);
    assert.deepEqual(L.compatibility(a, b, ia.scenes, ib.scenes, archetypes), pair.expected, pair.A + ' x ' + pair.B);
    const ticks = likely.questions.map((q) => ({ q: q.id, winner: L.likelyTo(q, a, b, a.kept_count, b.kept_count, true) }));
    assert.deepEqual(ticks, pair.likely_to, 'likely-to, ' + pair.A + ' x ' + pair.B);
  }
});

test('every archetype in archetypes.json is reachable and has a house', () => {
  assert.deepEqual(Object.keys(L.HOUSE).sort(), Object.keys(archetypes).sort());
});

test('quiz data: every route ends on a genre and flavour the logic knows', () => {
  const fs = require('fs');
  const Q = require('../app/src/data/quiz.json');
  const src = fs.readFileSync(path.join(__dirname, '../app/src/logic/soulbox_logic.js'), 'utf8');
  const m = { exports: {} };
  new Function('module', src + ';module.exports.SHORTLIST = SHORTLIST;')(m);
  const SHORTLIST = m.exports.SHORTLIST;
  const OPEN = ['Historical', 'Contemporary'];
  const genres = Q.doors.filter((d) => !d.route).map((d) => d.genre).concat(Q.romanceRoute.options.map((o) => o.genre));
  for (const g of genres) {
    const ends = g === 'Mystery' ? Q.mystery.options.map((o) => o.flavour)
      : Q.flavours[g].flatMap((f) => (f.sub ? f.sub.map((s) => s.flavour) : [f.flavour]));
    assert.ok(ends.length > 0, g + ' has route options');
    if (OPEN.includes(g)) continue;
    for (const fl of ends) assert.ok(fl in SHORTLIST[g], g + ' / ' + fl + ' is in the shortlist');
  }
  // Gate answers map onto the logic's gate table, and every scene has its passage.
  for (const [g1, list] of Object.entries(Q.gate2)) for (const [, g2] of list) {
    assert.doesNotThrow(() => L.calculate({ genre: 'Historical', flavour: null, gate_1: g1, gate_2: g2, olympics_total: 9, scenes: [true, true, true, false, false], depth_city: 'climb' }), g1 + ' / ' + g2);
  }
  assert.equal(Q.scenes.length, 5);
  for (const s of Q.scenes) assert.ok(s.paras.length >= 5, s.field + ' passage');
});
