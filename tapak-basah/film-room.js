// TAPAK BASAH: the guard room and the CCTV feeds. Shots: monitorWide, cctvFull, pov, knob, knobStop.
(function () {
  const { W, H, ev } = SCORE;
  const R = {};

  // ---------- feeds ----------
  // CAM 03, 4:3, as the monitor shows it
  R.feed43 = (t, { glitch = 0 } = {}) => {
    const raw = K.canvas('feedRaw', 640, 480), out = K.canvas('feed43', 640, 480);
    const x = raw.getContext('2d');
    Corr.render(x, Corr.cctvCam(0, 0, 640, 480), t, { prints: true, w: 640, h: 480 });
    K.cctv(raw, out, t, { glitch });
    return out;
  };
  // CAM 03 enlarged to the whole 9:16 frame (a crop of the same camera)
  R.feed916 = (t, { shift = 0, vshift = 0 } = {}) => {
    const raw = K.canvas('feedRawP', 540, 960), out = K.canvas('feedP', 540, 960);
    const x = raw.getContext('2d');
    const vh = 1080, vw = vh * 4 / 3;
    Corr.render(x, Corr.cctvCam(-(vw - 540) / 2 + shift, -(vh - 960) / 2 + vshift, vw, vh), t, { prints: true, w: 540, h: 960 });
    K.cctv(raw, out, t, { osd: false });
    return out;
  };
  // CAM 04: the outside of the guard-room door, close on the knob (2-D, drawn small then processed)
  R.knobAngle = (t) => {
    // starts turning, strains, is let go after the bolt, tries twice, stops
    let a = 0;
    a += 0.62 * K.ease((t - ev.knobTurn0) / (ev.knobTurn1 - ev.knobTurn0));
    a += 0.035 * Math.sin(t * 31) * K.sm(ev.knobTurn0 + 0.4, ev.knobTurn1, t) * (1 - K.sm(ev.boltShut, ev.boltShut + 0.3, t));
    a -= 0.62 * K.sm(ev.boltShut + 0.1, ev.boltShut + 0.6, t) * 0.55; // eases back a little when the bolt shuts
    for (const r of ev.knobRattle) a += 0.16 * Math.exp(-Math.max(0, t - r) * 9) * (t >= r ? Math.sin((t - r) * 40) * 0.6 + 0.6 : 0);
    a *= 1 - K.sm(ev.knobStop - 0.25, ev.knobStop, t); // and then it is still
    return a;
  };
  R.feedKnob = (t) => {
    const raw = K.canvas('knobRaw', 480, 640), out = K.canvas('knobFeed', 480, 640);
    const x = raw.getContext('2d');
    const w = 480, h = 640;
    x.save();
    // door surface, lit from the corridor tube above-left
    const dg = x.createLinearGradient(0, 0, w, h);
    dg.addColorStop(0, '#9aa8a4'); dg.addColorStop(1, '#5d6a67');
    x.fillStyle = dg; x.fillRect(0, 0, w, h);
    // door edge + frame on the left
    x.fillStyle = '#3d4442'; x.fillRect(0, 0, 46, h);
    x.fillStyle = '#7d8784'; x.fillRect(46, 0, 10, h);
    // scuffs
    for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(40,40,40,${0.05 + 0.08 * U.hash(i, 2)})`; x.fillRect(60 + U.hash(i, 3) * 400, U.hash(i, 4) * h, 2 + U.hash(i, 5) * 20, 1 + U.hash(i, 6) * 3); }
    // the sign plate at the top
    x.fillStyle = '#e4e0d2'; x.fillRect(150, 40, 250, 96);
    x.fillStyle = '#1e2b33'; x.font = '700 62px "Noto Sans KR", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    G.decor(() => x.fillText('경비실', 275, 90));
    // floor strip at the bottom with the last two wet prints
    x.fillStyle = '#5c6260'; x.fillRect(0, h - 70, w, 70);
    x.fillStyle = '#7b807c'; for (let i = 0; i < 6; i++) x.fillRect(i * 90 + ((i % 2) * 10), h - 70, 88, 34);
    x.fillStyle = 'rgba(10,14,16,0.6)';
    for (const [px, rot] of [[250, 0.2], [330, -0.1]]) { x.save(); x.translate(px, h - 30); x.rotate(rot); x.scale(1, 0.35); x.beginPath(); x.ellipse(0, 20, 18, 26, 0, 0, K.TAU); x.ellipse(0, -28, 22, 30, 0, 0, K.TAU); x.fill(); for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(-16 + k * 8, -64 + Math.abs(k - 1) * 3, 6 - k * 0.6, 0, K.TAU); x.fill(); } x.restore(); }
    // the rose (backplate) and the knob
    const kx = 330, ky = 390, a = R.knobAngle(t);
    const rg = x.createRadialGradient(kx - 10, ky - 12, 4, kx, ky, 64);
    rg.addColorStop(0, '#e6d29a'); rg.addColorStop(0.7, '#a68b4c'); rg.addColorStop(1, '#5e4a22');
    x.fillStyle = 'rgba(0,0,0,0.35)'; x.beginPath(); x.ellipse(kx + 8, ky + 14, 66, 64, 0, 0, K.TAU); x.fill();
    x.fillStyle = rg; x.beginPath(); x.arc(kx, ky, 62, 0, K.TAU); x.fill();
    // knob body
    const kg = x.createRadialGradient(kx - 18 + 10 * Math.sin(a), ky - 20, 4, kx, ky, 50);
    kg.addColorStop(0, '#fff3cc'); kg.addColorStop(0.35, '#cdb172'); kg.addColorStop(1, '#6b5427');
    x.fillStyle = kg; x.beginPath(); x.arc(kx, ky, 48, 0, K.TAU); x.fill();
    // the keyhole slot turns with the knob
    x.save(); x.translate(kx, ky); x.rotate(a);
    x.fillStyle = '#2b2414'; x.beginPath(); x.ellipse(0, 0, 4, 13, 0, 0, K.TAU); x.fill();
    x.strokeStyle = 'rgba(255,240,200,0.6)'; x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 30, -1.2, -0.4); x.stroke();
    x.restore();
    // the corridor light falls from above-left
    const lg = x.createRadialGradient(80, -40, 40, 80, -40, 720);
    lg.addColorStop(0, 'rgba(255,255,255,0.18)'); lg.addColorStop(1, 'rgba(0,0,0,0.35)');
    x.fillStyle = lg; x.fillRect(0, 0, w, h);
    x.restore();
    K.cctv(raw, out, t, { cam: 'CAM 04', place: '경비실', osd: false });
    K.osd(out.getContext('2d'), 480, 250, t, 'CAM 04', '경비실', 27); // timestamp kept high: the subtitles live at the bottom
    return out;
  };

  // ---------- the monitor on the desk (screen rect given; draws bezel, speaker, LED and screen) ----------
  R.monitor = (ctx, sx, sy, sw, sh, screen, { on = 1, glare = 1 } = {}) => {
    const b = sw * 0.045, bb = sw * 0.11;
    // stand
    ctx.fillStyle = '#0c0e10'; ctx.fillRect(sx + sw * 0.43, sy + sh + bb, sw * 0.14, sh * 0.18);
    ctx.fillStyle = '#101316'; ctx.beginPath(); ctx.ellipse(sx + sw / 2, sy + sh + bb + sh * 0.19, sw * 0.24, sh * 0.035, 0, 0, K.TAU); ctx.fill();
    // bezel
    const bg = ctx.createLinearGradient(0, sy - b, 0, sy + sh + bb);
    bg.addColorStop(0, '#1d2126'); bg.addColorStop(1, '#0d0f12');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.roundRect(sx - b, sy - b, sw + 2 * b, sh + b + bb, b * 0.5); ctx.fill();
    ctx.strokeStyle = 'rgba(120,160,170,0.18)'; ctx.lineWidth = 2; ctx.stroke();
    // speaker grille on the chin
    ctx.fillStyle = '#05070a';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 22; c++) { ctx.beginPath(); ctx.arc(sx + sw * 0.62 + c * sw * 0.012, sy + sh + bb * 0.32 + r * bb * 0.18, sw * 0.0032, 0, K.TAU); ctx.fill(); }
    // power LED
    ctx.fillStyle = on > 0.5 ? '#3cf08a' : '#3a1210';
    ctx.beginPath(); ctx.arc(sx + sw * 0.94, sy + sh + bb * 0.5, sw * 0.006, 0, K.TAU); ctx.fill();
    if (on > 0.5) { ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, sx + sw * 0.94, sy + sh + bb * 0.5, sw * 0.03, [60, 240, 140], 0.5); ctx.globalCompositeOperation = 'source-over'; }
    // brand-less label
    ctx.fillStyle = 'rgba(150,160,170,0.25)'; ctx.fillRect(sx + sw * 0.47, sy + sh + bb * 0.42, sw * 0.06, sw * 0.008);
    // screen
    ctx.save();
    ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip();
    ctx.fillStyle = '#030405'; ctx.fillRect(sx, sy, sw, sh);
    if (on > 0) { ctx.globalAlpha = on; screen(ctx, sx, sy, sw, sh); ctx.globalAlpha = 1; }
    // glass glare
    const gg = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
    gg.addColorStop(0, `rgba(255,255,255,${0.05 * glare})`); gg.addColorStop(0.42, `rgba(255,255,255,${0.015 * glare})`); gg.addColorStop(0.5, 'rgba(255,255,255,0)'); gg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gg; ctx.fillRect(sx, sy, sw, sh);
    ctx.restore();
  };
  // the desk below the monitor, lit by the screen
  R.desk = (ctx, y, glow, cx) => {
    const dg = ctx.createLinearGradient(0, y, 0, H);
    dg.addColorStop(0, K.rgb(K.mul([42, 34, 28], 0.6 + 0.6 * glow))); dg.addColorStop(1, '#070605');
    ctx.fillStyle = dg; ctx.fillRect(-200, y, W + 400, H - y + 400);
    ctx.fillStyle = K.rgb(K.mul([110, 140, 150], 0.4 * glow), 0.6); ctx.fillRect(-200, y, W + 400, 3);
    // screen light pooled on the desk
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(cx, y + 30, 10, cx, y + 30, 640);
    g.addColorStop(0, `rgba(70,140,150,${0.32 * glow})`); g.addColorStop(1, 'rgba(70,140,150,0)');
    ctx.save(); ctx.translate(cx, y + 30); ctx.scale(1, 0.32); ctx.translate(-cx, -(y + 30)); ctx.fillStyle = g; ctx.fillRect(cx - 700, y - 700, 1400, 1400); ctx.restore();
    ctx.globalCompositeOperation = 'source-over';
  };
  // logbook, pen and a mug: small things that make the room real
  R.props = (ctx, y, glow) => {
    const L = (c, k = 1) => K.rgb(K.mul(c, (0.35 + 0.9 * glow) * k));
    // logbook (open), seen at a low angle
    ctx.save(); ctx.translate(250, y + 150); ctx.transform(1, 0, -0.35, 0.42, 0, 0);
    ctx.fillStyle = L([30, 40, 60]); ctx.fillRect(-190, -150, 380, 300);
    ctx.fillStyle = L([150, 150, 140]); ctx.fillRect(-182, -142, 180, 284); ctx.fillRect(2, -142, 180, 284);
    ctx.strokeStyle = L([60, 80, 120], 0.8); ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-170, -110 + i * 28); ctx.lineTo(-20, -110 + i * 28); ctx.moveTo(14, -110 + i * 28); ctx.lineTo(164, -110 + i * 28); ctx.stroke(); }
    ctx.strokeStyle = L([40, 40, 50]); ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); for (let k = 0; k < 12; k++) ctx.lineTo(-165 + k * 11, -114 + i * 28 + Math.sin(k * 1.7 + i) * 3); ctx.stroke(); }
    ctx.restore();
    // pen
    ctx.save(); ctx.translate(420, y + 230); ctx.rotate(-0.35); ctx.fillStyle = L([20, 20, 24]); ctx.fillRect(-90, -6, 180, 12); ctx.fillStyle = L([160, 160, 170]); ctx.fillRect(80, -5, 18, 10); ctx.restore();
    // mug
    const mx = 860, my = y + 120;
    ctx.fillStyle = L([150, 40, 40], 0.7); ctx.fillRect(mx - 60, my - 120, 120, 130);
    ctx.beginPath(); ctx.ellipse(mx, my + 10, 60, 16, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = L([60, 20, 18]); ctx.beginPath(); ctx.ellipse(mx, my - 120, 60, 16, 0, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = L([150, 40, 40], 0.6); ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(mx + 66, my - 58, 30, -1.3, 1.3); ctx.stroke();
    ctx.fillStyle = `rgba(120,200,210,${0.25 * glow})`; ctx.fillRect(mx - 56, my - 110, 10, 110);
  };
  // the dark wall behind the monitor with the screen's spill
  R.wall = (ctx, cx, cy, glow) => {
    ctx.fillStyle = '#07090c'; ctx.fillRect(-200, -200, W + 400, H + 400);
    ctx.globalCompositeOperation = 'lighter';
    K.glow(ctx, cx, cy, 980, [40, 90, 100], 0.42 * glow);
    ctx.globalCompositeOperation = 'source-over';
    // a pinned duty roster and a wall clock, barely there
    ctx.fillStyle = K.rgb(K.mul([150, 150, 140], 0.25 * glow + 0.04)); ctx.fillRect(cx + 330, cy - 690, 150, 200);
    ctx.fillStyle = K.rgb(K.mul([60, 60, 60], 0.25 * glow + 0.04)); for (let i = 0; i < 7; i++) ctx.fillRect(cx + 345, cy - 665 + i * 24, 110, 6);
    ctx.strokeStyle = K.rgb(K.mul([150, 150, 150], 0.3 * glow + 0.05)); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx - 330, cy - 620, 70, 0, K.TAU); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 330, cy - 620); ctx.lineTo(cx - 330 + 40, cy - 640); ctx.moveTo(cx - 330, cy - 620); ctx.lineTo(cx - 330 - 10, cy - 670); ctx.stroke();
  };

  // ---------- shots ----------
  const SCX = W / 2, SCY = 700, SW = 900, SH = 675;
  R.monitorWide = (ctx, t, s) => {
    const u = (t - s.t) / (s.end - s.t);
    const z = 1.0 + 0.2 * K.ease(u), hd = K.hand(t, 0.5);
    ctx.save();
    ctx.translate(SCX + hd.x, SCY + hd.y); ctx.scale(z, z); ctx.rotate(hd.r); ctx.translate(-SCX, -SCY);
    R.wall(ctx, SCX, SCY, 1);
    R.desk(ctx, SCY + SH / 2 + 260, 1, SCX);
    R.monitor(ctx, SCX - SW / 2, SCY - SH / 2, SW, SH, (c, x, y, w, h) => c.drawImage(R.feed43(t), x, y, w, h));
    R.props(ctx, SCY + SH / 2 + 260, 1);
    ctx.restore();
  };
  R.cctvFull = (ctx, t, s) => {
    const u = (t - s.t) / (s.end - s.t);
    const z = 1.02 + 0.08 * K.ease(u);
    ctx.save();
    ctx.translate(W * 0.62, H * 0.62); ctx.scale(z, z); ctx.translate(-W * 0.62, -H * 0.62);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(R.feed916(t, { shift: -90, vshift: -150 }), 0, 0, W, H);
    ctx.restore();
    ctx.save(); ctx.translate(30, 250); K.osd(ctx, W - 200, H - 980, t, 'CAM 03', '1F 복도', 44); ctx.restore();
    // the screen's own texture: a faint pixel grid and curvature shade
    ctx.fillStyle = 'rgba(0,0,0,0.10)'; for (let x = 0; x < W; x += 4) ctx.fillRect(x, 0, 1, H);
  };
  R.pov = (ctx, t, s) => {
    // keyframes: open the door, lean out, look down at the floor, look back up the empty corridor
    const k = (a, b) => K.ease((t - a) / (b - a));
    const lean = k(15.0, 16.1);
    let yaw = -0.42 + 0.3 * lean, pitch = -0.04;
    const down = k(16.15, 17.0), up = k(17.45, 18.7);
    yaw += 0.02 * down - 0.04 * up; pitch += -0.8 * down + 0.78 * up;
    const hd = K.hand(t, 1.2, 9);
    const cam = K.cam({ pos: [1.52 - 0.32 * lean, 1.6 - 0.04 * down, 1.05 + 0.05 * up], yaw: yaw + hd.x * 0.0015, pitch: pitch + hd.y * 0.0015, roll: hd.r, fov: 72, vw: W, vh: H });
    Corr.render(ctx, cam, t, { prints: false, w: W, h: H });
    // the doorway: dark jambs at the edges slide away as she leans out
    const j = 1 - lean;
    ctx.fillStyle = '#050607';
    ctx.fillRect(0, 0, W * (0.12 * j), H);
    ctx.fillRect(W - W * (0.1 * j), 0, W * 0.1 * j, H);
    // the door swings open (its dark inner face moves off to the right)
    const op = K.ease((t - s.t) / 0.9);
    if (op < 1) {
      const x0 = W * 0.12 + op * W * 0.95;
      ctx.fillStyle = '#0b0d0f';
      ctx.beginPath(); ctx.moveTo(x0, -60 * op); ctx.lineTo(W + 400, -260 * op); ctx.lineTo(W + 400, H + 260 * op); ctx.lineTo(x0, H + 60 * op); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(170,200,210,0.35)'; ctx.fillRect(x0 - 3, 0, 4, H);
    }
  };
  R.knob = (ctx, t, s) => {
    const u = (t - s.t) / (s.end - s.t);
    const z = 1.0 + 0.35 * K.ease(K.cl((t - s.t - 0.6) / (s.end - s.t - 0.6)));
    const hd = K.hand(t, 0.4, 5);
    ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W / 2 + hd.x, H * 0.46 + hd.y); ctx.scale(z, z); ctx.translate(-W / 2, -H * 0.46);
    // the monitor fills the frame: a 3:4 feed (CAM 04 is set to corridor format) with the bezel at the edges
    const sw = 840, sh = 1120, sx = (W - sw) / 2, sy = H * 0.46 - sh / 2;
    R.monitor(ctx, sx, sy, sw, sh, (c, x, y, w, h) => c.drawImage(R.feedKnob(t), x, y, w, h), { glare: 0.6 });
    ctx.restore();
  };
  R.knobStop = R.knob;

  globalThis.Room = R;
})();
