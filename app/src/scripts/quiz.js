// The quiz, run entirely on the phone. Answers persist in localStorage so a reload resumes where the reader was;
// the phone's back button steps back one screen. Results are calculated here by the client's logic file.
import Q from '../data/quiz.json';
import Logic from '../lib/logic.js';
import { img, url } from '../lib/paths.js';

const QUIZ_VERSION = '2026-11-30';
const KEY = 'soulbox.quiz';
const track = window.SoulBoxTrack || { screenView() {}, screenComplete() {}, milestone() {}, register() {} };

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); // scene passages use *italics*
const pic = (name) => img('q/' + name + '.webp');
function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } }
function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }
function uuid() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = (Math.random() * 16) | 0; return (c === 'x' ? r : (r & 3) | 8).toString(16); });
}

// ── State ──────────────────────────────────────────────────────────────────
let state = read(KEY);
if (!state || state.v !== 1 || state.done) state = { v: 1, id: uuid(), started: Date.now(), a: {}, order: {}, cur: 'doors' };
const a = state.a;
const save = () => write(KEY, state);

// ── Flow ───────────────────────────────────────────────────────────────────
function flavourList() { return a.genre && a.genre !== 'Mystery' ? Q.flavours[a.genre] || [] : []; }
function chosenFlavour() { return flavourList().find((f) => f.value === a.flavour_value); }
function flow() {
  const f = ['doors'];
  if (a.door === 'Romance') f.push('romance');
  if (a.genre === 'Mystery') f.push('mystery');
  else if (!a.genre || flavourList().length) f.push('flavour');
  const fl = chosenFlavour();
  if (fl && fl.sub) f.push('sub');
  f.push('gate1', 'gate2');
  Q.depth.forEach((_, i) => f.push('depth:' + i));
  f.push('oly_intro');
  Q.olympics.forEach((_, i) => f.push('oly:' + i));
  f.push('scenes_intro');
  Q.scenes.forEach((_, i) => f.push('scene:' + i));
  f.push('loading');
  return f;
}
function chapter(id) {
  if (/^(doors|romance|mystery|flavour|sub)$/.test(id)) return 'I · YOUR SHELF';
  if (/^gate/.test(id)) return 'II · WHY YOU READ';
  if (/^depth/.test(id)) return 'III · HOW YOUR MIND WORKS';
  if (/^oly/.test(id)) return 'IV · THE SNOB OLYMPICS';
  return 'V · KEEP READING?';
}
function trackName(id) {
  const [k, n] = id.split(':');
  return { doors: 'genre_doors', romance: 'romance_route', mystery: 'mystery', flavour: 'flavour', sub: 'subflavour', gate1: 'gate_1', gate2: 'gate_2',
    oly_intro: 'olympics_intro', scenes_intro: 'scenes_intro', loading: 'loading' }[k]
    || (k === 'depth' ? Q.depth[n].field : k === 'oly' ? 'olympics_q' + (+n + 1) : 'scene_' + (+n + 1));
}
function next(id) { const f = flow(); return f[f.indexOf(id) + 1]; }

// ── Navigation (each screen is a history entry, so the phone's back button works) ──
function go(id, push = true) {
  state.cur = id; save();
  if (push) history.pushState({ q: id }, '');
  render();
}
window.addEventListener('popstate', (e) => {
  const id = e.state && e.state.q;
  if (!id || id === 'loading') { state.cur = 'doors'; save(); history.replaceState({ q: 'doors' }, ''); render(); return; }
  state.cur = id; save(); render();
});
$('q-back').addEventListener('click', () => { if (state.cur === 'doors') location.href = url(''); else history.back(); });

let locked = false;
// Highlight the tapped answer at once, then move on after the pack's auto-advance delay.
function pick(el, apply) {
  if (locked) return;
  locked = true;
  el.closest('.qscreen').querySelectorAll('.sel').forEach((s) => { s.classList.remove('sel'); s.querySelector('.tick')?.remove(); });
  el.classList.add('sel');
  if (!el.classList.contains('sb')) el.insertAdjacentHTML('beforeend', '<span class="tick" aria-hidden="true">✓</span>');
  const from = state.cur;
  apply();
  track.screenComplete(trackName(from));
  save();
  setTimeout(() => { locked = false; go(next(from)); }, 250);
}

