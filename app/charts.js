// Saku Keluarga — charts.js
// Grafik SVG tanpa pustaka: donat pengeluaran & batang target vs aktual.
// Semua digambar dari angka di data.js, jadi grafik selalu cocok dengan tabel.

import { formatRupiah } from './data.js';

function escapeHtml(teks) {
  return String(teks ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function grafikDonat(bagian) {
  // bagian: [{ label, nilai, warna }]
  const total = bagian.reduce((a, b) => a + b.nilai, 0) || 1;
  const R = 70;
  const KELILING = 2 * Math.PI * R;
  let offset = 0;
  const segmen = bagian.map((b) => {
    const porsi = b.nilai / total;
    const panjang = porsi * KELILING;
    const s = `<circle cx="90" cy="90" r="${R}" fill="none" stroke="${b.warna}" stroke-width="30" stroke-dasharray="${panjang.toFixed(1)} ${(KELILING - panjang).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += panjang;
    return s;
  }).join('');
  return `
  <svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="Grafik donat pengeluaran per kategori, total ${formatRupiah(total)}">
    <circle cx="90" cy="90" r="${R}" fill="none" stroke="#eef2ef" stroke-width="30" />
    ${segmen}
    <text x="90" y="86" text-anchor="middle" class="donut-center" fill="#22302a">Total</text>
    <text x="90" y="106" text-anchor="middle" font-size="12" fill="#5f6f66">${formatRupiah(total)}</text>
  </svg>`;
}

export function legendaDonat(bagian) {
  const total = bagian.reduce((a, b) => a + b.nilai, 0) || 1;
  return '<ul class="legend">' + bagian.map((b) => {
    const p = Math.round((b.nilai / total) * 100);
    return `<li><span class="dot" style="background:${b.warna}"></span>${b.label}<span class="amt">${p}% · ${formatRupiah(b.nilai)}</span></li>`;
  }).join('') + '</ul>';
}

export function grafikBatang(baris) {
  // baris: [{ label, target, aktual }]
  return '<div class="bars">' + baris.map((b) => {
    const nama = b.label ?? b.kategori ?? '';
    const maks = Math.max(b.target, b.aktual, 1);
    const lebarAktual = Math.min(100, (b.aktual / maks) * 100);
    const posisiTarget = Math.min(100, (b.target / maks) * 100);
    const lewat = b.aktual > b.target;
    const ket = lewat
      ? `<span class="over">Lewat ${formatRupiah(b.aktual - b.target)}</span>`
      : `<span class="under">Sisa ${formatRupiah(b.target - b.aktual)}</span>`;
    return `
    <div class="bar-row">
      <span>${escapeHtml(nama)}</span>
      <div class="bar-track${lewat ? ' over' : ''}" role="img" aria-label="${escapeHtml(nama)}: aktual ${formatRupiah(b.aktual)} dari target ${formatRupiah(b.target)}">
        <span class="isi" style="width:${lebarAktual.toFixed(1)}%"></span>
        <span class="target" style="left:${posisiTarget.toFixed(1)}%"></span>
      </div>
      <span class="amt">${formatRupiah(b.aktual)}<br><span class="small muted">target ${formatRupiah(b.target)}</span><br>${ket}</span>
    </div>`;
  }).join('') + '</div>';
}
