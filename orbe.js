/* The orb of vitae: a thick ball of glass, traced pixel by pixel. Light bends as it goes in, blood swallows it by the depth it has to
   cross, what ran down the wall stays there as a film, and the glass mirrors the cathedral of this very page. The ring is the same
   struck bronze of the medals (medalhas/aro.png). One hidden WebGL canvas draws them all. Without WebGL the orb of ds/ stays. */
(() => {
  const els = [...document.querySelectorAll('.cm-orb')], gc = document.createElement('canvas'), gl = els.length && gc.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true }); if (!gl) return;
  const VS = `#version 300 es
in vec2 q; out vec2 p; void main() { p = q; gl_Position = vec4(q, 0., 1.); }`, FS = `#version 300 es
precision highp float; in vec2 p; out vec4 O; uniform float n, a, w, t, sd, px; uniform sampler2D env;
float h1(vec2 v) { v = fract(v * vec2(123.34, 456.21)); v += dot(v, v + 45.32); return fract(v.x * v.y); }
float vn(vec2 v) { vec2 i = floor(v), f = fract(v); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + 1.), f.x), f.y); }
float fb(vec2 v) { return .5 * vn(v) + .25 * vn(v * 2.1 + 7.) + .125 * vn(v * 4.3 + 3.) + .0625 * vn(v * 8.7 + 1.); }
float H(vec2 c) { return (2. * n - 1.) * .9 + tan(a) * c.x + w * (.55 * sin(c.x * 2.9 + t * 1.35 + sd) * cos(c.y * 2.1 + t * .8) + .30 * sin(c.x * 4.7 - t * 1.9 + c.y * 2.8 + sd) + .16 * sin(c.y * 7.3 + t * 2.7)); }
vec3 sala(vec3 r, float lod) { vec3 c = textureLod(env, clamp(vec2(r.x * .5 + .5, .5 - r.y * .5), .02, .98), lod).rgb; return pow(c, vec3(2.2)) * 3.; }
/* a tall leaded window, out of the picture at the upper left */
float janela(vec3 r, vec3 W, vec2 tm) { float d = dot(r, W); if (d < .2) return 0.; vec3 X = normalize(cross(vec3(0, 1, 0), W)), Y = cross(W, X); vec2 u = vec2(dot(r, X), dot(r, Y)) / d / tm; float arco = 1. - .42 * u.x * u.x - .25 * abs(u.x);
  float v = smoothstep(1., .78, abs(u.x)) * smoothstep(-1., -.6, u.y) * smoothstep(arco, arco - .24, u.y); v *= smoothstep(.0, .16, abs(u.x)) * smoothstep(.0, .13, abs(u.y + .28)) * smoothstep(.0, .13, abs(u.y - .30)); return v; }
void main() {
  float r = length(p), cob = smoothstep(1., 1. - 2.5 * px, r); if (cob <= 0.) { O = vec4(0); return; }
  vec3 N = vec3(p, sqrt(max(0., 1. - r * r))), Vv = vec3(0, 0, 1), T = refract(-Vv, N, 1. / 1.16); float b = .24, cb = cos(b), sb = sin(b); mat3 M = mat3(1, 0, 0, 0, cb, -sb, 0, sb, cb);
  vec3 P = M * (N * .93), D = M * T, LL = normalize(vec3(-.46, .60, .65)); float L = max(0., -2. * dot(P, D)), alt = P.y - H(P.xz); vec3 c;
  float gr = fb(p * 3.2 + sd * 5. + vec2(a * .6, t * .035)), fio = fb(vec2(atan(P.x, P.z) * 7. + sd * 3., P.y * 1.1));
  if (alt < 0.) { float f = -alt, ld = max(0., dot(N, LL)), fino = exp(-L * 2.4);
    c = vec3(.016, .0008, .0011) * (.5 + gr) + vec3(.105, .0042, .0042) * ld * ld * ld * (.35 + 1.1 * gr) + vec3(.17, .009, .007) * exp(-f * 8.) * (.25 + .75 * ld) + vec3(.16, .009, .006) * fino * .6
      + vec3(.80, .060, .028) * pow(max(0., dot(N, normalize(vec3(.42, -.74, .52)))), 11.) * .26 * (.5 + gr);
  } else { vec3 q = P; float ds = L / 40., bate = 0.; for (int i = 0; i < 40; i++) { q += D * ds; if (q.y < H(q.xz)) { bate = 1.; break; } } 
    if (bate > .5) { for (int i = 0; i < 5; i++) { ds *= .5; q += D * (q.y < H(q.xz) ? -ds : ds); } float e = .03, h0 = H(q.xz); vec3 nS = normalize(vec3(-(H(q.xz + vec2(e, 0)) - h0) / e, 1., -(H(q.xz + vec2(0, e)) - h0) / e)), R = reflect(D, nS); float F = .05 + .95 * pow(1. - max(0., dot(-D, nS)), 5.), par = .93 - length(q);
      c = vec3(.050, .0022, .0026) * (.5 + .8 * gr) + sala(R, 4.5) * (F * 1.5 + .05) + vec3(1., .80, .66) * janela(R, normalize(vec3(-.35, .86, -.36)), vec2(.30, .5)) * .16 + vec3(.20, .014, .010) * exp(-par * 22.) ;
    } else { vec3 f = P + D * L; float qf = fb(vec2(atan(f.x, -f.z) * 6. + sd * 4., f.y * 1.2)); c = sala(D, 5.) * .30 + vec3(.010, .006, .0055); float m = smoothstep(.10 + .55 * qf, 0., f.y - H(f.xz)); c = mix(c, vec3(.026, .0014, .0016), m * .75); }
    float m = smoothstep(.06 + .50 * fio * fio * 1.6, 0., alt); c = mix(c, vec3(.038, .0019, .0021) * (.6 + .8 * max(0., dot(N, LL))), m * (.35 + .5 * fio)); }
  c += vec3(.15, .014, .010) * smoothstep(.026, 0., abs(alt - .004)) * (.25 + .5 * max(0., dot(N, LL))); c *= 1. - .45 * smoothstep(.035, 0., abs(alt + .03)); // blood climbs the wall a little
  /* the glass itself */
  float F = .04 + .96 * pow(1. - N.z, 4.2), suj = .62 + .75 * fb(p * 5.5 + sd); vec2 torto = vec2(fb(p * 3.1 + sd * 2.), fb(p * 3.1 - sd * 3. + 9.)) - .47; vec3 R = reflect(-Vv, normalize(N + vec3(torto * .13, 0.))), W1 = normalize(vec3(-.74, .60, .30));
  c *= mix(1., .20, smoothstep(.80, .985, r)); c += sala(R, 3.5) * F * .9 + vec3(.9, .76, .60) * F * .045;
  c += vec3(1., .86, .70) * janela(R, W1, vec2(.30, .62)) * .30 * suj * suj * smoothstep(-.1, .75, p.y - p.x * .4) + vec3(1., .80, .62) * pow(max(0., dot(R, W1)), 14.) * .050 * suj;
  c += vec3(1., .62, .46) * janela(reflect(-Vv, N * vec3(-1, -1, 1)), W1, vec2(.26, .5)) * .006 * suj; // its ghost, from the far wall
  c += vec3(.75, .60, .46) * smoothstep(.022, 0., abs(r - .945)) * (.03 + .22 * pow(max(0., dot(normalize(p + 1e-4), normalize(vec2(-.6, .75)))), 3.) + .10 * pow(max(0., dot(normalize(p + 1e-4), normalize(vec2(.55, -.8)))), 6.));
  c = pow(max(c, 0.), vec3(1.22)) * 1.75; c = c / (1. + c * .35); O = vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.) * cob; }`;
  const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o)); return o; }, pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const loc = gl.getAttribLocation(pr, 'q'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; for (const k of ['n', 'a', 'w', 't', 'sd', 'px']) U[k] = gl.getUniformLocation(pr, k);
  const im = new Image(); im.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); vida(); }; im.src = 'fundo.jpg';

  function vida() {
    const calmo = matchMedia('(prefers-reduced-motion: reduce)'), vivos = new Set(); let raf = 0, antes = 0;
    const orbes = els.map((el, k) => { const c = document.createElement('canvas'); c.ariaHidden = 'true'; el.prepend(c); el.classList.add('vivo'); return { el, c, x: c.getContext('2d'), alvo: parseFloat(el.style.getPropertyValue('--cm-v')) / 100, n: 0, vn: 0, a: 0, va: 0, onda: 0, t: k * 2.3, sd: k * 1.7 + .6 }; });
    const desenha = o => { const w = Math.round(o.el.clientWidth * Math.min(3, devicePixelRatio || 1)); if (!w) return; if (o.c.width !== w) o.c.width = o.c.height = w; const g = w * 2; if (gc.width !== g) gc.width = gc.height = g; // drawn at twice the size, so no edge is jagged
      gl.viewport(0, 0, g, g); gl.uniform1f(U.n, o.n); gl.uniform1f(U.a, o.a); gl.uniform1f(U.w, .010 + o.onda * .13); gl.uniform1f(U.t, o.t); gl.uniform1f(U.sd, o.sd); gl.uniform1f(U.px, 1 / g); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3); o.x.clearRect(0, 0, w, w); o.x.drawImage(gc, 0, 0, w, w); };
    const passo = agora => { const d = Math.min(.033, (agora - antes) / 1000 || .016); antes = agora;
      for (const o of vivos) { o.t += d * .8; o.vn += ((o.alvo - o.n) * 9 - o.vn * 6) * d; o.n += o.vn * d; // heavy: it rises slowly and settles without a bounce
        o.va += (-o.a * 30 - o.va * 2.6) * d; o.a = Math.max(-.30, Math.min(.30, o.a + o.va * d)); o.onda += (Math.min(1, Math.abs(o.va) * .45 + Math.abs(o.vn) * .8) - o.onda) * Math.min(1, d * 2.4); desenha(o); }
      raf = vivos.size && !calmo.matches && !document.hidden ? requestAnimationFrame(passo) : 0; };
    const anda = () => { if (!raf && vivos.size && !calmo.matches && !document.hidden) { antes = performance.now(); raf = requestAnimationFrame(passo); } }, parado = () => { for (const o of orbes) { o.n = o.alvo; o.a = .03; desenha(o); } };
    const olho = new IntersectionObserver(es => { for (const e of es) { const o = orbes.find(q => q.el === e.target); if (e.isIntersecting) { if (!vivos.has(o)) o.va += .8; vivos.add(o); } else vivos.delete(o); } anda(); }, { threshold: .15 });
    for (const o of orbes) { olho.observe(o.el); (o.el.closest('p') || o.el).addEventListener('pointermove', e => { if (e.pointerType === 'mouse') o.va += Math.max(-.14, Math.min(.14, e.movementX * .012)); }); }
    let sy = scrollY; addEventListener('scroll', () => { const d = scrollY - sy; sy = scrollY; orbes.forEach((o, i) => { if (vivos.has(o)) o.va += Math.max(-.12, Math.min(.12, d * .002)) * (i % 2 ? -1 : 1); }); }, { passive: true });
    addEventListener('resize', () => { if (calmo.matches) parado(); }); document.addEventListener('visibilitychange', anda); calmo.addEventListener('change', () => calmo.matches ? parado() : anda()); if (calmo.matches) parado();
  }
})();
