 #ifdef GL_ES
 precision mediump float;
 #endif
 uniform vec2 u_resolution;
 uniform vec2 u_mouse;
 uniform float u_time;
void main() {
    vec2 st = gl_FragCoord.xy / u_resolution;   // 当前像素的归一化坐标
    vec2 mouseNorm = u_mouse / u_resolution;    // 鼠标的归一化坐标

    vec2 diff = abs(st - mouseNorm);            // 两者之间的距离（单位：归一化）

    // 将 10px 转换为归一化单位
    vec2 boxSize = vec2(10.0) / u_resolution;

    if (diff.x < boxSize.x && diff.y < boxSize.y) {
        gl_FragColor = vec4(1.0, 1.0, 1.0, 1.0);               // 白色方块
    } else {
        gl_FragColor = vec4(st.x,st.y,0.0,1.0);// 红绿渐变背景
        // (0.0, 0.0) → 左下角：纯黑色
        //(1.0, 0.0) → 右下角 ： 正红色
        //(0.0, 1.0) → 左上角 ： 正绿色
        //(1.0, 1.0) → 右上角： 纯黄色
        //(0.5, 0.5) → 正中心
    }
}
 