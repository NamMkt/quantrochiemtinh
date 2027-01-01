// Offscreen renderer. Only the animation clock and GPU work run here.
const C=(w,h=w)=>new OffscreenCanvas(w,h);
const programs=new Map();
let grain;
function grainTexture(){
 if(!grain){
   grain=new Uint8Array(512*512);
   let sd=517;
   for(let i=0;i<grain.length;i++)grain[i]=255*((sd=sd*16807%2147483647)/2147483647);
 }
 return grain
}
let canvas,g,frame,active,dispose=[],quality=1;
const own=(type,obj)=>{dispose.push([type,obj]);return obj};
function program(id){
 if(programs.has(id))return programs.get(id);
 const p=g.createProgram();
 for(const [i,source] of shaders[id].entries()){
   const s=g.createShader(i?g.FRAGMENT_SHADER:g.VERTEX_SHADER);
   g.shaderSource(s,'#version 300 es\n'+source);g.compileShader(s);
   g.attachShader(p,s);g.deleteShader(s);
 }
 g.linkProgram(p);programs.set(id,p);return p
}
// Flush matching meshes in one instanced draw, preserving material and texture boundaries.
function instances(un){
 const buffer=own('Buffer',g.createBuffer()), stride=13, data=new Float32Array(768*stride);
 let geometry,mat,count=0;
 g.bindBuffer(g.ARRAY_BUFFER,buffer);g.bufferData(g.ARRAY_BUFFER,data.byteLength,g.STREAM_DRAW);
 function flush(){
  if(!count)return;
  g.bindVertexArray(geometry[0]);g.bindBuffer(g.ARRAY_BUFFER,buffer);
  g.bufferSubData(g.ARRAY_BUFFER,0,data,0,count*stride);
  if(!geometry.configured){
   for(let i=0;i<5;i++){
    g.enableVertexAttribArray(i+2);g.vertexAttribPointer(i+2,i===4?1:3,g.FLOAT,false,stride*4,i*12);
    g.vertexAttribDivisor(i+2,1)
   }
   geometry.configured=true;
  }
  g.uniform1i(un('mat'),mat);
  if(geometry.indexed)g.drawElementsInstanced(g.TRIANGLES,geometry[1],g.UNSIGNED_SHORT,0,count);else g.drawArraysInstanced(g.TRIANGLES,0,geometry[1],count);count=0
 }
 function draw(shape,R=[1,0,0,0,1,0,0,0,1],P=[0,0,0],sc=1,m=0){
   if(shape!==geometry||mat!==m||count===768)flush();
   geometry=shape;mat=m;
   let at=count++*stride;
   data.set(R,at);data.set(P,at+9);data[at+12]=sc;
 }
 return {draw,flush}
}
function stop(){
 cancelAnimationFrame(frame);active=null;
 if(!g)return;
 g.useProgram(null);g.bindVertexArray(null);
 for(const [type,obj] of dispose)g['delete'+type](obj);
 dispose=[];g.activeTexture(g.TEXTURE0);
}
function error(id,e){stop();postMessage({id,error:String(e)})}
let cardsReady;
const decodeCards=urls=>Promise.all(urls.map(async url=>createImageBitmap(await (await fetch(url)).blob())));
async function play(job){
 stop();active=job;
 const {id,family,scene,mobile,span,layer}=job;
 let duration=job.duration;
 program(family);
 const pics=job.urls?await (cardsReady||decodeCards(job.urls)):[];
 if(job.urls)cardsReady=null;
 if(active!==job){pics.forEach(p=>p.close());return}
 const resize=()=>{
   const size=Math.max(300,Math.round(job.size*quality));
   if(canvas.width!==size)canvas.width=canvas.height=size;
   g.viewport(0,0,size,size)
 };
 resize();
 const draw=builders[family](g,scene,own,pics,layer);
 pics.forEach(p=>p.close());
 let start,last,x=0,y=0,slow=0,fast=0,frames=0,first,gap=0,revealed=false;
 function tick(now){
  if(active!==job)return;
  try{
   const elapsed=now-last,limited=mobile&&family!==2;
   if(last&&elapsed<(limited?29:13)){frame=requestAnimationFrame(tick);return}
   if(last){
    slow=elapsed>(limited?43:26)?slow+1:0;
    fast=elapsed<(limited?36:19)?fast+1:0;
    // Avoid reallocating the framebuffer mid-animation. Carry feedback into the next scene.
    if(slow===2&&quality>.72){quality=Math.max(.72,quality*.86);fast=0}
    if(fast===36&&quality<1)quality=Math.min(1,quality+.06);
   }
   // Play the full motion after setup. Don't jump ahead after a stalled frame.
   start??=now;
   if(family===2&&elapsed>34)start+=elapsed-34;
   let progress=Math.min(1,(now-start)/duration);
   if(!revealed && (family!==2 || scene) && now-start>=duration-600){
    revealed=true;postMessage({id,reveal:true});
   }
   x+=((job.dx||0)-x)*.21;y+=((job.dy||0)-y)*.21;
   let stamp=performance.now();
   first??=stamp;
   if(frames)gap=Math.max(gap,stamp-job.prev);
   job.prev=stamp;frames++;
   draw((.055+.945*progress)*span,x,y);
   last=now;
   if(progress<1)frame=requestAnimationFrame(tick);
   else{
    postMessage({id,done:true,frames,ms:stamp-first,gap,size:canvas.width});
    stop();
   }
  }catch(e){error(id,e)}
 }
 // The astrolabe moves from its first frame, independent of the chart iframe.
 if(family===2&&scene===1){tick(performance.now());return}
 // Submit a primer while the browser is composing the new page.
 draw(.055*span,0,0);
 // Wait for the primer without blocking the worker or waiting for the whole chart.
 g.flush();
 const settling=job.waitChart&&(family===3||(family===6&&scene===3));
 const limit=performance.now()+(settling?1150:job.waitChart?500:200);
 let fence,submitted=false,deadline;
 function begin(now){
   if(active!==job)return;
   // Insert the fence after the browser has submitted the first layout, so it
   // represents the outstanding work, including the last frame of the primer.
   if(!submitted&&(!job.waitChart||performance.now()>=limit)){
     submitted=true;
     fence=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);
     if(fence)own('Sync',fence);
     g.flush();deadline=performance.now()+180;
   }
   if(!submitted||(fence&&performance.now()<deadline&&g.clientWaitSync(fence,0,0)===g.TIMEOUT_EXPIRED)){
     frame=requestAnimationFrame(begin);return;
   }
   tick(now);
 }
 frame=requestAnimationFrame(begin)
}
onmessage=({data:j})=>{
 try{
  if(j.canvas){
    canvas=j.canvas;g=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
    if(!g)throw Error('WebGL2 unavailable')
  }
  if(j.boot){
    if(j.urls){cardsReady=decodeCards(j.urls);cardsReady.catch(()=>{cardsReady=null})}
    program(j.boot);g.flush();return
  }
  if(j.warm){if(!active&&g&&!g.isContextLost())program(j.warm);return}
  if(j.chartReady){
    if(active?.id===j.id){active.waitChart=false}
    return;
  }
  if(j.cancel){if(active?.id===j.id)stop();return}
  if(j.dx!==undefined){if(active?.id===j.id)Object.assign(active,j);return}
  if(!g||g.isContextLost())throw Error('context lost');
  play(j).catch(e=>{if(active===j)error(j.id,e)})
 }catch(e){error(j.id,e)}
};

