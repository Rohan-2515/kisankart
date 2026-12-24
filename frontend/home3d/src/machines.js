// The red tractor with its cultivator, the open well, and the borewell filling its tank.
import * as THREE from "three";
import { COMMON, SHADOW } from "./glsl.js";
import { rng } from "./orchard.js";
import { Kit, solidMaterial, PAINT, RUBBER, STEEL, STONE, CONCRETE, WOOD, PLASTIC, LAMP, IRON, SHEET, BRICK } from "./solid.js";

const RED = [0.42, 0.022, 0.016], GREY = [0.085, 0.088, 0.092], BLACK = [0.016, 0.016, 0.017], CREAM = [0.62, 0.55, 0.42], TYRE = [0.022, 0.021, 0.020], IRONC = [0.11, 0.095, 0.085];

function wheel(mat, R, W, rim, lugs) {
  const k = new Kit(), ax = new THREE.Matrix4().makeRotationX(Math.PI / 2), h = W / 2;
  k.lathe(RUBBER, TYRE, [[rim, -h * 0.78], [rim + 0.02, -h * 0.92], [R * 0.80, -h * 1.02], [R * 0.93, -h * 0.90], [R * 0.965, -h * 0.55], [R * 0.972, 0], [R * 0.965, h * 0.55], [R * 0.93, h * 0.90], [R * 0.80, h * 1.02], [rim + 0.02, h * 0.92], [rim, h * 0.78]], ax, 56);
  if (lugs) for (let i = 0; i < lugs; i++) for (const s of [-1, 1]) { const a = ((i + (s > 0 ? 0.5 : 0)) / lugs) * 6.283, m = new THREE.Matrix4().makeRotationZ(a).multiply(new THREE.Matrix4().makeTranslation(0, R * 0.965, s * h * 0.50)).multiply(new THREE.Matrix4().makeRotationY(s * 0.75)); const g = new THREE.BoxGeometry(0.052, 0.055, W * 0.66); k.add(g, RUBBER, TYRE, m); }
  else for (const z of [-0.5, 0, 0.5]) k.lathe(RUBBER, TYRE, [[R * 0.94, z * W * 0.55 - 0.014], [R, z * W * 0.55 - 0.008], [R, z * W * 0.55 + 0.008], [R * 0.94, z * W * 0.55 + 0.014]], ax, 56);
  k.lathe(PAINT, CREAM, [[rim + 0.012, -h * 0.80], [rim - 0.02, -h * 0.72], [rim - 0.035, -h * 0.1], [rim - 0.035, h * 0.1], [rim - 0.02, h * 0.72], [rim + 0.012, h * 0.80]], ax, 40);
  k.lathe(PAINT, CREAM, [[0.03, 0.03], [rim * 0.35, 0.035], [rim * 0.55, 0.075], [rim * 0.98, 0.03]], ax, 40); k.lathe(IRON, IRONC, [[0, 0.11], [0.05, 0.11], [0.06, 0.03], [0.10, 0.03]], ax, 20); k.lathe(IRON, IRONC, [[0, -0.09], [0.07, -0.09], [0.08, 0.0]], ax, 20);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283; k.rod(IRON, IRONC, [Math.cos(a) * rim * 0.45, Math.sin(a) * rim * 0.45, 0.04], [Math.cos(a) * rim * 0.45, Math.sin(a) * rim * 0.45, 0.085], 0.014, 0.014, 6); }
  const m = k.mesh(mat); m.frustumCulled = false; return m;
}

