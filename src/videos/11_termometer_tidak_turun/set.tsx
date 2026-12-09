// Set & hero props for "Termometer yang Tidak Pernah Turun" (9 Des 2026)
// 1 dunia: klinik desa (KampungWorld, fasad "KLINIK" tosca + bengkel
// dinamai "APOTEK" tosca #2dd4bf).
// NEW props (story-local, bergaya kit — primitif + warna datar):
//   ThermometerProp — termometer kaca CHUNKY (strip skala 0,2 m, tinggi
//                  0,55 m) + kolom air raksa merah (temp) + angka 35-40
//                  terbaca; berdiri / rebah (lying: strip menghadap ATAS).
//   WindowProp     — jendela + kusen + kaca hangat + ambang + kait
//                  (termometer "tergantung" di ambang, -27,5, 1,15, 1,85).
//   ExamBedProp    — ranjang periksa + bantal + selimut tosca (-26,5, 3,6).
//   CurtainProp    — tirai bergaris putih-tosca (z 2,6, x -24,5..-21,5).
//                  REV: tirai TIDAK di x -28,5..-25 — menutupi jendela +
//                  termometer dari kamera ECU/over-shoulder (garis pandang
//                  F3/F18 memotong z 2,6 di x -27,5/-25,6).
//   MedicineCabinetProp — lemari obat + pintu kaca + botol warna-warni.
//   ExamTableProp  — meja periksa kayu berserat (Poin 35).
//   DrawerCabinetProp — laci/lemari laci + laci terbuka + label
//                  "JANGAN DIJEMUR" (hanya end, labelK).
//   TileFloor      — lantai ubin drawTiles() krem/tosca (Poin 26), Z1+Z2.
//   WaitingChairs  — 4 kursi biru ruang tunggu.
//   PosterProp     — poster "CUCI TANGAN / MINUM AIR PUTIH".
//   QueueBoardProp — papan "ANTREAN" 1 PAK RT / 2 BU SARI / 3 DODI,
//                  tercentang bertahap (Poin 28, queueK 0..3).
//   BottleRackProp — rak botol berlabel warna-warni di counter apotek +
//                  meja obat kecil Z3.
//   SunBeamProp    — bidang sinar matahari pagi dari jendela ke halaman
//                  (opacity = sunK; 0 di end = teduh).
//   PlantProp      — tanaman pot (2 di Z4 + 1 di Z2 foreground F14).
//                  REV: tanaman Z4 di (-28,8, 2,4) + (-20,5, 2,2) —
//                  BUKAN (-26,2, 2,4): 0,2 m dari titik akhir jalan Kakek
//                  (-26,06, 2,24) dan tepat di garis pandang F18. REV v2:
//                  tanaman kedua pindah (-24,8, 2,2) -> (-20,5, 2,2) — di
//                  tengah jalur meja-ranjang, kamera F12->F13 menyapunya
//                  jadi frame kosong (f0630).
//   TallTree       — pohon tinggi (pengisi langit di WS — pelajaran dari
//                  cacat Pesulap/Kapur: langit biru kosong + awan elips).
//   YardFence      — pagar piket putih 0,6 m, 2 segmen + CELAH GERBANG
//                  x -27..-26 (Kakek lewat celah ini di selidik).
// Reused: <KampungWorld>, kit <Warung> pointLight hangat + 3 bohlam.
// Zona: Z1 ruang periksa, Z2 ruang tunggu, Z3 meja obat/apotek,
// Z4 jendela + halaman.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {KampungWorld} from '../../engine/kits/spbu/spbu';
import {drawTiles, drawWood} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---- canvas sign (pola kit: teks dicat ke canvas -> CanvasTexture) ----
const signCache = new Map<string, THREE.Texture>();
const signTex = (text: string, bg = '#241726', fg = '#ffe24a', w = 512, h = 256) => {
  const k = [text, bg, fg, w, h].join('|');
  if (!signCache.has(k)) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d')!;
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const L = text.split('\n');
    let fs = 92;
    g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`;
    while (Math.max(...L.map((s) => g.measureText(s).width)) > w * 0.86 && fs > 20) { fs -= 4; g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`; }
    L.forEach((s, i) => g.fillText(s, w / 2, h / 2 + (i - (L.length - 1) / 2) * fs * 1.15));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    signCache.set(k, t);
  }
  return signCache.get(k)!;
};

