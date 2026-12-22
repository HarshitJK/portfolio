export const vertexShader = `
varying vec2 uvScreen;
void main(){
  uvScreen = uv;
  gl_Position = vec4(position.xy,0.,1.);
}`
export const fragmentShader = `
uniform sampler2D iron;
uniform sampler2D doom;
uniform vec2 cursor;
uniform vec2 resolution;
uniform float radius;
uniform float mode;
varying vec2 uvScreen;

vec4 studio(sampler2D model){
  vec4 pixel = texture2D(model,uvScreen);
  vec3 bloom = vec3(0.);
  for(int i=0;i<8;i++){
    float a=float(i)*.785398;
    vec2 dir=vec2(cos(a),sin(a));
    vec3 sampleColor=texture2D(model,uvScreen+dir*.009).rgb;
    bloom+=max(sampleColor-vec3(1.8),0.)*.018;
  }
  pixel.rgb = pixel.rgb + bloom;
  pixel.rgb = pixel.rgb*(2.51*pixel.rgb+.03)/(pixel.rgb*(2.43*pixel.rgb+.59)+.14);
  return clamp(pixel,0.,1.);
}
void main(){
  vec2 delta=(uvScreen-cursor)*resolution/resolution.y;
  float d=length(delta)-radius;
  float onLens=smoothstep(.0,.04,radius);
  float mask=(1.-smoothstep(-.018,.018,d))*onLens;
  float blend=mix(mode,1.-mode,mask);
  vec4 c;
  if(blend<=0.) c=studio(iron);
  else if(blend>=1.) c=studio(doom);
  else c=mix(studio(iron),studio(doom),blend);
  float rim=onLens*(.68*exp(-abs(d)*560.)+.15*exp(-abs(d)*70.));
  c.rgb+=rim*mix(vec3(.14,1.,.69),vec3(1.,.46,.18),mode);
  c.a=max(c.a,rim);
  gl_FragColor=c;
  #include <colorspace_fragment>
}`
