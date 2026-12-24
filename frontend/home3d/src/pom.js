// The last scene: a pomegranate on a wooden table that breaks into three pieces, one for each way into the site.
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { COMMON, RIND } from "./glsl.js";
import { rng } from "./orchard.js";

const A = Math.PI / 3; // half the angle of one piece
// a point of the fruit: a = side angle (0 = away from the viewer), f = from the top, r = depth
function skin(a, f, r, turn) {
  const w = r * (1 + 0.022 * Math.cos(6 * (a + turn)) * Math.sin(f) ** 2), s = Math.sin(f) * w;
  let y = Math.cos(f) * w * 0.9;
  if (f < 0.42) y += 0.13 * r * (1 - f / 0.42) ** 2; if (f > 2.8) y += 0.05 * ((f - 2.8) / 0.34) ** 2;
  return [Math.sin(a) * s, y, -Math.cos(a) * s];
}
function sheet(out, nu, nv, fn, kind, flip) {
  const b = out.p.length / 3;
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { out.p.push(...fn(i / nu, j / nv)); out.k.push(kind); }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const q = b + i * (nv + 1) + j, r = q + nv + 1; flip ? out.i.push(q, r, q + 1, q + 1, r, r + 1) : out.i.push(q, q + 1, r, q + 1, r + 1, r); }
}
const noise = (x, y) => Math.sin(x * 7.1 + y * 3.3) * 0.5 + Math.sin(x * 13.7 - y * 11.1 + 2) * 0.3 + Math.sin(y * 19.3 + x * 5) * 0.2;
// where the white skin runs between the chambers, so no seeds grow there
const wall = (s, y) => Math.min(Math.abs(y - 0.02 - 0.62 * (s - 0.25)), Math.abs(y + 0.30 + 0.42 * (s - 0.2)));

const VERT = /* glsl */ `varying vec3 vW,vN,vP;varying float vK;attribute float aK;void main(){vP=position;vK=aK;vN=normalize(mat3(modelMatrix)*normal);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`;
const STUDIO = /* glsl */ `
  uniform vec3 uKeyDir; uniform float uHov;
  const vec3 KEY=vec3(1.45,1.36,1.22);
  // what a shiny surface sees: the sky, a soft window of light, the dark table
  vec3 room(vec3 r){ vec3 c=skyCol(normalize(vec3(r.x,abs(r.y)*.9+.02,r.z)))*mix(.25,1.,smoothstep(-.25,.15,r.y));
    float k=dot(r,uKeyDir); return c*.8+KEY*(smoothstep(.90,.955,k)*2.6+smoothstep(.55,1.,k)*.18); }
`;

