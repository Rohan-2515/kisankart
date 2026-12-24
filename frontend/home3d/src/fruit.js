// The one fruit the story follows, close enough to count the drops on it: skin, spots, crack, leaves and dew.
import * as THREE from "three";
import { COMMON, SHADOW, RIND } from "./glsl.js";
import { rng } from "./orchard.js";

export const FRUIT = new THREE.Vector3(0.42, 1.22, 1.62), RADIUS = 0.047;
const TILT = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.42, 0.5, -0.30)); // the crown hangs down and a little towards you
// marks on the skin as seen by the visitor: right, up, size
const MARKS = [[0.10, 0.20, 1.0], [-0.46, 0.34, 0.72], [0.52, -0.05, 0.62], [-0.30, -0.28, 0.66], [0.38, 0.55, 0.5], [-0.10, 0.66, 0.42], [-0.70, 0.0, 0.5], [0.12, -0.52, 0.45], [0.72, 0.36, 0.4]];
const CRACK = [[0.02, 0.08], [-0.05, -0.13], [-0.27, -0.24], [0.16, -0.31]]; // Y shape: top, joint, two ends
const dir = (x, y) => new THREE.Vector3(x, y, Math.sqrt(Math.max(1 - x * x - y * y, 0.02))).normalize();
export const onFruit = (x, y, out) => out.copy(dir(x, y)).multiplyScalar(RADIUS).add(FRUIT);

