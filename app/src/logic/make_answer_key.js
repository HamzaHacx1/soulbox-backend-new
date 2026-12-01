// Generates answer_key.json. Re-run if the logic changes; your implementation must match it exactly.
const fs = require('fs');
const L = require('./soulbox_logic.js');
const arche = JSON.parse(fs.readFileSync(__dirname + '/../data/archetypes.json'));
const likely = JSON.parse(fs.readFileSync(__dirname + '/../data/likely_to.json'));
const K = n => [true, true, true, true, true].map((_, i) => i < n);

const cases = [
  // the nine 26 Nov worked examples (5 updated for the new "craft" screen)
  ['Fantasy', 'Epic Quests', 'The story', 'The world', 9, K(1), 'climb'],
  ['Romance', 'Slow Burn', 'The writing', 'The craft', 9, K(2), 'wander'],
  ['The Literary', 'Grief & Loss', 'The love', 'Feeling at home', 18, K(4), 'climb'],
  ['Horror', 'Body', 'The forbidden', 'The dark', 10, K(2), 'climb'],
  ['Fantasy', 'Epic Quests', 'The writing', 'The craft', 14, K(3), 'climb'],
  ['Contemporary', 'Modern Love', 'The forbidden', 'The heat', 8, K(4), 'wander'],
  ['Mystery', 'Cozy', 'The story', 'The rush', 7, K(1), 'wander'],
  ['Historical', 'Regency', 'The love', 'Falling in love', 18, K(0), 'climb'],
  ['Horror', 'Folk', 'The forbidden', 'The dark', 12, K(5), 'wander'],
  // new "ideas" screen
  ['Science Fiction', 'Cyber', 'The writing', 'The ideas', 18, K(2), 'climb'],
  ['Romance', 'Slow Burn', 'The writing', 'The ideas', 13, K(3), 'wander'],
  ['Mystery', 'Noir', 'The writing', 'The ideas', 9, K(1), 'climb'],
  ['Historical', 'Tudors', 'The writing', 'The craft', 6, K(2), 'climb'],
  ['Science Fiction', 'Afterworld', 'The writing', 'The craft', 5, K(1), 'wander'],
  // sibling fallbacks
  ['Romance', 'Power Play', 'The story', 'The rush', 10, K(3), 'wander'],
  ['Mystery', 'Cozy', 'The story', 'The world', 11, K(2), 'climb'],
  ['Fantasy', 'Cozy Realms', 'The story', 'The twists and turns', 8, K(1), 'climb'],
  ['Fantasy', 'Cozy Realms', 'The story', 'The twists and turns', 8, K(1), 'wander'],
  ['Romantasy', 'Dark Obsession', 'The love', 'Falling in love', 7, K(4), 'climb'],
  ['Science Fiction', 'First Contact', 'The forbidden', 'The heat', 9, K(3), 'climb'],
  ['The Literary', 'Deep Friendships', 'The story', 'The meaning', 12, K(2), 'wander'],
  // Nihilist checks
  ['Science Fiction', 'Afterworld', 'The forbidden', 'The dark', 10, K(1), 'climb'],
  ['Romantasy', 'Fated Bonds', 'The forbidden', 'The dark', 7, K(5), 'wander'],
  ['Fantasy', 'Weird', 'The forbidden', 'The dark', 4, K(2), 'wander'],
  // open routes and the Highbrow override
  ['Contemporary', 'Reinvention', 'The story', 'The adventure', 18, K(3), 'wander'],
  ['Fantasy', 'Epic Quests', 'The story', 'The adventure', 18, K(3), 'wander'],
  ['Historical', 'Vikings', 'The story', 'The hero', 15, K(5), 'climb'],
  ['The Literary', 'Grief & Loss', 'The writing', 'The craft', 18, K(0), 'climb'],
  // bands and grades
  ['Romance', 'Enemies to Lovers', 'The love', 'Falling in love', 2, K(0), 'climb'],
  ['Mystery', 'Action', 'The story', 'The rush', 16, K(5), 'climb'],
  ['Romantasy', 'Political Intrigue', 'The forbidden', 'The drama', 3, K(3), 'wander'],
];

const out = cases.map(([genre, flavour, gate_1, gate_2, olympics_total, scenes, depth_city], i) => {
  const input = { genre, flavour, gate_1, gate_2, olympics_total, scenes, depth_city };
  const r = L.calculate(input);
  return { case: i + 1, input, expected: { archetype: r.archetype, house: r.house, grade: r.grade, stance: r.stance,
    character: r.character, files: r.files, readings: L.readings(r) }, steps: r.log };
});

// compatibility examples
const pairs = [[0, 2], [5, 18], [9, 27], [3, 8], [12, 21], [6, 14], [1, 19], [4, 25], [10, 22], [15, 16]];
const compat = pairs.map(([i, j]) => {
  const a = L.calculate(out[i].input), b = L.calculate(out[j].input);
  const c = L.compatibility(a, b, out[i].input.scenes, out[j].input.scenes, arche);
  const ticks = likely.questions.map(q => ({ q: q.id, winner: L.likelyTo(q, a, b, a.kept_count, b.kept_count, true) }));
  return { A: 'case ' + (i + 1) + ' (' + a.archetype + ')', B: 'case ' + (j + 1) + ' (' + b.archetype + ')', sender: 'A', expected: c, likely_to: ticks };
});

fs.writeFileSync(__dirname + '/answer_key.json', JSON.stringify({ quiz: out, compatibility: compat }, null, 1));
console.log(out.map(o => `${o.case}. ${o.input.genre}/${o.input.flavour} ${o.input.gate_1}>${o.input.gate_2} ${o.input.olympics_total} k${o.input.scenes.filter(Boolean).length} ${o.input.depth_city} => ${o.expected.archetype} ${o.expected.grade} ${o.expected.stance} ${o.expected.character} | ${o.steps.join('; ')}`).join('\n'));
console.log(compat.map(c => `${c.A} x ${c.B}: ${JSON.stringify(c.expected)}`).join('\n'));
