 #ifdef GL_ES
 precision mediump float;
 #endif
 uniform vec2 u_resolution;
 uniform vec2 u_mouse;
 uniform float u_time;
#define PI 3.1415926

/* This animation is the material of my first youtube tutorial about creative 
   coding, which is a video in which I try to introduce programmers to GLSL 
   and to the wonderful world of shaders, while also trying to share my recent 
   passion for this community.
                                       Video URL: https://youtu.be/f4s1h2YETNY
*/
//https://www.shadertoy.com/view/mtyGWy
//https://iquilezles.org/articles/palettes/

vec3 palette(float t){
    // https://dev.thi.ng/gradients/
    //[[0.348 0.398 0.488] [-0.593 0.370 0.128] [0.928 0.798 -1.522] [0.427 0.787 1.677]]
    vec3 a = vec3(0.348, 0.398, 0.488);
    vec3 b = vec3(-0.593, 0.370, 0.128);
    vec3 c = vec3(0.928, 0.798 ,-1.522);
    vec3 d = vec3(0.427 ,0.787 ,1.677);
    return a+b*cos(2.0*PI *(c*t+d));
} 
void main() {
    // vec2 st = gl_FragCoord.xy / u_resolution.xy;   // 当前像素的归一化坐标
    // st = st-0.5;//把原点（0.5，0.5）平移挪到（0，0），当然也包括整个画布的四个极点 但绝对值也成了0.5
    // st = st *2.0; // 乘回来，坐标系还是在[-1,1]这个范围。
    // st = st*2.0-1.0;// 等效上面两步的做法，甚至可以直接挪到vec2 st 声明的时候↓↓↓
    vec2 st = gl_FragCoord.xy / u_resolution.xy *2.0-1.0;   // 优雅
    st.x *= u_resolution.x/u_resolution.y; // 当画布width>height 的时候，x将就y，免得画布拉伸。
    vec2 st0 = st; // 原始的有用

    vec3 finalColor = vec3(0.0);

    //st *= 2.0; // [-2,2]这个范围。
    //st= fract(st); // 对坐标区间进行折叠导致第一象限[0,1]的形态直接被别的象限给映射了，形成了16块重复的纹理效果
    //st -= .5;//上一步展示的是不折叠时候的右上角图案，通过集体挪一下，全都展示了完整的图案 至于是0.5是因为映射关系又回到了0-1，并不会因为扩大了两倍而变成1.0
    // 优雅↓↓↓
   
   for(float i = 0.0; i < 3.0; i++) { // i的最大值会变成嵌套层数，以1为单位
    st= fract(st*1.5)-0.5; //2会成为规律性重复，但1.5不会
    //float d = length(st);// 每个像素距离中心(0,0)的距离，那四个极点岂不是根号2了。
   float d = length(st) * exp(-length(st0));

   // d -= 0.5; // 这句让平均过度的渐变，改为了距离走到0.5以内的全都纯黑了
    //d = abs(d); //如果绝对值，中间又会变白了，因为>0 三个值RGB混合出的是白色
    //d = step(0.1,d); //得到清晰的边界圆环
    // d = smoothstep(0.0,0.1,d); //但想要的是边缘模糊过度的圆环
    // gl_FragColor = vec4(d,d, d, 1.0) ; // (等效于 st.x,st.y,0.0,1.0)
    vec3 col= palette(length(st0)+i*0.5+u_time*0.25); // 使用原始的可以让上色变成针对整个画布坐标st0，而非为了做纹理导致的每一个都一样
    d = sin(d*8.0 + u_time)/8.0 ;
    d = abs(d);
    // d = 0.005/d; //数字越大，细节的颜色就损失越多，精细度降低。 
    d = pow(0.005/d, 0.5);
    
    finalColor += col *d;
   }
    
    gl_FragColor = vec4(finalColor, 1.0) ; 


}
     