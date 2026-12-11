// TAPAK BASAH: the soundtrack. The voice-over is the main track; everything else is quiet room sound
// and a handful of effects, each tied to an event in score.js. No music.
//   node song.js            (STEMS=1 also writes out/stem-*.wav)
const path = require('path');
const { SR, Bus, reverb, SVF, OnePole, Pink, rng } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { DURATION, ev } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const vo = bus(), room = bus(), fx = bus(), outside = bus();
const roomVerb = bus(), farVerb = bus(), voVerb = bus();
const TAU = Math.PI * 2;
const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const win = (t, a, b, f = 0.04) => smooth((t - a) / f) * (1 - smooth((t - b) / f)); // 0..1 inside [a, b]
const buf = (sec) => new Float32Array(Math.ceil(sec * SR));

// ---------- 1. the voice-over (master track) ----------
const raw = MIX.loadAudio(path.join(__dirname, 'assets/vo.mp3'), { length: DURATION });
{
  // the counting moves in space: 1-2-3 from the monitor's little speaker, 4-5-6 from behind the chair
  const SPK = [75.95, 79.25], BEH = [85.95, 89.05], CLOSE = [98.25, 101.9], WHISPER = [116.95, 119.2];
  const hp = new SVF(), lp = new SVF(), lpB = new OnePole();
  const haas = Math.round(0.016 * SR);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const x = 0.5 * (raw.L[i] + raw.R[i]);
    const ws = win(t, SPK[0], SPK[1]), wb = win(t, BEH[0], BEH[1], 0.06), wc = win(t, CLOSE[0], CLOSE[1]), ww = win(t, WHISPER[0], WHISPER[1]);
    // small-speaker colour: band-limited and slightly driven
    const band = lp.lp(hp.hp(x, 520, 0.8), 3100, 0.9);
    const spk = Math.tanh(band * 4.2) * 0.5;
    // behind: darker, wider (the right ear hears it later), with more room
    const dark = lpB.lp(x, 3600);
    const xd = i >= haas ? 0.5 * (raw.L[i - haas] + raw.R[i - haas]) : 0;
    const darkD = xd; // the delayed copy (unfiltered is fine: it is mostly the room we hear)
    let L = x * (1 - ws - wb) + spk * ws + dark * 0.82 * wb;
    let R = x * (1 - ws - wb) + spk * ws + darkD * 0.7 * wb;
    vo.L[i] = L; vo.R[i] = R;
    // a breath of room on the moving voices, a closer one on the last whisper
    const send = 0.10 * ws + 0.42 * wb + 0.06 * wc + 0.14 * ww;
    if (send > 0) { voVerb.L[i] += x * send; voVerb.R[i] += x * send; }
  }
}

// ---------- 2. room tone: the fan, the tubes, the monitor ----------
// The guard room hums from the first frame; the flashback swaps it for wind; the hum dies before the whisper.
{
  const p1 = new Pink(3), p2 = new Pink(4), lpA = new SVF(), lpB = new SVF(), bpT = new SVF(), bpM = new SVF();
  const w = rng(9);
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    // where are we?
    const inside = (1 - smooth((t - 49.0) / 1.2)) + smooth((t - 70.9) / 1.0) * (t < ev.humStop ? 1 : 0) * 1;
    const roomOn = t < 50.5 ? 1 - smooth((t - 49.0) / 1.2) : t < ev.humStop ? smooth((t - 70.9) / 1.0) : Math.max(0, 1 - (t - ev.humStop) / 0.02);
    if (roomOn <= 0) continue;
    const doorOpen = win(t, 14.45, 19.0, 0.08); // the corridor is louder while the door is open
    // fan: low rumble with a slow blade wobble
    const fan = lpA.lp(p1.next(), 380, 0.7) * (0.85 + 0.15 * Math.sin(TAU * 0.27 * t)) * 0.9;
    // fluorescent tubes: a 120 Hz buzz with a rough top, in the corridor mostly
    ph += 120 / SR;
    const buzzSrc = Math.sin(TAU * ph) * 0.6 + Math.sin(TAU * ph * 2) * 0.3 + Math.sin(TAU * ph * 3) * 0.25 + Math.sin(TAU * ph * 5) * 0.12 + w() * 0.05;
    const buzz = bpT.bp(buzzSrc, 1500, 0.6) * 0.55 + Math.sin(TAU * ph * 0.5) * 0.35; // + 60 Hz mains
    // the monitor: a thin electrical whine, gone when the plug is pulled
    const monOn = t < ev.unplug ? 1 : 0;
    const mon = bpM.bp(p2.next() * 2, 6800, 4) * 0.25 * monOn;
    const g = roomOn * 0.021;
    const s = g * (fan * (1 - 0.4 * doorOpen) + buzz * (0.35 + 0.9 * doorOpen) + mon);
    room.L[i] += s; room.R[i] += s * 0.96;
  }
}

