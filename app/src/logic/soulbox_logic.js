// SoulBox logic: reference implementation (30 November 2026)
// Pure functions, no dependencies. Runs in the browser or Node.
// This is the source of truth for every result. Port it if you like,
// but the answer key (answer_key.json) must still pass exactly.

const HOUSE = {
  smutter: 'Body', nihilist: 'Body', adrenaline: 'Body',
  cupid: 'Heart', empath: 'Heart', spectator: 'Heart',
  adventurer: 'Soul', fictionnerd: 'Soul', heroschild: 'Soul', detective: 'Soul', pilgrim: 'Soul',
  highbrow: 'Mind', secretauthor: 'Mind',
};

const NAME = {
  smutter: 'The Smutter', nihilist: 'The Nihilist', adrenaline: 'The Adrenaline Junkie',
  cupid: 'The Cupid', empath: 'The Empath', spectator: 'The Spectator',
  adventurer: 'The Adventurer', fictionnerd: 'The Fiction Nerd', heroschild: "The Hero's Child",
  detective: 'The Armchair Detective', pilgrim: 'The Pilgrim',
  highbrow: 'The Highbrow', secretauthor: 'The Secret Author',
};

// ---------- Quiz answers -> provisional archetype ----------
const GATE = {
  'The love|Falling in love': 'cupid',
  'The love|Feeling at home': 'empath',
  'The forbidden|The heat': 'smutter',
  'The forbidden|The drama': 'spectator',
  'The forbidden|The dark': 'nihilist',
  'The story|The rush': 'adrenaline',
  'The story|The hero': 'heroschild',
  'The story|The twists and turns': 'detective',
  'The story|The adventure': 'adventurer',
  'The story|The world': 'fictionnerd',
  'The story|The meaning': 'pilgrim',
  'The writing|The craft': 'secretauthor', // NEW 30 Nov: "Sentences so good you reread them"
  'The writing|The ideas': 'highbrow',     // NEW 30 Nov: "Ideas that stay with you for years"
};
const STORY_PICKS = ['adrenaline', 'heroschild', 'detective', 'adventurer', 'fictionnerd'];

// ---------- Grades ----------
function grade(total) {
  if (total >= 18) return { letter: 'A+', name: 'Certified Snob', slug: 'a-plus' };
  if (total >= 14) return { letter: 'A', name: 'Prose Addict', slug: 'a' };   // 17 is impossible; treat as A
  if (total >= 12) return { letter: 'B', name: 'Sentence Collector', slug: 'b' };
  if (total >= 10) return { letter: 'C', name: 'Double Agent', slug: 'c' };
  if (total >= 7)  return { letter: 'D', name: 'Mood Reader', slug: 'd' };
  if (total >= 4)  return { letter: 'E', name: 'Trope Hunter', slug: 'e' };
  return { letter: 'F', name: 'Plot Goblin', slug: 'f' };
}
const B_OR_ABOVE = ['A+', 'A', 'B'];

// ---------- Flavour shortlists ----------
// [main, allowed...]. null = open flavour (everything allowed, no main).
const A = { AD: 'adventurer', HC: 'heroschild', FN: 'fictionnerd', PI: 'pilgrim', EM: 'empath', SP: 'spectator',
  NI: 'nihilist', CU: 'cupid', AJ: 'adrenaline', DE: 'detective', SM: 'smutter', SA: 'secretauthor' };
