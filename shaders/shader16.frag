#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    vec3 color = vec3(0.0);
    float band = floor(st.y * 7.0); // st.y * 7.0 范围扩展到 [0.0, 7.0)，floor 取整。得到0-6

    if(band == 0.0)
        color = vec3(1.0, 0.0, 0.0);       // 红
    else if(band == 1.0)
        color = vec3(1.0, 0.5, 0.0);   // 橙
    else if(band == 2.0)
        color = vec3(1.0, 1.0, 0.0);   // 黄
    else if(band == 3.0)
        color = vec3(0.0, 1.0, 0.0);   // 绿
    else if(band == 4.0)
        color = vec3(0.0, 0.0, 1.0);   // 蓝
    else if(band == 5.0)
        color = vec3(0.29, 0.0, 0.51); // 靛
    else if(band == 6.0)
        color = vec3(0.56, 0.0, 1.0);  // 紫
    gl_FragColor = vec4(color, 1.0);
}
