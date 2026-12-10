'use strict';
/* ===== Núcleo: utilidades, armazenamento, eventos, atlas ===== */
const G = window.G = {};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const chance = p => Math.random() < p;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const ang = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const fmt = n => Math.round(n).toLocaleString('pt-BR');
const pct = v => Math.round(v * 100) + '%';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TILE = 16;
function mulberry(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash2(x, y, s = 0) { let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function vnoise(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash2(xi, yi, s), hash2(xi + 1, yi, s), u), lerp(hash2(xi, yi + 1, s), hash2(xi + 1, yi + 1, s), u), v);
}
function fbm(x, y, s = 0) { let t = 0, a = .5, f = 1; for (let i = 0; i < 4; i++) { t += a * vnoise(x * f, y * f, s + i * 7); f *= 2; a *= .5; } return t / .9375; }

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } }
};
const bus = { h: {}, on(e, f) { (this.h[e] = this.h[e] || []).push(f); }, emit(e, d) { (this.h[e] || []).forEach(f => { try { f(d); } catch (err) { console.error(err); } }); } };

/* atlas: 'T:16' (Tiny Town), 'D:96' (Dungeon), 'F:8' (Farm), 'B:3' (Battle), 'U:10' (UI), ou nome de sprite próprio */
function fr(name) {
  if (typeof name === 'number') return name;
  const i = name.indexOf(':');
  if (i > 0) return ATLAS.offsets[name.slice(0, i)] + (+name.slice(i + 1));
  const c = ATLAS.custom[name];
  if (c === undefined) { console.warn('frame?', name); return 0; }
  return c;
}
const iconCache = {};
let atlasImg = null;
function iconURL(name, scale = 3) {
  if (typeof name === 'string' && name.indexOf(':') > 1) { // retratos e ícones de habilidade do Ninja Adventure
    if (name.startsWith('face:')) return faceURL(name.slice(5), 1);
    if (name.startsWith('sk:')) return skillURL(name.slice(3), 2);
    if (name.startsWith('eq:')) return equipURL(name.slice(3), 2);
  }
  const k = name + '@' + scale;
  if (iconCache[k]) return iconCache[k];
  if (!atlasImg) return '';
  const f = fr(name), c = document.createElement('canvas');
  c.width = c.height = 16 * scale;
  const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(atlasImg, (f % ATLAS.cols) * 16, Math.floor(f / ATLAS.cols) * 16, 16, 16, 0, 0, 16 * scale, 16 * scale);
  return (iconCache[k] = c.toDataURL());
}
const ic = (name, cls = '') => `<img class="ico ${cls}" src="${iconURL(name)}" alt="">`;

/* a fonte pixelada junta "fi"/"fl" num glifo errado ("undeAned"); no canvas separamos com um caractere invisível (ZWNJ) */
const noLig = t => String(t).replace(/f(?=[ilf])/g, 'f\u200c');
