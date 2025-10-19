
#ifdef GL_ES
// 这是一个条件编译指令，检查是否在 OpenGL ES 环境（如 WebGL）下运行。
// 如果是，就设置浮点数精度为 mediump，这是移动设备常用的精度等级。

precision mediump float;
// 指定浮点数的默认精度，避免在 WebGL 中报错。
#endif

void main() { 
  // 每个 fragment shader 都必须有一个 main() 函数，
  //它会对屏幕上的每个像素执行一次。
   gl_FragColor = vec4(1.0, 0.0, 1.0, 1.0);
  // 设置当前像素的颜色为 RGBA：红 1.0，绿 0.0，蓝 1.0，透明度 1.0 → 紫色。

}
