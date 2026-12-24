// The farmer: a body described as soft shapes, turned into a mesh once when the page opens, then moved by twelve bones.
import * as THREE from "three";
import { Kit, solidMaterial, CLOTH, SKIN, PLASTIC, STEEL, RUBBER, IRON } from "./solid.js";

const len = (x, y, z) => Math.sqrt(x * x + y * y + z * z), clamp = (x, a, b) => Math.min(Math.max(x, a), b);
// capsule whose radius changes from r0 to r1, squeezed front to back by q
const cap = (p, a, b, r0, r1, q = 1) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = (b[2] - a[2]) / q, px = p[0] - a[0], py = p[1] - a[1], pz = (p[2] - a[2]) / q, h = clamp((px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz), 0, 1); return (len(px - bx * h, py - by * h, pz - bz * h) - (r0 + (r1 - r0) * h)) * (q < 1 ? 0.85 : 1); };
const ell = (p, c, r) => { const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2], k = len(x, y, z); return (k - 1) * Math.min(r[0], r[1], r[2]); };
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };

const SHIRT = [0.40, 0.42, 0.40], TROUSER = [0.075, 0.085, 0.115], SK = [0.215, 0.105, 0.058], TURBAN = [0.50, 0.075, 0.020], MASK = [0.05, 0.13, 0.20], BOOT = [0.020, 0.020, 0.022];
// bones: 0 hips, 1 chest, 2 head, 3/4 left arm, 5/6 right arm, 7/8/9 left leg, 10/11/12 right leg
export const PIVOT = [[0, 0.95, 0], [0, 1.08, 0], [0, 1.47, 0], [0.185, 1.385, -0.005], [0.262, 1.125, 0], [-0.185, 1.385, -0.005], [-0.262, 1.125, 0], [0.088, 0.91, 0], [0.10, 0.50, 0.005], [0.105, 0.10, -0.005], [-0.088, 0.91, 0], [-0.10, 0.50, 0.005], [-0.105, 0.10, -0.005]];
const PARENT = [-1, 0, 1, 1, 3, 1, 5, 0, 7, 8, 0, 10, 11];

