// Saku Keluarga — main.js
// Perute hash + pengendali formulir. Semua perubahan ditulis ke
// localStorage lewat data.js, lalu halaman dirender ulang dari data baru.

import { muatData, simpanData, resetContoh, formatRupiah, tanggalHariIni } from './data.js';
import { VIEWS } from './views.js';

const app = document.getElementById('app');
const badge = document.getElementById('month-badge');
let data = muatData();

const RUTE = {
  '': 'beranda',
  '/': 'beranda',
  '/saku': 'saku',
  '/anggaran': 'anggaran',
  '/transaksi': 'transaksi',
  '/darurat': 'darurat',
  '/tabungan': 'tabungan',
  '/tips': 'tips',
};

function ruteAktif() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return RUTE[hash] ?? 'beranda';
}

function tampilkanPesan(id, teks) {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = false;
  el.innerHTML = `<strong>${teks}</strong>`;
}

function render() {
  const nama = ruteAktif();
  badge.textContent = data.bulan;
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === nama);
  });
  app.innerHTML = VIEWS[nama](data);
  window.scrollTo(0, 0);
}

function angkaForm(form, nama) {
  const nilai = Number(new FormData(form).get(nama));
  return Number.isFinite(nilai) && nilai > 0 ? Math.round(nilai) : 0;
}

app.addEventListener('submit', (ev) => {
  const form = ev.target;
  ev.preventDefault();

  if (form.id === 'form-saku') {
    const fd = new FormData(form);
    const anggota = data.anggota.find((a) => a.id === fd.get('anggota'));
    const jumlah = angkaForm(form, 'jumlah');
    const ket = String(fd.get('keterangan') || 'Pengeluaran saku').trim();
    if (!anggota || !jumlah) return;
    anggota.sakuDipakai += jumlah;
    data.transaksi.unshift({
      tanggal: tanggalHariIni(), keterangan: `${ket} (${anggota.nama.split(' ')[0]})`,
      kategori: 'Makan & Jajan', anggota: anggota.nama.split(' ')[0], jumlah,
    });
    const kat = data.anggaran.find((b) => b.kategori === 'Makan & Jajan');
    if (kat) kat.aktual += jumlah;
    simpanData(data);
    render();
    tampilkanPesan('saku-pesan', `Tercatat: ${anggota.nama.split(' ')[0]} memakai ${formatRupiah(jumlah)} untuk ${ket}. Sisa sakunya kini ${formatRupiah(anggota.sakuMingguan - anggota.sakuDipakai)}.`);
    return;
  }

  if (form.id === 'form-transaksi') {
    const fd = new FormData(form);
    const jumlah = angkaForm(form, 'jumlah');
    const kategori = String(fd.get('kategori'));
    const keterangan = String(fd.get('keterangan') || '').trim();
    if (!jumlah || !keterangan) return;
    data.transaksi.unshift({
      tanggal: String(fd.get('tanggal')) || tanggalHariIni(),
      keterangan, kategori,
      anggota: String(fd.get('anggota')), jumlah,
    });
    const kat = data.anggaran.find((b) => b.kategori === kategori);
    if (kat) kat.aktual += jumlah;
    simpanData(data);
    render();
    tampilkanPesan('trx-pesan', `Transaksi ${formatRupiah(jumlah)} (${kategori}) tersimpan dan total kategori diperbarui.`);
    return;
  }

  if (form.id === 'form-darurat') {
    const jumlah = angkaForm(form, 'jumlah');
    if (!jumlah) return;
    data.darurat.terkumpul += jumlah;
    simpanData(data);
    render();
    tampilkanPesan('darurat-pesan', `Dana darurat bertambah ${formatRupiah(jumlah)} — kini ${formatRupiah(data.darurat.terkumpul)} dari target ${formatRupiah(data.darurat.target)}.`);
    return;
  }

  if (form.id === 'form-tujuan') {
    const fd = new FormData(form);
    const nama = String(fd.get('nama') || '').trim();
    const target = angkaForm(form, 'target');
    const tenggat = String(fd.get('tenggat') || '').trim();
    if (!nama || !target) return;
    data.tabungan.push({
      id: 'tujuan-' + Date.now(), nama, target, terkumpul: 0, tenggat: tenggat || '—', warna: 'biru',
    });
    simpanData(data);
    render();
    tampilkanPesan('tujuan-pesan', `Tujuan baru “${nama}” ditambahkan dengan target ${formatRupiah(target)}.`);
    return;
  }

  if (form.classList.contains('form-tabungan')) {
    const jumlah = angkaForm(form, 'jumlah');
    const tujuan = data.tabungan.find((t) => t.id === form.dataset.tujuan);
    if (!jumlah || !tujuan) return;
    tujuan.terkumpul += jumlah;
    simpanData(data);
    render();
    const kartu = app.querySelector(`[data-tujuan="${tujuan.id}"]`);
    if (kartu) {
      const pesan = document.createElement('p');
      pesan.className = 'notice';
      pesan.innerHTML = `<strong>${formatRupiah(jumlah)} ditambahkan ke “${tujuan.nama}” — kini ${formatRupiah(tujuan.terkumpul)} dari ${formatRupiah(tujuan.target)}.</strong>`;
      kartu.closest('.card').appendChild(pesan);
    }
  }
});

app.addEventListener('click', (ev) => {
  const tombol = ev.target.closest('[data-action="reset"]');
  if (!tombol) return;
  if (!window.confirm('Kembalikan semua data ke contoh awal keluarga Prasetyo? Perubahan Anda akan hilang.')) return;
  data = resetContoh();
  render();
});

window.addEventListener('hashchange', render);
render();
