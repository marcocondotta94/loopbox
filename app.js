{
'use strict';
const CFG = Object.assign({ titolo: 'LoopBox', dedica: '' }, window.CONFIG || {});
const AMICI = (window.AMICI || []).map(a => ({ ...a, vocali: (a.vocali && a.vocali.length) ? a.vocali : [{ titolo: 'Vocale', file: null }] }));
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const STEPS = 16;
const NOTE = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
const SCALE = {
  minpent: { n: 'Penta minore', s: [0, 3, 5, 7, 10] },
  min: { n: 'Minore', s: [0, 2, 3, 5, 7, 8, 10] },
  maj: { n: 'Maggiore', s: [0, 2, 4, 5, 7, 9, 11] },
  blues: { n: 'Blues', s: [0, 3, 5, 6, 7, 10] },
};
const INST = { bass: { n: 'Basso', base: 36 }, pluck: { n: 'Pluck', base: 60 }, lead: { n: 'Lead', base: 60 }, pad: { n: 'Pad', base: 48 } };
const TRACKS = [
  { id: 'kick', n: 'Cassa', c: '#ff6a2b' }, { id: 'snare', n: 'Rullante', c: '#ffb547' },
  { id: 'clap', n: 'Clap', c: '#ffd23f' }, { id: 'hat', n: 'Hat', c: '#7de2c3' },
  { id: 'ohat', n: 'Hat aperto', c: '#4fc3d9' }, { id: 'perc', n: 'Tom', c: '#b9a6ff' },
  { id: 'v1', n: 'Voce 1', c: '#ff8fb1', vox: 1 }, { id: 'v2', n: 'Voce 2', c: '#ff5c8a', vox: 1 },
];
const FCOL = ['#ff6a2b', '#7de2c3', '#ffd23f', '#ff8fb1', '#b9a6ff', '#4fc3d9', '#ffb547', '#9be15d'];
const P = s => [...s].map(c => c === 'x' ? 1 : 0);
const PRESETS = {
  house: { n: 'House', bpm: 124, swing: 8, t: { kick: 'x...x...x...x...', clap: '....x.......x...', hat: '..x...x...x...x.', ohat: '......x.......x.', perc: '...........x....' },
    mel: { inst: 'bass', root: 9, scale: 'minpent', notes: [[0, 5], [3, 5], [6, 5], [8, 3], [10, 4], [11, 5], [14, 7]] } },
  techno: { n: 'Techno', bpm: 132, swing: 0, t: { kick: 'x...x...x...x...', clap: '....x.......x...', hat: '..x...x...x...x.', ohat: '..x.......x.....', perc: 'x..x..x...x..x..' },
    mel: { inst: 'bass', root: 4, scale: 'min', notes: [[2, 0], [3, 0], [6, 0], [7, 7], [10, 0], [11, 0], [14, 3], [15, 0]] } },
  hiphop: { n: 'Hip hop', bpm: 90, swing: 35, t: { kick: 'x......x..x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.xx', v1: '..............x.' },
    mel: { inst: 'pluck', root: 2, scale: 'minpent', notes: [[0, 4], [3, 3], [6, 2], [8, 4], [10, 5], [12, 3]] } },
  regg: { n: 'Reggaeton', bpm: 96, swing: 0, t: { kick: 'x...x...x...x...', snare: '...x..x....x..x.', hat: 'x.x.x.x.x.x.x.x.', perc: '..............x.' },
    mel: { inst: 'lead', root: 7, scale: 'min', notes: [[0, 4], [3, 4], [6, 5], [8, 4], [11, 2], [14, 3]] } },
  amici: { n: 'Remix degli amici', bpm: 118, swing: 12, t: { kick: 'x...x...x...x...', clap: '....x.......x...', hat: '..x...x...x...x.', v1: 'x.......x.......', v2: '......x.......x.' },
    mel: { inst: 'bass', root: 0, scale: 'blues', notes: [[0, 5], [2, 5], [4, 7], [8, 5], [10, 6], [12, 3]] } },
  vuoto: { n: 'Pattern vuoto', bpm: 120, swing: 0, t: {}, mel: null },
};

/* ---------------- state ---------------- */
const KEY = 'loopbox-v1';
function applyPreset(s, k) {
  const p = PRESETS[k];
  s.bpm = p.bpm; s.swing = p.swing || 0;
  for (const t of TRACKS) s.tracks[t.id] = P(p.t[t.id] || '................');
  s.mel.grid = Array.from({ length: 8 }, () => Array(STEPS).fill(0));
  if (p.mel) {
    Object.assign(s.mel, { inst: p.mel.inst, root: p.mel.root, scale: p.mel.scale });
    for (const [st, d] of p.mel.notes) s.mel.grid[d][st] = 1;
  }
}
function defState() {
  const s = { bpm: 120, swing: 0, tracks: {}, mute: {}, vox: { v1: '0:0', v2: AMICI.length > 1 ? '1:0' : '0:0' },
    mel: { inst: 'bass', root: 9, scale: 'minpent', grid: [] }, sel: 'kick', tab: 'beat', page: 0,
    loopBars: 2, lat: null, padInst: 'pluck', metro: false, tune: false, tuneAmt: 100 };
  applyPreset(s, 'house');
  return s;
}
let S = defState();
try {
  const saved = window.claude?.hot?.data?.S || JSON.parse(localStorage.getItem(KEY) || 'null');
  if (saved && saved.tracks && saved.mel) S = Object.assign(S, saved);
} catch (e) { /* no storage */ }
for (const t of TRACKS) if (!Array.isArray(S.tracks[t.id])) S.tracks[t.id] = Array(STEPS).fill(0);
let saveT;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }, 300);
}
window.claude?.hot?.snapshot?.(() => ({ S }));

/* ---------------- audio engine ---------------- */
let ctx, out, filt, drumBus, synthBus, voxBus, loopBus, dSend, delay, noiseBuf;
const CLIPS = {};
const live = new Set();

function initAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  ctx = new AC({ latencyHint: 'interactive' });
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -12; comp.ratio.value = 4; comp.attack.value = 0.003; comp.release.value = 0.2;
  out = ctx.createGain(); out.gain.value = 0.95;
  filt = ctx.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 20000; filt.Q.value = 0.7;
  filt.connect(comp).connect(out).connect(ctx.destination);
  const bus = v => { const g = ctx.createGain(); g.gain.value = v; g.base = v; g.connect(filt); return g; };
  drumBus = bus(0.9); synthBus = bus(0.55); voxBus = bus(0.9); loopBus = bus(1);
  delay = ctx.createDelay(2);
  const fb = ctx.createGain(); fb.gain.value = 0.35;
  const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2800;
  dSend = ctx.createGain(); dSend.gain.value = 1;
  const wet = bus(0.35);
  dSend.connect(delay); delay.connect(dlp).connect(fb).connect(delay); dlp.connect(wet);
  setDelay();
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const nd = noiseBuf.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  // iOS unlock
  const b = ctx.createBufferSource(); b.buffer = ctx.createBuffer(1, 1, 22050); b.connect(ctx.destination); b.start(0);
  ctx.resume();
}
const stepDur = () => 60 / S.bpm / 4;
function setDelay() { if (delay) delay.delayTime.setTargetAtTime(Math.min(1.9, stepDur() * 3), ctx.currentTime, 0.05); }
const hz = m => 440 * 2 ** ((m - 69) / 12);
function track(n, t) { live.add(n); n.onended = () => live.delete(n); }