const L = (main, list) => ({ main: A[main], allowed: list.split(' ').map(k => A[k]) });
const SHORTLIST = {
  'Fantasy': {
    'Epic Quests': L('AD', 'AD HC FN PI EM SP NI CU AJ'),
    'Wartime Epics': L('HC', 'AD HC FN PI SP NI CU AJ'),
    'Blazing Trials': L('HC', 'AD HC FN EM SP NI SM CU AJ'),
    'Dark Labyrinths': L('SP', 'AD HC FN PI SP NI CU AJ DE'),
    'Lone Wolves': L('HC', 'AD HC FN PI EM NI CU AJ'),
    'Whispers & Wonder': L('AD', 'AD FN PI EM NI SM CU'),
    'Hidden Realms': L('AD', 'AD HC FN PI EM NI SM CU AJ'),
    'Urban Frontlines': L('AD', 'AD HC FN EM SP NI SM CU AJ'),
    'Sacred Myths': L('PI', 'AD HC FN PI EM SP NI CU'),
    'Clever Sparks': L('AD', 'AD HC FN EM SP SM CU AJ DE'),
    'Dark Academia': L('SP', 'SP SA NI DE SM CU AJ'),
    'Cozy Realms': L('EM', 'EM AD SM HC CU'),
    'Weird': null,
  },
  'Science Fiction': {
    'Space Opera': L('AD', 'AD HC FN PI EM SP NI AJ SM CU'),
    'Cyber': L('FN', 'AD HC FN PI SP NI AJ DE'),
    'Science-Heavy': L('FN', 'AD HC FN PI NI AJ DE'),
    'Afterworld': L('NI', 'AD HC FN PI EM NI AJ SA'),
    'First Contact': L('FN', 'AD FN PI EM NI AJ'),
    'The Strange': null,
  },
  'Romantasy': {
    'Enemies to Lovers': L('SM', 'CU SM EM SP NI AD HC'),
    'Dark Obsession': L('SM', 'SM NI SP'),
    'Power Play': L('SM', 'CU SM SP NI HC'),
    'Forbidden Love': L('CU', 'CU SM EM SP AD HC'),
    'Star-Crossed': L('EM', 'CU SM EM SP NI AD'),
    'Political Intrigue': L('SP', 'CU SM SP NI HC'),
    'Fated Bonds': L('CU', 'CU SM EM AD HC'),
    'Slow Burn': L('CU', 'CU SM EM AD HC'),
    'Protector & Protected': L('EM', 'CU SM EM AD HC'),
    'Healing Love': L('EM', 'CU SM EM AD HC'),
  },
  'Romance': {
    'Enemies to Lovers': L('CU', 'CU EM SM SP SA'),
    'Dark Obsession': L('SM', 'EM SM SP SA NI'),
    'Power Play': L('SM', 'CU EM SM SP'),
    'Forbidden Love': L('CU', 'CU EM SM SP SA'),
    'Star-Crossed': L('EM', 'CU EM SM SP SA PI'),
    'Fake Relationship': L('CU', 'CU EM SM SP'),
    'Friends to Lovers': L('CU', 'CU EM SM SP SA'),
    'Slow Burn': L('CU', 'CU EM SM SP SA'),
    'Second Chance': L('CU', 'CU EM SM SP SA'),
    'Protector & Protected': L('EM', 'CU EM SM SP SA'),
    'Healing Love': L('EM', 'CU EM SM SP SA'),
  },
  'Horror': Object.fromEntries([
    ['Psychological', 'NI HC DE SP AJ'], ['Supernatural', 'NI HC DE SP AJ PI'], ['Cosmic', 'NI HC DE SP AJ PI'],
    ['Body', 'NI HC DE SP AJ'], ['Folk', 'NI HC DE SP AJ PI'], ['Predator', 'NI HC DE SP AJ'],
  ].map(([f, l]) => [f, L('NI', l)])),
  'Mystery': {
    'Cozy': L('DE', 'DE SP HC EM CU'),
    'Who?!': L('DE', 'DE SP NI HC AJ'),
    'Noir': L('DE', 'DE SP NI HC AJ SA'),
    'Evidence': L('DE', 'DE SP NI HC AJ FN'),
    'Psychological': L('SP', 'DE SP NI HC AJ'),
    'Action': L('AJ', 'DE SP NI HC AJ AD'),
  },
  'The Literary': {
    'Family Secrets & Legacy': L('SP', 'SA EM SP PI DE'),
    'When It Falls To You': L('EM', 'SA EM SP PI'),
    'Breaking the Pattern': L('PI', 'SA EM SP PI HC'),
    'The Slow Unravelling': L('SP', 'SA EM SP'),
    'Modern Love': L('SP', 'SA EM SP CU'),
    'Deep Friendships': L('EM', 'SA EM SP'),
    'Caught Between Worlds': L('PI', 'SA EM SP PI'),
    'Sex, Gender & Desire': L('EM', 'SA EM SP PI CU'),
    'Reinvention': L('PI', 'SA EM SP PI AD HC CU'),
    'Grief & Loss': L('EM', 'SA EM SP PI'),
    'Old Wounds': L('EM', 'SA EM SP NI'),
    'The Quiet Crisis': L('EM', 'SA EM SP NI'),
    'Modern Survival': L('EM', 'SA EM SP PI'),
    'Digital Loneliness': L('PI', 'SA EM SP PI NI'),
    'An Unequal World': L('PI', 'SA EM SP PI'),
    'A World in Crisis': L('PI', 'SA EM SP PI NI AD'),
  },
  // Historical: every era open. Contemporary: every flavour open (26 Nov).
};
const GENRE_DEFAULT = {
  'Fantasy': 'adventurer', 'Science Fiction': 'fictionnerd', 'Romance': 'cupid', 'Romantasy': 'smutter',
  'Historical': 'adventurer', 'Horror': 'adrenaline', 'Mystery': 'detective', 'The Literary': 'empath', 'Contemporary': 'empath',
};
function lookup(genre, flavour) {
  if (genre === 'Historical' || genre === 'Contemporary') return null; // open
  const g = SHORTLIST[genre];
  if (!g || !(flavour in g)) return null;                               // missing flavour: treat as open
  return g[flavour];
}

