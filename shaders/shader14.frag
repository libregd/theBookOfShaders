#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
uniform float u_time;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float t = mod(u_time * 0.8, 3.0); // 0~3之间循环，代表白天、傍晚、夜晚
  float isSky = step(0.3, st.y);    // 上半部分是天空，下半部分是地面
  vec3 color = vec3(0.0);
// ☀️ 白天
  if(t < 1.0) {  
    if(isSky > 0.3) {
    // 天空：白色到天蓝渐变 
      color = mix(vec3(1.0), vec3(0.4, 0.7, 1.0), st.y);
    } else {
            // 地面：绿色草地
      vec3 baseGround = vec3(0.4706, 0.8196, 0.5294);
      float n = random(st * 10.0); // 放大坐标以增加细节
      baseGround += n * 0.05; // 淡淡扰动
      color = baseGround;
    }
  } 
   // 🌇 傍晚
  else if(t < 2.0) {     
    if(isSky > 0.3) {
            // 天空：colorA 到 colorB 渐变
      vec3 colorA = vec3(0.4627, 0.1412, 0.9137);
      vec3 colorB = vec3(1.0, 0.6, 0.2235);
      color = mix(colorA, colorB, st.y);
    } else {
            // 地面：土地色
      color = vec3(0.6196, 0.4314, 0.2667);
    }
  } 
  // 🌌 夜晚
  else { 
    if(t > 2.0 && isSky > 0.3) {
      vec3 nightSky = mix(vec3(0.3373, 0.3373, 0.6588), vec3(0.0), st.y);
      float n = random(st * 50.0);
      float star = smoothstep(0.998, 1.0, n); // 让亮点有渐变边缘
      nightSky += vec3(1.0) * star * 200.8; // 星星亮点
      color = nightSky;
    } else {
            // 地面：冷黑色
      color = vec3(0.2078, 0.2078, 0.3373);
    }
  }

  gl_FragColor = vec4(color, 1.0);
}