// Drives towards +x. The rear axle is at x = 0.
export function buildTractor(U) {
  const g = new THREE.Group(), body = new THREE.Group(), mat = solidMaterial(U), k = new Kit(); mat.uniforms.uTint = { value: new THREE.Vector3(1, 1, 1) };
  const RR = 0.72, FR = 0.40, WB = 1.92;
  // bonnet: a loft of rounded sections, lower and narrower towards the nose
  { const P = [], N = 20, S = 10; const sec = (u) => { const w = 0.285 - 0.035 * u * u - (u > 0.93 ? 0.05 * ((u - 0.93) / 0.07) ** 2 : 0), top = 1.33 - 0.10 * u * u - (u > 0.9 ? 0.09 * ((u - 0.9) / 0.1) ** 2 : 0), bot = 0.88 + 0.02 * u; return { w, top, bot, x: 0.74 + u * 1.42 }; };
    const pos = [], idx = []; for (let i = 0; i <= S; i++) { const s = sec(i / S); for (let j = 0; j <= N; j++) { const a = (j / N) * Math.PI, c = Math.cos(a), q = Math.sin(a), e = 0.42; pos.push(s.x, s.bot + (s.top - s.bot) * Math.pow(q, e), Math.sign(c) * Math.pow(Math.abs(c), e) * s.w); } }
    for (let i = 0; i < S; i++) for (let j = 0; j < N; j++) { const a = i * (N + 1) + j, b = a + N + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); q.computeVertexNormals(); k.add(q, PAINT, RED); }
  k.box(PAINT, BLACK, 0.03, 0.34, 0.36, 2.155, 1.015, 0, 0.03); for (let i = 0; i < 9; i++) k.box(STEEL, [0.24, 0.24, 0.24], 0.012, 0.012, 0.32, 2.175, 0.88 + i * 0.034, 0, 0.005); k.box(PAINT, CREAM, 0.02, 0.30, 0.022, 2.178, 1.02, 0, 0.008);
  for (const s of [-1, 1]) { k.rod(LAMP, [0.55, 0.52, 0.45], [2.10, 1.13, s * 0.165], [2.185, 1.13, s * 0.165], 0.062, 0.066, 20); k.rod(STEEL, [0.3, 0.3, 0.3], [2.06, 1.13, s * 0.165], [2.176, 1.13, s * 0.165], 0.071, 0.073, 20);
    for (let i = 0; i < 6; i++) k.box(PAINT, BLACK, 0.17, 0.016, 0.01, 1.05 + i * 0.012, 0.99 + i * 0.034, s * 0.282, 0.004); k.box(PAINT, CREAM, 0.95, 0.035, 0.008, 1.42, 0.965, s * 0.278, 0.004); }
  // engine, gearbox, front axle
  k.box(IRON, GREY, 0.95, 0.40, 0.30, 1.30, 0.72, 0, 0.03); for (let i = 0; i < 4; i++) k.box(IRON, IRONC, 0.12, 0.22, 0.36, 0.95 + i * 0.19, 0.80, 0, 0.02); k.rod(IRON, IRONC, [1.80, 0.72, -0.12], [1.80, 0.72, 0.12], 0.11, 0.11, 18); k.rod(PLASTIC, [0.35, 0.28, 0.06], [1.05, 0.62, 0.17], [1.05, 0.80, 0.17], 0.045, 0.045, 14);
  k.box(IRON, GREY, 1.05, 0.38, 0.34, 0.38, 0.66, 0, 0.05); k.rod(IRON, GREY, [0, RR, -0.62], [0, RR, 0.62], 0.10, 0.10, 16); k.box(IRON, GREY, 0.26, 0.24, 0.28, 2.0, 0.60, 0, 0.03); k.rod(IRON, GREY, [WB, 0.47, -0.52], [WB, 0.47, 0.52], 0.045, 0.045, 12); k.rod(IRON, GREY, [WB, 0.40, -0.60], [WB, 0.40, 0.60], 0.03, 0.03, 10);
  // exhaust
  k.rod(IRON, [0.05, 0.045, 0.042], [1.62, 1.20, 0.17], [1.62, 1.44, 0.17], 0.028, 0.028, 12); k.rod(IRON, [0.06, 0.045, 0.036], [1.62, 1.44, 0.17], [1.62, 1.78, 0.17], 0.048, 0.048, 14); k.rod(IRON, [0.05, 0.04, 0.036], [1.62, 1.78, 0.17], [1.60, 1.98, 0.17], 0.026, 0.026, 12);
  // dashboard, steering column, footplates
  k.box(PAINT, RED, 0.16, 0.46, 0.44, 0.70, 1.10, 0, 0.04); k.box(PLASTIC, BLACK, 0.05, 0.20, 0.34, 0.615, 1.26, 0, 0.02, 0, 0, 0.35); k.rod(IRON, BLACK, [0.66, 1.22, 0], [0.47, 1.36, 0], 0.018);
  for (const s of [-1, 1]) { k.box(IRON, GREY, 0.62, 0.03, 0.26, 0.52, 0.56, s * 0.31, 0.01); k.box(PLASTIC, BLACK, 0.09, 0.02, 0.09, 0.72, 0.68, s * 0.24, 0.008, 0, 0, 0.6); }
  // mudguards: curved plates over the rear wheels, joined by the deck behind the seat
  for (const s of [-1, 1]) { const q = new THREE.CylinderGeometry(RR + 0.085, RR + 0.085, 0.36, 26, 1, true, Math.PI * 0.51, Math.PI * 0.86); k.add(q, PAINT, RED, new THREE.Matrix4().makeTranslation(0, RR, s * 0.60).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)));
    const sh = new THREE.Shape(); sh.absarc(0, 0, RR + 0.085, -0.02, Math.PI * 0.86, false); sh.lineTo(Math.cos(Math.PI * 0.86) * 0.35, 0.12); sh.lineTo(0.30, 0.02); k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false, curveSegments: 24 }), PAINT, RED, k.at(0, RR, s * 0.42 - 0.006));
    k.box(LAMP, [0.35, 0.02, 0.01], 0.02, 0.06, 0.10, -0.76, 1.02, s * 0.60, 0.008); }
  // seat, roll bar
  k.box(PLASTIC, BLACK, 0.40, 0.09, 0.42, 0.10, 1.05, 0, 0.04); k.box(PLASTIC, BLACK, 0.09, 0.30, 0.40, -0.10, 1.22, 0, 0.04, 0, 0, 0.15); k.rod(IRON, BLACK, [0.10, 0.82, 0], [0.10, 1.02, 0], 0.05);
  k.tube(PAINT, BLACK, [[-0.30, 0.85, -0.44], [-0.32, 1.6, -0.43], [-0.33, 2.02, -0.36], [-0.33, 2.10, 0], [-0.33, 2.02, 0.36], [-0.32, 1.6, 0.43], [-0.30, 0.85, 0.44]], 0.028, 40, 10);
  // the cultivator: a red frame with two rows of springy tines
  for (const x of [-1.15, -1.62]) k.box(PAINT, [0.05, 0.13, 0.30], 0.07, 0.07, 1.90, x, 0.60, 0, 0.012); for (const z of [-0.9, -0.3, 0.3, 0.9]) k.box(PAINT, [0.05, 0.13, 0.30], 0.52, 0.06, 0.05, -1.385, 0.60, z, 0.01);
  k.rod(IRON, GREY, [-0.18, 0.55, -0.26], [-1.15, 0.58, -0.40], 0.025); k.rod(IRON, GREY, [-0.18, 0.55, 0.26], [-1.15, 0.58, 0.40], 0.025); k.rod(PAINT, RED, [-0.25, 0.98, 0], [-1.18, 1.08, 0], 0.024); k.rod(PAINT, [0.05, 0.13, 0.30], [-1.15, 0.60, -0.3], [-1.18, 1.08, 0], 0.024); k.rod(PAINT, [0.05, 0.13, 0.30], [-1.15, 0.60, 0.3], [-1.18, 1.08, 0], 0.024);
  for (let i = 0; i < 9; i++) { const x = i % 2 ? -1.62 : -1.15, z = -0.84 + i * 0.21; k.tube(IRON, IRONC, [[x, 0.62, z], [x - 0.17, 0.56, z], [x - 0.20, 0.34, z], [x - 0.05, 0.10, z], [x + 0.10, -0.06, z]], 0.017, 12, 6); }
  const main = k.mesh(mat); body.add(main);
  const sk = new Kit(); sk.add(new THREE.TorusGeometry(0.185, 0.014, 10, 36), PLASTIC, BLACK); for (let i = 0; i < 3; i++) sk.rod(STEEL, [0.2, 0.2, 0.2], [0, 0, 0], [Math.cos(i * 2.094 + 0.5) * 0.18, Math.sin(i * 2.094 + 0.5) * 0.18, 0], 0.008); const steer = new THREE.Group(), sm = sk.mesh(mat); steer.add(sm); steer.position.set(0.46, 1.37, 0); steer.rotation.set(0, Math.PI / 2, 0); steer.rotateX(-0.95 + Math.PI / 2 - 0.35); body.add(steer);
  g.add(body);
  const wheels = []; for (const s of [-1, 1]) { const r = wheel(mat, RR, 0.34, 0.42, 18), f = wheel(mat, FR, 0.18, 0.21, 0); r.position.set(0, RR, s * 0.60); f.position.set(WB, FR, s * 0.62); if (s < 0) { r.rotation.y = Math.PI; f.rotation.y = Math.PI; } const rg = new THREE.Group(), fg = new THREE.Group(); rg.position.copy(r.position); fg.position.copy(f.position); r.position.set(0, 0, 0); f.position.set(0, 0, 0); rg.add(r); fg.add(f); g.add(rg, fg); wheels.push([rg, RR], [fg, FR]); }
  g.traverse((o) => { o.frustumCulled = false; });
  return { group: g, body, steer: sm, roll(dist, time, run) { for (const [w, r] of wheels) w.rotation.z = -dist / r; const v = run ? 1 : 0; body.position.y = Math.sin(time * 47) * 0.0022 * v + Math.sin(dist * 2.6) * 0.010; body.rotation.z = Math.sin(dist * 1.9) * 0.007; body.rotation.x = Math.sin(dist * 1.3 + 1) * 0.010; sm.rotation.z = Math.sin(dist * 0.7) * 0.10; } };
}

