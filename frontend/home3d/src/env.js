// The light of the day, and the camera path. Everything is keyed on "story time":
// step number + how far you have scrolled through that step (0 to 10).
import * as THREE from "three";
import { FRUIT } from "./fruit.js";
import { WELL, BORE } from "./machines.js";

const F = (x, y, z) => [FRUIT.x + x, FRUIT.y + y, FRUIT.z + z], W = (x, y, z) => [WELL[0] + x, y, WELL[1] + z], B = (x, y, z) => [BORE[0] + x, y, BORE[1] + z];
// where the moving things are now; camera keys marked "tractor" or "farmer" travel with them
export const ANCHOR = { tractor: new THREE.Vector3(), farmer: new THREE.Vector3() };

// t, position, look-at, fov, sideways shift of the subject (desktop), focus distance (0 = everything sharp), aperture, travels with
export const CAMERA = [
  [0.00, [2.3, 1.45, 5.5], [0.42, 1.12, -0.5], 36, 0.19, 5.7, 0.4, "farmer"],
  [0.34, [1.5, 1.30, 5.0], [0.42, 1.14, -0.6], 36, 0.19, 5.2, 0.4, "farmer"],
  [0.50, [0.6, 5.0, 10.0], [0.40, 1.2, -5.0], 40, 0.08, 9.0, 0.3, "farmer"],
  [0.68, [0, 17, 37], [-1, 3, -36], 42, 0, 0, 0],
  [0.88, [-3, 12, 32], [-7, 1.2, 0], 42, 0, 0, 0],
  [1.12, W(3.0, 3.5, 8.0), W(0.6, 1.2, 0), 42, 0.10, 8.0, 0.3],
  [1.40, W(1.2, 3.1, 4.6), W(0.1, 0.2, 0), 42, 0.13, 4.8, 0.5],
  [1.54, [-1.0, 2.9, 21.5], [2.5, 1.3, 4], 42, 0.06, 14, 0.2],
  [1.68, B(-3.4, 2.05, 4.6), B(-0.7, 0.95, 0), 38, 0.12, 5.2, 0.6],
  [1.92, B(-1.0, 1.65, 3.0), B(-0.25, 0.92, 0), 36, 0.12, 3.1, 1.0],
  [2.14, [-3.4, 2.3, 9.0], [0.5, 1.1, 0], 40, -0.08, 8.5, 0.3, "tractor"],
  [2.34, [-3.7, 0.95, 4.4], [-0.4, 0.72, 0], 38, -0.13, 5.0, 0.8, "tractor"],
  [2.56, [4.9, 1.05, 4.6], [0.8, 1.0, 0], 36, 0.13, 5.6, 0.9, "tractor"],
  [2.74, [2.7, 1.5, 5.4], [0.55, 1.08, -0.5], 36, 0.17, 5.6, 0.4, "farmer"],
  [2.92, [1.7, 1.35, 4.8], [0.55, 1.10, -0.6], 36, 0.17, 5.0, 0.4, "farmer"],
  [3.10, F(0.5, 0.5, 2.9), F(0, 0.12, -0.6), 38, 0.10, 2.6, 0.8],
  [3.36, F(0.10, 0.09, 0.50), F(0.01, 0.022, 0), 31, 0.17, 0.50, 1.25],
  [3.72, F(-0.12, 0.04, 0.40), F(0, 0.012, 0), 31, 0.17, 0.41, 1.35],
  [4.15, F(-0.03, 0.05, 0.44), F(0, 0.015, 0), 31, 0.17, 0.44, 1.3],
  [4.70, F(0.08, 0.03, 0.355), F(0, 0.004, 0), 31, 0.17, 0.35, 1.3],
  [5.10, F(0.05, 0.05, 0.34), F(0, 0.004, 0), 31, 0.17, 0.33, 1.2],
  [5.85, F(-0.05, 0.035, 0.32), F(0, 0.002, 0), 31, 0.17, 0.31, 1.2],
  [6.00, [0.30, 0.46, 2.35], [0.0, 0.05, 0], 42, 0.1, 2.3, 0.8],
  [6.18, [0.0, -0.3, 2.0], [0.0, -0.4, 0], 46, 0.14, 2.0, 0.6],
  [6.45, [0.15, -0.78, 2.3], [0.0, -0.66, 0], 46, 0.17, 2.2, 0.7],
  [6.80, [-0.2, -0.85, 2.0], [0.0, -0.62, 0], 46, 0.17, 2.0, 0.7],
  [6.97, [2.25, 0.20, 4.4], [2.25, 1.0, -8], 44, 0, 6, 0.4],
  [7.20, [2.25, 2.3, 9.5], [2.25, 3.6, -30], 42, 0, 0, 0],
  [7.80, [2.25, 3.2, 13.0], [2.25, 4.0, -30], 42, 0, 0, 0],
  [8.08, [4.4, 2.1, 7.2], [0.9, 1.0, -0.6], 38, 0.08, 7.6, 0.4, "farmer"],
  [8.34, [2.5, 1.35, 4.7], [0.75, 1.08, -0.5], 36, 0.12, 5.0, 0.4, "farmer"],
  [8.60, [1.2, 1.9, 5.3], [0.6, 1.15, -1.0], 38, 0.12, 5.6, 0.4, "farmer"],
  [8.82, [0.5, 14, 24], [0.0, 1.0, -22], 42, 0, 0, 0],
  [9.02, [0.0, 17, 33], [0.0, 3.0, -40], 42, 0, 4.4, 0.12],
  [9.22, [0.0, 5.2, 16], [0.0, 3.0, 0], 36, 0, 4.4, 0.6],
  [10.0, [0.0, 5.0, 14.8], [0.0, 2.8, 0], 36, 0, 4.4, 0.6],
];

