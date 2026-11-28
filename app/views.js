// Saku Keluarga — views.js
// Satu fungsi render per halaman. Semua halaman terjangkau lewat tautan
// di navigasi (#/saku, #/anggaran, dst.) dan memakai angka yang sama
// dari data.js, jadi tabel, grafik, dan kartu selalu sepakat.

import {
  formatRupiah, formatTanggal, kelasTag, persen,
  totalPemasukan, totalPengeluaran, WARNA_KATEGORI,
} from './data.js';
import { grafikDonat, legendaDonat, grafikBatang } from './charts.js';

export function escapeHtml(teks) {
  return String(teks ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function kartuStat(label, nilai, sub, kelas) {
  return `<div class="card stat ${kelas || ''}">
    <div class="label">${label}</div>
    <div class="value">${nilai}</div>
    <div class="sub">${sub}</div>
  </div>`;
}

function barisProgres(labelKiri, labelKanan, nilai, target, kelasBar) {
  const p = persen(nilai, target);
  return `<div class="progress-row"><span>${labelKiri}</span><strong>${labelKanan}</strong></div>
  <div class="progress ${kelasBar || ''}" role="img" aria-label="${labelKiri} ${p} persen"><span style="width:${Math.min(100, p)}%"></span></div>`;
}

function kartuAnggota(a, ringkas) {
  const sisa = a.sakuMingguan - a.sakuDipakai;
  const p = persen(a.sakuDipakai, a.sakuMingguan);
  return `<div class="card">
    <div class="member">
      <div class="avatar ${a.kelasAvatar}" aria-hidden="true">${escapeHtml(a.inisial)}</div>
      <div class="member-body">
        <h3>${escapeHtml(a.nama)}</h3>
        <div class="role">${escapeHtml(a.peran)}</div>
        ${barisProgres('Saku minggu ini dipakai', `${p}% · ${formatRupiah(a.sakuDipakai)} dari ${formatRupiah(a.sakuMingguan)}`, a.sakuDipakai, a.sakuMingguan, p > 90 ? 'merah' : '')}
        <div class="saku-line"><span>Sisa saku minggu ini</span><span class="${sisa < 0 ? 'over' : ''}">${formatRupiah(sisa)}</span></div>
        <div class="saku-line"><span>Celengan (tabungan saku)</span><span>${formatRupiah(a.celengan)}</span></div>
        ${ringkas ? '' : `<p class="muted small" style="margin:8px 0 0">${escapeHtml(a.catatan)}</p>`}
      </div>
    </div>
  </div>`;
}

function tabelTransaksi(daftar, batas) {
  const potong = batas ? daftar.slice(0, batas) : daftar;
  if (!potong.length) return '<p class="empty">Belum ada transaksi.</p>';
  return `<table>
    <thead><tr><th>Tanggal</th><th>Keterangan</th><th class="hide-phone">Kategori</th><th class="hide-phone">Oleh</th><th class="num">Jumlah</th></tr></thead>
    <tbody>${potong.map((t) => `<tr>
      <td>${formatTanggal(t.tanggal)}</td>
      <td>${escapeHtml(t.keterangan)}</td>
      <td class="hide-phone"><span class="${kelasTag(t.kategori)}">${escapeHtml(t.kategori)}</span></td>
      <td class="hide-phone">${escapeHtml(t.anggota)}</td>
      <td class="num">${formatRupiah(t.jumlah)}</td>
    </tr>`).join('')}</tbody>
  </table>`;
}

export function viewBeranda(data) {
  const masuk = totalPemasukan(data);
  const keluar = totalPengeluaran(data);
  const sisa = masuk - keluar;
  const pDarurat = persen(data.darurat.terkumpul, data.darurat.target);
  const donat = data.anggaran.map((b) => ({ label: b.kategori, nilai: b.aktual, warna: WARNA_KATEGORI[b.kategori] || '#8a94a0' }));
  const anak = data.anggota.filter((a) => a.peran.startsWith('Anak'));
  const totalCelenganAnak = anak.reduce((a, b) => a + b.celengan, 0);
  return `
  <section class="page-head">
    <h1>Halo, ${escapeHtml(data.keluarga)} 👋</h1>
    <p class="lede">Ringkasan keuangan ${escapeHtml(data.bulan)}: pemasukan, pengeluaran, sisa uang, dan kemajuan dana darurat — semua dalam satu layar. Data tersimpan di peramban Anda dan bisa diubah lewat formulir di setiap halaman.</p>
  </section>
  <div class="grid grid-4" style="margin-bottom:16px">
    ${kartuStat('Pemasukan bulan ini', formatRupiah(masuk), `${data.pemasukan.length} sumber pemasukan`, 'masuk')}
    ${kartuStat('Pengeluaran bulan ini', formatRupiah(keluar), `${persen(keluar, masuk)}% dari pemasukan`, 'keluar')}
    ${kartuStat('Sisa bulan ini', formatRupiah(sisa), sisa >= 0 ? 'Aman — bisa ditabung' : 'Lebih besar dari pemasukan!', 'sisa')}
    ${kartuStat('Dana darurat', formatRupiah(data.darurat.terkumpul), `${pDarurat}% dari target ${formatRupiah(data.darurat.target)}`, 'darurat')}
  </div>
  <div class="grid grid-2-1" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><h2>Ke mana uang pergi?</h2><a href="#/anggaran">Lihat anggaran →</a></div>
      <div class="chart-flex">${grafikDonat(donat)}${legendaDonat(donat)}</div>
    </div>
    <div class="card">
      <div class="card-head"><h2>Uang saku anak</h2><a href="#/saku">Kelola saku →</a></div>
      <p class="muted">Dimas &amp; Nayla mendapat uang saku mingguan. Sisa yang tidak dipakai masuk celengan mereka.</p>
      ${anak.map((a) => `<div class="saku-line"><span>${escapeHtml(a.nama)} — sisa minggu ini</span><span>${formatRupiah(a.sakuMingguan - a.sakuDipakai)}</span></div>`).join('')}
      <div class="saku-line"><span><strong>Total celengan anak</strong></span><span><strong>${formatRupiah(totalCelenganAnak)}</strong></span></div>
      <p style="margin-top:14px"><a class="btn btn-kecil" href="#/saku">Catat jajan anak</a></p>
    </div>
  </div>
  <div class="grid grid-2" style="margin-bottom:16px">
    <div class="card">
      <div class="card-head"><h2>Target vs aktual — 3 kategori terbesar</h2><a href="#/anggaran">Semua kategori →</a></div>
      ${grafikBatang([...data.anggaran].sort((a, b) => b.aktual - a.aktual).slice(0, 3))}
    </div>
    <div class="card">
      <div class="card-head"><h2>Dana darurat &amp; tabungan</h2><a href="#/darurat">Dana darurat →</a></div>
      ${barisProgres('Dana darurat', `${pDarurat}% · ${formatRupiah(data.darurat.terkumpul)}`, data.darurat.terkumpul, data.darurat.target, 'oranye')}
      <p class="muted small">Iuran rutin ${formatRupiah(data.darurat.iuranBulanan)}/bulan. Kurang ${formatRupiah(data.darurat.target - data.darurat.terkumpul)} lagi menuju target.</p>
      ${data.tabungan.slice(0, 2).map((t) => `
        <div style="margin-top:10px">${barisProgres(escapeHtml(t.nama), `${persen(t.terkumpul, t.target)}% · ${formatRupiah(t.terkumpul)}`, t.terkumpul, t.target, t.warna)}</div>`).join('')}
      <p style="margin-top:14px"><a class="btn btn-kecil btn-oranye" href="#/tabungan">Lihat semua tabungan →</a></p>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><h2>Transaksi terakhir</h2><a href="#/transaksi">Semua transaksi →</a></div>
    ${tabelTransaksi(data.transaksi, 5)}
  </div>
  <p class="muted small" style="margin-top:14px">Data di atas adalah contoh keluarga Prasetyo. Semua perubahan Anda tersimpan otomatis di peramban ini. <button type="button" class="btn btn-ghost btn-kecil" data-action="reset">Muat ulang contoh</button></p>`;
}

export function viewSaku(data) {
  const totalSaku = data.anggota.reduce((a, b) => a + b.sakuMingguan, 0);
  const totalPakai = data.anggota.reduce((a, b) => a + b.sakuDipakai, 0);
  const totalCelengan = data.anggota.reduce((a, b) => a + b.celengan, 0);
  return `
  <section class="page-head">
    <h1>Uang Saku Keluarga</h1>
    <p class="lede">Setiap anggota keluarga punya jatah saku mingguan sendiri — termasuk anak-anak, supaya mereka belajar mengatur uang sejak dini. Sisa saku yang tidak dipakai masuk celengan.</p>
  </section>
  <div class="grid grid-3" style="margin-bottom:16px">
    ${kartuStat('Total saku / minggu', formatRupiah(totalSaku), `${data.anggota.length} anggota keluarga`, '')}
    ${kartuStat('Sudah dipakai minggu ini', formatRupiah(totalPakai), `${persen(totalPakai, totalSaku)}% dari total saku`, 'keluar')}
    ${kartuStat('Total celengan keluarga', formatRupiah(totalCelengan), 'Tabungan saku yang terkumpul', 'sisa')}
  </div>
  <div class="grid grid-2" style="margin-bottom:16px">
    ${data.anggota.map((a) => kartuAnggota(a, false)).join('')}
  </div>
  <div class="grid grid-2">
    <div class="card">
      <h2>Catat pengeluaran saku</h2>
      <p class="muted">Misalnya Dimas jajan Rp15.000 di kantin — catat di sini, sisa sakunya langsung berkurang.</p>
      <form id="form-saku">
        <div class="form-row">
          <div class="field"><label for="saku-anggota">Anggota</label>
            <select id="saku-anggota" name="anggota">${data.anggota.map((a) => `<option value="${a.id}">${escapeHtml(a.nama)}</option>`).join('')}</select></div>
          <div class="field"><label for="saku-jumlah">Jumlah (Rp)</label>
            <input id="saku-jumlah" name="jumlah" type="number" min="1000" step="500" value="15000" required></div>
        </div>
        <div class="field"><label for="saku-ket">Untuk apa?</label>
          <input id="saku-ket" name="keterangan" type="text" maxlength="80" value="Jajan di kantin sekolah" required></div>
        <button type="submit">Catat pengeluaran saku</button>
      </form>
      <p class="notice" id="saku-pesan" hidden></p>
    </div>
    <div class="card">
      <h2>Aturan saku di keluarga kami</h2>
      <ul>
        <li><strong>Saku dibagikan tiap Senin pagi</strong> — tunai untuk anak, transfer untuk orang tua.</li>
        <li><strong>50% sisa saku masuk celengan</strong> tiap Minggu malam; sisanya boleh dibawa ke minggu depan.</li>
        <li><strong>Anak boleh memakai celengannya</strong> untuk barang yang sudah ditabung minimal 4 minggu — belajar menunda keinginan.</li>
        <li><strong>Tidak ada “tambahan darurat”</strong> di tengah minggu, kecuali kebutuhan sekolah yang mendesak.</li>
      </ul>
      <div class="callout"><h3>Kenapa anak diberi saku?</h3>
      <p style="margin:0">Anak yang mengatur uang sakunya sendiri belajar membedakan <em>ingin</em> dan <em>butuh</em>. Dimas sudah menabung Rp235.000 dari sisa jajannya — cukup untuk buku komik edisi khusus yang ia incar sejak September.</p></div>
    </div>
  </div>`;
}

export function viewAnggaran(data) {
  const masuk = totalPemasukan(data);
  const keluar = totalPengeluaran(data);
  const totalTarget = data.anggaran.reduce((a, b) => a + b.target, 0);
  const lewat = data.anggaran.filter((b) => b.aktual > b.target);
  return `
  <section class="page-head">
    <h1>Anggaran ${escapeHtml(data.bulan)}</h1>
    <p class="lede">Target tiap kategori dibandingkan dengan pengeluaran sebenarnya. Garis hitam pada batang adalah target; batang merah berarti kategori sudah lewat target.</p>
  </section>
  <div class="grid grid-4" style="margin-bottom:16px">
    ${kartuStat('Total target', formatRupiah(totalTarget), 'Semua kategori digabung', '')}
    ${kartuStat('Total aktual', formatRupiah(keluar), `${persen(keluar, totalTarget)}% dari target`, keluar > totalTarget ? 'keluar' : 'masuk')}
    ${kartuStat('Sisa anggaran', formatRupiah(totalTarget - keluar), totalTarget - keluar >= 0 ? 'Masih dalam batas' : 'Melebihi total target', '')}
    ${kartuStat('Kategori lewat target', String(lewat.length), lewat.length ? lewat.map((b) => b.kategori).join(', ') : 'Tidak ada — bagus!', lewat.length ? 'keluar' : 'masuk')}
  </div>
  ${lewat.length ? `<div class="notice"><strong>Perhatian:</strong> ${lewat.map((b) => `${escapeHtml(b.kategori)} lewat ${formatRupiah(b.aktual - b.target)}`).join('; ')}. Coba geser dari kategori yang masih longgar, misalnya Kesehatan atau Listrik &amp; Air.</div>` : ''}
  <div class="card" style="margin-bottom:16px">
    <h2>Target vs aktual per kategori</h2>
    ${grafikBatang(data.anggaran)}
  </div>
  <div class="grid grid-2">
    <div class="card">
      <h2>Rincian anggaran</h2>
      <table>
        <thead><tr><th>Kategori</th><th class="num">Target</th><th class="num">Aktual</th><th class="num">Selisih</th></tr></thead>
        <tbody>
          ${data.anggaran.map((b) => {
            const selisih = b.target - b.aktual;
            return `<tr><td><span class="dot" style="background:${WARNA_KATEGORI[b.kategori] || '#8a94a0'};display:inline-block"></span> ${escapeHtml(b.kategori)}</td>
            <td class="num">${formatRupiah(b.target)}</td><td class="num">${formatRupiah(b.aktual)}</td>
            <td class="num ${selisih < 0 ? 'over' : 'under'}">${selisih < 0 ? '−' : '+'}${formatRupiah(Math.abs(selisih))}</td></tr>`;
          }).join('')}
          <tr class="tot"><td>Total</td><td class="num">${formatRupiah(totalTarget)}</td><td class="num">${formatRupiah(keluar)}</td><td class="num">${formatRupiah(totalTarget - keluar)}</td></tr>
        </tbody>
      </table>
    </div>
    <div class="card">
      <h2>Pemasukan bulan ini</h2>
      <table>
        <thead><tr><th>Sumber</th><th class="num">Jumlah</th></tr></thead>
        <tbody>
          ${data.pemasukan.map((p) => `<tr><td>${escapeHtml(p.sumber)}</td><td class="num">${formatRupiah(p.jumlah)}</td></tr>`).join('')}
          <tr class="tot"><td>Total pemasukan</td><td class="num">${formatRupiah(masuk)}</td></tr>
        </tbody>
      </table>
      <p class="muted" style="margin-top:12px">Aturan keluarga: <strong>50% pemasukan</strong> untuk kebutuhan pokok, <strong>30%</strong> untuk keinginan dan gaya hidup, <strong>20%</strong> untuk tabungan &amp; dana darurat. Bulan ini tabungan + darurat mencapai ${formatRupiah(masuk - keluar)} dari sisa pemasukan.</p>
      <p><a class="btn btn-kecil" href="#/transaksi">Tambah pengeluaran →</a></p>
    </div>
  </div>`;
}

export function viewTransaksi(data) {
  return `
  <section class="page-head">
    <h1>Transaksi</h1>
    <p class="lede">Semua pengeluaran keluarga bulan ini, terbaru di atas. Menambah transaksi di sini otomatis memperbarui total kategori di halaman Anggaran.</p>
  </section>
  <div class="grid grid-2-1">
    <div class="card">
      <h2>Daftar transaksi (${data.transaksi.length})</h2>
      ${tabelTransaksi(data.transaksi, 0)}
    </div>
    <div>
      <div class="card" style="margin-bottom:16px">
        <h2>Tambah transaksi</h2>
        <form id="form-transaksi">
          <div class="field"><label for="trx-tanggal">Tanggal</label>
            <input id="trx-tanggal" name="tanggal" type="date" value="2026-11-28" required></div>
          <div class="field"><label for="trx-ket">Keterangan</label>
            <input id="trx-ket" name="keterangan" type="text" maxlength="80" placeholder="cth: Belanja sayur di pasar" required></div>
          <div class="form-row">
            <div class="field"><label for="trx-kategori">Kategori</label>
              <select id="trx-kategori" name="kategori">${Object.keys(WARNA_KATEGORI).map((k) => `<option>${k}</option>`).join('')}</select></div>
            <div class="field"><label for="trx-anggota">Oleh</label>
              <select id="trx-anggota" name="anggota">${data.anggota.map((a) => `<option>${escapeHtml(a.nama.split(' ')[0])}</option>`).join('')}</select></div>
          </div>
          <div class="field"><label for="trx-jumlah">Jumlah (Rp)</label>
            <input id="trx-jumlah" name="jumlah" type="number" min="1000" step="500" value="50000" required></div>
          <button type="submit">Simpan transaksi</button>
        </form>
        <p class="notice" id="trx-pesan" hidden></p>
      </div>
      <div class="card">
        <h2>Pengeluaran per kategori</h2>
        ${legendaDonat(data.anggaran.map((b) => ({ label: b.kategori, nilai: b.aktual, warna: WARNA_KATEGORI[b.kategori] || '#8a94a0' })))}
      </div>
    </div>
  </div>`;
}

export function viewDarurat(data) {
  const d = data.darurat;
  const p = persen(d.terkumpul, d.target);
  const kurang = d.target - d.terkumpul;
  const bulanLagi = Math.ceil(kurang / d.iuranBulanan);
  const tonggak = [
    { label: '1 bulan pengeluaran pokok', nilai: 10000000 },
    { label: '2 bulan pengeluaran pokok', nilai: 20000000 },
    { label: '3 bulan pengeluaran pokok — target', nilai: 30000000 },
  ];
  return `
  <section class="page-head">
    <h1>Dana Darurat</h1>
    <p class="lede">Tabungan khusus untuk keadaan tak terduga: sakit, kendaraan rusak, atau pemasukan berhenti sementara. Dana ini <strong>tidak boleh dipakai</strong> untuk belanja biasa atau liburan.</p>
  </section>
  <div class="grid grid-2-1" style="margin-bottom:16px">
    <div class="card center">
      <div class="label muted" style="text-transform:uppercase;letter-spacing:.04em;font-size:.85rem">Terkumpul dari target ${formatRupiah(d.target)}</div>
      <div class="kpi-big" style="color:var(--oranye)">${formatRupiah(d.terkumpul)}</div>
      <p><span class="pill">${p}% tercapai</span> <span class="pill biru">Kurang ${formatRupiah(kurang)}</span></p>
      ${barisProgres('Kemajuan dana darurat', `${p}%`, d.terkumpul, d.target, 'oranye')}
      <p class="muted">Dengan iuran ${formatRupiah(d.iuranBulanan)} per bulan, target tercapai sekitar <strong>${bulanLagi} bulan lagi</strong> (sekitar ${bulanLagi <= 12 ? 'Oktober 2027' : 'akhir 2027'}).</p>
      <p class="muted small">${escapeHtml(d.catatan)}</p>
    </div>
    <div class="card">
      <h2>Tonggak pencapaian</h2>
      ${tonggak.map((t) => {
        const capai = d.terkumpul >= t.nilai;
        return `<div style="margin-bottom:14px">
          <div class="progress-row"><span>${capai ? '✓ ' : ''}${escapeHtml(t.label)}</span><strong>${formatRupiah(t.nilai)}</strong></div>
          <div class="progress ${capai ? 'oranye' : ''}"><span style="width:${Math.min(100, persen(d.terkumpul, t.nilai))}%"></span></div>
        </div>`;
      }).join('')}
      <p class="muted small">Dana darurat disimpan di rekening terpisah (tabungan berjangka) supaya tidak tercampur uang belanja harian.</p>
    </div>
  </div>
  <div class="grid grid-2">
    <div class="card">
      <h2>Tambah iuran dana darurat</h2>
      <p class="muted">Catat setiap kali Anda menyisihkan uang ke dana darurat — misalnya dari sisa anggaran akhir bulan.</p>
      <form id="form-darurat">
        <div class="form-row">
          <div class="field"><label for="darurat-jumlah">Jumlah (Rp)</label>
            <input id="darurat-jumlah" name="jumlah" type="number" min="10000" step="10000" value="500000" required></div>
          <div class="field"><label for="darurat-sumber">Sumber</label>
            <select id="darurat-sumber" name="sumber"><option>Sisa anggaran bulan ini</option><option>Gaji</option><option>Penghasilan tambahan</option><option>Lainnya</option></select></div>
        </div>
        <button type="submit" class="btn-oranye">Tambah ke dana darurat</button>
      </form>
      <p class="notice" id="darurat-pesan" hidden></p>
    </div>
    <div class="card">
      <h2>Kapan boleh dipakai?</h2>
      <ul>
        <li><strong>Boleh:</strong> biaya rumah sakit mendadak, perbaikan atap bocor, motor mogok dan harus segera diperbaiki, pemasukan berhenti 1–2 bulan.</li>
        <li><strong>Tidak boleh:</strong> diskon besar-besaran, gawai baru, liburan, atau “mumpung ada uang”.</li>
        <li><strong>Setelah dipakai,</strong> iuran bulanan naik sementara sampai dana kembali ke target.</li>
      </ul>
      <div class="callout"><h3>Aturan 3 bulan</h3>
      <p style="margin:0">Keluarga dengan satu penghasilan disarankan menyiapkan 6 bulan; keluarga kami dua penghasilan, jadi target 3 bulan pengeluaran pokok (Rp30 juta) sudah memadai.</p></div>
    </div>
  </div>`;
}

export function viewTabungan(data) {
  const totalTarget = data.tabungan.reduce((a, t) => a + t.target, 0);
  const totalTerkumpul = data.tabungan.reduce((a, t) => a + t.terkumpul, 0);
  return `
  <section class="page-head">
    <h1>Tabungan &amp; Tujuan Keluarga</h1>
    <p class="lede">Setiap tujuan punya target, tenggat, dan kemajuan sendiri. Menabung jadi lebih mudah kalau ada nama dan tanggalnya — bukan sekadar “nanti saja”.</p>
  </section>
  <div class="grid grid-3" style="margin-bottom:16px">
    ${kartuStat('Total target tabungan', formatRupiah(totalTarget), `${data.tabungan.length} tujuan aktif`, '')}
    ${kartuStat('Sudah terkumpul', formatRupiah(totalTerkumpul), `${persen(totalTerkumpul, totalTarget)}% dari semua target`, 'masuk')}
    ${kartuStat('Masih harus ditabung', formatRupiah(totalTarget - totalTerkumpul), 'Di luar dana darurat', 'sisa')}
  </div>
  <div class="grid grid-2" style="margin-bottom:16px">
    ${data.tabungan.map((t) => {
      const p = persen(t.terkumpul, t.target);
      return `<div class="card">
        <div class="card-head"><h2>${escapeHtml(t.nama)}</h2><span class="pill">Tenggat ${escapeHtml(t.tenggat)}</span></div>
        ${barisProgres(`Terkumpul ${formatRupiah(t.terkumpul)} dari ${formatRupiah(t.target)}`, `${p}%`, t.terkumpul, t.target, t.warna)}
        <p class="muted">Kurang ${formatRupiah(t.target - t.terkumpul)} lagi. ${p >= 50 ? 'Sudah melewati setengah jalan — pertahankan!' : 'Masih di awal, sisihkan sedikit tiap minggu.'}</p>
        <form class="form-tabungan" data-tujuan="${t.id}">
          <div class="form-row" style="align-items:end">
            <div class="field" style="margin:0"><label for="nabung-${t.id}">Tambah tabungan (Rp)</label>
              <input id="nabung-${t.id}" name="jumlah" type="number" min="10000" step="10000" value="100000" required></div>
            <div><button type="submit" class="btn-kecil">+ Nabung</button></div>
          </div>
        </form>
      </div>`;
    }).join('')}
  </div>
  <div class="card">
    <h2>Buat tujuan tabungan baru</h2>
    <p class="muted">Punya rencana lain — misalnya umrah, DP rumah, atau sepeda baru untuk Dimas? Tambahkan di sini.</p>
    <form id="form-tujuan">
      <div class="form-row">
        <div class="field"><label for="tujuan-nama">Nama tujuan</label>
          <input id="tujuan-nama" name="nama" type="text" maxlength="60" placeholder="cth: Sepeda baru untuk Nayla" required></div>
        <div class="field"><label for="tujuan-target">Target (Rp)</label>
          <input id="tujuan-target" name="target" type="number" min="100000" step="50000" value="1500000" required></div>
        <div class="field"><label for="tujuan-tenggat">Tenggat</label>
          <input id="tujuan-tenggat" name="tenggat" type="text" maxlength="20" value="Agu 2027" required></div>
      </div>
      <button type="submit">Tambah tujuan</button>
    </form>
    <p class="notice" id="tujuan-pesan" hidden></p>
  </div>`;
}

export function viewTips() {
  return `
  <section class="page-head">
    <h1>Tips Hemat untuk Keluarga</h1>
    <p class="lede">Delapan kebiasaan sederhana yang dipakai keluarga Prasetyo — bukan teori, tapi hal yang benar-benar kami lakukan tiap bulan.</p>
  </section>
  <div class="card">
    <ol class="tip-list">
      <li><h3>Belanja mingguan dengan daftar</h3><p>Tulis daftar sebelum ke pasar dan patuhi. Belanja tanpa daftar rata-rata menghabiskan 20–30% lebih banyak karena barang “iseng” ikut masuk keranjang.</p></li>
      <li><h3>Masak bekal 4 hari seminggu</h3><p>Membawa bekal menghemat sekitar Rp25.000 per orang per hari dibanding beli makan siang di luar. Dalam sebulan, satu keluarga bisa hemat lebih dari Rp1 juta.</p></li>
      <li><h3>Bayar diri sendiri dulu</h3><p>Saat gajian, langsung pindahkan 20% ke tabungan dan dana darurat — sebelum uangnya sempat “bocor” ke belanja lain. Yang tidak terlihat, tidak tergoda dipakai.</p></li>
      <li><h3>Aturan 72 jam untuk keinginan</h3><p>Barang di luar kebutuhan ditunda 72 jam sebelum dibeli. Kalau setelah tiga hari masih terasa perlu, barulah dibeli. Sebagian besar keinginan hilang sendiri.</p></li>
      <li><h3>Libatkan anak lewat uang saku</h3><p>Beri anak jatah mingguan dan biarkan mereka memilih sendiri. Mereka belajar bahwa uang habis berarti menunggu minggu depan — pelajaran yang tak ternilai.</p></li>
      <li><h3>Langganan dicek tiap 3 bulan</h3><p>Streaming, aplikasi, dan keanggotaan yang jarang dipakai segera berhenti. Keluarga kami menghemat Rp149.000/bulan hanya dengan memangkas satu langganan ganda.</p></li>
      <li><h3>Siapkan “dana jajan” terpisah</h3><p>Pisahkan uang jajan dan hiburan dari uang belanja pokok — dalam amplop atau rekening berbeda. Kalau amplop hiburan habis, hiburan berhenti, bukan mengambil jatah beras.</p></li>
      <li><h3>Evaluasi 15 menit tiap akhir bulan</h3><p>Duduk bersama, lihat halaman Anggaran di situs ini, dan tanyakan: kategori apa yang lewat target, dan kenapa? Tanpa menyalahkan — cari cara memperbaikinya bulan depan.</p></li>
    </ol>
  </div>
  <p style="margin-top:16px"><a class="btn" href="#/anggaran">Kembali ke anggaran →</a></p>`;
}

export const VIEWS = {
  beranda: viewBeranda,
  saku: viewSaku,
  anggaran: viewAnggaran,
  transaksi: viewTransaksi,
  darurat: viewDarurat,
  tabungan: viewTabungan,
  tips: viewTips,
};
