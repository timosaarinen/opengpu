var ue=["Cottage","Riverlight"];var Le=["winter-gumdrop","candy-apple","letterpress","classic"];var Ne=class{constructor(e,i,{onStatus:t=()=>{},onError:a=()=>{},onCompile:o=()=>{},frameInput:n=()=>({}),maxFps:c=0,presenter:s=null,paceRequests:x=!1}={}){this.canvas=e,this.presenter=s,this.paceRequests=x,this.context=s?null:e.getContext("2d",{alpha:!1}),this.onStatus=t,this.onError=a,this.onCompile=o,this.frameInput=n,this.minimumFrameMs=Number.isFinite(c)&&c>0?1e3/c:0,this.lastRequest=-1/0,this.worker=new Worker(i,{type:"module"}),this.width=640,this.height=360,this.generation=0,this.frame=0,this.running=!1,this.busy=!1,this.ready=!1,this.compileId=0,this.origin=performance.now(),this.elapsed=0,this.info={},this.worker.onmessage=({data:w})=>this.receive(w),this.worker.onerror=w=>{this.stop(),this.busy=!1,this.onError(w.message)}}init(e={}){this.worker.postMessage({type:"init",...e})}compile(e){this.worker.postMessage({type:"compile",source:e,id:++this.compileId})}resize(e,i){if(!Number.isInteger(e)||!Number.isInteger(i)||e<1||i<1||e>1920||i>1080)throw new Error("Resolution must fit within 1920 \xD7 1080");this.width=e,this.height=i,this.generation++,this.worker.postMessage({type:"cancel"})}resume(){this.running||(this.origin=performance.now(),this.lastRequest=-1/0,this.running=!0,this.schedule())}stop(){this.running&&(this.elapsed+=(performance.now()-this.origin)/1e3),this.running=!1,this.generation++,this.worker.postMessage({type:"cancel"}),cancelAnimationFrame(this.raf),clearTimeout(this.timer)}schedule(){if(!this.running||!this.ready||this.busy)return;let e=i=>{if(!this.running||this.busy)return;if(this.presenter?.pending>=2||i-this.lastRequest+.1<this.minimumFrameMs){this.schedule();return}this.lastRequest=i;let t=this.elapsed+(performance.now()-this.origin)/1e3;this.busy=!0;let a={...this.frameInput({time:t,frame:this.frame}),type:"frame",width:this.width,height:this.height,generation:this.generation,time:t,frame:this.frame++,buffer:this.buffer};this.buffer=void 0,this.worker.postMessage(a,a.buffer?[a.buffer]:[])};if(this.presenter&&!this.paceRequests){let i=Math.max(this.presenter.pending>=2?4:0,this.minimumFrameMs-(performance.now()-this.lastRequest));this.timer=setTimeout(()=>e(performance.now()),i)}else this.raf=requestAnimationFrame(e)}receive(e){if(e.type==="ready")this.info=e,this.ready=!0,this.onStatus(e),this.schedule();else if(e.type==="compiled")this.onCompile(e);else if(e.type==="error")(e.request==="frame"||e.request==="init")&&(this.busy=!1,this.stop()),this.onError(e.message,e);else if(e.type==="frame"){if(this.busy=!1,this.buffer=e.buffer,!e.cancelled&&e.generation===this.generation){let i=performance.now();if(this.presenter)try{this.presenter.stats&&(this.presenter.stats.renderCpuMs=e.renderMs),this.presenter.submit(e)}catch(t){this.stop(),this.onError(t.message);return}else(this.canvas.width!==e.width||this.canvas.height!==e.height)&&(this.canvas.width=e.width,this.canvas.height=e.height),this.context.putImageData(new ImageData(new Uint8ClampedArray(e.buffer),e.width,e.height),0,0);this.onStatus({...this.info,...e,presentMs:performance.now()-i})}this.schedule()}}destroy(){return this.disposing?this.disposing:(this.stop(),this.buffer=void 0,this.ready=!1,this.disposing=new Promise(e=>{let i=()=>{clearTimeout(t),this.worker.onmessage=null,this.worker.onerror=null,this.worker.terminate(),e()},t=setTimeout(i,3e3);this.worker.onmessage=({data:a})=>{a.type==="disposed"&&i()},this.worker.onerror=i,this.worker.postMessage({type:"dispose"})}),this.disposing)}};var _t=`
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
`;async function it(r){let e=navigator.gpu,i=await e?.requestAdapter();if(!i)throw new Error("A WebGPU adapter is required for the editor.");let t=await i.requestDevice(),a=!1;t.lost.then(o=>{a||r(o.message||"The WebGPU device was lost.")});try{let C=function(d,f,m,W){t.queue.writeTexture({texture:d},f,{bytesPerRow:m*4},[m,W])},Y=function(d,f){return t.createTexture({size:[d,f],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})},j=function(d,f){return t.createBindGroup({layout:d.getBindGroupLayout(0),entries:[{binding:0,resource:R},{binding:1,resource:f.createView()}]})},u=function(d,f,m,W=m){let g=T?.width!==f||T.height!==m;return g&&(T?.destroy(),T=t.createTexture({size:[f,m],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),M=void 0),C(T,d,f,W),g||W===m},l=function(d){let f=d.getContext("webgpu");if(!f)throw new Error("The browser could not create a WebGPU canvas.");f.configure({device:t,format:o,alphaMode:"opaque"});let m,W,g,P,U;return{ready(){return U},draw(K,I,Q,[J,Z,F,S]){let{imageWidth:p,imageHeight:v,commands:re}=K,he=K.image,oe=t.createCommandEncoder();(!m||m.width!==p||m.height!==v)&&(m?.destroy(),m=Y(p,v),W=j(w,m)),he&&C(m,he,p,v);let se=Math.max(1,Math.min(p*2,Math.round(F))),ce=Math.max(1,Math.min(v*2,Math.round(S))),ee=g?.width!==se||g.height!==ce;if(ee&&(g?.destroy(),g=t.createTexture({size:[se,ce],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),P=j(s,g)),he||ee){let z=oe.beginRenderPass({colorAttachments:[{view:g.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});z.setPipeline(w),z.setBindGroup(0,W),z.draw(3),z.end()}let L=d.width/I,ie=d.height/Q,N=oe.beginRenderPass({colorAttachments:[{view:f.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[.032,.049,.077,1]}]});N.setViewport(J*L,Z*ie,F*L,S*ie,0,1),N.setPipeline(s),N.setBindGroup(0,P),N.draw(3),re?.byteLength&&((!h||h.size<re.byteLength)&&(h?.destroy(),h=t.createBuffer({size:Math.max(re.byteLength,(h?.size??0)*2,16*1024),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),M=void 0),M??=t.createBindGroup({layout:x.getBindGroupLayout(0),entries:[{binding:0,resource:R},{binding:2,resource:T.createView()},{binding:3,resource:{buffer:H}},{binding:4,resource:{buffer:h}}]}),t.queue.writeBuffer(H,0,new Float32Array([I,Q,1/L,1/ie])),t.queue.writeBuffer(h,0,re),N.setViewport(0,0,d.width,d.height,0,1),N.setPipeline(x),N.setBindGroup(0,M),N.draw(4,re.byteLength/64)),N.end(),t.queue.submit([oe.finish()]),U=t.queue.onSubmittedWorkDone()},dispose(){f.unconfigure(),m?.destroy(),g?.destroy(),m=g=void 0}}},E=function(d,f){t.queue.copyExternalImageToTexture({source:d},{texture:T,origin:[0,f]},[d.width,d.height])},o=e.getPreferredCanvasFormat(),n=t.createShaderModule({code:_t}),c={srcFactor:"one",dstFactor:"one-minus-src-alpha"},[s,x,w]=await Promise.all([t.createRenderPipelineAsync({layout:"auto",vertex:{module:n,entryPoint:"sceneVertex"},fragment:{module:n,entryPoint:"scenePixel",targets:[{format:o}]}}),t.createRenderPipelineAsync({layout:"auto",primitive:{topology:"triangle-strip"},vertex:{module:n,entryPoint:"uiVertex"},fragment:{module:n,entryPoint:"uiPixel",targets:[{format:o,blend:{color:c,alpha:c}}]}}),t.createRenderPipelineAsync({layout:"auto",vertex:{module:n,entryPoint:"sceneVertex"},fragment:{module:n,entryPoint:"reconstructPixel",targets:[{format:"rgba8unorm"}]}})]),R=t.createSampler({minFilter:"linear",magFilter:"linear"}),H=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),T,M,h;return{attach:l,setAtlas:u,setArt:E,dispose(){a=!0,t.destroy()}}}catch(o){throw a=!0,t.destroy(),o}}var Rt=`#version 300 es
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
}`;function nt(r,e,i){let t=r.createProgram();try{for(let[a,o]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,i]]){let n=r.createShader(a);r.shaderSource(n,o),r.compileShader(n);let c=r.getShaderParameter(n,r.COMPILE_STATUS),s=c?"":r.getShaderInfoLog(n);if(c&&r.attachShader(t,n),r.deleteShader(n),!c)throw Error(s||"Could not compile the display shader.")}if(r.linkProgram(t),!r.getProgramParameter(t,r.LINK_STATUS))throw Error(r.getProgramInfoLog(t)||"Could not link the display shaders.");return t}catch(a){throw r.deleteProgram(t),a}}function at(r){let e,i,t,a,o,n,c,s,x,w=0,R=0,H=new Set;function T(){let u=e.createTexture();return e.bindTexture(e.TEXTURE_2D,u),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),u}function M(u,l,E=null){e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,u,l,0,e.RGBA,e.UNSIGNED_BYTE,E)}function h(u){let l=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,l),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,u,0),e.bindFramebuffer(e.FRAMEBUFFER,null),l}function C(u){u.preventDefault(),r("The WebGL2 device was lost.")}function Y(u){if(i=u,e=i.getContext("webgl2",{alpha:!1,antialias:!1}),!e)throw Error("The editor requires WebGPU or WebGL 2.");i.addEventListener("webglcontextlost",C),n=nt(e,Rt,Tt),c=nt(e,St,At),s=e.getUniformLocation(n,"reconstruct"),x=e.getUniformLocation(c,"extent"),t=T(),w=R=0,a=e.createBuffer(),o=e.createVertexArray(),e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,a);for(let l=0;l<5;++l)e.enableVertexAttribArray(l),e.vertexAttribDivisor(l,1);for(let l=0;l<3;++l)e.vertexAttribPointer(l,4,e.FLOAT,!1,64,l*16);e.vertexAttribIPointer(3,2,e.UNSIGNED_INT,64,48),e.vertexAttribPointer(4,2,e.FLOAT,!1,64,56),e.bindVertexArray(null)}function j(u){let l=u!==i,E={scene:T(),reconstruction:T()};E.reconstructionBuffer=h(E.reconstruction);let d,f,m,W,g,P,U,K,I,Q,J;if(l&&(J=u.getContext("2d"),!J))throw Error("Could not draw to the export canvas.");function Z(S){S&&e.deleteSync(S)}let F={async ready(){for(;g&&e.clientWaitSync(g,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(S=>requestAnimationFrame(S));Z(g),g=null},draw(S,p,v,[re,he,oe,se]){let{image:ce,imageWidth:ee,imageHeight:L,commands:ie}=S,N=Math.max(1,Math.min(ee*2,Math.round(oe))),z=Math.max(1,Math.min(L*2,Math.round(se))),rt=N!==m||z!==W;if(e.useProgram(n),e.disable(e.BLEND),e.bindVertexArray(null),ce){let Ee=new Uint8Array(ce);e.bindTexture(e.TEXTURE_2D,E.scene),d!==ee||f!==L?(M(ee,L,Ee),d=ee,f=L):e.texSubImage2D(e.TEXTURE_2D,0,0,0,ee,L,e.RGBA,e.UNSIGNED_BYTE,Ee)}if(rt&&(e.bindTexture(e.TEXTURE_2D,E.reconstruction),M(N,z),m=N,W=z),(ce||rt)&&(e.bindFramebuffer(e.FRAMEBUFFER,E.reconstructionBuffer),e.viewport(0,0,N,z),e.bindTexture(e.TEXTURE_2D,E.scene),e.uniform1i(s,1),e.drawArrays(e.TRIANGLES,0,3)),l&&(K!==p||I!==v)&&(P&&(e.deleteFramebuffer(U),e.deleteTexture(P)),P=T(),M(p,v),U=h(P),K=p,I=v,Q=new Uint8ClampedArray(p*v*4)),e.bindFramebuffer(e.FRAMEBUFFER,l?U:null),e.clearColor(.032,.049,.077,1),e.clear(e.COLOR_BUFFER_BIT),e.viewport(Math.round(re),Math.round(v-he-se),Math.round(oe),Math.round(se)),e.bindTexture(e.TEXTURE_2D,E.reconstruction),e.uniform1i(s,0),e.drawArrays(e.TRIANGLES,0,3),ie?.byteLength&&(e.useProgram(c),e.bindVertexArray(o),e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,new Uint8Array(ie),e.STREAM_DRAW),e.bindTexture(e.TEXTURE_2D,t),e.uniform2f(x,p,v),e.viewport(0,0,p,v),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,ie.byteLength/64),e.bindVertexArray(null)),l){let Ee=new Uint8Array(p*v*4);e.readPixels(0,0,p,v,e.RGBA,e.UNSIGNED_BYTE,Ee),e.bindFramebuffer(e.FRAMEBUFFER,null);let Ie=p*4;for(let ge=0;ge<v;++ge)Q.set(Ee.subarray((v-1-ge)*Ie,(v-ge)*Ie),ge*Ie);u.width!==p&&(u.width=p),u.height!==v&&(u.height=v),J.putImageData(new ImageData(Q,p,v),0,0);return}Z(g),g=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()},dispose(){H.delete(F)&&(Z(g),g=null,e.deleteFramebuffer(E.reconstructionBuffer),e.deleteTexture(E.scene),e.deleteTexture(E.reconstruction),P&&(e.deleteFramebuffer(U),e.deleteTexture(P)),l||i.removeEventListener("webglcontextlost",C))}};return H.add(F),F}return{attach(u){return e||Y(u),j(u)},setArt(u,l){e.bindTexture(e.TEXTURE_2D,t),e.texSubImage2D(e.TEXTURE_2D,0,0,l,e.RGBA,e.UNSIGNED_BYTE,u)},setAtlas(u,l,E,d=E){e.bindTexture(e.TEXTURE_2D,t);let f=w!==l||R!==E;return f&&(M(l,E),w=l,R=E),e.texSubImage2D(e.TEXTURE_2D,0,0,0,l,d,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(u)),f||d===E},dispose(){if(e){for(let u of[...H])u.dispose();e.deleteTexture(t),e.deleteBuffer(a),e.deleteVertexArray(o),e.deleteProgram(n),e.deleteProgram(c),i.removeEventListener("webglcontextlost",C)}}}}var O=document.documentElement,ot=document.querySelector(".editor"),y=document.querySelector("canvas"),Ke=document.querySelector(".controls"),A=Ke.querySelector("input");var ve=document.querySelector(".editor-title"),Nt=document.querySelector(".safe-area"),Mt=document.querySelector(".editor-status"),Te=document.querySelector("#upgrade");var Qe=ue,ke=new URLSearchParams(location.search),Ve=ke.get("profile")==="1",Wt=ke.get("backend")??"auto",Se=!0,Ft=-1,De=0,Xe="";O.dataset.uiTheme=Le[De];var X,G,me;var fe,$e,b,B,q=!1,_=!1,ft;var Bt=!1;var _e=!1,$,We,Pt,Fe,ye,st,He,Ye,Pe,Ce,D=[],ne,le,Ct=0,dt=1,Ut=2,mt=3,Ot=matchMedia("(pointer: coarse)");function V(r){Mt.textContent=r}function pt(){return""}function ct(r,[e,i,t,a]){let o=`${e}px,${i}px,${t}px,${a}px`;r.dataset.bounds!==o&&(r.dataset.bounds=o,r.style.cssText=`left:${e}px;top:${i}px;width:${t}px;height:${a}px`)}var we=new Map,de=0,k=0,Ue=0,te,Re=0,Je=0,be=matchMedia("(prefers-reduced-motion: reduce)");function ht(r,e,i=performance.now()){let{pixelWidth:t,pixelHeight:a,width:o,height:n,rect:c}=r.view,s=r.commands;if(s&&r.appearance<2&&(de||k||Re)){let x=t/o,w=a/n,R;for(let{id:H,box:T,state:M,visual:h}of r.controls){if(!h||M===2)continue;let C=H+1,Y=C===k,j=C===de,u=C===Re;if(!Y&&!j&&!u)continue;R||(s=s.slice(0),R=new Float32Array(s));let[l,E]=h,d=h[19],f=M===1?4:0,m=Y?2:f||(j?1:0),W=(h[14+m]-h[14+f])/16,g=(h[2+2*m]-h[2+2*f])/h[12],P=(h[3+2*m]-h[3+2*f])/h[13],U=Math.min(1,Math.max(0,(i-Je)/120)),K=Y?1:u&&!be.matches?(1-U)**2*Math.cos(2*Math.PI*U):0,I=be.matches?1:1-.06*K,Q=be.matches?0:(2*K-(j&&!Y?1:0))*w,J=(T[0]+T[2]/2)*x,Z=(T[1]+T[3]/2)*w;for(let F=0;F<E;F++){let S=(l+F)*16;for(let p of[0,2])R[S+p]=J+(R[S+p]-J)*I,R[S+p+1]=Z+(R[S+p+1]+(F<d?0:W)-Z)*I+Q,F<d&&(R[S+4+p]+=g,R[S+5+p]+=P);R[S+14]*=I}}}me.draw({...r,commands:s,...!e&&{image:null,buffer:null}},t,a,c)}function Et(r){Ue=0,!(!te||_||te.appearance>1||!te.commands)&&((r-Je>=120||be.matches)&&(Re=0),ht(te,!1,r),Re&&(Ue=requestAnimationFrame(Et)))}var ze=0;function xe(r,e){if(de===r&&k===e)return;let i=[de,k,r,e].some(a=>a&&!te?.controls?.some(o=>o.id+1===a&&o.visual));k&&k!==e&&(Re=k,Je=performance.now()),de=r,k=e;let t=te?.appearance<2&&te.commands;t&&!Ue&&(Ue=requestAnimationFrame(Et)),!(t&&!i||Le[De]==="classic"||ze||q||_)&&(ze=requestAnimationFrame(()=>{ze=0,!(q||_||ft||Te?.open)&&(D.at(-1)?.controlVisual||D.push({controlVisual:!0}),qe())}))}function gt(r){r.disabled=r.dataset.disabled==="true",q?r.setAttribute("aria-disabled","true"):r.removeAttribute("aria-disabled")}function Oe(r){q=r;for(let e of we.values())gt(e)}function Ge(r){let e=new Set;for(let i of r.controls){let t=we.get(i.id);if(!t){t=document.createElement("button"),t.type="button";let a=i.id+1;t.addEventListener("pointerenter",o=>{o.pointerType!=="touch"&&xe(a,k)}),t.addEventListener("pointerleave",()=>xe(0,0)),t.addEventListener("pointerdown",()=>xe(a,a)),t.addEventListener("pointerup",o=>xe(o.pointerType==="touch"?0:a,0)),t.addEventListener("pointercancel",()=>xe(0,0)),t.addEventListener("click",()=>{et(i.id)}),we.set(i.id,t),Ke.insertBefore(t,A)}t.textContent!==i.label&&(t.textContent=i.label),ct(t,i.box),t.hidden=!1,t.dataset.disabled=String(i.state===2),gt(t),i.state===1?t.setAttribute("aria-pressed","true"):t.removeAttribute("aria-pressed"),e.add(i.id)}for(let[i,t]of we)t.hidden=!e.has(i);if(r.field){let i=A.hidden;ct(A,r.field),A.hidden=!1,A.setAttribute("aria-invalid",String(r.textError)),i&&(A.value=r.draft,A.focus(),A.select())}else A.hidden=!0,A.value=""}function Ze(){let r=He,e=Math.max(1,Math.round(r.width)),i=Math.max(1,Math.round(r.height)),t=[Pe.width-1,Pe.height-1,Ce.width-1,Ce.height-1],a=0;t[1]=Math.min(i,Math.max(t[1],a));let o=Math.min(devicePixelRatio,2,4096/Math.max(e,i));return{width:e,height:i,insets:t,headerHeight:Math.max(0,a),scale:o,touch:Ot.matches,reducedMotion:be.matches,titleSize:Ye}}function xt(r){return _?Promise.reject(new Error("The editor has closed.")):B?Promise.reject(new Error("The renderer is already drawing.")):new Promise((e,i)=>{B={frame:r,resolve:e,reject:i},X.resume()})}function kt({buffer:r,width:e,height:i,rows:t}){G.setAtlas(r,e,i,t)&&(Xe=0)}async function ut(r){if(r.atlas&&kt(r.atlas),r.themeDensity&&Xe!==r.themeFile){try{let e=new URL(`./theme/${r.themeFile}`,import.meta.url),i=await fetch(e);if(!i.ok)throw new Error(`HTTP ${i.status}`);let t=await createImageBitmap(await i.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"});try{G.setArt(t,r.themeRow)}finally{t.close()}}catch(e){if(_)throw e;return console.warn(`Interface artwork ${r.themeFile} unavailable; using Classic:`,e.message),X.worker.postMessage({type:"classic-appearance"}),!1}Xe=r.themeFile}return O.dataset.uiTheme=r.themeKey,O.dataset.uiTypeface=r.typefaceAsset||"",De=r.appearance,!0}async function pe(r={},e){let i=!b,t=await(e??xt({view:Ze(),hoverControl:de,pressedControl:k,...r}));if(t.profile){for(let[n,c]of[["coordinator",t.profile.coordinator],...t.profile.trace.map((s,x)=>[`trace-${x}`,s])])for(let{name:s,time:x}of c)performance.mark(`snowman:${n}:${s.slice(8)}`,{startTime:x-performance.timeOrigin});i&&performance.mark("snowman:first-reply")}b=t;{let n=()=>{i&&(b=void 0);let{action:w,...R}=r;return pe(R)};if(await me.ready?.(),i){if(!await ut(t))return n();if(await new Promise(w=>setTimeout(w,0)),_)return t;Ge(t)}if((i||r.refine)&&await new Promise(w=>requestAnimationFrame(w)),_)return t;if(!i&&!await ut(t))return n();let{pixelWidth:c,pixelHeight:s,rect:x}=t.view;y.width!==c&&(y.width=c),y.height!==s&&(y.height=s),t.commands&&t.appearance<2?ht(t,!0):me.draw(t,c,s,x),te=t,ve.style.visibility=t.titleTop==null?"hidden":"",t.titleTop!=null&&(ve.style.top=`${t.titleTop}px`),t.profile&&i&&performance.mark("snowman:first-submit")}let a=Se&&!i&&!r.refine,o=t.field&&A.hidden;return a&&!o&&Ge(t),i&&await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),a&&o&&Ge(t),t.profile&&i&&performance.mark("snowman:first-present"),O.dataset.state="drawn",O.dataset.scene=Qe[t.scene],O.dataset.daylight=String(t.daylight),O.dataset.revision=String(t.revision),O.dataset.previewSamples=String(t.previewSamples),O.dataset.previewSettled=String(!t.moreSamples),t}async function et(r,e){let i=we.get(r);if(_||q||i?.disabled)return;if(i?.textContent==="Image"||i?.textContent==="Render video"){Te.showModal();return}if(i?.textContent==="Privacy policy"||i?.textContent==="Support"){let a=i.textContent==="Support"?"support":"privacy";window.open(new URL(`./${a}.html`,location.href),"_blank","noopener");return}let t={id:r,...e};if(r===b?.done){if(new TextEncoder().encode(A.value).length>=128){A.setAttribute("aria-invalid","true"),V("That text is too long.");return}t.text=A.value}i?.textContent&&Qe.includes(i.textContent)&&V("Drawing scene\u2026"),Oe(!0);try{ne&&await ne,$&&(vt(),await $),(await pe({action:t})).textError?(V("Use one non-empty line for overlay text. Candle greetings must fit the available letters."),A.focus()):V(pt())}catch(a){V(a.message)}finally{Oe(!1),Ae(),ae(),qe()}}function vt(){if(!$||!B?.frame.refine)return;let{refine:r,...e}=B.frame;B.frame=e,X.worker.postMessage({type:"cancel"})}function Me(r,e,i=0){if(_||!b||b.field||ft)return;let t=y.getBoundingClientRect(),a={pointer:r,x:e.clientX-t.left,y:e.clientY-t.top,wheel:i},o=D.at(-1);o?.pointer===r&&r===dt?D[D.length-1]=a:o?.pointer===r&&r===mt?o.wheel+=i:D.push(a),qe()}function qe(){ne||q||_||!D.length||(ne=(async()=>{for(;D.length&&!_&&!q;){if($){vt(),await $;continue}await pe({action:D.shift()})}})().catch(r=>V(r.message)).finally(()=>{ne=void 0,Ae(),ae(),qe()}))}function Ae(){!_e||q||ne||_||!b||$||(_e=!1,Oe(!0),pe().catch(r=>V(r.message)).finally(()=>{Oe(!1),Ae(),ae()}))}function je(){let r=b?.view,{width:e,height:i,scale:t,insets:a,titleSize:o}=Ze();(!Se||!r||r.width!==e||r.height!==i||r.scale!==t||a.some((n,c)=>n!==r.insets[c])||o.some((n,c)=>n!==r.titleSize?.[c]))&&(_e=!0,Ae())}function yt(){$e=matchMedia(`(resolution: ${devicePixelRatio}dppx)`),$e.addEventListener("change",wt,{once:!0})}function wt(){yt(),je()}function lt(){return!_&&!q&&!ne&&!D.length&&!_e&&!document.hidden&&!!b?.moreSamples&&!b.field&&!Te.open}function Dt(){let r=()=>!_&&!q&&!_e&&!document.hidden&&b?.scene===0&&!b.field&&!Te.open;if(st||Fe||ye||ke.get("scene-cache")==="off"||!r())return;let e=()=>{ye=void 0,r()&&(st=!0,X.worker.postMessage({type:"prewarm-forest"}))};Fe=setTimeout(()=>{Fe=void 0,r()&&(globalThis.requestIdleCallback?ye=requestIdleCallback(e):e())},700)}function ae(r=450){Dt(),!($||We||!lt())&&(We=setTimeout(()=>{We=void 0,lt()&&($=pe({refine:!0}).catch(e=>{_||console.warn("Preview refinement:",e.message),b&&(b.moreSamples=!1)}).finally(()=>{$=void 0,Ae(),ae(0)}))},r))}A.addEventListener("keydown",r=>{r.isComposing||(r.key==="Enter"||r.key==="Escape")&&(r.preventDefault(),et(r.key==="Enter"?b.done:b.cancel))});document.addEventListener("visibilitychange",()=>ae()),Te.addEventListener("close",()=>ae());function tt(){fe?.disconnect(),$e?.removeEventListener("change",wt),clearTimeout(We),clearTimeout(Fe),ye&&cancelIdleCallback(ye),B?.reject(new Error("The editor has closed.")),B=void 0,X?.destroy(),me?.dispose(),G?.dispose()}function Be(r){_||(_=!0,O.dataset.state="error",V(r),Ke.hidden=!0,tt())}addEventListener("pagehide",({persisted:r})=>{r||(_=!0,tt())});function qt(r){return new Promise((e,i)=>{X=new Ne(y,new URL("./cottage-worker.mjs",import.meta.url),{presenter:{submit(){}},frameInput:()=>B.frame,onStatus(t){if(t.type==="ready")Pt=[t.width,t.height],X.resize(t.width,t.height),e();else if(t.type==="frame"){X.stop();let a=B;B=void 0,a.resolve(t)}},onError(t){let a=B;B=void 0,a?a.reject(new Error(t)):b?Be(t):i(new Error(t))}}),X.init({editor:Se,software:r,appearance:De,typeface:Ft,concurrency:navigator.hardwareConcurrency,profile:Ve,uncachedScene:ke.get("scene-cache")==="off"})})}try{let r=qt(!1);r?.catch(()=>{});let e=new Promise(a=>{let[o,n]=Nt.children;fe=new ResizeObserver(c=>{for(let s of c)if(s.target===ot)He=s.contentRect;else if(s.target===o)Pe=s.contentRect;else if(s.target===n)Ce=s.contentRect;else{let x=s.borderBoxSize?.[0];Ye=x?[x.inlineSize,x.blockSize]:[ve.offsetWidth,ve.offsetHeight]}He&&Pe&&Ce&&Ye&&a(),b&&je()}),fe.observe(ot),fe.observe(ve,{box:"border-box"}),fe.observe(o),fe.observe(n)}),i=Promise.all([r,e]).then(()=>xt({view:Ze()}));i?.catch(()=>{}),Ve&&performance.mark("snowman:gpu-start");let t=Wt;{let a=()=>{let n=y.cloneNode();y.replaceWith(n),y=n};if(t==="canvas2d"&&(t="auto"),t!=="webgl2"&&t!=="canvas2d")try{G=await it(Be),me=G.attach(y),t="webgpu"}catch(n){if(t==="webgpu")throw n;G?.dispose(),a(),t="webgl2"}if(t==="webgl2")try{G=at(Be),me=G.attach(y)}catch(n){throw n}y.addEventListener("click",n=>{et(-1,{x:n.offsetX,y:n.offsetY})}),y.addEventListener("pointerdown",n=>{le!==void 0||n.button!==0||(le=n.pointerId,y.setPointerCapture(le),Me(Ct,n))}),y.addEventListener("pointermove",n=>{n.pointerId===le&&Me(dt,n)});let o=n=>{n.pointerId===le&&(le=void 0,Me(Ut,n))};y.addEventListener("pointerup",o),y.addEventListener("pointercancel",o),y.addEventListener("wheel",n=>{n.preventDefault();let c=n.deltaMode===WheelEvent.DOM_DELTA_PIXEL?n.deltaY/100:n.deltaMode===WheelEvent.DOM_DELTA_LINE?n.deltaY/3:n.deltaY;Me(mt,n,Math.max(-3,Math.min(3,c)))},{passive:!1})}_?tt():(y.dataset.backend=t,Ve&&performance.mark("snowman:gpu-ready"),Se&&(y.dataset.ui=t),await pe({},i),V(pt()),yt(),je(),ae())}catch(r){Be(r.message)}