// Hermite with non-uniform Catmull-Rom tangents: the camera never stops at a key.
function spline(keys, t, get, i, u) {
  const n = keys.length;
  const k0 = keys[Math.max(i - 1, 0)], k1 = keys[i], k2 = keys[Math.min(i + 1, n - 1)], k3 = keys[Math.min(i + 2, n - 1)];
  const d = k2[0] - k1[0] || 1;
  const p1 = get(k1), p2 = get(k2);
  const e = (p2 - p1) / d, e0 = (p1 - get(k0)) / (k1[0] - k0[0] || 1), e1 = (get(k3) - p2) / (k3[0] - k2[0] || 1);
  // no overshoot: a tangent is never steeper than three times the flatter neighbour
  const tan = (m, x) => (x * e <= 0 ? 0 : Math.sign(e) * Math.min(Math.abs(m), 3 * Math.min(Math.abs(x), Math.abs(e))));
  const a = tan((p2 - get(k0)) / (k2[0] - k0[0] || 1), e0), b = tan((get(k3) - p1) / (k3[0] - k1[0] || 1), e1);
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * p1 + (u3 - 2 * u2 + u) * a * d + (-2 * u3 + 3 * u2) * p2 + (u3 - u2) * b * d;
}

export function cameraAt(t, out) {
  const K = CAMERA;
  let i = 0;
  while (i < K.length - 2 && t > K[i + 1][0]) i++;
  const u = Math.min(Math.max((t - K[i][0]) / (K[i + 1][0] - K[i][0]), 0), 1);
  const g = (f) => spline(K, t, f, i, u), ax = (k, a) => (k[7] ? ANCHOR[k[7]].getComponent(a) : 0);
  out.pos.set(g((k) => k[1][0] + ax(k, 0)), g((k) => k[1][1] + ax(k, 1)), g((k) => k[1][2] + ax(k, 2)));
  out.tgt.set(g((k) => k[2][0] + ax(k, 0)), g((k) => k[2][1] + ax(k, 1)), g((k) => k[2][2] + ax(k, 2)));
  out.fov = g((k) => k[3]); out.shift = g((k) => k[4]); out.focus = g((k) => k[5]); out.ap = Math.max(0, g((k) => k[6]));
  return out;
}

