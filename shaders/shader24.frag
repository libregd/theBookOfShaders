 #ifdef GL_ES
 precision mediump float;
 #endif
 uniform vec2 u_resolution;
 uniform vec2 u_mouse;
 uniform float u_time;
#define PI 3.1415926
void main() {
    
    vec2 st = gl_FragCoord.xy / u_resolution;
    vec3 color = vec3(0.0);

     // Each result will return 1.0 (white) or 0.0 (black).
 float left = step(0.1,st.x); // Similar to ( X < 0.1 is 0 ,other is 1 )
 float bottom = step(0.1,st.y); // Similar to ( Y < 0.1  is 0, other os 1)
 // The multiplication of left*bottom will be similar to the logical AND.
 color = vec3( left * bottom );
 gl_FragColor = vec4(color,1.0);


}
     