const vert = `
attribute vec3 aPosition;
attribute vec2 aTexCoord;
uniform mat4 uModelViewMatrix, uProjectionMatrix;
varying vec2 uv;
void main() {
    uv = aTexCoord;
    gl_Position = uProjectionMatrix * uModelViewMatrix * vec4(aPosition, 1.0);
}`;

const frag = `
precision highp float;
varying vec2 uv;
uniform vec2 uResolution;
uniform float uTime;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5);
}

void main() {
    vec2 p = uv - 0.5;
    p.x *= uResolution.x / uResolution.y;

    float flow = sin(p.x * 3.0 + p.y * 2.0 + uTime * 0.25)
               + cos(p.y * 4.0 - p.x + uTime * 0.18);

    float edgeFade = 1.0 - smoothstep(0.1, 1.2, length(p));
    float cloud = smoothstep(-0.4, 0.8, flow) * edgeFade;

    vec3 violet = vec3(0.35, 0.08, 0.55);
    vec3 blue = vec3(0.05, 0.35, 0.55);
    vec3 color = mix(violet, blue, smoothstep(-0.2, 0.8, flow));

    gl_FragColor = vec4(color, cloud * 0.65);

}
`;



let spaceShader;

function setup() {
    const canvas = createCanvas(windowWidth, windowHeight, WEBGL);
    canvas.addClass("universe-canvas");
    spaceShader = createShader(vert, frag);
    noStroke();
}    


    function draw() {
        clear();
        shader(spaceShader);
        spaceShader.setUniform("uResolution",[width, height]);
        spaceShader.setUniform("uTime", millis() / 1000);
        rect(-width / 2, -height / 2, width, height); 
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
}



