 #ifdef GL_ES
precision mediump float;
 #endif
 #define TWO_PI 6.28318530718
uniform vec2 u_resolution;
uniform float u_time;
 // Function from Iñigo Quiles
 // https://www.shadertoy.com/view/MsS3Wc
vec3 hsb2rgb(in vec3 c) { // HSV 色彩空间 符合RGB的6段分色
    vec3 rgb = clamp(abs(mod(c.x * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
    rgb = rgb * rgb * (3.0 - 2.0 * rgb);
    return c.z * mix(vec3(1.0), rgb, c.y);
}
void main() {
    vec2 st = gl_FragCoord.xy / u_resolution;
    vec3 color = vec3(0.0);
 // Use polar coordinates instead of cartesian
    vec2 toCenter = vec2(0.5) - st; //从当前像素指向中心的向量。
    float angle = atan(toCenter.y, toCenter.x); //返回的是从 x 轴到向量 (x, y) 的角度，范围是 [-π, π]。
    float radius = length(toCenter) * 2.0; //乘以 2.0 是为了让半径范围更广（从 0 到 1），否则颜色变化太集中在中心。
 float hue = (angle / TWO_PI) + 0.5;
hue = pow(hue, 0.8); // 拉长红橙黄段

// 只有半径小于 1.0 的区域（即圆形）才会被渲染，其他区域被丢弃或设为透明。
 if (radius > 1.0) {
        discard; // 或者 gl_FragColor = vec4(0.0);
    }
 // Map the angle (-PI to PI) to the Hue (from 0 to 1)
 // and the Saturation to the radius，brightness = 1.0
    float dynamicHue = (angle / TWO_PI) + 0.5;// //将角度归一化到 [-0.5, 0.5]，加上 0.5 得到 [0, 1]，用于 Hue。
    float shapedHue = pow(dynamicHue, 0.8); // 或其他 shaping 函数
    
color = hsb2rgb(vec3(shapedHue, radius, 1.0));
    gl_FragColor = vec4(color, 1.0);
}