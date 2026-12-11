// TAPAK BASAH: the score, the single source of truth for sound AND picture.
// The voice-over (assets/vo.mp3, ElevenLabs, 2:00) is the master track. Every phrase time below was
// measured from it (ffmpeg silencedetect, -40 dB / 0.18 s), so cuts, subtitles and sound effects all
// follow the real reading, not the guide times in the script.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 60, offset: 0 }); // no music: the clock only gives bar:beat = seconds
  const { T, BEAT } = clock;
  const DURATION = 120;
  const STYLE = 'flat';

  // ---------- the voice-over, phrase by phrase (measured) ----------
  // [start, end, text]
  const VO = [
    [0.20, 3.47, 'Malam tu, dekat sebuah sekolah lama di Korea,'],
    [3.93, 8.08, 'aku nampak tapak kaki basah muncul dalam rakaman kamera keselamatan.'],
    [8.82, 10.30, 'Satu demi satu,'],
    [10.72, 13.94, 'dari hujung koridor sampai ke depan bilik pengawal.'],
    [14.69, 15.70, 'Aku jenguk keluar.'],
    [16.26, 17.05, 'Jubin kering.'],
    [17.57, 18.62, 'Tak ada sesiapa.'],
    [19.33, 21.12, 'Bila aku pandang monitor semula,'],
    [21.55, 23.58, 'tombol pintu dah mula berpusing.'],
    [24.17, 25.54, 'Aku terus kunci pintu.'],
    [26.28, 28.40, 'Pada skrin, tombol tu berhenti.'],
    [29.04, 30.86, 'Tapi dekat bawah pintu,'],
    [31.16, 32.65, 'ada benda putih terselit.'],
    [33.27, 35.97, 'Sekeping gambar kelas, basah separuh.'],
    [36.59, 38.00, 'Di belakangnya tertulis,'],
    [38.60, 40.88, '“Jangan biar dia kira sampai habis.”'],
    [41.65, 43.20, 'Aku terbalikkan gambar tu.'],
    [43.73, 49.09, 'Seorang budak perempuan di barisan depan pakai lencana yang sama dengan lencana kakak aku.'],
    [49.67, 53.46, 'Kakak lemas dekat takungan belakang sekolah dua puluh tahun dulu.'],
    [54.09, 56.05, 'Hari tu, kami main sorok-sorok.'],
    [56.60, 59.78, 'Aku dah kira sampai sembilan bila aku dengar dia jatuh.'],
    [60.33, 61.93, 'Aku tak pernah sebut sepuluh.'],
    [62.53, 66.18, 'Sejak tu, bila rindu, aku selalu tertanya.'],
    [66.84, 71.27, 'Kalau aku sambung kira, adakah dia akan keluar dari tempat dia menyorok?'],
    [71.94, 75.47, 'Dari pembesar suara monitor, aku dengar suara budak.'],
    [76.10, 79.01, 'Satu… dua… tiga.'],
    [79.54, 80.75, 'Aku cabut kabelnya.'],
    [81.15, 82.48, 'Suara tu tak berhenti.'],
    [82.95, 85.55, 'Kini bunyinya datang dari belakang kerusi aku.'],
    [86.10, 88.77, 'Empat… lima… enam.'],
    [89.30, 94.68, 'Dalam pantulan monitor yang dah gelap, aku nampak rambut kakak melekat pada mukanya.'],
    [95.30, 97.82, 'Tapi ada tangan lain atas bahu dia.'],
    [98.38, 101.68, 'Tujuh… lapan… sembilan.'],
    [102.22, 103.96, 'Kakak letak jari di bibir.'],
    [104.50, 107.82, 'Kepala di belakangnya senget, menunggu aku sambung.'],
    [108.51, 109.63, 'Aku tahan nafas.'],
    [110.19, 113.05, 'Dalam gelap, benda tu cuba sekali lagi.'],
    [113.60, 116.52, 'Kali ni, ia guna suara aku waktu kecil.'],
    [117.11, 118.95, 'Kak… dah boleh keluar?'],
  ];

  // ---------- subtitles: short BM lines on the real phrase times ----------
  // words: progressive reveal ([text, t]) for the counting lines; none = shown whole.
  // The handwritten line at 38.6 s is NOT subtitled: it is written on the photo itself (an edit layer).
  const SUBS = [
    { t: 0.20, end: 3.47, text: 'Malam tu, dekat sebuah sekolah lama di Korea,' },
    { t: 3.93, end: 5.57, text: 'aku nampak tapak kaki basah' },
    { t: 5.57, end: 8.08, text: 'muncul dalam rakaman kamera keselamatan.' },
    { t: 8.82, end: 10.30, text: 'Satu demi satu,' },
    { t: 10.72, end: 13.94, text: 'dari hujung koridor sampai ke depan bilik pengawal.' },
    { t: 14.69, end: 15.70, text: 'Aku jenguk keluar.' },
    { t: 16.26, end: 17.05, text: 'Jubin kering.' },
    { t: 17.57, end: 18.62, text: 'Tak ada sesiapa.' },
    { t: 19.33, end: 21.12, text: 'Bila aku pandang monitor semula,' },
    { t: 21.55, end: 23.58, text: 'tombol pintu dah mula berpusing.' },
    { t: 24.17, end: 25.54, text: 'Aku terus kunci pintu.' },
    { t: 26.28, end: 28.40, text: 'Pada skrin, tombol tu berhenti.' },
    { t: 29.04, end: 30.86, text: 'Tapi dekat bawah pintu,' },
    { t: 31.16, end: 32.65, text: 'ada benda putih terselit.' },
    { t: 33.27, end: 35.97, text: 'Sekeping gambar kelas, basah separuh.' },
    { t: 36.59, end: 38.00, text: 'Di belakangnya tertulis,' },
    { t: 41.65, end: 43.20, text: 'Aku terbalikkan gambar tu.' },
    { t: 43.73, end: 46.15, text: 'Seorang budak perempuan di barisan depan' },
    { t: 46.15, end: 49.09, text: 'pakai lencana yang sama dengan lencana kakak aku.' },
    { t: 49.67, end: 52.39, text: 'Kakak lemas dekat takungan belakang sekolah' },
    { t: 52.39, end: 53.46, text: 'dua puluh tahun dulu.' },
    { t: 54.09, end: 56.05, text: 'Hari tu, kami main sorok-sorok.' },
    { t: 56.60, end: 58.33, text: 'Aku dah kira sampai sembilan' },
    { t: 58.33, end: 59.78, text: 'bila aku dengar dia jatuh.' },
    { t: 60.33, end: 61.93, text: 'Aku tak pernah sebut sepuluh.' },
    { t: 62.53, end: 66.18, text: 'Sejak tu, bila rindu, aku selalu tertanya.' },
    { t: 66.84, end: 68.31, text: 'Kalau aku sambung kira,' },
    { t: 68.83, end: 71.27, text: 'adakah dia akan keluar dari tempat dia menyorok?' },
    { t: 71.94, end: 73.76, text: 'Dari pembesar suara monitor,' },
    { t: 74.12, end: 75.47, text: 'aku dengar suara budak.' },
    { t: 76.10, end: 79.01, text: 'Satu… dua… tiga.', words: [['Satu…', 76.10], ['dua…', 77.42], ['tiga.', 78.49]], whisper: true },
    { t: 79.54, end: 80.75, text: 'Aku cabut kabelnya.' },
    { t: 81.15, end: 82.48, text: 'Suara tu tak berhenti.' },
    { t: 82.95, end: 85.55, text: 'Kini bunyinya datang dari belakang kerusi aku.' },
    { t: 86.10, end: 88.77, text: 'Empat… lima… enam.', words: [['Empat…', 86.10], ['lima…', 87.17], ['enam.', 88.28]], whisper: true },
    { t: 89.30, end: 91.31, text: 'Dalam pantulan monitor yang dah gelap,' },
    { t: 91.78, end: 94.68, text: 'aku nampak rambut kakak melekat pada mukanya.' },
    { t: 95.30, end: 97.82, text: 'Tapi ada tangan lain atas bahu dia.' },
    { t: 98.38, end: 101.68, text: 'Tujuh… lapan… sembilan.', words: [['Tujuh…', 98.38], ['lapan…', 99.62], ['sembilan.', 100.83]], whisper: true },
    { t: 102.22, end: 103.96, text: 'Kakak letak jari di bibir.' },
    { t: 104.50, end: 106.15, text: 'Kepala di belakangnya senget,' },
    { t: 106.46, end: 107.82, text: 'menunggu aku sambung.' },
    { t: 108.51, end: 109.63, text: 'Aku tahan nafas.' },
    { t: 110.19, end: 113.05, text: 'Dalam gelap, benda tu cuba sekali lagi.' },
    { t: 113.60, end: 116.52, text: 'Kali ni, ia guna suara aku waktu kecil.' },
    { t: 117.11, end: 118.95, text: 'Kak… dah boleh keluar?', words: [['Kak…', 117.11], ['dah boleh keluar?', 118.01]], whisper: true },
  ];
  // hold each line a little past its phrase, never into the next one
  SUBS.forEach((s, i) => { const nx = SUBS[i + 1]; s.hold = Math.min(s.end + 0.55, nx ? nx.t - 0.06 : s.end + 0.55); });
  SUBS[SUBS.length - 1].hold = 119.0; // the last whisper ends on the cut to black

  // the handwriting on the back of the photo, revealed word by word as it is read (38.60 → 40.88)
  const NOTE = { text: 'Jangan biar dia kira sampai habis.', words: [['Jangan', 38.60], ['biar', 39.05], ['dia', 39.40], ['kira', 39.70], ['sampai', 40.05], ['habis.', 40.45]] };

  // ---------- shots (hard cuts unless noted) ----------
  const SHOTS = [
    { id: 'monitorWide', t: 0 }, //       1. the CCTV monitor in the dark guard room, push in
    { id: 'cctvFull', t: 8.6 }, //         1. the feed fills the frame, the prints reach the door
    { id: 'pov', t: 14.45 }, //            1. the guard looks out: dry tiles, nobody
    { id: 'knob', t: 19.0 }, //            1. back to the monitor: CAM 04, the knob starts to turn
    { id: 'latch', t: 23.95 }, //          2. the bolt is slid shut
    { id: 'knobStop', t: 26.15 }, //       2. on screen the knob stops
    { id: 'under', t: 28.85 }, //          2. floor level: a white photo slides under the door
    { id: 'photo', t: 32.95 }, //          2. the wet back, the writing, the flip, the badge
    { id: 'steps', t: 49.3, dissolve: 0.7 }, // 3. flashback: dusk, concrete steps to the reservoir
    { id: 'hide', t: 53.95 }, //           3. hide and seek
    { id: 'count', t: 56.35 }, //          3. eyes covered, counting
    { id: 'ripples', t: 59.85 }, //        3. the distant splash: only ripples
    { id: 'badgeStep', t: 62.4 }, //       3. the badge on the wet step
    { id: 'still', t: 66.6 }, //           3. still water
    { id: 'speaker', t: 71.55, dissolve: 0.8 }, // 4. the monitor speaker counts
    { id: 'plug', t: 79.3 }, //            4. the cable is pulled
    { id: 'reflect', t: 82.75 }, //        4-5. from the dark screen back over her shoulder; the reflection
    { id: 'face', t: 108.2 }, //           5. she holds her breath
    { id: 'black', t: 119.0 }, //          5. cut to black, held to the end
  ];
  SHOTS.forEach((s, i) => { s.end = SHOTS[i + 1] ? SHOTS[i + 1].t : DURATION; });
  const shotAt = (t) => { let s = SHOTS[0]; for (const x of SHOTS) if (t >= x.t) s = x; return s; };

  // ---------- events (sound and picture both read these) ----------
  // wet footprints on CAM 03, walking from the far end to the guard-room door, one by one
  const STEPS = [];
  {
    // 0..19 walk the corridor toward the camera, 20..21 turn to face the guard-room door (right wall)
    const n = 20, z0 = 19.5, z1 = 2.55;
    for (let k = 0; k < n; k++) {
      const u = k / (n - 1);
      const side = k % 2 ? 1 : -1; // -1 = right foot (on the -x side for someone walking toward -z)
      const xc = -0.12 + 0.62 * Math.pow(u, 2.0);
      const dx = 0.62 * 2 * u / (n - 1) * 1, dz = (z1 - z0) / (n - 1);
      STEPS.push({ k, t: 2.8 + k * 0.5, x: xc + side * 0.12, z: z0 + (z1 - z0) * u, side, head: Math.atan2(dx, -dz) });
    }
    STEPS.push({ k: 20, t: 13.05, x: 0.84, z: 1.78, side: -1, head: 0.95 });
    STEPS.push({ k: 21, t: 14.1, x: 1.02, z: 1.38, side: 1, head: 1.35 }); // the last one lands in the pause
  }
  const ev = {
    lastStep: 14.1,
    knobTurn0: 21.85, knobTurn1: 23.7,
    boltShut: 25.78,
    knobRattle: [26.9, 27.35], knobStop: 27.9,
    slide0: 31.05, slide1: 32.75,
    pickUp: 33.25,
    flip0: 41.92, flip1: 42.42,
    splash: 59.85,
    unplug: 80.88,
    drips: [94.98, 104.25, 108.05],
    hush0: 102.4, hush1: 103.3,
    tilt0: 104.6, tilt1: 107.4,
    humStop: 116.78,
    black: 119.0,
  };

  const S = {
    s1_koridor: [0, 23.95],
    s2_gambar: [23.95, 49.3],
    s3_permainan: [49.3, 71.55],
    s4_suara: [71.55, 98.1],
    s5_jangan_jawab: [98.1, DURATION],
  };

  const markers = {
    lastStep: { t: ev.lastStep, sync: 'a' },
    pov: { t: 14.45, sync: 'v' },
    boltShut: { t: ev.boltShut, sync: 'a' },
    flip: ev.flip0,
    splash: { t: ev.splash, sync: 'av' },
    unplug: { t: ev.unplug, sync: 'av' },
    hush: ev.hush0,
    face: { t: 108.2, sync: 'v' },
    humStop: ev.humStop,
    black: { t: ev.black, sync: 'v' },
  };

  // the cast, fixed for every shot (faces, clothes and the badge never change)
  const LOOK = {
    guard: { skin: '#d9b39a', hair: '#0d0c10', jacket: '#1a2740', jacketHi: '#2c3f63', shirt: '#cfd6df' },
    sister: { skin: '#e3c3ac', hair: '#0b0a0d', blouse: '#eef0f2', pinafore: '#1e2a4a' },
    // the badge: a round enamel pin, gold rim, red field, a white five-petal flower
    badge: { rim: '#c9a24a', field: '#a3202c', flower: '#f4efe6', core: '#e8c15a' },
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, STYLE, clock, T, BEAT, m, S, VO, SUBS, NOTE, SHOTS, shotAt, STEPS, ev, markers, LOOK };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
