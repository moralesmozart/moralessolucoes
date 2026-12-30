/* A rope of two strands, drawn on a canvas. One strand for each brother.
   The caller gives the centre line as points {x, y, z} (z: what passes over what). */
const Rope = (() => {
  const INK = '#21101a', LIGHT = ['#fff2e0', '#ffc62e'], DARK = ['#efcba8', '#dd960f'];
  const TAU = Math.PI * 2;

  const now = { sharp: 2 }; // lowered while moving on slow phones

  function fit(cv) {
    const d = Math.min(devicePixelRatio || 1, now.sharp), w = cv.clientWidth, h = cv.clientHeight;
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    const c = cv.getContext('2d');
    c.setTransform(d, 0, 0, d, 0, 0);
    return { c, w, h };
  }

  // Points at equal distances along the line, so that the twist is even.
  function even(pts, gap) {
    const out = []; let left = 0, len = 0;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-6;
      let s = left;
      for (; s < d; s += gap) { const k = s / d; out.push({ x: a.x + dx * k, y: a.y + dy * k, z: a.z + (b.z - a.z) * k, nx: -dy / d, ny: dx / d, s: len + s }); }
      left = s - d; len += d;
    }
    return out;
  }

  // o.r: thickness. o.apart(p): how far the strands are from each other, 0 when twisted.
  function draw(c, pts, o) {
    const r = o.r, wave = r * 6.4, p = even(pts, wave / 10), n = p.length, runs = [];
    if (n < 3) return;
    if (o.shadow !== 0) {
      c.beginPath(); p.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q.x + r * .7, q.y + r * 1.25));
      c.lineWidth = r * 2.7; c.lineJoin = 'round'; c.strokeStyle = 'rgba(33,16,26,.22)'; c.stroke();
    }
    // Each strand is cut into runs, on the front or at the back of the rope, painted from back to front.
    for (let k = 0; k < 2; k++) {
      let run = null, last = null;
      for (let i = 0; i < n; i++) {
        const q = p[i], a = q.s / wave * TAU + k * Math.PI, far = o.apart ? o.apart(q) : 0, front = Math.cos(a) > 0;
        const tw = Math.max(0, 1 - Math.abs(far) / (r * 7)), off = Math.sin(a) * r * .62 * tw + (k ? 1 : -1) * far;
        const e = { x: q.x + q.nx * off, y: q.y + q.ny * off };
        if (!run || (run.front !== front && tw >= .3)) {
          if (run) run.next = e;
          run = { k, front, up: front || tw < .3, at: [], z: 0, prev: last }; runs.push(run);
        }
        run.at.push(e); run.z += q.z * 6 + (front ? 1 : -1) * tw; last = e;
      }
    }
    runs.forEach(u => { u.z /= u.at.length; });
    runs.sort((a, b) => a.z - b.z);
    c.lineJoin = 'round'; c.lineCap = 'butt';
    for (const u of runs) {
      const all = [u.prev, ...u.at, u.next].filter(Boolean);
      if (all.length < 2) continue;
      c.beginPath(); all.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q.x, q.y));
      c.lineWidth = r * 1.95; c.strokeStyle = INK; c.stroke();
      c.lineWidth = r * 1.42; c.strokeStyle = (u.up ? o.light || LIGHT : o.dark || DARK)[u.k]; c.stroke();
    }
  }

  // A smooth line through a few points.
  function through(list, m = 24) {
    const out = [], P = i => list[Math.max(0, Math.min(list.length - 1, i))];
    for (let i = 0; i < list.length - 1; i++) for (let j = 0; j < m; j++) {
      const t = j / m, a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2);
      const f = k => .5 * (2 * (b[k] || 0) + ((c[k] || 0) - (a[k] || 0)) * t + (2 * (a[k] || 0) - 5 * (b[k] || 0) + 4 * (c[k] || 0) - (d[k] || 0)) * t * t + (3 * (b[k] || 0) - (a[k] || 0) - 3 * (c[k] || 0) + (d[k] || 0)) * t ** 3);
      out.push({ x: f(0), y: f(1), z: f(2) });
    }
    const e = list[list.length - 1]; out.push({ x: e[0], y: e[1], z: e[2] || 0 });
    return out;
  }

  // Adds a tangle to a line. at: where on the line (0 to 1), t: 1 is tied and 0 is untied.
  function tangle(pts, { at, width, size, t, seed = 0 }) {
    const n = pts.length - 1, mid = pts[Math.round(at * n)];
    const S = [[3.1, 5.2, 2.1, 4.1], [4.2, 3.1, 5.3, 2.2], [2.1, 5.1, 4.3, 3.2]][seed % 3];
    return pts.map((p, i) => {
      const u = i / n - at, e = Math.exp(-((u / width) ** 4)) * t, v = u / width * 3.1 + seed * 1.7;
      const pull = e * .86;
      return {
        x: p.x + (mid.x - p.x) * pull + e * size * (.72 * Math.sin(S[0] * v) + .42 * Math.sin(S[1] * v + 1)),
        y: p.y + (mid.y - p.y) * pull + e * size * (.62 * Math.cos(S[2] * v) + .4 * Math.sin(S[3] * v + 2)),
        z: p.z + Math.sin(v * 7.3 + 1) * Math.min(1, e * 3)
      };
    });
  }
  return { now, fit, draw, through, tangle };
})();