const shaders={
2:[`
layout(location=0) in vec3 p;layout(location=1) in vec3 n;
layout(location=2) in mat3 rot;layout(location=5) in vec3 pos;layout(location=6) in float sc;
out vec3 N,P,L;
uniform mat3 eye;void main(){P=eye*(rot*(p*sc)+pos);N=eye*rot*n;L=p;gl_Position=vec4(P.xy/1.57,-P.z*.4,1.-P.z*.15);}`,`
precision highp float;in vec3 N,P,L;out vec4 frag;
uniform float time;uniform int mat;uniform sampler2D dial;uniform sampler2D patina;
float noise(vec2 p){return texture(patina,p).r;}
float gauss(float x){return exp(-x*x);}
void main(){
 vec3 n=normalize(N),v=normalize(vec3(0.,0.,6.66)-P);
 vec2 l=L.xy;float rad=length(l);
 vec2 uv=vec2(.5)+l*vec2(.5,-.5);
 float ink=0.;
 float hair=noise(vec2(rad*1.45,l.y*.02));float micro=noise(l*1.7+L.z);
 float soft=noise(l*.024);
 if(mat==1||mat==6){
   ink=texture(dial,uv).r;
   vec2 stepUV=vec2(.00085,0.);
   vec2 slope=vec2(texture(dial,uv+stepUV).r-texture(dial,uv-stepUV).r,texture(dial,uv-stepUV.yx).r-texture(dial,uv+stepUV.yx).r);
   n=normalize(n-vec3(slope*.24,0.));
 }
 vec3 r=reflect(-v,n);
 vec3 q=normalize(r+vec3(P.x*.45+.085*sin(time*1.6),.28*P.y,0.));
 float a=q.x-.48*q.y;
 float strip=gauss((a+.58)*6.)+.7*gauss((a-.69)*11.)+.56*gauss((a+.25)*24.);
 float sky=smoothstep(.0,.65,q.y);
 float key=pow(max(0.,dot(q,normalize(vec3(-.55,.62,.8)))),14.);
 float rim=pow(1.-abs(dot(v,n)),3.);
 float fill=max(0.,dot(n,normalize(vec3(-.4,.8,.45))));
 float value=.115+.36*sky+.11*fill+.11*gauss((q.y+.72)*12.)+.16*rim+strip*(.45+.5*sky)+.68*key+.13*gauss((q.y+.08)*9.);
 value*=.91+.09*soft+.085*(micro-.5)+.09*(hair-.5);
 vec3 col=mix(vec3(.64,.28,.115),vec3(1.,.78,.48),smoothstep(.02,.74,value))*value+vec3(.135,.058,.022)+max(0.,value-.59)*vec3(.24,.34,.6);
 if(mat==1||mat==6){
   vec3 enamel=mat==1?vec3(.102,.036,.042):vec3(.065,.068,.061);
   enamel+=vec3(.19,.11,.067)*(.32+soft*.27+.36*fill+.2*hair+.35*strip)+.13*key;
   if(mat==1&&rad>.611&&rad<.807)enamel+=vec3(.12,.052,.034);
   col=mix(enamel,col*.65+vec3(.54,.36,.17),ink);
 }
 if(mat==2)col=vec3(.96,.84,.69)*(.42+.57*fill+.23*strip+.31*rim+.5*key);
 if(mat==3)col=vec3(.095,.031,.029)+col*.16;
 if(mat==4)col+=vec3(.33,.195,.075);
 if(mat==5){
 vec2 p=l/.885;
 float side=(p.y>0.?length(p-vec2(0,.5))-.5:.5-length(p+vec2(0,.5)));
 side=p.y>0.?min(p.x,side):max(p.x,side);
 float eye=length(vec2(p.x,abs(p.y)-.5))-.118;
 float cut=min(abs(side),abs(eye));
 float light=smoothstep(-.004,.004,side*sign(eye));
 vec2 xy=l*mat2(.8,.6,-.25,.65);
 float m=noise(xy*.009)*.5+noise(xy*.025)*.28+noise(xy*.067)*.14+noise(xy*.15)*.08;
 float vein=gauss((m-.54)*40.);
 vec3 jade=mix(vec3(.018,.095,.089),vec3(.22,.47,.36),m*m*1.52)+vec3(.095,.13,.08)*vein;
 vec3 white=mix(vec3(.68,.75,.59),vec3(1.,.97,.86),m)+.065*vein;
 vec3 stone=mix(jade,white,light)*(.75+.27*n.y+.12*fill+.09*soft)+.15*key+.065*strip+.08*rim;
 stone*=.7+.3*smoothstep(.002,.04,cut);
 stone+=vec3(.12,.105,.071)*gauss((cut-.017)*95.);
 col=mix(col+.15,stone,smoothstep(.004,.009,cut));
 }
 frag=vec4(min(col,vec3(1.,.984,.91)),1.);
}`],
3:[`
layout(location=0) in vec3 p;layout(location=1) in vec3 n;
layout(location=2) in mat3 rot;layout(location=5) in vec3 pos;layout(location=6) in float sc;
out vec3 N,P,L;
uniform mat3 eye;void main(){P=eye*(rot*(p*sc)+pos);N=eye*rot*n;L=p;gl_Position=vec4(P.xy/1.57,-P.z*.4,1.-P.z*.15);}`,`
precision highp float;in vec3 N,P,L;out vec4 frag;
uniform float time;uniform int mat;uniform sampler2D dial;uniform sampler2D patina;
float noise(vec2 p){return texture(patina,p).r;}
float gauss(float x){return exp(-x*x);}
void main(){
 vec3 n=normalize(N),v=normalize(vec3(0.,0.,6.66)-P);
 vec2 l=L.xy;float rad=length(l);
 vec2 uv=vec2(.5)+l*vec2(.5,-.5);
 float ink=texture(dial,uv).r;
 float hair=noise(vec2(rad*1.45,l.y*.02));float micro=noise(l*1.7+L.z);
 float soft=noise(l*.024);
 if(mat==1||mat==6){
   vec2 stepUV=vec2(.00085,0.);
   vec2 slope=vec2(texture(dial,uv+stepUV).r-texture(dial,uv-stepUV).r,texture(dial,uv-stepUV.yx).r-texture(dial,uv+stepUV.yx).r);
   n=normalize(n-vec3(slope*.24,0.));
 }
 vec3 r=reflect(-v,n);
 vec3 q=normalize(r+vec3(P.x*.45+.085*sin(time*1.6),.28*P.y,0.));
 float a=q.x-.48*q.y;
 float strip=gauss((a+.58)*6.)+.7*gauss((a-.69)*11.)+.56*gauss((a+.25)*24.);
 float sky=smoothstep(.0,.65,q.y);
 float key=pow(max(0.,dot(q,normalize(vec3(-.55,.62,.8)))),14.);
 float rim=pow(1.-abs(dot(v,n)),3.);
 float fill=max(0.,dot(n,normalize(vec3(-.4,.8,.45))));
 float value=.115+.36*sky+.11*fill+.11*gauss((q.y+.72)*12.)+.16*rim+strip*(.45+.5*sky)+.68*key+.13*gauss((q.y+.08)*9.);
 value*=.91+.09*soft+.085*(micro-.5)+.09*(hair-.5);
 vec3 col=mix(vec3(.64,.28,.115),vec3(1.,.78,.48),smoothstep(.02,.74,value))*value+vec3(.135,.058,.022)+max(0.,value-.59)*vec3(.24,.34,.6);
 if(mat==1||mat==6){
   vec3 enamel=mat==1?vec3(.102,.036,.042):vec3(.065,.068,.061);
   enamel+=vec3(.19,.11,.067)*(.32+soft*.27+.36*fill+.2*hair+.35*strip)+.13*key;
   if(mat==1&&rad>.611&&rad<.807)enamel+=vec3(.12,.052,.034);
   col=mix(enamel,col*.65+vec3(.54,.36,.17),ink);
 }
 if(mat==2)col=vec3(.96,.84,.69)*(.42+.57*fill+.23*strip+.31*rim+.5*key);
 if(mat==3)col=vec3(.095,.031,.029)+col*.16;
 if(mat==4)col+=vec3(.33,.195,.075);
 if(mat==5||mat==6||mat==7){
 vec2 p=l;
 if(mat==7){
   p=(P.xy*vec2(1.,1.)/max(.001,length(P)))*1.22*(.86+rad*.13);
   float theta=.34*time+.35;
   p=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*p;
 }
 vec2 st=mat2(.77,.52,-.26,.81)*p+float(mat)*.12;
 float f=noise(st*.008)*.42+noise(st*.018)*.28+noise(st*.045)*.14+noise(st*.109)*.10+noise(st*.31)*.06;
 float line=gauss((f-.53)*60.)*.075+gauss((f-.38)*46.)*.06;
 vec3 dark=mix(vec3(.007,.054,.051),vec3(.19,.60,.46),f*f*1.48)+vec3(.63,.89,.71)*line;
 vec3 pale=mix(vec3(.62,.68,.51),vec3(1.05,1.025,.925),f)+line*.35;
 float white=mat==5?0.:1.;
 float cut=length(p-vec2(0.,.5))-.126;
 if(mat==7){
   float d=p.y>0.?min(p.x,length(p-vec2(0,.5))-.5):max(p.x,.5-length(p+vec2(0,.5)));
   cut=length(vec2(p.x,abs(p.y)-.5))-.122;
   white=smoothstep(-.01,.01,-d);
 }
 vec3 base=mix(dark,pale,mix(white,1.-white,1.-smoothstep(-.005,.005,cut)));
 float edge=gauss(cut*105.);
 float spec=pow(max(dot(r,normalize(vec3(-.48,.66,.7))),0.),28.);
 float band=gauss((a+.41)*11.)*smoothstep(-.15,.7,q.y);
 col=base*(.54+.48*fill+.19*soft+.08*n.y)+vec3(1.,.93,.79)*(.37*spec+.18*band+.22*rim+.075*strip+.05*sky);
 col*=1.-edge*.44;
 col+=vec3(.24,.20,.13)*gauss((cut+.01)*120.);
 if(mat==7){
   float rr=length(p);
   vec3 glass=vec3(.075,.11,.10)+vec3(.33,.27,.16)*sky+.2*strip+.18*rim;
   col=mix(base*(.78+.16*fill),glass,smoothstep(.94,.98,rr));
   col+=vec3(.95,.91,.78)*(.8*spec+.25*band+.5*rim+.3*gauss((rr-.955)*75.)+.52*gauss((rad-.965)*56.));
   col+=vec3(.5,.34,.17)*smoothstep(.81,1.,rad);
 }
 }
 if(mat==8){
 float b=max(abs(L.y),abs(L.x));
 col=vec3(.55,.32,.125)+col*.65+vec3(.24,.22,.15)*smoothstep(.77,.99,b)+.05*micro;
 col+=vec3(.13,.115,.07)*gauss((L.y-.61)*5.);
 if(abs(n.z)<.51)col*=.46;
 }
 frag=vec4(min(col,vec3(1.,.986,.934)),1.);
}`],
6:[`
layout(location=0) in vec3 p;layout(location=1) in vec3 n;
layout(location=2) in mat3 rot;layout(location=5) in vec3 pos;layout(location=6) in float sc;
out vec3 N,P,L;
uniform mat3 eye;void main(){P=eye*(rot*(p*sc)+pos);N=eye*rot*n;L=p;gl_Position=vec4(P.xy/1.57,-P.z*.4,1.-P.z*.15);}`,`
precision highp float;in vec3 N,P,L;out vec4 frag;
uniform float time;uniform int mat;uniform sampler2D dial;uniform sampler2D patina;
uniform sampler2D nextNum; 
// Interpolate signed contours. A moving meniscus joins separated strokes.
float digit(vec2 p,float w){
  float melt=4.*w*(1.-w);
  p+=melt*vec2(.022*sin(10.*p.y-5.*w),.014*cos(12.*p.x+4.*w));
  float a=texture(dial,p).r-.5,b=texture(nextNum,p).r-.5;
  return mix(a,b,w)+melt*(.038+.18*sqrt((a-b)*(a-b)+.0025));
}
float noise(vec2 p){return texture(patina,p).r;}
float gauss(float x){return exp(-x*x);}
void main(){
 vec3 n=normalize(N),v=normalize(vec3(0.,0.,6.66)-P);
 vec2 l=L.xy;float rad=length(l);
 vec2 uv=vec2(.5)+l*vec2(.5,-.5);
 float ink=texture(dial,uv).r;
 float hair=noise(vec2(rad*1.45,l.y*.02));float micro=noise(l*1.7+L.z);
 float soft=noise(l*.024);
 if(mat==1||mat==6){
   vec2 stepUV=vec2(.00085,0.);
   vec2 slope=vec2(texture(dial,uv+stepUV).r-texture(dial,uv-stepUV).r,texture(dial,uv-stepUV.yx).r-texture(dial,uv+stepUV.yx).r);
   n=normalize(n-vec3(slope*.24,0.));
 }
 vec3 r=reflect(-v,n);
 vec3 q=normalize(r+vec3(P.x*.45+.085*sin(time*1.6),.28*P.y,0.));
 float a=q.x-.48*q.y;
 float strip=gauss((a+.58)*6.)+.7*gauss((a-.69)*11.)+.56*gauss((a+.25)*24.);
 float sky=smoothstep(.0,.65,q.y);
 float key=pow(max(0.,dot(q,normalize(vec3(-.55,.62,.8)))),14.);
 float rim=pow(1.-abs(dot(v,n)),3.);
 float fill=max(0.,dot(n,normalize(vec3(-.4,.8,.45))));
 float value=.115+.36*sky+.11*fill+.11*gauss((q.y+.72)*12.)+.16*rim+strip*(.45+.5*sky)+.68*key+.13*gauss((q.y+.08)*9.);
 value*=.91+.09*soft+.085*(micro-.5)+.09*(hair-.5);
 vec3 col=mix(vec3(.64,.28,.115),vec3(1.,.78,.48),smoothstep(.02,.74,value))*value+vec3(.135,.058,.022)+max(0.,value-.59)*vec3(.24,.34,.6);
 if(mat==1||mat==6){
   vec3 enamel=mat==1?vec3(.102,.036,.042):vec3(.065,.068,.061);
   enamel+=vec3(.19,.11,.067)*(.32+soft*.27+.36*fill+.2*hair+.35*strip)+.13*key;
   if(mat==1&&rad>.611&&rad<.807)enamel+=vec3(.12,.052,.034);
   col=mix(enamel,col*.65+vec3(.54,.36,.17),ink);
 }
 if(mat==2)col=vec3(.96,.84,.69)*(.42+.57*fill+.23*strip+.31*rim+.5*key);
 if(mat==3)col=vec3(.095,.031,.029)+col*.16;
 if(mat==4)col+=vec3(.33,.195,.075);
 if(mat==5||mat==6||mat==7){
 vec2 p=l;
 if(mat==7){
   p=(P.xy*vec2(1.,1.)/max(.001,length(P)))*1.22*(.86+rad*.13);
   float theta=.34*time+.35;
   p=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*p;
 }
 vec2 st=mat2(.77,.52,-.26,.81)*p+float(mat)*.12;
 float f=noise(st*.008)*.42+noise(st*.018)*.28+noise(st*.045)*.14+noise(st*.109)*.10+noise(st*.31)*.06;
 float line=gauss((f-.53)*60.)*.075+gauss((f-.38)*46.)*.06;
 vec3 dark=mix(vec3(.007,.054,.051),vec3(.19,.60,.46),f*f*1.48)+vec3(.63,.89,.71)*line;
 vec3 pale=mix(vec3(.62,.68,.51),vec3(1.05,1.025,.925),f)+line*.35;
 float white=mat==5?0.:1.;
 float cut=length(p-vec2(0.,.5))-.126;
 if(mat==7){
   float d=p.y>0.?min(p.x,length(p-vec2(0,.5))-.5):max(p.x,.5-length(p+vec2(0,.5)));
   cut=length(vec2(p.x,abs(p.y)-.5))-.122;
   white=smoothstep(-.01,.01,-d);
 }
 vec3 base=mix(dark,pale,mix(white,1.-white,1.-smoothstep(-.005,.005,cut)));
 float edge=gauss(cut*105.);
 float spec=pow(max(dot(r,normalize(vec3(-.48,.66,.7))),0.),28.);
 float band=gauss((a+.41)*11.)*smoothstep(-.15,.7,q.y);
 col=base*(.54+.48*fill+.19*soft+.08*n.y)+vec3(1.,.93,.79)*(.37*spec+.18*band+.22*rim+.075*strip+.05*sky);
 col*=1.-edge*.44;
 col+=vec3(.24,.20,.13)*gauss((cut+.01)*120.);
 if(mat==7){
   float rr=length(p);
   vec3 glass=vec3(.075,.11,.10)+vec3(.33,.27,.16)*sky+.2*strip+.18*rim;
   col=mix(base*(.78+.16*fill),glass,smoothstep(.94,.98,rr));
   col+=vec3(.95,.91,.78)*(.8*spec+.25*band+.5*rim+.3*gauss((rr-.955)*75.)+.52*gauss((rad-.965)*56.));
   col+=vec3(.5,.34,.17)*smoothstep(.81,1.,rad);
 }
 }
 if(mat==8){
 float b=max(abs(L.y),abs(L.x));
 col=vec3(.55,.32,.125)+col*.65+vec3(.24,.22,.15)*smoothstep(.77,.99,b)+.05*micro;
 col+=vec3(.13,.115,.07)*gauss((L.y-.61)*5.);
 if(abs(n.z)<.51)col*=.46;
 }
 if(mat==9){
 vec2 uv2=vec2(.5+.5*l.x,.5-.5*l.y);
 float veins=noise(l*vec2(.009,.026))*.52+noise(l*.034)*.3+noise(l*.11)*.18;
 float fil=gauss((veins-.62)*34.);
 vec3 stone=mix(vec3(.018,.059,.042),vec3(.23,.41,.25),veins*veins)+.08*fil+.125*strip+.07*key;
 vec3 glyph=texture(dial,uv2).rgb;
 col=mix(stone*(.69+.6*fill),.49*col+vec3(.63,.42,.19),L.z>.99?glyph.r:0.);
 if(max(abs(L.x),abs(L.z))>.999&&abs(l.y)>.926&&abs(l.y)<.94)col=vec3(.9,.66,.37);
 }
 if(mat==10){
 vec2 dist=abs(l)-vec2(.936,.964);
 if(length(max(dist,0.)*vec2(1.,1.77))>.065)discard;
 vec3 card=texture(dial,uv).rgb;
 col=card*(.83+.25*fill)+.08*strip+.07*key;
 if(length(P.xy)>.54)col*=.69+.32*smoothstep(.58,.93,-l.x); if(max(abs(l.x),abs(l.y))>.963)col=vec3(.39,.205,.09);
 }
 if(mat==11){
 float br=abs(fract(L.y*.97+L.x*.4+L.z+.25)-.5);
 float a1=sin(11.*L.x+17.*L.y+4.*q.x);
 float k1=sin(7.*L.y-14.*L.x+3.*q.y);
 float spec=step(.15,a1)*.15+step(.65,k1)*.21+.18*step(.0,k1+a1);
 col=vec3(.16,.11,.105)+vec3(.93,.78,.65)*(spec+.17*sky+.12*fill+.39*strip+.18*rim+.37*key)+.13*noise(l*.015);
 col+=vec3(.46,.45,.43)*(gauss((br-.26)*92.)+gauss((a1-k1)*39.));
 if(max(abs(L.x),abs(L.y))>.99||L.z<.35)col=vec3(.54,.31,.13)+col*.41;
 }
 if(mat==12){
 float b=pow(1.-abs(dot(n,v)),2.);
 float sweep=gauss((q.x+.21*q.y+.38)*13.);
 vec3 tint=mix(vec3(.072,.047,.056),vec3(.43,.293,.237),.52*fill+.3*sky);
 col=tint+vec3(1.,.855,.69)*(.2*strip+.14*sweep+.32*key+.67*b+.05*soft)
 +vec3(.21,.32,.4)*gauss((a-.48)*13.);
 col+=.29*gauss((L.y+1.27-.82*time)*10.);
 }
 if(mat==13||mat==14){
 if(rad>.982||rad<(mat==13?.434:.672))discard;
 vec3 base=mat==13?vec3(.013,.096,.09):vec3(.105,.038,.035);
 col=base+.06*soft+.075*strip+.16*key+(.13+.22*sky)*col+ink*(vec3(.85,.65,.39)+.44*col);
 }
 if((mat>=15&&mat<=18)||mat==20){
 vec3 gem=mat==20?vec3(.68,.735,.81):mat==15?vec3(.79,.41,.07):mat==16?vec3(.71,.06,.026):mat==17?vec3(.035,.42,.28):vec3(.065,.22,.48);
 col=gem*(.21+1.17*soft+.5*gauss((q.y+.64)*3.))+.45*rim+.23*strip+.91*key+.17*col;
 }
 if(mat==19){
   float phase=fract(min(9.,max(0.,time-.24)*3.05));
   float w=smoothstep(.34,.985,phase);
   float d=digit(uv,w);
   float aa=max(.004,.57*fwidth(d));
   if(d < -aa)discard;
   vec2 e=vec2(.006,0.);
   vec2 grad=vec2(digit(uv-e,w)-digit(uv+e,w),digit(uv+e.yx,w)-digit(uv-e.yx,w));
   vec2 b=grad*inversesqrt(dot(grad,grad)+.000012);
   float cut=1.-smoothstep(.025,.095,d);
   vec2 glass=l+.11*b*cut;
   float wave=glass.x-.6*glass.y+.04*sin(6.*glass.y+time*2.)+n.x+.1*sin(time*2.);
   float facet=glass.y+.38*glass.x+.19*cos(time*2.)+.08*b.y*cut;
   float band=smoothstep(-.14,-.12,wave)-smoothstep(.05,.064,wave);
   float shine=.52*gauss((wave+.13)*45.)+.36*gauss((wave-.32)*18.)+.45*gauss((facet-.14)*52.);
   float facing=dot(b,vec2(-.64,.77));
   float rim=1.-smoothstep(.018-aa,.018+aa,d);
   float glint=gauss((d-.026)*120.);
   vec3 gold=mix(vec3(.55,.30,.12),vec3(1.,.925,.68),smoothstep(-.84,.43,facing+.54*sin(10.*wave)));
   float bevel=cut*(.20+.30*abs(facing));
   vec3 face=mix(vec3(.41,.22,.15),vec3(1.,.963,.876),smoothstep(-.45,.28,facet+.4*band+cut*facing+shine));
   face=mix(face,vec3(1.,.998,.956),min(1.,shine*1.9+glint+.5*band));
   float opacity=clamp(.145+.20*band+shine+bevel+.55*glint,.12,.96);
   float alpha=mix(opacity,.97,rim)*smoothstep(-aa,aa,d);
   frag=vec4(mix(face,gold,rim)*alpha,alpha);
   return;
 }
 frag=vec4(min(col,vec3(1.,.986,.934)),1.);
}`],
};
const builders={2:scene2,3:scene3,6:scene6};
function scene2(g,scene,own,pictures,layer){
const PI=Math.PI,T=2*PI,{sin,cos}=Math;
const pr=program(2);g.useProgram(pr);g.enable(g.DEPTH_TEST);g.clearColor(0,0,0,0);
const loc={},un=x=>loc[x]??(loc[x]=g.getUniformLocation(pr,x));
const {draw,flush}=instances(un);
const X=a=>[1,0,0,0,cos(a),sin(a),0,-sin(a),cos(a)],Y=a=>[cos(a),0,-sin(a),0,1,0,sin(a),0,cos(a)],Z=a=>[cos(a),sin(a),0,-sin(a),cos(a),0,0,0,1],I=X(0);
const mv=(a,b)=>[0,1,2].map(i=>a[i]*b[0]+a[i+3]*b[1]+a[i+6]*b[2]),M=(...ms)=>ms.reduce((a,b)=>[0,3,6].flatMap(i=>mv(a,b.slice(i,i+3)))),add=(a,b)=>a.map((x,i)=>x+b[i]);
function mesh(A){let v=own("VertexArray",g.createVertexArray());g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,own("Buffer",g.createBuffer()));g.bufferData(g.ARRAY_BUFFER,A instanceof Float32Array?A:new Float32Array(A),g.STATIC_DRAW);for(let i=0;i<2;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,24,i*12)}return [v,A.length/6]}
function surface(u,v,f){
 // Share vertices between adjacent faces on the astrolabe.
 const stride=v+1,vertices=new Float32Array((u+1)*stride*6),indices=new Uint16Array(u*v*6);
 let k=0;
 for(let i=0;i<=u;i++)for(let j=0;j<=v;j++){
  const a=i*stride+j,b=a+stride;
  vertices.set(f(i/u,j/v),a*6);
  if(i<u&&j<v){
   indices[k++]=a;indices[k++]=b;indices[k++]=b+1;
   indices[k++]=b+1;indices[k++]=a+1;indices[k++]=a;
  }
 }
 const shape=mesh(vertices);
 g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,own("Buffer",g.createBuffer()));
 g.bufferData(g.ELEMENT_ARRAY_BUFFER,indices,g.STATIC_DRAW);
 shape[1]=indices.length;shape.indexed=true;
 return shape;
}
const ring=(r,d,start=0,len=T,y=0)=>surface(r<.15?40:len<T?56:104,d<.014?8:12,(a,b)=>{a=start+a*len;b*=T;let h=r+d*cos(b);return [h*cos(a),y+h*sin(a),d*sin(b),cos(a)*cos(b),sin(a)*cos(b),sin(b)]});
const band=(r,R,z,h)=>surface(128,1,(a,b)=>{a*=T;let k=r+(R-r)*b;return [k*cos(a),k*sin(a),z+b*h,h?cos(a):0,h?sin(a):0,h?0:1]});
const ball=surface(scene?16:12,scene?10:8,(a,b)=>{a*=T;b*=PI;let p=[cos(a)*sin(b),sin(a)*sin(b),cos(b)];return [...p,...p]});
const box=mesh([X(0),X(PI),X(PI/2),X(-PI/2),Y(PI/2),Y(-PI/2)].flatMap(m=>[[-1,-1],[1,-1],[1,1],[1,1],[-1,1],[-1,-1]].flatMap(p=>[...mv(m,[...p,1]),...mv(m,[0,0,1])])));
let star=[];for(let i=0;i<8;i++){let f=j=>{let a=j*PI/4,d=j%2?.22:1;return [cos(a)*d,sin(a)*d,0]};for(let p of [f(i),f(i+1),[0,0,.24]])star.push(...p,...mv(Z((i+.5)*PI/4),[.66,i%2?.45:-.45,.61]))}
star=mesh(star);
let ink=C(scene?1536:1),d=ink.getContext('2d');d.translate(768,768);d.fillStyle=d.strokeStyle='white';d.textAlign='center';d.textBaseline='middle';
function circle(c,r){c.beginPath();c.arc(0,0,r,0,T);c.stroke()}
if(scene){
for(let r of [168,175,271,360,411,422,470,475,611,619,655,672,680]){d.lineWidth=r===475?4:1.5;circle(d,r)}
for(let i=0;i<360;i++){d.fillRect(-1,619,2,i%5?14:33);if(i%30===0){d.fillRect(-1,416,2,194);d.fillRect(-1,178,2,50)}if(i%10===0){d.font='22px Arial';d.fillText(i+'°',0,-445)}d.rotate(T/360)}
d.rotate(PI/12);for(let k of '♈♉♊♋♌♍♎♏♐♑♒♓'){d.font='74px "Segoe UI Symbol"';d.fillText(k,0,-543);d.rotate(T/12)}
for(let i=0;i<24;i++){d.beginPath();d.moveTo(0,-407);d.lineTo(5,-332);d.lineTo(0,-198);d.lineTo(-5,-332);d.closePath();d.stroke();d.rotate(T/24)}
}
let tex=own("Texture",g.createTexture());flush();g.bindTexture(g.TEXTURE_2D,tex);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,ink);g.generateMipmap(g.TEXTURE_2D);
let arch=scene?[]:[.423,.44,.473,.51,.528].map((r,i)=>ring(r,[.008,.018,.04,.013,.008][i],0,PI,.27)),loop=ring(1.24,.012);const rim=scene&&ring(.925,.03),fine=scene&&ring(.875,.009),core=scene&&ring(.245,.01),wall=scene&&band(.925,.925,-.044,.088);
let astroTex=tex;
g.activeTexture(g.TEXTURE1);let ns=own("Texture",g.createTexture());flush();g.bindTexture(g.TEXTURE_2D,ns);const data=grainTexture();
g.texImage2D(g.TEXTURE_2D,0,g.R8,512,512,0,g.RED,g.UNSIGNED_BYTE,data);g.generateMipmap(g.TEXTURE_2D);g.uniform1i(un('patina'),1);g.activeTexture(g.TEXTURE0);

