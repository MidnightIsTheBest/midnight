// Midnight "Code" theme: ASCII background + ASCII click effect.
// Loaded by midnight.js only when the Code theme is on. Exposes window.MidnightAscii.start()/stop().
(function () {
  var RAMP = " .:-=+*#%@";                       // dim -> bright
  var GLYPHS = "01{}[]<>/\\|=+-*#$%&@!?;:~^ABCDEF";
  var GREEN = "61,255,154";
  var on = false, bg, fx, b, f, raf = 0, fxRaf = 0, last = 0, fxLast = 0;
  var W = 0, H = 0, cw = 10, ch = 18, size = 16, cols = 0, rows = 0, dpr = 1;
  var drops = [], ripples = [], parts = [];
  var mouse = { x: -9999, y: -9999, t: -99 };
  var mobile = (("ontouchstart" in window) || navigator.maxTouchPoints > 0) && Math.min(screen.width, screen.height) < 768;
  var FONT = "ui-monospace, 'Cascadia Code', Menlo, Consolas, monospace";

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function glyph() { return GLYPHS[(Math.random() * GLYPHS.length) | 0]; }
  function hash(x, y, s) {
    var h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }
  function newDrop() { return { y: -rnd(0, 12), v: rnd(6, 16), len: rnd(6, 18) | 0 }; }

  function canvas(id) {
    var c = document.createElement("canvas");
    c.id = id; c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    return c;
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    size = W < 640 ? 13 : 15;
    cw = size * 0.62; ch = size * 1.18;
    cols = Math.ceil(W / cw) + 1; rows = Math.ceil(H / ch) + 1;
    [bg, fx].forEach(function (c) {
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      c.style.width = W + "px"; c.style.height = H + "px";
    });
    b.setTransform(dpr, 0, 0, dpr, 0, 0);
    f.setTransform(dpr, 0, 0, dpr, 0, 0);
    drops = [];
    for (var i = 0; i < cols; i++) drops.push(Math.random() < 0.18 ? { y: rnd(-rows, rows), v: rnd(6, 16), len: rnd(6, 18) | 0 } : null);
  }

  // background: flowing ASCII field + falling streaks, lit up by the cursor and click ripples
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (document.hidden) return;
    if (now - last < (mobile ? 1000 / 24 : 1000 / 30)) return;
    var dt = last ? Math.min((now - last) / 1000, 0.1) : 0.03; last = now;
    var t = now / 1000;

    b.clearRect(0, 0, W, H);
    b.font = size + "px " + FONT;
    b.textBaseline = "top";

    for (var i = 0; i < cols; i++) {
      var d = drops[i];
      if (d) { d.y += d.v * dt; if (d.y - d.len > rows) drops[i] = Math.random() < 0.6 ? newDrop() : null; }
      else if (Math.random() < 0.002) drops[i] = newDrop();
    }
    var far = Math.max(W, H) * 1.2;
    for (var k = ripples.length - 1; k >= 0; k--) { ripples[k].r += 520 * dt; if (ripples[k].r > far) ripples.splice(k, 1); }

    var buckets = [[], [], [], [], [], [], []];
    var step = (t * 6) | 0;
    var cx = W * (0.5 + 0.25 * Math.sin(t * 0.13)), cy = H * (0.45 + 0.2 * Math.cos(t * 0.11));
    var mAge = t - mouse.t, mOn = mAge < 2.5;

    for (var y = 0; y < rows; y++) {
      var py = y * ch;
      for (var x = 0; x < cols; x++) {
        var px = x * cw;
        var v = Math.sin(px * 0.011 + t * 0.55) + Math.sin(py * 0.017 - t * 0.42)
              + Math.sin((px + py) * 0.007 + t * 0.31)
              + Math.sin(Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy)) * 0.02 - t * 0.9);
        v = (v + 4) / 8;
        v = v * v * 0.55;
        var boost = 0, hot = false;

        var dr = drops[x];
        if (dr) { var dy = dr.y - y; if (dy >= 0 && dy < dr.len) { boost = 1 - dy / dr.len; if (dy < 1) hot = true; } }

        if (mOn) {
          var mx = px - mouse.x, my = py - mouse.y, md = Math.sqrt(mx * mx + my * my);
          if (md < 140) boost = Math.max(boost, (1 - md / 140) * 0.9 * (1 - mAge / 2.5));
        }
        for (var r = 0; r < ripples.length; r++) {
          var rp = ripples[r], rx = px - rp.x, ry = py - rp.y, rd = Math.abs(Math.sqrt(rx * rx + ry * ry) - rp.r);
          if (rd < 28) boost = Math.max(boost, (1 - rd / 28) * (1 - rp.r / far));
        }

        var level = Math.max(v, boost);
        if (level < 0.06) continue;
        var chr = boost > 0.25 ? GLYPHS[(hash(x, y, step) * GLYPHS.length) | 0]
                               : RAMP[Math.min(RAMP.length - 1, (v * 1.9 * RAMP.length) | 0)];
        if (chr === " ") continue;
        buckets[hot ? 6 : Math.min(5, (level * 6) | 0)].push(chr, px, py);
      }
    }

    var alphas = [0.10, 0.16, 0.24, 0.34, 0.48, 0.66];
    for (var lv = 0; lv < 7; lv++) {
      var list = buckets[lv];
      if (!list.length) continue;
      b.fillStyle = lv === 6 ? "rgba(225,255,240,0.95)" : "rgba(" + GREEN + "," + alphas[lv] + ")";
      for (var j = 0; j < list.length; j += 3) b.fillText(list[j], list[j + 1], list[j + 2]);
    }
  }

  // click: a ripple through the background, glyphs bursting out, a ring of 0/1 and a little tag
  function burst(x, y) {
    ripples.push({ x: x, y: y, r: 0 });
    var n = mobile ? 14 : 22;
    for (var i = 0; i < n; i++) {
      var a = rnd(0, Math.PI * 2), s = rnd(120, 420);
      parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, life: rnd(0.55, 1), age: 0, c: glyph(), size: rnd(12, 20), spin: rnd(-6, 6), g: 520 });
    }
    for (var k = 0; k < 12; k++) {
      var a2 = (k / 12) * Math.PI * 2;
      parts.push({ x: x, y: y, vx: Math.cos(a2) * 260, vy: Math.sin(a2) * 260, life: 0.5, age: 0, c: k % 2 ? "0" : "1", size: 14, spin: 0, g: 0, ring: true });
    }
    var tags = ["0x" + ("000" + ((Math.random() * 65535) | 0).toString(16).toUpperCase()).slice(-4), "</>", "{ }", "ok", "200", "sudo", "ping", "#!", "&&", "=>"];
    parts.push({ x: x, y: y - 10, vx: 0, vy: -70, life: 0.9, age: 0, c: tags[(Math.random() * tags.length) | 0], size: 13, spin: 0, g: 0, tag: true });
    if (!fxRaf) { fxLast = performance.now(); fxRaf = requestAnimationFrame(fxFrame); }
  }

  function fxFrame(now) {
    var dt = Math.min((now - fxLast) / 1000, 0.05); fxLast = now;
    f.clearRect(0, 0, W, H);
    f.textAlign = "center"; f.textBaseline = "middle";
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.age += dt;
      if (p.age >= p.life) { parts.splice(i, 1); continue; }
      p.vy += p.g * dt; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (!p.ring && !p.tag && Math.random() < 0.08) p.c = glyph();
      var k = 1 - p.age / p.life;
      f.font = (p.tag ? "600 " : "") + p.size + "px " + FONT;
      f.fillStyle = p.tag ? "rgba(225,255,240," + k + ")" : "rgba(" + GREEN + "," + k + ")";
      f.shadowColor = "rgba(" + GREEN + ",0.8)"; f.shadowBlur = p.tag ? 0 : 8;
      if (p.spin) { f.save(); f.translate(p.x, p.y); f.rotate(p.spin * p.age); f.fillText(p.c, 0, 0); f.restore(); }
      else f.fillText(p.c, p.x, p.y);
    }
    f.shadowBlur = 0;
    fxRaf = parts.length ? requestAnimationFrame(fxFrame) : 0;
    if (!fxRaf) f.clearRect(0, 0, W, H);
  }

  function onMove(e) { mouse.x = e.clientX; mouse.y = e.clientY; mouse.t = performance.now() / 1000; }
  function onDown(e) { if (e.button > 0) return; burst(e.clientX, e.clientY); }

  function start() {
    if (on) return;
    if (!document.body) { document.addEventListener("DOMContentLoaded", start, { once: true }); return; }
    on = true;
    bg = canvas("mk-ascii-bg"); fx = canvas("mk-ascii-fx");
    b = bg.getContext("2d"); f = fx.getContext("2d");
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    last = 0; raf = requestAnimationFrame(frame);
  }

  function stop() {
    if (!on) return;
    on = false;
    cancelAnimationFrame(raf); cancelAnimationFrame(fxRaf); raf = fxRaf = 0;
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    parts = []; ripples = [];
    if (bg) bg.remove();
    if (fx) fx.remove();
    bg = fx = null;
  }

  window.MidnightAscii = { start: start, stop: stop };
})();
