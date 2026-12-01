// Landing page: live reader count and House split (cached on the server; the page never waits for it),
// and the "Find my reader type" tracking.
import { API } from '../lib/api.js';

const HOUSES = ['body', 'soul', 'heart', 'mind'];
function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } }
function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }

function paint(s) {
  const meta = document.getElementById('l-meta');
  if (meta && s.readers) meta.innerHTML = '<b>' + Number(s.readers).toLocaleString('en-GB') + '</b> readers sorted · free · 3 minutes';
  for (const h of HOUSES) {
    const pct = s.houses && s.houses[h];
    if (pct == null) continue;
    const bar = document.querySelector('[data-house="' + h + '"]');
    const label = document.querySelector('[data-house-pct="' + h + '"]');
    if (bar) bar.style.width = pct + '%';
    if (label) label.textContent = pct + '%';
  }
}

const cached = read('soulbox.stats');
if (cached) paint(cached);
fetch(API + '/app/stats').then((r) => (r.ok ? r.json() : null))
  .then((s) => { if (s && s.ok) { write('soulbox.stats', s); paint(s); } }).catch(() => {});

const track = window.SoulBoxTrack;
if (track) track.screenView('landing');
document.querySelector('[data-start]')?.addEventListener('click', () => { if (track) track.milestone('quiz_start_tapped'); });
