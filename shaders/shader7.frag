#ifdef GL_ES
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

// Plot a line on Y using a value between 0.0-1.0
float plot(vec2 st) {    //传入vec2 类型的参数
    return smoothstep(0.02, 0.0, abs(st.y - st.x)); 
    // 用当前坐标的y-x，掉落到0.0-0.02这个区间返回1，超过0.02就返回 0
}

void main() {
	vec2 st = gl_FragCoord.xy/u_resolution;// 当前像素的归一化坐标

    float y = st.x;// x =y ,坐标上就是斜率为1的直线了....

    vec3 color = vec3(y); // 也是落在0-1之间，（0，0，0）- （1，1，1），纯黑-纯白，沿着x轴渐变。

    // Plot a line
    float pct = plot(st); // 针对每个像素，都返回0，1 

    // 是0的话，color ， // 是1的话绿色。
    color = (1.0-pct)*color+pct*vec3(0.0,1.0,0.0);
    //对每一个像素补色，透明度感觉可有可无的。
	gl_FragColor = vec4(color,1.0);
}
