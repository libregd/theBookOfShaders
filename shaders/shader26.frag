 // Author @patriciogv- 2015
 // http://patriciogonzalezvivo.com
 #ifdef GL_ES
 precision mediump float;
 #endif
 uniform vec2 u_resolution;
 uniform vec2 u_mouse;
 uniform float u_time;

float rectBorder(vec2 st, vec2 center, vec2 size, float border) {
    vec2 halfSize = size * 0.5;
    vec2 innerSize = halfSize - vec2(border);

    vec2 blOuter = step(center - halfSize, st);
    vec2 trOuter = step(st, center + halfSize);
    float outer = blOuter.x * blOuter.y * trOuter.x * trOuter.y;

    vec2 blInner = step(center - innerSize, st);
    vec2 trInner = step(st, center + innerSize);
    float inner = blInner.x * blInner.y * trInner.x * trInner.y;

    return outer - inner; // 1.0 on border, 0.0 elsewhere
}



 void main(){
vec2 st = gl_FragCoord.xy / u_resolution.xy;
vec2 center = vec2(0.5, 0.3);       // 中心位置
vec2 size = vec2(0.4, 0.2);         // 宽高
float border = 0.01;                // 边框厚度

float mask = rectBorder(st, center, size, border);
gl_FragColor = vec4(vec3(mask), 1.0);



 }