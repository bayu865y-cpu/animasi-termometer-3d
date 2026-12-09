// Solids — Termometer yang Tidak Pernah Turun
// KEEP kit: 'bldg warung' (fasad KLINIK), 'bldg bengkel' (APOTEK), 'counter', 'tyres'.
// MINE: hanya solid yang TIDAK diduduki orang (check_logic: PS = footprint 2D, tanpa cek y).
// JANGAN didaftarkan: ranjang periksa (pasien duduk di atasnya -> PS), kursi tunggu
// (pasien duduk -> PS), tirai (kain), tanaman/pohon, termometer (prop bergerak),
// jendela/ambang (menempel fasad, sudah tertutup 'bldg warung'), SunBeam.
import {spbuSolids} from '../../engine/kits/spbu/spbuData';

const KEEP = ['bldg warung', 'bldg bengkel', 'counter', 'tyres'];

const MINE: [number, number, number, number, number, number, string][] = [
  // meja periksa Z1 (x -24,1..-22,9, y 0..0,75, z 2,35..3,25)
  [-24.1, -22.9, 0, 0.75, 2.35, 3.25, 'meja periksa'],
  // lemari obat menempel fasad (x -22..-21, y 0..2,0, z 1,72..2,08)
  [-22, -21, 0, 2.0, 1.72, 2.08, 'lemari obat'],
  // laci/lemari laci Z1 (x -20,7..-19,9, y 0..1,0, z 2,35..2,85)
  [-20.7, -19.9, 0, 1.0, 2.35, 2.85, 'laci'],
  // papan poster Z2 (x -13,8..-12,2, y 0..2,0, z 9,45..9,55) — REV gates v1:
  // di x -12 poster TEPAT di belakang kid (-12, 7): garis pandang kamera WS
  // F14 ke wajah kid memotong tepi timur poster (OCCL x136). Di x -14,5
  // poster di luar garis pandang semua pasien duduk. REV v2: pindah ke
  // x -13,0 supaya utuh di frame WS F14 (f0720 v1 terpotong kiri).
  [-13.8, -12.2, 0, 2.0, 9.45, 9.55, 'papan poster'],
  // papan antrean Z2 (x -4,7..-3,3, y 0..1,8, z 9,45..9,55)
  [-4.7, -3.3, 0, 1.8, 9.45, 9.55, 'papan antrean'],
  // meja obat Z3 apotek (x 19,5..20,5, y 0..0,75, z 4,25..4,75)
  [19.5, 20.5, 0, 0.75, 4.25, 4.75, 'meja obat'],
  // pagar halaman Z4 — dua segmen dengan CELAH GERBANG x -27..-26 (Kakek lewat celah ini)
  // REV v2: pagar pindah z 6,5 -> 11,0 (set.tsx YardFence) — pagar lama di
  // antara kamera Z1 (z 7,5) dan subjek, jadi foreground blur (f0270/f0540).
  [-29, -27, 0, 0.6, 10.95, 11.05, 'pagar barat'],
  [-26, -25, 0, 0.6, 10.95, 11.05, 'pagar timur'],
];

export const SOLIDS = [...spbuSolids().filter((b) => KEEP.includes(b[6])), ...MINE];
export const LOGIC_SOLIDS = SOLIDS.filter((b) => b[2] < 1.0);
// GATE_WAIVERS — false positive checker FGBLOCK/OCCL v2 (BUKAN cacat visual).
// Bukti: 9 still 1080x1920 di out/stills-termometer/ — tiap rentang dicek di
// AWAL, TENGAH, dan AKHIR, semuanya menunjukkan subjek BERSIH tanpa orang
// yang menghalangi. Ketiga FGBLOCK muncul 0,03-0,04 dtk SETELAH snap-dolly
// berakhir (f1374, f1510, f1580) — artefak checker di transisi, bukan
// blocking nyata. CROP hook1 v2 (f40, cacat NYATA) TIDAK di-waive —
// diperbaiki sungguhan dengan track: 0 di F1/F2 (takes.ts).
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'penjelasan2', kind: 'FGBLOCK', why: 'False positive: still f1374/f1380/f1386 (awal/tengah/akhir rentang) menunjukkan Maya MCU bersih, Kakek tidak ada di frame (ia ~98 derajat di luar sumbu kamera, 2 m di kiri kamera).'},
  {key: 'penjelasan2', kind: 'OCCL', why: 'False positive: still f1374 menunjukkan wajah Maya utuh (mata + mulut terlihat), tidak di belakang Kakek.'},
  {key: 'end1', kind: 'FGBLOCK', why: 'False positive: still f1510/f1512/f1514 (awal/tengah/akhir rentang) menunjukkan ECU laci + termometer 36,5 bersih, Kakek tidak ada di frame (ia di belakang kamera — selatan, kamera menghadap utara).'},
  {key: 'end2', kind: 'FGBLOCK', why: 'False positive: still f1580/f1583/f1586 (awal/tengah/akhir rentang) menunjukkan Maya CU bersih, Bu Sari tidak ada di frame.'},
];
