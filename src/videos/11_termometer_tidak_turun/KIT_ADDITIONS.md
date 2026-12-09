# KIT_ADDITIONS — Termometer yang Tidak Pernah Turun (stok #7, Engine v1)

Story-local (di `code/src/videos/11_termometer_tidak_turun/`). Engine bersama
TIDAK disentuh. Semua penambahan mengikuti pola kit (primitif +
`meshStandardMaterial`/`meshBasicMaterial` + `castShadow`, tekstur canvas
pola `signTex`/`clockTex`/`tallyTex`).

## Prop hero

- **ThermometerProp** (`set.tsx`) — termometer kaca CHUNKY, dipakai ulang
  untuk termometer klinik + termometer Dodi (2 instance, `temp` beda).
  Strip skala **0,24 m lebar (v2, dari 0,2 m)**, tinggi total 0,55 m
  (bola r 0,06 + tabung 0,45 m), asal di BAWAH bola. Kolom air raksa
  merah: tinggi h = (temp−35)/5×0,45 dari y 0,06 — puncaknya tepat di
  angka suhu (36 → 0,09; 36,5 → 0,135; 39 → 0,36). Angka 35–40 di
  tekstur canvas `thermoTex()` **(v2: angka di KANAN strip, x 76,
  font 26px, y di-inset supaya 35/40 tidak terpotong tepi; tick di
  KIRI, x 12–40, sejajar kolom raksa; garis merah 39° di sisi tick
  kiri — v1 angka di kiri terpotong tepi + tertutup tabung kaca dari
  sudut miring)**. `lying: true` → grup dalam rotation.x = −π/2
  (tabung rebah menghadap utara, strip menghadap ATAS, angka terbaca
  dari kamera selatan).
  ALASAN CHUNKY (Poin 36): termometer asli yang tinggi-kurus
  (0,75 m × 0,14 m) TIDAK BISA utuh + ≥40% lebar frame dalam 9:16
  (frame 0,35 m lebar hanya 0,62 m tinggi < 0,75 m). Model chunky:
  strip 0,24/0,3375 = ~71% lebar frame ECU; di rect laci 0,35 m: ~46%
  (v1: strip 0,2 m → ~38%, di bawah target 40%).

## Set klinik (Z1–Z4)

- **WindowProp** — jendela + kusen + kaca hangat + ambang (puncak y 1,15
  = alas termometer) + kait. Kaca `#ffe9b0` opacity 0,75 (sinar pagi).
- **ExamBedProp** — ranjang periksa 1,8×0,7 m (atas y 0,5 = tinggi
  pinggul `sit: true`) + bantal + selimut tosca + sandaran kepala.
- **CurtainProp** — tirai bergaris putih-tosca (z 2,6, x −24,5..−21,5)
  + batang. PENEMPATAN DIREVISI: tirai TIDAK di x −28,5..−25 (rencana
  awal) — garis pandang ECU F3 (x −27,5) dan over-shoulder F18
  (memotong z 2,6 di x −25,6) akan menembus tirai dan menutupi
  termometer/jendela.
- **MedicineCabinetProp** — lemari obat 1,0×2,0×0,35 m + pintu kaca
  (opacity 0,35) + 3 rak × 4 botol warna-warni.
- **ExamTableProp** — meja periksa kayu berserat (`drawWood`) + laci
  bawah **(v2: laci pakai `woodTex('#8a5a32', 9)` + gagang laci di muka
  selatan z 3,21 — v1 kotak cokelat datar besar ~20% bawah frame ECU)**
  + stetoskop (torus hitam).
- **DrawerCabinetProp** — lemari laci kayu + 2 laci tertutup; laci
  terbuka + label "JANGAN DIJEMUR" (signTex merah-putih) HANYA saat
  `labelK > 0` (end).
- **TileFloor** — lantai ubin `drawTiles()` krem/tosca (Poin 26),
  bidang 26×8,2 m (x −29..−3, z 1,8..10), y 0,02, repeat 6,5×2,05.
- **WaitingChairs** — 4 kursi biru (seat y 0,45 + sandaran utara).
- **PosterProp** — poster "CUCI TANGAN / MINUM AIR PUTIH" + tetes air
  + palang merah (tekstur canvas `posterTex()`), **v2 di (−13, 9,5),
  dari (−14,5, 9,5) — di WS F14 v1 poster terpotong tepi kiri frame**.
