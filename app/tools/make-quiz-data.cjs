// Builds app/src/data/quiz.json from the existing quiz data and the 26 Nov spec.
// Run from the repo root: node app/tools/make-quiz-data.cjs
// Images are referenced by name; the WebP files live in app/public/img/q/.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const legacy = require(path.join(root, 'webflow/src/quiz/legacy-questions.json'));
const spec = fs.readFileSync(path.join(root, 'app/pack/2026-11-26_master_update.md'), 'utf8');

// Older quiz labels -> the flavour names the logic's SHORTLIST uses (Logic & Data Spec 1.2).
const FLAVOUR_ALIASES = {
  'Cosy Realms': 'Cozy Realms', 'Whispers & Wonders': 'Whispers & Wonder', 'Urban Frontline': 'Urban Frontlines',
  'Science Heavy': 'Science-Heavy', 'Caregiving & Kinship': 'When It Falls To You', 'Race, Culture & Belonging': 'Caught Between Worlds',
};
const canonical = (label) => { const clean = String(label).replace(/ Horror$/, ''); return FLAVOUR_ALIASES[clean] || clean; };
const imgName = (value) => 'route_' + value.toLowerCase().replace(/[^a-z0-9]+/g, '_');

// Logic genre -> the key the old quiz used for its option sets.
const LEGACY_KEY = { 'Fantasy': 'Fantasy', 'Science Fiction': 'Science Fiction', 'Romance': 'Romance', 'Romantasy': 'Romantasy',
  'Historical': 'Historical Fiction', 'Horror': 'Horror', 'The Literary': 'Literary', 'Contemporary': 'Contemporary' };

const flavours = {};
for (const [genre, key] of Object.entries(LEGACY_KEY)) {
  flavours[genre] = (legacy.genre_flavour.dynamicOptions[key] || []).map((o) => {
    const subs = legacy.genre_subflavour.dynamicOptions[o.value] || [];
    const item = { label: o.label, value: o.value, img: imgName(o.value) };
    if (subs.length) item.sub = subs.map((s) => ({ label: s.label, value: s.value, img: imgName(s.value), flavour: canonical(s.label) }));
    else item.flavour = canonical(o.label);
    return item;
  });
}

// Scene passages: every paragraph kept as written.
const scenes = [
  { field: 'scene_power', vector: 'Power Imbalance', img: 'scene_power' },
  { field: 'scene_stalking', vector: 'Stalking', img: 'scene_stalking' },
  { field: 'scene_infidelity', vector: 'Infidelity', img: 'scene_infidelity' },
  { field: 'scene_vigilantism', vector: 'Vigilantism', img: 'scene_vigilantism' },
  { field: 'scene_disgraced', vector: 'Disgraced Author', img: 'scene_disgraced' },
].map((s, i) => {
  const re = new RegExp('#### Scene ' + (i + 1) + ': [^\\n]*\\n([\\s\\S]*?)(?=\\n#### Scene|\\nEvery character in every scene|\\n### )');
  const body = re.exec(spec)[1];
  const paras = body.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p && p !== '>');
  return { ...s, paras, keep: i === 4 ? 'Leave it up' : 'Keep reading', drop: i === 4 ? 'Take it down' : 'Put it down' };
});

