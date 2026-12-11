// TAPAK BASAH: the flashback, twenty years ago at dusk. Concrete steps down to the reservoir behind the
// school, a game of hide and seek, the count, ripples, the badge on the wet step, still water.
// Warm light against the blue night; nobody is shown drowning: only water and the badge.
(function () {
  const { W, H, ev, LOOK } = SCORE;
  const P = {};
  const SKY = [[0, '#26223f'], [0.45, '#6d3f62'], [0.78, '#d9825a'], [1, '#f6c084']];
  const DUSK = [246, 170, 110];

  // warm, faded film grade for every flashback frame
  const grade = (ctx, k = 1) => {
    ctx.save();
    ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = `rgba(255,170,110,${0.35 * k})`; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(48,26,40,${0.35 * k})`; ctx.fillRect(0, 0, W, H);
    ctx.restore();
  };
  // sky + far bank + water for a horizon at screen y = hz (2-D, used by the wide shots)
  const skyWater = (ctx, hz, { sunX = W * 0.62, dark = 0, shimmer = 1, t = 0 } = {}) => {
    const sg = ctx.createLinearGradient(0, hz - 1300, 0, hz);
    for (const [o, c] of SKY) sg.addColorStop(o, c);
    ctx.fillStyle = sg; ctx.fillRect(-100, -100, W + 200, hz + 100);
    ctx.globalCompositeOperation = 'lighter';
    K.glow(ctx, sunX, hz - 10, 520, [255, 190, 120], 0.55 * (1 - dark));
    K.glow(ctx, sunX, hz - 10, 120, [255, 230, 180], 0.7 * (1 - dark));
    ctx.globalCompositeOperation = 'source-over';
    // the far bank: low hills, a line of trees and apartment blocks
    ctx.fillStyle = '#2b1f2e';
    ctx.beginPath(); ctx.moveTo(-100, hz);
    for (let x = -100; x <= W + 100; x += 20) ctx.lineTo(x, hz - 40 - 30 * Math.sin(x * 0.004 + 1) - 14 * K.n1(x * 0.02, 4) - 10 * Math.abs(K.n1(x * 0.11, 5)));
    ctx.lineTo(W + 100, hz); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#33263a';
    for (const [bx, bw, bh] of [[120, 70, 150], [200, 60, 120], [760, 90, 170], [860, 60, 110], [940, 70, 140]]) ctx.fillRect(bx, hz - 40 - bh, bw, bh);
    ctx.fillStyle = 'rgba(255,210,150,0.5)';
    for (let i = 0; i < 18; i++) { const bx = [120, 200, 760, 860, 940][i % 5], bw = [70, 60, 90, 60, 70][i % 5], bh = [150, 120, 170, 110, 140][i % 5]; if (U.hash(i, 3) > 0.5) ctx.fillRect(bx + 8 + U.hash(i, 1) * (bw - 20), hz - 40 - bh + 12 + U.hash(i, 2) * (bh - 30), 8, 6); }
    // water: the sky mirrored, darker, with fine horizontal shimmer
    const wg = ctx.createLinearGradient(0, hz, 0, H);
    wg.addColorStop(0, '#b0646a'); wg.addColorStop(0.25, '#5b3550'); wg.addColorStop(1, '#1c1828');
    ctx.fillStyle = wg; ctx.fillRect(-100, hz, W + 200, H - hz + 100);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 60; i++) {
      const yy = hz + 6 + Math.pow(i / 60, 1.6) * (H - hz);
      const w = 40 + 260 * (1 - i / 60);
      const xx = sunX + (K.n1(i * 0.7 + t * 0.4, 8)) * 120;
      ctx.fillStyle = `rgba(255,190,130,${(0.22 * (1 - i / 60) + 0.02) * shimmer * (1 - dark)})`;
      ctx.fillRect(xx - w / 2, yy, w, 2 + 4 * (i / 60));
    }
    ctx.globalCompositeOperation = 'source-over';
    if (dark > 0) { ctx.fillStyle = `rgba(10,8,20,${dark})`; ctx.fillRect(-100, -100, W + 200, H + 200); }
  };

  // ---------- a child, backlit (local units: 100 = height, feet at 0) ----------
  // o: x, y (feet), s (px per unit), face (+1 right), run (phase, radians) and runAmt, look (-1 back over the shoulder),
  //    hair 'bob' | 'pony', pose 'run' | 'stand' | 'cover', cover (0..1), badge
  P.child = (ctx, o) => {
    const { x, y, s = 4, face = 1, run = 0, runAmt = 0, look = 0, hair = 'bob', cover = 0, badge = false, sister = false } = o;
    const draw = (col, dx, dy) => {
      ctx.save(); ctx.translate(x + dx, y + dy); ctx.scale(s * face, s);
      ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const sw = Math.sin(run) * runAmt, bob = Math.abs(Math.cos(run)) * 2 * runAmt;
      ctx.translate(0, -bob);
      const lean = 0.18 * runAmt;
      // legs
      ctx.lineWidth = 6.5;
      const hip = [2 * lean * 10, -44];
      const leg = (ph) => { const th = 0.15 + 0.7 * Math.sin(ph) * runAmt, kn = 0.2 + 0.9 * Math.max(0, -Math.cos(ph)) * runAmt; const k1 = [hip[0] + Math.sin(th) * 21, hip[1] + Math.cos(th) * 21]; const f = [k1[0] + Math.sin(th - kn) * 21, k1[1] + Math.cos(th - kn) * 21]; ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(k1[0], k1[1]); ctx.lineTo(f[0], f[1]); ctx.stroke(); ctx.beginPath(); ctx.ellipse(f[0] + 2.5, f[1] + 1, 5, 2.8, 0, 0, K.TAU); ctx.fill(); };
      if (runAmt > 0) { leg(run); leg(run + Math.PI); } else { ctx.beginPath(); ctx.moveTo(hip[0] - 3, hip[1]); ctx.lineTo(-3, -2); ctx.moveTo(hip[0] + 3, hip[1]); ctx.lineTo(4, -2); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-1, -1, 5, 2.6, 0, 0, K.TAU); ctx.ellipse(6, -1, 5, 2.6, 0, 0, K.TAU); ctx.fill(); }
      // torso (leans into the run) and skirt
      ctx.save(); ctx.translate(hip[0], hip[1]); ctx.rotate(lean);
      ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-9, -32); ctx.quadraticCurveTo(0, -37, 9, -32); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-9, -14); ctx.lineTo(9, -14); ctx.lineTo(14 + 2 * sw, 8); ctx.lineTo(-14 + 2 * sw, 8); ctx.closePath(); ctx.fill();
      // arms
      ctx.lineWidth = 5;
      const sh = [0, -31];
      if (cover > 0) {
        // both forearms up to the face
        ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.lineTo(6 + 4 * cover, sh[1] + 12 - 10 * cover); ctx.lineTo(9 + 3 * cover, sh[1] - 10 * cover - 2); ctx.stroke();
      } else {
        for (const ph of [run + Math.PI, run]) { const a = 0.25 + 0.9 * Math.sin(ph) * runAmt; const e = [sh[0] + Math.sin(a) * 14, sh[1] + Math.cos(a) * 14]; const h = [e[0] + Math.sin(a + 0.9 * runAmt + 0.2) * 13, e[1] + Math.cos(a + 0.9 * runAmt + 0.2) * 13]; ctx.beginPath(); ctx.moveTo(sh[0], sh[1]); ctx.lineTo(e[0], e[1]); ctx.lineTo(h[0], h[1]); ctx.stroke(); }
      }
      // head (turns back over the shoulder with `look`)
      ctx.save(); ctx.translate(1, -41); ctx.rotate(-0.1 * look - lean * 0.5);
      ctx.beginPath(); ctx.ellipse(0, -6, 8.4, 9.2, 0, 0, K.TAU); ctx.fill();
      if (hair === 'bob') { ctx.beginPath(); ctx.moveTo(-9.6, 1); ctx.quadraticCurveTo(-11, -17, 0, -16.5); ctx.quadraticCurveTo(11, -17, 9.6, 1); ctx.closePath(); ctx.fill(); }
      else { ctx.beginPath(); ctx.ellipse(0, -9, 9, 8, 0, 0, K.TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(-10.5, -9 + 2 * sw, 3.6, 6, 0.8, 0, K.TAU); ctx.fill(); }
      if (look === 0 && cover <= 0) { ctx.beginPath(); ctx.moveTo(7.5, -6); ctx.lineTo(10, -4); ctx.lineTo(7.8, -2.5); ctx.fill(); } // nose in profile
      ctx.restore();
      ctx.restore();
      ctx.restore();
    };
    draw(K.rgb([255, 190, 120]), 1.8 * s * 0.35, -0.6 * s * 0.35); // warm rim from the sunset side
    draw('#21161d', 0, 0);
    if (badge) {
      const bob = Math.abs(Math.cos(run)) * 2 * runAmt;
      const bx = x + face * s * (2 * 0.18 * runAmt * 10 + 4.5 + 5 * Math.max(0, -look)), by = y + s * (-44 - 24) - bob * s;
      K.badge(ctx, bx, by, s * 1.7, { glint: 0.7 + 0.3 * Math.max(0, -look), dim: 0.45 + 0.35 * Math.max(0, -look), squash: 0.6 + 0.4 * Math.max(0, -look) });
    }
  };

  // ---------- steps: wide, crane down toward the water ----------
  P.stepsScene = (ctx, t, cam, { dark = 0, badgeOn = false, ringAt = null } = {}) => {
    const far = cam.pt([0, cam.pos[1], 2000]);
    const hz = far ? far[1] : H * 0.4;
    skyWater(ctx, hz + 0.5 * 0, { t, dark: dark * 0.8 });
    // a late ring on the still water (the hint), if asked
    if (ringAt !== null && t > ringAt) {
      const c = cam.pt([0.6, -2.0, 9]);
      if (c) { const age = t - ringAt; const rr = 30 + age * 90, a = Math.max(0, 0.5 - age * 0.18); ctx.strokeStyle = `rgba(255,200,150,${a})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(c[0], c[1], rr, rr * 0.14, 0, 0, K.TAU); ctx.stroke(); }
    }
    // the steps: far (low) to near (high); 12 steps of 0.18 m down to the water at y = -2.0
    const N = 12, RISE = 0.18, RUN = 0.32, X0 = -1.25, X1 = 1.25;
    for (let i = N - 1; i >= 0; i--) {
      const yTop = -(i + 1) * RISE, z0 = i * RUN, z1 = (i + 1) * RUN;
      const under = yTop < -2.0;
      const lt = (under ? 0.35 : 0.72) * (1 - dark * 0.7);
      // tread
      K.poly3(ctx, cam, [[X0, yTop, z0], [X1, yTop, z0], [X1, yTop, z1 + 0.01], [X0, yTop, z1 + 0.01]], K.rgb(K.mix([70, 58, 60], [178, 150, 132], lt)));
      // riser (faces us, away from the sun: in shade)
      K.poly3(ctx, cam, [[X0, yTop + RISE, z0], [X1, yTop + RISE, z0], [X1, yTop, z0], [X0, yTop, z0]], K.rgb(K.mix([40, 30, 38], [112, 90, 92], lt)));
      // the nosing catches the sunset
      const a = cam.pt([X0, yTop + RISE, z0]), b = cam.pt([X1, yTop + RISE, z0]);
      if (a && b && !under) { ctx.strokeStyle = `rgba(255,190,130,${0.5 * (1 - dark)})`; ctx.lineWidth = Math.max(1, 4 - i * 0.2); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    }
    // the water covers the lowest steps (semi-transparent surface)
    K.path3(ctx, cam, [[-1.27, -2.0, 10.5 * RUN], [1.27, -2.0, 10.5 * RUN], [1.27, -2.0, 6], [-1.27, -2.0, 6]]);
    ctx.fillStyle = `rgba(70,40,62,${0.7})`; ctx.fill();
    // top landing
    K.poly3(ctx, cam, [[X0 - 0.3, 0, -4], [X1 + 0.3, 0, -4], [X1 + 0.3, 0, 0], [X0 - 0.3, 0, 0]], K.rgb(K.mul([150, 128, 116], 1 - dark * 0.7)));
    // side walls
    for (const sx of [-1, 1]) {
      const X = sx * (X1 + 0.02), Xo = sx * (X1 + 0.3);
      K.poly3(ctx, cam, [[X, 0.45, -4], [X, 0.45, 0], [X, -1.7, N * RUN], [X, -N * RISE, N * RUN], [X, 0, 0], [X, 0, -4]], K.rgb(K.mul(sx < 0 ? [96, 76, 80] : [60, 44, 52], 1 - dark * 0.6)));
      K.poly3(ctx, cam, [[X, 0.45, -4], [Xo, 0.45, -4], [Xo, 0.45, 0], [Xo, -1.7, N * RUN], [X, -1.7, N * RUN], [X, 0.45, 0]], K.rgb(K.mul([150, 120, 110], 1 - dark * 0.6)));
    }
    // pipe railing on the left
    ctx.strokeStyle = '#1e1519'; ctx.lineWidth = 7;
    const rail = [[-1.15, 0.95, -3], [-1.15, 0.95, 0], [-1.15, -1.0, 12 * RUN * 0.8]].map((p) => cam.pt(p)).filter(Boolean);
    if (rail.length === 3) { ctx.beginPath(); ctx.moveTo(rail[0][0], rail[0][1]); ctx.lineTo(rail[1][0], rail[1][1]); ctx.lineTo(rail[2][0], rail[2][1]); ctx.stroke(); }
    for (const z of [-2, 0, 1.6]) { const yv = z <= 0 ? 0 : -z * RISE / RUN; const a = cam.pt([-1.15, yv + 0.95, z]), b = cam.pt([-1.15, yv, z]); if (a && b) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } }
    return hz;
  };
  P.steps = (ctx, t, s) => {
    const u = K.ease((t - s.t) / (s.end - s.t));
    const hd = K.hand(t, 0.5, 71);
    const cam = K.cam({ pos: [0.2, 2.5 - 0.4 * u, -1.45 + 0.5 * u], yaw: 0.05 + hd.x * 0.0008, pitch: -0.5 + 0.04 * u + hd.y * 0.0006, fov: 74, vw: W, vh: H });
    P.stepsScene(ctx, t, cam);
    grade(ctx);
  };

  // ---------- hide: the sister runs for the steps, glances back; the little one turns to the post ----------
  P.hide = (ctx, t, s) => {
    const u = (t - s.t) / (s.end - s.t);
    const hd = K.hand(t, 0.6, 72);
    ctx.save(); ctx.translate(hd.x, hd.y);
    const hz = 760;
    skyWater(ctx, hz, { t, sunX: W * 0.7 });
    // the top landing and the steps going down to the right
    ctx.fillStyle = '#7d6763'; ctx.beginPath(); ctx.moveTo(-100, 1060); ctx.lineTo(560, 1040); ctx.lineTo(1300, 1420); ctx.lineTo(1300, H + 100); ctx.lineTo(-100, H + 100); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 9; i++) { const y0 = 1040 + i * 44, x0 = 560 + i * 82; ctx.fillStyle = i % 2 ? '#6b5555' : '#5c4749'; ctx.fillRect(x0, y0, 900, 44); ctx.fillStyle = 'rgba(255,190,130,0.35)'; ctx.fillRect(x0, y0, 900, 3); }
    ctx.fillStyle = '#433336'; ctx.fillRect(-100, 1060, 660, 20);
    // the gate post (concrete) at the left
    const pg = ctx.createLinearGradient(40, 0, 300, 0); pg.addColorStop(0, '#3b2c31'); pg.addColorStop(1, '#8c706a');
    ctx.fillStyle = pg; ctx.fillRect(40, 380, 250, 720);
    ctx.fillStyle = 'rgba(255,200,150,0.4)'; ctx.fillRect(284, 380, 6, 720);
    // the little one: walks to the post, faces it, lifts both arms to cover the eyes
    const turn = K.sm(54.1, 54.8, t), cov = K.sm(55.2, 55.9, t);
    P.child(ctx, { x: 360 - 20 * turn, y: 1210, s: 6.2, face: -1, hair: 'pony', cover: cov });
    // the sister: glances back, then runs down the steps
    const go = K.cl((t - 54.75) / 1.6);
    const sx = 600 + 520 * go * go, sy = 1050 + 300 * go * go, ss = 4.3 - 1.4 * go;
    const look = -(K.sm(54.0, 54.25, t) * (1 - K.sm(54.6, 54.85, t)));
    P.child(ctx, { x: sx, y: sy, s: ss, face: look < -0.5 ? -1 : 1, run: t * 11, runAmt: K.sm(54.6, 54.9, t), look, hair: 'bob', badge: true, sister: true });
    ctx.restore();
    grade(ctx);
  };

  // ---------- count: eyes covered against the post ----------
  P.count = (ctx, t, s) => {
    const u = (t - s.t) / (s.end - s.t);
    const z = 1.0 + 0.08 * K.ease(u);
    const breath = Math.sin(t * 2.4) * 4;
    ctx.save();
    ctx.translate(W / 2, H * 0.45); ctx.scale(z, z); ctx.translate(-W / 2, -H * 0.45);
    // background: soft dusk, out of focus
    const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#4a2f4a'); bg.addColorStop(0.5, '#c27a5e'); bg.addColorStop(1, '#3a2630');
    ctx.fillStyle = bg; ctx.fillRect(-100, -100, W + 200, H + 200);
    ctx.globalCompositeOperation = 'lighter'; K.glow(ctx, 60, 560, 700, [255, 180, 120], 0.45); ctx.globalCompositeOperation = 'source-over';
    // the concrete post on the right, catching the low sun
    const px = 640;
    const cg = ctx.createLinearGradient(px, 0, W, 0); cg.addColorStop(0, '#b99484'); cg.addColorStop(0.3, '#8f736c'); cg.addColorStop(1, '#4a383c');
    ctx.fillStyle = cg; ctx.fillRect(px, -100, W, H + 200);
    for (let i = 0; i < 260; i++) { ctx.fillStyle = `rgba(${U.hash(i, 1) > 0.5 ? '255,230,210' : '40,25,30'},${0.05 + 0.08 * U.hash(i, 2)})`; ctx.fillRect(px + U.hash(i, 3) * 440, U.hash(i, 4) * H, 2 + U.hash(i, 5) * 8, 2 + U.hash(i, 6) * 6); }
    ctx.strokeStyle = 'rgba(40,25,30,0.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 120, 300); ctx.lineTo(px + 160, 520); ctx.lineTo(px + 130, 760); ctx.stroke();
    // the child from behind: forehead on the forearm against the post, counting
    const skin = [222, 168, 132], hair = '#191013';
    ctx.save(); ctx.translate(0, breath);
    // white school shirt: shoulders and the raised upper arm
    const shg = ctx.createLinearGradient(0, 1000, 700, 1300); shg.addColorStop(0, '#f0d9c6'); shg.addColorStop(1, '#7d6660');
    ctx.fillStyle = shg;
    ctx.beginPath(); ctx.moveTo(-60, H + 100); ctx.quadraticCurveTo(-40, 1120, 200, 1060); ctx.quadraticCurveTo(420, 1020, 560, 1000); ctx.lineTo(640, 1080); ctx.quadraticCurveTo(700, 1300, 720, H + 100); ctx.closePath(); ctx.fill();
    // the navy pinafore strap over the shoulder
    ctx.fillStyle = '#26305a'; ctx.beginPath(); ctx.moveTo(150, H + 100); ctx.lineTo(230, 1070); ctx.lineTo(300, 1060); ctx.lineTo(250, H + 100); ctx.closePath(); ctx.fill();
    // upper arm going up to the post, the forearm flat against it
    ctx.fillStyle = '#e8d1bf'; ctx.beginPath(); ctx.moveTo(470, 1030); ctx.quadraticCurveTo(560, 900, 640, 780); ctx.lineTo(700, 820); ctx.quadraticCurveTo(640, 960, 610, 1080); ctx.closePath(); ctx.fill();
    const fa = ctx.createLinearGradient(560, 0, 680, 0); fa.addColorStop(0, K.rgb(K.mul(skin, 1.0))); fa.addColorStop(1, K.rgb(K.mul(skin, 0.62)));
    ctx.fillStyle = fa; ctx.beginPath(); ctx.moveTo(600, 800); ctx.quadraticCurveTo(620, 640, 640, 520); ctx.quadraticCurveTo(660, 470, 690, 480); ctx.lineTo(680, 830); ctx.closePath(); ctx.fill();
    // fingers spread on the concrete
    for (let i = 0; i < 4; i++) { ctx.strokeStyle = K.rgb(K.mul(skin, 0.9 - i * 0.05)); ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(655 + i * 6, 520); ctx.lineTo(640 + i * 16, 430 - (i === 0 || i === 3 ? 0 : 18)); ctx.stroke(); }
    // neck
    ctx.fillStyle = K.rgb(K.mul(skin, 0.72)); ctx.beginPath(); ctx.moveTo(330, 1040); ctx.lineTo(350, 930); ctx.lineTo(470, 930); ctx.lineTo(500, 1020); ctx.closePath(); ctx.fill();
    // ear and a sliver of cheek on the post side
    ctx.fillStyle = K.rgb(K.mul(skin, 0.85)); ctx.beginPath(); ctx.ellipse(545, 820, 30, 48, 0.15, 0, K.TAU); ctx.fill();
    ctx.fillStyle = K.rgb(K.mul(skin, 0.7)); ctx.beginPath(); ctx.ellipse(588, 880, 34, 60, 0.2, 0, K.TAU); ctx.fill();
    ctx.strokeStyle = K.rgb(K.mul(skin, 0.5)); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(548, 822, 17, -1.3, 1.5); ctx.stroke();
    // the back of the head, hair pulled into a short ponytail with a red clip
    const hgr = ctx.createRadialGradient(330, 700, 20, 420, 800, 260); hgr.addColorStop(0, '#4a3030'); hgr.addColorStop(0.35, hair); hgr.addColorStop(1, '#0c0709');
    ctx.fillStyle = hgr; ctx.beginPath(); ctx.ellipse(420, 790, 175, 205, 0.15, 0, K.TAU); ctx.fill();
    ctx.fillStyle = hair; ctx.beginPath(); ctx.ellipse(270 + Math.sin(t * 1.3) * 6, 760, 60, 105, 0.5 + Math.sin(t * 1.1) * 0.05, 0, K.TAU); ctx.fill();
    ctx.fillStyle = '#c23a4a'; ctx.beginPath(); ctx.roundRect(300, 700, 56, 34, 10); ctx.fill();
    ctx.fillStyle = 'rgba(255,220,200,0.6)'; ctx.fillRect(304, 704, 44, 6);
    // the parting and a few strands catching the sun on the left
    ctx.strokeStyle = 'rgba(255,190,140,0.35)'; ctx.lineWidth = 4;
    for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(320 + i * 18, 610 + i * 4); ctx.quadraticCurveTo(300 + i * 10, 700, 330 + i * 6, 760); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(26,17,20,0.85)'; ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) { const a = K.n1(t * 0.9 + i, 30 + i) * 30; ctx.beginPath(); ctx.moveTo(300 + i * 25, 980); ctx.quadraticCurveTo(320 + i * 25 + a, 1010, 300 + i * 25 + a * 1.4, 1040); ctx.stroke(); }
    ctx.restore();
    ctx.restore();
    // soft focus at the edges
    grade(ctx);
  };

  // ---------- ripples: after the distant splash, only rings on the water ----------
  P.ripples = (ctx, t, s) => {
    const hz = 520, hd = K.hand(t, 0.4, 73);
    ctx.save(); ctx.translate(hd.x, hd.y);
    skyWater(ctx, hz, { t, sunX: W * 0.55, shimmer: 0.7 });
    const cx = W * 0.5, cy = 1020, age = t - ev.splash;
    for (let k = 0; k < 7; k++) {
      const a = age - k * 0.22;
      if (a <= 0) continue;
      const r = 40 + a * (190 - k * 8), al = Math.max(0, 0.55 - a * 0.16) * (1 - k * 0.1);
      if (al <= 0) continue;
      ctx.lineWidth = 7 - k * 0.6;
      ctx.strokeStyle = `rgba(255,200,150,${al})`; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.22, 0, Math.PI, K.TAU); ctx.stroke();
      ctx.strokeStyle = `rgba(20,10,20,${al * 0.9})`; ctx.beginPath(); ctx.ellipse(cx, cy + 4, r, r * 0.22, 0, 0, Math.PI); ctx.stroke();
    }
    // a few drops falling back (the first half second)
    for (let i = 0; i < 10; i++) {
      const tt = age - U.hash(i, 1) * 0.3;
      if (tt < 0 || tt > 0.7) continue;
      const vx = (U.hash(i, 2) - 0.5) * 260, vy = -300 - U.hash(i, 3) * 260;
      const x = cx + vx * tt, y = cy + vy * tt + 0.5 * 1400 * tt * tt;
      if (y > cy + 10) continue;
      ctx.fillStyle = 'rgba(255,215,170,0.7)'; ctx.beginPath(); ctx.arc(x, y, 4, 0, K.TAU); ctx.fill();
    }
    ctx.restore();
    grade(ctx);
  };

  // ---------- badgeStep: the badge on the wet bottom step, water lapping at it ----------
  P.badgeStep = (ctx, t, s) => {
    const u = (t - s.t) / (s.end - s.t);
    const z = 1.0 + 0.18 * K.ease(u), hd = K.hand(t, 0.4, 74);
    ctx.save();
    ctx.translate(W / 2 + hd.x, 900 + hd.y); ctx.scale(z, z); ctx.translate(-W / 2, -900);
    // wet concrete, catching the sky
    const cg = ctx.createLinearGradient(0, 0, 0, H); cg.addColorStop(0, '#6e4a52'); cg.addColorStop(0.5, '#8d6a66'); cg.addColorStop(1, '#3f2c33');
    ctx.fillStyle = cg; ctx.fillRect(-200, -200, W + 400, H + 400);
    for (let i = 0; i < 500; i++) { ctx.fillStyle = `rgba(${U.hash(i, 1) > 0.5 ? '255,220,200' : '30,18,24'},${0.05 + 0.1 * U.hash(i, 2)})`; const r = 1 + U.hash(i, 5) * 5; ctx.beginPath(); ctx.arc(U.hash(i, 3) * W, U.hash(i, 4) * H, r, 0, K.TAU); ctx.fill(); }
    // the step's edge and the water beyond it (top of frame)
    const lap = 0.5 + 0.5 * Math.sin((t - s.t) * 2.6 - 1.2);
    const edge = 560 + 60 * lap;
    const wg = ctx.createLinearGradient(0, 0, 0, edge); wg.addColorStop(0, '#2a1f33'); wg.addColorStop(1, '#8f5a63');
    ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(-200, -200); ctx.lineTo(W + 200, -200);
    for (let x = W + 200; x >= -200; x -= 30) ctx.lineTo(x, edge + 14 * Math.sin(x * 0.012 + t * 1.6) + 8 * K.n1(x * 0.02 + t, 3));
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,210,170,0.6)'; ctx.lineWidth = 4; ctx.beginPath();
    for (let x = -200; x <= W + 200; x += 30) { const yy = edge + 14 * Math.sin(x * 0.012 + t * 1.6) + 8 * K.n1(x * 0.02 + t, 3); if (x === -200) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
    ctx.stroke();
    // a sheen of water over the step where the wave just was
    ctx.globalCompositeOperation = 'lighter';
    const sh = ctx.createLinearGradient(0, edge, 0, edge + 400); sh.addColorStop(0, 'rgba(255,190,150,0.25)'); sh.addColorStop(1, 'rgba(255,190,150,0)');
    ctx.fillStyle = sh; ctx.fillRect(-200, edge, W + 400, 400);
    ctx.globalCompositeOperation = 'source-over';
    // the badge, lying a little tilted, beaded with water
    K.badge(ctx, W * 0.5, 960, 88, { squash: 0.72, rot: -0.25, glint: 0.7 + 0.3 * Math.sin(t * 1.7), wet: 1 });
    ctx.restore();
    grade(ctx);
  };

  // ---------- still: the water goes flat; the light goes ----------
  P.still = (ctx, t, s) => {
    const u = K.ease((t - s.t) / (s.end - s.t));
    const cam = K.cam({ pos: [0.1, -1.3 - 0.08 * u, 2.9 + 0.5 * u], yaw: 0.03, pitch: -0.16, fov: 58, vw: W, vh: H });
    P.stepsScene(ctx, t, cam, { dark: 0.25 + 0.45 * u, ringAt: 70.1 });
    grade(ctx, 0.8);
  };

  globalThis.Past = P;
})();
