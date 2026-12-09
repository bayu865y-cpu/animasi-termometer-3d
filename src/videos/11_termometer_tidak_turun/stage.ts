// stage.ts — Termometer yang Tidak Pernah Turun (9 Des 2026)
// 3D Engine v1 · 1 DUNIA (klinik desa, KampungWorld, fasad "KLINIK" +
// bengkel "APOTEK") + 4 ZONA + perubahan waktu (pagi golden -> siang day
// -> kilas balik golden pagi -> siang day -> besok pagi indoor teduh).
// Zona: Z1 ruang periksa (fasad KLINIK, ranjang, tirai, lemari obat, meja
// periksa, laci), Z2 ruang tunggu (4 kursi, poster, papan antrean),
// Z3 meja obat/apotek (bengkel "APOTEK", rak botol), Z4 jendela + halaman
// (jendela + ambang, termometer tergantung, pagar piket + celah gerbang,
// tanaman, pohon tinggi, sinar matahari pagi).
//
// Peta dunia (KampungWorld): fasad warung x -29..-19 (z 1,2..1,7, papan
// "KLINIK" di z 1,73 y 2,45), trotoar z 0..12, jalan z 12..21,2, bengkel
// x 15..29 (muka selatan terbuka, papan "APOTEK" di z 5,52 y 3,0).
//
// Termometer hero (prop berdetail/berangka, Poin 36): posisi per shot —
// jendela (hook, selidik, temu, penjelasan), meja periksa (tokoh, korban1,
// korban2, bukti), rebah di meja (bukti F16, banding dua termometer),
// laci teduh (end). PROPS di takes.ts memakai rect TETAP per posisi
// (termometerJendela / termometerMeja / termometerDua / termometerLaci) —
// posisi stage HARUS sama dengan rect itu pada key yang memakainya.
// Air raksa merayap 36 -> 39 selama ECU temu F22 (Poin 20 motif + Poin 21
// reprise: pengukuran 39° diulang 3x — Pak RT, Bu Sari, banding Dodi).
// Papan antrean (Poin 28): "ANTREAN" terisi bertahap queueK 0 -> 3.
// Label "JANGAN DIJEMUR" hanya di end (labelK).
//
// Pemeran: nurse = Suster Maya (utama, baru); oldman = Pak RT;
// kakek = Kakek Darno (karakter bank BERBEDA dari oldman — kostum rig
// tetap per karakter, dua oldman akan jadi clone identik, melanggar
// Poin 27); youngwoman = Bu Sari; youngman = Dodi; kid + shopper2 =
// pasien ruang tunggu.
// Poin 33: CU/MCU HANYA idle/proud/lookSide; pose `talk` DILARANG di
// CU/MCU; `talk: true` (viseme mulut) terpisah dan tetap boleh.
import {TOTAL, shotAt, W, T, SHOT_REAL, cl, sm01} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  /** termometer klinik: posisi (asal di BAWAH bola), hadap (rad), suhu °C, rebah */
  thermo: {p: [number, number, number]; ry: number; temp: number; lying: boolean};
  /** termometer Dodi: selalu 36,5 */
  thermoDodi: {p: [number, number, number]; ry: number; temp: number; lying: boolean};
  /** sinar matahari pagi 0..1 (opacity SunBeam) */
  sunK: number;
  /** baris papan antrean yang tercentang 0..3 */
  queueK: number;
  /** label "JANGAN DIJEMUR" di muka laci 0/1 (end saja) */
  labelK: number;
};

type V3 = [number, number, number];

// Pergerakan berjalan: lerp garis lurus selama [a, b] (lf lokal).
function walkP(x0: number, z0: number, x1: number, z1: number, a: number, b: number, lf: number): V3 {
  const u = cl((lf - a) / (b - a), 0, 1);
  return [x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u];
}

