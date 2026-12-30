let shift = 0;

function el(tag, attrs = {}, parent) {
  const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (parent) parent.appendChild(n);
  return n;
}

function renderLegend() {
  const box = document.getElementById('legend');
  box.innerHTML = '';
  DATA.forEach(d => {
    const item = document.createElement('span');
    item.className = 'legend-item';
    const sw = d.dash
      ? '<span class="swatch-dashed"></span>'
      : `<span class="swatch" style="background:${d.color}"></span>`;
    item.innerHTML = `${sw}${d.name}`;
    box.appendChild(item);
  });
  const g1 = document.createElement('span');
  g1.className = 'legend-item';
  g1.innerHTML = '<span class="swatch-box" style="background:var(--best-bg);border:1px solid var(--best-bd)"></span>Best travel windows';
  box.appendChild(g1);
  const g2 = document.createElement('span');
  g2.className = 'legend-item';
  g2.innerHTML = '<span class="swatch-box" style="background:var(--warm-bg);border:1px solid var(--warm-bd)"></span>Tet rail surge';
  box.appendChild(g2);
}

function renderChart() {
  const svg = document.getElementById('chart');
  svg.innerHTML = '';
  const W = 760, H = 270, pad = { l: 40, r: 16, t: 24, b: 28 };
  const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  const minT = 18, maxT = 38;
  const xPos = m => pad.l + (m / 12) * iw;
  const xCenter = i => xPos(i + 0.5);
  const y = t => pad.t + ((maxT - t) / (maxT - minT)) * ih;

  const bands = [
    { start: 0.16, end: 0.71, fill: 'var(--best-bd)', op: '0.28', label: 'Window 1', lx: 0.34, lcol: 'var(--best-tx)' },
    { start: 0.74, end: 1.89, fill: 'var(--warm-bd)', op: '0.26', label: 'Tet surge', lx: 1.32, lcol: 'var(--warm-tx)' },
    { start: 1.93, end: 2.65, fill: 'var(--best-bd)', op: '0.32', label: 'Window 2', lx: 2.34, lcol: 'var(--best-tx)' },
    { start: 10.45, end: 11.68, fill: 'var(--best-bd)', op: '0.28', label: 'Window 3', lx: 11.06, lcol: 'var(--best-tx)' }
  ];
  bands.forEach(b => {
    const x1 = xPos(b.start), x2 = xPos(b.end);
    el('rect', { x: x1, y: pad.t, width: Math.max(4, x2 - x1), height: ih, fill: b.fill, opacity: b.op }, svg);
    const lbl = el('text', {
      x: xPos(b.lx), y: pad.t - 8, 'text-anchor': 'middle',
      fill: b.lcol, 'font-size': '9.8', 'font-weight': '700'
    }, svg);
    lbl.textContent = b.label;
  });

  el('rect', { x: pad.l, y: y(maxT), width: iw, height: y(32.5) - y(maxT), fill: 'var(--danger)', opacity: '0.07' }, svg);

  [20, 25, 30, 35].forEach(t => {
    const isHeat = t === 35;
    el('line', {
      x1: pad.l, x2: W - pad.r, y1: y(t), y2: y(t),
      stroke: isHeat ? 'var(--danger)' : 'var(--border)',
      'stroke-width': isHeat ? '1.3' : '1',
      'stroke-dasharray': isHeat ? '6 4' : 'none'
    }, svg);
    const txt = el('text', {
      x: pad.l - 8, y: y(t) + 4, 'text-anchor': 'end',
      fill: isHeat ? 'var(--danger)' : 'var(--muted)',
      'font-size': '11', 'font-weight': isHeat ? '700' : '500'
    }, svg);
    txt.textContent = t + '°';
  });

  const hw = el('text', {
    x: W - pad.r - 4, y: y(35) - 6, 'text-anchor': 'end',
    fill: 'var(--danger)', 'font-size': '10.5', 'font-weight': '700'
  }, svg);
  hw.textContent = '35°C heatwave line';

  MONTHS.forEach((m, i) => {
    const txt = el('text', {
      x: xCenter(i), y: H - 6, 'text-anchor': 'middle',
      fill: 'var(--muted)', 'font-size': '11', 'font-weight': '500'
    }, svg);
    txt.textContent = m;
  });

  const readout = document.getElementById('chart-readout');
  DATA.forEach(d => {
    const pts = d.max.map((v, i) => `${xCenter(i).toFixed(1)},${y(Math.min(maxT, v + shift)).toFixed(1)}`).join(' ');
    const attrs = {
      points: pts, fill: 'none', stroke: d.color, 'stroke-width': '2.4',
      'stroke-linejoin': 'round', 'stroke-linecap': 'round'
    };
    if (d.dash) attrs['stroke-dasharray'] = d.dash;
    el('polyline', attrs, svg);
    d.max.forEach((v, i) => {
      const val = v + shift;
      const label = `${d.name} in ${FULL_MONTHS[i]}: ${val.toFixed(1)}°C average afternoon high, ${d.rain[i]} millimeters of rain.`;
      const c = el('circle', {
        cx: xCenter(i), cy: y(Math.min(maxT, val)), r: '3.2',
        fill: d.color, style: 'cursor:pointer'
      }, svg);
      const t = el('title', {}, c);
      t.textContent = label;
      const show = () => { readout.textContent = label; };
      c.addEventListener('mouseenter', show);
      c.addEventListener('click', show);
    });
  });
}

