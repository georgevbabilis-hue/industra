/* ============================================================
   industra. — usability.js  (ratings + stopwatches)
   ============================================================ */
(function () {
  'use strict';

  // ── Ratings ───────────────────────────────────────────────
  const avgEl = document.getElementById('avg-score');
  const countEl = document.getElementById('avg-count');
  const resetBtn = document.getElementById('reset-btn');
  const groups = Array.from(document.querySelectorAll('.rating-pills'));

  function updateAvg() {
    const vals = groups
      .map(g => g.querySelector('input:checked'))
      .filter(Boolean)
      .map(i => Number(i.value));
    if (!vals.length) {
      avgEl.textContent = '— / 5';
    } else {
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      avgEl.textContent = `${avg.toFixed(1).replace('.', ',')} / 5`;
    }
    if (countEl) countEl.textContent = `${vals.length} από ${groups.length} ερωτήσεις`;
  }

  groups.forEach(g => g.addEventListener('change', updateAvg));
  resetBtn && resetBtn.addEventListener('click', () => {
    groups.forEach(g => g.querySelectorAll('input').forEach(i => { i.checked = false; }));
    updateAvg();
  });
  updateAvg();

  // ── Stopwatches ───────────────────────────────────────────
  function fmt(ms) {
    const total = Math.floor(ms / 100);
    const tenths = total % 10;
    const s = Math.floor(total / 10) % 60;
    const m = Math.floor(total / 600);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${tenths}`;
  }

  document.querySelectorAll('.stopwatch-block').forEach(block => {
    const display = block.querySelector('.stopwatch-time');
    const startBtn = block.querySelector('[data-sw="start"]');
    const stopBtn = block.querySelector('[data-sw="stop"]');
    const resetSw = block.querySelector('[data-sw="reset"]');
    let elapsed = 0, startedAt = 0, timer = null;

    const render = () => { display.textContent = fmt(elapsed + (timer ? performance.now() - startedAt : 0)); };
    const sync = () => {
      startBtn.disabled = !!timer;
      stopBtn.disabled = !timer;
    };

    startBtn.addEventListener('click', () => {
      if (timer) return;
      startedAt = performance.now();
      timer = setInterval(render, 100);
      sync();
    });
    stopBtn.addEventListener('click', () => {
      if (!timer) return;
      elapsed += performance.now() - startedAt;
      clearInterval(timer); timer = null;
      render(); sync();
    });
    resetSw.addEventListener('click', () => {
      clearInterval(timer); timer = null;
      elapsed = 0; render(); sync();
    });
    render(); sync();
  });
})();