/** local frame kemunculan ke-n `word` di shot `shot` (W hanya kemunculan pertama) */
const Wn = (s: string, w: string, n: number) => Math.round((T(s, w, n) - SHOT_REAL[s]) * 30);

export function stage(f: number): Stage {
  const s = shotAt(f);
  const shot = s.name;
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  let clock = 7; // pagi
  let sunK = 0.6;
  let queueK = 0;
  let labelK = 0;
  let thermo: Stage['thermo'] = {p: [-27.5, 1.15, 1.85], ry: 0, temp: 39, lying: false};
  let thermoDodi: Stage['thermoDodi'] = {p: [-30, 0.85, 8], ry: 0, temp: 36.5, lying: false};

  if (shot === 'hook') {
    // Z4+Z1+Z3: WS klinik (Maya + Pak RT + Bu Sari di halaman), WS apotek
    // (Bu Sari di counter — teleport halaman -> apotek tepat pada cut F1->F2,
    // kata "termometer"), ECU termometer jendela 39°, MCU Maya bingung.
    clock = 7; sunK = 0.6; queueK = 0;
    thermo = {p: [-27.5, 1.15, 1.85], ry: 0, temp: 39, lying: false};
    const sariApotek = lf >= W('hook', 'termometer');
    P.push(
      {
        who: 'nurse', p: [-24, 0, 4.2],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('hook', 'bahkan'), 'idle', 'confused']]),
      },
      {who: 'oldman', p: [-26.5, 0, 5.2], ...seq(lf, [[0, 'idle', 'happy']])},
      {
        who: 'youngwoman', p: sariApotek ? [22, 0, 4.0] : [-22.5, 0, 5.0],
        ...seq(lf, [[0, 'idle', 'happy']]),
      },
      {who: 'youngman', p: [-10, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'kid', p: [-12, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'shopper2', p: [-6, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
    );
  } else if (shot === 'tokoh') {
    // Z1 RUANG PERIKSA (pagi, golden): Maya memeriksa Pak RT di ranjang;
    // ECU termometer meja 39° — Maya mundur ke (-22, 4,6) pada "angkanya"
    // supaya tidak menghalangi kamera ECU.
    clock = 7; sunK = 0.6; queueK = 0;
    thermo = {p: [-23.5, 0.75, 2.8], ry: 0, temp: 39, lying: false};
    const mayaMundur = lf >= W('tokoh', 'angkanya');
    P.push(
      {
        who: 'nurse', p: mayaMundur ? [-22, 0, 4.6] : [-24, 0, 3.8],
        talk: lf >= W('tokoh', 'memeriksa'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('tokoh', 'memeriksa'), 'talk', 'neutral']]),
      },
      {who: 'oldman', p: [-26.5, 0, 3.6], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngwoman', p: [-8, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-10, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'kid', p: [-12, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'shopper2', p: [-6, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
    );
  } else if (shot === 'korban1') {
    // Z1 (pagi, golden): over-shoulder Maya -> Pak RT di ranjang; ECU
    // termometer 39°; CU Pak RT kaget + keringat dingin pada "langsung".
    clock = 7; sunK = 0.6; queueK = 1;
    thermo = {p: [-23.5, 0.75, 2.8], ry: 0, temp: 39, lying: false};
    const mayaMundur = lf >= W('korban1', 'tiga');
    P.push(
      {who: 'nurse', p: mayaMundur ? [-22, 0, 4.6] : [-25.4, 0, 4.6], ...seq(lf, [[0, 'idle', 'neutral']])},
      {
        who: 'oldman', p: [-26.5, 0, 3.6],
        ...seq(lf, [[0, 'idle', 'worried'], [W('korban1', 'langsung'), 'idle', 'shock']]),
        sit: true, sweat: lf >= W('korban1', 'langsung'),
      },
      {who: 'youngwoman', p: [-8, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-10, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'kid', p: [-12, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'shopper2', p: [-6, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
    );
  } else if (shot === 'korban2') {
    // Z1 (pagi, golden): Bu Sari di ranjang; ECU termometer 39°; CU Bu Sari
    // tertawa lalu khawatir.
    clock = 7; sunK = 0.6; queueK = 2;
    thermo = {p: [-23.5, 0.75, 2.8], ry: 0, temp: 39, lying: false};
    const mayaMundur = lf >= W('korban2', 'tiga');
    P.push(
      {who: 'nurse', p: mayaMundur ? [-22, 0, 4.6] : [-25.4, 0, 4.6], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'oldman', p: [-8, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {
        who: 'youngwoman', p: [-26.5, 0, 3.6],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('korban2', 'tertawa,'), 'idle', 'happy'], [W('korban2', 'khawatir.'), 'idle', 'worried']]),
        sit: true,
      },
      {who: 'youngman', p: [-10, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'kid', p: [-12, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'shopper2', p: [-6, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
    );
  } else if (shot === 'bukti') {
    // Z2 -> Z1 (siang, day): Dodi berjalan di ruang tunggu membawa
    // termometernya (2,9 m / 2,0 dtk), lalu CU di meja; ECU top-down dua
    // termometer rebah berdampingan — 39° vs 36,5°.
    clock = 10; sunK = 0.3; queueK = 3;
    const rebah = lf >= W('bukti', 'tiga');
    thermo = rebah
      ? {p: [-23.8, 0.8, 3.0], ry: 0, temp: 39, lying: true}
      : {p: [-23.5, 0.75, 2.8], ry: 0, temp: 39, lying: false};
    const dodiMeja = lf >= Wn('bukti', 'Termometer', 2);
    const dodiWalk = walkP(-11, 8.5, -10.5, 5.8, W('bukti', 'Dodi'), W('bukti', 'rumah.'), lf);
    thermoDodi = dodiMeja
      ? rebah
        ? {p: [-23.2, 0.8, 3.0], ry: 0, temp: 36.5, lying: true}
        : {p: [-22.1, 1.1, 3.5], ry: 0, temp: 36.5, lying: false}
      : {p: [dodiWalk[0] + 0.4, 0.85, dodiWalk[2] + 0.7], ry: 0, temp: 36.5, lying: false};
    P.push(
      // REV v2: Maya mundur ke z 4,5 — di z 3,8 topinya masuk tepi bawah
      // frame top-down F16 (f0810 v1).
      {who: 'nurse', p: [-24, 0, 4.5], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'oldman', p: [-8, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngwoman', p: [-10, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {
        who: 'youngman', p: dodiMeja ? [-22.3, 0, 3.6] : dodiWalk,
        talk: lf >= Wn('bukti', 'Termometer', 2),
        ...seq(lf, [
          [0, 'walk', 'happy'],
          [W('bukti', 'rumah.'), 'idle', 'happy'],
          [Wn('bukti', 'Termometer', 2), 'idle', 'proud'],
          [W('bukti', 'menunjukkan'), 'lookSide', 'proud'],
        ]),
      },
      {who: 'kid', p: [-12, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'shopper2', p: [-6, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
    );
  } else if (shot === 'selidik') {
    // Z4 (siang, day): Kakek berjalan dari gerbang halaman ke jendela
    // (4,3 m / 3,2 dtk, lewat celah gerbang pagar x -27..-26 di z 6,5);
    // over-shoulder Kakek -> termometer; CU Kakek menoleh ke kamera.
    clock = 10; sunK = 0.8; queueK = 3;
    thermo = {p: [-27.5, 1.15, 1.85], ry: 0, temp: 39, lying: false};
    const kakekP = walkP(-26.5, 6.5, -26.06, 2.24, W('selidik', 'Kakek'), W('selidik', 'tergantung'), lf);
    P.push(
      {
        who: 'kakek', p: kakekP,
        ...seq(lf, [
          [0, 'walk', 'determined'],
          [W('selidik', 'tergantung'), 'idle', 'suspicious'],
          [W('selidik', 'bawah'), 'idle', 'determined'],
        ]),
        gaze: lf >= W('selidik', 'bawah') ? 'cam' : undefined,
      },
      {who: 'nurse', p: [-22, 0, 5.0], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'oldman', p: [-8, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngwoman', p: [-10, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-14, 0, 8], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kid', p: [-12, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'shopper2', p: [-6, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
    );
  } else if (shot === 'temu') {
    // Z4 (kilas balik pagi, golden): EWS spektakel Maya kecil di bawah
    // jendela besar + sinar; CU low-angle termometer; ECU air raksa
    // merayap 36 -> 37 -> 39 selama kata "tiga puluh enam, tiga puluh
    // tujuh, tiga puluh sembilan" dibacakan.
    clock = 7; sunK = 1.0; queueK = 3;
    const temp = 36 + 3 * sm01((lf - W('temu', 'tiga')) / (W('temu', 'sembilan.') - W('temu', 'tiga')));
    thermo = {p: [-27.5, 1.15, 1.85], ry: 0, temp, lying: false};
    P.push(
      {who: 'nurse', p: [-25, 0, 6.0], ...seq(lf, [[0, 'idle', 'surprised']])},
      // REV v2: Kakek ke x -23,5 — di x -24,5 ia berimpit di belakang Maya
      // di EWS F20 (f1080 v1: hanya topi + kacamata mengintip).
      {who: 'kakek', p: [-23.5, 0, 5.5], ...seq(lf, [[0, 'idle', 'determined']])},
      {who: 'oldman', p: [-8, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngwoman', p: [-10, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-14, 0, 8], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kid', p: [-12, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'shopper2', p: [-6, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
    );
  } else if (shot === 'penjelasan') {
    // Z1 (siang, day): Maya menjelaskan; CU termometer jendela di bawah
    // sinar yang mulai meredup (sunK 0,5); MCU Maya bangga.
    clock = 10; sunK = 0.5; queueK = 3;
    thermo = {p: [-27.5, 1.15, 1.85], ry: 0, temp: 39, lying: false};
    P.push(
      {
        who: 'nurse', p: [-24, 0, 3.8], talk: true,
        ...seq(lf, [[0, 'idle', 'neutral'], [W('penjelasan', 'matahari'), 'idle', 'proud']]),
      },
      {who: 'kakek', p: [-26.5, 0, 5.5], ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'oldman', p: [-8, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngwoman', p: [-10, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'youngman', p: [-14, 0, 8], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'kid', p: [-12, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
      {who: 'shopper2', p: [-6, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
    );
  } else if (shot === 'end') {
    // Z1 (besok pagi teduh, indoor): FS grup 6 orang; ECU laci + termometer
    // 36,5 + label "JANGAN DIJEMUR"; CU Maya tersenyum ke kamera.
    clock = 7; sunK = 0; queueK = 3; labelK = 1;
    thermo = {p: [-20.3, 0.6, 3.0], ry: 0, temp: 36.5, lying: false};
    P.push(
      {
        who: 'nurse', p: [-21.5, 0, 3.4], talk: lf >= W('end', 'dan'), gaze: 'cam',
        ...seq(lf, [[0, 'idle', 'happy']]),
      },
      {who: 'oldman', p: [-25, 0, 5.2], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'youngwoman', p: [-23, 0, 5.6], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'youngman', p: [-26, 0, 5.2], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'kakek', p: [-22, 0, 6.2], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'kid', p: [-24.5, 0, 6.0], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'shopper2', p: [-6, 0, 7], ...seq(lf, [[0, 'idle', 'neutral']]), sit: true},
    );
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock,
    nStoryCars: K.length,
    thermo,
    thermoDodi,
    sunK,
    queueK,
    labelK,
  };
}
