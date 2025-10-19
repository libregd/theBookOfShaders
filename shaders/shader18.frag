#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    vec3 color = vec3(0.0);

    float y = st.y * 7.0;
    float band = floor(y);
    float t = smoothstep(0.0, 1.0, fract(y)); // 渐变程度

    vec3 c1 = vec3(0.0);
    vec3 c2 = vec3(0.0);

    if (band == 0.0) {
        c1 = vec3(1.0, 0.0, 0.0);       // 红
        c2 = vec3(1.0, 0.5, 0.0);       // 橙
    } else if (band == 1.0) {
        c1 = vec3(1.0, 0.5, 0.0);       // 橙
        c2 = vec3(1.0, 1.0, 0.0);       // 黄
    } else if (band == 2.0) {
        c1 = vec3(1.0, 1.0, 0.0);       // 黄
        c2 = vec3(0.0, 1.0, 0.0);       // 绿
    } else if (band == 3.0) {
        c1 = vec3(0.0, 1.0, 0.0);       // 绿
        c2 = vec3(0.0, 0.0, 1.0);       // 蓝
    } else if (band == 4.0) {
        c1 = vec3(0.0, 0.0, 1.0);       // 蓝
        c2 = vec3(0.29, 0.0, 0.51);     // 靛
    } else if (band == 5.0) {
        c1 = vec3(0.29, 0.0, 0.51);     // 靛
        c2 = vec3(0.56, 0.0, 1.0);      // 紫
    } else {
        c1 = vec3(0.56, 0.0, 1.0);      // 紫
        c2 = c1; // 最后一条不混合
    }

    color = mix(c1, c2, t); // 使用 smoothstep 控制混合

    gl_FragColor = vec4(color, 1.0);
}