const parts = [ // bone, colour, material, distance
  [0, TROUSER, CLOTH, (p) => cap(p, [-0.055, 0.93, 0], [0.055, 0.93, 0], 0.105, 0.105, 0.85)],
  [1, SHIRT, CLOTH, (p) => { const fold = Math.sin(Math.atan2(p[2], p[0]) * 9 + p[1] * 8) * 0.006 * clamp((1.15 - p[1]) * 4, 0, 1); return Math.min(smin(cap(p, [0, 1.00, 0.005], [0, 1.30, -0.01], 0.142, 0.165, 0.72), cap(p, [-0.14, 1.375, -0.012], [0.14, 1.375, -0.012], 0.066, 0.066), 0.10), 9) + fold; }],
  [0, SHIRT, CLOTH, (p) => { const y = clamp((1.06 - p[1]) / 0.30, 0, 1), a = Math.atan2(p[2], p[0]), r = len(p[0], 0, p[2] / 0.78), R = 0.160 + 0.058 * y + Math.sin(a * 7 + 1) * 0.010 * y + Math.sin(a * 13) * 0.004 * y; return Math.max((r - R) * 0.8, 0.775 - p[1], p[1] - 1.10); }],
  [2, SK, SKIN, (p) => smin(cap(p, [0, 1.40, -0.012], [0, 1.52, 0.004], 0.056, 0.052), smin(ell(p, [0, 1.602, 0.012], [0.078, 0.104, 0.096]), Math.min(ell(p, [0, 1.588, 0.108], [0.014, 0.026, 0.020]), ell(p, [0.080, 1.592, 0.0], [0.012, 0.030, 0.020]), ell(p, [-0.080, 1.592, 0.0], [0.012, 0.030, 0.020])), 0.022), 0.04)],
  [2, MASK, CLOTH, (p) => Math.max(ell(p, [0, 1.548, 0.024], [0.090, 0.078, 0.108]) , p[1] - 1.592 + (p[2] < 0 ? -p[2] * 0.3 : 0))],
  [1, MASK, CLOTH, (p) => { const a = Math.atan2(p[2], p[0]), q = len(p[0], 0, p[2]) - 0.088, y = p[1] - 1.445 - 0.012 * Math.sin(a * 3); return Math.sqrt(q * q + y * y * 0.8) - 0.036 - 0.006 * Math.sin(a * 11 + y * 60); }],
  [2, TURBAN, CLOTH, (p) => { const x = p[0], y = p[1] - 1.692, z = p[2] + 0.004, a = Math.atan2(z, x), q = len(x / 1.0, 0, z / 1.12) - 0.082, tw = Math.sin(a * 2 + y * 105 + Math.sin(a) * 2) * 0.0055; return Math.min(Math.sqrt(q * q + y * y * 0.85) - 0.052 - tw, ell(p, [0, 1.715, -0.004], [0.090, 0.062, 0.100]) - tw * 0.6); }],
];
for (const s of [1, -1]) {
  const o = s > 0 ? 3 : 5, l = s > 0 ? 7 : 10, x = (a) => [a[0] * s, a[1], a[2]];
  parts.push([o, SHIRT, CLOTH, (p) => Math.max(cap(p, x([0.175, 1.378, -0.008]), x([0.268, 1.10, 0]), 0.066, 0.064), (p[0] * s - 0.255) * 0.30 - (p[1] - 1.155) * 0.95)],
    [o, SK, SKIN, (p) => cap(p, x([0.19, 1.37, -0.005]), x([0.262, 1.125, 0]), 0.046, 0.040)],
    [o + 1, SK, SKIN, (p) => smin(cap(p, x([0.262, 1.125, 0]), x([0.322, 0.885, 0.03]), 0.041, 0.027), smin(ell(p, x([0.336, 0.822, 0.040]), [0.030, 0.052, 0.024]), cap(p, x([0.325, 0.845, 0.058]), x([0.330, 0.800, 0.078]), 0.012, 0.010), 0.02), 0.03)],
    [l, TROUSER, CLOTH, (p) => cap(p, x([0.082, 0.90, 0]), x([0.10, 0.50, 0.01]), 0.088, 0.076)],
    [l + 1, TROUSER, CLOTH, (p) => cap(p, x([0.10, 0.50, 0.01]), x([0.105, 0.30, 0]), 0.075, 0.074)],
    [l + 1, BOOT, RUBBER, (p) => Math.max(cap(p, x([0.10, 0.42, 0]), x([0.105, 0.08, -0.01]), 0.080, 0.054), p[1] - 0.36)],
    [l + 2, BOOT, RUBBER, (p) => smin(cap(p, x([0.105, 0.065, -0.02]), x([0.120, 0.048, 0.135]), 0.054, 0.046), cap(p, x([0.105, 0.10, -0.01]), x([0.105, 0.05, -0.02]), 0.054, 0.052), 0.04)]);
}
const dist = (p, id) => { let d = 9, k = 0; for (let i = 0; i < parts.length; i++) { const e = parts[i][3](p); if (e < d) { d = e; k = i; } } if (id) id.k = k; return d; };

