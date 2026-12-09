// Look — Termometer yang Tidak Pernah Turun
// Dunia: klinik desa (KampungWorld, fasad "KLINIK" + bengkel "APOTEK").
// Perubahan waktu (Poin 25 — perubahan warna total):
//   pagi golden (hook–korban2) → siang day (bukti, selidik) → golden kilas balik (temu)
//   → day siang (penjelasan) → indoor teduh (end, "besok pagi teduh").
// Batas engine: tidak ada TOD biru dingin — "teduh" disampaikan lewat TOD indoor +
// sunK 0 + termometer di laci teduh + label. Langit biru SKY_V5 tetap tampil (batas engine).
import type { Tod } from '../../engine/look/look';
import {LAMPS as KIT_LAMPS} from '../../engine/kits/spbu/spbuData';

export const TOD: [number, Tod][] = [
  [0, 'golden'],
  [22.87, 'day'],
  [35.43, 'golden'],
  [42.91, 'day'],
  [47.19, 'indoor'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};

export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 22.87) return 0.4; // pagi sinar kuning hangat
  if (t < 35.43) return 0.3; // siang putih terang
  if (t < 42.91) return 0.35; // kilas balik pagi, matahari naik
  if (t < 47.19) return 0.3; // siang penjelasan
  return 0.25; // besok pagi teduh
};

// 3 bohlam warung (kit) + lampu apotek. SunBeam dianimasikan lewat prop sendiri (SHAFTS kosong).
export const LAMPS: [number, number, number][] = [
  ...KIT_LAMPS.slice(3),
  [22, 3.3, 3.0],
];

export const SHAFTS: [number, number][] = [];