function cub(R,P,x,y,z,m=0){draw(box,M(R,[x,0,0,0,y,0,0,0,z]),mv(R,P),1,m)}
const E=(t,a,b)=>{let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const rod=!scene&&surface(20,1,(a,b)=>[cos(a*T),b*2-1,sin(a*T),cos(a*T),0,sin(a*T)]);
function shaft(R,x,y,z,w,h){draw(rod,M(R,[w,0,0,0,h,0,0,0,w]),mv(R,[x,y,z]))}
const cap=scene!==2?null:surface(160,18,(a,b)=>{let s=b*1.52,r=.887*sin(s);return [cos(T*a)*r,sin(T*a)*r,.052+.135*cos(s),cos(T*a)*sin(s)*.152,sin(T*a)*sin(s)*.152,cos(s)]});
const plates=scene&&[band(0,.373,0,0),band(.374,.616,0,0),band(.617,.896,0,0)],edges=scene&&[.374,.616,.896].map(r=>[ring(r,.012),band(r,r,-.043,.043)]);
const engraved=scene&&ring(.959,.006),setting=scene&&ring(.94,.021),hoop=scene&&ring(.094,.016),rails=!scene&&ring(.505,.016,0,PI,.27);
const archWall=!scene&&surface(96,1,(a,b)=>[.525*cos(a*PI),.27+.525*sin(a*PI),b*.136-.068,cos(a*PI),sin(a*PI),0]);
let grooves=scene&&surface(144,1,(a,b)=>{let f=T*a,r=.944+.006*cos(f*72);return [r*cos(f),r*sin(f),b*.109-.055,cos(f+.49*sin(f*72)),sin(f+.49*sin(f*72)),0]});
const spring=(t,v)=>{t=Math.max(0,t)*v;return 1-(1+t+.45*t*t)*Math.exp(-t)+.041*sin(t*1.21)*Math.exp(-.28*t)};
function object(t,id){
g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform1f(un('time'),t);flush();g.bindTexture(g.TEXTURE_2D,astroTex);
let go=spring(t,3.04);
if(!id){
 let R=M(Y(-1.15*(1-go)+.25*sin(t*1.06-.78)),X(.10)),op=spring(t-.36,3.25);
 draw(archWall,R);
 for(let z of [-.069,.069]){arch.forEach(v=>draw(v,R,mv(R,[0,0,z])));draw(rails,R,mv(R,[0,0,z+.018]))}
 for(let i=0;i<=42;i++){let a=i*PI/42;draw(ball,R,mv(R,[.48*cos(a),.27+.48*sin(a),.108]),.009)}
 for(let k of [-1,1]){
 shaft(R,k*.477,-.18,0,.064,.47);
 for(let j=0;j<12;j++)shaft(R,k*.477+.065*cos(T*j/12),-.18,.065*sin(T*j/12),.01,.406);
 for(let h of [.279,-.615]){cub(R,[k*.477,h,0],.106,.023,.105);for(let j of [-1,1])shaft(R,k*.477,h+j*.037,0,.094,.012)}
 let A=M(R,Y(-k*op*1.573)),p=mv(R,[k*.403,-.17,0]);
 for(let [x,y,w,h,m] of [[.199,0,.20,.436,3],[.022,0,.006,.433,0],[.382,0,.006,.43,0],[.2,.41,.18,.005,0],[.2,-.41,.18,.005,0],[.2,0,.18,.004,0]])draw(box,M(A,[w,0,0,0,h,0,0,0,.014]),add(p,mv(A,[-k*x,y,m?0:.018])),1,m);
 }
 for(let i=0;i<3;i++){let y=-.665-.057*i,w=.57+i*.056,z=.144+i*.042;cub(R,[0,y,0],w,.029,z,i==1?3:0);cub(R,[0,y+.023,0],w+.01,.005,z+.002,4)}
 draw(star,M(R,Z((1-op)*1.4)),mv(R,[0,.09,.056]),.288*op,4);
 for(let k of [-1,1]){let A=M(Z(k*(.31+.06*sin(t*.78))),X(1.28+k*.8*(1-go)+.09*sin(t*1.05)));draw(loop,A);let a=k*(t*.46+.6*go)+1.25;draw(ball,A,mv(A,[1.24*cos(a),1.24*sin(a),0]),.044,k===1?2:0)}
}else{
 let j=sin(PI*E(t,.06,2.38)),R=M(Y(-1.49*(1-go)-.13+.23*sin(t*1.3-2.5)),X(.065+.125*sin(t*1.67)),Z(-.38*(1-go)+.027*sin(t*1.5)));
 let at=(z)=>mv(R,[0,0,z]);
 draw(grooves,R);draw(wall,R);for(let z of [-.055,.055]){draw(setting,R,at(z));draw(engraved,R,at(z));draw(rim,R,at(z));draw(fine,R,at(z))}
 draw(hoop,R,mv(R,[0,1.07,0]));draw(ball,R,mv(R,[0,.965,0]),.053);
 for(let k of [-1,1])draw(ball,R,mv(R,[k*.965,0,0]),.034);
 if(id===2){
 draw(cap,M(R,Z(1.35*(1-go)+.095*t-.2)),at(.01),1,5);
 draw(cap,M(R,Y(PI)),at(-.01),1,5);
 }else{
 for(let i=2;i>=0;i--){let A=M(R,Y((2-i)*.40*j),Z((i==1?-1:1)*(1-spring(t-.11*(2-i),3.3))*1.54)),p=at(.055+(2-i)*(.017+j*.19));draw(plates[i],A,p,1,id===1?1:6);for(let m of edges[i])draw(m,A,p)}
 if(id===1){draw(core,R,at(.115+j*.45));draw(star,M(R,Z((1-go)*PI)),at(.14+j*.53),.311,4);
 for(let k of [-1,1]){let B=M(R,Z(k*.64),X(k*(j*1.4+.12)));draw(loop,B,[0,0,0],.849);let a=t*.38+k*1.91;draw(ball,B,mv(B,[1.053*cos(a),1.053*sin(a),0]),.039,k>0?2:0)}
 }else{draw(ball,R,at(.112+j*.45),.08,2)}
 }
}
}

if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));
return (t,dx,dy)=>{const view=M(Y(dx),X(dy));g.uniformMatrix3fv(un("eye"),false,view);object(t,scene);flush();
}}

