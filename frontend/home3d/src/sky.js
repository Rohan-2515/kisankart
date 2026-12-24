// Sky, far hills, birds, pollen and fireflies.
import * as THREE from "three";
import { COMMON } from "./glsl.js";
import { rng } from "./orchard.js";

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
          vec2 q=d.xz/(d.y+.13)*vec2(.95,1.5)+vec2(uTime*.008,0.);
          float n=fbm(q+fbm(q*1.9)*.7)+.16*(fbm(q*5.3+3.)-.5);
          float m=smoothstep(1.02-uCloud*.75,1.22-uCloud*.35,n+.22)*smoothstep(.01,.16,d.y);
          float n2=fbm(q+uSun.xz*.14+.02);
          vec3 cl=mix(uHor*.50+uTop*.55+uAmb*.22,uHor*.85+uAmb*.45+uSunCol*(.075+.28*pow(s,6.)),clamp((n-n2)*3.4+.5-m*.25,0.,1.));
          c=mix(c,cl,m*.88);
          c+=uSunCol*m*(1.-m)*pow(s,16.)*.55;
        }
        c+=uSunCol*smoothstep(.99985,.99994,s)*14.*(1.-uCloud*.35);
        // stars
        if(uStar>.01&&d.y>0.){ vec2 g=vec2(atan(d.x,-d.z)*90.,asin(d.y)*110.);vec2 i=floor(g);float h=h21(i);
          float st=smoothstep(.955,1.,h)*smoothstep(.24,.0,length(fract(g)-.5+(h21(i+3.)-.5)*.4));
          c+=st*uStar*(.5+.5*sin(uTime*(1.+h*3.)+h*40.))*vec3(.8,.9,1.2)*smoothstep(0.,.25,d.y); }
        // far hills, then a line of trees
        float az=atan(d.x,-d.z);
        float h1=.052*fbm(vec2(az*3.1+3.,1.))+.012, h2=.040*fbm(vec2(az*5.3+9.,4.))+.004;
        float tr=.012+.020*fbm(vec2(az*22.,7.))+.010*vn(vec2(az*95.,2.))*step(.45,vn(vec2(az*13.,5.)));
        float e=.0016;
        vec3 dark=uAmb*vec3(.07,.21,.10);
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
  for (let i = 0; i < n; i++) { p.set([rand() * 18, 0.25 + rand() * 2.6, rand() * 18], i * 3); r[i] = rand(); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("aR", new THREE.BufferAttribute(r, 1));
  const pts = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: COMMON + /* glsl */ `attribute float aR;uniform float uPx;varying float vA;varying vec3 vC;
      void main(){vec3 p=position;p.xz=mod(p.xz-cameraPosition.xz,18.)-9.+cameraPosition.xz;float t=uTime*(.15+.25*aR);p+=vec3(sin(t+aR*40.),sin(t*1.3+aR*70.)*.6,cos(t*.9+aR*20.))*.5;
      vec4 m=viewMatrix*vec4(p,1.);float d=-m.z;gl_Position=projectionMatrix*m;
      float blink=pow(.5+.5*sin(uTime*(1.+aR*1.6)+aR*60.),4.);
      float thru=pow(max(dot(normalize(p-cameraPosition),uSun),0.),6.);
      vC=mix(uSunCol*.06*(.15+thru*2.),vec3(1.3,1.45,.40)*blink,uNight);
      vA=smoothstep(.15,.6,d)*smoothstep(9.,5.,d)*step(aR,mix(1.,.4,uNight));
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
      vW=p+iB.xyz+vec3(t-48.,21.+sin(uTime*.3+iB.w*5.)*.7,-70.);
      gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + `varying vec3 vW;void main(){gl_FragColor=vec4(fogged(uAmb*.12,mix(cameraPosition,vW,.5)),1.);}`,
  }));
  birds.frustumCulled = false; group.add(birds);
  return group;
}
