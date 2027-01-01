(() => {
const C=(width,height=width)=>Object.assign(document.createElement('canvas'),{width,height});
const themes={
 home:[2,0,2.6,1800,'#54281e','#ffcf82'],
 'la-so':[2,1,2.65,2020,'#47192a','#ffcf90'],
 'tu-vi':[3,0,5.18,2130,'#123e39','#f0d694'],
 'kinh-dich':[3,1,9.63,2290,'#163437','#f4c987'],
 'bat-tu':[6,0,3.67,2020,'#2c372a','#ffd78d'],
 tarot:[6,1,3.83,2140,'#3f2050','#ebc6ff'],
 'than-so-hoc':[6,2,3.88,2270,'#62372b','#ffe2ac'],
 'human-design':[6,3,4.25,2140,'#242c47','#b3ddfe']
};
let stage,renderer,serial=0;
const idle=window.requestIdleCallback?.bind(window)||((fn)=>setTimeout(fn,240));
function live(dialog,key,signal,open,finish,reveal,fallback){
 const [family,scene,span,duration,color,accent]=themes[key], id=++serial;
 dialog.style.setProperty('--aura',color);
 const repaint=field(dialog,key,accent);
 window.addEventListener('resize',repaint,{signal});
 let failed=false;
 function fail(e){
  if(failed||signal.aborted)return;
  failed=true;
  console.warn('3D fallback',key,e);
  renderer?.terminate();renderer=null;stage?.remove();stage=null;
  dialog.querySelector('.overlay')?.remove();
  if(key==='la-so')repaint();
  fallback()
 }
 try{
  const mobile=innerWidth<720;
  const size=Math.min(family===2?(mobile?400:scene?510:460):mobile?460:610,Math.round(Math.min(innerWidth,innerHeight*.82)*devicePixelRatio));
  const job={id,family,scene,span,duration,mobile,size},transfer=[];
  if(!renderer&&window.qtMotionStart){
    ({stage,renderer}=window.qtMotionStart);
    delete window.qtMotionStart;
  }
  if(!renderer){
    stage=C(1);stage.className='model';
    job.canvas=stage.transferControlToOffscreen();transfer.push(job.canvas);
    renderer=new Worker('motion/render.js?v=16');
  }
  dialog.prepend(stage);
  if(key==='human-design'){
    const layer=C(size);layer.className='model overlay';stage.after(layer);
    job.layer=layer.transferControlToOffscreen();transfer.push(job.layer)
  }
  if(key==='tarot')job.urls=['rws-back.webp','tarot/00.webp'].map(path=>new URL(path,document.baseURI).href);
  const worker=renderer;
  worker.onerror=fail;
  worker.onmessage=({data})=>{
    if(data.id!==id||signal.aborted)return;
    if(data.error)return fail(data.error);
    if(data.reveal)reveal();
    if(data.done)finish()
  };
  function point(e){
    if(!failed)worker.postMessage({id,dx:(e.clientX/innerWidth-.5)*.55,dy:(e.clientY/innerHeight-.5)*.39})
  }
  dialog.addEventListener('pointermove',point,{signal});
  dialog.addEventListener('pointerdown',point,{signal});
  signal.addEventListener('abort',()=>{
    stage?.remove();
    if(renderer!==worker)return;
    worker.postMessage({id,cancel:true});
    worker.onmessage=worker.onerror=null;
    // Link the remaining two shader families between visits.
    // Keep shader compilation away from video startup and rapid navigation.
    const pending=[2,3,6].filter(n=>n!==family);
    function warmNext(){
      if(renderer!==worker||serial!==id||!pending.length)return;
      idle(()=>{
        if(renderer!==worker||serial!==id)return;
        worker.postMessage({warm:pending.shift()});
        if(pending.length)setTimeout(warmNext,500);
      });
    }
    setTimeout(warmNext,key==='home'?1600:500);
  },{once:true});
  job.sent=performance.timeOrigin+performance.now();
  // Keep the field moving while the chart lays out its symbols and tables.
  const target={'kinh-dich':'kd','human-design':'hd','tu-vi':'tv'}[key];
  const fromTool=document.body.classList.contains('in-tool');
  // route() starts the intro before it exposes the workspace on a home-page click.
  if(key!=='la-so'&&!mobile&&(fromTool||(target&&id>1))){
    job.waitChart=true;
    const limit=performance.now()+(target?1150:500);
    let painted=0,previous=0;
    function chartFrame(now){
      if(signal.aborted||failed||serial!==id)return;
      const doc=document.getElementById('workspace')?.contentDocument;
      const ready=!target||doc?.querySelector('#'+target+'.on');
      if(ready&&document.body.classList.contains('in-tool')){
        if(target&&(now-previous>65||performance.now()-now>65))painted=0;
        painted++;
      }
      previous=now;
      if(painted>=(target?4:3)||performance.now()>=limit){
        worker.postMessage({id,chartReady:true});
        return;
      }
      requestAnimationFrame(chartFrame);
    }
    requestAnimationFrame(chartFrame);
  }
  worker.postMessage(job,transfer);
  if(key==='la-so')repaint();
  open();
 }catch(e){fail(e)}
}
function field(dialog,key,accent){
 const canvas=C(1),d=canvas.getContext('2d',{willReadFrequently:true}),pi=Math.PI,tau=2*pi;
 canvas.className='field';dialog.prepend(canvas);
 function paint(){
 const w=innerWidth,h=innerHeight,s=Math.min(w,h),res=Math.min(1.6,devicePixelRatio,1900/Math.max(w,h));
 canvas.width=w*res;canvas.height=h*res;
 d.scale(res,res);d.translate(w/2,h*.48);
 d.strokeStyle=d.fillStyle=accent;
 let seed=72,rand=()=>((seed=seed*16807%2147483647)/2147483647);
 function dot(x,y,r,a){d.globalAlpha=a;d.beginPath();d.arc(x,y,r,0,tau);d.fill()}
 function line(a=.26,n=1){d.globalAlpha=a;d.lineWidth=n;d.stroke()}
 function arc(x,y,r,a=.22){d.beginPath();d.arc(x,y,r,0,tau);line(a)}
 function haze(x,y,r,color){
 let grad=d.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,'transparent');
 d.globalAlpha=.22;d.fillStyle=grad;d.fillRect(x-r,y-r,r*2,r*2);d.fillStyle=accent}
 haze(-w*.43,-h*.28,s*.72,accent);haze(.42*w,h*.24,s*.79,accent);
 for(let i=0;i<Math.min(w*h/1600,850);i++){
 let x=(rand()-.5)*w,y=(rand()-.48)*h,r=.3+rand()**4*1.44;
 dot(x,y,r,rand()*.7+.12);
 if(r>1.6){d.beginPath();d.moveTo(x-6,y);d.lineTo(x+6,y);d.moveTo(x,y-7);d.lineTo(x,y+7);line(.58,.7)}
 }
 // Put the side motifs above and below the object in portrait orientation.
 if(w<h)d.rotate(pi/2);
 const W=Math.max(w,h),H=Math.min(w,h);
 for(let side of [-1,1]){
 d.save();d.scale(side,side);d.translate(W*.364,0);
 if(key==='la-so'||key==='home'){
 for(let k=0;k<3;k++){
 let x=-s*.09,y=s*(k-1)*.28;
 const dots=[];d.beginPath();d.moveTo(x,y);
 for(let i=0;i<6;i++){x+=s*(.023+.045*rand());y+=s*(rand()-.5)*.17;d.lineTo(x,y);dots.push([x,y])}
 line(.43,.85);
 dots.forEach(([x,y],i)=>{dot(x,y,i%3?1.6:3,.96);if(!(i%3))arc(x,y,6,.44)})
 }
 for(let i=0;i<3;i++){
 d.beginPath();d.ellipse(-W*.364,0,W*(.47+i*.046),H*(.31+.04*i),.19*(i-1),0,tau);line(.21)}
 if(key==='home'){for(let j=0;j<5;j++){let r=s*(.125+.018*j);d.beginPath();d.arc(0,0,r,pi,2*pi);d.lineTo(r,s);d.moveTo(-r,0);d.lineTo(-r,s);line(.22)}}
 }else if(key==='tu-vi'){
 for(let j=0;j<42;j++){d.beginPath();for(let i=-64;i<=66;i++){let x=i*.009;d.lineTo(x*s,s*(.24+.003*j+.082*Math.sin(x*9+j*.036)+.041*Math.cos(x*17)))}line(.19,.7)}
 arc(0,-.15*s,s*.113,.44);arc(0,-.15*s,s*.124);
 }else if(key==='bat-tu'){
 let colors=['#faffff','#80caff','#76e7bb','#ff8358','#ffc16d'];
 for(let n of [1,2]){d.beginPath();for(let i=0;i<6;i++){let a=tau*i*n/5-pi/2;d.lineTo(Math.cos(a)*s*.15,Math.sin(a)*s*.15)}line(.34)}
 arc(0,0,s*.17);colors.forEach((c,i)=>{let a=tau*i/5-pi/2;haze(Math.cos(a)*s*.15,Math.sin(a)*s*.15,s*.11,c);d.fillStyle=c;dot(Math.cos(a)*s*.15,Math.sin(a)*s*.15,4,.85)})
 }else if(key==='tarot'){
 for(let i=-3;i<=3;i++){let y=s*i*.127,x=-s*.012*i*i,r=s*.036;arc(x,y,r,.58);d.save();d.translate(x,y);d.beginPath();d.arc(0,0,r,-pi/2,pi/2);d.ellipse(0,0,r*Math.abs(i/3),r,0,pi/2,pi*1.5,i>0);d.globalAlpha=.34;d.fill();d.restore()}
 }else if(key==='than-so-hoc'){
 d.beginPath();for(let i=0;i<620;i++){let a=i*.018,r=s*.4*Math.exp(-.306*a);d.lineTo(Math.cos(a)*r,Math.sin(a)*r)}line(.58);
 for(let i=1;i<=9;i++){
  d.save();d.translate(-s*.16*Math.cos(i*.57),s*(i-5)*.096);
  d.rotate((side<0?pi:0)-(w<h?pi/2:0));
  d.globalAlpha=.46;d.textAlign='center';d.font='italic '+s*.037+'px Georgia';d.fillText(i,0,0);d.restore();
 }
 }else if(key==='human-design'){
 for(let i=0;i<10;i++){d.beginPath();d.ellipse(0,0,s*.135,H*.44,(i-5)*.17,0,tau);line(.23)}
 }else{
 for(let i=0;i<8;i++){d.save();d.rotate(i*pi/4);for(let j=0;j<3;j++){let y=s*(.168+j*.012);d.beginPath();d.moveTo(-.041*s,y);if(i>>j&1){d.lineTo(-s*.006,y);d.moveTo(.006*s,y)}d.lineTo(.041*s,y);line(.52,2)}d.restore()}
 for(let r of [.13,.14,.215,.244])arc(0,0,r*s)
 }
 d.restore()
 }
 }
 if(key!=='la-so')paint();
 return paint
}
// WebGL2 scenes from the approved motion studies.

  const names = {home:'Quán Trọ Chiêm Tinh','la-so':'Chiêm tinh','tu-vi':'Tử Vi',
    'bat-tu':'Bát Tự',tarot:'Tarot','than-so-hoc':'Thần số học',
    'human-design':'Human Design','kinh-dich':'Kinh Dịch'};
  // One entrance per section until the document is reloaded.
  const seen = new Set();
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let current, stop;
  window.showIntro = hash => {
    const key = !hash ? 'home' : Object.hasOwn(names,hash.slice(1)) ? hash.slice(1) : 'la-so';
    if (current === key) return;
    current = key;
    stop?.();
    if (seen.has(key) || reduce.matches || navigator.connection?.saveData) return;
    const dialog = document.createElement('dialog');
    if (!dialog.showModal) return;
    dialog.id = 'qt-intro';
    dialog.dataset.section=key;
    dialog.setAttribute('aria-label',names[key]);
    dialog.innerHTML = '<video playsinline muted disablepictureinpicture aria-hidden="true"></video><p></p><button type="button">Bỏ qua</button>';
    dialog.querySelector('p').textContent = names[key];
    const video = dialog.querySelector('video');
    video.muted = true;
    const request = new AbortController();
    let url, timer, fade, unlock, previous;
    function restoreFocus(){
      if(previous?.isConnected&&!previous.closest('[inert]'))previous.focus({preventScroll:true});
      previous=null;
    }
    // Keep the final movement visible without trapping focus or intercepting the next tab.
    function reveal(){
      if(key==='home'||!dialog.open||request.signal.aborted||dialog.inert||
         !document.body.classList.contains('in-tool'))return;
      dialog.classList.add('reveal');
      dialog.inert=true;
      dialog.removeAttribute('aria-modal');
      restoreFocus();
      const options={signal:request.signal,capture:true,once:true};
      for(const target of [window,document.querySelector('#workspace')?.contentWindow]){
        if(!target)continue;
        for(const type of ['pointerdown','keydown','wheel'])target.addEventListener(type,close,options);
      }
    }
    function close() {
      if (request.signal.aborted) return;
      request.abort();
      clearTimeout(timer);
      clearTimeout(fade);
      clearTimeout(unlock);
      dialog.close();
      dialog.remove();
      restoreFocus();
      video.removeAttribute('src');
      video.load();
      if (url) URL.revokeObjectURL(url);
      stop = null;
    }
    stop = close;
    timer = setTimeout(close,3600);
    video.onerror = close;
    video.onplaying = () => {
      if (request.signal.aborted || dialog.open) return;
      clearTimeout(timer);
      timer = setTimeout(close,6000);
      seen.add(key);
      // Toolbar navigation can create the chart before this overlay opens.
      const doc=document.getElementById('workspace')?.contentDocument;
      if(key==='tu-vi')doc?.querySelector('#tvout .tvg.tvanim')?.classList.remove('tvanim');
      if(key==='la-so')doc?.querySelector('#out #wheel.draw')?.classList.remove('draw');
      if(key==='home')dialog.showModal();
      else{
        // Keep the canvas in a single compositor layer across the crossfade.
        previous=document.activeElement;
        dialog.style.zIndex='1000';
        dialog.setAttribute('aria-modal','true');
        dialog.show();
        dialog.querySelector('button').focus({preventScroll:true});
        dialog.addEventListener('keydown',e=>{
          if(e.key==='Escape')close();
          if(['Tab','PageUp','PageDown','Home','End','ArrowUp','ArrowDown'].includes(e.key))e.preventDefault()
        },{signal:request.signal});
        dialog.addEventListener('wheel',e=>e.preventDefault(),{passive:false,signal:request.signal});
      }
      if(key!=='home'){
        // Shader compilation must not extend the time navigation stays locked.
        unlock=setTimeout(()=>{
          if(document.body.classList.contains('in-tool'))return reveal();
          const observer=new MutationObserver(()=>{
            if(document.body.classList.contains('in-tool')){observer.disconnect();reveal()}
          });
          observer.observe(document.body,{attributes:true,attributeFilter:['class']});
          request.signal.addEventListener('abort',()=>observer.disconnect(),{once:true});
        },key==='la-so'?2350:themes[key][3]-720);
      }
    };
    video.onended = () => {
      dialog.classList.add('leaving');
      fade = setTimeout(close,themes[key][0]===2?330:240);
    };
    dialog.querySelector('button').onclick = close;
    dialog.oncancel = close;
    window.addEventListener('pagehide',close,{signal:request.signal});
    reduce.addEventListener('change',close,{signal:request.signal});
    document.body.append(dialog);
    live(dialog,key,request.signal,video.onplaying,video.onended,reveal,()=>{
    video.onloadedmetadata=()=>{video.playbackRate=video.duration*1000/themes[key][3]};
    video.ontimeupdate=()=>{if((video.duration-video.currentTime)/video.playbackRate<.60)reveal()};
    video.style.display="block";
    // Serve a typed blob even on static hosts without MP4 range support.
    const format = video.canPlayType('video/mp4; codecs="avc1.64001F"') ? 'mp4' : 'webm';
    fetch('motion/'+key+'.'+format,{signal:request.signal})
      .then(response => {
        if (!response.ok) throw Error('intro');
        return response.blob();
      }).then(blob => {
        if (request.signal.aborted) return;
        url = URL.createObjectURL(blob.slice(0,blob.size,'video/'+format));
        video.src = url;
        return video.play();
      }).catch(close);
    });
  };
})();


