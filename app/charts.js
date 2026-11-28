// Small charts drawn on canvas and plain CSS — no chart library, no network.
// A donut shows where the money went; horizontal bars compare plan with actual.

const PALETTE = [
  '#20603f', '#c07a1a', '#3d7ea6', '#8a4b7c', '#5a7d2a', '#b3543f',
  '#4f6d7a', '#96742f', '#6b5b95', '#2f7d6d', '#a65d2e', '#7a4a2b',
];

export function donut(canvas, slices) {
  const ctx = canvas.getContext('2d');
  const total = slices.reduce((s, x) => s + x.value, 0);
  const dpr = window.devicePixelRatio || 1;
  const size = canvas.clientWidth || 300;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.scale(dpr, dpr);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 6;
  const inner = r * 0.58;
  let a = -Math.PI / 2;
  slices.forEach((s, i) => {
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    a += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf7';
  ctx.fill();
  ctx.fillStyle = '#1e2b23';
  ctx.font = '700 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('$' + Math.round(total).toLocaleString('en-US'), cx, cy - 10);
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillStyle = '#5c665e';
  ctx.fillText('spent in November', cx, cy + 12);
}

export function legend(slices) {
  return `<ul class="legend">${slices
    .map(
      (s, i) => `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>
        <span class="legend-label">${s.label}</span>
        <span class="legend-value">$${Math.round(s.value).toLocaleString('en-US')}</span></li>`,
    )
    .join('')}</ul>`;
}

// One horizontal bar: value against a scale, with a marker for the plan.
export function barRow(label, actual, planned, max) {
  const scale = max || 1;
  const w = Math.min(100, (actual / scale) * 100);
  const mark = Math.min(100, (planned / scale) * 100);
  const over = actual > planned;
  return `<div class="bar-row">
    <div class="bar-label">${label}</div>
    <div class="bar-track">
      <div class="bar-fill${over ? ' over' : ''}" style="width:${w}%"></div>
      <div class="bar-mark" style="left:${mark}%"></div>
    </div>
    <div class="bar-value">$${Math.round(actual).toLocaleString('en-US')}
      <span class="bar-plan">plan $${Math.round(planned).toLocaleString('en-US')}</span></div>
  </div>`;
}
