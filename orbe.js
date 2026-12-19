/* The orb of vitae of the table, drawn large: blood with a surface seen slightly from above, that rises when it comes into view
   and sways with the scroll and the pointer. The glass (ring, window light) is in pagina.css. Still for whoever asks for less motion. */
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)'), T = Math.PI * 2, vivos = new Set(); let raf = 0, antes = 0;
  const orbes = [...document.querySelectorAll('.cm-orb')].map((el, k) => {
    const c = document.createElement('canvas'); c.ariaHidden = 'true'; el.prepend(c); el.classList.add('vivo');
    return { el, c, x: c.getContext('2d'), alvo: parseFloat(el.style.getPropertyValue('--cm-v')) / 100, n: 0, vn: 0, a: 0, va: 0, onda: 0, t: k * 2.3, bolhas: [0, 1, 2, 3, 4].map(i => ({ f: (i * .37 + k * .2) % 1, x: ((i * .618 + k * .31) % 1) * 1.1 - .55, r: .012 + (i % 3) * .009, v: .085 + (i % 4) * .028 })) };
  });
  const tam = o => { const w = Math.round(o.el.clientWidth * Math.min(3, devicePixelRatio || 1)); if (w && o.c.width !== w) o.c.width = o.c.height = w; return w; };
  function desenha(o) {
    const w = tam(o); if (!w) return; const x = o.x, R = w / 2, y0 = R - (o.n * 2 - 1) * R * .93, meia = Math.sqrt(Math.max(0, R * R - (y0 - R) ** 2)), A = R * (.016 + o.onda * .085), fundo = meia * .15;
    // height of the surface at px: two waves that cross, and the tilt of the whole body
    const h = (px, fase) => { const u = (px - R) / R; return y0 + u * Math.tan(o.a) * R + Math.sin(u * 3.1 + o.t * 1.5 + fase) * A + Math.sin(u * 5.7 - o.t * 2.1 + fase * 1.7) * A * .5; };
    const borda = (lado, fase) => { for (let i = 0; i <= 40; i++) { const px = w * i / 40, u = (px - R) / (meia || 1); x.lineTo(px, h(px, fase) + lado * fundo * Math.sqrt(Math.max(0, 1 - u * u))); } };
    x.clearRect(0, 0, w, w); x.save(); x.beginPath(); x.arc(R, R, R, 0, T); x.clip();
    // what still runs down the inside of the glass
    let g = x.createLinearGradient(0, 0, 0, y0); g.addColorStop(0, 'rgb(67 16 15 / 0)'); g.addColorStop(1, 'rgb(94 22 24 / .3)'); x.fillStyle = g;
    for (const [p, l, f] of [[.2, .07, 0], [.36, .035, 2], [.7, .05, 4], [.84, .08, 1]]) { const alto = y0 - R * (.34 + .12 * Math.sin(o.t * .35 + f)); x.beginPath(); x.ellipse(p * w, (alto + y0) / 2, l * R, Math.max(1, (y0 - alto) / 2 + R * .06), 0, 0, T); x.fill(); }
    // body: light enters at the surface and gathers at the foot
    x.beginPath(); x.moveTo(0, w); borda(1, 0); x.lineTo(w, w); x.closePath(); x.save(); x.clip();
    g = x.createLinearGradient(0, y0, 0, w); g.addColorStop(0, 'rgb(140 40 36 / .95)'); g.addColorStop(.3, 'rgb(112 26 28 / .95)'); g.addColorStop(.72, 'rgb(67 16 15 / .97)'); g.addColorStop(1, 'rgb(94 22 24 / .97)'); x.fillStyle = g; x.fillRect(0, 0, w, w);
    for (const [cx, cy, r, v, s, cor] of [[.34, .72, .5, .31, 0, '151 48 41'], [.66, .6, .42, -.24, 2, '151 48 41'], [.5, .84, .52, .19, 4, '42 10 12']]) { const X = w * cx + Math.cos(o.t * v + s) * R * .3, Y = w * cy + Math.sin(o.t * v * 1.3 + s) * R * .16, q = x.createRadialGradient(X, Y, 0, X, Y, r * R); q.addColorStop(0, `rgb(${cor} / .5)`); q.addColorStop(1, `rgb(${cor} / 0)`); x.fillStyle = q; x.fillRect(0, 0, w, w); }
    g = x.createRadialGradient(R * 1.12, w * .97, 0, R * 1.12, w * .97, R * .85); g.addColorStop(0, 'rgb(208 154 144 / .42)'); g.addColorStop(.35, 'rgb(151 48 41 / .34)'); g.addColorStop(1, 'rgb(151 48 41 / 0)'); x.fillStyle = g; x.fillRect(0, 0, w, w);
    for (const b of o.bolhas) { const Y = w * .97 - (w * .97 - y0) * b.f, X = R + b.x * R * .8 + Math.sin(o.t * 2 + b.x * 9) * R * .025, r = b.r * w * (.6 + b.f * .6), al = Math.min(1, b.f * 5, (1 - b.f) * 6); x.globalAlpha = Math.max(0, al) * .75; x.beginPath(); x.arc(X, Y, r, 0, T); x.fillStyle = 'rgb(151 48 41 / .45)'; x.fill(); x.lineWidth = Math.max(1, w * .004); x.strokeStyle = 'rgb(226 191 182 / .5)'; x.stroke(); x.beginPath(); x.arc(X - r * .35, Y - r * .35, r * .25, 0, T); x.fillStyle = '#eae2d2'; x.fill(); }
    x.globalAlpha = 1; x.restore();
    // surface: the far rim and the near rim, and the light lying between them
    x.beginPath(); borda(-1, .5); for (let i = 40; i >= 0; i--) { const px = w * i / 40, u = (px - R) / (meia || 1); x.lineTo(px, h(px, 0) + fundo * Math.sqrt(Math.max(0, 1 - u * u))); } x.closePath();
    g = x.createLinearGradient(R - meia, 0, R + meia, 0); g.addColorStop(0, 'rgb(94 22 24 / .95)'); g.addColorStop(.3, 'rgb(185 115 106 / .95)'); g.addColorStop(.55, 'rgb(151 48 41 / .95)'); g.addColorStop(1, 'rgb(67 16 15 / .95)'); x.fillStyle = g; x.fill();
    x.lineWidth = Math.max(1, w * .006); x.strokeStyle = 'rgb(226 191 182 / .5)'; x.beginPath(); borda(1, 0); x.stroke(); x.strokeStyle = 'rgb(226 191 182 / .2)'; x.beginPath(); borda(-1, .5); x.stroke();
    x.restore();
  }
  function passo(agora) {
    const d = Math.min(.033, (agora - antes) / 1000 || .016); antes = agora;
    for (const o of vivos) {
      o.t += d; o.vn += ((o.alvo - o.n) * 16 - o.vn * 7) * d; o.n += o.vn * d; // rises, no bounce
      o.va += (-o.a * 42 - o.va * 2.3) * d; o.a = Math.max(-.34, Math.min(.34, o.a + o.va * d)); o.onda += (Math.min(1, Math.abs(o.va) * .5 + Math.abs(o.vn) * .9) - o.onda) * Math.min(1, d * 3);
      for (const b of o.bolhas) if ((b.f += b.v * d * (1 + o.onda * 2)) > 1) b.f = 0;
      desenha(o);
    }
    raf = vivos.size && !calmo.matches && !document.hidden ? requestAnimationFrame(passo) : 0;
  }
  const anda = () => { if (!raf && vivos.size && !calmo.matches && !document.hidden) { antes = performance.now(); raf = requestAnimationFrame(passo); } };
  const parado = () => { for (const o of orbes) { o.n = o.alvo; o.a = .03; desenha(o); } };
  const olho = new IntersectionObserver(es => { for (const e of es) { const o = orbes.find(q => q.el === e.target); if (e.isIntersecting) { if (!vivos.has(o)) o.va += .9; vivos.add(o); } else vivos.delete(o); } anda(); }, { threshold: .15 });
  for (const o of orbes) { olho.observe(o.el); (o.el.closest('p, button') || o.el).addEventListener('pointermove', e => { if (e.pointerType === 'mouse') o.va += Math.max(-.16, Math.min(.16, e.movementX * .014)); }); }
  let sy = scrollY; addEventListener('scroll', () => { const d = scrollY - sy; sy = scrollY; orbes.forEach((o, i) => { if (vivos.has(o)) o.va += Math.max(-.14, Math.min(.14, d * .0022)) * (i % 2 ? -1 : 1); }); }, { passive: true });
  addEventListener('resize', () => { if (calmo.matches) parado(); }); document.addEventListener('visibilitychange', anda); calmo.addEventListener('change', () => calmo.matches ? parado() : anda()); if (calmo.matches) parado();
})();
