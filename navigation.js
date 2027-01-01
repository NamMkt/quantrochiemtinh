// One live tool document per visit. Only the outer window owns navigation history.
(()=>{
 const tabs={'la-so':'out',transit:'trs',progressed:'pgs','solar-return':'srs',synastry:'syn',composite:'cps','tu-vi':'tv','bat-tu':'bt','than-so-hoc':'nu','human-design':'hd',tarot:'ta','kinh-dich':'kd'};
 const status=document.querySelector('#progress');
 const home=[document.querySelector('header'),document.querySelector('main')];
 let frame,loaded=false,failed=false,active='',lastHome=0;
 const valid=h=>Object.hasOwn(tabs,h.slice(1));
 const hash=()=>valid(location.hash)?location.hash:'';
 const isEdit=()=>new URLSearchParams(location.search).has('edit');
 const url=(h,edit)=>'./'+(edit?'?edit':'')+h;
 function travel(h,edit=false){
  if(hash()===h&&edit===isEdit())return;
  history.pushState(null,'',url(h,edit));route();
 }
 function homeClick(e){
  const a=e.target.closest('a[href]');
  if(!a||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0)return;
  if(a.origin!==location.origin)return;
  if(a.pathname===new URL('tool.html',location.href).pathname&&valid(a.hash)){
   e.preventDefault();travel(a.hash,a.search==='?edit');
  }else if(a.pathname===new URL('./',location.href).pathname&&!a.hash){
   e.preventDefault();travel('');
  }
 }
 function update(h){
  if(!loaded||!active||!valid(h)||active===h)return;
  active=h;history.pushState(null,'',url(h,false));
  window.showIntro?.(h);
 }
 function route(){
  const h=hash();
  window.showIntro?.(h);
  if(!h){
   document.documentElement.classList.remove("direct-tool");
   status.hidden=true;
   if(frame){frame.inert=true;frame.setAttribute('aria-hidden','true')}
   document.body.classList.remove('in-tool');
   home.forEach(e=>e.inert=false);
   if(active){
    const d=frame.contentDocument;
    paint(d.documentElement.dataset.look==='toi');
    if(!d.querySelector('#example-note'))
     document.querySelector('.actions a:not(.primary)').textContent='Xem lá số của tôi';
    window.scrollTo(0,lastHome);
   }
   active='';
   return;
  }
  if(!loaded){
   status.hidden=false;
   if(failed){
    status.innerHTML='Chưa tải được công cụ. <a href="./">Thử lại</a>';
    status.querySelector('a').hash=h;return;
   }
   status.textContent='Đang mở '+(isEdit()?'thông tin sinh':h==='#tarot'?'Tarot':h==='#kinh-dich'?'Kinh Dịch':'lá số')+'…';
   start();return;
  }
  status.hidden=true;
  const w=frame.contentWindow,d=w.document;
  if(!active){
   lastHome=window.scrollY;
   const look=document.body.classList.contains('night')?'toi':'sang';
   if(d.documentElement.dataset.look!==look){d.documentElement.dataset.look=look;w.BDS_LOOK.now()}
  }
  active=h;
  home.forEach(e=>e.inert=true);
  document.body.classList.add('in-tool');
  frame.inert=false;frame.removeAttribute('aria-hidden');
  const tab=tabs[h.slice(1)];
  const group=['out','trs','pgs','srs','syn','cps'].includes(tab)?'#tsub':'.tscroll';
  if(w.location.hash!==h)w.scrollTo(0,0);
  if(w.location.hash!==h)d.querySelector('#tabs '+group+' [data-tab="'+tab+'"]').click();
  d.documentElement.classList.remove('preparing-natal','preparing-home');
  const edit=d.querySelector('#fedit');
  if((edit.getAttribute('aria-expanded')==='true')!==isEdit())edit.click();
  if(isEdit())d.querySelector('#bio').scrollIntoView({block:'nearest'});
 }

 const settings=document.querySelector('#settings');
 let pendingSettings=false;
 function showSettings(){
  if(active||hash())return;
  if(!loaded){
   pendingSettings=true;status.textContent='Đang mở cài đặt…';status.hidden=false;start();return;
  }
  const d=frame.contentDocument,root=d.documentElement,modal=d.querySelector('#lgd');
  root.dataset.look=document.body.classList.contains('night')?'toi':'sang';
  frame.contentWindow.BDS_LOOK.now();
  root.classList.remove('preparing-home');
  root.classList.add('settings-only');frame.classList.add('settings-open');
  frame.inert=false;frame.removeAttribute('aria-hidden');
  home.forEach(e=>e.inert=true);
  modal.addEventListener('close',()=>{
   root.classList.remove('settings-only');frame.classList.remove('settings-open');
   if(active)return;
   frame.inert=true;frame.setAttribute('aria-hidden','true');
   home.forEach(e=>e.inert=false);settings.focus({preventScroll:true});
  },{once:true});
  d.querySelector('#cdnut').click();
 }
 settings.onclick=showSettings;
 function start(){
  if(frame)return;
  frame=document.getElementById('workspace')||document.createElement('iframe');frame.dataset.tarotMode='fresh';
  frame.id='workspace';frame.title='Công cụ Quán Trọ Chiêm Tinh';
  frame.allow='clipboard-write; fullscreen';frame.inert=true;
  frame.setAttribute('aria-hidden','true');
  const fail=()=>{document.documentElement.classList.remove("direct-tool");if(!loaded){failed=true;route();if(pendingSettings&&!hash()){status.hidden=false;status.textContent='Chưa tải được cài đặt. Vui lòng tải lại trang.'}}};
  let styled=false,attached=false;
  const checkReady=()=>{
   if(loaded||failed)return;
   const w=frame.contentWindow,d=w.document;
   if(!attached&&d.readyState!=='loading'&&!d.querySelector('#tabs')?.hidden&&d.querySelector('#tabs')){
    attached=true;
    try{
     studio(frame,error=>{if(error)fail();else {// Resolve the already preloaded typeface before exposing the first layout.
       const finish=()=>{styled=true;checkReady()};
       const fonts=d.fonts;
       if(!fonts||fonts.check('600 16px Montserrat'))finish();
       else Promise.race([fonts.load('600 16px Montserrat'),new Promise(resolve=>setTimeout(resolve,250))]).then(finish,finish)}},update);
     const brand=d.querySelector('.qtbrand');
     brand.href='./';brand.target='_top';brand.title='Trang chủ';
     d.addEventListener('click',homeClick);
     d.querySelector('#f').addEventListener('submit',()=>{
      if(active&&isEdit()&&!d.querySelector('#example-note'))
       history.replaceState(null,'',url(active,false));
     });
    }catch(e){console.error(e);fail()}
   }
   if(failed){clearInterval(timer);return}
   if(!styled||d.querySelector('#tabs').hidden)return;

   clearInterval(timer);clearTimeout(limit);loaded=true;
   if(hash())route();
   if(pendingSettings){pendingSettings=false;showSettings()}
  };
  const timer=setInterval(checkReady,40);
  frame.addEventListener('load',checkReady,{once:true});
  frame.addEventListener('qt-ready',checkReady,{once:true});

  const limit=setTimeout(()=>{clearInterval(timer);fail()},30000);
  if(!frame.isConnected){
   frame.src='engine.html?v=p17'+(hash()||'#la-so');
   document.body.append(frame);
  }else checkReady();
 }
 // Reuse the chart frame after the home entrance. Avoid speculative work on mobile or metered links.
 function prepareCharts(){
  if(frame||hash()||innerWidth<931||document.hidden||navigator.connection?.saveData||
     /2g|3g/.test(navigator.connection?.effectiveType||''))return;
  start();
 }
 // Never create a chart or run its calculations merely for viewing the homepage.
 let intent
 function anticipate(e){
  if(frame||hash()||innerWidth<931||e.pointerType&&e.pointerType!=='mouse')return
  const link=e.target.closest('a[href$="#la-so"]')
  if(!link||link.contains(e.relatedTarget))return
  clearTimeout(intent)
  intent=setTimeout(()=>{
   if(!document.querySelector('#qt-intro[open]')&&(link.matches(':hover')||link.matches(':focus-visible')))prepareCharts()
  },160)
 }
 document.addEventListener('pointerover',anticipate)
 document.addEventListener('focusin',anticipate)
 document.addEventListener('pointerdown',e=>{
  if(frame||hash()||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  if(e.target.closest('a[href$="#la-so"]')&&!navigator.connection?.saveData)start()
 },{passive:true})
 document.addEventListener('click',homeClick);
 window.addEventListener('popstate',route);
 window.addEventListener('hashchange',()=>{if(hash()!==active)route()});
 history.scrollRestoration='manual';
 route();
 
})();
