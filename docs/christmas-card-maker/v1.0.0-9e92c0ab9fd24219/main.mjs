var de=["Cottage","Riverlight"];var L_="christmas-card-camera-v1";var G_=["winter-gumdrop","candy-apple","letterpress","classic"];var k_=class{constructor(e,n,{onStatus:i=()=>{},onError:t=()=>{},onCompile:a=()=>{},frameInput:r=()=>({}),maxFps:l=0,presenter:c=null,paceRequests:s=!1}={}){this.canvas=e,this.presenter=c,this.paceRequests=s,this.context=c?null:e.getContext("2d",{alpha:!1}),this.onStatus=i,this.onError=t,this.onCompile=a,this.frameInput=r,this.minimumFrameMs=Number.isFinite(l)&&l>0?1e3/l:0,this.lastRequest=-1/0,this.worker=new Worker(n,{type:"module"}),this.width=640,this.height=360,this.generation=0,this.frame=0,this.running=!1,this.busy=!1,this.ready=!1,this.compileId=0,this.origin=performance.now(),this.elapsed=0,this.info={},this.worker.onmessage=({data:m})=>this.receive(m),this.worker.onerror=m=>{this.stop(),this.busy=!1,this.onError(m.message)}}init(e={}){this.worker.postMessage({type:"init",...e})}compile(e){this.worker.postMessage({type:"compile",source:e,id:++this.compileId})}resize(e,n){if(!Number.isInteger(e)||!Number.isInteger(n)||e<1||n<1||e>1920||n>1080)throw new Error("Resolution must fit within 1920 \xD7 1080");this.width=e,this.height=n,this.generation++,this.worker.postMessage({type:"cancel"})}resume(){this.running||(this.origin=performance.now(),this.lastRequest=-1/0,this.running=!0,this.schedule())}stop(){this.running&&(this.elapsed+=(performance.now()-this.origin)/1e3),this.running=!1,this.generation++,this.worker.postMessage({type:"cancel"}),cancelAnimationFrame(this.raf),clearTimeout(this.timer)}schedule(){if(!this.running||!this.ready||this.busy)return;let e=n=>{if(!this.running||this.busy)return;if(this.presenter?.pending>=2||n-this.lastRequest+.1<this.minimumFrameMs){this.schedule();return}this.lastRequest=n;let i=this.elapsed+(performance.now()-this.origin)/1e3;this.busy=!0;let t={...this.frameInput({time:i,frame:this.frame}),type:"frame",width:this.width,height:this.height,generation:this.generation,time:i,frame:this.frame++,buffer:this.buffer};this.buffer=void 0,this.worker.postMessage(t,t.buffer?[t.buffer]:[])};if(this.presenter&&!this.paceRequests){let n=Math.max(this.presenter.pending>=2?4:0,this.minimumFrameMs-(performance.now()-this.lastRequest));this.timer=setTimeout(()=>e(performance.now()),n)}else this.raf=requestAnimationFrame(e)}receive(e){if(e.type==="ready")this.info=e,this.ready=!0,this.onStatus(e),this.schedule();else if(e.type==="compiled")this.onCompile(e);else if(e.type==="error")(e.request==="frame"||e.request==="init")&&(this.busy=!1,this.stop()),this.onError(e.message,e);else if(e.type==="frame"){if(this.busy=!1,this.buffer=e.buffer,!e.cancelled&&e.generation===this.generation){let n=performance.now();if(this.presenter)try{this.presenter.stats&&(this.presenter.stats.renderCpuMs=e.renderMs),this.presenter.submit(e)}catch(i){this.stop(),this.onError(i.message);return}else(this.canvas.width!==e.width||this.canvas.height!==e.height)&&(this.canvas.width=e.width,this.canvas.height=e.height),this.context.putImageData(new ImageData(new Uint8ClampedArray(e.buffer),e.width,e.height),0,0);this.onStatus({...this.info,...e,presentMs:performance.now()-n})}this.schedule()}}destroy(){return this.disposing?this.disposing:(this.stop(),this.buffer=void 0,this.ready=!1,this.disposing=new Promise(e=>{let n=()=>{clearTimeout(i),this.worker.onmessage=null,this.worker.onerror=null,this.worker.terminate(),e()},i=setTimeout(n,3e3);this.worker.onmessage=({data:t})=>{t.type==="disposed"&&n()},this.worker.onerror=n,this.worker.postMessage({type:"dispose"})}),this.disposing)}};var g2=`struct type_u002e_Uniforms {
    size: vec4<u32>,
    dispatch: vec4<u32>,
    source: vec4<u32>,
    draw: vec4<u32>,
    seeds: vec4<u32>,
    eye: vec4<f32>,
    forward: vec4<f32>,
    right: vec4<f32>,
    up: vec4<f32>,
    moon: vec4<f32>,
    anchor: vec4<f32>,
    shadow_right: vec4<f32>,
    shadow_up: vec4<f32>,
    settings: vec4<f32>,
    fog_ambient: vec4<f32>,
    fog_light: vec4<f32>,
    paper: vec4<f32>,
    haze: vec4<f32>,
    light_position: array<vec4<f32>, 8>,
    light_normal: array<vec4<f32>, 8>,
    light_power: array<vec4<f32>, 8>,
}

struct type_u002e_StructuredBuffer_u002e_v4float {
    member: array<vec4<f32>>,
}

struct type_u002e_StructuredBuffer_u002e_uint {
    member: array<u32>,
}

struct type_u002e_RWStructuredBuffer_u002e_v4float {
    member: array<vec4<f32>>,
}

@group(2) @binding(0) 
var<uniform> Uniforms: type_u002e_Uniforms;
@group(0) @binding(0) 
var<storage> image: type_u002e_StructuredBuffer_u002e_v4float;
@group(0) @binding(1) 
var<storage> auxiliary: type_u002e_StructuredBuffer_u002e_v4float;
@group(0) @binding(2) 
var<storage> shadow_map: type_u002e_StructuredBuffer_u002e_uint;
@group(1) @binding(0) 
var<storage, read_write> output: type_u002e_RWStructuredBuffer_u002e_v4float;
var<private> global: vec3<u32>;

fn main_1() {
    var local: vec4<f32>;
    var local_1: vec4<f32>;
    var local_2: vec4<f32>;
    var local_3: vec4<f32>;
    var phi_226_: vec2<f32>;
    var phi_278_: bool;
    var phi_281_: f32;
    var phi_282_: f32;
    var phi_307_: bool;
    var phi_310_: f32;
    var phi_312_: vec3<f32>;
    var phi_314_: i32;
    var phi_316_: vec4<f32>;
    var phi_333_: bool;
    var phi_492_: f32;
    var phi_497_: vec3<f32>;
    var phi_500_: u32;
    var local_4: vec3<f32>;
    var phi_531_: f32;
    var phi_532_: vec3<f32>;
    var phi_317_: vec4<f32>;
    var phi_537_: vec3<f32>;
    var phi_538_: f32;
    var phi_696_: f32;
    var phi_701_: vec3<f32>;
    var phi_704_: u32;
    var local_5: vec3<f32>;
    var phi_311_: f32;
    var phi_313_: vec3<f32>;
    var local_6: vec3<f32>;
    var local_7: vec3<f32>;
    var local_8: vec3<f32>;
    var local_9: f32;
    var local_10: bool;
    var local_11: vec4<f32>;
    var phi_742_: vec4<f32>;
    var phi_743_: vec4<f32>;
    var local_12: vec2<f32>;
    var local_13: f32;
    var phi_783_: vec4<f32>;
    var phi_784_: vec4<f32>;
    var phi_790_: vec4<f32>;
    var phi_793_: vec4<f32>;
    var phi_795_: f32;
    var phi_797_: vec3<f32>;
    var phi_799_: i32;
    var phi_796_: f32;
    var phi_791_: vec4<f32>;
    var phi_794_: vec4<f32>;
    var phi_798_: vec3<f32>;
    var phi_810_: i32;
    var phi_823_: bool;
    var phi_828_: bool;
    var phi_834_: bool;
    var phi_839_: bool;
    var phi_845_: bool;
    var phi_876_: bool;
    var phi_893_: bool;
    var phi_915_: vec4<f32>;
    var phi_916_: vec4<f32>;
    var phi_805_: f32;
    var phi_807_: vec4<f32>;
    var phi_808_: vec4<f32>;
    var phi_809_: vec3<f32>;
    var phi_918_: vec4<f32>;
    var phi_919_: vec4<f32>;
    var phi_920_: f32;
    var phi_921_: vec3<f32>;
    var phi_949_: bool;
    var phi_985_: vec3<f32>;
    var phi_988_: i32;
    var phi_986_: vec3<f32>;
    var phi_996_: i32;
    var local_14: vec3<f32>;
    var phi_1057_: vec3<f32>;
    var phi_1060_: i32;
    var phi_1058_: vec3<f32>;
    var phi_1068_: i32;
    var local_15: vec3<f32>;
    var phi_1100_: vec4<f32>;
    var phi_1136_: vec3<f32>;
    var phi_1168_: vec3<f32>;
    var phi_1201_: vec3<f32>;
    var phi_1234_: vec3<f32>;
    var phi_1241_: vec4<f32>;
    var phi_1472_: vec4<f32>;
    var phi_1677_: vec4<f32>;
    var phi_1883_: vec4<f32>;
    var phi_2085_: f32;
    var phi_2104_: vec4<f32>;
    var local_16: f32;
    var local_17: f32;
    var phi_2128_: f32;
    var local_18: f32;
    var local_19: f32;
    var phi_2147_: vec4<f32>;
    var local_20: f32;
    var local_21: f32;
    var phi_2175_: f32;
    var local_22: f32;
    var local_23: f32;
    var phi_2194_: vec4<f32>;
    var local_24: f32;
    var local_25: f32;
    var phi_2216_: f32;
    var local_26: f32;
    var local_27: f32;
    var phi_2235_: vec4<f32>;
    var phi_2245_: vec3<f32>;
    var phi_2250_: vec4<f32>;
    var phi_2315_: f32;
    var phi_2334_: vec4<f32>;
    var local_28: f32;
    var local_29: f32;
    var phi_2358_: f32;
    var local_30: f32;
    var local_31: f32;
    var phi_2377_: vec4<f32>;
    var local_32: f32;
    var local_33: f32;
    var phi_2405_: f32;
    var local_34: f32;
    var local_35: f32;
    var phi_2424_: vec4<f32>;
    var local_36: f32;
    var local_37: f32;
    var phi_2446_: f32;
    var local_38: f32;
    var local_39: f32;
    var phi_2465_: vec4<f32>;
    var phi_2475_: vec3<f32>;
    var phi_2480_: vec4<f32>;
    var phi_2546_: f32;
    var phi_2565_: vec4<f32>;
    var local_40: f32;
    var local_41: f32;
    var phi_2589_: f32;
    var local_42: f32;
    var local_43: f32;
    var phi_2608_: vec4<f32>;
    var local_44: f32;
    var local_45: f32;
    var phi_2636_: f32;
    var local_46: f32;
    var local_47: f32;
    var phi_2655_: vec4<f32>;
    var local_48: f32;
    var local_49: f32;
    var phi_2677_: f32;
    var local_50: f32;
    var local_51: f32;
    var phi_2696_: vec4<f32>;
    var phi_2706_: vec3<f32>;
    var phi_2711_: vec4<f32>;
    var phi_2777_: f32;
    var phi_2796_: vec4<f32>;
    var local_52: f32;
    var local_53: f32;
    var phi_2820_: f32;
    var local_54: f32;
    var local_55: f32;
    var phi_2839_: vec4<f32>;
    var local_56: f32;
    var local_57: f32;
    var phi_2867_: f32;
    var local_58: f32;
    var local_59: f32;
    var phi_2886_: vec4<f32>;
    var local_60: f32;
    var local_61: f32;
    var phi_2908_: f32;
    var local_62: f32;
    var local_63: f32;
    var phi_2927_: vec4<f32>;
    var phi_2937_: vec3<f32>;
    var phi_2942_: vec4<f32>;
    var phi_3013_: f32;
    var phi_3032_: vec4<f32>;
    var local_64: f32;
    var local_65: f32;
    var phi_3056_: f32;
    var local_66: f32;
    var local_67: f32;
    var phi_3075_: vec4<f32>;
    var local_68: f32;
    var local_69: f32;
    var phi_3103_: f32;
    var local_70: f32;
    var local_71: f32;
    var phi_3122_: vec4<f32>;
    var local_72: f32;
    var local_73: f32;
    var phi_3144_: f32;
    var local_74: f32;
    var local_75: f32;
    var phi_3163_: vec4<f32>;
    var phi_3173_: vec3<f32>;
    var phi_3178_: vec4<f32>;
    var phi_3242_: f32;
    var phi_3261_: vec4<f32>;
    var local_76: f32;
    var local_77: f32;
    var phi_3285_: f32;
    var local_78: f32;
    var local_79: f32;
    var phi_3304_: vec4<f32>;
    var local_80: f32;
    var local_81: f32;
    var phi_3332_: f32;
    var local_82: f32;
    var local_83: f32;
    var phi_3351_: vec4<f32>;
    var local_84: f32;
    var local_85: f32;
    var phi_3373_: f32;
    var local_86: f32;
    var local_87: f32;
    var phi_3392_: vec4<f32>;
    var phi_3402_: vec3<f32>;
    var phi_3407_: vec4<f32>;
    var phi_3472_: f32;
    var phi_3491_: vec4<f32>;
    var local_88: f32;
    var local_89: f32;
    var phi_3515_: f32;
    var local_90: f32;
    var local_91: f32;
    var phi_3534_: vec4<f32>;
    var local_92: f32;
    var local_93: f32;
    var phi_3562_: f32;
    var local_94: f32;
    var local_95: f32;
    var phi_3581_: vec4<f32>;
    var local_96: f32;
    var local_97: f32;
    var phi_3603_: f32;
    var local_98: f32;
    var local_99: f32;
    var phi_3622_: vec4<f32>;
    var phi_3632_: vec3<f32>;
    var phi_3637_: vec4<f32>;
    var phi_3702_: f32;
    var phi_3721_: vec4<f32>;
    var local_100: f32;
    var local_101: f32;
    var phi_3745_: f32;
    var local_102: f32;
    var local_103: f32;
    var phi_3764_: vec4<f32>;
    var local_104: f32;
    var local_105: f32;
    var phi_3792_: f32;
    var local_106: f32;
    var local_107: f32;
    var phi_3811_: vec4<f32>;
    var local_108: f32;
    var local_109: f32;
    var phi_3833_: f32;
    var local_110: f32;
    var local_111: f32;
    var phi_3852_: vec4<f32>;
    var phi_3862_: vec3<f32>;
    var phi_3867_: vec4<f32>;
    var phi_3938_: f32;
    var phi_3957_: vec4<f32>;
    var local_112: f32;
    var local_113: f32;
    var phi_3981_: f32;
    var local_114: f32;
    var local_115: f32;
    var phi_4000_: vec4<f32>;
    var local_116: f32;
    var local_117: f32;
    var phi_4028_: f32;
    var local_118: f32;
    var local_119: f32;
    var phi_4047_: vec4<f32>;
    var local_120: f32;
    var local_121: f32;
    var phi_4069_: f32;
    var local_122: f32;
    var local_123: f32;
    var phi_4088_: vec4<f32>;
    var phi_4098_: vec3<f32>;
    var phi_4103_: vec4<f32>;
    var phi_4167_: f32;
    var phi_4186_: vec4<f32>;
    var local_124: f32;
    var local_125: f32;
    var phi_4210_: f32;
    var local_126: f32;
    var local_127: f32;
    var phi_4229_: vec4<f32>;
    var local_128: f32;
    var local_129: f32;
    var phi_4257_: f32;
    var local_130: f32;
    var local_131: f32;
    var phi_4276_: vec4<f32>;
    var local_132: f32;
    var local_133: f32;
    var phi_4298_: f32;
    var local_134: f32;
    var local_135: f32;
    var phi_4317_: vec4<f32>;
    var phi_4327_: vec3<f32>;
    var phi_4332_: vec4<f32>;
    var phi_4397_: f32;
    var phi_4416_: vec4<f32>;
    var local_136: f32;
    var local_137: f32;
    var phi_4440_: f32;
    var local_138: f32;
    var local_139: f32;
    var phi_4459_: vec4<f32>;
    var local_140: f32;
    var local_141: f32;
    var phi_4487_: f32;
    var local_142: f32;
    var local_143: f32;
    var phi_4506_: vec4<f32>;
    var local_144: f32;
    var local_145: f32;
    var phi_4528_: f32;
    var local_146: f32;
    var local_147: f32;
    var phi_4547_: vec4<f32>;
    var phi_4557_: vec3<f32>;
    var phi_4562_: vec4<f32>;
    var phi_4627_: f32;
    var phi_4646_: vec4<f32>;
    var local_148: f32;
    var local_149: f32;
    var phi_4670_: f32;
    var local_150: f32;
    var local_151: f32;
    var phi_4689_: vec4<f32>;
    var local_152: f32;
    var local_153: f32;
    var phi_4717_: f32;
    var local_154: f32;
    var local_155: f32;
    var phi_4736_: vec4<f32>;
    var local_156: f32;
    var local_157: f32;
    var phi_4758_: f32;
    var local_158: f32;
    var local_159: f32;
    var phi_4777_: vec4<f32>;
    var phi_4787_: vec3<f32>;
    var phi_4792_: vec4<f32>;
    var phi_4863_: f32;
    var phi_4882_: vec4<f32>;
    var local_160: f32;
    var local_161: f32;
    var phi_4906_: f32;
    var local_162: f32;
    var local_163: f32;
    var phi_4925_: vec4<f32>;
    var local_164: f32;
    var local_165: f32;
    var phi_4953_: f32;
    var local_166: f32;
    var local_167: f32;
    var phi_4972_: vec4<f32>;
    var local_168: f32;
    var local_169: f32;
    var phi_4994_: f32;
    var local_170: f32;
    var local_171: f32;
    var phi_5013_: vec4<f32>;
    var phi_5023_: vec3<f32>;
    var phi_5028_: vec4<f32>;
    var phi_5092_: f32;
    var phi_5111_: vec4<f32>;
    var local_172: f32;
    var local_173: f32;
    var phi_5135_: f32;
    var local_174: f32;
    var local_175: f32;
    var phi_5154_: vec4<f32>;
    var local_176: f32;
    var local_177: f32;
    var phi_5182_: f32;
    var local_178: f32;
    var local_179: f32;
    var phi_5201_: vec4<f32>;
    var local_180: f32;
    var local_181: f32;
    var phi_5223_: f32;
    var local_182: f32;
    var local_183: f32;
    var phi_5242_: vec4<f32>;
    var phi_5252_: vec3<f32>;
    var phi_5257_: vec4<f32>;
    var phi_5322_: f32;
    var phi_5341_: vec4<f32>;
    var local_184: f32;
    var local_185: f32;
    var phi_5365_: f32;
    var local_186: f32;
    var local_187: f32;
    var phi_5384_: vec4<f32>;
    var local_188: f32;
    var local_189: f32;
    var phi_5412_: f32;
    var local_190: f32;
    var local_191: f32;
    var phi_5431_: vec4<f32>;
    var local_192: f32;
    var local_193: f32;
    var phi_5453_: f32;
    var local_194: f32;
    var local_195: f32;
    var phi_5472_: vec4<f32>;
    var phi_5482_: vec3<f32>;
    var phi_5487_: vec4<f32>;
    var phi_5552_: f32;
    var phi_5571_: vec4<f32>;
    var local_196: f32;
    var local_197: f32;
    var phi_5595_: f32;
    var local_198: f32;
    var local_199: f32;
    var phi_5614_: vec4<f32>;
    var local_200: f32;
    var local_201: f32;
    var phi_5642_: f32;
    var local_202: f32;
    var local_203: f32;
    var phi_5661_: vec4<f32>;
    var local_204: f32;
    var local_205: f32;
    var phi_5683_: f32;
    var local_206: f32;
    var local_207: f32;
    var phi_5702_: vec4<f32>;
    var phi_5712_: vec3<f32>;
    var phi_5717_: vec4<f32>;
    var phi_5786_: f32;
    var phi_5805_: vec4<f32>;
    var local_208: f32;
    var local_209: f32;
    var phi_5829_: f32;
    var local_210: f32;
    var local_211: f32;
    var phi_5848_: vec4<f32>;
    var local_212: f32;
    var local_213: f32;
    var phi_5876_: f32;
    var local_214: f32;
    var local_215: f32;
    var phi_5895_: vec4<f32>;
    var local_216: f32;
    var local_217: f32;
    var phi_5917_: f32;
    var local_218: f32;
    var local_219: f32;
    var phi_5936_: vec4<f32>;
    var phi_5946_: vec3<f32>;
    var local_220: u32;
    var local_221: bool;
    var phi_6003_: f32;
    var phi_6022_: vec4<f32>;
    var local_222: f32;
    var local_223: f32;
    var phi_6046_: f32;
    var local_224: f32;
    var local_225: f32;
    var phi_6065_: vec4<f32>;
    var local_226: f32;
    var local_227: f32;
    var phi_6093_: f32;
    var local_228: f32;
    var local_229: f32;
    var phi_6112_: vec4<f32>;
    var local_230: f32;
    var local_231: f32;
    var phi_6134_: f32;
    var local_232: f32;
    var local_233: f32;
    var phi_6153_: vec4<f32>;
    var phi_6163_: vec3<f32>;
    var local_234: u32;
    var local_235: bool;
    var phi_6223_: f32;
    var phi_6242_: vec4<f32>;
    var local_236: f32;
    var local_237: f32;
    var phi_6266_: f32;
    var local_238: f32;
    var local_239: f32;
    var phi_6285_: vec4<f32>;
    var local_240: f32;
    var local_241: f32;
    var phi_6313_: f32;
    var local_242: f32;
    var local_243: f32;
    var phi_6332_: vec4<f32>;
    var local_244: f32;
    var local_245: f32;
    var phi_6354_: f32;
    var local_246: f32;
    var local_247: f32;
    var phi_6373_: vec4<f32>;
    var phi_6383_: vec3<f32>;
    var local_248: u32;
    var local_249: u32;
    var local_250: bool;
    var phi_6436_: f32;
    var phi_6455_: vec4<f32>;
    var local_251: f32;
    var local_252: f32;
    var phi_6479_: f32;
    var local_253: f32;
    var local_254: f32;
    var phi_6498_: vec4<f32>;
    var local_255: f32;
    var local_256: f32;
    var phi_6526_: f32;
    var local_257: f32;
    var local_258: f32;
    var phi_6545_: vec4<f32>;
    var local_259: f32;
    var local_260: f32;
    var phi_6567_: f32;
    var local_261: f32;
    var local_262: f32;
    var phi_6586_: vec4<f32>;
    var phi_6596_: vec3<f32>;
    var phi_6605_: vec4<f32>;
    var phi_6606_: vec4<f32>;
    var local_263: bool;
    var local_264: f32;
    var local_265: vec3<f32>;
    var local_266: i32;
    var local_267: vec4<f32>;
    var local_268: vec4<f32>;
    var local_269: vec4<f32>;
    var local_270: f32;
    var local_271: vec3<f32>;
    var local_272: vec4<f32>;
    var local_273: vec4<f32>;
    var local_274: f32;
    var local_275: vec3<f32>;
    var local_276: vec3<f32>;
    var local_277: vec3<f32>;

    let _e97 = global;
    switch bitcast<i32>(0u) {
        default: {
            let _e99 = _e97.xy;
            let _e101 = Uniforms.size;
            let _e102 = _e101.zw;
            if any((_e99 >= _e102)) {
                break;
            }
            let _e108 = Uniforms.dispatch[0i];
            let _e112 = Uniforms.size[2i];
            let _e115 = ((_e97.y * _e112) + _e97.x);
            if (_e108 == 1u) {
                switch bitcast<i32>(0u) {
                    default: {
                        let _e121 = Uniforms.draw[3i];
                        if ((_e121 & 8u) != 0u) {
                            let _e190 = Uniforms.settings;
                            phi_226_ = _e190.wz;
                        } else {
                            let _e128 = Uniforms.source;
                            let _e129 = _e128.xy;
                            let _e132 = Uniforms.draw;
                            let _e138 = (bitcast<vec2<i32>>(_e129) - vec2<i32>(1i, 1i));
                            let _e140 = vec2<i32>(floor((((((vec2<f32>(_e99) * 2f) + vec2<f32>(1f, 1f)) * vec2<f32>(_e129)) / vec2<f32>(_e132.xy)) - vec2<f32>(0.5f, 0.5f))));
                            let _e141 = clamp(_e140, vec2<i32>(0i, 0i), _e138);
                            let _e143 = clamp((_e140 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e138);
                            let _e148 = Uniforms.source[0i];
                            let _e149 = (bitcast<u32>(_e141.y) * _e148);
                            let _e151 = bitcast<u32>(_e141.x);
                            let _e156 = image.member[(_e149 + _e151)][3i];
                            let _e158 = bitcast<u32>(_e143.x);
                            let _e163 = image.member[(_e149 + _e158)][3i];
                            let _e166 = (bitcast<u32>(_e143.y) * _e148);
                            let _e171 = image.member[(_e166 + _e151)][3i];
                            let _e176 = image.member[(_e166 + _e158)][3i];
                            let _e186 = Uniforms.settings[2i];
                            phi_226_ = min(vec2<f32>(min(min(_e156, _e163), min(_e171, _e176)), max(max(_e156, _e163), max(_e171, _e176))), vec2(_e186));
                        }
                        let _e193 = phi_226_;
                        let _e194 = vec2<f32>(_e99);
                        let _e197 = Uniforms.draw;
                        let _e202 = (((((_e194 * 2f) + vec2<f32>(1f, 1f)) / vec2<f32>(_e197.xy)) * 2f) - vec2<f32>(1f, 1f));
                        let _e204 = Uniforms.forward;
                        let _e207 = Uniforms.right;
                        let _e213 = Uniforms.up;
                        let _e218 = normalize(((_e204.xyz + (_e207.xyz * _e202.x)) - (_e213.xyz * _e202.y)));
                        let _e221 = Uniforms.haze[2i];
                        local_12 = _e193;
                        local_13 = _e193.y;
                        if (abs(_e218.y) < 0.000001f) {
                            let _e239 = Uniforms.eye[1i];
                            phi_278_ = true;
                            if !((_e239 < -0.08f)) {
                                phi_278_ = (_e239 > _e221);
                            }
                            let _e244 = phi_278_;
                            if _e244 {
                                phi_742_ = vec4<f32>(0f, 0f, 0f, 1f);
                                phi_743_ = vec4<f32>(0f, 0f, 0f, 1f);
                                break;
                            }
                            phi_281_ = 0f;
                            phi_282_ = _e193.y;
                        } else {
                            let _e228 = Uniforms.eye[1i];
                            let _e230 = ((-0.08f - _e228) / _e218.y);
                            let _e232 = ((_e221 - _e228) / _e218.y);
                            phi_281_ = max(0f, min(_e230, _e232));
                            phi_282_ = min(_e193.y, max(_e230, _e232));
                        }
                        let _e246 = phi_281_;
                        let _e248 = phi_282_;
                        if (_e248 <= _e246) {
                            phi_742_ = vec4<f32>(0f, 0f, 0f, 1f);
                            phi_743_ = vec4<f32>(0f, 0f, 0f, 1f);
                            break;
                        }
                        let _e252 = Uniforms.haze[3i];
                        let _e255 = Uniforms.moon;
                        let _e256 = _e255.xyz;
                        let _e259 = fma((_e252 * -2f), dot(_e218, _e256), fma(_e252, _e252, 1f));
                        let _e264 = (fma(-(_e252), _e252, 1f) / (_e259 * sqrt(_e259)));
                        let _e268 = fract((52.982918f * fract(dot(_e194, vec2<f32>(0.06711056f, 0.00583715f)))));
                        phi_307_ = (_e193.x <= _e246);
                        phi_310_ = 1f;
                        phi_312_ = vec3<f32>(0f, 0f, 0f);
                        phi_314_ = 0i;
                        phi_316_ = vec4<f32>(0f, 0f, 0f, 1f);
                        loop {
                            let _e272 = phi_307_;
                            let _e274 = phi_310_;
                            let _e276 = phi_312_;
                            let _e278 = phi_314_;
                            let _e280 = phi_316_;
                            local_6 = _e276;
                            local_7 = _e276;
                            local_8 = _e276;
                            local_9 = _e274;
                            local_10 = _e272;
                            local_11 = _e280;
                            if (_e278 < 24i) {
                                let _e283 = (f32(_e278) * 0.041666668f);
                                let _e284 = (_e278 + 1i);
                                let _e286 = (f32(_e284) * 0.041666668f);
                                let _e288 = mix(_e246, _e248, (_e283 * _e283));
                                let _e290 = mix(_e246, _e248, (_e286 * _e286));
                                local_266 = _e284;
                                phi_333_ = false;
                                if !(_e272) {
                                    phi_333_ = (_e290 >= _e193.x);
                                }
                                let _e294 = phi_333_;
                                phi_317_ = _e280;
                                phi_537_ = _e276;
                                phi_538_ = _e274;
                                if _e294 {
                                    switch bitcast<i32>(0u) {
                                        default: {
                                            if (_e193.x <= _e288) {
                                                phi_531_ = _e274;
                                                phi_532_ = _e276;
                                                break;
                                            }
                                            let _e298 = Uniforms.eye;
                                            let _e302 = (_e298.xyz + (_e218 * mix(_e288, _e193.x, _e268)));
                                            let _e315 = Uniforms.haze[0i];
                                            let _e319 = Uniforms.haze[1i];
                                            let _e332 = exp((-((((_e315 * fma(0.13f, sin(fma(1.11f, _e302.z, (_e302.x * -0.56f))), fma(0.17f, sin(fma(0.72f, _e302.x, (0.41f * _e302.z))), 0.7f))) * exp((-(_e319) * max(_e302.y, 0f)))) * smoothstep(0f, 0.85f, (_e221 - _e302.y)))) * (_e193.x - _e288)));
                                            let _e333 = (1f - _e332);
                                            if (_e333 <= 0.000001f) {
                                                phi_531_ = _e274;
                                                phi_532_ = _e276;
                                                break;
                                            }
                                            let _e336 = Uniforms.fog_ambient;
                                            let _e339 = Uniforms.fog_light;
                                            switch bitcast<i32>(0u) {
                                                default: {
                                                    let _e344 = Uniforms.seeds[3i];
                                                    let _e346 = Uniforms.anchor;
                                                    let _e348 = (_e302 - _e346.xyz);
                                                    let _e350 = Uniforms.shadow_right;
                                                    let _e354 = Uniforms.shadow_up;
                                                    let _e360 = Uniforms.anchor[3i];
                                                    let _e362 = (vec2<f32>(dot(_e348, _e350.xyz), dot(_e348, _e354.xyz)) / vec2(_e360));
                                                    let _e367 = max(abs(_e362.x), abs(_e362.y));
                                                    if (_e367 >= 1f) {
                                                        phi_492_ = 1f;
                                                        break;
                                                    }
                                                    let _e373 = ((((_e362 * 0.5f) + vec2<f32>(0.5f, 0.5f)) * f32(_e344)) - vec2<f32>(0.5f, 0.5f));
                                                    let _e374 = floor(_e373);
                                                    let _e375 = vec2<i32>(_e374);
                                                    let _e376 = (_e373 - _e374);
                                                    let _e379 = Uniforms.moon[3i];
                                                    let _e382 = ((_e379 - dot(_e348, _e256)) - 0.06f);
                                                    let _e385 = vec2((bitcast<i32>(_e344) - 1i));
                                                    let _e386 = clamp(_e375, vec2<i32>(0i, 0i), _e385);
                                                    let _e395 = shadow_map.member[((bitcast<u32>(_e386.y) * _e344) + bitcast<u32>(_e386.x))];
                                                    let _e401 = clamp((_e375 + vec2<i32>(1i, 0i)), vec2<i32>(0i, 0i), _e385);
                                                    let _e410 = shadow_map.member[((bitcast<u32>(_e401.y) * _e344) + bitcast<u32>(_e401.x))];
                                                    let _e416 = clamp((_e375 + vec2<i32>(0i, 1i)), vec2<i32>(0i, 0i), _e385);
                                                    let _e425 = shadow_map.member[((bitcast<u32>(_e416.y) * _e344) + bitcast<u32>(_e416.x))];
                                                    let _e431 = clamp((_e375 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e385);
                                                    let _e440 = shadow_map.member[((bitcast<u32>(_e431.y) * _e344) + bitcast<u32>(_e431.x))];
                                                    phi_492_ = mix(mix(mix(f32(select(0i, 1i, (bitcast<f32>(_e395) >= _e382))), f32(select(0i, 1i, (bitcast<f32>(_e410) >= _e382))), _e376.x), mix(f32(select(0i, 1i, (bitcast<f32>(_e425) >= _e382))), f32(select(0i, 1i, (bitcast<f32>(_e440) >= _e382))), _e376.x), _e376.y), 1f, smoothstep(0.86f, 1f, _e367));
                                                    break;
                                                }
                                            }
                                            let _e453 = phi_492_;
                                            phi_497_ = (_e336.xyz + (_e339.xyz * (_e264 * _e453)));
                                            phi_500_ = 0u;
                                            loop {
                                                let _e458 = phi_497_;
                                                let _e460 = phi_500_;
                                                let _e463 = Uniforms.dispatch[3i];
                                                local_4 = _e458;
                                                if (_e460 < _e463) {
                                                    continue;
                                                } else {
                                                    break;
                                                }
                                                continuing {
                                                    let _e467 = Uniforms.light_position[_e460];
                                                    let _e469 = (_e302 - _e467.xyz);
                                                    let _e470 = dot(_e469, _e469);
                                                    let _e473 = Uniforms.light_normal[_e460];
                                                    let _e482 = Uniforms.light_power[_e460];
                                                    let _e487 = Uniforms.light_position[_e460][3i];
                                                    phi_497_ = (_e458 + (_e482.xyz * (max(0f, (dot(_e469, _e473.xyz) / sqrt((_e470 + 0.0001f)))) / (_e470 + _e487))));
                                                    phi_500_ = (_e460 + 1u);
                                                }
                                            }
                                            let _e495 = local_4;
                                            phi_531_ = (_e274 * _e332);
                                            phi_532_ = (_e276 + (_e495 * (_e274 * _e333)));
                                            break;
                                        }
                                    }
                                    let _e500 = phi_531_;
                                    let _e502 = phi_532_;
                                    phi_317_ = vec4<f32>(_e502.x, _e502.y, _e502.z, _e500);
                                    phi_537_ = _e502;
                                    phi_538_ = _e500;
                                }
                                let _e508 = phi_317_;
                                let _e510 = phi_537_;
                                let _e512 = phi_538_;
                                let _e514 = select(_e288, _e193.x, _e294);
                                local_263 = select(_e272, true, _e294);
                                local_267 = _e508;
                                switch bitcast<i32>(0u) {
                                    default: {
                                        if (_e290 <= _e514) {
                                            phi_311_ = _e512;
                                            phi_313_ = _e510;
                                            break;
                                        }
                                        let _e518 = Uniforms.eye;
                                        let _e522 = (_e518.xyz + (_e218 * mix(_e514, _e290, _e268)));
                                        let _e535 = Uniforms.haze[0i];
                                        let _e539 = Uniforms.haze[1i];
                                        let _e552 = exp((-((((_e535 * fma(0.13f, sin(fma(1.11f, _e522.z, (_e522.x * -0.56f))), fma(0.17f, sin(fma(0.72f, _e522.x, (0.41f * _e522.z))), 0.7f))) * exp((-(_e539) * max(_e522.y, 0f)))) * smoothstep(0f, 0.85f, (_e221 - _e522.y)))) * (_e290 - _e514)));
                                        let _e553 = (1f - _e552);
                                        if (_e553 <= 0.000001f) {
                                            phi_311_ = _e512;
                                            phi_313_ = _e510;
                                            break;
                                        }
                                        let _e556 = Uniforms.fog_ambient;
                                        let _e559 = Uniforms.fog_light;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e564 = Uniforms.seeds[3i];
                                                let _e566 = Uniforms.anchor;
                                                let _e568 = (_e522 - _e566.xyz);
                                                let _e570 = Uniforms.shadow_right;
                                                let _e574 = Uniforms.shadow_up;
                                                let _e580 = Uniforms.anchor[3i];
                                                let _e582 = (vec2<f32>(dot(_e568, _e570.xyz), dot(_e568, _e574.xyz)) / vec2(_e580));
                                                let _e587 = max(abs(_e582.x), abs(_e582.y));
                                                if (_e587 >= 1f) {
                                                    phi_696_ = 1f;
                                                    break;
                                                }
                                                let _e593 = ((((_e582 * 0.5f) + vec2<f32>(0.5f, 0.5f)) * f32(_e564)) - vec2<f32>(0.5f, 0.5f));
                                                let _e594 = floor(_e593);
                                                let _e595 = vec2<i32>(_e594);
                                                let _e596 = (_e593 - _e594);
                                                let _e599 = Uniforms.moon[3i];
                                                let _e602 = ((_e599 - dot(_e568, _e256)) - 0.06f);
                                                let _e605 = vec2((bitcast<i32>(_e564) - 1i));
                                                let _e606 = clamp(_e595, vec2<i32>(0i, 0i), _e605);
                                                let _e615 = shadow_map.member[((bitcast<u32>(_e606.y) * _e564) + bitcast<u32>(_e606.x))];
                                                let _e621 = clamp((_e595 + vec2<i32>(1i, 0i)), vec2<i32>(0i, 0i), _e605);
                                                let _e630 = shadow_map.member[((bitcast<u32>(_e621.y) * _e564) + bitcast<u32>(_e621.x))];
                                                let _e636 = clamp((_e595 + vec2<i32>(0i, 1i)), vec2<i32>(0i, 0i), _e605);
                                                let _e645 = shadow_map.member[((bitcast<u32>(_e636.y) * _e564) + bitcast<u32>(_e636.x))];
                                                let _e651 = clamp((_e595 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e605);
                                                let _e660 = shadow_map.member[((bitcast<u32>(_e651.y) * _e564) + bitcast<u32>(_e651.x))];
                                                phi_696_ = mix(mix(mix(f32(select(0i, 1i, (bitcast<f32>(_e615) >= _e602))), f32(select(0i, 1i, (bitcast<f32>(_e630) >= _e602))), _e596.x), mix(f32(select(0i, 1i, (bitcast<f32>(_e645) >= _e602))), f32(select(0i, 1i, (bitcast<f32>(_e660) >= _e602))), _e596.x), _e596.y), 1f, smoothstep(0.86f, 1f, _e587));
                                                break;
                                            }
                                        }
                                        let _e673 = phi_696_;
                                        phi_701_ = (_e556.xyz + (_e559.xyz * (_e264 * _e673)));
                                        phi_704_ = 0u;
                                        loop {
                                            let _e678 = phi_701_;
                                            let _e680 = phi_704_;
                                            let _e683 = Uniforms.dispatch[3i];
                                            local_5 = _e678;
                                            if (_e680 < _e683) {
                                                continue;
                                            } else {
                                                break;
                                            }
                                            continuing {
                                                let _e687 = Uniforms.light_position[_e680];
                                                let _e689 = (_e522 - _e687.xyz);
                                                let _e690 = dot(_e689, _e689);
                                                let _e693 = Uniforms.light_normal[_e680];
                                                let _e702 = Uniforms.light_power[_e680];
                                                let _e707 = Uniforms.light_position[_e680][3i];
                                                phi_701_ = (_e678 + (_e702.xyz * (max(0f, (dot(_e689, _e693.xyz) / sqrt((_e690 + 0.0001f)))) / (_e690 + _e707))));
                                                phi_704_ = (_e680 + 1u);
                                            }
                                        }
                                        let _e715 = local_5;
                                        phi_311_ = (_e512 * _e552);
                                        phi_313_ = (_e510 + (_e715 * (_e512 * _e553)));
                                        break;
                                    }
                                }
                                let _e720 = phi_311_;
                                let _e722 = phi_313_;
                                local_264 = _e720;
                                local_265 = _e722;
                                continue;
                            } else {
                                break;
                            }
                            continuing {
                                let _e6957 = local_263;
                                phi_307_ = _e6957;
                                let _e6960 = local_264;
                                phi_310_ = _e6960;
                                let _e6963 = local_265;
                                phi_312_ = _e6963;
                                let _e6966 = local_266;
                                phi_314_ = _e6966;
                                let _e6969 = local_267;
                                phi_316_ = _e6969;
                            }
                        }
                        let _e724 = local_6;
                        let _e727 = local_7;
                        let _e730 = local_8;
                        let _e733 = local_9;
                        let _e734 = vec4<f32>(_e724.x, _e727.y, _e730.z, _e733);
                        let _e736 = local_10;
                        let _e740 = local_11;
                        phi_742_ = _e734;
                        phi_743_ = select(_e740, _e734, vec4(!(_e736)));
                        break;
                    }
                }
                let _e743 = phi_742_;
                let _e745 = phi_743_;
                let _e746 = (3u * _e115);
                output.member[_e746] = _e745;
                output.member[(_e746 + 1u)] = _e743;
                let _e753 = local_12;
                let _e756 = local_13;
                output.member[(_e746 + 2u)] = vec4<f32>(_e753.x, _e756, 0f, 0f);
                break;
            }
            if (_e108 == 0u) {
                let _e764 = Uniforms.size[0i];
                let _e767 = Uniforms.size[1i];
                let _e769 = ((_e97.y * _e764) + _e97.x);
                let _e772 = image.member[_e769];
                let _e775 = auxiliary.member[_e769];
                let _e778 = Uniforms.draw[3i];
                let _e780 = ((_e778 & 8u) != 0u);
                let _e781 = (_e764 * _e767);
                let _e782 = _e772.xyz;
                let _e783 = (_e782 * 4f);
                phi_783_ = vec4<f32>(0f, 0f, 0f, 0f);
                phi_784_ = vec4<f32>(0f, 0f, 0f, 0f);
                if _e780 {
                    let _e787 = image.member[(_e769 + _e781)];
                    let _e793 = image.member[(_e769 + (2u * _e781))];
                    phi_783_ = (_e793 * 4f);
                    phi_784_ = (_e787 * 4f);
                }
                let _e796 = phi_783_;
                let _e798 = phi_784_;
                phi_918_ = _e796;
                phi_919_ = _e798;
                phi_920_ = 4f;
                phi_921_ = _e783;
                if (_e775.w >= 0f) {
                    phi_790_ = _e796;
                    phi_793_ = _e798;
                    phi_795_ = 4f;
                    phi_797_ = _e783;
                    phi_799_ = -1i;
                    loop {
                        let _e802 = phi_790_;
                        let _e804 = phi_793_;
                        let _e806 = phi_795_;
                        let _e808 = phi_797_;
                        let _e810 = phi_799_;
                        local_272 = _e802;
                        local_273 = _e804;
                        local_274 = _e806;
                        local_275 = _e808;
                        if (_e810 <= 1i) {
                            phi_796_ = _e806;
                            phi_791_ = _e802;
                            phi_794_ = _e804;
                            phi_798_ = _e808;
                            phi_810_ = -1i;
                            loop {
                                let _e813 = phi_796_;
                                let _e815 = phi_791_;
                                let _e817 = phi_794_;
                                let _e819 = phi_798_;
                                let _e821 = phi_810_;
                                local_268 = _e815;
                                local_269 = _e817;
                                local_270 = _e813;
                                local_271 = _e819;
                                if (_e821 <= 1i) {
                                    let _e824 = (bitcast<i32>(_e97.x) + _e821);
                                    let _e826 = (bitcast<i32>(_e97.y) + _e810);
                                    phi_823_ = false;
                                    if (_e821 == 0i) {
                                        phi_823_ = (_e810 == 0i);
                                    }
                                    let _e830 = phi_823_;
                                    phi_828_ = true;
                                    if !(_e830) {
                                        phi_828_ = (_e824 < 0i);
                                    }
                                    let _e834 = phi_828_;
                                    phi_834_ = true;
                                    if !(_e834) {
                                        phi_834_ = (_e824 >= bitcast<i32>(_e764));
                                    }
                                    let _e839 = phi_834_;
                                    phi_839_ = true;
                                    if !(_e839) {
                                        phi_839_ = (_e826 < 0i);
                                    }
                                    let _e843 = phi_839_;
                                    phi_845_ = true;
                                    if !(_e843) {
                                        phi_845_ = (_e826 >= bitcast<i32>(_e767));
                                    }
                                    let _e848 = phi_845_;
                                    if _e848 {
                                        phi_805_ = _e813;
                                        phi_807_ = _e815;
                                        phi_808_ = _e817;
                                        phi_809_ = _e819;
                                        continue;
                                    }
                                    let _e852 = ((bitcast<u32>(_e826) * _e764) + bitcast<u32>(_e824));
                                    let _e855 = auxiliary.member[_e852];
                                    if (_e855.w != _e775.w) {
                                        phi_805_ = _e813;
                                        phi_807_ = _e815;
                                        phi_808_ = _e817;
                                        phi_809_ = _e819;
                                        continue;
                                    }
                                    let _e866 = image.member[_e852][3i];
                                    let _e870 = image.member[_e852][3i];
                                    let _e873 = (abs((_e866 - _e772.w)) / (1f + min(_e772.w, _e870)));
                                    phi_876_ = true;
                                    if !((dot(_e775.xyz, _e855.xyz) < 0.94f)) {
                                        phi_876_ = (_e873 > 0.025f);
                                    }
                                    let _e878 = phi_876_;
                                    if _e878 {
                                        phi_805_ = _e813;
                                        phi_807_ = _e815;
                                        phi_808_ = _e817;
                                        phi_809_ = _e819;
                                        continue;
                                    }
                                    let _e879 = image.member[_e852];
                                    let _e880 = _e879.xyz;
                                    let _e881 = (_e880 - _e782);
                                    let _e885 = ((0.12f + dot(_e782, vec3<f32>(0.2126f, 0.7152f, 0.0722f))) + dot(_e880, vec3<f32>(0.2126f, 0.7152f, 0.0722f)));
                                    phi_893_ = false;
                                    if (_e821 != 0i) {
                                        phi_893_ = (_e810 != 0i);
                                    }
                                    let _e892 = phi_893_;
                                    let _e898 = ((select(0.7f, 0.45f, _e892) * fma(-(_e873), 40f, 1f)) / fma(3f, (dot(_e881, _e881) / (_e885 * _e885)), 1f));
                                    phi_915_ = _e815;
                                    phi_916_ = _e817;
                                    if _e780 {
                                        let _e904 = image.member[(_e852 + _e781)];
                                        let _e911 = image.member[(_e852 + (2u * _e781))];
                                        phi_915_ = (_e815 + (_e911 * _e898));
                                        phi_916_ = (_e817 + (_e904 * _e898));
                                    }
                                    let _e915 = phi_915_;
                                    let _e917 = phi_916_;
                                    phi_805_ = (_e813 + _e898);
                                    phi_807_ = _e915;
                                    phi_808_ = _e917;
                                    phi_809_ = (_e819 + (_e880 * _e898));
                                    continue;
                                } else {
                                    break;
                                }
                                continuing {
                                    let _e920 = phi_805_;
                                    let _e922 = phi_807_;
                                    let _e924 = phi_808_;
                                    let _e926 = phi_809_;
                                    phi_796_ = _e920;
                                    phi_791_ = _e922;
                                    phi_794_ = _e924;
                                    phi_798_ = _e926;
                                    phi_810_ = (_e821 + 1i);
                                }
                            }
                            continue;
                        } else {
                            break;
                        }
                        continuing {
                            let _e7000 = local_268;
                            phi_790_ = _e7000;
                            let _e7003 = local_269;
                            phi_793_ = _e7003;
                            let _e7006 = local_270;
                            phi_795_ = _e7006;
                            let _e7009 = local_271;
                            phi_797_ = _e7009;
                            phi_799_ = (_e810 + 1i);
                        }
                    }
                    let _e7031 = local_272;
                    phi_918_ = _e7031;
                    let _e7034 = local_273;
                    phi_919_ = _e7034;
                    let _e7037 = local_274;
                    phi_920_ = _e7037;
                    let _e7040 = local_275;
                    phi_921_ = _e7040;
                }
                let _e930 = phi_918_;
                let _e932 = phi_919_;
                let _e934 = phi_920_;
                let _e936 = phi_921_;
                let _e938 = (_e936 / vec3(_e934));
                output.member[_e769] = vec4<f32>(_e938.x, _e938.y, _e938.z, _e772.w);
                if _e780 {
                    let _e946 = vec4(_e934);
                    output.member[(_e769 + _e781)] = (_e932 / _e946);
                    output.member[(_e769 + (2u * _e781))] = (_e930 / _e946);
                }
                break;
            }
            if (_e108 == 2u) {
                switch bitcast<i32>(0u) {
                    default: {
                        let _e1260 = Uniforms.source;
                        let _e1261 = _e1260.xy;
                        let _e1263 = (bitcast<vec2<i32>>(_e1261) - vec2<i32>(1i, 1i));
                        let _e1264 = vec2<f32>(_e99);
                        let _e1269 = (((_e1264 + vec2<f32>(0.5f, 0.5f)) * vec2<f32>(_e1261)) / vec2<f32>(_e102));
                        let _e1270 = (_e1269 - vec2<f32>(0.5f, 0.5f));
                        let _e1271 = floor(_e1270);
                        let _e1272 = vec2<i32>(_e1271);
                        let _e1273 = (_e1270 - _e1271);
                        let _e1274 = clamp(_e1272, vec2<i32>(0i, 0i), _e1263);
                        let _e1276 = clamp((_e1272 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e1263);
                        let _e1279 = min(vec2<u32>(_e1269), (_e1261 - vec2<u32>(1u, 1u)));
                        let _e1283 = Uniforms.source[0i];
                        let _e1290 = image.member[((_e1279.y * _e1283) + _e1279.x)][3i];
                        let _e1293 = Uniforms.draw[3i];
                        let _e1295 = ((_e1293 & 16u) != 0u);
                        if ((_e1293 & 8u) != 0u) {
                            if _e1295 {
                                let _e1332 = (1f - _e1273.x);
                                let _e1348 = (vec4<f32>(((_e1332 * _e1332) * _e1332), fma(((3f * _e1273.x) * _e1273.x), _e1273.x, fma((_e1273.x * -6f), _e1273.x, 4f)), fma(((3f * _e1332) * _e1332), _e1332, fma((_e1332 * -6f), _e1332, 4f)), ((_e1273.x * _e1273.x) * _e1273.x)) * vec4<f32>(0.16666667f, 0.16666667f, 0.16666667f, 0.16666667f));
                                let _e1350 = (1f - _e1273.y);
                                let _e1366 = (vec4<f32>(((_e1350 * _e1350) * _e1350), fma(((3f * _e1273.y) * _e1273.y), _e1273.y, fma((_e1273.y * -6f), _e1273.y, 4f)), fma(((3f * _e1350) * _e1350), _e1350, fma((_e1350 * -6f), _e1350, 4f)), ((_e1273.y * _e1273.y) * _e1273.y)) * vec4<f32>(0.16666667f, 0.16666667f, 0.16666667f, 0.16666667f));
                                let _e1372 = clamp((vec4(_e1272.x) + vec4<i32>(-1i, 0i, 1i, 2i)), vec4<i32>(0i, 0i, 0i, 0i), vec4(_e1263.x));
                                let _e1378 = clamp((vec4(_e1272.y) + vec4<i32>(-1i, 0i, 1i, 2i)), vec4<i32>(0i, 0i, 0i, 0i), vec4(_e1263.y));
                                let _e1381 = (bitcast<u32>(_e1378.x) * _e1283);
                                let _e1383 = bitcast<u32>(_e1372.x);
                                let _e1387 = image.member[(_e1381 + _e1383)];
                                let _e1391 = bitcast<u32>(_e1372.y);
                                let _e1395 = image.member[(_e1381 + _e1391)];
                                let _e1400 = bitcast<u32>(_e1372.z);
                                let _e1404 = image.member[(_e1381 + _e1400)];
                                let _e1409 = bitcast<u32>(_e1372.w);
                                let _e1413 = image.member[(_e1381 + _e1409)];
                                let _e1421 = (bitcast<u32>(_e1378.y) * _e1283);
                                let _e1425 = image.member[(_e1421 + _e1383)];
                                let _e1430 = image.member[(_e1421 + _e1391)];
                                let _e1436 = image.member[(_e1421 + _e1400)];
                                let _e1442 = image.member[(_e1421 + _e1409)];
                                let _e1450 = (bitcast<u32>(_e1378.z) * _e1283);
                                let _e1454 = image.member[(_e1450 + _e1383)];
                                let _e1459 = image.member[(_e1450 + _e1391)];
                                let _e1465 = image.member[(_e1450 + _e1400)];
                                let _e1471 = image.member[(_e1450 + _e1409)];
                                let _e1479 = (bitcast<u32>(_e1378.w) * _e1283);
                                let _e1483 = image.member[(_e1479 + _e1383)];
                                let _e1488 = image.member[(_e1479 + _e1391)];
                                let _e1494 = image.member[(_e1479 + _e1400)];
                                let _e1500 = image.member[(_e1479 + _e1409)];
                                phi_1472_ = ((((((((_e1387 * _e1348.x) + (_e1395 * _e1348.y)) + (_e1404 * _e1348.z)) + (_e1413 * _e1348.w)) * _e1366.x) + (((((_e1425 * _e1348.x) + (_e1430 * _e1348.y)) + (_e1436 * _e1348.z)) + (_e1442 * _e1348.w)) * _e1366.y)) + (((((_e1454 * _e1348.x) + (_e1459 * _e1348.y)) + (_e1465 * _e1348.z)) + (_e1471 * _e1348.w)) * _e1366.z)) + (((((_e1483 * _e1348.x) + (_e1488 * _e1348.y)) + (_e1494 * _e1348.z)) + (_e1500 * _e1348.w)) * _e1366.w));
                            } else {
                                let _e1300 = (bitcast<u32>(_e1274.y) * _e1283);
                                let _e1302 = bitcast<u32>(_e1274.x);
                                let _e1306 = image.member[(_e1300 + _e1302)];
                                let _e1308 = bitcast<u32>(_e1276.x);
                                let _e1312 = image.member[(_e1300 + _e1308)];
                                let _e1314 = vec4(_e1273.x);
                                let _e1318 = (bitcast<u32>(_e1276.y) * _e1283);
                                let _e1322 = image.member[(_e1318 + _e1302)];
                                let _e1326 = image.member[(_e1318 + _e1308)];
                                phi_1472_ = mix(mix(_e1306, _e1312, _e1314), mix(_e1322, _e1326, _e1314), vec4(_e1273.y));
                            }
                            let _e1507 = phi_1472_;
                            if _e1295 {
                                let _e1549 = (1f - _e1273.x);
                                let _e1565 = (vec4<f32>(((_e1549 * _e1549) * _e1549), fma(((3f * _e1273.x) * _e1273.x), _e1273.x, fma((_e1273.x * -6f), _e1273.x, 4f)), fma(((3f * _e1549) * _e1549), _e1549, fma((_e1549 * -6f), _e1549, 4f)), ((_e1273.x * _e1273.x) * _e1273.x)) * vec4<f32>(0.16666667f, 0.16666667f, 0.16666667f, 0.16666667f));
                                let _e1567 = (1f - _e1273.y);
                                let _e1583 = (vec4<f32>(((_e1567 * _e1567) * _e1567), fma(((3f * _e1273.y) * _e1273.y), _e1273.y, fma((_e1273.y * -6f), _e1273.y, 4f)), fma(((3f * _e1567) * _e1567), _e1567, fma((_e1567 * -6f), _e1567, 4f)), ((_e1273.y * _e1273.y) * _e1273.y)) * vec4<f32>(0.16666667f, 0.16666667f, 0.16666667f, 0.16666667f));
                                let _e1589 = clamp((vec4(_e1272.x) + vec4<i32>(-1i, 0i, 1i, 2i)), vec4<i32>(0i, 0i, 0i, 0i), vec4(_e1263.x));
                                let _e1595 = clamp((vec4(_e1272.y) + vec4<i32>(-1i, 0i, 1i, 2i)), vec4<i32>(0i, 0i, 0i, 0i), vec4(_e1263.y));
                                let _e1598 = Uniforms.source[1i];
                                let _e1599 = (_e1283 * _e1598);
                                let _e1603 = (_e1599 + (bitcast<u32>(_e1595.x) * _e1283));
                                let _e1605 = bitcast<u32>(_e1589.x);
                                let _e1609 = image.member[(_e1603 + _e1605)];
                                let _e1613 = bitcast<u32>(_e1589.y);
                                let _e1617 = image.member[(_e1603 + _e1613)];
                                let _e1622 = bitcast<u32>(_e1589.z);
                                let _e1626 = image.member[(_e1603 + _e1622)];
                                let _e1631 = bitcast<u32>(_e1589.w);
                                let _e1635 = image.member[(_e1603 + _e1631)];
                                let _e1644 = (_e1599 + (bitcast<u32>(_e1595.y) * _e1283));
                                let _e1648 = image.member[(_e1644 + _e1605)];
                                let _e1653 = image.member[(_e1644 + _e1613)];
                                let _e1659 = image.member[(_e1644 + _e1622)];
                                let _e1665 = image.member[(_e1644 + _e1631)];
                                let _e1674 = (_e1599 + (bitcast<u32>(_e1595.z) * _e1283));
                                let _e1678 = image.member[(_e1674 + _e1605)];
                                let _e1683 = image.member[(_e1674 + _e1613)];
                                let _e1689 = image.member[(_e1674 + _e1622)];
                                let _e1695 = image.member[(_e1674 + _e1631)];
                                let _e1704 = (_e1599 + (bitcast<u32>(_e1595.w) * _e1283));
                                let _e1708 = image.member[(_e1704 + _e1605)];
                                let _e1713 = image.member[(_e1704 + _e1613)];
                                let _e1719 = image.member[(_e1704 + _e1622)];
                                let _e1725 = image.member[(_e1704 + _e1631)];
                                phi_1677_ = ((((((((_e1609 * _e1565.x) + (_e1617 * _e1565.y)) + (_e1626 * _e1565.z)) + (_e1635 * _e1565.w)) * _e1583.x) + (((((_e1648 * _e1565.x) + (_e1653 * _e1565.y)) + (_e1659 * _e1565.z)) + (_e1665 * _e1565.w)) * _e1583.y)) + (((((_e1678 * _e1565.x) + (_e1683 * _e1565.y)) + (_e1689 * _e1565.z)) + (_e1695 * _e1565.w)) * _e1583.z)) + (((((_e1708 * _e1565.x) + (_e1713 * _e1565.y)) + (_e1719 * _e1565.z)) + (_e1725 * _e1565.w)) * _e1583.w));
                            } else {
                                let _e1511 = Uniforms.source[1i];
                                let _e1512 = (_e1283 * _e1511);
                                let _e1516 = (_e1512 + (bitcast<u32>(_e1274.y) * _e1283));
                                let _e1518 = bitcast<u32>(_e1274.x);
                                let _e1522 = image.member[(_e1516 + _e1518)];
                                let _e1524 = bitcast<u32>(_e1276.x);
                                let _e1528 = image.member[(_e1516 + _e1524)];
                                let _e1530 = vec4(_e1273.x);
                                let _e1535 = (_e1512 + (bitcast<u32>(_e1276.y) * _e1283));
                                let _e1539 = image.member[(_e1535 + _e1518)];
                                let _e1543 = image.member[(_e1535 + _e1524)];
                                phi_1677_ = mix(mix(_e1522, _e1528, _e1530), mix(_e1539, _e1543, _e1530), vec4(_e1273.y));
                            }
                            let _e1732 = phi_1677_;
                            if _e1295 {
                                let _e1774 = (1f - _e1273.x);
                                let _e1790 = (vec4<f32>(((_e1774 * _e1774) * _e1774), fma(((3f * _e1273.x) * _e1273.x), _e1273.x, fma((_e1273.x * -6f), _e1273.x, 4f)), fma(((3f * _e1774) * _e1774), _e1774, fma((_e1774 * -6f), _e1774, 4f)), ((_e1273.x * _e1273.x) * _e1273.x)) * vec4<f32>(0.16666667f, 0.16666667f, 0.16666667f, 0.16666667f));
                                let _e1792 = (1f - _e1273.y);
                                let _e1808 = (vec4<f32>(((_e1792 * _e1792) * _e1792), fma(((3f * _e1273.y) * _e1273.y), _e1273.y, fma((_e1273.y * -6f), _e1273.y, 4f)), fma(((3f * _e1792) * _e1792), _e1792, fma((_e1792 * -6f), _e1792, 4f)), ((_e1273.y * _e1273.y) * _e1273.y)) * vec4<f32>(0.16666667f, 0.16666667f, 0.16666667f, 0.16666667f));
                                let _e1814 = clamp((vec4(_e1272.x) + vec4<i32>(-1i, 0i, 1i, 2i)), vec4<i32>(0i, 0i, 0i, 0i), vec4(_e1263.x));
                                let _e1820 = clamp((vec4(_e1272.y) + vec4<i32>(-1i, 0i, 1i, 2i)), vec4<i32>(0i, 0i, 0i, 0i), vec4(_e1263.y));
                                let _e1824 = Uniforms.source[1i];
                                let _e1825 = ((2u * _e1283) * _e1824);
                                let _e1829 = (_e1825 + (bitcast<u32>(_e1820.x) * _e1283));
                                let _e1831 = bitcast<u32>(_e1814.x);
                                let _e1835 = image.member[(_e1829 + _e1831)];
                                let _e1839 = bitcast<u32>(_e1814.y);
                                let _e1843 = image.member[(_e1829 + _e1839)];
                                let _e1848 = bitcast<u32>(_e1814.z);
                                let _e1852 = image.member[(_e1829 + _e1848)];
                                let _e1857 = bitcast<u32>(_e1814.w);
                                let _e1861 = image.member[(_e1829 + _e1857)];
                                let _e1870 = (_e1825 + (bitcast<u32>(_e1820.y) * _e1283));
                                let _e1874 = image.member[(_e1870 + _e1831)];
                                let _e1879 = image.member[(_e1870 + _e1839)];
                                let _e1885 = image.member[(_e1870 + _e1848)];
                                let _e1891 = image.member[(_e1870 + _e1857)];
                                let _e1900 = (_e1825 + (bitcast<u32>(_e1820.z) * _e1283));
                                let _e1904 = image.member[(_e1900 + _e1831)];
                                let _e1909 = image.member[(_e1900 + _e1839)];
                                let _e1915 = image.member[(_e1900 + _e1848)];
                                let _e1921 = image.member[(_e1900 + _e1857)];
                                let _e1930 = (_e1825 + (bitcast<u32>(_e1820.w) * _e1283));
                                let _e1934 = image.member[(_e1930 + _e1831)];
                                let _e1939 = image.member[(_e1930 + _e1839)];
                                let _e1945 = image.member[(_e1930 + _e1848)];
                                let _e1951 = image.member[(_e1930 + _e1857)];
                                phi_1883_ = ((((((((_e1835 * _e1790.x) + (_e1843 * _e1790.y)) + (_e1852 * _e1790.z)) + (_e1861 * _e1790.w)) * _e1808.x) + (((((_e1874 * _e1790.x) + (_e1879 * _e1790.y)) + (_e1885 * _e1790.z)) + (_e1891 * _e1790.w)) * _e1808.y)) + (((((_e1904 * _e1790.x) + (_e1909 * _e1790.y)) + (_e1915 * _e1790.z)) + (_e1921 * _e1790.w)) * _e1808.z)) + (((((_e1934 * _e1790.x) + (_e1939 * _e1790.y)) + (_e1945 * _e1790.z)) + (_e1951 * _e1790.w)) * _e1808.w));
                            } else {
                                let _e1736 = Uniforms.source[1i];
                                let _e1737 = ((2u * _e1283) * _e1736);
                                let _e1741 = (_e1737 + (bitcast<u32>(_e1274.y) * _e1283));
                                let _e1743 = bitcast<u32>(_e1274.x);
                                let _e1747 = image.member[(_e1741 + _e1743)];
                                let _e1749 = bitcast<u32>(_e1276.x);
                                let _e1753 = image.member[(_e1741 + _e1749)];
                                let _e1755 = vec4(_e1273.x);
                                let _e1760 = (_e1737 + (bitcast<u32>(_e1276.y) * _e1283));
                                let _e1764 = image.member[(_e1760 + _e1743)];
                                let _e1768 = image.member[(_e1760 + _e1749)];
                                phi_1883_ = mix(mix(_e1747, _e1753, _e1755), mix(_e1764, _e1768, _e1755), vec4(_e1273.y));
                            }
                            let _e1958 = phi_1883_;
                            let _e1961 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                            let _e1963 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                            let _e1964 = floor(_e1963);
                            let _e1965 = vec2<i32>(_e1964);
                            let _e1966 = (_e1963 - _e1964);
                            let _e1967 = clamp(_e1965, vec2<i32>(0i, 0i), _e1961);
                            let _e1969 = clamp((_e1965 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e1961);
                            let _e1972 = Uniforms.source[2i];
                            let _e1975 = (bitcast<u32>(_e1967.y) * _e1972);
                            let _e1977 = bitcast<u32>(_e1967.x);
                            let _e1979 = (3u * (_e1975 + _e1977));
                            let _e1982 = auxiliary.member[_e1979];
                            let _e1984 = bitcast<u32>(_e1969.x);
                            let _e1986 = (3u * (_e1975 + _e1984));
                            let _e1989 = auxiliary.member[_e1986];
                            let _e1991 = vec4(_e1966.x);
                            let _e1995 = (bitcast<u32>(_e1969.y) * _e1972);
                            let _e1997 = (3u * (_e1995 + _e1977));
                            let _e2000 = auxiliary.member[_e1997];
                            let _e2002 = (3u * (_e1995 + _e1984));
                            let _e2005 = auxiliary.member[_e2002];
                            let _e2008 = vec4(_e1966.y);
                            let _e2009 = mix(mix(_e1982, _e1989, _e1991), mix(_e2000, _e2005, _e1991), _e2008);
                            let _e2013 = auxiliary.member[(_e1979 + 1u)];
                            let _e2017 = auxiliary.member[(_e1986 + 1u)];
                            let _e2022 = auxiliary.member[(_e1997 + 1u)];
                            let _e2026 = auxiliary.member[(_e2002 + 1u)];
                            let _e2028 = mix(mix(_e2013, _e2017, _e1991), mix(_e2022, _e2026, _e1991), _e2008);
                            let _e2047 = ((max(vec3<f32>(0f, 0f, 0f), (_e1507.xyz - ((_e1732.xyz * (1f - _e2009.w)) + (_e1958.xyz * (1f - _e2028.w))))) + (_e2009.xyz * _e1732.w)) + (_e2028.xyz * _e1958.w));
                            phi_6605_ = vec4<f32>(_e2047.x, _e2047.y, _e2047.z, _e1290);
                            break;
                        }
                        if _e1295 {
                            let _e2053 = ((_e1293 & 4u) != 0u);
                            let _e2055 = (1f - _e1273.x);
                            let _e2071 = (vec4<f32>(((_e2055 * _e2055) * _e2055), fma(((3f * _e1273.x) * _e1273.x), _e1273.x, fma((_e1273.x * -6f), _e1273.x, 4f)), fma(((3f * _e2055) * _e2055), _e2055, fma((_e2055 * -6f), _e2055, 4f)), ((_e1273.x * _e1273.x) * _e1273.x)) * vec4<f32>(0.16666667f, 0.16666667f, 0.16666667f, 0.16666667f));
                            let _e2073 = (1f - _e1273.y);
                            let _e2089 = (vec4<f32>(((_e2073 * _e2073) * _e2073), fma(((3f * _e1273.y) * _e1273.y), _e1273.y, fma((_e1273.y * -6f), _e1273.y, 4f)), fma(((3f * _e2073) * _e2073), _e2073, fma((_e2073 * -6f), _e2073, 4f)), ((_e1273.y * _e1273.y) * _e1273.y)) * vec4<f32>(0.16666667f, 0.16666667f, 0.16666667f, 0.16666667f));
                            let _e2095 = clamp((vec4(_e1272.x) + vec4<i32>(-1i, 0i, 1i, 2i)), vec4<i32>(0i, 0i, 0i, 0i), vec4(_e1263.x));
                            let _e2101 = clamp((vec4(_e1272.y) + vec4<i32>(-1i, 0i, 1i, 2i)), vec4<i32>(0i, 0i, 0i, 0i), vec4(_e1263.y));
                            let _e2104 = (bitcast<u32>(_e2101.x) * _e1283);
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e2117 = image.member[(_e2104 + bitcast<u32>(_e2095.x))];
                                        if !(_e2053) {
                                            phi_2245_ = _e2117.xyz;
                                            break;
                                        }
                                        let _e2123 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e2125 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e2126 = floor(_e2125);
                                        let _e2127 = vec2<i32>(_e2126);
                                        let _e2128 = (_e2125 - _e2126);
                                        let _e2129 = clamp(_e2127, vec2<i32>(0i, 0i), _e2123);
                                        let _e2131 = clamp((_e2127 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e2123);
                                        let _e2134 = Uniforms.source[2i];
                                        let _e2137 = (bitcast<u32>(_e2129.y) * _e2134);
                                        let _e2139 = bitcast<u32>(_e2129.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2142 = (3u * (_e2137 + _e2139));
                                                let _e2145 = auxiliary.member[_e2142];
                                                let _e2149 = auxiliary.member[(_e2142 + 1u)];
                                                let _e2153 = auxiliary.member[(_e2142 + 2u)];
                                                let _e2156 = Uniforms.settings[2i];
                                                let _e2157 = min(_e2117.w, _e2156);
                                                local_16 = _e2157;
                                                local_17 = _e2157;
                                                local_18 = _e2157;
                                                local_19 = _e2157;
                                                local_20 = _e2157;
                                                local_21 = _e2157;
                                                local_22 = _e2157;
                                                local_23 = _e2157;
                                                local_24 = _e2157;
                                                local_25 = _e2157;
                                                local_26 = _e2157;
                                                local_27 = _e2157;
                                                if (_e2157 <= _e2153.x) {
                                                    if (_e2153.x > 0f) {
                                                        phi_2085_ = (_e2157 / _e2153.x);
                                                    } else {
                                                        phi_2085_ = 1f;
                                                    }
                                                    let _e2163 = phi_2085_;
                                                    let _e2165 = (_e2145.xyz * _e2163);
                                                    phi_2104_ = vec4<f32>(_e2165.x, _e2165.y, _e2165.z, fma((_e2145.w - 1f), _e2163, 1f));
                                                    break;
                                                }
                                                if (_e2157 >= _e2153.y) {
                                                    phi_2104_ = _e2149;
                                                    break;
                                                }
                                                phi_2104_ = mix(_e2145, _e2149, vec4(((_e2157 - _e2153.x) / (_e2153.y - _e2153.x))));
                                                break;
                                            }
                                        }
                                        let _e2181 = phi_2104_;
                                        let _e2183 = bitcast<u32>(_e2131.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2186 = (3u * (_e2137 + _e2183));
                                                let _e2189 = auxiliary.member[_e2186];
                                                let _e2193 = auxiliary.member[(_e2186 + 1u)];
                                                let _e2197 = auxiliary.member[(_e2186 + 2u)];
                                                let _e2200 = local_16;
                                                if (_e2200 <= _e2197.x) {
                                                    if (_e2197.x > 0f) {
                                                        let _e2204 = local_17;
                                                        phi_2128_ = (_e2204 / _e2197.x);
                                                    } else {
                                                        phi_2128_ = 1f;
                                                    }
                                                    let _e2207 = phi_2128_;
                                                    let _e2209 = (_e2189.xyz * _e2207);
                                                    phi_2147_ = vec4<f32>(_e2209.x, _e2209.y, _e2209.z, fma((_e2189.w - 1f), _e2207, 1f));
                                                    break;
                                                }
                                                let _e2219 = local_18;
                                                if (_e2219 >= _e2197.y) {
                                                    phi_2147_ = _e2193;
                                                    break;
                                                }
                                                let _e2222 = local_19;
                                                phi_2147_ = mix(_e2189, _e2193, vec4(((_e2222 - _e2197.x) / (_e2197.y - _e2197.x))));
                                                break;
                                            }
                                        }
                                        let _e2229 = phi_2147_;
                                        let _e2231 = vec4(_e2128.x);
                                        let _e2235 = (bitcast<u32>(_e2131.y) * _e2134);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2238 = (3u * (_e2235 + _e2139));
                                                let _e2241 = auxiliary.member[_e2238];
                                                let _e2245 = auxiliary.member[(_e2238 + 1u)];
                                                let _e2249 = auxiliary.member[(_e2238 + 2u)];
                                                let _e2252 = local_20;
                                                if (_e2252 <= _e2249.x) {
                                                    if (_e2249.x > 0f) {
                                                        let _e2256 = local_21;
                                                        phi_2175_ = (_e2256 / _e2249.x);
                                                    } else {
                                                        phi_2175_ = 1f;
                                                    }
                                                    let _e2259 = phi_2175_;
                                                    let _e2261 = (_e2241.xyz * _e2259);
                                                    phi_2194_ = vec4<f32>(_e2261.x, _e2261.y, _e2261.z, fma((_e2241.w - 1f), _e2259, 1f));
                                                    break;
                                                }
                                                let _e2271 = local_22;
                                                if (_e2271 >= _e2249.y) {
                                                    phi_2194_ = _e2245;
                                                    break;
                                                }
                                                let _e2274 = local_23;
                                                phi_2194_ = mix(_e2241, _e2245, vec4(((_e2274 - _e2249.x) / (_e2249.y - _e2249.x))));
                                                break;
                                            }
                                        }
                                        let _e2281 = phi_2194_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2284 = (3u * (_e2235 + _e2183));
                                                let _e2287 = auxiliary.member[_e2284];
                                                let _e2291 = auxiliary.member[(_e2284 + 1u)];
                                                let _e2295 = auxiliary.member[(_e2284 + 2u)];
                                                let _e2298 = local_24;
                                                if (_e2298 <= _e2295.x) {
                                                    if (_e2295.x > 0f) {
                                                        let _e2302 = local_25;
                                                        phi_2216_ = (_e2302 / _e2295.x);
                                                    } else {
                                                        phi_2216_ = 1f;
                                                    }
                                                    let _e2305 = phi_2216_;
                                                    let _e2307 = (_e2287.xyz * _e2305);
                                                    phi_2235_ = vec4<f32>(_e2307.x, _e2307.y, _e2307.z, fma((_e2287.w - 1f), _e2305, 1f));
                                                    break;
                                                }
                                                let _e2317 = local_26;
                                                if (_e2317 >= _e2295.y) {
                                                    phi_2235_ = _e2291;
                                                    break;
                                                }
                                                let _e2320 = local_27;
                                                phi_2235_ = mix(_e2287, _e2291, vec4(((_e2320 - _e2295.x) / (_e2295.y - _e2295.x))));
                                                break;
                                            }
                                        }
                                        let _e2327 = phi_2235_;
                                        let _e2331 = mix(mix(_e2181, _e2229, _e2231), mix(_e2281, _e2327, _e2231), vec4(_e2128.y));
                                        phi_2245_ = ((_e2117.xyz * _e2331.w) + _e2331.xyz);
                                        break;
                                    }
                                }
                                let _e2338 = phi_2245_;
                                phi_2250_ = vec4<f32>(_e2338.x, _e2338.y, _e2338.z, 0f);
                            } else {
                                let _e2110 = image.member[(_e2104 + bitcast<u32>(_e2095.x))];
                                phi_2250_ = _e2110;
                            }
                            let _e2344 = phi_2250_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e2359 = image.member[(_e2104 + bitcast<u32>(_e2095.y))];
                                        if !(_e2053) {
                                            phi_2475_ = _e2359.xyz;
                                            break;
                                        }
                                        let _e2365 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e2367 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e2368 = floor(_e2367);
                                        let _e2369 = vec2<i32>(_e2368);
                                        let _e2370 = (_e2367 - _e2368);
                                        let _e2371 = clamp(_e2369, vec2<i32>(0i, 0i), _e2365);
                                        let _e2373 = clamp((_e2369 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e2365);
                                        let _e2376 = Uniforms.source[2i];
                                        let _e2379 = (bitcast<u32>(_e2371.y) * _e2376);
                                        let _e2381 = bitcast<u32>(_e2371.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2384 = (3u * (_e2379 + _e2381));
                                                let _e2387 = auxiliary.member[_e2384];
                                                let _e2391 = auxiliary.member[(_e2384 + 1u)];
                                                let _e2395 = auxiliary.member[(_e2384 + 2u)];
                                                let _e2398 = Uniforms.settings[2i];
                                                let _e2399 = min(_e2359.w, _e2398);
                                                local_28 = _e2399;
                                                local_29 = _e2399;
                                                local_30 = _e2399;
                                                local_31 = _e2399;
                                                local_32 = _e2399;
                                                local_33 = _e2399;
                                                local_34 = _e2399;
                                                local_35 = _e2399;
                                                local_36 = _e2399;
                                                local_37 = _e2399;
                                                local_38 = _e2399;
                                                local_39 = _e2399;
                                                if (_e2399 <= _e2395.x) {
                                                    if (_e2395.x > 0f) {
                                                        phi_2315_ = (_e2399 / _e2395.x);
                                                    } else {
                                                        phi_2315_ = 1f;
                                                    }
                                                    let _e2405 = phi_2315_;
                                                    let _e2407 = (_e2387.xyz * _e2405);
                                                    phi_2334_ = vec4<f32>(_e2407.x, _e2407.y, _e2407.z, fma((_e2387.w - 1f), _e2405, 1f));
                                                    break;
                                                }
                                                if (_e2399 >= _e2395.y) {
                                                    phi_2334_ = _e2391;
                                                    break;
                                                }
                                                phi_2334_ = mix(_e2387, _e2391, vec4(((_e2399 - _e2395.x) / (_e2395.y - _e2395.x))));
                                                break;
                                            }
                                        }
                                        let _e2423 = phi_2334_;
                                        let _e2425 = bitcast<u32>(_e2373.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2428 = (3u * (_e2379 + _e2425));
                                                let _e2431 = auxiliary.member[_e2428];
                                                let _e2435 = auxiliary.member[(_e2428 + 1u)];
                                                let _e2439 = auxiliary.member[(_e2428 + 2u)];
                                                let _e2442 = local_28;
                                                if (_e2442 <= _e2439.x) {
                                                    if (_e2439.x > 0f) {
                                                        let _e2446 = local_29;
                                                        phi_2358_ = (_e2446 / _e2439.x);
                                                    } else {
                                                        phi_2358_ = 1f;
                                                    }
                                                    let _e2449 = phi_2358_;
                                                    let _e2451 = (_e2431.xyz * _e2449);
                                                    phi_2377_ = vec4<f32>(_e2451.x, _e2451.y, _e2451.z, fma((_e2431.w - 1f), _e2449, 1f));
                                                    break;
                                                }
                                                let _e2461 = local_30;
                                                if (_e2461 >= _e2439.y) {
                                                    phi_2377_ = _e2435;
                                                    break;
                                                }
                                                let _e2464 = local_31;
                                                phi_2377_ = mix(_e2431, _e2435, vec4(((_e2464 - _e2439.x) / (_e2439.y - _e2439.x))));
                                                break;
                                            }
                                        }
                                        let _e2471 = phi_2377_;
                                        let _e2473 = vec4(_e2370.x);
                                        let _e2477 = (bitcast<u32>(_e2373.y) * _e2376);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2480 = (3u * (_e2477 + _e2381));
                                                let _e2483 = auxiliary.member[_e2480];
                                                let _e2487 = auxiliary.member[(_e2480 + 1u)];
                                                let _e2491 = auxiliary.member[(_e2480 + 2u)];
                                                let _e2494 = local_32;
                                                if (_e2494 <= _e2491.x) {
                                                    if (_e2491.x > 0f) {
                                                        let _e2498 = local_33;
                                                        phi_2405_ = (_e2498 / _e2491.x);
                                                    } else {
                                                        phi_2405_ = 1f;
                                                    }
                                                    let _e2501 = phi_2405_;
                                                    let _e2503 = (_e2483.xyz * _e2501);
                                                    phi_2424_ = vec4<f32>(_e2503.x, _e2503.y, _e2503.z, fma((_e2483.w - 1f), _e2501, 1f));
                                                    break;
                                                }
                                                let _e2513 = local_34;
                                                if (_e2513 >= _e2491.y) {
                                                    phi_2424_ = _e2487;
                                                    break;
                                                }
                                                let _e2516 = local_35;
                                                phi_2424_ = mix(_e2483, _e2487, vec4(((_e2516 - _e2491.x) / (_e2491.y - _e2491.x))));
                                                break;
                                            }
                                        }
                                        let _e2523 = phi_2424_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2526 = (3u * (_e2477 + _e2425));
                                                let _e2529 = auxiliary.member[_e2526];
                                                let _e2533 = auxiliary.member[(_e2526 + 1u)];
                                                let _e2537 = auxiliary.member[(_e2526 + 2u)];
                                                let _e2540 = local_36;
                                                if (_e2540 <= _e2537.x) {
                                                    if (_e2537.x > 0f) {
                                                        let _e2544 = local_37;
                                                        phi_2446_ = (_e2544 / _e2537.x);
                                                    } else {
                                                        phi_2446_ = 1f;
                                                    }
                                                    let _e2547 = phi_2446_;
                                                    let _e2549 = (_e2529.xyz * _e2547);
                                                    phi_2465_ = vec4<f32>(_e2549.x, _e2549.y, _e2549.z, fma((_e2529.w - 1f), _e2547, 1f));
                                                    break;
                                                }
                                                let _e2559 = local_38;
                                                if (_e2559 >= _e2537.y) {
                                                    phi_2465_ = _e2533;
                                                    break;
                                                }
                                                let _e2562 = local_39;
                                                phi_2465_ = mix(_e2529, _e2533, vec4(((_e2562 - _e2537.x) / (_e2537.y - _e2537.x))));
                                                break;
                                            }
                                        }
                                        let _e2569 = phi_2465_;
                                        let _e2573 = mix(mix(_e2423, _e2471, _e2473), mix(_e2523, _e2569, _e2473), vec4(_e2370.y));
                                        phi_2475_ = ((_e2359.xyz * _e2573.w) + _e2573.xyz);
                                        break;
                                    }
                                }
                                let _e2580 = phi_2475_;
                                phi_2480_ = vec4<f32>(_e2580.x, _e2580.y, _e2580.z, 0f);
                            } else {
                                let _e2352 = image.member[(_e2104 + bitcast<u32>(_e2095.y))];
                                phi_2480_ = _e2352;
                            }
                            let _e2586 = phi_2480_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e2602 = image.member[(_e2104 + bitcast<u32>(_e2095.z))];
                                        if !(_e2053) {
                                            phi_2706_ = _e2602.xyz;
                                            break;
                                        }
                                        let _e2608 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e2610 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e2611 = floor(_e2610);
                                        let _e2612 = vec2<i32>(_e2611);
                                        let _e2613 = (_e2610 - _e2611);
                                        let _e2614 = clamp(_e2612, vec2<i32>(0i, 0i), _e2608);
                                        let _e2616 = clamp((_e2612 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e2608);
                                        let _e2619 = Uniforms.source[2i];
                                        let _e2622 = (bitcast<u32>(_e2614.y) * _e2619);
                                        let _e2624 = bitcast<u32>(_e2614.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2627 = (3u * (_e2622 + _e2624));
                                                let _e2630 = auxiliary.member[_e2627];
                                                let _e2634 = auxiliary.member[(_e2627 + 1u)];
                                                let _e2638 = auxiliary.member[(_e2627 + 2u)];
                                                let _e2641 = Uniforms.settings[2i];
                                                let _e2642 = min(_e2602.w, _e2641);
                                                local_40 = _e2642;
                                                local_41 = _e2642;
                                                local_42 = _e2642;
                                                local_43 = _e2642;
                                                local_44 = _e2642;
                                                local_45 = _e2642;
                                                local_46 = _e2642;
                                                local_47 = _e2642;
                                                local_48 = _e2642;
                                                local_49 = _e2642;
                                                local_50 = _e2642;
                                                local_51 = _e2642;
                                                if (_e2642 <= _e2638.x) {
                                                    if (_e2638.x > 0f) {
                                                        phi_2546_ = (_e2642 / _e2638.x);
                                                    } else {
                                                        phi_2546_ = 1f;
                                                    }
                                                    let _e2648 = phi_2546_;
                                                    let _e2650 = (_e2630.xyz * _e2648);
                                                    phi_2565_ = vec4<f32>(_e2650.x, _e2650.y, _e2650.z, fma((_e2630.w - 1f), _e2648, 1f));
                                                    break;
                                                }
                                                if (_e2642 >= _e2638.y) {
                                                    phi_2565_ = _e2634;
                                                    break;
                                                }
                                                phi_2565_ = mix(_e2630, _e2634, vec4(((_e2642 - _e2638.x) / (_e2638.y - _e2638.x))));
                                                break;
                                            }
                                        }
                                        let _e2666 = phi_2565_;
                                        let _e2668 = bitcast<u32>(_e2616.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2671 = (3u * (_e2622 + _e2668));
                                                let _e2674 = auxiliary.member[_e2671];
                                                let _e2678 = auxiliary.member[(_e2671 + 1u)];
                                                let _e2682 = auxiliary.member[(_e2671 + 2u)];
                                                let _e2685 = local_40;
                                                if (_e2685 <= _e2682.x) {
                                                    if (_e2682.x > 0f) {
                                                        let _e2689 = local_41;
                                                        phi_2589_ = (_e2689 / _e2682.x);
                                                    } else {
                                                        phi_2589_ = 1f;
                                                    }
                                                    let _e2692 = phi_2589_;
                                                    let _e2694 = (_e2674.xyz * _e2692);
                                                    phi_2608_ = vec4<f32>(_e2694.x, _e2694.y, _e2694.z, fma((_e2674.w - 1f), _e2692, 1f));
                                                    break;
                                                }
                                                let _e2704 = local_42;
                                                if (_e2704 >= _e2682.y) {
                                                    phi_2608_ = _e2678;
                                                    break;
                                                }
                                                let _e2707 = local_43;
                                                phi_2608_ = mix(_e2674, _e2678, vec4(((_e2707 - _e2682.x) / (_e2682.y - _e2682.x))));
                                                break;
                                            }
                                        }
                                        let _e2714 = phi_2608_;
                                        let _e2716 = vec4(_e2613.x);
                                        let _e2720 = (bitcast<u32>(_e2616.y) * _e2619);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2723 = (3u * (_e2720 + _e2624));
                                                let _e2726 = auxiliary.member[_e2723];
                                                let _e2730 = auxiliary.member[(_e2723 + 1u)];
                                                let _e2734 = auxiliary.member[(_e2723 + 2u)];
                                                let _e2737 = local_44;
                                                if (_e2737 <= _e2734.x) {
                                                    if (_e2734.x > 0f) {
                                                        let _e2741 = local_45;
                                                        phi_2636_ = (_e2741 / _e2734.x);
                                                    } else {
                                                        phi_2636_ = 1f;
                                                    }
                                                    let _e2744 = phi_2636_;
                                                    let _e2746 = (_e2726.xyz * _e2744);
                                                    phi_2655_ = vec4<f32>(_e2746.x, _e2746.y, _e2746.z, fma((_e2726.w - 1f), _e2744, 1f));
                                                    break;
                                                }
                                                let _e2756 = local_46;
                                                if (_e2756 >= _e2734.y) {
                                                    phi_2655_ = _e2730;
                                                    break;
                                                }
                                                let _e2759 = local_47;
                                                phi_2655_ = mix(_e2726, _e2730, vec4(((_e2759 - _e2734.x) / (_e2734.y - _e2734.x))));
                                                break;
                                            }
                                        }
                                        let _e2766 = phi_2655_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2769 = (3u * (_e2720 + _e2668));
                                                let _e2772 = auxiliary.member[_e2769];
                                                let _e2776 = auxiliary.member[(_e2769 + 1u)];
                                                let _e2780 = auxiliary.member[(_e2769 + 2u)];
                                                let _e2783 = local_48;
                                                if (_e2783 <= _e2780.x) {
                                                    if (_e2780.x > 0f) {
                                                        let _e2787 = local_49;
                                                        phi_2677_ = (_e2787 / _e2780.x);
                                                    } else {
                                                        phi_2677_ = 1f;
                                                    }
                                                    let _e2790 = phi_2677_;
                                                    let _e2792 = (_e2772.xyz * _e2790);
                                                    phi_2696_ = vec4<f32>(_e2792.x, _e2792.y, _e2792.z, fma((_e2772.w - 1f), _e2790, 1f));
                                                    break;
                                                }
                                                let _e2802 = local_50;
                                                if (_e2802 >= _e2780.y) {
                                                    phi_2696_ = _e2776;
                                                    break;
                                                }
                                                let _e2805 = local_51;
                                                phi_2696_ = mix(_e2772, _e2776, vec4(((_e2805 - _e2780.x) / (_e2780.y - _e2780.x))));
                                                break;
                                            }
                                        }
                                        let _e2812 = phi_2696_;
                                        let _e2816 = mix(mix(_e2666, _e2714, _e2716), mix(_e2766, _e2812, _e2716), vec4(_e2613.y));
                                        phi_2706_ = ((_e2602.xyz * _e2816.w) + _e2816.xyz);
                                        break;
                                    }
                                }
                                let _e2823 = phi_2706_;
                                phi_2711_ = vec4<f32>(_e2823.x, _e2823.y, _e2823.z, 0f);
                            } else {
                                let _e2595 = image.member[(_e2104 + bitcast<u32>(_e2095.z))];
                                phi_2711_ = _e2595;
                            }
                            let _e2829 = phi_2711_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e2845 = image.member[(_e2104 + bitcast<u32>(_e2095.w))];
                                        if !(_e2053) {
                                            phi_2937_ = _e2845.xyz;
                                            break;
                                        }
                                        let _e2851 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e2853 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e2854 = floor(_e2853);
                                        let _e2855 = vec2<i32>(_e2854);
                                        let _e2856 = (_e2853 - _e2854);
                                        let _e2857 = clamp(_e2855, vec2<i32>(0i, 0i), _e2851);
                                        let _e2859 = clamp((_e2855 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e2851);
                                        let _e2862 = Uniforms.source[2i];
                                        let _e2865 = (bitcast<u32>(_e2857.y) * _e2862);
                                        let _e2867 = bitcast<u32>(_e2857.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2870 = (3u * (_e2865 + _e2867));
                                                let _e2873 = auxiliary.member[_e2870];
                                                let _e2877 = auxiliary.member[(_e2870 + 1u)];
                                                let _e2881 = auxiliary.member[(_e2870 + 2u)];
                                                let _e2884 = Uniforms.settings[2i];
                                                let _e2885 = min(_e2845.w, _e2884);
                                                local_52 = _e2885;
                                                local_53 = _e2885;
                                                local_54 = _e2885;
                                                local_55 = _e2885;
                                                local_56 = _e2885;
                                                local_57 = _e2885;
                                                local_58 = _e2885;
                                                local_59 = _e2885;
                                                local_60 = _e2885;
                                                local_61 = _e2885;
                                                local_62 = _e2885;
                                                local_63 = _e2885;
                                                if (_e2885 <= _e2881.x) {
                                                    if (_e2881.x > 0f) {
                                                        phi_2777_ = (_e2885 / _e2881.x);
                                                    } else {
                                                        phi_2777_ = 1f;
                                                    }
                                                    let _e2891 = phi_2777_;
                                                    let _e2893 = (_e2873.xyz * _e2891);
                                                    phi_2796_ = vec4<f32>(_e2893.x, _e2893.y, _e2893.z, fma((_e2873.w - 1f), _e2891, 1f));
                                                    break;
                                                }
                                                if (_e2885 >= _e2881.y) {
                                                    phi_2796_ = _e2877;
                                                    break;
                                                }
                                                phi_2796_ = mix(_e2873, _e2877, vec4(((_e2885 - _e2881.x) / (_e2881.y - _e2881.x))));
                                                break;
                                            }
                                        }
                                        let _e2909 = phi_2796_;
                                        let _e2911 = bitcast<u32>(_e2859.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2914 = (3u * (_e2865 + _e2911));
                                                let _e2917 = auxiliary.member[_e2914];
                                                let _e2921 = auxiliary.member[(_e2914 + 1u)];
                                                let _e2925 = auxiliary.member[(_e2914 + 2u)];
                                                let _e2928 = local_52;
                                                if (_e2928 <= _e2925.x) {
                                                    if (_e2925.x > 0f) {
                                                        let _e2932 = local_53;
                                                        phi_2820_ = (_e2932 / _e2925.x);
                                                    } else {
                                                        phi_2820_ = 1f;
                                                    }
                                                    let _e2935 = phi_2820_;
                                                    let _e2937 = (_e2917.xyz * _e2935);
                                                    phi_2839_ = vec4<f32>(_e2937.x, _e2937.y, _e2937.z, fma((_e2917.w - 1f), _e2935, 1f));
                                                    break;
                                                }
                                                let _e2947 = local_54;
                                                if (_e2947 >= _e2925.y) {
                                                    phi_2839_ = _e2921;
                                                    break;
                                                }
                                                let _e2950 = local_55;
                                                phi_2839_ = mix(_e2917, _e2921, vec4(((_e2950 - _e2925.x) / (_e2925.y - _e2925.x))));
                                                break;
                                            }
                                        }
                                        let _e2957 = phi_2839_;
                                        let _e2959 = vec4(_e2856.x);
                                        let _e2963 = (bitcast<u32>(_e2859.y) * _e2862);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e2966 = (3u * (_e2963 + _e2867));
                                                let _e2969 = auxiliary.member[_e2966];
                                                let _e2973 = auxiliary.member[(_e2966 + 1u)];
                                                let _e2977 = auxiliary.member[(_e2966 + 2u)];
                                                let _e2980 = local_56;
                                                if (_e2980 <= _e2977.x) {
                                                    if (_e2977.x > 0f) {
                                                        let _e2984 = local_57;
                                                        phi_2867_ = (_e2984 / _e2977.x);
                                                    } else {
                                                        phi_2867_ = 1f;
                                                    }
                                                    let _e2987 = phi_2867_;
                                                    let _e2989 = (_e2969.xyz * _e2987);
                                                    phi_2886_ = vec4<f32>(_e2989.x, _e2989.y, _e2989.z, fma((_e2969.w - 1f), _e2987, 1f));
                                                    break;
                                                }
                                                let _e2999 = local_58;
                                                if (_e2999 >= _e2977.y) {
                                                    phi_2886_ = _e2973;
                                                    break;
                                                }
                                                let _e3002 = local_59;
                                                phi_2886_ = mix(_e2969, _e2973, vec4(((_e3002 - _e2977.x) / (_e2977.y - _e2977.x))));
                                                break;
                                            }
                                        }
                                        let _e3009 = phi_2886_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3012 = (3u * (_e2963 + _e2911));
                                                let _e3015 = auxiliary.member[_e3012];
                                                let _e3019 = auxiliary.member[(_e3012 + 1u)];
                                                let _e3023 = auxiliary.member[(_e3012 + 2u)];
                                                let _e3026 = local_60;
                                                if (_e3026 <= _e3023.x) {
                                                    if (_e3023.x > 0f) {
                                                        let _e3030 = local_61;
                                                        phi_2908_ = (_e3030 / _e3023.x);
                                                    } else {
                                                        phi_2908_ = 1f;
                                                    }
                                                    let _e3033 = phi_2908_;
                                                    let _e3035 = (_e3015.xyz * _e3033);
                                                    phi_2927_ = vec4<f32>(_e3035.x, _e3035.y, _e3035.z, fma((_e3015.w - 1f), _e3033, 1f));
                                                    break;
                                                }
                                                let _e3045 = local_62;
                                                if (_e3045 >= _e3023.y) {
                                                    phi_2927_ = _e3019;
                                                    break;
                                                }
                                                let _e3048 = local_63;
                                                phi_2927_ = mix(_e3015, _e3019, vec4(((_e3048 - _e3023.x) / (_e3023.y - _e3023.x))));
                                                break;
                                            }
                                        }
                                        let _e3055 = phi_2927_;
                                        let _e3059 = mix(mix(_e2909, _e2957, _e2959), mix(_e3009, _e3055, _e2959), vec4(_e2856.y));
                                        phi_2937_ = ((_e2845.xyz * _e3059.w) + _e3059.xyz);
                                        break;
                                    }
                                }
                                let _e3066 = phi_2937_;
                                phi_2942_ = vec4<f32>(_e3066.x, _e3066.y, _e3066.z, 0f);
                            } else {
                                let _e2838 = image.member[(_e2104 + bitcast<u32>(_e2095.w))];
                                phi_2942_ = _e2838;
                            }
                            let _e3072 = phi_2942_;
                            let _e3080 = (bitcast<u32>(_e2101.y) * _e1283);
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e3093 = image.member[(_e3080 + bitcast<u32>(_e2095.x))];
                                        if !(_e2053) {
                                            phi_3173_ = _e3093.xyz;
                                            break;
                                        }
                                        let _e3099 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e3101 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e3102 = floor(_e3101);
                                        let _e3103 = vec2<i32>(_e3102);
                                        let _e3104 = (_e3101 - _e3102);
                                        let _e3105 = clamp(_e3103, vec2<i32>(0i, 0i), _e3099);
                                        let _e3107 = clamp((_e3103 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e3099);
                                        let _e3110 = Uniforms.source[2i];
                                        let _e3113 = (bitcast<u32>(_e3105.y) * _e3110);
                                        let _e3115 = bitcast<u32>(_e3105.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3118 = (3u * (_e3113 + _e3115));
                                                let _e3121 = auxiliary.member[_e3118];
                                                let _e3125 = auxiliary.member[(_e3118 + 1u)];
                                                let _e3129 = auxiliary.member[(_e3118 + 2u)];
                                                let _e3132 = Uniforms.settings[2i];
                                                let _e3133 = min(_e3093.w, _e3132);
                                                local_64 = _e3133;
                                                local_65 = _e3133;
                                                local_66 = _e3133;
                                                local_67 = _e3133;
                                                local_68 = _e3133;
                                                local_69 = _e3133;
                                                local_70 = _e3133;
                                                local_71 = _e3133;
                                                local_72 = _e3133;
                                                local_73 = _e3133;
                                                local_74 = _e3133;
                                                local_75 = _e3133;
                                                if (_e3133 <= _e3129.x) {
                                                    if (_e3129.x > 0f) {
                                                        phi_3013_ = (_e3133 / _e3129.x);
                                                    } else {
                                                        phi_3013_ = 1f;
                                                    }
                                                    let _e3139 = phi_3013_;
                                                    let _e3141 = (_e3121.xyz * _e3139);
                                                    phi_3032_ = vec4<f32>(_e3141.x, _e3141.y, _e3141.z, fma((_e3121.w - 1f), _e3139, 1f));
                                                    break;
                                                }
                                                if (_e3133 >= _e3129.y) {
                                                    phi_3032_ = _e3125;
                                                    break;
                                                }
                                                phi_3032_ = mix(_e3121, _e3125, vec4(((_e3133 - _e3129.x) / (_e3129.y - _e3129.x))));
                                                break;
                                            }
                                        }
                                        let _e3157 = phi_3032_;
                                        let _e3159 = bitcast<u32>(_e3107.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3162 = (3u * (_e3113 + _e3159));
                                                let _e3165 = auxiliary.member[_e3162];
                                                let _e3169 = auxiliary.member[(_e3162 + 1u)];
                                                let _e3173 = auxiliary.member[(_e3162 + 2u)];
                                                let _e3176 = local_64;
                                                if (_e3176 <= _e3173.x) {
                                                    if (_e3173.x > 0f) {
                                                        let _e3180 = local_65;
                                                        phi_3056_ = (_e3180 / _e3173.x);
                                                    } else {
                                                        phi_3056_ = 1f;
                                                    }
                                                    let _e3183 = phi_3056_;
                                                    let _e3185 = (_e3165.xyz * _e3183);
                                                    phi_3075_ = vec4<f32>(_e3185.x, _e3185.y, _e3185.z, fma((_e3165.w - 1f), _e3183, 1f));
                                                    break;
                                                }
                                                let _e3195 = local_66;
                                                if (_e3195 >= _e3173.y) {
                                                    phi_3075_ = _e3169;
                                                    break;
                                                }
                                                let _e3198 = local_67;
                                                phi_3075_ = mix(_e3165, _e3169, vec4(((_e3198 - _e3173.x) / (_e3173.y - _e3173.x))));
                                                break;
                                            }
                                        }
                                        let _e3205 = phi_3075_;
                                        let _e3207 = vec4(_e3104.x);
                                        let _e3211 = (bitcast<u32>(_e3107.y) * _e3110);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3214 = (3u * (_e3211 + _e3115));
                                                let _e3217 = auxiliary.member[_e3214];
                                                let _e3221 = auxiliary.member[(_e3214 + 1u)];
                                                let _e3225 = auxiliary.member[(_e3214 + 2u)];
                                                let _e3228 = local_68;
                                                if (_e3228 <= _e3225.x) {
                                                    if (_e3225.x > 0f) {
                                                        let _e3232 = local_69;
                                                        phi_3103_ = (_e3232 / _e3225.x);
                                                    } else {
                                                        phi_3103_ = 1f;
                                                    }
                                                    let _e3235 = phi_3103_;
                                                    let _e3237 = (_e3217.xyz * _e3235);
                                                    phi_3122_ = vec4<f32>(_e3237.x, _e3237.y, _e3237.z, fma((_e3217.w - 1f), _e3235, 1f));
                                                    break;
                                                }
                                                let _e3247 = local_70;
                                                if (_e3247 >= _e3225.y) {
                                                    phi_3122_ = _e3221;
                                                    break;
                                                }
                                                let _e3250 = local_71;
                                                phi_3122_ = mix(_e3217, _e3221, vec4(((_e3250 - _e3225.x) / (_e3225.y - _e3225.x))));
                                                break;
                                            }
                                        }
                                        let _e3257 = phi_3122_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3260 = (3u * (_e3211 + _e3159));
                                                let _e3263 = auxiliary.member[_e3260];
                                                let _e3267 = auxiliary.member[(_e3260 + 1u)];
                                                let _e3271 = auxiliary.member[(_e3260 + 2u)];
                                                let _e3274 = local_72;
                                                if (_e3274 <= _e3271.x) {
                                                    if (_e3271.x > 0f) {
                                                        let _e3278 = local_73;
                                                        phi_3144_ = (_e3278 / _e3271.x);
                                                    } else {
                                                        phi_3144_ = 1f;
                                                    }
                                                    let _e3281 = phi_3144_;
                                                    let _e3283 = (_e3263.xyz * _e3281);
                                                    phi_3163_ = vec4<f32>(_e3283.x, _e3283.y, _e3283.z, fma((_e3263.w - 1f), _e3281, 1f));
                                                    break;
                                                }
                                                let _e3293 = local_74;
                                                if (_e3293 >= _e3271.y) {
                                                    phi_3163_ = _e3267;
                                                    break;
                                                }
                                                let _e3296 = local_75;
                                                phi_3163_ = mix(_e3263, _e3267, vec4(((_e3296 - _e3271.x) / (_e3271.y - _e3271.x))));
                                                break;
                                            }
                                        }
                                        let _e3303 = phi_3163_;
                                        let _e3307 = mix(mix(_e3157, _e3205, _e3207), mix(_e3257, _e3303, _e3207), vec4(_e3104.y));
                                        phi_3173_ = ((_e3093.xyz * _e3307.w) + _e3307.xyz);
                                        break;
                                    }
                                }
                                let _e3314 = phi_3173_;
                                phi_3178_ = vec4<f32>(_e3314.x, _e3314.y, _e3314.z, 0f);
                            } else {
                                let _e3086 = image.member[(_e3080 + bitcast<u32>(_e2095.x))];
                                phi_3178_ = _e3086;
                            }
                            let _e3320 = phi_3178_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e3334 = image.member[(_e3080 + bitcast<u32>(_e2095.y))];
                                        if !(_e2053) {
                                            phi_3402_ = _e3334.xyz;
                                            break;
                                        }
                                        let _e3340 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e3342 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e3343 = floor(_e3342);
                                        let _e3344 = vec2<i32>(_e3343);
                                        let _e3345 = (_e3342 - _e3343);
                                        let _e3346 = clamp(_e3344, vec2<i32>(0i, 0i), _e3340);
                                        let _e3348 = clamp((_e3344 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e3340);
                                        let _e3351 = Uniforms.source[2i];
                                        let _e3354 = (bitcast<u32>(_e3346.y) * _e3351);
                                        let _e3356 = bitcast<u32>(_e3346.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3359 = (3u * (_e3354 + _e3356));
                                                let _e3362 = auxiliary.member[_e3359];
                                                let _e3366 = auxiliary.member[(_e3359 + 1u)];
                                                let _e3370 = auxiliary.member[(_e3359 + 2u)];
                                                let _e3373 = Uniforms.settings[2i];
                                                let _e3374 = min(_e3334.w, _e3373);
                                                local_76 = _e3374;
                                                local_77 = _e3374;
                                                local_78 = _e3374;
                                                local_79 = _e3374;
                                                local_80 = _e3374;
                                                local_81 = _e3374;
                                                local_82 = _e3374;
                                                local_83 = _e3374;
                                                local_84 = _e3374;
                                                local_85 = _e3374;
                                                local_86 = _e3374;
                                                local_87 = _e3374;
                                                if (_e3374 <= _e3370.x) {
                                                    if (_e3370.x > 0f) {
                                                        phi_3242_ = (_e3374 / _e3370.x);
                                                    } else {
                                                        phi_3242_ = 1f;
                                                    }
                                                    let _e3380 = phi_3242_;
                                                    let _e3382 = (_e3362.xyz * _e3380);
                                                    phi_3261_ = vec4<f32>(_e3382.x, _e3382.y, _e3382.z, fma((_e3362.w - 1f), _e3380, 1f));
                                                    break;
                                                }
                                                if (_e3374 >= _e3370.y) {
                                                    phi_3261_ = _e3366;
                                                    break;
                                                }
                                                phi_3261_ = mix(_e3362, _e3366, vec4(((_e3374 - _e3370.x) / (_e3370.y - _e3370.x))));
                                                break;
                                            }
                                        }
                                        let _e3398 = phi_3261_;
                                        let _e3400 = bitcast<u32>(_e3348.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3403 = (3u * (_e3354 + _e3400));
                                                let _e3406 = auxiliary.member[_e3403];
                                                let _e3410 = auxiliary.member[(_e3403 + 1u)];
                                                let _e3414 = auxiliary.member[(_e3403 + 2u)];
                                                let _e3417 = local_76;
                                                if (_e3417 <= _e3414.x) {
                                                    if (_e3414.x > 0f) {
                                                        let _e3421 = local_77;
                                                        phi_3285_ = (_e3421 / _e3414.x);
                                                    } else {
                                                        phi_3285_ = 1f;
                                                    }
                                                    let _e3424 = phi_3285_;
                                                    let _e3426 = (_e3406.xyz * _e3424);
                                                    phi_3304_ = vec4<f32>(_e3426.x, _e3426.y, _e3426.z, fma((_e3406.w - 1f), _e3424, 1f));
                                                    break;
                                                }
                                                let _e3436 = local_78;
                                                if (_e3436 >= _e3414.y) {
                                                    phi_3304_ = _e3410;
                                                    break;
                                                }
                                                let _e3439 = local_79;
                                                phi_3304_ = mix(_e3406, _e3410, vec4(((_e3439 - _e3414.x) / (_e3414.y - _e3414.x))));
                                                break;
                                            }
                                        }
                                        let _e3446 = phi_3304_;
                                        let _e3448 = vec4(_e3345.x);
                                        let _e3452 = (bitcast<u32>(_e3348.y) * _e3351);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3455 = (3u * (_e3452 + _e3356));
                                                let _e3458 = auxiliary.member[_e3455];
                                                let _e3462 = auxiliary.member[(_e3455 + 1u)];
                                                let _e3466 = auxiliary.member[(_e3455 + 2u)];
                                                let _e3469 = local_80;
                                                if (_e3469 <= _e3466.x) {
                                                    if (_e3466.x > 0f) {
                                                        let _e3473 = local_81;
                                                        phi_3332_ = (_e3473 / _e3466.x);
                                                    } else {
                                                        phi_3332_ = 1f;
                                                    }
                                                    let _e3476 = phi_3332_;
                                                    let _e3478 = (_e3458.xyz * _e3476);
                                                    phi_3351_ = vec4<f32>(_e3478.x, _e3478.y, _e3478.z, fma((_e3458.w - 1f), _e3476, 1f));
                                                    break;
                                                }
                                                let _e3488 = local_82;
                                                if (_e3488 >= _e3466.y) {
                                                    phi_3351_ = _e3462;
                                                    break;
                                                }
                                                let _e3491 = local_83;
                                                phi_3351_ = mix(_e3458, _e3462, vec4(((_e3491 - _e3466.x) / (_e3466.y - _e3466.x))));
                                                break;
                                            }
                                        }
                                        let _e3498 = phi_3351_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3501 = (3u * (_e3452 + _e3400));
                                                let _e3504 = auxiliary.member[_e3501];
                                                let _e3508 = auxiliary.member[(_e3501 + 1u)];
                                                let _e3512 = auxiliary.member[(_e3501 + 2u)];
                                                let _e3515 = local_84;
                                                if (_e3515 <= _e3512.x) {
                                                    if (_e3512.x > 0f) {
                                                        let _e3519 = local_85;
                                                        phi_3373_ = (_e3519 / _e3512.x);
                                                    } else {
                                                        phi_3373_ = 1f;
                                                    }
                                                    let _e3522 = phi_3373_;
                                                    let _e3524 = (_e3504.xyz * _e3522);
                                                    phi_3392_ = vec4<f32>(_e3524.x, _e3524.y, _e3524.z, fma((_e3504.w - 1f), _e3522, 1f));
                                                    break;
                                                }
                                                let _e3534 = local_86;
                                                if (_e3534 >= _e3512.y) {
                                                    phi_3392_ = _e3508;
                                                    break;
                                                }
                                                let _e3537 = local_87;
                                                phi_3392_ = mix(_e3504, _e3508, vec4(((_e3537 - _e3512.x) / (_e3512.y - _e3512.x))));
                                                break;
                                            }
                                        }
                                        let _e3544 = phi_3392_;
                                        let _e3548 = mix(mix(_e3398, _e3446, _e3448), mix(_e3498, _e3544, _e3448), vec4(_e3345.y));
                                        phi_3402_ = ((_e3334.xyz * _e3548.w) + _e3548.xyz);
                                        break;
                                    }
                                }
                                let _e3555 = phi_3402_;
                                phi_3407_ = vec4<f32>(_e3555.x, _e3555.y, _e3555.z, 0f);
                            } else {
                                let _e3327 = image.member[(_e3080 + bitcast<u32>(_e2095.y))];
                                phi_3407_ = _e3327;
                            }
                            let _e3561 = phi_3407_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e3576 = image.member[(_e3080 + bitcast<u32>(_e2095.z))];
                                        if !(_e2053) {
                                            phi_3632_ = _e3576.xyz;
                                            break;
                                        }
                                        let _e3582 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e3584 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e3585 = floor(_e3584);
                                        let _e3586 = vec2<i32>(_e3585);
                                        let _e3587 = (_e3584 - _e3585);
                                        let _e3588 = clamp(_e3586, vec2<i32>(0i, 0i), _e3582);
                                        let _e3590 = clamp((_e3586 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e3582);
                                        let _e3593 = Uniforms.source[2i];
                                        let _e3596 = (bitcast<u32>(_e3588.y) * _e3593);
                                        let _e3598 = bitcast<u32>(_e3588.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3601 = (3u * (_e3596 + _e3598));
                                                let _e3604 = auxiliary.member[_e3601];
                                                let _e3608 = auxiliary.member[(_e3601 + 1u)];
                                                let _e3612 = auxiliary.member[(_e3601 + 2u)];
                                                let _e3615 = Uniforms.settings[2i];
                                                let _e3616 = min(_e3576.w, _e3615);
                                                local_88 = _e3616;
                                                local_89 = _e3616;
                                                local_90 = _e3616;
                                                local_91 = _e3616;
                                                local_92 = _e3616;
                                                local_93 = _e3616;
                                                local_94 = _e3616;
                                                local_95 = _e3616;
                                                local_96 = _e3616;
                                                local_97 = _e3616;
                                                local_98 = _e3616;
                                                local_99 = _e3616;
                                                if (_e3616 <= _e3612.x) {
                                                    if (_e3612.x > 0f) {
                                                        phi_3472_ = (_e3616 / _e3612.x);
                                                    } else {
                                                        phi_3472_ = 1f;
                                                    }
                                                    let _e3622 = phi_3472_;
                                                    let _e3624 = (_e3604.xyz * _e3622);
                                                    phi_3491_ = vec4<f32>(_e3624.x, _e3624.y, _e3624.z, fma((_e3604.w - 1f), _e3622, 1f));
                                                    break;
                                                }
                                                if (_e3616 >= _e3612.y) {
                                                    phi_3491_ = _e3608;
                                                    break;
                                                }
                                                phi_3491_ = mix(_e3604, _e3608, vec4(((_e3616 - _e3612.x) / (_e3612.y - _e3612.x))));
                                                break;
                                            }
                                        }
                                        let _e3640 = phi_3491_;
                                        let _e3642 = bitcast<u32>(_e3590.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3645 = (3u * (_e3596 + _e3642));
                                                let _e3648 = auxiliary.member[_e3645];
                                                let _e3652 = auxiliary.member[(_e3645 + 1u)];
                                                let _e3656 = auxiliary.member[(_e3645 + 2u)];
                                                let _e3659 = local_88;
                                                if (_e3659 <= _e3656.x) {
                                                    if (_e3656.x > 0f) {
                                                        let _e3663 = local_89;
                                                        phi_3515_ = (_e3663 / _e3656.x);
                                                    } else {
                                                        phi_3515_ = 1f;
                                                    }
                                                    let _e3666 = phi_3515_;
                                                    let _e3668 = (_e3648.xyz * _e3666);
                                                    phi_3534_ = vec4<f32>(_e3668.x, _e3668.y, _e3668.z, fma((_e3648.w - 1f), _e3666, 1f));
                                                    break;
                                                }
                                                let _e3678 = local_90;
                                                if (_e3678 >= _e3656.y) {
                                                    phi_3534_ = _e3652;
                                                    break;
                                                }
                                                let _e3681 = local_91;
                                                phi_3534_ = mix(_e3648, _e3652, vec4(((_e3681 - _e3656.x) / (_e3656.y - _e3656.x))));
                                                break;
                                            }
                                        }
                                        let _e3688 = phi_3534_;
                                        let _e3690 = vec4(_e3587.x);
                                        let _e3694 = (bitcast<u32>(_e3590.y) * _e3593);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3697 = (3u * (_e3694 + _e3598));
                                                let _e3700 = auxiliary.member[_e3697];
                                                let _e3704 = auxiliary.member[(_e3697 + 1u)];
                                                let _e3708 = auxiliary.member[(_e3697 + 2u)];
                                                let _e3711 = local_92;
                                                if (_e3711 <= _e3708.x) {
                                                    if (_e3708.x > 0f) {
                                                        let _e3715 = local_93;
                                                        phi_3562_ = (_e3715 / _e3708.x);
                                                    } else {
                                                        phi_3562_ = 1f;
                                                    }
                                                    let _e3718 = phi_3562_;
                                                    let _e3720 = (_e3700.xyz * _e3718);
                                                    phi_3581_ = vec4<f32>(_e3720.x, _e3720.y, _e3720.z, fma((_e3700.w - 1f), _e3718, 1f));
                                                    break;
                                                }
                                                let _e3730 = local_94;
                                                if (_e3730 >= _e3708.y) {
                                                    phi_3581_ = _e3704;
                                                    break;
                                                }
                                                let _e3733 = local_95;
                                                phi_3581_ = mix(_e3700, _e3704, vec4(((_e3733 - _e3708.x) / (_e3708.y - _e3708.x))));
                                                break;
                                            }
                                        }
                                        let _e3740 = phi_3581_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3743 = (3u * (_e3694 + _e3642));
                                                let _e3746 = auxiliary.member[_e3743];
                                                let _e3750 = auxiliary.member[(_e3743 + 1u)];
                                                let _e3754 = auxiliary.member[(_e3743 + 2u)];
                                                let _e3757 = local_96;
                                                if (_e3757 <= _e3754.x) {
                                                    if (_e3754.x > 0f) {
                                                        let _e3761 = local_97;
                                                        phi_3603_ = (_e3761 / _e3754.x);
                                                    } else {
                                                        phi_3603_ = 1f;
                                                    }
                                                    let _e3764 = phi_3603_;
                                                    let _e3766 = (_e3746.xyz * _e3764);
                                                    phi_3622_ = vec4<f32>(_e3766.x, _e3766.y, _e3766.z, fma((_e3746.w - 1f), _e3764, 1f));
                                                    break;
                                                }
                                                let _e3776 = local_98;
                                                if (_e3776 >= _e3754.y) {
                                                    phi_3622_ = _e3750;
                                                    break;
                                                }
                                                let _e3779 = local_99;
                                                phi_3622_ = mix(_e3746, _e3750, vec4(((_e3779 - _e3754.x) / (_e3754.y - _e3754.x))));
                                                break;
                                            }
                                        }
                                        let _e3786 = phi_3622_;
                                        let _e3790 = mix(mix(_e3640, _e3688, _e3690), mix(_e3740, _e3786, _e3690), vec4(_e3587.y));
                                        phi_3632_ = ((_e3576.xyz * _e3790.w) + _e3790.xyz);
                                        break;
                                    }
                                }
                                let _e3797 = phi_3632_;
                                phi_3637_ = vec4<f32>(_e3797.x, _e3797.y, _e3797.z, 0f);
                            } else {
                                let _e3569 = image.member[(_e3080 + bitcast<u32>(_e2095.z))];
                                phi_3637_ = _e3569;
                            }
                            let _e3803 = phi_3637_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e3818 = image.member[(_e3080 + bitcast<u32>(_e2095.w))];
                                        if !(_e2053) {
                                            phi_3862_ = _e3818.xyz;
                                            break;
                                        }
                                        let _e3824 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e3826 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e3827 = floor(_e3826);
                                        let _e3828 = vec2<i32>(_e3827);
                                        let _e3829 = (_e3826 - _e3827);
                                        let _e3830 = clamp(_e3828, vec2<i32>(0i, 0i), _e3824);
                                        let _e3832 = clamp((_e3828 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e3824);
                                        let _e3835 = Uniforms.source[2i];
                                        let _e3838 = (bitcast<u32>(_e3830.y) * _e3835);
                                        let _e3840 = bitcast<u32>(_e3830.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3843 = (3u * (_e3838 + _e3840));
                                                let _e3846 = auxiliary.member[_e3843];
                                                let _e3850 = auxiliary.member[(_e3843 + 1u)];
                                                let _e3854 = auxiliary.member[(_e3843 + 2u)];
                                                let _e3857 = Uniforms.settings[2i];
                                                let _e3858 = min(_e3818.w, _e3857);
                                                local_100 = _e3858;
                                                local_101 = _e3858;
                                                local_102 = _e3858;
                                                local_103 = _e3858;
                                                local_104 = _e3858;
                                                local_105 = _e3858;
                                                local_106 = _e3858;
                                                local_107 = _e3858;
                                                local_108 = _e3858;
                                                local_109 = _e3858;
                                                local_110 = _e3858;
                                                local_111 = _e3858;
                                                if (_e3858 <= _e3854.x) {
                                                    if (_e3854.x > 0f) {
                                                        phi_3702_ = (_e3858 / _e3854.x);
                                                    } else {
                                                        phi_3702_ = 1f;
                                                    }
                                                    let _e3864 = phi_3702_;
                                                    let _e3866 = (_e3846.xyz * _e3864);
                                                    phi_3721_ = vec4<f32>(_e3866.x, _e3866.y, _e3866.z, fma((_e3846.w - 1f), _e3864, 1f));
                                                    break;
                                                }
                                                if (_e3858 >= _e3854.y) {
                                                    phi_3721_ = _e3850;
                                                    break;
                                                }
                                                phi_3721_ = mix(_e3846, _e3850, vec4(((_e3858 - _e3854.x) / (_e3854.y - _e3854.x))));
                                                break;
                                            }
                                        }
                                        let _e3882 = phi_3721_;
                                        let _e3884 = bitcast<u32>(_e3832.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3887 = (3u * (_e3838 + _e3884));
                                                let _e3890 = auxiliary.member[_e3887];
                                                let _e3894 = auxiliary.member[(_e3887 + 1u)];
                                                let _e3898 = auxiliary.member[(_e3887 + 2u)];
                                                let _e3901 = local_100;
                                                if (_e3901 <= _e3898.x) {
                                                    if (_e3898.x > 0f) {
                                                        let _e3905 = local_101;
                                                        phi_3745_ = (_e3905 / _e3898.x);
                                                    } else {
                                                        phi_3745_ = 1f;
                                                    }
                                                    let _e3908 = phi_3745_;
                                                    let _e3910 = (_e3890.xyz * _e3908);
                                                    phi_3764_ = vec4<f32>(_e3910.x, _e3910.y, _e3910.z, fma((_e3890.w - 1f), _e3908, 1f));
                                                    break;
                                                }
                                                let _e3920 = local_102;
                                                if (_e3920 >= _e3898.y) {
                                                    phi_3764_ = _e3894;
                                                    break;
                                                }
                                                let _e3923 = local_103;
                                                phi_3764_ = mix(_e3890, _e3894, vec4(((_e3923 - _e3898.x) / (_e3898.y - _e3898.x))));
                                                break;
                                            }
                                        }
                                        let _e3930 = phi_3764_;
                                        let _e3932 = vec4(_e3829.x);
                                        let _e3936 = (bitcast<u32>(_e3832.y) * _e3835);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3939 = (3u * (_e3936 + _e3840));
                                                let _e3942 = auxiliary.member[_e3939];
                                                let _e3946 = auxiliary.member[(_e3939 + 1u)];
                                                let _e3950 = auxiliary.member[(_e3939 + 2u)];
                                                let _e3953 = local_104;
                                                if (_e3953 <= _e3950.x) {
                                                    if (_e3950.x > 0f) {
                                                        let _e3957 = local_105;
                                                        phi_3792_ = (_e3957 / _e3950.x);
                                                    } else {
                                                        phi_3792_ = 1f;
                                                    }
                                                    let _e3960 = phi_3792_;
                                                    let _e3962 = (_e3942.xyz * _e3960);
                                                    phi_3811_ = vec4<f32>(_e3962.x, _e3962.y, _e3962.z, fma((_e3942.w - 1f), _e3960, 1f));
                                                    break;
                                                }
                                                let _e3972 = local_106;
                                                if (_e3972 >= _e3950.y) {
                                                    phi_3811_ = _e3946;
                                                    break;
                                                }
                                                let _e3975 = local_107;
                                                phi_3811_ = mix(_e3942, _e3946, vec4(((_e3975 - _e3950.x) / (_e3950.y - _e3950.x))));
                                                break;
                                            }
                                        }
                                        let _e3982 = phi_3811_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e3985 = (3u * (_e3936 + _e3884));
                                                let _e3988 = auxiliary.member[_e3985];
                                                let _e3992 = auxiliary.member[(_e3985 + 1u)];
                                                let _e3996 = auxiliary.member[(_e3985 + 2u)];
                                                let _e3999 = local_108;
                                                if (_e3999 <= _e3996.x) {
                                                    if (_e3996.x > 0f) {
                                                        let _e4003 = local_109;
                                                        phi_3833_ = (_e4003 / _e3996.x);
                                                    } else {
                                                        phi_3833_ = 1f;
                                                    }
                                                    let _e4006 = phi_3833_;
                                                    let _e4008 = (_e3988.xyz * _e4006);
                                                    phi_3852_ = vec4<f32>(_e4008.x, _e4008.y, _e4008.z, fma((_e3988.w - 1f), _e4006, 1f));
                                                    break;
                                                }
                                                let _e4018 = local_110;
                                                if (_e4018 >= _e3996.y) {
                                                    phi_3852_ = _e3992;
                                                    break;
                                                }
                                                let _e4021 = local_111;
                                                phi_3852_ = mix(_e3988, _e3992, vec4(((_e4021 - _e3996.x) / (_e3996.y - _e3996.x))));
                                                break;
                                            }
                                        }
                                        let _e4028 = phi_3852_;
                                        let _e4032 = mix(mix(_e3882, _e3930, _e3932), mix(_e3982, _e4028, _e3932), vec4(_e3829.y));
                                        phi_3862_ = ((_e3818.xyz * _e4032.w) + _e4032.xyz);
                                        break;
                                    }
                                }
                                let _e4039 = phi_3862_;
                                phi_3867_ = vec4<f32>(_e4039.x, _e4039.y, _e4039.z, 0f);
                            } else {
                                let _e3811 = image.member[(_e3080 + bitcast<u32>(_e2095.w))];
                                phi_3867_ = _e3811;
                            }
                            let _e4045 = phi_3867_;
                            let _e4053 = (bitcast<u32>(_e2101.z) * _e1283);
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e4066 = image.member[(_e4053 + bitcast<u32>(_e2095.x))];
                                        if !(_e2053) {
                                            phi_4098_ = _e4066.xyz;
                                            break;
                                        }
                                        let _e4072 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e4074 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e4075 = floor(_e4074);
                                        let _e4076 = vec2<i32>(_e4075);
                                        let _e4077 = (_e4074 - _e4075);
                                        let _e4078 = clamp(_e4076, vec2<i32>(0i, 0i), _e4072);
                                        let _e4080 = clamp((_e4076 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e4072);
                                        let _e4083 = Uniforms.source[2i];
                                        let _e4086 = (bitcast<u32>(_e4078.y) * _e4083);
                                        let _e4088 = bitcast<u32>(_e4078.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4091 = (3u * (_e4086 + _e4088));
                                                let _e4094 = auxiliary.member[_e4091];
                                                let _e4098 = auxiliary.member[(_e4091 + 1u)];
                                                let _e4102 = auxiliary.member[(_e4091 + 2u)];
                                                let _e4105 = Uniforms.settings[2i];
                                                let _e4106 = min(_e4066.w, _e4105);
                                                local_112 = _e4106;
                                                local_113 = _e4106;
                                                local_114 = _e4106;
                                                local_115 = _e4106;
                                                local_116 = _e4106;
                                                local_117 = _e4106;
                                                local_118 = _e4106;
                                                local_119 = _e4106;
                                                local_120 = _e4106;
                                                local_121 = _e4106;
                                                local_122 = _e4106;
                                                local_123 = _e4106;
                                                if (_e4106 <= _e4102.x) {
                                                    if (_e4102.x > 0f) {
                                                        phi_3938_ = (_e4106 / _e4102.x);
                                                    } else {
                                                        phi_3938_ = 1f;
                                                    }
                                                    let _e4112 = phi_3938_;
                                                    let _e4114 = (_e4094.xyz * _e4112);
                                                    phi_3957_ = vec4<f32>(_e4114.x, _e4114.y, _e4114.z, fma((_e4094.w - 1f), _e4112, 1f));
                                                    break;
                                                }
                                                if (_e4106 >= _e4102.y) {
                                                    phi_3957_ = _e4098;
                                                    break;
                                                }
                                                phi_3957_ = mix(_e4094, _e4098, vec4(((_e4106 - _e4102.x) / (_e4102.y - _e4102.x))));
                                                break;
                                            }
                                        }
                                        let _e4130 = phi_3957_;
                                        let _e4132 = bitcast<u32>(_e4080.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4135 = (3u * (_e4086 + _e4132));
                                                let _e4138 = auxiliary.member[_e4135];
                                                let _e4142 = auxiliary.member[(_e4135 + 1u)];
                                                let _e4146 = auxiliary.member[(_e4135 + 2u)];
                                                let _e4149 = local_112;
                                                if (_e4149 <= _e4146.x) {
                                                    if (_e4146.x > 0f) {
                                                        let _e4153 = local_113;
                                                        phi_3981_ = (_e4153 / _e4146.x);
                                                    } else {
                                                        phi_3981_ = 1f;
                                                    }
                                                    let _e4156 = phi_3981_;
                                                    let _e4158 = (_e4138.xyz * _e4156);
                                                    phi_4000_ = vec4<f32>(_e4158.x, _e4158.y, _e4158.z, fma((_e4138.w - 1f), _e4156, 1f));
                                                    break;
                                                }
                                                let _e4168 = local_114;
                                                if (_e4168 >= _e4146.y) {
                                                    phi_4000_ = _e4142;
                                                    break;
                                                }
                                                let _e4171 = local_115;
                                                phi_4000_ = mix(_e4138, _e4142, vec4(((_e4171 - _e4146.x) / (_e4146.y - _e4146.x))));
                                                break;
                                            }
                                        }
                                        let _e4178 = phi_4000_;
                                        let _e4180 = vec4(_e4077.x);
                                        let _e4184 = (bitcast<u32>(_e4080.y) * _e4083);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4187 = (3u * (_e4184 + _e4088));
                                                let _e4190 = auxiliary.member[_e4187];
                                                let _e4194 = auxiliary.member[(_e4187 + 1u)];
                                                let _e4198 = auxiliary.member[(_e4187 + 2u)];
                                                let _e4201 = local_116;
                                                if (_e4201 <= _e4198.x) {
                                                    if (_e4198.x > 0f) {
                                                        let _e4205 = local_117;
                                                        phi_4028_ = (_e4205 / _e4198.x);
                                                    } else {
                                                        phi_4028_ = 1f;
                                                    }
                                                    let _e4208 = phi_4028_;
                                                    let _e4210 = (_e4190.xyz * _e4208);
                                                    phi_4047_ = vec4<f32>(_e4210.x, _e4210.y, _e4210.z, fma((_e4190.w - 1f), _e4208, 1f));
                                                    break;
                                                }
                                                let _e4220 = local_118;
                                                if (_e4220 >= _e4198.y) {
                                                    phi_4047_ = _e4194;
                                                    break;
                                                }
                                                let _e4223 = local_119;
                                                phi_4047_ = mix(_e4190, _e4194, vec4(((_e4223 - _e4198.x) / (_e4198.y - _e4198.x))));
                                                break;
                                            }
                                        }
                                        let _e4230 = phi_4047_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4233 = (3u * (_e4184 + _e4132));
                                                let _e4236 = auxiliary.member[_e4233];
                                                let _e4240 = auxiliary.member[(_e4233 + 1u)];
                                                let _e4244 = auxiliary.member[(_e4233 + 2u)];
                                                let _e4247 = local_120;
                                                if (_e4247 <= _e4244.x) {
                                                    if (_e4244.x > 0f) {
                                                        let _e4251 = local_121;
                                                        phi_4069_ = (_e4251 / _e4244.x);
                                                    } else {
                                                        phi_4069_ = 1f;
                                                    }
                                                    let _e4254 = phi_4069_;
                                                    let _e4256 = (_e4236.xyz * _e4254);
                                                    phi_4088_ = vec4<f32>(_e4256.x, _e4256.y, _e4256.z, fma((_e4236.w - 1f), _e4254, 1f));
                                                    break;
                                                }
                                                let _e4266 = local_122;
                                                if (_e4266 >= _e4244.y) {
                                                    phi_4088_ = _e4240;
                                                    break;
                                                }
                                                let _e4269 = local_123;
                                                phi_4088_ = mix(_e4236, _e4240, vec4(((_e4269 - _e4244.x) / (_e4244.y - _e4244.x))));
                                                break;
                                            }
                                        }
                                        let _e4276 = phi_4088_;
                                        let _e4280 = mix(mix(_e4130, _e4178, _e4180), mix(_e4230, _e4276, _e4180), vec4(_e4077.y));
                                        phi_4098_ = ((_e4066.xyz * _e4280.w) + _e4280.xyz);
                                        break;
                                    }
                                }
                                let _e4287 = phi_4098_;
                                phi_4103_ = vec4<f32>(_e4287.x, _e4287.y, _e4287.z, 0f);
                            } else {
                                let _e4059 = image.member[(_e4053 + bitcast<u32>(_e2095.x))];
                                phi_4103_ = _e4059;
                            }
                            let _e4293 = phi_4103_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e4307 = image.member[(_e4053 + bitcast<u32>(_e2095.y))];
                                        if !(_e2053) {
                                            phi_4327_ = _e4307.xyz;
                                            break;
                                        }
                                        let _e4313 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e4315 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e4316 = floor(_e4315);
                                        let _e4317 = vec2<i32>(_e4316);
                                        let _e4318 = (_e4315 - _e4316);
                                        let _e4319 = clamp(_e4317, vec2<i32>(0i, 0i), _e4313);
                                        let _e4321 = clamp((_e4317 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e4313);
                                        let _e4324 = Uniforms.source[2i];
                                        let _e4327 = (bitcast<u32>(_e4319.y) * _e4324);
                                        let _e4329 = bitcast<u32>(_e4319.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4332 = (3u * (_e4327 + _e4329));
                                                let _e4335 = auxiliary.member[_e4332];
                                                let _e4339 = auxiliary.member[(_e4332 + 1u)];
                                                let _e4343 = auxiliary.member[(_e4332 + 2u)];
                                                let _e4346 = Uniforms.settings[2i];
                                                let _e4347 = min(_e4307.w, _e4346);
                                                local_124 = _e4347;
                                                local_125 = _e4347;
                                                local_126 = _e4347;
                                                local_127 = _e4347;
                                                local_128 = _e4347;
                                                local_129 = _e4347;
                                                local_130 = _e4347;
                                                local_131 = _e4347;
                                                local_132 = _e4347;
                                                local_133 = _e4347;
                                                local_134 = _e4347;
                                                local_135 = _e4347;
                                                if (_e4347 <= _e4343.x) {
                                                    if (_e4343.x > 0f) {
                                                        phi_4167_ = (_e4347 / _e4343.x);
                                                    } else {
                                                        phi_4167_ = 1f;
                                                    }
                                                    let _e4353 = phi_4167_;
                                                    let _e4355 = (_e4335.xyz * _e4353);
                                                    phi_4186_ = vec4<f32>(_e4355.x, _e4355.y, _e4355.z, fma((_e4335.w - 1f), _e4353, 1f));
                                                    break;
                                                }
                                                if (_e4347 >= _e4343.y) {
                                                    phi_4186_ = _e4339;
                                                    break;
                                                }
                                                phi_4186_ = mix(_e4335, _e4339, vec4(((_e4347 - _e4343.x) / (_e4343.y - _e4343.x))));
                                                break;
                                            }
                                        }
                                        let _e4371 = phi_4186_;
                                        let _e4373 = bitcast<u32>(_e4321.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4376 = (3u * (_e4327 + _e4373));
                                                let _e4379 = auxiliary.member[_e4376];
                                                let _e4383 = auxiliary.member[(_e4376 + 1u)];
                                                let _e4387 = auxiliary.member[(_e4376 + 2u)];
                                                let _e4390 = local_124;
                                                if (_e4390 <= _e4387.x) {
                                                    if (_e4387.x > 0f) {
                                                        let _e4394 = local_125;
                                                        phi_4210_ = (_e4394 / _e4387.x);
                                                    } else {
                                                        phi_4210_ = 1f;
                                                    }
                                                    let _e4397 = phi_4210_;
                                                    let _e4399 = (_e4379.xyz * _e4397);
                                                    phi_4229_ = vec4<f32>(_e4399.x, _e4399.y, _e4399.z, fma((_e4379.w - 1f), _e4397, 1f));
                                                    break;
                                                }
                                                let _e4409 = local_126;
                                                if (_e4409 >= _e4387.y) {
                                                    phi_4229_ = _e4383;
                                                    break;
                                                }
                                                let _e4412 = local_127;
                                                phi_4229_ = mix(_e4379, _e4383, vec4(((_e4412 - _e4387.x) / (_e4387.y - _e4387.x))));
                                                break;
                                            }
                                        }
                                        let _e4419 = phi_4229_;
                                        let _e4421 = vec4(_e4318.x);
                                        let _e4425 = (bitcast<u32>(_e4321.y) * _e4324);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4428 = (3u * (_e4425 + _e4329));
                                                let _e4431 = auxiliary.member[_e4428];
                                                let _e4435 = auxiliary.member[(_e4428 + 1u)];
                                                let _e4439 = auxiliary.member[(_e4428 + 2u)];
                                                let _e4442 = local_128;
                                                if (_e4442 <= _e4439.x) {
                                                    if (_e4439.x > 0f) {
                                                        let _e4446 = local_129;
                                                        phi_4257_ = (_e4446 / _e4439.x);
                                                    } else {
                                                        phi_4257_ = 1f;
                                                    }
                                                    let _e4449 = phi_4257_;
                                                    let _e4451 = (_e4431.xyz * _e4449);
                                                    phi_4276_ = vec4<f32>(_e4451.x, _e4451.y, _e4451.z, fma((_e4431.w - 1f), _e4449, 1f));
                                                    break;
                                                }
                                                let _e4461 = local_130;
                                                if (_e4461 >= _e4439.y) {
                                                    phi_4276_ = _e4435;
                                                    break;
                                                }
                                                let _e4464 = local_131;
                                                phi_4276_ = mix(_e4431, _e4435, vec4(((_e4464 - _e4439.x) / (_e4439.y - _e4439.x))));
                                                break;
                                            }
                                        }
                                        let _e4471 = phi_4276_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4474 = (3u * (_e4425 + _e4373));
                                                let _e4477 = auxiliary.member[_e4474];
                                                let _e4481 = auxiliary.member[(_e4474 + 1u)];
                                                let _e4485 = auxiliary.member[(_e4474 + 2u)];
                                                let _e4488 = local_132;
                                                if (_e4488 <= _e4485.x) {
                                                    if (_e4485.x > 0f) {
                                                        let _e4492 = local_133;
                                                        phi_4298_ = (_e4492 / _e4485.x);
                                                    } else {
                                                        phi_4298_ = 1f;
                                                    }
                                                    let _e4495 = phi_4298_;
                                                    let _e4497 = (_e4477.xyz * _e4495);
                                                    phi_4317_ = vec4<f32>(_e4497.x, _e4497.y, _e4497.z, fma((_e4477.w - 1f), _e4495, 1f));
                                                    break;
                                                }
                                                let _e4507 = local_134;
                                                if (_e4507 >= _e4485.y) {
                                                    phi_4317_ = _e4481;
                                                    break;
                                                }
                                                let _e4510 = local_135;
                                                phi_4317_ = mix(_e4477, _e4481, vec4(((_e4510 - _e4485.x) / (_e4485.y - _e4485.x))));
                                                break;
                                            }
                                        }
                                        let _e4517 = phi_4317_;
                                        let _e4521 = mix(mix(_e4371, _e4419, _e4421), mix(_e4471, _e4517, _e4421), vec4(_e4318.y));
                                        phi_4327_ = ((_e4307.xyz * _e4521.w) + _e4521.xyz);
                                        break;
                                    }
                                }
                                let _e4528 = phi_4327_;
                                phi_4332_ = vec4<f32>(_e4528.x, _e4528.y, _e4528.z, 0f);
                            } else {
                                let _e4300 = image.member[(_e4053 + bitcast<u32>(_e2095.y))];
                                phi_4332_ = _e4300;
                            }
                            let _e4534 = phi_4332_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e4549 = image.member[(_e4053 + bitcast<u32>(_e2095.z))];
                                        if !(_e2053) {
                                            phi_4557_ = _e4549.xyz;
                                            break;
                                        }
                                        let _e4555 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e4557 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e4558 = floor(_e4557);
                                        let _e4559 = vec2<i32>(_e4558);
                                        let _e4560 = (_e4557 - _e4558);
                                        let _e4561 = clamp(_e4559, vec2<i32>(0i, 0i), _e4555);
                                        let _e4563 = clamp((_e4559 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e4555);
                                        let _e4566 = Uniforms.source[2i];
                                        let _e4569 = (bitcast<u32>(_e4561.y) * _e4566);
                                        let _e4571 = bitcast<u32>(_e4561.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4574 = (3u * (_e4569 + _e4571));
                                                let _e4577 = auxiliary.member[_e4574];
                                                let _e4581 = auxiliary.member[(_e4574 + 1u)];
                                                let _e4585 = auxiliary.member[(_e4574 + 2u)];
                                                let _e4588 = Uniforms.settings[2i];
                                                let _e4589 = min(_e4549.w, _e4588);
                                                local_136 = _e4589;
                                                local_137 = _e4589;
                                                local_138 = _e4589;
                                                local_139 = _e4589;
                                                local_140 = _e4589;
                                                local_141 = _e4589;
                                                local_142 = _e4589;
                                                local_143 = _e4589;
                                                local_144 = _e4589;
                                                local_145 = _e4589;
                                                local_146 = _e4589;
                                                local_147 = _e4589;
                                                if (_e4589 <= _e4585.x) {
                                                    if (_e4585.x > 0f) {
                                                        phi_4397_ = (_e4589 / _e4585.x);
                                                    } else {
                                                        phi_4397_ = 1f;
                                                    }
                                                    let _e4595 = phi_4397_;
                                                    let _e4597 = (_e4577.xyz * _e4595);
                                                    phi_4416_ = vec4<f32>(_e4597.x, _e4597.y, _e4597.z, fma((_e4577.w - 1f), _e4595, 1f));
                                                    break;
                                                }
                                                if (_e4589 >= _e4585.y) {
                                                    phi_4416_ = _e4581;
                                                    break;
                                                }
                                                phi_4416_ = mix(_e4577, _e4581, vec4(((_e4589 - _e4585.x) / (_e4585.y - _e4585.x))));
                                                break;
                                            }
                                        }
                                        let _e4613 = phi_4416_;
                                        let _e4615 = bitcast<u32>(_e4563.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4618 = (3u * (_e4569 + _e4615));
                                                let _e4621 = auxiliary.member[_e4618];
                                                let _e4625 = auxiliary.member[(_e4618 + 1u)];
                                                let _e4629 = auxiliary.member[(_e4618 + 2u)];
                                                let _e4632 = local_136;
                                                if (_e4632 <= _e4629.x) {
                                                    if (_e4629.x > 0f) {
                                                        let _e4636 = local_137;
                                                        phi_4440_ = (_e4636 / _e4629.x);
                                                    } else {
                                                        phi_4440_ = 1f;
                                                    }
                                                    let _e4639 = phi_4440_;
                                                    let _e4641 = (_e4621.xyz * _e4639);
                                                    phi_4459_ = vec4<f32>(_e4641.x, _e4641.y, _e4641.z, fma((_e4621.w - 1f), _e4639, 1f));
                                                    break;
                                                }
                                                let _e4651 = local_138;
                                                if (_e4651 >= _e4629.y) {
                                                    phi_4459_ = _e4625;
                                                    break;
                                                }
                                                let _e4654 = local_139;
                                                phi_4459_ = mix(_e4621, _e4625, vec4(((_e4654 - _e4629.x) / (_e4629.y - _e4629.x))));
                                                break;
                                            }
                                        }
                                        let _e4661 = phi_4459_;
                                        let _e4663 = vec4(_e4560.x);
                                        let _e4667 = (bitcast<u32>(_e4563.y) * _e4566);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4670 = (3u * (_e4667 + _e4571));
                                                let _e4673 = auxiliary.member[_e4670];
                                                let _e4677 = auxiliary.member[(_e4670 + 1u)];
                                                let _e4681 = auxiliary.member[(_e4670 + 2u)];
                                                let _e4684 = local_140;
                                                if (_e4684 <= _e4681.x) {
                                                    if (_e4681.x > 0f) {
                                                        let _e4688 = local_141;
                                                        phi_4487_ = (_e4688 / _e4681.x);
                                                    } else {
                                                        phi_4487_ = 1f;
                                                    }
                                                    let _e4691 = phi_4487_;
                                                    let _e4693 = (_e4673.xyz * _e4691);
                                                    phi_4506_ = vec4<f32>(_e4693.x, _e4693.y, _e4693.z, fma((_e4673.w - 1f), _e4691, 1f));
                                                    break;
                                                }
                                                let _e4703 = local_142;
                                                if (_e4703 >= _e4681.y) {
                                                    phi_4506_ = _e4677;
                                                    break;
                                                }
                                                let _e4706 = local_143;
                                                phi_4506_ = mix(_e4673, _e4677, vec4(((_e4706 - _e4681.x) / (_e4681.y - _e4681.x))));
                                                break;
                                            }
                                        }
                                        let _e4713 = phi_4506_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4716 = (3u * (_e4667 + _e4615));
                                                let _e4719 = auxiliary.member[_e4716];
                                                let _e4723 = auxiliary.member[(_e4716 + 1u)];
                                                let _e4727 = auxiliary.member[(_e4716 + 2u)];
                                                let _e4730 = local_144;
                                                if (_e4730 <= _e4727.x) {
                                                    if (_e4727.x > 0f) {
                                                        let _e4734 = local_145;
                                                        phi_4528_ = (_e4734 / _e4727.x);
                                                    } else {
                                                        phi_4528_ = 1f;
                                                    }
                                                    let _e4737 = phi_4528_;
                                                    let _e4739 = (_e4719.xyz * _e4737);
                                                    phi_4547_ = vec4<f32>(_e4739.x, _e4739.y, _e4739.z, fma((_e4719.w - 1f), _e4737, 1f));
                                                    break;
                                                }
                                                let _e4749 = local_146;
                                                if (_e4749 >= _e4727.y) {
                                                    phi_4547_ = _e4723;
                                                    break;
                                                }
                                                let _e4752 = local_147;
                                                phi_4547_ = mix(_e4719, _e4723, vec4(((_e4752 - _e4727.x) / (_e4727.y - _e4727.x))));
                                                break;
                                            }
                                        }
                                        let _e4759 = phi_4547_;
                                        let _e4763 = mix(mix(_e4613, _e4661, _e4663), mix(_e4713, _e4759, _e4663), vec4(_e4560.y));
                                        phi_4557_ = ((_e4549.xyz * _e4763.w) + _e4763.xyz);
                                        break;
                                    }
                                }
                                let _e4770 = phi_4557_;
                                phi_4562_ = vec4<f32>(_e4770.x, _e4770.y, _e4770.z, 0f);
                            } else {
                                let _e4542 = image.member[(_e4053 + bitcast<u32>(_e2095.z))];
                                phi_4562_ = _e4542;
                            }
                            let _e4776 = phi_4562_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e4791 = image.member[(_e4053 + bitcast<u32>(_e2095.w))];
                                        if !(_e2053) {
                                            phi_4787_ = _e4791.xyz;
                                            break;
                                        }
                                        let _e4797 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e4799 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e4800 = floor(_e4799);
                                        let _e4801 = vec2<i32>(_e4800);
                                        let _e4802 = (_e4799 - _e4800);
                                        let _e4803 = clamp(_e4801, vec2<i32>(0i, 0i), _e4797);
                                        let _e4805 = clamp((_e4801 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e4797);
                                        let _e4808 = Uniforms.source[2i];
                                        let _e4811 = (bitcast<u32>(_e4803.y) * _e4808);
                                        let _e4813 = bitcast<u32>(_e4803.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4816 = (3u * (_e4811 + _e4813));
                                                let _e4819 = auxiliary.member[_e4816];
                                                let _e4823 = auxiliary.member[(_e4816 + 1u)];
                                                let _e4827 = auxiliary.member[(_e4816 + 2u)];
                                                let _e4830 = Uniforms.settings[2i];
                                                let _e4831 = min(_e4791.w, _e4830);
                                                local_148 = _e4831;
                                                local_149 = _e4831;
                                                local_150 = _e4831;
                                                local_151 = _e4831;
                                                local_152 = _e4831;
                                                local_153 = _e4831;
                                                local_154 = _e4831;
                                                local_155 = _e4831;
                                                local_156 = _e4831;
                                                local_157 = _e4831;
                                                local_158 = _e4831;
                                                local_159 = _e4831;
                                                if (_e4831 <= _e4827.x) {
                                                    if (_e4827.x > 0f) {
                                                        phi_4627_ = (_e4831 / _e4827.x);
                                                    } else {
                                                        phi_4627_ = 1f;
                                                    }
                                                    let _e4837 = phi_4627_;
                                                    let _e4839 = (_e4819.xyz * _e4837);
                                                    phi_4646_ = vec4<f32>(_e4839.x, _e4839.y, _e4839.z, fma((_e4819.w - 1f), _e4837, 1f));
                                                    break;
                                                }
                                                if (_e4831 >= _e4827.y) {
                                                    phi_4646_ = _e4823;
                                                    break;
                                                }
                                                phi_4646_ = mix(_e4819, _e4823, vec4(((_e4831 - _e4827.x) / (_e4827.y - _e4827.x))));
                                                break;
                                            }
                                        }
                                        let _e4855 = phi_4646_;
                                        let _e4857 = bitcast<u32>(_e4805.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4860 = (3u * (_e4811 + _e4857));
                                                let _e4863 = auxiliary.member[_e4860];
                                                let _e4867 = auxiliary.member[(_e4860 + 1u)];
                                                let _e4871 = auxiliary.member[(_e4860 + 2u)];
                                                let _e4874 = local_148;
                                                if (_e4874 <= _e4871.x) {
                                                    if (_e4871.x > 0f) {
                                                        let _e4878 = local_149;
                                                        phi_4670_ = (_e4878 / _e4871.x);
                                                    } else {
                                                        phi_4670_ = 1f;
                                                    }
                                                    let _e4881 = phi_4670_;
                                                    let _e4883 = (_e4863.xyz * _e4881);
                                                    phi_4689_ = vec4<f32>(_e4883.x, _e4883.y, _e4883.z, fma((_e4863.w - 1f), _e4881, 1f));
                                                    break;
                                                }
                                                let _e4893 = local_150;
                                                if (_e4893 >= _e4871.y) {
                                                    phi_4689_ = _e4867;
                                                    break;
                                                }
                                                let _e4896 = local_151;
                                                phi_4689_ = mix(_e4863, _e4867, vec4(((_e4896 - _e4871.x) / (_e4871.y - _e4871.x))));
                                                break;
                                            }
                                        }
                                        let _e4903 = phi_4689_;
                                        let _e4905 = vec4(_e4802.x);
                                        let _e4909 = (bitcast<u32>(_e4805.y) * _e4808);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4912 = (3u * (_e4909 + _e4813));
                                                let _e4915 = auxiliary.member[_e4912];
                                                let _e4919 = auxiliary.member[(_e4912 + 1u)];
                                                let _e4923 = auxiliary.member[(_e4912 + 2u)];
                                                let _e4926 = local_152;
                                                if (_e4926 <= _e4923.x) {
                                                    if (_e4923.x > 0f) {
                                                        let _e4930 = local_153;
                                                        phi_4717_ = (_e4930 / _e4923.x);
                                                    } else {
                                                        phi_4717_ = 1f;
                                                    }
                                                    let _e4933 = phi_4717_;
                                                    let _e4935 = (_e4915.xyz * _e4933);
                                                    phi_4736_ = vec4<f32>(_e4935.x, _e4935.y, _e4935.z, fma((_e4915.w - 1f), _e4933, 1f));
                                                    break;
                                                }
                                                let _e4945 = local_154;
                                                if (_e4945 >= _e4923.y) {
                                                    phi_4736_ = _e4919;
                                                    break;
                                                }
                                                let _e4948 = local_155;
                                                phi_4736_ = mix(_e4915, _e4919, vec4(((_e4948 - _e4923.x) / (_e4923.y - _e4923.x))));
                                                break;
                                            }
                                        }
                                        let _e4955 = phi_4736_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e4958 = (3u * (_e4909 + _e4857));
                                                let _e4961 = auxiliary.member[_e4958];
                                                let _e4965 = auxiliary.member[(_e4958 + 1u)];
                                                let _e4969 = auxiliary.member[(_e4958 + 2u)];
                                                let _e4972 = local_156;
                                                if (_e4972 <= _e4969.x) {
                                                    if (_e4969.x > 0f) {
                                                        let _e4976 = local_157;
                                                        phi_4758_ = (_e4976 / _e4969.x);
                                                    } else {
                                                        phi_4758_ = 1f;
                                                    }
                                                    let _e4979 = phi_4758_;
                                                    let _e4981 = (_e4961.xyz * _e4979);
                                                    phi_4777_ = vec4<f32>(_e4981.x, _e4981.y, _e4981.z, fma((_e4961.w - 1f), _e4979, 1f));
                                                    break;
                                                }
                                                let _e4991 = local_158;
                                                if (_e4991 >= _e4969.y) {
                                                    phi_4777_ = _e4965;
                                                    break;
                                                }
                                                let _e4994 = local_159;
                                                phi_4777_ = mix(_e4961, _e4965, vec4(((_e4994 - _e4969.x) / (_e4969.y - _e4969.x))));
                                                break;
                                            }
                                        }
                                        let _e5001 = phi_4777_;
                                        let _e5005 = mix(mix(_e4855, _e4903, _e4905), mix(_e4955, _e5001, _e4905), vec4(_e4802.y));
                                        phi_4787_ = ((_e4791.xyz * _e5005.w) + _e5005.xyz);
                                        break;
                                    }
                                }
                                let _e5012 = phi_4787_;
                                phi_4792_ = vec4<f32>(_e5012.x, _e5012.y, _e5012.z, 0f);
                            } else {
                                let _e4784 = image.member[(_e4053 + bitcast<u32>(_e2095.w))];
                                phi_4792_ = _e4784;
                            }
                            let _e5018 = phi_4792_;
                            let _e5026 = (bitcast<u32>(_e2101.w) * _e1283);
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e5039 = image.member[(_e5026 + bitcast<u32>(_e2095.x))];
                                        if !(_e2053) {
                                            phi_5023_ = _e5039.xyz;
                                            break;
                                        }
                                        let _e5045 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e5047 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e5048 = floor(_e5047);
                                        let _e5049 = vec2<i32>(_e5048);
                                        let _e5050 = (_e5047 - _e5048);
                                        let _e5051 = clamp(_e5049, vec2<i32>(0i, 0i), _e5045);
                                        let _e5053 = clamp((_e5049 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e5045);
                                        let _e5056 = Uniforms.source[2i];
                                        let _e5059 = (bitcast<u32>(_e5051.y) * _e5056);
                                        let _e5061 = bitcast<u32>(_e5051.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5064 = (3u * (_e5059 + _e5061));
                                                let _e5067 = auxiliary.member[_e5064];
                                                let _e5071 = auxiliary.member[(_e5064 + 1u)];
                                                let _e5075 = auxiliary.member[(_e5064 + 2u)];
                                                let _e5078 = Uniforms.settings[2i];
                                                let _e5079 = min(_e5039.w, _e5078);
                                                local_160 = _e5079;
                                                local_161 = _e5079;
                                                local_162 = _e5079;
                                                local_163 = _e5079;
                                                local_164 = _e5079;
                                                local_165 = _e5079;
                                                local_166 = _e5079;
                                                local_167 = _e5079;
                                                local_168 = _e5079;
                                                local_169 = _e5079;
                                                local_170 = _e5079;
                                                local_171 = _e5079;
                                                if (_e5079 <= _e5075.x) {
                                                    if (_e5075.x > 0f) {
                                                        phi_4863_ = (_e5079 / _e5075.x);
                                                    } else {
                                                        phi_4863_ = 1f;
                                                    }
                                                    let _e5085 = phi_4863_;
                                                    let _e5087 = (_e5067.xyz * _e5085);
                                                    phi_4882_ = vec4<f32>(_e5087.x, _e5087.y, _e5087.z, fma((_e5067.w - 1f), _e5085, 1f));
                                                    break;
                                                }
                                                if (_e5079 >= _e5075.y) {
                                                    phi_4882_ = _e5071;
                                                    break;
                                                }
                                                phi_4882_ = mix(_e5067, _e5071, vec4(((_e5079 - _e5075.x) / (_e5075.y - _e5075.x))));
                                                break;
                                            }
                                        }
                                        let _e5103 = phi_4882_;
                                        let _e5105 = bitcast<u32>(_e5053.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5108 = (3u * (_e5059 + _e5105));
                                                let _e5111 = auxiliary.member[_e5108];
                                                let _e5115 = auxiliary.member[(_e5108 + 1u)];
                                                let _e5119 = auxiliary.member[(_e5108 + 2u)];
                                                let _e5122 = local_160;
                                                if (_e5122 <= _e5119.x) {
                                                    if (_e5119.x > 0f) {
                                                        let _e5126 = local_161;
                                                        phi_4906_ = (_e5126 / _e5119.x);
                                                    } else {
                                                        phi_4906_ = 1f;
                                                    }
                                                    let _e5129 = phi_4906_;
                                                    let _e5131 = (_e5111.xyz * _e5129);
                                                    phi_4925_ = vec4<f32>(_e5131.x, _e5131.y, _e5131.z, fma((_e5111.w - 1f), _e5129, 1f));
                                                    break;
                                                }
                                                let _e5141 = local_162;
                                                if (_e5141 >= _e5119.y) {
                                                    phi_4925_ = _e5115;
                                                    break;
                                                }
                                                let _e5144 = local_163;
                                                phi_4925_ = mix(_e5111, _e5115, vec4(((_e5144 - _e5119.x) / (_e5119.y - _e5119.x))));
                                                break;
                                            }
                                        }
                                        let _e5151 = phi_4925_;
                                        let _e5153 = vec4(_e5050.x);
                                        let _e5157 = (bitcast<u32>(_e5053.y) * _e5056);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5160 = (3u * (_e5157 + _e5061));
                                                let _e5163 = auxiliary.member[_e5160];
                                                let _e5167 = auxiliary.member[(_e5160 + 1u)];
                                                let _e5171 = auxiliary.member[(_e5160 + 2u)];
                                                let _e5174 = local_164;
                                                if (_e5174 <= _e5171.x) {
                                                    if (_e5171.x > 0f) {
                                                        let _e5178 = local_165;
                                                        phi_4953_ = (_e5178 / _e5171.x);
                                                    } else {
                                                        phi_4953_ = 1f;
                                                    }
                                                    let _e5181 = phi_4953_;
                                                    let _e5183 = (_e5163.xyz * _e5181);
                                                    phi_4972_ = vec4<f32>(_e5183.x, _e5183.y, _e5183.z, fma((_e5163.w - 1f), _e5181, 1f));
                                                    break;
                                                }
                                                let _e5193 = local_166;
                                                if (_e5193 >= _e5171.y) {
                                                    phi_4972_ = _e5167;
                                                    break;
                                                }
                                                let _e5196 = local_167;
                                                phi_4972_ = mix(_e5163, _e5167, vec4(((_e5196 - _e5171.x) / (_e5171.y - _e5171.x))));
                                                break;
                                            }
                                        }
                                        let _e5203 = phi_4972_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5206 = (3u * (_e5157 + _e5105));
                                                let _e5209 = auxiliary.member[_e5206];
                                                let _e5213 = auxiliary.member[(_e5206 + 1u)];
                                                let _e5217 = auxiliary.member[(_e5206 + 2u)];
                                                let _e5220 = local_168;
                                                if (_e5220 <= _e5217.x) {
                                                    if (_e5217.x > 0f) {
                                                        let _e5224 = local_169;
                                                        phi_4994_ = (_e5224 / _e5217.x);
                                                    } else {
                                                        phi_4994_ = 1f;
                                                    }
                                                    let _e5227 = phi_4994_;
                                                    let _e5229 = (_e5209.xyz * _e5227);
                                                    phi_5013_ = vec4<f32>(_e5229.x, _e5229.y, _e5229.z, fma((_e5209.w - 1f), _e5227, 1f));
                                                    break;
                                                }
                                                let _e5239 = local_170;
                                                if (_e5239 >= _e5217.y) {
                                                    phi_5013_ = _e5213;
                                                    break;
                                                }
                                                let _e5242 = local_171;
                                                phi_5013_ = mix(_e5209, _e5213, vec4(((_e5242 - _e5217.x) / (_e5217.y - _e5217.x))));
                                                break;
                                            }
                                        }
                                        let _e5249 = phi_5013_;
                                        let _e5253 = mix(mix(_e5103, _e5151, _e5153), mix(_e5203, _e5249, _e5153), vec4(_e5050.y));
                                        phi_5023_ = ((_e5039.xyz * _e5253.w) + _e5253.xyz);
                                        break;
                                    }
                                }
                                let _e5260 = phi_5023_;
                                phi_5028_ = vec4<f32>(_e5260.x, _e5260.y, _e5260.z, 0f);
                            } else {
                                let _e5032 = image.member[(_e5026 + bitcast<u32>(_e2095.x))];
                                phi_5028_ = _e5032;
                            }
                            let _e5266 = phi_5028_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e5280 = image.member[(_e5026 + bitcast<u32>(_e2095.y))];
                                        if !(_e2053) {
                                            phi_5252_ = _e5280.xyz;
                                            break;
                                        }
                                        let _e5286 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e5288 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e5289 = floor(_e5288);
                                        let _e5290 = vec2<i32>(_e5289);
                                        let _e5291 = (_e5288 - _e5289);
                                        let _e5292 = clamp(_e5290, vec2<i32>(0i, 0i), _e5286);
                                        let _e5294 = clamp((_e5290 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e5286);
                                        let _e5297 = Uniforms.source[2i];
                                        let _e5300 = (bitcast<u32>(_e5292.y) * _e5297);
                                        let _e5302 = bitcast<u32>(_e5292.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5305 = (3u * (_e5300 + _e5302));
                                                let _e5308 = auxiliary.member[_e5305];
                                                let _e5312 = auxiliary.member[(_e5305 + 1u)];
                                                let _e5316 = auxiliary.member[(_e5305 + 2u)];
                                                let _e5319 = Uniforms.settings[2i];
                                                let _e5320 = min(_e5280.w, _e5319);
                                                local_172 = _e5320;
                                                local_173 = _e5320;
                                                local_174 = _e5320;
                                                local_175 = _e5320;
                                                local_176 = _e5320;
                                                local_177 = _e5320;
                                                local_178 = _e5320;
                                                local_179 = _e5320;
                                                local_180 = _e5320;
                                                local_181 = _e5320;
                                                local_182 = _e5320;
                                                local_183 = _e5320;
                                                if (_e5320 <= _e5316.x) {
                                                    if (_e5316.x > 0f) {
                                                        phi_5092_ = (_e5320 / _e5316.x);
                                                    } else {
                                                        phi_5092_ = 1f;
                                                    }
                                                    let _e5326 = phi_5092_;
                                                    let _e5328 = (_e5308.xyz * _e5326);
                                                    phi_5111_ = vec4<f32>(_e5328.x, _e5328.y, _e5328.z, fma((_e5308.w - 1f), _e5326, 1f));
                                                    break;
                                                }
                                                if (_e5320 >= _e5316.y) {
                                                    phi_5111_ = _e5312;
                                                    break;
                                                }
                                                phi_5111_ = mix(_e5308, _e5312, vec4(((_e5320 - _e5316.x) / (_e5316.y - _e5316.x))));
                                                break;
                                            }
                                        }
                                        let _e5344 = phi_5111_;
                                        let _e5346 = bitcast<u32>(_e5294.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5349 = (3u * (_e5300 + _e5346));
                                                let _e5352 = auxiliary.member[_e5349];
                                                let _e5356 = auxiliary.member[(_e5349 + 1u)];
                                                let _e5360 = auxiliary.member[(_e5349 + 2u)];
                                                let _e5363 = local_172;
                                                if (_e5363 <= _e5360.x) {
                                                    if (_e5360.x > 0f) {
                                                        let _e5367 = local_173;
                                                        phi_5135_ = (_e5367 / _e5360.x);
                                                    } else {
                                                        phi_5135_ = 1f;
                                                    }
                                                    let _e5370 = phi_5135_;
                                                    let _e5372 = (_e5352.xyz * _e5370);
                                                    phi_5154_ = vec4<f32>(_e5372.x, _e5372.y, _e5372.z, fma((_e5352.w - 1f), _e5370, 1f));
                                                    break;
                                                }
                                                let _e5382 = local_174;
                                                if (_e5382 >= _e5360.y) {
                                                    phi_5154_ = _e5356;
                                                    break;
                                                }
                                                let _e5385 = local_175;
                                                phi_5154_ = mix(_e5352, _e5356, vec4(((_e5385 - _e5360.x) / (_e5360.y - _e5360.x))));
                                                break;
                                            }
                                        }
                                        let _e5392 = phi_5154_;
                                        let _e5394 = vec4(_e5291.x);
                                        let _e5398 = (bitcast<u32>(_e5294.y) * _e5297);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5401 = (3u * (_e5398 + _e5302));
                                                let _e5404 = auxiliary.member[_e5401];
                                                let _e5408 = auxiliary.member[(_e5401 + 1u)];
                                                let _e5412 = auxiliary.member[(_e5401 + 2u)];
                                                let _e5415 = local_176;
                                                if (_e5415 <= _e5412.x) {
                                                    if (_e5412.x > 0f) {
                                                        let _e5419 = local_177;
                                                        phi_5182_ = (_e5419 / _e5412.x);
                                                    } else {
                                                        phi_5182_ = 1f;
                                                    }
                                                    let _e5422 = phi_5182_;
                                                    let _e5424 = (_e5404.xyz * _e5422);
                                                    phi_5201_ = vec4<f32>(_e5424.x, _e5424.y, _e5424.z, fma((_e5404.w - 1f), _e5422, 1f));
                                                    break;
                                                }
                                                let _e5434 = local_178;
                                                if (_e5434 >= _e5412.y) {
                                                    phi_5201_ = _e5408;
                                                    break;
                                                }
                                                let _e5437 = local_179;
                                                phi_5201_ = mix(_e5404, _e5408, vec4(((_e5437 - _e5412.x) / (_e5412.y - _e5412.x))));
                                                break;
                                            }
                                        }
                                        let _e5444 = phi_5201_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5447 = (3u * (_e5398 + _e5346));
                                                let _e5450 = auxiliary.member[_e5447];
                                                let _e5454 = auxiliary.member[(_e5447 + 1u)];
                                                let _e5458 = auxiliary.member[(_e5447 + 2u)];
                                                let _e5461 = local_180;
                                                if (_e5461 <= _e5458.x) {
                                                    if (_e5458.x > 0f) {
                                                        let _e5465 = local_181;
                                                        phi_5223_ = (_e5465 / _e5458.x);
                                                    } else {
                                                        phi_5223_ = 1f;
                                                    }
                                                    let _e5468 = phi_5223_;
                                                    let _e5470 = (_e5450.xyz * _e5468);
                                                    phi_5242_ = vec4<f32>(_e5470.x, _e5470.y, _e5470.z, fma((_e5450.w - 1f), _e5468, 1f));
                                                    break;
                                                }
                                                let _e5480 = local_182;
                                                if (_e5480 >= _e5458.y) {
                                                    phi_5242_ = _e5454;
                                                    break;
                                                }
                                                let _e5483 = local_183;
                                                phi_5242_ = mix(_e5450, _e5454, vec4(((_e5483 - _e5458.x) / (_e5458.y - _e5458.x))));
                                                break;
                                            }
                                        }
                                        let _e5490 = phi_5242_;
                                        let _e5494 = mix(mix(_e5344, _e5392, _e5394), mix(_e5444, _e5490, _e5394), vec4(_e5291.y));
                                        phi_5252_ = ((_e5280.xyz * _e5494.w) + _e5494.xyz);
                                        break;
                                    }
                                }
                                let _e5501 = phi_5252_;
                                phi_5257_ = vec4<f32>(_e5501.x, _e5501.y, _e5501.z, 0f);
                            } else {
                                let _e5273 = image.member[(_e5026 + bitcast<u32>(_e2095.y))];
                                phi_5257_ = _e5273;
                            }
                            let _e5507 = phi_5257_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e5522 = image.member[(_e5026 + bitcast<u32>(_e2095.z))];
                                        if !(_e2053) {
                                            phi_5482_ = _e5522.xyz;
                                            break;
                                        }
                                        let _e5528 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e5530 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e5531 = floor(_e5530);
                                        let _e5532 = vec2<i32>(_e5531);
                                        let _e5533 = (_e5530 - _e5531);
                                        let _e5534 = clamp(_e5532, vec2<i32>(0i, 0i), _e5528);
                                        let _e5536 = clamp((_e5532 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e5528);
                                        let _e5539 = Uniforms.source[2i];
                                        let _e5542 = (bitcast<u32>(_e5534.y) * _e5539);
                                        let _e5544 = bitcast<u32>(_e5534.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5547 = (3u * (_e5542 + _e5544));
                                                let _e5550 = auxiliary.member[_e5547];
                                                let _e5554 = auxiliary.member[(_e5547 + 1u)];
                                                let _e5558 = auxiliary.member[(_e5547 + 2u)];
                                                let _e5561 = Uniforms.settings[2i];
                                                let _e5562 = min(_e5522.w, _e5561);
                                                local_184 = _e5562;
                                                local_185 = _e5562;
                                                local_186 = _e5562;
                                                local_187 = _e5562;
                                                local_188 = _e5562;
                                                local_189 = _e5562;
                                                local_190 = _e5562;
                                                local_191 = _e5562;
                                                local_192 = _e5562;
                                                local_193 = _e5562;
                                                local_194 = _e5562;
                                                local_195 = _e5562;
                                                if (_e5562 <= _e5558.x) {
                                                    if (_e5558.x > 0f) {
                                                        phi_5322_ = (_e5562 / _e5558.x);
                                                    } else {
                                                        phi_5322_ = 1f;
                                                    }
                                                    let _e5568 = phi_5322_;
                                                    let _e5570 = (_e5550.xyz * _e5568);
                                                    phi_5341_ = vec4<f32>(_e5570.x, _e5570.y, _e5570.z, fma((_e5550.w - 1f), _e5568, 1f));
                                                    break;
                                                }
                                                if (_e5562 >= _e5558.y) {
                                                    phi_5341_ = _e5554;
                                                    break;
                                                }
                                                phi_5341_ = mix(_e5550, _e5554, vec4(((_e5562 - _e5558.x) / (_e5558.y - _e5558.x))));
                                                break;
                                            }
                                        }
                                        let _e5586 = phi_5341_;
                                        let _e5588 = bitcast<u32>(_e5536.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5591 = (3u * (_e5542 + _e5588));
                                                let _e5594 = auxiliary.member[_e5591];
                                                let _e5598 = auxiliary.member[(_e5591 + 1u)];
                                                let _e5602 = auxiliary.member[(_e5591 + 2u)];
                                                let _e5605 = local_184;
                                                if (_e5605 <= _e5602.x) {
                                                    if (_e5602.x > 0f) {
                                                        let _e5609 = local_185;
                                                        phi_5365_ = (_e5609 / _e5602.x);
                                                    } else {
                                                        phi_5365_ = 1f;
                                                    }
                                                    let _e5612 = phi_5365_;
                                                    let _e5614 = (_e5594.xyz * _e5612);
                                                    phi_5384_ = vec4<f32>(_e5614.x, _e5614.y, _e5614.z, fma((_e5594.w - 1f), _e5612, 1f));
                                                    break;
                                                }
                                                let _e5624 = local_186;
                                                if (_e5624 >= _e5602.y) {
                                                    phi_5384_ = _e5598;
                                                    break;
                                                }
                                                let _e5627 = local_187;
                                                phi_5384_ = mix(_e5594, _e5598, vec4(((_e5627 - _e5602.x) / (_e5602.y - _e5602.x))));
                                                break;
                                            }
                                        }
                                        let _e5634 = phi_5384_;
                                        let _e5636 = vec4(_e5533.x);
                                        let _e5640 = (bitcast<u32>(_e5536.y) * _e5539);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5643 = (3u * (_e5640 + _e5544));
                                                let _e5646 = auxiliary.member[_e5643];
                                                let _e5650 = auxiliary.member[(_e5643 + 1u)];
                                                let _e5654 = auxiliary.member[(_e5643 + 2u)];
                                                let _e5657 = local_188;
                                                if (_e5657 <= _e5654.x) {
                                                    if (_e5654.x > 0f) {
                                                        let _e5661 = local_189;
                                                        phi_5412_ = (_e5661 / _e5654.x);
                                                    } else {
                                                        phi_5412_ = 1f;
                                                    }
                                                    let _e5664 = phi_5412_;
                                                    let _e5666 = (_e5646.xyz * _e5664);
                                                    phi_5431_ = vec4<f32>(_e5666.x, _e5666.y, _e5666.z, fma((_e5646.w - 1f), _e5664, 1f));
                                                    break;
                                                }
                                                let _e5676 = local_190;
                                                if (_e5676 >= _e5654.y) {
                                                    phi_5431_ = _e5650;
                                                    break;
                                                }
                                                let _e5679 = local_191;
                                                phi_5431_ = mix(_e5646, _e5650, vec4(((_e5679 - _e5654.x) / (_e5654.y - _e5654.x))));
                                                break;
                                            }
                                        }
                                        let _e5686 = phi_5431_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5689 = (3u * (_e5640 + _e5588));
                                                let _e5692 = auxiliary.member[_e5689];
                                                let _e5696 = auxiliary.member[(_e5689 + 1u)];
                                                let _e5700 = auxiliary.member[(_e5689 + 2u)];
                                                let _e5703 = local_192;
                                                if (_e5703 <= _e5700.x) {
                                                    if (_e5700.x > 0f) {
                                                        let _e5707 = local_193;
                                                        phi_5453_ = (_e5707 / _e5700.x);
                                                    } else {
                                                        phi_5453_ = 1f;
                                                    }
                                                    let _e5710 = phi_5453_;
                                                    let _e5712 = (_e5692.xyz * _e5710);
                                                    phi_5472_ = vec4<f32>(_e5712.x, _e5712.y, _e5712.z, fma((_e5692.w - 1f), _e5710, 1f));
                                                    break;
                                                }
                                                let _e5722 = local_194;
                                                if (_e5722 >= _e5700.y) {
                                                    phi_5472_ = _e5696;
                                                    break;
                                                }
                                                let _e5725 = local_195;
                                                phi_5472_ = mix(_e5692, _e5696, vec4(((_e5725 - _e5700.x) / (_e5700.y - _e5700.x))));
                                                break;
                                            }
                                        }
                                        let _e5732 = phi_5472_;
                                        let _e5736 = mix(mix(_e5586, _e5634, _e5636), mix(_e5686, _e5732, _e5636), vec4(_e5533.y));
                                        phi_5482_ = ((_e5522.xyz * _e5736.w) + _e5736.xyz);
                                        break;
                                    }
                                }
                                let _e5743 = phi_5482_;
                                phi_5487_ = vec4<f32>(_e5743.x, _e5743.y, _e5743.z, 0f);
                            } else {
                                let _e5515 = image.member[(_e5026 + bitcast<u32>(_e2095.z))];
                                phi_5487_ = _e5515;
                            }
                            let _e5749 = phi_5487_;
                            if _e2053 {
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e5764 = image.member[(_e5026 + bitcast<u32>(_e2095.w))];
                                        if !(_e2053) {
                                            phi_5712_ = _e5764.xyz;
                                            break;
                                        }
                                        let _e5770 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                        let _e5772 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                        let _e5773 = floor(_e5772);
                                        let _e5774 = vec2<i32>(_e5773);
                                        let _e5775 = (_e5772 - _e5773);
                                        let _e5776 = clamp(_e5774, vec2<i32>(0i, 0i), _e5770);
                                        let _e5778 = clamp((_e5774 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e5770);
                                        let _e5781 = Uniforms.source[2i];
                                        let _e5784 = (bitcast<u32>(_e5776.y) * _e5781);
                                        let _e5786 = bitcast<u32>(_e5776.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5789 = (3u * (_e5784 + _e5786));
                                                let _e5792 = auxiliary.member[_e5789];
                                                let _e5796 = auxiliary.member[(_e5789 + 1u)];
                                                let _e5800 = auxiliary.member[(_e5789 + 2u)];
                                                let _e5803 = Uniforms.settings[2i];
                                                let _e5804 = min(_e5764.w, _e5803);
                                                local_196 = _e5804;
                                                local_197 = _e5804;
                                                local_198 = _e5804;
                                                local_199 = _e5804;
                                                local_200 = _e5804;
                                                local_201 = _e5804;
                                                local_202 = _e5804;
                                                local_203 = _e5804;
                                                local_204 = _e5804;
                                                local_205 = _e5804;
                                                local_206 = _e5804;
                                                local_207 = _e5804;
                                                if (_e5804 <= _e5800.x) {
                                                    if (_e5800.x > 0f) {
                                                        phi_5552_ = (_e5804 / _e5800.x);
                                                    } else {
                                                        phi_5552_ = 1f;
                                                    }
                                                    let _e5810 = phi_5552_;
                                                    let _e5812 = (_e5792.xyz * _e5810);
                                                    phi_5571_ = vec4<f32>(_e5812.x, _e5812.y, _e5812.z, fma((_e5792.w - 1f), _e5810, 1f));
                                                    break;
                                                }
                                                if (_e5804 >= _e5800.y) {
                                                    phi_5571_ = _e5796;
                                                    break;
                                                }
                                                phi_5571_ = mix(_e5792, _e5796, vec4(((_e5804 - _e5800.x) / (_e5800.y - _e5800.x))));
                                                break;
                                            }
                                        }
                                        let _e5828 = phi_5571_;
                                        let _e5830 = bitcast<u32>(_e5778.x);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5833 = (3u * (_e5784 + _e5830));
                                                let _e5836 = auxiliary.member[_e5833];
                                                let _e5840 = auxiliary.member[(_e5833 + 1u)];
                                                let _e5844 = auxiliary.member[(_e5833 + 2u)];
                                                let _e5847 = local_196;
                                                if (_e5847 <= _e5844.x) {
                                                    if (_e5844.x > 0f) {
                                                        let _e5851 = local_197;
                                                        phi_5595_ = (_e5851 / _e5844.x);
                                                    } else {
                                                        phi_5595_ = 1f;
                                                    }
                                                    let _e5854 = phi_5595_;
                                                    let _e5856 = (_e5836.xyz * _e5854);
                                                    phi_5614_ = vec4<f32>(_e5856.x, _e5856.y, _e5856.z, fma((_e5836.w - 1f), _e5854, 1f));
                                                    break;
                                                }
                                                let _e5866 = local_198;
                                                if (_e5866 >= _e5844.y) {
                                                    phi_5614_ = _e5840;
                                                    break;
                                                }
                                                let _e5869 = local_199;
                                                phi_5614_ = mix(_e5836, _e5840, vec4(((_e5869 - _e5844.x) / (_e5844.y - _e5844.x))));
                                                break;
                                            }
                                        }
                                        let _e5876 = phi_5614_;
                                        let _e5878 = vec4(_e5775.x);
                                        let _e5882 = (bitcast<u32>(_e5778.y) * _e5781);
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5885 = (3u * (_e5882 + _e5786));
                                                let _e5888 = auxiliary.member[_e5885];
                                                let _e5892 = auxiliary.member[(_e5885 + 1u)];
                                                let _e5896 = auxiliary.member[(_e5885 + 2u)];
                                                let _e5899 = local_200;
                                                if (_e5899 <= _e5896.x) {
                                                    if (_e5896.x > 0f) {
                                                        let _e5903 = local_201;
                                                        phi_5642_ = (_e5903 / _e5896.x);
                                                    } else {
                                                        phi_5642_ = 1f;
                                                    }
                                                    let _e5906 = phi_5642_;
                                                    let _e5908 = (_e5888.xyz * _e5906);
                                                    phi_5661_ = vec4<f32>(_e5908.x, _e5908.y, _e5908.z, fma((_e5888.w - 1f), _e5906, 1f));
                                                    break;
                                                }
                                                let _e5918 = local_202;
                                                if (_e5918 >= _e5896.y) {
                                                    phi_5661_ = _e5892;
                                                    break;
                                                }
                                                let _e5921 = local_203;
                                                phi_5661_ = mix(_e5888, _e5892, vec4(((_e5921 - _e5896.x) / (_e5896.y - _e5896.x))));
                                                break;
                                            }
                                        }
                                        let _e5928 = phi_5661_;
                                        switch bitcast<i32>(0u) {
                                            default: {
                                                let _e5931 = (3u * (_e5882 + _e5830));
                                                let _e5934 = auxiliary.member[_e5931];
                                                let _e5938 = auxiliary.member[(_e5931 + 1u)];
                                                let _e5942 = auxiliary.member[(_e5931 + 2u)];
                                                let _e5945 = local_204;
                                                if (_e5945 <= _e5942.x) {
                                                    if (_e5942.x > 0f) {
                                                        let _e5949 = local_205;
                                                        phi_5683_ = (_e5949 / _e5942.x);
                                                    } else {
                                                        phi_5683_ = 1f;
                                                    }
                                                    let _e5952 = phi_5683_;
                                                    let _e5954 = (_e5934.xyz * _e5952);
                                                    phi_5702_ = vec4<f32>(_e5954.x, _e5954.y, _e5954.z, fma((_e5934.w - 1f), _e5952, 1f));
                                                    break;
                                                }
                                                let _e5964 = local_206;
                                                if (_e5964 >= _e5942.y) {
                                                    phi_5702_ = _e5938;
                                                    break;
                                                }
                                                let _e5967 = local_207;
                                                phi_5702_ = mix(_e5934, _e5938, vec4(((_e5967 - _e5942.x) / (_e5942.y - _e5942.x))));
                                                break;
                                            }
                                        }
                                        let _e5974 = phi_5702_;
                                        let _e5978 = mix(mix(_e5828, _e5876, _e5878), mix(_e5928, _e5974, _e5878), vec4(_e5775.y));
                                        phi_5712_ = ((_e5764.xyz * _e5978.w) + _e5978.xyz);
                                        break;
                                    }
                                }
                                let _e5985 = phi_5712_;
                                phi_5717_ = vec4<f32>(_e5985.x, _e5985.y, _e5985.z, 0f);
                            } else {
                                let _e5757 = image.member[(_e5026 + bitcast<u32>(_e2095.w))];
                                phi_5717_ = _e5757;
                            }
                            let _e5991 = phi_5717_;
                            let _e5996 = ((((((((_e2344 * _e2071.x) + (_e2586 * _e2071.y)) + (_e2829 * _e2071.z)) + (_e3072 * _e2071.w)) * _e2089.x) + (((((_e3320 * _e2071.x) + (_e3561 * _e2071.y)) + (_e3803 * _e2071.z)) + (_e4045 * _e2071.w)) * _e2089.y)) + (((((_e4293 * _e2071.x) + (_e4534 * _e2071.y)) + (_e4776 * _e2071.z)) + (_e5018 * _e2071.w)) * _e2089.z)) + (((((_e5266 * _e2071.x) + (_e5507 * _e2071.y)) + (_e5749 * _e2071.z)) + (_e5991 * _e2071.w)) * _e2089.w));
                            phi_6605_ = vec4<f32>(_e5996.x, _e5996.y, _e5996.z, _e1290);
                            break;
                        }
                        switch bitcast<i32>(0u) {
                            default: {
                                let _e6004 = (bitcast<u32>(_e1274.y) * _e1283);
                                let _e6006 = bitcast<u32>(_e1274.x);
                                let _e6010 = image.member[(_e6004 + _e6006)];
                                let _e6013 = !(((_e1293 & 4u) != 0u));
                                local_220 = _e6004;
                                local_221 = _e6013;
                                local_234 = _e6006;
                                local_235 = _e6013;
                                local_250 = _e6013;
                                if _e6013 {
                                    phi_5946_ = _e6010.xyz;
                                    break;
                                }
                                let _e6018 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                let _e6020 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                let _e6021 = floor(_e6020);
                                let _e6022 = vec2<i32>(_e6021);
                                let _e6023 = (_e6020 - _e6021);
                                let _e6024 = clamp(_e6022, vec2<i32>(0i, 0i), _e6018);
                                let _e6026 = clamp((_e6022 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e6018);
                                let _e6029 = Uniforms.source[2i];
                                let _e6032 = (bitcast<u32>(_e6024.y) * _e6029);
                                let _e6034 = bitcast<u32>(_e6024.x);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6037 = (3u * (_e6032 + _e6034));
                                        let _e6040 = auxiliary.member[_e6037];
                                        let _e6044 = auxiliary.member[(_e6037 + 1u)];
                                        let _e6048 = auxiliary.member[(_e6037 + 2u)];
                                        let _e6051 = Uniforms.settings[2i];
                                        let _e6052 = min(_e6010.w, _e6051);
                                        local_208 = _e6052;
                                        local_209 = _e6052;
                                        local_210 = _e6052;
                                        local_211 = _e6052;
                                        local_212 = _e6052;
                                        local_213 = _e6052;
                                        local_214 = _e6052;
                                        local_215 = _e6052;
                                        local_216 = _e6052;
                                        local_217 = _e6052;
                                        local_218 = _e6052;
                                        local_219 = _e6052;
                                        if (_e6052 <= _e6048.x) {
                                            if (_e6048.x > 0f) {
                                                phi_5786_ = (_e6052 / _e6048.x);
                                            } else {
                                                phi_5786_ = 1f;
                                            }
                                            let _e6058 = phi_5786_;
                                            let _e6060 = (_e6040.xyz * _e6058);
                                            phi_5805_ = vec4<f32>(_e6060.x, _e6060.y, _e6060.z, fma((_e6040.w - 1f), _e6058, 1f));
                                            break;
                                        }
                                        if (_e6052 >= _e6048.y) {
                                            phi_5805_ = _e6044;
                                            break;
                                        }
                                        phi_5805_ = mix(_e6040, _e6044, vec4(((_e6052 - _e6048.x) / (_e6048.y - _e6048.x))));
                                        break;
                                    }
                                }
                                let _e6076 = phi_5805_;
                                let _e6078 = bitcast<u32>(_e6026.x);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6081 = (3u * (_e6032 + _e6078));
                                        let _e6084 = auxiliary.member[_e6081];
                                        let _e6088 = auxiliary.member[(_e6081 + 1u)];
                                        let _e6092 = auxiliary.member[(_e6081 + 2u)];
                                        let _e6095 = local_208;
                                        if (_e6095 <= _e6092.x) {
                                            if (_e6092.x > 0f) {
                                                let _e6099 = local_209;
                                                phi_5829_ = (_e6099 / _e6092.x);
                                            } else {
                                                phi_5829_ = 1f;
                                            }
                                            let _e6102 = phi_5829_;
                                            let _e6104 = (_e6084.xyz * _e6102);
                                            phi_5848_ = vec4<f32>(_e6104.x, _e6104.y, _e6104.z, fma((_e6084.w - 1f), _e6102, 1f));
                                            break;
                                        }
                                        let _e6114 = local_210;
                                        if (_e6114 >= _e6092.y) {
                                            phi_5848_ = _e6088;
                                            break;
                                        }
                                        let _e6117 = local_211;
                                        phi_5848_ = mix(_e6084, _e6088, vec4(((_e6117 - _e6092.x) / (_e6092.y - _e6092.x))));
                                        break;
                                    }
                                }
                                let _e6124 = phi_5848_;
                                let _e6126 = vec4(_e6023.x);
                                let _e6130 = (bitcast<u32>(_e6026.y) * _e6029);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6133 = (3u * (_e6130 + _e6034));
                                        let _e6136 = auxiliary.member[_e6133];
                                        let _e6140 = auxiliary.member[(_e6133 + 1u)];
                                        let _e6144 = auxiliary.member[(_e6133 + 2u)];
                                        let _e6147 = local_212;
                                        if (_e6147 <= _e6144.x) {
                                            if (_e6144.x > 0f) {
                                                let _e6151 = local_213;
                                                phi_5876_ = (_e6151 / _e6144.x);
                                            } else {
                                                phi_5876_ = 1f;
                                            }
                                            let _e6154 = phi_5876_;
                                            let _e6156 = (_e6136.xyz * _e6154);
                                            phi_5895_ = vec4<f32>(_e6156.x, _e6156.y, _e6156.z, fma((_e6136.w - 1f), _e6154, 1f));
                                            break;
                                        }
                                        let _e6166 = local_214;
                                        if (_e6166 >= _e6144.y) {
                                            phi_5895_ = _e6140;
                                            break;
                                        }
                                        let _e6169 = local_215;
                                        phi_5895_ = mix(_e6136, _e6140, vec4(((_e6169 - _e6144.x) / (_e6144.y - _e6144.x))));
                                        break;
                                    }
                                }
                                let _e6176 = phi_5895_;
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6179 = (3u * (_e6130 + _e6078));
                                        let _e6182 = auxiliary.member[_e6179];
                                        let _e6186 = auxiliary.member[(_e6179 + 1u)];
                                        let _e6190 = auxiliary.member[(_e6179 + 2u)];
                                        let _e6193 = local_216;
                                        if (_e6193 <= _e6190.x) {
                                            if (_e6190.x > 0f) {
                                                let _e6197 = local_217;
                                                phi_5917_ = (_e6197 / _e6190.x);
                                            } else {
                                                phi_5917_ = 1f;
                                            }
                                            let _e6200 = phi_5917_;
                                            let _e6202 = (_e6182.xyz * _e6200);
                                            phi_5936_ = vec4<f32>(_e6202.x, _e6202.y, _e6202.z, fma((_e6182.w - 1f), _e6200, 1f));
                                            break;
                                        }
                                        let _e6212 = local_218;
                                        if (_e6212 >= _e6190.y) {
                                            phi_5936_ = _e6186;
                                            break;
                                        }
                                        let _e6215 = local_219;
                                        phi_5936_ = mix(_e6182, _e6186, vec4(((_e6215 - _e6190.x) / (_e6190.y - _e6190.x))));
                                        break;
                                    }
                                }
                                let _e6222 = phi_5936_;
                                let _e6226 = mix(mix(_e6076, _e6124, _e6126), mix(_e6176, _e6222, _e6126), vec4(_e6023.y));
                                phi_5946_ = ((_e6010.xyz * _e6226.w) + _e6226.xyz);
                                break;
                            }
                        }
                        let _e6233 = phi_5946_;
                        let _e6235 = (1f - _e1273.x);
                        switch bitcast<i32>(0u) {
                            default: {
                                let _e6239 = bitcast<u32>(_e1276.x);
                                let _e6241 = local_220;
                                let _e6245 = image.member[(_e6241 + _e6239)];
                                let _e6247 = local_221;
                                local_249 = _e6239;
                                if _e6247 {
                                    phi_6163_ = _e6245.xyz;
                                    break;
                                }
                                let _e6252 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                let _e6254 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                let _e6255 = floor(_e6254);
                                let _e6256 = vec2<i32>(_e6255);
                                let _e6257 = (_e6254 - _e6255);
                                let _e6258 = clamp(_e6256, vec2<i32>(0i, 0i), _e6252);
                                let _e6260 = clamp((_e6256 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e6252);
                                let _e6263 = Uniforms.source[2i];
                                let _e6266 = (bitcast<u32>(_e6258.y) * _e6263);
                                let _e6268 = bitcast<u32>(_e6258.x);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6271 = (3u * (_e6266 + _e6268));
                                        let _e6274 = auxiliary.member[_e6271];
                                        let _e6278 = auxiliary.member[(_e6271 + 1u)];
                                        let _e6282 = auxiliary.member[(_e6271 + 2u)];
                                        let _e6285 = Uniforms.settings[2i];
                                        let _e6286 = min(_e6245.w, _e6285);
                                        local_222 = _e6286;
                                        local_223 = _e6286;
                                        local_224 = _e6286;
                                        local_225 = _e6286;
                                        local_226 = _e6286;
                                        local_227 = _e6286;
                                        local_228 = _e6286;
                                        local_229 = _e6286;
                                        local_230 = _e6286;
                                        local_231 = _e6286;
                                        local_232 = _e6286;
                                        local_233 = _e6286;
                                        if (_e6286 <= _e6282.x) {
                                            if (_e6282.x > 0f) {
                                                phi_6003_ = (_e6286 / _e6282.x);
                                            } else {
                                                phi_6003_ = 1f;
                                            }
                                            let _e6292 = phi_6003_;
                                            let _e6294 = (_e6274.xyz * _e6292);
                                            phi_6022_ = vec4<f32>(_e6294.x, _e6294.y, _e6294.z, fma((_e6274.w - 1f), _e6292, 1f));
                                            break;
                                        }
                                        if (_e6286 >= _e6282.y) {
                                            phi_6022_ = _e6278;
                                            break;
                                        }
                                        phi_6022_ = mix(_e6274, _e6278, vec4(((_e6286 - _e6282.x) / (_e6282.y - _e6282.x))));
                                        break;
                                    }
                                }
                                let _e6310 = phi_6022_;
                                let _e6312 = bitcast<u32>(_e6260.x);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6315 = (3u * (_e6266 + _e6312));
                                        let _e6318 = auxiliary.member[_e6315];
                                        let _e6322 = auxiliary.member[(_e6315 + 1u)];
                                        let _e6326 = auxiliary.member[(_e6315 + 2u)];
                                        let _e6329 = local_222;
                                        if (_e6329 <= _e6326.x) {
                                            if (_e6326.x > 0f) {
                                                let _e6333 = local_223;
                                                phi_6046_ = (_e6333 / _e6326.x);
                                            } else {
                                                phi_6046_ = 1f;
                                            }
                                            let _e6336 = phi_6046_;
                                            let _e6338 = (_e6318.xyz * _e6336);
                                            phi_6065_ = vec4<f32>(_e6338.x, _e6338.y, _e6338.z, fma((_e6318.w - 1f), _e6336, 1f));
                                            break;
                                        }
                                        let _e6348 = local_224;
                                        if (_e6348 >= _e6326.y) {
                                            phi_6065_ = _e6322;
                                            break;
                                        }
                                        let _e6351 = local_225;
                                        phi_6065_ = mix(_e6318, _e6322, vec4(((_e6351 - _e6326.x) / (_e6326.y - _e6326.x))));
                                        break;
                                    }
                                }
                                let _e6358 = phi_6065_;
                                let _e6360 = vec4(_e6257.x);
                                let _e6364 = (bitcast<u32>(_e6260.y) * _e6263);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6367 = (3u * (_e6364 + _e6268));
                                        let _e6370 = auxiliary.member[_e6367];
                                        let _e6374 = auxiliary.member[(_e6367 + 1u)];
                                        let _e6378 = auxiliary.member[(_e6367 + 2u)];
                                        let _e6381 = local_226;
                                        if (_e6381 <= _e6378.x) {
                                            if (_e6378.x > 0f) {
                                                let _e6385 = local_227;
                                                phi_6093_ = (_e6385 / _e6378.x);
                                            } else {
                                                phi_6093_ = 1f;
                                            }
                                            let _e6388 = phi_6093_;
                                            let _e6390 = (_e6370.xyz * _e6388);
                                            phi_6112_ = vec4<f32>(_e6390.x, _e6390.y, _e6390.z, fma((_e6370.w - 1f), _e6388, 1f));
                                            break;
                                        }
                                        let _e6400 = local_228;
                                        if (_e6400 >= _e6378.y) {
                                            phi_6112_ = _e6374;
                                            break;
                                        }
                                        let _e6403 = local_229;
                                        phi_6112_ = mix(_e6370, _e6374, vec4(((_e6403 - _e6378.x) / (_e6378.y - _e6378.x))));
                                        break;
                                    }
                                }
                                let _e6410 = phi_6112_;
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6413 = (3u * (_e6364 + _e6312));
                                        let _e6416 = auxiliary.member[_e6413];
                                        let _e6420 = auxiliary.member[(_e6413 + 1u)];
                                        let _e6424 = auxiliary.member[(_e6413 + 2u)];
                                        let _e6427 = local_230;
                                        if (_e6427 <= _e6424.x) {
                                            if (_e6424.x > 0f) {
                                                let _e6431 = local_231;
                                                phi_6134_ = (_e6431 / _e6424.x);
                                            } else {
                                                phi_6134_ = 1f;
                                            }
                                            let _e6434 = phi_6134_;
                                            let _e6436 = (_e6416.xyz * _e6434);
                                            phi_6153_ = vec4<f32>(_e6436.x, _e6436.y, _e6436.z, fma((_e6416.w - 1f), _e6434, 1f));
                                            break;
                                        }
                                        let _e6446 = local_232;
                                        if (_e6446 >= _e6424.y) {
                                            phi_6153_ = _e6420;
                                            break;
                                        }
                                        let _e6449 = local_233;
                                        phi_6153_ = mix(_e6416, _e6420, vec4(((_e6449 - _e6424.x) / (_e6424.y - _e6424.x))));
                                        break;
                                    }
                                }
                                let _e6456 = phi_6153_;
                                let _e6460 = mix(mix(_e6310, _e6358, _e6360), mix(_e6410, _e6456, _e6360), vec4(_e6257.y));
                                phi_6163_ = ((_e6245.xyz * _e6460.w) + _e6460.xyz);
                                break;
                            }
                        }
                        let _e6467 = phi_6163_;
                        switch bitcast<i32>(0u) {
                            default: {
                                let _e6476 = (bitcast<u32>(_e1276.y) * _e1283);
                                let _e6478 = local_234;
                                let _e6482 = image.member[(_e6476 + _e6478)];
                                let _e6484 = local_235;
                                local_248 = _e6476;
                                if _e6484 {
                                    phi_6383_ = _e6482.xyz;
                                    break;
                                }
                                let _e6489 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                let _e6491 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                let _e6492 = floor(_e6491);
                                let _e6493 = vec2<i32>(_e6492);
                                let _e6494 = (_e6491 - _e6492);
                                let _e6495 = clamp(_e6493, vec2<i32>(0i, 0i), _e6489);
                                let _e6497 = clamp((_e6493 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e6489);
                                let _e6500 = Uniforms.source[2i];
                                let _e6503 = (bitcast<u32>(_e6495.y) * _e6500);
                                let _e6505 = bitcast<u32>(_e6495.x);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6508 = (3u * (_e6503 + _e6505));
                                        let _e6511 = auxiliary.member[_e6508];
                                        let _e6515 = auxiliary.member[(_e6508 + 1u)];
                                        let _e6519 = auxiliary.member[(_e6508 + 2u)];
                                        let _e6522 = Uniforms.settings[2i];
                                        let _e6523 = min(_e6482.w, _e6522);
                                        local_236 = _e6523;
                                        local_237 = _e6523;
                                        local_238 = _e6523;
                                        local_239 = _e6523;
                                        local_240 = _e6523;
                                        local_241 = _e6523;
                                        local_242 = _e6523;
                                        local_243 = _e6523;
                                        local_244 = _e6523;
                                        local_245 = _e6523;
                                        local_246 = _e6523;
                                        local_247 = _e6523;
                                        if (_e6523 <= _e6519.x) {
                                            if (_e6519.x > 0f) {
                                                phi_6223_ = (_e6523 / _e6519.x);
                                            } else {
                                                phi_6223_ = 1f;
                                            }
                                            let _e6529 = phi_6223_;
                                            let _e6531 = (_e6511.xyz * _e6529);
                                            phi_6242_ = vec4<f32>(_e6531.x, _e6531.y, _e6531.z, fma((_e6511.w - 1f), _e6529, 1f));
                                            break;
                                        }
                                        if (_e6523 >= _e6519.y) {
                                            phi_6242_ = _e6515;
                                            break;
                                        }
                                        phi_6242_ = mix(_e6511, _e6515, vec4(((_e6523 - _e6519.x) / (_e6519.y - _e6519.x))));
                                        break;
                                    }
                                }
                                let _e6547 = phi_6242_;
                                let _e6549 = bitcast<u32>(_e6497.x);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6552 = (3u * (_e6503 + _e6549));
                                        let _e6555 = auxiliary.member[_e6552];
                                        let _e6559 = auxiliary.member[(_e6552 + 1u)];
                                        let _e6563 = auxiliary.member[(_e6552 + 2u)];
                                        let _e6566 = local_236;
                                        if (_e6566 <= _e6563.x) {
                                            if (_e6563.x > 0f) {
                                                let _e6570 = local_237;
                                                phi_6266_ = (_e6570 / _e6563.x);
                                            } else {
                                                phi_6266_ = 1f;
                                            }
                                            let _e6573 = phi_6266_;
                                            let _e6575 = (_e6555.xyz * _e6573);
                                            phi_6285_ = vec4<f32>(_e6575.x, _e6575.y, _e6575.z, fma((_e6555.w - 1f), _e6573, 1f));
                                            break;
                                        }
                                        let _e6585 = local_238;
                                        if (_e6585 >= _e6563.y) {
                                            phi_6285_ = _e6559;
                                            break;
                                        }
                                        let _e6588 = local_239;
                                        phi_6285_ = mix(_e6555, _e6559, vec4(((_e6588 - _e6563.x) / (_e6563.y - _e6563.x))));
                                        break;
                                    }
                                }
                                let _e6595 = phi_6285_;
                                let _e6597 = vec4(_e6494.x);
                                let _e6601 = (bitcast<u32>(_e6497.y) * _e6500);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6604 = (3u * (_e6601 + _e6505));
                                        let _e6607 = auxiliary.member[_e6604];
                                        let _e6611 = auxiliary.member[(_e6604 + 1u)];
                                        let _e6615 = auxiliary.member[(_e6604 + 2u)];
                                        let _e6618 = local_240;
                                        if (_e6618 <= _e6615.x) {
                                            if (_e6615.x > 0f) {
                                                let _e6622 = local_241;
                                                phi_6313_ = (_e6622 / _e6615.x);
                                            } else {
                                                phi_6313_ = 1f;
                                            }
                                            let _e6625 = phi_6313_;
                                            let _e6627 = (_e6607.xyz * _e6625);
                                            phi_6332_ = vec4<f32>(_e6627.x, _e6627.y, _e6627.z, fma((_e6607.w - 1f), _e6625, 1f));
                                            break;
                                        }
                                        let _e6637 = local_242;
                                        if (_e6637 >= _e6615.y) {
                                            phi_6332_ = _e6611;
                                            break;
                                        }
                                        let _e6640 = local_243;
                                        phi_6332_ = mix(_e6607, _e6611, vec4(((_e6640 - _e6615.x) / (_e6615.y - _e6615.x))));
                                        break;
                                    }
                                }
                                let _e6647 = phi_6332_;
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6650 = (3u * (_e6601 + _e6549));
                                        let _e6653 = auxiliary.member[_e6650];
                                        let _e6657 = auxiliary.member[(_e6650 + 1u)];
                                        let _e6661 = auxiliary.member[(_e6650 + 2u)];
                                        let _e6664 = local_244;
                                        if (_e6664 <= _e6661.x) {
                                            if (_e6661.x > 0f) {
                                                let _e6668 = local_245;
                                                phi_6354_ = (_e6668 / _e6661.x);
                                            } else {
                                                phi_6354_ = 1f;
                                            }
                                            let _e6671 = phi_6354_;
                                            let _e6673 = (_e6653.xyz * _e6671);
                                            phi_6373_ = vec4<f32>(_e6673.x, _e6673.y, _e6673.z, fma((_e6653.w - 1f), _e6671, 1f));
                                            break;
                                        }
                                        let _e6683 = local_246;
                                        if (_e6683 >= _e6661.y) {
                                            phi_6373_ = _e6657;
                                            break;
                                        }
                                        let _e6686 = local_247;
                                        phi_6373_ = mix(_e6653, _e6657, vec4(((_e6686 - _e6661.x) / (_e6661.y - _e6661.x))));
                                        break;
                                    }
                                }
                                let _e6693 = phi_6373_;
                                let _e6697 = mix(mix(_e6547, _e6595, _e6597), mix(_e6647, _e6693, _e6597), vec4(_e6494.y));
                                phi_6383_ = ((_e6482.xyz * _e6697.w) + _e6697.xyz);
                                break;
                            }
                        }
                        let _e6704 = phi_6383_;
                        switch bitcast<i32>(0u) {
                            default: {
                                let _e6708 = local_248;
                                let _e6710 = local_249;
                                let _e6714 = image.member[(_e6708 + _e6710)];
                                let _e6716 = local_250;
                                if _e6716 {
                                    phi_6596_ = _e6714.xyz;
                                    break;
                                }
                                let _e6721 = (bitcast<vec2<i32>>(_e1260.zw) - vec2<i32>(1i, 1i));
                                let _e6723 = ((_e1264 - vec2<f32>(0.5f, 0.5f)) * 0.5f);
                                let _e6724 = floor(_e6723);
                                let _e6725 = vec2<i32>(_e6724);
                                let _e6726 = (_e6723 - _e6724);
                                let _e6727 = clamp(_e6725, vec2<i32>(0i, 0i), _e6721);
                                let _e6729 = clamp((_e6725 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e6721);
                                let _e6732 = Uniforms.source[2i];
                                let _e6735 = (bitcast<u32>(_e6727.y) * _e6732);
                                let _e6737 = bitcast<u32>(_e6727.x);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6740 = (3u * (_e6735 + _e6737));
                                        let _e6743 = auxiliary.member[_e6740];
                                        let _e6747 = auxiliary.member[(_e6740 + 1u)];
                                        let _e6751 = auxiliary.member[(_e6740 + 2u)];
                                        let _e6754 = Uniforms.settings[2i];
                                        let _e6755 = min(_e6714.w, _e6754);
                                        local_251 = _e6755;
                                        local_252 = _e6755;
                                        local_253 = _e6755;
                                        local_254 = _e6755;
                                        local_255 = _e6755;
                                        local_256 = _e6755;
                                        local_257 = _e6755;
                                        local_258 = _e6755;
                                        local_259 = _e6755;
                                        local_260 = _e6755;
                                        local_261 = _e6755;
                                        local_262 = _e6755;
                                        if (_e6755 <= _e6751.x) {
                                            if (_e6751.x > 0f) {
                                                phi_6436_ = (_e6755 / _e6751.x);
                                            } else {
                                                phi_6436_ = 1f;
                                            }
                                            let _e6761 = phi_6436_;
                                            let _e6763 = (_e6743.xyz * _e6761);
                                            phi_6455_ = vec4<f32>(_e6763.x, _e6763.y, _e6763.z, fma((_e6743.w - 1f), _e6761, 1f));
                                            break;
                                        }
                                        if (_e6755 >= _e6751.y) {
                                            phi_6455_ = _e6747;
                                            break;
                                        }
                                        phi_6455_ = mix(_e6743, _e6747, vec4(((_e6755 - _e6751.x) / (_e6751.y - _e6751.x))));
                                        break;
                                    }
                                }
                                let _e6779 = phi_6455_;
                                let _e6781 = bitcast<u32>(_e6729.x);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6784 = (3u * (_e6735 + _e6781));
                                        let _e6787 = auxiliary.member[_e6784];
                                        let _e6791 = auxiliary.member[(_e6784 + 1u)];
                                        let _e6795 = auxiliary.member[(_e6784 + 2u)];
                                        let _e6798 = local_251;
                                        if (_e6798 <= _e6795.x) {
                                            if (_e6795.x > 0f) {
                                                let _e6802 = local_252;
                                                phi_6479_ = (_e6802 / _e6795.x);
                                            } else {
                                                phi_6479_ = 1f;
                                            }
                                            let _e6805 = phi_6479_;
                                            let _e6807 = (_e6787.xyz * _e6805);
                                            phi_6498_ = vec4<f32>(_e6807.x, _e6807.y, _e6807.z, fma((_e6787.w - 1f), _e6805, 1f));
                                            break;
                                        }
                                        let _e6817 = local_253;
                                        if (_e6817 >= _e6795.y) {
                                            phi_6498_ = _e6791;
                                            break;
                                        }
                                        let _e6820 = local_254;
                                        phi_6498_ = mix(_e6787, _e6791, vec4(((_e6820 - _e6795.x) / (_e6795.y - _e6795.x))));
                                        break;
                                    }
                                }
                                let _e6827 = phi_6498_;
                                let _e6829 = vec4(_e6726.x);
                                let _e6833 = (bitcast<u32>(_e6729.y) * _e6732);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6836 = (3u * (_e6833 + _e6737));
                                        let _e6839 = auxiliary.member[_e6836];
                                        let _e6843 = auxiliary.member[(_e6836 + 1u)];
                                        let _e6847 = auxiliary.member[(_e6836 + 2u)];
                                        let _e6850 = local_255;
                                        if (_e6850 <= _e6847.x) {
                                            if (_e6847.x > 0f) {
                                                let _e6854 = local_256;
                                                phi_6526_ = (_e6854 / _e6847.x);
                                            } else {
                                                phi_6526_ = 1f;
                                            }
                                            let _e6857 = phi_6526_;
                                            let _e6859 = (_e6839.xyz * _e6857);
                                            phi_6545_ = vec4<f32>(_e6859.x, _e6859.y, _e6859.z, fma((_e6839.w - 1f), _e6857, 1f));
                                            break;
                                        }
                                        let _e6869 = local_257;
                                        if (_e6869 >= _e6847.y) {
                                            phi_6545_ = _e6843;
                                            break;
                                        }
                                        let _e6872 = local_258;
                                        phi_6545_ = mix(_e6839, _e6843, vec4(((_e6872 - _e6847.x) / (_e6847.y - _e6847.x))));
                                        break;
                                    }
                                }
                                let _e6879 = phi_6545_;
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e6882 = (3u * (_e6833 + _e6781));
                                        let _e6885 = auxiliary.member[_e6882];
                                        let _e6889 = auxiliary.member[(_e6882 + 1u)];
                                        let _e6893 = auxiliary.member[(_e6882 + 2u)];
                                        let _e6896 = local_259;
                                        if (_e6896 <= _e6893.x) {
                                            if (_e6893.x > 0f) {
                                                let _e6900 = local_260;
                                                phi_6567_ = (_e6900 / _e6893.x);
                                            } else {
                                                phi_6567_ = 1f;
                                            }
                                            let _e6903 = phi_6567_;
                                            let _e6905 = (_e6885.xyz * _e6903);
                                            phi_6586_ = vec4<f32>(_e6905.x, _e6905.y, _e6905.z, fma((_e6885.w - 1f), _e6903, 1f));
                                            break;
                                        }
                                        let _e6915 = local_261;
                                        if (_e6915 >= _e6893.y) {
                                            phi_6586_ = _e6889;
                                            break;
                                        }
                                        let _e6918 = local_262;
                                        phi_6586_ = mix(_e6885, _e6889, vec4(((_e6918 - _e6893.x) / (_e6893.y - _e6893.x))));
                                        break;
                                    }
                                }
                                let _e6925 = phi_6586_;
                                let _e6929 = mix(mix(_e6779, _e6827, _e6829), mix(_e6879, _e6925, _e6829), vec4(_e6726.y));
                                phi_6596_ = ((_e6714.xyz * _e6929.w) + _e6929.xyz);
                                break;
                            }
                        }
                        let _e6936 = phi_6596_;
                        let _e6940 = ((((_e6233 * _e6235) + (_e6467 * _e1273.x)) * (1f - _e1273.y)) + (((_e6704 * _e6235) + (_e6936 * _e1273.x)) * _e1273.y));
                        phi_6605_ = vec4<f32>(_e6940.x, _e6940.y, _e6940.z, _e1290);
                        break;
                    }
                }
                let _e6946 = phi_6605_;
                phi_6606_ = _e6946;
            } else {
                let _e957 = (_e108 == 3u);
                phi_949_ = true;
                if !(_e957) {
                    phi_949_ = (_e108 == 4u);
                }
                let _e961 = phi_949_;
                if _e961 {
                    let _e1115 = (_e99 * vec2<u32>(2u, 2u));
                    let _e1117 = (_e101.xy - vec2<u32>(1u, 1u));
                    let _e1118 = min(_e1115, _e1117);
                    let _e1122 = Uniforms.size[0i];
                    let _e1128 = image.member[((_e1118.y * _e1122) + _e1118.x)];
                    let _e1129 = _e1128.xyz;
                    if _e957 {
                        let _e1134 = max(_e1128.x, max(_e1128.y, _e1128.z));
                        let _e1137 = Uniforms.settings[0i];
                        let _e1138 = (_e1134 - _e1137);
                        let _e1140 = clamp(fma(0.5f, _e1137, _e1138), 0f, _e1137);
                        phi_1136_ = (_e1129 * (min((5f * _e1137), max(_e1138, ((_e1140 * _e1140) / (_e1137 * 2f)))) / max(_e1134, 0.00001f)));
                    } else {
                        phi_1136_ = _e1129;
                    }
                    let _e1151 = phi_1136_;
                    let _e1153 = min((_e1115 + vec2<u32>(1u, 0u)), _e1117);
                    let _e1160 = image.member[((_e1153.y * _e1122) + _e1153.x)];
                    let _e1161 = _e1160.xyz;
                    if _e957 {
                        let _e1166 = max(_e1160.x, max(_e1160.y, _e1160.z));
                        let _e1169 = Uniforms.settings[0i];
                        let _e1170 = (_e1166 - _e1169);
                        let _e1172 = clamp(fma(0.5f, _e1169, _e1170), 0f, _e1169);
                        phi_1168_ = (_e1161 * (min((5f * _e1169), max(_e1170, ((_e1172 * _e1172) / (_e1169 * 2f)))) / max(_e1166, 0.00001f)));
                    } else {
                        phi_1168_ = _e1161;
                    }
                    let _e1183 = phi_1168_;
                    let _e1186 = min((_e1115 + vec2<u32>(0u, 1u)), _e1117);
                    let _e1193 = image.member[((_e1186.y * _e1122) + _e1186.x)];
                    let _e1194 = _e1193.xyz;
                    if _e957 {
                        let _e1199 = max(_e1193.x, max(_e1193.y, _e1193.z));
                        let _e1202 = Uniforms.settings[0i];
                        let _e1203 = (_e1199 - _e1202);
                        let _e1205 = clamp(fma(0.5f, _e1202, _e1203), 0f, _e1202);
                        phi_1201_ = (_e1194 * (min((5f * _e1202), max(_e1203, ((_e1205 * _e1205) / (_e1202 * 2f)))) / max(_e1199, 0.00001f)));
                    } else {
                        phi_1201_ = _e1194;
                    }
                    let _e1216 = phi_1201_;
                    let _e1219 = min((_e1115 + vec2<u32>(1u, 1u)), _e1117);
                    let _e1226 = image.member[((_e1219.y * _e1122) + _e1219.x)];
                    let _e1227 = _e1226.xyz;
                    if _e957 {
                        let _e1232 = max(_e1226.x, max(_e1226.y, _e1226.z));
                        let _e1235 = Uniforms.settings[0i];
                        let _e1236 = (_e1232 - _e1235);
                        let _e1238 = clamp(fma(0.5f, _e1235, _e1236), 0f, _e1235);
                        phi_1234_ = (_e1227 * (min((5f * _e1235), max(_e1236, ((_e1238 * _e1238) / (_e1235 * 2f)))) / max(_e1232, 0.00001f)));
                    } else {
                        phi_1234_ = _e1227;
                    }
                    let _e1249 = phi_1234_;
                    let _e1251 = ((((_e1151 + _e1183) + _e1216) + _e1249) * 0.25f);
                    phi_1241_ = vec4<f32>(_e1251.x, _e1251.y, _e1251.z, 0f);
                } else {
                    if (_e108 == 5u) {
                        let _e1043 = auxiliary.member[_e115];
                        let _e1045 = _e101.xy;
                        let _e1052 = ((((vec2<f32>(_e99) + vec2<f32>(0.5f, 0.5f)) * vec2<f32>(_e1045)) / vec2<f32>(_e102)) - vec2<f32>(0.5f, 0.5f));
                        let _e1053 = floor(_e1052);
                        let _e1056 = (_e1052 - _e1053);
                        local_2 = (vec4<f32>((1f - _e1056.x), (2f - _e1056.x), (1f + _e1056.x), _e1056.x) * 0.25f);
                        local_3 = (vec4<f32>((1f - _e1056.y), (2f - _e1056.y), (1f + _e1056.y), _e1056.y) * 0.25f);
                        phi_1057_ = vec3<f32>(0f, 0f, 0f);
                        phi_1060_ = 0i;
                        loop {
                            let _e1070 = phi_1057_;
                            let _e1072 = phi_1060_;
                            local_15 = _e1070;
                            if (_e1072 < 4i) {
                                phi_1058_ = _e1070;
                                phi_1068_ = 0i;
                                loop {
                                    let _e1075 = phi_1058_;
                                    let _e1077 = phi_1068_;
                                    local_277 = _e1075;
                                    if (_e1077 < 4i) {
                                        continue;
                                    } else {
                                        break;
                                    }
                                    continuing {
                                        let _e1083 = clamp(((vec2<i32>(_e1053) - vec2<i32>(1i, 1i)) + vec2<i32>(_e1077, _e1072)), vec2<i32>(0i, 0i), (bitcast<vec2<i32>>(_e1045) - vec2<i32>(1i, 1i)));
                                        let _e1093 = image.member[((bitcast<u32>(_e1083.y) * _e101.x) + bitcast<u32>(_e1083.x))];
                                        let _e1097 = local_2[bitcast<u32>(_e1077)];
                                        let _e1100 = local_3[bitcast<u32>(_e1072)];
                                        phi_1058_ = (_e1075 + (_e1093.xyz * (_e1097 * _e1100)));
                                        phi_1068_ = (_e1077 + 1i);
                                    }
                                }
                                continue;
                            } else {
                                break;
                            }
                            continuing {
                                let _e7051 = local_277;
                                phi_1057_ = _e7051;
                                phi_1060_ = (_e1072 + 1i);
                            }
                        }
                        let _e1107 = local_15;
                        let _e1108 = (_e1043.xyz + _e1107);
                        phi_1100_ = vec4<f32>(_e1108.x, _e1108.y, _e1108.z, 0f);
                    } else {
                        let _e965 = output.member[_e115];
                        let _e966 = Uniforms.dispatch;
                        let _e967 = _e966.yz;
                        let _e974 = ((((vec2<f32>(_e99) + vec2<f32>(0.5f, 0.5f)) * vec2<f32>(_e967)) / vec2<f32>(_e102)) - vec2<f32>(0.5f, 0.5f));
                        let _e975 = floor(_e974);
                        let _e978 = (_e974 - _e975);
                        local = (vec4<f32>((1f - _e978.x), (2f - _e978.x), (1f + _e978.x), _e978.x) * 0.25f);
                        local_1 = (vec4<f32>((1f - _e978.y), (2f - _e978.y), (1f + _e978.y), _e978.y) * 0.25f);
                        phi_985_ = vec3<f32>(0f, 0f, 0f);
                        phi_988_ = 0i;
                        loop {
                            let _e992 = phi_985_;
                            let _e994 = phi_988_;
                            local_14 = _e992;
                            if (_e994 < 4i) {
                                phi_986_ = _e992;
                                phi_996_ = 0i;
                                loop {
                                    let _e997 = phi_986_;
                                    let _e999 = phi_996_;
                                    local_276 = _e997;
                                    if (_e999 < 4i) {
                                        continue;
                                    } else {
                                        break;
                                    }
                                    continuing {
                                        let _e1005 = clamp(((vec2<i32>(_e975) - vec2<i32>(1i, 1i)) + vec2<i32>(_e999, _e994)), vec2<i32>(0i, 0i), (bitcast<vec2<i32>>(_e967) - vec2<i32>(1i, 1i)));
                                        let _e1015 = auxiliary.member[((bitcast<u32>(_e1005.y) * _e966.y) + bitcast<u32>(_e1005.x))];
                                        let _e1019 = local[bitcast<u32>(_e999)];
                                        let _e1022 = local_1[bitcast<u32>(_e994)];
                                        phi_986_ = (_e997 + (_e1015.xyz * (_e1019 * _e1022)));
                                        phi_996_ = (_e999 + 1i);
                                    }
                                }
                                continue;
                            } else {
                                break;
                            }
                            continuing {
                                let _e7044 = local_276;
                                phi_985_ = _e7044;
                                phi_988_ = (_e994 + 1i);
                            }
                        }
                        let _e1030 = Uniforms.settings[1i];
                        let _e1032 = local_14;
                        let _e1035 = (_e965.xyz + (_e1032 * _e1030));
                        phi_1100_ = vec4<f32>(_e1035.x, _e1035.y, _e1035.z, _e965.w);
                    }
                    let _e1114 = phi_1100_;
                    phi_1241_ = _e1114;
                }
                let _e1257 = phi_1241_;
                phi_6606_ = _e1257;
            }
            let _e6948 = phi_6606_;
            output.member[_e115] = _e6948;
            break;
        }
    }
    return;
}

@compute @workgroup_size(8, 8, 1) 
fn main(@builtin(global_invocation_id) param: vec3<u32>) {
    global = param;
    main_1();
}
`,w2=`struct type_u002e_Uniforms {
    size: vec4<u32>,
    dispatch: vec4<u32>,
    source: vec4<u32>,
    draw: vec4<u32>,
    seeds: vec4<u32>,
    eye: vec4<f32>,
    forward: vec4<f32>,
    right: vec4<f32>,
    up: vec4<f32>,
    moon: vec4<f32>,
    anchor: vec4<f32>,
    shadow_right: vec4<f32>,
    shadow_up: vec4<f32>,
    settings: vec4<f32>,
    fog_ambient: vec4<f32>,
    fog_light: vec4<f32>,
    paper: vec4<f32>,
    haze: vec4<f32>,
    light_position: array<vec4<f32>, 8>,
    light_normal: array<vec4<f32>, 8>,
    light_power: array<vec4<f32>, 8>,
}

struct type_u002e_StructuredBuffer_u002e_v4float {
    member: array<vec4<f32>>,
}

@group(2) @binding(0) 
var<uniform> Uniforms: type_u002e_Uniforms;
@group(0) @binding(0) 
var<storage> image: type_u002e_StructuredBuffer_u002e_v4float;
@group(0) @binding(1) 
var<storage> surface: type_u002e_StructuredBuffer_u002e_v4float;
@group(0) @binding(2) 
var<storage> shapes: type_u002e_StructuredBuffer_u002e_v4float;
@group(0) @binding(3) 
var<storage> light_depth: type_u002e_StructuredBuffer_u002e_v4float;
@group(1) @binding(0) 
var output: texture_storage_2d<rgba8unorm,write>;
var<private> global: vec3<u32>;

fn main_1() {
    var phi_240_: vec4<f32>;
    var phi_293_: bool;
    var phi_311_: bool;
    var phi_329_: bool;
    var phi_358_: f32;
    var phi_375_: f32;
    var phi_392_: f32;
    var phi_418_: u32;
    var phi_438_: bool;
    var phi_439_: bool;
    var phi_462_: vec3<f32>;
    var phi_667_: f32;
    var phi_675_: bool;
    var phi_693_: f32;
    var phi_694_: f32;
    var phi_695_: f32;
    var phi_696_: f32;
    var phi_697_: f32;
    var phi_1068_: f32;
    var phi_1072_: bool;
    var phi_1076_: f32;
    var phi_1084_: bool;
    var phi_1085_: bool;
    var phi_1089_: f32;
    var phi_1120_: vec3<f32>;
    var phi_1125_: vec3<f32>;
    var phi_1127_: vec3<f32>;
    var phi_1153_: f32;
    var phi_1170_: f32;
    var phi_1187_: f32;
    var phi_1214_: u32;
    var phi_1234_: bool;
    var phi_1235_: bool;
    var phi_1258_: vec3<f32>;
    var phi_1463_: f32;
    var phi_1471_: bool;
    var phi_1489_: f32;
    var phi_1490_: f32;
    var phi_1491_: f32;
    var phi_1492_: f32;
    var phi_1493_: f32;
    var phi_1864_: f32;
    var phi_1868_: bool;
    var phi_1872_: f32;
    var phi_1880_: bool;
    var phi_1881_: bool;
    var phi_1885_: f32;
    var phi_1916_: vec3<f32>;
    var phi_1921_: vec3<f32>;
    var phi_1924_: vec3<f32>;
    var phi_1950_: f32;
    var phi_1967_: f32;
    var phi_1984_: f32;
    var phi_2011_: u32;
    var phi_2031_: bool;
    var phi_2032_: bool;
    var phi_2055_: vec3<f32>;
    var phi_2260_: f32;
    var phi_2268_: bool;
    var phi_2286_: f32;
    var phi_2287_: f32;
    var phi_2288_: f32;
    var phi_2289_: f32;
    var phi_2290_: f32;
    var phi_2661_: f32;
    var phi_2665_: bool;
    var phi_2669_: f32;
    var phi_2677_: bool;
    var phi_2678_: bool;
    var phi_2682_: f32;
    var phi_2713_: vec3<f32>;
    var phi_2718_: vec3<f32>;
    var phi_2721_: vec3<f32>;
    var phi_2747_: f32;
    var phi_2764_: f32;
    var phi_2781_: f32;
    var phi_2808_: u32;
    var phi_2828_: bool;
    var phi_2829_: bool;
    var phi_2852_: vec3<f32>;
    var phi_3057_: f32;
    var phi_3065_: bool;
    var phi_3083_: f32;
    var phi_3084_: f32;
    var phi_3085_: f32;
    var phi_3086_: f32;
    var phi_3087_: f32;
    var phi_3458_: f32;
    var phi_3462_: bool;
    var phi_3466_: f32;
    var phi_3474_: bool;
    var phi_3475_: bool;
    var phi_3479_: f32;
    var phi_3510_: vec3<f32>;
    var phi_3515_: vec3<f32>;
    var phi_3518_: vec3<f32>;
    var phi_3559_: f32;
    var phi_3576_: f32;
    var phi_3593_: f32;
    var phi_3619_: u32;
    var phi_3639_: bool;
    var phi_3640_: bool;
    var phi_3663_: vec3<f32>;
    var phi_3868_: f32;
    var phi_3876_: bool;
    var phi_3892_: f32;
    var phi_3893_: f32;
    var phi_3894_: f32;
    var phi_3895_: f32;
    var phi_3896_: f32;
    var phi_4267_: f32;
    var phi_4271_: bool;
    var phi_4275_: f32;
    var phi_4283_: bool;
    var phi_4284_: bool;
    var phi_4288_: f32;
    var phi_4319_: vec3<f32>;
    var phi_4324_: vec3<f32>;
    var phi_4325_: vec3<f32>;
    var phi_4335_: vec3<f32>;
    var phi_4338_: u32;
    var phi_4361_: bool;
    var phi_4378_: bool;
    var phi_4431_: bool;
    var phi_4436_: bool;
    var phi_4441_: bool;
    var phi_4454_: u32;
    var phi_4456_: u32;
    var phi_4465_: u32;
    var phi_4475_: bool;
    var phi_4480_: bool;
    var phi_4485_: bool;
    var phi_4498_: u32;
    var phi_4500_: u32;
    var phi_4509_: u32;
    var local: bool;
    var phi_4519_: bool;
    var phi_4524_: bool;
    var phi_4529_: bool;
    var phi_4542_: u32;
    var phi_4544_: u32;
    var phi_4553_: u32;
    var local_1: bool;
    var phi_4560_: bool;
    var phi_4565_: bool;
    var phi_4570_: bool;
    var phi_4583_: u32;
    var phi_4585_: u32;
    var phi_4594_: u32;
    var phi_4604_: f32;
    var phi_4624_: f32;
    var phi_4336_: vec3<f32>;
    var phi_4638_: vec3<f32>;
    var local_2: vec3<f32>;

    let _e135 = global;
    switch bitcast<i32>(0u) {
        default: {
            let _e137 = _e135.xy;
            let _e139 = Uniforms.draw;
            let _e140 = _e139.xy;
            if any((_e137 >= _e140)) {
                break;
            }
            switch bitcast<i32>(0u) {
                default: {
                    let _e145 = Uniforms.size;
                    let _e146 = _e145.xy;
                    if all((_e146 == _e140)) {
                        let _e152 = Uniforms.size[0i];
                        let _e158 = image.member[((_e135.y * _e152) + _e135.x)];
                        phi_240_ = _e158;
                        break;
                    }
                    let _e165 = ((((vec2<f32>(_e137) + vec2<f32>(0.5f, 0.5f)) * vec2<f32>(_e146)) / vec2<f32>(_e140)) - vec2<f32>(0.5f, 0.5f));
                    let _e166 = floor(_e165);
                    let _e167 = vec2<i32>(_e166);
                    let _e169 = (bitcast<vec2<i32>>(_e146) - vec2<i32>(1i, 1i));
                    let _e170 = clamp(_e167, vec2<i32>(0i, 0i), _e169);
                    let _e172 = clamp((_e167 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e169);
                    let _e173 = (_e165 - _e166);
                    let _e178 = Uniforms.size[0i];
                    let _e179 = (bitcast<u32>(_e170.y) * _e178);
                    let _e181 = bitcast<u32>(_e170.x);
                    let _e185 = image.member[(_e179 + _e181)];
                    let _e187 = bitcast<u32>(_e172.x);
                    let _e191 = image.member[(_e179 + _e187)];
                    let _e193 = vec4(_e173.x);
                    let _e197 = (bitcast<u32>(_e172.y) * _e178);
                    let _e201 = image.member[(_e197 + _e181)];
                    let _e205 = image.member[(_e197 + _e187)];
                    phi_240_ = mix(mix(_e185, _e191, _e193), mix(_e201, _e205, _e193), vec4(_e173.y));
                    break;
                }
            }
            let _e211 = phi_240_;
            let _e213 = (vec2<f32>(_e137) + vec2<f32>(0.5f, 0.5f));
            let _e215 = Uniforms.source;
            let _e216 = _e215.xy;
            let _e219 = vec2<f32>(_e140);
            let _e221 = (((_e213 * vec2<f32>(_e216)) / _e219) - vec2<f32>(0.5f, 0.5f));
            let _e222 = floor(_e221);
            let _e223 = vec2<i32>(_e222);
            let _e224 = (_e221 - _e222);
            let _e226 = (bitcast<vec2<i32>>(_e216) - vec2<i32>(1i, 1i));
            let _e227 = clamp(_e223, vec2<i32>(0i, 0i), _e226);
            let _e232 = Uniforms.source[0i];
            let _e236 = ((bitcast<u32>(_e227.y) * _e232) + bitcast<u32>(_e227.x));
            let _e239 = surface.member[_e236];
            let _e243 = light_depth.member[_e236][3i];
            let _e245 = (1f - _e224.x);
            let _e247 = (1f - _e224.y);
            let _e248 = (_e245 * _e247);
            let _e252 = clamp((_e223 + vec2<i32>(1i, 0i)), vec2<i32>(0i, 0i), _e226);
            let _e258 = ((bitcast<u32>(_e252.y) * _e232) + bitcast<u32>(_e252.x));
            let _e261 = surface.member[_e258];
            let _e265 = light_depth.member[_e258][3i];
            let _e266 = (_e224.x * _e247);
            phi_293_ = false;
            if (_e239.w == _e239.w) {
                phi_293_ = (_e261.w == _e239.w);
            }
            let _e270 = phi_293_;
            let _e272 = clamp((_e223 + vec2<i32>(0i, 1i)), vec2<i32>(0i, 0i), _e226);
            let _e278 = ((bitcast<u32>(_e272.y) * _e232) + bitcast<u32>(_e272.x));
            let _e281 = surface.member[_e278];
            let _e285 = light_depth.member[_e278][3i];
            let _e286 = (_e245 * _e224.y);
            phi_311_ = false;
            if _e270 {
                phi_311_ = (_e281.w == _e239.w);
            }
            let _e290 = phi_311_;
            let _e292 = clamp((_e223 + vec2<i32>(1i, 1i)), vec2<i32>(0i, 0i), _e226);
            let _e298 = ((bitcast<u32>(_e292.y) * _e232) + bitcast<u32>(_e292.x));
            let _e301 = surface.member[_e298];
            let _e305 = light_depth.member[_e298][3i];
            let _e306 = (_e224.x * _e224.y);
            phi_329_ = false;
            if _e290 {
                phi_329_ = (_e301.w == _e239.w);
            }
            let _e310 = phi_329_;
            if _e310 {
                let _e3808 = normalize(((((_e239.xyz * _e248) + (_e261.xyz * _e266)) + (_e281.xyz * _e286)) + (_e301.xyz * _e306)));
                switch bitcast<i32>(0u) {
                    default: {
                        let _e3814 = Uniforms.draw[1i];
                        let _e3818 = Uniforms.paper[0i];
                        let _e3820 = max(0f, (_e211.x * _e3818));
                        let _e3826 = clamp(((_e3820 * fma(2.51f, _e3820, 0.03f)) / fma(_e3820, fma(2.43f, _e3820, 0.59f), 0.14f)), 0f, 1f);
                        if (_e3826 <= 0.0031308f) {
                            phi_3559_ = (12.92f * _e3826);
                        } else {
                            phi_3559_ = fma(1.055f, pow(_e3826, 0.41666666f), -0.055f);
                        }
                        let _e3832 = phi_3559_;
                        let _e3835 = max(0f, (_e211.y * _e3818));
                        let _e3841 = clamp(((_e3835 * fma(2.51f, _e3835, 0.03f)) / fma(_e3835, fma(2.43f, _e3835, 0.59f), 0.14f)), 0f, 1f);
                        if (_e3841 <= 0.0031308f) {
                            phi_3576_ = (12.92f * _e3841);
                        } else {
                            phi_3576_ = fma(1.055f, pow(_e3841, 0.41666666f), -0.055f);
                        }
                        let _e3847 = phi_3576_;
                        let _e3850 = max(0f, (_e211.z * _e3818));
                        let _e3856 = clamp(((_e3850 * fma(2.51f, _e3850, 0.03f)) / fma(_e3850, fma(2.43f, _e3850, 0.59f), 0.14f)), 0f, 1f);
                        if (_e3856 <= 0.0031308f) {
                            phi_3593_ = (12.92f * _e3856);
                        } else {
                            phi_3593_ = fma(1.055f, pow(_e3856, 0.41666666f), -0.055f);
                        }
                        let _e3862 = phi_3593_;
                        let _e3863 = vec3<f32>(_e3832, _e3847, _e3862);
                        let _e3866 = Uniforms.draw[3i];
                        if ((_e3866 & 1u) != 0u) {
                            phi_4324_ = _e3863;
                            break;
                        }
                        let _e3871 = Uniforms.seeds[0i];
                        let _e3874 = Uniforms.paper[1i];
                        let _e3875 = clamp(_e3874, 0f, 1.5f);
                        let _e3876 = f32(_e3814);
                        let _e3877 = (720f / _e3876);
                        let _e3880 = clamp((fma(_e3876, 0.0013888889f, -0.15f) * 1.3333334f), 0f, 1f);
                        let _e3884 = (_e239.w >= 0f);
                        if _e3884 {
                            phi_3619_ = u32(_e239.w);
                        } else {
                            phi_3619_ = 0u;
                        }
                        let _e3887 = phi_3619_;
                        let _e3893 = mix(vec3<f32>(0.072f, 0.089f, 0.128f), vec3<f32>(0.973f, 0.957f, 0.925f), mix(vec3(fma(0.0722f, _e3862, fma(0.2126f, _e3832, (0.7152f * _e3847)))), _e3863, vec3<f32>(0.93f, 0.93f, 0.93f)));
                        let _e3899 = fma(0.0722f, _e3893.z, fma(0.2126f, _e3893.x, (0.7152f * _e3893.y)));
                        phi_3640_ = false;
                        if _e3884 {
                            phi_3639_ = true;
                            if !((_e3887 == 0u)) {
                                phi_3639_ = (_e3887 == 16u);
                            }
                            let _e3904 = phi_3639_;
                            phi_3640_ = _e3904;
                        }
                        let _e3906 = phi_3640_;
                        phi_3663_ = _e3893;
                        if _e3906 {
                            let _e3910 = clamp((((_e3893.z - _e3893.x) - 0.005f) * 15.384616f), 0f, 1f);
                            let _e3913 = ((_e3910 * _e3910) * fma(-2f, _e3910, 3f));
                            let _e3916 = clamp(((_e3899 - 0.58f) * 3.3333333f), 0f, 1f);
                            let _e3920 = fma(-((_e3916 * _e3916)), fma(-2f, _e3916, 3f), 1f);
                            let _e3926 = vec3<f32>(fma((0.016f * _e3913), _e3920, _e3893.x), _e3893.y, _e3893.z);
                            phi_3663_ = vec3<f32>(_e3926.x, fma((_e3913 * -0.006f), _e3920, _e3893.y), _e3926.z);
                        }
                        let _e3934 = phi_3663_;
                        let _e3938 = ((f32(_e135.x) + 0.5f) * _e3877);
                        let _e3942 = ((f32(_e135.y) + 0.5f) * _e3877);
                        if _e3884 {
                            let _e4043 = Uniforms.eye;
                            let _e4047 = (((_e213 / _e219) * 2f) - vec2<f32>(1f, 1f));
                            let _e4049 = Uniforms.forward;
                            let _e4052 = Uniforms.right;
                            let _e4058 = Uniforms.up;
                            let _e4065 = (_e4043.xyz + (normalize(((_e4049.xyz + (_e4052.xyz * _e4047.x)) - (_e4058.xyz * _e4047.y))) * fma(_e305, _e306, fma(_e285, _e286, fma(_e243, _e248, (_e265 * _e266))))));
                            let _e4069 = fma(_e4065.x, 2.3f, (_e4065.y * 0.6f));
                            let _e4072 = fma(_e4065.z, 2.1f, (_e4065.y * 1.3f));
                            let _e4073 = (_e3871 ^ 91u);
                            let _e4074 = floor(_e4069);
                            let _e4075 = floor(_e4072);
                            let _e4076 = i32(_e4074);
                            let _e4077 = i32(_e4075);
                            let _e4078 = (_e4069 - _e4074);
                            let _e4079 = (_e4072 - _e4075);
                            let _e4082 = ((_e4078 * _e4078) * fma(-2f, _e4078, 3f));
                            let _e4087 = (bitcast<u32>(_e4076) * 2654435769u);
                            let _e4089 = (bitcast<u32>(_e4077) * 2246822507u);
                            let _e4091 = ((_e4087 ^ _e4089) ^ _e4073);
                            let _e4095 = ((_e4091 ^ (_e4091 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e4099 = ((_e4095 ^ (_e4095 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e4109 = (bitcast<u32>((_e4076 + 1i)) * 2654435769u);
                            let _e4111 = ((_e4109 ^ _e4089) ^ _e4073);
                            let _e4115 = ((_e4111 ^ (_e4111 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e4119 = ((_e4115 ^ (_e4115 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e4130 = (bitcast<u32>((_e4077 + 1i)) * 2246822507u);
                            let _e4132 = ((_e4087 ^ _e4130) ^ _e4073);
                            let _e4136 = ((_e4132 ^ (_e4132 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e4140 = ((_e4136 ^ (_e4136 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e4149 = ((_e4109 ^ _e4130) ^ _e4073);
                            let _e4153 = ((_e4149 ^ (_e4149 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e4157 = ((_e4153 ^ (_e4153 >> bitcast<u32>(15u))) * 2221713035u);
                            phi_3868_ = (mix(mix((f32(((_e4099 ^ (_e4099 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4119 ^ (_e4119 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e4082), mix((f32(((_e4140 ^ (_e4140 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4157 ^ (_e4157 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e4082), ((_e4079 * _e4079) * fma(-2f, _e4079, 3f))) - 0.5f);
                        } else {
                            let _e3945 = (_e3871 ^ 91u);
                            let _e3946 = floor((_e3938 * 0.009f));
                            let _e3947 = floor((_e3942 * 0.012f));
                            let _e3948 = i32(_e3946);
                            let _e3949 = i32(_e3947);
                            let _e3951 = fma(_e3938, 0.009f, -(_e3946));
                            let _e3953 = fma(_e3942, 0.012f, -(_e3947));
                            let _e3956 = ((_e3951 * _e3951) * fma(-2f, _e3951, 3f));
                            let _e3961 = (bitcast<u32>(_e3948) * 2654435769u);
                            let _e3963 = (bitcast<u32>(_e3949) * 2246822507u);
                            let _e3965 = ((_e3961 ^ _e3963) ^ _e3945);
                            let _e3969 = ((_e3965 ^ (_e3965 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3973 = ((_e3969 ^ (_e3969 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3983 = (bitcast<u32>((_e3948 + 1i)) * 2654435769u);
                            let _e3985 = ((_e3983 ^ _e3963) ^ _e3945);
                            let _e3989 = ((_e3985 ^ (_e3985 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3993 = ((_e3989 ^ (_e3989 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e4004 = (bitcast<u32>((_e3949 + 1i)) * 2246822507u);
                            let _e4006 = ((_e3961 ^ _e4004) ^ _e3945);
                            let _e4010 = ((_e4006 ^ (_e4006 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e4014 = ((_e4010 ^ (_e4010 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e4023 = ((_e3983 ^ _e4004) ^ _e3945);
                            let _e4027 = ((_e4023 ^ (_e4023 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e4031 = ((_e4027 ^ (_e4027 >> bitcast<u32>(15u))) * 2221713035u);
                            phi_3868_ = (mix(mix((f32(((_e3973 ^ (_e3973 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3993 ^ (_e3993 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3956), mix((f32(((_e4014 ^ (_e4014 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4031 ^ (_e4031 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3956), ((_e3953 * _e3953) * fma(-2f, _e3953, 3f))) - 0.5f);
                        }
                        let _e4169 = phi_3868_;
                        phi_3896_ = -0.2f;
                        if _e3884 {
                            phi_3876_ = true;
                            if !((_e3887 == 1u)) {
                                phi_3876_ = (_e3887 == 6u);
                            }
                            let _e4174 = phi_3876_;
                            if _e4174 {
                                phi_3895_ = 1.42f;
                            } else {
                                if (_e3887 == 3u) {
                                    phi_3894_ = 0.65f;
                                } else {
                                    if _e3906 {
                                        if (_e3808.y > 0.8f) {
                                            phi_3892_ = -0.12f;
                                        } else {
                                            phi_3892_ = fma(0.45f, _e3808.x, 0.14f);
                                        }
                                        let _e4179 = phi_3892_;
                                        phi_3893_ = _e4179;
                                    } else {
                                        phi_3893_ = 0.3f;
                                    }
                                    let _e4181 = phi_3893_;
                                    phi_3894_ = _e4181;
                                }
                                let _e4183 = phi_3894_;
                                phi_3895_ = _e4183;
                            }
                            let _e4185 = phi_3895_;
                            phi_3896_ = _e4185;
                        }
                        let _e4187 = phi_3896_;
                        let _e4188 = cos(_e4187);
                        let _e4189 = sin(_e4187);
                        let _e4197 = Uniforms.paper[2i];
                        let _e4198 = fma(_e4197, 0.35f, fma(_e3938, _e4188, (_e3942 * _e4189)));
                        let _e4199 = fma(_e4197, 0.3f, fma(-(_e3938), _e4189, (_e3942 * _e4188)));
                        let _e4200 = (_e3871 ^ 4767u);
                        let _e4202 = floor((_e4199 * 0.1754386f));
                        let _e4204 = floor((_e4198 * 0.025f));
                        let _e4205 = floor(_e4202);
                        let _e4206 = i32(_e4204);
                        let _e4207 = i32(_e4205);
                        let _e4209 = fma(_e4198, 0.025f, -(_e4204));
                        let _e4210 = (_e4202 - _e4205);
                        let _e4213 = ((_e4209 * _e4209) * fma(-2f, _e4209, 3f));
                        let _e4218 = (bitcast<u32>(_e4206) * 2654435769u);
                        let _e4220 = (bitcast<u32>(_e4207) * 2246822507u);
                        let _e4222 = ((_e4218 ^ _e4220) ^ _e4200);
                        let _e4226 = ((_e4222 ^ (_e4222 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4230 = ((_e4226 ^ (_e4226 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4240 = (bitcast<u32>((_e4206 + 1i)) * 2654435769u);
                        let _e4242 = ((_e4240 ^ _e4220) ^ _e4200);
                        let _e4246 = ((_e4242 ^ (_e4242 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4250 = ((_e4246 ^ (_e4246 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4261 = (bitcast<u32>((_e4207 + 1i)) * 2246822507u);
                        let _e4263 = ((_e4218 ^ _e4261) ^ _e4200);
                        let _e4267 = ((_e4263 ^ (_e4263 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4271 = ((_e4267 ^ (_e4267 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4280 = ((_e4240 ^ _e4261) ^ _e4200);
                        let _e4284 = ((_e4280 ^ (_e4280 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4288 = ((_e4284 ^ (_e4284 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4305 = (_e4200 ^ 15745u);
                        let _e4306 = floor((_e4198 * 0.075f));
                        let _e4307 = floor((_e4202 * 3.1f));
                        let _e4308 = i32(_e4306);
                        let _e4309 = i32(_e4307);
                        let _e4311 = fma(_e4198, 0.075f, -(_e4306));
                        let _e4313 = fma(_e4202, 3.1f, -(_e4307));
                        let _e4316 = ((_e4311 * _e4311) * fma(-2f, _e4311, 3f));
                        let _e4321 = (bitcast<u32>(_e4308) * 2654435769u);
                        let _e4323 = (bitcast<u32>(_e4309) * 2246822507u);
                        let _e4325 = ((_e4321 ^ _e4323) ^ _e4305);
                        let _e4329 = ((_e4325 ^ (_e4325 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4333 = ((_e4329 ^ (_e4329 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4343 = (bitcast<u32>((_e4308 + 1i)) * 2654435769u);
                        let _e4345 = ((_e4343 ^ _e4323) ^ _e4305);
                        let _e4349 = ((_e4345 ^ (_e4345 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4353 = ((_e4349 ^ (_e4349 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4364 = (bitcast<u32>((_e4309 + 1i)) * 2246822507u);
                        let _e4366 = ((_e4321 ^ _e4364) ^ _e4305);
                        let _e4370 = ((_e4366 ^ (_e4366 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4374 = ((_e4370 ^ (_e4370 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4383 = ((_e4343 ^ _e4364) ^ _e4305);
                        let _e4387 = ((_e4383 ^ (_e4383 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4391 = ((_e4387 ^ (_e4387 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4403 = clamp(((abs(fma(-1.7f, (mix(mix((f32(((_e4230 ^ (_e4230 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4250 ^ (_e4250 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e4213), mix((f32(((_e4271 ^ (_e4271 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4288 ^ (_e4288 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e4213), ((_e4210 * _e4210) * fma(-2f, _e4210, 3f))) - 0.5f), fma((-0.5f - _e4202), 5.7f, _e4199))) - 0.2f) * 0.86956525f), 0f, 1f);
                        let _e4410 = clamp(((mix(mix((f32(((_e4333 ^ (_e4333 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4353 ^ (_e4353 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e4316), mix((f32(((_e4374 ^ (_e4374 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4391 ^ (_e4391 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e4316), ((_e4313 * _e4313) * fma(-2f, _e4313, 3f))) - 0.28f) * 2.9411764f), 0f, 1f);
                        let _e4416 = floor((_e3938 * 0.71f));
                        let _e4417 = floor((_e3942 * 0.71f));
                        let _e4418 = i32(_e4416);
                        let _e4419 = i32(_e4417);
                        let _e4421 = fma(_e3938, 0.71f, -(_e4416));
                        let _e4423 = fma(_e3942, 0.71f, -(_e4417));
                        let _e4426 = ((_e4421 * _e4421) * fma(-2f, _e4421, 3f));
                        let _e4431 = (bitcast<u32>(_e4418) * 2654435769u);
                        let _e4433 = (bitcast<u32>(_e4419) * 2246822507u);
                        let _e4435 = ((_e4431 ^ _e4433) ^ _e3871);
                        let _e4439 = ((_e4435 ^ (_e4435 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4443 = ((_e4439 ^ (_e4439 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4453 = (bitcast<u32>((_e4418 + 1i)) * 2654435769u);
                        let _e4455 = ((_e4453 ^ _e4433) ^ _e3871);
                        let _e4459 = ((_e4455 ^ (_e4455 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4463 = ((_e4459 ^ (_e4459 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4474 = (bitcast<u32>((_e4419 + 1i)) * 2246822507u);
                        let _e4476 = ((_e4431 ^ _e4474) ^ _e3871);
                        let _e4480 = ((_e4476 ^ (_e4476 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4484 = ((_e4480 ^ (_e4480 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4493 = ((_e4453 ^ _e4474) ^ _e3871);
                        let _e4497 = ((_e4493 ^ (_e4493 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4501 = ((_e4497 ^ (_e4497 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4513 = (_e3871 ^ 30017u);
                        let _e4514 = floor((_e3938 * 1.39f));
                        let _e4515 = floor((_e3942 * 1.31f));
                        let _e4516 = i32(_e4514);
                        let _e4517 = i32(_e4515);
                        let _e4519 = fma(_e3938, 1.39f, -(_e4514));
                        let _e4521 = fma(_e3942, 1.31f, -(_e4515));
                        let _e4524 = ((_e4519 * _e4519) * fma(-2f, _e4519, 3f));
                        let _e4529 = (bitcast<u32>(_e4516) * 2654435769u);
                        let _e4531 = (bitcast<u32>(_e4517) * 2246822507u);
                        let _e4533 = ((_e4529 ^ _e4531) ^ _e4513);
                        let _e4537 = ((_e4533 ^ (_e4533 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4541 = ((_e4537 ^ (_e4537 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4551 = (bitcast<u32>((_e4516 + 1i)) * 2654435769u);
                        let _e4553 = ((_e4551 ^ _e4531) ^ _e4513);
                        let _e4557 = ((_e4553 ^ (_e4553 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4561 = ((_e4557 ^ (_e4557 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4572 = (bitcast<u32>((_e4517 + 1i)) * 2246822507u);
                        let _e4574 = ((_e4529 ^ _e4572) ^ _e4513);
                        let _e4578 = ((_e4574 ^ (_e4574 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4582 = ((_e4578 ^ (_e4578 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4591 = ((_e4551 ^ _e4572) ^ _e4513);
                        let _e4595 = ((_e4591 ^ (_e4591 >> bitcast<u32>(16u))) * 2146121005u);
                        let _e4599 = ((_e4595 ^ (_e4595 >> bitcast<u32>(15u))) * 2221713035u);
                        let _e4613 = clamp(((_e3899 - 0.5f) * 2.2727273f), 0f, 1f);
                        let _e4617 = fma(-((_e4613 * _e4613)), fma(-2f, _e4613, 3f), 1f);
                        phi_4267_ = (0.042f * _e4617);
                        if !(_e3884) {
                            phi_4267_ = (_e4617 * 0.0231f);
                        }
                        let _e4622 = phi_4267_;
                        phi_4271_ = false;
                        if _e3884 {
                            phi_4271_ = (_e3887 == 4u);
                        }
                        let _e4625 = phi_4271_;
                        phi_4275_ = _e4622;
                        if _e4625 {
                            phi_4275_ = (_e4622 * 0.4f);
                        }
                        let _e4628 = phi_4275_;
                        phi_4284_ = false;
                        if _e3884 {
                            phi_4283_ = true;
                            if !((_e3887 == 7u)) {
                                phi_4283_ = (_e3887 == 8u);
                            }
                            let _e4633 = phi_4283_;
                            phi_4284_ = _e4633;
                        }
                        let _e4635 = phi_4284_;
                        phi_4288_ = _e4628;
                        if _e4635 {
                            phi_4288_ = (_e4628 * 0.35f);
                        }
                        let _e4638 = phi_4288_;
                        let _e4641 = clamp(((_e3899 - 0.7f) * 3.846154f), 0f, 1f);
                        let _e4645 = fma(-0.52f, ((_e4641 * _e4641) * fma(-2f, _e4641, 3f)), 0.96f);
                        let _e4656 = fma(fma(-((_e4403 * _e4403)), fma(-2f, _e4403, 3f), 1f), ((_e4410 * _e4410) * fma(-2f, _e4410, 3f)), -0.13f);
                        let _e4662 = mix(_e3934, mix(vec3<f32>(0.973f, 0.957f, 0.925f), max(vec3<f32>(0f, 0f, 0f), ((_e3934 - (vec3<f32>(0.973f, 0.957f, 0.925f) * (1f - _e4645))) / vec3(_e4645))), vec3(clamp(fma(_e4656, 0.045f, fma(_e4169, 0.025f, fma(((fma(0.7f, mix(mix((f32(((_e4443 ^ (_e4443 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4463 ^ (_e4463 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e4426), mix((f32(((_e4484 ^ (_e4484 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4501 ^ (_e4501 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e4426), ((_e4423 * _e4423) * fma(-2f, _e4423, 3f))), (0.3f * mix(mix((f32(((_e4541 ^ (_e4541 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4561 ^ (_e4561 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e4524), mix((f32(((_e4582 ^ (_e4582 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e4599 ^ (_e4599 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e4524), ((_e4521 * _e4521) * fma(-2f, _e4521, 3f))))) - 0.5f) * 0.13f), ((_e3880 * _e3880) * fma(-2f, _e3880, 3f)), _e4645))), 0f, 1f))), vec3(_e3875));
                        if _e3906 {
                            phi_4319_ = vec3<f32>(0.3f, 0.38f, 0.56f);
                        } else {
                            phi_4319_ = (_e4662 * 0.57f);
                        }
                        let _e4667 = phi_4319_;
                        phi_4324_ = min(vec3<f32>(0.973f, 0.957f, 0.925f), (_e4662 + ((_e4667 - _e4662) * ((_e4656 * _e4638) * _e3875))));
                        break;
                    }
                }
                let _e4673 = phi_4324_;
                phi_4325_ = _e4673;
            } else {
                phi_1127_ = vec3<f32>(0f, 0f, 0f);
                if (_e248 > 0f) {
                    switch bitcast<i32>(0u) {
                        default: {
                            let _e315 = Uniforms.draw[1i];
                            let _e319 = Uniforms.paper[0i];
                            let _e321 = max(0f, (_e211.x * _e319));
                            let _e327 = clamp(((_e321 * fma(2.51f, _e321, 0.03f)) / fma(_e321, fma(2.43f, _e321, 0.59f), 0.14f)), 0f, 1f);
                            if (_e327 <= 0.0031308f) {
                                phi_358_ = (12.92f * _e327);
                            } else {
                                phi_358_ = fma(1.055f, pow(_e327, 0.41666666f), -0.055f);
                            }
                            let _e333 = phi_358_;
                            let _e336 = max(0f, (_e211.y * _e319));
                            let _e342 = clamp(((_e336 * fma(2.51f, _e336, 0.03f)) / fma(_e336, fma(2.43f, _e336, 0.59f), 0.14f)), 0f, 1f);
                            if (_e342 <= 0.0031308f) {
                                phi_375_ = (12.92f * _e342);
                            } else {
                                phi_375_ = fma(1.055f, pow(_e342, 0.41666666f), -0.055f);
                            }
                            let _e348 = phi_375_;
                            let _e351 = max(0f, (_e211.z * _e319));
                            let _e357 = clamp(((_e351 * fma(2.51f, _e351, 0.03f)) / fma(_e351, fma(2.43f, _e351, 0.59f), 0.14f)), 0f, 1f);
                            if (_e357 <= 0.0031308f) {
                                phi_392_ = (12.92f * _e357);
                            } else {
                                phi_392_ = fma(1.055f, pow(_e357, 0.41666666f), -0.055f);
                            }
                            let _e363 = phi_392_;
                            let _e364 = vec3<f32>(_e333, _e348, _e363);
                            let _e367 = Uniforms.draw[3i];
                            if ((_e367 & 1u) != 0u) {
                                phi_1125_ = _e364;
                                break;
                            }
                            let _e372 = Uniforms.seeds[0i];
                            let _e375 = Uniforms.paper[1i];
                            let _e376 = clamp(_e375, 0f, 1.5f);
                            let _e377 = f32(_e315);
                            let _e378 = (720f / _e377);
                            let _e381 = clamp((fma(_e377, 0.0013888889f, -0.15f) * 1.3333334f), 0f, 1f);
                            let _e385 = (_e239.w >= 0f);
                            if _e385 {
                                phi_418_ = u32(_e239.w);
                            } else {
                                phi_418_ = 0u;
                            }
                            let _e388 = phi_418_;
                            let _e394 = mix(vec3<f32>(0.072f, 0.089f, 0.128f), vec3<f32>(0.973f, 0.957f, 0.925f), mix(vec3(fma(0.0722f, _e363, fma(0.2126f, _e333, (0.7152f * _e348)))), _e364, vec3<f32>(0.93f, 0.93f, 0.93f)));
                            let _e400 = fma(0.0722f, _e394.z, fma(0.2126f, _e394.x, (0.7152f * _e394.y)));
                            phi_439_ = false;
                            if _e385 {
                                phi_438_ = true;
                                if !((_e388 == 0u)) {
                                    phi_438_ = (_e388 == 16u);
                                }
                                let _e405 = phi_438_;
                                phi_439_ = _e405;
                            }
                            let _e407 = phi_439_;
                            phi_462_ = _e394;
                            if _e407 {
                                let _e411 = clamp((((_e394.z - _e394.x) - 0.005f) * 15.384616f), 0f, 1f);
                                let _e414 = ((_e411 * _e411) * fma(-2f, _e411, 3f));
                                let _e417 = clamp(((_e400 - 0.58f) * 3.3333333f), 0f, 1f);
                                let _e421 = fma(-((_e417 * _e417)), fma(-2f, _e417, 3f), 1f);
                                let _e427 = vec3<f32>(fma((0.016f * _e414), _e421, _e394.x), _e394.y, _e394.z);
                                phi_462_ = vec3<f32>(_e427.x, fma((_e414 * -0.006f), _e421, _e394.y), _e427.z);
                            }
                            let _e435 = phi_462_;
                            let _e439 = ((f32(_e135.x) + 0.5f) * _e378);
                            let _e443 = ((f32(_e135.y) + 0.5f) * _e378);
                            if _e385 {
                                let _e544 = Uniforms.eye;
                                let _e548 = (((_e213 / _e219) * 2f) - vec2<f32>(1f, 1f));
                                let _e550 = Uniforms.forward;
                                let _e553 = Uniforms.right;
                                let _e559 = Uniforms.up;
                                let _e566 = (_e544.xyz + (normalize(((_e550.xyz + (_e553.xyz * _e548.x)) - (_e559.xyz * _e548.y))) * _e243));
                                let _e570 = fma(_e566.x, 2.3f, (_e566.y * 0.6f));
                                let _e573 = fma(_e566.z, 2.1f, (_e566.y * 1.3f));
                                let _e574 = (_e372 ^ 91u);
                                let _e575 = floor(_e570);
                                let _e576 = floor(_e573);
                                let _e577 = i32(_e575);
                                let _e578 = i32(_e576);
                                let _e579 = (_e570 - _e575);
                                let _e580 = (_e573 - _e576);
                                let _e583 = ((_e579 * _e579) * fma(-2f, _e579, 3f));
                                let _e588 = (bitcast<u32>(_e577) * 2654435769u);
                                let _e590 = (bitcast<u32>(_e578) * 2246822507u);
                                let _e592 = ((_e588 ^ _e590) ^ _e574);
                                let _e596 = ((_e592 ^ (_e592 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e600 = ((_e596 ^ (_e596 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e610 = (bitcast<u32>((_e577 + 1i)) * 2654435769u);
                                let _e612 = ((_e610 ^ _e590) ^ _e574);
                                let _e616 = ((_e612 ^ (_e612 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e620 = ((_e616 ^ (_e616 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e631 = (bitcast<u32>((_e578 + 1i)) * 2246822507u);
                                let _e633 = ((_e588 ^ _e631) ^ _e574);
                                let _e637 = ((_e633 ^ (_e633 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e641 = ((_e637 ^ (_e637 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e650 = ((_e610 ^ _e631) ^ _e574);
                                let _e654 = ((_e650 ^ (_e650 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e658 = ((_e654 ^ (_e654 >> bitcast<u32>(15u))) * 2221713035u);
                                phi_667_ = (mix(mix((f32(((_e600 ^ (_e600 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e620 ^ (_e620 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e583), mix((f32(((_e641 ^ (_e641 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e658 ^ (_e658 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e583), ((_e580 * _e580) * fma(-2f, _e580, 3f))) - 0.5f);
                            } else {
                                let _e446 = (_e372 ^ 91u);
                                let _e447 = floor((_e439 * 0.009f));
                                let _e448 = floor((_e443 * 0.012f));
                                let _e449 = i32(_e447);
                                let _e450 = i32(_e448);
                                let _e452 = fma(_e439, 0.009f, -(_e447));
                                let _e454 = fma(_e443, 0.012f, -(_e448));
                                let _e457 = ((_e452 * _e452) * fma(-2f, _e452, 3f));
                                let _e462 = (bitcast<u32>(_e449) * 2654435769u);
                                let _e464 = (bitcast<u32>(_e450) * 2246822507u);
                                let _e466 = ((_e462 ^ _e464) ^ _e446);
                                let _e470 = ((_e466 ^ (_e466 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e474 = ((_e470 ^ (_e470 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e484 = (bitcast<u32>((_e449 + 1i)) * 2654435769u);
                                let _e486 = ((_e484 ^ _e464) ^ _e446);
                                let _e490 = ((_e486 ^ (_e486 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e494 = ((_e490 ^ (_e490 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e505 = (bitcast<u32>((_e450 + 1i)) * 2246822507u);
                                let _e507 = ((_e462 ^ _e505) ^ _e446);
                                let _e511 = ((_e507 ^ (_e507 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e515 = ((_e511 ^ (_e511 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e524 = ((_e484 ^ _e505) ^ _e446);
                                let _e528 = ((_e524 ^ (_e524 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e532 = ((_e528 ^ (_e528 >> bitcast<u32>(15u))) * 2221713035u);
                                phi_667_ = (mix(mix((f32(((_e474 ^ (_e474 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e494 ^ (_e494 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e457), mix((f32(((_e515 ^ (_e515 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e532 ^ (_e532 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e457), ((_e454 * _e454) * fma(-2f, _e454, 3f))) - 0.5f);
                            }
                            let _e670 = phi_667_;
                            phi_697_ = -0.2f;
                            if _e385 {
                                phi_675_ = true;
                                if !((_e388 == 1u)) {
                                    phi_675_ = (_e388 == 6u);
                                }
                                let _e675 = phi_675_;
                                if _e675 {
                                    phi_696_ = 1.42f;
                                } else {
                                    if (_e388 == 3u) {
                                        phi_695_ = 0.65f;
                                    } else {
                                        if _e407 {
                                            if (_e239.y > 0.8f) {
                                                phi_693_ = -0.12f;
                                            } else {
                                                phi_693_ = fma(0.45f, _e239.x, 0.14f);
                                            }
                                            let _e682 = phi_693_;
                                            phi_694_ = _e682;
                                        } else {
                                            phi_694_ = 0.3f;
                                        }
                                        let _e684 = phi_694_;
                                        phi_695_ = _e684;
                                    }
                                    let _e686 = phi_695_;
                                    phi_696_ = _e686;
                                }
                                let _e688 = phi_696_;
                                phi_697_ = _e688;
                            }
                            let _e690 = phi_697_;
                            let _e691 = cos(_e690);
                            let _e692 = sin(_e690);
                            let _e700 = Uniforms.paper[2i];
                            let _e701 = fma(_e700, 0.35f, fma(_e439, _e691, (_e443 * _e692)));
                            let _e702 = fma(_e700, 0.3f, fma(-(_e439), _e692, (_e443 * _e691)));
                            let _e703 = (_e372 ^ 4767u);
                            let _e705 = floor((_e702 * 0.1754386f));
                            let _e707 = floor((_e701 * 0.025f));
                            let _e708 = floor(_e705);
                            let _e709 = i32(_e707);
                            let _e710 = i32(_e708);
                            let _e712 = fma(_e701, 0.025f, -(_e707));
                            let _e713 = (_e705 - _e708);
                            let _e716 = ((_e712 * _e712) * fma(-2f, _e712, 3f));
                            let _e721 = (bitcast<u32>(_e709) * 2654435769u);
                            let _e723 = (bitcast<u32>(_e710) * 2246822507u);
                            let _e725 = ((_e721 ^ _e723) ^ _e703);
                            let _e729 = ((_e725 ^ (_e725 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e733 = ((_e729 ^ (_e729 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e743 = (bitcast<u32>((_e709 + 1i)) * 2654435769u);
                            let _e745 = ((_e743 ^ _e723) ^ _e703);
                            let _e749 = ((_e745 ^ (_e745 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e753 = ((_e749 ^ (_e749 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e764 = (bitcast<u32>((_e710 + 1i)) * 2246822507u);
                            let _e766 = ((_e721 ^ _e764) ^ _e703);
                            let _e770 = ((_e766 ^ (_e766 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e774 = ((_e770 ^ (_e770 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e783 = ((_e743 ^ _e764) ^ _e703);
                            let _e787 = ((_e783 ^ (_e783 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e791 = ((_e787 ^ (_e787 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e808 = (_e703 ^ 15745u);
                            let _e809 = floor((_e701 * 0.075f));
                            let _e810 = floor((_e705 * 3.1f));
                            let _e811 = i32(_e809);
                            let _e812 = i32(_e810);
                            let _e814 = fma(_e701, 0.075f, -(_e809));
                            let _e816 = fma(_e705, 3.1f, -(_e810));
                            let _e819 = ((_e814 * _e814) * fma(-2f, _e814, 3f));
                            let _e824 = (bitcast<u32>(_e811) * 2654435769u);
                            let _e826 = (bitcast<u32>(_e812) * 2246822507u);
                            let _e828 = ((_e824 ^ _e826) ^ _e808);
                            let _e832 = ((_e828 ^ (_e828 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e836 = ((_e832 ^ (_e832 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e846 = (bitcast<u32>((_e811 + 1i)) * 2654435769u);
                            let _e848 = ((_e846 ^ _e826) ^ _e808);
                            let _e852 = ((_e848 ^ (_e848 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e856 = ((_e852 ^ (_e852 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e867 = (bitcast<u32>((_e812 + 1i)) * 2246822507u);
                            let _e869 = ((_e824 ^ _e867) ^ _e808);
                            let _e873 = ((_e869 ^ (_e869 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e877 = ((_e873 ^ (_e873 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e886 = ((_e846 ^ _e867) ^ _e808);
                            let _e890 = ((_e886 ^ (_e886 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e894 = ((_e890 ^ (_e890 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e906 = clamp(((abs(fma(-1.7f, (mix(mix((f32(((_e733 ^ (_e733 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e753 ^ (_e753 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e716), mix((f32(((_e774 ^ (_e774 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e791 ^ (_e791 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e716), ((_e713 * _e713) * fma(-2f, _e713, 3f))) - 0.5f), fma((-0.5f - _e705), 5.7f, _e702))) - 0.2f) * 0.86956525f), 0f, 1f);
                            let _e913 = clamp(((mix(mix((f32(((_e836 ^ (_e836 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e856 ^ (_e856 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e819), mix((f32(((_e877 ^ (_e877 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e894 ^ (_e894 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e819), ((_e816 * _e816) * fma(-2f, _e816, 3f))) - 0.28f) * 2.9411764f), 0f, 1f);
                            let _e919 = floor((_e439 * 0.71f));
                            let _e920 = floor((_e443 * 0.71f));
                            let _e921 = i32(_e919);
                            let _e922 = i32(_e920);
                            let _e924 = fma(_e439, 0.71f, -(_e919));
                            let _e926 = fma(_e443, 0.71f, -(_e920));
                            let _e929 = ((_e924 * _e924) * fma(-2f, _e924, 3f));
                            let _e934 = (bitcast<u32>(_e921) * 2654435769u);
                            let _e936 = (bitcast<u32>(_e922) * 2246822507u);
                            let _e938 = ((_e934 ^ _e936) ^ _e372);
                            let _e942 = ((_e938 ^ (_e938 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e946 = ((_e942 ^ (_e942 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e956 = (bitcast<u32>((_e921 + 1i)) * 2654435769u);
                            let _e958 = ((_e956 ^ _e936) ^ _e372);
                            let _e962 = ((_e958 ^ (_e958 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e966 = ((_e962 ^ (_e962 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e977 = (bitcast<u32>((_e922 + 1i)) * 2246822507u);
                            let _e979 = ((_e934 ^ _e977) ^ _e372);
                            let _e983 = ((_e979 ^ (_e979 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e987 = ((_e983 ^ (_e983 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e996 = ((_e956 ^ _e977) ^ _e372);
                            let _e1000 = ((_e996 ^ (_e996 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1004 = ((_e1000 ^ (_e1000 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1016 = (_e372 ^ 30017u);
                            let _e1017 = floor((_e439 * 1.39f));
                            let _e1018 = floor((_e443 * 1.31f));
                            let _e1019 = i32(_e1017);
                            let _e1020 = i32(_e1018);
                            let _e1022 = fma(_e439, 1.39f, -(_e1017));
                            let _e1024 = fma(_e443, 1.31f, -(_e1018));
                            let _e1027 = ((_e1022 * _e1022) * fma(-2f, _e1022, 3f));
                            let _e1032 = (bitcast<u32>(_e1019) * 2654435769u);
                            let _e1034 = (bitcast<u32>(_e1020) * 2246822507u);
                            let _e1036 = ((_e1032 ^ _e1034) ^ _e1016);
                            let _e1040 = ((_e1036 ^ (_e1036 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1044 = ((_e1040 ^ (_e1040 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1054 = (bitcast<u32>((_e1019 + 1i)) * 2654435769u);
                            let _e1056 = ((_e1054 ^ _e1034) ^ _e1016);
                            let _e1060 = ((_e1056 ^ (_e1056 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1064 = ((_e1060 ^ (_e1060 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1075 = (bitcast<u32>((_e1020 + 1i)) * 2246822507u);
                            let _e1077 = ((_e1032 ^ _e1075) ^ _e1016);
                            let _e1081 = ((_e1077 ^ (_e1077 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1085 = ((_e1081 ^ (_e1081 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1094 = ((_e1054 ^ _e1075) ^ _e1016);
                            let _e1098 = ((_e1094 ^ (_e1094 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1102 = ((_e1098 ^ (_e1098 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1116 = clamp(((_e400 - 0.5f) * 2.2727273f), 0f, 1f);
                            let _e1120 = fma(-((_e1116 * _e1116)), fma(-2f, _e1116, 3f), 1f);
                            phi_1068_ = (0.042f * _e1120);
                            if !(_e385) {
                                phi_1068_ = (_e1120 * 0.0231f);
                            }
                            let _e1125 = phi_1068_;
                            phi_1072_ = false;
                            if _e385 {
                                phi_1072_ = (_e388 == 4u);
                            }
                            let _e1128 = phi_1072_;
                            phi_1076_ = _e1125;
                            if _e1128 {
                                phi_1076_ = (_e1125 * 0.4f);
                            }
                            let _e1131 = phi_1076_;
                            phi_1085_ = false;
                            if _e385 {
                                phi_1084_ = true;
                                if !((_e388 == 7u)) {
                                    phi_1084_ = (_e388 == 8u);
                                }
                                let _e1136 = phi_1084_;
                                phi_1085_ = _e1136;
                            }
                            let _e1138 = phi_1085_;
                            phi_1089_ = _e1131;
                            if _e1138 {
                                phi_1089_ = (_e1131 * 0.35f);
                            }
                            let _e1141 = phi_1089_;
                            let _e1144 = clamp(((_e400 - 0.7f) * 3.846154f), 0f, 1f);
                            let _e1148 = fma(-0.52f, ((_e1144 * _e1144) * fma(-2f, _e1144, 3f)), 0.96f);
                            let _e1159 = fma(fma(-((_e906 * _e906)), fma(-2f, _e906, 3f), 1f), ((_e913 * _e913) * fma(-2f, _e913, 3f)), -0.13f);
                            let _e1165 = mix(_e435, mix(vec3<f32>(0.973f, 0.957f, 0.925f), max(vec3<f32>(0f, 0f, 0f), ((_e435 - (vec3<f32>(0.973f, 0.957f, 0.925f) * (1f - _e1148))) / vec3(_e1148))), vec3(clamp(fma(_e1159, 0.045f, fma(_e670, 0.025f, fma(((fma(0.7f, mix(mix((f32(((_e946 ^ (_e946 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e966 ^ (_e966 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e929), mix((f32(((_e987 ^ (_e987 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1004 ^ (_e1004 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e929), ((_e926 * _e926) * fma(-2f, _e926, 3f))), (0.3f * mix(mix((f32(((_e1044 ^ (_e1044 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1064 ^ (_e1064 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1027), mix((f32(((_e1085 ^ (_e1085 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1102 ^ (_e1102 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1027), ((_e1024 * _e1024) * fma(-2f, _e1024, 3f))))) - 0.5f) * 0.13f), ((_e381 * _e381) * fma(-2f, _e381, 3f)), _e1148))), 0f, 1f))), vec3(_e376));
                            if _e407 {
                                phi_1120_ = vec3<f32>(0.3f, 0.38f, 0.56f);
                            } else {
                                phi_1120_ = (_e1165 * 0.57f);
                            }
                            let _e1170 = phi_1120_;
                            phi_1125_ = min(vec3<f32>(0.973f, 0.957f, 0.925f), (_e1165 + ((_e1170 - _e1165) * ((_e1159 * _e1141) * _e376))));
                            break;
                        }
                    }
                    let _e1176 = phi_1125_;
                    phi_1127_ = (_e1176 * _e248);
                }
                let _e1179 = phi_1127_;
                phi_1924_ = _e1179;
                if (_e266 > 0f) {
                    switch bitcast<i32>(0u) {
                        default: {
                            let _e1184 = Uniforms.draw[1i];
                            let _e1188 = Uniforms.paper[0i];
                            let _e1190 = max(0f, (_e211.x * _e1188));
                            let _e1196 = clamp(((_e1190 * fma(2.51f, _e1190, 0.03f)) / fma(_e1190, fma(2.43f, _e1190, 0.59f), 0.14f)), 0f, 1f);
                            if (_e1196 <= 0.0031308f) {
                                phi_1153_ = (12.92f * _e1196);
                            } else {
                                phi_1153_ = fma(1.055f, pow(_e1196, 0.41666666f), -0.055f);
                            }
                            let _e1202 = phi_1153_;
                            let _e1205 = max(0f, (_e211.y * _e1188));
                            let _e1211 = clamp(((_e1205 * fma(2.51f, _e1205, 0.03f)) / fma(_e1205, fma(2.43f, _e1205, 0.59f), 0.14f)), 0f, 1f);
                            if (_e1211 <= 0.0031308f) {
                                phi_1170_ = (12.92f * _e1211);
                            } else {
                                phi_1170_ = fma(1.055f, pow(_e1211, 0.41666666f), -0.055f);
                            }
                            let _e1217 = phi_1170_;
                            let _e1220 = max(0f, (_e211.z * _e1188));
                            let _e1226 = clamp(((_e1220 * fma(2.51f, _e1220, 0.03f)) / fma(_e1220, fma(2.43f, _e1220, 0.59f), 0.14f)), 0f, 1f);
                            if (_e1226 <= 0.0031308f) {
                                phi_1187_ = (12.92f * _e1226);
                            } else {
                                phi_1187_ = fma(1.055f, pow(_e1226, 0.41666666f), -0.055f);
                            }
                            let _e1232 = phi_1187_;
                            let _e1233 = vec3<f32>(_e1202, _e1217, _e1232);
                            let _e1236 = Uniforms.draw[3i];
                            if ((_e1236 & 1u) != 0u) {
                                phi_1921_ = _e1233;
                                break;
                            }
                            let _e1241 = Uniforms.seeds[0i];
                            let _e1244 = Uniforms.paper[1i];
                            let _e1245 = clamp(_e1244, 0f, 1.5f);
                            let _e1246 = f32(_e1184);
                            let _e1247 = (720f / _e1246);
                            let _e1250 = clamp((fma(_e1246, 0.0013888889f, -0.15f) * 1.3333334f), 0f, 1f);
                            let _e1255 = (_e261.w >= 0f);
                            if _e1255 {
                                phi_1214_ = u32(_e261.w);
                            } else {
                                phi_1214_ = 0u;
                            }
                            let _e1258 = phi_1214_;
                            let _e1264 = mix(vec3<f32>(0.072f, 0.089f, 0.128f), vec3<f32>(0.973f, 0.957f, 0.925f), mix(vec3(fma(0.0722f, _e1232, fma(0.2126f, _e1202, (0.7152f * _e1217)))), _e1233, vec3<f32>(0.93f, 0.93f, 0.93f)));
                            let _e1270 = fma(0.0722f, _e1264.z, fma(0.2126f, _e1264.x, (0.7152f * _e1264.y)));
                            phi_1235_ = false;
                            if _e1255 {
                                phi_1234_ = true;
                                if !((_e1258 == 0u)) {
                                    phi_1234_ = (_e1258 == 16u);
                                }
                                let _e1275 = phi_1234_;
                                phi_1235_ = _e1275;
                            }
                            let _e1277 = phi_1235_;
                            phi_1258_ = _e1264;
                            if _e1277 {
                                let _e1281 = clamp((((_e1264.z - _e1264.x) - 0.005f) * 15.384616f), 0f, 1f);
                                let _e1284 = ((_e1281 * _e1281) * fma(-2f, _e1281, 3f));
                                let _e1287 = clamp(((_e1270 - 0.58f) * 3.3333333f), 0f, 1f);
                                let _e1291 = fma(-((_e1287 * _e1287)), fma(-2f, _e1287, 3f), 1f);
                                let _e1297 = vec3<f32>(fma((0.016f * _e1284), _e1291, _e1264.x), _e1264.y, _e1264.z);
                                phi_1258_ = vec3<f32>(_e1297.x, fma((_e1284 * -0.006f), _e1291, _e1264.y), _e1297.z);
                            }
                            let _e1305 = phi_1258_;
                            let _e1309 = ((f32(_e135.x) + 0.5f) * _e1247);
                            let _e1313 = ((f32(_e135.y) + 0.5f) * _e1247);
                            if _e1255 {
                                let _e1414 = Uniforms.eye;
                                let _e1418 = (((_e213 / _e219) * 2f) - vec2<f32>(1f, 1f));
                                let _e1420 = Uniforms.forward;
                                let _e1423 = Uniforms.right;
                                let _e1429 = Uniforms.up;
                                let _e1436 = (_e1414.xyz + (normalize(((_e1420.xyz + (_e1423.xyz * _e1418.x)) - (_e1429.xyz * _e1418.y))) * _e265));
                                let _e1440 = fma(_e1436.x, 2.3f, (_e1436.y * 0.6f));
                                let _e1443 = fma(_e1436.z, 2.1f, (_e1436.y * 1.3f));
                                let _e1444 = (_e1241 ^ 91u);
                                let _e1445 = floor(_e1440);
                                let _e1446 = floor(_e1443);
                                let _e1447 = i32(_e1445);
                                let _e1448 = i32(_e1446);
                                let _e1449 = (_e1440 - _e1445);
                                let _e1450 = (_e1443 - _e1446);
                                let _e1453 = ((_e1449 * _e1449) * fma(-2f, _e1449, 3f));
                                let _e1458 = (bitcast<u32>(_e1447) * 2654435769u);
                                let _e1460 = (bitcast<u32>(_e1448) * 2246822507u);
                                let _e1462 = ((_e1458 ^ _e1460) ^ _e1444);
                                let _e1466 = ((_e1462 ^ (_e1462 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e1470 = ((_e1466 ^ (_e1466 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e1480 = (bitcast<u32>((_e1447 + 1i)) * 2654435769u);
                                let _e1482 = ((_e1480 ^ _e1460) ^ _e1444);
                                let _e1486 = ((_e1482 ^ (_e1482 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e1490 = ((_e1486 ^ (_e1486 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e1501 = (bitcast<u32>((_e1448 + 1i)) * 2246822507u);
                                let _e1503 = ((_e1458 ^ _e1501) ^ _e1444);
                                let _e1507 = ((_e1503 ^ (_e1503 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e1511 = ((_e1507 ^ (_e1507 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e1520 = ((_e1480 ^ _e1501) ^ _e1444);
                                let _e1524 = ((_e1520 ^ (_e1520 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e1528 = ((_e1524 ^ (_e1524 >> bitcast<u32>(15u))) * 2221713035u);
                                phi_1463_ = (mix(mix((f32(((_e1470 ^ (_e1470 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1490 ^ (_e1490 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1453), mix((f32(((_e1511 ^ (_e1511 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1528 ^ (_e1528 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1453), ((_e1450 * _e1450) * fma(-2f, _e1450, 3f))) - 0.5f);
                            } else {
                                let _e1316 = (_e1241 ^ 91u);
                                let _e1317 = floor((_e1309 * 0.009f));
                                let _e1318 = floor((_e1313 * 0.012f));
                                let _e1319 = i32(_e1317);
                                let _e1320 = i32(_e1318);
                                let _e1322 = fma(_e1309, 0.009f, -(_e1317));
                                let _e1324 = fma(_e1313, 0.012f, -(_e1318));
                                let _e1327 = ((_e1322 * _e1322) * fma(-2f, _e1322, 3f));
                                let _e1332 = (bitcast<u32>(_e1319) * 2654435769u);
                                let _e1334 = (bitcast<u32>(_e1320) * 2246822507u);
                                let _e1336 = ((_e1332 ^ _e1334) ^ _e1316);
                                let _e1340 = ((_e1336 ^ (_e1336 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e1344 = ((_e1340 ^ (_e1340 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e1354 = (bitcast<u32>((_e1319 + 1i)) * 2654435769u);
                                let _e1356 = ((_e1354 ^ _e1334) ^ _e1316);
                                let _e1360 = ((_e1356 ^ (_e1356 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e1364 = ((_e1360 ^ (_e1360 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e1375 = (bitcast<u32>((_e1320 + 1i)) * 2246822507u);
                                let _e1377 = ((_e1332 ^ _e1375) ^ _e1316);
                                let _e1381 = ((_e1377 ^ (_e1377 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e1385 = ((_e1381 ^ (_e1381 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e1394 = ((_e1354 ^ _e1375) ^ _e1316);
                                let _e1398 = ((_e1394 ^ (_e1394 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e1402 = ((_e1398 ^ (_e1398 >> bitcast<u32>(15u))) * 2221713035u);
                                phi_1463_ = (mix(mix((f32(((_e1344 ^ (_e1344 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1364 ^ (_e1364 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1327), mix((f32(((_e1385 ^ (_e1385 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1402 ^ (_e1402 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1327), ((_e1324 * _e1324) * fma(-2f, _e1324, 3f))) - 0.5f);
                            }
                            let _e1540 = phi_1463_;
                            phi_1493_ = -0.2f;
                            if _e1255 {
                                phi_1471_ = true;
                                if !((_e1258 == 1u)) {
                                    phi_1471_ = (_e1258 == 6u);
                                }
                                let _e1545 = phi_1471_;
                                if _e1545 {
                                    phi_1492_ = 1.42f;
                                } else {
                                    if (_e1258 == 3u) {
                                        phi_1491_ = 0.65f;
                                    } else {
                                        if _e1277 {
                                            if (_e261.y > 0.8f) {
                                                phi_1489_ = -0.12f;
                                            } else {
                                                phi_1489_ = fma(0.45f, _e261.x, 0.14f);
                                            }
                                            let _e1552 = phi_1489_;
                                            phi_1490_ = _e1552;
                                        } else {
                                            phi_1490_ = 0.3f;
                                        }
                                        let _e1554 = phi_1490_;
                                        phi_1491_ = _e1554;
                                    }
                                    let _e1556 = phi_1491_;
                                    phi_1492_ = _e1556;
                                }
                                let _e1558 = phi_1492_;
                                phi_1493_ = _e1558;
                            }
                            let _e1560 = phi_1493_;
                            let _e1561 = cos(_e1560);
                            let _e1562 = sin(_e1560);
                            let _e1570 = Uniforms.paper[2i];
                            let _e1571 = fma(_e1570, 0.35f, fma(_e1309, _e1561, (_e1313 * _e1562)));
                            let _e1572 = fma(_e1570, 0.3f, fma(-(_e1309), _e1562, (_e1313 * _e1561)));
                            let _e1573 = (_e1241 ^ 4767u);
                            let _e1575 = floor((_e1572 * 0.1754386f));
                            let _e1577 = floor((_e1571 * 0.025f));
                            let _e1578 = floor(_e1575);
                            let _e1579 = i32(_e1577);
                            let _e1580 = i32(_e1578);
                            let _e1582 = fma(_e1571, 0.025f, -(_e1577));
                            let _e1583 = (_e1575 - _e1578);
                            let _e1586 = ((_e1582 * _e1582) * fma(-2f, _e1582, 3f));
                            let _e1591 = (bitcast<u32>(_e1579) * 2654435769u);
                            let _e1593 = (bitcast<u32>(_e1580) * 2246822507u);
                            let _e1595 = ((_e1591 ^ _e1593) ^ _e1573);
                            let _e1599 = ((_e1595 ^ (_e1595 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1603 = ((_e1599 ^ (_e1599 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1613 = (bitcast<u32>((_e1579 + 1i)) * 2654435769u);
                            let _e1615 = ((_e1613 ^ _e1593) ^ _e1573);
                            let _e1619 = ((_e1615 ^ (_e1615 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1623 = ((_e1619 ^ (_e1619 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1634 = (bitcast<u32>((_e1580 + 1i)) * 2246822507u);
                            let _e1636 = ((_e1591 ^ _e1634) ^ _e1573);
                            let _e1640 = ((_e1636 ^ (_e1636 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1644 = ((_e1640 ^ (_e1640 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1653 = ((_e1613 ^ _e1634) ^ _e1573);
                            let _e1657 = ((_e1653 ^ (_e1653 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1661 = ((_e1657 ^ (_e1657 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1678 = (_e1573 ^ 15745u);
                            let _e1679 = floor((_e1571 * 0.075f));
                            let _e1680 = floor((_e1575 * 3.1f));
                            let _e1681 = i32(_e1679);
                            let _e1682 = i32(_e1680);
                            let _e1684 = fma(_e1571, 0.075f, -(_e1679));
                            let _e1686 = fma(_e1575, 3.1f, -(_e1680));
                            let _e1689 = ((_e1684 * _e1684) * fma(-2f, _e1684, 3f));
                            let _e1694 = (bitcast<u32>(_e1681) * 2654435769u);
                            let _e1696 = (bitcast<u32>(_e1682) * 2246822507u);
                            let _e1698 = ((_e1694 ^ _e1696) ^ _e1678);
                            let _e1702 = ((_e1698 ^ (_e1698 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1706 = ((_e1702 ^ (_e1702 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1716 = (bitcast<u32>((_e1681 + 1i)) * 2654435769u);
                            let _e1718 = ((_e1716 ^ _e1696) ^ _e1678);
                            let _e1722 = ((_e1718 ^ (_e1718 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1726 = ((_e1722 ^ (_e1722 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1737 = (bitcast<u32>((_e1682 + 1i)) * 2246822507u);
                            let _e1739 = ((_e1694 ^ _e1737) ^ _e1678);
                            let _e1743 = ((_e1739 ^ (_e1739 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1747 = ((_e1743 ^ (_e1743 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1756 = ((_e1716 ^ _e1737) ^ _e1678);
                            let _e1760 = ((_e1756 ^ (_e1756 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1764 = ((_e1760 ^ (_e1760 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1776 = clamp(((abs(fma(-1.7f, (mix(mix((f32(((_e1603 ^ (_e1603 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1623 ^ (_e1623 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1586), mix((f32(((_e1644 ^ (_e1644 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1661 ^ (_e1661 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1586), ((_e1583 * _e1583) * fma(-2f, _e1583, 3f))) - 0.5f), fma((-0.5f - _e1575), 5.7f, _e1572))) - 0.2f) * 0.86956525f), 0f, 1f);
                            let _e1783 = clamp(((mix(mix((f32(((_e1706 ^ (_e1706 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1726 ^ (_e1726 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1689), mix((f32(((_e1747 ^ (_e1747 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1764 ^ (_e1764 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1689), ((_e1686 * _e1686) * fma(-2f, _e1686, 3f))) - 0.28f) * 2.9411764f), 0f, 1f);
                            let _e1789 = floor((_e1309 * 0.71f));
                            let _e1790 = floor((_e1313 * 0.71f));
                            let _e1791 = i32(_e1789);
                            let _e1792 = i32(_e1790);
                            let _e1794 = fma(_e1309, 0.71f, -(_e1789));
                            let _e1796 = fma(_e1313, 0.71f, -(_e1790));
                            let _e1799 = ((_e1794 * _e1794) * fma(-2f, _e1794, 3f));
                            let _e1804 = (bitcast<u32>(_e1791) * 2654435769u);
                            let _e1806 = (bitcast<u32>(_e1792) * 2246822507u);
                            let _e1808 = ((_e1804 ^ _e1806) ^ _e1241);
                            let _e1812 = ((_e1808 ^ (_e1808 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1816 = ((_e1812 ^ (_e1812 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1826 = (bitcast<u32>((_e1791 + 1i)) * 2654435769u);
                            let _e1828 = ((_e1826 ^ _e1806) ^ _e1241);
                            let _e1832 = ((_e1828 ^ (_e1828 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1836 = ((_e1832 ^ (_e1832 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1847 = (bitcast<u32>((_e1792 + 1i)) * 2246822507u);
                            let _e1849 = ((_e1804 ^ _e1847) ^ _e1241);
                            let _e1853 = ((_e1849 ^ (_e1849 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1857 = ((_e1853 ^ (_e1853 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1866 = ((_e1826 ^ _e1847) ^ _e1241);
                            let _e1870 = ((_e1866 ^ (_e1866 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1874 = ((_e1870 ^ (_e1870 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1886 = (_e1241 ^ 30017u);
                            let _e1887 = floor((_e1309 * 1.39f));
                            let _e1888 = floor((_e1313 * 1.31f));
                            let _e1889 = i32(_e1887);
                            let _e1890 = i32(_e1888);
                            let _e1892 = fma(_e1309, 1.39f, -(_e1887));
                            let _e1894 = fma(_e1313, 1.31f, -(_e1888));
                            let _e1897 = ((_e1892 * _e1892) * fma(-2f, _e1892, 3f));
                            let _e1902 = (bitcast<u32>(_e1889) * 2654435769u);
                            let _e1904 = (bitcast<u32>(_e1890) * 2246822507u);
                            let _e1906 = ((_e1902 ^ _e1904) ^ _e1886);
                            let _e1910 = ((_e1906 ^ (_e1906 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1914 = ((_e1910 ^ (_e1910 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1924 = (bitcast<u32>((_e1889 + 1i)) * 2654435769u);
                            let _e1926 = ((_e1924 ^ _e1904) ^ _e1886);
                            let _e1930 = ((_e1926 ^ (_e1926 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1934 = ((_e1930 ^ (_e1930 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1945 = (bitcast<u32>((_e1890 + 1i)) * 2246822507u);
                            let _e1947 = ((_e1902 ^ _e1945) ^ _e1886);
                            let _e1951 = ((_e1947 ^ (_e1947 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1955 = ((_e1951 ^ (_e1951 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1964 = ((_e1924 ^ _e1945) ^ _e1886);
                            let _e1968 = ((_e1964 ^ (_e1964 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e1972 = ((_e1968 ^ (_e1968 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e1986 = clamp(((_e1270 - 0.5f) * 2.2727273f), 0f, 1f);
                            let _e1990 = fma(-((_e1986 * _e1986)), fma(-2f, _e1986, 3f), 1f);
                            phi_1864_ = (0.042f * _e1990);
                            if !(_e1255) {
                                phi_1864_ = (_e1990 * 0.0231f);
                            }
                            let _e1995 = phi_1864_;
                            phi_1868_ = false;
                            if _e1255 {
                                phi_1868_ = (_e1258 == 4u);
                            }
                            let _e1998 = phi_1868_;
                            phi_1872_ = _e1995;
                            if _e1998 {
                                phi_1872_ = (_e1995 * 0.4f);
                            }
                            let _e2001 = phi_1872_;
                            phi_1881_ = false;
                            if _e1255 {
                                phi_1880_ = true;
                                if !((_e1258 == 7u)) {
                                    phi_1880_ = (_e1258 == 8u);
                                }
                                let _e2006 = phi_1880_;
                                phi_1881_ = _e2006;
                            }
                            let _e2008 = phi_1881_;
                            phi_1885_ = _e2001;
                            if _e2008 {
                                phi_1885_ = (_e2001 * 0.35f);
                            }
                            let _e2011 = phi_1885_;
                            let _e2014 = clamp(((_e1270 - 0.7f) * 3.846154f), 0f, 1f);
                            let _e2018 = fma(-0.52f, ((_e2014 * _e2014) * fma(-2f, _e2014, 3f)), 0.96f);
                            let _e2029 = fma(fma(-((_e1776 * _e1776)), fma(-2f, _e1776, 3f), 1f), ((_e1783 * _e1783) * fma(-2f, _e1783, 3f)), -0.13f);
                            let _e2035 = mix(_e1305, mix(vec3<f32>(0.973f, 0.957f, 0.925f), max(vec3<f32>(0f, 0f, 0f), ((_e1305 - (vec3<f32>(0.973f, 0.957f, 0.925f) * (1f - _e2018))) / vec3(_e2018))), vec3(clamp(fma(_e2029, 0.045f, fma(_e1540, 0.025f, fma(((fma(0.7f, mix(mix((f32(((_e1816 ^ (_e1816 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1836 ^ (_e1836 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1799), mix((f32(((_e1857 ^ (_e1857 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1874 ^ (_e1874 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1799), ((_e1796 * _e1796) * fma(-2f, _e1796, 3f))), (0.3f * mix(mix((f32(((_e1914 ^ (_e1914 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1934 ^ (_e1934 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1897), mix((f32(((_e1955 ^ (_e1955 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e1972 ^ (_e1972 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e1897), ((_e1894 * _e1894) * fma(-2f, _e1894, 3f))))) - 0.5f) * 0.13f), ((_e1250 * _e1250) * fma(-2f, _e1250, 3f)), _e2018))), 0f, 1f))), vec3(_e1245));
                            if _e1277 {
                                phi_1916_ = vec3<f32>(0.3f, 0.38f, 0.56f);
                            } else {
                                phi_1916_ = (_e2035 * 0.57f);
                            }
                            let _e2040 = phi_1916_;
                            phi_1921_ = min(vec3<f32>(0.973f, 0.957f, 0.925f), (_e2035 + ((_e2040 - _e2035) * ((_e2029 * _e2011) * _e1245))));
                            break;
                        }
                    }
                    let _e2046 = phi_1921_;
                    phi_1924_ = (_e1179 + (_e2046 * _e266));
                }
                let _e2050 = phi_1924_;
                phi_2721_ = _e2050;
                if (_e286 > 0f) {
                    switch bitcast<i32>(0u) {
                        default: {
                            let _e2055 = Uniforms.draw[1i];
                            let _e2059 = Uniforms.paper[0i];
                            let _e2061 = max(0f, (_e211.x * _e2059));
                            let _e2067 = clamp(((_e2061 * fma(2.51f, _e2061, 0.03f)) / fma(_e2061, fma(2.43f, _e2061, 0.59f), 0.14f)), 0f, 1f);
                            if (_e2067 <= 0.0031308f) {
                                phi_1950_ = (12.92f * _e2067);
                            } else {
                                phi_1950_ = fma(1.055f, pow(_e2067, 0.41666666f), -0.055f);
                            }
                            let _e2073 = phi_1950_;
                            let _e2076 = max(0f, (_e211.y * _e2059));
                            let _e2082 = clamp(((_e2076 * fma(2.51f, _e2076, 0.03f)) / fma(_e2076, fma(2.43f, _e2076, 0.59f), 0.14f)), 0f, 1f);
                            if (_e2082 <= 0.0031308f) {
                                phi_1967_ = (12.92f * _e2082);
                            } else {
                                phi_1967_ = fma(1.055f, pow(_e2082, 0.41666666f), -0.055f);
                            }
                            let _e2088 = phi_1967_;
                            let _e2091 = max(0f, (_e211.z * _e2059));
                            let _e2097 = clamp(((_e2091 * fma(2.51f, _e2091, 0.03f)) / fma(_e2091, fma(2.43f, _e2091, 0.59f), 0.14f)), 0f, 1f);
                            if (_e2097 <= 0.0031308f) {
                                phi_1984_ = (12.92f * _e2097);
                            } else {
                                phi_1984_ = fma(1.055f, pow(_e2097, 0.41666666f), -0.055f);
                            }
                            let _e2103 = phi_1984_;
                            let _e2104 = vec3<f32>(_e2073, _e2088, _e2103);
                            let _e2107 = Uniforms.draw[3i];
                            if ((_e2107 & 1u) != 0u) {
                                phi_2718_ = _e2104;
                                break;
                            }
                            let _e2112 = Uniforms.seeds[0i];
                            let _e2115 = Uniforms.paper[1i];
                            let _e2116 = clamp(_e2115, 0f, 1.5f);
                            let _e2117 = f32(_e2055);
                            let _e2118 = (720f / _e2117);
                            let _e2121 = clamp((fma(_e2117, 0.0013888889f, -0.15f) * 1.3333334f), 0f, 1f);
                            let _e2126 = (_e281.w >= 0f);
                            if _e2126 {
                                phi_2011_ = u32(_e281.w);
                            } else {
                                phi_2011_ = 0u;
                            }
                            let _e2129 = phi_2011_;
                            let _e2135 = mix(vec3<f32>(0.072f, 0.089f, 0.128f), vec3<f32>(0.973f, 0.957f, 0.925f), mix(vec3(fma(0.0722f, _e2103, fma(0.2126f, _e2073, (0.7152f * _e2088)))), _e2104, vec3<f32>(0.93f, 0.93f, 0.93f)));
                            let _e2141 = fma(0.0722f, _e2135.z, fma(0.2126f, _e2135.x, (0.7152f * _e2135.y)));
                            phi_2032_ = false;
                            if _e2126 {
                                phi_2031_ = true;
                                if !((_e2129 == 0u)) {
                                    phi_2031_ = (_e2129 == 16u);
                                }
                                let _e2146 = phi_2031_;
                                phi_2032_ = _e2146;
                            }
                            let _e2148 = phi_2032_;
                            phi_2055_ = _e2135;
                            if _e2148 {
                                let _e2152 = clamp((((_e2135.z - _e2135.x) - 0.005f) * 15.384616f), 0f, 1f);
                                let _e2155 = ((_e2152 * _e2152) * fma(-2f, _e2152, 3f));
                                let _e2158 = clamp(((_e2141 - 0.58f) * 3.3333333f), 0f, 1f);
                                let _e2162 = fma(-((_e2158 * _e2158)), fma(-2f, _e2158, 3f), 1f);
                                let _e2168 = vec3<f32>(fma((0.016f * _e2155), _e2162, _e2135.x), _e2135.y, _e2135.z);
                                phi_2055_ = vec3<f32>(_e2168.x, fma((_e2155 * -0.006f), _e2162, _e2135.y), _e2168.z);
                            }
                            let _e2176 = phi_2055_;
                            let _e2180 = ((f32(_e135.x) + 0.5f) * _e2118);
                            let _e2184 = ((f32(_e135.y) + 0.5f) * _e2118);
                            if _e2126 {
                                let _e2285 = Uniforms.eye;
                                let _e2289 = (((_e213 / _e219) * 2f) - vec2<f32>(1f, 1f));
                                let _e2291 = Uniforms.forward;
                                let _e2294 = Uniforms.right;
                                let _e2300 = Uniforms.up;
                                let _e2307 = (_e2285.xyz + (normalize(((_e2291.xyz + (_e2294.xyz * _e2289.x)) - (_e2300.xyz * _e2289.y))) * _e285));
                                let _e2311 = fma(_e2307.x, 2.3f, (_e2307.y * 0.6f));
                                let _e2314 = fma(_e2307.z, 2.1f, (_e2307.y * 1.3f));
                                let _e2315 = (_e2112 ^ 91u);
                                let _e2316 = floor(_e2311);
                                let _e2317 = floor(_e2314);
                                let _e2318 = i32(_e2316);
                                let _e2319 = i32(_e2317);
                                let _e2320 = (_e2311 - _e2316);
                                let _e2321 = (_e2314 - _e2317);
                                let _e2324 = ((_e2320 * _e2320) * fma(-2f, _e2320, 3f));
                                let _e2329 = (bitcast<u32>(_e2318) * 2654435769u);
                                let _e2331 = (bitcast<u32>(_e2319) * 2246822507u);
                                let _e2333 = ((_e2329 ^ _e2331) ^ _e2315);
                                let _e2337 = ((_e2333 ^ (_e2333 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e2341 = ((_e2337 ^ (_e2337 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e2351 = (bitcast<u32>((_e2318 + 1i)) * 2654435769u);
                                let _e2353 = ((_e2351 ^ _e2331) ^ _e2315);
                                let _e2357 = ((_e2353 ^ (_e2353 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e2361 = ((_e2357 ^ (_e2357 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e2372 = (bitcast<u32>((_e2319 + 1i)) * 2246822507u);
                                let _e2374 = ((_e2329 ^ _e2372) ^ _e2315);
                                let _e2378 = ((_e2374 ^ (_e2374 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e2382 = ((_e2378 ^ (_e2378 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e2391 = ((_e2351 ^ _e2372) ^ _e2315);
                                let _e2395 = ((_e2391 ^ (_e2391 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e2399 = ((_e2395 ^ (_e2395 >> bitcast<u32>(15u))) * 2221713035u);
                                phi_2260_ = (mix(mix((f32(((_e2341 ^ (_e2341 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2361 ^ (_e2361 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2324), mix((f32(((_e2382 ^ (_e2382 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2399 ^ (_e2399 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2324), ((_e2321 * _e2321) * fma(-2f, _e2321, 3f))) - 0.5f);
                            } else {
                                let _e2187 = (_e2112 ^ 91u);
                                let _e2188 = floor((_e2180 * 0.009f));
                                let _e2189 = floor((_e2184 * 0.012f));
                                let _e2190 = i32(_e2188);
                                let _e2191 = i32(_e2189);
                                let _e2193 = fma(_e2180, 0.009f, -(_e2188));
                                let _e2195 = fma(_e2184, 0.012f, -(_e2189));
                                let _e2198 = ((_e2193 * _e2193) * fma(-2f, _e2193, 3f));
                                let _e2203 = (bitcast<u32>(_e2190) * 2654435769u);
                                let _e2205 = (bitcast<u32>(_e2191) * 2246822507u);
                                let _e2207 = ((_e2203 ^ _e2205) ^ _e2187);
                                let _e2211 = ((_e2207 ^ (_e2207 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e2215 = ((_e2211 ^ (_e2211 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e2225 = (bitcast<u32>((_e2190 + 1i)) * 2654435769u);
                                let _e2227 = ((_e2225 ^ _e2205) ^ _e2187);
                                let _e2231 = ((_e2227 ^ (_e2227 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e2235 = ((_e2231 ^ (_e2231 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e2246 = (bitcast<u32>((_e2191 + 1i)) * 2246822507u);
                                let _e2248 = ((_e2203 ^ _e2246) ^ _e2187);
                                let _e2252 = ((_e2248 ^ (_e2248 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e2256 = ((_e2252 ^ (_e2252 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e2265 = ((_e2225 ^ _e2246) ^ _e2187);
                                let _e2269 = ((_e2265 ^ (_e2265 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e2273 = ((_e2269 ^ (_e2269 >> bitcast<u32>(15u))) * 2221713035u);
                                phi_2260_ = (mix(mix((f32(((_e2215 ^ (_e2215 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2235 ^ (_e2235 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2198), mix((f32(((_e2256 ^ (_e2256 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2273 ^ (_e2273 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2198), ((_e2195 * _e2195) * fma(-2f, _e2195, 3f))) - 0.5f);
                            }
                            let _e2411 = phi_2260_;
                            phi_2290_ = -0.2f;
                            if _e2126 {
                                phi_2268_ = true;
                                if !((_e2129 == 1u)) {
                                    phi_2268_ = (_e2129 == 6u);
                                }
                                let _e2416 = phi_2268_;
                                if _e2416 {
                                    phi_2289_ = 1.42f;
                                } else {
                                    if (_e2129 == 3u) {
                                        phi_2288_ = 0.65f;
                                    } else {
                                        if _e2148 {
                                            if (_e281.y > 0.8f) {
                                                phi_2286_ = -0.12f;
                                            } else {
                                                phi_2286_ = fma(0.45f, _e281.x, 0.14f);
                                            }
                                            let _e2423 = phi_2286_;
                                            phi_2287_ = _e2423;
                                        } else {
                                            phi_2287_ = 0.3f;
                                        }
                                        let _e2425 = phi_2287_;
                                        phi_2288_ = _e2425;
                                    }
                                    let _e2427 = phi_2288_;
                                    phi_2289_ = _e2427;
                                }
                                let _e2429 = phi_2289_;
                                phi_2290_ = _e2429;
                            }
                            let _e2431 = phi_2290_;
                            let _e2432 = cos(_e2431);
                            let _e2433 = sin(_e2431);
                            let _e2441 = Uniforms.paper[2i];
                            let _e2442 = fma(_e2441, 0.35f, fma(_e2180, _e2432, (_e2184 * _e2433)));
                            let _e2443 = fma(_e2441, 0.3f, fma(-(_e2180), _e2433, (_e2184 * _e2432)));
                            let _e2444 = (_e2112 ^ 4767u);
                            let _e2446 = floor((_e2443 * 0.1754386f));
                            let _e2448 = floor((_e2442 * 0.025f));
                            let _e2449 = floor(_e2446);
                            let _e2450 = i32(_e2448);
                            let _e2451 = i32(_e2449);
                            let _e2453 = fma(_e2442, 0.025f, -(_e2448));
                            let _e2454 = (_e2446 - _e2449);
                            let _e2457 = ((_e2453 * _e2453) * fma(-2f, _e2453, 3f));
                            let _e2462 = (bitcast<u32>(_e2450) * 2654435769u);
                            let _e2464 = (bitcast<u32>(_e2451) * 2246822507u);
                            let _e2466 = ((_e2462 ^ _e2464) ^ _e2444);
                            let _e2470 = ((_e2466 ^ (_e2466 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2474 = ((_e2470 ^ (_e2470 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2484 = (bitcast<u32>((_e2450 + 1i)) * 2654435769u);
                            let _e2486 = ((_e2484 ^ _e2464) ^ _e2444);
                            let _e2490 = ((_e2486 ^ (_e2486 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2494 = ((_e2490 ^ (_e2490 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2505 = (bitcast<u32>((_e2451 + 1i)) * 2246822507u);
                            let _e2507 = ((_e2462 ^ _e2505) ^ _e2444);
                            let _e2511 = ((_e2507 ^ (_e2507 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2515 = ((_e2511 ^ (_e2511 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2524 = ((_e2484 ^ _e2505) ^ _e2444);
                            let _e2528 = ((_e2524 ^ (_e2524 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2532 = ((_e2528 ^ (_e2528 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2549 = (_e2444 ^ 15745u);
                            let _e2550 = floor((_e2442 * 0.075f));
                            let _e2551 = floor((_e2446 * 3.1f));
                            let _e2552 = i32(_e2550);
                            let _e2553 = i32(_e2551);
                            let _e2555 = fma(_e2442, 0.075f, -(_e2550));
                            let _e2557 = fma(_e2446, 3.1f, -(_e2551));
                            let _e2560 = ((_e2555 * _e2555) * fma(-2f, _e2555, 3f));
                            let _e2565 = (bitcast<u32>(_e2552) * 2654435769u);
                            let _e2567 = (bitcast<u32>(_e2553) * 2246822507u);
                            let _e2569 = ((_e2565 ^ _e2567) ^ _e2549);
                            let _e2573 = ((_e2569 ^ (_e2569 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2577 = ((_e2573 ^ (_e2573 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2587 = (bitcast<u32>((_e2552 + 1i)) * 2654435769u);
                            let _e2589 = ((_e2587 ^ _e2567) ^ _e2549);
                            let _e2593 = ((_e2589 ^ (_e2589 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2597 = ((_e2593 ^ (_e2593 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2608 = (bitcast<u32>((_e2553 + 1i)) * 2246822507u);
                            let _e2610 = ((_e2565 ^ _e2608) ^ _e2549);
                            let _e2614 = ((_e2610 ^ (_e2610 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2618 = ((_e2614 ^ (_e2614 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2627 = ((_e2587 ^ _e2608) ^ _e2549);
                            let _e2631 = ((_e2627 ^ (_e2627 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2635 = ((_e2631 ^ (_e2631 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2647 = clamp(((abs(fma(-1.7f, (mix(mix((f32(((_e2474 ^ (_e2474 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2494 ^ (_e2494 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2457), mix((f32(((_e2515 ^ (_e2515 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2532 ^ (_e2532 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2457), ((_e2454 * _e2454) * fma(-2f, _e2454, 3f))) - 0.5f), fma((-0.5f - _e2446), 5.7f, _e2443))) - 0.2f) * 0.86956525f), 0f, 1f);
                            let _e2654 = clamp(((mix(mix((f32(((_e2577 ^ (_e2577 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2597 ^ (_e2597 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2560), mix((f32(((_e2618 ^ (_e2618 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2635 ^ (_e2635 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2560), ((_e2557 * _e2557) * fma(-2f, _e2557, 3f))) - 0.28f) * 2.9411764f), 0f, 1f);
                            let _e2660 = floor((_e2180 * 0.71f));
                            let _e2661 = floor((_e2184 * 0.71f));
                            let _e2662 = i32(_e2660);
                            let _e2663 = i32(_e2661);
                            let _e2665 = fma(_e2180, 0.71f, -(_e2660));
                            let _e2667 = fma(_e2184, 0.71f, -(_e2661));
                            let _e2670 = ((_e2665 * _e2665) * fma(-2f, _e2665, 3f));
                            let _e2675 = (bitcast<u32>(_e2662) * 2654435769u);
                            let _e2677 = (bitcast<u32>(_e2663) * 2246822507u);
                            let _e2679 = ((_e2675 ^ _e2677) ^ _e2112);
                            let _e2683 = ((_e2679 ^ (_e2679 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2687 = ((_e2683 ^ (_e2683 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2697 = (bitcast<u32>((_e2662 + 1i)) * 2654435769u);
                            let _e2699 = ((_e2697 ^ _e2677) ^ _e2112);
                            let _e2703 = ((_e2699 ^ (_e2699 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2707 = ((_e2703 ^ (_e2703 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2718 = (bitcast<u32>((_e2663 + 1i)) * 2246822507u);
                            let _e2720 = ((_e2675 ^ _e2718) ^ _e2112);
                            let _e2724 = ((_e2720 ^ (_e2720 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2728 = ((_e2724 ^ (_e2724 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2737 = ((_e2697 ^ _e2718) ^ _e2112);
                            let _e2741 = ((_e2737 ^ (_e2737 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2745 = ((_e2741 ^ (_e2741 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2757 = (_e2112 ^ 30017u);
                            let _e2758 = floor((_e2180 * 1.39f));
                            let _e2759 = floor((_e2184 * 1.31f));
                            let _e2760 = i32(_e2758);
                            let _e2761 = i32(_e2759);
                            let _e2763 = fma(_e2180, 1.39f, -(_e2758));
                            let _e2765 = fma(_e2184, 1.31f, -(_e2759));
                            let _e2768 = ((_e2763 * _e2763) * fma(-2f, _e2763, 3f));
                            let _e2773 = (bitcast<u32>(_e2760) * 2654435769u);
                            let _e2775 = (bitcast<u32>(_e2761) * 2246822507u);
                            let _e2777 = ((_e2773 ^ _e2775) ^ _e2757);
                            let _e2781 = ((_e2777 ^ (_e2777 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2785 = ((_e2781 ^ (_e2781 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2795 = (bitcast<u32>((_e2760 + 1i)) * 2654435769u);
                            let _e2797 = ((_e2795 ^ _e2775) ^ _e2757);
                            let _e2801 = ((_e2797 ^ (_e2797 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2805 = ((_e2801 ^ (_e2801 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2816 = (bitcast<u32>((_e2761 + 1i)) * 2246822507u);
                            let _e2818 = ((_e2773 ^ _e2816) ^ _e2757);
                            let _e2822 = ((_e2818 ^ (_e2818 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2826 = ((_e2822 ^ (_e2822 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2835 = ((_e2795 ^ _e2816) ^ _e2757);
                            let _e2839 = ((_e2835 ^ (_e2835 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e2843 = ((_e2839 ^ (_e2839 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e2857 = clamp(((_e2141 - 0.5f) * 2.2727273f), 0f, 1f);
                            let _e2861 = fma(-((_e2857 * _e2857)), fma(-2f, _e2857, 3f), 1f);
                            phi_2661_ = (0.042f * _e2861);
                            if !(_e2126) {
                                phi_2661_ = (_e2861 * 0.0231f);
                            }
                            let _e2866 = phi_2661_;
                            phi_2665_ = false;
                            if _e2126 {
                                phi_2665_ = (_e2129 == 4u);
                            }
                            let _e2869 = phi_2665_;
                            phi_2669_ = _e2866;
                            if _e2869 {
                                phi_2669_ = (_e2866 * 0.4f);
                            }
                            let _e2872 = phi_2669_;
                            phi_2678_ = false;
                            if _e2126 {
                                phi_2677_ = true;
                                if !((_e2129 == 7u)) {
                                    phi_2677_ = (_e2129 == 8u);
                                }
                                let _e2877 = phi_2677_;
                                phi_2678_ = _e2877;
                            }
                            let _e2879 = phi_2678_;
                            phi_2682_ = _e2872;
                            if _e2879 {
                                phi_2682_ = (_e2872 * 0.35f);
                            }
                            let _e2882 = phi_2682_;
                            let _e2885 = clamp(((_e2141 - 0.7f) * 3.846154f), 0f, 1f);
                            let _e2889 = fma(-0.52f, ((_e2885 * _e2885) * fma(-2f, _e2885, 3f)), 0.96f);
                            let _e2900 = fma(fma(-((_e2647 * _e2647)), fma(-2f, _e2647, 3f), 1f), ((_e2654 * _e2654) * fma(-2f, _e2654, 3f)), -0.13f);
                            let _e2906 = mix(_e2176, mix(vec3<f32>(0.973f, 0.957f, 0.925f), max(vec3<f32>(0f, 0f, 0f), ((_e2176 - (vec3<f32>(0.973f, 0.957f, 0.925f) * (1f - _e2889))) / vec3(_e2889))), vec3(clamp(fma(_e2900, 0.045f, fma(_e2411, 0.025f, fma(((fma(0.7f, mix(mix((f32(((_e2687 ^ (_e2687 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2707 ^ (_e2707 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2670), mix((f32(((_e2728 ^ (_e2728 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2745 ^ (_e2745 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2670), ((_e2667 * _e2667) * fma(-2f, _e2667, 3f))), (0.3f * mix(mix((f32(((_e2785 ^ (_e2785 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2805 ^ (_e2805 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2768), mix((f32(((_e2826 ^ (_e2826 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e2843 ^ (_e2843 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e2768), ((_e2765 * _e2765) * fma(-2f, _e2765, 3f))))) - 0.5f) * 0.13f), ((_e2121 * _e2121) * fma(-2f, _e2121, 3f)), _e2889))), 0f, 1f))), vec3(_e2116));
                            if _e2148 {
                                phi_2713_ = vec3<f32>(0.3f, 0.38f, 0.56f);
                            } else {
                                phi_2713_ = (_e2906 * 0.57f);
                            }
                            let _e2911 = phi_2713_;
                            phi_2718_ = min(vec3<f32>(0.973f, 0.957f, 0.925f), (_e2906 + ((_e2911 - _e2906) * ((_e2900 * _e2882) * _e2116))));
                            break;
                        }
                    }
                    let _e2917 = phi_2718_;
                    phi_2721_ = (_e2050 + (_e2917 * _e286));
                }
                let _e2921 = phi_2721_;
                phi_3518_ = _e2921;
                if (_e306 > 0f) {
                    switch bitcast<i32>(0u) {
                        default: {
                            let _e2926 = Uniforms.draw[1i];
                            let _e2930 = Uniforms.paper[0i];
                            let _e2932 = max(0f, (_e211.x * _e2930));
                            let _e2938 = clamp(((_e2932 * fma(2.51f, _e2932, 0.03f)) / fma(_e2932, fma(2.43f, _e2932, 0.59f), 0.14f)), 0f, 1f);
                            if (_e2938 <= 0.0031308f) {
                                phi_2747_ = (12.92f * _e2938);
                            } else {
                                phi_2747_ = fma(1.055f, pow(_e2938, 0.41666666f), -0.055f);
                            }
                            let _e2944 = phi_2747_;
                            let _e2947 = max(0f, (_e211.y * _e2930));
                            let _e2953 = clamp(((_e2947 * fma(2.51f, _e2947, 0.03f)) / fma(_e2947, fma(2.43f, _e2947, 0.59f), 0.14f)), 0f, 1f);
                            if (_e2953 <= 0.0031308f) {
                                phi_2764_ = (12.92f * _e2953);
                            } else {
                                phi_2764_ = fma(1.055f, pow(_e2953, 0.41666666f), -0.055f);
                            }
                            let _e2959 = phi_2764_;
                            let _e2962 = max(0f, (_e211.z * _e2930));
                            let _e2968 = clamp(((_e2962 * fma(2.51f, _e2962, 0.03f)) / fma(_e2962, fma(2.43f, _e2962, 0.59f), 0.14f)), 0f, 1f);
                            if (_e2968 <= 0.0031308f) {
                                phi_2781_ = (12.92f * _e2968);
                            } else {
                                phi_2781_ = fma(1.055f, pow(_e2968, 0.41666666f), -0.055f);
                            }
                            let _e2974 = phi_2781_;
                            let _e2975 = vec3<f32>(_e2944, _e2959, _e2974);
                            let _e2978 = Uniforms.draw[3i];
                            if ((_e2978 & 1u) != 0u) {
                                phi_3515_ = _e2975;
                                break;
                            }
                            let _e2983 = Uniforms.seeds[0i];
                            let _e2986 = Uniforms.paper[1i];
                            let _e2987 = clamp(_e2986, 0f, 1.5f);
                            let _e2988 = f32(_e2926);
                            let _e2989 = (720f / _e2988);
                            let _e2992 = clamp((fma(_e2988, 0.0013888889f, -0.15f) * 1.3333334f), 0f, 1f);
                            let _e2997 = (_e301.w >= 0f);
                            if _e2997 {
                                phi_2808_ = u32(_e301.w);
                            } else {
                                phi_2808_ = 0u;
                            }
                            let _e3000 = phi_2808_;
                            let _e3006 = mix(vec3<f32>(0.072f, 0.089f, 0.128f), vec3<f32>(0.973f, 0.957f, 0.925f), mix(vec3(fma(0.0722f, _e2974, fma(0.2126f, _e2944, (0.7152f * _e2959)))), _e2975, vec3<f32>(0.93f, 0.93f, 0.93f)));
                            let _e3012 = fma(0.0722f, _e3006.z, fma(0.2126f, _e3006.x, (0.7152f * _e3006.y)));
                            phi_2829_ = false;
                            if _e2997 {
                                phi_2828_ = true;
                                if !((_e3000 == 0u)) {
                                    phi_2828_ = (_e3000 == 16u);
                                }
                                let _e3017 = phi_2828_;
                                phi_2829_ = _e3017;
                            }
                            let _e3019 = phi_2829_;
                            phi_2852_ = _e3006;
                            if _e3019 {
                                let _e3023 = clamp((((_e3006.z - _e3006.x) - 0.005f) * 15.384616f), 0f, 1f);
                                let _e3026 = ((_e3023 * _e3023) * fma(-2f, _e3023, 3f));
                                let _e3029 = clamp(((_e3012 - 0.58f) * 3.3333333f), 0f, 1f);
                                let _e3033 = fma(-((_e3029 * _e3029)), fma(-2f, _e3029, 3f), 1f);
                                let _e3039 = vec3<f32>(fma((0.016f * _e3026), _e3033, _e3006.x), _e3006.y, _e3006.z);
                                phi_2852_ = vec3<f32>(_e3039.x, fma((_e3026 * -0.006f), _e3033, _e3006.y), _e3039.z);
                            }
                            let _e3047 = phi_2852_;
                            let _e3051 = ((f32(_e135.x) + 0.5f) * _e2989);
                            let _e3055 = ((f32(_e135.y) + 0.5f) * _e2989);
                            if _e2997 {
                                let _e3156 = Uniforms.eye;
                                let _e3160 = (((_e213 / _e219) * 2f) - vec2<f32>(1f, 1f));
                                let _e3162 = Uniforms.forward;
                                let _e3165 = Uniforms.right;
                                let _e3171 = Uniforms.up;
                                let _e3178 = (_e3156.xyz + (normalize(((_e3162.xyz + (_e3165.xyz * _e3160.x)) - (_e3171.xyz * _e3160.y))) * _e305));
                                let _e3182 = fma(_e3178.x, 2.3f, (_e3178.y * 0.6f));
                                let _e3185 = fma(_e3178.z, 2.1f, (_e3178.y * 1.3f));
                                let _e3186 = (_e2983 ^ 91u);
                                let _e3187 = floor(_e3182);
                                let _e3188 = floor(_e3185);
                                let _e3189 = i32(_e3187);
                                let _e3190 = i32(_e3188);
                                let _e3191 = (_e3182 - _e3187);
                                let _e3192 = (_e3185 - _e3188);
                                let _e3195 = ((_e3191 * _e3191) * fma(-2f, _e3191, 3f));
                                let _e3200 = (bitcast<u32>(_e3189) * 2654435769u);
                                let _e3202 = (bitcast<u32>(_e3190) * 2246822507u);
                                let _e3204 = ((_e3200 ^ _e3202) ^ _e3186);
                                let _e3208 = ((_e3204 ^ (_e3204 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e3212 = ((_e3208 ^ (_e3208 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e3222 = (bitcast<u32>((_e3189 + 1i)) * 2654435769u);
                                let _e3224 = ((_e3222 ^ _e3202) ^ _e3186);
                                let _e3228 = ((_e3224 ^ (_e3224 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e3232 = ((_e3228 ^ (_e3228 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e3243 = (bitcast<u32>((_e3190 + 1i)) * 2246822507u);
                                let _e3245 = ((_e3200 ^ _e3243) ^ _e3186);
                                let _e3249 = ((_e3245 ^ (_e3245 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e3253 = ((_e3249 ^ (_e3249 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e3262 = ((_e3222 ^ _e3243) ^ _e3186);
                                let _e3266 = ((_e3262 ^ (_e3262 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e3270 = ((_e3266 ^ (_e3266 >> bitcast<u32>(15u))) * 2221713035u);
                                phi_3057_ = (mix(mix((f32(((_e3212 ^ (_e3212 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3232 ^ (_e3232 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3195), mix((f32(((_e3253 ^ (_e3253 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3270 ^ (_e3270 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3195), ((_e3192 * _e3192) * fma(-2f, _e3192, 3f))) - 0.5f);
                            } else {
                                let _e3058 = (_e2983 ^ 91u);
                                let _e3059 = floor((_e3051 * 0.009f));
                                let _e3060 = floor((_e3055 * 0.012f));
                                let _e3061 = i32(_e3059);
                                let _e3062 = i32(_e3060);
                                let _e3064 = fma(_e3051, 0.009f, -(_e3059));
                                let _e3066 = fma(_e3055, 0.012f, -(_e3060));
                                let _e3069 = ((_e3064 * _e3064) * fma(-2f, _e3064, 3f));
                                let _e3074 = (bitcast<u32>(_e3061) * 2654435769u);
                                let _e3076 = (bitcast<u32>(_e3062) * 2246822507u);
                                let _e3078 = ((_e3074 ^ _e3076) ^ _e3058);
                                let _e3082 = ((_e3078 ^ (_e3078 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e3086 = ((_e3082 ^ (_e3082 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e3096 = (bitcast<u32>((_e3061 + 1i)) * 2654435769u);
                                let _e3098 = ((_e3096 ^ _e3076) ^ _e3058);
                                let _e3102 = ((_e3098 ^ (_e3098 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e3106 = ((_e3102 ^ (_e3102 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e3117 = (bitcast<u32>((_e3062 + 1i)) * 2246822507u);
                                let _e3119 = ((_e3074 ^ _e3117) ^ _e3058);
                                let _e3123 = ((_e3119 ^ (_e3119 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e3127 = ((_e3123 ^ (_e3123 >> bitcast<u32>(15u))) * 2221713035u);
                                let _e3136 = ((_e3096 ^ _e3117) ^ _e3058);
                                let _e3140 = ((_e3136 ^ (_e3136 >> bitcast<u32>(16u))) * 2146121005u);
                                let _e3144 = ((_e3140 ^ (_e3140 >> bitcast<u32>(15u))) * 2221713035u);
                                phi_3057_ = (mix(mix((f32(((_e3086 ^ (_e3086 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3106 ^ (_e3106 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3069), mix((f32(((_e3127 ^ (_e3127 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3144 ^ (_e3144 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3069), ((_e3066 * _e3066) * fma(-2f, _e3066, 3f))) - 0.5f);
                            }
                            let _e3282 = phi_3057_;
                            phi_3087_ = -0.2f;
                            if _e2997 {
                                phi_3065_ = true;
                                if !((_e3000 == 1u)) {
                                    phi_3065_ = (_e3000 == 6u);
                                }
                                let _e3287 = phi_3065_;
                                if _e3287 {
                                    phi_3086_ = 1.42f;
                                } else {
                                    if (_e3000 == 3u) {
                                        phi_3085_ = 0.65f;
                                    } else {
                                        if _e3019 {
                                            if (_e301.y > 0.8f) {
                                                phi_3083_ = -0.12f;
                                            } else {
                                                phi_3083_ = fma(0.45f, _e301.x, 0.14f);
                                            }
                                            let _e3294 = phi_3083_;
                                            phi_3084_ = _e3294;
                                        } else {
                                            phi_3084_ = 0.3f;
                                        }
                                        let _e3296 = phi_3084_;
                                        phi_3085_ = _e3296;
                                    }
                                    let _e3298 = phi_3085_;
                                    phi_3086_ = _e3298;
                                }
                                let _e3300 = phi_3086_;
                                phi_3087_ = _e3300;
                            }
                            let _e3302 = phi_3087_;
                            let _e3303 = cos(_e3302);
                            let _e3304 = sin(_e3302);
                            let _e3312 = Uniforms.paper[2i];
                            let _e3313 = fma(_e3312, 0.35f, fma(_e3051, _e3303, (_e3055 * _e3304)));
                            let _e3314 = fma(_e3312, 0.3f, fma(-(_e3051), _e3304, (_e3055 * _e3303)));
                            let _e3315 = (_e2983 ^ 4767u);
                            let _e3317 = floor((_e3314 * 0.1754386f));
                            let _e3319 = floor((_e3313 * 0.025f));
                            let _e3320 = floor(_e3317);
                            let _e3321 = i32(_e3319);
                            let _e3322 = i32(_e3320);
                            let _e3324 = fma(_e3313, 0.025f, -(_e3319));
                            let _e3325 = (_e3317 - _e3320);
                            let _e3328 = ((_e3324 * _e3324) * fma(-2f, _e3324, 3f));
                            let _e3333 = (bitcast<u32>(_e3321) * 2654435769u);
                            let _e3335 = (bitcast<u32>(_e3322) * 2246822507u);
                            let _e3337 = ((_e3333 ^ _e3335) ^ _e3315);
                            let _e3341 = ((_e3337 ^ (_e3337 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3345 = ((_e3341 ^ (_e3341 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3355 = (bitcast<u32>((_e3321 + 1i)) * 2654435769u);
                            let _e3357 = ((_e3355 ^ _e3335) ^ _e3315);
                            let _e3361 = ((_e3357 ^ (_e3357 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3365 = ((_e3361 ^ (_e3361 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3376 = (bitcast<u32>((_e3322 + 1i)) * 2246822507u);
                            let _e3378 = ((_e3333 ^ _e3376) ^ _e3315);
                            let _e3382 = ((_e3378 ^ (_e3378 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3386 = ((_e3382 ^ (_e3382 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3395 = ((_e3355 ^ _e3376) ^ _e3315);
                            let _e3399 = ((_e3395 ^ (_e3395 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3403 = ((_e3399 ^ (_e3399 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3420 = (_e3315 ^ 15745u);
                            let _e3421 = floor((_e3313 * 0.075f));
                            let _e3422 = floor((_e3317 * 3.1f));
                            let _e3423 = i32(_e3421);
                            let _e3424 = i32(_e3422);
                            let _e3426 = fma(_e3313, 0.075f, -(_e3421));
                            let _e3428 = fma(_e3317, 3.1f, -(_e3422));
                            let _e3431 = ((_e3426 * _e3426) * fma(-2f, _e3426, 3f));
                            let _e3436 = (bitcast<u32>(_e3423) * 2654435769u);
                            let _e3438 = (bitcast<u32>(_e3424) * 2246822507u);
                            let _e3440 = ((_e3436 ^ _e3438) ^ _e3420);
                            let _e3444 = ((_e3440 ^ (_e3440 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3448 = ((_e3444 ^ (_e3444 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3458 = (bitcast<u32>((_e3423 + 1i)) * 2654435769u);
                            let _e3460 = ((_e3458 ^ _e3438) ^ _e3420);
                            let _e3464 = ((_e3460 ^ (_e3460 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3468 = ((_e3464 ^ (_e3464 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3479 = (bitcast<u32>((_e3424 + 1i)) * 2246822507u);
                            let _e3481 = ((_e3436 ^ _e3479) ^ _e3420);
                            let _e3485 = ((_e3481 ^ (_e3481 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3489 = ((_e3485 ^ (_e3485 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3498 = ((_e3458 ^ _e3479) ^ _e3420);
                            let _e3502 = ((_e3498 ^ (_e3498 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3506 = ((_e3502 ^ (_e3502 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3518 = clamp(((abs(fma(-1.7f, (mix(mix((f32(((_e3345 ^ (_e3345 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3365 ^ (_e3365 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3328), mix((f32(((_e3386 ^ (_e3386 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3403 ^ (_e3403 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3328), ((_e3325 * _e3325) * fma(-2f, _e3325, 3f))) - 0.5f), fma((-0.5f - _e3317), 5.7f, _e3314))) - 0.2f) * 0.86956525f), 0f, 1f);
                            let _e3525 = clamp(((mix(mix((f32(((_e3448 ^ (_e3448 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3468 ^ (_e3468 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3431), mix((f32(((_e3489 ^ (_e3489 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3506 ^ (_e3506 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3431), ((_e3428 * _e3428) * fma(-2f, _e3428, 3f))) - 0.28f) * 2.9411764f), 0f, 1f);
                            let _e3531 = floor((_e3051 * 0.71f));
                            let _e3532 = floor((_e3055 * 0.71f));
                            let _e3533 = i32(_e3531);
                            let _e3534 = i32(_e3532);
                            let _e3536 = fma(_e3051, 0.71f, -(_e3531));
                            let _e3538 = fma(_e3055, 0.71f, -(_e3532));
                            let _e3541 = ((_e3536 * _e3536) * fma(-2f, _e3536, 3f));
                            let _e3546 = (bitcast<u32>(_e3533) * 2654435769u);
                            let _e3548 = (bitcast<u32>(_e3534) * 2246822507u);
                            let _e3550 = ((_e3546 ^ _e3548) ^ _e2983);
                            let _e3554 = ((_e3550 ^ (_e3550 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3558 = ((_e3554 ^ (_e3554 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3568 = (bitcast<u32>((_e3533 + 1i)) * 2654435769u);
                            let _e3570 = ((_e3568 ^ _e3548) ^ _e2983);
                            let _e3574 = ((_e3570 ^ (_e3570 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3578 = ((_e3574 ^ (_e3574 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3589 = (bitcast<u32>((_e3534 + 1i)) * 2246822507u);
                            let _e3591 = ((_e3546 ^ _e3589) ^ _e2983);
                            let _e3595 = ((_e3591 ^ (_e3591 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3599 = ((_e3595 ^ (_e3595 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3608 = ((_e3568 ^ _e3589) ^ _e2983);
                            let _e3612 = ((_e3608 ^ (_e3608 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3616 = ((_e3612 ^ (_e3612 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3628 = (_e2983 ^ 30017u);
                            let _e3629 = floor((_e3051 * 1.39f));
                            let _e3630 = floor((_e3055 * 1.31f));
                            let _e3631 = i32(_e3629);
                            let _e3632 = i32(_e3630);
                            let _e3634 = fma(_e3051, 1.39f, -(_e3629));
                            let _e3636 = fma(_e3055, 1.31f, -(_e3630));
                            let _e3639 = ((_e3634 * _e3634) * fma(-2f, _e3634, 3f));
                            let _e3644 = (bitcast<u32>(_e3631) * 2654435769u);
                            let _e3646 = (bitcast<u32>(_e3632) * 2246822507u);
                            let _e3648 = ((_e3644 ^ _e3646) ^ _e3628);
                            let _e3652 = ((_e3648 ^ (_e3648 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3656 = ((_e3652 ^ (_e3652 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3666 = (bitcast<u32>((_e3631 + 1i)) * 2654435769u);
                            let _e3668 = ((_e3666 ^ _e3646) ^ _e3628);
                            let _e3672 = ((_e3668 ^ (_e3668 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3676 = ((_e3672 ^ (_e3672 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3687 = (bitcast<u32>((_e3632 + 1i)) * 2246822507u);
                            let _e3689 = ((_e3644 ^ _e3687) ^ _e3628);
                            let _e3693 = ((_e3689 ^ (_e3689 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3697 = ((_e3693 ^ (_e3693 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3706 = ((_e3666 ^ _e3687) ^ _e3628);
                            let _e3710 = ((_e3706 ^ (_e3706 >> bitcast<u32>(16u))) * 2146121005u);
                            let _e3714 = ((_e3710 ^ (_e3710 >> bitcast<u32>(15u))) * 2221713035u);
                            let _e3728 = clamp(((_e3012 - 0.5f) * 2.2727273f), 0f, 1f);
                            let _e3732 = fma(-((_e3728 * _e3728)), fma(-2f, _e3728, 3f), 1f);
                            phi_3458_ = (0.042f * _e3732);
                            if !(_e2997) {
                                phi_3458_ = (_e3732 * 0.0231f);
                            }
                            let _e3737 = phi_3458_;
                            phi_3462_ = false;
                            if _e2997 {
                                phi_3462_ = (_e3000 == 4u);
                            }
                            let _e3740 = phi_3462_;
                            phi_3466_ = _e3737;
                            if _e3740 {
                                phi_3466_ = (_e3737 * 0.4f);
                            }
                            let _e3743 = phi_3466_;
                            phi_3475_ = false;
                            if _e2997 {
                                phi_3474_ = true;
                                if !((_e3000 == 7u)) {
                                    phi_3474_ = (_e3000 == 8u);
                                }
                                let _e3748 = phi_3474_;
                                phi_3475_ = _e3748;
                            }
                            let _e3750 = phi_3475_;
                            phi_3479_ = _e3743;
                            if _e3750 {
                                phi_3479_ = (_e3743 * 0.35f);
                            }
                            let _e3753 = phi_3479_;
                            let _e3756 = clamp(((_e3012 - 0.7f) * 3.846154f), 0f, 1f);
                            let _e3760 = fma(-0.52f, ((_e3756 * _e3756) * fma(-2f, _e3756, 3f)), 0.96f);
                            let _e3771 = fma(fma(-((_e3518 * _e3518)), fma(-2f, _e3518, 3f), 1f), ((_e3525 * _e3525) * fma(-2f, _e3525, 3f)), -0.13f);
                            let _e3777 = mix(_e3047, mix(vec3<f32>(0.973f, 0.957f, 0.925f), max(vec3<f32>(0f, 0f, 0f), ((_e3047 - (vec3<f32>(0.973f, 0.957f, 0.925f) * (1f - _e3760))) / vec3(_e3760))), vec3(clamp(fma(_e3771, 0.045f, fma(_e3282, 0.025f, fma(((fma(0.7f, mix(mix((f32(((_e3558 ^ (_e3558 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3578 ^ (_e3578 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3541), mix((f32(((_e3599 ^ (_e3599 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3616 ^ (_e3616 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3541), ((_e3538 * _e3538) * fma(-2f, _e3538, 3f))), (0.3f * mix(mix((f32(((_e3656 ^ (_e3656 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3676 ^ (_e3676 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3639), mix((f32(((_e3697 ^ (_e3697 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), (f32(((_e3714 ^ (_e3714 >> bitcast<u32>(16u))) >> bitcast<u32>(8u))) * 0.000000059604645f), _e3639), ((_e3636 * _e3636) * fma(-2f, _e3636, 3f))))) - 0.5f) * 0.13f), ((_e2992 * _e2992) * fma(-2f, _e2992, 3f)), _e3760))), 0f, 1f))), vec3(_e2987));
                            if _e3019 {
                                phi_3510_ = vec3<f32>(0.3f, 0.38f, 0.56f);
                            } else {
                                phi_3510_ = (_e3777 * 0.57f);
                            }
                            let _e3782 = phi_3510_;
                            phi_3515_ = min(vec3<f32>(0.973f, 0.957f, 0.925f), (_e3777 + ((_e3782 - _e3777) * ((_e3771 * _e3753) * _e2987))));
                            break;
                        }
                    }
                    let _e3788 = phi_3515_;
                    phi_3518_ = (_e2921 + (_e3788 * _e306));
                }
                let _e3792 = phi_3518_;
                phi_4325_ = _e3792;
            }
            let _e4675 = phi_4325_;
            let _e4678 = Uniforms.draw[2i];
            phi_4638_ = _e4675;
            if (_e4678 != 0u) {
                let _e4682 = Uniforms.paper[3i];
                let _e4683 = (_e213 * _e4682);
                phi_4335_ = _e4675;
                phi_4338_ = 0u;
                loop {
                    let _e4685 = phi_4335_;
                    let _e4687 = phi_4338_;
                    local_2 = _e4685;
                    if (_e4687 < _e4678) {
                        let _e4689 = (3u * _e4687);
                        let _e4692 = shapes.member[_e4689];
                        let _e4696 = shapes.member[(_e4689 + 1u)];
                        let _e4700 = shapes.member[(_e4689 + 2u)];
                        let _e4701 = bitcast<vec4<u32>>(_e4700);
                        phi_4361_ = true;
                        if !((_e4683.x < _e4696.z)) {
                            phi_4361_ = (_e4683.x > _e4696.w);
                        }
                        let _e4709 = phi_4361_;
                        if _e4709 {
                            phi_4336_ = _e4685;
                            continue;
                        }
                        let _e4711 = (_e4683 - _e4692.xy);
                        phi_4378_ = true;
                        if !(any((_e4711 < vec2(-(_e4682))))) {
                            phi_4378_ = any((_e4711 > (_e4692.zw + vec2(_e4682))));
                        }
                        let _e4723 = phi_4378_;
                        if _e4723 {
                            phi_4336_ = _e4685;
                            continue;
                        }
                        if (_e4696.y == 0f) {
                            let _e4916 = (_e4692.zw * 0.5f);
                            let _e4922 = ((abs((_e4711 - _e4916)) - _e4916) + vec2(_e4696.x));
                            phi_4624_ = clamp((0.5f - (((length(max(_e4922, vec2<f32>(0f, 0f))) + min(max(_e4922.x, _e4922.y), 0f)) - _e4696.x) / _e4682)), 0f, 1f);
                        } else {
                            if (_e4696.y == 1f) {
                                let _e4751 = ((_e4711 / vec2(_e4696.x)) - vec2<f32>(0.5f, 0.5f));
                                let _e4752 = floor(_e4751);
                                let _e4753 = vec2<i32>(_e4752);
                                let _e4754 = (_e4751 - _e4752);
                                let _e4758 = i32(round((_e4692.z / _e4696.x)));
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e4763 = !((_e4753.x < 0i));
                                        phi_4431_ = true;
                                        local = _e4763;
                                        if _e4763 {
                                            phi_4431_ = (_e4753.x >= _e4758);
                                        }
                                        let _e4766 = phi_4431_;
                                        phi_4436_ = true;
                                        if !(_e4766) {
                                            phi_4436_ = (_e4753.y < 0i);
                                        }
                                        let _e4770 = phi_4436_;
                                        phi_4441_ = true;
                                        if !(_e4770) {
                                            phi_4441_ = (_e4753.y >= 11i);
                                        }
                                        let _e4774 = phi_4441_;
                                        if _e4774 {
                                            phi_4465_ = 0u;
                                            break;
                                        }
                                        if (_e4753.y < 4i) {
                                            phi_4456_ = _e4701.y;
                                        } else {
                                            if (_e4753.y < 8i) {
                                                phi_4454_ = _e4701.z;
                                            } else {
                                                phi_4454_ = _e4701.w;
                                            }
                                            let _e4780 = phi_4454_;
                                            phi_4456_ = _e4780;
                                        }
                                        let _e4783 = phi_4456_;
                                        phi_4465_ = ((_e4783 >> bitcast<u32>((bitcast<u32>((((8i * (_e4753.y & 3i)) + 4i) - _e4753.x)) & 31u))) & 1u);
                                        break;
                                    }
                                }
                                let _e4794 = phi_4465_;
                                let _e4796 = (_e4753.x + 1i);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e4799 = !((_e4796 < 0i));
                                        phi_4475_ = true;
                                        local_1 = _e4799;
                                        if _e4799 {
                                            phi_4475_ = (_e4796 >= _e4758);
                                        }
                                        let _e4802 = phi_4475_;
                                        phi_4480_ = true;
                                        if !(_e4802) {
                                            phi_4480_ = (_e4753.y < 0i);
                                        }
                                        let _e4806 = phi_4480_;
                                        phi_4485_ = true;
                                        if !(_e4806) {
                                            phi_4485_ = (_e4753.y >= 11i);
                                        }
                                        let _e4810 = phi_4485_;
                                        if _e4810 {
                                            phi_4509_ = 0u;
                                            break;
                                        }
                                        if (_e4753.y < 4i) {
                                            phi_4500_ = _e4701.y;
                                        } else {
                                            if (_e4753.y < 8i) {
                                                phi_4498_ = _e4701.z;
                                            } else {
                                                phi_4498_ = _e4701.w;
                                            }
                                            let _e4816 = phi_4498_;
                                            phi_4500_ = _e4816;
                                        }
                                        let _e4819 = phi_4500_;
                                        phi_4509_ = ((_e4819 >> bitcast<u32>((bitcast<u32>((((8i * (_e4753.y & 3i)) + 4i) - _e4796)) & 31u))) & 1u);
                                        break;
                                    }
                                }
                                let _e4830 = phi_4509_;
                                let _e4834 = (_e4753.y + 1i);
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e4837 = local;
                                        phi_4519_ = true;
                                        if _e4837 {
                                            phi_4519_ = (_e4753.x >= _e4758);
                                        }
                                        let _e4840 = phi_4519_;
                                        phi_4524_ = true;
                                        if !(_e4840) {
                                            phi_4524_ = (_e4834 < 0i);
                                        }
                                        let _e4844 = phi_4524_;
                                        phi_4529_ = true;
                                        if !(_e4844) {
                                            phi_4529_ = (_e4834 >= 11i);
                                        }
                                        let _e4848 = phi_4529_;
                                        if _e4848 {
                                            phi_4553_ = 0u;
                                            break;
                                        }
                                        if (_e4834 < 4i) {
                                            phi_4544_ = _e4701.y;
                                        } else {
                                            if (_e4834 < 8i) {
                                                phi_4542_ = _e4701.z;
                                            } else {
                                                phi_4542_ = _e4701.w;
                                            }
                                            let _e4854 = phi_4542_;
                                            phi_4544_ = _e4854;
                                        }
                                        let _e4857 = phi_4544_;
                                        phi_4553_ = ((_e4857 >> bitcast<u32>((bitcast<u32>((((8i * (_e4834 & 3i)) + 4i) - _e4753.x)) & 31u))) & 1u);
                                        break;
                                    }
                                }
                                let _e4868 = phi_4553_;
                                switch bitcast<i32>(0u) {
                                    default: {
                                        let _e4872 = local_1;
                                        phi_4560_ = true;
                                        if _e4872 {
                                            phi_4560_ = (_e4796 >= _e4758);
                                        }
                                        let _e4875 = phi_4560_;
                                        phi_4565_ = true;
                                        if !(_e4875) {
                                            phi_4565_ = (_e4834 < 0i);
                                        }
                                        let _e4879 = phi_4565_;
                                        phi_4570_ = true;
                                        if !(_e4879) {
                                            phi_4570_ = (_e4834 >= 11i);
                                        }
                                        let _e4883 = phi_4570_;
                                        if _e4883 {
                                            phi_4594_ = 0u;
                                            break;
                                        }
                                        if (_e4834 < 4i) {
                                            phi_4585_ = _e4701.y;
                                        } else {
                                            if (_e4834 < 8i) {
                                                phi_4583_ = _e4701.z;
                                            } else {
                                                phi_4583_ = _e4701.w;
                                            }
                                            let _e4889 = phi_4583_;
                                            phi_4585_ = _e4889;
                                        }
                                        let _e4892 = phi_4585_;
                                        phi_4594_ = ((_e4892 >> bitcast<u32>((bitcast<u32>((((8i * (_e4834 & 3i)) + 4i) - _e4796)) & 31u))) & 1u);
                                        break;
                                    }
                                }
                                let _e4903 = phi_4594_;
                                phi_4604_ = clamp(((((mix(mix(f32(_e4794), f32(_e4830), _e4754.x), mix(f32(_e4868), f32(_e4903), _e4754.x), _e4754.y) - 0.36f) * _e4696.x) / _e4682) + 0.5f), 0f, 1f);
                            } else {
                                let _e4732 = normalize(vec2<f32>((_e4692.w * 0.5f), -(_e4692.z)));
                                phi_4604_ = clamp((0.5f - (max(-(_e4711.x), max(dot(_e4711, _e4732), dot((_e4711 - vec2<f32>(0f, _e4692.w)), vec2<f32>(_e4732.x, -(_e4732.y))))) / _e4682)), 0f, 1f);
                            }
                            let _e4914 = phi_4604_;
                            phi_4624_ = _e4914;
                        }
                        let _e4935 = phi_4624_;
                        phi_4336_ = mix(_e4685, (vec3<f32>(f32(((_e4701.x >> bitcast<u32>(16u)) & 255u)), f32(((_e4701.x >> bitcast<u32>(8u)) & 255u)), f32((_e4701.x & 255u))) * vec3<f32>(0.003921569f, 0.003921569f, 0.003921569f)), vec3(_e4935));
                        continue;
                    } else {
                        break;
                    }
                    continuing {
                        let _e4952 = phi_4336_;
                        phi_4335_ = _e4952;
                        phi_4338_ = (_e4687 + 1u);
                    }
                }
                let _e5114 = local_2;
                phi_4638_ = _e5114;
            }
            let _e4955 = phi_4638_;
            textureStore(output, _e137, vec4<f32>(_e4955.x, _e4955.y, _e4955.z, 1f));
            break;
        }
    }
    return;
}

@compute @workgroup_size(8, 8, 1) 
fn main(@builtin(global_invocation_id) param: vec3<u32>) {
    global = param;
    main_1();
}
`,k2=`struct type_u002e_Uniforms {
    size: vec4<u32>,
    dispatch: vec4<u32>,
    source: vec4<u32>,
    draw: vec4<u32>,
    seeds: vec4<u32>,
    eye: vec4<f32>,
    forward: vec4<f32>,
    right: vec4<f32>,
    up: vec4<f32>,
    moon: vec4<f32>,
    anchor: vec4<f32>,
    shadow_right: vec4<f32>,
    shadow_up: vec4<f32>,
    settings: vec4<f32>,
    fog_ambient: vec4<f32>,
    fog_light: vec4<f32>,
    paper: vec4<f32>,
    haze: vec4<f32>,
    light_position: array<vec4<f32>, 8>,
    light_normal: array<vec4<f32>, 8>,
    light_power: array<vec4<f32>, 8>,
}

struct type_u002e_StructuredBuffer_u002e_v4float {
    member: array<vec4<f32>>,
}

struct type_u002e_RWStructuredBuffer_u002e_uint {
    member: array<u32>,
}

struct type_u002e_RWStructuredBuffer_u002e_uint_1 {
    member: array<atomic<u32>>,
}

@group(2) @binding(0) 
var<uniform> Uniforms: type_u002e_Uniforms;
@group(0) @binding(0) 
var<storage> triangles: type_u002e_StructuredBuffer_u002e_v4float;
@group(1) @binding(0) 
var<storage, read_write> depth_map: type_u002e_RWStructuredBuffer_u002e_uint_1;
var<private> global: vec3<u32>;

fn main_1() {
    var phi_191_: bool;
    var phi_204_: i32;
    var phi_211_: i32;
    var phi_254_: bool;
    var phi_259_: bool;

    let _e26 = global;
    switch bitcast<i32>(0u) {
        default: {
            let _e30 = Uniforms.seeds[3i];
            let _e33 = Uniforms.dispatch[0i];
            if (_e33 == 0u) {
                if (_e26.x < (_e30 * _e30)) {
                    atomicStore((&depth_map.member[_e26.x]), 1900671690u);
                }
                break;
            }
            let _e43 = Uniforms.seeds[1i];
            if (_e26.x >= _e43) {
                break;
            }
            let _e47 = Uniforms.seeds[2i];
            let _e49 = ((_e47 + _e26.x) * 3u);
            let _e52 = triangles.member[_e49];
            let _e54 = f32(_e30);
            let _e56 = Uniforms.anchor;
            let _e57 = _e56.xyz;
            let _e58 = (_e52.xyz - _e57);
            let _e60 = Uniforms.shadow_right;
            let _e61 = _e60.xyz;
            let _e65 = Uniforms.anchor[3i];
            let _e67 = fma((dot(_e58, _e61) / _e65), 0.5f, 0.5f);
            let _e68 = (_e67 * _e54);
            let _e70 = Uniforms.shadow_up;
            let _e71 = _e70.xyz;
            let _e74 = fma((dot(_e58, _e71) / _e65), 0.5f, 0.5f);
            let _e75 = (_e74 * _e54);
            let _e79 = Uniforms.moon[3i];
            let _e80 = Uniforms.moon;
            let _e81 = _e80.xyz;
            let _e83 = (_e79 - dot(_e58, _e81));
            let _e88 = triangles.member[(_e49 + 1u)];
            let _e90 = (_e88.xyz - _e57);
            let _e93 = fma((dot(_e90, _e61) / _e65), 0.5f, 0.5f);
            let _e94 = (_e93 * _e54);
            let _e97 = fma((dot(_e90, _e71) / _e65), 0.5f, 0.5f);
            let _e98 = (_e97 * _e54);
            let _e100 = (_e79 - dot(_e90, _e81));
            let _e105 = triangles.member[(_e49 + 2u)];
            let _e107 = (_e105.xyz - _e57);
            let _e110 = fma((dot(_e107, _e61) / _e65), 0.5f, 0.5f);
            let _e111 = (_e110 * _e54);
            let _e114 = fma((dot(_e107, _e71) / _e65), 0.5f, 0.5f);
            let _e115 = (_e114 * _e54);
            let _e117 = (_e79 - dot(_e107, _e81));
            let _e119 = vec3<f32>(_e68, _e75, _e83).xy;
            let _e120 = vec3<f32>(_e94, _e98, _e100).xy;
            let _e121 = vec3<f32>(_e111, _e115, _e117).xy;
            let _e122 = -(_e68);
            let _e124 = -(_e75);
            let _e130 = fma(fma(_e93, _e54, _e122), fma(_e114, _e54, _e124), -((fma(_e97, _e54, _e124) * fma(_e110, _e54, _e122))));
            if (abs(_e130) < 0.000000001f) {
                break;
            }
            let _e134 = min(_e119, min(_e120, _e121));
            let _e136 = max(_e119, max(_e120, _e121));
            let _e141 = max(0i, i32(ceil((_e134.x - 0.5f))));
            let _e143 = (bitcast<i32>(_e30) - 1i);
            let _e148 = min(_e143, i32(floor((_e136.x - 0.5f))));
            let _e153 = max(0i, i32(ceil((_e134.y - 0.5f))));
            let _e158 = min(_e143, i32(floor((_e136.y - 0.5f))));
            phi_191_ = true;
            if !((_e141 > _e148)) {
                phi_191_ = (_e153 > _e158);
            }
            let _e163 = phi_191_;
            if _e163 {
                break;
            }
            let _e172 = (1f / _e130);
            phi_204_ = (_e153 + bitcast<i32>((((_e26.y + 16u) - (bitcast<u32>(_e153) % 16u)) % 16u)));
            loop {
                let _e174 = phi_204_;
                if (_e174 <= _e158) {
                    phi_211_ = _e141;
                    loop {
                        let _e177 = phi_211_;
                        if (_e177 <= _e148) {
                            let _e180 = (f32(_e177) + 0.5f);
                            let _e182 = (f32(_e174) + 0.5f);
                            let _e193 = fma(fma(_e110, _e54, -(_e94)), fma(-(_e97), _e54, _e182), -((fma(_e114, _e54, -(_e98)) * fma(-(_e93), _e54, _e180))));
                            let _e194 = (_e193 * _e172);
                            let _e205 = fma(fma(_e67, _e54, -(_e111)), fma(-(_e114), _e54, _e182), -((fma(_e74, _e54, -(_e115)) * fma(-(_e110), _e54, _e180))));
                            let _e206 = (_e205 * _e172);
                            let _e210 = fma(-(_e205), _e172, fma(-(_e193), _e172, 1f));
                            phi_254_ = true;
                            if !((_e194 < 0f)) {
                                phi_254_ = (_e206 < 0f);
                            }
                            let _e215 = phi_254_;
                            phi_259_ = true;
                            if !(_e215) {
                                phi_259_ = (_e210 < 0f);
                            }
                            let _e219 = phi_259_;
                            if _e219 {
                                continue;
                            }
                            let _e222 = fma(_e210, _e117, fma(_e194, _e83, (_e206 * _e100)));
                            if (_e222 < 0.002f) {
                                continue;
                            }
                            let _e231 = atomicMin((&depth_map.member[((bitcast<u32>(_e174) * _e30) + bitcast<u32>(_e177))]), bitcast<u32>(_e222));
                            continue;
                        } else {
                            break;
                        }
                        continuing {
                            phi_211_ = (_e177 + 1i);
                        }
                    }
                    continue;
                } else {
                    break;
                }
                continuing {
                    phi_204_ = bitcast<i32>((bitcast<u32>(_e174) + 16u));
                }
            }
            break;
        }
    }
    return;
}

@compute @workgroup_size(64, 1, 1) 
fn main(@builtin(global_invocation_id) param: vec3<u32>) {
    global = param;
    main_1();
}
`;var Xe=768,S2=672,z2=S2/4,tn=0,an=1,E2=2,A2=3,z_=0,E_=1,q_=6,ln=7,rn=8,fn=48,cn=32;async function U2(_){let e=f=>_.createComputePipelineAsync({layout:"auto",compute:{module:_.createShaderModule({code:f}),entryPoint:"main"}}),n=[];[n[tn],n[an],n[E2]]=await Promise.all([g2,w2,k2].map(e));let i=_.createBuffer({size:cn*Xe,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),t=[],a=[],r;function l(f,u){!u||u===a[f]||f===q_&&u<a[f]||(t[f]?.destroy(),t[f]=_.createBuffer({size:Math.max(16,u),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),a[f]=u)}function c(f,u){return _.createTexture({size:[f,u],format:"rgba8unorm",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING})}function s(f,u){return r?.width===f&&r.height===u?r:(r?.destroy(),r=c(f,u))}function m(f,u,T,z,I){_.queue.writeBuffer(i,0,u,0,T*Xe);let V=new Int32Array(u),S;for(let h=0;h<T;h++){let p=h*Xe/4+z2,[g,G,...D]=V.subarray(p,p+11),B=D.slice(0,4),K=D[4],X=D.slice(6,8),ee=D[8];if(g===A2){S?.end(),S=void 0,f.copyBufferToBuffer(z[B[0]],0,z[K],0,ee);continue}let x=n[g];S??=f.beginComputePass(),S.setPipeline(x),S.setBindGroup(0,_.createBindGroup({layout:x.getBindGroupLayout(0),entries:Array.from({length:G},(F,O)=>({binding:O,resource:{buffer:z[B[O]]}}))})),S.setBindGroup(1,_.createBindGroup({layout:x.getBindGroupLayout(1),entries:[{binding:0,resource:K<0?I.createView():{buffer:z[K]}}]})),S.setBindGroup(2,_.createBindGroup({layout:x.getBindGroupLayout(2),entries:[{binding:0,resource:{buffer:i,offset:h*Xe,size:S2}}]})),S.dispatchWorkgroups(X[0],X[1])}S?.end()}function y({triangles:f,triangleFirst:u}){f&&_.queue.writeBuffer(t[q_],u*fn,f)}return{createDrawing:c,prepare({plan:f,steps:u,triangles:T,triangleFirst:z,...I}){let V=new Int32Array(f),S=0;for(;S<u;S++){let p=V[S*Xe/4+z2];if(p!==E2&&p!==A2)break}if(!S)return{plan:f,steps:u,...I};for(let p of[q_,ln,rn])l(p,I.bufferBytes[p]);y({triangles:T,triangleFirst:z});let h=_.createCommandEncoder();return m(h,f,S,t),_.queue.submit([h.finish()]),{plan:f.slice(S*Xe),steps:u-S,...I}},run(f,{steps:u,plan:T,upload:z,triangles:I,triangleFirst:V,width:S,height:h,bufferBytes:p},g,G){p.forEach((B,K)=>l(K,g&&(K===z_||K===E_)?0:B));let D=g?[...t]:t;if(g)D[z_]=g.light,D[E_]=g.surface;else{let B=p[z_];_.queue.writeBuffer(t[z_],0,z,0,B),_.queue.writeBuffer(t[E_],0,z,B,p[E_])}return y({triangles:I,triangleFirst:V}),G??=s(S,h),m(f,T,u,D,G),G},dispose(){t.forEach(f=>f?.destroy()),i.destroy(),r?.destroy()}}}var De=`struct Params {
  width: u32, height: u32, cellWidth: u32, cellHeight: u32,
  scale: u32, cellX: u32, cellY: u32, planes: u32,
  count: f32, step: f32, strength: f32, pad: f32,
  forward: vec4f, right: vec4f, up: vec4f,
  lens: vec4f, // tan of half the vertical field, aspect, focus distance, aperture radius
  ids: vec4f,  // sky region, flame region, pressed snow material
};
@group(0) @binding(0) var<uniform> p: Params;
fn luminance(c: vec3f) -> f32 { return dot(c, vec3f(.2126, .7152, .0722)); }
`;var un={cell:1,light:2,surface:3,samples:4,guide:5,extra:6,src:7,dst:8,neighbors:9},on=`${De}
@group(0) @binding(1) var<storage, read> cell: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> light: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> surface: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> samples: array<f32>;
@group(0) @binding(5) var<storage, read_write> guide: array<vec4f>;
@group(0) @binding(6) var<storage, read_write> extra: array<vec4f>;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= p.cellWidth || id.y >= p.cellHeight) { return; }
  let c = id.y * p.cellWidth + id.x;
  let cn = p.cellWidth * p.cellHeight;
  let n = p.width * p.height;
  let i = (id.y * p.scale + p.cellY) * p.width + id.x * p.scale + p.cellX;
  let old = samples[i];
  let total = old + p.count;
  let t = p.count / total;
  let v = cell[c];
  // The unjittered centre ray supplies the geometry once per pixel.
  light[i] = vec4f(select(v.xyz, mix(light[i].xyz, v.xyz, t), old > 0.0),
    select(v.w, light[i].w, old > 0.0));
  for (var k = 1u; k < p.planes; k++) {
    let fog = cell[c + k * cn];
    light[i + k * n] = select(fog, mix(light[i + k * n], fog, t), old > 0.0);
  }
  if (old == 0.0) {
    surface[i] = cell[c + p.planes * cn];
    guide[i] = cell[c + (p.planes + 1u) * cn];
  }
  let emission = cell[c + (p.planes + 2u) * cn];
  extra[i] = select(emission, mix(extra[i], emission, t), old > 0.0);
  samples[i] = total;
}`,sn=`${De}
@group(0) @binding(2) var<storage, read> light: array<vec4f>;
@group(0) @binding(3) var<storage, read> surface: array<vec4f>;
@group(0) @binding(4) var<storage, read> samples: array<f32>;
@group(0) @binding(7) var<storage, read_write> dstSurface: array<vec4f>;
@group(0) @binding(8) var<storage, read_write> dst: array<vec4f>;

fn source(xy: vec2u, step: u32) -> u32 {
  return (xy.y * step + p.cellY) * p.width + xy.x * step + p.cellX;
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let step = u32(p.step);
  let extent = vec2u(p.width, p.height) / step;
  if (any(id.xy >= extent)) { return; }
  let i = source(id.xy, step);
  let n = p.width * p.height;
  let j = id.y * extent.x + id.x;
  let m = extent.x * extent.y;
  dstSurface[j] = surface[i];
  dst[j] = light[i];
  if (p.planes == 1u) { return; }
  dst[j + m] = light[i + n];
  dst[j + 2u * m] = light[i + 2u * n];
  if (samples[i] > 2.0 || light[i + n].w + light[i + 2u * n].w > .0001) { return; }

  var total = 0.0;
  var base = vec3f(0.0);
  var near = vec4f(0.0);
  var far = vec4f(0.0);
  for (var dy = -2; dy <= 2; dy++) {
    for (var dx = -2; dx <= 2; dx++) {
      if (dx == 0 && dy == 0) { continue; }
      let xy = vec2i(id.xy) + vec2i(dx, dy);
      if (any(xy < vec2i(0)) || any(xy >= vec2i(extent))) { continue; }
      let tap = source(vec2u(xy), step);
      let sameSurface = surface[tap].w == surface[i].w &&
        abs(light[tap].w - light[i].w) <= .12 * max(1.0, light[i].w);
      // When no compatible ray has seen this feature yet, estimate it
      // from nearby light instead of displaying a closed-lens black texel.
      let weight = select(.04, 1.0, sameSurface) / f32(dx * dx + dy * dy);
      base += light[tap].xyz * weight;
      near += light[tap + n] * weight;
      far += light[tap + 2u * n] * weight;
      total += weight;
    }
  }
  if (total > 0.0 && near.w + far.w > .0001) {
    dst[j] = vec4f(base / total, light[i].w);
    dst[j + m] = near / total;
    dst[j + 2u * m] = far / total;
  }
}`,pn=`${De}
@group(0) @binding(4) var<storage, read> samples: array<f32>;
@group(0) @binding(9) var<storage, read_write> neighbors: array<vec4i>;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= p.scale || id.y >= p.scale || samples[id.y * p.width + id.x] > 0.0) { return; }
  let s = i32(p.scale);
  let pixel = vec2i(id.xy);
  var nearest: vec4i;
  var best = vec4i(2 * s * s + 1);
  for (var y = 0; y < s; y++) {
    for (var x = 0; x < s; x++) {
      if (samples[u32(y) * p.width + u32(x)] == 0.0) { continue; }
      let forward = (vec2i(x, y) - pixel + s) % s;
      let back = select(forward - s, vec2i(0), forward == vec2i(0));
      for (var k = 0u; k < 4u; k++) {
        let dx = select(back.x, forward.x, (k & 1u) != 0u);
        let dy = select(back.y, forward.y, (k & 2u) != 0u);
        let distance = dx * dx + dy * dy;
        if (distance < best[k]) {
          best[k] = distance;
          nearest[k] = (dx & 65535) | (dy << 16u);
        }
      }
    }
  }
  neighbors[id.y * p.scale + id.x] = nearest;
}`,mn=`${De}
@group(0) @binding(2) var<storage, read_write> light: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> surface: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> samples: array<f32>;
@group(0) @binding(5) var<storage, read_write> guide: array<vec4f>;
@group(0) @binding(6) var<storage, read_write> extra: array<vec4f>;
@group(0) @binding(9) var<storage, read> neighbors: array<vec4i>;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= p.width || id.y >= p.height) { return; }
  let i = id.y * p.width + id.x;
  if (samples[i] > 0.0) { return; }
  let n = p.width * p.height;
  let r = i32(p.scale);
  var weight = 0.0;
  var best = 0.0;
  var nearest = 0u;
  var l0 = vec4f(0.0);
  var l1 = vec4f(0.0);
  var l2 = vec4f(0.0);
  var e = vec4f(0.0);
  let offsets = neighbors[(id.y % p.scale) * p.scale + id.x % p.scale];
  for (var tap = 0u; tap < 4u; tap++) {
    let dx = (offsets[tap] << 16u) >> 16u;
    let dy = offsets[tap] >> 16u;
    var xy = vec2i(id.xy) + vec2i(dx, dy);
    // At an edge, extend with the closest sample of the same phase.
    xy += select(vec2i(0), vec2i(r), xy < vec2i(0));
    xy -= select(vec2i(0), vec2i(r), xy >= vec2i(i32(p.width), i32(p.height)));
    let j = u32(xy.y) * p.width + u32(xy.x);
    let d = vec2f(xy - vec2i(id.xy));
    let k = 1.0 / max(dot(d, d), 1.0);
    l0 += light[j] * k;
    if (p.planes > 1u) {
      l1 += light[j + n] * k;
      l2 += light[j + 2u * n] * k;
    }
    e += extra[j] * k;
    weight += k;
    if (k > best) {
      best = k;
      nearest = j;
    }
  }
  if (weight <= 0.0) { return; }
  // Depth, surfaces and guides are not interpolated: they come from the
  // nearest traced ray.
  light[i] = vec4f(l0.xyz / weight, light[nearest].w);
  if (p.planes > 1u) {
    light[i + n] = l1 / weight;
    light[i + 2u * n] = l2 / weight;
  }
  extra[i] = e / weight;
  surface[i] = surface[nearest];
  guide[i] = guide[nearest];
}`,hn=`${De}
@group(0) @binding(2) var<storage, read> light: array<vec4f>;
@group(0) @binding(3) var<storage, read> surface: array<vec4f>;
@group(0) @binding(4) var<storage, read> samples: array<f32>;
@group(0) @binding(6) var<storage, read> extra: array<vec4f>;
@group(0) @binding(8) var<storage, read_write> dst: array<vec4f>;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= p.width || id.y >= p.height) { return; }
  let i = id.y * p.width + id.x;
  let n = p.width * p.height;
  let lit = light[i].xyz - extra[i].xyz;
  let l = luminance(lit);
  // One or two observations underestimate noise on the dark snow: a
  // conservative prior that drops with the sample count.
  let prior = .015 + select(.18, .38, surface[i].w >= 0.0) * l;
  let least = .003 + .07 * l;
  let v = max(max(extra[i].w - l * l, least * least), prior * prior) / max(samples[i], 1.0);
  dst[i] = vec4f(lit, v);
  for (var k = 1u; k < p.planes; k++) { dst[i + k * n] = light[i + k * n]; }
}`,bn=`${De}
@group(0) @binding(2) var<storage, read> light: array<vec4f>;
@group(0) @binding(3) var<storage, read> surface: array<vec4f>;
@group(0) @binding(5) var<storage, read> guide: array<vec4f>;
@group(0) @binding(7) var<storage, read> src: array<vec4f>;
@group(0) @binding(8) var<storage, read_write> dst: array<vec4f>;

fn direction(x: u32, y: u32) -> vec3f {
  let sx = (2.0 * (f32(x) + .5) / f32(p.width) - 1.0) * p.lens.y * p.lens.x;
  let sy = (1.0 - 2.0 * (f32(y) + .5) / f32(p.height)) * p.lens.x;
  return normalize(p.forward.xyz + p.right.xyz * sx + p.up.xyz * sy);
}

fn defocus(z: f32) -> f32 {
  return p.lens.w * abs(1.0 / max(.01, z) - 1.0 / p.lens.z) * f32(p.height) / (2.0 * p.lens.x);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= p.width || id.y >= p.height) { return; }
  let i = id.y * p.width + id.x;
  let n = p.width * p.height;
  let step = i32(p.step);
  let here = src[i];
  let s = surface[i];
  let g = guide[i];
  let code = u32(g.w);
  let region = code & 15u;
  let sharp = code >= 16u;
  let hit = s.w >= 0.0;
  let depth = light[i].w;
  let ray = direction(id.x, id.y);
  let pos = ray * depth;
  let z = depth * dot(ray, p.forward.xyz);
  // Preserve sky detail, small geometry and the deliberately sharp ink.
  var help = 9.0 * p.strength;
  var response = 22.0;
  if (!hit) {
    // The moon and aurora are painted into the sky illumination: keep the
    // footprint small there without a geometry edge.
    let extent = select(8, 2, luminance(here.xyz) > .33);
    help = select(0.0, .55 * help, step <= extent);
    response = 1.6;
  } else if (step > 8) {
    response = 10.0;
  }
  if ((sharp && s.w == p.ids.z) || f32(region) == p.ids.y) { help = 0.0; }
  var sum = here.xyz;
  var total = 1.0;
  var vs = here.w;
  var fog1 = vec4f(0.0);
  var fog2 = vec4f(0.0);
  if (p.planes > 1u) {
    fog1 = src[i + n];
    fog2 = src[i + 2u * n];
  }
  let blur = select(0.0, defocus(z), help > .02 && hit && !sharp);
  let unit = 2.0 * p.lens.x * z / f32(p.height);
  if (help > .02) {
    for (var dy = -1; dy <= 1; dy++) {
      for (var dx = -1; dx <= 1; dx++) {
        let tx = i32(id.x) + step * dx;
        let ty = i32(id.y) + step * dy;
        if ((dx == 0 && dy == 0) || tx < 0 || ty < 0 || tx >= i32(p.width) || ty >= i32(p.height)) { continue; }
        let j = u32(ty) * p.width + u32(tx);
        let o = surface[j];
        let ocode = u32(guide[j].w);
        if (step > 8 && dot(s.xyz, o.xyz) < .995) { continue; }
        let oray = direction(u32(tx), u32(ty));
        let odepth = light[j].w;
        // compatible_surface
        var compatible = (ocode & 15u) == region && o.w == s.w;
        if (compatible && hit) {
          let delta = oray * odepth - pos;
          compatible = dot(s.xyz, o.xyz) >= .92 &&
            abs(dot(delta, g.xyz)) < (.49 + .22 * f32(step)) * unit + .0001 * z &&
            abs(dot(delta, p.forward.xyz)) < 3.5 * f32(step) * unit + .0002 * z;
        }
        // Two out-of-focus pieces of the same surface material may have
        // different centre normals: compare their light within the optical
        // footprint instead of treating each facet as sharp.
        if (!compatible && !(blur >= f32(step) && (ocode & 15u) == region && o.w == s.w && ocode < 16u &&
            abs(depth - odepth) < .25 * depth && defocus(odepth * dot(oray, p.forward.xyz)) >= f32(step))) {
          continue;
        }
        let q = src[j];
        let diff = luminance(here.xyz - q.xyz);
        var allowance = response * (here.w + q.w) + .000014;
        var weight = help * select(.5, .25, dx != 0 && dy != 0);
        if (!compatible) {
          weight *= .7;
          allowance *= .6;
        }
        weight /= 1.0 + diff * diff / allowance;
        sum += q.xyz * weight;
        total += weight;
        vs += q.w * weight * weight;
        if (p.planes > 1u) {
          fog1 += src[j + n] * weight;
          fog2 += src[j + 2u * n] * weight;
        }
      }
    }
  }
  // Adjacent a trous passes share observations. Retain some input
  // uncertainty so later passes do not treat residual noise as detail.
  dst[i] = vec4f(sum / total, max(vs / (total * total), .36 * here.w));
  if (p.planes > 1u) {
    dst[i + n] = fog1 / total;
    dst[i + 2u * n] = fog2 / total;
  }
}`,vn=`${De}
@group(0) @binding(2) var<storage, read> light: array<vec4f>;
@group(0) @binding(4) var<storage, read> samples: array<f32>;
@group(0) @binding(6) var<storage, read> extra: array<vec4f>;
@group(0) @binding(8) var<storage, read_write> dst: array<vec4f>;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= p.width || id.y >= p.height) { return; }
  let i = id.y * p.width + id.x;
  let n = p.width * p.height;
  // still_filter_strength of the pixel's own samples, at most the frame's.
  let local = clamp((64.0 - samples[i]) / 60.0, 0.0, 1.0);
  let blend = min(local, p.strength);
  let raw = light[i];
  dst[i] = vec4f(mix(raw.xyz, dst[i].xyz + extra[i].xyz, blend), raw.w);
  for (var k = 1u; k < p.planes; k++) { dst[i + k * n] = mix(light[i + k * n], dst[i + k * n], blend); }
}`,M2=64,R2=4,xn=2,dn=_=>Math.min(1,Math.max(0,(M2-_)/(M2-R2))),yn=_=>_<=xn?4:_<=R2?7:_<=12?4:_<24?3:2,gn=7,V_=2+gn;function T2(_){let e=x=>({code:x,pipeline:_.createComputePipeline({layout:"auto",compute:{module:_.createShaderModule({code:x}),entryPoint:"main"}})}),[n,i,t,a,r,l,c]=[on,sn,pn,mn,hn,bn,vn].map(e),s=Array.from({length:V_+1},()=>_.createBuffer({size:128,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})),m=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,y=(x,F)=>Math.ceil(x/F)*F,f=y(128,_.limits.minUniformBufferOffsetAlignment),u,T={},z,I,V,S,h,p,g;function G(){for(let x of Object.values(T))x.destroy();z?.destroy(),I?.destroy(),z=I=void 0,p?.destroy(),g?.destroy(),p=g=void 0,T={},u=void 0}function D(x,{id:F,width:O,height:d,capacity:w,planes:b,scale:k,camera:v}){let A={light:b*w*16,surface:w*16,samples:w*4,guide:w*16,extra:w*16,ping:b*w*16,pong:b*w*16,neighbors:k*k*16};for(let[N,U]of Object.entries(A))T[N]?.size>=U||(T[N]?.destroy(),T[N]=_.createBuffer({size:U,usage:m}));x.clearBuffer(T.samples,0,O*d*4),u={id:F,width:O,height:d,planes:b,scale:k,camera:v},V=new Array(k*k).fill(0),S=0,h=!0}function B(x,F=0,{cellX:O=0,cellY:d=0,count:w=0,step:b=0,strength:k=0}={}){let{width:v,height:A,planes:N,scale:U,camera:q}=u,P=new ArrayBuffer(128);new Uint32Array(P).set([v,A,v/U,A/U,U,O,d,N]);let L=new Float32Array(P);L.set([w,b,k,0],8),L.set(q,12),_.queue.writeBuffer(x,F,P)}function K(x,{code:F,pipeline:O},d,w,b,k={}){let v=[{binding:0,resource:d}];for(let[N,U]of Object.entries(un))F.includes(`@binding(${U})`)&&v.push({binding:U,resource:k[N]??{buffer:T[N]}});let A=x.beginComputePass();A.setPipeline(O),A.setBindGroup(0,_.createBindGroup({layout:O.getBindGroupLayout(0),entries:v})),A.dispatchWorkgroups(Math.ceil(w/8),Math.ceil(b/8)),A.end()}function X(x,F,O){return x?.size>=F?x:(x?.destroy(),_.createBuffer({size:F,usage:O}))}function ee(x,F,O){let{id:d,width:w,height:b,scale:k,workers:v}=F;u?.id!==d&&D(x,F);let A=O[0].data.byteLength,N=y(A,_.limits.minStorageBufferOffsetAlignment);z=X(z,N*v,m|GPUBufferUsage.COPY_SRC),I=X(I,f*v,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST);for(let[U,{x:q,y:P,count:L,data:ae}]of O.entries()){let re=U*N,Q=U*f;_.queue.writeBuffer(z,re,ae),B(I,Q,{cellX:q,cellY:P,count:L}),K(x,n,{buffer:I,offset:Q,size:128},w/k,b/k,{cell:{buffer:z,offset:re,size:A}}),V[P*k+q]||(S++,h=!0),V[P*k+q]+=L}return N*(O.length-1)}return{resolve(x,F,O,d){let w=ee(x,F,O),{width:b,height:k}=u,v=(L,ae,re,Q,fe)=>K(x,L,{buffer:s[ae]},re,Q,fe);if(d){let{step:L,x:ae,y:re}=d,Q=b/L,fe=k/L,he=Q*fe*16,ce=he*u.planes;return p=X(p,ce,m),g=X(g,he,m),d.point?(B(s[0],0,{cellX:ae,cellY:re,step:L}),v(i,0,Q,fe,{src:{buffer:g},dst:{buffer:p}})):(x.copyBufferToBuffer(z,w,p,0,ce),x.copyBufferToBuffer(z,w+ce,g,0,he)),{light:p,surface:g}}S<V.length&&(B(s[0]),h&&v(t,0,u.scale,u.scale),v(a,0,b,k),h=!1);let A=Math.min(...V),N=dn(A),U=yn(A);B(s[1],0,{strength:N}),v(r,1,b,k,{dst:{buffer:T.ping}});let q=T.ping,P=T.pong;for(let L=0;L<U;L++)B(s[2+L],0,{step:L===6?1:1<<L,strength:N}),v(l,2+L,b,k,{src:{buffer:q},dst:{buffer:P}}),[q,P]=[P,q];return B(s[V_],0,{strength:N}),v(c,V_,b,k,{dst:{buffer:q}}),{light:q,surface:T.surface}},release:G,dispose(){G(),s.forEach(x=>x.destroy())}}}var wn=4,N2=[[0,0],[2,2],[2,0],[0,2],[1,1],[3,3],[3,1],[1,3],[1,0],[3,2],[3,0],[1,2],[0,1],[2,3],[2,1],[0,3]],j_=N2.length,kn=`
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

fn reconstruct(uv: vec2f) -> vec4f {
  let size = vec2f(textureDimensions(scene));
  let p = uv * size - .5;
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

@fragment fn reconstructPixel(v: SceneVertex) -> @location(0) vec4f {
  return reconstruct(v.uv);
}

struct ArtworkUpdate {
  phase: vec2u,
  stride: u32,
  cubic: u32,
  shift: vec2f,
}
@group(0) @binding(5) var<uniform> update: ArtworkUpdate;
@group(0) @binding(6) var history: texture_storage_2d<rgba8unorm, write>;

@compute @workgroup_size(8, 8)
fn updateArtwork(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(history);
  let pixel = id.xy * update.stride + update.phase;
  if (any(pixel >= size)) { return; }
  let uv = (vec2f(pixel) + .5) / vec2f(size) + update.shift;
  var color: vec4f;
  if (update.cubic != 0u) {
    color = reconstruct(uv);
  } else {
    color = vec4f(textureSampleLevel(scene, linear, uv, 0.).rgb, 1.);
  }
  textureStore(history, pixel, color);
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
`;async function X_(_,{softwareFinish:e=!1}={}){let n=navigator.gpu,i=await n?.requestAdapter();if(!i)throw new Error("A WebGPU adapter is required for the editor.");let t=i.info?.isFallbackAdapter??i.isFallbackAdapter??!1,{maxStorageBufferBindingSize:a,maxBufferSize:r}=i.limits,l=await i.requestDevice({requiredLimits:{maxStorageBufferBindingSize:a,maxBufferSize:r}}),c=!1;l.lost.then(s=>{c||_(s.message||"The WebGPU device was lost.")});try{let K=function(d,w,b,k){l.queue.writeTexture({texture:d},w,{bytesPerRow:b*4},[b,k])},X=function(d,w){return l.createTexture({size:[d,w],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})},ee=function(d,w,b=I){return l.createBindGroup({layout:d.getBindGroupLayout(0),entries:[{binding:0,resource:b},{binding:1,resource:w.createView()}]})},x=function(d,w,b,k=b){let v=G?.width!==w||G.height!==b;return v&&(G?.destroy(),G=l.createTexture({size:[w,b],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),D=void 0),K(G,d,w,k),v||k===b},F=function(d){let w=d.getContext("webgpu");if(!w)throw new Error("The browser could not create a WebGPU canvas.");w.configure({device:l,format:s,alphaMode:"opaque"});let b,k,v,A,N,U,q,P,L,ae,re,Q,fe,he,ce=0;function Ce(C=!1){C||=P?.width!==d.width||P.height!==d.height;let W=C?void 0:ce;return C||(ce=(ce+1)%j_),he={seed:C,phase:W},W}function y_(C){let{seed:W,phase:be}=he;he=void 0,(P?.width!==d.width||P.height!==d.height)&&(P?.destroy(),P=S.createDrawing(d.width,d.height),A=ee(f,P,V),ae=new WeakMap);let[ve,Ae]=W?[0,0]:N2[be],We=W?1:wn,Ie=new ArrayBuffer(24);new Uint32Array(Ie,0,4).set([ve,Ae,We,Number(fe)]),new Float32Array(Ie,16,2).set(re),L??=l.createBuffer({size:Ie.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l.queue.writeBuffer(L,0,Ie);let Se=ae.get(U);Se?.filter!==Q&&(Se={group:l.createBindGroup({layout:z.getBindGroupLayout(0),entries:[{binding:0,resource:Q},{binding:1,resource:U.createView()},{binding:5,resource:{buffer:L}},{binding:6,resource:P.createView()}]}),filter:Q},ae.set(U,Se));let Ue=C.beginComputePass();Ue.setPipeline(z),Ue.setBindGroup(0,Se.group),Ue.dispatchWorkgroups(Math.ceil(P.width/(We*8)),Math.ceil(P.height/(We*8))),Ue.end()}async function Pe(C){l.pushErrorScope("validation"),l.pushErrorScope("out-of-memory");let W;try{C()}catch(Ae){W=Ae}let[be,ve]=await Promise.all([l.popErrorScope(),l.popErrorScope(),l.queue.onSubmittedWorkDone()]);if(W||be||ve)throw Error((W??be??ve).message)}return{ready(){return N},checkedSubmit:Pe,finishing(){return p},gpuFinish(){return S&&{maxPixels:Math.floor(l.limits.maxStorageBufferBindingSize/16),software:t}},prepareAccumulation(C){return S.prepare(C)},finishAccumulation(C,W,be){let ve=be?.gpu??C.gpu;return q&&(q.width!==ve.width||q.height!==ve.height)&&(q.destroy(),q=void 0),Pe(()=>{q??=S.createDrawing(ve.width,ve.height);let Ae=l.createCommandEncoder(),We=h.resolve(Ae,C,W,be);S.run(Ae,ve,We,q),l.queue.submit([Ae.finish()])})},showAccumulation(C,W,be){return re=W?[(.5*W.step-W.x-.5)/C.width,(.5*W.step-W.y-.5)/C.height]:[0,0],Q=W?.point?V:I,fe=!W,[U,q]=[q,U],Ce(be)},advanceArtwork:Ce,releaseAccumulation(){h?.release()},draw(C,W,be,[ve,Ae,We,Ie]){let{imageWidth:Se,imageHeight:Ue,commands:je,gpu:C_}=C,g_=C.image,n_=l.createCommandEncoder();if(he?y_(n_):P&&(C_||g_)&&(P.destroy(),P=void 0,ae=void 0,ce=0),C_)A=ee(f,S.run(n_,C_));else if(g_)if((!b||b.width!==Se||b.height!==Ue)&&(b?.destroy(),b=X(Se,Ue),k=ee(T,b)),g_&&K(b,g_,Se,Ue),C.nearest)A=ee(f,b,V);else{let d2=Math.max(1,Math.min(Se*2,Math.round(We))),y2=Math.max(1,Math.min(Ue*2,Math.round(Ie)));(v?.width!==d2||v.height!==y2)&&(v?.destroy(),v=l.createTexture({size:[d2,y2],format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}));let w_=n_.beginRenderPass({colorAttachments:[{view:v.createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,1]}]});w_.setPipeline(T),w_.setBindGroup(0,k),w_.draw(3),w_.end(),A=ee(f,v)}let I_=d.width/W,D_=d.height/be,Me=n_.beginRenderPass({colorAttachments:[{view:w.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[.032,.049,.077,1]}]});A&&(Me.setViewport(ve*I_,Ae*D_,We*I_,Ie*D_,0,1),Me.setPipeline(f),Me.setBindGroup(0,A),Me.draw(3)),je?.byteLength&&((!B||B.size<je.byteLength)&&(B?.destroy(),B=l.createBuffer({size:Math.max(je.byteLength,(B?.size??0)*2,16*1024),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),D=void 0),D??=l.createBindGroup({layout:u.getBindGroupLayout(0),entries:[{binding:0,resource:I},{binding:2,resource:G.createView()},{binding:3,resource:{buffer:g}},{binding:4,resource:{buffer:B}}]}),l.queue.writeBuffer(g,0,new Float32Array([W,be,1/I_,1/D_])),l.queue.writeBuffer(B,0,je),Me.setViewport(0,0,d.width,d.height,0,1),Me.setPipeline(u),Me.setBindGroup(0,D),Me.draw(4,je.byteLength/64)),Me.end(),l.queue.submit([n_.finish()]),N=l.queue.onSubmittedWorkDone()},dispose(){w.unconfigure(),b?.destroy(),v?.destroy(),U?.destroy(),q?.destroy(),P?.destroy(),L?.destroy(),b=v=void 0}}},O=function(d,w){l.queue.copyExternalImageToTexture({source:d},{texture:G,origin:[0,w]},[d.width,d.height])},s=n.getPreferredCanvasFormat(),m=l.createShaderModule({code:kn}),y={srcFactor:"one",dstFactor:"one-minus-src-alpha"},[f,u,T,z]=await Promise.all([l.createRenderPipelineAsync({layout:"auto",vertex:{module:m,entryPoint:"sceneVertex"},fragment:{module:m,entryPoint:"scenePixel",targets:[{format:s}]}}),l.createRenderPipelineAsync({layout:"auto",primitive:{topology:"triangle-strip"},vertex:{module:m,entryPoint:"uiVertex"},fragment:{module:m,entryPoint:"uiPixel",targets:[{format:s,blend:{color:y,alpha:y}}]}}),l.createRenderPipelineAsync({layout:"auto",vertex:{module:m,entryPoint:"sceneVertex"},fragment:{module:m,entryPoint:"reconstructPixel",targets:[{format:"rgba8unorm"}]}}),l.createComputePipelineAsync({layout:"auto",compute:{module:m,entryPoint:"updateArtwork"}})]),I=l.createSampler({minFilter:"linear",magFilter:"linear"}),V=l.createSampler({minFilter:"nearest",magFilter:"nearest"}),S,h,p=Promise.resolve();(!t||e)&&(p=((b,k)=>b(l).then(v=>{if(c){v.dispose();return}try{h=k(l),S=v}catch(A){throw v.dispose(),A}}))(U2,T2).catch(b=>console.warn("WebGPU finishing unavailable:",b.message)));let g=l.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),G,D,B;return{attach:F,setAtlas:x,setArt:O,software:t,dispose(){c=!0,h?.dispose(),S?.dispose(),l.destroy()}}}catch(s){throw c=!0,l.destroy(),s}}var zn=`#version 300 es
out vec2 uv;
void main() {
  uv = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(uv * 2. - 1., 0., 1.);
}`,En=`#version 300 es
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
}`,An=`#version 300 es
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
}`,Sn=`#version 300 es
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
}`;function B2(_,e,n){let i=_.createProgram();try{for(let[t,a]of[[_.VERTEX_SHADER,e],[_.FRAGMENT_SHADER,n]]){let r=_.createShader(t);_.shaderSource(r,a),_.compileShader(r);let l=_.getShaderParameter(r,_.COMPILE_STATUS),c=l?"":_.getShaderInfoLog(r);if(l&&_.attachShader(i,r),_.deleteShader(r),!l)throw Error(c||"Could not compile the display shader.")}if(_.linkProgram(i),!_.getProgramParameter(i,_.LINK_STATUS))throw Error(_.getProgramInfoLog(i)||"Could not link the display shaders.");return i}catch(t){throw _.deleteProgram(i),t}}function Y_(_){let e,n,i,t,a,r,l,c,s,m=0,y=0,f=new Set;function u(){let h=e.createTexture();return e.bindTexture(e.TEXTURE_2D,h),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),h}function T(h,p,g=null){e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,h,p,0,e.RGBA,e.UNSIGNED_BYTE,g)}function z(h){let p=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,p),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,h,0),e.bindFramebuffer(e.FRAMEBUFFER,null),p}function I(h){h.preventDefault(),_("The WebGL2 device was lost.")}function V(h){if(n=h,e=n.getContext("webgl2",{alpha:!1,antialias:!1}),!e)throw Error("The editor requires WebGPU or WebGL 2.");n.addEventListener("webglcontextlost",I),r=B2(e,zn,En),l=B2(e,An,Sn),c=e.getUniformLocation(r,"reconstruct"),s=e.getUniformLocation(l,"extent"),i=u(),m=y=0,t=e.createBuffer(),a=e.createVertexArray(),e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,t);for(let p=0;p<5;++p)e.enableVertexAttribArray(p),e.vertexAttribDivisor(p,1);for(let p=0;p<3;++p)e.vertexAttribPointer(p,4,e.FLOAT,!1,64,p*16);e.vertexAttribIPointer(3,2,e.UNSIGNED_INT,64,48),e.vertexAttribPointer(4,2,e.FLOAT,!1,64,56),e.bindVertexArray(null)}function S(h){let p=h!==n,g={scene:u(),reconstruction:u()};g.reconstructionBuffer=z(g.reconstruction);let G,D,B,K,X,ee=!1,x,F,O,d,w,b;if(p&&(b=h.getContext("2d"),!b))throw Error("Could not draw to the export canvas.");function k(A){A&&e.deleteSync(A)}let v={async ready(){for(;X&&e.clientWaitSync(X,0,0)===e.TIMEOUT_EXPIRED;)await new Promise(A=>requestAnimationFrame(A));k(X),X=null},draw(A,N,U,[q,P,L,ae]){let{image:re,imageWidth:Q,imageHeight:fe,commands:he}=A,ce=Math.max(1,Math.min(Q*2,Math.round(L))),Ce=Math.max(1,Math.min(fe*2,Math.round(ae))),y_=ce!==B||Ce!==K;if(e.useProgram(r),e.disable(e.BLEND),e.bindVertexArray(null),re){let Pe=new Uint8Array(re);e.bindTexture(e.TEXTURE_2D,g.scene),G!==Q||D!==fe?(T(Q,fe,Pe),G=Q,D=fe):e.texSubImage2D(e.TEXTURE_2D,0,0,0,Q,fe,e.RGBA,e.UNSIGNED_BYTE,Pe),ee=!!A.nearest;let C=ee?e.NEAREST:e.LINEAR;e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,C),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,C)}if(y_&&(e.bindTexture(e.TEXTURE_2D,g.reconstruction),T(ce,Ce),B=ce,K=Ce),!ee&&(re||y_)&&(e.bindFramebuffer(e.FRAMEBUFFER,g.reconstructionBuffer),e.viewport(0,0,ce,Ce),e.bindTexture(e.TEXTURE_2D,g.scene),e.uniform1i(c,1),e.drawArrays(e.TRIANGLES,0,3)),p&&(O!==N||d!==U)&&(x&&(e.deleteFramebuffer(F),e.deleteTexture(x)),x=u(),T(N,U),F=z(x),O=N,d=U,w=new Uint8ClampedArray(N*U*4)),e.bindFramebuffer(e.FRAMEBUFFER,p?F:null),e.clearColor(.032,.049,.077,1),e.clear(e.COLOR_BUFFER_BIT),e.viewport(Math.round(q),Math.round(U-P-ae),Math.round(L),Math.round(ae)),e.bindTexture(e.TEXTURE_2D,ee?g.scene:g.reconstruction),e.uniform1i(c,0),e.drawArrays(e.TRIANGLES,0,3),he?.byteLength&&(e.useProgram(l),e.bindVertexArray(a),e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Uint8Array(he),e.STREAM_DRAW),e.bindTexture(e.TEXTURE_2D,i),e.uniform2f(s,N,U),e.viewport(0,0,N,U),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,he.byteLength/64),e.bindVertexArray(null)),p){let Pe=new Uint8Array(N*U*4);e.readPixels(0,0,N,U,e.RGBA,e.UNSIGNED_BYTE,Pe),e.bindFramebuffer(e.FRAMEBUFFER,null);let C=N*4;for(let W=0;W<U;++W)w.set(Pe.subarray((U-1-W)*C,(U-W)*C),W*C);h.width!==N&&(h.width=N),h.height!==U&&(h.height=U),b.putImageData(new ImageData(w,N,U),0,0);return}k(X),X=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),e.flush()},dispose(){f.delete(v)&&(k(X),X=null,e.deleteFramebuffer(g.reconstructionBuffer),e.deleteTexture(g.scene),e.deleteTexture(g.reconstruction),x&&(e.deleteFramebuffer(F),e.deleteTexture(x)),p||n.removeEventListener("webglcontextlost",I))}};return f.add(v),v}return{attach(h){return e||V(h),S(h)},setArt(h,p){e.bindTexture(e.TEXTURE_2D,i),e.texSubImage2D(e.TEXTURE_2D,0,0,p,e.RGBA,e.UNSIGNED_BYTE,h)},setAtlas(h,p,g,G=g){e.bindTexture(e.TEXTURE_2D,i);let D=m!==p||y!==g;return D&&(T(p,g),m=p,y=g),e.texSubImage2D(e.TEXTURE_2D,0,0,0,p,G,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(h)),D||G===g},dispose(){if(e){for(let h of[...f])h.dispose();e.deleteTexture(i),e.deleteBuffer(t),e.deleteVertexArray(a),e.deleteProgram(r),e.deleteProgram(l),n.removeEventListener("webglcontextlost",I)}}}}var te=document.documentElement,we=document.querySelector(".editor"),R=document.querySelector("canvas"),Qe=document.querySelector(".controls"),J=Qe.querySelector("input"),ne=document.createElement("input");ne.type="range";ne.min="0";ne.max="1";ne.hidden=!0;ne.setAttribute("aria-label","Focus distance");ne.addEventListener("input",()=>_e({focusPosition:ne.valueAsNumber}));Qe.append(ne);var $e=document.querySelector(".editor-title"),Un=document.querySelector(".safe-area"),Mn=document.querySelector(".editor-status"),ie=document.querySelector("#upgrade");var r2=de,Be=new URLSearchParams(location.search),J_=Be.get("profile")==="1",f2=Be.get("measure")==="1",Rn=Be.get("backend")??"auto",x_=!0,Tn=-1,F_=0,U_="";te.dataset.uiTheme=G_[F_];var j,ue,H;var Ye,Z_,o,Y,ge=!1,E=!1;var I2,Je=!1,xe,A_,Le=0,Nn,S_,a_,P2,e2,_2,M_,R_,le=[],Te,Ge,D2=0,c_=1,L2=2,T_=3,Bn=4,u_=5,qe=new Map,l_=new Set,G2=!1,n2=!1,W2=new Map([["Escape",0],["ArrowUp",1],["ArrowDown",2],["Tab",3],["Enter",4],[" ",4],["ArrowLeft",5],["ArrowRight",6]]),o_,$_=0,F2=0,r_=!1,f_=typeof navigator.getGamepads=="function",Pn=matchMedia("(pointer: coarse)"),i_=document.querySelector(".editor-progress"),Ee,$,q2,Wn=0,Ze=0,se=!1,s_=!1,p_,Oe;function c2(_=o){if(!i_||!_)return;let e=Ee?.version===_.artVersion?Ee:void 0,n=!!e&&!e.more;te.dataset.previewSamples=String(e?.samples??0),te.dataset.previewSettled=String(n);let i=n?1:Math.min(.99,e?.progress??0);i_.style.setProperty("--progress",String(i)),i_.classList.toggle("indeterminate",!e?.progress&&!n),i_.classList.toggle("active",!n&&!se)}function t2(_,e,n,i){Ee={version:_.artVersion,samples:e,more:n,progress:i},!n&&Ze&&(Ze=0,oe("")),c2(_)}function pe(_,e,n){let i,t=new Promise((a,r)=>{let l=()=>{!E&&(document.hidden||ie?.open)?i=setTimeout(l,e):r(Error(n))};i=setTimeout(l,e)});return Promise.race([_,t]).finally(()=>clearTimeout(i))}function oe(_){Mn.textContent=_}function V2(){return""}function H_(_,[e,n,i,t]){let a=`${e}px,${n}px,${i}px,${t}px`;_.dataset.bounds!==a&&(_.dataset.bounds=a,_.style.cssText=`left:${e}px;top:${n}px;width:${i}px;height:${t}px`)}var Ve=new Map,He=0,ke=0,N_=0,Z,m_=0,u2=0,Ke=matchMedia("(prefers-reduced-motion: reduce)");function o2(_,e){let{pixelWidth:n,pixelHeight:i,rect:t}=_.view,a=!1;H.draw(_,n,i,t)}function s2(_,e,n=performance.now(),i){let{pixelWidth:t,pixelHeight:a,width:r,height:l}=_.view,c=_.commands;if(c&&_.appearance<2&&(He||ke||m_)){let s=t/r,m=a/l,y;for(let{id:f,box:u,state:T,visual:z}of _.controls){if(!z||T===2)continue;let I=f+1,V=I===ke,S=I===He,h=I===m_;if(!V&&!S&&!h)continue;y||(c=c.slice(0),y=new Float32Array(c));let[p,g]=z,G=z[19],D=T===1?4:0,B=V?2:D||(S?1:0),K=(z[14+B]-z[14+D])/16,X=(z[2+2*B]-z[2+2*D])/z[12],ee=(z[3+2*B]-z[3+2*D])/z[13],x=Math.min(1,Math.max(0,(n-u2)/120)),F=V?1:h&&!Ke.matches?(1-x)**2*Math.cos(2*Math.PI*x):0,O=Ke.matches?1:1-.06*F,d=Ke.matches?0:(2*F-(S&&!V?1:0))*m,w=(u[0]+u[2]/2)*s,b=(u[1]+u[3]/2)*m;for(let k=0;k<g;k++){let v=(p+k)*16;for(let A of[0,2])y[v+A]=w+(y[v+A]-w)*O,y[v+A+1]=b+(y[v+A+1]+(k<G?0:K)-b)*O+d,k<G&&(y[v+4+A]+=X,y[v+5+A]+=ee);y[v+14]*=O}}}o2({..._,commands:c,...!e&&{image:null,buffer:null,gpu:null}},i)}function j2(_){N_=0,!(!Z||E||Z.appearance>1||!Z.commands)&&((_-u2>=120||Ke.matches)&&(m_=0),s2(Z,!1,_),m_&&(N_=requestAnimationFrame(j2)))}var M,B_,h_,ze,ye,Ne,b_=!0;function i2(_,e,n,i,t){let a=e?.shown,r=a?.samples??_.previewSamples,l=a?.more??_.moreSamples;if(!f2)return;let c=a?.phase?.gpu??e?.gpu??_.gpu,s={receivedAt:n,submittedAt:performance.now(),scene:e?.scene??_.scene,revision:e?.revision??_.revision,samples:r,more:l,workers:e?.workers??_.traceWorkers,width:c?.width??_.imageWidth,height:c?.height??_.imageHeight,viewport:[_.view.pixelWidth,_.view.pixelHeight],gpu:!!c,nearest:!!a?.phase?.point||!!_.nearest,traceMs:_.traceMs,passMs:_.passMs,copyMs:_.copyMs,finishMs:_.finishMs,gpuBuffers:c?.bufferBytes,...e&&{accumulation:e.id,progress:a.progress,firstPhase:!!a.phase,phaseStride:a.phase?.step,ditherPhase:a.ditherPhase,sweep:a.sweep,offscreenMs:a.offscreenMs,grid:[e.width,e.height],job:[e.width/e.scale,e.height/e.scale]}};Promise.resolve(t??H.ready?.()).then(()=>requestAnimationFrame(()=>{window.dispatchEvent(new CustomEvent("snowman-artwork",{detail:{...s,at:performance.now(),finishAndPaintMs:performance.now()-i}}),()=>{})}),()=>{})}function X2(_){if(H.checkedSubmit)return H.checkedSubmit(_);if(_(),R.getContext("webgl2")?.getError())throw Error("The graphics device could not present the artwork.");return H.ready?.()}function Fn(_,e){let n=performance.now(),i=()=>{_.commands&&_.appearance<2?s2(_,!0):o2(_)};if((_.image||_.gpu)&&!_.moreSamples){let t=X2(i);return pe(t,12e4,"Artwork presentation timed out.").then(()=>{if(!E){if(Oe)throw Oe;t2(_,_.previewSamples,!1,1),i2(_,void 0,e,n,!0)}})}i(),(_.image||_.gpu)&&(t2(_,_.previewSamples,_.moreSamples,_.previewSettled?_.previewSamples/_.sampleTarget:0),i2(_,void 0,e,n))}function e_(_,e=M){E||e!==M||!b_||(b_=!1,M=ze=ye=void 0,Ne?Ne.reject(_):$?$.failure=_:d_(_)&&me(0))}function Fe(){E||document.hidden||ie?.open||(Z?.accumulationId&&!B_&&(ze||ye?.acc.id===Z.accumulationId)&&(B_=requestAnimationFrame(On)),!ze&&!h_&&M?.batches.length&&In())}function On(){if(B_=void 0,!(E||document.hidden||ie?.open)&&Z?.accumulationId)try{Cn()}catch(_){e_(_)}}function Cn(){let _;if(ze){_=ze;let{acc:e,last:n,phase:i}=_;if(e===M&&e.id!==Z.accumulationId)return;ze=void 0;let{pixelWidth:t,pixelHeight:a}=Z.view;if(e!==M||e.id!==Z.accumulationId||e.viewport[0]!==t||e.viewport[1]!==a){Fe();return}if(e.opening&&!e.shown&&i){Fe();return}_.ditherPhase=H.showAccumulation(e,i),!n.more&&e===M&&_.ditherPhase!==void 0&&(ye=_,_.remaining=j_-1)}else ye&&Z.accumulationId===ye.acc.id&&(_=ye,_.sweep=!0,_.ditherPhase=H.advanceArtwork(),(--_.remaining===0||_.ditherPhase===void 0)&&(ye=void 0));if(_){let{acc:e,last:n,started:i,readyAt:t,phase:a,ditherPhase:r,sweep:l}=_,{samples:c,progress:s,receivedAt:m}=n;e.shown={samples:c,more:n.more||ye===_||!e.fine,progress:s,receivedAt:m,phase:a,ditherPhase:r,sweep:l,offscreenMs:t-i};let y=Z,f=e.shown,u=()=>{y.commands&&y.appearance<2?s2(y,!1,void 0,_):o2({...y,image:null,buffer:null,gpu:null},_)};e.lastWork=performance.now();let T=z=>{E||e!==M||e.id!==Z?.accumulationId||(t2(y,c,f.more,s),i2(y,e,m,i,z),Ne?.resolve(!0),me(0))};f.more?(u(),T()):(e.committing=!0,pe(X2(u),12e4,"Artwork presentation timed out.").then(()=>{e.committing=!1,T(!0)}).catch(z=>e_(z,e)))}Fe()}function In(){let _=M,e=_.batches.splice(0),n=e.at(-1),i=performance.now(),t=Math.min(8,_.scale),a,r=_.opening?_.completePhases<t*t:!_.shown;if(n.more&&r){let s=_.coarse.findLast(({factor:m})=>m===1||m*m<=_.completePhases);if(s){let{x:m,y}=_.completePhases?{x:0,y:0}:n;a={x:m,y,step:_.scale/s.factor,gpu:s.gpu,point:_.opening}}}h_=!0;let l=H,c=pe(l.finishAccumulation(_,e,a),12e4,"Artwork finishing timed out.");j.worker.postMessage({type:"accumulation-consumed",id:_.id,tickets:e.map(s=>s.ticket)}),c.then(()=>{_===M&&(ze={acc:_,last:n,started:i,phase:a,readyAt:performance.now()})},s=>e_(s,_)).finally(()=>{h_=!1,!M&&!E&&l===H&&l.releaseAccumulation(),Fe()})}function Dn(_){if(E||M?.id!==_.id)return;let e=performance.now();if(M.lastWork=e,M.batches.push({..._,receivedAt:e}),M.opening)for(M.receivedPhases[_.phaseIndex]=!0;M.receivedPhases[M.completePhases];)M.completePhases++;let{samples:n,more:i,progress:t,timings:a}=_;f2&&window.dispatchEvent(new CustomEvent("snowman-cell",{detail:{id:_.id,revision:M.revision,receivedAt:e,samples:n,more:i,progress:t,...a,relayMs:performance.timeOrigin+e-a.postedAt}})),Fe()}var K_=0;function t_(_,e){if(He===_&&ke===e)return;let n=[He,ke,_,e].some(t=>t&&!Z?.controls?.some(a=>a.id+1===t&&a.visual));ke&&ke!==e&&(m_=ke,u2=performance.now()),He=_,ke=e;let i=Z?.appearance<2&&Z.commands;i&&!N_&&(N_=requestAnimationFrame(j2)),!(i&&!n||G_[F_]==="classic"||K_||ge||E)&&(K_=requestAnimationFrame(()=>{K_=0,!(ge||E||I2||ie?.open)&&(le.at(-1)?.controlVisual||le.push({controlVisual:!0}),h2())}))}function Y2(_){_.disabled=_.dataset.disabled==="true",ge?_.setAttribute("aria-disabled","true"):_.removeAttribute("aria-disabled")}function P_(_){ge=_;for(let e of Ve.values())Y2(e)}function Q_(_){Qe.toggleAttribute("data-scroll-list",!!_.scrollList);let e=new Set;for(let n of _.controls){let i=Ve.get(n.id);if(!i){i=document.createElement("button"),i.type="button";let t=n.id+1;i.addEventListener("pointerenter",a=>{a.pointerType!=="touch"&&t_(t,ke)}),i.addEventListener("pointerleave",()=>t_(0,0)),i.addEventListener("pointerdown",()=>t_(t,t)),i.addEventListener("pointerup",a=>t_(a.pointerType==="touch"?0:t,0)),i.addEventListener("pointercancel",()=>t_(0,0)),i.addEventListener("click",()=>{K2(n.id)}),i.addEventListener("focus",()=>{i.dataset.scrolledOut==="true"&&_e({reveal:n.id})}),Ve.set(n.id,i),Qe.insertBefore(i,J)}i.textContent!==n.label&&(i.textContent=n.label),H_(i,n.box),i.dataset.scrolledOut=String(n.box[3]===0),i.hidden=!1,i.dataset.disabled=String(n.state===2),Y2(i),n.state===1?i.setAttribute("aria-pressed","true"):i.removeAttribute("aria-pressed"),e.add(n.id)}for(let[n,i]of Ve)i.hidden=!e.has(n);if(ne.hidden=!_.focusSlider,_.focusSlider&&(H_(ne,_.focusSlider.box),ne.step=String(Number(_.focusSlider.step.toPrecision(3))),ne.style.setProperty("--focus-knob",`${_.focusSlider.box[3]*.5}px`),le.some(n=>n.focusPosition!==void 0)||(ne.valueAsNumber=_.focusSlider.position),ne.setAttribute("aria-valuetext",`${Number(_.focusSlider.distance.toPrecision(3))} m`)),_.cameraMenu&&_.cameraFocus&&Ve.get(_.cameraFocus-1)?.focus({preventScroll:!0}),_.focusOpen&&_.cameraFocus!==F2&&(_.focusSlider?.focused?ne:Ve.get(_.cameraFocus-1))?.focus({preventScroll:!0}),F2=_.focusOpen?_.cameraFocus:0,_.field){let n=J.hidden;H_(J,_.field),J.hidden=!1,J.inputMode=_.numericField?"numeric":"text",J.setAttribute("aria-label",_.numericField===2?"Full circle in seconds":_.numericField?"Duration in seconds":"Card text"),J.setAttribute("aria-invalid",String(_.textError)),n&&(J.value=_.draft,J.focus(),J.select())}else J.hidden=!0,J.value=""}function $2(){let _=e2,e=Math.max(1,Math.round(_.width)),n=Math.max(1,Math.round(_.height)),i=[M_.width-1,M_.height-1,R_.width-1,R_.height-1],t=0;i[1]=Math.min(n,Math.max(i[1],t));let a=Math.min(devicePixelRatio,2,4096/Math.max(e,n));return{width:e,height:n,insets:i,headerHeight:Math.max(0,t),scale:a,touch:Pn.matches,touchUsed:G2,keyboardUsed:n2,reducedMotion:Ke.matches,titleSize:_2}}function Ln(_){return E?Promise.reject(new Error("The editor has closed.")):Y?Promise.reject(new Error("The renderer is already drawing.")):new Promise((e,n)=>{Y={frame:_,resolve:e,reject:n};{_.version=++Wn;let i=Math.max(12e4,Math.min(3e5,6*(o?.passMs||0)));p2(Y,i)}j.resume()})}function p2(_,e){clearTimeout(_.timer),_.timer=setTimeout(()=>{if(!(E||Y!==_)){if(document.hidden||ie?.open){p2(_,e);return}Y=void 0,_.reject(Error("Preview rendering timed out."))}},e)}function Gn({buffer:_,width:e,height:n,rows:i}){ue.setAtlas(_,e,n,i)&&(U_=0)}async function O2(_){if(_.atlas&&Gn(_.atlas),_.themeDensity&&U_!==_.themeFile){try{let e=new URL(`./theme/${_.themeFile}`,import.meta.url),n=await fetch(e,{signal:AbortSignal.timeout(3e4)});if(!n.ok)throw new Error(`HTTP ${n.status}`);let i=await createImageBitmap(await n.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"});try{ue.setArt(i,_.themeRow)}finally{i.close()}}catch(e){if(E)throw e;return console.warn(`Interface artwork ${_.themeFile} unavailable; using Classic:`,e.message),j.worker.postMessage({type:"classic-appearance"}),!1}U_=_.themeFile}return te.dataset.uiTheme=_.themeKey,te.dataset.uiTypeface=_.typefaceAsset||"",F_=_.appearance,!0}async function __(_={}){let e=$={phase:"render",options:_};try{for(;;)try{e.phase="render",e.failure=void 0,Oe&&await Yn(),s_&&(await H2(),e.options.action&&await W_({gpuFinish:!1,checkpoint:!0}));let n=await W_(e.options);if(e.failure)throw e.failure;return e.phase="committed",n}catch(n){if(E)throw n;if(!d_(n))throw Error("The preview could not finish. Change the view to retry.");e.phase="retrying",e.options={...e.options,...!o&&{settle:!0}}}}finally{$===e&&($=void 0)}}function d_(_){if(console.warn("Preview attempt failed:",$?.phase??"accumulation",_.message),s_=!0,M=ze=ye=void 0,++Ze<3)return oe("Retrying preview\u2026"),!0;se=!0,oe("The preview could not finish. Change the view to retry."),c2();let e=j;return j=void 0,e?.destroy(),!1}async function H2(){let _=j;if(j=void 0,await _?.destroy(),h_||H?.releaseAccumulation?.(),E)throw Error("The editor has closed.");U_="",await pe(Z2(!1),12e4,"Preview startup timed out."),s_=!1,p_&&j.worker.postMessage(p_)}async function W_(_={}){let e=!o,n=o,i=o?.cameraMenu||o?.focusOpen,t=await Ln({view:$2(),hoverControl:He,pressedControl:ke,fadeRocks:!!o&&!o.rocks&&!!_.action,gpuFinish:b_&&H?.gpuFinish?.(),measure:f2,..._});{if(t.snapshot&&(q2=t.snapshot,_.action&&$)){let{action:s,...m}=$.options;$.options=m}let c=$?.phase==="superseded";if($&&($.phase="present",$.failure))throw $.failure;if(!t.accumulationId&&!t.image&&!t.gpu&&!c){if(_.refine&&t.moreSamples)throw Error("Preview refinement returned without new artwork.");if(!t.moreSamples&&(Ee?.version!==t.artVersion||Ee.more))throw Error("Completed artwork was not delivered.")}}let a=performance.now();if(t.profile){for(let[c,s]of[["coordinator",t.profile.coordinator],...t.profile.trace.map((m,y)=>[`trace-${y}`,m])])for(let{name:m,time:y}of s)performance.mark(`snowman:${c}:${m.slice(8)}`,{startTime:y-performance.timeOrigin});e&&performance.mark("snowman:first-reply")}if(o=t,t.cameraDraft)try{localStorage.setItem(L_,JSON.stringify(t.cameraDraft))}catch{}{let c=()=>{e&&(o=void 0);let{action:f,...u}=_;return W_({...u,redrawArtwork:!0})};if(e){if(!await O2(t))return c();if(await new Promise(f=>setTimeout(f,0)),E)return t;Q_(t)}if(e&&!document.hidden&&await new Promise(f=>requestAnimationFrame(f)),E)return t;if(!e&&!await O2(t))return c();if(Oe)throw Oe;let{pixelWidth:s,pixelHeight:m}=t.view,y=R.width!==s||R.height!==m;if(R.width!==s&&(R.width=s),R.height!==m&&(R.height=m),Z=t,e&&t.accumulationId){Ne=Promise.withResolvers();try{if(!M)throw Error("Artwork setup was unavailable.");Fe(),await pe(Ne.promise,12e4,"First artwork presentation timed out.")}catch(f){throw f}finally{Ne=void 0}}else if(!t.cameraMove||y){let f=()=>Fn(t,a);if(n&&!n.rocks&&t.rocks&&!t.accumulationId&&!Ke.matches&&!document.hidden)if(document.startViewTransition){let u=document.startViewTransition(f);await pe(u.updateCallbackDone,12e4,"Artwork presentation timed out."),await pe(u.finished,5e3,"Artwork transition timed out.").catch(()=>u.skipTransition())}else{await f();let u=R.animate([{opacity:.65},{opacity:1}],{duration:180,easing:"ease-out"});await pe(u.finished,5e3,"Artwork transition timed out.").catch(()=>u.cancel())}else await f()}if(E)return t;M&&!t.accumulationId&&(t.image||t.gpu)&&(M=ze=ye=void 0,h_||H.releaseAccumulation?.()),t.accumulationId&&!M?.shown&&(te.dataset.previewSettled="false"),c2(t),$e&&($e.style.visibility=t.titleTop==null?"hidden":"",t.titleTop!=null&&($e.style.top=`${t.titleTop}px`)),t.profile&&e&&performance.mark("snowman:first-submit")}let r=x_&&!e&&!_.refine&&(!t.cameraMove||_.action?.id!==void 0),l=t.field&&J.hidden;return r&&!l&&Q_(t),i&&!t.cameraMenu&&!t.focusOpen&&!t.field&&R.focus({preventScroll:!0}),e&&!document.hidden&&await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),r&&l&&Q_(t),t.profile&&e&&performance.mark("snowman:first-present"),te.dataset.state="drawn",te.dataset.scene=r2[t.scene],te.dataset.daylight=String(t.daylight),te.dataset.revision=String(t.revision),(t.cameraInteracting||f_&&(r_||t.cameraMenu||t.focusOpen))&&(o_??=requestAnimationFrame(O_)),Fe(),t}async function K2(_,e){let n=Ve.get(_);if(E||ge||n?.disabled||te.dataset.state!=="drawn")return;if(se&&b2(),n?.textContent==="Image"||n?.textContent==="Render video"){ie.showModal();return}if(n?.textContent==="Privacy policy"||n?.textContent==="Support"){let a=n.textContent==="Support"?"support":"privacy";window.open(new URL(`./${a}.html`,location.href),"_blank","noopener");return}let i={id:_,...e},t;if(_===o?.done){if(new TextEncoder().encode(J.value).length>=128){J.setAttribute("aria-invalid","true"),oe("That text is too long.");return}i.text=J.value}n?.textContent&&r2.includes(n.textContent)&&oe("Drawing scene\u2026"),P_(!0);try{Te&&await Te,xe&&(m2(),await xe);let a=await __({action:i});a.textError?(oe(a.numericField?"Enter whole seconds from 1 to 300.":"Use one non-empty line for overlay text. Candle greetings must fit the available letters."),J.focus()):a.upgradeOffer?ie.showModal():oe(V2())}catch(a){oe(a.message)}finally{P_(!1),me()}}function m2(){if(!xe||!Y?.frame.refine)return;let{refine:_,...e}=Y.frame;Y.frame=e,j.worker.postMessage({type:"cancel"}),$.phase="superseded",p2(Y,8e3)}function _e(_){if(E||!o||o.field&&_.pointer!==u_||I2)return;if(se){if(_.cameraTick||_.pointer===u_)return;b2()}let e=le.at(-1);if(_.pointer===c_&&e?.pointer===c_&&_.contact===e.contact)le[le.length-1]=_;else if(_.focusPosition!==void 0&&e?.focusPosition!==void 0)le[le.length-1]=_;else if(_.pointer===T_&&e?.pointer===T_)e.wheel+=_.wheel;else{if(_.cameraTick&&(e?.cameraTick||Te))return;le.push(_)}h2()}function v_(_){let e=R.getBoundingClientRect();return{x:_.clientX-e.left,y:_.clientY-e.top}}function Re(_,e,n=0){_e({pointer:_,...v_(e),wheel:n,contact:e.pointerType==="touch"?e.pointerId:0})}function O_(){if(o_=void 0,!(E||document.hidden)){if((r_||o?.cameraMenu||o?.focusOpen)&&f_){let _;try{_=Array.from(navigator.getGamepads()).find(t=>t?.mapping==="standard")}catch{f_=!1}r_=!!_;let e=[1,12,13,14,15,0,3].reduce((t,a,r)=>t|(_?.buttons[a]?.pressed?1<<r:0),0),n=e&~$_;$_=e;let i=[0,1,2,5,6,4];if(o?.cameraMenu||o?.focusOpen){let t=i.find((a,r)=>n&1<<r);t!==void 0&&_e({menuKey:t})}else o&&n&1<<i.length&&_e({menuKey:7})}else $_=0;o?.cameraInteracting&&_e({cameraTick:!0}),(o?.cameraInteracting||f_&&(r_||o?.cameraMenu||o?.focusOpen))&&(o_=requestAnimationFrame(O_))}}window.addEventListener("gamepadconnected",()=>{f_&&(r_=!0,o_??=requestAnimationFrame(O_))});function C2(_){let e=_.type==="keydown",n=_.key.toUpperCase(),i=_.key==="Shift"?0:n.length===1&&o?.cameraBindings.slice(0,-1).includes(n)?n.charCodeAt(0):void 0;if(!e&&i!==void 0&&l_.delete(i)){_.preventDefault(),_e({cameraKey:i,down:!1});return}if(!o||ie?.open)return;let t=e&&!n2;if(t&&(n2=!0),o.field)return;if(o.menuOpen){e&&_.key==="Escape"&&(_.preventDefault(),_e({menuKey:0}));return}let a=document.activeElement;if(e&&a!==R&&!Qe.contains(a)){t&&o.freeCamera&&_e({controlVisual:!0});return}if(o.cameraMenu&&e&&W2.has(_.key)){_.preventDefault(),_e({menuKey:W2.get(_.key),reverse:_.shiftKey});return}if(e&&!_.repeat&&!_.ctrlKey&&!_.metaKey&&!_.altKey&&n===o.cameraBindings.at(-1)){_.preventDefault(),_e({menuKey:7});return}if(o.focusOpen){e&&_.key==="Escape"&&(_.preventDefault(),_e({menuKey:0}));return}if(o.freeCamera){if(i===void 0||_.ctrlKey||_.metaKey||_.altKey){t&&_e({controlVisual:!0});return}_.preventDefault(),!(!e||l_.has(i))&&(l_.add(i),_e({cameraKey:i,down:!0}))}}function h2(){Te||ge||E||!le.length||te.dataset.state!=="drawn"||se||document.hidden||ie?.open||(Te=(async()=>{for(;le.length&&!E&&!ge&&!ie?.open;){if(xe){m2(),await xe;continue}(await __({action:le.shift()})).upgradeOffer&&ie.showModal()}})().catch(_=>oe(_.message)).finally(()=>{Te=void 0,me()}))}function qn(){if(!(!Je||ge||Te||E||!o)){if(xe){m2();return}te.dataset.state==="drawn"&&(Je=!1,P_(!0),__().catch(_=>oe(_.message)).finally(()=>{P_(!1),me()}))}}function a2(){let _=o?.view,{width:e,height:n,scale:i,insets:t,titleSize:a}=$2();(!x_||!_||_.width!==e||_.height!==n||_.scale!==i||t.some((r,l)=>r!==_.insets[l])||a.some((r,l)=>r!==_.titleSize?.[l]))&&(Je=!0,se&&b2(),me())}function Q2(){Z_=matchMedia(`(resolution: ${devicePixelRatio}dppx)`),Z_.addEventListener("change",J2,{once:!0})}function J2(){Q2(),a2()}function Vn(){let _=o&&!se&&(o.accumulationId?o.moreSamples&&!!M:Ee?.version!==o.artVersion||Ee.more);return!E&&!ge&&!Te&&!le.length&&!Je&&!document.hidden&&_&&!o.field&&!o.cameraInteracting&&!ie?.open}function jn(){let _=()=>!E&&j&&te.dataset.state==="drawn"&&!se&&!ge&&!Je&&!document.hidden&&o?.scene===0&&!o.field&&!ie?.open;if(P2||S_||a_||Be.get("scene-cache")==="off"||!_())return;let e=()=>{a_=void 0,_()&&(P2=!0,j.worker.postMessage({type:"prewarm-forest"}))};S_=setTimeout(()=>{S_=void 0,_()&&(globalThis.requestIdleCallback?a_=requestIdleCallback(e):e())},700)}function b2(){se=!1,Ze=0,Le=0}function me(_=450){if(E||document.hidden||ie?.open)return;if(jn(),Fe(),o?.cameraInteracting&&!o.field&&!se&&(o_??=requestAnimationFrame(O_)),se||(h2(),qn()),M&&!M.committing&&M.shown?.more!==!1&&performance.now()-M.lastWork>12e4){e_(Error("No new preview samples arrived."));return}if(s_&&!se&&!$&&!xe&&!Te&&!ge){xe=__({refine:!0,checkpoint:!0}).catch(n=>oe(n.message)).finally(()=>{xe=void 0,me(0)});return}if(Vn()?!xe&&!$&&(Le||=performance.now()+_,performance.now()>=Le&&(Le=0,xe=__({refine:!0}).catch(n=>{}).finally(()=>{xe=void 0,me(0)}))):Le=0,o&&!se&&(s_||Je||le.length||o.cameraInteracting||Ee?.version!==o.artVersion||Ee.more)&&!A_){let n=Le?Math.max(0,Le-performance.now()):250;A_=setTimeout(()=>{A_=void 0,me(0)},Math.min(250,n))}}J.addEventListener("keydown",_=>{_.isComposing||(_.key==="Enter"||_.key==="Escape")&&(_.preventDefault(),K2(_.key==="Enter"?o.done:o.cancel))});function v2(){M&&(M.lastWork=performance.now()),me()}document.addEventListener("visibilitychange",v2);addEventListener("pageshow",v2);ie.addEventListener("close",v2);function x2(){Ye?.disconnect(),Z_?.removeEventListener("change",J2),clearTimeout(A_),clearTimeout(S_),Ne?.resolve(!1),cancelAnimationFrame(B_),a_&&cancelIdleCallback(a_),clearTimeout(Y?.timer),Y?.reject(new Error("The editor has closed.")),Y=void 0,j?.destroy(),H?.dispose(),ue?.dispose()}function Xn(_){E||(E=!0,te.dataset.state="error",i_?.classList.remove("active"),oe(_),Qe.hidden=!0,x2())}addEventListener("pagehide",({persisted:_})=>{_||(E=!0,x2())});function Z2(_){return new Promise((e,n)=>{let i=j=new k_(R,new URL("./cottage-worker.mjs",import.meta.url),{presenter:{submit(){}},frameInput:()=>Y.frame,onStatus(a){if(!(E||j!==i)){if(a.type==="ready")Nn=[a.width,a.height],j.resize(a.width,a.height),e();else if(a.type==="frame"){j.stop();let r=Y;Y=void 0,clearTimeout(r?.timer),r?.resolve(a)}}},onError(a){if(E||j!==i)return;let r=Y;Y=void 0,clearTimeout(r?.timer),r?r.reject(Error(a)):i.ready?d_(Error(a))&&me(0):n(Error(a))}});j.worker.addEventListener("message",({data:a})=>{if(!(E||j!==i))if(a.type==="accumulation"){if(b_){ye=ze=void 0,M={...a,batches:[],receivedPhases:[],completePhases:0,lastWork:performance.now()};try{M.gpu=H.prepareAccumulation(a.gpu)}catch(r){e_(r)}}}else a.type==="accumulation-failed"&&M?.id===a.id?e_(Error("No artwork was received.")):a.type==="cell"&&Dn(a)});let t;try{t=JSON.parse(localStorage.getItem(L_))}catch{}j.init({editor:x_,software:_,appearance:F_,typeface:Tn,cameraDraft:t,concurrency:navigator.hardwareConcurrency,profile:J_,uncachedScene:Be.get("scene-cache")==="off",accumulate:b_&&Be.get("accumulate")!=="off",snapshot:q2,serial:Ze>=2})})}function en(){R.addEventListener("pointerdown",e=>{if(R.focus({preventScroll:!0}),e.button===2&&e.pointerType!=="touch"){e.preventDefault(),Re(Bn,e);return}if(e.button===0){if(e.pointerType==="touch"){let n=v_(e),[i,t,a,r]=o?.joystick??[0,0,0,0];n.joystick=a>0&&n.x>=i&&n.x<=i+a&&n.y>=t&&n.y<=t+r,qe.set(e.pointerId,n)}else{if(Ge!==void 0)return;Ge=e.pointerId}e.isTrusted&&R.setPointerCapture(e.pointerId),Re(D2,e)}}),R.addEventListener("pointermove",e=>{let n=qe.get(e.pointerId);if(!n){e.pointerId===Ge&&Re(c_,e);return}let i={...v_(e),joystick:n.joystick};qe.set(e.pointerId,i);let t=!i.joystick&&[...qe.values()].find(a=>a!==i&&!a.joystick);if(t){let a=Math.hypot(n.x-t.x,n.y-t.y),r=Math.hypot(i.x-t.x,i.y-t.y);a>0&&r>0&&Re(T_,e,Math.log(a/r)/.0953102)}else Re(c_,e)});let _=e=>{if(!qe.delete(e.pointerId)){if(e.pointerId!==Ge)return;Ge=void 0}Re(e.type==="pointercancel"?u_:L2,e)};R.addEventListener("pointerup",_),R.addEventListener("pointercancel",_)}function _n(_){let e=_==="webgpu",n=e&&ue.software;return{type:"renderer",warning:!e||n,text:n?"WebGPU without a graphics processor: reduced quality.":e?"Drawn with WebGPU":"WebGL 2: reduced quality. A browser with WebGPU shows the full quality."}}function l2(_){if(E||Oe)return;let e=Oe=Error(_);if(Y){let n=Y;Y=void 0,clearTimeout(n.timer),n.reject(e)}else Ne?Ne.reject(e):$?$.failure=e:d_(e)&&me(0)}async function Yn(){let _=R.cloneNode(),e,n=a=>{ue===e&&l2(a)},i=R.dataset.backend;i==="webgpu"&&Ze<2?e=await pe(X_(n,{softwareFinish:Be.get("gpu-finish")==="software"}),3e4,"Graphics setup timed out."):(i="webgl2",e=Y_(n));let t;try{t=e.attach(_)}catch(a){throw e.dispose(),a}if(E)throw t.dispose(),e.dispose(),Error("The editor has closed.");H.dispose(),ue.dispose(),R.replaceWith(_),R=_,Ge=void 0,l_.clear(),qe.clear(),R.dataset.backend=R.dataset.ui=i,en(),ue=e,H=t,p_=_n(i),Oe=void 0,Ee=void 0}try{let _=pe(Z2(!1),12e4,"Preview startup timed out.").catch(async t=>{if(E||!d_(t))throw t;await H2()});_?.catch(()=>{});let e=new Promise(t=>{let[a,r]=Un.children;Ye=new ResizeObserver(l=>{for(let c of l)if(c.target===we)e2=c.contentRect;else if(c.target===a)M_=c.contentRect;else if(c.target===r)R_=c.contentRect;else{let s=c.borderBoxSize?.[0];_2=s?[s.inlineSize,s.blockSize]:[$e.offsetWidth,$e.offsetHeight]}e2&&M_&&R_&&_2&&t(),o&&a2()}),Ye.observe(we),Ye.observe($e,{box:"border-box"}),Ye.observe(a),Ye.observe(r)}),n=Promise.all([_,e]);n?.catch(()=>{}),J_&&performance.mark("snowman:gpu-start");let i=Rn;{let t=()=>{let a=R.cloneNode();R.replaceWith(a),R=a};if(i==="canvas2d"&&(i="auto"),i!=="webgl2"&&i!=="canvas2d")try{let a=X_(l2,{softwareFinish:Be.get("gpu-finish")==="software"});ue=await pe(a,12e4,"Graphics setup timed out."),H=ue.attach(R),i="webgpu"}catch(a){if(i==="webgpu")throw a;ue?.dispose(),t(),i="webgl2"}if(i==="webgl2")try{ue=Y_(l2),H=ue.attach(R)}catch(a){throw a}R.tabIndex=0;{let a;we.addEventListener("pointerdown",l=>{if(l.pointerType!=="touch"||!l.isPrimary||l.target===R||!o?.scrollList)return;let{x:c,y:s}=v_(l),[m,y,f,u]=o.scrollList;c>=m&&c<m+f&&s>=y&&s<y+u&&(a={id:l.pointerId,x:c,y:s,moved:!1})}),we.addEventListener("pointermove",l=>{if(a?.id===l.pointerId){if(!a.moved){if(Math.abs(v_(l).y-a.y)<8)return;a.moved=!0,l.isTrusted&&we.setPointerCapture(l.pointerId);let{id:c,x:s,y:m}=a;_e({pointer:D2,x:s,y:m,contact:c})}Re(c_,l)}});let r=l=>{a?.id===l.pointerId&&(a.moved&&Re(l.type==="pointercancel"?u_:L2,l),a=void 0)};we.addEventListener("pointerup",r),we.addEventListener("pointercancel",r)}we.addEventListener("pointerdown",a=>{a.pointerType==="touch"&&(G2=!0)},{capture:!0}),we.addEventListener("contextmenu",a=>a.preventDefault()),window.addEventListener("keydown",C2),window.addEventListener("keyup",C2),window.addEventListener("blur",()=>{l_.clear(),qe.clear(),Ge=void 0,_e({pointer:u_,x:0,y:0})}),en(),we.addEventListener("wheel",a=>{if(a.target!==R&&!o?.scrollList)return;a.preventDefault();let r=a.deltaMode===WheelEvent.DOM_DELTA_PIXEL?a.deltaY/100:a.deltaMode===WheelEvent.DOM_DELTA_LINE?a.deltaY/3:a.deltaY;Re(T_,a,Math.max(-3,Math.min(3,r)))},{passive:!1})}if(E)x2();else{R.dataset.backend=i,J_&&performance.mark("snowman:gpu-ready"),x_&&(R.dataset.ui=i),await pe(n,12e4,"Editor layout timed out.");let t=H?.finishing?.();Be.get("gpu-finish")==="software"?await pe(t,12e4,"Graphics setup timed out."):await Promise.race([t,new Promise(a=>setTimeout(a,3e3))]),await __({settle:!0}),p_=_n(i),j.worker.postMessage(p_),oe(V2()),Q2(),me(),a2()}}catch(_){Xn(_.message)}
