// The one plant the story follows: its leaves, the spots, the dew, and the roots below.
import * as THREE from "three";
import { COMMON } from "./glsl.js";
import { rng } from "./field.js";
import { LEAF_CURVE } from "./env.js";

const HALF_W = 0.046;
// lesions on the main leaf: across the leaf (-1..1), along it (0..1), size
export const SPOTS = [[0.18, 0.665, 1.0], [-0.42, 0.60, 0.62], [0.46, 0.745, 0.7], [-0.3, 0.80, 0.5], [0.4, 0.545, 0.45], [-0.5, 0.71, 0.4], [0.05, 0.47, 0.5]];

function ribbon(curve, halfW, id, roll, out) {
  const S = 72, X = 6, len = curve.getLength();
  const base = out.pos.length / 3, up = new THREE.Vector3(0, 1, 0), tan = new THREE.Vector3(), side = new THREE.Vector3(), nor = new THREE.Vector3(), p = new THREE.Vector3();
  const end = curve.getPoint(1).sub(curve.getPoint(0)); const flat = new THREE.Vector3(-end.z, 0, end.x).normalize();
  for (let i = 0; i <= S; i++) {
    const t = i / S; curve.getPoint(t, p); curve.getTangent(t, tan);
    side.copy(flat).addScaledVector(tan, -flat.dot(tan)).normalize().applyAxisAngle(tan, roll * t);
    nor.crossVectors(tan, side).normalize(); if (nor.dot(up) < 0) nor.negate();
    const w = halfW * Math.min(1, 0.35 + t * 3.2) * Math.pow(1 - Math.pow(t, 3.2), 0.8);
    for (let j = 0; j <= X; j++) {
      const u = (j / X) * 2 - 1, lift = Math.pow(Math.abs(u), 1.4) * w * 0.34 + Math.sin(t * 38 + u * 2) * w * 0.03 * Math.abs(u);
      out.pos.push(p.x + side.x * u * w + nor.x * lift, p.y + side.y * u * w + nor.y * lift, p.z + side.z * u * w + nor.z * lift);
      const n = nor.clone().addScaledVector(side, -Math.sign(u) * Math.abs(u) * 0.42).normalize();
      out.nor.push(n.x, n.y, n.z); out.uv.push(u, t); out.id.push(id, len / halfW);
    }
  }
  for (let i = 0; i < S; i++) for (let j = 0; j < X; j++) { const a = base + i * (X + 1) + j, b = a + X + 1; out.idx.push(a, a + 1, b, a + 1, b + 1, b); }
}