function scene3(g,scene,own,pictures,layer){
const PI=Math.PI,T=2*PI,{sin,cos}=Math;
const pr=program(3);g.useProgram(pr);g.enable(g.DEPTH_TEST);g.clearColor(0,0,0,0);
const loc={},un=x=>loc[x]??(loc[x]=g.getUniformLocation(pr,x));
const {draw,flush}=instances(un);
const X=a=>[1,0,0,0,cos(a),sin(a),0,-sin(a),cos(a)],Y=a=>[cos(a),0,-sin(a),0,1,0,sin(a),0,cos(a)],Z=a=>[cos(a),sin(a),0,-sin(a),cos(a),0,0,0,1],I=X(0);
const mv=(a,b)=>[0,1,2].map(i=>a[i]*b[0]+a[i+3]*b[1]+a[i+6]*b[2]),M=(...ms)=>ms.reduce((a,b)=>[0,3,6].flatMap(i=>mv(a,b.slice(i,i+3)))),add=(a,b)=>a.map((x,i)=>x+b[i]);
function mesh(A){let v=own("VertexArray",g.createVertexArray());g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,own("Buffer",g.createBuffer()));g.bufferData(g.ARRAY_BUFFER,A instanceof Float32Array?A:new Float32Array(A),g.STATIC_DRAW);for(let i=0;i<2;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,24,i*12)}return [v,A.length/6]}
function surface(u,v,f){const a=new Float32Array(u*v*36);let n=0,row=Array.from({length:v+1},(_,j)=>f(0,j/v));for(let i=1;i<=u;i++){const next=Array.from({length:v+1},(_,j)=>f(i/u,j/v));for(let j=0;j<v;j++){for(const p of [row[j],next[j],next[j+1],next[j+1],row[j+1],row[j]]){a.set(p,n);n+=6}}row=next}return mesh(a)}
let nt=own("Texture",g.createTexture());flush();g.bindTexture(g.TEXTURE_2D,nt);const nsData=grainTexture();
g.texImage2D(g.TEXTURE_2D,0,g.R8,512,512,0,g.RED,g.UNSIGNED_BYTE,nsData);g.generateMipmap(g.TEXTURE_2D);
const globe=!scene?null:surface(52,34,(a,b)=>{a*=T;b*=PI;let p=[cos(a)*sin(b),sin(a)*sin(b),cos(b)];return [...p,...p]});
const ends=(u,e)=>{
 let upper=u>=.5,y=upper?e+(1-2*e)*(.5-.5*cos((u-.5)*T)):-1+3*e+(1-2*e)*sin(PI*u);
 let l=(upper?-1:1)*Math.sqrt(Math.max(0,(.5+(upper?-e:e))**2-(y+(upper?-.5:.5))**2)),r=Math.sqrt(Math.max(0,(1-e)**2-y*y));
 return [l,r,y]
};
const jade=[],bevel=.043,h=.108;
if(!scene)for(let sign of [1,-1]){
jade.push(surface(192,14,(u,v)=>{let [l,r,y]=ends(u,bevel),x=l+(r-l)*v;return [x,y,sign*h,x*.112,y*.112,sign]}));
for(let side of [0,1])jade.push(surface(192,10,(u,v)=>{
 let a=Math.min(1,v*10/9)*PI/2,e=bevel*(1-sin(a)),[l,r,y]=ends(u,e),x=side?r:l,z=v===1?0:h-bevel*(1-cos(a));
 let upper=u>=.5,nx=side?x:x*(upper?2:-2),ny=side?y:(y+(upper?-.5:.5))*(upper?2:-2);
 return [x,y,z*sign,nx*sin(a)+x*.112*cos(a),ny*sin(a)+y*.112*cos(a),sign*cos(a)]
}))
}
const bar=!scene?null:surface(8,4,(a,b)=>{
let i=Math.round(a*8)%8,j=Math.round(b*4),x=[1,.91,-.91,-1,-1,-.91,.91,1][i],y=[.69,1,1,.69,-.69,-1,-1,-.69][i],s=[.01,.89,1,.89,.01][j];return [x*s,y*s,[1,1,.53,-.86,-1][j],x*(j==2?.5:0),y*(j==2?1:0),[1,1,.18,-1,-1][j]]
});

