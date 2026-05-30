/* global React */
// LivingBackground — blank A4 sheets shuffling on a wrapping (toroidal) grid.
// Whole-cell, eased moves: rows drift sideways, lock, columns drift vertically, lock, repeat.

function LivingBackground(props) {
  const hostRef = React.useRef(null);
  const opts = props || {};

  React.useEffect(function () {
    const host = hostRef.current;
    if (!host) return;

    // ---- config (gentle hum) ----
    const SHEET_W = 96, SHEET_H = 136;
    const GAP_X = 52, GAP_Y = 46;
    const cellW = SHEET_W + GAP_X;   // 148
    const cellH = SHEET_H + GAP_Y;   // 182
    const MARGIN = 2;                // off-screen cells each side (hides the wrap)
    const DWELL = 1300;              // pause between phases (ms)

    let cols, rows, fieldW, fieldH;
    let sheets = [];     // { r, c, el, baseX, baseY }
    let offsetX = [];    // per-row horizontal offset (px)
    let offsetY = [];    // per-col vertical offset (px)
    let tweens = [];
    let nextAxis = 'h';
    let nextPhaseStart = 0;
    let raf = 0;
    let running = true;

    const easeInOutCubic = function (p) {
      return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    };
    const mod = function (n, m) { return ((n % m) + m) % m; };
    const pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };

    function build() {
      host.innerHTML = '';
      sheets = [];
      cols = Math.ceil(window.innerWidth / cellW) + MARGIN * 2 + 1;
      rows = Math.ceil(window.innerHeight / cellH) + MARGIN * 2 + 1;
      fieldW = cols * cellW;
      fieldH = rows * cellH;
      offsetX = new Array(rows).fill(0);
      offsetY = new Array(cols).fill(0);

      const frag = document.createDocumentFragment();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const el = document.createElement('div');
          el.className = 'fg-sheet';
          // tiny per-sheet variance so it doesn't read as a perfect lattice
          const jx = (Math.random() - 0.5) * 7;
          const jy = (Math.random() - 0.5) * 7;
          frag.appendChild(el);
          sheets.push({ r: r, c: c, el: el, baseX: c * cellW + jx, baseY: r * cellH + jy });
        }
      }
      host.appendChild(frag);
      tweens = [];
      nextAxis = 'h';
      nextPhaseStart = performance.now() + 600;
      render();
    }

    function startPhase(axis, t) {
      const arr = axis === 'h' ? offsetX : offsetY;
      const cell = axis === 'h' ? cellW : cellH;
      // weight toward small moves and "stay still"
      const steps = [-2, -1, -1, 0, 0, 0, 1, 1, 2];
      let maxEnd = 0;
      for (let i = 0; i < arr.length; i++) {
        const shift = pick(steps);
        if (shift === 0) continue;             // this row/col rests this phase
        const dur = 3000 + Math.random() * 3600;
        const delay = Math.random() * 1100;
        tweens.push({
          arr: arr, i: i, from: arr[i], to: arr[i] + shift * cell,
          start: t + delay, dur: dur
        });
        if (delay + dur > maxEnd) maxEnd = delay + dur;
      }
      if (maxEnd === 0) maxEnd = 1500; // nobody moved — short beat
      nextPhaseStart = t + maxEnd + DWELL;
      nextAxis = axis === 'h' ? 'v' : 'h';
    }

    function render() {
      for (let k = 0; k < sheets.length; k++) {
        const s = sheets[k];
        const x = mod(s.baseX + offsetX[s.r], fieldW) - MARGIN * cellW;
        const y = mod(s.baseY + offsetY[s.c], fieldH) - MARGIN * cellH;
        s.el.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)';
      }
    }

    function frame(t) {
      if (!running) return;
      for (let k = tweens.length - 1; k >= 0; k--) {
        const tw = tweens[k];
        if (t < tw.start) continue;
        let p = (t - tw.start) / tw.dur;
        if (p >= 1) p = 1;
        tw.arr[tw.i] = tw.from + (tw.to - tw.from) * easeInOutCubic(p);
        if (p >= 1) tweens.splice(k, 1);
      }
      if (tweens.length === 0 && t >= nextPhaseStart) startPhase(nextAxis, t);
      render();
      raf = requestAnimationFrame(frame);
    }

    let resizeT;
    function onResize() {
      clearTimeout(resizeT);
      resizeT = setTimeout(build, 250);
    }

    build();
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', onResize);

    return function () {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      clearTimeout(resizeT);
    };
  }, []);

  return React.createElement('div', { id: 'fg-bg', ref: hostRef, 'aria-hidden': 'true' });
}

window.LivingBackground = LivingBackground;