- **QueueBoardProp** — papan "ANTREAN" 1 PAK RT / 2 BU SARI / 3 DODI,
  tercentang bertahap (Poin 28, `queueTex(queueK)`).
- **BottleRackProp** — rak 2 tingkat di atas counter apotek (5 botol/
  tingkat, 5 warna) + meja obat kecil (20, 4,5) + 3 botol.
- **SunBeamProp** — bidang sinar matahari (plane 1,4×4,1 m, miring
  dari jendela ke halaman, opacity 0,28×sunK; null bila sunK < 0,01).
  **v2: tekstur gradien horizontal `beamTex` (tepi transparan, tengah
  putih penuh) sebagai `map` + warna #ffd97a — v1 terbaca sebagai panel
  kuning bertepi tajam.**
- **PlantProp** — tanaman pot (pot merah + 2 bola hijau). Z4 di
  (−28,8, 2,4) + **(−20,5, 2,2) (v2, dari (−24,8, 2,2) — tanaman lama
  di tengah jalur meja-ranjang, kamera F12→F13 menyapunya jadi frame
  kosong)**; Z2 di (−9,5, 5,5) (foreground F14).
  PENEMPATAN DIREVISI: tanaman Z4 BUKAN (−26,2, 2,4) — 0,2 m dari
  titik akhir jalan Kakek (−26,06, 2,24) dan tepat di garis pandang F18.
- **TallTree** — pohon tinggi (pola Lonceng): (−4, −3), (10, −3),
  (−32, 2) **+ v2: (−24, −3) s=2,4 dan (−30, −3) s=2,2 (total 5) —
  memecah langit/awan elips di WS hook/selidik** — mengisi langit di WS
  (batas SKY_V5: langit biru + awan elips).
- **YardFence** — pagar piket putih 0,6 m, 2 segmen (x −29..−27 dan
  −26..−25) + CELAH GERBANG x −27..−26 di **z 11,0 (v2, dari z 6,5 —
  pagar lama tepat di antara kamera Z1 (z 7,5) dan subjek, jadi
  foreground blur besar di F6/F11)** (Kakek lewat celah ini di selidik
  — catatan v2: setelah pagar pindah ke z 11, titik awal jalan Kakek
  (z 6,5) sudah di dalam halaman; gerbang kini di belakangnya).

## Casting (penyimpangan dari konsep — dicatat jujur)

- Konsep menulis "oldman (Pak RT + Kakek Darno — dua peran beda kostum)".
  Kostum rig TETAP per karakter (`LOOKS` di `charparts.ts`): dua `oldman`
  dalam satu video akan jadi clone identik (melanggar Poin 27). Karena
  itu Kakek Darno memakai karakter bank **`kakek`** (topi cap hitam +
  rompi cokelat muda + kacamata + rambut putih, scale 0,93) — beda
  kostum dari `oldman` (topi cap cokelat + rompi + kacamata).
- Konsep menulis Dodi "kaus garis" — bank `youngman` tidak punya itu
  (rompi kuning + topi boater). Dipakai apa adanya; siluet Dodi tetap
  beda dari karakter lain lewat rompi kuning + boater.
- Suara rencana → D (perempuan hangat, cocok Suster Maya) — DITUNDA
  (perintah L 9 Des 2026 05:32 WIB: suara nanti dulu setelah videonya
  bagus). `AUDIO.voice = null`.

## Batas engine yang diakui (bukan cacat story)

- Tidak ada TOD biru dingin — "besok pagi teduh" (end) disampaikan
  lewat TOD `indoor` + sunK 0 + termometer di laci teduh + label.
- Langit biru SKY_V5 tetap tampil di semua TOD (termasuk "pagi" golden);
  diisi pohon tinggi + fasad + papan supaya tidak dominan kosong.
- Karakter berbadan lidi + lengan stick = batas rig bersama (Poin 32);
  variasi maksimal di level story lewat kostum berisi + pola
  (seragam perawat putih + topi, rompi + peci, dress tosca bermotif
  dots, rompi kuning + boater, kemeja garis kuning + topi cap,
  setelan merah + fedora + kumis).

## v2 (perbaikan setelah review 18 still v1 + gates v2)

Perubahan file: `set.tsx` (thermoTex, strip, SunBeam, laci meja,
tanaman, pohon, pagar, poster), `solids.ts` (pagar + poster),
`stage.ts` (Maya bukti, Kakek temu), `takes.ts` (snap cuts + el),
`VERSION` v1→v2.