// ---------- SoulCharacters (archetype x band) ----------
const CHARACTER = {
  cupid: ['Cinderella', 'Jane Eyre', 'Heathcliff'],
  empath: ['Winnie the Pooh', 'Quasimodo', "Frankenstein's Creature"],
  smutter: ['Juliet', 'Mr. Darcy', 'Anna Karenina'],
  spectator: ['Elizabeth Bennet', 'Cleopatra', 'Macbeth'],
  nihilist: ['The Phantom of the Opera', 'Mr. Hyde', 'Dracula'],
  adrenaline: ['Mowgli', 'Tarzan', "D'Artagnan"],
  heroschild: ['Aladdin', 'Odysseus', 'Achilles'],
  detective: ['Puss in Boots', 'Sherlock Holmes', 'Moriarty'],
  adventurer: ['Alice', 'Icarus', 'The Headless Horseman'],
  fictionnerd: ['Athena', 'Merlin', 'Circe'],
  pilgrim: ['Jean Valjean', 'Robin Hood', 'Hercules'],
  secretauthor: ['Prospero', 'Scheherazade', 'Dorian Gray'],
  highbrow: ['Antigone', 'Hamlet', 'Faust'],
};
function band(arch, kept) {
  if (arch === 'nihilist') return kept >= 5 ? 2 : kept === 4 ? 1 : 0; // Nihilist is always Autonomist (3-5 kept)
  return kept >= 4 ? 2 : kept >= 2 ? 1 : 0;
}
const BAND_NAME = ['Light', 'Grey', 'Dark'];

