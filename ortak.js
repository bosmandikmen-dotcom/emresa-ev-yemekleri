// The clock of a page: it runs only while something moves. yay(): a spring that can be caught and turned at any moment.
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)], sinir = (a, b, x) => Math.min(b, Math.max(a, x)), ara = (a, b, k) => a + (b - a) * k;
const SAKIN = matchMedia('(prefers-reduced-motion: reduce)').matches;
const saat = { is: new Set(), son: 0, id: 0 };
function tikla(t) { const d = Math.min(.034, (t - saat.son) / 1000 || .016); saat.son = t; for (const f of [...saat.is]) if (f(d, t) === false) saat.is.delete(f); saat.id = saat.is.size ? requestAnimationFrame(tikla) : 0; }
function yurut(f) { saat.is.add(f); if (!saat.id) { saat.son = performance.now(); saat.id = requestAnimationFrame(tikla); } return f; }
function yay(x, ciz, { sert = 170, sonum = 22 } = {}) {
  const s = { x, v: 0, h: x, sert, sonum, git(h, v) { s.h = h; if (v !== undefined) s.v = v; if (SAKIN) { s.x = h; s.v = 0; ciz(h); return s; } yurut(adim); return s; }, koy(x) { s.x = s.h = x; s.v = 0; ciz(x); return s; } };
  const adim = (d) => { for (let i = 0; i < 4; i++) { s.v += (-s.sert * (s.x - s.h) - s.sonum * s.v) * d / 4; s.x += s.v * d / 4; } const e = Math.max(1, Math.abs(s.h)) * .0006; if (Math.abs(s.x - s.h) < e && Math.abs(s.v) < e * 12) { s.x = s.h; s.v = 0; ciz(s.x); return false; } ciz(s.x); };
  return s;
}
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const yukle = (u) => new Promise((r) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().then(() => r(i), () => r(i)) : r(i)); i.src = u; });
// A word as wide as it may be and boxed exactly at its capitals: --boy the size, --bas its height, --sat the line that puts the baseline on the box's foot. dik: how much taller than drawn.
function oturt(el, kelimeler, en, { dik = 1, enc = 1e4 } = {}) {
  const f = getComputedStyle(el), g = oturt.g ||= document.createElement('canvas').getContext('2d'); g.font = `${f.fontWeight} 200px ${f.fontFamily}`; g.letterSpacing = (parseFloat(f.letterSpacing) / parseFloat(f.fontSize) || 0) * 200 + 'px';
  const w = Math.max(...kelimeler.map((k) => g.measureText(k).width)), m = g.measureText('HEND'), b = Math.min(en / w * 200, enc / (m.actualBoundingBoxAscent / 200) / dik), k = b / 200, a = m.actualBoundingBoxAscent * k;
  el.style.setProperty('--boy', b + 'px'); el.style.setProperty('--bas', Math.ceil(a) + 'px'); el.style.setProperty('--sat', 2 * a - (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) * k + 'px'); el.style.setProperty('--dik', dik); return { boy: b, bas: a * dik };
}