export function buildPom(U) {
  const group = new THREE.Group(), rand = rng(77), pieces = [];
  const key = { uKeyDir: { value: new THREE.Vector3() } };

  // one seed: a rounded, slightly faceted drop
  let ag = new THREE.IcosahedronGeometry(1, 4); ag.deleteAttribute("uv"); ag.deleteAttribute("normal"); ag = mergeVertices(ag, 1e-4);
  const ap = ag.attributes.position;
  for (let i = 0; i < ap.count; i++) {
    let x = ap.getX(i), y = ap.getY(i), z = ap.getZ(i); const m = Math.pow(Math.abs(x) ** 3.4 + Math.abs(y) ** 3.4 + Math.abs(z) ** 3.4, 1 / 3.4);
    x /= m; y /= m; z /= m; const tp = 1 - 0.26 * Math.max(0, -y); ap.setXYZ(i, x * 0.80 * tp + 0.05 * Math.sin(y * 3), y * 1.14, z * 0.76 * tp);
  }
  ag.computeVertexNormals();
  const seeds = (list, uni) => {
    const g = new THREE.InstancedBufferGeometry(); g.index = ag.index; g.setAttribute("position", ag.attributes.position); g.setAttribute("normal", ag.attributes.normal);
    g.setAttribute("iP", new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((s) => s.p)), 4)); g.setAttribute("iQ", new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((s) => s.q)), 4)); g.instanceCount = list.length;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: uni,
      vertexShader: /* glsl */ `attribute vec4 iP,iQ;varying vec3 vW,vN,vO,vVo;varying float vR,vDeep;uniform float uGrow;
        vec3 qr(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
        void main(){vR=fract(iP.x*91.7+iP.y*37.3);vO=position;vec3 l=iP.xyz+qr(iQ,position)*iP.w*uGrow;vDeep=iP.w;
          vN=normalize(mat3(modelMatrix)*qr(iQ,normal));vW=(modelMatrix*vec4(l,1.)).xyz;
          vec3 vl=normalize(transpose(mat3(modelMatrix))*(vW-cameraPosition));vVo=qr(vec4(-iQ.xyz,iQ.w),vl);
          gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
      fragmentShader: COMMON + STUDIO + /* glsl */ `varying vec3 vW,vN,vO,vVo;varying float vR,vDeep;
        void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);float nv=max(dot(N,V),0.);
          vec3 r=refract(-V,N,.74);
          // light that went through the juice: longer way, deeper red
          float L=.45+1.75*nv; vec3 absb=mix(vec3(.62,5.0,4.2),vec3(.95,6.0,5.0),vR);
          vec3 back=skyCol(normalize(vec3(r.x,abs(r.y)*.6+.05,r.z)))*.55+uSunCol*pow(max(dot(-V,uSun),0.),2.)*.25+uAmb*.9+KEY*(.30+.45*max(dot(N,uKeyDir),0.));
          vec3 c=back*exp(-absb*L*.62)*vec3(1.05,.80,.85);
          // the pale seed inside
          vec3 ro=vO,rd=normalize(vVo*.8+normalize(-vO)*.35);vec3 q=ro/vec3(.34,.58,.30),d=rd/vec3(.34,.58,.30);
          float a=dot(d,d),b=dot(q,d),h=b*b-a*(dot(q,q)-1.);float hit=smoothstep(0.,2.2,h)*step(b,0.);
          c=mix(c,(uAmb+KEY*.40)*vec3(.50,.10,.08)*exp(-absb*.12),hit*.40);
          c+=vec3(.40,.012,.022)*(uAmb*.5+KEY*.08)*pow(1.-nv,1.5);
          float f=.035+.965*pow(1.-nv,5.); c+=room(reflect(-V,N))*f*.55; c+=KEY*pow(max(dot(N,normalize(V+uKeyDir)),0.),260.)*3.2;
          c*=.42+.34*vR; c+=vec3(.70,.05,.07)*uHov*(.10+.25*(1.-nv));
          gl_FragColor=vec4(c,1.);}`,
    }));
    m.frustumCulled = false; return m;
  };
  const Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3();

  for (let n = 0; n < 3; n++) {
    const turn = (n * 2 * Math.PI) / 3, o = { p: [], k: [], i: [] }, own = { uHov: { value: 0 }, uGrow: { value: 1 } }, uni = Object.assign({}, U, key, own);
    sheet(o, 34, 60, (u, w) => skin((u * 2 - 1) * A, 0.02 + w * 3.1, 1, turn), 0, true);
    for (const s of [-1, 1]) {
      // thick, torn edge of the rind, then the bed the seeds sit in
      sheet(o, 5, 60, (u, w) => { const e = s * (A + 0.018 * noise(w * 6 + n, s)), q = skin(e, 0.02 + w * 3.1, 1 - u * (0.10 + 0.018 * noise(w * 9, n)), turn); return q; }, 1, s > 0);
      const nx = s * Math.cos(A), nz = Math.sin(A);
      sheet(o, 40, 60, (u, w) => {
        const q = skin(s * A, 0.02 + w * 3.1, u * 0.905, turn), rr = Math.hypot(q[0], q[2]), wl = wall(rr, q[1]), edge = Math.min(1, (1 - u) * 9), ridge = Math.min(1, rr / 0.1);
        const dip = -0.085 * edge * ridge * Math.min(1, wl / 0.055) + 0.012 * noise(rr * 5 + n, q[1] * 5) * edge;
        return [q[0] + nx * dip, q[1], q[2] + nz * dip];
      }, 1, s < 0);
    }
    // two points of the crown
    for (const c of [-1, 1]) for (const back of [0, 1]) sheet(o, 6, 12, (u, w) => {
      const a = c * A * 0.5 + (u * 2 - 1) * 0.46 * (1 - w ** 1.7), r = 0.155 + 0.03 * Math.sin(w * 3) + 0.20 * w ** 2.2 - back * 0.022 * (1 - w); return [Math.sin(a) * r, 0.90 + w * 0.34 - 0.05 * w ** 3, -Math.cos(a) * r];
    }, back ? 2 : 0, !back);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute("aK", new THREE.Float32BufferAttribute(o.k, 1)); g.setIndex(o.i); g.computeVertexNormals();
    const body = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: uni, side: THREE.DoubleSide, vertexShader: VERT,
      fragmentShader: COMMON + STUDIO + RIND + /* glsl */ `varying vec3 vW,vN,vP;varying float vK;
        void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;vec3 c;float gloss;
          if(vK<.5||(vK<1.5&&length(vP*vec3(1.,1.1,1.))>.963&&vP.y<.86)){ // rind: leathery red, yellow where the sun missed it, brown freckles
            float h;c=rind(vP,.31,1.,h);N=normalize(N+(vec3(n3(vP*22.+vec3(.3,0,0)),n3(vP*22.+vec3(0,.3,0)),n3(vP*22.+vec3(0,0,.3)))-n3(vP*22.))*.22);gloss=.55;
          } else { float b=n3(vP*11.);c=mix(vec3(.80,.60,.30),vec3(.88,.74,.46),b);c=mix(c,vec3(.62,.13,.11),smoothstep(.48,.75,n3(vP*5.+3.))*.42*step(vK,1.5));c*=.72+.4*b;gloss=.12; }
          float k=max(dot(N,uKeyDir)*.75+.25,0.);float under=mix(.30,1.,smoothstep(-.95,.1,vP.y));
          vec3 o=c*(uAmb*(.8+.4*N.y)*1.1+KEY*k*.62+uSunCol*(max(dot(N,uSun),0.)*.55+pow(1.-max(dot(N,V),0.),3.)*max(dot(-V,uSun),0.)*.35))*under;
          float f=.04+.55*pow(1.-max(dot(N,V),0.),5.);o+=room(reflect(-V,N))*f*gloss*.45+KEY*pow(max(dot(N,normalize(V+uKeyDir)),0.),46.)*gloss*.34;
          gl_FragColor=vec4(o,1.);}`,
    }));
    // seeds packed on both open faces, two layers deep
    const list = [], S = 0.108;
    for (const s of [-1, 1]) for (let layer = 0; layer < 2; layer++) for (let r = 0, y0 = -0.8; y0 < 0.8; y0 += S * 0.86, r++) for (let x0 = 0.09 + (r % 2) * S * 0.5 + layer * S * 0.5; x0 < 0.88; x0 += S) {
      const x = x0 + (rand() - 0.5) * 0.05, y = y0 + (rand() - 0.5) * 0.05; if ((x / 0.865) ** 2 + ((y + 0.01) / 0.765) ** 2 > 1 || wall(x, y) < 0.042 || rand() < 0.02) continue;
      const out = layer ? -0.075 : -0.012 + rand() * 0.030, d = [s * Math.sin(A), 0, -Math.cos(A)], nn = [s * Math.cos(A), 0, Math.sin(A)];
      v.set(d[0] * (0.7 + x) + nn[0] * (rand() * 0.9), y * 0.9 + (rand() - 0.5) * 0.5, d[2] * (0.7 + x) + nn[2] * (rand() * 0.9)).normalize(); Q.setFromUnitVectors(Y, v); Q.multiply(new THREE.Quaternion().setFromAxisAngle(Y, rand() * 6.28));
      list.push({ p: [d[0] * x + nn[0] * out, y, d[2] * x + nn[2] * out, 0.060 + rand() * 0.020], q: [Q.x, Q.y, Q.z, Q.w] });
    }
    const piece = new THREE.Group(); piece.add(body, seeds(list, uni)); piece.userData = { hov: own.uHov, turn }; group.add(piece); pieces.push(piece);
  }

  // seeds that fell on the table
  const lu = Object.assign({}, U, key, { uHov: { value: 0 }, uGrow: { value: 0 } });
  const loose = [0, 1, 2].map(() => { const l = []; for (let i = 0; i < 11; i++) { Q.setFromEuler(new THREE.Euler(1.35 + rand() * 0.4, rand() * 6.28, rand() * 6.28)); l.push({ p: [(rand() - 0.5) * 1.9, 0.052, rand() * 0.75 - 0.15, 0.05 + rand() * 0.012], q: [Q.x, Q.y, Q.z, Q.w] }); } const m = seeds(l, lu); group.add(m); return m; });

  const table = new THREE.Mesh(new THREE.BoxGeometry(1, 0.2, 1), new THREE.ShaderMaterial({
    uniforms: Object.assign({}, U, key, { uHov: { value: 0 }, uBlob: { value: [0, 1, 2].map(() => new THREE.Vector4()) }, uTable: { value: new THREE.Vector4() } }),
    vertexShader: `varying vec3 vW,vN,vL;void main(){vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vL=(viewMatrix*w).xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: COMMON + STUDIO + /* glsl */ `varying vec3 vW,vN,vL;uniform vec4 uBlob[3];
      void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);vec2 p=vec2(vL.x,-vL.z)*1.25;
        float id=floor(p.y*1.55),fy=fract(p.y*1.55);p.x+=id*3.7;
        float wv=fbm(p*vec2(.55,2.4)+id*9.);float g=fbm(vec2(p.x*1.3,p.y*24.+wv*7.)+id*5.),fine=vn(vec2(p.x*7.,p.y*150.));
        vec3 c=mix(vec3(.085,.048,.026),vec3(.23,.135,.072),g*1.1)*(.75+.35*fine)*(.85+.3*h21(vec2(id,2.)));
        float ring=length((p-vec2(id*3.7+.6+h21(vec2(id,8.))*2.,(id+.5)/1.55))*vec2(.8,3.));c*=mix(1.,.45+.4*sin(ring*60.)*.3,smoothstep(.16,.04,ring));
        float gap=smoothstep(.0,.018,fy)*smoothstep(1.,.982,fy);c*=mix(.12,1.,gap);
        float sh=1.;for(int i=0;i<3;i++){vec2 q=(vL.xz-uBlob[i].xy)/vec2(uBlob[i].z,uBlob[i].z*.75);q.y-=.12;sh*=1.-uBlob[i].w*(.90*exp(-dot(q,q)*1.9)+.35*exp(-dot(q,q)*.45));}
        N=normalize(N+vec3(0.,0.,(g-.5)*.25+(fine-.5)*.10));
        vec3 o=c*(uAmb*1.15+KEY*max(dot(N,uKeyDir),0.)*.62+uSunCol*max(dot(N,uSun),0.)*1.1)*sh;
        vec3 R=reflect(-V,N);o+=skyCol(normalize(vec3(R.x,abs(R.y)+.02,R.z)))*(.03+.5*pow(1.-max(dot(N,V),0.),4.))*(.35+.4*g)*gap*mix(.35,1.,sh);
        gl_FragColor=vec4(o,1.);}`,
  }));
  table.frustumCulled = false; group.add(table);
  return { group, pieces, table, loose, grow: lu.uGrow, keyDir: key.uKeyDir.value, blobs: table.material.uniforms.uBlob.value };
}
