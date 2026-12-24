// Below the first tree: soil, roots, stones and the four nutrients on their way up.
import * as THREE from "three";
import { COMMON } from "./glsl.js";
import { rng } from "./orchard.js";

export function buildUnder(U) {
  const group = new THREE.Group(), rand = rng(11);
  const SOIL = /* glsl */ `
    uniform vec3 uNut; uniform float uNutOn;
    vec3 soilLight(vec3 w,vec3 n){
      vec3 l=vec3(0.,.25,.15)-w; float d=length(l); float shaft=exp(-length(w.xz-vec2(.1,.0))*1.5)*smoothstep(-2.,.1,w.y);
      vec3 c=vec3(1.5,.98,.52)*(max(dot(n,l/d),0.)*.8+.2)/(1.+d*d*1.7)+vec3(.9,.62,.34)*shaft*.35+vec3(.055,.045,.05);
      vec3 q=vec3(0.,-.65,.1)-w; float e=length(q); c+=uNut*uNutOn*(max(dot(n,q/e),0.)*.7+.3)*.16/(1.+e*e*2.6); return c; }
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
      float pulse=pow(.5+.5*sin(vT*13.+uTime*3.2+vW.x*3.),7.);o+=uNut*uNutOn*(pulse*.42+.012);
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
      vC=mix(vec3(.30,.20,.11)*.45,uNut*1.5*smoothstep(0.,.12,ph)*smoothstep(1.,.9,ph),on)*smoothstep(.25,.7,d)*exp(-d*.25);
      gl_PointSize=clamp(uPx*mix(.009,.017,on)*(.6+.8*fract(aK.y*17.))/d,1.,34.);}`,
    fragmentShader: `varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,r);gl_FragColor=vec4(vC*(a*a*.7+smoothstep(.42,.3,r)),1.);}`,
  }));
  pts.frustumCulled = false; group.add(pts);
  return group;
}
