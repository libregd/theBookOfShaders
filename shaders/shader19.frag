#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    float y = st.y;

    float bandCount = 7.0;
    float bandIndex = y * bandCount;

    vec3 colors[7];
    colors[0] = vec3(1.0, 0.0, 0.0);     // 红
    colors[1] = vec3(1.0, 0.5, 0.0);     // 橙
    colors[2] = vec3(1.0, 1.0, 0.0);     // 黄
    colors[3] = vec3(0.0, 1.0, 0.0);     // 绿
    colors[4] = vec3(0.0, 0.0, 1.0);     // 蓝
    colors[5] = vec3(0.29, 0.0, 0.51);   // 靛
    colors[6] = vec3(0.56, 0.0, 1.0);    // 紫

    vec3 color = vec3(0.0);
    float blendZone = 1.0; // 控制过渡宽度

    for (int i = 0; i < 7; i++) {
        float lower = float(i) - blendZone;
        float upper = float(i) + blendZone;
        float weight = step(lower, bandIndex) * (1.0 - step(upper, bandIndex));
        float fade = (bandIndex - float(i)) / blendZone;
        fade = clamp(fade, 0.0, 1.0);
        color += colors[i] * weight * (1.0 - fade);
    }

    gl_FragColor = vec4(color, 1.0);
}
