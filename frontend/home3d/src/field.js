import * as THREE from "three";
import { COMMON } from "./glsl.js";

// Small seeded random, so that the field looks the same on every visit.
export function rng(seed) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const SWAY = /* glsl */ `
uniform vec4 uHand;   // where the visitor's cursor touches the crop: x, z, strength, -
uniform vec2 uHandVel;
vec2 sway(vec2 xz,float rnd){
  vec2 wd=vec2(.86,.5);
  float g=vn(xz*.13-wd*uTime*.55);
  float f=sin(uTime*2.3+rnd*6.28+dot(xz,wd)*.9);
  vec2 b=wd*(g*g*.95-.08+f*.06*(.4+g));
  vec2 d=xz-uHand.xy;float r2=dot(d,d);
  float k=exp(-r2/2.6)*uHand.z;
  b+=(normalize(d+1e-4)*.95+uHandVel*.6)*k;
  float q=(length(xz)-uHeal)/1.8;
  b+=normalize(xz+1e-4)*exp(-q*q)*.55*step(-4.,uHeal);
  return b;
}
`;

function bladeGeometry(segs) {
  const pos = [], idx = [];
  for (let i = 0; i < segs; i++) { const t = i / segs; pos.push(-1, t, 0, 1, t, 0); }
  pos.push(0, 1, 0);
  for (let i = 0; i < segs - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const a = (segs - 1) * 2; idx.push(a, a + 1, a + 2);
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

function shuffleFill(list, comps, rand) {
  for (let i = list.length - 1; i > 0; i--) { const j = (rand() * (i + 1)) | 0; [list[i], list[j]] = [list[j], list[i]]; }
  const out = comps.map((c) => new Float32Array(list.length * c));
  list.forEach((it, i) => { let o = 0; comps.forEach((c, k) => { for (let j = 0; j < c; j++) out[k][i * c + j] = it[o++]; }); });
  return out;
}

// The footpath the camera walks down, and room to stand in front of the plant.
const onPath = (x, z) => (z > 0.3 && z < 34 && Math.abs(x - 0.09) < 0.2 + (z < 4 ? 0.18 : 0)) || Math.hypot(x, z) < 0.34 || (z > 0 && z < 2.6 && Math.abs(x - 0.25) < 0.75);

export function buildField(U, tier) {
  const group = new THREE.Group(), rand = rng(7);
  const mat = new THREE.ShaderMaterial({
    uniforms: U, side: THREE.DoubleSide,
    vertexShader: COMMON + SWAY + /* glsl */ `
      attribute vec3 iPos; attribute vec4 iDat;
      varying vec3 vW,vN; varying vec3 vS; varying float vT,vR;
      void main(){
        float t=position.y; vec2 xz=iPos.xy; float H=iPos.z;
        vS=cropState(xz); vT=t; vR=iDat.z;
        H*=1.-.16*vS.x*iDat.z;
        vec2 ld=vec2(cos(iDat.x),sin(iDat.x));
        vec2 b=ld*(iDat.y+.35*vS.x*iDat.z+.28*vS.y)+sway(xz,iDat.z);
        float a=clamp(length(b),.02,1.9); vec2 bd=b/length(b);
        float at=a*t;
        vec3 p=vec3(bd.x*(1.-cos(at)),sin(at),bd.y*(1.-cos(at)))*H/a;
        vec3 tg=vec3(bd.x*sin(at),cos(at),bd.y*sin(at));
        vec3 sd=vec3(-ld.y,0.,ld.x);
        p.xz+=xz;
        float dist=length(cameraPosition-p);
        float w=iDat.w*(1.+dist*.035)*(1.-t*t)*min(1.,t*4.+.45);
        p+=sd*position.x*w;
        vN=normalize(cross(sd,tg)+sd*position.x*.55);
        vW=p;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: COMMON + /* glsl */ `
      varying vec3 vW,vN,vS; varying float vT,vR;
      void main(){
        vec3 V=normalize(cameraPosition-vW), N=normalize(vN); if(dot(N,V)<0.)N=-N;
        vec3 g=mix(vec3(.018,.055,.012),mix(vec3(.10,.25,.030),vec3(.19,.33,.045),vR),vT);
        float blot=smoothstep(.35,.75,vn(vW.xz*9.+vW.y*14.)+vS.x*.25);
        vec3 bad=mix(vec3(.27,.23,.07),vec3(.17,.085,.035),blot*.8)*(.35+.75*vT);
        vec3 gold=mix(vec3(.17,.12,.022),mix(vec3(.62,.36,.055),vec3(.72,.50,.12),vR),vT);
        vec3 c=mix(g,bad,vS.x*(.7+.3*vR)); c=mix(c,gold,vS.y);
        float ao=mix(.16,1.,smoothstep(0.,.8,vT));
        float dif=max(dot(N,uSun)*.6+.4,0.)*smoothstep(-.02,.12,uSun.y+.06);
        float thru=pow(max(dot(-V,uSun),0.),5.);
        vec3 L=uAmb*(.65+.5*N.y)*ao*1.5+uSunCol*(dif*.42*ao+thru*1.25*smoothstep(.15,1.,vT));
        c*=L;
        vec3 Hf=normalize(V+uSun);
        c+=uSunCol*pow(max(dot(N,Hf),0.),38.)*.10*vT*(1.-vS.x*.7);
        c+=vec3(.95,1.25,.28)*vS.z*(.25+1.6*vT*vT);
        gl_FragColor=vec4(fogged(c,vW),1.);
      }`,
  });

  // close rows: full, thin blades
  const near = [], heads = [];
  for (let x = -11; x < 11; x += 0.34) for (let z = -14; z < 27; z += 0.34) {
    const cx = x + (rand() - 0.5) * 0.12, cz = z + (rand() - 0.5) * 0.12;
    if (onPath(cx, cz)) continue;
    const n = 13, hh = 0.78 + rand() * 0.22;
    for (let i = 0; i < n; i++) {
      const a = rand() * 6.283, r = Math.sqrt(rand()) * 0.075;
      near.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r, hh * (0.75 + rand() * 0.45), a, 0.15 + rand() * 0.95, rand(), 0.0075 + rand() * 0.006]);
    }
    heads.push([cx, cz, hh * 1.06, rand() * 6.283, rand()], [cx, cz, hh * 0.98, rand() * 6.283, rand()]);
  }
  // distant rows: fewer, wider blades
  const far = [];
  for (let x = -75; x < 75; x += 0.62) for (let z = -95; z < 31; z += 0.62) {
    if (x > -11 && x < 11 && z > -14 && z < 27) continue;
    if (Math.abs(x) > 26 + (31 - z) * 0.75) continue; // never in view
    const cx = x + (rand() - 0.5) * 0.3, cz = z + (rand() - 0.5) * 0.3;
    if (onPath(cx, cz)) continue;
    for (let i = 0; i < 5; i++) { const a = rand() * 6.283; far.push([cx + (rand() - 0.5) * 0.5, cz + (rand() - 0.5) * 0.5, 0.75 + rand() * 0.4, a, 0.2 + rand() * 0.9, rand(), 0.017 + rand() * 0.012]); }
  }
  const meshes = [];
  const add = (geo, list, share) => {
    const [p, d] = shuffleFill(list, [3, 4], rand);
    geo.setAttribute("iPos", new THREE.InstancedBufferAttribute(p, 3));
    geo.setAttribute("iDat", new THREE.InstancedBufferAttribute(d, 4));
    geo.userData.full = list.length; geo.instanceCount = (list.length * share) | 0;
    const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; group.add(m); meshes.push(geo);
  };
  add(bladeGeometry(5), near, 1); add(bladeGeometry(3), far, 1);

  // ears of grain, only while the field ripens
  const gp = [], gi = [], ico = new THREE.OctahedronGeometry(1, 0).attributes.position;
  const N = 13;
  for (let k = 0; k < N; k++) for (let v = 0; v < ico.count; v++) { gp.push(ico.getX(v), ico.getY(v), ico.getZ(v)); gi.push(k / (N - 1), k % 2 ? 1 : -1); }
  const hg = new THREE.InstancedBufferGeometry();
  hg.setAttribute("position", new THREE.Float32BufferAttribute(gp, 3));
  hg.setAttribute("aK", new THREE.Float32BufferAttribute(gi, 2));
  const [hp, hd] = shuffleFill(heads, [3, 2], rand);
  hg.setAttribute("iPos", new THREE.InstancedBufferAttribute(hp, 3)); hg.setAttribute("iDat", new THREE.InstancedBufferAttribute(hd, 2));
  hg.userData.full = heads.length; hg.instanceCount = heads.length;
  const headMat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: COMMON + SWAY + /* glsl */ `
      attribute vec3 iPos; attribute vec2 iDat,aK; varying vec3 vW,vN; varying float vK;
      void main(){
        float ripe=cropState(iPos.xy).y; vec2 xz=iPos.xy; vK=aK.x;
        vec2 ld=vec2(cos(iDat.x),sin(iDat.x));
        vec2 b=ld*.35+sway(xz,iDat.y); float a=clamp(length(b),.02,1.6); vec2 bd=b/length(b); float H=iPos.z;
        vec3 top=vec3(bd.x*(1.-cos(a)),sin(a),bd.y*(1.-cos(a)))*H/a; top.xz+=xz;
        float s=aK.x; float ar=a+.3+s*1.9; vec3 dir=vec3(bd.x*sin(ar),cos(ar),bd.y*sin(ar));
        vec3 arc=vec3(bd.x*(cos(a+.3)-cos(ar)),sin(ar)-sin(a+.3),bd.y*(cos(a+.3)-cos(ar)))*.26/1.9;
        vec3 sd=normalize(vec3(-bd.y,0.,bd.x));
        vec3 up=normalize(cross(dir,sd));
        vec3 q=position*vec3(.0105,.021,.0105)*(1.-.45*s)*ripe;
        vec3 p=top+arc*ripe+sd*(q.x+aK.y*.012*ripe)+dir*q.y+up*q.z;
        vN=normalize(sd*position.x+dir*position.y+up*position.z); vW=p;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader: COMMON + /* glsl */ `
      varying vec3 vW,vN; varying float vK;
      void main(){ vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
        vec3 c=mix(vec3(.62,.36,.07),vec3(.80,.56,.17),vK);
        c*=uAmb*1.2+uSunCol*(max(dot(N,uSun)*.5+.5,0.)*.45+pow(max(dot(-V,uSun),0.),4.)*1.1);
        gl_FragColor=vec4(fogged(c,vW),1.);}`,
  });
  const hm = new THREE.Mesh(hg, headMat); hm.frustumCulled = false; group.add(hm); meshes.push(hg);

  // flooded paddy: still water that mirrors the sky
  const water = new THREE.Mesh(new THREE.PlaneGeometry(700, 700).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + /* glsl */ `
      varying vec3 vW;
      void main(){
        vec3 v=vW-cameraPosition;float d=length(v);v/=d;
        float k=1./(1.+d*.12);
        vec2 p=vW.xz*2.2;float t=uTime*.35;
        vec2 n=vec2(vn(p+vec2(t,.3*t))-vn(p+vec2(1.3-t,.7)),vn(p+vec2(4.1,t))-vn(p-vec2(t,2.2)))*.09*k;
        vec3 N=normalize(vec3(n.x,1.,n.y));
        vec3 r=reflect(v,N);r.y=abs(r.y);
        float fr=.04+.96*pow(1.-max(dot(-v,N),0.),4.);
        vec3 st=cropState(vW.xz);
        vec3 mud=mix(vec3(.045,.036,.020),vec3(.060,.034,.014),st.x)*(uAmb*2.2+uSunCol*.12)*(.7+.5*vn(vW.xz*3.));
        vec3 refl=skyCol(r)*mix(vec3(1.),vec3(.28,.36,.20),.35+smoothstep(2.,30.,d)*.55);
        vec3 c=mix(mud,refl,clamp(fr*1.15,0.,.92));
        c+=vec3(.7,1.,.2)*st.z*.5;
        gl_FragColor=vec4(fogged(c,vW),1.);
      }`,
  }));
  group.add(water);
  return { group, setShare(s) { meshes.forEach((g) => { g.instanceCount = (g.userData.full * s) | 0; }); } };
}

export function buildSky(U) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 32), new THREE.ShaderMaterial({
    uniforms: U, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: `varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
    fragmentShader: COMMON + /* glsl */ `
      varying vec3 vD;
      void main(){
        vec3 d=normalize(vD); vec3 c=skyCol(d);
        float s=max(dot(d,uSun),0.);
        // clouds, lit from the side the sun is on
        if(d.y>.01){
          vec2 q=d.xz/(d.y+.16)*1.15+vec2(uTime*.006,0.);
          float n=fbm(q+fbm(q*1.7)*.55);
          float m=smoothstep(1.02-uCloud*.75,1.22-uCloud*.35,n+.22)*smoothstep(.01,.16,d.y);
          float n2=fbm(q+uSun.xz*.14+.02);
          vec3 cl=mix(uHor*.55+uTop*.7+uAmb*.25,uHor*1.1+uSunCol*(.10+.45*pow(s,5.)),clamp((n-n2)*3.+.45,0.,1.));
          c=mix(c,cl,m*.8);
          c+=uSunCol*m*(1.-m)*pow(s,14.)*.9;
        }
        c+=uSunCol*smoothstep(.99935,.99965,s)*5.*(1.-uCloud*.35);
        // stars
        if(uStar>.01&&d.y>0.){ vec2 g=vec2(atan(d.x,-d.z)*90.,asin(d.y)*110.);vec2 i=floor(g);float h=h21(i);
          float st=smoothstep(.955,1.,h)*smoothstep(.24,.0,length(fract(g)-.5+(h21(i+3.)-.5)*.4));
          c+=st*uStar*(.5+.5*sin(uTime*(1.+h*3.)+h*40.))*vec3(.8,.9,1.2)*smoothstep(0.,.25,d.y); }
        // far hills, then a line of trees
        float az=atan(d.x,-d.z);
        float h1=.052*fbm(vec2(az*3.1+3.,1.))+.012, h2=.040*fbm(vec2(az*5.3+9.,4.))+.004;
        float tr=.012+.020*fbm(vec2(az*22.,7.))+.010*vn(vec2(az*95.,2.))*step(.45,vn(vec2(az*13.,5.)));
        float e=.0016;
        vec3 dark=uAmb*vec3(.10,.17,.16);
        vec3 haze=skyCol(normalize(vec3(d.x,.02,d.z)));
        c=mix(c,mix(haze,uTop*.8+dark,.30),smoothstep(e,-e,d.y-h1));
        c=mix(c,mix(haze,uTop*.45+dark,.48),smoothstep(e,-e,d.y-h2));
        c=mix(c,mix(haze,dark*.8,.66),smoothstep(e*.7,-e*.7,d.y-tr*.62));
        c=mix(c,haze,smoothstep(.012,-.002,d.y)*.7);
        gl_FragColor=vec4(c,1.);
      }`,
  }));
  m.frustumCulled = false; m.renderOrder = -10;
  return m;
}

export function buildAir(U) {
  const group = new THREE.Group(), rand = rng(21);
  // floating pollen by day, fireflies by night
  const n = 420, p = new Float32Array(n * 3), r = new Float32Array(n);
  for (let i = 0; i < n; i++) { p.set([(rand() - 0.5) * 16, 0.25 + rand() * 2.6, -9 + rand() * 32], i * 3); r[i] = rand(); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("aR", new THREE.BufferAttribute(r, 1));
  const pts = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: COMMON + /* glsl */ `attribute float aR;uniform float uPx;varying float vA;varying vec3 vC;
      void main(){vec3 p=position;float t=uTime*(.15+.25*aR);p+=vec3(sin(t+aR*40.),sin(t*1.3+aR*70.)*.6,cos(t*.9+aR*20.))*.5;
      vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;gl_Position=projectionMatrix*m;
      float blink=pow(.5+.5*sin(uTime*(1.+aR*1.6)+aR*60.),4.);
      float thru=pow(max(dot(normalize(p-cameraPosition),uSun),0.),6.);
      vC=mix(uSunCol*.10*(.25+thru*2.),vec3(1.5,2.1,.45)*blink,uNight);
      vA=smoothstep(.15,.6,d)*smoothstep(26.,10.,d)*step(aR,mix(1.,.4,uNight));
      gl_PointSize=clamp(uPx*mix(.012,.028,uNight)*(.6+aR)/d,1.,14.);}`,
    fragmentShader: `varying float vA;varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*vA*pow(max(1.-r,0.),1.6),1.);}`,
  }));
  pts.frustumCulled = false; group.add(pts);

  // a flock crossing the sunrise
  const bg = new THREE.InstancedBufferGeometry();
  bg.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, -.35, 0, 0, .35, -1, 0, .1, 0, 0, -.35, 1, 0, .1, 0, 0, .35], 3));
  const ip = []; for (let i = 0; i < 15; i++) { const s = i % 2 ? 1 : -1, k = Math.ceil(i / 2); ip.push(s * k * 1.7 + rand() * 0.8, k * 0.25 + rand() * 0.7, k * 1.5 + rand(), rand()); }
  bg.setAttribute("iB", new THREE.InstancedBufferAttribute(new Float32Array(ip), 4)); bg.instanceCount = 15;
  const birds = new THREE.Mesh(bg, new THREE.ShaderMaterial({
    uniforms: U, side: THREE.DoubleSide,
    vertexShader: COMMON + /* glsl */ `attribute vec4 iB;varying vec3 vW;void main(){vec3 p=position*.62;
      float fl=sin(uTime*(6.+iB.w*2.)+iB.w*30.)*(.35+.65*smoothstep(-.3,.5,sin(uTime*.5+iB.w*9.)));
      p.y+=abs(position.x)*fl*.42;
      float t=mod(uTime*1.7+18.,110.);
      vW=p+iB.xyz+vec3(t-48.,17.+sin(uTime*.3+iB.w*5.)*.7,-62.);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + `varying vec3 vW;void main(){gl_FragColor=vec4(fogged(uAmb*.12,mix(cameraPosition,vW,.5)),1.);}`,
  }));
  birds.frustumCulled = false; group.add(birds);
  return group;
}