const data = {
  doors: [
    { label: 'Fantasy', genre: 'Fantasy', colour: '#1F3A2E', icon: 'M12 2 C8 8 4 10 4 15 a8 8 0 0 0 16 0 C20 10 16 8 12 2Z' },
    { label: 'Science Fiction', genre: 'Science Fiction', colour: '#1A1D3D', icon: 'M12 3 a9 9 0 1 0 0.01 0 M2 13 C8 9 16 9 22 13' },
    { label: 'Romance', genre: 'Romance', route: true, colour: '#7A2436', icon: 'M12 20 C4 14 2 10 2 7 a5 5 0 0 1 10 -1 a5 5 0 0 1 10 1 C22 10 20 14 12 20Z' },
    { label: 'Historical', genre: 'Historical', colour: '#2A4B3C', icon: 'M12 4 a8 8 0 1 0 0.01 0 M12 7 V12 L15 14' },
    { label: 'Horror', genre: 'Horror', colour: '#202634', icon: 'M4 6 C6 3 9 4 9 7 C10 4 14 4 15 7 C15 4 18 3 20 6 L18 20 H6Z' },
    { label: 'Mystery', genre: 'Mystery', colour: '#3A2C22', icon: 'M10 4 a6 6 0 1 0 0.01 0 M14.5 14.5 L21 21' },
    { label: 'The Literary', genre: 'The Literary', colour: '#55566A', icon: 'M3 5 Q12 2 21 5 V20 Q12 17 3 20Z M12 4 V18' },
    { label: 'Contemporary', genre: 'Contemporary', colour: '#5E3A4E', icon: 'M4 20 V9 L12 4 L20 9 V20Z M9 20 V13 H15 V20' },
  ],
  romanceRoute: { prompt: legacy.romance_route.prompt, options: legacy.romance_route.options.map((o) => ({ label: o.label, genre: o.value, img: imgName(o.value) })) },
  flavourPrompt: legacy.genre_flavour.prompt,
  subflavourPrompt: legacy.genre_subflavour.prompt,
  flavours,
  mystery: { prompt: 'Choose your mystery.', options: [['Cozy', 'mystery_cozy'], ['Who?!', 'mystery_who'], ['Noir', 'mystery_noir'],
    ['Evidence', 'mystery_evidence'], ['Psychological', 'mystery_psychological'], ['Action', 'mystery_action']].map(([label, img]) => ({ label, flavour: label, img })) },
  gate1: [
    { label: 'The love', value: 'The love', img: 'gate1_love' },
    { label: 'The forbidden', value: 'The forbidden', img: 'gate1_guilty' },
    { label: 'The story', value: 'The story', img: 'gate1_story' },
    { label: 'The writing', value: 'The writing', img: 'gate1_writing' },
  ],
  gate2: {
    'The love': [['Two souls finally seeing each other', 'Falling in love', 'gate_love_fallinginlove'], ['The warmth of finally belonging', 'Feeling at home', 'gate_love_feelingathome']],
    'The forbidden': [['A tension you can feel on your skin', 'The heat', 'gate_guilty_heat'], ['A front-row seat to someone else’s mess', 'The drama', 'gate_guilty_drama'], ['What haunts you after the last page', 'The dark', 'gate_guilty_dark']],
    'The story': [['Your heart racing faster than the pages', 'The rush', 'gate_story_rush'], ['The beauty of the underdog', 'The hero', 'gate_story_hero'], ['Working it out before anyone else', 'The twists and turns', 'gate_story_twists'],
      ['Leaving everything behind', 'The adventure', 'gate_story_adventure'], ['A world with its own rules', 'The world', 'gate_story_world'], ['The question it leaves you with', 'The meaning', 'gate_story_meaning']],
    'The writing': [['Sentences so good you reread them', 'The craft'], ['Ideas that stay with you for years', 'The ideas']],
  },
  depth: [
    { field: 'depth_colour', title: 'Throughout your life, which colour has felt most like you?', colours: true,
      options: [['red', '#C2475A', '#8E1F2C'], ['pink', '#F0B8C8', '#C77B94'], ['purple', '#8E6BB8', '#4A2C6E'], ['blue', '#5E86C9', '#1F3F7A'], ['green', '#5FB487', '#1F5A44'], ['gold', '#E3CA8A', '#9C7414']] },
    { field: 'depth_dream', title: 'When you remember a dream, what stays with you?', options: [['What happened', 'happened'], ['Only how it felt', 'felt']] },
    { field: 'depth_city', title: 'You’re lost in a new city. Do you climb somewhere high to see the whole layout, or just pick a street and see where it spits you out?', options: [['Climb high', 'climb'], ['Pick a street', 'wander']] },
    { field: 'depth_sleep', title: 'On nights you can’t sleep, where does your mind wander?', options: [['Back, into memories', 'back'], ['Forward, into what-ifs', 'forward']] },
    { field: 'depth_voice', title: 'When you are sitting quietly, thinking, can you hear a voice talking in your head?', options: [['Yes', 'yes'], ['No', 'no']] },
  ],
  olympicsIntro: { title: 'The Literary Snob Olympics', line: 'How much of a snob are you?' },
  // Points: Logic & Data Spec 2.1 (q1-q4 correct 3 / decoy 1 / optout 0; q5 commercial 2 / upmarket 4 / literary 6).
  olympics: [
    { passage: '“How brave of you,” Eleanor said, turning the novel over in her hands, “to publish something like this under your actual name.”',
      options: [['Eleanor admires the author’s willingness to expose herself to criticism.', 'decoy'], ['Eleanor disguises a devastating insult as a compliment.', 'correct'], ['I’d rather read the terms and conditions of my mortgage.', 'optout']] },
    { passage: 'The city was a held breath, every streetlight a question no one dared to ask.', question: 'How many metaphors are in this sentence?',
      options: [['One.', 'decoy'], ['Two.', 'correct'], ['Metaphors? In this economy?', 'optout']] },
    { passage: 'Martin entered the party in his plum-coloured velvet jacket. Naturally, every eye must have turned towards him. These people had probably never encountered genuine elegance in their miserable lives. Behind him, somebody snorted into their champagne.',
      options: [['The narrator slips into Martin’s self-flattering perspective without directly quoting his thoughts.', 'correct'], ['The omniscient narrator is describing Martin’s superiority while mocking the other guests.', 'decoy'], ['Martin sounds fucking exhausting. Next.', 'optout']] },
    { passage: 'The hotel’s meretricious splendour was everywhere: golden pillars, plastic orchids, crystal chandeliers and a fountain that smelled faintly of bleach.', question: 'What does meretricious mean here?',
      options: [['Extravagantly luxurious, with an underlying sense of decay.', 'decoy'], ['Superficially attractive, but ultimately tawdry and without genuine value.', 'correct'], ['Please seek the assistance of a dictionary, thanks.', 'optout']] },
    { passage: 'The same moment. Which do you prefer?', passages: true,
      options: [['The door was open. She never left it open. She grabbed her phone, stepped inside, and heard it. Footsteps. Upstairs. Coming down.', 'commercial'],
        ['The door was open, and for one second she believed he’d come home. He’d be in the kitchen, burning toast, sorry for everything. Then she saw his keys on the floor, and her heart knew before she did.', 'upmarket'],
        ['The door stood open the way a mouth does after the word has already been said, and the hallway kept its long, held composure, as if the house had decided, without consulting her, what she would be allowed to know.', 'literary']] },
  ],
  points: { correct: 3, decoy: 1, optout: 0, commercial: 2, upmarket: 4, literary: 6 },
  scenesIntro: { title: 'Is fiction just fiction?', line: 'Or does it say something about who we are? Five scenes that cross a line. Keep reading, or put it down.' },
  scenes,
};

fs.writeFileSync(path.join(root, 'app/src/data/quiz.json'), JSON.stringify(data, null, 1) + '\n');
console.log('quiz.json written:', Object.values(flavours).reduce((n, f) => n + f.length, 0), 'flavour options,', scenes.length, 'scenes');
