// TAPAK BASAH: inside the guard room. Shots: latch, under, speaker, plug.
(function () {
  const { W, H, ev, LOOK } = SCORE;
  const I = {};
  const GL = LOOK.guard;

  // ---------- the guard's hand (dark-blue jacket cuff), in shadow with a cool rim from the monitor ----------
  // pose 'pinch': thumb and index meet at the origin; the forearm comes from `dir` (radians, toward the elbow)
  I.hand = (ctx, x, y, { s = 1, dir = 2.4, pose = 'pinch', light = 1, open = 0 } = {}) => {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(dir - Math.PI); ctx.scale(s, s);
    // local frame: +x points from the wrist toward the fingertips; the grip point is at (0, 0)
    const skin = K.hex(GL.skin);
    const sk = (k) => K.rgb(K.mul(skin, k * light));
    // sleeve
    const sg = ctx.createLinearGradient(0, -90, 0, 90);
    sg.addColorStop(0, K.rgb(K.mul(K.hex(GL.jacketHi), 0.8 * light))); sg.addColorStop(1, K.rgb(K.mul(K.hex(GL.jacket), 0.35 * light)));
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.moveTo(-200, -78); ctx.lineTo(-560, -110); ctx.lineTo(-560, 120); ctx.lineTo(-200, 82); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.rgb(K.mul(K.hex(GL.jacket), 0.5 * light)); ctx.beginPath(); ctx.roundRect(-226, -84, 40, 168, 12); ctx.fill();
    // wrist and back of the hand
    const hg = ctx.createLinearGradient(0, -70, 0, 80);
    hg.addColorStop(0, sk(0.95)); hg.addColorStop(0.55, sk(0.62)); hg.addColorStop(1, sk(0.32));
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(-200, -56);
    ctx.bezierCurveTo(-150, -64, -100, -70, -55, -58);
    ctx.bezierCurveTo(-30, -50, -18, -30, -14, -12);
    ctx.lineTo(-20, 24);
    ctx.bezierCurveTo(-40, 64, -90, 70, -140, 62);
    ctx.bezierCurveTo(-170, 58, -190, 56, -200, 56);
    ctx.closePath(); ctx.fill();
    if (pose === 'pinch' || pose === 'grip') {
      // curled middle, ring and little fingers under the palm
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = sk(0.5 - i * 0.07);
        ctx.beginPath(); ctx.ellipse(-46 - i * 26, 50 + i * 4, 26, 19, 0.3, 0, K.TAU); ctx.fill();
        ctx.strokeStyle = sk(0.28); ctx.lineWidth = 2; ctx.stroke();
      }
      // index finger: over the top to the grip point
      ctx.strokeStyle = sk(0.85); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 30;
      ctx.beginPath(); ctx.moveTo(-60, -40); ctx.quadraticCurveTo(-18 + open * 20, -52 - open * 20, 6 + open * 30, -14 - open * 24); ctx.stroke();
      ctx.strokeStyle = sk(1.05); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-56, -50); ctx.quadraticCurveTo(-20 + open * 20, -62 - open * 20, 4 + open * 30, -24 - open * 24); ctx.stroke();
      // thumb: from below
      ctx.strokeStyle = sk(0.7); ctx.lineWidth = 30;
      ctx.beginPath(); ctx.moveTo(-96, 30); ctx.quadraticCurveTo(-30, 44 + open * 10, 4 + open * 24, 14 + open * 22); ctx.stroke();
      // nails
      ctx.fillStyle = sk(1.15);
      ctx.beginPath(); ctx.ellipse(8 + open * 30, -16 - open * 24, 10, 7, 0.6, 0, K.TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(6 + open * 24, 14 + open * 22, 9, 7, -0.4, 0, K.TAU); ctx.fill();
    }
    if (pose === 'grip') {
      // a fist closed round an object: knuckles in a row
      ctx.fillStyle = sk(0.8);
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(-20 - i * 4, -40 + i * 28, 22, 16, 0, 0, K.TAU); ctx.fill(); }
    }
    // the cool rim light along the top edge
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = `rgba(110,170,190,${0.35 * light})`; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-200, -58); ctx.bezierCurveTo(-150, -66, -100, -72, -55, -60); ctx.stroke();
    ctx.restore();
  };

  // ---------- latch: the bolt is slid shut while the knob above still turns ----------
  I.latch = (ctx, t, s) => {
    const hd = K.hand(t, 0.8, 21);
    ctx.save();
    ctx.translate(hd.x, hd.y);
    // door surface lit from the left by the monitor
    const dg = ctx.createLinearGradient(0, 0, W, 0);
    dg.addColorStop(0, '#3e5052'); dg.addColorStop(0.6, '#1d2627'); dg.addColorStop(1, '#0d1213');
    ctx.fillStyle = dg; ctx.fillRect(-60, -60, W + 120, H + 120);
    // paint wear and a vertical panel groove
    for (let i = 0; i < 70; i++) { ctx.fillStyle = `rgba(0,0,0,${0.06 + 0.1 * U.hash(i, 11)})`; ctx.fillRect(U.hash(i, 12) * W * 0.8, U.hash(i, 13) * H, 2 + U.hash(i, 14) * 30, 1 + U.hash(i, 15) * 4); }
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(110, 0, 6, H);
    // the door edge, the gap and the frame on the right
    const ex = 840;
    ctx.fillStyle = '#060808'; ctx.fillRect(ex, -60, 12, H + 120);
    const fg = ctx.createLinearGradient(ex, 0, W, 0); fg.addColorStop(0, '#202829'); fg.addColorStop(1, '#0a0d0d');
    ctx.fillStyle = fg; ctx.fillRect(ex + 12, -60, W, H + 120);
    // the inside knob, high up, still turning
    const ka = Room.knobAngle(t);
    const kx = 680, ky = 470;
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.arc(kx + 12, ky + 16, 92, 0, K.TAU); ctx.fill();
    const rg = ctx.createRadialGradient(kx - 30, ky - 30, 6, kx, ky, 90);
    rg.addColorStop(0, '#9ab0b0'); rg.addColorStop(0.6, '#5a5034'); rg.addColorStop(1, '#221c10');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(kx, ky, 88, 0, K.TAU); ctx.fill();
    const kg = ctx.createRadialGradient(kx - 26 + 14 * Math.sin(ka), ky - 26, 4, kx, ky, 66);
    kg.addColorStop(0, '#d7e6e4'); kg.addColorStop(0.3, '#8a7c52'); kg.addColorStop(1, '#2a2312');
    ctx.fillStyle = kg; ctx.beginPath(); ctx.arc(kx, ky, 64, 0, K.TAU); ctx.fill();
    // the thumb-turn on the inside knob shows the rotation
    ctx.save(); ctx.translate(kx, ky); ctx.rotate(ka);
    ctx.fillStyle = '#1a160c'; ctx.beginPath(); ctx.roundRect(-9, -34, 18, 68, 8); ctx.fill();
    ctx.fillStyle = 'rgba(200,220,220,0.5)'; ctx.fillRect(-7, -32, 4, 64);
    ctx.restore();
    // the barrel bolt
    const by = 1030;
    const p = K.cl((t - (ev.boltShut - 0.33)) / 0.33);
    const slide = p * p; // accelerates into the keeper
    const turn = K.ease((t - ev.boltShut - 0.02) / 0.18); // the handle drops into its notch
    // mounting plate
    const pg = ctx.createLinearGradient(0, by - 50, 0, by + 50); pg.addColorStop(0, '#8d9a98'); pg.addColorStop(1, '#3c4443');
    ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(398, by - 40, 380, 92);
    ctx.fillStyle = pg; ctx.fillRect(390, by - 46, 380, 92);
    for (const sx of [420, 740]) { ctx.fillStyle = '#2b302f'; ctx.beginPath(); ctx.arc(sx, by - 24, 7, 0, K.TAU); ctx.arc(sx, by + 24, 7, 0, K.TAU); ctx.fill(); }
    // keeper on the frame
    ctx.fillStyle = '#3d4544'; ctx.fillRect(ex + 30, by - 40, 90, 80); ctx.fillStyle = '#121616'; ctx.fillRect(ex + 30, by - 16, 60, 32);
    // the rod
    const rx0 = 450 + 230 * slide, rx1 = rx0 + 330;
    const rodg = ctx.createLinearGradient(0, by - 16, 0, by + 16); rodg.addColorStop(0, '#d5e2e0'); rodg.addColorStop(0.5, '#7b8786'); rodg.addColorStop(1, '#2c3231');
    ctx.fillStyle = rodg; ctx.fillRect(rx0, by - 15, rx1 - rx0, 30);
    // guides over the rod
    for (const gx of [470, 650]) { ctx.fillStyle = '#4c5554'; ctx.fillRect(gx, by - 24, 46, 48); ctx.fillStyle = 'rgba(210,225,225,0.4)'; ctx.fillRect(gx, by - 24, 46, 5); }
    // the handle (a short stem) - up while sliding, down (towards us, foreshortened) once shut
    const hx = rx0 + 120, hy = by;
    const hl = 90 * (1 - 0.65 * turn);
    ctx.strokeStyle = '#9aa8a6'; ctx.lineWidth = 22; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx, hy - hl); ctx.stroke();
    ctx.fillStyle = '#c2cfcd'; ctx.beginPath(); ctx.arc(hx, hy - hl, 20, 0, K.TAU); ctx.fill();
    // the hand: reaches in, pinches the handle, slides it home
    const reach = K.ease((t - 24.15) / 0.75);
    const hxp = K.lerp(-200, hx, reach), hyp = K.lerp(H + 100, hy - hl, reach);
    I.hand(ctx, hxp + 6, hyp + 4, { s: 1.15, dir: 2.55, pose: 'pinch', light: 0.95, open: 0.4 * (1 - K.sm(24.7, 24.95, t)) + 0.5 * K.sm(ev.boltShut + 0.25, ev.boltShut + 0.5, t) });
    ctx.restore();
  };

  // ---------- under: floor level, the photo slides in through the gap of light ----------
  I.under = (ctx, t, s) => {
    const u = (t - s.t) / (s.end - s.t);
    const hd = K.hand(t, 0.5, 31);
    const cam = K.cam({ pos: [0.02 + hd.x * 0.0006, 0.075, -0.95 + 0.22 * K.ease(u)], yaw: hd.x * 0.0006, pitch: -0.17 + hd.y * 0.0005, fov: 40, vw: W, vh: H });
    ctx.fillStyle = '#020303'; ctx.fillRect(0, 0, W, H);
    // floor: dark vinyl tiles, picking up the strip of light under the door
    const fd = 0.06;
    for (let z = -1.5; z < 0 - 1e-6; z += fd) for (let x = -1.2; x < 1.2 - 1e-6; x += fd) {
      const cx = x + fd / 2, cz = z + fd / 2;
      const spill = Math.exp(-((cz) * (cz)) / 0.09) * Math.exp(-(cx * cx) / 0.18);
      const v = 0.05 + 0.6 * spill;
      const chk = (Math.floor((x + 3) / 0.3) + Math.floor((z + 3) / 0.3)) % 2 ? 1 : 0.86;
      K.poly3(ctx, cam, [[x, 0, z], [x + fd, 0, z], [x + fd, 0, z + fd], [x, 0, z + fd]], K.rgb(K.mul([60, 72, 72], v * chk * 1.4)));
    }
    // wall and door (unlit side)
    K.poly3(ctx, cam, [[-3, 3, 0.04], [3, 3, 0.04], [3, 0, 0.04], [-3, 0, 0.04]], '#0a0c0d', false);
    // the strip of light under the door, with two shadows that stand there for a moment
    const feet = K.sm(29.3, 29.8, t) * (1 - K.sm(30.4, 30.9, t));
    const gapY = 0.016;
    const strip = (x0, x1, a) => K.poly3(ctx, cam, [[x0, gapY, 0.02], [x1, gapY, 0.02], [x1, 0, 0.02], [x0, 0, 0.02]], `rgba(196,224,236,${a})`, false);
    const segs = 160;
    for (let i = 0; i < segs; i++) {
      const x0 = -0.46 + (0.92 * i) / segs, x1 = x0 + 0.92 / segs, xc = (x0 + x1) / 2;
      const shadow = feet * (Math.exp(-((xc + 0.09) ** 2) / 0.0028) + Math.exp(-((xc - 0.1) ** 2) / 0.0028));
      strip(x0, x1 + 0.001, 0.95 * (1 - 0.92 * Math.min(1, shadow)));
    }
    // door slab above the gap
    K.poly3(ctx, cam, [[-0.46, 2.1, 0.0], [0.46, 2.1, 0.0], [0.46, gapY, 0.0], [-0.46, gapY, 0.0]], '#101516', false);
    ctx.globalCompositeOperation = 'lighter';
    const c0 = cam.pt([0, gapY * 0.5, 0.02]);
    if (c0) {
      // the light spills along the glossy floor toward us
      const g = ctx.createLinearGradient(0, c0[1], 0, H);
      g.addColorStop(0, `rgba(150,190,205,${0.4 * (1 - 0.6 * feet)})`); g.addColorStop(0.25, 'rgba(90,130,150,0.12)'); g.addColorStop(1, 'rgba(60,90,100,0)');
      const l = cam.pt([-0.46, 0, 0.0]), r = cam.pt([0.46, 0, 0.0]);
      if (l && r) {
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(l[0], c0[1]); ctx.lineTo(r[0], c0[1]); ctx.lineTo(r[0] + (r[0] - W / 2) * 1.6, H); ctx.lineTo(l[0] + (l[0] - W / 2) * 1.6, H); ctx.closePath(); ctx.fill();
        K.glow(ctx, c0[0], c0[1], (r[0] - l[0]) * 0.7, [170, 210, 225], 0.35 * (1 - 0.5 * feet));
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    // the photo: slides out from under the door and comes to rest, face down, half soaked
    const sp = K.cl((t - ev.slide0) / (ev.slide1 - ev.slide0));
    if (sp > 0) {
      const e = 1 - Math.pow(1 - sp, 2.4);
      const zf = 0.06 - 0.5 * e, rot = 0.18 * e, cx = 0.04 + 0.06 * e;
      const corners = [[-0.076, -0.051], [0.076, -0.051], [0.076, 0.051], [-0.076, 0.051]].map(([a, b]) => [cx + a * Math.cos(rot) - b * Math.sin(rot), 0.0015, zf + a * Math.sin(rot) + b * Math.cos(rot)]);
      // clip what is still behind the door
      const clipZ = (pts) => { const out = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; const ia = a[2] <= 0, ib = b[2] <= 0; if (ia) out.push(a); if (ia !== ib) { const k = (0 - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * k, a[1], 0]); } } return out; };
      const vis = clipZ(corners);
      // the wet trail it leaves
      const tb = clipZ([[cx - 0.07, 0.001, zf + 0.03], [cx + 0.07, 0.001, zf + 0.03], [cx + 0.07, 0.001, 0.0], [cx - 0.07, 0.001, 0.0]]);
      if (tb.length > 2 && K.path3(ctx, cam, tb)) { ctx.fillStyle = 'rgba(150,190,205,0.18)'; ctx.fill(); }
      if (vis.length > 2 && K.path3(ctx, cam, vis)) {
        ctx.fillStyle = '#c9cdc8'; ctx.fill();
        // wet half: darker, translucent
        const half = clipZ(corners.map((p, i) => p)).filter(() => true);
        ctx.save(); ctx.clip();
        const a = cam.pt(corners[0]), b = cam.pt(corners[1]);
        if (a && b) { ctx.fillStyle = 'rgba(70,80,82,0.55)'; ctx.fillRect(Math.min(a[0], b[0]) - 200, 0, Math.abs(b[0] - a[0]) * 0.55 + 200, H); }
        ctx.restore();
        ctx.strokeStyle = 'rgba(220,240,245,0.6)'; ctx.lineWidth = 2; ctx.stroke();
      }
    }
  };

  // ---------- speaker: the monitor's grille counts ----------
  I.speaker = (ctx, t, s) => {
    const u = (t - s.t) / (s.end - s.t);
    const z = 1.0 + 0.3 * K.ease(u);
    const words = [76.10, 77.42, 78.49];
    const hit = words.reduce((m, w) => Math.max(m, t >= w ? Math.exp(-(t - w) * 5) : 0), 0);
    const hd = K.hand(t, 0.5, 41);
    ctx.fillStyle = '#030405'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.translate(W * 0.55 + hd.x, H * 0.62 + hd.y); ctx.scale(z, z); ctx.translate(-W * 0.55, -H * 0.62);
    // the screen corner, top-left of the frame
    const sx = -260, sy = -120, sw = 1150, sh = 860;
    ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip();
    ctx.drawImage(Room.feed43(t, { glitch: hit * 1.5 }), sx, sy, sw, sh);
    ctx.restore();
    // bezel (thick bottom chin with the grille)
    const bg = ctx.createLinearGradient(0, sy + sh, 0, H);
    bg.addColorStop(0, '#1b1f23'); bg.addColorStop(1, '#090a0c');
    ctx.fillStyle = bg; ctx.fillRect(sx - 100, sy + sh, W + 400, H);
    ctx.fillRect(sx + sw, sy - 200, 400, sh + 400);
    ctx.fillStyle = 'rgba(130,170,180,0.2)'; ctx.fillRect(sx, sy + sh, sw + 2, 3); ctx.fillRect(sx + sw, sy, 3, sh);
    // grille
    const gx = 260, gy = sy + sh + 140;
    for (let r = 0; r < 7; r++) for (let c = 0; c < 15; c++) {
      const px = gx + c * 38 + (r % 2) * 19, py = gy + r * 34;
      ctx.fillStyle = '#020203'; ctx.beginPath(); ctx.arc(px, py, 10, 0, K.TAU); ctx.fill();
      ctx.fillStyle = 'rgba(120,160,170,0.12)'; ctx.beginPath(); ctx.arc(px, py - 3, 10, Math.PI * 1.15, Math.PI * 1.85); ctx.fill();
    }
    // the light from the screen on the chin
    ctx.globalCompositeOperation = 'lighter';
    K.glow(ctx, sx + sw * 0.6, sy + sh, 520, [50, 110, 120], 0.25);
    // LED: flickers with every number
    const ledOn = 1 - 0.85 * hit;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = K.rgb(K.mix([40, 30, 20], [60, 240, 140], ledOn)); ctx.beginPath(); ctx.arc(900, gy + 100, 12, 0, K.TAU); ctx.fill();
    ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, 900, gy + 100, 70, [60, 240, 140], 0.6 * ledOn); ctx.globalCompositeOperation = 'source-over';
    ctx.restore();
  };

  // ---------- plug: the cable is pulled; the room goes dark ----------
  I.plug = (ctx, t, s) => {
    const on = t < ev.unplug ? 1 : 0;
    const dt = t - ev.unplug;
    const hd = K.hand(t, 0.7, 51);
    ctx.save(); ctx.translate(hd.x, hd.y);
    // wall and floor under the desk
    ctx.fillStyle = '#050607'; ctx.fillRect(-60, -60, W + 120, H + 120);
    const wall = ctx.createLinearGradient(0, 180, 0, 900);
    wall.addColorStop(0, K.rgb(K.mul([60, 110, 120], 0.55 * on + 0.04))); wall.addColorStop(1, K.rgb(K.mul([30, 50, 56], 0.4 * on + 0.03)));
    ctx.fillStyle = wall; ctx.fillRect(-60, -60, W + 120, 960);
    ctx.fillStyle = K.rgb(K.mul([40, 52, 54], 0.5 * on + 0.06)); ctx.fillRect(-60, 900, W + 120, 30); // skirting
    const fl = ctx.createLinearGradient(0, 930, 0, H);
    fl.addColorStop(0, K.rgb(K.mul([42, 50, 50], 0.6 * on + 0.05))); fl.addColorStop(1, '#030404');
    ctx.fillStyle = fl; ctx.fillRect(-60, 930, W + 120, H);
    // the desk's underside casting a shadow at the top
    const ug = ctx.createLinearGradient(0, 0, 0, 300); ug.addColorStop(0, '#010202'); ug.addColorStop(1, 'rgba(1,2,2,0)'); ctx.fillStyle = ug; ctx.fillRect(-60, -60, W + 120, 360);
    // power strip on the floor
    const px = 170, py = 1010;
    ctx.fillStyle = K.rgb(K.mul([190, 195, 190], 0.55 * on + 0.1)); ctx.beginPath(); ctx.roundRect(px, py, 760, 150, 30); ctx.fill();
    ctx.fillStyle = K.rgb(K.mul([120, 125, 120], 0.55 * on + 0.08)); ctx.fillRect(px + 10, py + 110, 740, 34);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = '#0e1010'; ctx.beginPath(); ctx.arc(px + 260 + i * 130, py + 60, 38, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#2a2d2d'; ctx.beginPath(); ctx.arc(px + 248 + i * 130, py + 60, 6, 0, K.TAU); ctx.arc(px + 272 + i * 130, py + 60, 6, 0, K.TAU); ctx.fill(); }
    // the strip's switch stays lit red
    ctx.fillStyle = '#ff3b30'; ctx.beginPath(); ctx.roundRect(px + 60, py + 34, 90, 54, 10); ctx.fill();
    ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, px + 105, py + 60, 160, [255, 60, 40], 0.35); ctx.globalCompositeOperation = 'source-over';
    // the monitor plug and its cable
    const pull = dt < 0 ? 0 : 1 - Math.exp(-dt * 7);
    const plx = px + 390 + 190 * pull, ply = py + 40 - 640 * pull - 120 * Math.sin(Math.min(1, dt * 2) * Math.PI) * (dt > 0 ? 1 : 0);
    const swing = dt > 0 ? Math.sin(dt * 9) * Math.exp(-dt * 1.8) * 90 : 0;
    ctx.strokeStyle = '#08090a'; ctx.lineWidth = 26; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(plx, ply - 30); ctx.bezierCurveTo(plx + swing, ply - 300, 640 + swing * 0.5, 300, 760, -100); ctx.stroke();
    ctx.strokeStyle = K.rgb(K.mul([90, 140, 150], 0.5 * on + 0.08)); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(plx - 8, ply - 30); ctx.bezierCurveTo(plx - 8 + swing, ply - 300, 632 + swing * 0.5, 300, 752, -100); ctx.stroke();
    ctx.save(); ctx.translate(plx, ply); ctx.rotate(0.15 * pull + swing * 0.002);
    ctx.fillStyle = '#121416'; ctx.beginPath(); ctx.roundRect(-46, -60, 92, 100, 16); ctx.fill();
    ctx.fillStyle = K.rgb(K.mul([120, 170, 180], 0.4 * on + 0.06)); ctx.fillRect(-46, -60, 6, 100);
    if (pull > 0.05) { ctx.fillStyle = '#9a9c9c'; ctx.fillRect(-20, 40, 8, 26); ctx.fillRect(12, 40, 8, 26); }
    ctx.restore();
    // the hand reaches in, grips, yanks
    const reach = K.ease((t - 79.55) / 0.8);
    const gxp = K.lerp(W + 300, plx + 10, reach), gyp = K.lerp(-300, ply - 40, reach);
    I.hand(ctx, gxp, gyp, { s: 1.2, dir: -0.9, pose: 'grip', light: 0.55 * on + 0.25, open: 0 });
    ctx.restore();
    // after the pull, the only light left comes from under the door (left)
    if (!on) { ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, -80, H * 0.7, 700, [70, 100, 120], 0.12); ctx.globalCompositeOperation = 'source-over'; }
  };

  globalThis.Inside = I;
})();
