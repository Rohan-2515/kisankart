// Everything made of metal, stone, cloth, rubber or wood: one small kit to build shapes, one shader to light them.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { COMMON, SHADOW } from "./glsl.js";

export const PAINT = 0, RUBBER = 1, STEEL = 2, CLOTH = 3, SKIN = 4, STONE = 5, CONCRETE = 6, WOOD = 7, PLASTIC = 8, LAMP = 9, IRON = 10, WATERIN = 11, SHEET = 12, BRICK = 13;

export function solidMaterial(U, own = {}, bones = 0) {
  return new THREE.ShaderMaterial({
    uniforms: Object.assign({}, U, { uTint: { value: new THREE.Vector3(1, 1, 1) } }, own), side: THREE.DoubleSide,
    vertexShader: /* glsl */ `attribute vec3 aC;attribute float aK;varying vec3 vW,vN,vP,vC,vO;varying float vK;
      ${bones ? `attribute vec4 aB;uniform mat4 uBone[${bones}];` : ""}
      void main(){vP=position;vC=aC;vK=aK;vec3 p=position,n=normal;vO=normal;
        ${bones ? "mat4 b=uBone[int(aB.x+.5)]*aB.y+uBone[int(aB.z+.5)]*aB.w;p=(b*vec4(p,1.)).xyz;n=mat3(b)*n;" : ""}
        vN=normalize(mat3(modelMatrix)*n);vW=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,
    fragmentShader: COMMON + SHADOW + /* glsl */ `varying vec3 vW,vN,vP,vC,vO;varying float vK;uniform vec3 uTint;
      void main(){ if(uPass>.5){gl_FragColor=vec4(1.);return;}
        vec3 V=normalize(cameraPosition-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;float d=length(cameraPosition-vW),nr=smoothstep(14.,3.,d);
        vec3 c=vC,on=abs(vO);float k=floor(vK+.5),gl=.1,sh0=20.,met=0.,h=0.,hk=0.,tr=0.;
        vec2 uv=on.y>.7?vP.xz:on.x>on.z?vP.zy:vP.xy;float n=fbm(uv*3.1+vC.xy*7.),f=vn(uv*41.);
        if(k==0.){float dust=smoothstep(.95,.25,vW.y+n*.5)*.55+.10*smoothstep(.45,.8,n);c=mix(c,vec3(.27,.165,.10),dust*.8);gl=.85*(1.-dust);sh0=130.;c*=.95+.1*f;}
        else if(k==1.){c=mix(c,vec3(.21,.13,.082),smoothstep(.35,.75,n+.25*f)*.75);gl=.10;}
        else if(k==2.){c*=.75+.45*f;met=.8;gl=.7;sh0=60.;c=mix(c,vec3(.17,.075,.035),smoothstep(.58,.75,n)*.6);}
        else if(k==3.){float w=vn(uv*vec2(5.,2.2)+n*2.)*.7+vn(uv*vec2(13.,5.)+3.)*.3;h=w*.030+vn(uv*230.)*.0006;hk=1.1;c*=.80+.36*w;gl=.02;tr=.30;c=mix(c,vec3(.26,.16,.10),smoothstep(.5,.05,vP.y)*.45);}
        else if(k==4.){c*=.88+.2*n;gl=.28;sh0=18.;tr=.05;}
        else if(k==5.||k==13.){ // courses of stone or brick around the well
          vec2 q=k==5.?vec2(atan(vP.x,vP.z)*2.05/.36,on.y>.7?length(vP.xz)*4.:vP.y/.21):vec2((on.x>on.z?vP.z:vP.x)/.23,vP.y/.075);float row=floor(q.y);q.x+=row*.5+h21(vec2(row,2.))*.4*step(k,6.);
          if(k==5.)q+=(vec2(vn(q*2.3),vn(q*2.3+9.))-.5)*.18;vec2 id=floor(q),fr=fract(q);vec2 e=min(fr,1.-fr)*(k==5.?vec2(1.7,1.):vec2(3.,1.));float m=smoothstep(.02,k==5.?.17:.13,min(e.x,e.y));float r=h21(id);
          c=mix(vec3(.21,.185,.155),c*(.62+.75*r)*(.75+.5*fbm(uv*9.+r*20.)),m);h=m*.030+fbm(uv*14.+r*9.)*.018;hk=1.;c=mix(c,vec3(.050,.062,.022),smoothstep(.45,.75,n+.35*smoothstep(.35,-1.5,vP.y))*.65);gl=.04;}
        else if(k==6.){c*=.72+.5*n;c*=.93+.12*f;h=fbm(uv*18.)*.006;hk=1.;c=mix(c,vec3(.055,.060,.035),smoothstep(.55,.85,n+.3*smoothstep(.4,0.,vP.y))*.55);gl=.05;}
        else if(k==7.){float g=fbm(vec2(uv.x*22.,uv.y*2.));c*=.55+.85*g;h=g*.006;hk=1.;gl=.06;}
        else if(k==8.){c*=.94+.1*n;gl=.45;sh0=50.;tr=.18;}
        else if(k==9.){gl=1.2;sh0=200.;}
        else if(k==10.){c*=.7+.6*n;gl=.30;sh0=30.;c=mix(c,vec3(.15,.062,.030),smoothstep(.5,.72,n)*.55);}
        else if(k==12.){float w=sin(vP.x*6.283/.095);h=w*.012;hk=1.;c*=.72+.4*n;c=mix(c,vec3(.17,.075,.035),smoothstep(.52,.72,fbm(vP.xz*2.3))*.7);gl=.30;met=.4;}
        c*=k==3.||k==0.?uTint:vec3(1.);
        if(hk>0.)N=bump(N,vW,h,hk*nr);
        float vis=sunVis(vW+N*.01,gridShade(vW)),nl=max(dot(N,uSun),0.);float con=mix(.45,1.,smoothstep(-.02,.45,vW.y));if(k==5.&&vP.y<-.02)con=mix(.10,.45,smoothstep(-3.2,-.02,vP.y)); 
        vec3 o=c*(1.-met*.6)*(uAmb*(.80+.45*N.y)*1.5*con+uSunCol*vis*nl*.82+uSunCol*vec3(.30,.16,.09)*max(-N.y+.15,0.)*.20*con);
        o+=c*uSunCol*vis*max(dot(-N,uSun),0.)*tr*vec3(1.1,1.,.8);
        vec3 R=reflect(-V,N);float fr=mix(.04+.7*pow(1.-max(dot(N,V),0.),5.),.75,met);vec3 rc=R.y>0.?skyCol(R):mix(skyCol(vec3(R.x,.02,R.z)),c.xxx*0.+vec3(.12,.07,.04)*(uAmb*2.+uSunCol*.3),smoothstep(0.,-.25,R.y));
        o+=rc*fr*gl*mix(vec3(1.),c*2.,met)*con*.7+uSunCol*vis*pow(max(dot(N,normalize(V+uSun)),0.),sh0)*gl*.75;
        if(k==4.||k==3.)o+=uSunCol*c*pow(1.-max(dot(N,V),0.),3.)*pow(max(dot(-V,uSun),0.),2.)*.9*vis;
        gl_FragColor=vec4(fogged(o*(1.-uWet*.12),vW),1.);}`,
  });
}

/* collects simple shapes into one mesh */
export class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; this.k = []; this.i = []; }
  add(geo, kind, col, m) {
    const b = this.p.length / 3, P = geo.attributes.position, N = geo.attributes.normal, v = new THREE.Vector3(), nm = m ? new THREE.Matrix3().getNormalMatrix(m) : null;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); if (m) v.applyMatrix4(m); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i); if (nm) v.applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); this.c.push(...col); this.k.push(kind); }
    if (geo.index) for (const x of geo.index.array) this.i.push(b + x); else for (let i = 0; i < P.count; i++) this.i.push(b + i);
    return this;
  }
  at(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { return new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z); }
  box(kind, col, w, h, d, x, y, z, r = 0.012, rx, ry, rz) { return this.add(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), kind, col, this.at(x, y, z, rx, ry, rz)); }
  // cylinder from point to point
  rod(kind, col, a, b, r0, r1 = r0, s = 12) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), m = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())).setPosition(A.addScaledVector(d, 0.5)); return this.add(new THREE.CylinderGeometry(r1, r0, d.length(), s), kind, col, m); }
  tube(kind, col, pts, r, seg = 24, s = 8) { return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, s), kind, col); }
  lathe(kind, col, pts, m, s = 40) { const g = new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), s); return this.add(g, kind, col, m); }
  mesh(mat) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute("aC", new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute("aK", new THREE.Float32BufferAttribute(this.k, 1)); g.setIndex(this.i); return new THREE.Mesh(g, mat); }
}
