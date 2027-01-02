/* One reveal per content block. The default state always remains readable. */
(()=>{
 const root=document.querySelector('main')
 if(!root||!window.IntersectionObserver||!Element.prototype.animate)return
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const home=document.body.classList.contains('home-view')
 const selector=home?'.explore>h2,.tiles>a,main>footer':[
  '#out>.stack>.card:not(#rd)','#out .grid2 .card','#rd>:is(.ahead,.note,.sec,details)',
  ':is(#trout,#snout,#rout,#pout,#cout)>:is(.card,.grid2,.stack,.note,details,table)',
  '#tvout>:is(.tvw,#tvsel,#tvcc,#tvvh,#tvdv,#tvnv,.tvphi)',
  '#bt>.jadeHeading','#bt>.jadePillars','#btout>.btsec',
  '#nuout>:is(.mmo,.nuh3,.nurs,.note,.nubd,.nuyw,#nuvh,.nudw,.nup)',
  '#hdout>.quickHD','#hdout>.hdw>*',
  '#tasl','#tasp','#tast','#taout .tard','#kdpl','#kdpp','#kdst','#kdout>*',
  'main>section>.orbs','main>section>.boisafe',
  '#gd>h2','#gd>p','#gd .gdlk>a','#gd .gdq>details'
 ].join(',')
 const seen=new WeakSet(),pending=new Set(),running=new Map()
 // Once a section is edited, newly rendered results must appear immediately.
 // Keep existing scroll reveals for blocks that have not been reached yet.
 const edited=new WeakSet()
 let editY=null

 function editing(e){
  const section=e.target.closest('main > section')
  if(!section||section.matches("#ta,#kd"))return
  editY=window.scrollY
  edited.add(section)
  for(const node of running.keys())finish(node)
 }
 if(!home){
  for(const event of ['input','change','submit'])root.addEventListener(event,editing,true)
  root.addEventListener('click',e=>{
   if(e.target.closest('button,[role="button"],[data-btv],[data-bt-year],input,select'))editing(e)
  },true)
 }
 function finish(node){running.get(node)?.cancel()}
 reduced.addEventListener('change',()=>{if(reduced.matches)for(const a of running.values())a.cancel()})
 root.addEventListener('focusin',e=>{for(const node of running.keys())if(node.contains(e.target))finish(node)})
 const observer=new IntersectionObserver(entries=>{
  let order=0
  for(const entry of entries){
   const el=entry.target
   if(!entry.isIntersecting||!entry.boundingClientRect.height||!entry.boundingClientRect.width)continue
   observer.unobserve(el);pending.delete(el)
   if(editY!==null&&Math.abs(window.scrollY-editY)<2)continue
   if(reduced.matches||document.hidden||el.contains(document.activeElement)||entry.boundingClientRect.bottom<0)continue
   const title=el.matches('h2,.nuh3,.jadeHeading,.ahead,.boih')
   const group=el.matches('.tiles>a,.gdlk>a,.gdq>details,.tard')
   const chart=el.matches('.tvw,.card,.hdc1,.hdc2,.jadePillars,.btsec,#tvvh,#nuvh')
   const visible=entry.boundingClientRect.top<innerHeight
   const delay=visible||!group?0:Math.min(80,order++*20)
   const offset=chart?0:title?9:group?18:13
   const frames=offset?[{opacity:visible?.78:.35,translate:'0 '+offset+'px'},{opacity:1,translate:'0 0'}]:[{opacity:visible?.82:.45},{opacity:1}]
   const a=el.animate(frames,{duration:visible?190:chart?300:350,delay,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})
   running.set(el,a)
   a.onfinish=a.oncancel=()=>running.delete(el)
  }
 },{rootMargin:'140px 0px 220px 0px'})
 function watch(el){
  if(!home&&edited.has(el.closest("main > section")))return
  if(!seen.has(el)){seen.add(el);pending.add(el);observer.observe(el)}
 }
 function scan(node){
  if(node.matches(selector))watch(node)
  if(node.childElementCount)node.querySelectorAll(selector).forEach(watch)
 }
 function start(){
  scan(root)
  if(home)return
  new MutationObserver(records=>{
   let removed=false
   const dirty=new Set()
   for(const rec of records){
    if(rec.target.namespaceURI!=='http://www.w3.org/1999/xhtml')continue
    for(const n of rec.removedNodes)if(n.nodeType===1&&!n.isConnected)removed=true
    for(const n of rec.addedNodes){
     if(n.nodeType!==1||!n.isConnected||n.namespaceURI!=='http://www.w3.org/1999/xhtml')continue
     if(n.matches('span,small,i,b,em,br,option,td,tr,th,li,path,use'))continue
     dirty.add(n)
    }
   }
   if(removed)for(const el of pending)if(!el.isConnected){
    pending.delete(el);seen.delete(el);observer.unobserve(el)
   }
   for(const n of dirty){
    let parent=n.parentElement
    while(parent&&parent!==root&&!dirty.has(parent))parent=parent.parentElement
    if(parent===root)scan(n)
   }
  }).observe(root,{childList:true,subtree:true})
 }
 const intro=home&&document.querySelector('#qt-intro')
 if(intro?.open){
  const wait=new MutationObserver(()=>{if(!intro.isConnected){wait.disconnect();start()}})
  wait.observe(document.body,{childList:true})
 }else start()
})();

; // Animate only site dialogs, leaving the fullscreen intro and chart rendering alone.
(() => {
 const selector='dialog:is(#lgd,.uxDialog,.qtPicker,.tvReader,.studio-menu,[aria-labelledby="title"])';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const bound=new WeakSet();
 function bind(box){
  if(!box.matches(selector)||bound.has(box))return;
  bound.add(box);
  const close=box.close.bind(box);
  let pending=false;
  box.close=function(...args){
   if(pending)return;
   if(!box.open||reduced.matches||document.hidden||!box.animate)return close(...args);
   pending=true;
   const current=getComputedStyle(box);
   const from={opacity:current.opacity,scale:current.scale==='none'?'1':current.scale};
   box.classList.add('qtLeaving');
   const motion=box.animate([from,{opacity:0,scale:'.91'}],
    {duration:150,easing:'cubic-bezier(.4,0,.8,.45)',fill:'forwards'});
   function done(){
    if(!pending)return;
    pending=false;
    clearTimeout(timer);
    box.classList.remove('qtLeaving');
    motion.cancel();
    if(box.open)close(...args);
   }
   const timer=setTimeout(done,240);
   motion.finished.then(done,done);
  };
  box.addEventListener('cancel',event=>{
   if(event.cancelable&&!event.defaultPrevented&&!reduced.matches){
    event.preventDefault();box.close();
   }
  });
 }
 document.querySelectorAll(selector).forEach(bind);
 new MutationObserver(records=>{
  for(const {target} of records)if(target instanceof HTMLDialogElement&&target.open)bind(target);
 }).observe(document.documentElement,{attributes:true,attributeFilter:['open'],subtree:true});
})();