function noise(t, dur, type, f, q, v, dest = drumBus) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf;
  const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(fl).connect(g).connect(dest);
  s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.02);
  return g;
}
function tone(t, type, f0, f1, fdur, dur, v, dest = drumBus) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + fdur);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(dest); o.start(t); o.stop(t + dur + 0.02);
}
const DRUM = {
  kick(t) { tone(t, 'sine', 170, 44, 0.11, 0.5, 1.1); tone(t, 'triangle', 900, 120, 0.02, 0.03, 0.35); },
  snare(t) { noise(t, 0.2, 'highpass', 1400, 0.7, 0.55); tone(t, 'triangle', 220, 160, 0.08, 0.13, 0.45); },
  clap(t) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 1150; fl.Q.value = 1.2;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.001, t);
    for (let k = 0; k < 3; k++) { const a = t + k * 0.011; g.gain.setValueAtTime(0.9, a); g.gain.exponentialRampToValueAtTime(0.08, a + 0.009); }
    g.gain.setValueAtTime(0.75, t + 0.034); g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    s.connect(fl).connect(g).connect(drumBus); s.start(t, Math.random()); s.stop(t + 0.3);
  },
  hat(t) { noise(t, 0.045, 'highpass', 7500, 0.8, 0.38); },
  ohat(t) { noise(t, 0.32, 'highpass', 7000, 0.8, 0.28); },
  perc(t) { tone(t, 'sine', 260, 120, 0.18, 0.32, 0.8); },
};
function synth(t, midi, inst, dur) {
  const f = hz(midi), g = ctx.createGain(), lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  const oscs = [];
  const mk = (type, fr, det = 0) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = fr; o.detune.value = det; o.connect(lp); oscs.push(o); };
  let end;
  if (inst === 'bass') {
    mk('sawtooth', f); mk('square', f / 2);
    lp.Q.value = 7; lp.frequency.setValueAtTime(2400, t); lp.frequency.exponentialRampToValueAtTime(260, t + 0.18);
    end = t + Math.max(dur, 0.12);
    g.gain.setValueAtTime(0.001, t); g.gain.exponentialRampToValueAtTime(0.7, t + 0.005);
    g.gain.setValueAtTime(0.6, end - 0.03); g.gain.exponentialRampToValueAtTime(0.001, end + 0.06);
  } else if (inst === 'pluck') {
    mk('triangle', f); mk('square', f, 7);
    lp.Q.value = 3; lp.frequency.setValueAtTime(6000, t); lp.frequency.exponentialRampToValueAtTime(500, t + 0.25);
    end = t + 0.4;
    g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, end);
  } else if (inst === 'lead') {
    mk('sawtooth', f, -9); mk('sawtooth', f, 9);
    lp.Q.value = 2; lp.frequency.value = 3200;
    end = t + Math.max(dur, 0.15);
    g.gain.setValueAtTime(0.001, t); g.gain.exponentialRampToValueAtTime(0.32, t + 0.01);
    g.gain.setValueAtTime(0.28, end - 0.02); g.gain.exponentialRampToValueAtTime(0.001, end + 0.12);
  } else {
    mk('sawtooth', f, -12); mk('sawtooth', f, 12); mk('sawtooth', f * 1.5, 4);
    lp.Q.value = 1; lp.frequency.setValueAtTime(600, t); lp.frequency.linearRampToValueAtTime(2200, t + 0.3);
    end = t + Math.max(dur, 0.6);
    g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.22, t + 0.08);
    g.gain.setValueAtTime(0.22, end); g.gain.exponentialRampToValueAtTime(0.001, end + 0.5);
  }
  lp.connect(g); g.connect(synthBus);
  if (inst !== 'bass') { const s = ctx.createGain(); s.gain.value = 0.4; g.connect(s).connect(dSend); }
  for (const o of oscs) { o.start(t); o.stop(end + 0.6); }
}
function playClip(key, t, v = 1) {
  const c = CLIPS[key]; if (!c) return 0;
  const buf = (S.tune && c.tuned) || c.buf;
  const s = ctx.createBufferSource(); s.buffer = buf;
  const g = ctx.createGain(); g.gain.value = v;
  s.connect(g).connect(voxBus);
  const ds = ctx.createGain(); ds.gain.value = 0.15; g.connect(ds).connect(dSend);
  s.start(t); track(s); playClip.src = s;
  return buf.duration;
}
function click(t, hi) { tone(t, 'square', hi ? 1800 : 1200, hi ? 1800 : 1200, 0.01, 0.04, 0.25, synthBus); }
function trigger(id, t) {
  const tr = TRACKS.find(x => x.id === id);
  if (tr.vox) return playClip(S.vox[id], t, 0.9);
  DRUM[id](t);
}

