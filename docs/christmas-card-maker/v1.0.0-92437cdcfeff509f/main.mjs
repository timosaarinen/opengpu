var Z=["Cottage","Riverlight"];var se=class{constructor(e,i,{onStatus:t=()=>{},onError:n=()=>{},onCompile:o=()=>{},frameInput:a=()=>({}),maxFps:c=0,presenter:s=null,paceRequests:u=!1}={}){this.canvas=e,this.presenter=s,this.paceRequests=u,this.context=s?null:e.getContext("2d",{alpha:!1}),this.onStatus=t,this.onError=n,this.onCompile=o,this.frameInput=a,this.minimumFrameMs=Number.isFinite(c)&&c>0?1e3/c:0,this.lastRequest=-1/0,this.worker=new Worker(i,{type:"module"}),this.width=640,this.height=360,this.generation=0,this.frame=0,this.running=!1,this.busy=!1,this.ready=!1,this.compileId=0,this.origin=performance.now(),this.elapsed=0,this.info={},this.worker.onmessage=({data:v})=>this.receive(v),this.worker.onerror=v=>{this.stop(),this.busy=!1,this.onError(v.message)}}init(e={}){this.worker.postMessage({type:"init",...e})}compile(e){this.worker.postMessage({type:"compile",source:e,id:++this.compileId})}resize(e,i){if(!Number.isInteger(e)||!Number.isInteger(i)||e<1||i<1||e>1920||i>1080)throw new Error("Resolution must fit within 1920 \xD7 1080");this.width=e,this.height=i,this.generation++,this.worker.postMessage({type:"cancel"})}resume(){this.running||(this.origin=performance.now(),this.lastRequest=-1/0,this.running=!0,this.schedule())}stop(){this.running&&(this.elapsed+=(performance.now()-this.origin)/1e3),this.running=!1,this.generation++,this.worker.postMessage({type:"cancel"}),cancelAnimationFrame(this.raf),clearTimeout(this.timer)}schedule(){if(!this.running||!this.ready||this.busy)return;let e=i=>{if(!this.running||this.busy)return;if(this.presenter?.pending>=2||i-this.lastRequest+.1<this.minimumFrameMs){this.schedule();return}this.lastRequest=i;let t=this.elapsed+(performance.now()-this.origin)/1e3;this.busy=!0;let n={...this.frameInput({time:t,frame:this.frame}),type:"frame",width:this.width,height:this.height,generation:this.generation,time:t,frame:this.frame++,buffer:this.buffer};this.buffer=void 0,this.worker.postMessage(n,n.buffer?[n.buffer]:[])};if(this.presenter&&!this.paceRequests){let i=Math.max(this.presenter.pending>=2?4:0,this.minimumFrameMs-(performance.now()-this.lastRequest));this.timer=setTimeout(()=>e(performance.now()),i)}else this.raf=requestAnimationFrame(e)}receive(e){if(e.type==="ready")this.info=e,this.ready=!0,this.onStatus(e),this.schedule();else if(e.type==="compiled")this.onCompile(e);else if(e.type==="error")(e.request==="frame"||e.request==="init")&&(this.busy=!1,this.stop()),this.onError(e.message,e);else if(e.type==="frame"){if(this.busy=!1,this.buffer=e.buffer,!e.cancelled&&e.generation===this.generation){let i=performance.now();if(this.presenter)try{this.presenter.stats&&(this.presenter.stats.renderCpuMs=e.renderMs),this.presenter.submit(e)}catch(t){this.stop(),this.onError(t.message);return}else(this.canvas.width!==e.width||this.canvas.height!==e.height)&&(this.canvas.width=e.width,this.canvas.height=e.height),this.context.putImageData(new ImageData(new Uint8ClampedArray(e.buffer),e.width,e.height),0,0);this.onStatus({...this.info,...e,presentMs:performance.now()-i})}this.schedule()}}destroy(){return this.disposing?this.disposing:(this.stop(),this.buffer=void 0,this.ready=!1,this.disposing=new Promise(e=>{let i=()=>{clearTimeout(t),this.worker.onmessage=null,this.worker.onerror=null,this.worker.terminate(),e()},t=setTimeout(i,3e3);this.worker.onmessage=({data:n})=>{n.type==="disposed"&&i()},this.worker.onerror=i,this.worker.postMessage({type:"dispose"})}),this.disposing)}};var Ye=`
struct Extent {
  view: vec2f,
  pixel: vec2f,
}
struct Quad {
  rect: vec4f,
  uv: vec4f,
  clip: vec4f,
  color: u32,
  kind: u32,
  scale: f32,
  reserved: f32,
}
@group(0) @binding(0) var linear: sampler;
@group(0) @binding(1) var scene: texture_2d<f32>;
@group(0) @binding(2) var atlas: texture_2d<f32>;
@group(0) @binding(3) var<uniform> extent: Extent;
@group(0) @binding(4) var<storage, read> quads: array<Quad>;

struct SceneVertex {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
}
@vertex fn sceneVertex(@builtin(vertex_index) i: u32) -> SceneVertex {
  let uv = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return SceneVertex(vec4f(uv * vec2f(2., -2.) + vec2f(-1., 1.), 0., 1.), uv);
}
@fragment fn scenePixel(v: SceneVertex) -> @location(0) vec4f {
  return vec4f(textureSample(scene, linear, v.uv).rgb, 1.);
}

@fragment fn reconstructPixel(v: SceneVertex) -> @location(0) vec4f {
  let size = vec2f(textureDimensions(scene));
  let p = v.uv * size - .5;
  let f = fract(p);
  let base = floor(p);
  let a = f * (-.5 + f * (1. - .5 * f));
  let b = 1. + f * f * (-2.5 + 1.5 * f);
  let c = f * (.5 + f * (2. - 1.5 * f));
  let d = f * f * (-.5 + .5 * f);
  let middle = b + c;
  let xs = vec3f(base.x - .5, base.x + .5 + c.x / middle.x, base.x + 2.5) / size.x;
  let ys = vec3f(base.y - .5, base.y + .5 + c.y / middle.y, base.y + 2.5) / size.y;
  let wx = vec3f(a.x, middle.x, d.x);
  let wy = vec3f(a.y, middle.y, d.y);
  var color = vec3f(0.);
  for (var y = 0; y < 3; y++) {
    for (var x = 0; x < 3; x++) {
      color += textureSampleLevel(scene, linear, vec2f(xs[x], ys[y]), 0.).rgb * wx[x] * wy[y];
    }
  }
  return vec4f(clamp(color, vec3f(0.), vec3f(1.)), 1.);
}

struct UiVertex {
  @builtin(position) position: vec4f,
  @location(0) point: vec2f,
  @location(1) @interpolate(flat) index: u32,
}
@vertex fn uiVertex(@builtin(vertex_index) i: u32, @builtin(instance_index) instance: u32) -> UiVertex {
  let q = quads[instance];
  let corner = vec2f(f32(i & 1u), f32(i >> 1u));
  let start = max(q.rect.xy, q.clip.xy);
  let end = max(start, min(q.rect.zw, q.clip.zw));
  let point = mix(start, end, corner);
  let ndc = point / extent.view * vec2f(2., -2.) + vec2f(-1., 1.);
  return UiVertex(vec4f(ndc, 0., 1.), point, instance);
}

fn median(c: vec3f) -> f32 {
  return max(min(c.r, c.g), min(max(c.r, c.g), c.b));
}

@fragment fn uiPixel(v: UiVertex) -> @location(0) vec4f {
  let q = quads[v.index];
  let size = q.rect.zw - q.rect.xy;
  var coverage = 0.;
  if (q.kind == 0u) {
    let halfSize = size * .5;
    let radius = min(q.uv.x, min(halfSize.x, halfSize.y));
    let delta = abs(v.point - q.rect.xy - halfSize) - halfSize + radius;
    let distance = length(max(delta, vec2f(0.))) + min(max(delta.x, delta.y), 0.) - radius;
    coverage = clamp(.5 - distance / extent.pixel.y, 0., 1.);
  } else {
    let offsets = array(vec2f(-.375, -.125), vec2f(-.125, .375),
                        vec2f(.125, -.375), vec2f(.375, .125));
    for (var i = 0u; i < 4u; i++) {
      let xy = v.point + offsets[i] * extent.pixel;
      let uv = mix(q.uv.xy, q.uv.zw, (xy - q.rect.xy) / size);
      let distance = median(textureSampleLevel(atlas, linear, uv, 0.).rgb);
      coverage += .25 * clamp((distance - .5) * q.scale * 2. / extent.pixel.y + .5, 0., 1.);
    }
  }
  return unpack4x8unorm(q.color) * coverage;
}
`;async function ke(r){let e=navigator.gpu,i=await e?.requestAdapter();if(!i)throw new Error("A WebGPU adapter is required for the editor.");let t=await i.requestDevice(),n=!1;t.lost.then(o=>{n||r(o.message||"The WebGPU device was lost.")});try{let ae=function(E,p,w,R){t.queue.writeTexture({texture:E},p,{bytesPerRow:w*4},[w,R])},f=function(E,p){return t.createTexture({size:[E,p],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})},l=function(E,p){return t.createBindGroup({layout:E.getBindGroupLayout(0),entries:[{binding:0,resource:L},{binding:1,resource:p.createView()}]})},y=function(E,p,w,R=w){W?.destroy(),W=f(p,w),ae(W,E,p,R),B=void 0},z=function(E){let p=E.getContext("webgpu");if(!p)throw new Error("The browser could not create a WebGPU canvas.");return p.configure({device:t,format:o,alphaMode:"opaque"}),{ready(){return I},draw(w,R,N,[P,Q,C,k]){let{imageWidth:O,imageHeight:U,commands:J}=w,ge=w.image,xe=t.createCommandEncoder();(!b||b.width!==O||b.height!==U)&&(b?.destroy(),b=f(O,U),F=l(v,b)),ge&&ae(b,ge,O,U);{let Fe=Math.max(1,Math.min(O*2,Math.round(C))),Pe=Math.max(1,Math.min(U*2,Math.round(k))),Ce=_?.width!==Fe||_.height!==Pe;if(Ce&&(_?.destroy(),_=t.createTexture({size:[Fe,Pe],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),K=l(s,_)),ge||Ce){let oe=xe.beginRenderPass({colorAttachments:[{view:_.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});oe.setPipeline(v),oe.setBindGroup(0,F),oe.draw(3),oe.end()}}let ve=E.width/R,ye=E.height/N,S=xe.beginRenderPass({colorAttachments:[{view:p.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[.032,.049,.077,1]}]});S.setViewport(P*ve,Q*ye,C*ve,k*ye,0,1),S.setPipeline(s),S.setBindGroup(0,K),S.draw(3),J?.byteLength&&((!m||m.size<J.byteLength)&&(m?.destroy(),m=t.createBuffer({size:Math.max(J.byteLength,(m?.size??0)*2,16*1024),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),B=void 0),B??=t.createBindGroup({layout:u.getBindGroupLayout(0),entries:[{binding:0,resource:L},{binding:2,resource:W.createView()},{binding:3,resource:{buffer:j}},{binding:4,resource:{buffer:m}}]}),t.queue.writeBuffer(j,0,new Float32Array([R,N,1/ve,1/ye])),t.queue.writeBuffer(m,0,J),S.setViewport(0,0,E.width,E.height,0,1),S.setPipeline(u),S.setBindGroup(0,B),S.draw(4,J.byteLength/64)),S.end(),t.queue.submit([xe.finish()]),I=t.queue.onSubmittedWorkDone()},dispose(){p.unconfigure()}}},o=e.getPreferredCanvasFormat(),a=t.createShaderModule({code:Ye}),c={srcFactor:"one",dstFactor:"one-minus-src-alpha"},[s,u,v]=await Promise.all([t.createRenderPipelineAsync({layout:"auto",vertex:{module:a,entryPoint:"sceneVertex"},fragment:{module:a,entryPoint:"scenePixel",targets:[{format:o}]}}),t.createRenderPipelineAsync({layout:"auto",primitive:{topology:"triangle-strip"},vertex:{module:a,entryPoint:"uiVertex"},fragment:{module:a,entryPoint:"uiPixel",targets:[{format:o,blend:{color:c,alpha:c}}]}}),t.createRenderPipelineAsync({layout:"auto",vertex:{module:a,entryPoint:"sceneVertex"},fragment:{module:a,entryPoint:"reconstructPixel",targets:[{format:"rgba8unorm"}]}})]),L=t.createSampler({minFilter:"linear",magFilter:"linear"}),j=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),b,K,W,B,m,_,F,I;return{attach:z,setAtlas:y,dispose(){n=!0,t.destroy()}}}catch(o){throw n=!0,t.destroy(),o}}var je=`#version 300 es
out vec2 uv;
void main() {
  uv = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`,Ke=`#version 300 es
precision highp float;
uniform sampler2D image;
uniform bool reconstruct;
in vec2 uv;
out vec4 color;
void main() {
  if (!reconstruct) {
    color = vec4(texture(image, vec2(uv.x, 1. - uv.y)).rgb, 1.);
    return;
  }
  vec2 size = vec2(textureSize(image, 0));
  vec2 p = uv * size - .5, f = fract(p), base = floor(p);
  vec2 a = f * (-.5 + f * (1. - .5 * f));
  vec2 b = 1. + f * f * (-2.5 + 1.5 * f);
  vec2 c = f * (.5 + f * (2. - 1.5 * f));
  vec2 d = f * f * (-.5 + .5 * f);
  vec2 middle = b + c;
  vec3 xs = vec3(base.x - .5, base.x + .5 + c.x / middle.x, base.x + 2.5) / size.x;
  vec3 ys = vec3(base.y - .5, base.y + .5 + c.y / middle.y, base.y + 2.5) / size.y;
  vec3 wx = vec3(a.x, middle.x, d.x), wy = vec3(a.y, middle.y, d.y);
  vec3 sum = vec3(0.);
  for (int y = 0; y < 3; ++y)
    for (int x = 0; x < 3; ++x)
      sum += texture(image, vec2(xs[x], ys[y])).rgb * wx[x] * wy[y];
  color = vec4(clamp(sum, 0., 1.), 1.);
}`,Qe=`#version 300 es
layout(location=0) in vec4 rect;
layout(location=1) in vec4 uv;
layout(location=2) in vec4 clip;
layout(location=3) in uvec2 packed;
layout(location=4) in float scale;
uniform vec2 extent;
out vec2 point;
flat out vec4 bounds, mapping, tint;
flat out uint kind;
flat out float textScale;
void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vec2 start = max(rect.xy, clip.xy);
  point = mix(start, max(start, min(rect.zw, clip.zw)), corner);
  gl_Position = vec4(point / extent * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
  bounds = rect;
  mapping = uv;
  uint p = packed.x;
  tint = vec4(uvec4(p, p >> 8u, p >> 16u, p >> 24u) & 255u) / 255.;
  kind = packed.y;
  textScale = scale;
}`,Je=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D atlas;
in vec2 point;
flat in vec4 bounds, mapping, tint;
flat in uint kind;
flat in float textScale;
out vec4 color;
float median(vec3 c) { return max(min(c.r, c.g), min(max(c.r, c.g), c.b)); }
void main() {
  vec2 size = bounds.zw - bounds.xy;
  float coverage = 0.;
  if (kind == 0u) {
    vec2 halfSize = size * .5;
    float radius = min(mapping.x, min(halfSize.x, halfSize.y));
    vec2 delta = abs(point - bounds.xy - halfSize) - halfSize + radius;
    float d = length(max(delta, vec2(0.))) + min(max(delta.x, delta.y), 0.) - radius;
    coverage = clamp(.5 - d, 0., 1.);
  } else {
    vec2 offsets[4] = vec2[4](vec2(-.375, -.125), vec2(-.125, .375),
                              vec2(.125, -.375), vec2(.375, .125));
    for (int i = 0; i < 4; ++i) {
      vec2 st = mix(mapping.xy, mapping.zw, (point + offsets[i] - bounds.xy) / size);
      float d = median(texture(atlas, st).rgb);
      coverage += .25 * clamp((d - .5) * textScale * 2. + .5, 0., 1.);
    }
  }
  color = tint * coverage;
}`;function Oe(r,e,i){let t=r.createProgram();try{for(let[n,o]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,i]]){let a=r.createShader(n);r.shaderSource(a,o),r.compileShader(a);let c=r.getShaderParameter(a,r.COMPILE_STATUS),s=c?"":r.getShaderInfoLog(a);if(c&&r.attachShader(t,a),r.deleteShader(a),!c)throw Error(s||"Could not compile the display shader.")}if(r.linkProgram(t),!r.getProgramParameter(t,r.LINK_STATUS))throw Error(r.getProgramInfoLog(t)||"Could not link the display shaders.");return t}catch(n){throw r.deleteProgram(t),n}}function Ue(r){let e,i,t,n,o,a,c,s,u,v,L,j,b,K,W,B,m;function _(){let f=e.createTexture();return e.bindTexture(e.TEXTURE_2D,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),f}function F(f,l,y=null){e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,f,l,0,e.RGBA,e.UNSIGNED_BYTE,y)}function I(f){f.preventDefault(),r("The WebGL2 device was lost.")}let ae={async ready(){for(;m&&e.clientWaitSync(m,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(f=>requestAnimationFrame(f));m&&e.deleteSync(m),m=null},draw(f,l,y,[z,E,p,w]){let{image:R,imageWidth:N,imageHeight:P,commands:Q}=f,C=Math.max(1,Math.min(N*2,Math.round(p))),k=Math.max(1,Math.min(P*2,Math.round(w))),O=C!==W||k!==B;if(e.useProgram(u),e.disable(e.BLEND),e.bindVertexArray(null),R){let U=new Uint8Array(R);e.bindTexture(e.TEXTURE_2D,n),b!==N||K!==P?(F(N,P,U),b=N,K=P):e.texSubImage2D(e.TEXTURE_2D,0,0,0,N,P,e.RGBA,e.UNSIGNED_BYTE,U)}O&&(e.bindTexture(e.TEXTURE_2D,o),F(C,k),W=C,B=k),(R||O)&&(e.bindFramebuffer(e.FRAMEBUFFER,a),e.viewport(0,0,C,k),e.bindTexture(e.TEXTURE_2D,n),e.uniform1i(L,1),e.drawArrays(e.TRIANGLES,0,3)),e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(.032,.049,.077,1),e.clear(e.COLOR_BUFFER_BIT),e.viewport(Math.round(z),Math.round(y-E-w),Math.round(p),Math.round(w)),e.bindTexture(e.TEXTURE_2D,o),e.uniform1i(L,0),e.drawArrays(e.TRIANGLES,0,3),Q?.byteLength&&(e.useProgram(v),e.bindVertexArray(s),e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Uint8Array(Q),e.STREAM_DRAW),e.bindTexture(e.TEXTURE_2D,t),e.uniform2f(j,l,y),e.viewport(0,0,l,y),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,Q.byteLength/64)),m=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()},dispose(){i.removeEventListener("webglcontextlost",I)}};return{attach(f){if(i=f,e=i.getContext("webgl2",{alpha:!1,antialias:!1}),!e)throw Error("The editor requires WebGPU or WebGL 2.");i.addEventListener("webglcontextlost",I),u=Oe(e,je,Ke),v=Oe(e,Qe,Je),L=e.getUniformLocation(u,"reconstruct"),j=e.getUniformLocation(v,"extent"),t=_(),n=_(),o=_(),a=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),e.bindFramebuffer(e.FRAMEBUFFER,null),c=e.createBuffer(),s=e.createVertexArray(),e.bindVertexArray(s),e.bindBuffer(e.ARRAY_BUFFER,c);for(let l=0;l<5;++l)e.enableVertexAttribArray(l),e.vertexAttribDivisor(l,1);for(let l=0;l<3;++l)e.vertexAttribPointer(l,4,e.FLOAT,!1,64,l*16);return e.vertexAttribIPointer(3,2,e.UNSIGNED_INT,64,48),e.vertexAttribPointer(4,1,e.FLOAT,!1,64,56),e.bindVertexArray(null),ae},setAtlas(f,l,y,z=y){e.bindTexture(e.TEXTURE_2D,t),z===y?F(l,y,new Uint8Array(f)):(F(l,y),e.texSubImage2D(e.TEXTURE_2D,0,0,0,l,z,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(f)))},dispose(){e&&(m&&e.deleteSync(m),m=null,e.deleteTexture(n),e.deleteTexture(o),e.deleteTexture(t),e.deleteFramebuffer(a),e.deleteBuffer(c),e.deleteVertexArray(s),e.deleteProgram(u),e.deleteProgram(v),i.removeEventListener("webglcontextlost",I))}}}var G=document.documentElement,qe=document.querySelector(".editor"),g=document.querySelector("canvas"),Ne=document.querySelector(".controls"),h=Ne.querySelector("input"),Ze=document.querySelector("[data-editor-chrome]"),et=document.querySelector(".safe-area"),tt=document.querySelector("footer > [role=status]"),pe=document.querySelector("#upgrade");var Te=Z,he=new URLSearchParams(location.search),be=he.get("profile")==="1",rt=he.get("backend")??"auto",ie=!0,q,T,re;var V,_e,d,A,D=!1,x=!1;var it=!1;var H=!1,X=!1,$,ce,nt,le,ee,De,Re,Se,fe,de,at=matchMedia("(pointer: coarse)");function M(r){tt.textContent=r}function ze(){return"Export in the full version."}function Le(r,[e,i,t,n]){let o=`${e}px,${i}px,${t}px,${n}px`;r.dataset.bounds!==o&&(r.dataset.bounds=o,r.style.cssText=`left:${e}px;top:${i}px;width:${t}px;height:${n}px`)}var te=new Map;function Ge(r){r.disabled=r.dataset.disabled==="true",D?r.setAttribute("aria-disabled","true"):r.removeAttribute("aria-disabled")}function me(r){D=r;for(let e of te.values())Ge(e)}function we(r){let e=new Set;for(let i of r.controls){let t=te.get(i.id);t||(t=document.createElement("button"),t.type="button",t.addEventListener("click",()=>{We(i.id)}),te.set(i.id,t),Ne.insertBefore(t,h)),t.textContent!==i.label&&(t.textContent=i.label),Le(t,i.box),t.hidden=!1,t.dataset.disabled=String(i.state===2),Ge(t),i.state===1?t.setAttribute("aria-pressed","true"):t.removeAttribute("aria-pressed"),e.add(i.id)}for(let[i,t]of te)t.hidden=!e.has(i);if(r.field){let i=h.hidden;Le(h,r.field),h.hidden=!1,h.setAttribute("aria-invalid",String(r.textError)),i&&(h.value=r.draft,h.focus(),h.select())}else h.hidden=!0,h.value=""}function Me(){let r=Re,e=Math.max(1,Math.round(r.width)),i=Math.max(1,Math.round(r.height)),t=[fe.width-1,fe.height-1,de.width-1,de.height-1],n=Se;t[1]=Math.min(i,Math.max(t[1],n));let o=Math.min(devicePixelRatio,2,4096/Math.max(e,i));return{width:e,height:i,insets:t,scale:o,touch:at.matches}}function Ve(r){return x?Promise.reject(new Error("The editor has closed.")):A?Promise.reject(new Error("The renderer is already drawing.")):new Promise((e,i)=>{A={frame:r,resolve:e,reject:i},q.resume()})}async function Ee(r={},e){let i=!d,t=await(e??Ve({view:Me(),chromeHidden:X,...r}));if(t.profile){for(let[a,c]of[["coordinator",t.profile.coordinator],...t.profile.trace.map((s,u)=>[`trace-${u}`,s])])for(let{name:s,time:u}of c)performance.mark(`snowman:${a}:${s.slice(8)}`,{startTime:u-performance.timeOrigin});i&&performance.mark("snowman:first-reply")}d=t;{if(await re.ready?.(),i){if(t.atlas&&T.setAtlas(t.atlas.buffer,t.atlas.width,t.atlas.height,t.atlas.rows),await new Promise(u=>setTimeout(u,0)),x)return t;we(t)}if((i||r.refine)&&await new Promise(u=>requestAnimationFrame(u)),x)return t;t.atlas&&!i&&T.setAtlas(t.atlas.buffer,t.atlas.width,t.atlas.height,t.atlas.rows);let{pixelWidth:a,pixelHeight:c,rect:s}=t.view;g.width!==a&&(g.width=a),g.height!==c&&(g.height=c),re.draw(t,a,c,s),t.profile&&i&&performance.mark("snowman:first-submit")}let n=ie&&!i&&!r.refine,o=t.field&&h.hidden;return n&&!o&&we(t),i&&await new Promise(a=>requestAnimationFrame(()=>requestAnimationFrame(a))),n&&o&&we(t),t.profile&&i&&performance.mark("snowman:first-present"),G.dataset.state="drawn",G.dataset.scene=Te[t.scene],G.dataset.daylight=String(t.daylight),G.dataset.revision=String(t.revision),G.dataset.previewSamples=String(t.previewSamples),t}async function We(r,e){let i=te.get(r);if(x||D||i?.disabled)return;if(i?.textContent==="Image"||i?.textContent==="Render video"){pe.showModal();return}if(i?.textContent==="Privacy policy"||i?.textContent==="Support"){let n=i.textContent==="Support"?"support":"privacy";window.open(new URL(`./${n}.html`,location.href),"_blank","noopener");return}let t={id:r,...e};if(r===d?.done){if(new TextEncoder().encode(h.value).length>=128){h.setAttribute("aria-invalid","true"),M("That text is too long.");return}t.text=h.value}i?.textContent&&Te.includes(i.textContent)&&M("Drawing scene\u2026"),me(!0);try{$&&await $,(await Ee({action:t})).textError?(M("Use one non-empty line for overlay text. Candle greetings must fit the available letters."),h.focus()):M(ze())}catch(n){M(n.message)}finally{me(!1),ne(),Y()}}function ne(){!H||D||x||!d||$||(H=!1,me(!0),Ee().catch(r=>M(r.message)).finally(()=>{me(!1),ne(),Y()}))}function Ae(){let r=d?.view,{width:e,height:i,scale:t,insets:n}=Me();(!ie||!r||r.width!==e||r.height!==i||r.scale!==t||n.some((o,a)=>o!==r.insets[a]))&&(H=!0,ne())}function Xe(){_e=matchMedia(`(resolution: ${devicePixelRatio}dppx)`),_e.addEventListener("change",$e,{once:!0})}function $e(){Xe(),Ae()}function Ie(){return!x&&!D&&!H&&!document.hidden&&!!d?.moreSamples&&!d.field&&!pe.open}function ot(){let r=()=>!x&&!D&&!H&&!document.hidden&&d?.scene===0&&!d.field&&!pe.open;if(De||le||ee||he.get("scene-cache")==="off"||!r())return;let e=()=>{ee=void 0,r()&&(De=!0,q.worker.postMessage({type:"prewarm-forest"}))};le=setTimeout(()=>{le=void 0,r()&&(globalThis.requestIdleCallback?ee=requestIdleCallback(e):e())},700)}function Y(){ot(),!($||ce||!Ie())&&(ce=setTimeout(()=>{ce=void 0,Ie()&&($=Ee({refine:!0}).catch(r=>{x||console.warn("Preview refinement:",r.message),d&&(d.moreSamples=!1)}).finally(()=>{$=void 0,ne(),Y()}))},450))}h.addEventListener("keydown",r=>{r.isComposing||(r.key==="Enter"||r.key==="Escape")&&(r.preventDefault(),We(r.key==="Enter"?d.done:d.cancel))});{document.addEventListener("visibilitychange",Y),pe.addEventListener("close",Y);let r=document.querySelector("#toggle-controls");r.addEventListener("click",()=>{!d||d.field||D||x||(X=!X,r.textContent=X?"Show controls":"Hide controls",H=!0,ne())})}function Be(){V?.disconnect(),_e?.removeEventListener("change",$e),clearTimeout(ce),clearTimeout(le),ee&&cancelIdleCallback(ee),A?.reject(new Error("The editor has closed.")),A=void 0,q?.destroy(),re?.dispose(),T?.dispose()}function ue(r){x||(x=!0,G.dataset.state="error",M(r),Ne.hidden=!0,Be())}addEventListener("pagehide",({persisted:r})=>{r||(x=!0,Be())});function st(r){return new Promise((e,i)=>{q=new se(g,new URL("./cottage-worker.mjs",import.meta.url),{presenter:{submit(){}},frameInput:()=>A.frame,onStatus(t){if(t.type==="ready")nt=[t.width,t.height],q.resize(t.width,t.height),e();else if(t.type==="frame"){q.stop();let n=A;A=void 0,n.resolve(t)}},onError(t){let n=A;A=void 0,n?n.reject(new Error(t)):d?ue(t):i(new Error(t))}}),q.init({editor:ie,software:r,concurrency:navigator.hardwareConcurrency,profile:be,uncachedScene:he.get("scene-cache")==="off"})})}try{let r=st(!1);r?.catch(()=>{});let e=new Promise(n=>{let[o,a]=et.children;V=new ResizeObserver(c=>{for(let s of c)s.target===qe?Re=s.contentRect:s.target===o?fe=s.contentRect:s.target===a?de=s.contentRect:Se=s.borderBoxSize?.[0]?.blockSize??s.contentRect.height;Re&&fe&&de&&Se!==void 0&&n(),d&&Ae()}),V.observe(qe),V.observe(Ze,{box:"border-box"}),V.observe(o),V.observe(a)}),i=Promise.all([r,e]).then(()=>Ve({view:Me(),chromeHidden:X}));i?.catch(()=>{}),be&&performance.mark("snowman:gpu-start");let t=rt;if(t!=="webgl2")try{T=await ke(ue),re=T.attach(g),t="webgpu"}catch(n){if(t==="webgpu")throw n;T?.dispose();let o=g.cloneNode();g.replaceWith(o),g=o,t="webgl2"}t==="webgl2"&&(T=Ue(ue),re=T.attach(g)),g.addEventListener("click",n=>{X||We(-1,{x:n.offsetX,y:n.offsetY})}),x?Be():(g.dataset.backend=t,be&&performance.mark("snowman:gpu-ready"),ie&&(g.dataset.ui=t),await Ee({},i),M(ze()),Xe(),Ae(),Y())}catch(r){ue(r.message)}