// ---------- 3. effects, each on its event ----------
// one wet bare footstep, in the pause after the last print reaches the door
function wetStep(seed) {
  const out = buf(0.35), r = rng(seed), bp = new SVF(), lp = new SVF();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const slap = bp.bp(r(), 1700, 1.4) * Math.exp(-t / 0.018) * (t < 0.002 ? t / 0.002 : 1);
    const peel = bp.bp(r(), 2600, 2.5) * Math.exp(-Math.abs(t - 0.07) / 0.012) * 0.45; // the sole peeling off the tile
    const body = Math.sin(TAU * 95 * t) * Math.exp(-t / 0.035) * 0.8;
    out[i] = lp.lp(slap * 1.2 + peel + body, 5200, 0.7);
  }
  return out;
}
const step = wetStep(41);
fx.addMono(step, ev.lastStep, 0.16, 0.25);
roomVerb.addMono(step, ev.lastStep, 0.12);

// the knob turning: a metal latch dragging, tick by tick
function creak(len, seed) {
  const out = buf(len), r = rng(seed), bp = new SVF(), bp2 = new SVF();
  let next = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const grind = bp.bp(r(), 2900 + 500 * Math.sin(TAU * 0.7 * t), 6) * (0.5 + 0.5 * Math.sin(TAU * 3.1 * t)) * 0.35;
    let tick = 0;
    if (i >= next) { next = i + Math.floor(SR * (0.05 + r() * 0.12)); }
    const since = (i - (next - Math.floor(SR * 0.08))) / SR;
    tick = bp2.bp(r(), 4200, 3) * Math.exp(-Math.max(0, since) / 0.006) * 0.6;
    const env = Math.min(1, t / 0.08) * Math.min(1, (len - t) / 0.12);
    out[i] = (grind + tick) * env;
  }
  return out;
}
fx.addMono(creak(ev.knobTurn1 - ev.knobTurn0, 7), ev.knobTurn0, 0.07, 0.2);
roomVerb.addMono(creak(ev.knobTurn1 - ev.knobTurn0, 7), ev.knobTurn0, 0.04);

// a metal click (latches, the bolt, the knob coming to rest)
function metalClick(pitch = 1, seed = 5) {
  const out = buf(0.25), r = rng(seed), bp = new SVF();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const n = bp.bp(r(), 3800 * pitch, 2) * Math.exp(-t / 0.004);
    const ring = (Math.sin(TAU * 2300 * pitch * t) + 0.6 * Math.sin(TAU * 3710 * pitch * t) + 0.4 * Math.sin(TAU * 5230 * pitch * t)) * Math.exp(-t / 0.035) * 0.25;
    const knock = Math.sin(TAU * 160 * t) * Math.exp(-t / 0.02) * 0.6;
    out[i] = n * 1.4 + ring + knock;
  }
  return out;
}
// the bolt slides, then clacks home
fx.addMono(I.noiseSweep(0.3, 3200, 1900, { q: 4, seed: 12, shape: (x) => Math.sin(Math.PI * x) * 0.6 }), ev.boltShut - 0.31, 0.07, -0.1);
fx.addMono(metalClick(0.8, 13), ev.boltShut, 0.3, -0.1);
roomVerb.addMono(metalClick(0.8, 13), ev.boltShut, 0.16);
// the knob tries twice more, then stops
for (const [k, tt] of ev.knobRattle.entries()) { fx.addMono(metalClick(1.15 + k * 0.05, 20 + k), tt, 0.1, 0.2); fx.addMono(creak(0.25, 30 + k), tt - 0.02, 0.05, 0.2); }
fx.addMono(metalClick(1.0, 24), ev.knobStop, 0.09, 0.2);

// wet paper sliding over the floor
function wetScrape(len, seed) {
  const out = buf(len), r = rng(seed), bp = new SVF(), lp = new SVF();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, u = t / len;
    const grain = 0.6 + 0.4 * Math.sin(TAU * (9 + 5 * Math.sin(TAU * 0.8 * t)) * t);
    const s = bp.bp(r(), 1100 + 700 * u, 1.1) * grain;
    out[i] = lp.lp(s, 3500, 0.7) * Math.sin(Math.PI * u) * (1 - 0.3 * u);
  }
  return out;
}
fx.addMono(wetScrape(ev.slide1 - ev.slide0, 51), ev.slide0, 0.11, 0.05);
// picked up, then turned over
fx.addMono(I.paperFwip(0.7, 61), ev.pickUp, 0.08, 0);
fx.addMono(I.paperFwip(0.85, 62), ev.flip0, 0.12, 0.1);

