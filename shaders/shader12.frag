#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

vec3 colorA = vec3(0.149,0.141,0.912);
vec3 colorB = vec3(1.000,0.833,0.224);

void main() {
   // vec3 color = vec3(0.0); //也可以先声明color，但也可以直接mix得到。

    float pct = abs(sin(u_time)); // 0-1之间回环往复

    // Mix uses pct (a value from 0-1) to
    // mix the two colors
   vec3 color = mix(colorA, colorB, pct); // 0 是A， 1是B， “pct = 0.25 的话，A 是 0.75，B 是 0.25”

    gl_FragColor = vec4(color,1.0);
}