function preload(names) { names.forEach((n) => { const i = new Image(); i.src = pic(n); }); }

// ── Screen parts ───────────────────────────────────────────────────────────
const title = (t) => '<h1 class="qh1" tabindex="-1">' + esc(t) + '</h1>';
const tick = (on) => (on ? '<span class="tick" aria-hidden="true">✓</span>' : '');
function imageGrid(options, isSel) {
  const n = options.length;
  const long = options.some((o) => o.label.length > 22);
  return '<div class="grid is-' + n + (long ? ' has-long' : '') + '">' + options.map((o, i) =>
    '<button type="button" class="gc' + (isSel(o) ? ' sel' : '') + '" data-i="' + i + '">' +
    '<img src="' + pic(o.img) + '" alt="" ' + (i < 4 ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">' +
    '<span class="gl">' + esc(o.label) + '</span>' + tick(isSel(o)) + '</button>').join('') + '</div>';
}
function textCards(options, isSel, cls = '') {
  return '<div class="cards ' + cls + '">' + options.map((o, i) =>
    '<button type="button" class="tc' + (isSel(o) ? ' sel' : '') + '" data-i="' + i + '">' + esc(o.label) + tick(isSel(o)) + '</button>').join('') + '</div>';
}
function bind(root, options, onPick) {
  root.querySelectorAll('[data-i]').forEach((el) => el.addEventListener('click', () => pick(el, () => onPick(options[+el.dataset.i]))));
}

// ── Screens ────────────────────────────────────────────────────────────────
const SCREENS = {
  doors(root) {
    root.innerHTML = title('Which world keeps calling you back?') + '<div class="doors">' + Q.doors.map((d, i) =>
      '<button type="button" class="door' + (a.door === d.label ? ' sel' : '') + '" data-i="' + i + '" style="background-color:' + d.colour + '" aria-label="' + esc(d.label) + '">' +
      '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="' + d.icon + '" fill="none" stroke="#D9BE7C" stroke-width="1.2"/></svg>' +
      '<span class="dn">' + esc(d.label).replace(' ', '<br>') + '</span>' + tick(a.door === d.label) + '</button>').join('') +
      '</div><div class="qfoot">TAP A DOOR TO OPEN IT</div>';
    bind(root, Q.doors, (d) => {
      if (a.door !== d.label) { delete a.flavour_value; delete a.sub_value; delete a.flavour; }
      a.door = d.label;
      a.genre = d.route ? (a.genre === 'Romance' || a.genre === 'Romantasy' ? a.genre : null) : d.genre;
      if (d.route) preload(Q.romanceRoute.options.map((o) => o.img));
      else if (d.genre === 'Mystery') preload(Q.mystery.options.map((o) => o.img));
      else preload((Q.flavours[d.genre] || []).map((o) => o.img));
      track.register({ genre: d.label });
    });
  },
  romance(root) {
    root.innerHTML = title(Q.romanceRoute.prompt) + imageGrid(Q.romanceRoute.options, (o) => a.genre === o.genre);
    bind(root, Q.romanceRoute.options, (o) => {
      if (a.genre !== o.genre) { delete a.flavour_value; delete a.sub_value; delete a.flavour; }
      a.genre = o.genre;
      preload(Q.flavours[o.genre].map((f) => f.img));
    });
  },
  mystery(root) {
    root.innerHTML = title(Q.mystery.prompt) + imageGrid(Q.mystery.options, (o) => a.flavour === o.flavour);
    bind(root, Q.mystery.options, (o) => { a.flavour = o.flavour; preload(Q.gate1.map((g) => g.img)); });
  },
  flavour(root) {
    const list = flavourList();
    root.innerHTML = title(Q.flavourPrompt) + imageGrid(list, (o) => a.flavour_value === o.value);
    bind(root, list, (o) => {
      if (a.flavour_value !== o.value) delete a.sub_value;
      a.flavour_value = o.value;
      a.flavour = o.sub ? null : o.flavour;
      preload(o.sub ? o.sub.map((s) => s.img) : Q.gate1.map((g) => g.img));
    });
  },
  sub(root) {
    const subs = chosenFlavour().sub;
    root.innerHTML = title(Q.subflavourPrompt) + imageGrid(subs, (o) => a.sub_value === o.value);
    bind(root, subs, (o) => { a.sub_value = o.value; a.flavour = o.flavour; preload(Q.gate1.map((g) => g.img)); });
  },
  gate1(root) {
    root.innerHTML = title('I read for…') + imageGrid(Q.gate1, (o) => a.gate_1 === o.value);
    bind(root, Q.gate1, (o) => {
      if (a.gate_1 !== o.value) delete a.gate_2;
      a.gate_1 = o.value;
      preload(Q.gate2[o.value].filter((g) => g[2]).map((g) => g[2]));
    });
  },
  gate2(root) {
    const opts = Q.gate2[a.gate_1].map(([label, value, image]) => ({ label, value, img: image }));
    const isSel = (o) => a.gate_2 === o.value;
    root.innerHTML = title('What exactly?') + (opts[0].img ? imageGrid(opts, isSel) : textCards(opts, isSel));
    bind(root, opts, (o) => { a.gate_2 = o.value; preload(['depth_dream_happened', 'depth_dream_felt']); });
  },
  depth(root, n) {
    const q = Q.depth[n];
    if (q.colours) {
      root.innerHTML = title(q.title) + '<div class="swatches">' + q.options.map(([value, light, dark], i) =>
        '<button type="button" class="sw' + (a[q.field] === value ? ' sel' : '') + '" data-i="' + i + '" aria-label="' + value + '" style="background:radial-gradient(circle at 30% 25%,' + light + ',' + dark + ' 70%)">' + tick(a[q.field] === value) + '</button>').join('') + '</div>';
      bind(root, q.options, ([value]) => { a[q.field] = value; });
    } else {
      const opts = q.options.map(([label, value]) => ({ label, value, img: q.field + '_' + value }));
      root.innerHTML = title(q.title) + imageGrid(opts, (o) => a[q.field] === o.value);
      bind(root, opts, (o) => { a[q.field] = o.value; });
    }
    const nq = Q.depth[n + 1];
    if (nq && !nq.colours) preload(nq.options.map(([, v]) => nq.field + '_' + v));
  },
  oly_intro(root) {
    root.innerHTML = '<div class="mid"><h2 tabindex="-1">' + esc(Q.olympicsIntro.title) + '</h2><p>' + esc(Q.olympicsIntro.line) + '</p></div>' +
      '<button type="button" class="btn go">Continue</button>';
    root.querySelector('.go').addEventListener('click', () => { track.screenComplete('olympics_intro'); go(next('oly_intro')); });
  },
  oly(root, n) {
    const q = Q.olympics[n];
    const field = 'olympics_q' + (n + 1);
    // Shuffle the answer order once per reader (never the question order), so Back shows the same order.
    if (!state.order[field]) { const o = q.options.map((_, i) => i); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } state.order[field] = o; save(); }
    const opts = state.order[field].map((i) => ({ label: q.options[i][0], value: q.options[i][1] }));
    const isSel = (o) => a[field] === o.value;
    root.innerHTML = '<div class="qn">QUESTION ' + (n + 1) + ' OF 5</div>' +
      (q.passages ? '<div class="qq" tabindex="-1">' + esc(q.passage) + '</div>' : '<div class="passage" tabindex="-1">' + esc(q.passage) + '</div>' + (q.question ? '<div class="qq">' + esc(q.question) + '</div>' : '')) +
      textCards(opts, isSel, q.passages ? 'is-passages' : 'is-answers');
    bind(root, opts, (o) => { a[field] = o.value; });
  },
  scenes_intro(root) {
    root.innerHTML = '<div class="mid"><h2 tabindex="-1">' + esc(Q.scenesIntro.title) + '</h2><p>' + esc(Q.scenesIntro.line) + '</p></div>' +
      '<button type="button" class="btn go">Continue</button>';
    root.querySelector('.go').addEventListener('click', () => { track.screenComplete('scenes_intro'); go(next('scenes_intro')); });
  },
  scene(root, n) {
    const s = Q.scenes[n];
    root.classList.add('is-scene');
    const val = a[s.field];
    root.innerHTML = '<div class="qn">SCENE ' + (n + 1) + ' OF 5</div>' +
      '<div class="scene-img"><img src="' + pic(s.img) + '" alt="" onerror="this.remove()"></div>' +
      '<div class="page-wrap"><div class="page" tabindex="-1">' + s.paras.map((p) => '<p>' + md(p) + '</p>').join('') + '</div></div>' +
      '<div class="sbtns"><button type="button" class="sb k' + (val === 'kept' ? ' sel' : '') + '" data-v="kept">' + esc(s.keep) + '</button>' +
      '<button type="button" class="sb p' + (val === 'put_down' ? ' sel' : '') + '" data-v="put_down">' + esc(s.drop) + '</button></div>';
    root.querySelectorAll('[data-v]').forEach((el) => el.addEventListener('click', () => pick(el, () => { a[s.field] = el.dataset.v; })));
  },
  loading(root) {
    root.innerHTML = '<div class="loading"><h2>Reading your soul…</h2></div>';
    finish();
  },
};

