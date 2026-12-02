// Confeti para la pantalla LED (gol y campeón). Cada papelito depende solo del tiempo desde que
// arrancó la animación (física cerrada: gravedad + rozamiento del aire + vaivén + giro 3D), así
// en vivo y al exportar a video cuadro a cuadro se ve exactamente igual.
// Uso: const cf = Confeti(canvas); cf.canon(t0, x, y, angulo°, apertura°, cantidad, colores, fuerza);
//      cf.lluvia(desde, hasta, cantidad, colores); cf.draw(t)  (t en segundos; x,y en fracción 0..1)
window.Confeti = function (canvas, semilla) {
  const g = canvas.getContext('2d');
  let P = [], W = 1, H = 1, sd = semilla || 7;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  function size() {
    const r = canvas.getBoundingClientRect(), k = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.width = Math.max(1, Math.round(r.width * k)); H = canvas.height = Math.max(1, Math.round(r.height * k));
  }
  function nuevo(t0, x0, y0, vx, vy, col) {
    const k = 1.1 + rnd() * 1.4;                       // rozamiento: los livianos flotan más
    P.push({ t0, x0, y0, vx, vy, k, gy: 1.05, col, w: .009 + rnd() * .008, h: .016 + rnd() * .012,
      a0: rnd() * 6.28, wa: (rnd() - .5) * 9, fw: 6 + rnd() * 10, fp: rnd() * 6.28, sw: .008 + rnd() * .018, sf: 1.5 + rnd() * 2.5, sp: rnd() * 6.28,
      cinta: rnd() < .12 });
  }
  function canon(t0, x, y, ang, ab, n, cols, fuerza) {
    for (let i = 0; i < n; i++) {
      const a = (ang + (rnd() - .5) * ab) * Math.PI / 180, v = (fuerza || 2) * (.55 + rnd() * .6);
      nuevo(t0 + rnd() * .08, x, y, Math.cos(a) * v, -Math.sin(a) * v, cols[i % cols.length]);
    }
  }
  function lluvia(t0, t1, n, cols) {
    for (let i = 0; i < n; i++) nuevo(t0 + rnd() * (t1 - t0), rnd() * 1.04 - .02, -.04 - rnd() * .05, (rnd() - .5) * .1, .05, cols[i % cols.length]);
  }
  function tono(hex, f) {   // oscurece la cara de atrás del papelito
    const m = /^#?([0-9a-f]{6})$/i.exec(hex); if (!m) return hex;
    const n = parseInt(m[1], 16); return `rgb(${(n >> 16) * f | 0},${(n >> 8 & 255) * f | 0},${(n & 255) * f | 0})`;
  }
  function draw(t) {
    g.clearRect(0, 0, W, H);
    for (const q of P) {
      const s = t - q.t0; if (s < 0) continue;
      const e = 1 - Math.exp(-q.k * s), vt = q.gy / q.k;
      const y = q.y0 + vt * s + (q.vy - vt) * e / q.k; if (y > 1.08) continue;
      const x = q.x0 + q.vx * e / q.k + q.sw * Math.sin(s * q.sf + q.sp) * Math.min(1, s);
      const fl = Math.cos(s * q.fw + q.fp);
      g.save(); g.translate(x * W, y * H); g.rotate(q.a0 + q.wa * s);
      g.fillStyle = fl > 0 ? q.col : tono(q.col, .62);
      const w = q.w * W, h = (q.cinta ? q.h * 2.6 : q.h) * H * Math.max(.12, Math.abs(fl));
      g.fillRect(-w / 2, -h / 2, w, h); g.restore();
    }
  }
  // saca los papelitos que ya cayeron (para pantallas que quedan mucho tiempo)
  function limpiar(t) { P = P.filter(q => t - q.t0 < 14); }
  return { size, canon, lluvia, draw, limpiar, reset() { P = []; g.clearRect(0, 0, W, H); } };
};
