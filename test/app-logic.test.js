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
