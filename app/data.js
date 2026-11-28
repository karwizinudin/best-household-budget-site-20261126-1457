// Saku Keluarga — data.js
// Data contoh keluarga Prasetyo + penyimpanan lokal (localStorage).
// Semua angka dalam Rupiah. Tidak ada permintaan jaringan: data hanya
// dibaca dari dan ditulis ke peramban pengguna sendiri.

export const STORE_KEY = 'saku-keluarga-v1';

export const WARNA_KATEGORI = {
  'Belanja Harian': '#1d7a4f',
  'Makan & Jajan': '#e07b39',
  'Transport': '#2f6fb3',
  'Listrik & Air': '#b98a1d',
  'Sekolah Anak': '#6b5aa8',
  'Kesehatan': '#3a9d8f',
  'Hiburan': '#c65d7b',
  'Lainnya': '#8a94a0',
};

export function contohData() {
  return {
    keluarga: 'Keluarga Prasetyo',
    bulan: 'November 2026',
    pemasukan: [
      { sumber: 'Gaji Ayah (Budi)', jumlah: 8500000 },
      { sumber: 'Gaji Ibu (Sari)', jumlah: 4200000 },
      { sumber: 'Jualan kue akhir pekan', jumlah: 750000 },
    ],
    anggota: [
      {
        id: 'budi', nama: 'Budi Prasetyo', peran: 'Ayah', inisial: 'B',
        kelasAvatar: 'ayah', sakuMingguan: 350000,
        sakuDipakai: 212000, celengan: 480000,
        catatan: 'Bensin, makan siang kantor, dan kopi.',
      },
      {
        id: 'sari', nama: 'Sari Prasetyo', peran: 'Ibu', inisial: 'S',
        kelasAvatar: 'ibu', sakuMingguan: 300000,
        sakuDipakai: 176500, celengan: 620000,
        catatan: 'Ongkos, jajan, dan kebutuhan pribadi.',
      },
      {
        id: 'dimas', nama: 'Dimas Prasetyo', peran: 'Anak · 12 tahun · kelas 6 SD', inisial: 'D',
        kelasAvatar: 'anak', sakuMingguan: 100000,
        sakuDipakai: 64000, celengan: 235000,
        catatan: 'Jajan sekolah Rp15.000/hari, sisanya ditabung.',
      },
      {
        id: 'nayla', nama: 'Nayla Prasetyo', peran: 'Anak · 8 tahun · kelas 2 SD', inisial: 'N',
        kelasAvatar: 'anak2', sakuMingguan: 60000,
        sakuDipakai: 38500, celengan: 142000,
        catatan: 'Jajan sekolah Rp10.000/hari, sisanya ditabung.',
      },
    ],
    anggaran: [
      { kategori: 'Belanja Harian', target: 3000000, aktual: 2412500 },
      { kategori: 'Makan & Jajan', target: 1800000, aktual: 1634000 },
      { kategori: 'Transport', target: 1200000, aktual: 987000 },
      { kategori: 'Listrik & Air', target: 650000, aktual: 612000 },
      { kategori: 'Sekolah Anak', target: 1500000, aktual: 1500000 },
      { kategori: 'Kesehatan', target: 500000, aktual: 320000 },
      { kategori: 'Hiburan', target: 600000, aktual: 745000 },
      { kategori: 'Lainnya', target: 400000, aktual: 285000 },
    ],
    transaksi: [
      { tanggal: '2026-11-27', keterangan: 'Belanja mingguan di pasar', kategori: 'Belanja Harian', anggota: 'Sari', jumlah: 312000 },
      { tanggal: '2026-11-27', keterangan: 'Bensin motor', kategori: 'Transport', anggota: 'Budi', jumlah: 50000 },
      { tanggal: '2026-11-26', keterangan: 'Makan malam keluarga di luar', kategori: 'Makan & Jajan', anggota: 'Budi', jumlah: 186000 },
      { tanggal: '2026-11-26', keterangan: 'Jajan sekolah Dimas (3 hari)', kategori: 'Makan & Jajan', anggota: 'Dimas', jumlah: 45000 },
      { tanggal: '2026-11-25', keterangan: 'Token listrik 100 kWh', kategori: 'Listrik & Air', anggota: 'Sari', jumlah: 154000 },
      { tanggal: '2026-11-25', keterangan: 'Buku latihan & alat tulis Nayla', kategori: 'Sekolah Anak', anggota: 'Nayla', jumlah: 87500 },
      { tanggal: '2026-11-24', keterangan: 'Langganan streaming keluarga', kategori: 'Hiburan', anggota: 'Budi', jumlah: 149000 },
      { tanggal: '2026-11-23', keterangan: 'Sayur & lauk harian', kategori: 'Belanja Harian', anggota: 'Sari', jumlah: 96500 },
      { tanggal: '2026-11-22', keterangan: 'Tiket bioskop keluarga', kategori: 'Hiburan', anggota: 'Dimas', jumlah: 180000 },
      { tanggal: '2026-11-21', keterangan: 'Vitamin & obat flu Nayla', kategori: 'Kesehatan', anggota: 'Sari', jumlah: 68000 },
      { tanggal: '2026-11-20', keterangan: 'SPP & les Dimas', kategori: 'Sekolah Anak', anggota: 'Sari', jumlah: 650000 },
      { tanggal: '2026-11-19', keterangan: 'Isi ulang air galon (4 galon)', kategori: 'Belanja Harian', anggota: 'Budi', jumlah: 88000 },
    ],
    darurat: {
      target: 30000000,
      terkumpul: 18750000,
      iuranBulanan: 1000000,
      catatan: 'Target = 3 bulan pengeluaran pokok keluarga (Rp10 juta/bulan).',
    },
    tabungan: [
      { id: 'liburan', nama: 'Liburan ke Yogyakarta', target: 6000000, terkumpul: 4250000, tenggat: 'Des 2026', warna: 'oranye' },
      { id: 'laptop', nama: 'Laptop untuk Dimas', target: 7500000, terkumpul: 2800000, tenggat: 'Jun 2027', warna: 'biru' },
      { id: 'dapur', nama: 'Renovasi dapur', target: 12000000, terkumpul: 3100000, tenggat: 'Des 2027', warna: 'ungu' },
      { id: 'kurban', nama: 'Tabungan kurban', target: 3500000, terkumpul: 1750000, tenggat: 'Mei 2027', warna: '' },
    ],
  };
}