// ---------- The calculation ----------
// answers = { genre, flavour, gate_1, gate_2, olympics_total, scenes:[kept booleans x5], depth_city:'climb'|'wander' }
function calculate(answers) {
  const log = [];
  const { genre, flavour, gate_1, gate_2, olympics_total, scenes, depth_city } = answers;
  const g = grade(olympics_total);
  const kept = scenes.filter(Boolean).length;
  const stance = kept >= 3 ? 'Autonomist' : 'Moralist';
  const list = lookup(genre, flavour);
  const allowed = a => list === null || list.allowed.includes(a);
  const mainOrDefault = () => (list === null ? GENRE_DEFAULT[genre] : list.main);
  const nihilistGuard = a => (a === 'nihilist' && stance === 'Moralist' ? 'adrenaline' : a);

  let arch = GATE[`${gate_1}|${gate_2}`];
  if (!arch) throw new Error('Unknown gate combination: ' + gate_1 + ' / ' + gate_2);
  log.push('provisional=' + arch);
  let skipShortlist = false;

  // Step 4: validation
  if (arch === 'highbrow') {                       // "The writing -> The ideas"
    if (g.letter === 'A+') { skipShortlist = true; log.push('ideas: A+ -> Highbrow'); }
    else if (B_OR_ABOVE.includes(g.letter)) { arch = 'secretauthor'; skipShortlist = true; log.push('ideas: not A+, B or above -> Secret Author'); }
    else { arch = nihilistGuard(mainOrDefault()); log.push('ideas: below B -> main/default ' + arch); skipShortlist = true; }
  } else if (arch === 'secretauthor') {            // "The writing -> The craft"
    if (B_OR_ABOVE.includes(g.letter)) { skipShortlist = true; log.push('craft: B or above -> Secret Author, skips shortlist'); }
    else { arch = nihilistGuard(mainOrDefault()); log.push('craft: below B -> main/default ' + arch); skipShortlist = true; }
  } else if (arch === 'nihilist' && stance === 'Moralist') {
    if (allowed('spectator')) { arch = 'spectator'; log.push('nihilist blocked (Moralist) -> Spectator'); }
    else { arch = nihilistGuard(mainOrDefault()); log.push('nihilist blocked -> main ' + arch); }
    skipShortlist = true;
  }

  // Step 5: shortlist with sibling fallback
  if (!skipShortlist && !allowed(arch)) {
    let siblings = [];
    if (arch === 'smutter') siblings = ['cupid'];
    else if (arch === 'nihilist') siblings = ['spectator'];
    else if (arch === 'adrenaline' && (genre === 'Romance' || genre === 'Romantasy')) siblings = ['smutter'];
    else if (STORY_PICKS.includes(arch)) siblings = depth_city === 'climb'
      ? ['fictionnerd', 'detective', 'adventurer'] : ['adventurer', 'adrenaline', 'heroschild'];
    const pick = siblings.filter(s => s !== arch).find(allowed);
    if (pick) { log.push('not on shortlist -> sibling ' + pick); arch = pick; }
    else { arch = nihilistGuard(mainOrDefault()); log.push('not on shortlist -> main ' + arch); }
  }

  // Step 6: Highbrow override (readers who did NOT pick The writing)
  if (g.letter === 'A+' && ['The Literary', 'Contemporary', 'Historical'].includes(genre) && gate_1 !== 'The writing') {
    arch = 'highbrow'; log.push('highbrow override');
  }

  const b = band(arch, kept);
  return {
    archetype: arch, name: NAME[arch], house: HOUSE[arch],
    grade: g.letter, grade_name: g.name, olympics_total,
    stance, kept_count: kept,
    character: CHARACTER[arch][b], band: BAND_NAME[b],
    files: { grade: `grade_${g.slug}.png`, stance: `stance_${kept}.png`, archetype: `archetype_${arch}.png`, house: `house_of_${HOUSE[arch].toLowerCase()}.png` },
    log,
  };
}

// ---------- Reading report stats ----------
const HEAD_BASE = { smutter: 18, adrenaline: 22, nihilist: 30, empath: 33, cupid: 35, heroschild: 38, adventurer: 40,
  pilgrim: 50, spectator: 55, fictionnerd: 60, detective: 65, secretauthor: 80, highbrow: 85 };
const PEOPLE_BASE = { adventurer: 15, fictionnerd: 22, pilgrim: 35, heroschild: 40, nihilist: 42, adrenaline: 50,
  highbrow: 50, secretauthor: 50, detective: 55, smutter: 70, spectator: 80, cupid: 85, empath: 88 };
const clamp = x => Math.max(5, Math.min(95, Math.round(x)));
function readings(r) {
  const head = clamp(HEAD_BASE[r.archetype] + 1.5 * (r.olympics_total - 10));
  const people = clamp(PEOPLE_BASE[r.archetype] + 2 * (r.kept_count - 2.5));
  const prose = 10 + (r.olympics_total - 2) * 5;
  return { head, gut: 100 - head, world: 100 - people, people, plot: 100 - prose, prose };
}

