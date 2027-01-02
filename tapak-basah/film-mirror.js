// TAPAK BASAH: the dark monitor. The camera leaves the screen for the guard's shoulder; in the black glass
// the sister appears behind the chair with wet hair stuck to her face, a hand that is not hers rests on her
// shoulder, she puts a finger to her lips, a head behind her tilts. Then the guard's face, holding her breath.
// No creature's face is ever shown: a silhouette, fingers, hair.
(function () {
  const { W, H, ev, LOOK } = SCORE;
  const M = {};
  const GL = LOOK.guard, SL = LOOK.sister;

  // ---------- the guard's face, front view (used full size and, dimmed, in the reflection) ----------
  // o: s (scale), light (0..1), wide (eyes 0..1), look (-1..1 iris shift), tear (0..1), breath (0..1), lit (+1 right)
  M.guardFace = (ctx, x, y, o = {}) => {
    const { s = 1, light = 1, wide = 0.4, look = 0, tear = 0, breath = 0, tremor = 0, t = 0 } = o;
    const skin = K.hex(GL.skin);
    const sk = (k) => K.rgb(K.mul(skin, k * light));
    ctx.save();
    ctx.translate(x + tremor * K.n1(t * 23, 3) * 1.5, y + tremor * K.n1(t * 21, 4) * 1.2 - breath * 6); ctx.scale(s, s);
    // neck and jacket
    ctx.fillStyle = sk(0.32); ctx.beginPath(); ctx.moveTo(-92, 230); ctx.lineTo(-104, 400); ctx.lineTo(104, 400); ctx.lineTo(92, 230); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(20,10,12,0.5)'; ctx.beginPath(); ctx.ellipse(0, 262, 110, 40, 0, 0, K.TAU); ctx.fill();
    const jg = ctx.createLinearGradient(-400, 0, 400, 0); jg.addColorStop(0, K.rgb(K.mul(K.hex(GL.jacket), 0.4 * light))); jg.addColorStop(1, K.rgb(K.mul(K.hex(GL.jacketHi), 0.9 * light)));
    ctx.fillStyle = jg; ctx.beginPath(); ctx.moveTo(-460, 900); ctx.bezierCurveTo(-450, 480, -300, 400, -130, 350); ctx.lineTo(-62, 500); ctx.lineTo(0, 400); ctx.lineTo(62, 500); ctx.lineTo(130, 350); ctx.bezierCurveTo(300, 400, 450, 480, 460, 900); ctx.closePath(); ctx.fill();
    ctx.fillStyle = K.rgb(K.mul(K.hex(GL.shirt), 0.45 * light)); ctx.beginPath(); ctx.moveTo(-104, 345); ctx.lineTo(-62, 500); ctx.lineTo(0, 400); ctx.lineTo(62, 500); ctx.lineTo(104, 345); ctx.lineTo(0, 385); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = K.rgb(K.mul(K.hex(GL.jacketHi), 1.1 * light)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(130, 350); ctx.lineTo(62, 500); ctx.stroke();
    // hair behind the head
    ctx.fillStyle = K.rgb(K.mul(K.hex(GL.hair), 1)); ctx.beginPath(); ctx.ellipse(0, -40, 238, 300, 0, 0, K.TAU); ctx.fill();
    // ears
    ctx.fillStyle = sk(0.2); ctx.beginPath(); ctx.ellipse(-194, 34, 18, 40, 0.1, 0, K.TAU); ctx.fill(); ctx.fillStyle = sk(0.7); ctx.beginPath(); ctx.ellipse(194, 34, 18, 40, -0.1, 0, K.TAU); ctx.fill();
    // face
    const face = new Path2D('M-190,-60 C-200,60 -185,170 -120,245 C-80,290 -40,306 0,308 C40,306 80,290 120,245 C185,170 200,60 190,-60 C185,-200 100,-252 0,-256 C-100,-252 -185,-200 -190,-60 Z');
    const fg = ctx.createLinearGradient(-200, 0, 200, 0);
    fg.addColorStop(0, sk(0.16)); fg.addColorStop(0.42, sk(0.42)); fg.addColorStop(0.75, sk(0.82)); fg.addColorStop(1, sk(1.0));
    ctx.fillStyle = fg; ctx.fill(face);
    ctx.save(); ctx.clip(face);
    // modelling: cheekbones, eye sockets, under the jaw, the shadow side of the nose
    const shade = (cx, cy, rx, ry, a) => { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry)); g.addColorStop(0, `rgba(40,20,20,${a})`); g.addColorStop(1, 'rgba(40,20,20,0)'); ctx.save(); ctx.translate(cx, cy); ctx.scale(rx / Math.max(rx, ry), ry / Math.max(rx, ry)); ctx.translate(-cx, -cy); ctx.fillStyle = g; ctx.fillRect(cx - Math.max(rx, ry), cy - Math.max(rx, ry), 2 * Math.max(rx, ry), 2 * Math.max(rx, ry)); ctx.restore(); };
    const lightUp = (cx, cy, rx, ry, a) => { ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx); g.addColorStop(0, `rgba(170,200,225,${a * light})`); g.addColorStop(1, 'rgba(170,200,225,0)'); ctx.save(); ctx.translate(cx, cy); ctx.scale(1, ry / rx); ctx.translate(-cx, -cy); ctx.fillStyle = g; ctx.fillRect(cx - rx, cy - rx, 2 * rx, 2 * rx); ctx.restore(); ctx.globalCompositeOperation = 'source-over'; };
    shade(-88, 8, 80, 50, 0.32); shade(88, 8, 80, 50, 0.2);
    shade(-150, 140, 80, 140, 0.35); shade(0, 300, 160, 50, 0.3);
    shade(-28, 80, 30, 70, 0.28);
    lightUp(120, 90, 90, 70, 0.35); lightUp(40, -150, 120, 60, 0.18); lightUp(22, 60, 16, 70, 0.25);
    ctx.restore();
    // nose
    ctx.strokeStyle = sk(0.35); ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-14, 30); ctx.quadraticCurveTo(-24, 95, -30, 118); ctx.stroke();
    ctx.fillStyle = sk(0.3); ctx.beginPath(); ctx.ellipse(-20, 128, 12, 6, 0.3, 0, K.TAU); ctx.ellipse(22, 128, 12, 6, -0.3, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = sk(0.42); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-36, 120); ctx.quadraticCurveTo(-30, 138, 0, 140); ctx.quadraticCurveTo(30, 138, 36, 120); ctx.stroke();
    // mouth: pressed shut
    ctx.fillStyle = K.rgb(K.mul([170, 100, 96], 0.85 * light));
    ctx.beginPath(); ctx.moveTo(-54, 196); ctx.quadraticCurveTo(-24, 182, -8, 186); ctx.quadraticCurveTo(0, 182, 8, 186); ctx.quadraticCurveTo(24, 182, 54, 196); ctx.quadraticCurveTo(26, 200, 0, 199); ctx.quadraticCurveTo(-26, 200, -54, 196); ctx.fill();
    ctx.fillStyle = K.rgb(K.mul([150, 86, 84], 0.8 * light));
    ctx.beginPath(); ctx.moveTo(-50, 198); ctx.quadraticCurveTo(0, 204, 50, 198); ctx.quadraticCurveTo(24, 222, 0, 223); ctx.quadraticCurveTo(-24, 222, -50, 198); ctx.fill();
    ctx.strokeStyle = sk(0.25); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(-56, 197); ctx.quadraticCurveTo(0, 201, 56, 197); ctx.stroke();
    // eyes
    for (const sx of [-1, 1]) {
      const cx = sx * 88, cy = 0, hw = 47, hh = 15 + 14 * wide;
      const lidK = sx < 0 ? 0.55 : 0.9;
      const eye = new Path2D(`M${cx - hw},${cy + 3} Q${cx - 14},${cy - hh * 1.5} ${cx + hw},${cy - 3} Q${cx + 10},${cy + hh * 1.05} ${cx - hw},${cy + 3} Z`);
      ctx.fillStyle = K.rgb(K.mul([214, 212, 206], 0.85 * light * lidK)); ctx.fill(eye);
      ctx.save(); ctx.clip(eye);
      const ix = cx + look * 14, iy = cy - 1;
      const ig = ctx.createRadialGradient(ix, iy, 2, ix, iy, 21); ig.addColorStop(0, '#2a1810'); ig.addColorStop(0.75, K.rgb(K.mul([74, 44, 30], light))); ig.addColorStop(1, '#120a07');
      ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(ix, iy, 21, 0, K.TAU); ctx.fill();
      ctx.fillStyle = '#050304'; ctx.beginPath(); ctx.arc(ix, iy, 8 + 2 * wide, 0, K.TAU); ctx.fill();
      ctx.fillStyle = 'rgba(30,20,20,0.45)'; ctx.fillRect(cx - hw, cy - hh * 1.6, hw * 2, hh * 0.7); // the lid's shadow on the eyeball
      ctx.restore();
      ctx.fillStyle = `rgba(220,235,250,${0.85 * light})`; ctx.beginPath(); ctx.arc(ix + 6, iy - 6, 4.5, 0, K.TAU); ctx.fill();
      ctx.fillStyle = `rgba(220,235,250,${0.4 * light})`; ctx.beginPath(); ctx.arc(ix - 7, iy + 6, 2, 0, K.TAU); ctx.fill();
      // upper lash line, crease, lower lid
      ctx.strokeStyle = '#120c0c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx - hw, cy + 3); ctx.quadraticCurveTo(cx - 14, cy - hh * 1.5, cx + hw + 3, cy - 4); ctx.stroke();
      ctx.strokeStyle = sk(0.38); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx - hw + 10, cy - 6); ctx.quadraticCurveTo(cx - 10, cy - hh * 1.5 - 14, cx + hw - 4, cy - 12); ctx.stroke();
      ctx.strokeStyle = sk(0.45); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - hw + 4, cy + 5); ctx.quadraticCurveTo(cx + 10, cy + hh * 1.05 + 2, cx + hw, cy - 1); ctx.stroke();
      // brows: inner ends lifted by fear
      const lift = 10 * wide;
      ctx.strokeStyle = '#17100e'; ctx.lineCap = 'round';
      ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(cx - sx * 52, cy - 58 - lift * (sx < 0 ? 0.2 : 1.4) * 1); ctx.quadraticCurveTo(cx, cy - 74 - lift, cx + sx * 54, cy - 62 - lift * 0.3); ctx.stroke();
    }
    // a tear gathering on the lit eye's lower lid
    if (tear > 0) {
      ctx.fillStyle = `rgba(210,230,245,${0.65 * tear})`; ctx.beginPath(); ctx.ellipse(88 + 18, 22 + 18 * Math.max(0, tear - 0.6), 6, 8, 0, 0, K.TAU); ctx.fill();
      ctx.fillStyle = `rgba(255,255,255,${0.8 * tear})`; ctx.beginPath(); ctx.arc(88 + 16, 19 + 18 * Math.max(0, tear - 0.6), 2, 0, K.TAU); ctx.fill();
    }
    // hair: side-parted, pulled back; loose strands over the forehead and the shadow cheek
    ctx.fillStyle = K.rgb(K.mul(K.hex(GL.hair), 1));
    ctx.beginPath(); ctx.moveTo(-230, 60); ctx.quadraticCurveTo(-240, -270, -20, -300); ctx.quadraticCurveTo(220, -300, 232, 40); ctx.quadraticCurveTo(205, -40, 186, -96); ctx.quadraticCurveTo(120, -190, -40, -205); ctx.quadraticCurveTo(-150, -190, -192, -80); ctx.quadraticCurveTo(-205, -20, -230, 60); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const hs = ctx.createRadialGradient(120, -230, 10, 120, -230, 170); hs.addColorStop(0, `rgba(110,135,160,${0.3 * light})`); hs.addColorStop(1, 'rgba(110,135,160,0)');
    ctx.fillStyle = hs; ctx.beginPath(); ctx.ellipse(120, -230, 170, 80, 0.4, 0, K.TAU); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = K.rgb(K.mul(K.hex(GL.hair), 1)); ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const sw = K.n1(t * 0.6 + i, 40 + i) * 3; ctx.lineWidth = 4 - i; ctx.beginPath(); ctx.moveTo(-150 + i * 12, -170); ctx.bezierCurveTo(-170 + i * 8 + sw, -90, -182 + i * 6, -10, -176 + i * 10 + sw, 70 + i * 16); ctx.stroke(); }
    ctx.restore();
  };

  // ---------- the sister in the black glass (reflection units: the screen is 680 x 510) ----------
  // a tapered strand of wet hair: from (x0,y0) to (x1,y1), width w0 → w1, bowing by `bow`
  const strand = (ctx, x0, y0, x1, y1, w0, w1, bow) => {
    const mx = (x0 + x1) / 2 + bow, my = (y0 + y1) / 2;
    const nx = (y1 - y0), ny = -(x1 - x0), nl = Math.hypot(nx, ny) || 1;
    const ux = nx / nl, uy = ny / nl;
    ctx.beginPath();
    ctx.moveTo(x0 + ux * w0 / 2, y0 + uy * w0 / 2);
    ctx.quadraticCurveTo(mx + ux * (w0 + w1) / 4, my + uy * (w0 + w1) / 4, x1 + ux * w1 / 2, y1 + uy * w1 / 2);
    ctx.lineTo(x1 - ux * w1 / 2, y1 - uy * w1 / 2);
    ctx.quadraticCurveTo(mx - ux * (w0 + w1) / 4, my - uy * (w0 + w1) / 4, x0 - ux * w0 / 2, y0 - uy * w0 / 2);
    ctx.closePath(); ctx.fill();
  };
  const SX = 452, SY = 212, SR = 50; // her head in the glass
  const sister = (ctx, t, a) => {
    if (a <= 0) return;
    const x = SX, y = SY, r = SR;
    ctx.save(); ctx.globalAlpha *= a;
    const pale = [150, 150, 152];
    // shoulders: the white blouse in the dark, the navy pinafore over it
    const bg = ctx.createLinearGradient(x - 110, 0, x + 110, 0); bg.addColorStop(0, 'rgb(48,52,58)'); bg.addColorStop(0.65, 'rgb(96,104,114)'); bg.addColorStop(1, 'rgb(70,76,86)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(x - 118, 530); ctx.bezierCurveTo(x - 120, 330, x - 96, 290, x - 36, 278); ctx.lineTo(x + 36, 278); ctx.bezierCurveTo(x + 96, 290, x + 120, 330, x + 118, 530); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(14,18,32)';
    ctx.beginPath(); ctx.moveTo(x - 80, 296); ctx.lineTo(x - 60, 296); ctx.lineTo(x - 56, 390); ctx.lineTo(x + 56, 390); ctx.lineTo(x + 60, 296); ctx.lineTo(x + 80, 296); ctx.lineTo(x + 96, 530); ctx.lineTo(x - 96, 530); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgb(112,118,126)'; ctx.beginPath(); ctx.ellipse(x - 20, 286, 26, 13, 0.4, 0, K.TAU); ctx.ellipse(x + 20, 286, 26, 13, -0.4, 0, K.TAU); ctx.fill();
    // the badge: the same pin, catching the door light
    K.badge(ctx, x + 34, 420, 11, { glint: 1, dim: 0.6 });
    // neck and the pale face
    ctx.fillStyle = K.rgb(K.mul(pale, 0.55)); ctx.fillRect(x - 15, y + r * 0.7, 30, 40);
    const fg = ctx.createRadialGradient(x + 14, y - 10, 5, x, y, r * 1.1); fg.addColorStop(0, K.rgb(pale)); fg.addColorStop(1, K.rgb(K.mul(pale, 0.45)));
    ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(x, y + 4, r * 0.8, r, 0, 0, K.TAU); ctx.fill();
    // lips, between the strands
    ctx.fillStyle = 'rgb(84,66,74)'; ctx.beginPath(); ctx.ellipse(x + 3, y + r * 0.62, 9, 3.2, 0, 0, K.TAU); ctx.fill();
    // wet hair: the flattened bob, then clumped strands stuck across the face
    ctx.fillStyle = '#040405';
    ctx.beginPath(); ctx.moveTo(x - r * 1.0, y + r * 1.15); ctx.bezierCurveTo(x - r * 1.25, y - r * 0.4, x - r * 0.8, y - r * 1.2, x, y - r * 1.12); ctx.bezierCurveTo(x + r * 0.8, y - r * 1.2, x + r * 1.25, y - r * 0.4, x + r * 1.0, y + r * 1.15);
    ctx.lineTo(x + r * 0.7, y + r * 1.05); ctx.bezierCurveTo(x + r * 0.78, y, x + r * 0.5, y - r * 0.6, x, y - r * 0.62); ctx.bezierCurveTo(x - r * 0.5, y - r * 0.6, x - r * 0.78, y, x - r * 0.7, y + r * 1.05); ctx.closePath(); ctx.fill();
    const strands = [[-0.62, 0.95, 9], [-0.44, 1.12, 11], [-0.26, 0.78, 8], [-0.12, 0.42, 7], [0.18, 0.5, 7], [0.3, 0.88, 10], [0.48, 1.1, 9], [0.64, 0.98, 8], [-0.05, 0.2, 6]];
    for (const [ux, len, w] of strands) strand(ctx, x + ux * r * 0.9, y - r * 0.7, x + ux * r * 1.05 + (ux > 0 ? 3 : -3), y + len * r, w, 2, ux * 6);
    // the door light catches the wet strands
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(90,118,136,0.45)'; ctx.lineWidth = 1.6;
    for (const [ux, len] of strands.slice(4)) { ctx.beginPath(); ctx.moveTo(x + ux * r * 0.9 + 2, y - r * 0.6); ctx.quadraticCurveTo(x + ux * r + 6, y + len * r * 0.3, x + ux * r * 1.05 + 2, y + len * r * 0.8); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(x, y - r * 0.2, r * 1.05, -1.3, -0.3); ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    // drips from the hair tips
    for (const d of ev.drips) {
      const age = t - (d - 0.45);
      if (age < 0 || age > 0.9) continue;
      const fy = age < 0.4 ? y + r * 1.12 + age * 8 : y + r * 1.12 + 4 + (age - 0.4) ** 2 * 1400;
      ctx.fillStyle = 'rgba(160,190,205,0.75)'; ctx.beginPath(); ctx.ellipse(x - r * 0.44, fy, 2.4, 3.4, 0, 0, K.TAU); ctx.fill();
    }
    // the hush: her small hand comes up, the index finger upright across the lips
    const h = K.sm(ev.hush0, ev.hush1, t);
    if (h > 0) {
      const hx = x + 4, hy = K.lerp(y + 190, y + r * 0.66, K.ease(h)); // the fingertip's base, on the lips
      const ex = x + 62, ey = 470; // her elbow, low at her side
      // forearm in the white sleeve, rising diagonally to the hand
      ctx.strokeStyle = 'rgb(78,84,94)'; ctx.lineCap = 'round'; ctx.lineWidth = 26;
      ctx.beginPath(); ctx.moveTo(ex, ey); ctx.quadraticCurveTo(x + 46, hy + 90, hx + 8, hy + 40); ctx.stroke();
      ctx.strokeStyle = 'rgba(120,128,138,0.6)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex + 10, ey - 4); ctx.quadraticCurveTo(x + 56, hy + 86, hx + 18, hy + 40); ctx.stroke();
      // the curled fist under the chin, then the one finger up over the mouth
      const hg = ctx.createLinearGradient(hx - 16, 0, hx + 18, 0); hg.addColorStop(0, K.rgb(K.mul(pale, 0.62))); hg.addColorStop(1, K.rgb(K.mul(pale, 1.05)));
      ctx.fillStyle = hg; ctx.beginPath(); ctx.roundRect(hx - 15, hy + 8, 32, 32, 11); ctx.fill();
      ctx.strokeStyle = 'rgba(40,40,46,0.55)'; ctx.lineWidth = 1.5;
      for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(hx - 12, hy + 17 + k * 7); ctx.lineTo(hx + 4, hy + 17 + k * 7); ctx.stroke(); }
      ctx.fillStyle = K.rgb(K.mul(pale, 1.08)); ctx.beginPath(); ctx.roundRect(hx - 5, hy - r * 0.34, 11, r * 0.34 + 16, 5.5); ctx.fill();
      ctx.fillStyle = 'rgba(70,70,76,0.6)'; ctx.beginPath(); ctx.ellipse(hx + 0.5, hy - r * 0.34 + 5, 3, 2.2, 0, 0, K.TAU); ctx.fill(); // the nail
    }
    ctx.restore();
  };
  // the hand that is not hers: from the dark above, settling on her shoulder; fingers too long
  const otherHand = (ctx, t) => {
    const a = K.sm(95.95, 96.9, t);
    if (a <= 0) return;
    const grip = [98.38, 99.62, 100.83].reduce((m, w) => m + K.sm(w, w + 0.35, t), 0) / 3;
    const settle = 1 - K.ease(K.cl((t - 95.95) / 1.1));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, -30 * settle);
    const sx = SX - 78, sy = 282; // her shoulder top (screen left side)
    // the forearm, fading into the dark above
    const ag = ctx.createLinearGradient(0, 40, 0, sy); ag.addColorStop(0, 'rgba(70,76,82,0)'); ag.addColorStop(1, 'rgba(108,116,122,1)');
    ctx.fillStyle = ag; ctx.beginPath(); ctx.moveTo(sx - 40, 40); ctx.quadraticCurveTo(sx - 30, 180, sx - 18, sy - 6); ctx.lineTo(sx + 26, sy - 4); ctx.quadraticCurveTo(sx + 6, 170, sx - 6, 40); ctx.closePath(); ctx.fill();
    // back of the hand on the shoulder
    ctx.fillStyle = 'rgb(118,126,132)'; ctx.beginPath(); ctx.ellipse(sx + 6, sy + 2, 30, 14, 0.1, 0, K.TAU); ctx.fill();
    // four long fingers over the front of the shoulder, curling tighter on each number
    for (let i = 0; i < 4; i++) {
      const fx = sx - 18 + i * 14, l1 = 30 + (i === 1 || i === 2 ? 6 : 0), l2 = 28 + (i === 1 || i === 2 ? 5 : 0);
      const c = 0.25 + 0.55 * grip;
      const kx = fx + 3, ky = sy + l1, tx = kx - 10 * c, ty = ky + l2 * (1 - 0.35 * c);
      ctx.fillStyle = `rgb(${128 - i * 6},${136 - i * 6},${142 - i * 6})`;
      strand(ctx, fx, sy + 4, kx, ky, 11 - i, 9 - i * 0.6, 1);
      strand(ctx, kx, ky, tx, ty, 9 - i * 0.6, 5, -2);
      ctx.fillStyle = 'rgba(40,44,48,0.9)'; ctx.beginPath(); ctx.ellipse(tx, ty, 3, 2.2, 0, 0, K.TAU); ctx.fill();
    }
    ctx.restore();
  };
  // a head behind her, against the frosted door window: a silhouette that tilts, waiting
  const tiltedHead = (ctx, t) => {
    const a = K.sm(95.2, 98.2, t);
    if (a <= 0) return;
    const tilt = 0.5 * K.ease(K.cl((t - ev.tilt0) / (ev.tilt1 - ev.tilt0)));
    ctx.save(); ctx.globalAlpha *= a;
    const px = 560, py = 196; // the neck: it tilts from here
    ctx.translate(px, py); ctx.rotate(tilt); ctx.translate(-px, -py);
    ctx.fillStyle = '#010102';
    ctx.beginPath(); ctx.ellipse(px, py - 58, 36, 46, 0, 0, K.TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(px - 36, py - 62); ctx.bezierCurveTo(px - 46, py, px - 40, py + 60, px - 46, py + 140); ctx.lineTo(px + 46, py + 140); ctx.bezierCurveTo(px + 40, py + 60, px + 46, py, px + 36, py - 62); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  // everything in the glass, in screen units (680 x 510)
  const reflection = (ctx, t) => {
    ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, 680, 510);
    ctx.fillStyle = '#0b0f13'; ctx.fillRect(500, 40, 150, 470); // the door
    const wg = ctx.createLinearGradient(520, 70, 630, 180); wg.addColorStop(0, '#41545f'); wg.addColorStop(1, '#1d2830');
    ctx.fillStyle = wg; ctx.fillRect(522, 72, 108, 104); // its frosted window
    ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, 576, 124, 170, [50, 80, 100], 0.4); ctx.globalCompositeOperation = 'source-over';
    tiltedHead(ctx, t);
    // the chair back behind the guard
    ctx.fillStyle = '#090a0c'; ctx.beginPath(); ctx.roundRect(120, 300, 230, 260, 34); ctx.fill();
    // the guard herself, mirrored and dim, looking into the screen
    ctx.save(); ctx.translate(232, 236); ctx.scale(-1, 1);
    M.guardFace(ctx, 0, 0, { s: 0.27, light: 0.3, wide: 0.6, t });
    ctx.restore();
    sister(ctx, t, K.sm(89.3, 92.2, t));
    otherHand(ctx, t);
  };

  // ---------- the reflect shot ----------
  // monitor screen rect in frame units (over-the-shoulder framing)
  const S = { x: 250, y: 560, w: 800, h: 600 };
  const fgGuard = (ctx, t) => {
    // the real guard, out of focus in the foreground: back of the head, hair tied low, the jacket shoulder
    const hx = 170, hy = 930;
    ctx.save();
    ctx.filter = 'blur(5px)';
    const jg = ctx.createLinearGradient(0, 1200, 600, 1500); jg.addColorStop(0, '#070b14'); jg.addColorStop(1, '#121b30');
    ctx.fillStyle = jg; ctx.beginPath(); ctx.moveTo(-300, H + 200); ctx.lineTo(-300, 1240); ctx.quadraticCurveTo(100, 1150, 330, 1250); ctx.quadraticCurveTo(560, 1360, 640, H + 200); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0d0a0b'; ctx.beginPath(); ctx.moveTo(hx - 40, 1300); ctx.lineTo(hx + 90, 1300); ctx.lineTo(hx + 80, 1150); ctx.lineTo(hx - 30, 1150); ctx.closePath(); ctx.fill(); // neck in shadow
    const hg = ctx.createRadialGradient(hx + 120, hy - 160, 20, hx, hy, 300); hg.addColorStop(0, '#1c2129'); hg.addColorStop(0.5, '#08080b'); hg.addColorStop(1, '#030304');
    ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(hx, hy, 235, 285, -0.12, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#060608'; ctx.beginPath(); ctx.ellipse(hx - 40, hy + 250, 90, 70, 0.3, 0, K.TAU); ctx.fill(); // the low bun
    // her ear, almost lost in shadow
    ctx.fillStyle = '#140e0e'; ctx.beginPath(); ctx.ellipse(hx + 214, hy + 46, 20, 42, 0.15, 0, K.TAU); ctx.fill();
    ctx.restore();
    // a cool rim from the door behind us along the crown, and the hair pulled back toward the bun
    ctx.save(); ctx.filter = 'blur(2.5px)'; ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(80,110,130,0.35)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(hx, hy, 235, 285, -0.12, -1.45, -0.25); ctx.stroke();
    ctx.strokeStyle = 'rgba(80,110,130,0.12)'; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      const sx0 = hx + 60 + i * 30, sy0 = hy - 250 + i * 40;
      ctx.beginPath(); ctx.moveTo(sx0, sy0); ctx.bezierCurveTo(sx0 + 40, sy0 + 120, hx + 40 - i * 8, hy + 170, hx - 20, hy + 215); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(80,110,130,0.22)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(hx - 40, hy + 250, 90, 70, 0.3, -1.4, 0.2); ctx.stroke(); // the bun's edge
    ctx.strokeStyle = 'rgba(80,110,130,0.18)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(hx + 214, hy + 46, 20, 42, 0.15, -1.2, 1.0); ctx.stroke(); // the ear's rim
    ctx.restore();
  };
  M.reflect = (ctx, t, s) => {
    // phase 1: from the black screen back over her shoulder; phase 2: a slow push into the glass
    const back = K.ease(K.cl((t - 83.0) / 5.6));
    const push = K.ease(K.cl((t - 89.0) / 19.0));
    const zA = K.lerp(2.3, 1.0, back) * (1 + 0.42 * push);
    const focX = K.lerp(S.x + S.w / 2, S.x + S.w / 2 - 30, back) + 150 * push, focY = K.lerp(S.y + S.h / 2, S.y + S.h / 2 + 60, back) - 60 * push;
    const hd = K.hand(t, 0.45, 91);
    ctx.fillStyle = '#020304'; ctx.fillRect(0, 0, W, H);
    // the far layer: wall, desk, monitor and the glass
    ctx.save();
    ctx.translate(W / 2 + hd.x, H * 0.4 + hd.y); ctx.scale(zA, zA); ctx.translate(-focX, -focY);
    ctx.fillStyle = '#040507'; ctx.fillRect(-400, -400, W + 800, H + 800);
    ctx.fillStyle = '#0b0a09'; ctx.fillRect(-400, S.y + S.h + 200, W + 800, 1000); // desk
    // bezel
    const b = 30, bb = 74;
    ctx.fillStyle = '#0c0e11'; ctx.beginPath(); ctx.roundRect(S.x - b, S.y - b, S.w + 2 * b, S.h + b + bb, 14); ctx.fill();
    ctx.strokeStyle = 'rgba(80,110,130,0.18)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#2a0c0a'; ctx.beginPath(); ctx.arc(S.x + S.w * 0.94, S.y + S.h + bb * 0.5, 4, 0, K.TAU); ctx.fill(); // LED off
    ctx.fillStyle = '#08090b'; ctx.fillRect(S.x + S.w * 0.43, S.y + S.h + bb, S.w * 0.14, 150);
    // the glass
    ctx.save(); ctx.beginPath(); ctx.rect(S.x, S.y, S.w, S.h); ctx.clip();
    ctx.translate(S.x, S.y); ctx.scale(S.w / 680, S.h / 510);
    reflection(ctx, t);
    ctx.setTransform(ctx.getTransform().scale(680 / S.w, 510 / S.h));
    // the glass darkens what it reflects, and its own sheen sits on top
    ctx.fillStyle = 'rgba(2,4,8,0.42)'; ctx.fillRect(0, 0, S.w, S.h);
    const gg = ctx.createLinearGradient(0, 0, S.w, S.h); gg.addColorStop(0, 'rgba(160,190,210,0.07)'); gg.addColorStop(0.35, 'rgba(160,190,210,0.02)'); gg.addColorStop(0.36, 'rgba(160,190,210,0)'); gg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gg; ctx.fillRect(0, 0, S.w, S.h);
    for (let i = 0; i < 30; i++) { ctx.fillStyle = `rgba(200,220,230,${0.05 + 0.05 * U.hash(i, 91)})`; ctx.beginPath(); ctx.arc(U.hash(i, 92) * S.w, U.hash(i, 93) * S.h, 1 + U.hash(i, 94) * 1.5, 0, K.TAU); ctx.fill(); } // dust
    ctx.restore();
    ctx.restore();
    // the near layer: the guard's head and shoulder slide in as the camera pulls back (more parallax)
    const zB = 1 + (zA - 1) * 1.7;
    ctx.save();
    ctx.translate(W / 2 + hd.x * 1.6, H * 0.4 + hd.y * 1.6); ctx.scale(zB, zB); ctx.translate(-focX - 300 * (1 - back), -focY);
    fgGuard(ctx, t);
    ctx.restore();
  };

  // ---------- the face shot ----------
  M.face = (ctx, t, s) => {
    const u = (t - s.t) / (s.end - s.t);
    const z = 1.0 + 0.16 * K.ease(u);
    ctx.fillStyle = '#030405'; ctx.fillRect(0, 0, W, H);
    // a faint cool light falls from the side window
    ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, W * 0.95, H * 0.3, 1100, [40, 60, 80], 0.35); ctx.globalCompositeOperation = 'source-over';
    ctx.save();
    ctx.translate(W / 2, 780); ctx.scale(z, z); ctx.translate(-W / 2, -780);
    const breath = K.sm(108.3, 108.7, t) * (1 - 0.3 * K.sm(108.7, 110, t));
    const wide = 0.45 + 0.25 * K.sm(117.0, 117.4, t) + 0.1 * K.sm(118.0, 118.4, t);
    const look = -0.55 * K.sm(110.4, 112.6, t) + 0.35 * K.sm(114.0, 115.5, t) - 0.2 * K.sm(117.1, 117.5, t);
    const tremor = 0.6 + 2.2 * K.sm(113, 118.9, t);
    M.guardFace(ctx, W / 2, 760, { s: 1.12, light: 0.95, wide, look, tear: K.sm(117.4, 118.6, t), breath, tremor, t });
    ctx.restore();
    // the top of the frame falls into darkness
    K.vgrad(ctx, 0, 0, W, 360, [[0, 'rgba(3,4,5,0.9)'], [1, 'rgba(3,4,5,0)']]);
  };

  globalThis.Mirror = M;
})();
