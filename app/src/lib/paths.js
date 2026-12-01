// Paths that respect the site base (/ in production, /app on the interim preview).
const BASE = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (p) => BASE + String(p).replace(/^\//, '');
export const img = (name) => url('img/' + name);
