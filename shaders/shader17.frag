#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    float y = st.y;

    vec3 color = vec3(0.0);
    color += vec3(1.0, 0.0, 0.0) * step(0.0, y) * step(y, 1.0/7.0);
    color += vec3(1.0, 0.5, 0.0) * step(1.0/7.0, y) * step(y, 2.0/7.0);
    color += vec3(1.0, 1.0, 0.0) * step(2.0/7.0, y) * step(y, 3.0/7.0);
    color += vec3(0.0, 1.0, 0.0) * step(3.0/7.0, y) * step(y, 4.0/7.0);
    color += vec3(0.0, 0.0, 1.0) * step(4.0/7.0, y) * step(y, 5.0/7.0);
    color += vec3(0.29, 0.0, 0.51) * step(5.0/7.0, y) * step(y, 6.0/7.0);
    color += vec3(0.56, 0.0, 1.0) * step(6.0/7.0, y) * step(y, 1.0);

    gl_FragColor = vec4(color, 1.0);
}