/* ---------------- placeholder voices + clip loading ---------------- */
function rng(seed) { let x = (seed * 9973 + 7) % 2147483647 || 1; return () => (x = x * 16807 % 2147483647) / 2147483647; }
function render(oc) {
  return new Promise((res, rej) => { oc.oncomplete = e => res(e.renderedBuffer); const p = oc.startRendering(); if (p && p.then) p.then(res, rej); });
}
async function gibberish(seed) {
  const r = rng(seed), sr = ctx.sampleRate, n = 3 + Math.floor(r() * 4), syl = 0.1 + r() * 0.04;
  const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const oc = new OC(1, Math.ceil(sr * (n * syl + 0.2)), sr);
  const base = 150 + r() * 300;
  for (let k = 0; k < n; k++) {
    const t = k * syl, o = oc.createOscillator(), bp = oc.createBiquadFilter(), g = oc.createGain();
    const f0 = base * (0.8 + r() * 0.6);
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f0 * (0.85 + r() * 0.4), t + syl);
    bp.type = 'bandpass'; bp.frequency.value = 500 + r() * 1600; bp.Q.value = 2.5;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.015); g.gain.linearRampToValueAtTime(0, t + syl * 0.92);
    o.connect(bp).connect(g).connect(oc.destination); o.start(t); o.stop(t + syl);
  }
  return tidy(await render(oc));
}
function tidy(b) {
  let peak = 0;
  for (let c = 0; c < b.numberOfChannels; c++) for (const v of b.getChannelData(c)) { const a = Math.abs(v); if (a > peak) peak = a; }
  if (!peak) return b;
  const ch = b.getChannelData(0), thr = peak * 0.04, pad = Math.floor(b.sampleRate * 0.004);
  let st = 0, en = ch.length - 1;
  while (st < en && Math.abs(ch[st]) < thr) st++;
  while (en > st && Math.abs(ch[en]) < thr) en--;
  st = Math.max(0, st - pad); en = Math.min(ch.length, en + pad * 10);
  const n = Math.max(1, en - st), nb = ctx.createBuffer(b.numberOfChannels, n, b.sampleRate);
  // volume: si porta il volume medio della voce (finestre di 50 ms con suono) a -12 dB, non il picco,
  // così tutti i vocali suonano forti uguali sopra la base; al massimo +12 dB oltre la normalizzazione sul picco
  const fr = Math.floor(b.sampleRate * 0.05), rms = [];
  for (let i = st; i + fr <= en; i += fr) { let q = 0; for (let j = i; j < i + fr; j++) q += ch[j] * ch[j]; rms.push(Math.sqrt(q / fr)); }
  const top = Math.max(...rms, 0), act = rms.filter(r => r > top * 0.1);
  const level = act.length ? Math.sqrt(act.reduce((x, r) => x + r * r, 0) / act.length) : peak;
  const k = Math.min(0.25 / level, 4 * 0.9 / peak);
  // limitatore: guadagno che scende in anticipo (5 ms) prima dei picchi e risale piano (80 ms), tetto 0.95
  const lim = new Float32Array(n), la = Math.floor(b.sampleRate * 0.005), rel = 1 / (b.sampleRate * 0.08);
  for (let i = 0; i < n; i++) {
    let a = 0; for (let c = 0; c < b.numberOfChannels; c++) a = Math.max(a, Math.abs(b.getChannelData(c)[st + i]));
    lim[i] = Math.min(1, 0.95 / (a * k || 1e-9));
  }
  for (let i = n - 2; i >= 0; i--) lim[i] = Math.min(lim[i], lim[i + 1] + 1 / la);
  for (let i = 1; i < n; i++) lim[i] = Math.min(lim[i], lim[i - 1] + rel);
  for (let c = 0; c < b.numberOfChannels; c++) {
    const src = b.getChannelData(c), dst = nb.getChannelData(c);
    for (let i = 0; i < n; i++) dst[i] = src[st + i] * k * lim[i];
  }
  return nb;
}
const decode = ab => new Promise((res, rej) => { const p = ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
async function loadClips(onProg) {
  const all = [];
  AMICI.forEach((a, i) => a.vocali.forEach((v, j) => all.push([i, j, v])));
  let done = 0;
  await Promise.all(all.map(async ([i, j, v]) => {
    let buf;
    if (v.file) { try { buf = tidy(await decode(await (await fetch(v.file, { cache: 'no-cache' })).arrayBuffer())); } catch (e) { console.warn('vocale non caricato', v.file, e); } }
    if (!buf) buf = await gibberish(i * 13 + j * 5 + 1);
    CLIPS[`${i}:${j}`] = { buf, a: i, j };
    onProg(++done, all.length);
  }));
}

/* ---------------- autotune ---------------- */
// Pitch detection (YIN on a 4x downsampled copy) + TD-PSOLA pitch shift,
// snapping each frame to the nearest note of the key/scale chosen in Melodia.
function detectF0(x, sr, hop) {
  const D = 4, ds = new Float32Array(Math.floor(x.length / D));
  for (let i = 0; i < ds.length; i++) { let a = 0; for (let k = 0; k < D; k++) a += x[i * D + k]; ds[i] = a / D; }
  const dsr = sr / D, W = Math.round(dsr * 0.032), minL = Math.floor(dsr / 900), maxL = Math.ceil(dsr / 70);
  const nF = Math.ceil(x.length / hop), f0 = new Float32Array(nF), d = new Float32Array(maxL + 1);
  let peak = 0; for (const v of x) peak = Math.max(peak, Math.abs(v));
  for (let f = 0; f < nF; f++) {
    const st = Math.floor(f * hop / D) - (W >> 1);
    if (st < 0 || st + W + maxL >= ds.length) continue;
    let en = 0; for (let i = 0; i < W; i++) en += ds[st + i] * ds[st + i];
    if (Math.sqrt(en / W) < peak * 0.04) continue;          // silence / breath
    let run = 0; d[0] = 1;
    for (let l = 1; l <= maxL; l++) {
      let a = 0; for (let i = 0; i < W; i++) { const v = ds[st + i] - ds[st + i + l]; a += v * v; }
      run += a; d[l] = run ? a * l / run : 1;
    }
    let best = -1;
    for (let l = minL; l < maxL; l++) if (d[l] < 0.2 && d[l] <= d[l + 1]) { best = l; break; }
    if (best < 0) continue;
    const a = d[best - 1], b = d[best], c = d[best + 1], den = a - 2 * b + c;
    const lag = best + (den ? (a - c) / (2 * den) : 0);
    f0[f] = dsr / lag;
  }
  // median of 5 to kill octave glitches
  const out = new Float32Array(nF);
  for (let f = 0; f < nF; f++) {
    if (!f0[f]) continue;
    const w = []; for (let k = -2; k <= 2; k++) if (f0[f + k]) w.push(f0[f + k]);
    w.sort((p, q) => p - q); out[f] = w[w.length >> 1];
  }
  return out;
}
function snapRatio(f, amt) {
  const m = 69 + 12 * Math.log2(f / 440), sc = SCALE[S.mel.scale].s, root = S.mel.root;
  let best = m, dist = 99;
  for (let o = -1; o <= 10; o++) for (const iv of sc) {
    const n = root + iv + 12 * o, dd = Math.abs(n - m);
    if (dd < dist) { dist = dd; best = n; }
  }
  return 2 ** ((best - m) * amt / 12);
}
function autotune(buf, amt) {
  const sr = buf.sampleRate, n = buf.length, x = new Float32Array(n);
  for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let i = 0; i < n; i++) x[i] += d[i] / buf.numberOfChannels; }
  const hop = 256, f0 = detectF0(x, sr, hop);
  const fr = i => f0[Math.min(f0.length - 1, Math.max(0, Math.floor(i / hop)))];
  const per = i => { const f = fr(i); return f ? sr / f : sr * 0.008; };
  const marks = []; for (let t = 0; t < n; t += per(t)) marks.push(Math.round(t));
  const y = new Float32Array(n), ws = new Float32Array(n);
  let ts = 0, k = 0;
  while (ts < n) {
    while (k + 1 < marks.length && marks[k + 1] <= ts) k++;
    const ta = (k + 1 < marks.length && marks[k + 1] - ts < ts - marks[k]) ? marks[k + 1] : marks[k];
    const f = fr(ta), T = Math.round(per(ta)), r = f ? snapRatio(f, amt) : 1, c = Math.round(ts);
    for (let i = -T; i < T; i++) {
      const a = ta + i, o = c + i; if (a < 0 || a >= n || o < 0 || o >= n) continue;
      const w = 0.5 - 0.5 * Math.cos(Math.PI * (i + T) / T);
      y[o] += x[a] * w; ws[o] += w;
    }
    ts += T / r;
  }
  for (let i = 0; i < n; i++) y[i] = ws[i] > 0.3 ? y[i] / ws[i] : y[i] / 0.3;
  const nb = ctx.createBuffer(1, n, sr); nb.getChannelData(0).set(y);
  return tidy(nb);
}
if (/[?&]debug\b/.test(location.search)) window.__lb = { autotune, detectF0, S, get ctx() { return ctx; } };
let tuneSig = '', tuneJob = 0;
async function retune() {
  if (!ctx || !S.tune) return;
  const sig = [S.mel.root, S.mel.scale, S.tuneAmt].join();
  if (sig === tuneSig) return;
  tuneSig = sig; const job = ++tuneJob, keys = Object.keys(CLIPS);
  for (const c of keys.map(k => CLIPS[k])) c.tuned = null;
  let done = 0;
  for (const k of keys) {
    await new Promise(r => setTimeout(r, 0));
    if (job !== tuneJob) return;
    CLIPS[k].tuned = autotune(CLIPS[k].buf, S.tuneAmt / 100);
    $('tuneInfo').textContent = `Intono i vocali… ${++done}/${keys.length}`;
  }
  tuneInfoUI();
}
function tuneInfoUI() {
  $('tuneBtn').classList.toggle('on', S.tune);
  $('tuneBtn').setAttribute('aria-pressed', S.tune);
  $('tuneInfo').textContent = S.tune ? `Intonati su ${NOTE[S.mel.root]} ${SCALE[S.mel.scale].n} (si cambia in Melodia)` : 'Spento: vocali originali';
}