export function buildPlant(U) {
  const group = new THREE.Group(), rand = rng(3), o = { pos: [], nor: [], uv: [], id: [], idx: [] };
  ribbon(LEAF_CURVE, HALF_W, 0, 0.0, o);
  for (let i = 1; i < 19; i++) {
    const a = 1.35 + (i / 18) * 4.6 + rand() * 0.3, h = 0.72 + rand() * 0.42, r = 0.25 + rand() * 0.5, d = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), droop = rand() * 0.4;
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(d.x * 0.02, 0, d.z * 0.02), new THREE.Vector3(d.x * 0.05, h * 0.5, d.z * 0.05),
      new THREE.Vector3(d.x * r * 0.35, h * 0.9, d.z * r * 0.35), new THREE.Vector3(d.x * r * 0.75, h * (1.02 - droop * 0.2), d.z * r * 0.75), new THREE.Vector3(d.x * r * 1.25, h * (0.95 - droop), d.z * r * 1.25)]);
    ribbon(c, 0.018 + rand() * 0.012, i, (rand() - 0.5) * 1.2, o);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(o.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(o.nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(o.uv, 2)); g.setAttribute("aId", new THREE.Float32BufferAttribute(o.id, 2)); g.setIndex(o.idx);
  const SWAY = `uniform vec3 uSway;vec3 bendP(vec3 p,float t,float id){float k=t*t;return p+uSway*k*(id<.5?1.:1.4+sin(id*5.+uTime*1.3)*.8);}`;
  const leaf = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: U, side: THREE.DoubleSide,
    vertexShader: COMMON + SWAY + `attribute vec2 aId;varying vec2 vU,vI;varying vec3 vN,vW;void main(){vU=uv;vI=aId;vN=normal;vec3 p=bendP(position,uv.y,aId.x);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: COMMON + /* glsl */ `
      uniform float uDis,uScan,uScanOn,uFound; uniform vec3 uSpots[${SPOTS.length}];
      varying vec2 vU,vI;varying vec3 vN,vW;
      // blast spots are eye shaped: pointed at both ends, long side along the leaf
      float spindle(vec2 p,vec3 s,float grow){
        vec2 q=p-vec2(s.x,s.y*vI.y); q.x+=(vn(p*vec2(1.2,2.2)+s.x*9.)-.5)*.20*s.z;
        q.x/=.34*s.z*grow+.001; q.y/=1.45*s.z*grow+.001;
        float e=1.-min(abs(q.y),1.6); return e>0.?abs(q.x)/max(e*(1.6-.6*e),.05):4.+abs(q.x);
      }
      void main(){
        vec3 V=normalize(cameraPosition-vW),N=normalize(vN);float face=sign(dot(N,V));N*=face;
        vec2 p=vec2(vU.x,vU.y*vI.y);
        float fw=fwidth(vU.x);
        float fine=(sin(vU.x*62.)*.5+.5)*smoothstep(.05,.015,fw);
        float major=smoothstep(.80,1.,cos(vU.x*18.85))*smoothstep(.10,.03,fw);
        float rib=smoothstep(.10,.02,abs(vU.x));
        float cell=vn(vec2(p.x*30.,p.y*5.));
        vec3 c=mix(vec3(.075,.21,.022),vec3(.13,.30,.035),vn(p*vec2(1.5,.6)+vI.x*7.));
        c*=.82+.25*fine+.16*cell; c=mix(c,vec3(.26,.42,.12),major*.35+rib*.6);
        float dis=uDis*(vI.x<.5?1.:.8), halo=0.,edge=0.,core=0.,ring=0.;
        for(int i=0;i<${SPOTS.length};i++){
          vec3 s=uSpots[i]; if(vI.x>.5){ if(i>3)break; s.y=fract(s.y+vI.x*.37)*.75+.15; }
          float gr=smoothstep(float(i)*.08,.55+float(i)*.07,dis); if(gr<.01)continue;
          float d=spindle(p,s,gr);
          halo=max(halo,smoothstep(2.6,1.,d)*gr); edge=max(edge,smoothstep(1.12,.92,d)); core=max(core,smoothstep(.66,.40,d));
          if(i==0&&vI.x<.5) ring=smoothstep(.25,0.,abs(d-1.35));
        }
        c=mix(c,vec3(.40,.36,.06),halo*.75); c=mix(c,vec3(.42,.33,.08),dis*.35*smoothstep(.55,1.,vU.y+vn(p*2.)*.3));
        c=mix(c,vec3(.115,.034,.012)*(.8+.4*cell),edge); c=mix(c,vec3(.34,.31,.25)*(.7+.4*cell),core);
        float thick=(.55+.45*(1.-major))*(1.-rib*.55)*(1.-edge*.75+core*.25);
        float thru=max(dot(-N,uSun),0.)*.55+pow(max(dot(-V,uSun),0.),3.)*.9;
        float dif=max(dot(N,uSun)*.7+.3,0.);
        vec3 lit=uAmb*(.75+.45*N.y)*1.35+uSunCol*dif*.34;
        vec3 o=c*lit+c*vec3(1.15,1.08,.45)*uSunCol*thru*thick*(vI.x<.5?.72:.40);
        o*=vI.x<.5?1.:mix(.12,1.,smoothstep(0.,.55,vU.y));
        float sp=pow(max(dot(N,normalize(V+uSun)),0.),46.);
        float fre=pow(1.-max(dot(N,V),0.),4.);
        o+=uSunCol*sp*.16*(.5+fine)*(1.-edge)+skyCol(reflect(-V,N))*fre*.22*(1.-edge*.7);
        // night: a torch from the visitor's side, then the scan line
        vec3 tl=normalize(vec3(-.35,.75,.55));
        o+=c*uNight*vec3(1.25,1.12,.85)*(max(dot(N,tl),0.)*.75+.05)*(vI.x<.5?1.:.35);
        if(vI.x<.5){
          float sd=vU.y-uScan; float band=exp(-sd*sd*9000.)+exp(-abs(sd)*38.)*step(sd,0.)*.35;
          vec2 gq=fract(vec2(p.x*4.,p.y*4.)); float grid=max(smoothstep(.06,.0,gq.x),smoothstep(.06,.0,gq.y));
          vec3 tone=vec3(1.7,1.05,.12);
          o+=tone*band*uScanOn*(.8+.5*fine); o+=tone*grid*exp(-abs(sd)*22.)*step(sd,0.)*uScanOn*.35;
          o+=tone*ring*uFound*(.55+.3*sin(uTime*3.));
        }
        gl_FragColor=vec4(fogged(o,vW),1.);
      }`,
  }));
  leaf.frustumCulled = false; group.add(leaf);

  // dew on the main leaf
  const drops = 46, dg = new THREE.InstancedBufferGeometry(), sph = new THREE.SphereGeometry(1, 18, 12);
  dg.index = sph.index; dg.setAttribute("position", sph.attributes.position);
  const dp = [], S = 72, X = 7;
  for (let i = 0; i < drops; i++) {
    const row = 22 + ((rand() * 46) | 0), col = 1 + ((rand() * 5) | 0), k = (row * X + col) * 3, r = 0.0016 + Math.pow(rand(), 3) * 0.0058;
    dp.push(o.pos[k] + o.nor[k] * r * 0.55, o.pos[k + 1] + o.nor[k + 1] * r * 0.55, o.pos[k + 2] + o.nor[k + 2] * r * 0.55, r, row / S);
  }
  const ib = new THREE.InstancedInterleavedBuffer(new Float32Array(dp), 5);
  dg.setAttribute("iP", new THREE.InterleavedBufferAttribute(ib, 4, 0)); dg.setAttribute("iT", new THREE.InterleavedBufferAttribute(ib, 1, 4)); dg.instanceCount = drops;
  const dew = new THREE.Mesh(dg, new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: COMMON + SWAY + `attribute vec4 iP;attribute float iT;uniform float uDew;varying vec3 vN,vW;void main(){vN=position;vec3 p=bendP(iP.xyz,iT,0.)+position*iP.w*uDew*vec3(1.,.8,1.);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: COMMON + /* glsl */ `varying vec3 vN,vW;void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
      vec3 r=refract(-V,N,.75);vec3 thru=mix(vec3(.10,.26,.03)*(uAmb*1.6+uSunCol*.25),skyCol(normalize(vec3(-r.x,abs(r.y)+.05,r.z))),smoothstep(-.2,.7,-N.y+.25));
      float f=.03+.97*pow(1.-max(dot(N,V),0.),5.);vec3 c=mix(thru,skyCol(reflect(-V,N)),f);
      c+=uSunCol*pow(max(dot(reflect(-V,N),normalize(uSun+vec3(0.,.35,.7))),0.),90.)*2.5+uSunCol*pow(max(dot(r,uSun),0.),10.)*.5;
      gl_FragColor=vec4(c,1.);}`,
  }));
  dew.frustumCulled = false; group.add(dew);
  return { group, dew };
}