function cub(R,P,x,y,z,m=0){draw(box,M(R,[x,0,0,0,y,0,0,0,z]),mv(R,P),1,m)}
const E=(t,a,b)=>{let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const scale=(x,y,z)=>[x,0,0,0,y,0,0,0,z];
function tv(t){
let open=1-E(t,1.85,4.46),a= -2.3+T*.92*E(t,-.95,4.84)+.124*t+.1*sin(t*1.18)+1.15*E(t,4.06,8.82);
let basis=M(X(.065+.115*sin(.96*t)),Y(.26*sin(1.24*t)-.17),Z(a));
for(let i of [0,1]){
 let k=i?-1:1,s=.995-.36*open;
 let offset=mv(basis,[k*(.617*open+.002),k*.178*open,.18*k*open*sin(t*1.95)]);
 let B=M(basis,Z(PI*i),Y(open*(.62*cos(t*2.09)+.35)),X(open*.43*sin(2.24*t+i)),Z(.65*open*sin(2.1*t)));
 for(let m of jade)draw(m,B,offset,s,5+i)
}
}
const seq=[7,6,2,4,0,1,5,3];
function yi(t){
 let emerge=E(t,.78,2.32),four=E(t,2.42,3.92),eight=E(t,4.5,6.23),all=E(t,6.95,9.26);
 let R=M(X(-.28+.35*E(t,0,4.5)+.085*sin(t*.94)),Y(.63*(1-emerge)+.16*sin(t*1.3)),Z(-.13*sin(t*.66)*(1-all)));
 draw(globe,I,[0,0,0],.89-.465*emerge-.142*four-.052*eight,7);
 function group(n,h,r,w,th,pitch,stage,delay,from,phase){
 for(let i=0;i<n;i++){
 let part=stage(i);if(part<.001)continue;
 let loop=-T*i/n,angle=loop+(1-part)*phase,
 A=M(R,Z(angle)),code=n===64?(seq[i%8]<<3)+seq[Math.floor(i/8)]:n===8?seq[i]:n===4?[3,2,0,1][i]:1-i;
 const k=part*part*(3-2*part),z=.18*sin(PI*part)+.02*sin(t*1.6+loop);
 const B=M(A,X((1-part)*1.45),Y((1-part)*.53));
 const solid=M(B,scale(w*.5*part,th*.5*part,th*.29*part));
 const half=M(B,scale(w*.19*part,th*.5*part,th*.29*part));
 for(let j=0;j<h;j++){
   const y=from+(r+(j-(h-1)*.5)*pitch-from)*k;
   if((code>>j)&1)draw(bar,solid,mv(A,[0,y,z]),1,8);
   else{
     const x=w*.308*part;
     draw(bar,half,mv(A,[-x,y,z]),1,8);
     draw(bar,half,mv(A,[x,y,z]),1,8);
   }
 }
 }
 }
 group(2,1,.725,.68,.095,0,()=>emerge*(1-four),0,.28,1.75);
 group(4,2,.47+.27*(1-eight),.343,.055,.089,i=>E(t,2.38+i*.055,3.79+i*.055),0,.315,1.45);
 group(8,3,.828,.385,.055,.094,i=>E(t,4.44+i*.069,5.95+i*.069),0,.51,1.38);
 group(64,6,1.205,.087,.026,.053,i=>E(t,6.83+i*.021,8.02+i*.021),0,.925,.34);
}
function object(t,id){g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform1f(un('time'),t);if(id)yi(t);else tv(t)}

if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));
return (t,dx,dy)=>{const view=M(Y(dx),X(dy));g.uniformMatrix3fv(un("eye"),false,view);object(t,scene);flush();
}}