/* ---------------- sequencer ---------------- */
let playing = false, nextT = 0, step = 0, bar = 0, timer = 0;
let curStep = -1, curT = 0;
const uiQ = [];
function start(countIn = false) {
  if (playing) return;
  playing = true; step = 0; bar = countIn ? -1 : 0; nextT = ctx.currentTime + 0.08;
  timer = setInterval(sched, 25); sched();
  document.body.classList.add('playing');
}
function stop() {
  playing = false; clearInterval(timer); uiQ.length = 0;
  for (const n of live) { try { n.stop(); } catch (e) { } }
  live.clear();
  if (L.state !== 'idle' && L.state !== 'calib') { L.state = 'idle'; recUI(); status('Registrazione annullata.'); }
  curStep = -1; showStep(-1);
  document.body.classList.remove('playing');
}
function sched() {
  while (nextT < ctx.currentTime + 0.12) {
    const sw = step % 2 ? S.swing / 100 * stepDur() * 0.66 : 0;
    playStep(step, nextT + sw);
    uiQ.push([step, nextT + sw]);
    nextT += stepDur();
    if (++step === STEPS) { step = 0; bar++; }
  }
}
function playStep(s, t) {
  if (bar < 0) { if (s % 4 === 0) click(t, s === 0); return; }
  if (S.metro && s % 4 === 0) click(t, s === 0);
  for (const tr of TRACKS) if (S.tracks[tr.id][s] && !S.mute[tr.id]) trigger(tr.id, t);
  for (let d = 0; d < 8; d++) if (S.mel.grid[d][s]) {
    let len = 1; while (s + len < STEPS && S.mel.grid[d][s + len] && S.mel.inst !== 'pluck') len++;
    if (s > 0 && S.mel.grid[d][s - 1] && S.mel.inst !== 'pluck') continue;   // tied note: already playing
    synth(t, noteOf(d), S.mel.inst, len * stepDur() * 0.92);
  }
  if (s === 0) loopBar(t);
}
function noteOf(d, inst = S.mel.inst) {
  const sc = SCALE[S.mel.scale].s;
  return INST[inst].base + S.mel.root + sc[d % sc.length] + 12 * Math.floor(d / sc.length);
}
function nextStepTime() {  // time of the next 16th from now, for quantised live triggers
  if (!playing || curStep < 0) return ctx.currentTime;
  const sd = stepDur(); let t = curT;
  while (t < ctx.currentTime + 0.01) t += sd;
  return t;
}

