// TAPAK BASAH: the film. Picks the shot for time t (score.js SHOTS), draws it, dissolves where the score
// says so, then the subtitles. Every shot is a pure function of t.
(function () {
  const { W, H, SHOTS, shotAt, ev } = SCORE;
  const SHOT = () => ({
    monitorWide: Room.monitorWide, cctvFull: Room.cctvFull, pov: Room.pov, knob: Room.knob, knobStop: Room.knobStop,
    latch: globalThis.Inside && Inside.latch, under: globalThis.Inside && Inside.under, photo: globalThis.Photo && Photo.photo,
    steps: globalThis.Past && Past.steps, hide: globalThis.Past && Past.hide, count: globalThis.Past && Past.count, ripples: globalThis.Past && Past.ripples,
    badgeStep: globalThis.Past && Past.badgeStep, still: globalThis.Past && Past.still,
    speaker: globalThis.Inside && Inside.speaker, plug: globalThis.Inside && Inside.plug, reflect: globalThis.Mirror && Mirror.reflect, face: globalThis.Mirror && Mirror.face,
    black: (ctx) => { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); },
  });
  let TABLE = null;
  const drawShot = (ctx, s, t) => {
    const fn = TABLE[s.id];
    if (fn) { ctx.save(); fn(ctx, t, s); ctx.restore(); return; }
    ctx.fillStyle = '#101418'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#556'; ctx.font = '700 60px Inter'; ctx.textAlign = 'center'; G.decor(() => ctx.fillText(s.id, W / 2, H / 2));
  };
  Studio.film({
    fadeOut: 0,
    post: (t) => ({ paper: 0, grain: t >= ev.black ? 0 : 0.075, vignette: t >= ev.black ? 0 : 0.5 }),
    init: async () => {
      await Studio.loadFont('Noto Sans KR', 'assets/NotoSansKR-subset.woff2', '700');
      TABLE = SHOT();
      if (globalThis.Photo && Photo.init) Photo.init();
    },
    draw(ctx, t) {
      const s = shotAt(t);
      drawShot(ctx, s, t);
      // a dissolve from the previous shot, where asked
      if (s.dissolve && t < s.t + s.dissolve) {
        const prev = SHOTS[SHOTS.indexOf(s) - 1];
        const c = K.canvas('dissolve', W, H), x = c.getContext('2d');
        x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
        drawShot(x, prev, t);
        ctx.save(); ctx.globalAlpha = 1 - K.ease((t - s.t) / s.dissolve); ctx.drawImage(c, 0, 0); ctx.restore();
      }
      if (t < ev.black) K.subtitles(ctx, t);
    },
  });
})();