// ---- label JANGAN DIJEMUR (font tetap, tanpa loop shrink signTex) ----
// CATATAN v2: signTex() di atas TIDAK merender teks label ini (hanya
// background + border yang muncul; teks "JANGAN DIJEMUR" hilang di still
// F27 f1510/f1530). Penyebab pasti belum diketahui (diduga loop shrink
// font di signTex); labelTex memakai font tetap seperti posterTex /
// queueTex yang terbukti merender teks ("ANTREAN", "CUCI TANGAN").
let labelTexCache: THREE.Texture | null = null;
const labelTex = () => {
  if (labelTexCache) return labelTexCache;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 160;
  const g = c.getContext('2d')!;
  g.fillStyle = '#c8372a'; g.fillRect(0, 0, 512, 160);
  g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.strokeRect(10, 10, 492, 140);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 44px "Archivo Black", Impact, sans-serif';
  g.fillText('JANGAN DIJEMUR', 256, 80);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  labelTexCache = t;
  return t;
};

// ---- tekstur lantai ubin + kayu (cache, pola store.tsx) ----
let tilesTex: THREE.Texture | null = null;
const tileTex = () => {
  if (!tilesTex) { tilesTex = drawTiles(); tilesTex.repeat.set(6.5, 2.05); }
  return tilesTex;
};
const woodCache = new Map<string, THREE.Texture>();
const woodTex = (base: string, seed: number) => {
  const k = base + seed;
  if (!woodCache.has(k)) { const t = drawWood(base, {planks: 5, seed}); t.repeat.set(2, 1); woodCache.set(k, t); }
  return woodCache.get(k)!;
};

