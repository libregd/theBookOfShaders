#ifdef GL_ES
precision mediump float;
#endif

uniform float u_time;
void main() {
	gl_FragColor = vec4(
  abs(sin(u_time * 1.0)),   // 红色缓慢变化
  abs(sin(u_time * 3.0)),   // 绿色中速变化
  abs(sin(u_time * 7.0)),   // 蓝色快速变化
  1.0
);
}
