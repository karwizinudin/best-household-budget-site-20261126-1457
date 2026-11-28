// Saku Keluarga — main.ts (Node 22, hanya pustaka standar).
// Program penyerah: menyalin app/ dan screenshots/ dari repositori ini ke
// direktori keluaran, lalu menulis /output/dossier.json dengan pustaka
// make.fun yang divendorkan. vendor/makefun-frontend.ts tidak diubah:
// pemeriksa membandingkan dossier.json dengan hasil pustaka yang sama.
//
// Di luar kontainer penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Batas yang sama dengan pemeriksa gerbang: paling banyak 4 tangkapan layar
// @ 256 KiB, app/ paling banyak 993 berkas dan 16 MiB, teks dossier 160 KiB.
const dossier = buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 });
writeFileSync(join(out, 'dossier.json'), dossier);

// Ringkasan singkat untuk log: berapa berkas app/ dan berapa besar dossier.
const hitungBerkas = (dir) => readdirSync(dir, { withFileTypes: true })
  .reduce((n, e) => n + (e.isDirectory() ? hitungBerkas(join(dir, e.name)) : 1), 0);
console.log(`Saku Keluarga: ${hitungBerkas(join(out, 'app'))} berkas app/, dossier.json ${statSync(join(out, 'dossier.json')).size} byte -> ${out}`);