export function buildFruit(U) {
  const group = new THREE.Group(), rand = rng(15), inv = TILT.clone().invert(), local = (x, y) => dir(x, y).applyQuaternion(inv);
  const own = { uDis: U.uDis, uM: { value: MARKS.map((m) => { const d = local(m[0], m[1]); return new THREE.Vector4(d.x, d.y, d.z, m[2]); }) }, uCr: { value: CRACK.map((c) => local(...c)) }, uSpot: { value: 1 } };
  // skin with six soft ribs, the crown at the bottom
  const p = [], idx = [], NU = 120, NV = 80; for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const f = (j / NV) * Math.PI, a = (i / NU) * 6.2832, w = 1 + 0.026 * Math.cos(6 * a) * Math.sin(f) ** 2, s = Math.sin(f) * w; let y = Math.cos(f) * 0.93 * w; if (f < 0.35) y -= 0.05 * (1 - f / 0.35) ** 2; if (f > 2.72) y -= 0.13 * ((f - 2.72) / 0.42) ** 2; p.push(Math.sin(a) * s, y, Math.cos(a) * s); }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const q = j * (NU + 1) + i; idx.push(q, q + NU + 1, q + 1, q + 1, q + NU + 1, q + NU + 2); }
  const base = p.length / 3; for (let c = 0; c < 6; c++) for (const bk of [0, 1]) { const b = p.length / 3, A = c * 1.0472 + 0.5; for (let i = 0; i <= 6; i++) for (let j = 0; j <= 10; j++) { const w = j / 10, a = A + (i / 3 - 1) * 0.50 * (1 - w ** 1.8), r = 0.17 + 0.02 * Math.sin(w * 3) + 0.17 * w ** 2 - bk * 0.02 * (1 - w); p.push(Math.sin(a) * r * 1.25, -0.93 - w * 0.46 + 0.07 * w ** 3, Math.cos(a) * r * 1.25); } for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) { const q = b + i * 11 + j; bk ? idx.push(q, q + 11, q + 1, q + 1, q + 11, q + 12) : idx.push(q, q + 1, q + 11, q + 1, q + 12, q + 11); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals();
  const NIGHT = `vec3 tl=normalize(vec3(-.45,.55,.75));`;
  const skin = (o) => new THREE.ShaderMaterial({
    uniforms: Object.assign({}, U, own, o), side: THREE.DoubleSide,
    vertexShader: `varying vec3 vW,vN,vP;void main(){vP=position;vN=normalize(mat3(modelMatrix)*normal);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + SHADOW + RIND + /* glsl */ `varying vec3 vW,vN,vP;uniform float uDis,uSpot,uScan,uScanOn,uFound,uDew;uniform vec4 uM[${MARKS.length}];uniform vec3 uCr[4];
      float seg(vec3 q,vec3 a,vec3 b){vec3 e=b-a;float t=clamp(dot(q-a,e)/dot(e,e),0.,1.);return length(q-a-e*t);}
      void main(){ if(uPass>.5){gl_FragColor=vec4(1.);return;}
        vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float h;vec3 c=rind(vP,.31,1.,h);vec3 q=normalize(vP);bool crown=vP.y<-.96;
        if(crown)c=mix(c,vec3(.30,.085,.030),.25+.5*vn(vP.xz*9.));c*=mix(1.,.62,smoothstep(-.80,-.95,vP.y)*float(!crown));
        float edge=0.,core=0.,halo=0.,ring=0.,wig=(n3(vP*8.)-.5)*.30+(n3(vP*19.)-.5)*.13+(n3(vP*47.)-.5)*.05;
        for(int i=0;i<${MARKS.length};i++){float gr=smoothstep(float(i)*.055,.50+float(i)*.055,uDis*uSpot);if(gr<.01)continue;float r=(length(q-uM[i].xyz)+wig*uM[i].w)/(uM[i].w*.175*gr+.001);
          halo=max(halo,smoothstep(1.75,1.0,r)*gr);edge=max(edge,smoothstep(1.06,.90,r));core=max(core,smoothstep(.74,.42,r)*gr);if(i==0)ring=smoothstep(.16,0.,abs(r-1.32));}
        // oily, water-soaked rim, then brown, then black and dry
        c=mix(c,c*vec3(.42,.34,.30)+vec3(.020,.012,.004),halo*.75);c=mix(c,vec3(.085,.030,.014)*(.7+.6*n3(vP*40.)),edge);c=mix(c,vec3(.018,.011,.008)*(.6+.9*n3(vP*60.)),core);
        float oily=halo*(1.-core);
        float op=smoothstep(.66,1.,uDis*uSpot);float cr=9.;if(op>.01){float a=min(seg(q,uCr[0],uCr[1]),min(seg(q,uCr[1],uCr[2]),seg(q,uCr[1],uCr[3])));cr=(a+(n3(vP*17.)-.5)*.050+(n3(vP*43.)-.5)*.028)/(.040*op+.0005);}
        float lip=smoothstep(2.1,1.05,cr),gap=smoothstep(1.05,.72,cr);c=mix(c,vec3(.17,.075,.030)*(.5+.8*n3(vP*50.)),lip*.75);
        N=bump(N,vW,h*.0006+(lip*.2-gap*.4-core*.7+edge*.2)*.0010,1.);
        float kk,m=mapShade(vW+N*.0006,.0016,.0016,kk);float vis=mix(1.,m,kk)*cloudShade(vW.xz);float nl=dot(N,uSun);
        float occ=mix(.55,1.,smoothstep(1.05,-.2,vP.y*.5+.5-.2*N.y));
        vec3 o=c*(uAmb*(.90+.50*N.y)*1.45+uSunCol*vis*(max(nl,0.)*.80+.05)+uSunCol*vec3(.30,.18,.08)*max(-N.y,0.)*.12)*(1.-gap*.0);
        // thin skin glows a little where the sun is behind it
        o+=c*vec3(1.6,.5,.3)*uSunCol*pow(1.-max(dot(N,V),0.),2.5)*max(dot(-V,uSun),0.)*.55*vis;
        float gloss=(1.-core*.85)*(1.-lip)*(crown?.35:1.);float f=.035+.55*pow(1.-max(dot(N,V),0.),5.);
        o+=skyCol(reflect(-V,N))*f*gloss*(1.1+uWet*1.4+oily*2.2)+uSunCol*vis*pow(max(dot(N,normalize(V+uSun)),0.),70.+oily*120.)*gloss*(.40+uWet*.7+oily*.8);
        if(gap>.01){vec3 seeds=mix(vec3(.10,.004,.008),vec3(.32,.012,.022),vn(vec2(atan(vP.x,vP.z)*16.,vP.y*16.)));seeds=seeds*(uAmb*1.2+uSunCol*.18+uNight*.8)*(.25+.75*smoothstep(.75,.1,cr))+uSunCol*.05*pow(vn(vP.xy*40.),6.);o=mix(o,seeds,gap);}
        ${NIGHT}o+=mix(c,vec3(.16,.006,.010)*(.4+.9*vn(vP.xy*38.)),gap)*uNight*vec3(2.1,1.95,1.65)*(max(dot(N,tl),0.)*.85+.05)+uNight*vec3(1.,.96,.86)*pow(max(dot(N,normalize(V+tl)),0.),55.)*.42*gloss;
        // the scan: one line of light that follows the round skin
        float y=(vW.y-${(FRUIT.y).toFixed(4)})/${(RADIUS).toFixed(4)};float sd=y-uScan;float band=exp(-sd*sd*2600.)+exp(-abs(sd)*13.)*step(0.,sd)*.30;vec3 tone=vec3(1.05,.98,.84);vec2 gq=fract(vec2(atan(vP.x,vP.z)*9.,vP.y*9.));float grid=max(smoothstep(.05,0.,gq.x),smoothstep(.05,0.,gq.y));
        float me=step(.95,uSpot);o+=me*tone*uScanOn*(band*.85+grid*exp(-abs(sd)*7.)*step(0.,sd)*.22)+me*tone*ring*uFound*(.55+.3*sin(uTime*3.));
        gl_FragColor=vec4(fogged(o,vW),1.);}`,
  });
  const one = (pos, s, q, spot) => { const m = new THREE.Mesh(g, skin({ uSpot: { value: spot } })); m.position.copy(pos); m.scale.setScalar(s); m.quaternion.copy(q); m.frustumCulled = false; group.add(m); return m; };
  one(FRUIT, RADIUS, TILT, 1); const second = FRUIT.clone().add(new THREE.Vector3(-0.155, 0.045, -0.115)), third = FRUIT.clone().add(new THREE.Vector3(0.21, 0.085, -0.23));
  one(second, 0.043, new THREE.Quaternion().setFromEuler(new THREE.Euler(0.2, 1.9, 0.25)), 0.85); one(third, 0.040, new THREE.Quaternion().setFromEuler(new THREE.Euler(0.1, 3.1, -0.2)), 0.6);

  // branches
  const bp = [], bn = [], bi = [], tube = (pts, r0, r1) => { const c = new THREE.CatmullRomCurve3(pts), S = 26, R = 10, f = c.computeFrenetFrames(S, false), b = bp.length / 3; for (let i = 0; i <= S; i++) { const q = c.getPointAt(i / S), r = (r0 + (r1 - r0) * (i / S)) * (1 + 0.05 * Math.sin(i * 1.9)); for (let j = 0; j < R; j++) { const a = (j / R) * 6.283, n = f.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(f.binormals[i], Math.sin(a)); bp.push(q.x + n.x * r, q.y + n.y * r, q.z + n.z * r); bn.push(n.x, n.y, n.z); } } for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) { const a = b + i * R + j, d = b + i * R + ((j + 1) % R); bi.push(a, a + R, d, d, a + R, d + R); } return c; };
  const F = FRUIT, V = (x, y, z) => new THREE.Vector3(F.x + x, F.y + y, F.z + z), stalk = new THREE.Vector3(0, RADIUS * 0.90, 0).applyQuaternion(TILT).add(F), s2 = new THREE.Vector3(0, 0.043 * 0.9, 0).applyQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.2, 1.9, 0.25))).add(second);
  const main = tube([V(-0.55, -0.05, -1.0), V(-0.40, 0.18, -0.55), V(-0.16, 0.205, -0.14), V(0.03, 0.135, -0.03), V(0.20, 0.125, 0.015), V(0.33, 0.07, 0.03)], 0.014, 0.0022);
  tube([V(0.03, 0.135, -0.03), V(0.028, 0.10, -0.022), stalk], 0.0030, 0.0036); tube([V(-0.16, 0.205, -0.14), V(-0.158, 0.13, -0.125), s2], 0.0030, 0.0036); const side = tube([V(-0.16, 0.205, -0.14), V(-0.24, 0.17, 0.0), V(-0.30, 0.10, 0.07)], 0.004, 0.0015); tube([V(0.20, 0.125, 0.015), V(0.21, 0.15, -0.10), third.clone().add(new THREE.Vector3(0, 0.036, 0))], 0.003, 0.0040);
  const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(bp, 3)); bg.setAttribute("normal", new THREE.Float32BufferAttribute(bn, 3)); bg.setIndex(bi);
  const LIGHTS = `float kk,m=mapShade(vW+N*.0006,.0016,.0016,kk);float vis=mix(1.,m,kk)*cloudShade(vW.xz);${NIGHT}`;
  const wood = new THREE.Mesh(bg, new THREE.ShaderMaterial({ uniforms: U, vertexShader: `varying vec3 vW,vN;void main(){vN=normal;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + SHADOW + `varying vec3 vW,vN;void main(){if(uPass>.5){gl_FragColor=vec4(1.);return;}vec3 V=normalize(cameraPosition-vW),N=normalize(vN);float b=fbm(vW.xy*vec2(180.,90.)+vW.z*120.);N=bump(N,vW,b*.0012,1.);${LIGHTS}vec3 c=mix(vec3(.080,.052,.030),vec3(.20,.145,.090),b);vec3 o=c*(uAmb*(.9+.4*N.y)*1.4+uSunCol*vis*max(dot(N,uSun),0.)*.8+uNight*1.7*max(dot(N,tl),0.));o+=skyCol(reflect(-V,N))*.05*uWet;gl_FragColor=vec4(fogged(o,vW),1.);}` })); group.add(wood);

  // leaves: every one its own bent, veined blade
  const L = { p: [], n: [], u: [], i: [] }, tan = new THREE.Vector3();
  const leaf = (at, d, up, len, wid, curl, r) => { const b = L.p.length / 3, sideV = new THREE.Vector3().crossVectors(d, up).normalize(), nn = new THREE.Vector3().crossVectors(sideV, d).normalize(), S = 16, X = 6;
    for (let i = 0; i <= S; i++) { const t = i / S, w = wid * Math.pow(Math.sin(Math.PI * Math.min(0.035 + t * 0.965, 1) ** 0.82), 0.85) + 0.0006; for (let j = 0; j <= X; j++) { const u = (j / X) * 2 - 1, lift = Math.abs(u) ** 1.3 * w * 0.42 + Math.sin(t * 17 + r * 9 + u) * w * 0.10 * Math.abs(u), q = at.clone().addScaledVector(d, t * len).addScaledVector(nn, lift - curl * t * t * len).addScaledVector(sideV, u * w); L.p.push(q.x, q.y, q.z); const m = nn.clone().addScaledVector(d, 2 * curl * t).addScaledVector(sideV, -u * 0.5).normalize(); L.n.push(m.x, m.y, m.z); L.u.push(u, t, r); } }
    for (let i = 0; i < S; i++) for (let j = 0; j < X; j++) { const q = b + i * (X + 1) + j; L.i.push(q, q + 1, q + X + 1, q + 1, q + X + 2, q + X + 1); } };
  const dress = (c, t0, t1, n, big) => { for (let i = 0; i < n; i++) { const t = t0 + ((t1 - t0) * i) / n, q = c.getPointAt(t); c.getTangentAt(t, tan); for (const s of [-1, 1]) { const a = rand() * 6.283, d = tan.clone().multiplyScalar(0.55 + rand() * 0.4).add(new THREE.Vector3(Math.cos(a), Math.sin(a) * 0.8 + 0.05, Math.sin(a * 1.7) * 0.9).multiplyScalar(0.75)).normalize(); if (d.z > 0.45 && Math.abs(q.x - F.x) < 0.10) d.z *= -0.6; leaf(q, d, new THREE.Vector3(s * 0.3, 1, 0.45), big * (0.7 + rand() * 0.55), big * (0.105 + rand() * 0.035), 0.12 + rand() * 0.38, rand()); } } leaf(c.getPointAt(t1), c.getTangentAt(t1, tan).clone(), new THREE.Vector3(0, 1, 0.4), big, big * 0.13, 0.2, rand()); };
  dress(main, 0.42, 0.99, 15, 0.068); dress(side, 0.2, 0.98, 7, 0.062); dress(main, 0.05, 0.42, 9, 0.075);
  leaf(V(0.03, 0.135, -0.03), new THREE.Vector3(-0.72, -0.30, 0.42).normalize(), new THREE.Vector3(0.2, 1, 0.5), 0.070, 0.0098, 0.34, 0.37); leaf(V(0.05, 0.132, -0.028), new THREE.Vector3(0.80, -0.24, 0.36).normalize(), new THREE.Vector3(-0.2, 1, 0.5), 0.066, 0.0092, 0.30, 0.62);
  const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(L.p, 3)); lg.setAttribute("normal", new THREE.Float32BufferAttribute(L.n, 3)); lg.setAttribute("aU", new THREE.Float32BufferAttribute(L.u, 3)); lg.setIndex(L.i);
  const leaves = new THREE.Mesh(lg, new THREE.ShaderMaterial({ uniforms: Object.assign({}, U, own), side: THREE.DoubleSide,
    vertexShader: COMMON + `attribute vec3 aU;varying vec3 vW,vN,vU;void main(){vU=aU;vN=normal;vec3 p=position;float k=aU.y*aU.y;p+=vec3(sin(uTime*1.3+aU.z*30.),sin(uTime*1.9+aU.z*50.)*1.2,cos(uTime*1.1+aU.z*40.))*k*.0022*(1.+uWet*1.4);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: COMMON + SHADOW + `uniform float uDis;varying vec3 vW,vN,vU;void main(){if(uPass>.5){gl_FragColor=vec4(1.);return;}vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;
      float au=abs(vU.x),vein=abs(fract(vU.y*11.-au*1.6)-.5)*2.;float side=smoothstep(.80,.98,vein)*smoothstep(1.,.2,au),rib=smoothstep(.13,.02,au);float cell=vn(vec2(vU.x*24.,vU.y*90.)+vU.z*50.);
      N=bump(N,vW,-side*.00022+rib*.0004+cell*.00010,1.);
      vec3 c=mix(vec3(.026,.070,.013),vec3(.060,.125,.022),vU.z*.7+.3*vn(vU.xy*vec2(2.,5.)+vU.z*9.));c*=.86+.24*cell;c=mix(c,vec3(.145,.185,.055),rib*.65+side*.25);c=mix(c,vec3(.21,.065,.025),smoothstep(.80,1.,vU.z)*smoothstep(.2,1.,vU.y)*.55);
      vec2 g=vec2(vU.x*3.,vU.y*11.)+vU.z*77.,id=floor(g),f=fract(g)-.5;float r=h21(id),on=step(.70,r)*smoothstep(r*.7,r*.7+.4,uDis);float s=length((f-(vec2(h21(id+3.),h21(id+7.))-.5)*.5)*vec2(1.,1.15))/(.10+.20*r*on);
      c=mix(c,vec3(.24,.20,.045),smoothstep(1.9,.9,s)*on*.7);c=mix(c,vec3(.050,.020,.010),smoothstep(1.,.75,s)*on);
      ${LIGHTS}float thru=max(dot(-N,uSun),0.)*.65+pow(max(dot(-V,uSun),0.),3.)*.75;
      vec3 o=c*(uAmb*(.85+.45*N.y)*1.5+uSunCol*vis*max(dot(N,uSun),0.)*.80)+c*vec3(1.6,1.5,.42)*uSunCol*thru*mix(.12,1.,vis)*(1.-rib*.5)*.95;
      o+=skyCol(reflect(-V,N))*(.035+.32*pow(1.-max(dot(N,V),0.),4.))*(1.+uWet*1.6)+uSunCol*vis*pow(max(dot(N,normalize(V+uSun)),0.),48.)*(.20+uWet*.5);
      o+=c*uNight*vec3(1.9,1.8,1.5)*(max(dot(N,tl),0.)*.7+.04)*.7+uNight*vec3(.9,.88,.8)*pow(max(dot(N,normalize(V+tl)),0.),40.)*.10;gl_FragColor=vec4(fogged(o,vW),1.);}` })); group.add(leaves);

  // drops of water on the skin
  const sph = new THREE.SphereGeometry(1, 20, 14), dg = new THREE.InstancedBufferGeometry(); dg.index = sph.index; dg.setAttribute("position", sph.attributes.position); const dp = [];
  for (let i = 0; i < 90; i++) { const u = rand() * 2 - 1, a = rand() * 6.283, s = Math.sqrt(1 - u * u), d = new THREE.Vector3(Math.cos(a) * s, u, Math.sin(a) * s), r = 0.0006 + rand() ** 4 * 0.0019; if (d.z < -0.3) continue; dp.push(F.x + d.x * (RADIUS * 0.985), F.y + d.y * RADIUS * 0.94, F.z + d.z * (RADIUS * 0.985), r); }
  for (let i = 0; i < 90; i++) { const k = ((rand() * L.p.length) / 3) | 0, r = 0.0007 + rand() ** 3 * 0.0018; dp.push(L.p[k * 3] + L.n[k * 3] * r * 0.4, L.p[k * 3 + 1] + L.n[k * 3 + 1] * r * 0.4, L.p[k * 3 + 2] + L.n[k * 3 + 2] * r * 0.4, r); }
  dg.setAttribute("iP", new THREE.InstancedBufferAttribute(new Float32Array(dp), 4)); dg.instanceCount = dp.length / 4;
  const dew = new THREE.Mesh(dg, new THREE.ShaderMaterial({ uniforms: Object.assign({}, U), transparent: true, 
    vertexShader: `attribute vec4 iP;uniform float uDew;varying vec3 vN,vW;varying float vF;void main(){vN=position;vF=step(length(iP.xyz-vec3(${F.toArray().map((x) => x.toFixed(4)).join(",")})),.056);vec3 p=iP.xyz+position*iP.w*uDew;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: COMMON + SHADOW + `varying vec3 vN,vW;varying float vF;void main(){if(uPass>.5)discard;vec3 V=normalize(cameraPosition-vW),N=normalize(vN);vec3 under=mix(vec3(.060,.120,.030),vec3(.26,.030,.026),vF);${LIGHTS}
      vec3 th=under*(uAmb*1.7+uSunCol*vis*(.35+1.1*pow(max(dot(-N,normalize(uSun*vec3(1.,1.,1.)+vec3(0.,.2,0.))),0.),3.))+uNight*1.6);float f=.03+.97*pow(1.-max(dot(N,V),0.),5.);vec3 o=mix(th*(.35+1.1*max(dot(-N,normalize(uSun+vec3(0.,.6,0.)))+.25,0.)),skyCol(reflect(-V,N)),f)+skyCol(vec3(N.x,.6,N.z))*.10*smoothstep(.2,.9,N.y)+uSunCol*vis*pow(max(dot(N,normalize(V+uSun)),0.),90.)*.30+uNight*pow(max(dot(N,normalize(V+tl)),0.),120.)*.7;gl_FragColor=vec4(min(o*1.1,vec3(.85)),clamp(.26+.8*f+.5*pow(max(dot(N,normalize(V+uSun)),0.),90.),0.,.9));}` })); dew.frustumCulled = false; group.add(dew);
  // one drop gathers at the crown and falls
  const fall = new THREE.Mesh(sph, dew.material.clone()); fall.material.uniforms = Object.assign({}, U); fall.material.vertexShader = `varying vec3 vN,vW;varying float vF;void main(){vN=normalize(mat3(modelMatrix)*position);vF=0.;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`; fall.frustumCulled = false; group.add(fall);
  const low = new THREE.Vector3(0, -1.22 * RADIUS, 0).applyQuaternion(TILT).add(F);
  group.traverse((o) => { o.frustumCulled = false; });
  return { group, dew, run(time, wet) { const per = wet > 0.3 ? 1.1 : 3.4, a = (time % per) / per, r = 0.0026; if (a < 0.72) { const k = a / 0.72; fall.position.copy(low); fall.position.y -= r * k; fall.scale.set(r * k * 0.9, r * k * (1 + k * 0.35), r * k * 0.9); } else { const t = (a - 0.72) * per; fall.position.copy(low); fall.position.y -= r + 4.9 * t * t; fall.scale.set(r * 0.85, r * 1.1, r * 0.85); } } };
}