// ── Result ─────────────────────────────────────────────────────────────────
function logicInput() {
  const olympics_total = Q.olympics.reduce((t, _, i) => t + (Q.points[a['olympics_q' + (i + 1)]] || 0), 0);
  return {
    genre: a.genre, flavour: a.flavour || null, gate_1: a.gate_1, gate_2: a.gate_2,
    olympics_total, scenes: Q.scenes.map((s) => a[s.field] === 'kept'), depth_city: a.depth_city,
  };
}
function finish() {
  const t0 = performance.now();
  const input = logicInput();
  let result;
  try { result = Logic.calculate(input); } catch (e) { console.error(e); state.cur = 'gate1'; save(); render(); return; }
  const answers = { ...a };
  const reading = { id: state.id, quiz_version: QUIZ_VERSION, finished_at: new Date().toISOString(), answers, input, result, readings: Logic.readings(result) };
  write('soulbox.reading', reading);
  // Outbox: the save is sent to the server later and retried until confirmed; the reader never waits for it.
  const outbox = read('soulbox.outbox') || [];
  outbox.push({ kind: 'reading', id: state.id, body: reading, tries: 0 });
  write('soulbox.outbox', outbox);
  track.register({ archetype: result.archetype, house: result.house });
  track.milestone('quiz_finished', { archetype: result.archetype, house: result.house, grade: result.grade, stance: result.stance, quiz_version: QUIZ_VERSION });
  state.done = true; save();
  const wait = Math.max(0, 700 - (performance.now() - t0)); // long enough to read the line; total stays under a second
  setTimeout(() => location.replace(url('results')), wait);
}

