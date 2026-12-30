{
  const $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
  const clamp = v => Math.max(0, Math.min(1, v));

  const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  for (const a of document.querySelectorAll('[data-wa]')) a.insertAdjacentHTML('afterbegin', ICON);

  const head = document.querySelector('header'), bar = () => head.classList.toggle('on', scrollY > 30);
  addEventListener('scroll', bar, { passive: true }); bar();

  let slow = false; // set when the phone can't keep up: motion is then drawn with fewer pixels
  /* Runs step(progress) from 0 to 1. */
  function play(ms, step, done) {
    let t0, stop = false, n = 0;
    if (calm) { step(1); done && done(); return () => {}; }
    requestAnimationFrame(function f(now) {
      if (stop) return;
      t0 ??= now; const p = clamp((now - t0) / ms);
      if (++n === 8 && now - t0 > 190) slow = true;
      Rope.now.sharp = slow && p < 1 ? 1 : 2;
      step(p); p < 1 ? requestAnimationFrame(f) : done && done();
    });
    return () => { stop = true; };
  }
  function seen(el, fn, part = .45) {
    const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); fn(); } }, { threshold: part });
    io.observe(el);
  }

  /* The knot in the first screen */
  {
    const cv = $('knot'), tag = $('tag'), btn = $('pull'), word = tag.querySelector('i');
    tag.querySelector('b').textContent = 'Desatado';
    const names = ['Pedido que se perde', 'Fila que não anda', 'Tarefa que se repete todos os dias', 'Informação que ninguém encontra'];
    let k = 0, t = 1, ring = 0, tilt = 0, stop = () => {}, busy = false, touched = false, timer;

    function draw() {
      const f = Rope.fit(cv), { c, w } = f, wide = innerWidth > 820, h = wide ? f.h : f.h - 74; // room for the button on a phone
      c.clearRect(0, 0, w, f.h);
      const r = wide ? Math.max(9, Math.min(15, w / 105)) : Math.max(8, Math.min(12, w / 46));
      const m = wide ? { x: w * .745, y: h * .4 } : { x: w * .5, y: h * .38 };
      const ends = wide ? [[-40, h * .93], [w * .4, h * .8], [m.x, m.y + t * 6], [w + 40, h * .13]] : [[-40, h * .3], [m.x, m.y], [w + 40, h * .16]];
      let p = Rope.through(ends, wide ? 180 : 260);
      const at = wide ? 2 / 3 : .5, size = wide ? Math.min(w * .15, h * .27) : Math.min(w * .3, h * .24);
      p = Rope.tangle(p, { at, width: .17, size, t, seed: k });
      if (ring) p.forEach((q, i) => { q.y += Math.sin(i / p.length * Math.PI * 5) * ring; });
      Rope.draw(c, p, { r });
      const low = { x: m.x, y: m.y + size * (.35 + .92 * t) + 34 };
      // the label hangs from the lowest piece of rope above it
      const from = p.reduce((a, q) => Math.abs(q.x - low.x) < 9 && q.y > a.y ? q : a, { x: low.x, y: 0 });
      c.beginPath(); c.moveTo(from.x, from.y); c.quadraticCurveTo(from.x, (from.y + low.y) / 2, low.x, low.y + 12);
      c.lineWidth = 3; c.strokeStyle = '#21101a'; c.stroke();
      tag.style.transform = `translate(${low.x - tag.offsetWidth / 2}px,${cv.offsetTop + low.y}px) rotate(${tilt}deg)`;
      tag.style.visibility = 'visible';
    }
    function twang() {
      const a = innerWidth > 820 ? 30 : 18;
      stop = play(1500, p => { const q = Math.exp(-p * 5) * (1 - p); ring = a * q * Math.cos(p * 46); tilt = 13 * q * Math.sin(p * 30); draw(); }, () => {
        ring = tilt = 0; busy = false; draw();
        if (!touched) timer = setTimeout(tie, 2600);
      });
    }
    function untie() {
      stop(); busy = true; const from = t;
      stop = play(1500 * from + 100, p => { t = from * (1 - ease(p)); tilt = Math.sin(p * 14) * 5 * (1 - p); draw(); }, () => { t = 0; tag.classList.add('ok'); btn.textContent = 'Dar outro nó'; twang(); });
    }
    function tie() {
      stop(); busy = true; tag.classList.remove('ok');
      k = (k + 1) % names.length; word.textContent = names[k];
      stop = play(1300, p => { t = ease(p); tilt = Math.sin(p * 12) * 6 * (1 - p); draw(); }, () => { t = 1; busy = false; btn.textContent = 'Puxar a corda'; draw(); });
    }
    const act = () => { touched = true; clearTimeout(timer); if (!busy) t > .5 ? untie() : tie(); };
    btn.onclick = act;

    let x0 = null;
    cv.onpointerdown = e => { touched = true; clearTimeout(timer); if (!busy && t > .5) { x0 = e.clientX; cv.setPointerCapture(e.pointerId); } };
    cv.onpointermove = e => { if (x0 !== null) { t = 1 - clamp(Math.abs(e.clientX - x0) / 280) * .8; tilt = (e.clientX - x0) / 30; draw(); } };
    cv.onpointerup = cv.onpointercancel = () => {
      if (x0 === null) return; x0 = null;
      if (t < .75) return untie();
      const from = t, lean = tilt; stop = play(350, p => { t = from + (1 - from) * p; tilt = lean * (1 - p); draw(); });
    };

    word.textContent = names[0];
    new ResizeObserver(draw).observe(cv);
    document.fonts && document.fonts.ready.then(draw);
    if (!calm) timer = setTimeout(() => { if (!touched && scrollY < innerHeight * .5) untie(); }, 1900);
  }

  /* Before and after, in the three scenes: the drawing and the text change together */
  for (const a of document.querySelectorAll('[data-scene]')) {
    const box = a.querySelector('.sw'), art = a.querySelector('.pic svg'), free = art.getAttribute('aria-label');
    const set = ok => { a.classList.toggle('ok', ok); art.setAttribute('aria-label', ok ? free : art.dataset.tied); [...box.children].forEach((b, i) => b.setAttribute('aria-pressed', String(!!i === ok))); };
    ['Com o nó', 'Desatado'].forEach((s, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.onclick = () => { used = true; set(!!i); }; box.append(b);
    });
    let used = false;
    set(calm);
    if (!calm) seen(a.querySelector('.pic'), () => setTimeout(() => used || set(true), 4500), .55);
  }

  /* A drawing that plays once when it is reached, and is redrawn when the size changes */
  function once(id, ms, paint) {
    const cv = $(id); let p = calm ? 1 : 0;
    const draw = () => { const f = Rope.fit(cv); f.c.clearRect(0, 0, f.w, f.h); paint(f, p); };
    new ResizeObserver(draw).observe(cv);
    if (!calm) seen(cv, () => play(ms, q => { p = q; draw(); }), .35);
  }

  once('strands', 2200, ({ c, w, h }, p) => {
    const r = Math.max(9, Math.min(15, w / 60)), e = ease(p), col = Math.min(1080, w * .9), side = col / 4 + 10;
    const line = Rope.through([[w / 2, -30], [w / 2, h * .5], [w / 2, h + 40]], 120);
    const join = h * (1.5 - .92 * e);
    Rope.draw(c, line, { r, shadow: 0, apart: q => { const k = clamp((join - q.y) / (h * .62)); return -side * k * k * (3 - 2 * k); } });
  });

  once('steps', 2400, ({ c, w, h }, p) => {
    const tall = h > w * 1.2, e = ease(p);
    const at = (u, v) => tall ? [w / 2 - v, u * h] : [u * w, h * .5 + v];
    const r = tall ? 8 : Math.max(9, Math.min(14, w / 100));
    let line = Rope.through([at(-.04, 0), at(.17, 0), at(.46, 0), at(1.04, 0)], 200);
    const size = tall ? Math.min(w * .36, h * .1) : Math.min(h * .33, w * .105);
    // tangled at the first step, one loop at the second, straight at the third
    line = Rope.tangle(line, { at: 1 / 3, width: .17, size, t: 1, seed: 1 });
    const loop = size * (tall ? .45 : .62) * e, n = line.length - 1;
    line = line.map((q, i) => {
      const u = i / n - .667, a = clamp((u + .07) / .14) * Math.PI * 2, on = Math.abs(u) < .07;
      if (!on) return q;
      const s = Math.sin(a) * loop, d = (1 - Math.cos(a)) * loop;
      return tall ? { x: q.x + d, y: q.y + s * 1.25, z: a / 6.3 - .5 } : { x: q.x + s * 1.25, y: q.y - d, z: a / 6.3 - .5 };
    });
    Rope.draw(c, line, { r });
  });

  /* One rope traced around a grid of dots, over and under, until it has passed every one: the way sona are drawn.
     With no common factor between columns and rows, a single line covers the whole grid. */
  once('sona', 4200, ({ c, w, h }, p) => {
    const cols = w > 820 ? 7 : 5, rows = 3, pad = 34, u = Math.min((w - 44) / (cols * 2), (h - pad - 70) / (rows * 2));
    const X = w / 2 - cols * u, Y = pad, r = Math.max(6.5, Math.min(13, u * .235)), W = cols * 2, H = rows * 2;
    const fold = (v, m) => { const k = ((v % (2 * m)) + 2 * m) % (2 * m); return k > m ? 2 * m - k : k; };
    const grow = clamp(p * 6);
    c.fillStyle = '#21101a';
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { c.beginPath(); c.arc(X + (2 * i + 1) * u, Y + (2 * j + 1) * u, u * .17 * grow, 0, 7); c.fill(); }
    if (p < .12) return;
    const pts = [[-40, h - 22, 0], [w / 2 - u * 2.2, h - 34, 0]], n = 4 * cols * rows;
    for (let s = .5; s < n; s += .5) {
      if (s % 1 === 0) { // leave the corners out, so that the turns are round
        const a = fold(cols + s, W), b = fold(H + s, H); if (a === 0 || a === W || b === 0 || b === H) continue;
      }
      const a = fold(cols + s, W), b = fold(H + s, H), up = (fold(cols + s + .1, W) - fold(cols + s - .1, W)) * (fold(H + s + .1, H) - fold(H + s - .1, H)) > 0;
      pts.push([X + a * u, Y + b * u, (up ? 1 : -1) * Math.cos(Math.PI * a)]);
    }
    pts.push([w / 2 + u * 2.2, h - 34, 0], [w + 40, h - 22, 0]);
    const all = Rope.through(pts, 8), q = (p - .12) / .88;
    Rope.draw(c, all.slice(0, Math.max(3, Math.ceil(all.length * (q < .5 ? 2 * q * q : 1 - 2 * (1 - q) ** 2)))), { r, light: ['#fff2e0', '#f24e30'], dark: ['#efcba8', '#b93219'] });
  });
}