function scene6(g,scene,own,pictures,layer){
const PI=Math.PI,T=2*PI,{sin,cos}=Math;
const pr=program(6);g.useProgram(pr);g.enable(g.DEPTH_TEST);g.clearColor(0,0,0,0);
const loc={},un=x=>loc[x]??(loc[x]=g.getUniformLocation(pr,x));
const {draw,flush}=instances(un);
const X=a=>[1,0,0,0,cos(a),sin(a),0,-sin(a),cos(a)],Y=a=>[cos(a),0,-sin(a),0,1,0,sin(a),0,cos(a)],Z=a=>[cos(a),sin(a),0,-sin(a),cos(a),0,0,0,1],I=X(0);
const mv=(a,b)=>[0,1,2].map(i=>a[i]*b[0]+a[i+3]*b[1]+a[i+6]*b[2]),M=(...ms)=>ms.reduce((a,b)=>[0,3,6].flatMap(i=>mv(a,b.slice(i,i+3)))),add=(a,b)=>a.map((x,i)=>x+b[i]);
function mesh(A){let v=own("VertexArray",g.createVertexArray());g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,own("Buffer",g.createBuffer()));g.bufferData(g.ARRAY_BUFFER,A instanceof Float32Array?A:new Float32Array(A),g.STATIC_DRAW);for(let i=0;i<2;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,24,i*12)}return [v,A.length/6]}
function surface(u,v,f){const a=new Float32Array(u*v*36);let n=0,row=Array.from({length:v+1},(_,j)=>f(0,j/v));for(let i=1;i<=u;i++){const next=Array.from({length:v+1},(_,j)=>f(i/u,j/v));for(let j=0;j<v;j++){for(const p of [row[j],next[j],next[j+1],next[j+1],row[j+1],row[j]]){a.set(p,n);n+=6}}row=next}return mesh(a)}
let nt=own("Texture",g.createTexture());flush();g.bindTexture(g.TEXTURE_2D,nt);const nsData=grainTexture();
g.texImage2D(g.TEXTURE_2D,0,g.R8,512,512,0,g.RED,g.UNSIGNED_BYTE,nsData);g.generateMipmap(g.TEXTURE_2D);
const globe=scene===1||scene===2?null:surface(52,34,(a,b)=>{a*=T;b*=PI;let p=[cos(a)*sin(b),sin(a)*sin(b),cos(b)];return [...p,...p]});

