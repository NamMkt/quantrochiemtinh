{
 const copy={
  '#la-so':'Dùng ngày, giờ và nơi sinh để xem Mặt Trời, Mặt Trăng, Cung Mọc, 12 nhà và các góc chiếu.',
  '#tu-vi':'Nhập ngày, giờ sinh và giới tính để xem chính tinh, phụ tinh, liên hệ giữa 12 cung và các đại vận.',
  '#bat-tu':'Từ ngày, giờ sinh và giới tính, xem bốn trụ, ngũ hành, thập thần và các giai đoạn đại vận.',
  '#tarot':'Nghĩ về một câu hỏi, chọn kiểu trải rồi tự rút bài để khám phá ý nghĩa từng lá.',
  '#than-so-hoc':'Dùng ngày sinh để xem số chủ đạo, biểu đồ ngày sinh và bốn đỉnh cao. Thêm họ tên để xem các chỉ số theo tên.',
  '#human-design':'Nhập ngày, giờ và nơi sinh để xem loại hình, cách ra quyết định và 9 trung tâm trên BodyGraph.',
  '#kinh-dich':'Tập trung vào một vấn đề, gieo sáu hào rồi xem quẻ chủ, hào động và quẻ biến nếu có.'
 }
 let active
 function hide(){active?.classList.remove('shown');active=null}
 for(const a of document.querySelectorAll('.tiles a,header nav a')){
  if(!copy[a.hash])continue
  const tip=document.createElement('div')
  tip.className='subjectHint';tip.id='subjectHint'+document.querySelectorAll('.subjectHint').length
  tip.setAttribute('role','tooltip');tip.textContent=copy[a.hash]
  document.body.append(tip);a.setAttribute('aria-describedby',tip.id)
  function show(){
   hide();active=tip
   const b=a.getBoundingClientRect(),h=tip.offsetHeight
   tip.style.left=Math.max(12,Math.min(innerWidth-tip.offsetWidth-12,(b.left+b.right-tip.offsetWidth)/2))+'px'
   tip.style.top=(b.top>h+20?b.top-h-10:b.bottom+10)+'px'
   tip.classList.add('shown')
  }
  a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show()})
  a.addEventListener('focus',()=>{if(a.matches(':focus-visible'))show()})
  for(const action of ['pointerleave','blur','click'])a.addEventListener(action,()=>{if(active===tip)hide()})
 }
 addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
 addEventListener('scroll',hide,{passive:true});addEventListener('resize',hide);addEventListener('hashchange',hide)
}
let homeY=0
addEventListener('scroll',()=>{
 if(Math.abs(scrollY-homeY)<12)return
 document.body.classList.toggle('quietNav',scrollY>100&&scrollY>homeY)
 homeY=scrollY
},{passive:true})
function badges(items){
 const symbols={'Chiêm tinh':'☉','Tử Vi':'✦','Bát Tự':'八','Tarot':'♢','Thần số học':'№','Human Design':'◎','Kinh Dịch':'☯','Thông tin sinh':'✎'}
 for(const item of items)item.dataset.emblem=symbols[item.textContent.trim()]||'·'
}
badges(menu.querySelectorAll('a'))
function refine(w,d,$,make,menu){
 const all=s=>Array.from(d.querySelectorAll(s))
 const watch=(target,fn,subtree=false)=>{
  new w.MutationObserver(fn).observe(target,{childList:true,subtree});fn()
 }
 const action=(label,fn)=>{const b=make('button','uxBtn',label);b.onclick=fn;return b}
 const popup=(title,...nodes)=>{
  const dlg=make('dialog','uxDialog'),h=make('h2','',title)
  dlg.setAttribute('aria-label',title)
  const close=action('×',()=>dlg.close());close.classList.add('uxClose');close.setAttribute('aria-label','Đóng')
  dlg.append(close,h,...nodes);d.body.append(dlg)
  dlg.onclose=()=>dlg.remove();dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
  dlg.showModal();return dlg
 }
 badges(menu.querySelectorAll('[data-section]'))
 menu.setAttribute('aria-label','Tất cả bộ môn')
 // The native inputs keep ISO dates and 24-hour times for the existing readers.
 const clock=$('#time')
 clock.parentNode.firstChild.textContent='Giờ sinh (24 giờ)'
 const pad=n=>String(n).padStart(2,'0')
 function wheelPicker(field,trigger,sync){
  const date=field.type==='date'
  const parts=field.value.split(date?'-':':').map(Number)
  const now=new Date()
  const [year,month,day]=date&&field.value?parts:[now.getFullYear(),now.getMonth()+1,now.getDate()]
  const dlg=make('dialog','qtPicker')
  const title=make('h2','',date?'Chọn ngày sinh':'Chọn giờ sinh')
  const hint=make('div','qtPreview')
  const grid=make('div','qtDrums')
  const footer=make('div','qtFoot')
  const cancel=make('button','','Hủy'),apply=make('button','','Xong')
  dlg.setAttribute('aria-label',title.textContent)
  footer.append(cancel,apply);dlg.append(title,hint,grid,footer);d.body.append(dlg)
  dlg.onclose=()=>{dlg.remove();trigger.focus({preventScroll:true})}
  cancel.onclick=()=>dlg.close()
  dlg.onclick=e=>{if(e.target!==dlg)return;const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close()}
  dlg.showModal()
  const cols=[], step=44
  function column(name,min,max,start){
   const group=make('div','qtColumn'),label=make('div','qtUnit',name)
   const rail=make('div','qtRail')
   group.append(label,rail);grid.append(group)
   rail.tabIndex=0;rail.setAttribute('role','spinbutton')
   rail.setAttribute('aria-label',name)
   const col={rail,min,max,val:start}
   cols.push(col)
   function position(n){
    col.val=n;rail.scrollTop=(n-min)*step
   }
   function render(limit,n){
    col.max=limit
    rail.setAttribute('aria-valuemin',min);rail.setAttribute('aria-valuemax',limit)
    const items=d.createDocumentFragment()
    for(let i=min;i<=limit;i++){
     const item=make('div','',pad(i))
     item.setAttribute('aria-hidden','true');item.dataset.n=i
     items.append(item)
    }
    rail.replaceChildren(items);position(Math.min(limit,n))
   }
   col.render=render;render(max,start)
   col.read=()=>Math.min(col.max,Math.max(min,min+Math.round(rail.scrollTop/step)))
   rail.onscroll=()=>{if(col.read()!==col.val)refresh()}
   rail.onclick=e=>{if(e.target.dataset.n){position(+e.target.dataset.n);refresh()}}
   let digits='',last=0
   rail.onkeydown=e=>{
    if(e.key==='Enter'){e.preventDefault();apply.click();return}
    let n=col.val
    if(/^[0-9]$/.test(e.key)){
     digits=(Date.now()-last>1200?'':digits)+e.key;last=Date.now()
     digits=digits.slice(min>100?-4:-2)
     if(+digits>=min&&+digits<=col.max)n=+digits
    }else if(e.key==='Home')n=min
    else if(e.key==='End')n=col.max
    else if(['ArrowUp','ArrowDown','PageUp','PageDown'].includes(e.key))
     n+=({ArrowUp:-1,ArrowDown:1,PageUp:-5,PageDown:5})[e.key]
    else return
    e.preventDefault();position(Math.min(col.max,Math.max(min,n)));refresh()
   }
  }
  if(date){
   column('Ngày',1,31,day);column('Tháng',1,12,month)
   column('Năm',Math.min(1800,year),Math.max(2399,year),year)
  }else{
   column('Giờ',0,23,parts[0]||0);column('Phút',0,59,parts[1]||0)
  }
  function refresh(){
   for(const c of cols)c.val=c.read()
   if(date){
    const last=new Date(Date.UTC(cols[2].val,cols[1].val,0)).getUTCDate()
    if(cols[0].max!==last)cols[0].render(last,cols[0].val)
   }
   for(const c of cols){
    c.rail.setAttribute('aria-valuenow',c.val)
    const next=c.rail.children[c.val-c.min]
    if(c.selected!==next){c.selected?.classList.remove('qtPicked');next.classList.add('qtPicked');c.selected=next}
   }
   hint.textContent=cols.map(c=>pad(c.val)).join(date?'/':':')
  }
  refresh();cols[0].rail.focus({preventScroll:true})
  apply.onclick=()=>{
   refresh()
   const values=cols.map(c=>pad(c.val))
   field.value=date?values.reverse().join('-'):values.join(':')
   sync()
   for(const event of ['input','change'])field.dispatchEvent(new w.Event(event,{bubbles:true}))
   dlg.close()
  }
 }
 const syncFields=[]
 for(const id of ['date','time','sdate','stime']){
  const field=$('#'+id)
  if(!field)continue
  const date=field.type==='date',trigger=make('button','qtBirth')
  const icon=date?'M4 5h16v15H4zM4 10h16M8 3v4m8-4v4':'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2'
  trigger.innerHTML='<span></span><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+icon+'"/></svg>'
  trigger.setAttribute('aria-haspopup','dialog')
  const sync=()=>{
   const full=date?field.value.split('-').reverse().join('/'):field.value
   trigger.firstChild.textContent=date?full.slice(0,6)+full.slice(-2):full
   trigger.setAttribute('aria-label',(date?'Ngày sinh ':'Giờ sinh ')+full)
   trigger.title=full;trigger.disabled=field.disabled
  }
  trigger.onclick=()=>wheelPicker(field,trigger,sync)
  field.before(trigger);field.classList.add('qtOriginal');sync()
  field.addEventListener('input',sync);field.addEventListener('change',sync)
  syncFields.push(sync);new w.MutationObserver(sync).observe(field,{attributes:true,attributeFilter:['disabled']})
 }
 const syncBirth=()=>syncFields.forEach(fn=>fn())
 d.addEventListener('syn-birth-ready',syncBirth)
 const avoidBar=el=>{
  if(w.innerWidth>930||!el?.isConnected)return
  const nav=$('nav.studio-nav')?.getBoundingClientRect()
  const box=el.getBoundingClientRect()
  if(nav&&nav.height&&nav.top<w.innerHeight&&box.bottom>nav.top-10&&box.top<w.innerHeight&&box.height<nav.top-90)
   w.scrollBy({top:Math.ceil(box.bottom-nav.top+12),behavior:'instant'})
 }
 d.addEventListener('focusin',e=>{
  if(e.target.matches('main :is(input,select,button,textarea)'))w.requestAnimationFrame(()=>avoidBar(e.target))
 })
 // Keep a partially covered submit button reachable once a downward swipe settles.
 let settledY=w.scrollY
 d.addEventListener('scrollend',()=>{
  const down=w.scrollY>settledY
  settledY=w.scrollY
  if(!down||w.innerWidth>930||d.querySelector('dialog[open]'))return
  const bar=$('nav.studio-nav')?.getBoundingClientRect()
  if(!bar||!bar.height||bar.top>=w.innerHeight)return
  for(const btn of d.querySelectorAll('#f button[type=submit],#snf .sgo')){
   const box=btn.getBoundingClientRect()
   if(box.top<bar.top&&box.bottom>bar.top){avoidBar(btn);break}
  }
 })
 $('#fedit').addEventListener('click',()=>w.requestAnimationFrame(()=>avoidBar($('#f button[type=submit]'))))
 
 $('#fedit').addEventListener('click',syncBirth)
 $('#f').addEventListener('submit',syncBirth)

 const advanced=make('details','uxAdvanced'),zone=$('#bio .tzbox')
 zone.before(advanced);advanced.append(make('summary','','Tọa độ và múi giờ nâng cao'),zone)
 const shortcuts=make('div','uxRow'),log=make('div','uxRow')
 advanced.after(shortcuts);$('#tadeck').before(log)
 function archive(type,create,restore){
  const key='qt2-'+type,isBio=type==='birth'
  const title=isBio?'Hồ sơ đã lưu':'Lịch sử trải bài'
  const list=make('div','uxList'),note=make('p','', 'Chỉ giữ tạm khi bạn chuyển mục trong tab này. Tải lại hoặc đóng tab sẽ xóa cả hồ sơ và trải bài.')
  const dlg=popup(title,note,list)
  let data
  try{data=JSON.parse(window.qtVisit.getItem(key)||'[]');if(!Array.isArray(data))throw Error()}catch{note.textContent='Không đọc được bộ nhớ trình duyệt.';return}
  const persist=next=>{try{window.qtVisit.setItem(key,JSON.stringify(next));data=next;render()}catch{note.textContent='Không thể lưu. Hãy kiểm tra dung lượng và quyền lưu trữ.'}}
  function render(){
   list.replaceChildren()
   if(!data.length)list.append(make('p','','Chưa có mục nào được lưu.'))
   data.forEach((x,i)=>{
    const row=make('div','uxRow')
    const del=action('Xóa',()=>{if(del.textContent==='Xác nhận xóa')persist(data.filter((_,j)=>i!==j));else del.textContent='Xác nhận xóa'})
    row.append(action(x.label,()=>{dlg.close();restore(x)}),del);list.append(row)
   })
  }
  const name=make('input','');name.autocomplete='off';name.placeholder='Tên hồ sơ (tùy chọn)';name.maxLength=50;name.setAttribute('aria-label','Tên hồ sơ')
  const save=action(isBio?'Lưu tạm thông tin đang nhập':'Lưu tạm trải bài hiện tại',()=>{
   const item=create(name.value.trim())
   if(!item){note.textContent=isBio?'Kiểm tra ngày giờ và chọn nơi sinh từ danh sách trước khi lưu.':'Hãy rút đủ bài trước khi lưu.';return}
   persist([item,...data.filter(x=>JSON.stringify(x)!==JSON.stringify(item))])
  })
  if(isBio)list.before(name)
  list.before(save);render()
 }
 const field=id=>$('#'+id).value
 shortcuts.append(action('Quản lý hồ sơ',()=>archive('birth',name=>{
  const manual=$('#lat').closest('label').classList.contains('on')
  const z=manual?{lat:+field('lat'),lon:+field('lon'),tz:+field('tz')}:{pl:$('#tzinfo b')?.textContent}
  if(!manual&&(!z.pl||z.pl!==field('city')))return
  if(!$('#f').checkValidity()||!z.pl&&z.tz==null)return
  return {label:[name,field('date').split('-').reverse().join('/'),field('time'),field('city')].filter(Boolean).join(' · '),z,date:field('date'),time:field('time'),sex:field('sex'),city:field('city')}
 },x=>{
  for(const id of ['date','time','sex','city'])$('#'+id).value=x[id]
  syncBirth();if(x.z.pl){
   const city=$('#city')
   if(field('city')===x.city && $('#tzinfo b')?.textContent===x.city && !$('#lat').closest('label').classList.contains('on')){clock.dispatchEvent(new w.Event('input'));$('#f .qtBirth').focus();return}
   city.value=x.city.split(', ')[0].replace(/^TP[.] /,'');city.dispatchEvent(new w.Event('input',{bubbles:true}))
   let option=all('#sug li[data-i]').find(n=>n.textContent===x.city)
   if(!option){city.value=x.city.split(', ')[0];city.dispatchEvent(new w.Event('input',{bubbles:true}));option=all('#sug li[data-i]').find(n=>n.textContent===x.city)}
   if(option)option.click()
   else{
    city.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape'}))
    popup('Chọn lại nơi sinh',make('p','',x.city+' · Hãy chọn lại từ danh sách trước khi lập lá số.'))
   }
  }
  else{advanced.open=true;if(!$('#lat').closest('label').classList.contains('on'))$('#manual').click()
   for(const id of ['lat','lon','tz'])$('#'+id).value=x.z[id]
  }
  clock.dispatchEvent(new w.Event('input',{bubbles:true}));$('#f .qtBirth').focus()
 })))
 log.append(action('Lịch sử trải bài',()=>archive('tarot',()=>{
  const result=$('#taout .tard')
  if(!result)return
  return {label:$('#taout .boihd').innerText.replace(/\n/g,' · '),body:all('#taout .tard .boitx').map(n=>n.innerText).join('\n\n')}
 },x=>popup(x.label,make('p','uxText',x.body)))))
 const picker=action('Tất cả kiểu trải',()=>{
  const list=make('div','uxList'),dlg=popup('Chọn kiểu trải',list)
  for(const b of all('#tasp button'))list.append(action(b.innerText.replace(/\n/g,' · '),()=>{dlg.close();b.click()}))
 })
 picker.textContent='Xem mọi kiểu trải';picker.setAttribute('aria-label','Tất cả kiểu trải');$('#tasl').append(picker);picker.classList.add('spreadPicker')
 const progress=make('progress','uxMeter');progress.setAttribute('aria-label','Số lá đã chọn');$('#tamsg').after(progress)
 const count=make('span','drawCount');count.setAttribute('aria-live','polite');progress.after(count)
 watch($('#taout'),()=>{
  const slots=all('#taout .taslot'),n=slots.filter(a=>a.hasAttribute('data-tac')).length
  progress.hidden=!slots.length;progress.max=slots.length||1;progress.value=n;count.hidden=progress.hidden;count.textContent=slots.length?'Đã chọn '+n+' / '+slots.length+' lá':''
  log.firstChild.textContent=$('#taout .tard')?'Lưu bài & xem lịch sử':'Lịch sử trải bài'
 })
 const labelAI=b=>{
  if(!/^(Hỏi AI|Tạo nội dung hỏi AI)/.test(b.textContent.trim()))return
  b.classList.add('aiLink')
  b.title='Tạo nội dung để hỏi AI bên ngoài'
  b.setAttribute('aria-label',b.title)
  b.textContent='Soạn câu hỏi AI'
 }
 const ai='button[data-ask],.aibtn button,.askf,.boiact button'
 all(ai).forEach(labelAI)
 new w.MutationObserver(records=>{for(const rec of records)for(const n of rec.addedNodes)if(n.nodeType===1){
  if(n.matches(ai))labelAI(n);n.querySelectorAll(ai).forEach(labelAI)
 }}).observe(d.body,{subtree:true,childList:true})
 const help=(anchor,title,text)=>{
  const tip=action('ⓘ',()=>popup(title,make('p','uxText',text)))
  tip.classList.add('tinyTip');tip.title=title;tip.setAttribute('aria-label',title)
  if(anchor.classList.contains('jadeHeading'))anchor.querySelector('h2').append(tip)
  else anchor.before(tip)
 }
 help($('.jadeHeading'),'Cách đọc Tứ trụ','Đọc từ trụ Ngày. Thiên can của trụ này là Nhật chủ. Hàng trên là Thiên can, hàng dưới là Địa chi.\n\nChọn Chi tiết để xem Thập thần, Tàng can và Nạp âm. Tỷ lệ ngũ hành mô tả phân bố, không phải điểm tốt xấu.\n\nĐại vận là từng giai đoạn dài. Lưu niên là năm bạn đang xem.')
 const hd=$('#hd .hdgrp'),fold=make('details','uxAdvanced')
 hd.before(fold);fold.append(make('summary','','Không chắc giờ sinh? Kiểm tra sai lệch'),hd)
 help(fold,'Cách đọc BodyGraph','Type là nhóm năng lượng. Strategy gợi ý cách hành động. Authority là cách cân nhắc quyết định. Profile mô tả vai trò và cách học hỏi.\n\nChạm vào từng trung tâm trong hình để đọc chi tiết.')
 $('#nu>.note').textContent='Các chỉ số dựa trên ngày sinh. Nhập họ tên khai sinh để xem thêm chỉ số theo tên.'
 const index=make('div','uxRow')
 $('#nuout').before(index)
 watch($('#nuout'),()=>{
  index.replaceChildren()
  for(const [title,pattern] of [['Cốt lõi',null],['Biểu đồ',/Biểu đồ/],['Chu kỳ',/Bốn đỉnh/],['Năm cá nhân',/Năm cá nhân/]]){
   const dest=pattern?all('#nuout .nuh3').find(e=>pattern.test(e.textContent)):$('#nuout .numTitle')
   if(dest)index.append(action(title,()=>dest.scrollIntoView({block:'start'})))
  }
 })
 $('#nuname').placeholder='Nhập họ và tên'
 const facts=$('#hdout')
 const hdLinks=make('nav','sectionLinks')
 hdLinks.setAttribute('aria-label','Nội dung Human Design')
 facts.before(hdLinks)
 for(const [name,selector] of [['Tổng quan','.quickHD'],['BodyGraph','.hdw:not(.rev)>.hdc1'],['Chi tiết','.hdw:not(.rev) .hdk'],['Luận giải','.hdr']]){
  const link=action(name,()=>{
   const target=facts.querySelector(selector)
   if(!target)return
   target.scrollIntoView({block:'start'})
  })
  hdLinks.append(link)
 }
 const hdActions=$('#hd>.aibtn')
 facts.before(hdActions)
 const hdGraph=()=>facts.querySelector('.hdw:not(.rev)>.hdc1')
 const hdFocus=action('Đọc toàn màn hình',()=>{
  const graph=hdGraph()
  if(!graph)return
  const active=graph.classList.toggle('graphReading')
  hdFocus.textContent=active?'Thu nhỏ':'Đọc toàn màn hình'
  hdFocus.setAttribute('aria-pressed',String(active))
  if(!active)graph.scrollIntoView({block:'start'})
 })
 hdFocus.classList.add('hdFocus')
 d.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&hdGraph()?.classList.contains('graphReading')&&!d.querySelector('dialog[open]'))hdFocus.click()
 })
 new w.MutationObserver(()=>{
  if(d.documentElement.dataset.tool!=='hd'&&hdGraph()?.classList.contains('graphReading'))hdFocus.click()
 }).observe(d.documentElement,{attributes:true,attributeFilter:['data-tool']})
 watch(facts,()=>{
  const info=facts.querySelector('.hdw:not(.rev) .hdk')
  if(!info||facts.querySelector('.quickHD'))return
  const group=make('div','quickHD')
  const names=['Loại hình','Chiến lược','Thẩm quyền','Hồ sơ']
  const notes=['Cách bạn sử dụng năng lượng','Cách bạn tiếp cận cơ hội','Cách cân nhắc quyết định','Vai trò và cách học hỏi']
  Array.from(info.children).slice(0,4).forEach((item,i)=>{
   const dd=item.querySelector('dd')
   if(!dd)return
   const card=make('div',''),value=dd.querySelector('b')||dd.firstChild
   card.append(make('small','',names[i]),make('strong','',(value?.childNodes.length>1?Array.from(value.childNodes,n=>n.textContent.trim()).filter(Boolean).join(' · '):value?.textContent.trim())||dd.textContent),make('span','',notes[i]));group.append(card)
  })
  if(group.children.length){
   facts.prepend(group)
   hdFocus.textContent='Đọc toàn màn hình'
   hdFocus.setAttribute('aria-pressed','false')
   hdGraph()?.prepend(hdFocus)
  }
 },true)
 const stage=$('#tast')
 const change=action('Đổi kiểu trải',()=>{$('#ta').classList.remove('drawing');$('#tasl').scrollIntoView({block:'center'})})
 change.classList.add('resumeSpreads');stage.after(change)
 const focusSpread=()=>{
  const picking=stage.dataset.tt==='chon'
  $('#ta').classList.toggle('drawing',picking)
  if(picking&&w.innerWidth<931)w.requestAnimationFrame(()=>stage.scrollIntoView({block:'start'}))
 }
 new w.MutationObserver(focusSpread).observe(stage,{attributes:true,attributeFilter:['data-tt']})
 focusSpread()
 const stageTabs=$('#tsub')
 const jump=action('•••',()=>{
  const list=make('div','uxList'),dlg=popup('Chọn bản đồ sao',list)
  for(const t of stageTabs.querySelectorAll('button[data-tab]'))list.append(action(t.textContent,()=>{dlg.close();t.click()}))
 })
 jump.classList.add('allCharts');jump.setAttribute('aria-label','Tất cả bản đồ sao')
 stageTabs.after(jump)
 const compact=action('Cách đọc & tùy chọn',()=>{
  const open=$('#tabs').classList.toggle('chartExpanded')
  compact.setAttribute('aria-expanded',String(open))
  compact.textContent=open?'Thu gọn':'Cách đọc & tùy chọn'
 })
 compact.classList.add('chartOptions')
 compact.setAttribute('aria-expanded','false')
 jump.after(compact)
 const updateChartName=()=>{
  const active=stageTabs.querySelector('button[aria-pressed="true"]')
  jump.textContent=(active?.textContent.trim()||'Natal')+' ▾'
 }
 new w.MutationObserver(updateChartName).observe(stageTabs,{attributes:true,subtree:true,attributeFilter:['aria-pressed']})
 updateChartName()
 const astro=make('div','uxRow uxAstro')
 $('#out').before(astro)
 function refresh(){
  astro.hidden=!$('#out').classList.contains('on')||$('#out').hidden||!$('#out #wheel')
  if(astro.hidden)return
  astro.replaceChildren()
  glossary($('#out>.aibtn')||astro,'Cách đọc bản đồ','Sun là Mặt Trời, Moon là Mặt Trăng, ASC là cung Mọc. Hãy bắt đầu với ba vị trí này trong Tổng quan.\n\nHành tinh cho biết yếu tố đang xét. Cung hoàng đạo mô tả cách biểu hiện. Nhà là lĩnh vực đời sống. Góc chiếu mô tả mối liên hệ giữa các vị trí.')
  for(const [label,pattern] of [['Tổng quan',null],['Hành tinh',/hành tinh/i],['Nhà',/nhà/i],['Góc chiếu',/góc chiếu/i]]){
   const target=pattern?all('#out h2,#out h3').find(n=>pattern.test(n.textContent)):$('#out .big')
   if(target)astro.append(action(label,()=>target.scrollIntoView({block:'start'})))
  }
  const ring=$('#out .crystal')
  if(!ring||ring.querySelector('.zoomLens'))return
  const zoom=action('⛶',()=>{
   const view=make('div','uxZoom'),copy=$('#out #wheel').cloneNode(true)
   copy.removeAttribute('id');view.append(copy);const dlg=popup('Bản đồ sao',view)
   dlg.classList.add('uxLarge')
   const controls=make('div','lensControls')
   const fit=action('Vừa khung',()=>scale(1)),large=action('Phóng to',()=>scale(2))
   controls.append(fit,large);view.before(controls)
   function scale(mode){
    fit.setAttribute('aria-pressed',String(mode===1));large.setAttribute('aria-pressed',String(mode===2))
    copy.style.minWidth=mode===1?'100%':Math.max(720,view.clientWidth*1.6)+'px'
    view.scrollLeft=(view.scrollWidth-view.clientWidth)/2
    view.scrollTop=(view.scrollHeight-view.clientHeight)/2
   }
   scale(2)
  })
  zoom.setAttribute('aria-label','Phóng to bản đồ');zoom.title='Phóng to bản đồ';zoom.classList.add('zoomLens')
  ring.append(zoom)
 }
 
 // Reading aids belong to the interface, outside the chart renderers.
 function glossary(anchor,title,body){
  if(anchor.querySelector('.explain'))return
  const b=action(title,()=>popup(title,make('p','uxText',body)))
  b.classList.add('explain');anchor.append(b)
 }
 const hdTip=$('#hd>.tinyTip')
 hdTip.textContent='Cách đọc BodyGraph';hdTip.className='uxBtn explain'
 $('#hd>.aibtn').prepend(hdTip)
 glossary($('#kdpl'),'Cách đọc quẻ','Quẻ chủ diễn tả tình huống ban đầu. Đọc sáu hào từ dưới lên, bắt đầu ở hào 1.\n\nHào động là vị trí thay đổi từ âm sang dương hoặc ngược lại. Đổi các hào động sẽ được quẻ biến. Nếu không có hào động, hãy tập trung vào quẻ chủ.\n\nQuẻ hỗ gợi ý những yếu tố bên trong sự việc.')
 glossary($('#nu .note'),'Cách đọc chỉ số','Số chủ đạo được tính từ ngày sinh. Số ngày sinh chỉ xét ngày trong tháng. Số thái độ kết hợp ngày và tháng sinh.\n\nChọn Biểu đồ để xem các chữ số trong ngày sinh, Chu kỳ để xem từng giai đoạn, hoặc Năm cá nhân để xem một năm cụ thể.')
 glossary($('.touchGuide'),'Ký hiệu sao','M · Miếu địa    V · Vượng địa\nĐ · Đắc địa    B · Bình hòa    H · Hãm địa\n\nChữ “Lưu” chỉ các sao thay đổi theo năm xem. ĐV là đại vận, TH là tiểu hạn.\n\nChọn một cung để xem các sao và các cung liên quan. Vuốt sang bên trong cửa sổ để đổi cung.')
 const kd=$('#kdout')
 watch(kd,()=>{
  for(const sec of kd.querySelectorAll('.kdsec')){
   const heading=sec.querySelector('h3')
   if(!heading||sec.closest('.readMore'))continue
   const detail=make('details','readMore'),label=make('summary','',heading.textContent)
   sec.before(detail);detail.append(label,sec);heading.hidden=true
  }
 })
 watch($('#out'),refresh,true)
 new w.MutationObserver(refresh).observe($('#out'),{attributes:true,attributeFilter:['hidden','class']})
}