// top = zenith, hor = horizon, sun = light colour, dir = towards the sun, amb = fill light
const LIGHT = [
  { t: 0.0, top: [0.105, 0.205, 0.36], hor: [0.42, 0.50, 0.50], sun: [2.3, 2.0, 1.5], dir: [-0.60, 0.55, -0.45], amb: [0.35, 0.42, 0.41], fog: 0.0030, star: 0, cloud: 0.62, exp: 1.22, shade: 0.2 },
  { t: 0.7, top: [0.100, 0.205, 0.38], hor: [0.40, 0.48, 0.50], sun: [2.3, 2.0, 1.55], dir: [0.55, 0.50, -0.75], amb: [0.35, 0.42, 0.42], fog: 0.0022, star: 0, cloud: 0.60, exp: 1.22, shade: 0.55 },
  { t: 1.2, top: [0.075, 0.190, 0.42], hor: [0.36, 0.47, 0.54], sun: [2.5, 2.2, 1.7], dir: [0.95, 0.75, -0.25], amb: [0.35, 0.42, 0.44], fog: 0.0024, star: 0, cloud: 0.55, exp: 1.18, shade: 0.35 },
  { t: 2.0, top: [0.075, 0.190, 0.42], hor: [0.37, 0.47, 0.53], sun: [2.5, 2.15, 1.65], dir: [0.90, 0.62, -0.10], amb: [0.35, 0.41, 0.43], fog: 0.0025, star: 0, cloud: 0.55, exp: 1.18, shade: 0.25 },
  { t: 2.9, top: [0.090, 0.190, 0.37], hor: [0.41, 0.47, 0.47], sun: [2.5, 2.1, 1.55], dir: [0.85, 0.52, 0.15], amb: [0.34, 0.40, 0.41], fog: 0.0028, star: 0, cloud: 0.55, exp: 1.18, shade: 0.2 },
  { t: 3.8, top: [0.090, 0.185, 0.36], hor: [0.40, 0.47, 0.46], sun: [2.5, 2.1, 1.55], dir: [0.75, 0.62, 0.42], amb: [0.34, 0.39, 0.40], fog: 0.0034, star: 0, cloud: 0.55, exp: 1.18, shade: 0.0 },
  { t: 4.3, top: [0.120, 0.150, 0.18], hor: [0.32, 0.35, 0.36], sun: [1.7, 1.55, 1.3], dir: [0.55, 0.70, 0.42], amb: [0.31, 0.34, 0.36], fog: 0.014, star: 0, cloud: 0.95, exp: 1.25, shade: 0.0 },
  { t: 4.8, top: [0.075, 0.090, 0.110], hor: [0.19, 0.205, 0.21], sun: [0.95, 0.88, 0.76], dir: [0.35, 0.70, 0.45], amb: [0.23, 0.25, 0.27], fog: 0.026, star: 0, cloud: 1.0, exp: 1.45, shade: 0 },
  { t: 5.15, top: [0.006, 0.010, 0.022], hor: [0.020, 0.030, 0.046], sun: [0.30, 0.38, 0.52], dir: [-0.35, 0.42, -1], amb: [0.050, 0.064, 0.090], fog: 0.020, star: 1, cloud: 0.3, exp: 1.45, shade: 0 },
  { t: 5.95, top: [0.006, 0.010, 0.022], hor: [0.020, 0.030, 0.046], sun: [0.30, 0.38, 0.52], dir: [-0.35, 0.42, -1], amb: [0.050, 0.064, 0.090], fog: 0.020, star: 1, cloud: 0.3, exp: 1.45, shade: 0 },
  { t: 7.0, top: [0.050, 0.090, 0.17], hor: [0.24, 0.20, 0.20], sun: [0.9, 0.62, 0.45], dir: [-0.95, 0.10, -0.8], amb: [0.14, 0.17, 0.23], fog: 0.008, star: 0.3, cloud: 0.5, exp: 1.4, shade: 0 },
  { t: 7.75, top: [0.090, 0.165, 0.29], hor: [0.36, 0.38, 0.36], sun: [1.7, 1.35, 0.95], dir: [-0.95, 0.34, -0.8], amb: [0.29, 0.34, 0.35], fog: 0.0040, star: 0, cloud: 0.6, exp: 1.25, shade: 0.1 },
  { t: 8.1, top: [0.100, 0.190, 0.34], hor: [0.40, 0.46, 0.45], sun: [2.2, 1.85, 1.35], dir: [-0.55, 0.45, -0.80], amb: [0.34, 0.40, 0.40], fog: 0.0032, star: 0, cloud: 0.6, exp: 1.22, shade: 0.1 },
  { t: 8.65, top: [0.095, 0.195, 0.37], hor: [0.40, 0.47, 0.48], sun: [2.4, 2.05, 1.5], dir: [-0.60, 0.48, -0.70], amb: [0.35, 0.41, 0.41], fog: 0.0024, star: 0, cloud: 0.58, exp: 1.2, shade: 0.45 },
  { t: 9.2, top: [0.110, 0.195, 0.33], hor: [0.42, 0.45, 0.41], sun: [2.2, 1.75, 1.2], dir: [-0.45, 0.40, -1], amb: [0.32, 0.37, 0.37], fog: 0.0026, star: 0, cloud: 0.6, exp: 1.2, shade: 0.25 },
  { t: 10.0, top: [0.105, 0.185, 0.31], hor: [0.42, 0.44, 0.39], sun: [2.1, 1.65, 1.1], dir: [-0.45, 0.38, -1], amb: [0.31, 0.36, 0.36], fog: 0.0026, star: 0, cloud: 0.6, exp: 1.2, shade: 0.25 },
];
const mix = (a, b, u) => a + (b - a) * u;
const v3 = (u, a, b, k) => u.value.set(mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k));
export const step = (a, b, x) => { const u = Math.min(Math.max((x - a) / (b - a), 0), 1); return u * u * (3 - 2 * u); };

