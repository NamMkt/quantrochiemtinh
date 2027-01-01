(()=>{
 const stage=document.querySelector('.orbit-stage'),video=stage.querySelector('video')
 const mobile=matchMedia('(max-width:760px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let inView=false,source='',ready=false
 let queued=false
 function queueSync(){if(!queued){queued=true;queueMicrotask(()=>{queued=false;sync()})}}
 function sync(){
  const visible=inView&&!document.hidden&&!document.body.classList.contains('in-tool')&&!document.documentElement.classList.contains('direct-tool')
  if(!visible){if(!video.paused)video.pause();return}
  const file='orbit-'+(mobile.matches?'Mobile':'Desktop')+'-'+(document.body.classList.contains('night')?'Dark':'Light')
  if(file!==source){
   source=file
   video.pause();video.removeAttribute('src');video.poster=file+'.webp?v=60';video.load()
  }
  if(!ready||reduce.matches||navigator.connection?.saveData||/2g|3g/.test(navigator.connection?.effectiveType||'')){
   video.pause();return
  }
  if(!video.hasAttribute('src')){
   video.preload='metadata'
   video.src=source+'.mp4?v=60'
  }
  if(document.querySelector('#qt-intro[open]')){video.pause();return}
  if(video.paused)video.play().catch(()=>{})
 }
 video.muted=true

 video.onerror=()=>{if(video.hasAttribute('src')){video.removeAttribute('src');video.load()}}

 mobile.onchange=sync;reduce.onchange=sync
 document.addEventListener('visibilitychange',sync)
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()}).observe(stage)
 let oldNight=document.body.classList.contains('night'),oldTool=document.body.classList.contains('in-tool')
 new MutationObserver(records=>{
  const night=document.body.classList.contains('night'),tool=document.body.classList.contains('in-tool')
  if(night===oldNight&&tool===oldTool&&!records.some(r=>r.type==='childList'&&[...r.addedNodes,...r.removedNodes].some(n=>n.id==='qt-intro')))return
  oldNight=night;oldTool=tool;queueSync()
 }).observe(document.body,{attributes:true,attributeFilter:['class'],childList:true})
 function start(){ready=true;sync()}
 if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true})

})()
