
 #ifdef GL_ES
precision mediump float;
 #endif
#define PI 3.1415926
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution;   // 当前像素的归一化坐标
    vec2 mouseNorm = u_mouse / u_resolution;    // 鼠标的归一化坐标

    float radius = 20.0 / u_resolution.y + 0.01 * sin(u_time * 2.0); // 以高度为基准的归一化半径
    float dist = distance(st, mouseNorm);       // 当前像素到鼠标的距离
    vec4 bgColor = vec4(0.0, 0.0, 0.0, 1.0);               // 黑色
    if(dist < radius) {
        // gl_FragColor = vec4(abs(sin((st.x + u_time) / 2.0)), abs(sin((st.y + u_time) / 2.0)), abs(cos((st.x + st.y + u_time) / 2.0)), 1.0); //五彩斑斓色
            gl_FragColor = vec4(0.95, 0.36, 0.36, 1.0);   
    } else {

        gl_FragColor = bgColor;

    }

}