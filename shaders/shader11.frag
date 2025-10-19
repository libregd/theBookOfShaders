#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

float plot(vec2 st, float pct){
  return  smoothstep( pct-0.02, pct, st.y) -
          smoothstep( pct, pct+0.02, st.y);
}
// hsb 2 rgb ,HSB确实和glsl更配一点。
// hsb2rgb(vec3 c) from Iñigo Quiles
vec3 hsb2rgb(vec3 c){
    vec3 rgb = clamp(abs(mod(c.x*6.0 + vec3(0.0,4.0,2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
    rgb = rgb*rgb*(3.0 - 2.0*rgb); // smoothstep-like
    return c.z * mix(vec3(1.0), rgb, c.y);
}

void main() {
    vec2 st = gl_FragCoord.xy/u_resolution;
    vec2 mouseNorm = u_mouse / u_resolution;  
    // Smooth interpolation between 0.1 and 0.9
    float y = cos(st.x * PI+u_time) * smoothstep(0.0, 1.0, mouseNorm.x);


    vec3 color = hsb2rgb(vec3(u_time * 0.1, 1.0, 1.0)); // 色相随时间变化


    float pct = plot(st,y);
    color = (1.0-pct)*color+pct*vec3(0.0, 0.0, 0.0);

    gl_FragColor = vec4(color,1.0);
}
