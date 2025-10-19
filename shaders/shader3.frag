#ifdef GL_ES
precision mediump float;
#endif


void main() {
  vec3 rgb = vec3(0.0, 0.0, 1.0); // 蓝色
  gl_FragColor = vec4(rgb, 1.0);  // 构造 RGBA
  //  等价于
  //   gl_FragColor = vec4(vec3(0.0,0.0,1.0),1.0); 
}
