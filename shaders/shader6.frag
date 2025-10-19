 #ifdef GL_ES
 precision mediump float;
 #endif
 uniform vec2 u_resolution;
 uniform vec2 u_mouse;
 uniform float u_time;
void main() {
    vec2 st = gl_FragCoord.xy / u_resolution;   // 当前像素的归一化坐标
    vec2 mouseNorm = u_mouse / u_resolution;    // 鼠标的归一化坐标

      float radius = 20.0 / u_resolution.y + 0.01 * sin(u_time * 2.0);
    // 以高度为基准的归一化半径
    float dist = distance(st, mouseNorm);       // 当前像素到鼠标的距离
    float edgeWidth = 0.05;
    vec4 bgColor = vec4(abs(sin((st.x + u_time) /2.0)),
                        abs(sin((st.y + u_time) /2.0)),
                        abs(cos((st.x + st.y + u_time) /2.0)),
                        1.0); //bg色
    if (dist < radius -edgeWidth) {
        gl_FragColor = vec4(1.0, 1.0, 1.0, 1.0);               // 白色圆形
    } else if (dist < radius) {
        float edge = smoothstep(radius, radius - edgeWidth, dist);
        gl_FragColor = mix(vec4(1.0), bgColor, edge); // 边缘渐变
    }
    else {

    gl_FragColor = bgColor ;


    }
}
    