function meshBody() {
  const h = 0.0165, lo = [-0.42, -0.02, -0.19], n = [52, 110, 26], nx = n[0], ny = n[1], v = new Float32Array(nx * ny * n[2]), at = (x, y, z) => x + nx * (y + ny * z), p = [0, 0, 0];
  for (let z = 0; z < n[2]; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { p[0] = lo[0] + x * h; p[1] = lo[1] + y * h; p[2] = lo[2] + z * h; v[at(x, y, z)] = dist(p); }
  const pos = [], nor = [], col = [], kind = [], bone = [], idx = [], map = new Map(), id = {};
  const seg = (q, a, b) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], t = clamp(((q[0] - a[0]) * bx + (q[1] - a[1]) * by + (q[2] - a[2]) * bz) / (bx * bx + by * by + bz * bz), 0, 1); return t; };
  for (let z = 0; z < n[2] - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    let sx = 0, sy = 0, sz = 0, c = 0, mask = 0; const V = []; for (let i = 0; i < 8; i++) { V[i] = v[at(x + (i & 1), y + ((i >> 1) & 1), z + (i >> 2))]; if (V[i] < 0) mask |= 1 << i; }
    if (!mask || mask === 255) continue;
    for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) { const j = i | b; if (V[i] < 0 !== V[j] < 0) { const t = V[i] / (V[i] - V[j]); sx += (i & 1) + (b === 1 ? t : 0); sy += ((i >> 1) & 1) + (b === 2 ? t : 0); sz += (i >> 2) + (b === 4 ? t : 0); c++; } }
    const q = [lo[0] + (x + sx / c) * h, lo[1] + (y + sy / c) * h, lo[2] + (z + sz / c) * h], e = 0.004, g = [0, 1, 2].map((a) => { const u = [...q], w = [...q]; u[a] += e; w[a] -= e; return dist(u) - dist(w); }), L = len(...g) || 1, nn = g.map((a) => a / L);
    const d0 = dist(q, id); for (let a = 0; a < 3; a++) q[a] -= nn[a] * d0 * 0.9; // pull the point onto the true surface
    const P = parts[id.k], b = P[0]; let b2 = b, w = 0; // near a joint the skin follows both bones
    const pv = PIVOT[b], par = PARENT[b], kid = PARENT.indexOf(b); if (par >= 0) { const r = b === 2 ? 0.05 : b === 1 ? 0.10 : 0.07, dy = pv[1] - q[1], t = (b <= 2 ? -dy : dy) / r; w = clamp(0.5 - t * 0.5, 0, 1); b2 = par; }
    if (w === 0 && kid > 0 && b > 2) { const t = (q[1] - PIVOT[kid][1]) / 0.07; w = clamp(0.5 - t * 0.5, 0, 0.5); b2 = kid; }
    if (P[1] === SHIRT && b === 0) { b2 = q[0] > 0 ? 7 : 10; w = clamp((0.95 - q[1]) / 0.17, 0, 1) * clamp(Math.abs(q[0]) / 0.09, 0, 1) * 0.55; }
    map.set(at(x, y, z), pos.length / 3); pos.push(...q); nor.push(...nn); col.push(...P[1]); kind.push(P[2]); bone.push(b, 1 - w, b2, w);
  }
  const G = (x, y, z) => map.get(at(x, y, z));
  for (let z = 1; z < n[2] - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) { const s = v[at(x, y, z)] < 0;
    if (s !== v[at(x + 1, y, z)] < 0) quad(G(x, y - 1, z - 1), G(x, y, z - 1), G(x, y, z), G(x, y - 1, z), s);
    if (s !== v[at(x, y + 1, z)] < 0) quad(G(x - 1, y, z - 1), G(x - 1, y, z), G(x, y, z), G(x, y, z - 1), s);
    if (s !== v[at(x, y, z + 1)] < 0) quad(G(x - 1, y - 1, z), G(x, y - 1, z), G(x, y, z), G(x - 1, y, z), s); }
  function quad(a, b, c, d, s) { if (a === undefined || b === undefined || c === undefined || d === undefined) return; s ? idx.push(a, b, c, a, c, d) : idx.push(a, c, b, a, d, c); }
  const g = new THREE.BufferGeometry(), f = (nm, arr, s) => g.setAttribute(nm, new THREE.Float32BufferAttribute(arr, s)); f("position", pos, 3); f("normal", nor, 3); f("aC", col, 3); f("aK", kind, 1); f("aB", bone, 4); g.setIndex(idx); return g;
}

