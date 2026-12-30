// Flow matching picture: every dot starts as Gaussian noise (t = 0) and moves
// along a straight line to its place in the name (t = 1). The graph below is the
// slider: its height s(t) = 3t^2 - 2t^3 is how far along the line the dots are.
{
  const cv = document.getElementById('flow'), ctx = cv.getContext('2d');
  const slider = document.getElementById('t'), plot = document.getElementById('plot');
  const css = getComputedStyle(document.documentElement), on = css.getPropertyValue('--on'), pop = css.getPropertyValue('--pop');
  const colors = [...Array(8).fill(on), pop, pop];
  let dots = [], W = 0, H = 0, moving = false;

  const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

  const curve = t => t * t * (3 - 2 * t);

  const drawPlot = t => {
    const w = plot.clientWidth, L = 26, R = w - 26, T = 14, B = 92;
    const X = u => L + u * (R - L), Y = u => B - curve(u) * (B - T);
    const path = (a, b) => {
      let d = '';
      for (let i = 0; i <= 60; i++) { const u = a + (b - a) * i / 60; d += `${i ? 'L' : 'M'}${X(u).toFixed(1)} ${Y(u).toFixed(1)}`; }
      return d;
    };
    let ticks = '';
    for (let i = 1; i <= 10; i++) ticks += `<line x1="${X(i / 10)}" x2="${X(i / 10)}" y1="${B - 4}" y2="${B + 4}"/>`;
    plot.innerHTML = `<line x1="${L}" x2="${w}" y1="${B}" y2="${B}"/><path d="M${w - 7} ${B - 5}L${w} ${B}L${w - 7} ${B + 5}"/>
      <line x1="${L}" x2="${L}" y1="${B + 6}" y2="0"/><path d="M${L - 5} 7L${L} 0L${L + 5} 7"/>${ticks}
      <text x="${L}" y="${B + 25}" text-anchor="middle">0</text><text x="${R}" y="${B + 25}" text-anchor="middle">1</text>
      <text x="${w - 4}" y="${B - 12}" text-anchor="middle">t</text><text x="${L - 12}" y="${T + 5}" text-anchor="end">1</text>
      <path class="rest" d="${path(t, 1)}"/><path class="run" d="${path(0, t)}"/>
      <path class="drop" d="M${X(t)} ${B}V${Y(t)}H${L}"/><circle cx="${X(t)}" cy="${Y(t)}" r="10"/>`;
  };

  const draw = () => {
    drawPlot(+slider.value);
    const t = curve(+slider.value);
    ctx.clearRect(0, 0, W, H);
    for (const d of dots) {
      ctx.fillStyle = d.c;
      ctx.beginPath();
      ctx.arc((1 - t) * d.x0 + t * d.x1, (1 - t) * d.y0 + t * d.y1, d.r, 0, 7);
      ctx.fill();
    }
  };

  const build = () => {
    W = cv.clientWidth; H = cv.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Draw the name off screen and read which points are covered.
    const off = document.createElement('canvas');
    off.width = W; off.height = H;
    const o = off.getContext('2d', { willReadFrequently: true });
    const lines = W < 620 ? ['Yeyeong', 'Lee'] : ['Yeyeong Lee'];
    o.font = '800 100px Figtree, sans-serif';
    const widest = Math.max(...lines.map(l => o.measureText(l).width));
    const size = Math.min(100 * W * 0.98 / widest, H * 0.86 / lines.length);
    o.font = `800 ${size}px Figtree, sans-serif`;
    o.textAlign = 'center'; o.textBaseline = 'middle';
    lines.forEach((l, i) => o.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * size));
    const px = o.getImageData(0, 0, W, H).data, step = Math.max(4, size / 32);
    dots = [];
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
      if (px[((y | 0) * W + (x | 0)) * 4 + 3] > 128) dots.push({
        x1: x, y1: y,
        x0: W / 2 + gauss() * W / 6, y0: H / 2 + gauss() * H / 5,
        r: step * (0.36 + Math.random() * 0.16),
        c: colors[Math.random() * colors.length | 0]
      });
    }
    draw();
  };

  const play = () => {
    moving = true;
    const start = performance.now();
    const tick = now => {
      if (!moving) return;
      const s = Math.min(1, Math.max(0, (now - start - 500) / 2400));
      slider.value = s;
      draw();
      if (s < 1) requestAnimationFrame(tick); else moving = false;
    };
    requestAnimationFrame(tick);
  };

  slider.addEventListener('input', () => { moving = false; draw(); });
  const ro = new ResizeObserver(() => { if (cv.clientWidth !== W || cv.clientHeight !== H) build(); });
  const start = () => {
    build(); ro.observe(cv);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play();
  };
  document.fonts.load('800 100px Figtree').then(start, start);
}
