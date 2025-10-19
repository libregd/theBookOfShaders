#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

float rand(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 8.9);
}

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;

    // 网格参数
    float gridX = 5.0;
    float gridY = 5.0;
    vec2 cell = floor(st * vec2(gridX, gridY));
    vec2 border = fract(st * vec2(gridX, gridY));

    // 黑色边框线
    float line = 0.0;
    line += step(0.95, border.x);
    line += step(0.95, border.y);
    line += step(border.x, 0.05);
    line += step(border.y, 0.05);

    // 随机颜色选择
    float seed = rand(cell + floor(u_time * 0.5));
    vec3 color = vec3(0.95); // 默认白色

    if (seed < 0.1) color = vec3(1.0, 0.0, 0.0);       // 红
    else if (seed < 0.2) color = vec3(1.0, 1.0, 0.0);  // 黄
    else if (seed < 0.3) color = vec3(0.0, 0.0, 1.0);  // 蓝
    else if (seed < 0.5) color = vec3(0.95);           // 米白
 // 应用边框遮罩
    color *= 1.0 - line;

// 能不能有个判断，比如相连的两个格子如果颜色一样，他们中间那条line就重新填色成他们的颜色，而非黑色。

    gl_FragColor = vec4(color, 1.0);
}