export function muatData() {
  try {
    const mentah = localStorage.getItem(STORE_KEY);
    if (!mentah) return contohData();
    const data = JSON.parse(mentah);
    if (!data || !Array.isArray(data.anggaran) || !Array.isArray(data.transaksi)) return contohData();
    return data;
  } catch {
    return contohData();
  }
}

export function simpanData(data) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function resetContoh() {
  const data = contohData();
  simpanData(data);
  return data;
}

export function totalPemasukan(data) {
  return data.pemasukan.reduce((a, p) => a + p.jumlah, 0);
}

export function totalPengeluaran(data) {
  return data.anggaran.reduce((a, b) => a + b.aktual, 0);
}

export function persen(nilai, pembagi) {
  if (!pembagi) return 0;
  return Math.round((nilai / pembagi) * 100);
}

export function formatRupiah(nilai) {
  return 'Rp' + Number(nilai || 0).toLocaleString('id-ID');
}

export function formatTanggal(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const namaBulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return `${d} ${namaBulan[m - 1]} ${y}`;
}

export function tanggalHariIni() {
  const t = new Date();
  const mm = String(t.getMonth() + 1).padStart(2, '0');
  const dd = String(t.getDate()).padStart(2, '0');
  return `${t.getFullYear()}-${mm}-${dd}`;
}

export function kelasTag(kategori) {
  if (kategori === 'Makan & Jajan') return 'tag jajan';
  if (kategori === 'Sekolah Anak') return 'tag sekolah';
  if (kategori === 'Listrik & Air') return 'tag tagihan';
  if (kategori === 'Belanja Harian') return 'tag dapur';
  return 'tag';
}