function cub(R,P,x,y,z,m=0){draw(box,M(R,[x,0,0,0,y,0,0,0,z]),mv(R,P),1,m)}
const E=(t,a,b)=>{let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
const scale=(x,y,z)=>[x,0,0,0,y,0,0,0,z];
function texture(src){
 g.activeTexture(g.TEXTURE1);
 let a=own("Texture",g.createTexture());flush();g.bindTexture(g.TEXTURE_2D,a);
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.generateMipmap(g.TEXTURE_2D);
 return a
}
g.uniform1i(un('dial'),1);g.uniform1i(un('nextNum'),2);
let cards=pictures.map(texture);let flat=surface(1,1,(u,v)=>[u*2-1,v*2-1,1,0,0,1]);
let figure=(u,v)=>{
 let profile=[[-1.11,.71,.32,0],[-.98,.75,.37,0],[-.63,.84,.38,0],[-.38,.93,.34,0],[-.235,.85,.27,0],[-.13,.55,.2,-.02],[.01,.27,.18,-.05],[.14,.215,.18,-.057],[.24,.208,.19,-.062],[.28,.18,.241,.04],[.335,.224,.30,.058],[.51,.314,.35,.019],[.67,.356,.38,0],[.88,.348,.37,0],[1.03,.284,.307,0],[1.128,.17,.19,0],[1.17,.001,.001,0]];
 let h=v*(profile.length-1),i=Math.max(0,Math.min(profile.length-2,Math.floor(h))),t=h-i;
 let [y,w,z,m]=profile[i].map((b,k)=>{let a=profile[Math.max(i-1,0)][k],c=profile[i+1][k],d=profile[Math.min(profile.length-1,i+2)][k];return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))});
 let x=w*sin(u*T),f=cos(u*T),l=Math.abs(x);
 let bump=(cx,cy,wx,wy)=>Math.exp(-(((l-cx)/wx)**2+((y-cy)/wy)**2));
 let face=.099*bump(0,.535,.05,.045)+.067*bump(0,.6,.042,.103)+.028*bump(.054,.521,.037,.028)-.034*bump(.142,.637,.095,.049)+.023*bump(.145,.706,.112,.033)+.013*bump(.14,.632,.079,.018)+.026*bump(.03,.451,.072,.016)+.022*bump(0,.418,.081,.018)+.015*bump(.18,.57,.1,.06)+.016*bump(.32,-.19,.25,.023);
 return [x,y,m+z*f+face*Math.max(0,f)]};
let bust=scene!==3?null:surface(68,80,(u,v)=>{
 v=.518+.482*v;let p=figure(u,v),a=figure(u+.0001,v).map((x,i)=>x-p[i]),b=figure(u,v+.0001).map((x,i)=>x-p[i]);return [...p,...[0,1,2].map(i=>(a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3])*1e7)]});