/* soft round puffs: dust behind the tractor, smoke from the pipe, spray from the lance, splashes at the pump */
export function buildPuffs(U, n, code, own = {}) {
  const rand = rng(n), d = new Float32Array(n * 4); for (let i = 0; i < d.length; i++) d[i] = rand();
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute("iR", new THREE.InstancedBufferAttribute(d, 4)); g.instanceCount = n;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: Object.assign({}, U, own), transparent: true, depthWrite: false,
    vertexShader: COMMON + `attribute vec4 iR;varying vec2 vU;varying vec4 vC;varying vec3 vW;varying float vR;${Object.keys(own).map((k) => `uniform ${own[k].value.isVector3 ? "vec3" : "float"} ${k};`).join("")}
      void main(){vec3 p=vec3(0.);float s=.1;vec4 c=vec4(1.);vR=iR.w;${code}
      vec3 rgt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),upw=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vU=position.xy;vC=c;vW=p+(rgt*position.x+upw*position.y)*s;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + SHADOW + `varying vec2 vU;varying vec4 vC;varying vec3 vW;varying float vR;void main(){float r=length(vU);if(r>1.)discard;float a=vC.a*pow(1.-r*r,1.5)*(vR<0.?1.:.45+.9*vn(vU*1.7+vR*40.+uTime*.12));if(a<.003)discard;
      vec3 v=normalize(vW-cameraPosition);float k,m=mapShade(vW,.004,.002,k);float vis=mix(gridShade(vW),m,k);
      vec3 o=vC.rgb*(uAmb*1.7+uSunCol*vis*(.34+1.5*pow(max(dot(v,uSun),0.),6.)));gl_FragColor=vec4(fogged(o,vW),a);}`,
  }));
  m.frustumCulled = false; m.renderOrder = 5; return m;
}

export const WELL = [-13, 16], BORE = [13, 15.5];
export function buildYard(U) {
  const g = new THREE.Group(), mat = solidMaterial(U), rand = rng(31);
  // ---- the well
  const w = new Kit(), st = [0.27, 0.215, 0.165];
  w.lathe(STONE, st, [[1.62, -5.2], [1.62, 0.78], [1.60, 0.84]], null, 72); w.lathe(STONE, st, [[2.05, -0.1], [2.05, 0.84]], null, 72); w.lathe(CONCRETE, [0.36, 0.32, 0.27], [[1.585, 0.80], [1.585, 0.885], [1.60, 0.90], [2.08, 0.90], [2.095, 0.885], [2.095, 0.82], [2.05, 0.81]], null, 72);
  w.lathe(CONCRETE, [0.30, 0.25, 0.20], [[2.05, 0.05], [2.75, 0.035], [2.80, -0.05]], null, 72);
  for (const s of [-1, 1]) { w.rod(WOOD, [0.20, 0.125, 0.07], [s * 1.83, 0.5, 0], [s * 1.80, 2.72, 0], 0.085, 0.070, 12); w.rod(WOOD, [0.20, 0.125, 0.07], [s * 1.81, 1.95, 0], [s * 1.15, 2.62, 0], 0.045, 0.040, 10); }
  w.rod(WOOD, [0.22, 0.14, 0.08], [-2.05, 2.70, 0], [2.05, 2.70, 0], 0.085, 0.080, 12);
  w.rod(IRON, IRONC, [0, 2.62, 0], [0, 2.36, 0], 0.016); w.box(IRON, IRONC, 0.02, 0.34, 0.07, -0.055, 2.28, 0); w.box(IRON, IRONC, 0.02, 0.34, 0.07, 0.055, 2.28, 0);
  // stone steps, brass pot
  w.lathe(STEEL, [0.50, 0.26, 0.075], [[0, 0], [0.09, 0], [0.155, 0.07], [0.165, 0.14], [0.12, 0.22], [0.075, 0.245], [0.075, 0.27], [0.115, 0.30], [0.11, 0.305], [0.065, 0.27]], w.at(1.28, 0.90, 1.32), 32); w.lathe(STEEL, [0.48, 0.25, 0.075], [[0, 0], [0.075, 0], [0.125, 0.055], [0.13, 0.11], [0.095, 0.17], [0.06, 0.19], [0.06, 0.21], [0.09, 0.235]], w.at(0.86, 0.90, 1.62), 28);
  const wm = w.mesh(mat); wm.position.set(WELL[0], 0, WELL[1]); g.add(wm);
  const pk = new Kit(); pk.lathe(IRON, IRONC, [[0.02, -0.035], [0.17, -0.035], [0.15, 0], [0.17, 0.035], [0.02, 0.035]], pk.at(0, 0, 0, 0, 0, Math.PI / 2), 28); for (let i = 0; i < 5; i++) pk.rod(IRON, IRONC, [0.038, 0, 0], [0.038, Math.cos(i * 1.257) * 0.15, Math.sin(i * 1.257) * 0.15], 0.012); const pulley = pk.mesh(mat); pulley.position.set(WELL[0], 2.17, WELL[1]); g.add(pulley);
  const rk = new Kit(); rk.rod(CLOTHROPE, [0.36, 0.27, 0.16], [0, 0, 0], [0, 1, 0], 0.013, 0.013, 7); const rope = rk.mesh(mat); g.add(rope); const rope2 = new THREE.Mesh(rope.geometry, mat); g.add(rope2);
  const bk = new Kit(); bk.lathe(STEEL, [0.27, 0.275, 0.28], [[0, 0], [0.115, 0], [0.155, 0.30], [0.165, 0.305], [0.15, 0.30], [0.112, 0.02]], null, 30); bk.tube(IRON, IRONC, [[-0.155, 0.29, 0], [-0.13, 0.45, 0], [0, 0.52, 0], [0.13, 0.45, 0], [0.155, 0.29, 0]], 0.007, 20, 6); const bucket = bk.mesh(mat); g.add(bucket);
  const water = (r, rect, own, code) => new THREE.Mesh(rect ? new THREE.PlaneGeometry(...rect, 48, 48).rotateX(-Math.PI / 2) : new THREE.CircleGeometry(r, 64).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: Object.assign({}, U, own),
    vertexShader: `varying vec3 vW;varying vec2 vL;void main(){vL=position.xz;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + SHADOW + `varying vec3 vW;varying vec2 vL;void main(){vec3 V=normalize(cameraPosition-vW);float t=uTime;float h=0.,foam=0.;${code}
      float ab=0.;vec3 N=bump(vec3(0.,1.,0.),vW,h,1.);vec3 R=reflect(-V,N);R.y=abs(R.y);float fr=.03+.97*pow(1.-max(dot(N,V),0.),5.);o1
      o+=uSunCol*vis*pow(max(dot(R,uSun),0.),160.)*3.;o=mix(o,(uAmb*1.6+uSunCol*vis*.7)*vec3(.80,.86,.88),foam);gl_FragColor=vec4(fogged(o,vW),1.);}`.replace("o1", own.uDeep
      ? `float vis=0.;vec2 q=vL+R.xz/max(R.y,.05)*4.3;float open=smoothstep(1.75,1.35,length(q));vec3 wall=vec3(.10,.080,.060)*(.4+.6*vn(vec2(atan(q.x,q.y)*5.7,length(q)*2.)))*(uAmb*.8+uSunCol*.05);vec3 o=mix(vec3(.010,.022,.020)*uAmb*3.,mix(wall,skyCol(R)*1.1,open),clamp(fr*2.2+.35,0.,1.));`
      : `float vis=sunVis(vW,1.);vec3 o=mix(vec3(.10,.17,.15)*(uAmb*1.5+uSunCol*vis*.55),skyCol(R),clamp(fr*1.3,0.,.95));`) }));
  const wells = water(1.62, null, { uDeep: { value: 1 } }, `for(int i=0;i<3;i++){float a=fract(t*.22+float(i)*.333);float r=length(vL-vec2(.05,.0));h+=sin((r-a*1.6)*34.)*exp(-pow((r-a*1.6)*6.,2.))*(1.-a)*.006;}h+=vn(vL*3.+t*.3)*.004;`); wells.position.set(WELL[0], -3.1, WELL[1]); g.add(wells);

  // ---- the borewell and its tank
  const b = new Kit(), con = [0.34, 0.315, 0.28], bx = 0, blue = [0.035, 0.105, 0.20];
  b.box(CONCRETE, con, 1.1, 0.16, 1.1, -1.9, 0.07, 0, 0.02); b.rod(IRON, blue, [-1.9, 0.1, 0], [-1.9, 0.72, 0], 0.115, 0.115, 24); b.rod(IRON, blue, [-1.9, 0.72, 0], [-1.9, 0.78, 0], 0.175, 0.175, 24); for (let i = 0; i < 6; i++) { const a = i * 1.047; b.rod(STEEL, [0.3, 0.3, 0.3], [-1.9 + Math.cos(a) * 0.145, 0.70, Math.sin(a) * 0.145], [-1.9 + Math.cos(a) * 0.145, 0.815, Math.sin(a) * 0.145], 0.013, 0.013, 6); }
  b.tube(IRON, blue, [[-1.9, 0.75, 0], [-1.9, 1.05, 0], [-1.86, 1.22, 0], [-1.72, 1.30, 0], [-1.4, 1.31, 0], [-0.75, 1.31, 0], [-0.52, 1.29, 0], [-0.40, 1.20, 0]], 0.052, 60, 16); for (const x of [-1.42, -0.98]) b.rod(IRON, blue, [x, 1.31, 0], [x + 0.035, 1.31, 0], 0.092, 0.092, 20); b.box(IRON, [0.28, 0.03, 0.02], 0.20, 0.16, 0.13, -1.20, 1.33, 0, 0.03); b.rod(STEEL, [0.3, 0.3, 0.3], [-1.20, 1.40, 0], [-1.20, 1.55, 0], 0.014); b.add(new THREE.TorusGeometry(0.095, 0.013, 8, 24), IRON, [0.30, 0.03, 0.02], b.at(-1.20, 1.55, 0, Math.PI / 2)); b.rod(IRON, [0.30, 0.03, 0.02], [-1.295, 1.55, 0], [-1.105, 1.55, 0], 0.008);
  b.tube(PLASTIC, BLACK, [[-1.98, 0.76, 0.05], [-2.02, 1.0, 0.1], [-2.3, 0.35, 0.3], [-2.7, 0.03, 0.4], [-3.1, 0.04, 0.35]], 0.012, 30, 6);
  // tank walls
  for (const [ww, dd, x, z] of [[3.2, 0.20, 0.8, -1.0], [3.2, 0.20, 0.8, 1.0], [0.20, 2.2, -0.7, 0], [0.20, 2.2, 2.3, 0]]) b.box(CONCRETE, con, ww, 0.86, dd, x, 0.41, z, 0.025); b.box(CONCRETE, con, 3.2, 0.1, 2.2, 0.8, 0.02, 0, 0.02);
  b.rod(PLASTIC, [0.42, 0.42, 0.40], [1.1, 0.24, 1.06], [1.1, 0.24, 1.42], 0.045, 0.045, 14); b.tube(PLASTIC, BLACK, [[2.4, 0.18, 0.2], [2.9, 0.06, 0.1], [3.2, 0.04, -3], [2.4, 0.04, -9], [0.4, 0.04, -13.6]], 0.034, 60, 10);
  const bm = b.mesh(mat); bm.position.set(BORE[0], 0, BORE[1]); g.add(bm);
  const pool = water(0, [2.82, 1.82], {}, `vec2 q=vL-vec2(-.98,0.);float r=length(q);for(int i=0;i<4;i++){float a=fract(t*.85+float(i)*.25);h+=sin((r-a*2.4)*30.)*exp(-pow((r-a*2.4)*5.,2.))*(1.-a)*.017;}h+=(vn(q*9.+t*2.)+vn(q*17.-t*3.))*.012*exp(-r*1.4);foam=smoothstep(.34,.05,r+(vn(q*16.+t*4.)-.5)*.30)*.85+smoothstep(.70,.78,vn(q*13.-q*t*.0+vec2(-t*1.3,t*.4)))*exp(-r*1.9)*.8;`); pool.position.set(BORE[0] + 0.8, 0.72, BORE[1]); g.add(pool);
  // the jet: a thick stream that breaks up as it falls
  const jp = []; for (let i = 0; i <= 12; i++) { const t = (i / 12) * 0.375; jp.push(new THREE.Vector3(-0.415 + 0.62 * t, 1.20 - 0.45 * t - 4.9 * t * t * 0.75, 0)); }
  const jet = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(jp), 40, 0.047, 18), new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide,
    vertexShader: COMMON + `varying vec3 vW,vN;varying vec2 vU;void main(){vU=uv;float n=vn(vec2(uv.y*9.,uv.x*7.-uTime*9.))-.5,m=vn(vec2(uv.y*21.+5.,uv.x*15.-uTime*14.))-.5;vec3 p=position+normal*(n*.040+m*.018)*smoothstep(0.,.5,uv.x)+normal*uv.x*.012;vN=normalize(normal+vec3(n,m,n*m)*1.3);vW=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + SHADOW + `varying vec3 vW,vN;varying vec2 vU;void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float st=vn(vec2(vU.y*26.,vU.x*8.-uTime*10.));N=normalize(N+(st-.5)*.8);float vis=sunVis(vW,1.);float f=.05+.95*pow(1.-max(dot(N,V),0.),3.);
      vec3 r=refract(-V,N,.75);vec3 th=mix(skyCol(normalize(vec3(r.x,abs(r.y)*.5+.05,r.z))),vec3(.10,.12,.10)*(uAmb*2.+uSunCol*.4),.45);vec3 o=mix(th,skyCol(normalize(vec3(reflect(-V,N).x,abs(reflect(-V,N).y),reflect(-V,N).z))),f);o=mix(o,(uAmb*1.7+uSunCol*vis*.9)*vec3(.82,.88,.90),smoothstep(.45,.85,st+vU.x*.38)*.75);o+=uSunCol*vis*pow(max(dot(N,normalize(V+uSun)),0.),70.)*1.6;gl_FragColor=vec4(fogged(o,vW),1.);}` })); jet.position.set(BORE[0], 0, BORE[1]); g.add(jet);
  const splash = buildPuffs(U, 150, `float a=fract(uTime*(1.5+iR.x)+iR.y);float an=iR.z*6.283,v=.35+.9*iR.x;p=vec3(${(BORE[0] - 0.18).toFixed(2)},.74,${BORE[1].toFixed(2)})+vec3(cos(an)*v*a*.45,(1.5+1.1*iR.w)*a*.5-4.9*a*a*.25,sin(an)*v*a*.45);s=iR.w<.25?.16:.010+.014*iR.x;c=vec4(vec3(.85,.9,.92),iR.w<.25?.10*(1.-a):.75*step(.72,p.y));vR=iR.w<.25?iR.w:-1.;`); g.add(splash);

  // ---- pump house, power pole, crates of picked fruit
  const h = new Kit(), br = [0.30, 0.115, 0.062]; h.box(BRICK, br, 2.6, 2.1, 2.2, 0, 1.05, 0, 0.01); h.box(SHEET, [0.36, 0.37, 0.38], 3.1, 0.02, 2.8, 0, 2.27, 0.05, 0.008, 0.10); h.box(CONCRETE, con, 2.7, 0.10, 2.3, 0, 2.12, 0, 0.01); h.box(WOOD, [0.10, 0.22, 0.25], 0.80, 1.75, 0.06, -0.55, 0.90, 1.10, 0.01); h.box(IRON, GREY, 0.90, 1.85, 0.05, -0.55, 0.93, 1.085, 0.01); h.box(IRON, IRONC, 0.55, 0.45, 0.05, 0.62, 1.35, 1.10, 0.01); for (let i = 0; i < 5; i++) h.rod(IRON, BLACK, [0.42 + i * 0.10, 1.14, 1.13], [0.42 + i * 0.10, 1.56, 1.13], 0.009, 0.009, 6); h.box(PAINT, [0.45, 0.46, 0.46], 0.34, 0.46, 0.16, 1.40, 1.35, 0.4, 0.01);
  const hm = h.mesh(mat); hm.position.set(19.2, 0, 14.2); hm.rotation.y = -0.18; g.add(hm);
  const pole = new Kit(), px = [23, 60, 98, -30, -68]; for (const x of px) { pole.rod(CONCRETE, [0.36, 0.34, 0.31], [x, 0, 11.6], [x, 7.6, 11.6], 0.13, 0.09, 10); pole.box(IRON, IRONC, 0.09, 0.09, 1.7, x, 7.2, 11.6); for (const z of [-0.75, 0, 0.75]) pole.rod(PLASTIC, [0.42, 0.40, 0.36], [x, 7.25, 11.6 + z], [x, 7.42, 11.6 + z], 0.035, 0.03, 8); }
  const sorted = [...px].sort((a, c) => a - c); for (let i = 0; i < sorted.length - 1; i++) for (const z of [-0.75, 0, 0.75]) { const a = sorted[i], c = sorted[i + 1]; pole.tube(IRON, BLACK, [[a, 7.42, 11.6 + z], [(a * 3 + c) / 4, 6.95, 11.6 + z], [(a + c) / 2, 6.78, 11.6 + z], [(a + c * 3) / 4, 6.95, 11.6 + z], [c, 7.42, 11.6 + z]], 0.011, 24, 4); } g.add(pole.mesh(mat));
  // drip lines along every row
  const dr = new Kit(); for (let i = -11; i < 11; i++) dr.rod(PLASTIC, BLACK, [i * 4.5 + 0.42, 0.014, 1.15], [i * 4.5 + 0.42, 0.014, -196], 0.011, 0.011, 6); dr.rod(PLASTIC, BLACK, [-49.4, 0.03, 1.15], [46, 0.03, 1.15], 0.02, 0.02, 8); g.add(dr.mesh(mat));
  g.traverse((o) => { o.frustumCulled = false; });
  // the bucket goes down, fills, and comes up again
  const place = (r, x, z, y0, y1) => { r.position.set(x, y0, z); r.scale.set(1, y1 - y0, 1); };
  return { group: g, jet, splash, run(time) { const a = 0.5 - 0.5 * Math.cos(time * 0.42), y = -2.9 + a * 3.35, sw = Math.sin(time * 1.7) * 0.03; bucket.position.set(WELL[0] + 0.165 + sw, y, WELL[1]); bucket.rotation.z = sw * 0.8; place(rope, WELL[0] + 0.165, WELL[1], y + 0.5, 2.17); place(rope2, WELL[0] - 0.165, WELL[1], -2.9, 2.17); pulley.rotation.x = y / 0.16; } };
}
const CLOTHROPE = WOOD;
