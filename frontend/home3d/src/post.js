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
    this.down = pass(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec4 c=texture2D(t,vUv)*4.;c+=texture2D(t,vUv+px*vec2(1,1))+texture2D(t,vUv+px*vec2(-1,1))+texture2D(t,vUv+px*vec2(1,-1))+texture2D(t,vUv-px);gl_FragColor=min(c/8.,vec4(24.));}`, { t: T(), px: V() });
    this.up = pass(`varying vec2 vUv;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec4 c=vec4(0.);
      c+=texture2D(t,vUv+px*vec2(-2,0))+texture2D(t,vUv+px*vec2(2,0))+texture2D(t,vUv+px*vec2(0,2))+texture2D(t,vUv+px*vec2(0,-2));
      c+=2.*(texture2D(t,vUv+px)+texture2D(t,vUv-px)+texture2D(t,vUv+px*vec2(1,-1))+texture2D(t,vUv+px*vec2(-1,1)));
      gl_FragColor=mix(texture2D(b,vUv),c/12.,k);}`, { t: T(), b: T(), px: V(), k: { value: 0.6 } });
    this.rays = pass(`varying vec2 vUv;uniform sampler2D t,d;uniform vec2 s;void main(){vec2 v=(s-vUv)*.72/22.;vec2 p=vUv;vec3 c=vec3(0.);float w=1.,j=fract(sin(dot(vUv,vec2(12.9,78.2)))*43758.5);p+=v*j;
      for(int i=0;i<22;i++){float sky=step(.99999,texture2D(d,p).r);c+=min(texture2D(t,p).rgb,vec3(6.))*sky*w;w*=.94;p+=v;}gl_FragColor=vec4(c/22.,1.);}`, { t: T(), d: T(), s: V() });
    this.comp = pass(/* glsl */ `
      varying vec2 vUv;uniform sampler2D t,d,b0,b1,bl,ry;uniform vec2 px;uniform float uNear,uFar,uFocus,uAp,uRay,uGlow,uExp,uTime,uFade,uAsp,uUnderT,uWarp;uniform vec3 uFadeCol;
      float z(vec2 u){float e=texture2D(d,u).r*2.-1.;return 2.*uNear*uFar/(uFar+uNear-e*(uFar-uNear));}
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      vec3 tent(sampler2D s,vec2 u,vec2 p){return (texture2D(s,u+p*vec2(1,.4)).rgb+texture2D(s,u+p*vec2(-.4,1)).rgb+texture2D(s,u+p*vec2(-1,-.4)).rgb+texture2D(s,u+p*vec2(.4,-1)).rgb)*.25;}
      void main(){
        vec2 c=vUv-.5; float r2=dot(c*vec2(uAsp,1.),c*vec2(uAsp,1.));
        vec2 uv=vUv+c*uWarp*(r2-.25);
        vec2 ca=c*r2*.0022;
        vec3 a=vec3(texture2D(t,uv+ca).r,texture2D(t,uv).g,texture2D(t,uv-ca).b);
        if(uAp>.001){ float dz=z(uv); float k=clamp(abs(dz-uFocus)/max(dz,.05)*uAp*1.7-.06,0.,1.);
          vec3 m=tent(b0,uv,px*2.2),l=tent(b1,uv,px*7.);
          a=k<.4?mix(a,m,k/.4):mix(m,l,(k-.4)/.6); }
        a=mix(a,texture2D(bl,uv).rgb,uGlow);
        a+=texture2D(ry,uv).rgb*uRay;
        a*=uExp; a*=1.-r2*.62;
        a=aces(a*.82);
        a=mix(vec3(dot(a,vec3(.3,.59,.11))),a,1.12);
        a=pow(a,vec3(1./2.2));
        a=mix(a,uFadeCol,uFade);
        float g=fract(sin(dot(gl_FragCoord.xy+fract(uTime)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;
        gl_FragColor=vec4(a+g*.028,1.);
      }`, { t: T(), d: T(), b0: T(), b1: T(), bl: T(), ry: T(), px: V(), uNear: { value: 0.1 }, uFar: { value: 1 }, uFocus: { value: 1 }, uAp: { value: 0 }, uRay: { value: 0 }, uGlow: { value: 0.1 }, uExp: U.uExp, uTime: U.uTime, uFade: { value: 0 }, uFadeCol: { value: new THREE.Vector3() }, uAsp: { value: 1 }, uUnderT: { value: 0 }, uWarp: { value: 0 } });
    this.sun = new THREE.Vector3();
  }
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
    r.setRenderTarget(this.main); r.render(scene, camera);
    let src = this.main;
    for (const t of C) { this.down.uniforms.t.value = src.texture; this.down.uniforms.px.value.set(1 / src.width, 1 / src.height); this.draw(this.down, t); src = t; }
    for (let i = 4; i >= 0; i--) { const s = i === 4 ? C[5] : this.ups[i + 1]; this.up.uniforms.t.value = s.texture; this.up.uniforms.b.value = C[i].texture; this.up.uniforms.px.value.set(0.5 / s.width, 0.5 / s.height); this.up.uniforms.k.value = i === 1 ? 0.72 : 0.68; this.draw(this.up, this.ups[i]); }
    // sun shafts only when the sun is in front of the camera
    const s = this.sun.copy(this.U.uSun.value).multiplyScalar(100).add(camera.position), inFront = this.U.uSun.value.dot(camera.getWorldDirection(new THREE.Vector3()));
    s.project(camera); const sx = s.x * 0.5 + 0.5, sy = s.y * 0.5 + 0.5;
    const vis = Math.max(0, Math.min(1, inFront * 2 - 0.6)) * Math.max(0, 1 - Math.max(Math.abs(sx - 0.5), Math.abs(sy - 0.5)) * 0.9) * o.rays;
    if (vis > 0.01) { this.rays.uniforms.t.value = C[1].texture; this.rays.uniforms.d.value = this.main.depthTexture; this.rays.uniforms.s.value.set(sx, sy); this.draw(this.rays, this.ray); }
    const u = this.comp.uniforms;
    u.t.value = this.main.texture; u.d.value = this.main.depthTexture; u.b0.value = C[0].texture; u.b1.value = this.ups[1].texture; u.bl.value = this.ups[0].texture; u.ry.value = this.ray.texture;
    u.px.value.set(1 / this.w, 1 / this.h); u.uNear.value = camera.near; u.uFar.value = camera.far; u.uFocus.value = o.focus || 1; u.uAp.value = o.ap; u.uRay.value = vis > 0.01 ? vis * 0.34 : 0; u.uGlow.value = o.glow; u.uAsp.value = this.w / this.h; u.uWarp.value = o.warp || 0;
    u.uFade.value = o.fade; u.uFadeCol.value.set(...o.fadeCol);
    this.draw(this.comp, null);
  }
}
