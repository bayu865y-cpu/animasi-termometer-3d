// Continuous camera takes for "Termometer yang Tidak Pernah Turun" (9 Des 2026)
// Aturan tonton ulang (TONTON_ULANG.md + WORKFLOW_GABUNGAN §3.2/§3.3/§3.6):
//   - 1 DUNIA (klinik desa) + 4 ZONA + perubahan waktu (pagi golden ->
//     siang day -> kilas balik golden pagi -> siang day -> besok pagi
//     indoor teduh).
//   - GAYA A long-take travelling: 1 beat = 2-4 framing; total 28 framing,
//     rata-rata ~1,98 dtk/framing; move dolly/arc durasi panjang (0,8-2,0
//     dtk); TANPA whip. Engine TIDAK PUNYA dissolve — jangan tulis dissolve.
//   - Rotasi skala: 7 dari 7 ukuran dipakai (ECU 6, CU 8, MCU 7, MS 1,
//     FS 1, WS 4, EWS 1).
//   - 2 framing berurutan harus beda minimal 1 dari skala/sudut/gerak;
//     boleh mirip bila subjek/detail berubah, maksimal 2 berturut-turut.
//   - Kosakata move engine: 'arc' | 'pullpush' | 'pan' | 'dolly' | 'whip';
//     push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan move.
//   - Caption 1-2 kata (engine sudah benar); kuning BELUM ADA di engine 3D.
//   - Push-in (push >= 1,05): 11/28 framing (39%, maks 50%). Move eksplisit:
//     dolly x13, arc x6 = 19; 9 kunci pertama tiap take tanpa move.
//     'crane' di F26 FS end adalah PARAMETER (crane 2), bukan move.
//   - ATURAN smooth/track (ditemukan di Pesulap saat gates FAIL 354):
//     camAt merata-rata posisi kamera ±5 frame — di cut ke subjek JAUH
//     (zona lain) kamera hasil blend menunjuk ke ruang kosong dan subjek
//     ter-CROP. Jadi SETIAP key di ujung cut jauh memakai smooth: 0
//     (tanpa blend antar key), dan key SUMBER juga track: 2 (jendela
//     smoothing anchor ±2/30 dtk supaya tidak menyeberangi cut).
//     Berlaku untuk F2/F3, F6/F7, F8/F9, F11/F12, F14/F15, F16/F17,
//     F18/F19, F20/F21, F23/F24, F26/F27.
//   - EWS hanya untuk subjek TUNGGAL/rapat (pola Pesulap: EWS selidik =
//     1 orang, fov 22). Grup LEBAR di EWS fov 22 mendorong kamera
//     melewati far plane 80 m sehingga wajah ter-CROP. Establishing grup
//     = WS fov 55, dan grup dirapatkan. EWS di sini: F20 Maya sendiri,
//     fov 50 (bukan 22 — aman dari far plane).
//   - Termometer adalah PROP (bukan karakter): rect per posisi —
//     termometerJendela (berdiri di ambang, hook/selidik/temu/penjelasan),
//     termometerMeja (berdiri di meja, tokoh/korban1/korban2/bukti),
//     termometerDua (dua termometer rebah, bukti F16 top-down),
//     termometerLaci (di laci + label, end F27). Posisi stage HARUS sama
//     dengan rect itu pada key yang memakainya.
//     REV Poin 36: termometer dibuat "chunky" (strip skala 0,2 m lebar,
//     tinggi total 0,55 m) supaya di ECU strip = ~59% lebar frame —
//     termometer asli yang tinggi-kurus (0,75 m x 0,14 m) TIDAK BISA
//     utuh + >=40% lebar dalam frame 9:16 (frame 0,35 m lebar hanya
//     0,62 m tinggi < 0,75 m). Rect ECU 0,35 x 0,6 m (strip 0,2/0,3375
//     = 59% lebar frame saat tinggi memenuhi frame).
//   - Over-shoulder F8 (pola Lonceng F17): subjek Pak RT, pengamat Maya
//     1,48 m darinya di az 55, kamera az 62 fov 22 (TELE) — 7° off-axis,
//     kepala pengamat di tepi frame. EDGE warning di sini EXPECTED,
//     seperti di Keranjang v2/Kopi/Pesulap/Kapur/Lonceng — jangan
//     "memperbaiki" sampai efek over-shoulder-nya hilang. Verifikasi
//     dengan still.
//   - Over-shoulder F18 (pola yang sama, subjek PROP): termometer
//     jendela, pengamat Kakek 1,49 m darinya di az 75, kamera az 68
//     fov 22 — kusen jendela membingkai termometer (Poin 22 framing
//     berlapis).
//   - Framing kunci (over-shoulder, ECU reveal) minimal ~1,2 dtk;
//     ECU insert WAJIB hold >= 0,3 dtk, ideal >= 0,5 dtk (pelajaran
//     Kapur: ECU hold 0,09 dtk jadi flash, prop keluar frame).
//     Hold ECU di sini: F3 0,8 dtk, F9 0,6 dtk, F12 1,0 dtk, F16 0,9 dtk,
//     F22 2,1 dtk, F27 0,9 dtk.
//   - Setiap key set arc: 0 (pola Keranjang v2 — ARC_DRIFT ±5° berbahaya
//     di dekat fasad dan meja periksa).
//   - Hook F2/F3 adalah tur cepat klinik (WS klinik -> WS apotek ->
//     ECU termometer): DUA HARD CUT lintas-set (dolly 0,15 dtk), BUKAN
//     dolly panjang. REV v2: dolly 0,6/0,8 dtk lintas-set ~46 m membuat
//     kamera terbang melewati dinding/tirai — frame kosong f0090 (3,0 dtk:
//     tirai close-up, tanpa subjek) dan f1350. Prinsip gaya A di sini:
//     travelling LAMBAT hanya di dalam satu zona/subjek (F18 1,0 dtk,
//     F22 2,0 dtk push-in, F16 tilt-down); pindah zona/subjek = SNAP CUT
//     (dolly 0,15-0,5 dtk), seperti pola Kapur v4 "frame kosong jadi snap
//     cut". Arc antar-subjek jauh juga diganti snap (F10/F13/F19/F25/F28):
//     arc menyapu ruang kosong (f0630: tanaman + tirai saja).
//     Hold F2 1,2 dtk, F3 1,6 dtk — cukup untuk membaca zona/prop
//     (WS/ECU membaca instan).
//
// DAFTAR FRAMING per beat (zona | skala | az/el | gerak):
//   hook       Z4+Z1+Z3 WS klinik az 0 el 16 fov 55 hold
//                        -> WS apotek az -20 el 6 fov 55 dolly 0,15 (hard cut)
//                        -> ECU termometerJendela az 0 el 5 dolly 0,15 (hard cut)
//                        -> MCU Maya az 15 el 4 dolly 0,5
//   tokoh      Z1        MCU Maya az 20 el 4 hold
//                        -> MS Maya+Pak RT az -20 el 4 dolly 1,5
//                        -> CU termometerMeja az 0 el 5 dolly 1,0
//   korban1    Z1        MCU over-shoulder Pak RT az 62 el 4 fov 22 hold
//                        -> ECU termometerMeja az 0 el 5 dolly 1,0
//                        -> CU Pak RT az 15 el 4 arc
//   korban2    Z1        MCU Bu Sari+Maya az -20 el 4 hold
//                        -> ECU termometerMeja az 0 el 5 dolly 1,0
//                        -> CU Bu Sari az 15 el 4 arc
//   bukti      Z2->Z1   WS ruang tunggu az 0 el 8 fov 55 hold
//                        -> CU Dodi az 15 el 4 dolly 1,0
//                        -> ECU top-down termometerDua az 0 el 75 dolly 1,0
//   selidik    Z4        WS Kakek+Maya az 0 el 12 fov 55 hold
//                        -> MCU over-shoulder termometer az 68 el 4 fov 22 dolly 1,0
//                        -> CU Kakek az 20 el 4 dolly 0,3 (snap)
//   temu       Z4        EWS Maya az 0 el 12 fov 50 hold (spektakel Poin 23)
//                        -> CU low-angle termometer az 30 el -4 arc (sudut ekstrem Poin 24)
//                        -> ECU termometerJendela az 0 el 5 dolly 2,0 (air raksa merayap)
//   penjelasan Z1        MCU Maya az 25 el 4 hold
//                        -> CU termometerJendela az 20 el 10 dolly 1,5
//                        -> MCU Maya az -15 el 4 arc
//   end        Z1        FS grup az -10 el 5 fov 56 crane 2
//                        -> ECU termometerLaci az 0 el 10 dolly 0,5 (snap)
//                        -> CU Maya az 15 el 4 dolly 0,5 (penutup)
// Zona: Z1 ruang periksa, Z2 ruang tunggu, Z3 meja obat/apotek, Z4 jendela+halaman.
// Pindah zona: Z1->Z3 (hook F2), Z3->Z4 (hook F3), Z1->Z2 (bukti),
// Z2->Z1 (bukti F15), Z1->Z4 (selidik) = 5x.
// Waktu: pagi golden (hook-korban2) -> siang day (bukti, selidik) ->
// kilas balik golden (temu) -> siang day (penjelasan) -> indoor teduh (end).
//
// Wajib ada (TONTON_ULANG §5): wide/establishing ✓ (WS hook/bukti/selidik,
// FS end, EWS temu), low angle ✓ (temu F21 el -4), high angle/crane ✓
// (crane 2 end, el 5-14 hook/selidik/penjelasan), over-shoulder ✓
// (korban1 F8, selidik F18), ECU insert prop ✓ (F3, F9, F12, F16, F22,
// F27 — ecu: true).
//
// ECU pada prop memakai rect GROUP — framing ketat yang benar; opsi
// ecu: true membebaskan checker head-box. Rect ECU HARUS mencakup prop
// UTUH + konteks (pola Kopi: rect tepat sebesar prop membuat kamera
// terlalu dekat dan prop jadi dinding blur).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // Termometer klinik berdiri di ambang jendela (-27,5, 1,15, 1,85) —
  // UKURAN ASLI model chunky: strip skala 0,24 m lebar, tinggi total
  // 0,55 m (bola r 0,06 + tabung 0,45). Rect 0,35 x 0,6 m: strip =
  // ~46% lebar frame ECU. Pusat y = 1,15 + 0,28 = 1,43.
  termometerJendela: [[-27.5, 1.43, 1.85], [0.35, 0.6, 0.15]],
  // Termometer klinik berdiri di meja periksa (-23,5, 0,75, 2,8) —
  // pusat y = 0,75 + 0,28 = 1,03.
  termometerMeja: [[-23.5, 1.03, 2.8], [0.35, 0.6, 0.15]],
  // Dua termometer rebah berdampingan di meja (bukti F16, top-down) —
  // masing-masing 0,55 m panjang (sejajar sumbu z, bola di z 3,0,
  // ujung ke utara z 2,45 — tetap di atas meja z 2,35..3,25) + 0,2 m
  // lebar; rect 0,9 x 0,8 m mencakup keduanya + meja di sekelilingnya.
  termometerDua: [[-23.5, 0.85, 2.75], [0.9, 0.15, 0.8]],
  // Termometer di laci + label "JANGAN DIJEMUR" (end F27) — termometer
  // berdiri di laci (alas y 0,6, puncak 1,15), label di muka laci
  // (y 0,35..0,55). Rect gabungan y 0,35..1,15 (pusat 0,75, tinggi
  // 0,8), lebar 0,35 (strip 0,24 m = ~46% lebar frame ECU).
  termometerLaci: [[-20.3, 0.75, 2.95], [0.35, 0.8, 0.3]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Z4+Z1+Z3 (pagi, golden): WS klinik sebagai establishing (Maya + Pak RT + Bu Sari di halaman, fasad KLINIK, pagar + tanaman di foreground), WS apotek travelling (Bu Sari di counter APOTEK — Z3 dikenalkan di hook lewat tur cepat), ECU termometer jendela 39° saat "tiga puluh sembilan" (motif hero, Poin 20), MCU Maya bingung saat "bahkan untuk orang yang sehat"',
    keys: [
      K(R.hook, ['nurse', 'oldman', 'youngwoman'], 'WS', 0, 16, 55, {push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('hook', 'termometer'), 'youngwoman', 'WS', -20, 6, 55, {move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('hook', 'tiga'), 'prop:termometerJendela', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'bahkan'), 'nurse', 'MCU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.05, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'tokoh',
    why: 'Z1 RUANG PERIKSA (pagi, golden): MCU Maya "Suster Maya sudah tiga tahun", MS Maya + Pak RT di ranjang saat "memeriksa pasien" (talk pose BOLEH di MS — Poin 33), CU termometer meja 39° saat "angkanya tidak pernah turun" (Maya sudah mundur ke (-22, 4,6) supaya tidak menghalangi ECU)',
    keys: [
      K(R.tokoh, 'nurse', 'MCU', 20, 4, 40, {push: 1.03, arc: 0, smooth: 0}),
      K(T('tokoh', 'memeriksa'), ['nurse', 'oldman'], 'MS', -20, 4, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('tokoh', 'angkanya'), 'prop:termometerMeja', 'CU', 0, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'korban1',
    why: 'Z1 (pagi, golden): MCU OVER-SHOULDER Maya -> Pak RT di ranjang (pola Lonceng F17: pengamat az 47, kamera az 62 fov 22, 15° selisih azimut di sekitar subjek (~7° dari kamera — REV gates v1: 7° hanya ~2° dari kamera, Maya menutupi subjek 66%) — EDGE expected), ECU termometer meja 39° saat "tiga" (reprise 1, Poin 21), CU Pak RT kaget + keringat dingin saat "langsung panik"',
    keys: [
      K(R.korban1, 'oldman', 'MCU', 62, 4, 22, {push: 1.05, arc: 0, smooth: 0}),
      K(T('korban1', 'tiga'), 'prop:termometerMeja', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.6, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('korban1', 'langsung'), 'oldman', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'korban2',
    why: 'Z1 (pagi, golden): MCU Bu Sari + Maya di ranjang, ECU termometer meja 39° saat "tiga" (reprise 2 — yang berubah hanya pembacanya, Poin 21), CU Bu Sari tertawa lalu khawatir (ekspresi berubah tepat pada "khawatir.")',
    keys: [
      K(R.korban2, ['youngwoman', 'nurse'], 'MCU', -20, 4, 40, {push: 1.03, arc: 0, smooth: 0}),
      K(T('korban2', 'tiga'), 'prop:termometerMeja', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.6, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('korban2', 'tertawa,'), 'youngwoman', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'bukti',
    why: 'Z2 -> Z1 (siang, day): WS ruang tunggu travelling — Dodi berjalan membawa termometernya (2,9 m / 2,0 dtk) di antara 4 pasien duduk (Poin 27: tiap wajah/kostum beda, jangan clone); CU Dodi bangga memegang termometernya di dada saat "Termometer Dodi" (termometer diangkat ke y 1,1 supaya masuk frame CU); ECU TOP-DOWN dua termometer rebah saat "tiga puluh enam setengah" (sudut ekstrem Poin 24 — 39° vs 36,5° berdampingan, yang berubah hanya angkanya)',
    keys: [
      K(R.bukti, ['youngman', 'kid', 'shopper2'], 'WS', 0, 12, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('bukti', 'Termometer', 2), 'youngman', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('bukti', 'tiga'), 'prop:termometerDua', 'ECU', 0, 75, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 1.0, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'selidik',
    why: 'Z4 (siang, day): WS Kakek berjalan dari gerbang halaman ke jendela (4,3 m / 3,2 dtk, lewat celah gerbang pagar x -27..-26 — kamera travelling mengikutinya ke utara) + Maya mengawasi dari meja (grup WS supaya papan KLINIK + jendela utuh di frame — REV v2: WS subjek tunggal memotong papan jadi "K", f0900 v1); MCU OVER-SHOULDER Kakek -> termometer jendela saat "tergantung" (pola Lonceng F17: pengamat az 75, kamera az 68 fov 22; kusen jendela membingkai termometer — Poin 22); CU Kakek menoleh ke kamera saat "tepat di bawah sinar matahari" (gaze cam)',
    keys: [
      K(R.selidik, ['kakek', 'nurse'], 'WS', 0, 12, 55, {push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('selidik', 'tergantung'), 'prop:termometerJendela', 'MCU', 68, 4, 22, {move: 'dolly', lead: 0.2, dur: 1.0, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('selidik', 'bawah'), 'kakek', 'CU', 20, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'temu',
    why: 'KILAS BALIK pagi (golden): EWS spektakel Maya kecil di bawah jendela besar + sinar matahari penuh (Poin 23 — manusia <15% tinggi frame vs dunia); CU LOW-ANGLE termometer saat "kaca" (el -4 — sudut ekstrem video ini, Poin 24; sinar menyorot kaca); ECU termometer dolly lambat 2,0 dtk saat "tiga puluh enam, tiga puluh tujuh, tiga puluh sembilan" — air raksa merayap 36 -> 39 mengikuti kata yang dibacakan (hold 2,1 dtk, cukup membaca angka)',
    keys: [
      K(R.temu, 'nurse', 'EWS', 0, 14, 50, {push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'kaca'), 'prop:termometerJendela', 'CU', 30, -4, 40, {move: 'arc', lead: 0.25, dur: 1.2, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'tiga'), 'prop:termometerJendela', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 2.0, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'Z1 (siang, day): MCU Maya menjelaskan "Bukan pasiennya yang demam" (az 25 — latar fasad + lemari obat), CU termometer jendela saat "Termometernya yang dijemur" (el 10, sinar sudah meredup sunK 0,5), MCU Maya bangga dari sisi lain saat "matahari setiap pagi" (az -15 — rotasi sudut, bukan framing mirip)',
    keys: [
      K(R.penjelasan, 'nurse', 'MCU', 25, 4, 40, {push: 1.05, arc: 0, smooth: 0}),
      K(T('penjelasan', 'Termometernya'), 'prop:termometerJendela', 'CU', 20, 10, 40, {move: 'dolly', lead: 0.2, dur: 0.4, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('penjelasan', 'matahari'), 'nurse', 'MCU', -15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0}),
    ],
  },
  {
    name: 'end',
    why: 'Z1 (besok pagi teduh, indoor): FS crane-up grup 6 orang menghadap kamera (fov 56, push 0,85 — kamera mundur supaya papan "KLINIK" UTUH di atas kepala + laci terlihat di tepi kanan; crane 2 mengangkat kamera, menyingkap fasad); ECU laci + termometer 36,5 + label "JANGAN DIJEMUR" saat "Tiga puluh enam setengah" (Poin 28 papan bukti — label adalah punchline visual); CU Maya tersenyum ke kamera saat "dan Suster Maya menempel label" (dolly 0,5 penutup)',
    keys: [
      K(R.end, ['nurse', 'oldman', 'youngwoman', 'youngman', 'kakek', 'kid'], 'FS', -10, 5, 56, {crane: 2, push: 0.85, arc: 0, smooth: 0}),
      K(T('end', 'Tiga'), 'prop:termometerLaci', 'ECU', 0, 10, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('end', 'dan'), 'nurse', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.06, arc: 0, smooth: 0}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('temu', 'sembilan.'), a: 0.012, z: 0.012}, // air raksa mencapai 39° (temu)
  {t: T('end', 'Tiga'), a: 0.01, z: 0.01}, // termometer 36,5° terungkap di laci teduh (end)
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
