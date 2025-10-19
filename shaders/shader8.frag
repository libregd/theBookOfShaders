// Author: Inigo Quiles
// Title: Expo

#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

float plot(vec2 st,float pct){
  return smoothstep(pct-.02,pct,st.y)-// 当st.y < pct-0.02的时候返回0，st.y>pct 则返回1
  smoothstep(pct,pct+.02,st.y);// 当st.y < pct的时候返回0，st.y>pct+0.02 则返回1
  //st.y越接近传入的pct ，相减后的总之越接近1，否则两个0或者两个1相减 返回0
}

void main(){
  vec2 st=gl_FragCoord.xy/u_resolution;

  //float y = pow(st.x,5.0); // y= x^5 ,pow是原生函数,
  // float y = exp(st.x);         // 爆炸式增长
  //float y = log(st.x + 1.0);   // 缓慢增长
  float y = sqrt(st.x);        // 平滑增长
//  float y=sin(st.x*PI);// 正弦波
  
  vec3 color=vec3(y);// 颜色靠y落在0-1之间。
  
  float pct=plot(st,y);// 对每个像素点，它的 st.y ≈ y(x的5次方) 的位置画一条细线
  color=(1.-pct)*color+pct*vec3(0.,1.,0.);
  
  gl_FragColor=vec4(color,1.);
}
