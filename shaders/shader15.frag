#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
vec3 color = vec3(0.0);
if (st.y > 2.0/3.0) {
    color = vec3(0.0); // 黑色
} else if (st.y > 1.0/3.0) {
    color = vec3(0.8, 0.0, 0.0); // 红色
} else {
    color = vec3(1.0, 0.8, 0.0); // 金色
}

  gl_FragColor = vec4(color, 1.0);
}
