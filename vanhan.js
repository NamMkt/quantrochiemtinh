// Biểu đồ vận hạn cho Tử Vi, Chiêm tinh, Thần số học. Điểm là cách ước lượng của trang, đổi số ở các bảng dưới đây.
(function(root){
const mod=(x,n)=>((x%n)+n)%n,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// kéo dãn về 14..86 để thấy nhịp lên xuống của riêng lá số đó
function stretch(pts){const a=Math.min(...pts.map(p=>p.raw)),b=Math.max(...pts.map(p=>p.raw)),s=Math.max(b-a,1e-6);pts.forEach(p=>p.v=14+(p.raw-a)/s*72);return pts;}
// ===== Tử Vi =====
const TV_SANG={M:3,V:2.5,'Đ':2,B:.5,H:-1.5};
const TV_SAO={'Tả Phù':1,'Hữu Bật':1,'Văn Xương':1,'Văn Khúc':1,'Thiên Khôi':1,'Thiên Việt':1,'Lộc Tồn':1.5,'Hóa Lộc':2,'Hóa Quyền':1.3,'Hóa Khoa':1.2,'Hóa Kỵ':-2.2,'Thiên Mã':.5,'Kình Dương':-1.2,'Đà La':-1.2,'Hỏa Tinh':-1.2,'Linh Tinh':-1.2,'Địa Không':-1.5,'Địa Kiếp':-1.5,'Đại Hao':-.5,'Tiểu Hao':-.4,'Tang Môn':-.6,'Bạch Hổ':-.6,'Thiên Khốc':-.4,'Thiên Hư':-.4,'Thiên Hình':-.5,'Phúc Đức':.4,'Thiên Đức':.4,'Long Đức':.4,'Nguyệt Đức':.4,'Hồng Loan':.4,'Thiên Hỷ':.4};
const TV_SAT=['Kình Dương','Đà La','Hỏa Tinh','Linh Tinh','Địa Không','Địa Kiếp'];
const TV_VAN=.4,TV_NAM=.6;// đại hạn 40%, năm 60%
// điểm một cung hạn: chính cung 1, xung chiếu 0,6, tam hợp 0,4 mỗi cung; sao lưu cộng thêm
function tvCung(r,b,lists,pre,k,out){
  let t=0;[[b,1],[b+6,.6],[b+4,.4],[b+8,.4]].forEach(([x,w],i)=>{const c=r.cells[mod(x,12)],cut=i===0&&(c.tuan||c.triet)?.6:1;
    const add=(n,v)=>{const q=v*w*k;t+=q;const key=n+'|'+c.cung;out[key]=(out[key]||0)+q;};
    c.stars.forEach(s=>{let v=s.k==='chinh'?TV_SANG[s.ds]:TV_SAO[s.n];if(v==null)return;if(s.ds==='Đ'&&TV_SAT.includes(s.n))v*=.25;add(s.n+(s.k==='chinh'&&s.ds?(s.ds==='H'?' hãm':'MVĐ'.includes(s.ds)?' sáng':''):''),v*cut);});
    (lists[mod(x,12)]||[]).forEach(s=>{const n=s.n.replace(/^Lưu /,''),v=TV_SAO[n];if(v!=null)add(pre+n,v);});});
  return t;
}
function tuVi(r,TV){
  const all=TV.daiVan(r),pts=[],y0=all[0].nam,vc=all.map(v=>{const o={};return {t:tvCung(r,v.b,v.lists,'đại vận ',TV_VAN,o),o};});
  for(let y=y0;y<y0+80;y++){const k=all.findIndex(v=>y>=v.nam&&y<v.nam+10);if(k<0)continue;const lu=TV.saoLuu(r,y),tt=mod(y-4,12),o=Object.assign({},vc[k].o);
    const a=tvCung(r,lu.th==null?tt:lu.th,lu.lists,'Lưu ',TV_NAM*.5,o),b=tvCung(r,tt,lu.lists,'Lưu ',TV_NAM*.5,o);
    pts.push({y,raw:vc[k].t+a+b,k,ten:lu.namTen,tuoi:lu.tuoi,th:lu.th,tt,why:Object.entries(o).map(([q,v])=>{const [n,c]=q.split('|');return {t:`${n} ở ${c}`,v};})});}
  return {pts:stretch(pts),bands:all.slice(0,8).map(v=>({a:v.nam-.5,b:v.nam+9.5,n:r.cells[v.b].cung,s:`${v.tu}–${v.den}`})),all};
}
// ===== Chiêm tinh =====
const CT_GOC=[['conj',0,'hợp'],['sext',60,'lục hợp'],['sq',90,'vuông'],['tri',120,'tam hợp'],['opp',180,'xung']];
const CT_DIEM={Jupiter:{conj:1,sext:.6,sq:-.3,tri:1,opp:-.3},Saturn:{conj:-.8,sext:.5,sq:-1,tri:.7,opp:-1},Uranus:{conj:-.4,sext:.4,sq:-.7,tri:.6,opp:-.7},Neptune:{conj:-.5,sext:.35,sq:-.7,tri:.5,opp:-.7},Pluto:{conj:-.6,sext:.35,sq:-.8,tri:.5,opp:-.8}};
const CT_GOCDIEM={Sun:1,Moon:1,ASC:.9,MC:.9,Venus:.6,Mars:.6,Mercury:.5,Jupiter:.4,Saturn:.4};
const CT_ORB=3,CT_TEN={Sun:'Mặt Trời',Moon:'Mặt Trăng',Mercury:'Sao Thủy',Venus:'Sao Kim',Mars:'Sao Hỏa',Jupiter:'Sao Mộc',Saturn:'Sao Thổ',Uranus:'Thiên Vương',Neptune:'Hải Vương',Pluto:'Diêm Vương',ASC:'ASC',MC:'MC'};
const CT_PHA=[['Đặt nền','Giai đoạn bắt đầu lại và dựng khung cho chặng mới.'],['Xây dựng','Giai đoạn làm nhiều, vướng nhiều và học cách đứng vững.'],['Chín muồi','Giai đoạn việc đã gieo hiện rõ kết quả, cũng là lúc nhìn lại các mối quan hệ.'],['Đúc kết','Giai đoạn gói lại, bỏ bớt và chuẩn bị cho chặng sau.']];
function chiemTinh(pts0,ms0,lonAt){
  const nat=pts0.filter(p=>CT_GOCDIEM[p.id]!=null),d0=new Date(ms0),y0=d0.getUTCFullYear()+1,N=82,ids=Object.keys(CT_DIEM);
  const pts=[],ret=[];
  // vòng Sao Thổ, Sao Mộc: góc đã đi được kể từ lúc sinh, lấy lần đầu chạm mốc
  const wrap=x=>mod(x+180,360)-180,run={};
  ['Jupiter','Saturn'].forEach(id=>{const q=id==='Saturn'?90:360;let pv=lonAt(ms0,id),cum=0,nx=1;run[id]=[];for(let i=1;i<(N+1)*12;i++){const l=lonAt(ms0+i*30.4375*864e5,id),st=wrap(l-pv);const c1=cum+st;while(c1>=nx*q){const f=st?(nx*q-cum)/st:0;run[id].push(d0.getUTCFullYear()+(d0.getUTCMonth()+d0.getUTCDate()/31)/12+(i-1+f)/12);nx++;}cum=c1;pv=l;}});
  for(let i=0;i<N;i++){const y=y0+i,o={};let raw=0;
    for(let m=0;m<12;m++){const t=Date.UTC(y,m,15);ids.forEach(id=>{const l=lonAt(t,id);if(isNaN(l))return;nat.forEach(p=>{const s=Math.abs(wrap(l-p.lon));for(const [k,a,ten] of CT_GOC){const d=Math.abs(s-a);if(d>CT_ORB)continue;const v=CT_DIEM[id][k]*CT_GOCDIEM[p.id]*(1-d/(CT_ORB+1))/12;raw+=v;const key=id+k+p.id,x=o[key]||(o[key]={v:0,m:[],t:`${CT_TEN[id]} ${ten} ${CT_TEN[p.id]} gốc`});x.v+=v;x.m.push(m+1);break;}});});}
    const mt=a=>{const g=[];a.forEach(x=>{const z=g[g.length-1];if(z&&z[1]===x-1)z[1]=x;else g.push([x,x]);});return 'tháng '+g.map(z=>z[0]===z[1]?z[0]:z[0]+'\u2060–\u2060'+z[1]).join(', ');};
    pts.push({y,raw,tuoi:y-d0.getUTCFullYear(),why:Object.values(o).map(x=>({t:x.t,s:mt(x.m),v:x.v}))});}
  const e=[d0.getUTCFullYear()+.5,...run.Saturn],bands=[];e.forEach((a,i)=>{const s=Math.max(a-.5,y0-.5),b=Math.min((e[i+1]||1e9)-.5,y0+N-.5);if(b>s)bands.push({a:s,b,n:CT_PHA[i%4][0],s:`${Math.max(0,Math.round(a-e[0]))}–${Math.round(Math.min(e[i+1]||1e9,y0+N)-e[0])}`,d:CT_PHA[i%4][1]});});
  const marks=[...run.Jupiter.map(x=>({y:Math.floor(x),g:'♃'})),...run.Saturn.filter((_,i)=>i%4===3).map(x=>({y:Math.floor(x),g:'♄'}))];
  return {pts:stretch(pts),bands,marks};
}
// ===== Thần số học =====
const SO_NHIP={1:20,2:28,3:42,4:38,5:52,6:62,7:55,8:88,9:66};
const r1=n=>{while(n>9)n=String(n).split('').reduce((a,c)=>a+ +c,0);return n;};
// ps: bốn đỉnh cao [{n,c,y0,y1,a,b}], L: số chủ đạo
function thanSo(D,M,Y,L,ps,ten){
  const pts=[];for(let y=Y;y<=Y+85;y++){const n=r1(r1(D)+r1(M)+r1(y)),k=ps.findIndex(p=>y>=p.y0&&(p.y1==null||y<p.y1)),p=ps[k],why=[{t:`Năm cá nhân ${n}: ${ten[n]}`,v:SO_NHIP[n]-50}];let v=.8*SO_NHIP[n]+.2*SO_NHIP[r1(p.n)];
    why.push({t:`Đang ở đỉnh cao ${k+1}, số ${p.n}`,v:(SO_NHIP[r1(p.n)]-50)*.2});
    if(n===r1(p.n)){v+=8;why.push({t:`Năm cá nhân trùng số đỉnh cao ${p.n}, chủ đề giai đoạn này rõ hơn`,v:8});}
    if(n===r1(L)){v+=6;why.push({t:`Năm cá nhân trùng số chủ đạo ${L}, dễ thấy mình đi đúng hướng`,v:6});}
    if(n===p.c){v-=10;why.push({t:`Năm cá nhân chạm số thử thách ${p.c}, bài học lặp lại rõ hơn`,v:-10});}
    pts.push({y,v:clamp(v,5,95),tuoi:y-Y,n,k,why});}
  return {pts,bands:ps.map((p,i)=>({a:Math.max(p.y0-.5,Y),b:p.y1==null?Y+85:Math.min(p.y1-.5,Y+85),n:`Đỉnh\u00a0${i+1}`,s:`số ${p.n}`})).filter(b=>b.b>b.a)};
}
// ===== Vẽ =====
// Nét vẽ chung cho mọi biểu đồ vận hạn. q: đường cong đi đúng qua từng năm (nội suy đơn điệu nên không vọt quá giá trị thật).
// q: {id, xy:[[x,y]...], nay: vị trí năm nay (-1 nếu không có), ch: vị trí đang chọn, L, phai, T0, day, nhan}
function net(q){
  const p=q.xy,n=p.length,f=x=>x.toFixed(1),d=[],m=[];
  for(let i=0;i<n-1;i++)d.push((p[i+1][1]-p[i][1])/(p[i+1][0]-p[i][0]));
  for(let i=0;i<n;i++)m.push(i===0?d[0]:i===n-1?d[n-2]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
  const cong=(a,b)=>{let o='';for(let i=a;i<b;i++){const h=(p[i+1][0]-p[i][0])/3;o+=`C${f(p[i][0]+h)} ${f(p[i][1]+m[i]*h)} ${f(p[i+1][0]-h)} ${f(p[i+1][1]-m[i+1]*h)} ${f(p[i+1][0])} ${f(p[i+1][1])}`;}return o;};
  const M=i=>`M${f(p[i][0])} ${f(p[i][1])}`,k=q.nay<0?(q.qua?n-1:0):q.nay,A=(a,b)=>b>a?`${M(a)}${cong(a,b)}V${f(q.day)}H${f(p[a][0])}Z`:'',I=q.id,c=p[q.ch];
  let o=`<defs><linearGradient id="${I}g" gradientUnits="userSpaceOnUse" x1="${q.L}" x2="${q.phai}" y1="0" y2="0"><stop class="vg1"/><stop offset=".5" class="vg2"/><stop offset="1" class="vg3"/></linearGradient><linearGradient id="${I}f" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${q.T0}" y2="${q.day}"><stop stop-color="#fff" stop-opacity=".46"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${I}m" maskUnits="userSpaceOnUse" x="0" y="0" width="${q.phai+20}" height="${q.day}"><rect x="0" y="0" width="${q.phai+20}" height="${q.day}" fill="url(#${I}f)"/></mask></defs>`;
  o+=`<g class="chv" pointer-events="none"><g mask="url(#${I}m)" fill="url(#${I}g)"><path class="cha1" d="${A(0,k)}"/><path class="cha2" d="${A(k,n-1)}"/></g>`;
  if(k>0)o+=`<path class="chl" stroke="url(#${I}g)" d="${M(0)}${cong(0,k)}"/>`;
  if(k<n-1)o+=`<path class="chl sau" stroke="url(#${I}g)" d="${M(k)}${cong(k,n-1)}"/>`;
  o+='</g><g pointer-events="none">';
  if(q.nay>=0&&q.nay!==q.ch)o+=`<circle class="chnay" cx="${f(p[q.nay][0])}" cy="${f(p[q.nay][1])}" r="4"/>`;
  if(c){const w=Math.max(44,[...q.nhan].length*7.4+20),x=clamp(c[0],q.L+w/2,q.phai-w/2),y=c[1]-41;
    o+=`<line class="chd1" x1="${f(c[0])}" x2="${f(c[0])}" y1="${f(c[1])}" y2="${f(q.day)}"/><circle cx="${f(c[0])}" cy="${f(c[1])}" r="11" class="chr"/><circle class="chd cur" cx="${f(c[0])}" cy="${f(c[1])}" r="5.5"/><rect class="chp" x="${f(x-w/2)}" y="${f(y)}" width="${f(w)}" height="24" rx="12"/><path class="chp" d="M${f(c[0]-4.5)} ${f(y+23.5)}h9l-4.500 5.500z"/><text class="chpt" x="${f(x)}" y="${f(y+16.3)}" text-anchor="middle">${esc(q.nhan)}</text>`;}
  return o+'</g>';
}
// vạch chia giữa hai chặng và tên chặng
// o: {ten, mo, pts, bands, marks, nay, sel, tren, duoi, chu:[thấp,vừa,cao], len, xuong, info(p), ghi, tuoi}
// tranh(o, bề ngang thật, id): một bộ vẽ cho cả bốn biểu đồ, 1 đơn vị = 1 điểm ảnh nên cỡ chữ ở đâu cũng như nhau
function tranh(o,W,id){
  W=Math.max(250,Math.round(W));const nar=W<540,P=o.pts,a0=P[0].y,a1=P[P.length-1].y,L=nar?40:56,R=nar?8:16,B=42,pw=W-L-R,bw=o.bands.map(b=>(b.b-b.a)/(a1-a0)*pw),wr=nar||bw.slice(1,-1).some(w=>w<62);
  const T0=(wr?58:50)+34,H=nar?300:330,ph=H-T0-B,X=y=>L+clamp((y-a0)/(a1-a0),0,1)*pw,Y=v=>T0+(100-v)/100*ph,f=x=>x.toFixed(1),cp=P.find(p=>p.y===o.sel)||null,i=P.indexOf(cp),on=o.on!==undefined?o.bands[o.on]:o.bands.find(b=>o.sel>=b.a&&o.sel<b.b)||o.bands[o.bands.length-1];
  let s='';o.bands.forEach((b,j)=>{const xa=X(b.a),xb=X(b.b),c=(xa+xb)/2,w=xb-xa;if(w<=2)return;s+=`<g class="chb${b===on?' cur':''}"${b.nut||''}><rect x="${f(xa+1)}" y="6" width="${f(w-2)}" height="${f(T0+ph-6)}" rx="${Math.min(10,w/3).toFixed(1)}"/>${j?`<path class="chk" d="M${f(xa)} 14V${f(T0+ph)}"/>`:''}`;
    if(w>=(nar?20:34)){const ws=wr?b.n.split(' '):[b.n];s+=ws.map((t,q)=>`<text x="${f(c)}" y="${wr?(ws.length>1?22:28)+q*12:28}" text-anchor="middle" class="chn${w<30||nar&&Math.max(...ws.map(x=>[...x].length))*6>w?' vhs':''}">${esc(t)}</text>`).join('');if(w>=31)s+=`<text x="${f(c)}" y="${wr?50:45}" text-anchor="middle" class="cha">${esc(b.s)}</text>`;}s+='</g>';});
  const st=nar?20:10;for(const p of P){const q=o.tuoi?p.tuoi:p.y;if(q%st===0&&X(p.y)<W-R-10)s+=`<text x="${f(X(p.y))}" y="${H-8}" text-anchor="middle" class="cht">${q}</text>`;}
  s+=`<line x1="${L}" x2="${W-R}" y1="${f(Y(50))}" y2="${f(Y(50))}" class="chmid"/><text x="${L-8}" y="${f(Y(92))}" text-anchor="end" class="cht">${esc(o.tren)}</text><text x="${L-8}" y="${f(Y(4))}" text-anchor="end" class="cht">${esc(o.duoi)}</text>`;
  {const w=Math.min(ph*.7,124);s+=`<use href="#mmlogo" class="mml" x="${f(L+pw/2-w/2)}" y="${f(T0+ph/2-w*.2734)}" width="${f(w)}" height="${f(w*.5467)}"/>`;}
  s+=net({id,xy:P.map(p=>[X(p.y),Y(p.v)]),nay:P.findIndex(p=>p.y===o.nay),qua:o.nay>a1,ch:i,L,phai:W-R,T0,day:T0+ph,nhan:o.tuoi&&cp?`${cp.tuoi} tuổi`:String(o.sel)});
  if(P.some(p=>p.y===o.nay))s+=`<text x="${f(X(o.nay))}" y="${T0+ph+15}" text-anchor="middle" class="chnt">Nay</text>`;
  {const g={};(o.marks||[]).forEach(m=>g[m.y]=(g[m.y]||'')+m.g+'\uFE0E');for(const y in g)if(+y>=a0&&+y<=a1)s+=`<line x1="${f(X(+y))}" x2="${f(X(+y))}" y1="${T0+ph-17}" y2="${T0+ph-22}" class="chnow"/><text x="${f(clamp(X(+y),L+8,W-R-8))}" y="${T0+ph-5}" text-anchor="middle" class="vhg">${g[y]}</text>`;}
  s+=P.some(p=>p.t)?P.map(p=>`<circle cx="${f(X(p.y))}" cy="${f(Y(p.v))}" r="4" fill="transparent"><title>${esc(p.t)}</title></circle>`).join(''):`<rect class="vhh" x="${L}" y="0" width="${pw}" height="${H}" fill="transparent"/>`;
  return {g:{L,pw,W,a0,a1},on,cp,i,svg:`<svg${nar?' class="hep"':''} viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.nhan)}">${s}</svg>`};
}
// gan(el,o): vẽ thẳng vào khung .btch và vẽ lại khi khung đổi bề ngang
function gan(el,o){
  if(!el)return;const ve=()=>{const w=el.clientWidth;if(el._w===w&&w)return;el._w=w;const n=w||document.documentElement.clientWidth-60;el.innerHTML=tranh(o,n-(n<560?8:20),'btc').svg;};ve();
  try{new ResizeObserver(()=>{if(el.clientWidth)ve();}).observe(el);}catch(err){}
}
function draw(h,o){
  if(o){o.sel=o.pts.some(p=>p.y===o.sel)?o.sel:o.pts.some(p=>p.y===o.nay)?o.nay:o.pts[0].y;h._vh=o;}else o=h._vh;if(!o)return;
  const cw=h.clientWidth||document.documentElement.clientWidth-60,P=o.pts;h._w=h.clientWidth;
  {const c=P.find(p=>p.y===o.sel),l=c.v>=62?2:c.v>=38?1:0;o.nhan=`${o.ten}, đang chọn ${o.tuoi?c.tuoi+' tuổi':'năm '+c.y}, mức ${o.chu[l]}`;}
  const {svg,g:kh,on,cp,i}=tranh(o,cw-(cw<562?10:22),h.id||'vh');
  const up=cp.why.filter(w=>w.v>.05).sort((x,y)=>y.v-x.v).slice(0,4),dn=cp.why.filter(w=>w.v<-.05).sort((x,y)=>x.v-y.v).slice(0,4),li=w=>`<li>${esc(w.t)}${w.s?` <small>${esc(w.s)}</small>`:''}</li>`,lv=cp.v>=62?2:cp.v>=38?1:0;
  h.innerHTML=`<div class="vh rdp"><h3>${o.ten}</h3><p class="note">${o.mo}</p><div class="btch${h._m?'':' moi'}">${svg}</div>
<div class="vhd" aria-live="polite"><div class="vhy"><button type="button" class="yrb" data-vh="-1" aria-label="Năm trước"${i<=0?' disabled':''}>−</button><p><b>${o.tuoi?`${cp.tuoi} tuổi`:cp.y}</b></p><button type="button" class="yrb" data-vh="1" aria-label="Năm sau"${i>=P.length-1?' disabled':''}>+</button><span class="vhl l${lv}">${o.chu[lv]}</span>${o.sel!==o.nay&&P.some(p=>p.y===o.nay)?'<button type="button" class="link" data-vh="0">Về năm nay</button>':''}</div>
<p class="vhi">${o.info(cp,on)}</p>${up.length||dn.length?`<div class="vhw">${up.length?`<div class="u"><h4>${o.len}</h4><ul>${up.map(li).join('')}</ul></div>`:''}${dn.length?`<div class="d"><h4>${o.xuong}</h4><ul>${dn.map(li).join('')}</ul></div>`:''}</div>`:`<p class="note">${o.trong||''}</p>`}</div><p class="note vhnote fine">${o.ghi}</p></div>`;
  if(h.clientWidth)h._m=true;h._g=kh;
  if(!h._b){h._b=true;h.addEventListener('click',e=>{h._m=true;const q=h._vh,b=e.target.closest('[data-vh]');
      if(b){const k=+b.dataset.vh;q.sel=k?q.sel+k:q.nay;draw(h);const n=h.querySelector(`[data-vh="${b.dataset.vh}"]:not([disabled])`)||h.querySelector('[data-vh]:not([disabled])');if(n)n.focus({preventScroll:true});return;}
      if(e.target.closest('svg')){const r=h.querySelector('svg').getBoundingClientRect(),g=h._g,x=(e.clientX-r.left)/r.width*g.W;q.sel=clamp(Math.round(g.a0+(x-g.L)/g.pw*(g.a1-g.a0)),g.a0,g.a1);draw(h);}});
    try{new ResizeObserver(()=>{if(h.clientWidth&&h._vh&&h.clientWidth!==h._w)draw(h);}).observe(h);}catch(err){}}
}
root.VanHan={tuVi,chiemTinh,thanSo,draw,gan};
})(typeof window!=='undefined'?window:globalThis);
