// The light of the day, and the camera path. Everything is keyed on "story time":
// chapter number + how far you have scrolled through that chapter (0 to 8).
import * as THREE from "three";

export const HERO = new THREE.Vector3(0, 0, 0);

// The leaf the story is about. t = 0 at the stem, 1 at the tip.
const leafCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.0, 0.05, 0.0),
  new THREE.Vector3(-0.05, 0.42, 0.05),
  new THREE.Vector3(0.0, 0.78, 0.12),
  new THREE.Vector3(0.24, 0.98, 0.19),
  new THREE.Vector3(0.56, 0.98, 0.24),
  new THREE.Vector3(0.86, 0.80, 0.27),
]);
export const leafPoint = (t) => leafCurve.getPoint(t);
export const LEAF_CURVE = leafCurve;
const L = leafPoint(0.66);
const near = (x, y, z) => [L.x + x, L.y + y, L.z + z];

// t, position, look-at, fov, horizontal shift of the subject (desktop), focus distance (0 = everything sharp), aperture
export const CAMERA = [
  [0.0, [0.0, 3.1, 31], [0.0, 5.2, 0], 40, 0, 0, 0],
  [0.6, [0.0, 2.7, 25], [0.0, 3.6, 0], 40, 0, 0, 0],
  [1.0, [0.05, 1.9, 17], [0.0, 1.8, 0], 42, 0.0, 14, 0.25],
  [1.5, [0.1, 1.12, 8], [0.05, 0.95, 0], 44, 0.06, 6, 0.6],
  [1.85, [0.12, 0.98, 3.2], [0.2, 0.75, 0], 40, 0.12, 3.0, 0.9],
  [2.15, near(-0.04, 0.27, 0.74), near(-0.03, -0.03, 0), 32, 0.16, 0.78, 1.5],
  [2.75, near(0.10, 0.25, 0.42), near(0.01, -0.01, 0), 32, 0.16, 0.49, 1.6],
  [3.1, near(0.12, 0.42, 0.42), near(-0.02, -0.02, 0), 32, 0.16, 0.6, 1.4],
  [3.85, near(-0.06, 0.46, 0.38), near(-0.06, -0.02, 0), 32, 0.16, 0.6, 1.4],
  [4.02, [0.0, 0.42, 1.9], [0.0, 0.1, 0], 42, 0.1, 1.9, 0.8],
  [4.18, [0.0, -0.3, 2.0], [0.0, -0.4, 0], 46, 0.14, 2.0, 0.6],
  [4.45, [0.15, -0.78, 2.3], [0.0, -0.66, 0], 46, 0.17, 2.2, 0.7],
  [4.8, [-0.2, -0.85, 2.0], [0.0, -0.62, 0], 46, 0.17, 2.0, 0.7],
  [4.97, [0.0, 0.14, 2.8], [0.0, 0.7, -3], 44, 0, 4, 0.5],
  [5.2, [0.0, 1.35, 6], [0.0, 2.3, -10], 42, 0, 0, 0],
  [5.8, [0.0, 2.2, 10], [0.0, 2.8, -10], 42, 0, 0, 0],
  [6.05, [0.0, 5.5, 15], [0.0, 0.8, 0], 42, 0, 0, 0],
  [6.55, [-3.0, 12.5, 25], [0.0, 0.0, -5], 42, 0, 0, 0],
  [6.85, [0.0, 6.0, 26], [0.0, 2.0, -4], 42, 0, 0, 0],
  [7.15, [0.0, 2.3, 21], [0.0, 3.3, 0], 42, 0, 0, 0],
  [8.0, [0.0, 2.2, 18.5], [0.0, 3.4, 0], 42, 0, 0, 0],
];

// Hermite with non-uniform Catmull-Rom tangents: the camera never stops at a key.
function spline(keys, t, get, i, u) {
  const n = keys.length;
  const k0 = keys[Math.max(i - 1, 0)], k1 = keys[i], k2 = keys[Math.min(i + 1, n - 1)], k3 = keys[Math.min(i + 2, n - 1)];
  const d = k2[0] - k1[0] || 1;
  const p1 = get(k1), p2 = get(k2);
  const s1 = (p2 - get(k0)) / (k2[0] - k0[0] || 1), s2 = (get(k3) - p1) / (k3[0] - k1[0] || 1);
  const a = (p1 - get(k0)) * (p2 - p1) <= 0 ? 0 : s1, b = (get(k3) - p2) * (p2 - p1) <= 0 ? 0 : s2; // no overshoot
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * p1 + (u3 - 2 * u2 + u) * a * d + (-2 * u3 + 3 * u2) * p2 + (u3 - u2) * b * d;
}

export function cameraAt(t, out) {
  const K = CAMERA;
  let i = 0;
  while (i < K.length - 2 && t > K[i + 1][0]) i++;
  const u = Math.min(Math.max((t - K[i][0]) / (K[i + 1][0] - K[i][0]), 0), 1);
  const g = (f) => spline(K, t, f, i, u);
  out.pos.set(g((k) => k[1][0]), g((k) => k[1][1]), g((k) => k[1][2]));
  out.tgt.set(g((k) => k[2][0]), g((k) => k[2][1]), g((k) => k[2][2]));
  out.fov = g((k) => k[3]); out.shift = g((k) => k[4]); out.focus = g((k) => k[5]); out.ap = Math.max(0, g((k) => k[6]));
  return out;
}

