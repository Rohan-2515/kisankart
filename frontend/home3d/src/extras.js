// Trees at the edge of the field, and the rain.
import * as THREE from "three";
import { COMMON } from "./glsl.js";
import { rng } from "./orchard.js";

export function buildTrees(U) {
  const rand = rng(41), group = new THREE.Group(), leaf = [], pos = [], nor = [], kind = [], idx = [];
  const tube = (pts, r0, r1) => { const c = new THREE.CatmullRomCurve3(pts), S = 7, R = 6, f = c.computeFrenetFrames(S, false), b = pos.length / 3;
    for (let i = 0; i <= S; i++) { const q = c.getPointAt(i / S), r = r0 + (r1 - r0) * (i / S); for (let j = 0; j < R; j++) { const a = (j / R) * 6.283, n = f.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(f.binormals[i], Math.sin(a)); pos.push(q.x + n.x * r, q.y + n.y * r, q.z + n.z * r); nor.push(n.x, n.y, n.z); kind.push(0, 0, 0); } }
    for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) { const a = b + i * R + j, d = b + i * R + ((j + 1) % R); idx.push(a, a + R, d, d, a + R, d + R); } };
  const tree = (x, z, h) => {
    const top = new THREE.Vector3(x + (rand() - 0.5) * h * 0.2, h * 0.55, z); tube([new THREE.Vector3(x, 0, z), new THREE.Vector3(x + (rand() - 0.5) * h * 0.08, h * 0.28, z), top], h * 0.035, h * 0.018);
    const n = 6 + ((rand() * 5) | 0);
    for (let b = 0; b < n; b++) {
      const a = rand() * 6.28, rr = h * (0.10 + rand() * 0.20), cx = top.x + Math.cos(a) * rr * 1.25, cz = z + Math.sin(a) * rr, cy = h * (0.50 + rand() * 0.34), R = h * (0.13 + rand() * 0.10);
      tube([new THREE.Vector3(x, h * 0.32, z), new THREE.Vector3((x + cx) / 2, h * 0.45, (z + cz) / 2), new THREE.Vector3(cx, cy, cz)], h * 0.012, h * 0.004);
      for (let i = 0; i < 40; i++) { const u = rand() * 2 - 1, t = rand() * 6.28, s = Math.sqrt(1 - u * u), q = 0.62 + rand() * 0.42; leaf.push(cx + Math.cos(t) * s * R * q * 1.2, cy + u * R * q * 0.8, cz + Math.sin(t) * s * R * q, h * (0.034 + rand() * 0.032), Math.cos(t) * s, u, Math.sin(t) * s, rand()); }
    }
  };
  const palm = (x, z, h) => {
    const lx = (rand() - 0.5) * h * 0.22, top = new THREE.Vector3(x + lx, h, z); tube([new THREE.Vector3(x, 0, z), new THREE.Vector3(x + lx * 0.25, h * 0.5, z), top], h * 0.017, h * 0.011);
    for (let f = 0; f < 17; f++) { const a = (f / 17) * 6.283 + rand() * 0.3, len = h * (0.26 + rand() * 0.07), up = 0.75 - rand() * 1.0, S = 9, b = pos.length / 3, d = [Math.cos(a), Math.sin(a)];
      for (let i = 0; i <= S; i++) { const t = i / S, r = len * t * (1 - 0.18 * t * t), y = h + len * (up * t - (0.75 + up * 0.35) * t * t), w = len * 0.17 * Math.sin(Math.min(t * 1.15 + 0.12, 1) * 3.0); for (const s of [-1, 1]) { pos.push(top.x + d[0] * r - d[1] * w * s, y - Math.abs(w) * 0.55, z + d[1] * r + d[0] * w * s); nor.push(d[0] * 0.3, 1, d[1] * 0.3); kind.push(1, s, t); } }
      for (let i = 0; i < S; i++) { const q = b + i * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } }
  };
  // a green edge around the plot, and trees along the borders of the fields further out
  for (let i = 0; i < 26; i++) { tree(-57 - rand() * 5, 4 - i * 8 + rand() * 4, 5 + rand() * 4.5); tree(54 + rand() * 6, 2 - i * 8 + rand() * 4, 5 + rand() * 5); }
  for (let i = 0; i < 30; i++) tree(-60 + i * 4.2 + rand() * 2, -205 - rand() * 9, 6 + rand() * 6);
  for (let i = 0; i < 120; i++) { const s = rand() < 0.5 ? -1 : 1, x = s * (75 + rand() * 330), z = 30 - rand() * 480; tree(x, z, 6 + rand() * 7); }
  for (let i = 0; i < 40; i++) tree(-150 + rand() * 300, -230 - rand() * 240, 6 + rand() * 7);
  for (const [x, z, h] of [[-26, 27, 7.5], [31, 21, 8], [36, 26, 6.5], [-37, 19, 6.8]]) tree(x, z, h);
  for (const [x, z, h] of [[27.5, 17.5, 12], [29.5, 15.8, 10], [-24, 20, 11.5], [-27, 18.5, 13.5], [-60, -30, 13], [-63, -34, 11], [58, -52, 14], [61, -49, 12], [-62, -110, 14], [59, -130, 13], [-20, -212, 14], [-15, -214, 12], [22, -210, 13], [90, -60, 14], [-95, -70, 13]]) palm(x, z, h);

  const VS = `varying vec3 vW,vN;varying vec2 vU;varying float vR;`;
  const quad = new THREE.InstancedBufferGeometry(); quad.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); quad.setIndex([0, 1, 2, 0, 2, 3]);
  const ib = new THREE.InstancedInterleavedBuffer(new Float32Array(leaf), 8); quad.setAttribute("iP", new THREE.InterleavedBufferAttribute(ib, 4, 0)); quad.setAttribute("iN", new THREE.InterleavedBufferAttribute(ib, 4, 4)); quad.instanceCount = leaf.length / 8;
  const LIT = /* glsl */ `vec3 lit(vec3 c,vec3 N,vec3 V){return c*(uAmb*(.75+.55*N.y)*1.15+uSunCol*(max(dot(N,uSun)*.7+.3,0.)*.30+pow(max(dot(-V,uSun),0.),4.)*.30));}`;
  const crowns = new THREE.Mesh(quad, new THREE.ShaderMaterial({
    uniforms: U, side: THREE.DoubleSide,
    vertexShader: COMMON + VS + `attribute vec4 iP,iN;void main(){if(uPass>.5){gl_Position=vec4(2.,2.,2.,1.);return;}vU=position.xy;vR=iN.w;vN=iN.xyz;vec3 r=normalize(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])),u=normalize(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]));float a=iN.w*40.+sin(uTime*(.8+iN.w)+iP.x)*.08;vec2 q=vec2(cos(a)*position.x-sin(a)*position.y,sin(a)*position.x+cos(a)*position.y)*iP.w;
      vW=iP.xyz+r*q.x+u*q.y+vec3(sin(uTime*.7+iP.x*.2),0.,0.)*.05;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + VS + LIT + `void main(){float r=length(vU),a=atan(vU.y,vU.x);if(r>.32+.66*pow(abs(cos(a*3.5+vR*6.)),.55))discard;vec3 V=normalize(cameraPosition-vW);vec3 c=mix(vec3(.022,.066,.018),vec3(.056,.124,.030),vR)*(.55+.6*smoothstep(-1.,.9,vN.y));gl_FragColor=vec4(fogged(lit(c,normalize(vN),V),vW),1.);}`,
  }));
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("aK", new THREE.Float32BufferAttribute(kind, 3)); g.setIndex(idx);
  const wood = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: U, side: THREE.DoubleSide,
    vertexShader: COMMON + `attribute vec3 aK;varying vec3 vW,vN,vK;void main(){vK=aK;vN=normal;vW=position+aK.x*aK.z*aK.z*vec3(sin(uTime*.9+position.x),sin(uTime*1.2+position.z)*.6,0.)*.16;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + LIT + `varying vec3 vW,vN,vK;void main(){vec3 V=normalize(cameraPosition-vW);vec3 c=vec3(.060,.045,.034);if(vK.x>.5){if(abs(vK.y)>.07&&fract(vK.z*26.-abs(vK.y)*2.2)>.62)discard;c=vec3(.040,.096,.024);}gl_FragColor=vec4(fogged(lit(c,normalize(vN),V),vW),1.);}`,
  }));
  crowns.frustumCulled = wood.frustumCulled = false; group.add(crowns, wood);
  return group;
}

