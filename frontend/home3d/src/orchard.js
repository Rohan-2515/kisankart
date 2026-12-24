// The 2-hectare pomegranate plot: 1,452 trees, their fruit, the soil, the grass and the drip lines.
import * as THREE from "three";
import { COMMON, SHADOW, GROUND, RIND, PLOT } from "./glsl.js";

// Small seeded random, so that the farm looks the same on every visit.
export function rng(seed) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/* a spray of narrow glossy leaves, painted once: red = tone, green = veins, blue = which side of the leaf, alpha = shape */
function leafTexture(maxAniso) {
  const S = 512, W = S * 2, rand = rng(12), make = () => { const c = document.createElement("canvas"); c.width = W; c.height = S; return c.getContext("2d", { willReadFrequently: true }); };
  const c = make(), a = make(); c.fillStyle = "rgb(120,40,128)"; c.fillRect(0, 0, W, S); a.fillStyle = "#000"; a.fillRect(0, 0, W, S);
  const twig = (x0, y0, x1, y1, w) => { for (const [g, col] of [[c, "rgb(30,20,128)"], [a, "#fff"]]) { g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } };
  const leaf = (x, y, ang, len, wid) => {
    const tone = 70 + rand() * 170, bend = (rand() - 0.5) * 0.3;
    for (const g of [c, a]) { g.save(); g.translate(x, y); g.rotate(ang); }
    const half = (g, s) => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(len * 0.25, s * wid * 1.15, len * 0.72, s * wid + bend * len * 0.2, len, bend * len * 0.3); g.quadraticCurveTo(len * 0.5, bend * len * 0.1, 0, 0); g.fill(); };
    a.fillStyle = "#fff"; half(a, 1); half(a, -1);
    c.fillStyle = `rgb(${tone | 0},40,215)`; half(c, 1); c.fillStyle = `rgb(${(tone * 0.86) | 0},40,40)`; half(c, -1);
    c.strokeStyle = `rgb(${tone | 0},230,128)`; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, bend * len * 0.1, len * 0.96, bend * len * 0.28); c.stroke();
    c.lineWidth = 0.8; c.strokeStyle = `rgb(${tone | 0},120,128)`; for (let k = 1; k < 8; k++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(len * k / 9, 0); c.lineTo(len * (k + 1.1) / 9, s * wid * 0.75); c.stroke(); }
    for (const g of [c, a]) g.restore();
  };
  const branch = (x, y, ang, len, n, L) => { const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len; twig(x, y, ex, ey, 3.4);
    for (let i = 0; i < n; i++) { const t = 0.10 + (i / n) * 0.9, px = x + (ex - x) * t, py = y + (ey - y) * t; for (const s of [-1, 1]) leaf(px, py, ang + s * (0.62 + rand() * 0.55) - s * t * 0.3, L * (0.75 + rand() * 0.45), L * (0.115 + rand() * 0.035)); }
    leaf(ex, ey, ang + (rand() - 0.5) * 0.3, L, L * 0.125); };
  branch(S / 2, S - 4, -Math.PI / 2, S * 0.70, 13, 86); branch(S / 2, S * 0.70, -2.25, S * 0.32, 7, 74); branch(S / 2, S * 0.62, -0.86, S * 0.34, 7, 74);
  // right half: the same twigs seen from further away, many small leaves
  for (let i = 0; i < 17; i++) { const a0 = -Math.PI / 2 + (rand() - 0.5) * 2.5, x = S * 1.5 + (rand() - 0.5) * 170, y = S * (0.36 + rand() * 0.56), l = 70 + rand() * 95; branch(Math.min(Math.max(x, S + 120), W - 120), y, a0, Math.min(l, y - 60 > 40 ? l : 40), 5, 44 + rand() * 12); }
  const cd = c.getImageData(0, 0, W, S).data, ad = a.getImageData(0, 0, W, S).data; for (let i = 0; i < cd.length; i += 4) cd[i + 3] = ad[i];
  const t = new THREE.DataTexture(new Uint8Array(cd.buffer.slice(0)), W, S, THREE.RGBAFormat); t.flipY = true; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = Math.min(4, maxAniso); t.needsUpdate = true; return t;
}

