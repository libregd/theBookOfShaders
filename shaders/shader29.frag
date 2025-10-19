
 #ifdef GL_ES
precision mediump float;
 #endif
#define PI 3.1415926
uniform vec2 u_resolution;

uniform vec2 u_mouse;
uniform float u_time;
// MODE == 6 用到的函数
float sdfCircle(vec2 p, vec2 center, float r) {
    return length(p - center) - r;
}

void main() {
    vec2 st = gl_FragCoord.xy / u_resolution;

 // a. The DISTANCE from the pixel to the center
    // float pct = distance(st, vec2(0.5));
 // b. The LENGTH of the vector from the pixel to the center
  //  vec2 toCenter = vec2(0.5) - st;
//   float pct = length(toCenter);
 // c. The SQUARE ROOT of the vector from the pixel to the center
  //  vec2 tC = vec2(0.5) - st;
 //  float pct = sqrt(tC.x * tC.x + tC.y * tC.y);

    int mode = 6; // 更换这个数字可以采用不同的实现圆的方式, 1-6

    if(mode == 0) { // 第一种，半径0.5以外的都discard，所以只fragcolor没被丢弃的。
    float pct = distance(st, vec2(0.5));
        if(pct > 0.5) {
            discard;
        }
        vec3 color = vec3(pct);
        gl_FragColor = vec4(color, 1.0);
    } else if(mode == 1) { // step得到硬边
        
        float radius = 0.25;
        float pct = distance(st, vec2(0.5));
        pct = step(radius, pct);
        vec3 color = vec3(pct); // 黑圆白边；
        gl_FragColor = vec4(color, 1.0);

    } else if(mode == 2) { // smoothstep可以得到较为柔和的border
        float radius = 0.25;
        float pct = distance(st, vec2(0.5));
        pct = smoothstep(radius, radius + 0.1, distance(st, vec2(0.5)));
        vec3 color = vec3(1.0 - pct);// 圆内为白，外为黑
        gl_FragColor = vec4(color, 1.0);
    } else if(mode == 3) { // 和mode 1 非常类似
        float radius = 0.5;
        float pct = distance(st, vec2(0.5));
        pct = dot(pct, pct); // dot()距离平方，这个方法比sqrt()性能好
        if(pct > radius * radius) {
            discard;
        }
        vec3 color = vec3(1.0 - pct);
        gl_FragColor = vec4(color, 1.0);

    } else if(mode == 4) { //
        vec2 toCenter = st -vec2(0.5); 
        float r = length(toCenter);
        float a = atan(toCenter.y, toCenter.x);

        // 扇形范围控制
        float sector = step(r, 0.4) * step(abs(a), radians(45.0));//从 -45° 到 +45°
        gl_FragColor = vec4(vec3(sector), 1.0);

    } else if(mode == 5) { // 在4的基础上对角度进行了一定的改变，主要是角度变换
        vec2 toCenter = st - vec2(0.5); 
        float r = length(toCenter);
        float a = atan(toCenter.y, toCenter.x);
        a = mod(a + 2.0 * PI, 2.0 * PI); // 映射到 [0, 2π]
        // 扇形范围控制
        float startAngle = radians(135.0);
        float endAngle = radians(360.0);
        float sector = step(r, 0.4) * step(startAngle, a) * step(a, endAngle);

        gl_FragColor = vec4(vec3(sector), 1.0);

    } else if(mode == 6) { // SDF
        float d = sdfCircle(st, vec2(0.5), 0.3);
        float mask = step(d, 0.0); // 圆内为1，外为0
        gl_FragColor = vec4(vec3(mask), 1.0);
    } else {
        gl_FragColor = vec4(0.97, 0.87, 0.18, 1.0);

    }

}