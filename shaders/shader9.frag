#ifdef GL_ES
precision mediump float;
#endif

#define PI 3.14159265359

uniform vec2 u_resolution;
uniform float u_time;

float plot(vec2 st, float pct){
    // 0.0可以换成常规的0.02，会在画布的边缘出现渐变border线
  return  smoothstep( pct-0.0, pct, st.y) - 
          smoothstep( pct, pct+0.0, st.y);
          //这个似乎换成st.x也行的。因为控制的是边缘
}

void main() {
    vec2 st = gl_FragCoord.xy/u_resolution;

    // 。对于沿 x 轴的每个位置，该函数在 y 的特定值处产⽣⼀个凸起。如何？通过将两个smoothstep（） 连接在⼀起。
    //float y = smoothstep(0.2,0.5,st.x)- smoothstep(0.5,0.8,st.x);

    // Step will return 0.0 unless the value is over 0.5,
    // in that case it will return 1.0
    // 实现硬边界判断 > edge 返回1 反之 ：0 , edge最开始是0.5 哈哈
    //切换st. x or y 还能调整方向呢

   float y = step(abs(sin(u_time)),st.y); 

// 原版只给一个值，最后不是白就是黑，三个值都给了也可以做花样
    vec3 color = vec3(y,abs(cos(u_time*PI*0.1)),abs(sin(u_time)));
    float pct = plot(st,y);
    color = (1.0-pct)*color;  // 1.0- pct 和 pct 替换来还有奇效

    gl_FragColor = vec4(color,1.0);
}
