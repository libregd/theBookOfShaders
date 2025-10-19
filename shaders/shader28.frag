#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

//
// 伪随机函数：根据坐标生成稳定的随机值
//
float rand(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

//
// 将 seed 映射为颜色索引（0:红, 1:黄, 2:蓝, 3:米白, 4:白）
//
int getColorIndex(float seed) {
    if(seed < 0.1)
        return 0;       // 红
    else if(seed < 0.2)
        return 1;  // 黄
    else if(seed < 0.3)
        return 2;  // 蓝
    else if(seed < 0.5)
        return 3;  // 米白
    return 4;                       // 白
}

//
// 根据颜色索引返回对应颜色值
//
vec3 getColor(int index) {
    if(index == 0)
        return vec3(1.0, 0.0, 0.0);       // 红
    if(index == 1)
        return vec3(1.0, 1.0, 0.0);       // 黄
    if(index == 2)
        return vec3(0.0, 0.0, 1.0);       // 蓝
    if(index == 3)
        return vec3(0.95);                // 米白
    return vec3(0.95);                                  // 白
}
// 画布border
float rectBorder(vec2 st, vec2 center, vec2 size, float border) {
    vec2 halfSize = size * 0.5;
    vec2 innerSize = halfSize - vec2(border);
    vec2 blOuter = step(center - halfSize, st);
    vec2 trOuter = step(st, center + halfSize);
    float outer = blOuter.x * blOuter.y * trOuter.x * trOuter.y;
    vec2 blInner = step(center - innerSize, st);
    vec2 trInner = step(st, center + innerSize);
    float inner = blInner.x * blInner.y * trInner.x * trInner.y;
    return outer - inner; // 1.0 on border, 0.0 elsewhere 
}
void main() {
    // 将像素坐标归一化到 [0.0, 1.0]
    vec2 st = gl_FragCoord.xy / u_resolution.xy;

    // 网格尺寸（可调节）
    float gridX = 5.0;
    float gridY = 5.0;

    // 当前像素所在的网格单元坐标
    vec2 cell = floor(st * vec2(gridX, gridY));

    // 当前像素在网格单元内的局部坐标（用于边框判断）
    vec2 border = fract(st * vec2(gridX, gridY));
// canva border
    float canvasBorder = rectBorder(st, vec2(0.5), vec2(1.0), 0.01);
    // 时间种子（让构图随时间变化）
    float t = floor(u_time * 0.5);

    // 获取当前格子的颜色种子与索引
    float seed = rand(cell + t);
    int index = getColorIndex(seed);

    // 获取四个方向邻居的颜色索引
    int indexRight = getColorIndex(rand(cell + vec2(1.0, 0.0) + t));
    int indexTop = getColorIndex(rand(cell + vec2(0.0, 1.0) + t));
    int indexLeft = getColorIndex(rand(cell + vec2(-1.0, 0.0) + t));
    int indexBottom = getColorIndex(rand(cell + vec2(0.0, -1.0) + t));

    //
    // 黑色边框线逻辑：只有当邻居颜色不同才绘制边框
    //
    float line = 0.0;
    if(index != indexRight)
        line += step(0.98, border.x);   // 右边线
    if(index != indexTop)
        line += step(0.98, border.y);   // 上边线
    if(index != indexLeft)
        line += step(border.x, 0.02);   // 左边线
    if(index != indexBottom)
        line += step(border.y, 0.02);   // 下边线

    //
    // 获取当前格子的颜色值
    //
    vec3 color = getColor(index);

    // 应用边框遮罩（黑线覆盖）
    color *= 1.0 - line;
    color = mix(vec3(0.0), color, 1.0 - canvasBorder); // 黑色边框覆盖

    // 输出最终颜色
    gl_FragColor = vec4(color, 1.0);
}
