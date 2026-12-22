'use strict';
// ===================== LES SONS DU SERVICE : fabriqués à la volée, sans aucun fichier =====================
const SON = {c: null, g: null, nb: null, bed: null, on: true};
try { SON.on = localStorage.getItem('empire-fastfood-son') !== '0'; } catch (e) {}
// à appeler pendant un geste : les téléphones refusent le son avant
function sonGo() {
  if (!SON.on || typeof window === 'undefined') return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'ambient';   // se mélange à la musique, respecte le mode silencieux
    if (!SON.c) {
      const c = SON.c = new A(), k = c.createDynamicsCompressor(); SON.g = c.createGain(); SON.g.gain.value = 0.95; SON.g.connect(k); k.connect(c.destination);
      const b = SON.nb = c.createBuffer(1, c.sampleRate, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (SON.c.state !== 'running') SON.c.resume();
  } catch (e) { SON.c = null; }
}
function sonNote(f, at, d, v, type, to) {
  const c = SON.c, t = c.currentTime + (at || 0), o = c.createOscillator(), g = c.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.2, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(SON.g); o.start(t); o.stop(t + d + 0.03);
}
function sonHiss(at, d, v, type, f, q) {
  const c = SON.c, t = c.currentTime + (at || 0), s = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain(); s.buffer = SON.nb; s.loop = true; l.type = type || 'highpass'; l.frequency.value = f || 3000; l.Q.value = q || 0.7;
  g.gain.setValueAtTime(v || 0.1, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(l); l.connect(g); g.connect(SON.g); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.03);
}
// un fond continu : grill qui grésille, frites qui coulent (volume 0 = silence)
function sonBed(v, f) {
  if (!SON.c || !SON.on) return; try {
    if (!SON.bed) { if (!v) return; const c = SON.c, s = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain(); s.buffer = SON.nb; s.loop = true; l.type = 'bandpass'; l.Q.value = 0.6; g.gain.value = 0.0001; s.connect(l); l.connect(g); g.connect(SON.g); s.start(); SON.bed = {s, l, g}; }
    if (f) SON.bed.l.frequency.value = f; SON.bed.g.gain.setTargetAtTime(v || 0.0001, SON.c.currentTime, 0.06);
  } catch (e) {}
}
function sonStop() { const b = SON.bed; SON.bed = null; if (b) try { b.g.gain.setTargetAtTime(0.0001, SON.c.currentTime, 0.04); b.s.stop(SON.c.currentTime + 0.3); } catch (e) {} }
const SONS = {
  ok: () => { sonNote(660, 0, 0.1, 0.16, 'triangle'); sonNote(880, 0.06, 0.13, 0.15, 'triangle'); },
  top: () => { sonNote(784, 0, 0.1, 0.17, 'triangle'); sonNote(988, 0.06, 0.1, 0.17, 'triangle'); sonNote(1319, 0.12, 0.2, 0.16, 'triangle'); },
  bad: () => { sonNote(196, 0, 0.2, 0.2, 'sawtooth', 110); },
  cnt: () => sonNote(440, 0, 0.13, 0.2, 'square'),
  go: () => { sonNote(880, 0, 0.3, 0.2, 'square'); },
  sizz: () => { sonHiss(0, 0.6, 0.13, 'highpass', 4200); sonHiss(0, 0.12, 0.12, 'lowpass', 500); },
  flip: () => { sonNote(320, 0, 0.09, 0.14, 'triangle', 720); sonHiss(0.06, 0.4, 0.1, 'highpass', 4600); },
  bell: () => { for (const t of [0, 0.16, 0.32]) { sonNote(1568, t, 0.14, 0.14, 'square'); } },
  plop: n => { const f = 330 * Math.pow(1.122, n); sonNote(f, 0, 0.09, 0.2, 'sine', f * 1.5); },
  bip: () => sonNote(1244, 0, 0.06, 0.1, 'square'),
  cash: () => { sonHiss(0, 0.07, 0.16, 'highpass', 2500); sonNote(1568, 0.05, 0.32, 0.13, 'triangle'); sonNote(2093, 0.12, 0.4, 0.13, 'triangle'); },
  radio: () => { sonHiss(0, 0.28, 0.13, 'bandpass', 1700, 2.5); sonNote(740, 0.3, 0.08, 0.08, 'square'); },
  wipe: () => { sonHiss(0, 0.16, 0.12, 'bandpass', 2400, 1.2); },
  slip: () => { sonNote(900, 0, 0.32, 0.16, 'sawtooth', 160); sonHiss(0.28, 0.2, 0.18, 'lowpass', 700); },
  horn: () => { sonNote(349, 0, 0.32, 0.12, 'sawtooth'); sonNote(440, 0, 0.32, 0.12, 'sawtooth'); },
  alarm: () => { for (const t of [0, 0.22]) sonNote(988, t, 0.18, 0.12, 'square', 740); },
  tap: () => { sonNote(220, 0, 0.05, 0.16, 'square'); },
  win: () => { [523, 659, 784, 1047].forEach((f, i) => sonNote(f, i * 0.1, i === 3 ? 0.5 : 0.16, 0.18, 'triangle')); },
  rec: () => { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => sonNote(f, i * 0.09, i === 5 ? 0.7 : 0.16, 0.18, 'triangle')); },
  coup: () => { sonNote(88, 0, 0.42, 0.34, 'sine', 42); sonHiss(0, 0.16, 0.2, 'lowpass', 420); },
  coeur: () => { for (const t of [0, 0.9, 1.8]) sonNote(880, t, 0.1, 0.09, 'sine'); },
  porte: () => { sonNote(1760, 0, 0.35, 0.1, 'triangle'); sonNote(1397, 0.14, 0.5, 0.1, 'triangle'); },
  verre: () => { sonHiss(0, 0.22, 0.2, 'highpass', 5200); for (const [f, t] of [[2400, 0], [3100, 0.05], [2750, 0.11]]) sonNote(f, t, 0.12, 0.08, 'triangle'); },
  foule: () => { sonHiss(0, 1.5, 0.12, 'bandpass', 1100, 0.6); sonHiss(0.1, 1.2, 0.08, 'bandpass', 2100, 0.9); },
  pluie: () => { sonHiss(0, 1.8, 0.06, 'highpass', 2600); },
  tel: () => { for (const t of [0, 0.12, 0.5, 0.62]) sonNote(1046, t, 0.09, 0.1, 'square'); },
  elise: () => { [[1319, 0], [1245, 0.17], [1319, 0.34], [1245, 0.51], [1319, 0.68], [988, 0.85], [1175, 1.02], [1047, 1.19], [880, 1.36]].forEach(([f, t]) => sonNote(f * 1.012, t, 0.2, 0.09, 'square')); },
  marteau: () => { for (const t of [0, 0.34]) { sonNote(210, t, 0.12, 0.26, 'square', 120); sonHiss(t, 0.07, 0.16, 'lowpass', 900); } },
  lose: () => { [392, 370, 349, 311].forEach((f, i) => sonNote(f, i * 0.2, i === 3 ? 0.7 : 0.2, 0.16, 'sawtooth')); }
};
function sfx(k, x) { if (!SON.on || !SON.c || SON.c.state !== 'running') return; try { SONS[k](x || 0); } catch (e) {} }
function sonSet(v) { SON.on = v; try { localStorage.setItem('empire-fastfood-son', v ? '1' : '0'); } catch (e) {} if (v) { sonGo(); setTimeout(() => sfx('ok'), 120); } else sonStop(); }