/* ---------------- looper ---------------- */
const L = { state: 'idle', layers: [], stream: null, proc: null, chunks: [], recStart: 0, recEnd: 0, phase: 0, id: 0 };
const barDur = () => stepDur() * STEPS;
function loopBar(t) {
  const n = S.loopBars;
  for (const ly of L.layers) {
    if (ly.mute || (((bar - ly.phase) % n) + n) % n) continue;
    startLayer(ly, t, 0);
  }
  if (L.state === 'armed') {
    L.state = 'rec'; L.recStart = t; L.recEnd = t + n * barDur(); L.phase = bar % n;
    setTimeout(recUI, Math.max(0, (t - ctx.currentTime) * 1000));
  }
}
function startLayer(ly, t, off) {
  const s = ctx.createBufferSource(); s.buffer = ly.buf; s.playbackRate.value = S.bpm / ly.bpm;
  s.connect(ly.g); s.start(t, off); track(s); ly.src = s;
}
async function openMic() {
  if (L.stream) return true;
  try {
    L.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  } catch (e) {
    status('Microfono non disponibile. Apri l\'app dal link del QR e consenti il microfono.');
    return false;
  }
  const src = ctx.createMediaStreamSource(L.stream);
  const bs = 2048, proc = ctx.createScriptProcessor(bs, 1, 1), mute = ctx.createGain(); mute.gain.value = 0;
  proc.onaudioprocess = e => {
    if (L.state === 'idle') return;
    const t = (e.playbackTime || ctx.currentTime) - 2 * bs / ctx.sampleRate;
    L.chunks.push([t, new Float32Array(e.inputBuffer.getChannelData(0))]);
    if (L.state === 'armed') { while (L.chunks.length > 60) L.chunks.shift(); }
  };
  src.connect(proc); proc.connect(mute).connect(ctx.destination);
  L.proc = proc;
  return true;
}
function extract(from, dur) {  // samples starting at ctx time `from`
  const sr = ctx.sampleRate, n = Math.round(dur * sr), outA = new Float32Array(n);
  for (const [t, d] of L.chunks) {
    const off = Math.round((t - from) * sr);
    for (let i = 0; i < d.length; i++) { const k = off + i; if (k >= 0 && k < n) outA[k] = d[i]; }
  }
  return outA;
}
async function recPress() {
  if (L.state === 'calib') return;
  if (L.state === 'armed' || L.state === 'rec') { L.state = 'idle'; L.chunks = []; recUI(); status('Registrazione annullata.'); return; }
  if (!(await openMic())) return;
  L.chunks = []; L.state = 'armed';
  if (!playing) { start(true); status('Conteggio… 1, 2, 3, 4'); }
  else status('Parto alla prossima battuta…');
  recUI();
}
function recTick() {
  if (L.state !== 'rec') return;
  const p = (ctx.currentTime - L.recStart) / (L.recEnd - L.recStart);
  $('recProg').style.width = Math.max(0, Math.min(1, p)) * 100 + '%';
  if (p > 0 && p < 1) status('Registro… suona!');
  const lat = S.lat / 1000;
  if (ctx.currentTime < L.recEnd + lat + 0.12) return;
  const dur = L.recEnd - L.recStart, data = extract(L.recStart + lat, dur);
  let peak = 0; for (const v of data) peak = Math.max(peak, Math.abs(v));
  const fade = Math.min(256, data.length / 4);
  for (let i = 0; i < fade; i++) { data[i] *= i / fade; data[data.length - 1 - i] *= i / fade; }
  if (peak > 0.001) { const k = Math.min(8, 0.8 / peak); for (let i = 0; i < data.length; i++) data[i] *= k; }
  const buf = ctx.createBuffer(1, data.length, ctx.sampleRate); buf.getChannelData(0).set(data);
  const g = ctx.createGain(); g.gain.value = 0.9; g.connect(loopBus);
  const ly = { id: ++L.id, buf, g, bpm: S.bpm, phase: L.phase, mute: false, vol: 90 };
  L.layers.push(ly);
  // the new cycle already began at recEnd: join it mid-way
  const now = ctx.currentTime + 0.03;
  if (playing) startLayer(ly, now, (now - L.recEnd) * (S.bpm / ly.bpm));
  L.state = 'idle'; L.chunks = [];
  recUI(); renderLayers();
  status(peak < 0.01 ? 'Loop registrato, ma il microfono ha sentito pochissimo.' : `Livello ${L.layers.length} registrato. Premi REC per sovrapporne un altro.`);
}
function recUI() {
  const b = $('recBtn');
  b.className = 'recbtn ' + (L.state === 'armed' ? 'armed' : L.state === 'rec' ? 'rec' : '');
  $('recTxt').textContent = L.state === 'armed' ? 'PRONTO…' : L.state === 'rec' ? 'REC' : L.state === 'calib' ? 'CALIBRO…' : 'REC';
  if (L.state !== 'rec') $('recProg').style.width = '0';
  renderLoopBars();
}
function renderLayers() {
  $('layers').innerHTML = L.layers.map((ly, i) => `<li class="${ly.mute ? 'muted' : ''}" data-id="${ly.id}">
    <b>Livello ${i + 1}</b><input type="range" min="0" max="120" value="${ly.vol}" data-act="vol" aria-label="Volume livello ${i + 1}">
    <button class="chip ${ly.mute ? 'on' : ''}" data-act="mute">Muto</button><button class="chip" data-act="del" aria-label="Elimina">✕</button></li>`).join('');
}
function renderLoopBars() {
  for (const b of $('loopBars').children) { b.classList.toggle('on', +b.dataset.b === S.loopBars); b.disabled = L.layers.length > 0 || L.state !== 'idle'; }
}
async function calibrate() {
  if (L.state !== 'idle') return;
  if (playing) stop();
  if (!(await openMic())) return;
  L.state = 'calib'; L.chunks = []; recUI(); status('Calibro: stai in silenzio, 4 click in arrivo…');
  const t0 = ctx.currentTime + 0.4, gap = 0.45, times = [];
  for (let k = 0; k < 4; k++) { const t = t0 + k * gap; times.push(t); tone(t, 'square', 1500, 1500, 0.01, 0.03, 0.9, out); }
  await new Promise(r => setTimeout(r, (0.4 + 4 * gap + 0.7) * 1000));
  const res = [];
  for (const t of times) {
    const d = extract(t - 0.02, gap - 0.04);
    let base = 0; for (let i = 0; i < 0.015 * ctx.sampleRate; i++) base = Math.max(base, Math.abs(d[i]));
    let peak = 0; for (const v of d) peak = Math.max(peak, Math.abs(v));
    if (peak < 0.02 || peak < base * 4) continue;
    const thr = Math.max(base * 3, peak * 0.3);
    const i = d.findIndex(v => Math.abs(v) > thr);
    if (i >= 0) res.push(i / ctx.sampleRate - 0.02);
  }
  L.state = 'idle'; L.chunks = []; recUI();
  if (res.length < 2) { status('Non ho sentito i click: alza il volume e riprova (senza cuffie).'); return; }
  res.sort((a, b) => a - b);
  S.lat = Math.round(Math.max(0, Math.min(0.5, res[res.length >> 1])) * 1000);
  $('lat').value = S.lat; latUI(); save();
  status(`Fatto! Ritardo misurato: ${S.lat} ms.`);
}
function latUI() { $('latOut').textContent = S.lat + ' ms'; }
function status(t) { $('loopStatus').textContent = t; }

/* ---------------- UI ---------------- */
function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 1600); }
$('leds').innerHTML = '<i></i>'.repeat(STEPS);
function showStep(s) {
  [...$('leds').children].forEach((e, i) => e.classList.toggle('now', i === s));
  for (const e of document.querySelectorAll('.st.now,.mc.now')) e.classList.remove('now');
  if (s < 0) { for (const b of document.querySelectorAll('.pages button')) b.classList.remove('live'); return; }
  for (const e of document.querySelectorAll(`.st[data-s="${s}"],.mc[data-s="${s}"]`)) e.classList.add('now');
  [...document.querySelectorAll('.pages button')].forEach((b, i) => b.classList.toggle('live', i === (s >> 3)));
}
function frame() {
  if (ctx) {
    let ch = false;
    while (uiQ.length && uiQ[0][1] <= ctx.currentTime) { [curStep, curT] = uiQ.shift(); ch = true; }
    if (ch && playing) showStep(curStep);
    recTick();
  }
  requestAnimationFrame(frame);
}

function setTab(t) {
  S.tab = t; save();
  for (const s of document.querySelectorAll('.tab')) s.classList.toggle('on', s.id === 'tab-' + t);
  for (const b of $('nav').children) b.classList.toggle('on', b.dataset.tab === t);
  document.querySelector('main').scrollTop = 0;
}
$('nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setTab(b.dataset.tab); });

function bpmUI() { $('bpmOut').textContent = S.bpm; }
function setBpm(v) { S.bpm = Math.max(60, Math.min(180, Math.round(v))); bpmUI(); if (ctx) setDelay(); for (const ly of L.layers) if (ly.src) ly.src.playbackRate.value = S.bpm / ly.bpm; save(); }
let rep;
for (const [id, d] of [['bpmDown', -1], ['bpmUp', 1]]) {
  const b = $(id);
  b.addEventListener('pointerdown', () => { setBpm(S.bpm + d); let k = 0; rep = setInterval(() => setBpm(S.bpm + d * (++k > 8 ? 5 : 1)), 120); });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => clearInterval(rep));
}
let taps = [];
$('tap').addEventListener('click', () => {
  const n = performance.now(); taps = taps.filter(x => n - x < 2500); taps.push(n);
  if (taps.length > 1) { const iv = (taps[taps.length - 1] - taps[0]) / (taps.length - 1); setBpm(60000 / iv); }
});
$('play').addEventListener('click', () => { if (!ctx) return; ctx.resume(); playing ? stop() : start(false); });

$('filter').addEventListener('input', e => {
  if (!ctx) return;
  const v = +e.target.value, t = ctx.currentTime;
  if (v < -3) { filt.type = 'lowpass'; filt.frequency.setTargetAtTime(20000 * Math.pow(0.006, -v / 100), t, 0.02); filt.Q.setTargetAtTime(5, t, 0.02); }
  else if (v > 3) { filt.type = 'highpass'; filt.frequency.setTargetAtTime(20 * Math.pow(250, v / 100), t, 0.02); filt.Q.setTargetAtTime(5, t, 0.02); }
  else { filt.type = 'lowpass'; filt.frequency.setTargetAtTime(20000, t, 0.02); filt.Q.setTargetAtTime(0.7, t, 0.02); }
});
$('filter').addEventListener('dblclick', e => { e.target.value = 0; e.target.dispatchEvent(new Event('input')); });