let ring=scene===1?null:surface(96,10,(u,v)=>{let a=T*u,b=T*v,h=1+.012*cos(b);return [h*sin(a),h*cos(a),.012*sin(b),sin(a)*cos(b),cos(a)*cos(b),sin(b)]});
let plates=scene!==0?[]:['甲乙丙丁戊己庚辛壬癸','子丑寅卯辰巳午未申酉戌亥'].map((s,i)=>{
 let q=C(1400),d=q.getContext('2d');d.translate(700,700);d.strokeStyle=d.fillStyle='white';d.font=(i?95:133)+'px serif';d.textAlign='center';d.textBaseline='middle';
 let low=i?474:309;
 for(let b of [low,low+11,666,680]){d.lineWidth=b==680?5:2;d.beginPath();d.arc(0,0,b,0,T);d.stroke()}
 for(let a of s){d.fillText(a,0,-(low+664)/2);d.rotate(PI/s.length);d.fillRect(-1,-665,2,651-low);d.rotate(PI/s.length)}
 return texture(q)
});
let body=(arr)=>scene!==3?null:surface(40,arr.length-1,(a,b)=>{let i=Math.round(b*(arr.length-1)),[h,w,z=w]=arr[i],m=arr[Math.max(0,i-1)],n=arr[Math.min(arr.length-1,i+1)];return [w*cos(T*a),h,z*sin(T*a),cos(T*a),(m[1]-n[1])/(n[0]-m[0]),sin(T*a)]});
let torso=body([[-.20,.04],[-.165,.123,.089],[-.095,.158,.10],[.024,.132,.092],[.1,.142,.099],[.235,.19,.122],[.31,.202,.117],[.356,.185,.086],[.41,.065],[.49,.059]]);
let arm=body([[0,.026],[.045,.068],[.114,.061],[.186,.054],[.275,.043],[.337,.052],[.42,.039],[.53,.025],[.575,.034,.018],[.61,.028,.016],[.624,.001]]);
let leg=body([[0,.052],[.071,.088],[.163,.083],[.292,.052],[.354,.047],[.439,.062],[.52,.053],[.677,.029],[.741,.031],[.763,.001]]);
// Optical outlines in a shared 512-unit em. Keep the counters open at mobile sizes.
let digits=scene!==2?[]:[
 'M146 170V132L265 77H302V384L361 392V430H153V392L216 384V146Z',
 'M128 179C130 40 390 36 380 181C376 246 294 295 195 368H342L357 322H391L379 430H126V387C209 306 292 232 292 166C292 98 212 98 209 163L206 186Z',
 'M133 155C154 51 372 48 369 166C368 212 327 232 293 242C442 257 403 443 242 438C163 436 121 393 121 340L196 326C197 426 302 415 302 337Q302 265 208 266V226Q287 224 287 160C287 94 206 101 206 171Z',
 'M110 299L285 79H347V294H392V348H347V430H266V348H110Z M170 294H266V167Z',
 'M152 82H370L357 145H192L184 223C270 187 391 200 391 315C391 463 138 488 118 347L194 331C205 427 303 418 303 321C303 243 222 236 168 274L134 257Z',
 'M355 74V111Q238 125 213 235C301 173 398 223 391 323C382 475 117 493 122 292Q127 83 355 74Z M208 292C198 438 308 428 306 323C306 251 253 245 208 292Z',
 'M116 82H394V125Q277 286 276 430H181Q194 307 333 148H168L151 202H116Z',
 'M190 253C62 180 140 71 260 74C391 77 411 181 321 235C453 306 390 440 252 438C107 436 73 309 190 253Z M281 216C361 105 199 77 203 149Q204 179 281 216Z M230 274C129 391 300 445 313 360Q319 324 230 274Z',
 'M157 438V401Q274 387 299 277C211 339 114 289 121 189C130 37 395 19 390 220Q385 429 157 438Z M304 220C314 74 204 84 206 189C206 261 259 267 304 220Z'
].map(path=>{
 // Two chamfer passes, once per numeral, stored as a single-channel distance map.
 const size=320,q=C(size),ctx=q.getContext('2d',{willReadFrequently:true});
 ctx.scale(size/512,size/512);ctx.fill(new Path2D(path),'evenodd');
 const pixels=ctx.getImageData(0,0,size,size).data,len=size*size;
 const dist=new Float32Array(len),field=new Uint8Array(len);
 for(let i=0;i<len;i++){
   const alpha=pixels[i*4+3];
   dist[i]=alpha>0&&alpha<255?Math.abs(alpha/255-.5):100;
   if(i>size&&i<len-1&&((alpha>=128)!=(pixels[i*4-1]>=128)||(alpha>=128)!=(pixels[(i-size)*4+3]>=128))){
     dist[i]=Math.min(dist[i],.5);
     if((alpha>=128)!=(pixels[i*4-1]>=128))dist[i-1]=Math.min(dist[i-1],.5);
     if((alpha>=128)!=(pixels[(i-size)*4+3]>=128))dist[i-size]=Math.min(dist[i-size],.5);
   }
 }
 for(let dir of [1,-1]){
   const row=dir*size;
   for(let i=dir>0?size+1:len-size-2;i>size&&i<len-size-1;i+=dir)
     dist[i]=Math.min(dist[i],dist[i-dir]+1,dist[i-row]+1,dist[i-row-dir]+1.414,dist[i-row+dir]+1.414);
 }
 for(let i=0;i<len;i++)field[i]=Math.round(127.5+(pixels[i*4+3]>=128?1:-1)*Math.min(127.5,dist[i]*1.6));
 g.activeTexture(g.TEXTURE1);
 const tex=own("Texture",g.createTexture());g.bindTexture(g.TEXTURE_2D,tex);
 g.texImage2D(g.TEXTURE_2D,0,g.R8,size,size,0,g.RED,g.UNSIGNED_BYTE,field);
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);
 return tex
});
if(scene===2)digits.push(digits[0]);
let R;
function object(t,id){
 g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.uniform1f(un('time'),t);
 if(id===0){
 R=M(Y(-.94*(1-E(t,0,2.9))+.16*sin(t*1.4)),X(.14));
 draw(globe,R,[0,0,0],.34,7);
 for(let i=0;i<2;i++){
 let u=E(t,.13+i*.35,1.76+i*.38),s=(i?1.12:.745)*u,A=M(R,Z((i?1:-1)*3*(1-u)));
 if(s<.01)continue;
 flush();g.bindTexture(g.TEXTURE_2D,plates[i]);draw(flat,M(A,scale(s,s,.01)),[0,0,0],1,13+i);
 for(let j of [.977,i?.678:.443])draw(ring,A,[0,0,0],s*j,4)
 }
 for(let i=0;i<5;i++){
 let u=E(t,.78+i*.1,2.73+i*.1),a=i*T/5+3.5*(1-u),P=mv(R,[1.189*u*sin(a),1.189*u*cos(a),.096]);
 draw(globe,R,P,.131*u,[20,18,17,16,15][i]);draw(ring,R,P,.135*u,4)
 }
 }else if(id===1){
 R=M(X(-.69*(1-E(t,0,2.87))-.135),Y(.1*sin(t)));
 flush();g.bindTexture(g.TEXTURE_2D,cards[0]);
 for(let i=0;i<77;i++){
 let u=E(t,.019*i,.85+.019*i),a=T*i/77+.54*(1-E(t,0,3)),A=M(R,Z(-a*u));
 draw(flat,M(A,Y(.29*u),scale(.158,.28,.002)),mv(A,[0,.925*u,(i-38)*.002*(1-u)]),1,10)
 }
 let h=E(t,1.99,3.17),A=M(R,Y(h*PI),Z(.06*sin(t)));
 for(let i of [0,1]){flush();g.bindTexture(g.TEXTURE_2D,cards[i]);draw(flat,M(A,Y(i*PI),scale(.165+.116*h,.29+.209*h,.003)),mv(R,[0,0,.13+.15*sin(h*PI)]),1,10)}
 }else if(id===2){
 R=M(Y(0.43*(1-E(t,0,2.87))+.15*sin(t*1.7)),X(.1*cos(t)));
 for(let i of [1,.965])draw(ring,M(R,X((1-i)*65*(1-E(t,0,2.8)))),[0,0,0],i*1.038,4);
 let k=Math.min(9,Math.max(0,t-.24)*3.05),i=Math.floor(k),h=k-i;
 flush();g.bindTexture(g.TEXTURE_2D,digits[i]);
 g.activeTexture(g.TEXTURE2);flush();g.bindTexture(g.TEXTURE_2D,digits[Math.min(i+1,9)]);g.activeTexture(g.TEXTURE1);draw(flat,M(R,Y(.13*sin(PI*2*h)+.12*sin(PI*h)),scale(1.15-.11*sin(PI*h),1.09+.09*sin(PI*h),.02)),[0,0,0],1,19);
 g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);flush();g.disable(g.BLEND);
 }else{
 R=M(Y(-1.29*(1-E(t,0,2.24))+.12*sin(t*1.4)),X(-.025));
 let u=E(t,.35,2.29);
 
 draw(ring,R,[0,0,0],1.16,4);
 for(let k of [-1,1]){
 let A=M(R,Z(k*(.67+.26*t)),Y(k*(.65+.37*sin(t*1.52+k*.55))),X(.34*cos(t)));
 draw(ring,A,[0,0,0],1.22+k*.052,0);
 }
 let put=(m,x,y,z,A=I,s=1,mat=12)=>draw(m,M(R,A),mv(R,[x,y,z]),s,mat);
 for(let k of [-1,1]){

 for(let j of [0,1]){
 let a=k*(-PI/2+j*.52*u),A=Z(a),z=-j*.075;
 put(arm,k*.153,.303,z,A,1.14);
 for(let f=-2;f<=2;f++){let [x,y]=mv(A,[f*.012,.72]);put(globe,k*.153+x,.303+y,z,M(A,scale(.0065,.052-.005*Math.abs(f),.007)))}
 let b=PI-k*(.026+.54*j*u),B=Z(b);
 put(leg,k*.073,-.106,z,B,1.26);
 let [x,y]=mv(B,[0,.933]);put(globe,k*.073+x+k*.041,-.106+y-.039,z+.034,M(B,scale(.087,.036,.062)))
 }
 put(globe,.093*k,.257,.09,scale(.09,.052,.038))
 }
 put(torso,0,0,0);put(bust,0,.371,0,scale(.275,.343,.296));
 }}

if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));
return (t,dx,dy)=>{const view=M(Y(dx),X(dy));g.uniformMatrix3fv(un("eye"),false,view);object(t,scene);flush();if(scene===3){let x=layer.width/2,y=x,v=1,r=layer.width/3.14,c=layer.getContext("2d",{willReadFrequently:true});c.clearRect(0,0,x*2,y*2);c.save();c.translate(x,y);
 let pts=[[0,.812],[0,.62],[0,.411],[0,.235],[.137,.123],[-.225,-.044],[.225,-.044],[0,-.055],[0,-.241]];
 let map=([x,y])=>{let p=mv(M(view,R),[x,y,.154]);return [r*p[0]/(1-p[2]*.15),-r*p[1]/(1-p[2]*.15)]};
 c.lineWidth=1.6;c.strokeStyle='#ffe5ab';c.shadowBlur=10;c.shadowColor='#ffb441';
 for(let [a,b] of [[0,1],[1,2],[2,3],[3,4],[2,4],[3,5],[3,6],[4,6],[3,7],[7,8],[7,5],[7,6],[5,8],[6,8]]){
 let start=map(pts[a]),end=map(pts[b]),z=E(t,.64+a*.215,1.28+a*.215);
 c.globalAlpha=v*z*.89;c.beginPath();c.moveTo(...start);c.lineTo(...start.map((value,i)=>value+(end[i]-value)*z));c.stroke()}
 pts.forEach((pt,i)=>{let z=E(t,.4+i*.25,.92+i*.25);if(z<=0)return;
 c.save();c.translate(...map(pt));c.globalAlpha=z*v;let sz=r*(i===4?.045:.058)*z;
 let grad=c.createLinearGradient(-sz,-sz,sz,sz);grad.addColorStop(0,'#fff6d3');grad.addColorStop(.45,'#e4af60');grad.addColorStop(1,'#754624');c.fillStyle=grad;c.beginPath();
 let n=[2,3,7,8].includes(i)?4:3;for(let k=0;k<n;k++){let a=T*k/n+[-1,1,.5,0,1,0,2,.5,.5][i]*PI/2;c.lineTo(sz*cos(a),sz*sin(a))}c.closePath();c.fill();c.stroke();c.restore()});
 c.restore()
}

}}