// the flashback: wind, a distant splash, small water at the step
{
  const pl = new Pink(71), pr = new Pink(72), bl = new SVF(), br = new SVF();
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const on = smooth((t - 49.0) / 1.4) * (1 - smooth((t - 70.4) / 1.4));
    if (on <= 0) continue;
    const gust = 0.55 + 0.3 * Math.sin(TAU * 0.11 * t) + 0.15 * Math.sin(TAU * 0.37 * t + 1);
    const f = 380 + 260 * gust;
    const g = on * 0.03 * gust;
    outside.L[i] += bl.bp(pl.next() * 3, f, 0.9) * g;
    outside.R[i] += br.bp(pr.next() * 3, f * 1.07, 0.9) * g;
  }
}
function splash(seed) {
  const out = buf(1.4), r = rng(seed), lp = new SVF(), bp = new SVF();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const hit = r() * Math.exp(-t / 0.05);
    const wash = bp.bp(r(), 900 + 600 * Math.exp(-t / 0.3), 0.8) * Math.exp(-t / 0.35) * 0.6;
    const plunge = Math.sin(TAU * (140 - 60 * Math.min(1, t / 0.2)) * t) * Math.exp(-t / 0.08) * 0.7;
    out[i] = lp.lp(hit + wash + plunge, 1900, 0.7); // far away: no top end
  }
  return out;
}
const spl = splash(81);
outside.addMono(spl, ev.splash, 0.5, -0.15);
farVerb.addMono(spl, ev.splash, 0.5);
function lap(len, seed) {
  const out = buf(len), r = rng(seed), bp = new SVF();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const wave = Math.max(0, Math.sin(TAU * 0.45 * t)) ** 3;
    out[i] = bp.bp(r(), 700 + 900 * wave, 1.2) * wave * Math.min(1, t / 0.5) * Math.min(1, (len - t) / 0.6);
  }
  return out;
}
outside.addMono(lap(4.1, 91), 62.45, 0.05, 0.1);

// the plug: a hard plastic pull and the monitor's last tick
function unplug(seed) {
  const out = buf(0.3), r = rng(seed), bp = new SVF();
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    out[i] = bp.bp(r(), 2600, 1.5) * Math.exp(-t / 0.006) * 1.6 + Math.sin(TAU * 210 * t) * Math.exp(-t / 0.03) * 0.7 + r() * Math.exp(-t / 0.0015) * 0.8;
  }
  return out;
}
fx.addMono(unplug(101), ev.unplug, 0.32, 0.15);
roomVerb.addMono(unplug(101), ev.unplug, 0.12);

// drips from wet hair, in the pauses
function drip(seed, pitch = 1) {
  const out = buf(0.3);
  let ph = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR;
    const f = (900 + 1300 * Math.min(1, t / 0.02)) * pitch;
    ph += f / SR;
    out[i] = Math.sin(TAU * ph) * Math.exp(-t / 0.03) * Math.min(1, t / 0.001);
  }
  return out;
}
ev.drips.forEach((t, k) => { const d = drip(110 + k, 0.9 + 0.08 * k); fx.addMono(d, t, 0.07, -0.25); roomVerb.addMono(d, t, 0.09); });

// ---------- 4. mix ----------
const stems = {
  vo, room, fx, outside,
  roomVerb: reverb(roomVerb, { room: 0.62, damp: 0.5, hp: 250, lp: 7000 }),
  farVerb: reverb(farVerb, { room: 0.88, damp: 0.4, hp: 200, lp: 4500, predelay: 0.04 }),
  voVerb: reverb(voVerb, { room: 0.7, damp: 0.55, hp: 300, lp: 6000, predelay: 0.02 }),
};
const GAIN = { vo: 1.0, room: 1.0, fx: 1.0, outside: 1.0, roomVerb: 0.6, farVerb: 0.6, voVerb: 0.55 };
const stemDir = process.env.STEMS ? path.join(__dirname, 'out') : null;
const mix = MIX.mixdown(stems, GAIN, { stemDir });
MIX.highpass(mix, 35);
MIX.gate(mix, ev.black + 0.9, DURATION); // the last second is silent black
MIX.fadeOut(mix, ev.black + 0.4, ev.black + 0.9);
const res = MIX.master(mix, 0.8, 0.84, { lufs: Number(process.env.LUFS || -14) });
MIX.writeWav(path.join(__dirname, 'out/music.wav'), mix);
console.log(`out/music.wav  ${DURATION}s  master drive ${res.drive.toFixed(2)}  ${res.lufs.toFixed(1)} LUFS`);