export function buildRain(U) {
  const rand = rng(5), n = 1500, d = new Float32Array(n * 4); for (let i = 0; i < d.length; i++) d[i] = rand();
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute("iR", new THREE.InstancedBufferAttribute(d, 4)); g.instanceCount = n;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false,
    vertexShader: COMMON + `attribute vec4 iR;varying float vA;varying vec2 vU;void main(){vec3 B=vec3(3.4,3.,3.4);vec3 v=vec3(-.35,-5.2,.0);vec3 p=mod(iR.xyz*B+v*uTime*(.85+.3*iR.w)-cameraPosition,B)-B*.5+cameraPosition;
      vec3 dir=normalize(v),to=normalize(p-cameraPosition),s=normalize(cross(dir,to));float dist=length(p-cameraPosition);float w=.0011+dist*.0007;p+=s*position.x*w-dir*position.y*(.10+.12*iR.w);vU=position.xy;
      vA=uWet*smoothstep(.22,.6,dist)*smoothstep(1.7,1.,dist)*step(iR.w,.25+.75*uWet);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: COMMON + `varying float vA;varying vec2 vU;void main(){float a=vA*(1.-vU.x*vU.x)*smoothstep(0.,.3,vU.y)*smoothstep(1.,.6,vU.y);gl_FragColor=vec4((uHor*1.5+uAmb*1.3+uSunCol*.05),a*.8);}`,
  }));
  m.frustumCulled = false; return m;
}
