import {WebGLRenderer,Scene,PerspectiveCamera,BufferGeometry,BufferAttribute,Mesh,Points,ShaderMaterial,Vector2,Vector3,Vector4,Color,DoubleSide,Raycaster,Plane,Texture,DataTexture,DataUtils,RGBAFormat,RedFormat,UnsignedByteType,HalfFloatType,LinearFilter,LinearMipmapLinearFilter} from 'three';
const AT=new URL('.',document.currentScript.src).href;
const GEO={"W":86.4,"E":93.4,"S":18.7,"N":28.4,"NX":401,"NY":609,"FX":600,"FY":910,"R":8,"border":[[92.576,21.978,92.593,21.887,92.576,21.734,92.59,21.496,92.639,21.319,92.634,21.282,92.591,21.249,92.571,21.247,92.525,21.361,92.4,21.371,92.381,21.385,92.355,21.452,92.323,21.462,92.285,21.419,92.236,21.417,92.178,21.3,92.185,21.24,92.175,21.176,92.224,21.093,92.265,21.061,92.261,20.94,92.333,20.768,92.334,20.746,92.319,20.742,92.21,20.931,92.193,20.996,92.134,21.048,92.053,21.155,92.045,21.3,91.953,21.442,91.95,21.458,91.963,21.452,91.983,21.489,91.999,21.499,92.018,21.493,91.995,21.523,91.99,21.562,92.022,21.599,92.018,21.616,92.036,21.64,92.036,21.668,92.023,21.677,92.029,21.705,92.001,21.65,91.984,21.65,91.984,21.705,91.963,21.69,91.95,21.716,91.953,21.738,91.99,21.76,91.96,21.764,91.99,21.795,91.909,21.781,91.899,21.789,91.911,21.835,91.929,21.843,91.926,21.863,91.95,21.884,91.916,21.862,91.898,21.945,91.881,21.969,91.855,22.109,91.854,22.144,91.867,22.137,91.853,22.149,91.84,22.117,91.813,22.18,91.817,22.22,91.84,22.247,91.838,22.263,91.812,22.281,91.809,22.306,91.874,22.336,91.908,22.425,91.888,22.425,91.877,22.363,91.791,22.302,91.794,22.286,91.826,22.268,91.826,22.248,91.787,22.238,91.772,22.26,91.744,22.411,91.676,22.535,91.548,22.7,91.516,22.712,91.477,22.761,91.462,22.762,91.458,22.797,91.49,22.905,91.462,22.833,91.417,22.8,91.415,22.754,91.346,22.775,91.367,22.762,91.36,22.743,91.291,22.738,91.333,22.72,91.317,22.697,91.245,22.698,91.243,22.72,91.182,22.726,91.199,22.699,91.169,22.685,91.253,22.661,91.264,22.641,91.242,22.575,91.203,22.543,91.127,22.527,91.089,22.544,91.018,22.683,91.004,22.679,91.032,22.637,91.038,22.589,90.985,22.574,90.942,22.586,90.908,22.618,90.876,22.683,90.836,22.685,90.82,22.726,90.795,22.741,90.717,22.941,90.629,23.064,90.64,23.189,90.667,23.268,90.651,23.3,90.661,23.322,90.628,23.322,90.611,23.342,90.6,23.45,90.609,23.473,90.633,23.487,90.692,23.486,90.715,23.498,90.716,23.535,90.706,23.555,90.678,23.555,90.702,23.528,90.695,23.508,90.667,23.518,90.608,23.491,90.588,23.534,90.592,23.562,90.633,23.597,90.612,23.606,90.559,23.59,90.564,23.576,90.547,23.564,90.515,23.564,90.476,23.583,90.498,23.557,90.577,23.539,90.579,23.45,90.552,23.385,90.322,23.433,90.25,23.467,90.249,23.455,90.389,23.372,90.428,23.326,90.569,23.295,90.611,23.231,90.615,23.195,90.594,23.22,90.599,23.117,90.572,23.082,90.554,23.079,90.559,23.111,90.523,23.08,90.454,23.072,90.449,23.056,90.51,22.918,90.54,22.897,90.52,22.88,90.476,22.884,90.436,22.801,90.408,22.795,90.424,22.782,90.42,22.768,90.406,22.763,90.394,22.775,90.373,22.761,90.435,22.733,90.445,22.752,90.462,22.749,90.493,22.71,90.513,22.611,90.5,22.592,90.459,22.579,90.442,22.494,90.463,22.521,90.473,22.576,90.524,22.583,90.56,22.562,90.607,22.466,90.586,22.473,90.586,22.451,90.618,22.377,90.613,22.315,90.558,22.203,90.501,22.177,90.45,22.081,90.408,22.086,90.387,22.103,90.422,22.199,90.408,22.24,90.411,22.284,90.394,22.288,90.391,22.209,90.41,22.196,90.413,22.178,90.393,22.143,90.38,22.144,90.37,22.09,90.332,22.038,90.273,21.857,90.185,21.801,90.093,21.83,90.095,21.859,90.112,21.856,90.105,21.87,90.126,21.901,90.126,21.932,90.098,21.879,90.067,21.853,90.024,21.862,90.034,21.944,90.086,22.0,90.106,22.054,90.164,22.113,90.195,22.11,90.216,22.123,90.239,22.172,90.236,22.199,90.206,22.133,90.148,22.111,90.089,22.051,90.058,21.994,90.038,21.987,89.996,22.0,90.011,22.041,90.035,22.06,90.043,22.131,90.078,22.164,90.053,22.155,90.024,22.089,89.983,22.045,89.983,21.987,89.968,21.975,89.934,21.998,89.915,22.062,89.901,22.202,89.877,22.275,89.9,22.334,90.01,22.49,89.947,22.44,89.92,22.392,89.873,22.419,89.88,22.342,89.839,22.268,89.861,22.211,89.871,22.092,89.846,22.071,89.797,22.076,89.848,22.034,89.846,21.972,89.887,21.9,89.88,21.884,89.851,21.878,89.786,21.829,89.776,21.828,89.766,21.847,89.709,21.83,89.661,21.849,89.653,21.879,89.663,21.896,89.647,21.925,89.619,21.87,89.701,21.785,89.668,21.751,89.632,21.764,89.595,21.76,89.606,21.719,89.587,21.701,89.537,21.754,89.527,21.813,89.564,21.884,89.571,22.031,89.606,22.113,89.567,22.203,89.606,22.257,89.626,22.336,89.581,22.277,89.586,22.245,89.549,22.205,89.579,22.113,89.551,21.994,89.533,21.985,89.523,22.045,89.537,22.089,89.492,22.188,89.493,22.274,89.476,22.295,89.467,22.229,89.476,22.103,89.494,22.137,89.518,22.081,89.509,22.041,89.489,22.031,89.522,21.962,89.513,21.909,89.465,21.859,89.466,21.781,89.406,21.717,89.37,21.743,89.366,21.829,89.387,21.901,89.352,21.972,89.356,21.893,89.301,21.809,89.284,21.822,89.295,21.758,89.274,21.699,89.298,21.678,89.249,21.646,89.21,21.654,89.204,21.673,89.221,21.709,89.188,21.812,89.155,21.787,89.105,21.816,89.078,21.914,89.091,22.0,89.057,22.065,89.076,22.175,89.009,22.286,89.024,22.295,89.002,22.334,88.989,22.397,89.003,22.428,88.971,22.528,88.928,22.548,88.95,22.562,88.956,22.585,88.908,22.741,88.937,22.782,88.945,22.848,88.893,22.88,88.839,22.976,88.851,23.075,88.955,23.184,88.96,23.203,88.823,23.238,88.776,23.222,88.697,23.252,88.686,23.293,88.719,23.348,88.77,23.489,88.757,23.499,88.719,23.468,88.609,23.589,88.571,23.592,88.562,23.602,88.566,23.629,88.542,23.639,88.561,23.741,88.553,23.775,88.578,23.819,88.578,23.855,88.594,23.867,88.653,23.87,88.714,23.925,88.702,23.995,88.725,24.038,88.701,24.044,88.674,24.083,88.678,24.154,88.694,24.175,88.732,24.19,88.746,24.214,88.738,24.287,88.715,24.315,88.66,24.338,88.635,24.294,88.475,24.315,88.401,24.369,88.11,24.501,88.086,24.537,88.082,24.6,88.057,24.634,88.022,24.646,88.053,24.755,88.077,24.761,88.088,24.796,88.108,24.801,88.141,24.845,88.115,24.916,88.202,24.945,88.233,24.918,88.243,24.881,88.323,24.875,88.376,24.946,88.426,25.051,88.441,25.19,88.475,25.195,88.559,25.171,88.599,25.193,88.634,25.192,88.784,25.161,88.817,25.197,88.924,25.168,88.91,25.189,88.928,25.193,88.929,25.229,88.985,25.285,88.975,25.303,88.903,25.303,88.88,25.323,88.842,25.333,88.8,25.396,88.815,25.459,88.772,25.502,88.742,25.513,88.743,25.495,88.706,25.492,88.666,25.463,88.594,25.495,88.53,25.5,88.475,25.563,88.424,25.592,88.419,25.654,88.32,25.725,88.26,25.789,88.227,25.804,88.128,25.775,88.088,25.831,88.074,25.908,88.126,26.013,88.151,26.031,88.156,26.061,88.14,26.085,88.164,26.14,88.219,26.18,88.326,26.216,88.337,26.282,88.432,26.362,88.498,26.353,88.461,26.454,88.354,26.485,88.336,26.448,88.315,26.465,88.353,26.579,88.385,26.624,88.398,26.559,88.411,26.545,88.462,26.529,88.527,26.475,88.591,26.461,88.612,26.431,88.656,26.415,88.652,26.392,88.712,26.328,88.703,26.31,88.646,26.276,88.663,26.264,88.748,26.293,88.784,26.28,88.808,26.233,88.825,26.227,88.876,26.277,88.903,26.273,88.947,26.233,88.975,26.224,89.019,26.234,89.04,26.247,89.034,26.266,89.004,26.276,89.008,26.297,88.982,26.292,88.966,26.328,88.912,26.349,88.891,26.386,88.912,26.421,88.941,26.439,89.011,26.39,89.044,26.381,89.055,26.347,89.103,26.327,89.095,26.31,89.069,26.314,89.069,26.287,89.103,26.225,89.119,26.147,89.213,26.099,89.238,26.058,89.335,25.999,89.391,26.015,89.411,25.993,89.486,25.999,89.518,25.962,89.542,25.96,89.559,26.022,89.611,26.072,89.604,26.085,89.567,26.087,89.567,26.099,89.604,26.121,89.563,26.143,89.587,26.169,89.614,26.164,89.613,26.219,89.653,26.223,89.656,26.161,89.718,26.146,89.75,26.084,89.756,26.032,89.789,25.988,89.814,25.996,89.829,25.979,89.826,25.966,89.792,25.949,89.834,25.932,89.783,25.814,89.834,25.635,89.823,25.489,89.795,25.374,89.819,25.285,89.908,25.297,90.13,25.212,90.287,25.18,90.365,25.15,90.623,25.171,90.708,25.153,90.754,25.168,90.822,25.142,91.236,25.202,91.432,25.138,91.481,25.135,91.566,25.16,91.596,25.129,91.639,25.124,91.662,25.127,91.677,25.153,91.711,25.145,91.73,25.167,91.901,25.178,91.956,25.17,92.034,25.182,92.093,25.165,92.116,25.139,92.173,25.132,92.234,25.085,92.304,25.074,92.328,25.048,92.381,25.023,92.387,24.995,92.412,24.987,92.484,24.928,92.495,24.895,92.478,24.864,92.381,24.837,92.29,24.891,92.252,24.903,92.223,24.891,92.234,24.778,92.183,24.647,92.164,24.559,92.111,24.514,92.108,24.406,92.063,24.371,91.95,24.375,91.972,24.316,91.922,24.345,91.9,24.338,91.906,24.261,91.877,24.158,91.844,24.155,91.814,24.183,91.807,24.221,91.733,24.234,91.723,24.221,91.733,24.164,91.704,24.143,91.666,24.156,91.629,24.215,91.606,24.119,91.582,24.096,91.518,24.085,91.363,24.1,91.339,23.995,91.274,23.988,91.216,23.908,91.213,23.881,91.228,23.845,91.205,23.772,91.195,23.755,91.142,23.74,91.132,23.721,91.137,23.699,91.169,23.685,91.175,23.67,91.166,23.654,91.14,23.654,91.141,23.612,91.195,23.495,91.227,23.469,91.258,23.374,91.287,23.356,91.266,23.329,91.314,23.101,91.337,23.071,91.371,23.063,91.356,23.224,91.372,23.262,91.394,23.263,91.437,23.215,91.44,23.224,91.464,23.184,91.524,22.995,91.577,22.969,91.586,22.944,91.617,22.978,91.707,22.995,91.756,23.062,91.776,23.065,91.796,23.089,91.744,23.272,91.763,23.322,91.818,23.401,91.905,23.447,91.941,23.495,91.916,23.65,91.923,23.723,91.937,23.724,92.019,23.64,92.06,23.659,92.108,23.718,92.151,23.732,92.194,23.648,92.222,23.708,92.239,23.717,92.259,23.706,92.253,23.609,92.301,23.432,92.349,23.354,92.357,23.279,92.333,23.226,92.328,23.171,92.36,22.927,92.379,22.9,92.426,22.871,92.442,22.763,92.496,22.696,92.501,22.561,92.577,22.169,92.576,22.143,92.537,22.129,92.576,21.978],[91.936,21.76,91.939,21.715,91.984,21.609,91.97,21.524,91.961,21.506,91.895,21.507,91.9,21.486,91.877,21.481,91.855,21.519,91.874,21.582,91.848,21.689,91.854,21.726,91.872,21.755,91.898,21.743,91.888,21.685,91.91,21.727,91.901,21.774,91.936,21.781,91.936,21.76],[90.594,21.987,90.607,21.939,90.591,21.935,90.581,21.913,90.566,21.918,90.541,21.876,90.504,21.862,90.532,21.877,90.51,21.898,90.522,21.939,90.594,21.987],[90.544,22.062,90.538,22.069,90.484,22.035,90.492,22.08,90.56,22.138,90.613,22.164,90.594,22.103,90.586,22.131,90.56,22.024,90.538,22.0,90.509,21.999,90.504,22.024,90.544,22.062],[91.149,22.357,91.171,22.32,91.187,22.228,91.141,22.146,91.063,22.09,91.022,22.095,91.005,22.117,91.059,22.192,91.075,22.389,91.092,22.391,91.149,22.357],[90.62,22.425,90.601,22.429,90.602,22.448,90.633,22.432,90.659,22.38,90.661,22.356,90.647,22.384,90.64,22.366,90.64,22.309,90.62,22.425],[90.791,22.495,90.855,22.435,90.835,22.34,90.836,22.178,90.775,22.076,90.757,22.062,90.75,22.076,90.692,22.007,90.647,21.994,90.639,22.016,90.682,22.103,90.626,22.027,90.61,22.024,90.604,22.044,90.633,22.123,90.622,22.145,90.632,22.182,90.678,22.283,90.688,22.378,90.682,22.445,90.647,22.548,90.559,22.603,90.556,22.675,90.579,22.757,90.596,22.775,90.651,22.787,90.684,22.694,90.747,22.597,90.767,22.518,90.791,22.495],[90.645,22.849,90.678,22.808,90.591,22.814,90.532,22.769,90.535,22.729,90.521,22.712,90.493,22.753,90.456,22.767,90.473,22.865,90.592,22.882,90.645,22.849],[90.667,22.953,90.633,22.953,90.667,22.918,90.636,22.921,90.599,22.959,90.524,22.953,90.508,22.976,90.528,23.008,90.561,23.033,90.586,23.035,90.667,22.953]]};
const {W,E,S,N,FX,FY}=GEO,K=9.13,LAT0=24.2;
let {NX,NY}=GEO;
const X=lon=>(lon-90)*K,Z=lat=>-(lat-LAT0)*10;
const root=document.documentElement,canvas=document.getElementById('map'),pinBox=document.getElementById('pins'),readout=document.getElementById('readout');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);

