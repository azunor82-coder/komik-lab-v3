// TAPAK BASAH: shared kit. A tiny 3-D projector (camera, near-plane clipping, flat-shaded polygons),
// the badge, the CCTV look, light glows, text on 3-D plates and the subtitles. Everything is a pure
// function of its arguments (no Math.random): parallel render workers draw identical frames.
(function () {
  const { W, H, SAFE, LOOK } = SCORE;
  const K = {};
  const TAU = Math.PI * 2;
  K.TAU = TAU;
  K.cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  K.sm = (a, b, x) => { const u = K.cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
  K.lerp = (a, b, u) => a + (b - a) * u;
  K.ease = (u) => 0.5 - 0.5 * Math.cos(Math.PI * K.cl(u));
  K.hash = (...a) => U.hash(...a);
  K.n1 = (x, seed = 1) => U.noise1(x, seed);
  K.hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  K.rgb = (c, a = 1) => `rgba(${Math.round(K.cl(c[0], 0, 255))},${Math.round(K.cl(c[1], 0, 255))},${Math.round(K.cl(c[2], 0, 255))},${a})`;
  K.mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
  K.mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  // slow handheld drift, deterministic
  K.hand = (t, amp = 1, seed = 3) => ({ x: K.n1(t * 0.35, seed) * 6 * amp, y: K.n1(t * 0.3, seed + 7) * 5 * amp, r: K.n1(t * 0.25, seed + 13) * 0.004 * amp });

  // ---------- offscreen canvases (one per key, reused) ----------
  const CAN = {};
  K.canvas = (key, w, h) => {
    let c = CAN[key];
    if (!c) { c = CAN[key] = document.createElement('canvas'); c.width = w; c.height = h; }
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    return c;
  };

  // ---------- 3-D ----------
  // y is up, the camera looks along +z at yaw 0; +yaw turns right, +pitch looks up.
  K.cam = ({ pos, yaw = 0, pitch = 0, roll = 0, fov = 60, vx = 0, vy = 0, vw = W, vh = H }) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll);
    const f = (vh / 2) / Math.tan((fov * Math.PI) / 360);
    const ox = vx + vw / 2, oy = vy + vh / 2;
    const cam = { pos, f, vw, vh, ox, oy };
    cam.toCam = (p) => {
      const dx = p[0] - pos[0], dy = p[1] - pos[1], dz = p[2] - pos[2];
      const x1 = dx * cy - dz * sy, z1 = dx * sy + dz * cy;
      const y2 = dy * cp - z1 * sp, z2 = dy * sp + z1 * cp;
      return [x1 * cr + y2 * sr, -x1 * sr + y2 * cr, z2];
    };
    cam.proj = (c) => [ox + (c[0] / c[2]) * f, oy - (c[1] / c[2]) * f];
    cam.pt = (p) => { const c = cam.toCam(p); return c[2] > 0.02 ? cam.proj(c) : null; };
    cam.depth = (p) => cam.toCam(p)[2];
    cam.dist = (p) => Math.hypot(p[0] - pos[0], p[1] - pos[1], p[2] - pos[2]);
    return cam;
  };
  const NEAR = 0.03;
  K.clipNear = (cs) => {
    const out = [];
    for (let i = 0; i < cs.length; i++) {
      const a = cs[i], b = cs[(i + 1) % cs.length];
      const ia = a[2] >= NEAR, ib = b[2] >= NEAR;
      if (ia) out.push(a);
      if (ia !== ib) { const u = (NEAR - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, NEAR]); }
    }
    return out;
  };
  // trace a 3-D polygon into the current path; false if it is entirely behind the camera
  K.path3 = (ctx, cam, pts, newPath = true) => {
    const cs = K.clipNear(pts.map(cam.toCam));
    if (cs.length < 3) return false;
    if (newPath) ctx.beginPath();
    cs.forEach((c, i) => { const p = cam.proj(c); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
    ctx.closePath();
    return true;
  };
  K.poly3 = (ctx, cam, pts, fill, seam = true) => {
    if (!K.path3(ctx, cam, pts)) return;
    ctx.fillStyle = fill; ctx.fill();
    if (seam) { ctx.strokeStyle = fill; ctx.lineWidth = 1; ctx.stroke(); } // hides hairline seams between patches
  };
  // map a 2-D drawing (w x h) onto a 3-D quad (corners a=top-left, b=top-right, d=bottom-left), affine
  K.onQuad = (ctx, cam, a, b, d, w, h, drawFn) => {
    const pa = cam.pt(a), pb = cam.pt(b), pd = cam.pt(d);
    if (!pa || !pb || !pd) return;
    ctx.save();
    ctx.transform((pb[0] - pa[0]) / w, (pb[1] - pa[1]) / w, (pd[0] - pa[0]) / h, (pd[1] - pa[1]) / h, pa[0], pa[1]);
    drawFn(ctx);
    ctx.restore();
  };

  // ---------- light ----------
  K.glow = (ctx, x, y, r, color, a = 1) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, K.rgb(color, a)); g.addColorStop(0.35, K.rgb(color, a * 0.35)); g.addColorStop(1, K.rgb(color, 0));
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  K.vgrad = (ctx, x, y, w, h, stops) => { const g = ctx.createLinearGradient(x, y, x, y + h); for (const [o, c] of stops) g.addColorStop(o, c); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); };

  // ---------- the badge (identical in the photo, the flashback and the reflection) ----------
  // a round enamel pin: gold rim, red field, white five-petal flower with a gold heart
  K.badge = (ctx, x, y, r, { glint = 0.5, alpha = 1, squash = 1, rot = 0, dim = 1, wet = 0 } = {}) => {
    const B = LOOK.badge;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, squash);
    ctx.globalAlpha *= alpha;
    // thickness / shadow
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.arc(r * 0.06, r * 0.12, r * 1.02, 0, TAU); ctx.fill();
    // rim
    const rg = ctx.createLinearGradient(-r, -r, r, r);
    rg.addColorStop(0, K.rgb(K.mul(K.hex('#f2d58a'), dim))); rg.addColorStop(0.45, K.rgb(K.mul(K.hex(B.rim), dim))); rg.addColorStop(1, K.rgb(K.mul(K.hex('#6e5320'), dim)));
    ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    // enamel field
    const fg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 0.8);
    fg.addColorStop(0, K.rgb(K.mul(K.hex('#c8323e'), dim))); fg.addColorStop(1, K.rgb(K.mul(K.hex(B.field), dim * 0.8)));
    ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(0, 0, r * 0.8, 0, TAU); ctx.fill();
    // flower: five petals
    ctx.fillStyle = K.rgb(K.mul(K.hex(B.flower), dim));
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * TAU) / 5;
      ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(r * 0.33, 0, r * 0.27, r * 0.17, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    ctx.fillStyle = K.rgb(K.mul(K.hex(B.core), dim)); ctx.beginPath(); ctx.arc(0, 0, r * 0.13, 0, TAU); ctx.fill();
    // fine rim ring
    ctx.strokeStyle = K.rgb(K.mul(K.hex('#8a6a2a'), dim), 0.9); ctx.lineWidth = Math.max(0.5, r * 0.05); ctx.beginPath(); ctx.arc(0, 0, r * 0.8, 0, TAU); ctx.stroke();
    // glint
    if (glint > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(255,245,220,${0.55 * glint})`; ctx.lineWidth = r * 0.12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.9, -2.6, -1.7); ctx.stroke();
      const g = ctx.createRadialGradient(-r * 0.45, -r * 0.55, 0, -r * 0.45, -r * 0.55, r * 0.9);
      g.addColorStop(0, `rgba(255,250,235,${0.5 * glint})`); g.addColorStop(1, 'rgba(255,250,235,0)');
      ctx.fillStyle = g; ctx.fillRect(-r * 1.4, -r * 1.5, r * 1.9, r * 1.9);
    }
    if (wet > 0) { // a few beads of water
      ctx.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 5; i++) {
        const a = U.hash(7, i) * TAU, d = r * (0.2 + 0.6 * U.hash(8, i)), s = r * (0.05 + 0.06 * U.hash(9, i));
        ctx.fillStyle = `rgba(255,255,255,${0.35 * wet})`; ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, s, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  };

  // ---------- the CCTV look ----------
  // src: a low-resolution colour render. Writes the processed feed into dst (same size) with the OSD.
  K.cctv = (src, dst, t, { cam = 'CAM 03', place = '1F 복도', glitch = 0, dark = 0, osd = true } = {}) => {
    const w = dst.width, h = dst.height, x = dst.getContext('2d');
    x.save();
    x.filter = 'grayscale(0.82) contrast(1.22) brightness(1.08)';
    x.drawImage(src, 0, 0, w, h);
    x.filter = 'none';
    // green-teal cast
    x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgb(170,214,206)'; x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = 'screen'; x.fillStyle = 'rgba(16,34,34,1)'; x.fillRect(0, 0, w, h);
    // noise
    x.globalCompositeOperation = 'overlay'; x.globalAlpha = 0.32;
    const tile = G.grain[Math.floor(t * 15) % 4];
    const sx = Math.floor(U.hash(Math.floor(t * 15), 3) * 256), sy = Math.floor(U.hash(Math.floor(t * 15), 4) * 256);
    x.drawImage(tile, sx, sy, 256, 256, 0, 0, w, h);
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    // scanlines
    x.fillStyle = 'rgba(0,0,0,0.16)';
    for (let yy = 0; yy < h; yy += 3) x.fillRect(0, yy, w, 1);
    // a slow rolling bar
    const by = ((t * 0.11) % 1.3 - 0.15) * h;
    const bg = x.createLinearGradient(0, by - h * 0.06, 0, by + h * 0.06);
    bg.addColorStop(0, 'rgba(255,255,255,0)'); bg.addColorStop(0.5, 'rgba(255,255,255,0.05)'); bg.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = bg; x.fillRect(0, by - h * 0.06, w, h * 0.12);
    // glitch tears
    if (glitch > 0) {
      for (let i = 0; i < 6; i++) {
        const yy = U.hash(Math.floor(t * 30), i, 1) * h, hh = 2 + U.hash(Math.floor(t * 30), i, 2) * h * 0.04, off = (U.hash(Math.floor(t * 30), i, 3) - 0.5) * w * 0.08 * glitch;
        x.drawImage(dst, 0, yy, w, hh, off, yy, w, hh);
        x.fillStyle = `rgba(220,255,250,${0.08 * glitch})`; x.fillRect(0, yy, w, 1);
      }
    }
    // vignette
    const vg = x.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.55)');
    x.fillStyle = vg; x.fillRect(0, 0, w, h);
    if (dark > 0) { x.fillStyle = `rgba(0,0,0,${dark})`; x.fillRect(0, 0, w, h); }
    x.restore();
    if (osd) K.osd(x, w, h, t, cam, place);
  };
  // the DVR's on-screen display (also drawn on its own over an enlarged feed, so it stays sharp)
  K.osd = (x, w, h, t, cam = 'CAM 03', place = '1F 복도', fsz) => {
    x.save();
    const fs = fsz || Math.round(h * 0.042);
    x.font = `700 ${fs}px Inter, sans-serif`; x.textBaseline = 'top';
    const osd = (s, xx, yy, align = 'left') => { x.textAlign = align; x.lineWidth = fs * 0.18; x.strokeStyle = 'rgba(0,0,0,0.8)'; x.strokeText(s, xx, yy); x.fillStyle = 'rgba(236,244,240,0.92)'; x.fillText(s, xx, yy); };
    G.decor(() => {
      osd(`${cam}`, fs * 0.8, fs * 0.7);
      x.font = `700 ${fs}px "Noto Sans KR", Inter, sans-serif`;
      osd(place, fs * 0.8, fs * 1.9);
      x.font = `700 ${fs}px Inter, sans-serif`;
      const sec = 47 + Math.floor(t), mm = 13 + Math.floor(sec / 60), ss = sec % 60;
      osd(`2026-11-02  02:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, fs * 0.8, h - fs * 1.8);
      if (Math.floor(t * 1.2) % 2 === 0) { x.fillStyle = 'rgba(230,40,40,0.95)'; x.beginPath(); x.arc(w - fs * 3.6, fs * 1.25, fs * 0.36, 0, TAU); x.fill(); }
      osd('REC', w - fs * 0.8, fs * 0.7, 'right');
    });
    x.restore();
  };

  // ---------- subtitles (short BM lines, inside the 9:16 safe area) ----------
  K.wrap = (ctx, text, maxW) => {
    const words = text.split(' '), lines = [];
    let cur = '';
    for (const w of words) { const tryS = cur ? cur + ' ' + w : w; if (ctx.measureText(tryS).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tryS; }
    if (cur) lines.push(cur);
    // balance two lines
    if (lines.length === 2) {
      const all = text.split(' ');
      let best = null;
      for (let i = 1; i < all.length; i++) { const a = all.slice(0, i).join(' '), b = all.slice(i).join(' '); const wa = ctx.measureText(a).width, wb = ctx.measureText(b).width; if (wa <= maxW && wb <= maxW) { const d = Math.abs(wa - wb); if (!best || d < best.d) best = { d, a, b }; } }
      if (best) return [best.a, best.b];
    }
    return lines;
  };
  K.subtitles = (ctx, t) => {
    const s = SCORE.SUBS.find((q) => t >= q.t - 0.05 && t < q.hold + 0.2);
    if (!s) return;
    const a = K.sm(s.t - 0.05, s.t + 0.1, t) * (1 - K.sm(s.hold - 0.05, s.hold + 0.15, t));
    if (a <= 0.01) return;
    let text = s.text;
    if (s.words) text = s.words.filter(([, wt]) => t >= wt - 0.04).map(([w]) => w).join(' ');
    if (!text) return;
    const size = s.whisper ? 50 : 52;
    const cx = SAFE.x + SAFE.w / 2, maxW = SAFE.w - 60;
    ctx.save();
    ctx.font = `700 ${size}px Inter, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const lines = K.wrap(ctx, s.words ? s.text : text, maxW);
    // progressive lines reuse the full layout so words don't jump
    const shown = s.words ? [text] : lines;
    const lh = size * 1.28, base = SAFE.y + SAFE.h - 30 - (shown.length - 1) * lh;
    ctx.globalAlpha = a;
    shown.forEach((ln, i) => {
      const y = base + i * lh;
      ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 2;
      ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(0,0,0,0.75)'; ctx.strokeText(ln, cx, y);
      ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      ctx.fillStyle = s.whisper ? '#d6e0ea' : '#f4f1ea';
      ctx.fillText(ln, cx, y);
    });
    ctx.restore();
  };

  globalThis.K = K;
})();