/* beat tab */
$('preset').innerHTML += Object.entries(PRESETS).map(([k, p]) => `<option value="${k}">${p.n}</option>`).join('');
$('preset').addEventListener('change', e => {
  const k = e.target.value; if (!k) return;
  applyPreset(S, k); e.target.value = '';
  $('swing').value = S.swing; setBpm(S.bpm); renderBeat(); renderMel(); toast('Preset: ' + PRESETS[k].n);
});
$('swing').value = S.swing;
$('swing').addEventListener('input', e => { S.swing = +e.target.value; save(); });
const vocName = (a, j) => a.vocali.length > 1 ? `${a.nome} ${j + 1}` : a.nome;  // i titoli dei vocali non si mostrano: solo il numero
function clipLabel(k) { const c = k.split(':'), a = AMICI[c[0]]; return a ? vocName(a, +c[1]) : '—'; }
$('voxSel').innerHTML = AMICI.flatMap((a, i) => a.vocali.map((v, j) => `<option value="${i}:${j}">${esc(vocName(a, j))}</option>`)).join('');
function renderBeat() {
  $('tracks').innerHTML = TRACKS.map(t => `<button class="trk ${t.id === S.sel ? 'on' : ''} ${S.mute[t.id] ? 'muted' : ''}" data-t="${t.id}" style="--c:${t.c}">
    <b>${t.vox ? esc(AMICI[S.vox[t.id].split(':')[0]]?.nome || t.n) : t.n}</b><i>${S.tracks[t.id].map(v => `<u class="${v ? 'x' : ''}"></u>`).join('')}</i></button>`).join('');
  const tr = TRACKS.find(t => t.id === S.sel);
  $('grid').style.setProperty('--c', tr.c);
  $('grid').innerHTML = S.tracks[S.sel].map((v, s) => `<button class="st ${v ? 'x' : ''} ${s % 4 === 0 ? 'beat' : ''}" data-s="${s}" aria-label="Passo ${s + 1}"><span>${s + 1}</span></button>`).join('');
  $('voxSel').hidden = !tr.vox; if (tr.vox) $('voxSel').value = S.vox[tr.id];
  $('mute').classList.toggle('on', !!S.mute[S.sel]);
  if (curStep >= 0 && playing) showStep(curStep);
  save();
}
$('tracks').addEventListener('click', e => {
  const b = e.target.closest('.trk'); if (!b) return;
  S.sel = b.dataset.t; renderBeat();
  if (ctx && !playing) trigger(S.sel, ctx.currentTime);
});
$('grid').addEventListener('click', e => {
  const b = e.target.closest('.st'); if (!b) return;
  const s = +b.dataset.s, a = S.tracks[S.sel];
  a[s] = a[s] ? 0 : 1;
  if (a[s] && ctx && !playing) trigger(S.sel, ctx.currentTime);
  renderBeat();
});
$('mute').addEventListener('click', () => { S.mute[S.sel] = !S.mute[S.sel]; renderBeat(); });
$('clearTrk').addEventListener('click', () => { S.tracks[S.sel].fill(0); renderBeat(); });
$('voxSel').addEventListener('change', e => { S.vox[S.sel] = e.target.value; renderBeat(); if (ctx) playClip(e.target.value, ctx.currentTime); });

/* melody tab */
function seg(el, items, cur, cb) {
  el.innerHTML = items.map(([k, n]) => `<button data-k="${k}" class="${k === cur ? 'on' : ''}">${n}</button>`).join('');
  el.onclick = e => { const b = e.target.closest('button'); if (b) cb(b.dataset.k); };
}
const instItems = Object.entries(INST).map(([k, v]) => [k, v.n]);
$('root').innerHTML = NOTE.map((n, i) => `<option value="${i}">${n}</option>`).join('');
$('scale').innerHTML = Object.entries(SCALE).map(([k, v]) => `<option value="${k}">${v.n}</option>`).join('');
$('root').addEventListener('change', e => { S.mel.root = +e.target.value; renderMel(); renderKeys(); });
$('scale').addEventListener('change', e => { S.mel.scale = e.target.value; renderMel(); renderKeys(); });
$('clearMel').addEventListener('click', () => { S.mel.grid.forEach(r => r.fill(0)); renderMel(); });
document.querySelector('.pages').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { S.page = +b.dataset.p; renderMel(); } });
function renderMel() {
  seg($('melInst'), instItems, S.mel.inst, k => { S.mel.inst = k; renderMel(); if (ctx) synth(ctx.currentTime, noteOf(4), k, 0.3); });
  $('root').value = S.mel.root; $('scale').value = S.mel.scale;
  [...document.querySelectorAll('.pages button')].forEach((b, i) => b.classList.toggle('on', i === S.page));
  let h = '';
  for (let d = 7; d >= 0; d--) {
    h += `<button class="ml ${d % SCALE[S.mel.scale].s.length === 0 ? 'root' : ''}" data-d="${d}" aria-label="Suona ${NOTE[noteOf(d) % 12]}">${NOTE[noteOf(d) % 12]}</button>`;
    for (let c = 0; c < 8; c++) { const s = S.page * 8 + c; h += `<button class="mc ${S.mel.grid[d][s] ? 'x' : ''} ${s % 4 === 0 ? 'beat' : ''}" data-d="${d}" data-s="${s}" aria-label="Nota ${d + 1} passo ${s + 1}"></button>`; }
  }
  $('mgrid').innerHTML = h;
  if (S.tune && ctx) { retune(); tuneInfoUI(); }
  if (curStep >= 0 && playing) showStep(curStep);
  save();
}
$('mgrid').addEventListener('pointerdown', e => {  // il nome della nota a sinistra la fa sentire, senza scriverla
  const b = e.target.closest('.ml'); if (!b || !ctx) return;
  e.preventDefault(); flash(b);
  synth(ctx.currentTime, noteOf(+b.dataset.d), S.mel.inst, 0.35);
});
$('mgrid').addEventListener('click', e => {
  const b = e.target.closest('.mc'); if (!b) return;
  const d = +b.dataset.d, s = +b.dataset.s, r = S.mel.grid[d];
  r[s] = r[s] ? 0 : 1;
  if (r[s] && ctx && !playing) synth(ctx.currentTime, noteOf(d), S.mel.inst, 0.25);
  renderMel();
});