export function buildUnder(U) {
  const group = new THREE.Group(), rand = rng(11);
  const SOIL = /* glsl */ `
    uniform vec3 uNut; uniform float uNutOn;
    vec3 soilLight(vec3 w,vec3 n){
      vec3 l=vec3(0.,.25,.15)-w; float d=length(l); float shaft=exp(-length(w.xz-vec2(.1,.0))*1.5)*smoothstep(-2.,.1,w.y);
      vec3 c=vec3(1.5,.98,.52)*(max(dot(n,l/d),0.)*.8+.2)/(1.+d*d*1.7)+vec3(.9,.62,.34)*shaft*.35+vec3(.055,.045,.05);
      vec3 q=vec3(0.,-.65,.1)-w; float e=length(q); c+=uNut*uNutOn*(max(dot(n,q/e),0.)*.7+.3)*.55/(1.+e*e*2.6); return c; }
    vec3 deep(vec3 c,vec3 w){float d=length(w-cameraPosition);return mix(c,vec3(.018,.011,.008)+uNut*uNutOn*.012,1.-exp(-pow(d*.23,2.)));}
  `;
  // cut face of the soil behind the roots
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 7, 120, 60), new THREE.ShaderMaterial({
    uniforms: U, side: THREE.DoubleSide,
    vertexShader: COMMON + `varying vec3 vW;void main(){vec3 p=position;p.y-=3.45;p.z=-1.15-.35*fbm(position.xy*1.3)+.018*position.x*position.x;p.z+=.12*vn(position.xy*5.);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: COMMON + SOIL + /* glsl */ `varying vec3 vW;void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(n,cameraPosition-vW)<0.)n=-n;
      vec2 p=vW.xy;float a=fbm(p*7.),b=vn(p*46.),e=vn(p*46.+vec2(.6,.6));n=normalize(n+vec3(b-e,b-vn(p*46.+vec2(-.5,.5)),0.)*.9);
      float lay=smoothstep(-.25,-.6,vW.y+a*.35);
      vec3 c=mix(vec3(.13,.066,.030),vec3(.20,.095,.038),lay)*(.45+a*.9)*(.75+.5*b);
      c=mix(c,vec3(.32,.24,.16),smoothstep(.80,.9,vn(p*13.))*.6);
      gl_FragColor=vec4(deep(c*soilLight(vW,n)*1.7,vW),1.);}`,
  }));
  group.add(wall);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(16, 9, 100, 60).rotateX(Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: U, side: THREE.DoubleSide,
    vertexShader: COMMON + `varying vec3 vW;void main(){vec3 p=position;p.y=-.03-.09*fbm(p.xz*3.);vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: COMMON + SOIL + `varying vec3 vW;void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(n,cameraPosition-vW)<0.)n=-n;float a=fbm(vW.xz*9.);vec3 c=vec3(.11,.058,.028)*(.4+a);gl_FragColor=vec4(deep(c*soilLight(vW,n)*1.8+vec3(1.6,1.05,.55)*exp(-length(vW.xz)*7.)*.5,vW),1.);}`,
  }));
  group.add(ceil);

  // roots
  const pos = [], nor = [], at = [], idx = [], targets = [];
  const tube = (curve, r0, r1, S, t0, t1) => {
    const R = 6, f = curve.computeFrenetFrames(S, false), base = pos.length / 3;
    for (let i = 0; i <= S; i++) { const t = i / S, c = curve.getPointAt(t), r = r0 + (r1 - r0) * t;
      for (let j = 0; j < R; j++) { const a = (j / R) * 6.283, n = f.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(f.binormals[i], Math.sin(a)); pos.push(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r); nor.push(n.x, n.y, n.z); at.push(t0 + (t1 - t0) * t); } }
    for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) { const a = base + i * R + j, b = base + i * R + ((j + 1) % R); idx.push(a, a + R, b, b, a + R, b + R); }
  };
  for (let i = 0; i < 44; i++) {
    const a = rand() * 6.283, sp = 0.15 + rand() * 1.0, dep = 0.55 + rand() * 1.05, pts = [];
    for (let k = 0; k <= 6; k++) { const t = k / 6; pts.push(new THREE.Vector3(Math.cos(a) * sp * Math.pow(t, 0.75) + (rand() - 0.5) * 0.11 * t, 0.03 - dep * Math.pow(t, 1.15), Math.sin(a) * sp * Math.pow(t, 0.75) * 0.72 + (rand() - 0.5) * 0.11 * t)); }
    const c = new THREE.CatmullRomCurve3(pts); tube(c, 0.0105 + rand() * 0.005, 0.0022, 30, 0, 1);
    for (let k = 0; k < 9; k++) {
      const t = 0.2 + rand() * 0.72, p = c.getPointAt(t), d = new THREE.Vector3(rand() - 0.5, -0.25 - rand() * 0.5, rand() - 0.5).normalize(), l = 0.07 + rand() * 0.17;
      tube(new THREE.QuadraticBezierCurve3(p, p.clone().addScaledVector(d, l * 0.5).add(new THREE.Vector3((rand() - 0.5) * 0.06, 0.02, (rand() - 0.5) * 0.06)), p.clone().addScaledVector(d, l)), 0.0032, 0.0009, 7, t, Math.min(t + 0.15, 1.1));
      if (p.z > -0.35) targets.push(p);
    }
  }
  const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); rg.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); rg.setAttribute("aT", new THREE.Float32BufferAttribute(at, 1)); rg.setIndex(idx);
  group.add(new THREE.Mesh(rg, new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `attribute float aT;varying float vT;varying vec3 vN,vW;void main(){vT=aT;vN=normal;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader: COMMON + SOIL + `varying float vT;varying vec3 vN,vW;void main(){vec3 n=normalize(vN),V=normalize(cameraPosition-vW);
      vec3 c=mix(vec3(.80,.66,.44),vec3(.62,.42,.22),vT)*(.8+.3*vn(vW.xy*90.));vec3 o=c*soilLight(vW,n)*1.25;
      o+=c*vec3(1.,.8,.5)*pow(1.-max(dot(n,V),0.),3.)*.22;
      float pulse=pow(.5+.5*sin(vT*13.+uTime*3.2+vW.x*3.),7.);o+=uNut*uNutOn*(pulse*1.5+.10);
      gl_FragColor=vec4(deep(o,vW),1.);}`,
  })));

  // stones
  const st = new THREE.InstancedBufferGeometry(), ico = new THREE.IcosahedronGeometry(1, 1);
  st.setAttribute("position", ico.attributes.position); st.setAttribute("normal", ico.attributes.normal);
  const sp = []; for (let i = 0; i < 260; i++) { const x = (rand() - 0.5) * 6, y = -0.12 - rand() * 2.2, z = -1.1 + rand() * 1.0; if (Math.abs(x) < 0.3 && y > -1 && z > -0.6) continue; sp.push(x, y, z, 0.012 + Math.pow(rand(), 3) * 0.10); }
  st.setAttribute("iP", new THREE.InstancedBufferAttribute(new Float32Array(sp), 4)); st.instanceCount = sp.length / 4;
  const stones = new THREE.Mesh(st, new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: COMMON + `attribute vec4 iP;varying vec3 vN,vW;varying float vR;void main(){vR=fract(iP.x*7.3);vec3 q=position*(.75+.5*vn(position.xy*1.4+iP.x*9.));q*=vec3(1.25,.75,1.);vN=normalize(position*vec3(.8,1.3,1.));vW=q*iP.w+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + SOIL + `varying vec3 vN,vW;varying float vR;void main(){vec3 c=mix(vec3(.17,.095,.05),vec3(.34,.28,.22),vR*vR)*(.7+.5*vn(vW.xy*40.));gl_FragColor=vec4(deep(c*soilLight(vW,normalize(vN))*1.5,vW),1.);}`,
  }));
  stones.frustumCulled = false; group.add(stones);

  // nutrients: four kinds mixed in the soil; the chosen kind lights up and travels to the roots
  const n = 1500, a0 = new Float32Array(n * 3), a1 = new Float32Array(n * 3), k = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { const t = targets[(rand() * targets.length) | 0]; a1.set([t.x, t.y, t.z], i * 3);
    a0.set([(rand() - 0.5) * 4.6, -0.1 - rand() * 1.9, -0.85 + rand() * 2.1], i * 3); k.set([i % 4, rand()], i * 2); }
  const ng = new THREE.BufferGeometry(); ng.setAttribute("position", new THREE.BufferAttribute(a0, 3)); ng.setAttribute("aTo", new THREE.BufferAttribute(a1, 3)); ng.setAttribute("aK", new THREE.BufferAttribute(k, 2));
  const pts = new THREE.Points(ng, new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: COMMON + SOIL + `attribute vec3 aTo;attribute vec2 aK;uniform float uKind,uPx;varying vec3 vC;
      void main(){float on=(1.-step(.5,abs(aK.x-uKind)))*uNutOn;float ph=fract(uTime*(.07+.05*aK.y)+aK.y);float e=ph*ph*(3.-2.*ph);
      vec3 p=position+vec3(sin(uTime*.5+aK.y*50.),cos(uTime*.4+aK.y*90.),sin(uTime*.3+aK.y*30.))*.04;
      p=mix(p,mix(p,aTo,e)+vec3(sin(e*9.+aK.y*40.),cos(e*8.+aK.y*20.),0.)*.07*(1.-e),on);
      vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float d=-m.z;
      vC=mix(vec3(.30,.20,.11)*.45,uNut*2.4*smoothstep(0.,.12,ph)*smoothstep(1.,.9,ph),on)*smoothstep(.25,.7,d)*exp(-d*.25);
      gl_PointSize=clamp(uPx*mix(.011,.026,on)*(.6+.8*fract(aK.y*17.))/d,1.,34.);}`,
    fragmentShader: `varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,r);gl_FragColor=vec4(vC*(a*a*.7+smoothstep(.42,.3,r)),1.);}`,
  }));
  pts.frustumCulled = false; group.add(pts);
  return group;
}

