// TAPAK BASAH: the class photo. Back (half soaked, the handwriting as an edit layer), the flip, the front
// (an old class photo), the push to the front-row girl and her badge. Photo units: 1500 x 1000.
(function () {
  const { W, H, ev, LOOK, NOTE } = SCORE;
  const P = {};
  const PW = 1500, PH = 1000;
  const SIS = { x: 520, y: 688 }; // the front-row girl's head (photo units)
  const BADGE = { x: 545, y: 770, r: 12 };

  // ---------- a child in the photo ----------
  const kid = (x, y, i, { girl, row, seated, sister }) => {
    const r = 29 + (row === 2 ? 3 : 0);
    const skin = sister ? K.hex(LOOK.sister.skin) : K.mix(K.hex('#e0bfa4'), K.hex('#c99c7e'), U.hash(i, 3));
    const hair = K.hex('#14110f');
    const shirt = [236, 234, 226], navy = K.hex(LOOK.sister.pinafore);
    const sw = r * 1.45, by = y + r * 0.95; // half shoulder width, shoulder line
    const tl = seated ? r * 2.5 : r * 3.4; // torso length
    // arms (shirt sleeves) behind the torso
    k.fillStyle = K.rgb(K.mul(shirt, 0.86));
    k.beginPath(); k.roundRect(x - sw - r * 0.12, by + r * 0.2, r * 0.55, tl * 0.82, r * 0.25); k.roundRect(x + sw - r * 0.43, by + r * 0.2, r * 0.55, tl * 0.82, r * 0.25); k.fill();
    // torso: rounded shoulders
    k.fillStyle = K.rgb(shirt);
    k.beginPath(); k.moveTo(x - sw, by + r * 0.5); k.quadraticCurveTo(x - sw, by, x - sw * 0.55, by); k.lineTo(x + sw * 0.55, by); k.quadraticCurveTo(x + sw, by, x + sw, by + r * 0.5);
    k.lineTo(x + sw * 0.92, by + tl); k.lineTo(x - sw * 0.92, by + tl); k.closePath(); k.fill();
    if (girl) {
      // navy pinafore: a bib with two straps
      k.fillStyle = K.rgb(navy);
      k.beginPath(); k.moveTo(x - sw * 0.58, by + r * 0.75); k.lineTo(x + sw * 0.58, by + r * 0.75); k.lineTo(x + sw * 0.95, by + tl); k.lineTo(x - sw * 0.95, by + tl); k.closePath(); k.fill();
      k.fillRect(x - sw * 0.62, by, r * 0.28, r * 0.8); k.fillRect(x + sw * 0.62 - r * 0.28, by, r * 0.28, r * 0.8);
    } else {
      // navy V-neck vest
      k.fillStyle = K.rgb(K.mul(navy, 1.08));
      k.beginPath(); k.moveTo(x - sw * 0.85, by + r * 0.15); k.lineTo(x - r * 0.3, by + r * 0.1); k.lineTo(x, by + r * 1.1); k.lineTo(x + r * 0.3, by + r * 0.1); k.lineTo(x + sw * 0.85, by + r * 0.15); k.lineTo(x + sw * 0.92, by + tl); k.lineTo(x - sw * 0.92, by + tl); k.closePath(); k.fill();
    }
    // round collar
    k.fillStyle = 'rgb(250,250,246)';
    k.beginPath(); k.ellipse(x - r * 0.28, by + r * 0.12, r * 0.34, r * 0.2, 0.35, 0, K.TAU); k.ellipse(x + r * 0.28, by + r * 0.12, r * 0.34, r * 0.2, -0.35, 0, K.TAU); k.fill();
    if (!sister && U.hash(i, 9) > 0.35) { k.fillStyle = 'rgb(248,248,244)'; k.fillRect(x + sw * 0.18, by + r * 1.2, r * 0.8, r * 0.3); }
    // seated: the lap, and hands folded on it
    if (seated) {
      k.fillStyle = K.rgb(K.mul(navy, girl ? 1 : 0.8));
      k.beginPath(); k.roundRect(x - sw * 1.05, by + tl - r * 0.15, sw * 2.1, r * 0.95, r * 0.3); k.fill();
      k.fillStyle = K.rgb(K.mul(skin, 0.92)); k.beginPath(); k.ellipse(x - r * 0.25, by + tl + r * 0.05, r * 0.34, r * 0.22, 0.2, 0, K.TAU); k.ellipse(x + r * 0.25, by + tl + r * 0.05, r * 0.34, r * 0.22, -0.2, 0, K.TAU); k.fill();
    }
    // neck + head
    k.fillStyle = K.rgb(K.mul(skin, 0.8)); k.fillRect(x - r * 0.3, y + r * 0.6, r * 0.6, r * 0.5);
    const hg = k.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r * 1.1);
    hg.addColorStop(0, K.rgb(K.mul(skin, 1.06))); hg.addColorStop(1, K.rgb(K.mul(skin, 0.8)));
    k.fillStyle = hg; k.beginPath(); k.moveTo(x - r * 0.86, y - r * 0.2); k.quadraticCurveTo(x - r * 0.9, y + r * 0.7, x, y + r * 1.0); k.quadraticCurveTo(x + r * 0.9, y + r * 0.7, x + r * 0.86, y - r * 0.2); k.quadraticCurveTo(x + r * 0.8, y - r * 1.0, x, y - r * 1.0); k.quadraticCurveTo(x - r * 0.8, y - r * 1.0, x - r * 0.86, y - r * 0.2); k.fill();
    // ears
    k.fillStyle = K.rgb(K.mul(skin, 0.86)); k.beginPath(); k.ellipse(x - r * 0.88, y + r * 0.05, r * 0.14, r * 0.22, 0, 0, K.TAU); k.ellipse(x + r * 0.88, y + r * 0.05, r * 0.14, r * 0.22, 0, 0, K.TAU); k.fill();
    // hair
    k.fillStyle = K.rgb(hair);
    if (girl) {
      // bob with straight bangs
      k.beginPath(); k.moveTo(x - r * 1.0, y + r * 0.62); k.quadraticCurveTo(x - r * 1.16, y - r * 1.22, x, y - r * 1.12); k.quadraticCurveTo(x + r * 1.16, y - r * 1.22, x + r * 1.0, y + r * 0.62);
      k.lineTo(x + r * 0.72, y + r * 0.6); k.lineTo(x + r * 0.76, y - r * 0.3); k.lineTo(x - r * 0.76, y - r * 0.3); k.lineTo(x - r * 0.72, y + r * 0.6); k.closePath(); k.fill();
      k.strokeStyle = 'rgba(120,110,100,0.25)'; k.lineWidth = r * 0.04; for (let q = -3; q <= 3; q++) { k.beginPath(); k.moveTo(x + q * r * 0.22, y - r * 0.95); k.lineTo(x + q * r * 0.22, y - r * 0.33); k.stroke(); }
      if (!sister && U.hash(i, 5) > 0.6) { k.beginPath(); k.ellipse(x - r * 1.05, y + r * 0.2, r * 0.25, r * 0.5, 0.3, 0, K.TAU); k.ellipse(x + r * 1.05, y + r * 0.2, r * 0.25, r * 0.5, -0.3, 0, K.TAU); k.fill(); }
    } else {
      k.beginPath(); k.moveTo(x - r * 0.9, y - r * 0.05); k.quadraticCurveTo(x - r * 1.0, y - r * 1.15, x, y - r * 1.1); k.quadraticCurveTo(x + r * 1.0, y - r * 1.15, x + r * 0.9, y - r * 0.05); k.quadraticCurveTo(x + r * 0.6, y - r * 0.6, x, y - r * 0.62); k.quadraticCurveTo(x - r * 0.6, y - r * 0.6, x - r * 0.9, y - r * 0.05); k.fill();
    }
    // face: almond eyes with a catch-light, soft brows, a nose shadow, closed lips; mostly straight faces
    const ey = y + r * 0.08;
    for (const sx of [-1, 1]) {
      k.fillStyle = 'rgba(245,240,232,0.85)'; k.beginPath(); k.ellipse(x + sx * r * 0.33, ey, r * 0.17, r * 0.085, 0, 0, K.TAU); k.fill();
      k.fillStyle = 'rgba(30,20,16,0.95)'; k.beginPath(); k.ellipse(x + sx * r * 0.32, ey + r * 0.005, r * 0.085, r * 0.08, 0, 0, K.TAU); k.fill();
      k.strokeStyle = 'rgba(30,20,16,0.8)'; k.lineWidth = r * 0.04; k.beginPath(); k.ellipse(x + sx * r * 0.33, ey, r * 0.17, r * 0.085, 0, Math.PI * 1.05, Math.PI * 1.95); k.stroke();
      k.fillStyle = 'rgba(255,255,255,0.8)'; k.beginPath(); k.arc(x + sx * r * 0.3, ey - r * 0.02, r * 0.022, 0, K.TAU); k.fill();
      k.strokeStyle = girl ? 'rgba(40,28,22,0.35)' : 'rgba(30,22,18,0.6)'; k.lineWidth = r * 0.05;
      if (!girl) { k.beginPath(); k.moveTo(x + sx * r * 0.18, ey - r * 0.22); k.lineTo(x + sx * r * 0.5, ey - r * 0.2); k.stroke(); }
    }
    k.fillStyle = 'rgba(150,95,75,0.3)'; k.beginPath(); k.ellipse(x + r * 0.04, y + r * 0.34, r * 0.08, r * 0.05, 0, 0, K.TAU); k.fill();
    k.strokeStyle = 'rgba(150,70,60,0.75)'; k.lineWidth = r * 0.06; k.lineCap = 'round';
    k.beginPath();
    if (U.hash(i, 7) > 0.6 && !sister) { k.arc(x, y + r * 0.46, r * 0.17, 0.3, Math.PI - 0.3); } else { k.moveTo(x - r * 0.14, y + r * 0.58); k.quadraticCurveTo(x, y + r * 0.62, x + r * 0.14, y + r * 0.58); }
    k.stroke();
    if (sister) K.badge(k, BADGE.x, BADGE.y, BADGE.r, { glint: 0.6 });
  };
  let k = null; // the context the photo is being drawn into

  // ---------- front ----------
  P.front = (ctx) => {
    k = ctx;
    ctx.save();
    // white border
    ctx.fillStyle = '#ece8dc'; ctx.fillRect(0, 0, PW, PH);
    ctx.beginPath(); ctx.rect(40, 40, PW - 80, PH - 80); ctx.clip();
    // sky, building, yard
    K.vgrad(ctx, 0, 0, PW, 300, [[0, '#b9c6cc'], [1, '#d8dcd6']]);
    ctx.fillStyle = '#c4bba8'; ctx.fillRect(40, 130, PW, 470);
    ctx.fillStyle = '#a89e8a'; ctx.fillRect(40, 130, PW, 18);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) { ctx.fillStyle = r === 2 ? '#5d6a70' : '#6d7a80'; ctx.fillRect(80 + c * 158, 170 + r * 120, 120, 82); ctx.fillStyle = 'rgba(230,236,236,0.35)'; ctx.fillRect(80 + c * 158, 170 + r * 120, 120, 6); ctx.fillStyle = '#b3aa96'; ctx.fillRect(138 + c * 158, 170 + r * 120, 5, 82); }
    // a plaque over the entrance (unreadable at this size: just a block)
    ctx.fillStyle = '#5a4a36'; ctx.fillRect(640, 140, 220, 24);
    // a tree at the left
    ctx.fillStyle = '#56604a'; ctx.beginPath(); ctx.ellipse(70, 240, 120, 170, 0, 0, K.TAU); ctx.fill(); ctx.fillStyle = '#3a3226'; ctx.fillRect(60, 330, 20, 280);
    K.vgrad(ctx, 0, 590, PW, PH - 590, [[0, '#a7977a'], [1, '#8f8068']]);
    // a bench for the back row
    ctx.fillStyle = '#6a5a44'; ctx.fillRect(110, 640, 1280, 30);
    // three rows
    const back = 9, mid = 9, front = 8;
    for (let i = 0; i < back; i++) kid(170 + i * 145, 400, 100 + i, { girl: i % 3 === 1, row: 0 });
    // the teacher at the end of the middle row
    {
      const x = 1330, y = 470;
      k.fillStyle = '#3c3a40'; k.beginPath(); k.roundRect(x - 52, y + 40, 104, 330, 30); k.fill();
      k.fillStyle = '#d9b9a0'; k.beginPath(); k.ellipse(x, y, 30, 36, 0, 0, K.TAU); k.fill();
      k.fillStyle = '#18140f'; k.beginPath(); k.ellipse(x, y - 18, 33, 24, 0, Math.PI, K.TAU); k.fill();
      k.fillStyle = 'rgba(25,18,14,0.9)'; k.beginPath(); k.ellipse(x - 11, y + 2, 3, 2.5, 0, 0, K.TAU); k.ellipse(x + 11, y + 2, 3, 2.5, 0, 0, K.TAU); k.fill();
    }
    for (let i = 0; i < mid - 1; i++) kid(215 + i * 140, 545, 200 + i, { girl: i % 2 === 0, row: 1 });
    for (let i = 0; i < front; i++) {
      const x = 225 + i * 148;
      kid(i === 2 ? SIS.x : x, 688, 300 + i, { girl: i % 2 === 0 || i === 2, row: 2, seated: true, sister: i === 2 });
    }
    ctx.restore();
    // age: fade toward warm, lift the blacks, grain and a crease
    ctx.save();
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(236,214,180,0.55)'; ctx.fillRect(40, 40, PW - 80, PH - 80);
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(70,60,50,0.35)'; ctx.fillRect(40, 40, PW - 80, PH - 80);
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgba(255,250,240,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(980, 40); ctx.bezierCurveTo(1000, 300, 960, 600, 1010, 960); ctx.stroke();
    for (let i = 0; i < 220; i++) { ctx.fillStyle = `rgba(255,255,255,${0.1 + 0.2 * U.hash(i, 41)})`; ctx.fillRect(40 + U.hash(i, 42) * (PW - 80), 40 + U.hash(i, 43) * (PH - 80), 1 + U.hash(i, 44) * 3, 1 + U.hash(i, 45) * 2); }
    // water damage on the right half: a tide line and a washed, cooler stain
    ctx.beginPath();
    ctx.moveTo(PW, 0); ctx.lineTo(880, 0);
    for (let y = 0; y <= PH; y += 25) ctx.lineTo(880 + 60 * Math.sin(y * 0.013) + 30 * Math.sin(y * 0.041 + 1), y);
    ctx.lineTo(PW, PH); ctx.closePath();
    ctx.save(); ctx.clip();
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(150,170,180,0.75)'; ctx.fillRect(0, 0, PW, PH);
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(60,70,80,0.4)'; ctx.fillRect(0, 0, PW, PH);
    ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(255,255,255,${0.08 + 0.12 * U.hash(i, 51)})`; ctx.beginPath(); ctx.arc(900 + U.hash(i, 52) * 600, U.hash(i, 53) * PH, 4 + U.hash(i, 54) * 14, 0, K.TAU); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = 'rgba(110,80,50,0.55)'; ctx.lineWidth = 5; ctx.beginPath();
    for (let y = 0; y <= PH; y += 25) { const xx = 880 + 60 * Math.sin(y * 0.013) + 30 * Math.sin(y * 0.041 + 1); if (y) ctx.lineTo(xx, y); else ctx.moveTo(xx, y); }
    ctx.stroke();
    ctx.restore();
  };

  // ---------- back: half soaked, with the writing ----------
  P.back = (ctx, t, focus) => {
    ctx.save();
    const pg = ctx.createLinearGradient(0, 0, PW, PH); pg.addColorStop(0, '#e9e4d6'); pg.addColorStop(1, '#d8d1bf');
    ctx.fillStyle = pg; ctx.fillRect(0, 0, PW, PH);
    // faint printed paper lines (photo paper backing)
    ctx.strokeStyle = 'rgba(160,150,130,0.18)'; ctx.lineWidth = 2;
    for (let i = -10; i < 30; i++) { ctx.beginPath(); ctx.moveTo(i * 90, 0); ctx.lineTo(i * 90 + 500, PH); ctx.stroke(); }
    // soaked left half (mirror of the front's right half): darker, wrinkled, beaded
    ctx.save();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(620, 0);
    for (let y = 0; y <= PH; y += 25) ctx.lineTo(PW - (880 + 60 * Math.sin(y * 0.013) + 30 * Math.sin(y * 0.041 + 1)), y);
    ctx.lineTo(0, PH); ctx.closePath(); ctx.clip();
    ctx.fillStyle = 'rgba(95,105,105,0.55)'; ctx.fillRect(0, 0, PW, PH);
    for (let i = 0; i < 14; i++) { const yy = U.hash(i, 61) * PH; const g = ctx.createLinearGradient(0, yy - 30, 0, yy + 30); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.08)'); ctx.fillStyle = g; ctx.fillRect(0, yy - 30, 700, 60); }
    for (let i = 0; i < 60; i++) {
      const bx = U.hash(i, 71) * 600, by0 = U.hash(i, 72) * PH, br = 4 + U.hash(i, 73) * 12;
      const fall = i < 8 ? ((t * (20 + 30 * U.hash(i, 74)) + U.hash(i, 75) * 500) % 1200) : 0; // a few drops run down
      ctx.fillStyle = 'rgba(40,50,52,0.35)'; ctx.beginPath(); ctx.arc(bx, (by0 + fall) % PH, br, 0, K.TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.arc(bx - br * 0.3, (by0 + fall) % PH - br * 0.3, br * 0.35, 0, K.TAU); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(110,90,60,0.5)'; ctx.lineWidth = 5; ctx.beginPath();
    for (let y = 0; y <= PH; y += 25) { const xx = PW - (880 + 60 * Math.sin(y * 0.013) + 30 * Math.sin(y * 0.041 + 1)); if (y) ctx.lineTo(xx, y); else ctx.moveTo(xx, y); }
    ctx.stroke();
    // the writing: ballpoint, blurred where the paper is wet; sharpens as the camera finds focus
    const blur = (1 - focus) * 6;
    ctx.fillStyle = 'rgba(28,32,58,0.92)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '700 132px Caveat, cursive';
    const lines = [['Jangan', 'biar', 'dia', 'kira'], ['sampai', 'habis.']];
    G.decor(() => {
      ctx.save();
      ctx.translate(760, 470); ctx.rotate(-0.05);
      lines.forEach((ws, li) => {
        const full = ws.join(' '), wFull = ctx.measureText(full).width;
        let xx = -wFull / 2;
        for (const w of ws) {
          const ww = ctx.measureText(w + ' ').width;
          const wet = xx + ww / 2 < -100 ? 1 : 0; // left of the tide line the ink has bled
          ctx.filter = `blur(${(blur + wet * 2.2).toFixed(2)}px)`;
          ctx.globalAlpha = wet ? 0.75 : 1;
          ctx.textAlign = 'left';
          ctx.fillText(w, xx, li * 150 - 70 + (li ? 10 : 0));
          xx += ww;
        }
      });
      ctx.restore();
    });
    ctx.filter = 'none'; ctx.globalAlpha = 1;
    ctx.restore();
  };

  // ---------- the guard's thumbs at the photo's lower corners (photo units) ----------
  const thumbs = (ctx, light) => {
    const skin = K.hex(LOOK.guard.skin);
    for (const sx of [-1, 1]) {
      ctx.save(); ctx.translate(sx < 0 ? 70 : PW - 70, PH); ctx.scale(sx < 0 ? 1 : -1, 1);
      // jacket cuff and the heel of the hand below the photo's edge
      ctx.fillStyle = K.rgb(K.mul(K.hex(LOOK.guard.jacket), 0.8 * light)); ctx.beginPath(); ctx.moveTo(-260, 180); ctx.lineTo(40, 140); ctx.lineTo(120, 700); ctx.lineTo(-360, 700); ctx.closePath(); ctx.fill();
      const pg = ctx.createLinearGradient(0, 0, 0, 200); pg.addColorStop(0, K.rgb(K.mul(skin, 0.7 * light))); pg.addColorStop(1, K.rgb(K.mul(skin, 0.35 * light)));
      ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(-190, 170); ctx.bezierCurveTo(-180, 40, -60, -6, 40, 4); ctx.bezierCurveTo(90, 10, 110, 60, 80, 150); ctx.closePath(); ctx.fill();
      // the thumb lies over the photo's lower corner, its tip pointing up and in
      const g = ctx.createLinearGradient(-20, 0, 70, -120); g.addColorStop(0, K.rgb(K.mul(skin, 0.62 * light))); g.addColorStop(1, K.rgb(K.mul(skin, 0.98 * light)));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-40, 30); ctx.bezierCurveTo(-30, -60, 0, -130, 40, -150); ctx.bezierCurveTo(70, -165, 92, -140, 84, -112); ctx.bezierCurveTo(74, -70, 60, -20, 56, 30); ctx.closePath(); ctx.fill();
      ctx.fillStyle = K.rgb(K.mul(skin, 1.1 * light)); ctx.beginPath(); ctx.ellipse(64, -128, 17, 24, 0.45, 0, K.TAU); ctx.fill();
      ctx.strokeStyle = K.rgb(K.mul(skin, 0.45 * light), 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-6, -60); ctx.quadraticCurveTo(16, -70, 36, -62); ctx.stroke();
      ctx.restore();
    }
  };

  // ---------- the shot ----------
  // camera keyframes: [t, cx, cy, scale(px per photo unit), rot]
  const KF = [
    [32.95, 760, 520, 0.42, 0.2], [33.25, 760, 520, 0.43, 0.19], [34.15, 750, 520, 0.66, 0.02], [36.5, 750, 515, 0.7, 0.01],
    [38.35, 770, 470, 1.08, 0.0], [41.8, 770, 470, 1.16, 0.0], [42.45, 750, 500, 0.72, 0.0], [43.7, 750, 500, 0.74, 0.0],
    [45.9, SIS.x + 10, SIS.y + 40, 2.3, 0.0], [46.15, SIS.x + 10, SIS.y + 42, 2.36, 0.0], [48.4, BADGE.x, BADGE.y, 4.9, 0.0], [49.4, BADGE.x, BADGE.y, 5.1, 0.0],
  ];
  const view = (t) => {
    let i = 0;
    while (i < KF.length - 2 && t > KF[i + 1][0]) i++;
    const a = KF[i], b = KF[i + 1], u = K.ease((t - a[0]) / (b[0] - a[0]));
    return { cx: K.lerp(a[1], b[1], u), cy: K.lerp(a[2], b[2], u), sc: K.lerp(a[3], b[3], u), rot: K.lerp(a[4], b[4], u) };
  };
  P.photo = (ctx, t, s) => {
    const v = view(t), hd = K.hand(t, 0.9, 61);
    const onFloor = 1 - K.sm(ev.pickUp, ev.pickUp + 0.6, t);
    const light = 0.62 + 0.38 * (1 - onFloor);
    // background: the dark floor first, then the dark room behind the held photo
    ctx.fillStyle = '#050607'; ctx.fillRect(0, 0, W, H);
    if (onFloor > 0) { ctx.globalAlpha = onFloor; const g = ctx.createRadialGradient(W / 2, H * 0.3, 50, W / 2, H * 0.3, 1100); g.addColorStop(0, '#2b3536'); g.addColorStop(1, '#070909'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    const fp = K.cl((t - ev.flip0) / (ev.flip1 - ev.flip0));
    const flipS = Math.cos(Math.PI * fp); // 1 → -1
    const front = fp >= 0.5;
    const focus = K.sm(38.15, 38.75, t);
    // a separate layer for the depth-of-field at the end
    const dof = K.sm(46.4, 47.6, t);
    const L = K.canvas('photoLayer', W, H);
    const c = L.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    c.save();
    c.translate(W / 2 + hd.x, H * 0.4 + hd.y); c.rotate(v.rot + hd.r); c.scale(v.sc, v.sc);
    c.translate(-v.cx, -v.cy);
    // flip around the photo's vertical centre line
    c.translate(PW / 2, 0); c.scale(Math.max(0.02, Math.abs(flipS)), 1); c.translate(-PW / 2, 0);
    c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillRect(18, 26, PW, PH); // shadow
    if (front) P.front(c); else P.back(c, t, focus);
    // light: the monitor's cool glow from the left, darker on the right
    const lg = c.createLinearGradient(0, 0, PW, 0);
    lg.addColorStop(0, `rgba(90,150,170,${0.12})`); lg.addColorStop(1, `rgba(0,0,0,${0.5 - 0.25 * light})`);
    c.fillStyle = lg; c.fillRect(0, 0, PW, PH);
    if (fp > 0 && fp < 1) { c.fillStyle = `rgba(0,0,0,${0.5 * Math.sin(Math.PI * fp)})`; c.fillRect(0, 0, PW, PH); }
    if (onFloor < 1 && v.sc < 1.3) { c.globalAlpha = 1 - onFloor; thumbs(c, light); c.globalAlpha = 1; }
    c.restore();
    const soft = front ? 0.5 + 0.22 * v.sc : 0;
    ctx.save(); ctx.filter = `blur(${(soft + dof * 10).toFixed(2)}px)`; ctx.drawImage(L, 0, 0); ctx.filter = 'none'; ctx.restore();
    if (dof > 0) {
      // the badge stays sharp
      const m = K.canvas('photoMask', W, H), mx = m.getContext('2d');
      mx.setTransform(1, 0, 0, 1, 0, 0); mx.clearRect(0, 0, W, H); mx.filter = `blur(${soft.toFixed(2)}px)`; mx.drawImage(L, 0, 0); mx.filter = 'none';
      const bx = W / 2 + hd.x, by = H * 0.4 + hd.y, rr = 330;
      const g = mx.createRadialGradient(bx, by, rr * 0.45, bx, by, rr);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      mx.globalCompositeOperation = 'destination-in'; mx.fillStyle = g; mx.fillRect(0, 0, W, H); mx.globalCompositeOperation = 'source-over';
      ctx.drawImage(m, 0, 0);
    }
  };

  globalThis.Photo = P;
})();