// ---- strip skala termometer: angka 35-40 di kiri, tick di kanan ----
// Canvas 128x288; strip 0,24 x 0,45 m (y lokal 0,06..0,51). Tick N di
// tinggi y = 0,06 + (N-35)/5*0,45 -> canvas y = 288 - (N-35)*57,6
// (tepat sejajar kolom raksa). Angka dipindah ke KANAN strip (tabung
// kaca menutupi angka kiri bila kamera miring — F18 az 68, REV v2) dan
// di-inset (angka 35/40 dulu terpotong tepi strip): y angka =
// 268 - (N-35)*50, font 26px.
let thermoStripTex: THREE.Texture | null = null;
const thermoTex = () => {
  if (thermoStripTex) return thermoStripTex;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 288;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4e8'; g.fillRect(0, 0, 128, 288);
  g.strokeStyle = '#241726'; g.lineWidth = 3; g.strokeRect(2, 2, 124, 284);
  g.fillStyle = '#241726'; g.textBaseline = 'middle';
  g.font = '900 26px "Archivo Black", Impact, sans-serif';
  for (let n = 35; n <= 40; n++) {
    const yT = 288 - (n - 35) * 57.6; // tick (sejajar raksa)
    const yN = 268 - (n - 35) * 50; // angka (inset, tidak terpotong)
    g.fillRect(12, yT - 2, 28, 4);
    g.textAlign = 'left';
    g.fillText(String(n), 76, yN);
  }
  // garis merah di 39° (demam) — di sisi tick (kiri)
  g.fillStyle = '#c8372a'; g.fillRect(12, 288 - 4 * 57.6 - 2, 28, 4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  thermoStripTex = t;
  return t;
};

// ---- papan antrean: baris tercentang sesuai queueK (0..3) ----
const queueCache = new Map<number, THREE.Texture>();
const queueTex = (k: number) => {
  if (!queueCache.has(k)) {
    const c = document.createElement('canvas');
    c.width = 448; c.height = 576;
    const g = c.getContext('2d')!;
    g.fillStyle = '#1f4a44'; g.fillRect(0, 0, 448, 576);
    g.strokeStyle = '#7fe0c8'; g.lineWidth = 8; g.strokeRect(8, 8, 432, 560);
    g.fillStyle = '#7fe0c8'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 56px "Archivo Black", Impact, sans-serif';
    g.fillText('ANTREAN', 224, 62);
    g.font = '900 52px "Archivo Black", Impact, sans-serif';
    g.textAlign = 'left';
    ['1  PAK RT', '2  BU SARI', '3  DODI'].forEach((row, i) => {
      g.globalAlpha = k > i ? 1 : 0.18;
      g.fillStyle = '#f4f1e2';
      g.fillText(row, 36, 180 + i * 120);
      g.fillStyle = '#4ade80';
      g.fillText('✓', 380, 180 + i * 120);
    });
    g.globalAlpha = 1;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    queueCache.set(k, t);
  }
  return queueCache.get(k)!;
};

// ---- poster kesehatan ----
let posterTexCache: THREE.Texture | null = null;
const posterTex = () => {
  if (posterTexCache) return posterTexCache;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 640;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f8f4e8'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#2dd4bf'; g.lineWidth = 10; g.strokeRect(10, 10, 492, 620);
  g.fillStyle = '#2dd4bf'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 54px "Archivo Black", Impact, sans-serif';
  g.fillText('CUCI TANGAN', 256, 70);
  g.fillStyle = '#2d6a8a';
  g.fillText('MINUM AIR', 256, 140);
  g.fillText('PUTIH', 256, 205);
  // tetes air besar
  g.fillStyle = '#2d6a8a';
  g.beginPath(); g.arc(256, 420, 90, 0, 7); g.fill();
  g.beginPath(); g.moveTo(256, 270); g.lineTo(346, 420); g.lineTo(166, 420); g.closePath(); g.fill();
  g.fillStyle = '#f8f4e8'; g.beginPath(); g.arc(230, 400, 26, 0, 7); g.fill();
  // palang merah (kesehatan)
  g.fillStyle = '#c8372a'; g.fillRect(216, 520, 80, 28); g.fillRect(242, 494, 28, 80);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  posterTexCache = t;
  return t;
};

// ---- tirai bergaris putih-tosca ----
let curtainTexCache: THREE.Texture | null = null;
const curtainTex = () => {
  if (curtainTexCache) return curtainTexCache;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#2dd4bf' : '#f8f4e8'; g.fillRect(i * 32, 0, 32, 256); }
  g.fillStyle = 'rgba(36,23,38,.12)';
  for (let i = 0; i < 8; i++) g.fillRect(i * 32, 0, 3, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  curtainTexCache = t;
  return t;
};

// ---- TERMOMETER HERO (model menghadap +z; ry memutar; lying = rebah) ----
// Chunky: strip skala 0,24 m lebar, tinggi total 0,55 m (bola r 0,06 +
// tabung 0,45). Asal di BAWAH bola. Kolom raksa: tinggi h =
// (temp-35)/5*0,45 dari y 0,06 — puncaknya tepat di angka suhu.
// Lying: grup dalam rotation.x = -PI/2 (tabung rebah menghadap utara,
// strip menghadap ATAS, angka terbaca dari kamera selatan).
const ThermometerProp: React.FC<{
  p: [number, number, number]; ry?: number; temp?: number; lying?: boolean;
}> = ({p, ry = 0, temp = 39, lying = false}) => {
  const h = Math.max(0.02, ((temp - 35) / 5) * 0.45);
  return (
    <group position={p} rotation={[0, ry, 0]} name="termometer_1000">
      <group rotation={lying ? [-Math.PI / 2, 0, 0] : [0, 0, 0]}>
        {/* strip skala putih di belakang tabung */}
        <mesh position={[0, 0.285, -0.03]} castShadow>
          <planeGeometry args={[0.24, 0.45]} />
          <meshBasicMaterial map={thermoTex()} />
        </mesh>
        <mesh position={[0, 0.285, -0.042]} castShadow>
          <boxGeometry args={[0.25, 0.46, 0.008]} />
          <meshStandardMaterial color="#e8e0c8" roughness={0.7} />
        </mesh>
        {/* bola bawah (kaca) + raksa di dalamnya */}
        <mesh position={[0, 0.06, 0]}>
          <sphereGeometry args={[0.06, 14, 10]} />
          <meshStandardMaterial color="#dff3f0" roughness={0.15} transparent opacity={0.55} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <sphereGeometry args={[0.045, 12, 10]} />
          <meshStandardMaterial color="#c8372a" roughness={0.4} />
        </mesh>
        {/* tabung kaca */}
        <mesh position={[0, 0.285, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.035, 0.45, 12]} />
          <meshStandardMaterial color="#dff3f0" roughness={0.1} transparent opacity={0.35} />
        </mesh>
        {/* kolom air raksa merah */}
        <mesh position={[0, 0.06 + h / 2, 0]}>
          <cylinderGeometry args={[0.012, 0.012, h, 8]} />
          <meshStandardMaterial color="#c8372a" roughness={0.4} />
        </mesh>
        {/* ujung tabung (tutup) */}
        <mesh position={[0, 0.52, 0]}>
          <sphereGeometry args={[0.035, 10, 8]} />
          <meshStandardMaterial color="#dff3f0" roughness={0.15} transparent opacity={0.55} />
        </mesh>
      </group>
    </group>
  );
};

// ---- jendela + kusen + kaca hangat + ambang + kait ----
const WindowProp: React.FC = () => (
  <group name="jendela_klinik_1000">
    {/* kusen: 2 tiang + ambang atas + ambang bawah (sill) */}
    <mesh position={[-28.08, 1.57, 1.74]} castShadow>
      <boxGeometry args={[0.08, 0.9, 0.08]} />
      <meshStandardMaterial color="#f4f1e2" roughness={0.7} />
    </mesh>
    <mesh position={[-26.92, 1.57, 1.74]} castShadow>
      <boxGeometry args={[0.08, 0.9, 0.08]} />
      <meshStandardMaterial color="#f4f1e2" roughness={0.7} />
    </mesh>
    <mesh position={[-27.5, 2.0, 1.74]} castShadow>
      <boxGeometry args={[1.24, 0.08, 0.08]} />
      <meshStandardMaterial color="#f4f1e2" roughness={0.7} />
    </mesh>
    {/* ambang bawah (sill): puncak y 1,15 = alas termometer */}
    <mesh position={[-27.5, 1.12, 1.82]} castShadow receiveShadow>
      <boxGeometry args={[1.24, 0.06, 0.25]} />
      <meshStandardMaterial color="#f4f1e2" roughness={0.7} />
    </mesh>
    {/* kaca hangat (sinar pagi dari dalam) */}
    <mesh position={[-27.5, 1.57, 1.71]}>
      <planeGeometry args={[1.08, 0.82]} />
      <meshBasicMaterial color="#ffe9b0" transparent opacity={0.75} />
    </mesh>
    {/* palang tengah vertikal + horizontal */}
    <mesh position={[-27.5, 1.57, 1.73]} castShadow>
      <boxGeometry args={[0.05, 0.82, 0.04]} />
      <meshStandardMaterial color="#f4f1e2" roughness={0.7} />
    </mesh>
    <mesh position={[-27.5, 1.57, 1.73]} castShadow>
      <boxGeometry args={[1.08, 0.05, 0.04]} />
      <meshStandardMaterial color="#f4f1e2" roughness={0.7} />
    </mesh>
    {/* kait kecil di atas ambang (termometer "tergantung") */}
    <mesh position={[-27.5, 1.24, 1.8]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.03, 0.008, 8, 12]} />
      <meshStandardMaterial color="#8a6a20" roughness={0.5} metalness={0.5} />
    </mesh>
  </group>
);

// ---- ranjang periksa + bantal + selimut tosca ----
const ExamBedProp: React.FC = () => (
  <group name="ranjang_periksa_1000">
    {/* rangka + kasur */}
    <mesh position={[-26.5, 0.42, 3.6]} castShadow receiveShadow>
      <boxGeometry args={[1.8, 0.14, 0.7]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    <mesh position={[-26.5, 0.5, 3.6]} castShadow receiveShadow>
      <boxGeometry args={[1.76, 0.1, 0.66]} />
      <meshStandardMaterial color="#f4f1e2" roughness={0.9} />
    </mesh>
    {/* kaki */}
    {[[-27.3, 3.3], [-25.7, 3.3], [-27.3, 3.9], [-25.7, 3.9]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.2, z]} castShadow>
        <boxGeometry args={[0.07, 0.4, 0.07]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    {/* sandaran kepala (ujung barat) */}
    <mesh position={[-27.38, 0.85, 3.6]} castShadow>
      <boxGeometry args={[0.06, 0.7, 0.7]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    {/* bantal putih */}
    <mesh position={[-27.0, 0.6, 3.6]} rotation={[0, 0, 0.15]} castShadow>
      <boxGeometry args={[0.45, 0.12, 0.5]} />
      <meshStandardMaterial color="#ffffff" roughness={0.9} />
    </mesh>
    {/* selimut tosca terlipat (ujung timur) */}
    <mesh position={[-25.85, 0.58, 3.6]} castShadow>
      <boxGeometry args={[0.4, 0.08, 0.6]} />
      <meshStandardMaterial color="#2dd4bf" roughness={0.9} />
    </mesh>
  </group>
);

// ---- tirai bergaris (z 2,6, x -24,5..-21,5) + batang ----
const CurtainProp: React.FC = () => (
  <group name="tirai_1000">
    <mesh position={[-23, 1.1, 2.6]} castShadow>
      <planeGeometry args={[3, 2.2]} />
      <meshStandardMaterial map={curtainTex()} side={THREE.DoubleSide} roughness={0.9} />
    </mesh>
    <mesh position={[-23, 2.22, 2.6]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.025, 0.025, 3.2, 8]} />
      <meshStandardMaterial color="#5f3f24" roughness={0.7} />
    </mesh>
  </group>
);

// ---- lemari obat + pintu kaca + botol warna-warni ----
const MedicineCabinetProp: React.FC = () => (
  <group name="lemari_obat_1000">
    <mesh position={[-21.5, 1.0, 1.9]} castShadow receiveShadow>
      <boxGeometry args={[1.0, 2.0, 0.35]} />
      <meshStandardMaterial color="#f4f1e2" roughness={0.7} />
    </mesh>
    {/* pintu kaca */}
    <mesh position={[-21.5, 1.0, 2.09]}>
      <planeGeometry args={[0.86, 1.8]} />
      <meshStandardMaterial color="#dff3f0" roughness={0.1} transparent opacity={0.35} />
    </mesh>
    {/* rak + botol warna-warni di balik kaca */}
    {[0.5, 1.0, 1.5].map((y, r) => (
      <group key={r}>
        <mesh position={[-21.5, y, 1.95]}>
          <boxGeometry args={[0.86, 0.04, 0.2]} />
          <meshStandardMaterial color="#c9b896" roughness={0.8} />
        </mesh>
        {[-0.32, -0.11, 0.11, 0.32].map((dx, i) => (
          <mesh key={i} position={[-21.5 + dx, y + 0.14, 1.95]} castShadow>
            <cylinderGeometry args={[0.05, 0.05, 0.24, 8]} />
            <meshStandardMaterial color={['#c8372a', '#2d6a8a', '#3f9a45', '#e8a838'][(r + i) % 4]} roughness={0.4} />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);

// ---- meja periksa kayu berserat ----
const ExamTableProp: React.FC = () => (
  <group name="meja_periksa_1000">
    <mesh position={[-23.5, 0.7, 2.8]} castShadow receiveShadow>
      <boxGeometry args={[1.2, 0.1, 0.9]} />
      <meshStandardMaterial map={woodTex('#a87a48', 8)} roughness={0.7} />
    </mesh>
    {[[-24.0, 2.4], [-23.0, 2.4], [-24.0, 3.2], [-23.0, 3.2]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.32, z]} castShadow>
        <boxGeometry args={[0.08, 0.65, 0.08]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    {/* laci kecil di bawah meja + stetoskop (hitam, melingkar) */}
    <mesh position={[-23.5, 0.45, 2.85]} castShadow>
      <boxGeometry args={[0.5, 0.25, 0.7]} />
      <meshStandardMaterial map={woodTex('#8a5a32', 9)} roughness={0.7} />
    </mesh>
    {/* gagang laci (muka selatan, z 3,21) — REV v2: depan meja dulu kotak cokelat datar (f0360) */}
    <mesh position={[-23.5, 0.45, 3.21]} castShadow>
      <boxGeometry args={[0.2, 0.03, 0.02]} />
      <meshStandardMaterial color="#3a2a1a" roughness={0.5} />
    </mesh>
    <mesh position={[-23.9, 0.76, 3.0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.09, 0.015, 8, 16]} />
      <meshStandardMaterial color="#26222a" roughness={0.5} />
    </mesh>
  </group>
);

// ---- laci/lemari laci + laci terbuka + label (end saja) ----
const DrawerCabinetProp: React.FC<{labelK: number}> = ({labelK}) => (
  <group name="laci_klinik_1000">
    <mesh position={[-20.3, 0.5, 2.6]} castShadow receiveShadow>
      <boxGeometry args={[0.8, 1.0, 0.5]} />
      <meshStandardMaterial map={woodTex('#8a6a48', 17)} roughness={0.7} />
    </mesh>
    {/* 2 laci tertutup (garis) */}
    {[0.25, 0.75].map((y, i) => (
      <mesh key={i} position={[-20.3, y, 2.86]}>
        <boxGeometry args={[0.66, 0.04, 0.02]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    {/* laci terbuka (hanya end — termometer berdiri di dalamnya) */}
    {labelK > 0 && (
      <mesh position={[-20.3, 0.55, 3.02]} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.1, 0.35]} />
        <meshStandardMaterial color="#c9b896" roughness={0.8} />
      </mesh>
    )}
    {/* label JANGAN DIJEMUR di muka laci (hanya end) — labelTex v2.
        y=0,40 (dari 0,45): laci terbuka (y 0,5..0,6, menjorok ke z 3,2)
        menutupi separuh atas label di y 0,45 dari sudut kamera ECU F27
        (terbukti crop debug: teks kuning "JANGAN" hanya separuh bawah
        yang terlihat). Di y 0,40 label sepenuhnya di bawah laci. */}
    {labelK > 0 && (
      <mesh position={[-20.3, 0.4, 2.87]}>
        <planeGeometry args={[0.6, 0.18]} />
        <meshBasicMaterial map={labelTex()} />
      </mesh>
    )}
  </group>
);

// ---- lantai ubin Z1+Z2 (Poin 26) ----
const TileFloor: React.FC = () => (
  <mesh position={[-16, 0.02, 5.9]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
    <planeGeometry args={[26, 8.2]} />
    <meshStandardMaterial map={tileTex()} roughness={0.9} />
  </mesh>
);

// ---- 4 kursi biru ruang tunggu (menghadap selatan) ----
const WaitingChairs: React.FC = () => (
  <group name="kursi_tunggu_1000">
    {[-12, -10, -8, -6].map((x, i) => (
      <group key={i} position={[x, 0, 7]}>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.55, 0.08, 0.5]} />
          <meshStandardMaterial color="#2d6a8a" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.75, 0.26]} castShadow>
          <boxGeometry args={[0.55, 0.6, 0.08]} />
          <meshStandardMaterial color="#2d6a8a" roughness={0.7} />
        </mesh>
        {[[-0.22, -0.2], [0.22, -0.2], [-0.22, 0.2], [0.22, 0.2]].map(([dx, dz], j) => (
          <mesh key={j} position={[dx, 0.22, dz]} castShadow>
            <boxGeometry args={[0.05, 0.44, 0.05]} />
            <meshStandardMaterial color="#26222a" roughness={0.7} />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);

// ---- poster kesehatan di Z2 ----
// REV v2: poster pindah x -14,5 -> -13,0 — di WS F14 v1 poster terpotong
// tepi kiri frame (f0720: "TANGAN / UM AIR / PUTIH").
const PosterProp: React.FC = () => (
  <group name="poster_kesehatan_1000">
    {[-13.7, -12.3].map((x, i) => (
      <mesh key={i} position={[x, 1.1, 9.5]} castShadow>
        <cylinderGeometry args={[0.05, 0.06, 2.2, 8]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    <mesh position={[-13.0, 1.1, 9.5]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 2.0, 0.06]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    <mesh position={[-13.0, 1.1, 9.54]}>
      <planeGeometry args={[1.5, 1.9]} />
      <meshBasicMaterial map={posterTex()} />
    </mesh>
  </group>
);

// ---- papan antrean di Z2 ----
const QueueBoardProp: React.FC<{k: number}> = ({k}) => (
  <group name="papan_antrean_1000">
    {[-4.6, -3.4].map((x, i) => (
      <mesh key={i} position={[x, 0.9, 9.5]} castShadow>
        <cylinderGeometry args={[0.05, 0.06, 1.8, 8]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    <mesh position={[-4, 0.95, 9.5]} castShadow receiveShadow>
      <boxGeometry args={[1.4, 1.8, 0.06]} />
      <meshStandardMaterial color="#5f3f24" roughness={0.7} />
    </mesh>
    <mesh position={[-4, 0.95, 9.54]}>
      <planeGeometry args={[1.34, 1.74]} />
      <meshBasicMaterial map={queueTex(k)} />
    </mesh>
  </group>
);

// ---- rak botol di counter apotek + meja obat kecil Z3 ----
const BottleRackProp: React.FC = () => (
  <group name="rak_botol_apotek_1000">
    {/* rak 2 tingkat di atas counter kit (counter y 0..1,0, z 2,6..3,2) */}
    <mesh position={[22, 1.15, 2.9]} castShadow>
      <boxGeometry args={[2.6, 0.05, 0.3]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    <mesh position={[22, 1.55, 2.9]} castShadow>
      <boxGeometry args={[2.6, 0.05, 0.3]} />
      <meshStandardMaterial color="#8a5a32" roughness={0.7} />
    </mesh>
    {[1.15, 1.55].map((y, r) => (
      <group key={r}>
        {[20.9, 21.5, 22.1, 22.7, 23.3].map((x, i) => (
          <mesh key={i} position={[x, y + 0.16, 2.9]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.28, 8]} />
            <meshStandardMaterial color={['#c8372a', '#2d6a8a', '#3f9a45', '#e8a838', '#7a4a9a'][(r + i) % 5]} roughness={0.4} />
          </mesh>
        ))}
      </group>
    ))}
    {/* meja obat kecil */}
    <mesh position={[20, 0.7, 4.5]} castShadow receiveShadow>
      <boxGeometry args={[1.0, 0.08, 0.5]} />
      <meshStandardMaterial map={woodTex('#a87a48', 8)} roughness={0.7} />
    </mesh>
    {[[-0.45, -0.2], [0.45, -0.2], [-0.45, 0.2], [0.45, 0.2]].map(([dx, dz], i) => (
      <mesh key={i} position={[20 + dx, 0.35, 4.5 + dz]} castShadow>
        <boxGeometry args={[0.06, 0.7, 0.06]} />
        <meshStandardMaterial color="#5f3f24" roughness={0.7} />
      </mesh>
    ))}
    {[19.7, 20.0, 20.3].map((x, i) => (
      <mesh key={i} position={[x, 0.9, 4.5]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.3, 8]} />
        <meshStandardMaterial color={['#2d6a8a', '#c8372a', '#3f9a45'][i]} roughness={0.4} />
      </mesh>
    ))}
  </group>
);

// ---- bidang sinar matahari pagi (opacity = sunK) ----
// REV v2: tekstur gradien horizontal (tepi transparan) supaya sinar
// tidak terbaca sebagai panel kuning bertepi tajam (f0900/f1080 v1).
let beamTexCache: THREE.Texture | null = null;
const beamTex = () => {
  if (beamTexCache) return beamTexCache;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 16;
  const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 128, 0);
  gr.addColorStop(0, 'rgba(255,255,255,0)');
  gr.addColorStop(0.25, 'rgba(255,255,255,1)');
  gr.addColorStop(0.75, 'rgba(255,255,255,1)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 16);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  beamTexCache = t;
  return t;
};
const SunBeamProp: React.FC<{k: number}> = ({k}) => {
  if (k < 0.01) return null;
  return (
    <mesh
      position={[-27, 0.9, 3.65]}
      rotation={[-1.12, 0, 0]}
      name="sinar_matahari_1000"
    >
      <planeGeometry args={[1.4, 4.1]} />
      <meshBasicMaterial map={beamTex()} color="#ffd97a" transparent opacity={0.28 * k} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
  );
};

// ---- tanaman pot ----
const PlantProp: React.FC<{p: [number, number, number]; s?: number}> = ({p, s = 1}) => (
  <group position={p} scale={s} name="tanaman_pot_1000">
    <mesh position={[0, 0.15, 0]} castShadow>
      <cylinderGeometry args={[0.16, 0.12, 0.3, 10]} />
      <meshStandardMaterial color="#c8372a" roughness={0.8} />
    </mesh>
    <mesh position={[0, 0.5, 0]} castShadow>
      <sphereGeometry args={[0.28, 10, 8]} />
      <meshStandardMaterial color="#3f7d3a" roughness={0.9} />
    </mesh>
    <mesh position={[0.12, 0.68, 0.05]} castShadow>
      <sphereGeometry args={[0.18, 8, 6]} />
      <meshStandardMaterial color="#4f9a45" roughness={0.9} />
    </mesh>
  </group>
);

// ---- pohon tinggi (mengisi langit di WS) ----
const TallTree: React.FC<{p: [number, number, number]; s?: number}> = ({p, s = 2.2}) => (
  <group position={p} scale={s} name="pohon_tinggi_1000">
    <mesh position={[0, 0.9, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.18, 1.8, 8]} />
      <meshStandardMaterial color="#6b4a32" roughness={0.8} />
    </mesh>
    <mesh position={[0, 2.5, 0]} castShadow>
      <sphereGeometry args={[1.0, 12, 10]} />
      <meshStandardMaterial color="#4f9a45" roughness={0.8} />
    </mesh>
    <mesh position={[0.45, 2.1, 0.2]} castShadow>
      <sphereGeometry args={[0.7, 10, 8]} />
      <meshStandardMaterial color="#5fae52" roughness={0.8} />
    </mesh>
    <mesh position={[-0.4, 2.2, -0.1]} castShadow>
      <sphereGeometry args={[0.7, 10, 8]} />
      <meshStandardMaterial color="#5fae52" roughness={0.8} />
    </mesh>
  </group>
);

// ---- pagar piket putih (2 segmen + celah gerbang x -27..-26) ----
// REV v2: pagar pindah z 6,5 -> 11,0 — pagar lama tepat di antara kamera
// Z1 (z 7,5) dan subjek, jadi foreground blur besar di F6/F11 (f0270/f0540).
// Kamera Z1 kini di utara pagar; kamera WS (z ~12-17) melihatnya sebagai
// foreground normal di kejauhan.
const YardFence: React.FC = () => (
  <group name="pagar_halaman_1000">
    {[[-29, -27], [-26, -25]].map(([x0, x1], s) => (
      <group key={s}>
        {Array.from({length: Math.round((x1 - x0) / 0.3) + 1}, (_, i) => x0 + i * 0.3).map((x, i) => (
          <mesh key={i} position={[x, 0.3, 11.0]} castShadow>
            <boxGeometry args={[0.06, 0.6, 0.04]} />
            <meshStandardMaterial color="#f4f1e2" roughness={0.8} />
          </mesh>
        ))}
        {[0.2, 0.45].map((y, i) => (
          <mesh key={i} position={[(x0 + x1) / 2, y, 11.0]} castShadow>
            <boxGeometry args={[x1 - x0, 0.05, 0.03]} />
            <meshStandardMaterial color="#f4f1e2" roughness={0.8} />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);

export const SetBefore: React.FC<P> = ({f, st, cam}) => (
  <>
    <KampungWorld warung="KLINIK" bengkel="APOTEK" bengkelBg="#2dd4bf" />
    {/* Z1 ruang periksa */}
    <TileFloor />
    <WindowProp />
    <ThermometerProp p={st.thermo.p} ry={st.thermo.ry} temp={st.thermo.temp} lying={st.thermo.lying} />
    <ThermometerProp p={st.thermoDodi.p} ry={st.thermoDodi.ry} temp={st.thermoDodi.temp} lying={st.thermoDodi.lying} />
    <ExamBedProp />
    <CurtainProp />
    <MedicineCabinetProp />
    <ExamTableProp />
    <DrawerCabinetProp labelK={st.labelK} />
    {/* Z2 ruang tunggu */}
    <WaitingChairs />
    <PosterProp />
    <QueueBoardProp k={st.queueK} />
    <PlantProp p={[-9.5, 0, 5.5]} />
    {/* Z3 meja obat/apotek */}
    <BottleRackProp />
    {/* Z4 jendela + halaman */}
    <SunBeamProp k={st.sunK} />
    <PlantProp p={[-28.8, 0, 2.4]} />
    <PlantProp p={[-20.5, 0, 2.2]} />
    <YardFence />
    <TallTree p={[-4, 0, -3]} s={2.2} />
    <TallTree p={[10, 0, -3]} s={2.0} />
    <TallTree p={[-32, 0, 2]} s={2.2} />
    <TallTree p={[-24, 0, -3]} s={2.4} />
    <TallTree p={[-30, 0, -3]} s={2.2} />
  </>
);

export const SetAfter: React.FC<P> = () => null;