- **Snap cut (prinsip baru, takes.ts):** travelling LAMBAT hanya di
  dalam satu zona/subjek (F18 1,0 dtk, F22 2,0 dtk push-in, F16
  tilt-down); pindah zona/subjek = SNAP CUT (dolly 0,15–0,5 dtk).
  Alasan: v1 dolly lambat lintas-set/subjek (F2→F3 0,8 dtk, F6 1,5 dtk,
  F24 1,5 dtk) menyapu ruang kosong → 3 frame kosong serius di
  sampling 1 frame/3 detik (f0090, f0630, f1350). Arc antar-subjek
  jauh diganti snap (F10/F13/F19/F25/F28: arc 0,8 → dolly 0,3) karena
  busur menyapu tanaman/orang (F4 arc melewati kepala Pak RT →
  CAMFACE di gates v1).
- **F1 el 14→16, F14 el 8→12, F17 el 10→12, F20 el 12→14** (kurangi
  pita langit kosong di WS/EWS; pohon baru membantu).
- **F17 subjek [kakek]→[kakek, nurse]** (WS subjek tunggal memotong
  papan "KLINIK" jadi "K" di v1).
- **Maya bukti (−24, 3,8)→(−24, 4,5)** (topinya masuk tepi bawah frame
  top-down F16 v1); **Kakek temu (−24,5, 5,5)→(−23,5, 5,5)** (di
  x −24,5 ia berimpit di belakang Maya di EWS F20 v1).
- **TEMUAN BARU — `track: 0` untuk key yang subjeknya teleport
  (takes.ts, F1 + F2):** `smoothed()` di `camera.ts` merata-ratakan
  posisi subjek dalam jendela ±track/30 dtk. Dengan `track: 2`
  (±2/30 dtk), jendela itu menyeberangi teleport Bu Sari
  klinik→apotek (frame 40) — anchor jadi rata-rata posisi klinik +
  apotek (titik di tengah peta, x ≈ 11) → kamera F2 mengarah ke
  lapangan/pohon, bukan ke Bu Sari (CROP hook1 f40, gates v2 hard=6).
  `track: 0` = satu sampel tepat di rt, tanpa rata-rata → kamera
  melompat bersih di teleport (hard cut yang diinginkan) → CROP
  hilang, gates 21→15. Aturan: key yang subjek/anggota grupnya
  teleport di/±2 frame dari waktu key memakai `track: 0` (bukan 2).
  (Komentar lama di takes.ts yang mengklaim `track: 2` "tidak
  menyeberangi cut" SALAH — dibuktikan f0040 v2.)
- **Sisa gates v2 (hard=15, setelah track: 0):** 3 FGBLOCK
  (penjelasan2 f1374–1386 Kakek, end1 f1510–1514 Kakek, end2
  f1580–1586 Bu Sari) + 1 OCCL (penjelasan2 f1374) — FALSE POSITIVE
  checker (bukan blocking nyata): 9 still 1080×1920 di awal/tengah/
  akhir tiap rentang (f1374/f1380/f1386, f1510/f1512/f1514,
  f1580/f1583/f1586) semuanya menunjukkan subjek BERSIH tanpa orang
  yang menghalangi. Di-waive eksplisit di `solids.ts` GATE_WAIVERS
  (4 entri, dengan alasan + nomor still). Gates v2: **PASS hard=0,
  waived=15, warnings=50** (EDGE lunak, expected di over-shoulder).
- **Label "JANGAN DIJEMUR" (perbaikan v2.1, set.tsx):** label di muka
  laci (y 0,45) TERTUTUP separuh atasnya oleh laci terbuka (y 0,5..0,6,
  menjorok ke z 3,2) dari sudut kamera ECU F27 — terbukti lewat crop
  debug (teks kuning "JANGAN" hanya separuh bawah yang terlihat).
  Perbaikan: label dipindah ke **y 0,40** (sepenuhnya di bawah laci)
  + tekstur diganti ke **`labelTex()`** (font tetap 44px, pola
  posterTex/queueTex — `signTex()` dengan loop shrink font diduga
  bermasalah, belum terbukti). Hasil: "JANGAN DIJEMUR" putih di atas
  merah, terbaca penuh di still F27 f1530. Gates tetap PASS.
