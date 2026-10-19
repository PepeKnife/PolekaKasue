// Gráfica de líneas en SVG, sin dependencias.
// Uso: <div data-line-chart data-unit="°C"><script type="application/json">{...}</script></div>
// JSON: { "x": [2008, ...], "series": [{ "name": "...", "color": "#hex", "values": [...] }] }
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const W = 800;
  const H = 400;
  const M = { top: 20, right: 120, bottom: 40, left: 48 };
  const INK = '#2B2620';
  const MUTED = '#6B5F52';
  const GRID = '#E6DCCB';

  function el(name, attrs, parent) {
    const node = document.createElementNS(NS, name);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  function niceTicks(min, max, count) {
    const step = Math.pow(10, Math.floor(Math.log10((max - min) / count)));
    const err = (max - min) / count / step;
    const nice = step * (err >= 5 ? 10 : err >= 2 ? 5 : err >= 1 ? 2 : 1);
    const lo = Math.floor(min / nice) * nice;
    const hi = Math.ceil(max / nice) * nice;
    const ticks = [];
    for (let v = lo; v <= hi + nice / 2; v += nice) ticks.push(+v.toFixed(6));
    return ticks;
  }

  function render(container) {
    const data = JSON.parse(container.querySelector('script[type="application/json"]').textContent);
    const unit = container.dataset.unit || '';
    const fmt = (v) => v.toFixed(1).replace('.', ',') + ' ' + unit;
    const xs = data.x;
    const all = data.series.flatMap((s) => s.values);
    const yTicks = niceTicks(Math.min(...all), Math.max(...all), 5);
    const yMin = yTicks[0];
    const yMax = yTicks[yTicks.length - 1];
    const px = (i) => M.left + (i / (xs.length - 1)) * (W - M.left - M.right);
    const py = (v) => H - M.bottom - ((v - yMin) / (yMax - yMin)) * (H - M.top - M.bottom);

    const wrap = document.createElement('div');
    wrap.className = 'relative';
    container.appendChild(wrap);

    // Legend (always present for >= 2 series)
    const legend = document.createElement('ul');
    legend.className = 'flex flex-wrap gap-x-6 gap-y-2 mb-4 font-body text-sm text-ink-muted';
    data.series.forEach((s) => {
      const li = document.createElement('li');
      li.className = 'flex items-center gap-2';
      li.innerHTML = `<span aria-hidden="true" class="inline-block w-5 h-[3px] rounded-full" style="background:${s.color}"></span>${s.name}`;
      legend.appendChild(li);
    });
    wrap.appendChild(legend);

    const svg = el('svg', {
      viewBox: `0 0 ${W} ${H}`,
      class: 'w-full h-auto overflow-visible select-none',
      role: 'img',
      tabindex: '0',
      'aria-label': container.dataset.label || 'Gráfica de líneas',
    });
    wrap.appendChild(svg);

    // Grid + y axis
    yTicks.forEach((t) => {
      el('line', { x1: M.left, x2: W - M.right, y1: py(t), y2: py(t), stroke: GRID, 'stroke-width': 1 }, svg);
      const label = el('text', { x: M.left - 10, y: py(t) + 4, 'text-anchor': 'end', fill: MUTED, 'font-size': 12, 'font-family': 'Figtree, sans-serif' }, svg);
      label.textContent = t + (unit ? ' ' + unit : '');
    });
    // x axis labels (every other year)
    xs.forEach((x, i) => {
      if (i % 2 && i !== xs.length - 1) return;
      const label = el('text', { x: px(i), y: H - M.bottom + 24, 'text-anchor': 'middle', fill: MUTED, 'font-size': 12, 'font-family': 'Figtree, sans-serif' }, svg);
      label.textContent = x;
    });

    // Lines + direct end labels
    data.series.forEach((s) => {
      const d = s.values.map((v, i) => `${i ? 'L' : 'M'}${px(i).toFixed(1)},${py(v).toFixed(1)}`).join('');
      el('path', { d, fill: 'none', stroke: s.color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
      const last = s.values.length - 1;
      el('circle', { cx: px(last), cy: py(s.values[last]), r: 4, fill: s.color, stroke: '#FFFDF8', 'stroke-width': 2 }, svg);
      const label = el('text', { x: px(last) + 12, y: py(s.values[last]) + 4, fill: INK, 'font-size': 13, 'font-weight': 600, 'font-family': 'Figtree, sans-serif' }, svg);
      label.textContent = s.short || s.name;
    });

    // Hover layer: crosshair + markers + tooltip
    const cross = el('line', { y1: M.top, y2: H - M.bottom, stroke: MUTED, 'stroke-width': 1, 'stroke-dasharray': '3 3', visibility: 'hidden' }, svg);
    const dots = data.series.map((s) => el('circle', { r: 5, fill: s.color, stroke: '#FFFDF8', 'stroke-width': 2, visibility: 'hidden' }, svg));
    const hit = el('rect', { x: M.left, y: M.top, width: W - M.left - M.right, height: H - M.top - M.bottom, fill: 'transparent' }, svg);

    const tip = document.createElement('div');
    tip.className = 'pointer-events-none absolute z-10 hidden min-w-[170px] rounded-xl bg-card shadow-lg border border-rule px-4 py-3 font-body text-sm text-ink';
    wrap.appendChild(tip);

    let current = -1;
    function show(i) {
      current = i;
      const x = px(i);
      cross.setAttribute('x1', x);
      cross.setAttribute('x2', x);
      cross.setAttribute('visibility', 'visible');
      dots.forEach((dot, k) => {
        dot.setAttribute('cx', x);
        dot.setAttribute('cy', py(data.series[k].values[i]));
        dot.setAttribute('visibility', 'visible');
      });
      tip.innerHTML = `<div class="font-semibold mb-1">${xs[i]}</div>` + data.series
        .map((s) => `<div class="flex items-center justify-between gap-4"><span class="flex items-center gap-2 text-ink-muted"><span class="w-2.5 h-2.5 rounded-full" style="background:${s.color}"></span>${s.short || s.name}</span><span class="font-semibold tabular-nums">${fmt(s.values[i])}</span></div>`)
        .join('');
      tip.classList.remove('hidden');
      const box = svg.getBoundingClientRect();
      const scale = box.width / W;
      const left = x * scale;
      const flip = left > box.width - 200;
      tip.style.left = (flip ? left - tip.offsetWidth - 14 : left + 14) + 'px';
      tip.style.top = legend.offsetHeight + 16 + M.top * scale + 'px';
    }
    function hide() {
      current = -1;
      cross.setAttribute('visibility', 'hidden');
      dots.forEach((dot) => dot.setAttribute('visibility', 'hidden'));
      tip.classList.add('hidden');
    }
    function indexAt(evt) {
      const box = svg.getBoundingClientRect();
      const x = ((evt.clientX - box.left) / box.width) * W;
      const i = Math.round(((x - M.left) / (W - M.left - M.right)) * (xs.length - 1));
      return Math.max(0, Math.min(xs.length - 1, i));
    }
    hit.addEventListener('pointermove', (evt) => show(indexAt(evt)));
    hit.addEventListener('pointerleave', hide);
    svg.addEventListener('blur', hide);
    svg.addEventListener('keydown', (evt) => {
      if (evt.key === 'ArrowRight') show(current < 0 ? 0 : Math.min(xs.length - 1, current + 1));
      else if (evt.key === 'ArrowLeft') show(current < 0 ? xs.length - 1 : Math.max(0, current - 1));
      else if (evt.key === 'Escape') hide();
      else return;
      evt.preventDefault();
    });

    // Table view
    const details = document.createElement('details');
    details.className = 'mt-6 font-body text-sm';
    const rows = xs.map((x, i) => `<tr class="border-t border-rule"><td class="py-1.5 pr-6">${x}</td>${data.series.map((s) => `<td class="py-1.5 pr-6 tabular-nums">${fmt(s.values[i])}</td>`).join('')}</tr>`).join('');
    details.innerHTML = `<summary class="cursor-pointer font-semibold text-paramo hover:text-paramo-dark">Ver tabla de datos</summary>
      <div class="mt-3 overflow-x-auto"><table class="min-w-full text-left text-ink">
      <thead><tr class="text-ink-muted"><th class="py-1.5 pr-6 font-semibold">Año</th>${data.series.map((s) => `<th class="py-1.5 pr-6 font-semibold">${s.name}</th>`).join('')}</tr></thead>
      <tbody>${rows}</tbody></table></div>`;
    container.appendChild(details);
  }

  function init() {
    document.querySelectorAll('[data-line-chart]').forEach(render);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