function sprayer() { // the knapsack tank rides on the chest bone
  const k = new Kit(), W = [0.52, 0.52, 0.46], B = [0.03, 0.10, 0.24];
  k.box(PLASTIC, W, 0.36, 0.40, 0.17, 0, 1.22, -0.235, 0.05); k.box(PLASTIC, B, 0.375, 0.06, 0.185, 0, 1.01, -0.235, 0.03); k.box(PLASTIC, B, 0.375, 0.035, 0.185, 0, 1.33, -0.235, 0.015); k.rod(PLASTIC, B, [0.05, 1.42, -0.235], [0.05, 1.47, -0.235], 0.062, 0.060, 20); k.rod(PLASTIC, B, [-0.13, 1.00, -0.235], [-0.13, 1.05, -0.10], 0.02);
  for (const s of [-1, 1]) k.tube(PLASTIC, [0.03, 0.03, 0.035], [[s * 0.11, 1.40, -0.17], [s * 0.115, 1.462, -0.06], [s * 0.120, 1.445, 0.05], [s * 0.125, 1.32, 0.125], [s * 0.150, 1.16, 0.112], [s * 0.178, 1.05, -0.02], [s * 0.15, 1.03, -0.17]], 0.015, 40, 6);
  return k;
}

export class Farmer {
  constructor(U, geo, o = {}) {
    this.bones = PIVOT.map(() => new THREE.Matrix4()); const own = { uBone: { value: this.bones } };
    this.mat = solidMaterial(U, own, PIVOT.length); this.plain = solidMaterial(U); this.group = new THREE.Group(); this.root = new THREE.Vector3();
    const m = new THREE.Mesh(geo, this.mat); this.group.add(m); if (o.tint) this.mat.uniforms.uTint = { value: new THREE.Vector3(...o.tint) };
    this.hold = {}; const rigid = (kit, bone) => { const q = kit.mesh(this.plain), g = new THREE.Group(); g.matrixAutoUpdate = false; g.add(q); this.group.add(g); (this.hold[bone] ||= []).push(g); return g; };
    if (o.spray) {
      rigid(sprayer(), 1); const l = new Kit(); // lance in the left hand, pump handle in the right
      l.rod(PLASTIC, [0.03, 0.10, 0.24], [0.336, 0.86, 0.02], [0.336, 0.71, 0.075], 0.017); l.rod(STEEL, [0.42, 0.33, 0.13], [0.336, 0.71, 0.075], [0.338, -0.02, 0.33], 0.007); l.rod(STEEL, [0.42, 0.33, 0.13], [0.338, -0.02, 0.33], [0.338, -0.09, 0.335], 0.009); l.rod(PLASTIC, [0.45, 0.10, 0.02], [0.338, -0.09, 0.335], [0.338, -0.115, 0.337], 0.017, 0.012); rigid(l, 4); this.tip = new THREE.Vector3(0.338, -0.12, 0.337);
      const pk = new Kit(); pk.rod(IRON, [0.10, 0.10, 0.10], [-0.20, 0, 0], [-0.20, 0, 0.34], 0.010); pk.rod(PLASTIC, [0.02, 0.02, 0.02], [-0.20, 0, 0.26], [-0.20, 0, 0.37], 0.017); this.pump = pk.mesh(this.plain); this.pumpG = new THREE.Group(); this.pumpG.position.set(-0.02, 1.04, -0.20); this.pumpG.add(this.pump); const hold = new THREE.Group(); hold.matrixAutoUpdate = false; hold.add(this.pumpG); this.group.add(hold); this.hold[1].push(hold);
      this.hose = new THREE.Mesh(new THREE.BufferGeometry(), this.plain); this.group.add(this.hose);
    }
    this.nozzle = new THREE.Vector3(); this.aim = new THREE.Vector3(); this.group.traverse((q) => { q.frustumCulled = false; });
  }
  // r: rotation of each bone [x, y, z]; hips can also move
  pose(r, hip = [0, 0, 0]) {
    const A = new THREE.Matrix4(), e = new THREE.Euler(), v = new THREE.Vector3();
    for (let i = 0; i < PIVOT.length; i++) { const p = PIVOT[i], q = r[i] || [0, 0, 0]; A.makeRotationFromEuler(e.set(q[0], q[1], q[2], "YXZ")); v.set(...p).applyMatrix4(A); A.setPosition(p[0] - v.x, p[1] - v.y, p[2] - v.z); const b = this.bones[i]; PARENT[i] < 0 ? b.makeTranslation(...hip).multiply(A) : b.multiplyMatrices(this.bones[PARENT[i]], A); }
    for (const k in this.hold) for (const g of this.hold[k]) { g.matrix.copy(this.bones[k]); g.matrixWorldNeedsUpdate = true; }
  }
  // walking slowly along the row, spraying the trees on the left
  walk(dist, time, calm) {
    const f = dist * 6.4, s = Math.sin(f), c = Math.cos(f), sw = calm ? 0 : Math.sin(time * 1.55), pm = calm ? 0 : Math.sin(time * 3.4), kn = (a) => Math.max(0, Math.sin(a)) * 0.42 + 0.05;
    this.pose({ 0: [0.02, s * 0.05, 0], 1: [0.10, 0.42 + sw * 0.16 - s * 0.05, 0], 2: [0.02, 0.34 + sw * 0.12, 0], 3: [-0.62 - 0.10 * Math.cos(time * 1.55 * 2) * 0.5, 0.22 + sw * 0.16, 0.16], 4: [-0.72 + 0.10 * sw, 0, 0], 5: [0.10 - pm * 0.10, 0, -0.10], 6: [-0.92 - pm * 0.24, 0.10, 0.05], 7: [-s * 0.25, 0, 0], 8: [kn(f + 2.2), 0, 0], 9: [-0.05 + Math.max(0, -c) * 0.25 * (s < 0 ? 1 : 0.4), 0, 0], 10: [s * 0.25, 0, 0], 11: [kn(f + 2.2 + Math.PI), 0, 0], 12: [-0.05 + Math.max(0, c) * 0.25 * (s > 0 ? 1 : 0.4), 0, 0] }, [0, -0.022 - 0.014 * Math.cos(f * 2), 0]);
    if (this.pump) this.pump.rotation.x = -0.18 + pm * 0.20;
    this.group.updateMatrixWorld(true);
    if (this.tip) { const M = this.group.matrixWorld.clone().multiply(this.bones[4]); this.nozzle.copy(this.tip).applyMatrix4(M); this.aim.set(0.338, -1.1, 0.62).applyMatrix4(M).sub(this.nozzle).normalize(); this.bendHose(); }
  }
  bendHose() { // from the bottom of the tank to the grip
    const a = new THREE.Vector3(0.14, 1.02, -0.26).applyMatrix4(this.bones[1]), b = new THREE.Vector3(0.336, 0.87, 0.015).applyMatrix4(this.bones[4]); const now = performance.now(); if (this.hk && now - this.hk < 30) return; this.hk = now;
    const k = new Kit(); k.tube(PLASTIC, [0.02, 0.02, 0.022], [a.toArray(), [a.x + 0.10, a.y - 0.16, a.z - 0.02], [(a.x + b.x) / 2 + 0.08, Math.min(a.y, b.y) - 0.20, (a.z + b.z) / 2 - 0.06], [b.x + 0.01, b.y - 0.08, b.z - 0.12], b.toArray()], 0.0085, 24, 6); this.hose.geometry.dispose(); this.hose.geometry = k.mesh(this.plain).geometry;
  }
  // at the wheel of the tractor
  sit(time, dist) { const j = Math.sin(dist * 2.6) * 0.02, st = Math.sin(dist * 0.7) * 0.10; this.pose({ 0: [0, 0, 0], 1: [0.10 + j, 0, st * 0.2], 2: [-0.04 - j, Math.sin(time * 0.35) * 0.35, 0], 3: [-0.72 - st, -0.05, 0.02], 4: [-0.78, 0, 0], 5: [-0.72 + st, 0.05, -0.02], 6: [-0.78, 0, 0], 7: [-1.42, 0.14, 0.05], 8: [1.05, 0, 0], 9: [0.25, 0, 0], 10: [-1.42, -0.14, -0.05], 11: [1.05, 0, 0], 12: [0.25, 0, 0] }); }
}
export const buildBody = meshBody;
