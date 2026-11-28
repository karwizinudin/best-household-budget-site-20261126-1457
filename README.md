# Saku Keluarga — Anggaran Rumah Tangga

[![Saku Keluarga](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/karwizinudin/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/karwizinudin/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga interaktif berbahasa Indonesia untuk keluarga dengan anak — **sepenuhnya luring** (offline): tanpa permintaan jaringan saat berjalan, semua data tersimpan di peramban pengguna sendiri (localStorage).

## Yang bisa dilakukan

- **Beranda** — ringkasan pemasukan, pengeluaran, sisa uang, dan dana darurat bulan ini; grafik donat “ke mana uang pergi” dan batang target vs aktual.
- **Uang Saku** — jatah saku mingguan tiap anggota keluarga, termasuk anak (Dimas 12 tahun, Nayla 8 tahun), lengkap dengan celengan dari sisa saku. Formulir “Catat pengeluaran saku” benar-benar mengurangi sisa saku dan menambah transaksi.
- **Anggaran** — target vs aktual per kategori (Belanja Harian, Makan & Jajan, Transport, Listrik & Air, Sekolah Anak, Kesehatan, Hiburan, Lainnya), dengan penanda kategori yang lewat target.
- **Transaksi** — daftar seluruh pengeluaran; formulir tambah transaksi otomatis memperbarui total kategori di halaman Anggaran.
- **Dana Darurat** — progres menuju target 3 bulan pengeluaran pokok (Rp30 juta), tonggak pencapaian, dan formulir tambah iuran.
- **Tabungan** — tujuan keluarga (liburan, laptop, renovasi dapur, kurban) dengan progres dan tenggat; bisa menambah tujuan baru dan menabung ke tiap tujuan.
- **Tips Hemat** — delapan kebiasaan hemat yang dipakai keluarga contoh.

Data contoh keluarga Prasetyo sudah terisi agar situs bisa langsung dicoba; tombol “Muat ulang contoh” mengembalikan data awal kapan saja.

## Menjalankan

```sh
node serve.ts        # http://localhost:8080
```

Atau buka `app/index.html` lewat server statis apa pun dengan `app/` sebagai root. Tidak ada build step, tidak ada pustaka eksternal.

## Menyerahkan (harness make.fun)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori keluaran dan menulis `dossier.json` dengan `vendor/makefun-frontend.ts` (salinan kit yang tidak diubah).

## Struktur

- `app/index.html` — kerangka halaman + navigasi
- `app/style.css` — gaya asli (hijau daun & krem), responsif desktop dan ponsel
- `app/data.js` — data contoh + penyimpanan lokal + hitung-hitungan
- `app/charts.js` — grafik donat & batang SVG tanpa pustaka
- `app/views.js` — satu fungsi render per halaman
- `app/main.js` — perute hash + pengendali formulir
- `main.ts` — program penyerah (Node 22, pustaka standar)
- `screenshots/` — 4 tangkapan layar asli dari situs ini

## Lisensi

MIT — lihat `LICENSE`.
