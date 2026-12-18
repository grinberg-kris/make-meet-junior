const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float T;uniform vec2 M;uniform float P;
float g(vec2 u,vec2 c,vec2 s){vec2 q=(u-c)/s;return exp(-dot(q,q));}
float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
vec2 uv=gl_FragCoord.xy/R;float a=R.x/R.y;vec2 u=vec2(uv.x*a,uv.y);
float f=g(u,vec2(.55*a+.05*sin(T*.35),.46+.04*cos(T*.3)),vec2(.62*a,.8))*1.05;
f+=g(u,vec2(.92*a,.1+.05*sin(T*.22)),vec2(.2*a,.35))*.5;
f+=g(u,vec2(.06*a,.9),vec2(.16*a,.3))*.3;
f+=g(u,vec2(M.x*a,M.y),vec2(.2,.26))*.28;
f*=1.-.7*smoothstep(.45,.85,length((uv-.5)*vec2(1.,1.1)));
f=clamp(f,0.,1.15);
vec3 wh=vec3(.96,.975,.99),ic=vec3(.863,.922,1.),sk=vec3(.435,.714,1.),co=vec3(.169,.357,1.),ul=vec3(.106,.184,.816),id=vec3(.165,.106,.62);
vec3 c=mix(wh,ic,smoothstep(.0,.1,f));
c=mix(c,sk,smoothstep(.08,.26,f));c=mix(c,co,smoothstep(.24,.46,f));c=mix(c,ul,smoothstep(.44,.72,f));c=mix(c,id,smoothstep(.7,1.02,f));
float n=hh(gl_FragCoord.xy+floor(T*8.));
c+=(n-.5)*.035;
float lv=f*10.;float e=abs(fract(lv)-.5);float ln=smoothstep(.455,.495,e)*step(.04,f);
vec2 gp=gl_FragCoord.xy;float gr=max(step(.96,fract(gp.x/20.)),step(.96,fract(gp.y/20.)))*.06;
vec3 dk=mix(vec3(.063,.094,.125),vec3(.16,.24,.35),smoothstep(0.,.9,f));
vec3 pc=dk+sk*ln*.85+vec3(gr);
gl_FragColor=vec4(mix(c,pc,P),1.);}`
export function createAura(canvas, reducedMotion) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false })
    if (!gl) return null
    const compileShader = (t, s) => {
        const x = gl.createShader(t)
        gl.shaderSource(x, s)
        gl.compileShader(x)
        if (!gl.getShaderParameter(x, gl.COMPILE_STATUS))
            throw new Error(gl.getShaderInfoLog(x))
        return x
    }
    const program = gl.createProgram()
    gl.attachShader(program, compileShader(gl.VERTEX_SHADER, VS))
    gl.attachShader(program, compileShader(gl.FRAGMENT_SHADER, FS))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
        throw new Error(gl.getProgramInfoLog(program))
    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const uniform = (name) => gl.getUniformLocation(program, name),
        uR = uniform('R'),
        uT = uniform('T'),
        uM = uniform('M'),
        uP = uniform('P')
    let frameId = 0,
        visible = true,
        p = 0,
        targetMode = 0,
        mouseX = 0.65,
        mouseY = 0.5,
        targetX = 0.65,
        targetY = 0.5,
        disposed = false
    const startTime = performance.now(),
        hero = canvas.parentElement
    const draw = (now) => {
        frameId = 0
        if (disposed) return
        const w = Math.max(2, Math.round(canvas.clientWidth * 0.5)),
            h = Math.max(2, Math.round(canvas.clientHeight * 0.5))
        if (canvas.width != w || canvas.height != h) {
            canvas.width = w
            canvas.height = h
        }
        gl.viewport(0, 0, w, h)
        p = reducedMotion ? targetMode : p + (targetMode - p) * 0.08
        mouseX += (targetX - mouseX) * 0.06
        mouseY += (targetY - mouseY) * 0.06
        gl.uniform2f(uR, w, h)
        gl.uniform1f(uT, reducedMotion ? 4 : (now - startTime) / 1000)
        gl.uniform2f(uM, mouseX, mouseY)
        gl.uniform1f(uP, p)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        if (visible && !reducedMotion) frameId = requestAnimationFrame(draw)
    }
    const requestDraw = () => {
        if (!frameId && !disposed) frameId = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver((e) => {
        visible = e[0].isIntersecting
        if (visible) requestDraw()
    })
    observer.observe(canvas)
    const followPointer = (e) => {
        const r = hero.getBoundingClientRect()
        targetX = (e.clientX - r.left) / r.width
        targetY = 1 - (e.clientY - r.top) / r.height
        requestDraw()
    }
    if (!reducedMotion) hero.addEventListener('pointermove', followPointer)
    window.addEventListener('resize', requestDraw)
    requestDraw()
    return {
        set: (m) => {
            targetMode = m
            requestDraw()
        },
        stop: () => {
            disposed = true
            window.removeEventListener('resize', requestDraw)
            observer.disconnect()
            hero.removeEventListener('pointermove', followPointer)
            if (frameId) cancelAnimationFrame(frameId)
        }
    }
}
