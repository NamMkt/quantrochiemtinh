function studio(frame,ready,onSection){
 const w=frame.contentWindow,d=w.document,r=d.documentElement;
 const el=s=>d.querySelector(s);
 const brand=el('.qtbrand');
 brand.innerHTML='<svg width="28" height="38" viewBox="0 0 32 44" fill="none" stroke="#b4873b" stroke-width="1.6"><path d="M1 43V16a15 15 0 0 1 30 0v27Z"/><path fill="#b4873b" stroke="none" d="M16 9Q17 22 26 22Q17 22 16 35Q15 22 6 22Q15 22 16 9"/></svg>Quán Trọ Chiêm Tinh';
 const note=el('#example-note');
 if(note)note.textContent='Lá số mẫu';
 const head=el('.mrow h1')||el('h1');
 const nav=d.createElement('nav');nav.className='studio-nav';nav.setAttribute('aria-label','Điều hướng chính');
 nav.innerHTML='<a href="./" target="_top">Trang chủ</a>';
 const menu=d.createElement('dialog');menu.className='studio-menu';menu.setAttribute('aria-label','Khám phá');
 menu.innerHTML='<button aria-label="Đóng">×</button><h2>Tất cả bộ môn</h2>';
 menu.querySelector('button').onclick=()=>menu.close();
 menu.onclick=e=>{if(e.target===menu)menu.close()};
 d.body.append(menu);
 const buttons=[...d.querySelectorAll('#tabs .tscroll button[data-tab]')];
 for(const b of buttons){
  const link=d.createElement('button');link.textContent=b.textContent;link.dataset.section=b.dataset.tab;
  const enter=()=>{menu.close();if(el('#fedit').getAttribute('aria-expanded')==='true')el('#fedit').click();w.scrollTo(0,0);b.click()};
  if(['out','tv','bt','ta','nu','hd','kd'].includes(b.dataset.tab)){
   const main=link.cloneNode(true);main.onclick=enter;
   if(!['out','tv','ta'].includes(b.dataset.tab))main.classList.add('desktop');
   nav.append(main);
  }
  link.onclick=enter;menu.append(link);
 }
 // Preserve the same visual and keyboard order as the landing page.
 for(const key of ['out','tv','bt','ta','nu','hd','kd']){
  const item=nav.querySelector('[data-section="'+key+'"]');
  if(item)nav.append(item);
 }
 const more=d.createElement('button');more.className='mobileMore';more.textContent='Tất cả';more.onclick=()=>menu.showModal();nav.append(more);
 brand.after(nav);
 const icons={"moon":"<path d=\"M20.5 15A9 9 0 0 1 9 3.5 9 9 0 1 0 20.5 15Z\"/>","person":"<circle cx=\"12\" cy=\"7\" r=\"4.6\"/><path d=\"M3 22Q3 13 12 13T21 22Z\"/>","home":"<path fill=\"currentColor\" d=\"M3 10 12 2 21 10V22H15V14H9V22H3Z\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"6\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/>","yin":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a5 5 0 0 1 0 10 5 5 0 0 0 0 10\"/><circle cx=\"12\" cy=\"7\" r=\"1\"/><circle cx=\"12\" cy=\"17\" r=\"1\"/>","cards":"<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"1\"/><path d=\"M6 5 1 7l4 13m13-15 5 2-4 13M12 7l1 4 3 1-3 1-1 4-1-4-3-1 3-1Z\"/>","more":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M17 7l-3 7-7 3 3-7Z\"/>"};
 for(const button of nav.children){
  const key=({out:'sun',tv:'yin',bt:'yin',ta:'cards'})[button.dataset.section]||(button===more?'more':'home');
  button.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[key]+'</svg>');
 }
 d.querySelectorAll('.look button').forEach(b=>b.setAttribute('aria-label',b.textContent.trim()));
 const intro=d.createElement('p');
 intro.className='section-intro';
 el('.mrow').after(intro);
 const pages={
  tv:['Lá số Tử Vi','Thiết lập lá số'],
  bt:['Lá số Bát Tự','Tứ trụ và đại vận'],
  nu:['Thần số học','Chỉ số cá nhân'],
  hd:['Human Design','Thiết kế con người','Thiết kế con người'],
  ta:['Trải bài Tarot','Tarot','Lắng lại một chút, nghĩ về điều bạn muốn hỏi.'],
  kd:['Kinh Dịch','Gieo quẻ','Tĩnh tâm trước khi gieo quẻ.']
 };
 for(const [id,[,title]] of Object.entries(pages)){
  const sub=el('#'+id+'>.ahead h2');
  if(sub)sub.textContent=title;
 }
 const born=d.createElement('p');born.className='birth-line';
 const summary=el('#fsum');summary.after(born);
 function birthLine(){
  const text=summary.textContent;
  const short=text.replace(/^Sinh ngày (\d+) tháng (\d+) năm (\d+), /,(_,day,month,year)=>day.padStart(2,'0')+'/'+month.padStart(2,'0')+'/'+year+'  ·  ');
  const value=short.replace(/(\d\d:\d\d)\s*/,!w.matchMedia('(max-width:930px)').matches?'$1  ·  ':'$1\n');
  if(born.textContent!==value)born.textContent=value;
 }
 new MutationObserver(birthLine).observe(summary,{childList:true,subtree:true,characterData:true});
 w.addEventListener('resize',birthLine);birthLine();
 const natal=el('#out');
 function frameWheel(){
  const wheel=el('#out #wheel');
  if(!wheel||wheel.closest('.crystal'))return;
  const ring=d.createElement('div');ring.className='crystal';
  wheel.before(ring);ring.append(wheel);
 }
 new MutationObserver(frameWheel).observe(natal,{childList:true,subtree:true});frameWheel();
 // Test 2 reading controls. Keep the original chart and chart handlers in place.
 const tv=el('#tvout'), form=el('#tvf');
 const make=(tag,cls,label)=>{
  const e=d.createElement(tag);e.className=cls;
  if(tag==='button')e.type='button';
  if(label)e.textContent=label;return e;
 };
 const options=make('button','tvOptions','Tuỳ chỉnh');
 options.setAttribute('aria-expanded','false');
 options.onclick=()=>options.setAttribute('aria-expanded',String(form.classList.toggle('expanded')));
 form.querySelector('.swf').before(options);
 const focusBtn=make('button','tvFocus','Toàn màn hình');
 const tools=make('div','tvTools');
 tv.before(make('p','touchGuide','Chọn một cung để xem các đường liên kết.'),tools);tools.append(focusBtn);
 function focusChart(on){
  r.classList.toggle('tvReading',on);
  focusBtn.textContent=on?'Thu nhỏ':'Toàn màn hình';
  focusBtn.setAttribute('aria-pressed',String(on));
  if(r.dataset.tool==='tv') tools.scrollIntoView({block:'start',behavior:'instant'});
 }
 focusBtn.onclick=()=>focusChart(!r.classList.contains('tvReading'));
 
 const genderLabel=el('#btsex')?.closest('label')
 if(genderLabel?.firstChild?.nodeType===3){
  genderLabel.firstChild.textContent='Giới tính'
  genderLabel.title='Dùng để tính đại vận'
  el('#btsex').setAttribute('aria-label','Giới tính để tính đại vận')
 }
 const readNow=make('button','readNow','Đọc từng cung');
 el('.touchGuide').after(readNow);
 readNow.onclick=()=>{
  const cell=tv.querySelector('.tvc.on')||Array.from(tv.querySelectorAll('.tvc')).find(c=>c.querySelector('.tvt b')?.textContent.trim()==='Mệnh')||tv.querySelector('.tvc');
  openCell(cell)
 };
 const panel=make('dialog','tvReader');
 const readFocus=make('button','focusRead','Đọc cung');
 readFocus.onclick=readNow.onclick;tools.prepend(readFocus);
 panel.setAttribute('aria-labelledby','tvrTitle');d.body.append(panel);
 panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
 d.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!d.querySelector('dialog[open]')&&r.classList.contains('tvReading'))focusChart(false);
 });
 const related=()=>Array.from(tv.querySelectorAll('.tvc.tvtp,.tvc.tvnh,.tvc.tvhai'));
 function highlight(){
  const active=tv.querySelector('.tvc.on');
  if(!active)return;
  for(const cell of tv.querySelectorAll('.tvc')){
   cell.classList.toggle('opposite',cell.classList.contains('tvtp')&&Math.abs(+cell.dataset.tvb-Number(active.dataset.tvb))===6);
  }
  drawLinks(active)
 }
