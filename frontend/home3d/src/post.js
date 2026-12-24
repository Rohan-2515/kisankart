// One HDR frame -> blur chain (glow and lens blur) -> sun shafts -> film grade.
import * as THREE from "three";

const VS = `varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
const pass = (fs, uniforms) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false });

export class Post {
  constructor(renderer, U, samples) {
    this.r = renderer; this.U = U; this.samples = samples;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new THREE.Scene();
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.quad = new THREE.Mesh(g); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const T = () => ({ value: null }), V = () => ({ value: new THREE.Vector2() });
    const LENS = `uniform sampler2D d;uniform float uNear,uFar,uFocus,uAp;float z(vec2 u){float e=texture2D(d,u).r*2.-1.;return 2.*uNear*uFar/(uFar+uNear-e*(uFar-uNear));}float coc(vec2 u){float q=z(u);return clamp(abs(q-uFocus)/max(q,.05)*uAp*1.7-.06,0.,1.);}`;
    const lens = (this.lens = { d: T(), uNear: { value: 0.1 }, uFar: { value: 1 }, uFocus: { value: 1 }, uAp: { value: 0 } });
    // the first half-size picture forgets what is in focus, so that a sharp fruit does not smear into the blur behind it
    this.first = pass(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;${LENS}void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++){vec2 u=vUv+px*(vec2(float(i&1),float(i>>1))-.5);vec3 c=min(texture2D(t,u).rgb,vec3(9.));if(!(c.r>=0.&&c.g>=0.&&c.b>=0.))c=vec3(0.);float w=uAp>.001?.004+coc(u):1.;s+=vec4(c*w,w);}gl_FragColor=s*.25;}`, Object.assign({ t: T(), px: V() }, lens));
    this.down = pass(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec4 c=texture2D(t,vUv)*4.;c+=texture2D(t,vUv+px*vec2(1,1))+texture2D(t,vUv+px*vec2(-1,1))+texture2D(t,vUv+px*vec2(1,-1))+texture2D(t,vUv-px);gl_FragColor=c/8.;}`, { t: T(), px: V() });
    this.up = pass(`varying vec2 vUv;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec4 c=vec4(0.);
      c+=texture2D(t,vUv+px*vec2(-2,0))+texture2D(t,vUv+px*vec2(2,0))+texture2D(t,vUv+px*vec2(0,2))+texture2D(t,vUv+px*vec2(0,-2));
      c+=2.*(texture2D(t,vUv+px)+texture2D(t,vUv-px)+texture2D(t,vUv+px*vec2(1,-1))+texture2D(t,vUv+px*vec2(-1,1)));
      gl_FragColor=mix(texture2D(b,vUv),c/12.,k);}`, { t: T(), b: T(), px: V(), k: { value: 0.6 } });
    this.rays = pass(`varying vec2 vUv;uniform sampler2D t,d;uniform vec2 s;void main(){vec2 v=(s-vUv)*.72/22.;vec2 p=vUv;vec3 c=vec3(0.);float w=1.,j=fract(sin(dot(vUv,vec2(12.9,78.2)))*43758.5);p+=v*j;
      for(int i=0;i<22;i++){float sky=step(.99999,texture2D(d,p).r);vec4 q=texture2D(t,p);c+=min(q.rgb/max(q.a,1e-4),vec3(6.))*sky*w;w*=.94;p+=v;}gl_FragColor=vec4(c/22.,1.);}`, { t: T(), d: T(), s: V() });
    this.comp = pass(/* glsl */ `
      varying vec2 vUv;${LENS}uniform sampler2D t,b0,b1,bl,ry;uniform vec2 px;uniform float uRay,uGlow,uExp,uTime,uFade,uAsp,uUnderT,uWarp;uniform vec3 uFadeCol;
      // AgX: bright colours fade to white the way they do on film, instead of turning neon
      vec3 film(vec3 c){
        c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c;
        c=mat3(.856627153,.137318973,.111898213,.095121241,.761241991,.076799419,.048251606,.101439036,.811302368)*c;
        c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;
        c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;
        c=pow(max(c,0.),vec3(1.40)); float l=dot(c,vec3(.2126,.7152,.0722)); c=l+(c-l)*1.24; // print contrast
        c=mat3(1.12710058,-.14132976,-.14132976,-.11060664,1.15782370,-.11060664,-.01649394,-.01649394,1.25193641)*c;
        c=pow(max(c,0.),vec3(2.2));
        return clamp(mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c,0.,1.);}
      vec3 tent(sampler2D s,vec2 u,vec2 p){vec4 c=texture2D(s,u+p*vec2(1,.4))+texture2D(s,u+p*vec2(-.4,1))+texture2D(s,u+p*vec2(-1,-.4))+texture2D(s,u+p*vec2(.4,-1));return c.rgb/max(c.a,1e-4);}
      void main(){
        vec2 c=vUv-.5; float r2=dot(c*vec2(uAsp,1.),c*vec2(uAsp,1.));
        vec2 uv=vUv+c*uWarp*(r2-.25);
        vec2 ca=c*r2*.0022;
        vec3 a=vec3(texture2D(t,uv+ca).r,texture2D(t,uv).g,texture2D(t,uv-ca).b);
        if(!(a.r>=0.&&a.g>=0.&&a.b>=0.&&a.r+a.g+a.b<1e4))a=tent(b0,uv,px*2.);
        if(uAp>.001){ float k=coc(uv);
          vec3 m=tent(b0,uv,px*2.2),l=tent(b1,uv,px*7.);
          a=k<.4?mix(a,m,k/.4):mix(m,l,(k-.4)/.6); }
        vec4 g0=texture2D(bl,uv);a=mix(a,g0.rgb/max(g0.a,1e-4),uGlow);
        a+=texture2D(ry,uv).rgb*uRay;
        a*=uExp; a*=1.-r2*.42;
        a=film(a*1.28);
        a=pow(a,vec3(1./2.2));
        a=mix(a,uFadeCol,uFade);
        float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;
        gl_FragColor=vec4(a+g*.016,1.);
      }`, { ...lens, t: T(), b0: T(), b1: T(), bl: T(), ry: T(), px: V(), uRay: { value: 0 }, uGlow: { value: 0.1 }, uExp: U.uExp, uTime: U.uTime, uFade: { value: 0 }, uFadeCol: { value: new THREE.Vector3() }, uAsp: { value: 1 }, uUnderT: { value: 0 }, uWarp: { value: 0 } });
    this.sun = new THREE.Vector3();
  }
  // every pass on a mesh, for compiling them before the first frame
  warm() { const s = new THREE.Scene(); for (const m of [this.first, this.down, this.up, this.rays, this.comp]) s.add(new THREE.Mesh(this.quad.geometry, m)); return s; }
  resize(w, h) {
    (this.all || []).forEach((t) => { if (t.depthTexture) t.depthTexture.dispose(); t.dispose(); });
    const rt = (a, b, o = {}) => new THREE.WebGLRenderTarget(Math.max(a | 0, 2), Math.max(b | 0, 2), { type: THREE.HalfFloatType, depthBuffer: false, ...o });
    this.w = w; this.h = h;
    this.main = rt(w, h, { depthBuffer: true, samples: this.samples, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
    this.chain = []; for (let i = 1; i <= 6; i++) this.chain.push(rt(w / 2 ** i, h / 2 ** i));
    this.ups = []; for (let i = 1; i <= 5; i++) this.ups.push(rt(w / 2 ** i, h / 2 ** i));
    this.ray = rt(w / 4, h / 4);
    this.all = [this.main, ...this.chain, ...this.ups, this.ray];
  }
  draw(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  render(scene, camera, o) {
    const r = this.r, C = this.chain;
    r.setRenderTarget(this.main); r.render(scene, camera); this.tris = r.info.render.triangles;
    let src = this.main;
    const L = this.lens; L.d.value = this.main.depthTexture; L.uNear.value = camera.near; L.uFar.value = camera.far; L.uFocus.value = o.focus || 1; L.uAp.value = o.ap;
    this.first.uniforms.t.value = src.texture; this.first.uniforms.px.value.set(1 / src.width, 1 / src.height); this.draw(this.first, C[0]); src = C[0];
    for (const t of C.slice(1)) { this.down.uniforms.t.value = src.texture; this.down.uniforms.px.value.set(1 / src.width, 1 / src.height); this.draw(this.down, t); src = t; }
    for (let i = 4; i >= 0; i--) { const s = i === 4 ? C[5] : this.ups[i + 1]; this.up.uniforms.t.value = s.texture; this.up.uniforms.b.value = C[i].texture; this.up.uniforms.px.value.set(0.5 / s.width, 0.5 / s.height); this.up.uniforms.k.value = i === 1 ? 0.72 : 0.68; this.draw(this.up, this.ups[i]); }
    // sun shafts only when the sun is in front of the camera
    const s = this.sun.copy(this.U.uSun.value).multiplyScalar(100).add(camera.position), inFront = this.U.uSun.value.dot(camera.getWorldDirection(new THREE.Vector3()));
    s.project(camera); const sx = s.x * 0.5 + 0.5, sy = s.y * 0.5 + 0.5;
    const vis = Math.max(0, Math.min(1, inFront * 2 - 0.6)) * Math.max(0, 1 - Math.max(Math.abs(sx - 0.5), Math.abs(sy - 0.5)) * 0.9) * o.rays;
    if (vis > 0.01) { this.rays.uniforms.t.value = C[1].texture; this.rays.uniforms.d.value = this.main.depthTexture; this.rays.uniforms.s.value.set(sx, sy); this.draw(this.rays, this.ray); }
    const u = this.comp.uniforms;
    u.t.value = this.main.texture; u.b0.value = C[0].texture; u.b1.value = this.ups[1].texture; u.bl.value = this.ups[0].texture; u.ry.value = this.ray.texture;
    u.px.value.set(1 / this.w, 1 / this.h); u.uRay.value = vis > 0.01 ? vis * 0.22 : 0; u.uGlow.value = o.glow; u.uAsp.value = this.w / this.h; u.uWarp.value = o.warp || 0;
    u.uFade.value = o.fade; u.uFadeCol.value.set(...o.fadeCol);
    this.draw(this.comp, null);
  }
}