const TREE_VS = /* glsl */ `
attribute vec4 iT; attribute float iR; uniform vec4 uHand;
vec3 turnY(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(c*v.x+s*v.z,v.y,c*v.z-s*v.x);}
vec3 wind(vec3 w,float loose,float r){float g=vn(w.xz*.10-vec2(uTime*.5,uTime*.28));float a=g*g;
  w.x+=(a*.16+sin(uTime*1.7+w.z*.7+r*6.)*.018*(.4+g))*smoothstep(.3,2.6,w.y);
  w+=vec3(sin(uTime*(2.3+r*2.)+r*40.),cos(uTime*(2.9+r)+r*70.)*.7,sin(uTime*2.1+r*90.))*loose*(.25+a*1.6)*.030;
  return w;}
// light that still gets through the crown to this point
float crownShade(vec3 l,float s){vec3 q=(l-vec3(0.,1.52,0.))/vec3(1.48,1.36,1.48),d=uSun/vec3(1.48,1.36,1.48);float a=dot(d,d),b=dot(q,d),c=dot(q,q)-1.;float h=max(b*b-a*c,0.);float L=max((-b+sqrt(h))/a,0.);return exp(-L*1.55);}
`;

export function buildOrchard(U, gl) {
  const group = new THREE.Group(), rand = rng(9), tex = { uLeaf: { value: leafTexture(gl.capabilities.getMaxAnisotropy()) } };
  const LOD = [{ cards: 1200, size: 0.205, fruit: 24, seg: [14, 10] }, { cards: 500, size: 0.25, fruit: 24, seg: [7, 5] }, { cards: 150, size: 0.40, fruit: 22, seg: [4, 3] }];

  const leafMat = new THREE.ShaderMaterial({
    uniforms: Object.assign({}, U, tex), side: THREE.DoubleSide, alphaToCoverage: true,
    vertexShader: COMMON + TREE_VS + /* glsl */ `
      attribute vec3 aN; attribute vec4 aD; attribute vec2 aUv; varying vec3 vW,vN,vO; varying vec2 vU; varying vec4 vD; varying float vS;
      void main(){ vec3 l=turnY(position,iT.z)*vec3(1.,iR*.22+.90,1.)*iT.w; vec3 w=l+vec3(iT.x,0.,iT.y);
        vS=crownShade(l/iT.w,iR); vU=aUv; vD=vec4(aD.xyz,fract(aD.w+iR*7.)); w=wind(w,aD.x,aD.w);
        vec2 d=w.xz-uHand.xy;w.xz+=normalize(d+1e-4)*exp(-dot(d,d)*1.6)*uHand.z*.22;
        vO=normalize((l/iT.w-vec3(0.,1.25,0.))*vec3(1.,1.15,1.)); vN=turnY(aN,iT.z); vW=w;
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader: COMMON + SHADOW + /* glsl */ `
      uniform sampler2D uLeaf; varying vec3 vW,vN,vO; varying vec2 vU; varying vec4 vD; varying float vS;
      void main(){ vec4 t=texture2D(uLeaf,vU); vec2 dx=dFdx(vU*vec2(1024.,512.)),dy=dFdy(vU*vec2(1024.,512.));float mip=max(.5*log2(max(dot(dx,dx),dot(dy,dy))),0.);
        float al=t.a*(1.+mip*.28); if(uPass>.5){if(al<.45)discard;gl_FragColor=vec4(1.);return;}
        al=clamp((al-.5)/max(fwidth(al),.02)+.5,0.,1.); if(al<.05)discard;
        vec3 V=normalize(cameraPosition-vW),C=normalize(vN);float side=dot(C,V)<0.?-1.:1.;C*=side;
        vec3 N=normalize(C*.75+vO*.80+cross(C,vec3(0.,1.,0.))*(t.b-.5)*.9);
        float sick=sickAt(vW.xz)*(.55+.45*vD.w);
        vec3 c=mix(vec3(.018,.062,.012),vec3(.058,.150,.024),t.r*.75+.25*vD.w); c=mix(c,vec3(.090,.185,.038),smoothstep(.75,1.,vD.y)*.5);
        c=mix(c,vec3(.20,.075,.028),step(.90,vD.w)*smoothstep(.45,1.,1.-vU.y)*.55*vD.y); // young copper leaves at the tips
        c=mix(c,c*1.6+vec3(.02,.025,.008),t.g*.35); c=mix(c,vec3(.21,.155,.035)*(.5+t.r*.8),sick*.62); c*=.86+.28*vn(vW.xz*.23);
        float ao=mix(.20,1.,vD.z)*mix(.55,1.,smoothstep(.2,1.5,vW.y));
        float k,m=mapShade(vW,.0011,.0022,k); float sh=mix(vS,m*mix(vS,1.,.45),k)*cloudShade(vW.xz)*mix(1.,smoothstep(0.,2.1,vW.y),smoothstep(.30,.08,uSun.y)*.75);
        float dif=max(dot(N,uSun),0.); float thru=pow(max(dot(-V,uSun),0.),3.)*.8+max(dot(-N,uSun),0.)*.5;
        vec3 o=c*(uAmb*(.85+.55*N.y)*1.55*ao+uSunCol*sh*dif*.80*mix(.6,1.,ao));
        o+=c*vec3(1.20,1.50,.42)*uSunCol*sh*thru*.75;
        vec3 H=normalize(V+uSun);o+=uSunCol*sh*pow(max(dot(N,H),0.),30.)*.075*(1.+uWet*1.5)+skyCol(reflect(-V,N))*(.016+.10*pow(1.-max(dot(N,V),0.),4.))*ao*(1.+uWet);
        gl_FragColor=vec4(fogged(o,vW),al); }`,
  });
  const solidMat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: COMMON + TREE_VS + /* glsl */ `
      attribute vec3 aN,aP; attribute vec4 aD; varying vec3 vW,vN,vP; varying vec4 vD; varying float vS,vR;
      void main(){ vec3 l=turnY(position,iT.z)*vec3(1.,iR*.22+.90,1.)*iT.w; vec3 w=l+vec3(iT.x,0.,iT.y); vS=crownShade(l/iT.w,iR); vR=iR; vP=aP; vD=aD; if(aD.x>.5)w=wind(w,.35,aD.y); vN=turnY(aN,iT.z); vW=w;
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader: COMMON + SHADOW + RIND + /* glsl */ `
      varying vec3 vW,vN,vP; varying vec4 vD; varying float vS,vR;
      void main(){ if(uPass>.5){gl_FragColor=vec4(1.);return;}
        vec3 V=normalize(cameraPosition-vW),N=normalize(vN); vec3 c; float gl=0.,d=length(cameraPosition-vW);
        float k,m=mapShade(vW,.0011,.0022,k); float sh=mix(vS,m*mix(vS,1.,.5),k)*cloudShade(vW.xz);
        if(vD.x>.5){ float h; c=rind(vP,vD.y,smoothstep(9.,3.,d),h); float sick=sickAt(vW.xz); float sp=smoothstep(.50,.62,n3(vP*3.2+vD.y*20.)+sick*.16-.12);
          c=mix(c,mix(vec3(.09,.030,.014),vec3(.020,.012,.008),sp),sick*(.35+.65*sp)); c*=(.80+.4*fract(vD.y*17.))*mix(1.,1.35,smoothstep(5.,25.,d)); gl=1.-sick*.6; }
        else { float b=fbm(vec2(atan(vP.x,vP.z)*3.,vP.y*9.)+vD.y*9.); c=mix(vec3(.060,.043,.030),vec3(.16,.125,.090),b); }
        float dif=max(dot(N,uSun)*.8+.2,0.);
        vec3 o=c*(uAmb*(.85+.45*N.y)*1.5*vD.z+uSunCol*sh*dif*.80+uSunCol*vec3(.30,.16,.09)*max(-N.y,0.)*.16);
        o+=(uSunCol*sh*pow(max(dot(N,normalize(V+uSun)),0.),60.)*.14*smoothstep(12.,3.,d)+skyCol(reflect(-V,N))*(.020+.15*pow(1.-max(dot(N,V),0.),5.))*vD.z)*gl;
        gl_FragColor=vec4(fogged(o,vW),1.); }`,
  });

  // two different trees, each in three levels of detail
  const fruitGeo = (nu, nv) => { const p = [], n = [], i = []; for (let a = 0; a <= nv; a++) for (let b = 0; b <= nu; b++) { const f = (a / nv) * Math.PI, t = (b / nu) * 6.283, w = 1 + 0.03 * Math.cos(6 * t) * Math.sin(f) ** 2, v = [Math.cos(t) * Math.sin(f) * w, -Math.cos(f) * 0.92 - (a === 0 ? 0.16 : 0), Math.sin(t) * Math.sin(f) * w]; p.push(...v); n.push(...v); } for (let a = 0; a < nv; a++) for (let b = 0; b < nu; b++) { const q = a * (nu + 1) + b; i.push(q, q + 1, q + nu + 1, q + 1, q + nu + 2, q + nu + 1); } return { p, n, i }; };
  const protos = [];
  for (let k = 0; k < 2; k++) {
    const lumps = []; // branches end in lumps of leaves, that is what gives a tree its broken outline
    for (let i = 0; i < 26; i++) { const a = i * 2.4 + rand(), y = -0.72 + 1.62 * ((i + 0.5) / 26), r = Math.sqrt(Math.max(1 - y * y * 0.92, 0)) * (0.80 + rand() * 0.22); lumps.push([Math.cos(a) * r * 1.16, 1.48 + y * 1.16 + (rand() - 0.5) * 0.12, Math.sin(a) * r * 1.16, 0.34 + rand() * 0.16]); }
    const cards = [];
    for (let i = 0; i < 1200; i++) {
      const L = lumps[i % 26], u = rand() * 2 - 1, t = rand() * 6.283, s = Math.sqrt(1 - u * u), q = Math.pow(rand(), 0.45) * L[3] * 1.12, inner = i % 9 === 0 ? 0.55 : 1;
      const p = new THREE.Vector3(L[0] * inner + Math.cos(t) * s * q, L[1] * (inner < 1 ? 0.92 : 1) + u * q * 0.85, L[2] * inner + Math.sin(t) * s * q); if (p.y < 0.28) p.y = 0.28 + rand() * 0.2;
      const out = new THREE.Vector3(p.x, (p.y - 1.1) * 0.8, p.z), r = out.length(); out.normalize();
      const dir = out.clone().multiplyScalar(0.9).add(new THREE.Vector3((rand() - 0.5) * 1.1, 0.15 + (rand() - 0.6) * 1.0, (rand() - 0.5) * 1.1)).normalize();
      const nor = new THREE.Vector3(rand() - 0.5, rand() * 0.9 + 0.1, rand() - 0.5).addScaledVector(out, 0.8); nor.addScaledVector(dir, -nor.dot(dir)).normalize();
      cards.push({ p, dir, nor, side: new THREE.Vector3().crossVectors(dir, nor), ao: Math.min(1, Math.max(0, (r - 0.45) / 0.85)), r: rand(), s: 0.8 + rand() * 0.45 });
    }
    const spots = []; for (let i = 0; i < 24; i++) { const a = i * 2.399 + 0.4, y = 0.55 + 1.55 * rand(), r = (1.30 - Math.abs(y - 1.4) * 0.36) * (0.94 + rand() * 0.10); spots.push([Math.cos(a) * r, y, Math.sin(a) * r, 0.040 + rand() * 0.014, rand()]); }
    const stems = []; for (let i = 0; i < 4; i++) { const a = i * 1.6 + rand(), l = lumps[(i * 6 + 3) % 26]; stems.push(new THREE.CatmullRomCurve3([new THREE.Vector3(Math.cos(a) * 0.06, -0.05, Math.sin(a) * 0.06), new THREE.Vector3(Math.cos(a) * 0.20, 0.5, Math.sin(a) * 0.20), new THREE.Vector3(l[0] * 0.5, 0.95 + rand() * 0.3, l[2] * 0.5), new THREE.Vector3(l[0] * 0.95, l[1], l[2] * 0.95)])); }
    const twigs = lumps.map((l) => new THREE.CatmullRomCurve3([new THREE.Vector3(l[0] * 0.24, 0.62 + rand() * 0.3, l[2] * 0.24), new THREE.Vector3(l[0] * 0.62, (l[1] + 0.9) * 0.52, l[2] * 0.62), new THREE.Vector3(l[0], l[1], l[2])]));

    protos.push(LOD.map((o, li) => {
      const pos = [], nor = [], d = [], uv = [], idx = [];
      for (let i = 0; i < o.cards; i++) { const c = cards[i], s = o.size * c.s, b = pos.length / 3, S = li ? 1 : 2; // near cards are bent, so that no leaf looks like flat paper
        for (let j = 0; j <= S; j++) for (const x of [-1, 1]) { const t = j / S, droop = -t * t * 0.35 * s; pos.push(c.p.x + c.side.x * x * s * 0.62 + c.dir.x * (t * 1.35 - 0.3) * s + c.nor.x * droop, c.p.y + c.side.y * x * s * 0.62 + c.dir.y * (t * 1.35 - 0.3) * s + c.nor.y * droop, c.p.z + c.side.z * x * s * 0.62 + c.dir.z * (t * 1.35 - 0.3) * s + c.nor.z * droop); nor.push(c.nor.x + c.dir.x * t * 0.5, c.nor.y + c.dir.y * t * 0.5, c.nor.z + c.dir.z * t * 0.5); d.push(li === 2 ? 0 : 0.3 + t, Math.min(1, c.p.y / 2.4), c.ao, c.r); uv.push((x * 0.49 + 0.5 + (li ? 1 : 0)) * 0.5, t); }
        for (let j = 0; j < S; j++) { const q = b + j * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
      const sp = { p: [], n: [], d: [], q: [], i: [] }, F = fruitGeo(...o.seg);
      for (let i = 0; i < o.fruit; i++) { const f = spots[i], b = sp.p.length / 3, R = f[3] * (li === 2 ? 2.3 : li ? 1.15 : 1); for (let j = 0; j < F.p.length; j += 3) { sp.p.push(f[0] + F.p[j] * R, f[1] + F.p[j + 1] * R, f[2] + F.p[j + 2] * R); sp.n.push(F.n[j], F.n[j + 1], F.n[j + 2]); sp.q.push(F.p[j], F.p[j + 1], F.p[j + 2]); sp.d.push(1, f[4], 0.9, 0); } F.i.forEach((x) => sp.i.push(b + x)); }
      const tube = (curve, r0, r1, S, R) => { const f = curve.computeFrenetFrames(S, false), b = sp.p.length / 3; for (let i = 0; i <= S; i++) { const c = curve.getPointAt(i / S), r = r0 + (r1 - r0) * (i / S); for (let j = 0; j < R; j++) { const a = (j / R) * 6.283, n = f.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(f.binormals[i], Math.sin(a)); sp.p.push(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r); sp.n.push(n.x, n.y, n.z); sp.q.push(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r); sp.d.push(0, 0.3, 0.35 + 0.3 * (c.y > 1.6), 0); } } for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) { const a = b + i * R + j, e = b + i * R + ((j + 1) % R); sp.i.push(a, a + R, e, e, a + R, e + R); } };
      stems.forEach((c) => tube(c, 0.052, 0.012, li ? 4 : 10, li ? 4 : 7)); if (li < 2) twigs.forEach((c) => tube(c, 0.016, 0.004, li ? 3 : 7, li ? 3 : 5));
      const mk = (p, n, dd, extra, ix, mat) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("aN", new THREE.Float32BufferAttribute(n, 3)); g.setAttribute("aD", new THREE.Float32BufferAttribute(dd, 4)); g.setAttribute(extra[0], new THREE.Float32BufferAttribute(extra[1], extra[2])); g.setIndex(ix);
        const m = new THREE.Mesh(g, mat); m.frustumCulled = false; group.add(m); return g; };
      const cap = li === 0 ? 40 : li === 1 ? 260 : 760, iT = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4), iR = new THREE.InstancedBufferAttribute(new Float32Array(cap), 1); iT.setUsage(THREE.DynamicDrawUsage); iR.setUsage(THREE.DynamicDrawUsage);
      const gs = [mk(pos, nor, d, ["aUv", uv, 2], idx, leafMat), mk(sp.p, sp.n, sp.d, ["aP", sp.q, 3], sp.i, solidMat)]; gs.forEach((g) => { g.setAttribute("iT", iT); g.setAttribute("iR", iR); });
      return { gs, iT, iR, cap, n: 0 };
    }));
  }

  const trees = []; for (let i = 0; i < PLOT.rows; i++) for (let j = 0; j < PLOT.trees; j++) trees.push({ x: (PLOT.first + i) * PLOT.gap + (rand() - 0.5) * 0.22, z: -j * PLOT.step + (rand() - 0.5) * 0.26, a: rand() * 6.283, s: 0.90 + rand() * 0.20, r: rand(), k: (rand() * 2) | 0 });
  const hero = trees.find((t) => Math.abs(t.x) < 0.2 && t.z > -0.3); hero.x = hero.z = 0; hero.s = 1; hero.r = 0.5; hero.k = 0; hero.a = 0.6;

  const fwd = new THREE.Vector3();
  // which trees are in view, and how much detail each one needs from here
  function update(cam, share) {
    cam.getWorldDirection(fwd); const P = cam.position, near = 6 + 6 * share, mid = 17 + 25 * share, half = Math.tan((cam.fov * Math.PI) / 360), slope = Math.hypot(half, half * cam.aspect) * 1.15;
    protos.forEach((p) => p.forEach((l) => { l.n = 0; }));
    for (const t of trees) {
      const x = t.x - P.x, y = 1.4 - P.y, z = t.z - P.z, d = Math.sqrt(x * x + y * y + z * z), ahead = x * fwd.x + y * fwd.y + z * fwd.z;
      if (d > 7 && (ahead < 0 || Math.sqrt(Math.max(d * d - ahead * ahead, 0)) > ahead * slope + 2.6)) continue;
      let li = d < near ? 0 : d < mid ? 1 : 2, L = protos[t.k][li]; while (L.n >= L.cap && li < 2) L = protos[t.k][++li]; if (L.n >= L.cap) continue;
      L.iT.array.set([t.x, t.z, t.a, t.s], L.n * 4); L.iR.array[L.n] = t.r; L.n++;
    }
    protos.forEach((p) => p.forEach((L) => { L.iT.clearUpdateRanges(); L.iT.addUpdateRange(0, L.n * 4); L.iR.clearUpdateRanges(); L.iR.addUpdateRange(0, L.n); L.iT.needsUpdate = L.iR.needsUpdate = true; L.gs.forEach((g) => { g.instanceCount = L.n; }); }));
  }
  return { group, update, count: trees.length };
}