let pending=0,observed
 const resizeLinks=new w.ResizeObserver(queueLinks)
 function queueLinks(){
  if(!pending)pending=w.requestAnimationFrame(()=>{pending=0;highlight()})
 }
 function drawLinks(active){
  const center=tv.querySelector('.tvcen')
  if(!center)return
  if(observed!==center){resizeLinks.disconnect();observed=center;resizeLinks.observe(center)}
  const box=center.getBoundingClientRect()
  if(!box.width||!box.height)return
  let layer=center.querySelector('.palaceLinks')
  const ns='http://www.w3.org/2000/svg'
  if(!layer){
   layer=d.createElementNS(ns,'svg')
   layer.setAttribute('class','palaceLinks');layer.setAttribute('aria-hidden','true')
   layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;max-width:none'
   if(w.getComputedStyle(center).position==='static')center.style.position='relative'
   center.prepend(layer)
  }
  const key=[active.dataset.tvb,box.width,box.height,center.clientWidth,center.clientHeight,...related().map(e=>e.dataset.tvb)].join('/')
  if(layer.dataset.key===key)return
  layer.dataset.key=key
  layer.setAttribute('viewBox','0 0 '+box.width+' '+box.height)
  layer.setAttribute('preserveAspectRatio','none')
  const point=cell=>{
   const b=cell.getBoundingClientRect(),x=(b.left+b.right-box.left-box.right)/box.width,y=(b.top+b.bottom-box.top-box.bottom)/box.height
   const clamp=v=>Math.min(1,Math.max(-1,v))
   return [box.width/2+clamp(x)*(box.width/2-4),box.height/2+clamp(y)*(box.height/2-4)]
  }
  const start=point(active),frag=d.createDocumentFragment()
  function shape(tag,attrs){
   const node=d.createElementNS(ns,tag)
   for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v)
   frag.append(node)
  }
  function join(a,b,color,dash='none'){
   shape('line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:color,'stroke-width':1.6,'stroke-dasharray':dash,opacity:.46})
  }
  function dot([cx,cy],fill){shape('circle',{cx,cy,r:3.5,fill,stroke:'currentColor','stroke-width':.6})}
  let first
  for(const cell of related()){
   const end=point(cell),cl=cell.classList
   const [color,dash]=cl.contains('opposite')?['#9080df','7 4']:cl.contains('tvnh')?['#2e9e6b','3 3']:cl.contains('tvhai')?['#e0782a','2 4']:['#cb973f']
   join(start,end,color,dash)
   if(!dash){if(first)join(first,end,color);first=end}
   dot(end,color)
  }
  dot(start,'#cb973f')
  layer.replaceChildren(frag)
 }
 new w.MutationObserver(queueLinks).observe(tv,{childList:true,subtree:true});queueLinks()
 function openCell(cell){
  if(!cell)return
  if(!cell.classList.contains('on'))cell.click()
  readCell(cell)
 }
 function readCell(cell){
  if(!cell.isConnected||!cell.classList.contains('on'))return;
  highlight();
  const wrap=make('article','readerBody'),top=make('header','readerHead');
  const title=make('h2','','Cung '+cell.querySelector('.tvt b').textContent);title.id='tvrTitle';
  const close=make('button','readerClose','×');close.setAttribute('aria-label','Đóng');close.onclick=()=>panel.close();
  top.append(title,close);wrap.append(top);
  const detail=make('div','palaceDetail');
  for(const part of cell.children)detail.append(part.cloneNode(true));
  detail.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
  detail.querySelector('.tvt b')?.remove();
  const age=detail.querySelector('.tvdh');if(age)age.prepend('Đại hạn ');
  const step=delta=>{
   const cells=Array.from(tv.querySelectorAll('.tvc[data-tvb]')).sort((a,b)=>+a.dataset.tvb- +b.dataset.tvb);
   const target=cells[(cells.indexOf(cell)+delta+cells.length)%cells.length];
   openCell(target);
  }
  const bar=make('div','palaceNav'),prev=make('button','','Cung trước'),next=make('button','','Cung sau'),select=make('select','')
  select.setAttribute('aria-label','Chọn cung')
  for(const c of tv.querySelectorAll('.tvc[data-tvb]')){
   const opt=make('option','',c.querySelector('.tvt b').textContent)
   opt.value=c.dataset.tvb;opt.selected=c===cell;select.append(opt)
  }
  select.onchange=()=>openCell(tv.querySelector('.tvc[data-tvb="'+select.value+'"]'))
  prev.onclick=()=>step(-1);next.onclick=()=>step(1);bar.append(prev,select,next)
  let start
  wrap.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
  wrap.addEventListener('touchend',e=>{
   if(!start||e.target.closest('button,select'))return
   const end=e.changedTouches[0],dx=end.clientX-start.clientX
   if(Math.abs(dx)>58&&Math.abs(dx)>2*Math.abs(end.clientY-start.clientY))step(dx<0?1:-1)
   start=null
  },{passive:true})
  wrap.append(bar,detail,make('h3','','Liên hệ giữa các cung'));
  for(const [selector,name] of [['.tvtp:not(.opposite)','Tam hợp'],['.opposite','Xung chiếu'],['.tvnh','Nhị hợp'],['.tvhai','Nhị hại']]){
   const names=related().filter(e=>e.matches(selector)).map(e=>e.querySelector('.tvt b').textContent);
   if(names.length)wrap.append(make('p','relLine',name+' · '+names.join(', ')));
  }
  const moreDetail=make('button','readerMore','Xem luận giải bên dưới');
  moreDetail.onclick=()=>{panel.close();el('#tvsel')?.scrollIntoView({block:'start'})};
  wrap.append(moreDetail);panel.replaceChildren(wrap);if(!panel.open)panel.showModal();else select.focus({preventScroll:true});panel.scrollTop=0;
 }
 const subbar=el('#tsub');
 function fadeTabs(){
  subbar.classList.toggle('moreRight',subbar.scrollWidth-subbar.clientWidth-subbar.scrollLeft>3);
  subbar.classList.toggle('moreLeft',subbar.scrollLeft>3);
 }
 subbar.addEventListener('scroll',fadeTabs,{passive:true});
 new w.ResizeObserver(fadeTabs).observe(subbar);

 // Track deliberate scroll direction inside the workspace, not the parent page.
 let lastY=0;
 const revealMenu=()=>{lastY=Math.max(0,w.scrollY);r.classList.remove('readingDown')};
 w.addEventListener('scroll',()=>{
  const y=Math.max(0,w.scrollY);
  if((w.innerWidth<=930&&r.classList.contains('sky-page'))||!r.classList.contains('glass-shell')||y<36||r.classList.contains('tvReading'))return revealMenu();
  if(d.querySelector('dialog[open]'))return;
  const delta=y-lastY;
  if(delta>=10||delta<=-9){
   r.classList.toggle('readingDown',delta>0);
   lastY=y;
  }
 },{passive:true});
 w.addEventListener('resize',revealMenu);
 w.addEventListener('hashchange',revealMenu);
 el('.mtop').addEventListener('focusin',revealMenu);
 d.addEventListener('keydown',e=>{if(e.key==='Escape'||e.key==='Tab')revealMenu()});




 // Bát Tự: build a compact alternate view from the engine's rendered cells.
 const btResult=el('#btout'),btSection=el('#bt');
 const btHeading=make('div','jadeHeading'),btTabs=make('div','jadeTabs');
 btTabs.setAttribute('role','group');btTabs.setAttribute('aria-label','Hiển thị tứ trụ');
 const overview=make('div','jadePillars');
 const summaryButton=make('button','','Tổng quan'),detailButton=make('button','','Chi tiết');
 btTabs.append(summaryButton,detailButton);
 const btTitle=make('h2','','Tứ trụ');btHeading.append(btTitle,btTabs);
 btResult.before(btHeading,overview);
 const glyphs=new Map('Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ').map((name,i)=>[name,'甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥'[i]]));
 glyphs.set('Tị','巳');glyphs.set('Kỉ','己');
 function setBtView(detail){
  btSection.classList.toggle('jadeDetail',detail);
  summaryButton.setAttribute('aria-pressed',String(!detail));
  detailButton.setAttribute('aria-pressed',String(detail));
 }
 summaryButton.onclick=()=>setBtView(false);detailButton.onclick=()=>setBtView(true);setBtView(false);
 function refreshPillars(){
  const table=btResult.querySelector('.btt');
  btHeading.hidden=overview.hidden=!table;
  if(!table)return;
  const rows=table.tBodies[0].rows;
  const wrap=table.closest('.btw');wrap.tabIndex=0;wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Tứ trụ chi tiết, cuộn ngang để xem đủ bốn trụ');
  const cards=[];
  for(let col=1;col<=4;col++){
   const day=rows[0].cells[col].classList.contains('dm');
   const card=make('article','jadeTile'+(day?' master':''));
   const label=table.tHead.rows[0].cells[col].firstChild.textContent.trim();
   card.append(make('h3','',label.replace(/^Trụ /,'')));
   if(day)card.append(make('span','jadeBadge','Nhật chủ'));
   for(const row of [rows[1],rows[2]]){
    const source=row.cells[col].querySelector('.big'),name=source.textContent.trim();
    const block=make('div','jadeStem');
    const sign=make('span','jadeGlyph '+[...source.classList].find(c=>/^hc\d$/.test(c)),glyphs.get(name)||name);
    sign.lang='zh-Hant';block.append(sign,make('span','',name));card.append(block);
   }
   cards.push(card);
  }
  overview.replaceChildren(...cards);
 }
 new w.MutationObserver(refreshPillars).observe(btResult,{childList:true});refreshPillars();



 const fan=el('#tafan'),spreads=el('#tasp'),question=el('#taq');
 question.placeholder='Câu hỏi của bạn (không bắt buộc)';
 question.dataset.ph0=question.placeholder;
 question.dataset.l0=el('label[for=taq]').textContent;
 question.rows=1;
 function layoutFan(){
  const back=fan.querySelector('[data-tabo]');
  if(!back)return;
  const cards=[];
  for(let i=-12;i<=12;i++){
   const card=make('i','pearlBack'),x=i/12;
   card.style.setProperty('--offset',x);
   card.style.setProperty('--arc',x*x);
   card.style.zIndex=13-Math.abs(i);
   cards.push(card);
  }
  back.replaceChildren(...cards);
 }
 new w.MutationObserver(layoutFan).observe(fan,{childList:true});layoutFan();
 const hint=make('div','spreadHint');
 hint.setAttribute('aria-live','polite');spreads.after(hint);
 function describeSpread(){
  const selected=spreads.querySelector('[aria-pressed=true]');
  if(!selected)return;
  for(const b of spreads.children)b.title=b.querySelector('small').textContent;
  hint.textContent=selected.querySelector('.tan').textContent+' · '+selected.title;
 }
 new w.MutationObserver(describeSpread).observe(spreads,{childList:true});describeSpread();

 new w.ResizeObserver(()=>{
  const btn=spreads.querySelector('[aria-pressed=true]');
  if(btn && spreads.clientWidth)spreads.scrollLeft=btn.offsetLeft+(btn.offsetWidth-spreads.clientWidth)/2;
 }).observe(spreads);








 const artwork=make('div','serviceArt'),numberArt=make('span','');
 artwork.setAttribute('aria-hidden','true');artwork.append(numberArt);el('.mast').append(artwork);
 el('#kdq').rows=1;el('#kdq').placeholder='Câu hỏi của bạn (không bắt buộc)';
 const numerology=el('#nuout');
 function numberCards(){
  const group=numerology.querySelector('.nug');
  if(!group||group.hasAttribute('data-selected'))return;
  const cards=[...group.children];
  const number=cards[0]?.querySelector('b')?.textContent;
  if(!number)return;
  numberArt.className='jewel'+(number.length>1?' pair':'');
  numberArt.textContent=number;numberArt.dataset.value=number;
  const choices=make('div','numChoices');
  choices.setAttribute('role','group');choices.setAttribute('aria-label','Chỉ số cốt lõi');
  function select(index){
   group.dataset.selected=index;
   cards.forEach((card,i)=>{
    card.classList.toggle('numOpen',i===index);
    choices.children[i].setAttribute('aria-pressed',String(i===index));
   });
  }
  cards.forEach((card,i)=>{
   const button=make('button','',card.querySelector('small').textContent.split(' · ')[0]);
   button.append(make('b','',card.querySelector('b').textContent));
   button.onclick=()=>select(i);choices.append(button);
  });
  group.before(make('h3','numTitle','Chỉ số cốt lõi'),choices);select(0);
 }
 new w.MutationObserver(numberCards).observe(numerology,{childList:true});numberCards();
 refine(w,d,el,make,menu);const mobileBar=w.matchMedia('(max-width:930px)');
 const sync=()=>{
  const active=buttons.find(b=>b.getAttribute('aria-pressed')==='true')||buttons[0];
  const astro=active.dataset.tab==='out';
  r.classList.toggle('glass-shell',astro||['tv','bt','ta','kd','nu','hd'].includes(active.dataset.tab));
  if(['tv','bt','nu','hd'].includes(active.dataset.tab))birthLine();
  r.classList.toggle('sky-page',astro);if(astro)birthLine();
  const key=active.dataset.tab,page=pages[key];
  if(r.dataset.tool!==key){lastY=0;r.classList.remove('readingDown')}more.lastChild.textContent='Tất cả';more.setAttribute('aria-label','Tất cả bộ môn');r.dataset.tool=key;if(key!=='tv')r.classList.remove('tvReading');
  head.textContent=page?.[0]||'Bản đồ sao';
  intro.textContent=page?.[2]||'';
  r.classList.toggle('phone-tools',mobileBar.matches&&!r.classList.contains('glass-shell'));
  const current=mobileBar.matches&&['bt','nu','hd','kd'].includes(key)?more:nav.querySelector('[data-section="'+key+'"]')||more;
  nav.querySelectorAll('button').forEach(b=>b.classList.toggle('chosen',b===current));
  menu.querySelectorAll('button[data-section]').forEach(b=>b.classList.toggle('chosen',b.dataset.section===key));
  if(w.location.hash)onSection(w.location.hash);
 };
 mobileBar.addEventListener('change',sync);
 new MutationObserver(sync).observe(el('#tabs'),{subtree:true,attributes:true,attributeFilter:['aria-pressed','hidden']});sync();
 let dark=document.body.classList.contains('night');try{dark=(window.qtVisit.getItem('test2-dark')??(dark?'yes':'no'))==='yes'}catch{}
 r.dataset.look=dark?'toi':'sang';w.BDS_LOOK.now();
 new MutationObserver(()=>{try{window.qtVisit.setItem('test2-dark',r.dataset.look==='toi'?'yes':'no')}catch{}}).observe(r,{attributes:true,attributeFilter:['data-look']});

 if(location.hash)r.classList.remove('preparing-natal','preparing-home');
 queueMicrotask(()=>ready([...d.querySelectorAll('[data-tool-css]')].some(l=>!l.sheet)?new Error('CSS'):null));
}
