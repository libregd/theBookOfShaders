// 加载 Shader 文件
async function loadShader(url) {
  const res = await fetch(url);       // 从指定 URL 加载 shader 文件（通常是 .frag）
  return await res.text();            // 读取文件内容并返回为字符串
}

// 创建 WebGL 上下文
function createGLContext(canvas) {
  const gl = canvas.getContext("webgl"); // 获取 WebGL1 上下文
  if (!gl) throw new Error("WebGL not supported"); // 如果失败则报错
  return gl; // 返回 WebGL 上下文对象
}

// 编译 Shader（顶点或片元）
function compileShader(gl, source, type) {
  const shader = gl.createShader(type);     // 创建 shader 对象（顶点或片元）
  gl.shaderSource(shader, source);          // 设置 shader 源代码
  gl.compileShader(shader);                 // 编译 shader
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader)); // 如果编译失败，输出错误信息
  }
  return shader; // 返回编译后的 shader 对象
}

//创建并链接 Shader 程序
function createProgram(gl, vertexSrc, fragmentSrc) {
  const vs = compileShader(gl, vertexSrc, gl.VERTEX_SHADER);   // 编译顶点 shader
  const fs = compileShader(gl, fragmentSrc, gl.FRAGMENT_SHADER); // 编译片元 shader
  const program = gl.createProgram();      // 创建 shader 程序对象
  gl.attachShader(program, vs);            // 附加顶点 shader
  gl.attachShader(program, fs);            // 附加片元 shader
  gl.linkProgram(program);                 // 链接 shader 程序
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program)); // 如果链接失败，输出错误信息
  }
  return program; // 返回链接好的 shader 程序
}

// 顶点 Shader 源代码（固定写法）
const vertexShaderSrc = `
attribute vec2 position; // 顶点位置属性
void main() {
  gl_Position = vec4(position, 0.0, 1.0); // 转换为 4D 坐标，传给 GPU
}
`;

// 初始化 Canvas 并启动渲染循环
export async function initCanvas(canvasId, fragPath) {
  const canvas = document.getElementById(canvasId); // 获取 canvas 元素
  // 将实际像素引入到canvas中，u_resolution不会因此而比例失衡。shader5中开始加入
  canvas.width = canvas.clientWidth; // canvas.clientWidth 是 CSS 设置的宽度
  canvas.height = canvas.clientHeight;

  const gl = createGLContext(canvas);               // 创建 WebGL 上下文
  const fragSrc = await loadShader(fragPath);       // 加载片元 shader 源代码
  const program = createProgram(gl, vertexShaderSrc, fragSrc); // 创建 shader 程序
  gl.useProgram(program);                           // 使用该 shader 程序
  // shader5中开入resolution 和u_mouse
  const uResolutionLoc = gl.getUniformLocation(program, "u_resolution"); //添加 u_resolution 的设置
  gl.uniform2f(uResolutionLoc, canvas.width, canvas.height);// 这会将 canvas 的尺寸传入 shader，使你能正确归一化坐标：
  //监听鼠标事件并更新 u_mouse：
  const uMouseLoc = gl.getUniformLocation(program, "u_mouse");
  canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = rect.height - (e.clientY - rect.top); // Y 轴翻转，因为网页的鼠标系统原点在左上角，且xy都是正值，单位是像素。
  gl.uniform2f(uMouseLoc, x, y);
});

// 设置顶点数据（画一个全屏矩形）
  const positionBuffer = gl.createBuffer();         // 创建顶点缓冲区
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);   // 绑定缓冲区
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
  -1, -1,   // 左下角
   1, -1,   // 右下角
  -1,  1,   // 左上角

  -1,  1,   // 左上角（重复）
   1, -1,   // 右下角（重复）
   1,  1    // 右上角
]), gl.STATIC_DRAW);      // 将顶点数据传入 GPU

// 设置顶点属性指针
  const positionLoc = gl.getAttribLocation(program, "position"); // 获取 position 属性位置
  gl.enableVertexAttribArray(positionLoc);                       // 启用该属性
  gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0); // 告诉 GPU 如何读取数据

// 设置视口并绘制一次（静态）
  gl.viewport(0, 0, canvas.width, canvas.height); // 设置绘制区域大小
  gl.drawArrays(gl.TRIANGLES, 0, 6);              // 绘制两个三角形（共6个顶点）

// shader4中开始加入u_time
  // 设置 u_time 并启动动画循环
  const uTimeLoc = gl.getUniformLocation(program, "u_time"); // 获取 u_time 的位置

  function render(time) {
    const seconds = time * 0.001;                  // 将时间戳转换为秒
    gl.uniform1f(uTimeLoc, seconds);               // 设置 u_time 的值
    gl.clear(gl.COLOR_BUFFER_BIT);                 // 清除画布
    gl.drawArrays(gl.TRIANGLES, 0, 6);             // 重新绘制画面
    requestAnimationFrame(render);                 // 请求下一帧
  }

  requestAnimationFrame(render); // 启动渲染循环
  return gl;

}