// ---------- Compatibility ----------
// allies/clashes come from archetypes.json (allies[], clashes[] per archetype)
const LEVELS = [[90, 'Soulmates'], [75, 'Book Besties'], [60, 'Book Club Material'], [45, "It's Complicated"], [30, 'Sworn Rivals'], [0, 'Arch-Nemeses']];
const DUOS = { // houses sorted alphabetically: Body, Heart, Mind, Soul
  'Heart+Heart': ['Elizabeth and Jane Bennet', 'Jo and Amy March'],
  'Body+Body': ['Feyre and Rhysand', 'Cersei and Tyrion'],
  'Soul+Soul': ['Frodo and Sam', 'Harry and Draco'],
  'Mind+Mind': ['Hermione and McGonagall', 'Holmes and Moriarty'],
  'Body+Heart': ['Romeo and Juliet', 'Elizabeth Bennet and Mr Darcy'],
  'Heart+Soul': ['Katniss and Peeta', 'Wendy and Peter Pan'],
  'Heart+Mind': ['Holmes and Watson', 'Ron and Hermione'],
  'Body+Soul': ['Arya Stark and the Hound', 'Peter Pan and Captain Hook'],
  'Body+Mind': ['Tyrion and Bronn', 'Tom and Jerry'],
  'Mind+Soul': ['Bilbo and Gandalf', 'Katniss and President Snow'],
};
function taste(a, b, archetypesJson) {
  if (a.archetype === b.archetype) return 95;
  const A1 = archetypesJson[a.archetype], B1 = archetypesJson[b.archetype];
  if (A1.allies.includes(b.archetype) || B1.allies.includes(a.archetype)) return 85;
  if (A1.clashes.includes(b.archetype) || B1.clashes.includes(a.archetype)) return 30;
  if (a.house === b.house) return 75;
  return a.stance === b.stance ? 60 : 45;
}
function compatibility(a, b, scenesA, scenesB, archetypesJson) {
  const t = taste(a, b, archetypesJson);
  const m = scenesA.reduce((s, k, i) => s + (k === scenesB[i] ? 20 : 0), 0);
  const d = Math.round(100 - (Math.abs(a.olympics_total - b.olympics_total) / 16) * 100);
  const overall = Math.round((t + m + d) / 3);
  const level = LEVELS.find(([min]) => overall >= min)[1];
  const key = [a.house, b.house].sort().join('+');
  const duo = DUOS[key][overall >= 60 ? 0 : 1];
  return { taste: t, moral: m, depth: d, overall, level, duo };
}

// "Who's more likely to": see likely_to.json
function likelyTo(q, a, b, keptA, keptB, senderIsA = true) {
  const S = senderIsA ? 'A' : 'B';
  if (q.rule === 'higher_snob') return a.olympics_total === b.olympics_total ? S : (a.olympics_total > b.olympics_total ? 'A' : 'B');
  if (q.rule === 'lower_snob') return a.olympics_total === b.olympics_total ? S : (a.olympics_total < b.olympics_total ? 'A' : 'B');
  if (q.rule === 'more_kept_then_lower_snob') {
    if (keptA !== keptB) return keptA > keptB ? 'A' : 'B';
    return a.olympics_total === b.olympics_total ? S : (a.olympics_total < b.olympics_total ? 'A' : 'B');
  }
  const ra = q.ranking.indexOf(a.archetype), rb = q.ranking.indexOf(b.archetype);
  if (ra !== rb) return ra < rb ? 'A' : 'B';
  if (a.olympics_total === b.olympics_total) return S;
  const higher = a.olympics_total > b.olympics_total ? 'A' : 'B';
  return q.tiebreak === 'higher_snob' ? higher : (higher === 'A' ? 'B' : 'A');
}

if (typeof module !== 'undefined') module.exports = { calculate, readings, compatibility, likelyTo, grade, HOUSE, NAME };