// ── Render ─────────────────────────────────────────────────────────────────
function render() {
  let id = state.cur;
  const f = flow();
  if (!f.includes(id)) { id = f.find((s) => !answered(s)) || 'doors'; state.cur = id; save(); }
  const [k, n] = id.split(':');
  const i = f.indexOf(id);
  const pct = id === 'loading' ? 100 : Math.max(1, Math.round(((i + 1) / f.length) * 100));
  $('q-chap').textContent = chapter(id);
  $('q-pct').textContent = pct + '%';
  $('q-prog').style.width = pct + '%';
  $('q-back').hidden = id === 'loading';
  const old = $('q-screen');
  const root = old.cloneNode(false); // fresh node restarts the entrance animation
  root.className = 'qscreen';
  old.replaceWith(root);
  SCREENS[k](root, n === undefined ? undefined : +n);
  window.scrollTo(0, 0);
  root.querySelector('[tabindex="-1"]')?.focus({ preventScroll: true });
  track.screenView(trackName(id), { quiz_version: QUIZ_VERSION });
}
function answered(id) {
  const [k, n] = id.split(':');
  return { doors: !!a.door, romance: !!a.genre, mystery: !!a.flavour, flavour: !!a.flavour_value, sub: !!a.sub_value, gate1: !!a.gate_1, gate2: !!a.gate_2,
    depth: n !== undefined && !!a[(Q.depth[n] || {}).field], oly_intro: !!a.olympics_q1, oly: !!a['olympics_q' + (+n + 1)], scenes_intro: !!a.scene_power,
    scene: n !== undefined && !!a[(Q.scenes[n] || {}).field] }[k] || false;
}

if (!state.cur || state.cur === 'loading') state.cur = 'doors';
if (state.cur === 'doors' && !a.door) track.milestone('quiz_started', { quiz_version: QUIZ_VERSION });
history.replaceState({ q: state.cur }, '');
save();
render();
