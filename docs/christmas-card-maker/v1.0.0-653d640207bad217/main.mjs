var ue=["Cottage","Riverlight"];var Le=["winter-gumdrop","candy-apple","letterpress","classic"];var Ne=class{constructor(e,i,{onStatus:t=()=>{},onError:o=()=>{},onCompile:a=()=>{},frameInput:n=()=>({}),maxFps:l=0,presenter:s=null,paceRequests:S=!1}={}){this.canvas=e,this.presenter=s,this.paceRequests=S,this.context=s?null:e.getContext("2d",{alpha:!1}),this.onStatus=t,this.onError=o,this.onCompile=a,this.frameInput=n,this.minimumFrameMs=Number.isFinite(l)&&l>0?1e3/l:0,this.lastRequest=-1/0,this.worker=new Worker(i,{type:"module"}),this.width=640,this.height=360,this.generation=0,this.frame=0,this.running=!1,this.busy=!1,this.ready=!1,this.compileId=0,this.origin=performance.now(),this.elapsed=0,this.info={},this.worker.onmessage=({data:b})=>this.receive(b),this.worker.onerror=b=>{this.stop(),this.busy=!1,this.onError(b.message)}}init(e={}){this.worker.postMessage({type:"init",...e})}compile(e){this.worker.postMessage({type:"compile",source:e,id:++this.compileId})}resize(e,i){if(!Number.isInteger(e)||!Number.isInteger(i)||e<1||i<1||e>1920||i>1080)throw new Error("Resolution must fit within 1920 \xD7 1080");this.width=e,this.height=i,this.generation++,this.worker.postMessage({type:"cancel"})}resume(){this.running||(this.origin=performance.now(),this.lastRequest=-1/0,this.running=!0,this.schedule())}stop(){this.running&&(this.elapsed+=(performance.now()-this.origin)/1e3),this.running=!1,this.generation++,this.worker.postMessage({type:"cancel"}),cancelAnimationFrame(this.raf),clearTimeout(this.timer)}schedule(){if(!this.running||!this.ready||this.busy)return;let e=i=>{if(!this.running||this.busy)return;if(this.presenter?.pending>=2||i-this.lastRequest+.1<this.minimumFrameMs){this.schedule();return}this.lastRequest=i;let t=this.elapsed+(performance.now()-this.origin)/1e3;this.busy=!0;let o={...this.frameInput({time:t,frame:this.frame}),type:"frame",width:this.width,height:this.height,generation:this.generation,time:t,frame:this.frame++,buffer:this.buffer};this.buffer=void 0,this.worker.postMessage(o,o.buffer?[o.buffer]:[])};if(this.presenter&&!this.paceRequests){let i=Math.max(this.presenter.pending>=2?4:0,this.minimumFrameMs-(performance.now()-this.lastRequest));this.timer=setTimeout(()=>e(performance.now()),i)}else this.raf=requestAnimationFrame(e)}receive(e){if(e.type==="ready")this.info=e,this.ready=!0,this.onStatus(e),this.schedule();else if(e.type==="compiled")this.onCompile(e);else if(e.type==="error")(e.request==="frame"||e.request==="init")&&(this.busy=!1,this.stop()),this.onError(e.message,e);else if(e.type==="frame"){if(this.busy=!1,this.buffer=e.buffer,!e.cancelled&&e.generation===this.generation){let i=performance.now();if(this.presenter)try{this.presenter.stats&&(this.presenter.stats.renderCpuMs=e.renderMs),this.presenter.submit(e)}catch(t){this.stop(),this.onError(t.message);return}else(this.canvas.width!==e.width||this.canvas.height!==e.height)&&(this.canvas.width=e.width,this.canvas.height=e.height),this.context.putImageData(new ImageData(new Uint8ClampedArray(e.buffer),e.width,e.height),0,0);this.onStatus({...this.info,...e,presentMs:performance.now()-i})}this.schedule()}}destroy(){return this.disposing?this.disposing:(this.stop(),this.buffer=void 0,this.ready=!1,this.disposing=new Promise(e=>{let i=()=>{clearTimeout(t),this.worker.onmessage=null,this.worker.onerror=null,this.worker.terminate(),e()},t=setTimeout(i,3e3);this.worker.onmessage=({data:o})=>{o.type==="disposed"&&i()},this.worker.onerror=i,this.worker.postMessage({type:"dispose"})}),this.disposing)}};var _t=`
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
  sdfBias: f32,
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
  if (q.kind == 2u) {
    let uv = mix(q.uv.xy, q.uv.zw, (v.point - q.rect.xy) / size);
    return textureSampleLevel(atlas, linear, uv, 0.) * unpack4x8unorm(q.color);
  }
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
      coverage += .25 * clamp((distance - .5 + q.sdfBias) * q.scale * 2. / extent.pixel.y + .5, 0., 1.);
    }
  }
  return unpack4x8unorm(q.color) * coverage;
}
`;async function it(r){let e=navigator.gpu,i=await e?.requestAdapter();if(!i)throw new Error("A WebGPU adapter is required for the editor.");let t=await i.requestDevice(),o=!1;t.lost.then(a=>{o||r(a.message||"The WebGPU device was lost.")});try{let U=function(d,f,m,W){t.queue.writeTexture({texture:d},f,{bytesPerRow:m*4},[m,W])},Y=function(d,f){return t.createTexture({size:[d,f],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})},j=function(d,f){return t.createBindGroup({layout:d.getBindGroupLayout(0),entries:[{binding:0,resource:_},{binding:1,resource:f.createView()}]})},c=function(d,f,m,W=m){let g=R?.width!==f||R.height!==m;return g&&(R?.destroy(),R=t.createTexture({size:[f,m],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),M=void 0),U(R,d,f,W),g||W===m},u=function(d){let f=d.getContext("webgpu");if(!f)throw new Error("The browser could not create a WebGPU canvas.");f.configure({device:t,format:a,alphaMode:"opaque"});let m,W,g,B,k;return{ready(){return k},draw(K,I,Q,[J,Z,P,T]){let{imageWidth:p,imageHeight:v,commands:re}=K,xe=K.image,ae=t.createCommandEncoder();(!m||m.width!==p||m.height!==v)&&(m?.destroy(),m=Y(p,v),W=j(b,m)),xe&&U(m,xe,p,v);let se=Math.max(1,Math.min(p*2,Math.round(P))),ce=Math.max(1,Math.min(v*2,Math.round(T))),ee=g?.width!==se||g.height!==ce;if(ee&&(g?.destroy(),g=t.createTexture({size:[se,ce],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),B=j(s,g)),xe||ee){let z=ae.beginRenderPass({colorAttachments:[{view:g.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});z.setPipeline(b),z.setBindGroup(0,W),z.draw(3),z.end()}let L=d.width/I,ie=d.height/Q,N=ae.beginRenderPass({colorAttachments:[{view:f.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[.032,.049,.077,1]}]});N.setViewport(J*L,Z*ie,P*L,T*ie,0,1),N.setPipeline(s),N.setBindGroup(0,B),N.draw(3),re?.byteLength&&((!h||h.size<re.byteLength)&&(h?.destroy(),h=t.createBuffer({size:Math.max(re.byteLength,(h?.size??0)*2,16*1024),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),M=void 0),M??=t.createBindGroup({layout:S.getBindGroupLayout(0),entries:[{binding:0,resource:_},{binding:2,resource:R.createView()},{binding:3,resource:{buffer:H}},{binding:4,resource:{buffer:h}}]}),t.queue.writeBuffer(H,0,new Float32Array([I,Q,1/L,1/ie])),t.queue.writeBuffer(h,0,re),N.setViewport(0,0,d.width,d.height,0,1),N.setPipeline(S),N.setBindGroup(0,M),N.draw(4,re.byteLength/64)),N.end(),t.queue.submit([ae.finish()]),k=t.queue.onSubmittedWorkDone()},dispose(){f.unconfigure(),m?.destroy(),g?.destroy(),m=g=void 0}}},E=function(d,f){t.queue.copyExternalImageToTexture({source:d},{texture:R,origin:[0,f]},[d.width,d.height])},a=e.getPreferredCanvasFormat(),n=t.createShaderModule({code:_t}),l={srcFactor:"one",dstFactor:"one-minus-src-alpha"},[s,S,b]=await Promise.all([t.createRenderPipelineAsync({layout:"auto",vertex:{module:n,entryPoint:"sceneVertex"},fragment:{module:n,entryPoint:"scenePixel",targets:[{format:a}]}}),t.createRenderPipelineAsync({layout:"auto",primitive:{topology:"triangle-strip"},vertex:{module:n,entryPoint:"uiVertex"},fragment:{module:n,entryPoint:"uiPixel",targets:[{format:a,blend:{color:l,alpha:l}}]}}),t.createRenderPipelineAsync({layout:"auto",vertex:{module:n,entryPoint:"sceneVertex"},fragment:{module:n,entryPoint:"reconstructPixel",targets:[{format:"rgba8unorm"}]}})]),_=t.createSampler({minFilter:"linear",magFilter:"linear"}),H=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),R,M,h;return{attach:u,setAtlas:c,setArt:E,dispose(){o=!0,t.destroy()}}}catch(a){throw o=!0,t.destroy(),a}}var Rt=`#version 300 es
out vec2 uv;
void main() {
  uv = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`,Tt=`#version 300 es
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
}`,St=`#version 300 es
layout(location=0) in vec4 rect;
layout(location=1) in vec4 uv;
layout(location=2) in vec4 clip;
layout(location=3) in uvec2 packed;
layout(location=4) in vec2 scale;
uniform vec2 extent;
out vec2 point;
flat out vec4 bounds, mapping, tint;
flat out uint kind;
flat out vec2 textScale;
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
}`,At=`#version 300 es
precision highp float;
precision highp int;
uniform sampler2D atlas;
in vec2 point;
flat in vec4 bounds, mapping, tint;
flat in uint kind;
flat in vec2 textScale;
out vec4 color;
float median(vec3 c) { return max(min(c.r, c.g), min(max(c.r, c.g), c.b)); }
void main() {
  vec2 size = bounds.zw - bounds.xy;
  float coverage = 0.;
  if (kind == 2u) {
    vec2 uv = mix(mapping.xy, mapping.zw, (point - bounds.xy) / size);
    color = texture(atlas, uv) * tint;
    return;
  }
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
      coverage += .25 * clamp((d - .5 + textScale.y) * textScale.x * 2. + .5, 0., 1.);
    }
  }
  color = tint * coverage;
}`;function nt(r,e,i){let t=r.createProgram();try{for(let[o,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,i]]){let n=r.createShader(o);r.shaderSource(n,a),r.compileShader(n);let l=r.getShaderParameter(n,r.COMPILE_STATUS),s=l?"":r.getShaderInfoLog(n);if(l&&r.attachShader(t,n),r.deleteShader(n),!l)throw Error(s||"Could not compile the display shader.")}if(r.linkProgram(t),!r.getProgramParameter(t,r.LINK_STATUS))throw Error(r.getProgramInfoLog(t)||"Could not link the display shaders.");return t}catch(o){throw r.deleteProgram(t),o}}function ot(r){let e,i,t,o,a,n,l,s,S,b=0,_=0,H=new Set;function R(){let c=e.createTexture();return e.bindTexture(e.TEXTURE_2D,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),c}function M(c,u,E=null){e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,c,u,0,e.RGBA,e.UNSIGNED_BYTE,E)}function h(c){let u=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,u),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,c,0),e.bindFramebuffer(e.FRAMEBUFFER,null),u}function U(c){c.preventDefault(),r("The WebGL2 device was lost.")}function Y(c){if(i=c,e=i.getContext("webgl2",{alpha:!1,antialias:!1}),!e)throw Error("The editor requires WebGPU or WebGL 2.");i.addEventListener("webglcontextlost",U),n=nt(e,Rt,Tt),l=nt(e,St,At),s=e.getUniformLocation(n,"reconstruct"),S=e.getUniformLocation(l,"extent"),t=R(),b=_=0,o=e.createBuffer(),a=e.createVertexArray(),e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,o);for(let u=0;u<5;++u)e.enableVertexAttribArray(u),e.vertexAttribDivisor(u,1);for(let u=0;u<3;++u)e.vertexAttribPointer(u,4,e.FLOAT,!1,64,u*16);e.vertexAttribIPointer(3,2,e.UNSIGNED_INT,64,48),e.vertexAttribPointer(4,2,e.FLOAT,!1,64,56),e.bindVertexArray(null)}function j(c){let u=c!==i,E={scene:R(),reconstruction:R()};E.reconstructionBuffer=h(E.reconstruction);let d,f,m,W,g,B,k,K,I,Q,J;if(u&&(J=c.getContext("2d"),!J))throw Error("Could not draw to the export canvas.");function Z(T){T&&e.deleteSync(T)}let P={async ready(){for(;g&&e.clientWaitSync(g,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(T=>requestAnimationFrame(T));Z(g),g=null},draw(T,p,v,[re,xe,ae,se]){let{image:ce,imageWidth:ee,imageHeight:L,commands:ie}=T,N=Math.max(1,Math.min(ee*2,Math.round(ae))),z=Math.max(1,Math.min(L*2,Math.round(se))),rt=N!==m||z!==W;if(e.useProgram(n),e.disable(e.BLEND),e.bindVertexArray(null),ce){let ve=new Uint8Array(ce);e.bindTexture(e.TEXTURE_2D,E.scene),d!==ee||f!==L?(M(ee,L,ve),d=ee,f=L):e.texSubImage2D(e.TEXTURE_2D,0,0,0,ee,L,e.RGBA,e.UNSIGNED_BYTE,ve)}if(rt&&(e.bindTexture(e.TEXTURE_2D,E.reconstruction),M(N,z),m=N,W=z),(ce||rt)&&(e.bindFramebuffer(e.FRAMEBUFFER,E.reconstructionBuffer),e.viewport(0,0,N,z),e.bindTexture(e.TEXTURE_2D,E.scene),e.uniform1i(s,1),e.drawArrays(e.TRIANGLES,0,3)),u&&(K!==p||I!==v)&&(B&&(e.deleteFramebuffer(k),e.deleteTexture(B)),B=R(),M(p,v),k=h(B),K=p,I=v,Q=new Uint8ClampedArray(p*v*4)),e.bindFramebuffer(e.FRAMEBUFFER,u?k:null),e.clearColor(.032,.049,.077,1),e.clear(e.COLOR_BUFFER_BIT),e.viewport(Math.round(re),Math.round(v-xe-se),Math.round(ae),Math.round(se)),e.bindTexture(e.TEXTURE_2D,E.reconstruction),e.uniform1i(s,0),e.drawArrays(e.TRIANGLES,0,3),ie?.byteLength&&(e.useProgram(l),e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,new Uint8Array(ie),e.STREAM_DRAW),e.bindTexture(e.TEXTURE_2D,t),e.uniform2f(S,p,v),e.viewport(0,0,p,v),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,ie.byteLength/64),e.bindVertexArray(null)),u){let ve=new Uint8Array(p*v*4);e.readPixels(0,0,p,v,e.RGBA,e.UNSIGNED_BYTE,ve),e.bindFramebuffer(e.FRAMEBUFFER,null);let Ie=p*4;for(let ye=0;ye<v;++ye)Q.set(ve.subarray((v-1-ye)*Ie,(v-ye)*Ie),ye*Ie);c.width!==p&&(c.width=p),c.height!==v&&(c.height=v),J.putImageData(new ImageData(Q,p,v),0,0);return}Z(g),g=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()},dispose(){H.delete(P)&&(Z(g),g=null,e.deleteFramebuffer(E.reconstructionBuffer),e.deleteTexture(E.scene),e.deleteTexture(E.reconstruction),B&&(e.deleteFramebuffer(k),e.deleteTexture(B)),u||i.removeEventListener("webglcontextlost",U))}};return H.add(P),P}return{attach(c){return e||Y(c),j(c)},setArt(c,u){e.bindTexture(e.TEXTURE_2D,t),e.texSubImage2D(e.TEXTURE_2D,0,0,u,e.RGBA,e.UNSIGNED_BYTE,c)},setAtlas(c,u,E,d=E){e.bindTexture(e.TEXTURE_2D,t);let f=b!==u||_!==E;return f&&(M(u,E),b=u,_=E),e.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(c)),f||d===E},dispose(){if(e){for(let c of[...H])c.dispose();e.deleteTexture(t),e.deleteBuffer(o),e.deleteVertexArray(a),e.deleteProgram(n),e.deleteProgram(l),i.removeEventListener("webglcontextlost",U)}}}}var O=document.documentElement,at=document.querySelector(".editor"),y=document.querySelector("canvas"),Ke=document.querySelector(".controls"),A=Ke.querySelector("input"),Nt=document.querySelector("[data-editor-chrome]"),Mt=document.querySelector(".safe-area"),Wt=document.querySelector("footer > [role=status]"),Se=document.querySelector("#upgrade");var Qe=ue,Oe=new URLSearchParams(location.search),Ve=Oe.get("profile")==="1",Pt=Oe.get("backend")??"auto",Ae=!0,Ft=-1,De=0,Xe="";O.dataset.uiTheme=Le[De];var X,G,pe;var fe,$e,x,F,C=!1,w=!1,ft;var Bt=!1;var he=!1,de=!1,$,We,Ct,Pe,be,st,He,Ye,Be,Ce,q=[],ne,le,Ut=0,dt=1,kt=2,mt=3,Ot=matchMedia("(pointer: coarse)");function V(r){Wt.textContent=r}function pt(){return"Export in the full version."}function ct(r,[e,i,t,o]){let a=`${e}px,${i}px,${t}px,${o}px`;r.dataset.bounds!==a&&(r.dataset.bounds=a,r.style.cssText=`left:${e}px;top:${i}px;width:${t}px;height:${o}px`)}var _e=new Map,me=0,D=0,Ue=0,te,Te=0,Je=0,Re=matchMedia("(prefers-reduced-motion: reduce)");function ht(r,e,i=performance.now()){let{pixelWidth:t,pixelHeight:o,width:a,height:n,rect:l}=r.view,s=r.commands;if(s&&r.appearance<2&&(me||D||Te)){let S=t/a,b=o/n,_;for(let{id:H,box:R,state:M,visual:h}of r.controls){if(!h||M===2)continue;let U=H+1,Y=U===D,j=U===me,c=U===Te;if(!Y&&!j&&!c)continue;_||(s=s.slice(0),_=new Float32Array(s));let[u,E]=h,d=h[19],f=M===1?4:0,m=Y?2:f||(j?1:0),W=(h[14+m]-h[14+f])/16,g=(h[2+2*m]-h[2+2*f])/h[12],B=(h[3+2*m]-h[3+2*f])/h[13],k=Math.min(1,Math.max(0,(i-Je)/120)),K=Y?1:c&&!Re.matches?(1-k)**2*Math.cos(2*Math.PI*k):0,I=Re.matches?1:1-.06*K,Q=Re.matches?0:(2*K-(j&&!Y?1:0))*b,J=(R[0]+R[2]/2)*S,Z=(R[1]+R[3]/2)*b;for(let P=0;P<E;P++){let T=(u+P)*16;for(let p of[0,2])_[T+p]=J+(_[T+p]-J)*I,_[T+p+1]=Z+(_[T+p+1]+(P<d?0:W)-Z)*I+Q,P<d&&(_[T+4+p]+=g,_[T+5+p]+=B);_[T+14]*=I}}}pe.draw({...r,commands:s,...!e&&{image:null,buffer:null}},t,o,l)}function Et(r){Ue=0,!(!te||w||te.appearance>1||!te.commands)&&((r-Je>=120||Re.matches)&&(Te=0),ht(te,!1,r),Te&&(Ue=requestAnimationFrame(Et)))}var ze=0;function we(r,e){if(me===r&&D===e)return;let i=[me,D,r,e].some(o=>o&&!te?.controls?.some(a=>a.id+1===o&&a.visual));D&&D!==e&&(Te=D,Je=performance.now()),me=r,D=e;let t=te?.appearance<2&&te.commands;t&&!Ue&&(Ue=requestAnimationFrame(Et)),!(t&&!i||Le[De]==="classic"||ze||C||w)&&(ze=requestAnimationFrame(()=>{ze=0,!(C||w||ft||Se?.open)&&(q.at(-1)?.controlVisual||q.push({controlVisual:!0}),qe())}))}function gt(r){r.disabled=r.dataset.disabled==="true",C?r.setAttribute("aria-disabled","true"):r.removeAttribute("aria-disabled")}function ke(r){C=r;for(let e of _e.values())gt(e)}function Ge(r){let e=new Set;for(let i of r.controls){let t=_e.get(i.id);if(!t){t=document.createElement("button"),t.type="button";let o=i.id+1;t.addEventListener("pointerenter",a=>{a.pointerType!=="touch"&&we(o,D)}),t.addEventListener("pointerleave",()=>we(0,0)),t.addEventListener("pointerdown",()=>we(o,o)),t.addEventListener("pointerup",a=>we(a.pointerType==="touch"?0:o,0)),t.addEventListener("pointercancel",()=>we(0,0)),t.addEventListener("click",()=>{et(i.id)}),_e.set(i.id,t),Ke.insertBefore(t,A)}t.textContent!==i.label&&(t.textContent=i.label),ct(t,i.box),t.hidden=!1,t.dataset.disabled=String(i.state===2),gt(t),i.state===1?t.setAttribute("aria-pressed","true"):t.removeAttribute("aria-pressed"),e.add(i.id)}for(let[i,t]of _e)t.hidden=!e.has(i);if(r.field){let i=A.hidden;ct(A,r.field),A.hidden=!1,A.setAttribute("aria-invalid",String(r.textError)),i&&(A.value=r.draft,A.focus(),A.select())}else A.hidden=!0,A.value=""}function Ze(){let r=He,e=Math.max(1,Math.round(r.width)),i=Math.max(1,Math.round(r.height)),t=[Be.width-1,Be.height-1,Ce.width-1,Ce.height-1],o=Ye;t[1]=Math.min(i,Math.max(t[1],o));let a=Math.min(devicePixelRatio,2,4096/Math.max(e,i));return{width:e,height:i,insets:t,headerHeight:Math.max(0,o),scale:a,touch:Ot.matches,reducedMotion:Re.matches}}function xt(r){return w?Promise.reject(new Error("The editor has closed.")):F?Promise.reject(new Error("The renderer is already drawing.")):new Promise((e,i)=>{F={frame:r,resolve:e,reject:i},X.resume()})}function Dt({buffer:r,width:e,height:i,rows:t}){G.setAtlas(r,e,i,t)&&(Xe=0)}async function ut(r){if(r.atlas&&Dt(r.atlas),r.themeDensity&&Xe!==r.themeFile){try{let e=new URL(`./theme/${r.themeFile}`,import.meta.url),i=await fetch(e);if(!i.ok)throw new Error(`HTTP ${i.status}`);let t=await createImageBitmap(await i.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"});try{G.setArt(t,r.themeRow)}finally{t.close()}}catch(e){if(w)throw e;return console.warn(`Interface artwork ${r.themeFile} unavailable; using Classic:`,e.message),X.worker.postMessage({type:"classic-appearance"}),!1}Xe=r.themeFile}return O.dataset.uiTheme=r.themeKey,O.dataset.uiTypeface=r.typefaceAsset||"",De=r.appearance,!0}async function Ee(r={},e){let i=!x,t=await(e??xt({view:Ze(),hoverControl:me,pressedControl:D,chromeHidden:de,...r}));if(t.profile){for(let[n,l]of[["coordinator",t.profile.coordinator],...t.profile.trace.map((s,S)=>[`trace-${S}`,s])])for(let{name:s,time:S}of l)performance.mark(`snowman:${n}:${s.slice(8)}`,{startTime:S-performance.timeOrigin});i&&performance.mark("snowman:first-reply")}x=t;{let n=()=>{i&&(x=void 0);let{action:b,..._}=r;return Ee(_)};if(await pe.ready?.(),i){if(!await ut(t))return n();if(await new Promise(b=>setTimeout(b,0)),w)return t;Ge(t)}if((i||r.refine)&&await new Promise(b=>requestAnimationFrame(b)),w)return t;if(!i&&!await ut(t))return n();let{pixelWidth:l,pixelHeight:s,rect:S}=t.view;y.width!==l&&(y.width=l),y.height!==s&&(y.height=s),t.commands&&t.appearance<2?ht(t,!0):pe.draw(t,l,s,S),te=t,t.profile&&i&&performance.mark("snowman:first-submit")}let o=Ae&&!i&&!r.refine,a=t.field&&A.hidden;return o&&!a&&Ge(t),i&&await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),o&&a&&Ge(t),t.profile&&i&&performance.mark("snowman:first-present"),O.dataset.state="drawn",O.dataset.scene=Qe[t.scene],O.dataset.daylight=String(t.daylight),O.dataset.revision=String(t.revision),O.dataset.previewSamples=String(t.previewSamples),O.dataset.previewSettled=String(!t.moreSamples),t}async function et(r,e){let i=_e.get(r);if(w||C||i?.disabled)return;if(i?.textContent==="Image"||i?.textContent==="Render video"){Se.showModal();return}if(i?.textContent==="Privacy policy"||i?.textContent==="Support"){let o=i.textContent==="Support"?"support":"privacy";window.open(new URL(`./${o}.html`,location.href),"_blank","noopener");return}let t={id:r,...e};if(r===x?.done){if(new TextEncoder().encode(A.value).length>=128){A.setAttribute("aria-invalid","true"),V("That text is too long.");return}t.text=A.value}i?.textContent&&Qe.includes(i.textContent)&&V("Drawing scene\u2026"),ke(!0);try{ne&&await ne,$&&(vt(),await $),(await Ee({action:t})).textError?(V("Use one non-empty line for overlay text. Candle greetings must fit the available letters."),A.focus()):V(pt())}catch(o){V(o.message)}finally{ke(!1),ge(),oe(),qe()}}function vt(){if(!$||!F?.frame.refine)return;let{refine:r,...e}=F.frame;F.frame=e,X.worker.postMessage({type:"cancel"})}function Me(r,e,i=0){if(w||!x||x.field||ft)return;let t=y.getBoundingClientRect(),o={pointer:r,x:e.clientX-t.left,y:e.clientY-t.top,wheel:i},a=q.at(-1);a?.pointer===r&&r===dt?q[q.length-1]=o:a?.pointer===r&&r===mt?a.wheel+=i:q.push(o),qe()}function qe(){ne||C||w||!q.length||(ne=(async()=>{for(;q.length&&!w&&!C;){if($){vt(),await $;continue}await Ee({action:q.shift()})}})().catch(r=>V(r.message)).finally(()=>{ne=void 0,ge(),oe(),qe()}))}function ge(){!he||C||ne||w||!x||$||(he=!1,ke(!0),Ee().catch(r=>V(r.message)).finally(()=>{ke(!1),ge(),oe()}))}function je(){let r=x?.view,{width:e,height:i,scale:t,insets:o}=Ze();(!Ae||!r||r.width!==e||r.height!==i||r.scale!==t||o.some((a,n)=>a!==r.insets[n]))&&(he=!0,ge())}function yt(){$e=matchMedia(`(resolution: ${devicePixelRatio}dppx)`),$e.addEventListener("change",wt,{once:!0})}function wt(){yt(),je()}function lt(){return!w&&!C&&!ne&&!q.length&&!he&&!document.hidden&&!!x?.moreSamples&&!x.field&&!Se.open}function qt(){let r=()=>!w&&!C&&!he&&!document.hidden&&x?.scene===0&&!x.field&&!Se.open;if(st||Pe||be||Oe.get("scene-cache")==="off"||!r())return;let e=()=>{be=void 0,r()&&(st=!0,X.worker.postMessage({type:"prewarm-forest"}))};Pe=setTimeout(()=>{Pe=void 0,r()&&(globalThis.requestIdleCallback?be=requestIdleCallback(e):e())},700)}function oe(r=450){qt(),!($||We||!lt())&&(We=setTimeout(()=>{We=void 0,lt()&&($=Ee({refine:!0}).catch(e=>{w||console.warn("Preview refinement:",e.message),x&&(x.moreSamples=!1)}).finally(()=>{$=void 0,ge(),oe(0)}))},r))}A.addEventListener("keydown",r=>{r.isComposing||(r.key==="Enter"||r.key==="Escape")&&(r.preventDefault(),et(r.key==="Enter"?x.done:x.cancel))});{document.addEventListener("visibilitychange",()=>oe()),Se.addEventListener("close",()=>oe());let r=document.querySelector("#toggle-controls");r.addEventListener("click",()=>{!x||x.field||C||w||(de=!de,r.textContent=de?"Show controls":"Hide controls",he=!0,ge())})}function tt(){fe?.disconnect(),$e?.removeEventListener("change",wt),clearTimeout(We),clearTimeout(Pe),be&&cancelIdleCallback(be),F?.reject(new Error("The editor has closed.")),F=void 0,X?.destroy(),pe?.dispose(),G?.dispose()}function Fe(r){w||(w=!0,O.dataset.state="error",V(r),Ke.hidden=!0,tt())}addEventListener("pagehide",({persisted:r})=>{r||(w=!0,tt())});function It(r){return new Promise((e,i)=>{X=new Ne(y,new URL("./cottage-worker.mjs",import.meta.url),{presenter:{submit(){}},frameInput:()=>F.frame,onStatus(t){if(t.type==="ready")Ct=[t.width,t.height],X.resize(t.width,t.height),e();else if(t.type==="frame"){X.stop();let o=F;F=void 0,o.resolve(t)}},onError(t){let o=F;F=void 0,o?o.reject(new Error(t)):x?Fe(t):i(new Error(t))}}),X.init({editor:Ae,software:r,appearance:De,typeface:Ft,concurrency:navigator.hardwareConcurrency,profile:Ve,uncachedScene:Oe.get("scene-cache")==="off"})})}try{let r=It(!1);r?.catch(()=>{});let e=new Promise(o=>{let[a,n]=Mt.children;fe=new ResizeObserver(l=>{for(let s of l)s.target===at?He=s.contentRect:s.target===a?Be=s.contentRect:s.target===n?Ce=s.contentRect:Ye=s.borderBoxSize?.[0]?.blockSize??s.contentRect.height;He&&Be&&Ce&&Ye!==void 0&&o(),x&&je()}),fe.observe(at),fe.observe(Nt,{box:"border-box"}),fe.observe(a),fe.observe(n)}),i=Promise.all([r,e]).then(()=>xt({view:Ze(),chromeHidden:de}));i?.catch(()=>{}),Ve&&performance.mark("snowman:gpu-start");let t=Pt;{let o=()=>{let n=y.cloneNode();y.replaceWith(n),y=n};if(t==="canvas2d"&&(t="auto"),t!=="webgl2"&&t!=="canvas2d")try{G=await it(Fe),pe=G.attach(y),t="webgpu"}catch(n){if(t==="webgpu")throw n;G?.dispose(),o(),t="webgl2"}if(t==="webgl2")try{G=ot(Fe),pe=G.attach(y)}catch(n){throw n}y.addEventListener("click",n=>{de||et(-1,{x:n.offsetX,y:n.offsetY})}),y.addEventListener("pointerdown",n=>{le!==void 0||n.button!==0||(le=n.pointerId,y.setPointerCapture(le),Me(Ut,n))}),y.addEventListener("pointermove",n=>{n.pointerId===le&&Me(dt,n)});let a=n=>{n.pointerId===le&&(le=void 0,Me(kt,n))};y.addEventListener("pointerup",a),y.addEventListener("pointercancel",a),y.addEventListener("wheel",n=>{n.preventDefault();let l=n.deltaMode===WheelEvent.DOM_DELTA_PIXEL?n.deltaY/100:n.deltaMode===WheelEvent.DOM_DELTA_LINE?n.deltaY/3:n.deltaY;Me(mt,n,Math.max(-3,Math.min(3,l)))},{passive:!1})}w?tt():(y.dataset.backend=t,Ve&&performance.mark("snowman:gpu-ready"),Ae&&(y.dataset.ui=t),await Ee({},i),V(pt()),yt(),je(),oe())}catch(r){Fe(r.message)}
