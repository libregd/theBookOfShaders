#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
#define PI 3.14159265359
vec3 hsb2rgb(vec3 c) {
    vec3 rgb = clamp(abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0,
                     0.0, 1.0);
    rgb = rgb * rgb * (3.0 - 2.0 * rgb); // smooth
    return c.z * mix(vec3(1.0), rgb, c.y);
}

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;

    // 弯曲轮廓
      float x = st.x * 2.0 - 1.0;
    float curve = pow(cos(PI * x/2.0), 1.0)*0.2; // 可调节弯曲程度
    float dist = abs(st.y - curve);        // 到曲线的距离

    // 条带数量和模糊控制
float band = dist * 20.0;
float base = floor(band);
float t = smoothstep(0.0, 1.0, fract(band)); // 用于混合

vec3 colorA = hsb2rgb(vec3(base / 20.0, 1.0, 1.0));
vec3 colorB = hsb2rgb(vec3((base + 1.0) / 20.0, 1.0, 1.0));
vec3 color = mix(colorA, colorB, t); // 混合两个条带颜色
    gl_FragColor = vec4(color, 1.0);
}
