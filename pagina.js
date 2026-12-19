const $ = s => document.querySelector(s), U = navigator.userAgent, calmo = matchMedia('(prefers-reduced-motion: reduce)');
// The main button already points to this computer's installer. A Mac does not tell its chip, so Apple Silicon comes first and Intel is one touch away.
const os = /Android/.test(U) ? 'android' : /iPhone|iPad/.test(U) || navigator.maxTouchPoints > 1 && /Macintosh/.test(U) ? '' : /Windows/.test(U) ? 'windows' : /Macintosh/.test(U) ? 'mac' : '', li = os && $(`[data-os="${os}"]`);
if (li) { li.classList.add('meu-os'); li.querySelector('a').classList.add('cm-pri'); $('#cta').href = li.querySelector('a').href; $('#cta').textContent = { mac: 'Baixar para Mac', windows: 'Baixar para Windows', android: 'Baixar grátis' }[os]; // short: it has to fit a phone
  if (os === 'mac') $('#sob').innerHTML = 'Para chip M1 ou mais novo. <a class="cm-link" href="#baixar">Mac Intel e outros sistemas</a>'; if (os === 'android') $('#sob').innerHTML = 'Para Android 8 ou mais novo. <a class="cm-link" href="#baixar">Outros sistemas</a>'; }
Idioma.aplica(); // the words written just above
const abas = [...document.querySelectorAll('.topo > a:not(.marca)')], topo = () => { $('#topo').classList.toggle('desceu', scrollY > 120); let on = null; for (const a of abas) if ($(a.hash).getBoundingClientRect().top < innerHeight * .45) on = a; for (const a of abas) a === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); };
addEventListener('scroll', topo, { passive: true }); topo();
// The flame of the game: frames on black, where black becomes transparency.
{ const W = 600, H = 88, c = $('.chama').getContext('2d'), p = Object.assign(document.createElement('canvas'), { width: W, height: H }).getContext('2d', { willReadFrequently: true }), im = new Image(); let a = -1, on = true;
  const draw = n => { p.drawImage(im, n % 4 * W, (n >> 2) * H, W, H, 0, 0, W, H); const f = p.getImageData(0, 0, W, H), d = f.data; for (let i = 0; i < d.length; i += 4) { const m = Math.max(d[i], d[i + 1], d[i + 2]); if (m < 5) d[i + 3] = 0; else { const k = 255 / m; d[i] *= k; d[i + 1] *= k; d[i + 2] *= k; d[i + 3] = m; } } c.putImageData(f, 0, 0); };
  const step = t => { if (!on) return; const n = calmo.matches ? 20 : Math.floor(t / 1000 * 24) % 96; if (n !== a) draw(a = n); if (!calmo.matches) requestAnimationFrame(step); };
  im.onload = () => { new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && (!on || a < 0)) { on = true; requestAnimationFrame(step); } else if (!v) on = false; }).observe($('.chama')); }; im.src = window.FLAME; }
// One sound at a time, and only after a touch.
let som = null, dono = null; const marca = (e, v) => { e.setAttribute('aria-pressed', v); e.querySelector('img').src = `medalhas/${v ? 'pausa' : 'tocar'}.png`; }, cala = () => { som?.pause(); if (dono) marca(dono, false); som = dono = null; };
new Image().src = 'medalhas/pausa.png'; const v = $('#video'), b = $('#tocar'); b.onclick = () => { cala(); b.hidden = true; v.controls = true; v.play(); v.focus(); }; v.onplay = cala; v.onended = () => { v.controls = false; b.hidden = false; };
for (const e of document.querySelectorAll('[data-som]')) { e.setAttribute('aria-pressed', 'false'); e.onclick = () => { if (dono === e) return cala(); cala(); v.pause(); som = new Audio(e.dataset.som); dono = e; marca(e, true); som.onended = cala; som.play().catch(cala); }; }

// The light of the flame on the letters of the logo: the flame itself, turned over and blurred. One loop, only while the logo is seen.
{ const de = $('.chama'), luz = $('.luz'), x = luz.getContext('2d'); let ve = false, raf = 0, n = 0;
  const pinta = () => { x.clearRect(0, 0, 150, 22); x.save(); x.scale(1, -1); x.drawImage(de, 0, -22, 150, 22); x.restore(); x.drawImage(de, 0, 0, 150, 22); };
  const passo = () => { raf = 0; if (!(n++ % 2)) pinta(); anda(); }, anda = () => { if (ve && !raf && !calmo.matches) raf = requestAnimationFrame(passo); };
  new IntersectionObserver(([e]) => { ve = e.isIntersecting; if (ve) anda(); else { cancelAnimationFrame(raf); raf = 0; } }).observe($('.logo')); calmo.addEventListener('change', anda); addEventListener('load', () => setTimeout(pinta, 900)); }