/* pad tab */
$('dpads').innerHTML = TRACKS.map(t => `<button class="pad" data-t="${t.id}" style="--c:${t.c}">${t.n}</button>`).join('');
function flash(el) { el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 110); }
function recQuant() {  // nearest step to "now" while playing
  if (!playing || curStep < 0) return -1;
  const k = Math.round((ctx.currentTime - curT) / stepDur());
  return ((curStep + k) % STEPS + STEPS) % STEPS;
}
$('dpads').addEventListener('pointerdown', e => {
  const b = e.target.closest('.pad'); if (!b || !ctx) return;
  e.preventDefault(); flash(b); trigger(b.dataset.t, ctx.currentTime);
  if ($('padRec').checked) { const s = recQuant(); if (s >= 0) { S.tracks[b.dataset.t][s] = 1; renderBeat(); } }
});
function renderKeys() {
  seg($('padInst'), instItems, S.padInst, k => { S.padInst = k; renderKeys(); save(); });
  const sc = SCALE[S.mel.scale].s, n = sc.length * 2 + 1;
  $('keys').style.gridTemplateColumns = `repeat(${sc.length > 5 ? 5 : 4}, minmax(0,1fr))`;
  $('keys').innerHTML = Array.from({ length: n }, (_, d) => `<button class="key ${d % sc.length === 0 ? 'root' : ''}" data-d="${d}">${NOTE[noteOf(d, S.padInst) % 12]}</button>`).join('');
}
$('keys').addEventListener('pointerdown', e => {
  const b = e.target.closest('.key'); if (!b || !ctx) return;
  e.preventDefault(); flash(b);
  const d = +b.dataset.d;
  synth(ctx.currentTime, noteOf(d, S.padInst), S.padInst, 0.35);
  if ($('padRec').checked && d < 8) { const s = recQuant(); if (s >= 0) { S.mel.grid[d][s] = 1; renderMel(); } }
});

/* friends tab */
function face(i) {
  const r = rng(i * 31 + 3), p = a => a[Math.floor(r() * a.length)];
  const sk = p(['#f2c9a0', '#e3b083', '#c68a5d', '#8d5a3b', '#f6d7c3']), hc = p(['#2b1d16', '#6b3e1f', '#d9a441', '#151515', '#a33b20', '#e8e1d6']);
  const st = Math.floor(r() * 4), gl = r() > 0.6, by = r() > 0.6, ex = 3 + r() * 3;
  const hair = [
    `<path d="M18 46 L22 18 L32 30 L38 10 L48 26 L56 8 L64 26 L74 12 L78 30 L84 22 L82 48 Q50 30 18 46Z" fill="${hc}"/>`,
    `<path d="M16 52 Q14 12 50 12 Q86 12 84 52 Q78 32 50 30 Q22 32 16 52Z" fill="${hc}"/>`,
    `<path d="M18 50 Q16 34 26 30 L26 46Z M82 50 Q84 34 74 30 L74 46Z" fill="${hc}"/>`,
    [20, 32, 44, 56, 68, 80].map((x, k) => `<circle cx="${x}" cy="${24 + (k % 2) * 4}" r="11" fill="${hc}"/>`).join(''),
  ][st];
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <ellipse cx="18" cy="58" rx="7" ry="10" fill="${sk}"/><ellipse cx="82" cy="58" rx="7" ry="10" fill="${sk}"/>
    <ellipse cx="50" cy="58" rx="33" ry="38" fill="${sk}"/>${hair}
    ${by ? `<path d="M26 74 Q50 104 74 74 Q74 96 50 98 Q26 96 26 74Z" fill="${hc}"/>` : ''}
    <ellipse cx="38" cy="54" rx="9" ry="10" fill="#fff"/><ellipse cx="62" cy="54" rx="9" ry="10" fill="#fff"/>
    <circle cx="${38 + ex - 4}" cy="56" r="4.2" fill="#1b1b1b"/><circle cx="${62 + ex - 4}" cy="56" r="4.2" fill="#1b1b1b"/>
    <path d="M28 ${41 - r() * 4} Q37 ${32 - r() * 5} 46 40M54 40 Q63 ${32 - r() * 5} 72 ${41 - r() * 4}" fill="none" stroke="${hc === '#e8e1d6' ? '#777' : hc}" stroke-width="3.5" stroke-linecap="round"/>
    ${gl ? '<g fill="none" stroke="#1b1b1b" stroke-width="2.5"><circle cx="38" cy="54" r="12"/><circle cx="62" cy="54" r="12"/><path d="M50 53h0"/></g>' : ''}
    <path d="M50 58 Q45 68 51 69" fill="none" stroke="#0004" stroke-width="2.5" stroke-linecap="round"/>
    <g class="mouth"><path d="M36 74 Q50 90 64 74Z" fill="#5a1a1a"/><path d="M40 75.5h20l-1.5 3h-17z" fill="#fff"/></g>
  </svg>`;
}
const pic = (a, i, bocca) => a.foto ? `<img src="${esc(a.foto)}" alt="${esc(a.nome)}">${bocca && a.bocca ? `<img class="op" src="${esc(a.bocca)}" alt="">` : ''}` : face(i);
/* bocca che si muove col vocale: aperta quando la voce è forte, chiusa nelle pause */
const ENV = new WeakMap(), AMP = new WeakMap(), FR = 0.04;
function envelope(buf) {
  if (AMP.has(buf)) return AMP.get(buf);
  const d = buf.getChannelData(0), n = Math.round(FR * buf.sampleRate), e = [];
  for (let k = 0; k < d.length; k += n) { let q = 0; const m = Math.min(d.length, k + n); for (let x = k; x < m; x++) q += d[x] * d[x]; e.push(Math.sqrt(q / (m - k))); }
  const top = Math.max(...e) || 1, r = e.map(v => v / top);
  AMP.set(buf, r); return r;
}
function mouth(buf) {  // per ogni 40 ms: bocca aperta sulle sillabe, chiusa nelle pause e nei cali di voce
  if (ENV.has(buf)) return ENV.get(buf);
  const e = envelope(buf), m = [];
  for (let k = 0, run = 0; k < e.length; k++) {
    const near = Math.max(...e.slice(Math.max(0, k - 3), k + 4));
    let on = e[k] > 0.25 && e[k] > 0.55 * near;
    if (on && run >= 4) on = false;   // dopo 160 ms aperta si chiude un attimo, sennò sembra un urlo fisso
    run = on ? run + 1 : 0; m.push(on);
  }
  ENV.set(buf, m); return m;
}
function lips(card, buf, t) {
  const ph = card.querySelector('.ph'); if (!ph.querySelector('img.op')) return;
  const m = mouth(buf);
  const step = () => {
    const k = Math.floor((ctx.currentTime - t) / FR);
    ph.classList.toggle('open', !!m[k]);
    if (k < m.length) card._raf = setTimeout(step, FR * 1000); else ph.classList.remove('open');
  };
  step();
}
const nextClip = AMICI.map(() => 0);
function renderFriends() {
  $('friends').innerHTML = AMICI.map((a, i) => `<div class="fr" data-i="${i}" style="--c:${FCOL[i % FCOL.length]}">
    <button class="ph${a.foto ? ' img' : ''}" data-i="${i}" aria-label="Fai parlare ${esc(a.nome)}">${pic(a, i, true)}<span class="bub"></span></button>
    <div class="nm">${esc(a.nome)}</div>
    ${a.vocali.length > 1 ? `<div class="clips">${a.vocali.map((v, j) => `<button data-i="${i}" data-j="${j}">${j + 1}</button>`).join('')}</div>` : ''}
  </div>`).join('');
}
let solo = null;  // il vocale fatto partire a mano: ne suona uno alla volta
function quiet(card) {
  clearTimeout(card._t); card.classList.remove('talk');
  clearTimeout(card._raf); card.querySelector('.ph').classList.remove('open');
  card.querySelectorAll('.clips button').forEach(b => b.classList.remove('on'));
}
function duck(t, dur) {  // mentre parla un amico la base si abbassa (-7 dB) e poi risale
  for (const b of [drumBus, synthBus, loopBus]) {
    b.gain.cancelScheduledValues(t);
    b.gain.setTargetAtTime(b.base * 0.45, t, 0.02);
    b.gain.setTargetAtTime(b.base, t + dur, 0.15);
  }
}
function speak(i, j) {
  if (!ctx) return;
  const t = nextStepTime();
  if (solo) { try { solo.src.stop(t); } catch (e) { } if (solo.card) quiet(solo.card); }
  const dur = playClip(`${i}:${j}`, t);
  if (dur) duck(t, dur);
  const card = $('friends').querySelector(`.fr[data-i="${i}"]`);
  solo = { src: playClip.src, card };
  if (!card) return;
  card.querySelector('.bub').textContent = AMICI[i].vocali.length > 1 ? j + 1 : '';
  card.querySelectorAll('.clips button').forEach((b, k) => b.classList.toggle('on', k === j));
  card.classList.add('talk');
  if (dur) lips(card, solo.src.buffer, t);
  clearTimeout(card._t);
  card._t = setTimeout(() => quiet(card), ((t - ctx.currentTime) + dur) * 1000 + 80);
}
$('friends').addEventListener('pointerdown', e => {
  const c = e.target.closest('.clips button'), ph = e.target.closest('.ph');
  if (c) { e.preventDefault(); speak(+c.dataset.i, +c.dataset.j); return; }
  if (ph) {
    e.preventDefault();
    const i = +ph.dataset.i, j = nextClip[i];
    nextClip[i] = (j + 1) % AMICI[i].vocali.length;
    speak(i, j);
  }
});
$('tuneBtn').addEventListener('click', () => { S.tune = !S.tune; save(); tuneInfoUI(); retune(); if (S.tune) toast('Autotune acceso'); });
$('tuneAmt').value = S.tuneAmt;
let tuneT;
$('tuneAmt').addEventListener('input', e => { S.tuneAmt = +e.target.value; save(); clearTimeout(tuneT); tuneT = setTimeout(retune, 250); });
$('random').addEventListener('click', () => {
  const i = Math.floor(Math.random() * AMICI.length), j = Math.floor(Math.random() * AMICI[i].vocali.length);
  speak(i, j);
  $('friends').querySelector(`.fr[data-i="${i}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
});

