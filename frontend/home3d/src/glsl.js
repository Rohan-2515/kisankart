// Shader code shared by everything on the farm, so that sky, trees, soil and machines agree on the light.
export const NOISE = /* glsl */ `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
float n3(vec3 p){return (vn(p.xy)+vn(p.yz+7.)+vn(p.zx+13.))/3.;}
`;
export const COMMON = /* glsl */ `
uniform float uShade,uTime,uFog,uCloud,uStar,uSick,uHeal,uNight,uWet,uPass;
uniform vec3 uTop,uHor,uSun,uSunCol,uAmb;
${NOISE}
// clouds drifting over: slow patches of shade on the ground
float cloudShade(vec2 p){return mix(1.,.35+.65*smoothstep(.34,.60,vn(p*.020-uTime*vec2(.030,.012))+.18*vn(p*.07)),uShade);}
vec3 skyCol(vec3 d){
  float h=max(d.y,0.);
  vec3 c=mix(uHor,uTop,1.-exp(-h*3.4));
  float s=max(dot(d,uSun),0.);
  c+=uSunCol*(pow(s,5.)*.030+pow(s,28.)*.075+pow(s,260.)*.30);
  return c;
}
vec3 fogged(vec3 c,vec3 w){
  vec3 v=w-cameraPosition;float d=length(v);v/=d;
  float hf=mix(1.,.30,smoothstep(0.,30.,max(w.y,cameraPosition.y)));
  float f=1.-exp(-pow(d*uFog*hf,1.25));
  return mix(c,skyCol(normalize(vec3(v.x,.015+max(v.y,0.),v.z))),clamp(f,0.,1.));
}
// how far the disease has come from the first tree, minus where the spray has healed it
float sickAt(vec2 xz){
  float r=length(xz)+(vn(xz*.22)-.5)*7.;
  return smoothstep(3.,-3.,r-uSick)*(1.-smoothstep(1.5,-1.5,r-uHeal));
}
`;
// The plot: 22 rows of 66 trees, 4.5 m by 3 m, close to 2 hectares.
export const PLOT = { rows: 22, first: -11, gap: 4.5, trees: 66, step: 3 };
export const SHADOW = /* glsl */ `
uniform sampler2D uShMap; uniform mat4 uShM; uniform float uShOn;
bool inPlot(vec2 p){return p.x>-51.7&&p.x<47.2&&p.y<1.5&&p.y>-196.5;}
vec2 treeOff(vec2 p){return vec2(p.x-round(p.x/4.5)*4.5,p.y-round(p.y/3.)*3.);}
// far away: the shade of the tree crowns worked out from the planting grid
float gridShade(vec3 w){
  vec2 s=uSun.xz/max(uSun.y,.10);float k=0.;
  for(int i=0;i<4;i++){float y=.55+float(i)*.62;vec2 p=w.xz+s*max(y-w.y,0.);if(!inPlot(p))continue;
    vec2 o=treeOff(p);float r=1.42-.40*abs(y-1.45);k=max(k,smoothstep(1.12,.72,length(o)/r+(vn(p*5.)-.5)*.35));}
  return 1.-.90*k;
}
float mapShade(vec3 w,float soft,float bias,out float inside){
  vec4 q=uShM*vec4(w,1.);vec3 p=q.xyz*.5+.5;vec2 e=abs(p.xy-.5);inside=smoothstep(.5,.42,max(e.x,e.y))*uShOn;if(inside<.01)return 1.;
  float s=0.,a0=h21(gl_FragCoord.xy)*6.28;for(int i=0;i<9;i++){float a=float(i)*2.4+a0,r=sqrt(float(i)+.5)*soft;s+=step(p.z-bias,texture2D(uShMap,p.xy+vec2(cos(a),sin(a))*r).r);}
  return s/9.;
}
float sunVis(vec3 w,float grid){float k,m=mapShade(w,.0011,.0012,k);return mix(grid,m,k)*cloudShade(w.xz);}
// bump from a height value, without texture coordinates
vec3 bump(vec3 N,vec3 w,float h,float k){vec3 a=dFdx(w),b=dFdy(w);float s=dFdx(h),t=dFdy(h);vec3 r1=cross(b,N),r2=cross(N,a);float d=dot(a,r1);vec3 g=sign(d)*(s*r1+t*r2)*k;return normalize(abs(d)*N-g+N*1e-9);}
`;
// pomegranate skin: leathery saffron red, paler where the sun missed it, small brown freckles
export const RIND = /* glsl */ `
vec3 rind(vec3 p,float seed,float near,out float h){
  float a=n3(p*2.1+seed*9.),b=n3(p*7.+seed*5.),s=n3(p*34.);
  vec3 c=mix(vec3(.205,.0075,.0115),vec3(.330,.024,.014),smoothstep(.35,.7,b));
  c=mix(c,vec3(.47,.15,.040),smoothstep(.58,.84,a+.12*b)*.50);
  c=mix(c,vec3(.12,.030,.014),smoothstep(.68,.76,s)*.5*near);
  c*=mix(1.,.80+.38*n3(p*vec3(60.,18.,60.)),near);
  h=n3(p*22.)*.6+n3(p*55.)*.25; return c;
}
`;
export const GROUND = /* glsl */ `
// 1 where the tractor has already turned the soil
uniform vec3 uTrac;
float tilled(vec2 p){return smoothstep(.3,-.3,p.x-uTrac.x+.9+(vn(p*3.)-.5)*.5);}
// x = bare soil along the tree row, y = green strip, z = wet soil under the drip line, w = tilled lane in front
vec4 plotMix(vec2 p){
  vec2 o=treeOff(p);float n=vn(p*1.7)*.35+vn(p*.31)*.4-.37;float dx=abs(o.x)+n*.55;
  float in1=smoothstep(2.0,1.2,p.y)*step(-197.5,p.y)*step(-53.,p.x)*step(p.x,48.6);
  float lane=smoothstep(1.62,1.18,abs(p.y-4.2)+n*.45)*tilled(p);
  float row=smoothstep(1.05,.50,dx)*in1;
  float wet=exp(-pow(abs(o.x-.42+vn(vec2(p.y*.9,3.))*.10)/.26,2.))*(.35+.65*exp(-pow((fract(p.y/.75)-.5)*3.,2.)))*in1*smoothstep(1.,.2,p.y);
  float green=in1*(1.-row)*(.80+.20*smoothstep(-.12,.12,n));
  green*=1.-.50*smoothstep(.20,.08,abs(abs(abs(p.x)-2.25-4.5*floor(abs(p.x)/4.5))-.62)); // wheel tracks
  // a green verge on both sides of the tractor's strip
  green=max(green,smoothstep(1.0,1.7,p.y+n*.5)*smoothstep(8.4,7.4,p.y)*(1.-lane)*(.82+.18*smoothstep(-.12,.12,n))*(1.-.7*smoothstep(.24,.08,abs(abs(p.y-4.2)-.70)+n*.3)));
  return vec4(row,green,wet,lane);
}
float yardGrass(vec2 p){
  float y=smoothstep(6.6,8.2,p.y)*(1.-smoothstep(120.,150.,p.y));float n=fbm(p*.35);
  float path=smoothstep(1.0,.45,abs(p.y-9.4-1.2*sin(p.x*.09)+(vn(p*.8)-.5)));
  float well=smoothstep(3.7,2.6,length(p-vec2(-13.,16.))+(vn(p*1.3)-.5)*1.6),bore=smoothstep(4.2,2.7,length(p-vec2(13.,15.5))+(vn(p*1.3)-.5)*1.8);
  return y*(1.-path*.80)*(1.-well)*(1.-bore)*smoothstep(.12,.36,n+.12);
}
`;