/* the soil, from the drip line under your feet to the fields on the horizon */
export function buildGround(U) {
  const g = new THREE.PlaneGeometry(1800, 1800).rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + SHADOW + GROUND + /* glsl */ `
      varying vec3 vW;
      void main(){ vec2 p=vW.xz; if(length(p-vec2(-13.,16.))<1.62)discard; if(uPass>.5){gl_FragColor=vec4(1.);return;}
        vec3 V=normalize(cameraPosition-vW);float d=length(cameraPosition-vW),near=smoothstep(26.,4.,d),fine=smoothstep(8.,1.5,d);
        float a=fbm(p*.6),b=fbm(p*5.),e=near>.01?vn(p*23.):.5,f=fine>.01?vn(p*71.):.5;
        vec3 soil=mix(vec3(.130,.066,.034),vec3(.225,.128,.072),a*.7+b*.5-.08);
        vec4 q=plotMix(p);vec3 c=soil;float h=b*.055+e*.014*near+f*.0045*fine,wet=q.z*.85;
        vec3 grass=mix(vec3(.030,.084,.016),vec3(.080,.150,.030),a*.8+b*.4);
        c=mix(c,grass*(.65+.7*b),q.y*.95*mix(.90,1.,smoothstep(4.,18.,d)));c*=1.-.38*q.y*smoothstep(13.,6.,d)*(.6+.6*e);
        // fallen leaves and small clods under the trees
        c=mix(c,vec3(.20,.13,.055)*(.6+e),q.x*smoothstep(.70,.82,vn(p*13.)+.1*e)*near*.7);
        if(q.w>.01){ float done=smoothstep(1.05,.95,abs(p.y-4.2)); // behind the tractor the soil is freshly turned
          float ln=sin((p.y-4.2)*6.283/.28+vn(p*2.)*1.3);float cl=fbm(p*vec2(7.,9.));vec3 t=mix(soil*.92,vec3(.105,.048,.024)*(.55+cl*1.2),done);
          c=mix(c,t,q.w);h+=q.w*done*(ln*.040+cl*.11*near);
          float tr=smoothstep(.17,.12,abs(abs(p.y-4.2)-.66))*(1.-done);h-=tr*q.w*.02;c*=1.-.18*tr*q.w; }
        float yard=smoothstep(6.6,8.2,p.y);
        if(yard>0.){float g=yardGrass(p);vec3 dust=mix(vec3(.21,.125,.075),vec3(.30,.19,.12),b);c=mix(c,mix(dust,grass*(.7+.6*b),g*.85),yard);
          wet=max(wet,.9*smoothstep(3.1,2.2,length((p-vec2(13.6,17.2))*vec2(.8,1.))+(vn(p*1.6)-.5)*1.4));
          wet=max(wet,.65*smoothstep(3.1,2.3,length(p-vec2(-13.,16.))+(vn(p*2.1)-.5)*.9)*smoothstep(.35,.6,vn(p*.9+4.)));}
        // neighbouring fields, each with its own crop and its own row direction
        vec2 o=vec2(max(max(-54.-p.x,p.x-49.6),0.),max(-199.-p.y,0.));float out1=smoothstep(.4,1.8,o.x+o.y+max(p.y-70.,0.));
        if(out1>0.){vec2 w=p+vec2(0.,(vn(p*.011)-.5)*26.);vec2 cs=vec2(62.,88.),id=floor(w/cs),fr=fract(w/cs);float r=h21(id+3.7),r2=h21(id+11.3);
          vec2 edge=min(fr,1.-fr)*cs;float bund=smoothstep(2.4,.9,min(edge.x,edge.y)+(vn(p*.5)-.5)*1.2);
          vec3 fc=r<.34?vec3(.045,.115,.022):r<.64?vec3(.080,.155,.032):r<.74?vec3(.200,.190,.065):r<.82?vec3(.150,.088,.050):vec3(.034,.092,.022);
          float co=r2<.5?w.x:w.y,ln=.5+.5*sin(co*6.283/(1.1+r2*1.6));float fw=fwidth(co);fc*=mix(1.,.62+.6*ln,smoothstep(1.,.25,fw));
          fc*=.72+.55*fbm(p*.09+r*9.)+.25*(b-.5);fc=mix(fc,vec3(.075,.090,.030)*(.6+b),bund*.8);c=mix(c,fc,out1);h+=out1*ln*.10*near;q.y=mix(q.y,1.,out1);}
        wet=max(wet,uWet*.8);c*=mix(1.,.40,wet);
        c*=1.-.24*sickAt(p)*q.y;
        vec3 N=bump(vec3(0.,1.,0.),vW,h,.95*near);
        float ao=1.;if(inPlot(p)){float r=length(treeOff(p));ao=mix(.50,1.,smoothstep(.0,1.7,r));}
        ao*=1.-.55*smoothstep(2.05,1.62,length(p-vec2(-13.,16.)));
        float sh=sunVis(vW,gridShade(vW));
        vec3 o1=c*(uAmb*(.75+.35*N.y)*1.45*ao+uSunCol*sh*max(dot(N,uSun),0.)*.86);
        // wet soil and puddles mirror the sky
        vec3 R=reflect(-V,normalize(N+vec3(0.,1.6,0.)));float pud=wet*smoothstep(.52,.70,vn(p*1.1)+.18*wet+uWet*.10);
        float rip=0.;if(uWet>.02&&d<14.){for(int i=0;i<2;i++){vec2 gq=p*(4.5+float(i)*2.1)+float(i)*7.7,cc=floor(gq),ff=fract(gq)-.5;float hh=h21(cc),aa=fract(uTime*1.2+hh),qq=length(ff)-aa*.46;rip+=sin(qq*60.)*exp(-qq*qq*700.)*(1.-aa);}}
        float fr=.03+.75*pow(1.-max(dot(V,vec3(0.,1.,0.)),0.),4.);
        o1=mix(o1,skyCol(R)*(1.+rip*.35*uWet),clamp(fr*(wet*.35+pud*.95),0.,.85)*mix(.35,1.,ao*sh+uWet*.3));
        gl_FragColor=vec4(fogged(o1,vW),1.);
      }`,
  }));
  m.frustumCulled = false; return m;
}