// top = zenith, hor = horizon, sun = light colour, el = sun height, az = sun side, amb = fill light
const LIGHT = [
  { t: 0.0, top: [0.045, 0.095, 0.24], hor: [0.60, 0.25, 0.115], sun: [3.4, 1.55, 0.58], el: 0.07, az: 0.21, amb: [0.20, 0.22, 0.32], fog: 0.012, star: 0.25, cloud: 0.5, exp: 1.05 },
  { t: 1.0, top: [0.050, 0.170, 0.46], hor: [0.66, 0.39, 0.19], sun: [3.9, 2.4, 1.15], el: 0.15, az: 0.17, amb: [0.28, 0.33, 0.42], fog: 0.0075, star: 0, cloud: 0.36, exp: 1.0 },
  { t: 1.8, top: [0.040, 0.18, 0.52], hor: [0.30, 0.43, 0.52], sun: [3.9, 3.0, 1.75], el: 0.30, az: 0.13, amb: [0.32, 0.38, 0.42], fog: 0.006, star: 0, cloud: 0.36, exp: 1.0 },
  { t: 2.3, top: [0.09, 0.14, 0.18], hor: [0.30, 0.31, 0.25], sun: [2.6, 2.1, 1.2], el: 0.34, az: 0.05, amb: [0.27, 0.30, 0.29], fog: 0.014, star: 0, cloud: 0.8, exp: 1.05 },
  { t: 2.8, top: [0.05, 0.055, 0.08], hor: [0.26, 0.135, 0.075], sun: [1.9, 0.80, 0.34], el: 0.14, az: -0.05, amb: [0.17, 0.17, 0.20], fog: 0.018, star: 0, cloud: 0.9, exp: 1.12 },
  { t: 3.15, top: [0.006, 0.012, 0.032], hor: [0.022, 0.042, 0.070], sun: [0.32, 0.42, 0.62], el: 0.42, az: -0.35, amb: [0.050, 0.070, 0.115], fog: 0.020, star: 1, cloud: 0.3, exp: 1.25 },
  { t: 3.95, top: [0.006, 0.012, 0.032], hor: [0.022, 0.042, 0.070], sun: [0.32, 0.42, 0.62], el: 0.42, az: -0.35, amb: [0.050, 0.070, 0.115], fog: 0.020, star: 1, cloud: 0.3, exp: 1.25 },
  { t: 5.0, top: [0.012, 0.030, 0.085], hor: [0.17, 0.075, 0.075], sun: [0.8, 0.36, 0.25], el: 0.012, az: 0.0, amb: [0.075, 0.10, 0.18], fog: 0.014, star: 0.9, cloud: 0.4, exp: 1.15 },
  { t: 5.8, top: [0.022, 0.058, 0.155], hor: [0.36, 0.155, 0.095], sun: [2.0, 0.85, 0.36], el: 0.03, az: 0.0, amb: [0.12, 0.145, 0.24], fog: 0.012, star: 0.5, cloud: 0.42, exp: 1.1 },
  { t: 6.4, top: [0.070, 0.20, 0.45], hor: [0.58, 0.44, 0.29], sun: [4.0, 2.7, 1.4], el: 0.24, az: 0.0, amb: [0.30, 0.35, 0.40], fog: 0.0065, star: 0, cloud: 0.4, exp: 1.0 },
  { t: 7.1, top: [0.075, 0.13, 0.27], hor: [0.68, 0.31, 0.11], sun: [4.2, 1.95, 0.62], el: 0.11, az: 0.0, amb: [0.25, 0.22, 0.26], fog: 0.010, star: 0, cloud: 0.5, exp: 1.0 },
  { t: 8.0, top: [0.055, 0.085, 0.21], hor: [0.62, 0.24, 0.085], sun: [3.9, 1.6, 0.46], el: 0.085, az: 0.0, amb: [0.21, 0.18, 0.24], fog: 0.010, star: 0.15, cloud: 0.5, exp: 1.0 },
];
const mix = (a, b, u) => a + (b - a) * u;
const v3 = (u, a, b, k) => u.value.setRGB ? 0 : u.value.set(mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k));
export const step = (a, b, x) => { const u = Math.min(Math.max((x - a) / (b - a), 0), 1); return u * u * (3 - 2 * u); };

export function lightAt(t, U) {
  let i = 0;
  while (i < LIGHT.length - 2 && t > LIGHT[i + 1].t) i++;
  const a = LIGHT[i], b = LIGHT[i + 1], k = step(a.t, b.t, t);
  v3(U.uTop, a.top, b.top, k); v3(U.uHor, a.hor, b.hor, k); v3(U.uSunCol, a.sun, b.sun, k); v3(U.uAmb, a.amb, b.amb, k);
  const el = mix(a.el, b.el, k), az = mix(a.az, b.az, k);
  U.uSun.value.set(az, el, -1).normalize();
  U.uFog.value = mix(a.fog, b.fog, k); U.uStar.value = mix(a.star, b.star, k); U.uCloud.value = mix(a.cloud, b.cloud, k);
  U.uExp.value = mix(a.exp, b.exp, k);
  // what happens to the crop
  U.uDis.value = step(2.12, 2.75, t);
  U.uSick.value = mix(-4, 95, Math.pow(Math.min(Math.max((t - 2.2) / 0.75, 0), 1), 1.6));
  U.uHeal.value = mix(-6, 110, Math.pow(Math.min(Math.max((t - 6.02) / 0.62, 0), 1), 1.7));
  U.uRipe.value = mix(-14, 130, Math.pow(Math.min(Math.max((t - 6.5) / 0.55, 0), 1), 1.5));
  U.uDew.value = 1 - step(2.2, 2.6, t);
  U.uNight.value = step(2.95, 3.15, t) * (1 - step(5.0, 5.6, t));
}