/* loop tab */
$('loopBars').addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.disabled) { S.loopBars = +b.dataset.b; renderLoopBars(); save(); } });
$('recBtn').addEventListener('click', () => { if (ctx) recPress(); });
$('calib').addEventListener('click', () => { if (ctx) calibrate(); });
$('metro').checked = !!S.metro;
$('metro').addEventListener('change', e => { S.metro = e.target.checked; save(); });
$('lat').addEventListener('input', e => { S.lat = +e.target.value; latUI(); save(); });
$('layers').addEventListener('click', e => {
  const b = e.target.closest('button'), li = e.target.closest('li'); if (!b || !li) return;
  const i = L.layers.findIndex(x => x.id === +li.dataset.id), ly = L.layers[i];
  if (b.dataset.act === 'mute') { ly.mute = !ly.mute; if (ly.mute && ly.src) try { ly.src.stop(); } catch (x) { } }
  if (b.dataset.act === 'del') { if (ly.src) try { ly.src.stop(); } catch (x) { } ly.g.disconnect(); L.layers.splice(i, 1); status(L.layers.length ? '' : 'Premi REC: parte 1 battuta di conteggio, poi registra il loop.'); }
  renderLayers(); renderLoopBars();
});
$('layers').addEventListener('input', e => {
  const li = e.target.closest('li'); if (!li) return;
  const ly = L.layers.find(x => x.id === +li.dataset.id); ly.vol = +e.target.value; ly.g.gain.value = ly.vol / 100;
});

/* splash + boot */
document.title = CFG.titolo;
function titleHTML() {  // es. Cholo + Loop Station: CHO + LO (in comune, colorato a metà) + OP / STATION
  const [a, b] = CFG.gioco || [];
  if (!a || !b) return esc(CFG.titolo);
  let k = Math.min(a.length, b.length);
  while (k && a.slice(-k).toLowerCase() !== b.slice(0, k).toLowerCase()) k--;
  return `<span class="tA">${esc(a.slice(0, a.length - k))}</span><span class="tAB">${esc(a.slice(a.length - k))}</span><span class="tB">${b.slice(k).split(' ').map(esc).join('<br>')}</span>`;
}
for (const id of ['title', 'spTitle']) { $(id).innerHTML = titleHTML(); $(id).setAttribute('aria-label', CFG.titolo); } $('spDedica').textContent = CFG.dedica;
{ // tutti gli amici in cerchio, il festeggiato grande al centro
  const fi = AMICI.findIndex(a => a.festeggiato), ring = AMICI.map((a, i) => i).filter(i => i !== fi);
  const rs = Math.min(19, 73.6 * Math.sin(Math.PI / Math.max(ring.length, 2)));   // diametro in % del cerchio, senza sovrapposizioni
  const face1 = (i, cls, s, x, y, d) => `<div class="${cls}" style="--c:${FCOL[i % FCOL.length]};--s:${s}%;left:${x}%;top:${y}%;animation-delay:${d}s">${pic(AMICI[i], i)}</div>`;
  $('spFaces').innerHTML = ring.map((i, k) => {
    const an = -Math.PI / 2 + 2 * Math.PI * k / ring.length;
    return face1(i, '', rs, 50 + 40 * Math.cos(an), 50 + 40 * Math.sin(an), -k * 0.27);
  }).join('') + (fi >= 0 ? face1(fi, 'star', 40, 50, 50, 0) : '');
}
$('start').addEventListener('click', async () => {
  const b = $('start'); if (b.disabled) return;
  b.disabled = true;
  try {
    initAudio();
    await loadClips((d, n) => { $('spLoad').textContent = `Carico i vocali ${d}/${n}`; });
    tuneInfoUI(); retune();
  } catch (e) { console.error(e); $('spLoad').textContent = 'Errore audio: ' + e.message; b.disabled = false; return; }
  if (S.lat == null) S.lat = Math.round(((ctx.outputLatency || 0) + (ctx.baseLatency || 0)) * 1000 + 60);
  $('lat').value = S.lat; latUI();
  $('splash').classList.add('gone');
  DRUM.kick(ctx.currentTime + 0.02);
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && ctx) ctx.resume(); });

bpmUI(); renderBeat(); renderMel(); renderKeys(); renderFriends(); renderLayers(); renderLoopBars(); setTab(S.tab || 'beat');
requestAnimationFrame(frame);
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|anthropic/.test(location.hostname)) {
  navigator.serviceWorker.register('sw.js').catch(() => { });
}
}