// Three gates standing in the harvest field. Their place on screen comes from the page's own links.
export function buildGates(U) {
  const group = new THREE.Group(), gates = [];
  const w = 1, h = 1.62, shape = (iw, ih) => { const s = new THREE.Shape(); s.moveTo(-iw, 0); s.lineTo(-iw, ih - iw); s.absarc(0, ih - iw, iw, Math.PI, 0, true); s.lineTo(iw, 0); s.closePath(); return s; };
  const outer = shape(w, h * 2), inner = shape(w * 0.9, h * 2 - 0.1); outer.holes.push(new THREE.Path(inner.getPoints(40)));
  const fg = new THREE.ExtrudeGeometry(outer, { depth: 0.34, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2, curveSegments: 40 }), pg = new THREE.ShapeGeometry(inner, 40);
  const cols = [[1.6, 0.95, 0.10], [0.55, 1.35, 0.30], [1.7, 0.50, 0.16]];
  cols.forEach((c, i) => {
    const own = { uC: { value: new THREE.Vector3(...c) }, uHov: { value: 0 }, uShow: U.uGate };
    const uni = Object.assign({}, U, own), g = new THREE.Group();
    const vs = `varying vec3 vW,vN,vP;void main(){vP=position;vN=normalize(mat3(modelMatrix)*normal);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`;
    g.add(new THREE.Mesh(fg, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vs, fragmentShader: COMMON + `uniform vec3 uC;uniform float uHov;varying vec3 vW,vN,vP;void main(){vec3 V=normalize(cameraPosition-vW),N=normalize(vN);
      vec3 c=vec3(.20,.085,.032)*(.65+.6*fbm(vP.xy*vec2(9.,2.)))*(uAmb*1.3+uSunCol*(max(dot(N,uSun),0.)*.6+.06));float inn=smoothstep(.86,.93,1.-abs(abs(vP.x)-.9)*1.2);
      c+=uC*(.10+.35*uHov)*pow(1.-abs(N.z),2.)*1.2;gl_FragColor=vec4(fogged(c,vW),1.);}` })));
    const pane = new THREE.Mesh(pg, new THREE.ShaderMaterial({ uniforms: uni, transparent: true, side: THREE.DoubleSide, vertexShader: vs, fragmentShader: COMMON + `uniform vec3 uC;uniform float uHov;varying vec3 vW,vP;void main(){
      vec2 p=vP.xy;float n=fbm(p*vec2(2.2,1.2)-vec2(0.,uTime*.22)+fbm(p*2.+uTime*.1));float e=smoothstep(.45,.9,abs(p.x))+smoothstep(.7,0.,p.y)*.7;
      vec3 c=mix(vec3(.012,.020,.014),uC*.5,smoothstep(.45,.95,n)*.45+e*.30)*(1.+uHov*1.5)+uC*pow(max(n-.42,0.),2.)*(1.+uHov*3.);gl_FragColor=vec4(c,.965);}` }));
    pane.position.z = 0.17; g.add(pane); g.userData.hov = own.uHov; group.add(g); gates.push(g);
  });
  return { group, gates, height: h * 2 };
}