async function inflate(url){
  const res=await fetch(AT+url);if(!res.ok)throw new Error(url);
  return new Uint8Array(await new Response(new Blob([Uint8Array.from(atob(await res.json()),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
}
async function image(url){const e=new Image();e.src=AT+url;await e.decode();return e}
const mipped=e=>{const t=new Texture(e);t.flipY=false;t.minFilter=LinearMipmapLinearFilter;t.magFilter=LinearFilter;t.anisotropy=8;t.needsUpdate=true;return t};
/* water: bank distance (image), flow direction + bay depth, and distance travelled to the sea */
async function waterTextures(b64){
  const u=await inflate(b64),n=FX*FY,a=new Uint8Array(n*4),d=new Uint16Array(n);
  for(let c=0;c<3;c++)for(let j=0,i=0;j<FY;j++){let v=0;for(let k=0;k<FX;k++,i++){v=(v+u[c*n+i])&255;a[i*4+c]=v}}
  for(let j=0,i=0;j<FY;j++){let v=0;for(let k=0;k<FX;k++,i++){let x=u[3*n+i]|u[4*n+i]<<8;if(x>32767)x-=65536;v+=x;d[i]=DataUtils.toHalfFloat(v/64)}}
  const[img,te,tb]=await Promise.all([image('data/water.webp'),image('data/terrain-quick.webp').then(mipped),image('data/country.webp').then(mipped)]);
  const tw=new Texture(img);tw.flipY=false;tw.generateMipmaps=false;
  const tf=new DataTexture(a,FX,FY,RGBAFormat,UnsignedByteType),td=new DataTexture(d,FX,FY,RedFormat,HalfFloatType);
  for(const t of[tw,tf,td]){t.minFilter=t.magFilter=LinearFilter;t.needsUpdate=true}
  const lay={blank:new DataTexture(new Uint8Array(4),1,1,RGBAFormat,UnsignedByteType)};lay.blank.needsUpdate=true;
  return{tw,tf,td,te,tb,lay};
}
async function unpack(b64){
  const u=await inflate(b64);
  const n=NX*NY,h=new Float32Array(n),m=new Float32Array(n);
  for(let j=0,i=0;j<NY;j++){let v=0;for(let k=0;k<NX;k++,i++){let d=u[i]|u[i+n]<<8;if(d>32767)d-=65536;v+=d;h[i]=(v/40)**2;m[i]=u[2*n+(i>>3)]>>(7-(i&7))&1}}
  return{h,m};
}
const lift=m=>m<=0?0:.034*Math.pow(m,.52)+.0002*m;   // metres to scene units: low ground is exaggerated most

/* places -------------------------------------------------------------- */
const P={rajshahi:[88.60,24.37],charghat:[88.79,24.24],dhaka:[90.41,23.79],meherpur:[88.6318,23.7727],ruet:[88.6284,24.3636],dhk:[90.4125,23.8103],f_dhaka:[90.4125,23.8103],f_chattogram:[91.8317,22.3569],f_rajshahi:[88.6284,24.3636],f_sylhet:[91.8687,24.8949],f_mymensingh:[90.4074,24.7471],charghat2:[88.7245,24.318],bagha:[88.795,24.222],chattogram:[91.80,22.35],sylhet:[91.87,24.90],mymensingh:[90.41,24.75],gaibandha:[89.54,25.33],chapai:[88.27,24.60],sirajganj:[89.70,24.45]};
/* camera: at, distance, azimuth, pitch (deg); mode = overlay */
const V={
  hero:{at:[90.1,23.35],d:88,az:-14,p:40,sx:.035,dark:{az:20,p:29,d:84,at:[90.1,23.9],sx:-.07},pins:{rajshahi:['Rajshahi','#green'],meherpur:['Meherpur','#corridor'],dhaka:['Dhaka','#dhaka'],chattogram:['Chattogram','#cities'],sylhet:['Sylhet','#cities']}},
  profile:{at:[88.9,24.5],d:52,az:10,p:34,pins:{rajshahi:['RUET, Rajshahi']}},
  flood:{at:[88.755,24.25],d:6.4,az:-14,p:50,mode:3,site:P.charghat,r:5,lay:'a_flood',pins:{charghat2:['Charghat'],bagha:['Bagha']}},
  dhaka:{at:[90.4159, 23.7832],d:5.6,az:10,p:54,mode:3,site:P.dhaka,r:5,lay:'d_2025',keep:1,pins:{dhk:['Dhaka']}},
  cities:{at:[90.15,23.75],d:80,az:-8,p:44,mode:5,site:P.dhaka,r:4.2,pins:{dhaka:['Dhaka'],chattogram:['Chattogram'],rajshahi:['Rajshahi'],sylhet:['Sylhet'],mymensingh:['Mymensingh']}},
  green:{at:[88.605,24.38],d:3.9,az:12,p:50,mode:3,site:P.rajshahi,r:5,lay:'a_rajshahi',pins:{ruet:['RUET']}},
  corridor:{at:[88.725,23.79],d:9.6,az:-10,p:48,mode:3,site:P.meherpur,r:5,lay:'a_meherpur',pins:{meherpur:['Meherpur']}},
  work:{at:[89.45,24.75],d:56,az:-10,p:40,pins:{rajshahi:['Rajshahi City Corporation'],gaibandha:['Gaibandha'],chapai:['Chapainawabganj'],sirajganj:['Sirajganj']}},
  activity:{at:[88.9,24.5],d:44,az:-26,p:36,pins:{rajshahi:['RUET GIS Club, Rajshahi']}},
  contact:{at:[90.1,23.3],d:86,az:-34,p:30,pins:{rajshahi:['Rajshahi, Bangladesh']}}
};
/* the five cities, one at a time */
const FOCUS={dhaka:{at:[90.4159, 23.7832],d:5.6,az:10,p:54,mode:3,site:[90.4159, 23.7832],r:5,lay:'c_dhaka',keep:1,pins:{'f_dhaka':['Dhaka']}},chattogram:{at:[91.8198, 22.3439],d:6.2,az:-12,p:54,mode:3,site:[91.8198, 22.3439],r:5,lay:'c_chattogram',keep:1,pins:{'f_chattogram':['Chattogram']}},rajshahi:{at:[88.6046, 24.3832],d:3.5,az:8,p:54,mode:3,site:[88.6046, 24.3832],r:5,lay:'c_rajshahi',keep:1,pins:{'f_rajshahi':['Rajshahi']}},sylhet:{at:[91.8688, 24.8924],d:2.7,az:-8,p:54,mode:3,site:[91.8688, 24.8924],r:5,lay:'c_sylhet',keep:1,pins:{'f_sylhet':['Sylhet']}},mymensingh:{at:[90.3937, 24.7454],d:4.2,az:10,p:54,mode:3,site:[90.3937, 24.7454],r:5,lay:'c_mymensingh',keep:1,pins:{'f_mymensingh':['Mymensingh']}}};
const BASE={cities:V.cities,dhaka:V.dhaka};let dirty=false;
window.__map={cities(k){V.cities=k==='all'?BASE.cities:FOCUS[k];dirty=true},dhaka(y){V.dhaka={...BASE.dhaka,lay:'d_'+y};dirty=true}};

const BOX={"c_sylhet": [91.82867, 24.92245, 91.90889, 24.86242], "c_mymensingh": [90.31351, 24.81038, 90.47394, 24.68046], "c_rajshahi": [88.53739, 24.4171, 88.67172, 24.34922], "c_dhaka": [90.31793, 23.89589, 90.51386, 23.67044], "c_chattogram": [91.73857, 22.46677, 91.90103, 22.22105], "d_1995": [90.31793, 23.89589, 90.51386, 23.67044], "d_2010": [90.31793, 23.89589, 90.51386, 23.67044], "d_2025": [90.31793, 23.89589, 90.51386, 23.67044], "a_flood": [88.65638, 24.37607, 88.84762, 24.12766], "a_meherpur": [88.54976, 23.99877, 88.90345, 23.57608], "a_rajshahi": [88.53068, 24.42003, 88.6785, 24.34632]};
const common=`
uniform float uT,uRise,uAmt,uR,uLevel,uBump;uniform int uMode;uniform vec2 uSite,uPtr,uPing;uniform float uPingT;uniform vec2 uCity[5];uniform float uTall[5];uniform float uKeep,uLine;uniform sampler2D tW,tF,tD;
vec2 geoUV(vec2 p){return vec2((p.x/9.13+90.-86.4)/7.,(4.2+p.y/10.)/9.7);}
float bank(vec2 p){return (texture2D(tW,geoUV(p)).r-.5)*16.;}
float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float heatAt(vec2 p){float s=0.;
 if(uMode==1){float d=distance(p,uSite)/uR;s=exp(-d*d*4.5)*(.8+.35*noise(p*1.6+uT*.12));}
 if(uMode==5){for(int i=0;i<5;i++){float d=distance(p,uCity[i])/uR;s=max(s,uTall[i]*exp(-d*d*4.5)*(.92+.14*noise(p*1.4+uT*.12)));}}
 return s*uAmt;}
float ring(vec2 p){float d=distance(p,uPing);float r=uPingT*16.;return exp(-pow(d-r,2.)*.9)*exp(-uPingT*1.6);}
float raise(vec2 p,float y){float d=distance(p,uPtr);
 return y*uRise+heatAt(p)*(uMode==5?3.2:2.6)+uBump*exp(-d*d*.035)*.85+ring(p)*1.1;}
`;
const palette=`uniform sampler2D tO;uniform vec4 uBox;uniform float uDot,uNear;
vec4 layer(vec2 p){vec2 u=(p-uBox.xy)/(uBox.zw-uBox.xy);if(uMode<2||uMode>4||u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0.);vec4 o=texture2D(tO,u);o.a*=uAmt;return o;}
uniform vec3 cE0,cE1,cE2,cE3,cE4,cE5;uniform sampler2D tE,tB;
float demS(vec2 p){vec2 u=geoUV(p);return texture2D(tE,vec2(u.x*.5,u.y)).r;}
float demH(vec2 p){vec2 u=geoUV(p);return exp2(texture2D(tE,vec2(.5+u.x*.5,u.y)).r*13.)-1.;}
vec3 tint(float h){vec3 c=mix(cE0,cE1,smoothstep(1.,8.,h));c=mix(c,cE2,smoothstep(8.,20.,h));c=mix(c,cE3,smoothstep(20.,55.,h));c=mix(c,cE4,smoothstep(55.,320.,h));return mix(c,cE5,smoothstep(500.,3200.,h));}
uniform vec3 cDeep,cShal,cSea,cBg,cLow,cHigh,cOut,cLine,cWater,cHot,cHot2,cGreen,cGlow;
float edge(vec2 p){vec2 a=smoothstep(vec2(-32.,-41.),vec2(-21.,-27.),p)*smoothstep(vec2(31.,53.),vec2(21.,34.),p);return a.x*a.y;}
vec3 overlay(vec3 c,vec2 p,float h){
 float d=distance(p,uSite)/uR,w=uAmt*smoothstep(1.,.82,d);
 if(uMode==1||uMode==5){float t=heatAt(p);c=mix(c,mix(cHot2,cHot,smoothstep(.3,.85,t)),smoothstep(.06,.4,t)*.92);}
 return c;}
`;
const U={uT:{value:0},uRise:{value:0},uAmt:{value:0},uR:{value:5},uLevel:{value:15},uBump:{value:0},uMode:{value:0},uSite:{value:new Vector2()},uPtr:{value:new Vector2(999,999)},uPing:{value:new Vector2(999,999)},uPingT:{value:9},uCity:{value:['dhaka','chattogram','rajshahi','sylhet','mymensingh'].map(k=>new Vector2(X(P[k][0]),Z(P[k][1])))},uPx:{value:1},uTall:{value:[.86,1,.68,.68,.62]},uKeep:{value:0},uLine:{value:1},tW:{value:null},tF:{value:null},tD:{value:null},tE:{value:null},tB:{value:null},uZ:{value:1},uW:{value:1},tO:{value:null},uBox:{value:new Vector4()},uDot:{value:0},uNear:{value:0}};
for(const k of['cBg','cLow','cHigh','cOut','cLine','cWater','cHot','cHot2','cGreen','cGlow','cDeep','cShal','cSea','cE0','cE1','cE2','cE3','cE4','cE5'])U[k]={value:new Color()};

async function start(){
  const R=new WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
  R.outputColorSpace='srgb-linear';              // shader colours are already display colours
  let[{h,m},wt]=await Promise.all([unpack('data/h.json'),waterTextures('data/flow.json')]);U.tW.value=wt.tw;U.tF.value=wt.tf;U.tD.value=wt.td;U.tE.value=wt.te;U.tB.value=wt.tb;U.tO.value=wt.lay.blank;for(const k of['tw','tf','td'])wt[k].anisotropy=4;
  if(innerWidth<860){const a=(NX+1)>>1,b=(NY+1)>>1,h2=new Float32Array(a*b),m2=new Float32Array(a*b);for(let j=0;j<b;j++)for(let k=0;k<a;k++){h2[j*a+k]=h[j*2*NX+k*2];m2[j*a+k]=m[j*2*NX+k*2]}h=h2;m=m2;NX=a;NY=b}
  const scene=new Scene(),cam=new PerspectiveCamera(32,1,.25,400);
  const n=NX*NY,pos=new Float32Array(n*3),idx=new Uint32Array((NX-1)*(NY-1)*6);
  for(let j=0,i=0;j<NY;j++)for(let k=0;k<NX;k++,i++){pos[i*3]=X(W+(E-W)*k/(NX-1));pos[i*3+1]=lift(h[i]);pos[i*3+2]=Z(N-(N-S)*j/(NY-1))}
  for(let j=0,o=0;j<NY-1;j++)for(let k=0;k<NX-1;k++){const a=j*NX+k;idx.set([a,a+NX,a+1,a+1,a+NX,a+NX+1],o);o+=6}
  const hAt=(x,z)=>{const u=clamp(((x/K+90)-W)/(E-W)*(NX-1),0,NX-1.01),v=clamp((N-(LAT0-z/10))/(N-S)*(NY-1),0,NY-1.01),i=u|0,j=v|0,f=u-i,g=v-j,a=j*NX+i;return lerp(lerp(h[a],h[a+1],f),lerp(h[a+NX],h[a+NX+1],f),g)};
  const geo=new BufferGeometry();
  geo.setAttribute('position',new BufferAttribute(pos,3));geo.setAttribute('aH',new BufferAttribute(h,1));geo.setAttribute('aM',new BufferAttribute(m,1));geo.setIndex(new BufferAttribute(idx,1));geo.computeVertexNormals();

  /* light: a printed relief sheet with contours */
  const relief=new Mesh(geo,new ShaderMaterial({uniforms:U,vertexShader:common+`attribute float aH,aM;varying float vH,vM,vY;varying vec2 vP;varying vec3 vN;
   void main(){vec3 p=position;vP=p.xz;vH=aH;vM=aM;vN=normal;p.y=raise(p.xz,p.y);vY=p.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:common+palette+`varying float vH,vM,vY;varying vec2 vP;varying vec3 vN;
   void main(){vec3 nn=normalize(vN);vec3 dx=vec3(dFdx(vP.x),dFdx(vY),dFdx(vP.y)),dy=vec3(dFdy(vP.x),dFdy(vY),dFdy(vP.y));vec3 fn=normalize(cross(dy,dx));if(fn.y<0.)fn=-fn;nn=normalize(nn+fn*.22);
   float sh=dot(nn,normalize(vec3(-.62,.62,-.5)));
   float eh=demH(vP),es=demS(vP),inb=smoothstep(.35,.65,texture2D(tB,geoUV(vP)).r);
   vec3 c=tint(eh);c=mix(mix(cOut,c,.2),c,inb);
   c*=1.-.16*smoothstep(-3.5,.5,bank(vP));
   c=overlay(c,vP,vH);
   c*=mix(.5,1.32,es)*mix(1.,.76+.44*smoothstep(.1,.98,sh),.35);c=mix(c,cGlow,smoothstep(.72,1.,es)*.3);
   if(uDot>.5){vec2 dq=vP/.085;vec2 df=fract(dq)-.5;float dw=max(fwidth(dq.x),fwidth(dq.y));float dm=mix(smoothstep(.36+dw,.36-dw,length(df)),.42,smoothstep(.45,1.1,dw));c=mix(cBg,mix(c*.3+cBg*.35,c*1.12,dm),uNear);}
   if(uMode>1&&uMode<5){vec4 o=layer(vP);vec3 oc=mix(cLine,o.rgb,max(uKeep,smoothstep(.2,.36,max(o.r,max(o.g,o.b)))));
    if(uMode==2){float th=.6+.24*cos(uT*.42),w=smoothstep(th-.05,th+.05,o.r);oc=mix(oc,mix(cWater,cDeep,.25+.2*noise(vP*9.+uT*.3)),w*.94);oc=mix(oc,cGlow,smoothstep(.07,.0,abs(o.r-th))*.35);}
   c=mix(c,oc*mix(.88,1.06,es),o.a*(uDot>.5?uNear:1.));}
   float lv=vY/.17,fw=fwidth(lv),l=abs(fract(lv-.5)-.5)/max(fw,1e-4);float major=step(.5,1.-min(1.,abs(mod(floor(lv+.5),5.))));
   c=mix(c,cLine,(1.-smoothstep(.5,1.4,l))*(1.-smoothstep(.22,.6,fw))*(major>.5?.4:.0)*mix(.3,1.,vM)*step(.05,vY)*step(1e-4,fw));
   c=mix(c,cGlow,uBump*exp(-dot(vP-uPtr,vP-uPtr)*.05)*.22+ring(vP)*.5);
   gl_FragColor=vec4(mix(cBg,c,edge(vP)),1.);}`}));
  /* dark: the same ground as a cloud of elevation returns */
  const cloud=new Points(geo,new ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:common+palette+`attribute float aH,aM;varying vec4 vC;uniform float uPx;
   void main(){vec3 p=position;float y0=p.y;p.y=raise(p.xz,p.y);vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
   float tw=hash(p.xz*7.);float near=uBump*exp(-dot(p.xz-uPtr,p.xz-uPtr)*.04)+ring(p.xz);
   float es=demS(p.xz),lit=mix(.34,1.5,es);
   vec3 c=tint(aH);c=mix(mix(cOut,c,.14),c,aM)*lit*(.86+.28*tw);
   c=overlay(c,p.xz,aH);c=mix(c,cGlow,clamp(near,0.,1.)*.7);
   float a=edge(p.xz)*(aM>.5?1.:.62)*(1.-smoothstep(-.6,.6,bank(p.xz)));a*=.72+.28*sin(uT*.9+tw*6.28);
   vC=vec4(c,a*(1.-uNear));gl_PointSize=uPx*clamp(9.6/-mv.z,.05,.45)*(1.+near*1.1+heatAt(p.xz)*.5);}`,
  fragmentShader:`varying vec4 vC;void main(){vec2 q=gl_PointCoord-.5;float d=dot(q,q);if(d>.25)discard;gl_FragColor=vec4(vC.rgb,vC.a*smoothstep(.25,.12,d));}`}));
  relief.frustumCulled=cloud.frustumCulled=false;scene.add(relief,cloud);

  /* rivers and the national border, draped as ribbons */
  function ribbon(lines,w,frag){
    const p=[],s=[],o2=[],id=[];let b=0;
    for(const fl of lines){const pts=[];for(let i=0;i<fl.length;i+=2)pts.push([X(fl[i]),Z(fl[i+1])]);
      for(let k=0;k<3;k++){const q=[pts[0]];for(let i=0;i<pts.length-1;i++){const a=pts[i],c=pts[i+1];q.push([a[0]*.75+c[0]*.25,a[1]*.75+c[1]*.25],[a[0]*.25+c[0]*.75,a[1]*.25+c[1]*.75])}q.push(pts[pts.length-1]);pts.splice(0,pts.length,...q)}
      const r=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],c=pts[i],L=Math.hypot(c[0]-a[0],c[1]-a[1]),q=Math.max(1,Math.ceil(L/.22));for(let t=1;t<=q;t++)r.push([lerp(a[0],c[0],t/q),lerp(a[1],c[1],t/q)])}
      let len=Math.random()*9;
      r.forEach((q,i)=>{const a=r[Math.max(0,i-1)],c=r[Math.min(r.length-1,i+1)],dx=c[0]-a[0],dz=c[1]-a[1],L=Math.hypot(dx,dz)||1;if(i)len+=Math.hypot(q[0]-r[i-1][0],q[1]-r[i-1][1]);
        for(const k of[-1,1]){p.push(q[0],lift(hAt(q[0],q[1])),q[1]);o2.push(-dz/L*w*k,dx/L*w*k);s.push(len,k)}
        if(i){const o=b+i*2;id.push(o-2,o-1,o,o-1,o+1,o)}});b+=r.length*2}
    const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(new Float32Array(p),3));g.setAttribute('aS',new BufferAttribute(new Float32Array(s),2));g.setAttribute('aO',new BufferAttribute(new Float32Array(o2),2));g.setIndex(id);
    const me=new Mesh(g,new ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:DoubleSide,vertexShader:common+`attribute vec2 aS,aO;uniform float uW;varying vec2 vS,vP;void main(){vec3 p=position;p.xz+=aO*uW;vP=p.xz;vS=aS;p.y=raise(p.xz,p.y)+.09;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:common+palette+'varying vec2 vS,vP;'+frag}));
    me.frustumCulled=false;me.renderOrder=2;scene.add(me);return me}
const water=new Mesh(geo,new ShaderMaterial({uniforms:U,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
  vertexShader:common+`varying vec2 vP;varying vec3 vW;void main(){vec3 p=position;vP=p.xz;p.y=raise(p.xz,p.y)+.015;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:common+palette+`varying vec2 vP;varying vec3 vW;uniform float uZ;
  float fbm(vec2 p){return noise(p)*.62+noise(p*2.3+7.)*.38;}
  void main(){float sd=bank(vP),fw=fwidth(sd);
   /* far out, hold narrow channels at a readable width */
   float b=sd+clamp(fw*.55,0.,1.1),a=smoothstep(-.5,.5,b/max(fw,.18));float e=edge(vP);a*=1.-((uMode>1&&uMode<5)?layer(vP).a:0.);if(a*e<.01)discard;
   vec2 uv=geoUV(vP);vec4 f=texture2D(tF,uv);vec2 dir=f.xy*2.-1.;dir/=max(length(dir),.2);
   float dep=f.z;dep*=dep;float sea=smoothstep(.012,.06,f.z);
   /* current: noise carried along the channel, in two overlapping phases */
   float s=mix(2.6,1.15,uZ),sp=mix(.42,.9,uZ);float p0=fract(uT*.33),p1=fract(uT*.33+.5);vec2 q=vP*s;
   float n0=fbm(q-dir*p0*sp*s*1.4),n1=fbm(q-dir*p1*sp*s*1.4+31.);float n=mix(n0,n1,abs(p0*2.-1.));
   /* pulses that travel downstream, measured by distance to the sea */
   float D=texture2D(tD,uv).r;float ph=fract(D*mix(.34,.16,uZ)+uT*.2+(fbm(vP*.9)-.5)*.7);
   float pulse=smoothstep(.45,.97,ph)*smoothstep(1.,.97,ph);
   float mid=smoothstep(0.,3.6,sd);
   vec3 riv=mix(cShal,cWater,smoothstep(-.4,1.2,sd));riv=mix(riv,cDeep,mid*.42);
   riv=mix(riv,cGlow,(smoothstep(.5,.78,n)*.34+pulse*mix(.5,.3,mid))*(1.-sea));
   /* bay: stepped depth tints with isobaths, as on a chart */
   float z=dep*2600.;float lv=f.z*9.,st=floor(lv),fr=fract(lv);float t=clamp((st+smoothstep(.0,1.,fr)*.35)/8.,0.,1.);
   vec3 bay=mix(cSea,cDeep,smoothstep(.0,.92,t));
   float il=min(fr,1.-fr)/max(fwidth(lv),1e-4);bay=mix(bay,cGlow,(1.-smoothstep(.4,1.5,il))*.22*step(.5,lv));
   vec2 w=vP*vec2(.55,1.9);float sw=fbm(w+vec2(uT*.12,-uT*.5)+fbm(vP*.35)*2.2),s2=fbm(w*1.9-vec2(uT*.2,uT*.32));
   bay=mix(bay,cGlow,smoothstep(.6,.86,sw*.6+s2*.5)*.3);
   float surf=sin(sd*1.1+uT*1.1+noise(vP*.8)*5.)*.5+.5;bay=mix(bay,cGlow,surf*smoothstep(6.5,1.,sd)*.4);
   vec3 c=mix(riv,bay,sea);
   /* lit bank line */
   c=mix(c,cGlow,(1.-smoothstep(.0,max(fw*1.3,.28),abs(b-.1)))*.35);
   c=mix(c,cGlow,uBump*exp(-dot(vP-uPtr,vP-uPtr)*.05)*.2+ring(vP)*.5);
   gl_FragColor=vec4(mix(cBg,c,smoothstep(0.,.5,e)),a*smoothstep(0.,.25,e));}`}));
  water.frustumCulled=false;water.renderOrder=1;scene.add(water);
  ribbon(GEO.border,.055,`void main(){float a=(1.-smoothstep(.4,1.,abs(vS.y)))*edge(vP);a*=1.-min(1.,layer(vP).a*1.2);gl_FragColor=vec4(cLine,uLine*a*.8*step(.28,fract(vS.x*1.1)));}`);

  /* theme */
  let dark=false;
  const themed=()=>{dark=root.dataset.theme==='dark';const cs=getComputedStyle(root);for(const k in U)if(k[0]==='c')U[k].value.setStyle(cs.getPropertyValue('--m-'+k.slice(1).toLowerCase()).trim(),'srgb-linear');U.uDot.value=dark?1:0;R.setClearColor(U.cBg.value,1);U.uRise.value=calm.matches?1:.15;kick()};

  /* layout and camera */
  let VW=1,VH=1,dpr=1,maxDpr=1.75,narrow=false,stops=[];
  const measure=()=>{stops=[...document.querySelectorAll('[data-view]')].map(el=>{const r=el.getBoundingClientRect();return{k:el.dataset.view,side:el.dataset.side||'',y:r.top+scrollY+(innerWidth<860&&el.classList.contains('half')?innerHeight*.36:r.height/2)}})};
  const size=()=>{VW=innerWidth;VH=canvas.clientHeight||innerHeight;narrow=VW<860;dpr=Math.min(devicePixelRatio||1,narrow?1.5:maxDpr);R.setPixelRatio(dpr);R.setSize(VW,VH,false);cam.aspect=VW/VH;U.uPx.value=VH*dpr*.0235;measure();kick()};
  const viewOf=s=>{const v={...V[s.k],...(dark?V[s.k].dark:0)};let sx=v.sx||0,sy=0;
    if(narrow){sx=0;sy=s.k==='hero'?-.12:.24}else if(s.side==='right')sx=-.2;else if(s.side==='left')sx=.2;
    return{x:X(v.at[0]),z:Z(v.at[1]),d:v.d*(narrow?1.35:1)*(cam.aspect<.7?1.1:1),az:v.az,p:v.p,sx,sy}};
  /* full-detail terrain replaces the quick one when it arrives */
  image('data/terrain.webp').then(e=>{const old=U.tE.value,t=mipped(e);R.initTexture(t);U.tE.value=t;old.dispose();kick()}).catch(()=>{});
  /* study layers load when their section comes near */
  const asked={},need=id=>{if(!asked[id])asked[id]=image('layers/'+id+'.webp').then(e=>{wt.lay[id]=mipped(e);kick()}).catch(()=>{delete asked[id]})};
  const cur={x:0,z:0,d:120,az:-30,p:50,sx:0,sy:0};let first=true,drag=0,dragV=0,tilt=0,active='',wantMode=null;
  const op=window.__open;let since=op?0:9;
  const ptr={x:0,y:0,on:false,nx:0,ny:0};
  const pins=new Map();
  function showPins(k){const want=V[k].pins;for(const[id,p]of pins)if(!want[id]||p.dataset.k!==want[id].join())(p.remove(),pins.delete(id));
    for(const id in want)if(!pins.has(id)){const[t,href]=want[id],p=document.createElement(href?'a':'span');if(href)p.href=href;p.className='pin';p.dataset.k=want[id].join();p.append(Object.assign(document.createElement('b'),{textContent:t}));pinBox.append(p);p._w=p.firstChild.offsetWidth+16;pins.set(id,p)}}
  const names=[['Bay of Bengal',90.0,20.75,'sea'],['Jamuna',90.02,24.98],['Padma',89.42,23.72],['Meghna',91.02,23.02],['Teesta',88.72,26.0]].map(([t,x,y,c])=>{const el=document.createElement('i');el.className='wname '+(c||'');el.textContent=t;pinBox.append(el);return{el,x:X(x),z:Z(y)}});
  const v3=new Vector3(),ray=new Raycaster(),plane=new Plane(new Vector3(0,1,0),-.25),hit=new Vector3(),v2=new Vector2();
  function ground(px,py){v2.set(px/VW*2-1,1-py/VH*2);ray.setFromCamera(v2,cam);return ray.ray.intersectPlane(plane,hit)&&Math.abs(hit.x)<34&&hit.z>-42&&hit.z<54?hit:null}

  let raf=0,last=0,slow=0,count=0;
  const kick=()=>{if(!raf&&!document.hidden){last=performance.now();raf=requestAnimationFrame(frame)}};
  function frame(now){raf=0;const dt=Math.min(.05,(now-last)/1000);last=now;const still=calm.matches;
    if(dt>.03)slow++;if(++count===90){if(slow>55&&maxDpr>1){maxDpr=Math.max(1,maxDpr-.35);size()}slow=count=0}
    if(!still)U.uT.value+=dt;
    U.uRise.value=still?1:lerp(U.uRise.value,1,1-Math.exp(-dt*1.7));
    /* which stop are we between */
    const mid=scrollY+VH/2;let i=0;while(i<stops.length-1&&stops[i+1].y<mid)i++;
    const a=stops[i],b=stops[Math.min(i+1,stops.length-1)];let q=1,wake=1;const f=a===b?0:clamp((mid-a.y)/(b.y-a.y),0,1),near=f<.5?a:b,t=ease(clamp((f-.2)/.6,0,1));
    const va=viewOf(a),vb=viewOf(b);
    if(op&&!op.released){Object.assign(cur,{x:op.cx,z:op.cz,d:VH/(2*Math.tan(Math.PI*16/180)*op.k),az:0,p:op.p,sx:0,sy:0});U.uRise.value=op.rise;U.uAmt.value=0;wake=0}
    else{if(since<9)since+=dt;wake=ease(clamp(since/1.5,0,1));q=still||(first&&!op)?1:1-Math.exp(-dt*lerp(.7,4.2,wake))}
    U.uLine.value=wake;if(!op||op.released)for(const k in cur){let g=lerp(va[k],vb[k],t);if(k==='d')g+=Math.sin(t*Math.PI)*Math.min(14,Math.hypot(va.x-vb.x,va.z-vb.z)*.5);cur[k]=lerp(cur[k],g,q)}first=false;
    if(near.k!==active||dirty){dirty=false;active=near.k;showPins(active);wantMode=V[active];if(active==='profile')need('d_2025');if(active==='dhaka'){need('d_1995');need('d_2010')}}
    if(wantMode){const want=wantMode.mode||0;if(wantMode.lay&&!wt.lay[wantMode.lay])need(wantMode.lay);else if(U.uMode.value===want||U.uAmt.value<.03||still){U.uMode.value=want;if(want){U.uSite.value.set(X(wantMode.site[0]),Z(wantMode.site[1]));U.uR.value=wantMode.r;U.uKeep.value=wantMode.keep||0;if(wantMode.lay){const b=BOX[wantMode.lay];U.tO.value=wt.lay[wantMode.lay];U.uBox.value.set(X(b[0]),Z(b[1]),X(b[2]),Z(b[3]))}U.uLevel.value=hAt(U.uSite.value.x,U.uSite.value.y)-.9}wantMode=null}}
    U.uAmt.value=lerp(U.uAmt.value,wantMode||!U.uMode.value?0:1,still?1:1-Math.exp(-dt*(wantMode?7:2.4)));
    /* drag, parallax */
    if(!ptr.down){drag+=dragV*dt;dragV*=Math.exp(-dt*3);drag*=Math.exp(-dt*.35)}
    tilt=lerp(tilt,still?0:ptr.nx*5*wake,1-Math.exp(-dt*3));const sway=still?0:Math.sin(U.uT.value*.11)*2.5*wake;
    const az=(cur.az+drag+tilt+sway)*Math.PI/180,p=(cur.p-(still?0:ptr.ny*2.5*wake))*Math.PI/180;
    cam.position.set(cur.x+Math.sin(az)*Math.cos(p)*cur.d,Math.sin(p)*cur.d+.5,cur.z+Math.cos(az)*Math.cos(p)*cur.d);cam.lookAt(cur.x,.6,cur.z);
    cam.setViewOffset(VW,VH,-cur.sx*VW,cur.sy*VH,VW,VH);cam.updateMatrixWorld();
    /* probe */
    const g=ptr.on&&wake>.3&&ground(ptr.x,ptr.y);
    if(g){if(U.uPtr.value.x>900)U.uPtr.value.set(g.x,g.z);U.uPtr.value.lerp(v2.set(g.x,g.z),still?1:1-Math.exp(-dt*9));
      const hh=hAt(g.x,g.z);readout.textContent=(LAT0-g.z/10).toFixed(2)+'° N, '+(g.x/K+90).toFixed(2)+'° E, '+(g.z>24&&hh<.5?'Bay of Bengal':hh<1?'near sea level':'about '+Math.round(hh)+' m')}
    readout.classList.toggle('on',!!g);
    U.uBump.value=lerp(U.uBump.value,g&&!still?clamp(cur.d/60,.06,1):0,1-Math.exp(-dt*5));U.uPingT.value+=dt;U.uW.value=clamp(cur.d/64,.36,1.2);U.uZ.value=clamp((cur.d-16)/60,0,1);U.uNear.value=dark?ease(clamp((15-cur.d)/4,0,1)):0;relief.visible=!dark||cur.d<15;cloud.visible=dark&&cur.d>11;
    R.render(scene,cam);if(op)op.ready=true;
    const solid=[...document.querySelectorAll('.hero .txt,.portrait,.panel')].map(e=>e.getBoundingClientRect()).filter(r=>r.bottom>0&&r.top<VH);
    for(const[id,el]of pins){const x=X(P[id][0]),z=Z(P[id][1]);v3.set(x,lift(hAt(x,z))*U.uRise.value+.15+((U.uMode.value===1||U.uMode.value===5)?U.uAmt.value*2.2:0),z).project(cam);
      const sx=(v3.x*.5+.5)*VW,sy=(-v3.y*.5+.5)*VH;el.style.transform=`translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px)`;const lb=el._w,fl=sx+lb>VW-8;el.classList.toggle('flip',fl);const lw=fl?-lb:lb;el.hidden=sy<84||sx<0||sx>VW||sy>VH||solid.some(r=>sy>r.top-16&&sy<r.bottom+16&&Math.max(sx,sx+lw)>r.left&&Math.min(sx,sx+lw)<r.right)}
    const pr=[...pins.values()].filter(e=>!e.hidden).map(e=>e.firstChild.getBoundingClientRect());
    for(const w of names){v3.set(w.x,lift(hAt(w.x,w.z))+.2,w.z).project(cam);const sx=(v3.x*.5+.5)*VW,sy=(-v3.y*.5+.5)*VH,hw=w.el.offsetWidth/2+6;
      w.el.style.transform=`translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) translate(-50%,-50%)`;
      w.el.classList.toggle('off',sy<84||sy>VH-14||sx<hw||sx>VW-hw||[...solid,...pr].some(r=>sx+hw>r.left&&sx-hw<r.right&&sy+14>r.top&&sy-14<r.bottom))}
    if(!still)kick()}

  addEventListener('resize',size);addEventListener('load',measure);document.fonts?.ready.then(measure);new ResizeObserver(measure).observe(document.body);
  addEventListener('scroll',kick,{passive:true});document.addEventListener('visibilitychange',kick);calm.addEventListener?.('change',kick);
  addEventListener('pointermove',e=>{ptr.nx=e.clientX/VW*2-1;ptr.ny=e.clientY/VH*2-1;ptr.x=e.clientX;ptr.y=e.clientY;ptr.on=e.target===canvas&&e.pointerType!=='touch';
    if(ptr.down){const dx=e.clientX-ptr.down;ptr.down=e.clientX;drag-=dx*.22;dragV=-dx*9;ptr.moved+=Math.abs(dx)}kick()},{passive:true});
  root.addEventListener('pointerleave',()=>{ptr.on=false;kick()});
  canvas.addEventListener('pointerdown',e=>{ptr.down=e.clientX||1;ptr.moved=0;dragV=0;root.classList.add('grab')});
  addEventListener('pointerup',e=>{if(ptr.down&&ptr.moved<6){const g=ground(e.clientX,e.clientY);if(g){if(!calm.matches){U.uPing.value.set(g.x,g.z);U.uPingT.value=0}if(active==='contact'){const la=LAT0-g.z/10,lo=g.x/K+90;P.pick=[lo,la];V.contact.pins.pick=['Here'];showPins(active);kick();dispatchEvent(new CustomEvent('place',{detail:la.toFixed(2)+'° N, '+lo.toFixed(2)+'° E'}))}}}ptr.down=0;root.classList.remove('grab')});
  addEventListener('pointercancel',()=>{ptr.down=0;root.classList.remove('grab')});
  new MutationObserver(themed).observe(root,{attributes:true,attributeFilter:['data-theme']});
  size();themed();root.classList.add('live');
}
start().catch(e=>{console.error(e);root.classList.add('nomap')});