export function lightAt(t, U) {
  let i = 0;
  while (i < LIGHT.length - 2 && t > LIGHT[i + 1].t) i++;
  const a = LIGHT[i], b = LIGHT[i + 1], k = step(a.t, b.t, t);
  v3(U.uTop, a.top, b.top, k); v3(U.uHor, a.hor, b.hor, k); v3(U.uSunCol, a.sun, b.sun, k); v3(U.uAmb, a.amb, b.amb, k);
  v3(U.uSun, a.dir, b.dir, k); U.uSun.value.normalize();
  U.uFog.value = mix(a.fog, b.fog, k); U.uStar.value = mix(a.star, b.star, k); U.uCloud.value = mix(a.cloud, b.cloud, k);
  U.uExp.value = mix(a.exp, b.exp, k); U.uShade.value = mix(a.shade, b.shade, k);
  U.uWet.value = step(4.28, 4.45, t) * (1 - step(4.94, 5.08, t));
  // what happens to the crop
  U.uDis.value = step(4.16, 4.86, t) * (1 - step(8.3, 8.6, t));
  U.uSick.value = mix(-4, 95, Math.pow(Math.min(Math.max((t - 4.2) / 0.75, 0), 1), 1.6));
  U.uHeal.value = mix(-6, 260, Math.pow(Math.min(Math.max((t - 8.25) / 0.65, 0), 1), 1.7));
  U.uDew.value = t < 4.3 ? 1 : 1 - 0.35 * step(5.0, 5.2, t);
  U.uNight.value = step(4.96, 5.15, t) * (1 - step(7.0, 7.6, t));
}