/* grass that follows the camera around, growing only where the soil says so */
export function buildGrass(U) {
  const rand = rng(23), pos = [], idx = [], S = 3; for (let i = 0; i < S; i++) pos.push(-1, i / S, 0, 1, i / S, 0); pos.push(0, 1, 0); for (let i = 0; i < S - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } idx.push(4, 5, 6);
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const n = 112000, d = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const tuft = rand() < 0.75 ? 1 : 0; if (tuft && i % 7) { const b = i - (i % 7); d[i * 4] = (d[b * 4] + (rand() - 0.5) * 0.0045 + 1) % 1; d[i * 4 + 1] = (d[b * 4 + 1] + (rand() - 0.5) * 0.0045 + 1) % 1; } else { d[i * 4] = rand(); d[i * 4 + 1] = rand(); } d[i * 4 + 2] = rand(); d[i * 4 + 3] = rand(); }
  g.setAttribute("iG", new THREE.InstancedBufferAttribute(d, 4)); g.instanceCount = n;
  const mat = new THREE.ShaderMaterial({
    uniforms: U, side: THREE.DoubleSide,
    vertexShader: COMMON + `bool inPlot(vec2 p){return true;} vec2 treeOff(vec2 p){return vec2(p.x-round(p.x/4.5)*4.5,p.y-round(p.y/3.)*3.);}` + GROUND + /* glsl */ `
      attribute vec4 iG; uniform vec4 uHand; uniform vec3 uFwd; varying vec3 vW,vN; varying float vT,vR; varying vec2 vB;
      void main(){ const float B=27.; vec2 c=cameraPosition.xz+uFwd.xz*B*.40; vec2 xz=mod(iG.xy*B-c,B)-B*.5+c; float t=position.y,d=length(vec3(xz.x,0.,xz.y)-cameraPosition);
        vec4 q=plotMix(xz);float y=yardGrass(xz);float in1=max(q.y*.9,y);in1=max(in1,q.x*.16*step(.86,iG.z));
        float grow=step(iG.w*.95,in1)*smoothstep(B*.52,B*.36,length(xz-c));
        float broad=step(.86,iG.w);float H=(.070+.19*iG.z*iG.z)*(1.-.45*broad)*(.55+.9*vn(xz*.5))*(1.+y*.9*vn(xz*.21+7.));H*=grow;
        float a=iG.z*47.;vec2 ld=vec2(cos(a),sin(a));float g=vn(xz*.16-vec2(uTime*.6,uTime*.3));
        vec2 b=ld*(.3+.6*iG.w)+vec2(.86,.5)*(g*g*.9+sin(uTime*3.+iG.z*20.)*.05);vec2 hd=xz-uHand.xy;b+=normalize(hd+1e-4)*exp(-dot(hd,hd)*1.1)*uHand.z*1.2;
        float bl=clamp(length(b),.02,1.6),at=bl*t;vec2 bd=b/length(b);vec3 p=vec3(bd.x*(1.-cos(at)),sin(at),bd.y*(1.-cos(at)))*H/bl;vec3 tg=vec3(bd.x*sin(at),cos(at),bd.y*sin(at));vec3 sd=vec3(-ld.y,0.,ld.x);
        p.xz+=xz;p+=sd*position.x*(.0030+.0028*iG.w)*(1.+1.9*broad)*(1.+d*.14)*(1.-t*t)*grow;vN=normalize(cross(sd,tg)+sd*position.x*.5);vW=p;vT=t;vR=iG.w;vB=vec2(in1,y);
        gl_Position=grow<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: COMMON + SHADOW + /* glsl */ `varying vec3 vW,vN; varying float vT,vR; varying vec2 vB;
      void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;N=normalize(N+vec3(0.,1.1,0.));
        vec3 c=mix(vec3(.028,.078,.014),mix(vec3(.062,.165,.028),vec3(.120,.210,.046),vR),vT);c=mix(c,vec3(.25,.19,.085),step(.95,fract(vR*13.))*.6*vT);c*=.8+.4*vn(vW.xz*.4);
        float sh=sunVis(vec3(vW.x,vW.y+.02,vW.z),gridShade(vW));float ao=mix(.55,1.,vT);
        vec3 o=c*(uAmb*1.75*ao+uSunCol*sh*(max(dot(N,uSun),0.)*.72+pow(max(dot(-V,uSun),0.),4.)*.8*vT)*ao);o+=uSunCol*sh*pow(max(dot(N,normalize(V+uSun)),0.),24.)*.05*vT*(1.+uWet*2.);
        gl_FragColor=vec4(fogged(o,vW),1.); }`,
  });
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.userData.full = n; return m;
}
