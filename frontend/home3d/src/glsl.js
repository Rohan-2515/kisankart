// Shader code shared by everything in the field, so that sky, water and crop agree on the light.
export const COMMON = /* glsl */ `
uniform float uTime,uFog,uCloud,uStar,uSick,uHeal,uRipe,uNight;
uniform vec3 uTop,uHor,uSun,uSunCol,uAmb;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
vec3 skyCol(vec3 d){
  float h=max(d.y,0.);
  vec3 c=mix(uHor,uTop,1.-exp(-h*4.2));
  float s=max(dot(d,uSun),0.);
  c+=uSunCol*(pow(s,5.)*.045+pow(s,30.)*.11+pow(s,260.)*.34);
  return c;
}
vec3 fogged(vec3 c,vec3 w){
  vec3 v=w-cameraPosition;float d=length(v);v/=d;
  float hf=mix(1.,.25,smoothstep(0.,14.,max(w.y,cameraPosition.y)));
  float f=1.-exp(-pow(d*uFog*hf,1.25));
  return mix(c,skyCol(normalize(vec3(v.x,.015+max(v.y,0.),v.z))),clamp(f,0.,1.));
}
// x = sick, y = ripe, z = glow of the healing wave as it passes
vec3 cropState(vec2 xz){
  float r=length(xz)+(vn(xz*.22)-.5)*7.;
  float sick=smoothstep(3.,-3.,r-uSick)*(1.-smoothstep(1.5,-1.5,r-uHeal));
  float ripe=smoothstep(9.,-9.,r-uRipe);
  float q=(r-uHeal)/1.3;
  return vec3(sick,ripe,exp(-q*q)*step(-4.,uHeal)*smoothstep(108.,60.,uHeal));
}
`;
