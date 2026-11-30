/* SoulBox web app. Runs entirely on the phone: the quiz, the logic and the results never wait for the server.
   The server is only used to save things (brief section 1). Built by app/build.js into public/app/app.js. */
(function () {
  'use strict';

  var L = window.SoulBoxLogic;          // the client's app/logic/soulbox_logic.js, unchanged
  var DATA = window.SoulBoxData || {};  // archetypes.json, likely_to.json, images
  var API = (window.SOULBOX_API || '/api').replace(/\/$/, '');
  var GIFT_URL = 'https://www.soulboxed.com/gift';
  var STATE_KEY = 'soulbox.app.v1';
  var QUIZ_VERSION = '2026-11-30';

  // ── Helpers ────────────────────────────────────────────────────────────
  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function img(name) { return (DATA.images && DATA.images[name]) || ('assets/img/' + name); }
  function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; } }
  function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {} }
  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16);
    });
  }
  var params = new URLSearchParams(location.search);

  // ── Tracking (PostHog, already used by the Gift Flow) ──────────────────
  var track = window.SoulBoxTrack || { register: noop, screenView: noop, screenComplete: noop, milestone: noop, sourceRef: params.get('ref') };
  function noop() {}

  // ── State (kept on the phone so a refresh or a lost connection never loses answers) ─
  function freshState() {
    return { v: 1, id: null, version: QUIZ_VERSION, screen: 'landing', history: [], answers: {}, result: null, updatedAt: Date.now() };
  }
  var state = read(STATE_KEY);
  if (!state || state.v !== 1 || Date.now() - (state.updatedAt || 0) > 7 * 24 * 3600 * 1000) state = freshState();
  function persist() { state.updatedAt = Date.now(); write(STATE_KEY, state); }

  // ── Screens and navigation ─────────────────────────────────────────────
  var screens = {};
  var root;
  function go(id, opts) {
    opts = opts || {};
    if (!opts.back && !opts.replace && state.screen !== id) {
      state.history.push(state.screen);
      try { history.pushState({ sb: state.history.length }, ''); } catch (_) {}
    }
    state.screen = id; persist(); render();
  }
  function back() {
    if (!state.history.length) return;
    state.screen = state.history.pop(); persist(); render();
  }
  window.addEventListener('popstate', function () { if (state.history.length) back(); });

  function render() {
    var s = screens[state.screen] || screens.landing;
    root.innerHTML = '';
    var el = document.createElement('main');
    el.className = 'screen s-' + state.screen;
    root.appendChild(el);
    s(el);
    window.scrollTo(0, 0);
    track.screenView(state.screen, { reader_id: state.id });
  }

  // ── 01 Landing ─────────────────────────────────────────────────────────
  var FAN = [
    ['smutter', 'left:133px;top:0;width:86px;height:86px;z-index:5'], ['cupid', 'left:62px;top:22px;z-index:4'],
    ['adventurer', 'left:212px;top:22px;z-index:4'], ['detective', 'left:0;top:58px;z-index:3'],
    ['highbrow', 'left:266px;top:58px;z-index:3'], ['empath', 'left:98px;top:92px;z-index:2'], ['nihilist', 'left:178px;top:92px;z-index:2']
  ];
  var HOUSES = [['Body', 'body', '#B06AB8'], ['Soul', 'soul', '#6E8CC2'], ['Heart', 'heart', '#C2475A'], ['Mind', 'mind', '#4FA07A']];
  var LOGO = '<svg viewBox="0 0 40 30" fill="none" stroke="#F3EBDA" stroke-width="1.6" aria-hidden="true"><path d="M20 6 C14 2 6 2 2 4 V27 C6 25 14 25 20 29 C26 25 34 25 38 27 V4 C34 2 26 2 20 6Z"/><path d="M20 6 V29"/></svg>';

  screens.landing = function (el) {
    el.innerHTML =
      '<div class="l-top"><div class="l-logo">' + LOGO + 'SoulBox</div><a class="l-sign" href="#" data-act="signin">SIGN IN</a></div>' +
      '<div class="l-hero"><div class="kick">THE SOULBOX READING QUIZ</div>' +
      '<h1>There are 13 kinds of reader.<br><em>Which are you?</em></h1>' +
      '<p class="l-sub">Three minutes. Your reader type, your House, your snob score, and who you\'re really compatible with.</p></div>' +
      '<div class="l-fan" aria-hidden="true">' + FAN.map(function (f) {
        return '<img src="' + img('m_' + f[0] + '.webp') + '" alt="" style="' + f[1] + '" width="74" height="74" decoding="async">';
      }).join('') + '</div>' +
      '<button class="btn l-cta" type="button" data-act="start">Find my reader type →</button>' +
      '<div class="l-meta" id="l-meta"></div>' +
      '<a class="l-gift" href="' + GIFT_URL + '">Buying for someone? Gift a SoulBox</a>' +
      '<div class="l-houses"><span class="kick">THE HOUSES RIGHT NOW</span>' + HOUSES.map(function (h) {
        return '<div class="l-hrow"><img src="' + img('crest_' + h[1] + '.webp') + '" alt="" width="26" height="26"><b>' + h[0].toUpperCase() +
          '</b><div class="l-bar"><i data-house="' + h[1] + '" style="width:0;background:' + h[2] + '"></i></div><span data-house-pct="' + h[1] + '"></span></div>';
      }).join('') + '</div>' +
      '<div class="l-foot">soulboxed.com · <a href="https://www.soulboxed.com/about-soulbox">About</a> · <a href="https://www.soulboxed.com/privacy">Privacy</a></div>';
    el.querySelector('[data-act=start]').addEventListener('click', startQuiz);
    loadStats();
  };

  // Live reader count and House split. Cached on the server; the page never waits for it.
  function loadStats() {
    var cached = read('soulbox.stats');
    if (cached) paintStats(cached);
    fetch(API + '/app/stats', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (s) { if (s && s.ok) { write('soulbox.stats', s); paintStats(s); } }).catch(noop);
  }
  function paintStats(s) {
    var meta = $('#l-meta');
    if (meta && s.readers) meta.innerHTML = '<b>' + Number(s.readers).toLocaleString('en-GB') + '</b> readers sorted · free · 3 minutes';
    HOUSES.forEach(function (h) {
      var pct = s.houses && s.houses[h[1]];
      if (pct == null) return;
      var bar = $('[data-house=' + h[1] + ']'), label = $('[data-house-pct=' + h[1] + ']');
      if (bar) bar.style.width = pct + '%';
      if (label) label.textContent = pct + '%';
    });
  }

  function startQuiz() {
    if (!state.id) { state.id = uuid(); track.register({ reader_id: state.id, quiz_version: QUIZ_VERSION }); }
    track.milestone('quiz_started', { reader_id: state.id });
    go(screens.doors ? 'doors' : 'landing');
  }

  // ── Boot ───────────────────────────────────────────────────────────────
  function boot() {
    root = document.getElementById('app');
    // Creator links (?ref=) and compare links skip the landing page and go straight to the quiz.
    if (state.screen === 'landing' && (params.get('ref') || params.get('c')) && screens.doors) { startQuiz(); return; }
    render();
  }
  window.SoulBoxApp = { state: function () { return state; }, go: go, screens: screens, img: img, esc: esc, persist: persist, back: back, track: track, logic: L, data: DATA, api: API, uuid: uuid };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
