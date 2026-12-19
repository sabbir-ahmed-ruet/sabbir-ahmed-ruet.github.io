/* skills: names float over the Meghalaya hills, real elevation seen from above, and bounce off the real summits */
(()=>{
const F=document.getElementById('peaks');if(!F)return;
const ul=F.querySelector('ul'),cv=F.querySelector('canvas'),root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl=cv.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true});if(!gl)return;
const MP=9,RIP=12;
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const F2=`precision highp float;uniform vec2 R;uniform float K,T,sun,dk,ready;uniform sampler2D H;uniform vec4 V;uniform vec3 C[${MP}];uniform vec4 P[${RIP}];uniform vec3 lo,hi,sd,lt,ln,ac;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.03+7.1)*.27+n(p*4.1+3.3)*.15+n(p*8.3+1.7)*.08;}
/* the picture holds four panels: slope east, slope south, height, contour lines every 150 m */
float pn(vec2 u,float k){return texture2D(H,vec2(u.x,(k+clamp(u.y,.003,.997))/4.)).r;}
float ht(vec2 u){float v=pn(u,2.);return v*v*20.;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y*K-gl_FragCoord.y)/K,u=V.xy+p*V.zw;
 vec2 g=(vec2(pn(u,0.),pn(u,1.))-.5)*2.;vec3 N=vec3(-g,sqrt(max(0.,1.-dot(g,g)))),L=normalize(vec3(cos(sun),sin(sun),.95));
 float h=ht(u),f0=.689,sh=dot(N,L)-f0;vec3 c=mix(lo,hi,smoothstep(.4,9.,h));
 c=sh>0.?mix(c,lt,min(1.,sh*mix(2.3,1.35,dk))*mix(.9,.72,dk)):mix(c,sd,min(1.,-sh*mix(1.75,1.25,dk))*.86);
 float li=pn(u,3.);c=mix(c,ln,smoothstep(.05,.62,li)*mix(.8,.72,dk));
 float cl=smoothstep(.50,.74,fb(p*.0036+vec2(-T*.028,T*.010)));c=mix(c,sd,cl*mix(.06,.28,dk));
 for(int i=0;i<${RIP};i++){vec4 o=P[i];if(o.w<.01)continue;float l=length(p-o.xy),a=o.z,fd=o.w*exp(-a*1.8),r=a*155.,b=exp(-pow((l-r)/(11.+a*17.),2.))*fd;c=mix(c,ac,clamp(b*(.2+li*1.2+max(0.,sh)*.5),0.,.95));c=mix(c,ac,exp(-l*l/620.)*exp(-a*3.2)*o.w*.8);}
 for(int i=0;i<${MP};i++){if(C[i].z<.5)continue;vec2 q2=p-C[i].xy;q2.y=-q2.y;float d=max(abs(q2.x)*.866+q2.y*.5,-q2.y)-3.6;c=mix(c,mix(lt,sd,dk),1.-smoothstep(1.2,2.2,d));c=mix(c,ln,1.-smoothstep(-.4,.5,d));}
 float ed=min(p.y,R.y-p.y)+(fb(p*.011+2.)-.5)*64.,al=smoothstep(4.,62.,ed)*ready;gl_FragColor=vec4(c*al,al);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
const prog=f=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error('link');const u={};return{p,u:n=>u[n]??=gl.getUniformLocation(p,n)}};
let B;try{B=prog(F2)}catch(e){console.warn('skills',e);return}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);let ready=0,lit=0;
const hex=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)/255),PAL={light:{lo:'#e0cfd8',hi:'#d2c7ce',sd:'#4a3641',lt:'#ffffff',ln:'#6f1a40',ac:'#e0432a'},dark:{lo:'#35182c',hi:'#5a2c48',sd:'#14060f',lt:'#f0a68c',ln:'#ffc9a6',ac:'#fff0b8'}};for(const t in PAL)for(const k in PAL[t])PAL[t][k]=hex(PAL[t][k]);
F.classList.add('on');
/* real summits: east and south position in the picture, metres. Most prominent first */
const AR=1920/970,TOPS=[[0.8297,0.7701,1695],[0.9245,0.8082,1666],[0.1755,0.5773,1373],[0.976,0.7608,1798],[0.5958,0.5495,1935],[0.5458,0.5629,1864],[0.4828,0.532,1895],[0.3115,0.6928,822],[0.8646,0.1464,803],[0.713,0.5825,1376],[0.5193,0.2948,680],[0.6599,0.3969,1194],[0.2776,0.3804,495],[0.6109,0.1423,539],[0.2432,0.4907,629],[0.2276,0.733,307],[0.2214,0.2454,515],[0.1698,0.0505,389],[0.5589,0.0897,298],[0.7031,0.1268,238]];
const shade=document.createElement('div');shade.className='shade';shade.setAttribute('aria-hidden','true');cv.after(shade);
const N=[...ul.children].map((e,i)=>{const[x,y,px,py]=e.dataset.at.split(' ').map(Number),g=document.createElement('span');g.textContent=e.textContent;g.className=e.className;shade.append(g);const a=i*2.4;return{e,g,i,fx:x,fy:y,px,py,x:0,y:0,vx:Math.cos(a)*18,vy:Math.sin(a)*18,c:20+i*5%11,z:still?0:170,vz:0,sq:0,in:still,hit:0,at:null,cnt:0,over:0,base:0,ov:0}});

let W=0,H=0,K=1,ph=false,S=[],drag=null,seen=0,on=false,raf=0,T=30,last=0,slow=.016,rn=0,cap=1.5;const m={x:0,y:0,vx:0,vy:0,t:0};
const rip=Array.from({length:RIP},()=>({x:0,y:0,t:99,s:0})),Pu=new Float32Array(RIP*4),ping=(x,y,s)=>{const r=rip[rn++%RIP];r.x=x;r.y=y;r.t=0;r.s=s};
const C=new Float32Array(MP*3);let V=[0,0,1,1];
function size(){const oW=W,oH=H;W=F.clientWidth;ph=W<900;H=ph?1010:Math.max(600,Math.min(720,innerHeight*.8));F.style.height=H+'px';K=Math.min(cap,devicePixelRatio||1);cv.width=Math.round(W*K);cv.height=Math.round(H*K);H=cv.height/K;gl.viewport(0,0,cv.width,cv.height);
 const s=Math.max(W/AR,H)*(ph?1.2:1.03),iw=s*AR,ih=s,u0=Math.max(0,Math.min(1-W/iw,(ph?.272:.5)-W/iw/2)),v0=(1-H/ih)*(ph?.25:.4);V=[u0,v0,1/iw,1/ih];S=[];const gap=ph?150:Math.max(190,W*.15);
 for(const[a,b]of TOPS){const x=(a-u0)*iw,y=(b-v0)*ih;if(S.length<(ph?6:8)&&x>(ph?26:46)&&x<W-(ph?26:46)&&y>74&&y<H-74&&S.every(o=>Math.hypot(o.x-x,(o.y-y)*1.25)>gap))S.push({x,y,q:ph?10:13})}C.fill(0);S.forEach((o,i)=>C.set([o.x,o.y,1],i*3));
 for(const n of N){n.w=n.e.offsetWidth;n.h=n.e.offsetHeight;n.hw=n.w/2+(ph?5:9);n.hh=n.h/2+(ph?4:6);if(oW){n.x*=W/oW;n.y*=H/oH}else{n.x=(ph?n.px:n.fx)*W;n.y=(ph?n.py:n.fy)*H}}
 for(let k=0;k<260;k++)solve(0);
 if(!on)draw(0)}
/* keep names off the summits, off each other and inside the land. dt 0 only settles the layout */
function solve(dt){const live=dt>0;
 for(const n of N){if(drag===n)continue;
  for(const s of S){const ox=s.x-n.x,oy=s.y-n.y,cx=Math.max(-n.hw,Math.min(n.hw,ox)),cy=Math.max(-n.hh,Math.min(n.hh,oy));let nx=cx-ox,ny=cy-oy,d=Math.hypot(nx,ny),pen;
   if(Math.abs(ox)<n.hw&&Math.abs(oy)<n.hh){const ax=n.hw-Math.abs(ox),ay=n.hh-Math.abs(oy);if(ay<=ax){nx=0;ny=oy>0?-1:1;pen=ay+s.q}else{ny=0;nx=ox>0?-1:1;pen=ax+s.q}}else{if(d>=s.q)continue;pen=s.q-d;nx/=d||1;ny/=d||1}
   const wx=n.hw*1.07+4;if(Math.abs(nx)>.5&&(nx<0?n.x-pen<wx:n.x+pen>W-wx)){nx=0;ny=oy>0?-1:1;if(ny<0?n.y-n.hh<70:n.y+n.hh>H-70)ny=-ny;pen=n.hh+s.q+6-Math.abs(oy)}
   if(live&&T<n.over){if(n.over-T<.3)n.over=T+.3;continue}
   const mv=live?Math.min(pen,260*dt):pen*.5;n.x+=nx*mv;n.y+=ny*mv;if(!live)continue;
   const v=n.vx*nx+n.vy*ny;if(v<0){n.vx-=2*v*nx;n.vy-=2*v*ny}
   if(T-n.hit>.45&&n.in){n.cnt=n.at===s&&T-n.hit<4.5?n.cnt+1:1;n.at=s;n.hit=T;if(n.cnt>2){n.cnt=0;n.over=T+2.6;const gx=W/2-n.x,gy=H/2-n.y,gl_=Math.hypot(gx,gy)||1;n.vx=gx/gl_*95;n.vy=gy/gl_*95;n.vz=Math.max(n.vz,150);ping(s.x,s.y,1);continue}const b=62+Math.min(60,-Math.min(0,v));n.vx=nx*b+n.vx*.5;n.vy=ny*b+n.vy*.5;n.vz=Math.max(n.vz,215);n.sq=1;ping(s.x,s.y,1)}}
  const mx=n.hw*1.07+4,my=(ph?36:42)+n.hh*.6;if(n.x<mx){n.x=mx;n.vx=Math.abs(n.vx)}else if(n.x>W-mx){n.x=W-mx;n.vx=-Math.abs(n.vx)}if(n.y<my){n.y=my;n.vy=Math.abs(n.vy)}else if(n.y>H-my){n.y=H-my;n.vy=-Math.abs(n.vy)}}
 for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j],dx=b.x-a.x,dy=b.y-a.y,px=a.hw+b.hw-Math.abs(dx),py=a.hh+b.hh-Math.abs(dy);if(px<=0||py<=0)continue;if(live&&Math.min(px,py)>4){const l=a.w>b.w?a:b;l.ov+=dt;if(l.ov>.25){l.ov=0;l.over=Math.max(l.over,T+1.8)}}const ma=drag===a?1e6:a.w*a.h,mb=drag===b?1e6:b.w*b.h,ra=mb/(ma+mb),rb=1-ra;
  const ax=px<py,sg=(ax?dx:dy)>=0?1:-1,p=live?Math.min(ax?px:py,150*dt):(ax?px:py)*.5;if(ax){a.x-=sg*p*ra;b.x+=sg*p*rb}else{a.y-=sg*p*ra;b.y+=sg*p*rb}
  if(live){const k=ax?'vx':'vy',r=(b[k]-a[k])*sg;if(r<0){a[k]+=r*sg*1.7*ra;b[k]-=r*sg*1.7*rb}}}}
function draw(dt){T+=dt;seen+=dt;
 if(dt>0){const k=Math.exp(-dt*1.1);for(const n of N){if(!n.in&&seen>.15+n.i*.075){n.in=true;n.vz=-40}
   if(drag===n){const tx=m.x-n.ox,ty=m.y-n.oy;n.vx=(tx-n.x)/Math.max(dt,.008)*.5;n.vy=(ty-n.y)/Math.max(dt,.008)*.5;n.x=tx;n.y=ty;n.z+=(26-n.z)*Math.min(1,dt*10);n.vz=0;continue}
   const v=Math.hypot(n.vx,n.vy)||1,a=Math.sin(T*.23+n.i*2.7)*.22*dt,ca=Math.cos(a),sa=Math.sin(a),cr=n.c*Math.max(1,W/1250),f=(cr+(v-cr)*k)/v,q=Math.min(f*v,520)/v,x=n.vx*q,y=n.vy*q;n.vx=x*ca-y*sa;n.vy=x*sa+y*ca;n.x+=n.vx*dt;n.y+=n.vy*dt;
   if(n.in){n.base+=((T<n.over?30:0)-n.base)*Math.min(1,dt*4);n.vz-=820*dt;n.z+=n.vz*dt;if(n.z<n.base){n.z=n.base;if(n.vz<-60){if(n.vz<-250)ping(n.x,n.y,.3);n.vz*=-.42}else n.vz=0}}n.ov=Math.max(0,n.ov-dt*.3);n.sq*=Math.exp(-dt*5)}
  solve(dt);m.vx*=.8;m.vy*=.8}
 for(const n of N){const z=n.z+(still?0:Math.sin(T*1.1+n.i*1.7)*1.6+1.6),s=1+z/300,w=Math.sin(T*26)*n.sq*.045,o=n.in?Math.max(0,Math.min(1,1.25-(n.z-40)/120)):0;n.e.style.opacity=o;n.e.style.transform=`translate(${(n.x-n.w/2).toFixed(2)}px,${(n.y-n.h/2-z*.35).toFixed(2)}px) rotate(${(n.vx*.012).toFixed(3)}deg) scale(${(s+w).toFixed(4)},${(s-w).toFixed(4)})`;
  n.g.style.opacity=o*Math.max(.1,.42-z*.0045);n.g.style.transform=`translate(${(n.x-n.w/2+6+z*.5).toFixed(2)}px,${(n.y-n.h/2+9+z*.62).toFixed(2)}px)`}
 lit+=(ready-lit)*(still?1:Math.min(1,dt*2.5));
 for(let i=0;i<RIP;i++){const r=rip[i];r.t+=dt;Pu.set([r.x,r.y,r.t,r.t<3?r.s:0],i*4)}
 const dk=root.dataset.theme==='dark',c=PAL[dk?'dark':'light'];gl.useProgram(B.p);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(B.u('R'),W,H);gl.uniform1f(B.u('K'),K);gl.uniform1f(B.u('ready'),lit);gl.uniform4fv(B.u('V'),V);gl.uniform3fv(B.u('C'),C);gl.uniform1f(B.u('T'),T);gl.uniform1f(B.u('dk'),dk?1:0);gl.uniform1f(B.u('sun'),-2.36+Math.sin(T*.16)*.6);gl.uniform4fv(B.u('P'),Pu);for(const k in c)gl.uniform3fv(B.u(k),c[k]);gl.drawArrays(gl.TRIANGLES,0,3)}
function loop(now){if(!on)return;const g=(now-last)/1000;last=now;if(g<.2){slow=slow*.95+g*.05;if(slow>.03&&cap>.8){cap=cap>1?1:.75;slow=.016;size()}}draw(Math.min(.033,g||.016));raf=requestAnimationFrame(loop)}
const at=e=>{const r=F.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top};
F.addEventListener('pointermove',e=>{if(still||e.pointerType!=='mouse')return;const x=m.x,y=m.y,t=e.timeStamp;at(e);const d=Math.max(8,t-m.t)/1000;m.t=t;if(drag||d>.2)return;const vx=(m.x-x)/d,vy=(m.y-y)/d;for(const n of N){const r=Math.hypot((n.x-m.x)/(n.hw+30),(n.y-m.y)/(n.hh+30));if(r<1){n.vx+=Math.max(-900,Math.min(900,vx))*.03*(1-r);n.vy+=Math.max(-900,Math.min(900,vy))*.03*(1-r)}}});
F.addEventListener('pointerdown',e=>{if(still)return;at(e);const n=e.pointerType==='mouse'&&N.find(n=>n.e===e.target);if(n){drag=n;n.ox=m.x-n.x;n.oy=m.y-n.y;F.setPointerCapture(e.pointerId);e.preventDefault();return}
 ping(m.x,m.y,1);for(const n of N){const dx=n.x-m.x,dy=n.y-m.y,l=Math.hypot(dx,dy)||1;if(l<230){const q=(1-l/230);n.vx+=dx/l*150*q;n.vy+=dy/l*150*q;n.vz=Math.max(n.vz,230*q)}}});
for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{if(drag){const v=Math.hypot(drag.vx,drag.vy);if(v>420){drag.vx*=420/v;drag.vy*=420/v}}drag=null});
/* the terrain picture loads when the section comes near */
const load=()=>{const g=new Image();g.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,g);ready=1;if(still||!on){lit=still?1:lit;draw(0)}};g.src=F.dataset.land};
new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){o.disconnect();load()}},{rootMargin:'1400px 0px'}).observe(F);
document.fonts.ready.then(()=>{size();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;size()}});
 if(still){draw(0);new MutationObserver(()=>draw(0)).observe(root,{attributeFilter:['data-theme']});return}
 new IntersectionObserver(([x])=>{if(x.isIntersecting&&!on){on=true;last=performance.now();slow=.016;raf=requestAnimationFrame(loop)}else if(!x.isIntersecting){on=false;cancelAnimationFrame(raf)}},{rootMargin:'0px 0px -12% 0px'}).observe(F)});
})();