function classify(roundedTemp, rain) {
  if (roundedTemp >= 33 && rain >= 180) return { cls: 'c-hot', label: 'Hot, wet' };
  if (roundedTemp >= 33) return { cls: 'c-hot', label: 'Hot' };
  if (rain >= 180) return { cls: 'c-wet', label: 'Wet' };
  if (roundedTemp >= 30) return { cls: 'c-warm', label: 'Warm' };
  return { cls: 'c-best', label: 'Best' };
}

function renderMatrix() {
  const tbl = document.getElementById('matrix');
  tbl.querySelectorAll('thead, tbody').forEach(n => n.remove());

  const thead = document.createElement('thead');
  let hrow = '<tr><th scope="col" class="city-col">City</th>';
  MONTHS.forEach(m => { hrow += `<th scope="col">${m}</th>`; });
  hrow += '</tr>';
  thead.innerHTML = hrow;
  tbl.appendChild(thead);

  const tbody = document.createElement('tbody');
  tbody.innerHTML = DATA.map(d => {
    const cells = d.max.map((v, i) => {
      const rounded = Math.round(v + shift);
      const { cls, label } = classify(rounded, d.rain[i]);
      return `<td><div class="cell ${cls}" title="${d.name} in ${FULL_MONTHS[i]}: ${(v + shift).toFixed(1)}°C high, ${d.rain[i]} millimeters of rain."><span class="tag">${label}</span>${rounded}°</div></td>`;
    }).join('');
    return `<tr><th scope="row">${d.name}<span>${d.region}</span></th>${cells}</tr>`;
  }).join('');
  tbl.appendChild(tbody);
}

function renderRows(region) {
  const tbody = document.getElementById('rows');
  const list = region === 'all' ? ITEMS : ITEMS.filter(i => i.r === region);
  tbody.innerHTML = list.map(i => {
    const badge = i.badge ? `<span class="role-badge">${i.badge}</span>` : '';
    return `
    <tr>
      <th scope="row">${i.name}${badge}<span class="dest-meta">${i.meta}</span></th>
      <td><span class="win-pill">${i.win}</span></td>
      <td><span class="risk-tag ${i.risk}">${i.rl}</span>${i.con}</td>
      <td>${i.avoid}</td>
    </tr>
  `;
  }).join('');
}

const btnBase = document.getElementById('btn-base');
const btnEl = document.getElementById('btn-el');
btnBase.addEventListener('click', () => {
  shift = 0;
  btnBase.setAttribute('aria-pressed', 'true');
  btnEl.setAttribute('aria-pressed', 'false');
  renderChart();
  renderMatrix();
});
btnEl.addEventListener('click', () => {
  shift = 1.5;
  btnEl.setAttribute('aria-pressed', 'true');
  btnBase.setAttribute('aria-pressed', 'false');
  renderChart();
  renderMatrix();
});

document.querySelectorAll('.f-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.f-btn').forEach(b => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    renderRows(btn.dataset.r);
  });
});

const copyBtn = document.getElementById('copy-btn');
const copyStatus = document.getElementById('copy-status');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(SUMMARY_TEXT);
    copyBtn.textContent = 'Copied';
    copyStatus.textContent = 'Short summary copied to the clipboard.';
  } catch {
    copyBtn.textContent = 'Copy failed';
    copyStatus.textContent = 'Clipboard access is blocked.';
  }
  setTimeout(() => { copyBtn.textContent = 'Copy short summary'; }, 2200);
});

renderLegend();
renderChart();
renderMatrix();
renderRows('all');
