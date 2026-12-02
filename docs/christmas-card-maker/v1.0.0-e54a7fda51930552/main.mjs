var ie=["Cottage","Riverlight"];var fe=class{constructor(e,i,{onStatus:t=()=>{},onError:a=()=>{},onCompile:o=()=>{},frameInput:n=()=>({}),maxFps:c=0,presenter:s=null,paceRequests:d=!1}={}){this.canvas=e,this.presenter=s,this.paceRequests=d,this.context=s?null:e.getContext("2d",{alpha:!1}),this.onStatus=t,this.onError=a,this.onCompile=o,this.frameInput=n,this.minimumFrameMs=Number.isFinite(c)&&c>0?1e3/c:0,this.lastRequest=-1/0,this.worker=new Worker(i,{type:"module"}),this.width=640,this.height=360,this.generation=0,this.frame=0,this.running=!1,this.busy=!1,this.ready=!1,this.compileId=0,this.origin=performance.now(),this.elapsed=0,this.info={},this.worker.onmessage=({data:v})=>this.receive(v),this.worker.onerror=v=>{this.stop(),this.busy=!1,this.onError(v.message)}}init(e={}){this.worker.postMessage({type:"init",...e})}compile(e){this.worker.postMessage({type:"compile",source:e,id:++this.compileId})}resize(e,i){if(!Number.isInteger(e)||!Number.isInteger(i)||e<1||i<1||e>1920||i>1080)throw new Error("Resolution must fit within 1920 \xD7 1080");this.width=e,this.height=i,this.generation++,this.worker.postMessage({type:"cancel"})}resume(){this.running||(this.origin=performance.now(),this.lastRequest=-1/0,this.running=!0,this.schedule())}stop(){this.running&&(this.elapsed+=(performance.now()-this.origin)/1e3),this.running=!1,this.generation++,this.worker.postMessage({type:"cancel"}),cancelAnimationFrame(this.raf),clearTimeout(this.timer)}schedule(){if(!this.running||!this.ready||this.busy)return;let e=i=>{if(!this.running||this.busy)return;if(this.presenter?.pending>=2||i-this.lastRequest+.1<this.minimumFrameMs){this.schedule();return}this.lastRequest=i;let t=this.elapsed+(performance.now()-this.origin)/1e3;this.busy=!0;let a={...this.frameInput({time:t,frame:this.frame}),type:"frame",width:this.width,height:this.height,generation:this.generation,time:t,frame:this.frame++,buffer:this.buffer};this.buffer=void 0,this.worker.postMessage(a,a.buffer?[a.buffer]:[])};if(this.presenter&&!this.paceRequests){let i=Math.max(this.presenter.pending>=2?4:0,this.minimumFrameMs-(performance.now()-this.lastRequest));this.timer=setTimeout(()=>e(performance.now()),i)}else this.raf=requestAnimationFrame(e)}receive(e){if(e.type==="ready")this.info=e,this.ready=!0,this.onStatus(e),this.schedule();else if(e.type==="compiled")this.onCompile(e);else if(e.type==="error")(e.request==="frame"||e.request==="init")&&(this.busy=!1,this.stop()),this.onError(e.message,e);else if(e.type==="frame"){if(this.busy=!1,this.buffer=e.buffer,!e.cancelled&&e.generation===this.generation){let i=performance.now();if(this.presenter)try{this.presenter.stats&&(this.presenter.stats.renderCpuMs=e.renderMs),this.presenter.submit(e)}catch(t){this.stop(),this.onError(t.message);return}else(this.canvas.width!==e.width||this.canvas.height!==e.height)&&(this.canvas.width=e.width,this.canvas.height=e.height),this.context.putImageData(new ImageData(new Uint8ClampedArray(e.buffer),e.width,e.height),0,0);this.onStatus({...this.info,...e,presentMs:performance.now()-i})}this.schedule()}}destroy(){return this.disposing?this.disposing:(this.stop(),this.buffer=void 0,this.ready=!1,this.disposing=new Promise(e=>{let i=()=>{clearTimeout(t),this.worker.onmessage=null,this.worker.onerror=null,this.worker.terminate(),e()},t=setTimeout(i,3e3);this.worker.onmessage=({data:a})=>{a.type==="disposed"&&i()},this.worker.onerror=i,this.worker.postMessage({type:"dispose"})}),this.disposing)}};var tt=`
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
`;async function De(r){let e=navigator.gpu,i=await e?.requestAdapter();if(!i)throw new Error("A WebGPU adapter is required for the editor.");let t=await i.requestDevice(),a=!1;t.lost.then(o=>{a||r(o.message||"The WebGPU device was lost.")});try{let le=function(x,h,y,R){t.queue.writeTexture({texture:x},h,{bytesPerRow:y*4},[y,R])},m=function(x,h){return t.createTexture({size:[x,h],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})},l=function(x,h){return t.createBindGroup({layout:x.getBindGroupLayout(0),entries:[{binding:0,resource:V},{binding:1,resource:h.createView()}]})},w=function(x,h,y,R=y){F?.destroy(),F=m(h,y),le(F,x,h,R),O=void 0},$=function(x){let h=x.getContext("webgpu");if(!h)throw new Error("The browser could not create a WebGPU canvas.");return h.configure({device:t,format:o,alphaMode:"opaque"}),{ready(){return X},draw(y,R,W,[U,te,k,q]){let{imageWidth:L,imageHeight:D,commands:re}=y,ye=y.image,be=t.createCommandEncoder();(!b||b.width!==L||b.height!==D)&&(b?.destroy(),b=m(L,D),C=l(v,b)),ye&&le(b,ye,L,D);{let ke=Math.max(1,Math.min(L*2,Math.round(k))),qe=Math.max(1,Math.min(D*2,Math.round(q))),Le=_?.width!==ke||_.height!==qe;if(Le&&(_?.destroy(),_=t.createTexture({size:[ke,qe],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),ee=l(s,_)),ye||Le){let ue=be.beginRenderPass({colorAttachments:[{view:_.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});ue.setPipeline(v),ue.setBindGroup(0,C),ue.draw(3),ue.end()}}let _e=x.width/R,Re=x.height/W,S=be.beginRenderPass({colorAttachments:[{view:h.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[.032,.049,.077,1]}]});S.setViewport(U*_e,te*Re,k*_e,q*Re,0,1),S.setPipeline(s),S.setBindGroup(0,ee),S.draw(3),re?.byteLength&&((!p||p.size<re.byteLength)&&(p?.destroy(),p=t.createBuffer({size:Math.max(re.byteLength,(p?.size??0)*2,16*1024),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),O=void 0),O??=t.createBindGroup({layout:d.getBindGroupLayout(0),entries:[{binding:0,resource:V},{binding:2,resource:F.createView()},{binding:3,resource:{buffer:Z}},{binding:4,resource:{buffer:p}}]}),t.queue.writeBuffer(Z,0,new Float32Array([R,W,1/_e,1/Re])),t.queue.writeBuffer(p,0,re),S.setViewport(0,0,x.width,x.height,0,1),S.setPipeline(d),S.setBindGroup(0,O),S.draw(4,re.byteLength/64)),S.end(),t.queue.submit([be.finish()]),X=t.queue.onSubmittedWorkDone()},dispose(){h.unconfigure()}}},o=e.getPreferredCanvasFormat(),n=t.createShaderModule({code:tt}),c={srcFactor:"one",dstFactor:"one-minus-src-alpha"},[s,d,v]=await Promise.all([t.createRenderPipelineAsync({layout:"auto",vertex:{module:n,entryPoint:"sceneVertex"},fragment:{module:n,entryPoint:"scenePixel",targets:[{format:o}]}}),t.createRenderPipelineAsync({layout:"auto",primitive:{topology:"triangle-strip"},vertex:{module:n,entryPoint:"uiVertex"},fragment:{module:n,entryPoint:"uiPixel",targets:[{format:o,blend:{color:c,alpha:c}}]}}),t.createRenderPipelineAsync({layout:"auto",vertex:{module:n,entryPoint:"sceneVertex"},fragment:{module:n,entryPoint:"reconstructPixel",targets:[{format:"rgba8unorm"}]}})]),V=t.createSampler({minFilter:"linear",magFilter:"linear"}),Z=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),b,ee,F,O,p,_,C,X;return{attach:$,setAtlas:w,dispose(){a=!0,t.destroy()}}}catch(o){throw a=!0,t.destroy(),o}}var rt=`#version 300 es
out vec2 uv;
void main() {
  uv = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`,it=`#version 300 es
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
}`,nt=`#version 300 es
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
}`,at=`#version 300 es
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
}`;function Ie(r,e,i){let t=r.createProgram();try{for(let[a,o]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,i]]){let n=r.createShader(a);r.shaderSource(n,o),r.compileShader(n);let c=r.getShaderParameter(n,r.COMPILE_STATUS),s=c?"":r.getShaderInfoLog(n);if(c&&r.attachShader(t,n),r.deleteShader(n),!c)throw Error(s||"Could not compile the display shader.")}if(r.linkProgram(t),!r.getProgramParameter(t,r.LINK_STATUS))throw Error(r.getProgramInfoLog(t)||"Could not link the display shaders.");return t}catch(a){throw r.deleteProgram(t),a}}function ze(r){let e,i,t,a,o,n,c,s,d,v,V,Z,b,ee,F,O,p;function _(){let m=e.createTexture();return e.bindTexture(e.TEXTURE_2D,m),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),m}function C(m,l,w=null){e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,m,l,0,e.RGBA,e.UNSIGNED_BYTE,w)}function X(m){m.preventDefault(),r("The WebGL2 device was lost.")}let le={async ready(){for(;p&&e.clientWaitSync(p,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(m=>requestAnimationFrame(m));p&&e.deleteSync(p),p=null},draw(m,l,w,[$,x,h,y]){let{image:R,imageWidth:W,imageHeight:U,commands:te}=m,k=Math.max(1,Math.min(W*2,Math.round(h))),q=Math.max(1,Math.min(U*2,Math.round(y))),L=k!==F||q!==O;if(e.useProgram(d),e.disable(e.BLEND),e.bindVertexArray(null),R){let D=new Uint8Array(R);e.bindTexture(e.TEXTURE_2D,a),b!==W||ee!==U?(C(W,U,D),b=W,ee=U):e.texSubImage2D(e.TEXTURE_2D,0,0,0,W,U,e.RGBA,e.UNSIGNED_BYTE,D)}L&&(e.bindTexture(e.TEXTURE_2D,o),C(k,q),F=k,O=q),(R||L)&&(e.bindFramebuffer(e.FRAMEBUFFER,n),e.viewport(0,0,k,q),e.bindTexture(e.TEXTURE_2D,a),e.uniform1i(V,1),e.drawArrays(e.TRIANGLES,0,3)),e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(.032,.049,.077,1),e.clear(e.COLOR_BUFFER_BIT),e.viewport(Math.round($),Math.round(w-x-y),Math.round(h),Math.round(y)),e.bindTexture(e.TEXTURE_2D,o),e.uniform1i(V,0),e.drawArrays(e.TRIANGLES,0,3),te?.byteLength&&(e.useProgram(v),e.bindVertexArray(s),e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Uint8Array(te),e.STREAM_DRAW),e.bindTexture(e.TEXTURE_2D,t),e.uniform2f(Z,l,w),e.viewport(0,0,l,w),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,te.byteLength/64)),p=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()},dispose(){i.removeEventListener("webglcontextlost",X)}};return{attach(m){if(i=m,e=i.getContext("webgl2",{alpha:!1,antialias:!1}),!e)throw Error("The editor requires WebGPU or WebGL 2.");i.addEventListener("webglcontextlost",X),d=Ie(e,rt,it),v=Ie(e,nt,at),V=e.getUniformLocation(d,"reconstruct"),Z=e.getUniformLocation(v,"extent"),t=_(),a=_(),o=_(),n=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0),e.bindFramebuffer(e.FRAMEBUFFER,null),c=e.createBuffer(),s=e.createVertexArray(),e.bindVertexArray(s),e.bindBuffer(e.ARRAY_BUFFER,c);for(let l=0;l<5;++l)e.enableVertexAttribArray(l),e.vertexAttribDivisor(l,1);for(let l=0;l<3;++l)e.vertexAttribPointer(l,4,e.FLOAT,!1,64,l*16);return e.vertexAttribIPointer(3,2,e.UNSIGNED_INT,64,48),e.vertexAttribPointer(4,1,e.FLOAT,!1,64,56),e.bindVertexArray(null),le},setAtlas(m,l,w,$=w){e.bindTexture(e.TEXTURE_2D,t),$===w?C(l,w,new Uint8Array(m)):(C(l,w),e.texSubImage2D(e.TEXTURE_2D,0,0,0,l,$,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(m)))},dispose(){e&&(p&&e.deleteSync(p),p=null,e.deleteTexture(a),e.deleteTexture(o),e.deleteTexture(t),e.deleteFramebuffer(n),e.deleteBuffer(c),e.deleteVertexArray(s),e.deleteProgram(d),e.deleteProgram(v),i.removeEventListener("webglcontextlost",X))}}}var Y=document.documentElement,Ge=document.querySelector(".editor"),u=document.querySelector("canvas"),Pe=document.querySelector(".controls"),E=Pe.querySelector("input"),ot=document.querySelector("[data-editor-chrome]"),st=document.querySelector(".safe-area"),ct=document.querySelector("footer > [role=status]"),ve=document.querySelector("#upgrade");var Be=ie,we=new URLSearchParams(location.search),Ne=we.get("profile")==="1",lt=we.get("backend")??"auto",se=!0,I,N,oe;var j,Ae,f,A,T=!1,g=!1,ut;var ft=!1;var K=!1,Q=!1,B,me,dt,pe,ne,Ve,Me,Te,Ee,ge,P=[],z,H,mt=0,He=1,pt=2,Ye=3,ht=matchMedia("(pointer: coarse)");function M(r){ct.textContent=r}function je(){return"Export in the full version."}function Xe(r,[e,i,t,a]){let o=`${e}px,${i}px,${t}px,${a}px`;r.dataset.bounds!==o&&(r.dataset.bounds=o,r.style.cssText=`left:${e}px;top:${i}px;width:${t}px;height:${a}px`)}var ae=new Map;function Qe(r){r.disabled=r.dataset.disabled==="true",T?r.setAttribute("aria-disabled","true"):r.removeAttribute("aria-disabled")}function xe(r){T=r;for(let e of ae.values())Qe(e)}function Se(r){let e=new Set;for(let i of r.controls){let t=ae.get(i.id);t||(t=document.createElement("button"),t.type="button",t.addEventListener("click",()=>{Oe(i.id)}),ae.set(i.id,t),Pe.insertBefore(t,E)),t.textContent!==i.label&&(t.textContent=i.label),Xe(t,i.box),t.hidden=!1,t.dataset.disabled=String(i.state===2),Qe(t),i.state===1?t.setAttribute("aria-pressed","true"):t.removeAttribute("aria-pressed"),e.add(i.id)}for(let[i,t]of ae)t.hidden=!e.has(i);if(r.field){let i=E.hidden;Xe(E,r.field),E.hidden=!1,E.setAttribute("aria-invalid",String(r.textError)),i&&(E.value=r.draft,E.focus(),E.select())}else E.hidden=!0,E.value=""}function Fe(){let r=Me,e=Math.max(1,Math.round(r.width)),i=Math.max(1,Math.round(r.height)),t=[Ee.width-1,Ee.height-1,ge.width-1,ge.height-1],a=Te;t[1]=Math.min(i,Math.max(t[1],a));let o=Math.min(devicePixelRatio,2,4096/Math.max(e,i));return{width:e,height:i,insets:t,scale:o,touch:ht.matches}}function Ke(r){return g?Promise.reject(new Error("The editor has closed.")):A?Promise.reject(new Error("The renderer is already drawing.")):new Promise((e,i)=>{A={frame:r,resolve:e,reject:i},I.resume()})}async function ce(r={},e){let i=!f,t=await(e??Ke({view:Fe(),chromeHidden:Q,...r}));if(t.profile){for(let[n,c]of[["coordinator",t.profile.coordinator],...t.profile.trace.map((s,d)=>[`trace-${d}`,s])])for(let{name:s,time:d}of c)performance.mark(`snowman:${n}:${s.slice(8)}`,{startTime:d-performance.timeOrigin});i&&performance.mark("snowman:first-reply")}f=t;{if(await oe.ready?.(),i){if(t.atlas&&N.setAtlas(t.atlas.buffer,t.atlas.width,t.atlas.height,t.atlas.rows),await new Promise(d=>setTimeout(d,0)),g)return t;Se(t)}if((i||r.refine)&&await new Promise(d=>requestAnimationFrame(d)),g)return t;t.atlas&&!i&&N.setAtlas(t.atlas.buffer,t.atlas.width,t.atlas.height,t.atlas.rows);let{pixelWidth:n,pixelHeight:c,rect:s}=t.view;u.width!==n&&(u.width=n),u.height!==c&&(u.height=c),oe.draw(t,n,c,s),t.profile&&i&&performance.mark("snowman:first-submit")}let a=se&&!i&&!r.refine,o=t.field&&E.hidden;return a&&!o&&Se(t),i&&await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),a&&o&&Se(t),t.profile&&i&&performance.mark("snowman:first-present"),Y.dataset.state="drawn",Y.dataset.scene=Be[t.scene],Y.dataset.daylight=String(t.daylight),Y.dataset.revision=String(t.revision),Y.dataset.previewSamples=String(t.previewSamples),t}async function Oe(r,e){let i=ae.get(r);if(g||T||i?.disabled)return;if(i?.textContent==="Image"||i?.textContent==="Render video"){ve.showModal();return}if(i?.textContent==="Privacy policy"||i?.textContent==="Support"){let a=i.textContent==="Support"?"support":"privacy";window.open(new URL(`./${a}.html`,location.href),"_blank","noopener");return}let t={id:r,...e};if(r===f?.done){if(new TextEncoder().encode(E.value).length>=128){E.setAttribute("aria-invalid","true"),M("That text is too long.");return}t.text=E.value}i?.textContent&&Be.includes(i.textContent)&&M("Drawing scene\u2026"),xe(!0);try{z&&await z,B&&await B,(await ce({action:t})).textError?(M("Use one non-empty line for overlay text. Candle greetings must fit the available letters."),E.focus()):M(je())}catch(a){M(a.message)}finally{xe(!1),J(),G(),Ce()}}function de(r,e,i=0){if(g||!f||f.field||ut)return;let t=u.getBoundingClientRect(),a={pointer:r,x:e.clientX-t.left,y:e.clientY-t.top,wheel:i},o=P.at(-1);o?.pointer===r&&r===He?P[P.length-1]=a:o?.pointer===r&&r===Ye?o.wheel+=i:P.push(a),Ce()}function Ce(){z||T||g||!P.length||(z=(async()=>{for(;P.length&&!g&&!T;){if(B){await B;continue}await ce({action:P.shift()})}})().catch(r=>M(r.message)).finally(()=>{z=void 0,J(),G(),Ce()}))}function J(){!K||T||z||g||!f||B||(K=!1,xe(!0),ce().catch(r=>M(r.message)).finally(()=>{xe(!1),J(),G()}))}function We(){let r=f?.view,{width:e,height:i,scale:t,insets:a}=Fe();(!se||!r||r.width!==e||r.height!==i||r.scale!==t||a.some((o,n)=>o!==r.insets[n]))&&(K=!0,J())}function Je(){Ae=matchMedia(`(resolution: ${devicePixelRatio}dppx)`),Ae.addEventListener("change",Ze,{once:!0})}function Ze(){Je(),We()}function $e(){return!g&&!T&&!z&&!P.length&&!K&&!document.hidden&&!!f?.moreSamples&&!f.field&&!ve.open}function Et(){let r=()=>!g&&!T&&!K&&!document.hidden&&f?.scene===0&&!f.field&&!ve.open;if(Ve||pe||ne||we.get("scene-cache")==="off"||!r())return;let e=()=>{ne=void 0,r()&&(Ve=!0,I.worker.postMessage({type:"prewarm-forest"}))};pe=setTimeout(()=>{pe=void 0,r()&&(globalThis.requestIdleCallback?ne=requestIdleCallback(e):e())},700)}function G(){Et(),!(B||me||!$e())&&(me=setTimeout(()=>{me=void 0,$e()&&(B=ce({refine:!0}).catch(r=>{g||console.warn("Preview refinement:",r.message),f&&(f.moreSamples=!1)}).finally(()=>{B=void 0,J(),G()}))},450))}E.addEventListener("keydown",r=>{r.isComposing||(r.key==="Enter"||r.key==="Escape")&&(r.preventDefault(),Oe(r.key==="Enter"?f.done:f.cancel))});{document.addEventListener("visibilitychange",G),ve.addEventListener("close",G);let r=document.querySelector("#toggle-controls");r.addEventListener("click",()=>{!f||f.field||T||g||(Q=!Q,r.textContent=Q?"Show controls":"Hide controls",K=!0,J())})}function Ue(){j?.disconnect(),Ae?.removeEventListener("change",Ze),clearTimeout(me),clearTimeout(pe),ne&&cancelIdleCallback(ne),A?.reject(new Error("The editor has closed.")),A=void 0,I?.destroy(),oe?.dispose(),N?.dispose()}function he(r){g||(g=!0,Y.dataset.state="error",M(r),Pe.hidden=!0,Ue())}addEventListener("pagehide",({persisted:r})=>{r||(g=!0,Ue())});function gt(r){return new Promise((e,i)=>{I=new fe(u,new URL("./cottage-worker.mjs",import.meta.url),{presenter:{submit(){}},frameInput:()=>A.frame,onStatus(t){if(t.type==="ready")dt=[t.width,t.height],I.resize(t.width,t.height),e();else if(t.type==="frame"){I.stop();let a=A;A=void 0,a.resolve(t)}},onError(t){let a=A;A=void 0,a?a.reject(new Error(t)):f?he(t):i(new Error(t))}}),I.init({editor:se,software:r,concurrency:navigator.hardwareConcurrency,profile:Ne,uncachedScene:we.get("scene-cache")==="off"})})}try{let r=gt(!1);r?.catch(()=>{});let e=new Promise(a=>{let[o,n]=st.children;j=new ResizeObserver(c=>{for(let s of c)s.target===Ge?Me=s.contentRect:s.target===o?Ee=s.contentRect:s.target===n?ge=s.contentRect:Te=s.borderBoxSize?.[0]?.blockSize??s.contentRect.height;Me&&Ee&&ge&&Te!==void 0&&a(),f&&We()}),j.observe(Ge),j.observe(ot,{box:"border-box"}),j.observe(o),j.observe(n)}),i=Promise.all([r,e]).then(()=>Ke({view:Fe(),chromeHidden:Q}));i?.catch(()=>{}),Ne&&performance.mark("snowman:gpu-start");let t=lt;{let a=()=>{let n=u.cloneNode();u.replaceWith(n),u=n};if(t==="canvas2d"&&(t="auto"),t!=="webgl2"&&t!=="canvas2d")try{N=await De(he),oe=N.attach(u),t="webgpu"}catch(n){if(t==="webgpu")throw n;N?.dispose(),a(),t="webgl2"}if(t==="webgl2")try{N=ze(he),oe=N.attach(u)}catch(n){throw n}u.addEventListener("click",n=>{Q||Oe(-1,{x:n.offsetX,y:n.offsetY})}),u.addEventListener("pointerdown",n=>{H!==void 0||n.button!==0||(H=n.pointerId,u.setPointerCapture(H),de(mt,n))}),u.addEventListener("pointermove",n=>{n.pointerId===H&&de(He,n)});let o=n=>{n.pointerId===H&&(H=void 0,de(pt,n))};u.addEventListener("pointerup",o),u.addEventListener("pointercancel",o),u.addEventListener("wheel",n=>{n.preventDefault();let c=n.deltaMode===WheelEvent.DOM_DELTA_PIXEL?n.deltaY/100:n.deltaMode===WheelEvent.DOM_DELTA_LINE?n.deltaY/3:n.deltaY;de(Ye,n,Math.max(-3,Math.min(3,c)))},{passive:!1})}g?Ue():(u.dataset.backend=t,Ne&&performance.mark("snowman:gpu-ready"),se&&(u.dataset.ui=t),await ce({},i),M(je()),Je(),We(),G())}catch(r){he(r.message)}
