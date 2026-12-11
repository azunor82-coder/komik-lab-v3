// TAPAK BASAH: the school corridor, built once in 3-D and seen through CAM 03 (CCTV) and the guard's eyes.
// Old Korean school: chequered tiles, green-painted dado, sliding classroom doors with sign plates sticking
// out of the wall, a row of night windows, fluorescent tubes, a green exit sign at the far end.
(function () {
  const { STEPS } = SCORE;
  const CW = 1.6, CH = 3.0, Z0 = -1.4, Z1 = 24;
  const TUBES = [1.4, 4.9, 8.4, 11.9, 15.4, 18.9, 22.4];
  const C = {
    tileA: K.hex('#959891'), tileB: K.hex('#7b807e'), dado: K.hex('#4d6e66'), base: K.hex('#2a302f'), trim: K.hex('#8c9a92'),
    wall: K.hex('#c9c6b8'), ceil: K.hex('#b8bab4'), wood: K.hex('#7a573a'), woodDark: K.hex('#4d3624'), glass: K.hex('#141c24'),
    frame: K.hex('#9aa09a'), night: K.hex('#0c1626'), guardDoor: K.hex('#7f8f8c'), exitDoor: K.hex('#6a6e70'), red: K.hex('#9c1f1f'),
  };
  // tube brightness over time: one flickers, the last one is dying
  const tubeI = (i, t) => {
    if (i === 6) return 0.32 + 0.05 * Math.sin(t * 9);
    if (i === 3) { const n = K.n1(t * 3.1, 77); return n > 0.55 ? 0.35 + 0.3 * K.hash(Math.floor(t * 24), 5) : 1; }
    return 1;
  };
  const lightAt = (x, y, z, I) => {
    let s = 0.06;
    for (let i = 0; i < TUBES.length; i++) {
      const dz = Math.max(0, Math.abs(z - TUBES[i]) - 0.55);
      const d2 = x * x + (y - 2.92) * (y - 2.92) + dz * dz;
      s += I[i] * 1.05 / (1 + d2 * 0.42);
    }
    return s;
  };
  const shade = (base, x, y, z, I, cam, k = 1) => {
    const L = Math.min(1.35, lightAt(x, y, z, I) * k);
    const fog = Math.exp(-cam.dist([x, y, z]) * 0.028);
    return K.rgb(K.mul(base, L * fog));
  };

  // static geometry: [pts, baseColour, centre, k (light response)]
  const SURF = [];
  const quad = (a, b, c, d, base, k = 1) => SURF.push({ pts: [a, b, c, d], base, c: [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], k });
  const DZ = 0.4;
  for (let z = Z0; z < Z1 - 1e-6; z += DZ) {
    const z2 = Math.min(Z1, z + DZ);
    for (let x = -CW, i = 0; x < CW - 1e-6; x += 0.4, i++) {
      const chk = (Math.round((z - Z0) / DZ) + i) % 2;
      const v = 0.94 + 0.1 * U.hash(Math.round(z * 10), i, 31);
      SURF.push({ pts: [[x, 0, z], [x + 0.4, 0, z], [x + 0.4, 0, z2], [x, 0, z2]], base: K.mul(chk ? C.tileA : C.tileB, v), c: [x + 0.2, 0, (z + z2) / 2], k: 1, floor: true });
    }
    for (const sx of [-1, 1]) {
      const X = sx * CW;
      const bands = [[0, 0.12, C.base], [0.12, 1.05, C.dado], [1.05, 1.12, C.trim], [1.12, 2.0, C.wall], [2.0, CH, C.wall]];
      for (const [y0, y1, col] of bands) quad([X, y1, z], [X, y1, z2], [X, y0, z2], [X, y0, z], col);
    }
    for (let x = -CW; x < CW - 1e-6; x += 0.8) quad([x, CH, z], [x + 0.8, CH, z], [x + 0.8, CH, z2], [x, CH, z2], C.ceil, 0.8);
  }
  quad([-CW, CH, Z1], [CW, CH, Z1], [CW, 0, Z1], [-CW, 0, Z1], C.wall, 0.9);
  quad([-CW, CH, Z0], [CW, CH, Z0], [CW, 0, Z0], [-CW, 0, Z0], C.wall, 0.9);

  // decorations, each a list of coloured polys (drawn far to near after the shell)
  const DECO = [];
  const deco = (parts, c) => DECO.push({ parts, c });
  // left wall: sliding classroom doors and interior windows; sign plates sticking out over each room
  const XL = -CW + 0.004;
  for (const [za, zb] of [[2.2, 3.3], [8.7, 9.8], [12.2, 13.3], [18.7, 19.8]]) {
    deco([
      { pts: [[XL, 2.1, za], [XL, 2.1, zb], [XL, 0, zb], [XL, 0, za]], base: C.wood },
      { pts: [[XL + 0.002, 1.9, za + 0.1], [XL + 0.002, 1.9, zb - 0.1], [XL + 0.002, 1.2, zb - 0.1], [XL + 0.002, 1.2, za + 0.1]], base: C.glass, glass: true },
      { pts: [[XL + 0.002, 1.0, zb - 0.16], [XL + 0.002, 1.0, zb - 0.1], [XL + 0.002, 0.8, zb - 0.1], [XL + 0.002, 0.8, zb - 0.16]], base: C.woodDark },
    ], [XL, 1, (za + zb) / 2]);
  }
  for (const [za, zb] of [[3.6, 8.4], [13.6, 18.4]]) {
    const n = 4, w = (zb - za) / n;
    for (let i = 0; i < n; i++) {
      const a = za + i * w + 0.05, b = za + (i + 1) * w - 0.05;
      deco([{ pts: [[XL, 2.25, a - 0.05], [XL, 2.25, b + 0.05], [XL, 1.2, b + 0.05], [XL, 1.2, a - 0.05]], base: C.frame }, { pts: [[XL + 0.002, 2.2, a], [XL + 0.002, 2.2, b], [XL + 0.002, 1.25, b], [XL + 0.002, 1.25, a]], base: C.glass, glass: true }], [XL, 1.7, (a + b) / 2]);
    }
  }
  const SIGNS = [{ z: 2.75, text: '3학년 1반' }, { z: 12.75, text: '3학년 2반' }];
  // fire extinguisher box
  deco([{ pts: [[-CW, 0.55, 10.7], [-CW + 0.16, 0.55, 10.7], [-CW + 0.16, 0, 10.7], [-CW, 0, 10.7]], base: K.mul(C.red, 0.7) }, { pts: [[-CW + 0.16, 0.55, 10.7], [-CW + 0.16, 0.55, 10.95], [-CW + 0.16, 0, 10.95], [-CW + 0.16, 0, 10.7]], base: C.red }, { pts: [[-CW, 0.55, 10.7], [-CW + 0.16, 0.55, 10.7], [-CW + 0.16, 0.55, 10.95], [-CW, 0.55, 10.95]], base: K.mul(C.red, 1.2) }], [-CW, 0.3, 10.8]);
  // right wall: night windows; the guard-room door near the camera
  const XR = CW - 0.004;
  for (let z = 3.0; z < 22.4; z += 1.6) {
    deco([
      { pts: [[XR, 2.5, z], [XR, 2.5, z + 1.5], [XR, 0.95, z + 1.5], [XR, 0.95, z]], base: C.frame },
      { pts: [[XR - 0.002, 2.44, z + 0.06], [XR - 0.002, 2.44, z + 0.72], [XR - 0.002, 1.01, z + 0.72], [XR - 0.002, 1.01, z + 0.06]], base: C.night, night: true },
      { pts: [[XR - 0.002, 2.44, z + 0.78], [XR - 0.002, 2.44, z + 1.44], [XR - 0.002, 1.01, z + 1.44], [XR - 0.002, 1.01, z + 0.78]], base: C.night, night: true },
    ], [XR, 1.7, z + 0.75]);
  }
  const GD = { z0: 0.55, z1: 1.55 };
  deco([
    { pts: [[XR, 2.18, GD.z0 - 0.06], [XR, 2.18, GD.z1 + 0.06], [XR, 0, GD.z1 + 0.06], [XR, 0, GD.z0 - 0.06]], base: K.hex('#5b605c') },
    { pts: [[XR - 0.002, 2.12, GD.z0], [XR - 0.002, 2.12, GD.z1], [XR - 0.002, 0, GD.z1], [XR - 0.002, 0, GD.z0]], base: C.guardDoor },
  ], [XR, 1, 1.05]);
  // far end: exit door
  deco([
    { pts: [[-0.75, 2.25, Z1 - 0.004], [0.75, 2.25, Z1 - 0.004], [0.75, 0, Z1 - 0.004], [-0.75, 0, Z1 - 0.004]], base: C.exitDoor },
    { pts: [[-0.01, 2.2, Z1 - 0.006], [0.01, 2.2, Z1 - 0.006], [0.01, 0, Z1 - 0.006], [-0.01, 0, Z1 - 0.006]], base: K.hex('#2a2c2e') },
  ], [0, 1, Z1]);

  // ---------- a bare wet footprint (metres; +y = toes, +x = the walker's right) ----------
  const ell = (cx, cy, rx, ry, n = 14) => Array.from({ length: n }, (_, i) => { const a = (i / n) * K.TAU; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
  const FOOT = [
    ell(0.002, -0.078, 0.032, 0.04),
    ell(0.004, 0.038, 0.042, 0.048),
    [[0.006, -0.06], [0.03, -0.05], [0.04, 0.0], [0.034, 0.03], [0.014, 0.01], [0.006, -0.03]],
    ell(-0.024, 0.104, 0.015, 0.018, 10), ell(-0.002, 0.113, 0.0105, 0.012, 10), ell(0.014, 0.108, 0.009, 0.011, 10), ell(0.028, 0.098, 0.008, 0.0095, 10), ell(0.04, 0.083, 0.007, 0.008, 10),
  ];
  const footPolys = (s) => {
    const F = [Math.sin(s.head), -Math.cos(s.head)], R = [-Math.cos(s.head), -Math.sin(s.head)];
    const mir = s.side === -1 ? 1 : -1; // right foot as drawn; the left foot is mirrored
    const k = 1.3;
    return FOOT.map((poly) => poly.map(([lx, ly]) => [s.x + k * (lx * mir * R[0] + ly * F[0]), 0.002, s.z + k * (lx * mir * R[1] + ly * F[1])]));
  };

  // ---------- render ----------
  // opts: t, prints (bool), tint (CCTV renders run a little hotter), nightGlow
  const Corr = {};
  Corr.TUBES = TUBES;
  Corr.render = (ctx, cam, t, { prints = false, printAlpha = 1, w, h } = {}) => {
    const I = TUBES.map((_, i) => tubeI(i, t));
    ctx.save();
    ctx.fillStyle = '#050607'; ctx.fillRect(0, 0, w, h);
    // shell (a convex box seen from inside: no sorting needed between its faces)
    for (const s of SURF) K.poly3(ctx, cam, s.pts, shade(s.base, s.c[0], s.c[1], s.c[2], I, cam, s.k));
    // wet prints: darker, glossy, appearing one by one
    if (prints) {
      for (const s of STEPS) {
        const a = K.sm(s.t - 0.06, s.t + 0.32, t) * printAlpha;
        if (a <= 0) continue;
        const L = Math.min(1.2, lightAt(s.x, 0, s.z, I));
        for (const poly of footPolys(s)) {
          if (!K.path3(ctx, cam, poly)) continue;
          ctx.fillStyle = `rgba(4,8,10,${0.82 * a})`; ctx.fill();
          ctx.strokeStyle = `rgba(${200 * L},${225 * L},${235 * L},${0.5 * a})`; ctx.lineWidth = Math.max(0.8, cam.f / cam.depth([s.x, 0, s.z]) * 0.006); ctx.stroke();
        }
      }
    }
    // the glossy floor mirrors the tubes
    ctx.globalCompositeOperation = 'lighter';
    TUBES.forEach((z, i) => {
      const a = cam.pt([0, -2.92, z - 0.6]), b = cam.pt([0, -2.92, z + 0.6]);
      if (!a || !b) return;
      const d = Math.max(0.5, cam.depth([0, 0, z]));
      // only the part of the reflection that lies on the floor's screen area is plausible; it is soft anyway
      const lw = cam.f * 0.09 / d;
      ctx.lineCap = 'round';
      for (const [m, al] of [[4.5, 0.03], [2.6, 0.035], [1.2, 0.045]]) {
        ctx.strokeStyle = `rgba(200,225,240,${al * I[i]})`; ctx.lineWidth = lw * m;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
    });
    ctx.globalCompositeOperation = 'source-over';
    // decorations, far to near
    const order = DECO.map((d) => ({ d, z: cam.depth(d.c) })).filter((o) => o.z > -2).sort((p, q) => q.z - p.z);
    for (const { d } of order) {
      for (const p of d.parts) {
        const cx = p.pts.reduce((s, q) => s + q[0], 0) / 4, cy = p.pts.reduce((s, q) => s + q[1], 0) / 4, cz = p.pts.reduce((s, q) => s + q[2], 0) / 4;
        if (p.night) {
          if (!K.path3(ctx, cam, p.pts)) continue;
          ctx.fillStyle = K.rgb(K.mul(C.night, Math.exp(-cam.dist([cx, cy, cz]) * 0.03) * (0.9 + 0.2 * K.hash(Math.round(cz * 3), 4))));
          ctx.fill();
          continue;
        }
        if (p.glass) { if (!K.path3(ctx, cam, p.pts)) continue; ctx.fillStyle = K.rgb(K.mul(p.base, Math.exp(-cam.dist([cx, cy, cz]) * 0.03))); ctx.fill(); continue; }
        K.poly3(ctx, cam, p.pts, shade(p.base, cx, cy, cz, I, cam), false);
      }
    }
    // sign plates sticking out of the left wall, facing down the corridor
    for (const s of SIGNS) {
      const a = [-CW, 2.62, s.z], b = [-CW + 0.42, 2.62, s.z], c = [-CW + 0.42, 2.36, s.z], d = [-CW, 2.36, s.z];
      K.poly3(ctx, cam, [a, b, c, d], shade(K.hex('#e8e4d6'), -CW + 0.2, 2.5, s.z, I, cam), false);
      const fz = Math.exp(-cam.dist([-1.4, 2.5, s.z]) * 0.028) * Math.min(1.2, lightAt(-1.4, 2.5, s.z, I));
      K.onQuad(ctx, cam, a, b, d, 420, 260, (x) => {
        x.fillStyle = K.rgb(K.mul(K.hex('#1f3a6b'), fz)); x.fillRect(16, 16, 388, 228);
        x.fillStyle = K.rgb(K.mul(K.hex('#f2efe4'), fz)); x.font = '700 92px "Noto Sans KR", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        G.decor(() => x.fillText(s.text, 210, 136));
      });
    }
    // the guard-room sign on the right wall above its door
    {
      const a = [XR - 0.003, 2.5, GD.z1 - 0.15], b = [XR - 0.003, 2.5, GD.z0 + 0.15], d = [XR - 0.003, 2.28, GD.z1 - 0.15];
      const fz = Math.min(1.2, lightAt(1.5, 2.4, 1.05, I));
      K.poly3(ctx, cam, [a, b, [XR - 0.003, 2.28, GD.z0 + 0.15], d], K.rgb(K.mul(K.hex('#e8e4d6'), fz)), false);
      K.onQuad(ctx, cam, a, b, d, 400, 160, (x) => { x.fillStyle = K.rgb(K.mul(K.hex('#20303a'), fz)); x.font = '700 104px "Noto Sans KR", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; G.decor(() => x.fillText('경비실', 200, 86)); });
      // the door knob
      const kp = cam.pt([XR - 0.04, 0.95, GD.z1 - 0.12]);
      if (kp && cam.depth([XR, 0.95, GD.z1]) > 1.2) { const r = cam.f * 0.03 / Math.max(0.3, cam.depth([XR, 0.95, GD.z1])); ctx.fillStyle = K.rgb(K.mul(K.hex('#b49a5e'), fz)); ctx.beginPath(); ctx.arc(kp[0], kp[1], r, 0, K.TAU); ctx.fill(); }
    }
    // tube fixtures and their glow
    TUBES.forEach((z, i) => {
      K.poly3(ctx, cam, [[-0.1, 2.985, z - 0.65], [0.1, 2.985, z - 0.65], [0.1, 2.985, z + 0.65], [-0.1, 2.985, z + 0.65]], K.rgb(K.mul([150, 155, 150], 0.6)), false);
      const v = I[i];
      K.poly3(ctx, cam, [[-0.045, 2.95, z - 0.6], [0.045, 2.95, z - 0.6], [0.045, 2.95, z + 0.6], [-0.045, 2.95, z + 0.6]], K.rgb(K.mix([120, 130, 140], [245, 252, 255], v)), false);
    });
    ctx.globalCompositeOperation = 'lighter';
    TUBES.forEach((z, i) => {
      const p = cam.pt([0, 2.93, z]);
      if (!p) return;
      const d = Math.max(0.6, cam.depth([0, 2.93, z]));
      K.glow(ctx, p[0], p[1], cam.f * 0.9 / d, [190, 215, 235], 0.32 * tubeI(i, t));
    });
    // exit sign (green, glowing) above the far door
    {
      const a = [-0.32, 2.62, Z1 - 0.01], b = [0.32, 2.62, Z1 - 0.01], d = [-0.32, 2.36, Z1 - 0.01];
      ctx.globalCompositeOperation = 'source-over';
      K.poly3(ctx, cam, [a, b, [0.32, 2.36, Z1 - 0.01], d], 'rgb(40,190,110)', false);
      K.onQuad(ctx, cam, a, b, d, 640, 260, (x) => {
        x.fillStyle = 'rgb(236,255,240)';
        // running figure pictogram
        x.beginPath(); x.arc(90, 70, 26, 0, K.TAU); x.fill();
        x.lineCap = 'round'; x.strokeStyle = 'rgb(236,255,240)'; x.lineWidth = 26;
        x.beginPath(); x.moveTo(80, 110); x.lineTo(60, 175); x.lineTo(20, 215); x.moveTo(60, 175); x.lineTo(110, 215); x.moveTo(78, 120); x.lineTo(130, 150); x.moveTo(78, 120); x.lineTo(30, 135); x.stroke();
        x.font = '700 120px "Noto Sans KR", sans-serif'; x.textBaseline = 'middle'; x.textAlign = 'left';
        G.decor(() => x.fillText('비상구', 190, 136));
      });
      ctx.globalCompositeOperation = 'lighter';
      const p = cam.pt([0, 2.5, Z1 - 0.05]);
      if (p) K.glow(ctx, p[0], p[1], cam.f * 1.6 / Math.max(1, cam.depth([0, 2.5, Z1])), [60, 220, 130], 0.4);
      const q = cam.pt([0, -2.5, Z1 - 0.05]);
      if (q) K.glow(ctx, q[0], q[1], cam.f * 0.9 / Math.max(1, cam.depth([0, 0, Z1])), [60, 220, 130], 0.16);
    }
    ctx.restore();
  };

  // CAM 03: high on the right wall behind the guard-room door, looking down the corridor
  Corr.cctvCam = (vx, vy, vw, vh) => K.cam({ pos: [1.2, 2.72, -1.25], yaw: -0.1, pitch: -0.33, fov: 66, vx, vy, vw, vh });

  globalThis.Corr = Corr;
})();
