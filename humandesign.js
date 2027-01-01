// Human Design: phần tính (kinh độ -> cổng, hào, kênh, trung tâm, loại hình, quyền quyết định...).
// Biểu đồ và mọi lời giải do trang tự viết. Trang không liên kết với tổ chức nào của hệ này.
(function(root){
'use strict';
const mod=x=>((x%360)+360)%360,wrap=x=>mod(x+180)-180;
// 64 cổng chia đều vòng hoàng đạo, mỗi cổng 5,625 độ, mỗi hào 0,9375 độ, cổng 41 bắt đầu ở 2 độ Bảo Bình
const WHEEL=[41,19,13,49,30,55,37,63,22,36,25,17,21,51,42,3,27,24,2,23,8,20,16,35,45,12,15,52,39,53,62,56,31,33,7,4,29,59,40,64,47,6,46,18,48,57,32,50,28,44,1,43,14,34,9,5,26,11,10,58,38,54,61,60];
const START=302,GW=5.625,LW=0.9375;
const IDX=[];WHEEL.forEach((g,i)=>IDX[g]=i);
// 9 trung tâm: h Đỉnh đầu, j Trí não, t Cổ họng, g Bản thể, e Ý chí, s Trực giác, p Cảm xúc, c Sinh lực, r Gốc rễ
const CENTERS={h:[64,61,63],j:[47,24,4,17,43,11],t:[62,23,56,35,12,45,33,8,31,20,16],g:[1,13,25,46,2,15,10,7],e:[21,40,26,51],s:[48,57,44,50,32,28,18],p:[6,37,22,36,30,55,49],c:[5,14,29,59,9,3,42,27,34],r:[53,60,52,19,39,41,58,38,54]};
const CK=Object.keys(CENTERS),GC=[];CK.forEach(k=>CENTERS[k].forEach(g=>GC[g]=k));
const CHANNELS=[[1,8],[2,14],[3,60],[4,63],[5,15],[6,59],[7,31],[9,52],[10,20],[10,34],[10,57],[11,56],[12,22],[13,33],[16,48],[17,62],[18,58],[19,49],[20,34],[20,57],[21,45],[23,43],[24,61],[25,51],[26,44],[27,50],[28,38],[29,46],[30,41],[32,54],[34,57],[35,36],[37,40],[39,55],[42,53],[47,64]];
const MOTORS=['c','e','p','r'];
const PLANETS=['Sun','Earth','Node','SNode','Moon','Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto'];
function gateOf(lon){
  const x=mod(lon-START),i=Math.min(63,Math.floor(x/GW)),r=x-i*GW,l=Math.min(5,Math.floor(r/LW));
  return {lon:mod(lon),gate:WHEEL[i],line:l+1};
}
// nút Bắc thật (mật tiếp) tính từ vị trí và vận tốc của Mặt Trăng, dùng khi chưa có Swiss Ephemeris
function trueNodeAE(A,ms){
  const t=A.MakeTime(new Date(ms)),s=A.GeoMoonState(t),R=A.Rotation_EQJ_ECT(t);
  const v=(x,y,z)=>A.RotateVector(R,new A.Vector(x,y,z,t)),p=v(s.x,s.y,s.z),q=v(s.vx,s.vy,s.vz);
  const hx=p.y*q.z-p.z*q.y,hy=p.z*q.x-p.x*q.z;
  return mod(Math.atan2(hx,-hy)*180/Math.PI);
}
// E: {lon(ms,id)} cho Sun, Moon, Mercury ... Pluto và Node. node: 'true' (nút thật, mặc định) hoặc 'mean' (nút trung bình)
function engine(A,C,S,node){
  const nd=node==='mean'?'mean':'true';
  if(S&&S.ready)return {name:'swiss',node:nd,lon:(ms,id)=>S.lonAt(ms,id,{node:nd})};
  return {name:'ae',node:nd,lon:(ms,id)=>id==='Node'&&nd==='true'?trueNodeAE(A,ms):C.lonAt(A,ms,id)};
}
// lúc Mặt Trời ở trước vị trí lúc sinh đúng 88 độ
function designMs(E,ms){
  const target=mod(E.lon(ms,'Sun')-88);let t=ms-89.3*864e5;
  for(let i=0;i<30;i++){const d=wrap(target-E.lon(t,'Sun'));t+=d/0.98565*864e5;if(Math.abs(d)<1e-8)break;}
  return t;
}
function side(E,ms){
  const o={};
  for(const id of PLANETS){
    const lon=id==='Earth'?mod(o.Sun.lon+180):id==='SNode'?mod(o.Node.lon+180):E.lon(ms,id);
    if(!isFinite(lon))throw new Error('no position '+id);
    o[id]=Object.assign({id},gateOf(lon));
  }
  return o;
}
// tập cổng -> kênh, trung tâm, loại hình... (thuần logic, không phụ thuộc lịch thiên văn)
function logic(gates){
  const on=new Set(gates),ch=CHANNELS.filter(([a,b])=>on.has(a)&&on.has(b));
  const def={},adj={};CK.forEach(k=>{adj[k]=new Set();});
  ch.forEach(([a,b])=>{const x=GC[a],y=GC[b];def[x]=def[y]=true;adj[x].add(y);adj[y].add(x);});
  const parts=[],seen={};
  CK.forEach(k=>{if(!def[k]||seen[k])return;const st=[k],p=[];seen[k]=1;while(st.length){const n=st.pop();p.push(n);adj[n].forEach(m=>{if(!seen[m]){seen[m]=1;st.push(m);}});}parts.push(p);});
  const linked=(a,b)=>parts.some(p=>p.includes(a)&&p.includes(b));
  const motor=!!def.t&&MOTORS.some(m=>linked('t',m));
  const type=!ch.length?'reflector':def.c?(motor?'mg':'generator'):motor?'manifestor':'projector';
  let auth;
  if(type==='reflector')auth='lunar';
  else if(def.p)auth='emotional';
  else if(def.c)auth='sacral';
  else if(def.s)auth='splenic';
  else if(def.e)auth=type==='manifestor'?'ego':'egoproj';
  else if(def.g)auth='self';
  else auth='mental';
  return {channels:ch,def,parts,type,auth,split:parts.length};
}
function compute(E,ms){
  const dms=designMs(E,ms),P=side(E,ms),D=side(E,dms);
  const acts={};// cổng -> {p:[hành tinh],d:[...]}
  PLANETS.forEach(id=>{(acts[P[id].gate]=acts[P[id].gate]||{p:[],d:[]}).p.push(id);(acts[D[id].gate]=acts[D[id].gate]||{p:[],d:[]}).d.push(id);});
  const L=logic(Object.keys(acts).map(Number)),profile=P.Sun.line+'/'+D.Sun.line;
  const angle=profile==='4/1'?'juxta':P.Sun.line>=5?'left':'right';
  return Object.assign({ms,dms,P,D,acts,profile,cross:{angle,gates:[P.Sun.gate,P.Earth.gate,D.Sun.gate,D.Earth.gate]},engine:E.name,node:E.node},L);
}
const KEY={type:r=>r.type,auth:r=>r.auth,profile:r=>r.profile,split:r=>String(r.split),cross:r=>r.cross.angle+r.cross.gates.join('-')};
// giờ sinh lệch bao nhiêu phút thì từng kết quả đổi (quét từng phút, tối đa span phút mỗi phía)
function sensitivity(E,r,span){
  const out={};const ks=Object.keys(KEY);ks.forEach(k=>out[k]={before:null,after:null});
  for(const dir of [-1,1])for(let m=1;m<=span;m++){
    const need=ks.filter(k=>!out[k][dir<0?'before':'after']);if(!need.length)break;
    const q=compute(E,r.ms+dir*m*6e4);
    need.forEach(k=>{if(KEY[k](q)!==KEY[k](r))out[k][dir<0?'before':'after']={min:m,to:q};});
  }
  return out;
}
// không rõ giờ sinh: tính cả ngày (từ ms0 đến ms1), mỗi step phút một lá
function dayScan(E,ms0,ms1,step){
  const all=[];for(let t=ms0;t<ms1;t+=step*6e4)all.push(compute(E,t));
  const tally=f=>{const m=new Map();all.forEach(r=>{const k=f(r);if(!m.has(k))m.set(k,{k,n:0,r,runs:[]});const e=m.get(k);e.n++;const last=e.runs[e.runs.length-1];if(last&&r.ms-last[1]<=step*6e4+1)last[1]=r.ms;else e.runs.push([r.ms,r.ms]);});return [...m.values()].sort((a,b)=>b.n-a.n).map(e=>Object.assign(e,{share:e.n/all.length}));};
  const always=(get)=>{let s=null;all.forEach(r=>{const v=new Set(get(r));s=s===null?v:new Set([...s].filter(x=>v.has(x)));});return [...s];};
  const T={};Object.keys(KEY).forEach(k=>T[k]=tally(KEY[k]));
  const planets=PLANETS.map(id=>({id,p:always(r=>[r.P[id].gate])[0]||null,d:always(r=>[r.D[id].gate])[0]||null}));
  return {n:all.length,step,T,gatesP:always(r=>PLANETS.map(i=>r.P[i].gate)),gatesD:always(r=>PLANETS.map(i=>r.D[i].gate)),gates:always(r=>Object.keys(r.acts).map(Number)),channels:always(r=>r.channels.map(c=>c.join('-'))),def:always(r=>Object.keys(r.def)),open:always(r=>CK.filter(k=>!r.def[k])),planets};
}
const api={WHEEL,START,CENTERS,CK,GC,CHANNELS,MOTORS,PLANETS,gateOf,trueNodeAE,engine,designMs,logic,compute,sensitivity,dayScan};
root.HumanDesign=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
// Biểu đồ: chín vòng tròn như chín mặt trăng, cổng là các chấm trên viền, kênh là đường nối.
// Bố cục và nét vẽ của trang, dựng bằng SVG từ các biến màu của theme.
(function(root){
'use strict';
const H=root.HumanDesign;
const W=400,HT=744;
const POS={h:[200,46,31],j:[200,146,37],t:[200,266,49],g:[200,408,47],e:[302,454,34],s:[56,540,42],p:[344,540,42],c:[200,562,46],r:[200,692,43]};
// góc của từng cổng trên viền (0 = đỉnh, theo chiều kim đồng hồ)
const ANG={64:220,61:180,63:140, 47:-42,24:0,4:42,17:218,43:180,11:142,
 62:-36,23:0,56:36,35:68,12:96,45:124,33:152,8:180,31:208,20:238,16:276,
 7:-30,1:0,13:30,25:92,46:150,2:180,15:210,10:-84,
 21:-44,51:-100,26:218,40:130,
 48:-4,57:28,44:58,50:88,32:120,28:150,18:180,
 36:4,22:-28,37:-60,6:-92,49:-122,55:-152,30:180,
 5:-32,14:0,29:32,34:-66,27:-98,59:98,42:214,3:180,9:146,
 53:-34,60:0,52:34,54:-66,38:-94,58:-122,19:66,39:94,41:122};
// độ cong: [dx,dy] lệch của điểm điều khiển so với trung điểm
const BEND={'16-48':[-46,-60],'20-57':[-22,-36],'12-22':[58,-40],'35-36':[62,-60],'20-34':[-52,0],'10-34':[-26,4],'10-57':[-6,-20],'34-57':[0,-16],'26-44':[0,20],'21-45':[12,-14],'37-40':[4,2],'25-51':[0,4],
 '32-54':[-8,10],'28-38':[-20,20],'18-58':[-32,32],'19-49':[8,10],'39-55':[20,20],'30-41':[32,32],'10-20':[-20,0],'27-50':[0,8],'6-59':[0,8]};
const gp=g=>{const [x,y,r]=POS[H.GC[g]],a=ANG[g]*Math.PI/180;return [x+r*Math.sin(a),y-r*Math.cos(a)];};
const f=n=>+n.toFixed(1);
function halves(a,b){// đường cong bậc hai, tách đôi ở giữa
  const p=gp(a),q=gp(b),bd=BEND[a+'-'+b]||[0,0],c=[(p[0]+q[0])/2+bd[0],(p[1]+q[1])/2+bd[1]];
  const m=(u,v)=>[(u[0]+v[0])/2,(u[1]+v[1])/2],pc=m(p,c),cq=m(c,q),mid=m(pc,cq),P=v=>f(v[0])+' '+f(v[1]);
  return [`M${P(p)}Q${P(pc)} ${P(mid)}`,`M${P(q)}Q${P(cq)} ${P(mid)}`];
}
// r: kết quả compute, hoặc {acts, def, channels, maybe} cho trường hợp không rõ giờ sinh. T: chữ {c:{h:'...'}, aria, gate, center}
function chart(r,T){
  const acts=r.acts,def=r.def||{},on=new Set((r.channels||[]).map(c=>c.join('-'))),kind=g=>{const a=acts[g];return !a?'':a.p.length&&a.d.length?'b':a.p.length?'p':'d';};
  let base='',act='',dots='',cs='';
  H.CHANNELS.forEach(([a,b])=>{const h=halves(a,b),id=a+'-'+b;
    [[a,h[0]],[b,h[1]]].forEach(([g,d])=>{const k=kind(g);base+=`<path d="${d}" class="hdl"/>`;
      if(k){const cl=on.has(id)?' on':'';act+=k==='b'?`<path d="${d}" class="hda p${cl}"/><path d="${d}" class="hda d dash${cl}"/>`:`<path d="${d}" class="hda ${k}${cl}"/>`;}});
  });
  H.CK.forEach(k=>{const [x,y,rr]=POS[k],st=def[k]?'def':r.maybe&&r.maybe[k]?'may':'open',w=T.c[k].split(' '),two=w.length>1&&T.c[k].length>6;
    const cv=T.cv&&T.cv[k],ls=two?[w[0],w.slice(1).join(' ')]:[T.c[k]],nn=ls.length+(cv?1:0);
    const l=cv?ls.map((t,i)=>`<tspan x="${x}" dy="${i?'1.1em':(.36-(nn-1)*.55)+'em'}">${t}</tspan>`).join('')+`<tspan class="vs" x="${x}" dy="1.2em">${cv}</tspan>`:two?`<tspan x="${x}" dy="-.1em">${w[0]}</tspan><tspan x="${x}" dy="1.15em">${w.slice(1).join(' ')}</tspan>`:`<tspan x="${x}" dy=".36em">${T.c[k]}</tspan>`;
    cs+=`<g class="hdc ${st}" data-hdc="${k}" tabindex="0" role="button" aria-label="${T.center(k,st)}"><circle cx="${x}" cy="${y}" r="${rr}"/>${st==='def'?`<circle class="ri" cx="${x}" cy="${y}" r="${rr-14}"/>`:''}<text x="${x}" y="${y}">${l}</text></g>`;});
  H.CK.forEach(c=>H.CENTERS[c].forEach(g=>{const [x,y]=gp(g),k=kind(g);
    dots+=`<g class="hdg ${k||'no'}" data-hdg="${g}"${k?` tabindex="0" role="button" aria-label="${T.gate(g,k)}"`:' aria-hidden="true"'}><circle cx="${f(x)}" cy="${f(y)}" r="${k?10.4:8.6}"/>${k==='b'?`<path class="hf" d="M${f(x)} ${f(y-10.4)}a10.4 10.4 0 0 1 0 20.8z"/>`:''}<text x="${f(x)}" y="${f(y)}" dy=".36em">${g}</text></g>`;}));
  return `<svg class="hdsvg" viewBox="0 0 ${W} ${HT}" role="group" aria-label="${T.aria}">${base}${act}${cs}${dots}<use href="#mmlogo" class="mml" x="${W/2-60}" y="${HT/2-33}" width="120" height="66"/></svg>`;
}
H.chart=chart;H._geo={POS,ANG,gp};
})(typeof window!=='undefined'?window:globalThis);
// Chữ và lời giải của thẻ Human Design, tiếng Việt và tiếng Anh, trang tự viết.
(function(root){
'use strict';
const H=root.HumanDesign;
const GATES=`1|dấu ấn riêng|Muốn tạo ra điều mang nét của mình, không cần giống ai. Hợp với việc được tự do làm theo cách riêng.|a personal mark|Wants to make something that carries its own style. Does best with room to work its own way.
2|cảm nhận hướng đi|Biết nên đi về đâu trước khi biết đi bằng cách nào. Tin vào cảm giác về hướng, rồi để người khác lo phần đường.|a sense of direction|Knows where to go before knowing how. Trusts the sense of direction and lets others work out the route.
3|gỡ rối lúc bắt đầu|Khởi đầu thường lộn xộn, và cổng này biết xếp lại từng chút. Kiên nhẫn với cái mới là điểm mạnh.|sorting out beginnings|Beginnings are messy, and this gate puts them in order bit by bit. Patience with new things is its strength.
4|tìm câu trả lời|Đầu óc hay đưa ra lời giải thích. Câu trả lời là một giả thuyết để thử, chưa cần đúng ngay.|looking for answers|A mind that keeps offering explanations. Each answer is a guess to test, not a verdict.
5|nhịp đều đặn|Sống tốt khi có thói quen cố định, như giờ ăn, giờ ngủ, giờ làm. Giữ được nhịp là giữ được sức.|steady rhythm|Thrives on fixed habits such as meals, sleep and work hours. Keeping the rhythm keeps the energy.
6|ranh giới gần gũi|Quyết định ai được lại gần và lúc nào. Một chút va chạm giúp hai bên hiểu nhau hơn.|the edge of closeness|Decides who may come close, and when. A little friction helps both sides understand each other.
7|dẫn dắt bằng vai trò|Có khả năng chỉ hướng cho nhóm khi được mời. Dẫn bằng ảnh hưởng nhiều hơn bằng chức danh.|leading through a role|Can point the way for a group when invited. Leads by influence more than by title.
8|đóng góp nét riêng|Đưa cái hay, cái lạ ra cho người khác thấy. Thường là người giới thiệu và làm đẹp cho ý tưởng.|offering what is distinct|Puts the good and the unusual where others can see it. Often the one who presents an idea well.
9|để tâm vào chi tiết|Dồn sức vào việc nhỏ cho tới khi xong. Chọn đúng một việc thì sức tập trung này rất đáng giá.|care for detail|Stays with small things until they are done. Very valuable once it has picked one task.
10|là chính mình|Quan tâm tới cách sống sao cho đúng với mình. Càng tự nhiên thì người khác càng dễ chịu theo.|being oneself|Cares about living in a way that fits. The more natural it is, the easier others feel around it.
11|kho ý tưởng|Ý tưởng tới liên tục, nhiều hơn mức có thể làm. Kể ra cho đúng người đã là một giá trị.|a store of ideas|Ideas arrive faster than anyone could use them. Sharing one with the right person is already worth something.
12|nói đúng tâm trạng|Lời nói có sức chạm khi đang có hứng. Lúc không muốn nói thì im lặng cũng ổn.|speaking in the right mood|Words land when the mood is there. When it is not, silence is fine too.
13|người lắng nghe|Người khác hay kể chuyện của họ cho bạn. Bạn giữ lại câu chuyện và bài học trong đó.|the listener|People tend to tell their stories here. It keeps the story and the lesson inside it.
14|sức cho việc yêu thích|Có nhiều sức khi làm điều mình thấy đáng. Nguồn lực thường tới theo việc đúng hướng.|energy for loved work|Has plenty of energy for work that feels worthwhile. Resources tend to follow the right direction.
15|chấp nhận nhiều nhịp sống|Lúc rất đều, lúc rất thất thường, và thấy cả hai đều được. Dễ hòa với nhiều kiểu người.|room for many rhythms|Sometimes very regular, sometimes not at all, and fine with both. Gets along with many kinds of people.
16|luyện cho tới khi giỏi|Hào hứng thử một kỹ năng rồi lặp lại cho nhuần. Niềm vui khi tập giúp đi được đường dài.|practice until skilled|Takes up a skill with delight and repeats it until it flows. Enjoying practice is what makes it last.
17|sắp xếp quan điểm|Hay hình thành ý kiến và muốn chúng có trật tự. Ý kiến dễ được nghe hơn khi có người hỏi.|ordering opinions|Forms opinions and wants them well ordered. They are heard better when someone has asked.
18|thấy chỗ cần sửa|Mắt tinh với điều chưa ổn. Dùng để sửa việc thì quý, nhắm vào con người thì dễ làm đau.|seeing what needs fixing|Quick to notice what is off. Precious when aimed at the work, painful when aimed at people.
19|nhạy với nhu cầu|Cảm được ai đang thiếu gì, từ cái ăn chỗ ở tới sự quan tâm. Cũng nên nói ra điều mình cần.|sensing needs|Feels what people lack, from food and shelter to attention. Its own needs deserve saying out loud too.
20|có mặt ngay lúc này|Nói và làm theo điều đang diễn ra. Mạnh nhất khi không lo xa.|here and now|Speaks and acts on what is happening. Strongest when it is not worrying ahead.
21|muốn tự nắm phần mình|Làm tốt khi được tự quản tiền bạc, giờ giấc, công việc. Nên nói rõ phần nào là của mình.|running one's own part|Does well when in charge of its own money, time and work. It helps to say clearly which part is its own.
22|duyên dáng khi có hứng|Cuốn hút và biết lắng nghe khi tâm trạng mở. Tâm trạng khép thì cứ đợi.|grace when the mood is open|Charming and attentive when the mood is open. When it is closed, waiting is fine.
23|nói cho dễ hiểu|Biến điều phức tạp thành câu đơn giản. Chọn đúng lúc nói thì ý mới tới được người nghe.|making it simple|Turns a complex thing into a plain sentence. Timing decides whether it gets through.
24|nghĩ đi nghĩ lại|Quay lại một câu hỏi nhiều lần cho tới khi bật ra điều mới. Nghỉ một lúc thường giúp hơn là cố.|returning to a thought|Goes back to a question until something new appears. A break often helps more than effort.
25|lòng tốt không điều kiện|Thương người và vật như nhau, không đòi lại. Giữ được sự hồn nhiên cả sau khi vấp.|kindness without conditions|Warm to people and living things alike, asking nothing back. Keeps its innocence even after a fall.
26|biết cách thuyết phục|Kể một điều sao cho người khác muốn nghe. Đi cùng sự thật thì sức thuyết phục bền hơn.|the art of persuading|Tells a thing so that others want to hear it. Paired with the truth, the effect lasts.
27|chăm sóc|Tự nhiên lo cho người khác được đủ đầy. Chăm mình trước thì mới chăm người được lâu.|caring|Naturally makes sure others have enough. Looking after oneself first keeps it going.
28|tìm điều đáng để cố|Chịu được khó khăn nếu thấy có ý nghĩa. Câu hỏi hay là: việc này có đáng không?|finding what is worth it|Can take hardship when it means something. A good question is whether this one is worth it.
29|nói có và đi tới cùng|Khi đã nhận lời thì theo rất bền. Vì vậy nên để ý xem lời đồng ý có thật lòng không.|saying yes and staying|Once it agrees, it stays the course. So it pays to notice whether the yes is sincere.
30|khao khát trải nghiệm|Cảm xúc mạnh và muốn được sống qua nhiều điều. Mong muốn là lửa, không phải lời hẹn chắc chắn.|longing for experience|Feels strongly and wants to live through many things. A wish is a fire, not a guarantee.
31|tiếng nói được bầu chọn|Lời nói có trọng lượng khi mọi người chọn lắng nghe. Đứng đầu là nói thay cho nhóm.|a voice people choose|Its words carry weight when people choose to listen. Leading means speaking for the group.
32|nhìn ra cái bền|Cảm được thứ gì sẽ còn giá trị lâu dài. Nỗi lo hỏng việc có thể dùng làm sự cẩn trọng.|seeing what will last|Senses what will keep its value. The worry about failing can be used as care.
33|lùi lại để nhớ|Cần khoảng riêng sau mỗi chặng để ngẫm và kể lại. Lùi lại là một phần của tiến tới.|stepping back to remember|Needs time alone after each stretch to think it over and retell it. Stepping back is part of moving on.
34|sức lực dồi dào|Có sức làm rất khỏe, nhất là với việc tự mình muốn. Bận đúng việc thì vui, bận cho người khác vui thì mau cạn.|raw energy|Has great working strength, above all for what it wants to do. Busy with the right thing it is happy.
35|thích cái mới|Muốn thử cho biết và học qua việc đã trải. Không cần thử hết mọi thứ mới là sống đủ.|a taste for the new|Wants to try things and learns by having been there. A full life does not require trying everything.
36|bước qua cảm xúc lạ|Hay bị kéo vào chuyện chưa từng trải và lớn lên từ đó. Chờ cho sóng lắng rồi hãy quyết.|crossing strange feelings|Drawn into things it has never felt, and grows from them. Better to decide once the wave has settled.
37|tình thân có qua có lại|Coi trọng gia đình, bữa cơm, lời hứa. Mối quan hệ khỏe khi hai bên đều cho và nhận.|warmth that goes both ways|Values family, shared meals and promises. A bond is healthy when both sides give and receive.
38|đấu tranh cho điều mình tin|Bướng một cách có ích khi biết mình bảo vệ điều gì. Chọn trận đánh thì đỡ mệt.|standing up for a belief|Usefully stubborn when it knows what it is defending. Choosing the battles saves energy.
39|khơi cho người khác tỉnh|Hay chạm vào chỗ người ta né tránh. Dùng nhẹ tay thì giúp người khác thấy rõ mình.|stirring things awake|Tends to touch what people avoid. Done gently, it helps them see themselves.
40|làm rồi nghỉ|Sẵn lòng gánh việc cho người mình thương, và cần được nghỉ đủ. Nghỉ là một phần của thỏa thuận.|work, then rest|Willing to carry a load for loved ones, and needs proper rest. Rest is part of the deal.
41|mầm của một mong ước|Trí tưởng tượng vẽ ra điều mới trước khi nó có thật. Bắt đầu từ một mong ước nhỏ là đủ.|the seed of a wish|Imagination draws the new thing before it exists. One small wish is enough to begin.
42|làm cho trọn|Giỏi đưa một việc tới đoạn kết. Vì vậy nên bắt đầu những việc thật muốn theo.|bringing to completion|Good at taking a thing to its end. So it helps to begin only what it truly wants to follow.
43|hiểu ra bất chợt|Nhận ra điều gì đó rất rõ mà chưa giải thích được ngay. Cho nó thời gian để thành lời.|sudden insight|Sees something clearly before it can explain it. Give it time to become words.
44|nhớ cách mọi thứ vận hành|Đánh hơi được người và việc nào hợp nhau nhờ kinh nghiệm cũ. Chuyện cũ là dữ liệu, không phải số phận.|memory of what works|Has a nose for who and what fits, built from the past. The past is data, not destiny.
45|giữ gìn của chung|Có cảm giác về việc chia và quản tài sản của một nhóm. Người giữ kho tốt là người biết chia.|keeping what is shared|Has a feel for holding and sharing a group's resources. A good keeper knows how to share.
46|ở trong cơ thể mình|Vui khi có mặt trọn vẹn bằng cơ thể và gặp đúng lúc đúng chỗ..|at home in the body|Happy when fully present in the body, often in the right place at the right time.
47|gỡ một mớ hình ảnh|Ký ức và hình ảnh quay lại cho tới khi chúng có nghĩa. Nghĩa thường tới lúc không cố tìm.|making sense of images|Memories and images return until they mean something. Meaning often comes when it is not forced.
48|chiều sâu hiểu biết|Muốn hiểu tận gốc và đôi khi thấy mình chưa đủ. Giếng sâu cần người tới múc nước.|depth of knowledge|Wants to understand to the root and sometimes feels it is not enough. A deep well needs people to draw from it.
49|đổi luật khi cần|Biết khi nào một quy ước cũ không còn hợp. Đổi điều gì cũng nên tính tới người bị ảnh hưởng.|changing the rules when needed|Knows when an old agreement no longer fits. Any change should count the people it touches.
50|giữ giá trị chung|Cảm thấy có trách nhiệm với luật lệ và nề nếp nuôi được mọi người. Không phải việc gì cũng là phần của mình.|holding shared values|Feels responsible for rules and customs that look after everyone. Not everything is its job.
51|cú giật mình|Dám nhảy vào chỗ người khác ngại, và đôi khi làm người khác giật mình. Lòng can đảm này cần chỗ dùng.|the jolt|Dares to jump where others hesitate, and sometimes startles people. This courage needs a good use.
52|ngồi yên|Có thể dừng lại rất lâu để tập trung. Khi chưa có việc đúng thì ngồi yên cũng là việc.|staying still|Can stop for a long time in order to concentrate. When the right task is not here yet, stillness is enough.
53|khởi động|Có sức đẩy để bắt đầu cái mới. Bắt đầu ít việc hơn thì dễ đi tới cuối hơn.|getting started|Has the push to begin new things. Starting fewer makes it easier to reach the end.
54|tham vọng đi lên|Muốn vươn lên và biết tìm người giúp đỡ. Tham vọng sạch là khi ai cùng đi cũng có phần.|ambition to rise|Wants to climb and knows how to find support. Ambition is clean when everyone along the way gains.
55|dồi dào cảm xúc|Tâm trạng lên xuống mạnh và cũng là nguồn sáng tạo. Vui buồn đều qua, không cần sửa ngay.|abundance of feeling|Moods rise and fall strongly and also feed creativity. Both joy and sadness pass and need no quick fix.
56|kể chuyện|Biến trải nghiệm thành câu chuyện khiến người khác muốn nghe. Chuyện hay không nhất thiết phải chính xác, nhưng nên nói rõ.|telling stories|Turns experience into a story people want to hear. A story may be coloured, and it helps to say so.
57|trực giác khẽ|Nghe được tín hiệu rất nhỏ ngay lúc này. Nó chỉ nói một lần nên cần yên tĩnh để nghe.|quiet intuition|Hears very small signals in the moment. It speaks once, so it needs some quiet.
58|niềm vui làm cho tốt hơn|Yêu cuộc sống và muốn mọi thứ hay hơn nữa. Vui trước, sửa sau.|joy in improving|Loves life and wants things to be even better. Joy first, fixing second.
59|phá băng|Dễ làm tan khoảng cách giữa người với người. Gần gũi tới đâu là do mình chọn.|breaking the ice|Easily melts the distance between people. How close to go is its own choice.
60|chấp nhận giới hạn|Biết sống và làm trong điều kiện đang có. Cái mới thường nảy ra ngay trong khung hẹp.|accepting limits|Knows how to live and work within what is there. New things often sprout inside a narrow frame.
61|muốn hiểu điều bí ẩn|Bị cuốn vào câu hỏi lớn không có đáp án nhanh. Được phép không biết cũng là một sự nhẹ nhõm.|drawn to mystery|Pulled toward big questions with no quick answer. Being allowed not to know is a relief.
62|gọi tên chi tiết|Dùng dữ kiện và từ ngữ chính xác để người khác hiểu. Đủ chi tiết là được, không cần hết.|naming the details|Uses facts and exact words so that others understand. Enough detail will do, not all of it.
63|đặt nghi vấn|Muốn kiểm tra lại trước khi tin. Nghi ngờ hướng vào vấn đề thì có ích, hướng vào mình thì mệt.|asking whether it holds|Wants to check before believing. Doubt helps when aimed at the question, and tires when aimed at oneself.
64|nhiều hình ảnh chưa rõ nghĩa|Đầu đầy ký ức và mảnh ghép chưa xếp xong. Không cần hiểu hết ngay hôm nay.|images not yet clear|A head full of memories and pieces not yet arranged. They need not all make sense today.`.split('\n').map(l=>l.split('|')).reduce((o,a)=>{o[a[0]]={vi:[a[1],a[2]],en:[a[3],a[4]]};return o;},{});
const CH=`1-8|Nét riêng lên tiếng|Điều bạn làm theo cách của mình dễ được chú ý và gợi cảm hứng cho người khác.|A style that speaks|What you do your own way tends to be noticed and to inspire others.
2-14|Sức đi theo hướng|Khi thấy đúng hướng, bạn có sức làm rất bền và thường kéo theo nguồn lực.|Energy with direction|Once the direction feels right, your energy lasts and often brings resources with it.
3-60|Cái mới trong khuôn khổ|Bạn tạo ra thay đổi theo từng đợt. Có lúc chẳng có gì, rồi bỗng có bước nhảy.|New things within limits|Change comes in pulses. For a while nothing, then a leap.
4-63|Hỏi rồi kiểm|Bạn nghi vấn, đưa giả thuyết và kiểm lại. Kiểu nghĩ này hợp với việc giải bài toán cho người khác.|Question and check|You doubt, propose and test. This way of thinking suits solving problems for others.
5-15|Dòng chảy đều|Bạn có nhịp riêng rất rõ, và người ở gần dễ vào nhịp cùng.|A steady current|You have a clear rhythm of your own, and people nearby tend to fall into it.
6-59|Tới gần nhau|Bạn dễ tạo sự thân mật và cùng nhau sinh ra điều mới, như một dự án hay một gia đình.|Coming close|You create closeness easily, and with it something shared, such as a project or a family.
7-31|Dẫn đường khi được chọn|Bạn nhìn ra hướng đi cho nhóm và nói thay được cho nhóm khi mọi người mời.|Guiding when chosen|You see where a group could go and can speak for it when people ask you to.
9-52|Tập trung sâu|Bạn ngồi yên và đi vào chi tiết được lâu. Chọn việc xứng đáng là phần khó nhất.|Deep focus|You can sit still and stay with detail. Choosing a worthy task is the hard part.
10-20|Sống thật ngay lúc này|Bạn nói và làm đúng như mình đang là. Sự tự nhiên đó có sức lan.|True to the moment|You speak and act as you are right now, and that ease spreads.
10-34|Theo điều mình tin|Bạn có sức làm theo xác tín riêng. Đi đường mình không có nghĩa là chống lại ai.|Following conviction|You have the strength to act on your own conviction. Going your way is not going against anyone.
10-57|Trực giác về cách sống|Cơ thể bạn mách nhanh điều gì hợp với mình, từ chỗ ở tới người đi cùng.|An instinct for living well|Your body quickly tells you what suits you, from places to people.
11-56|Người kể ý tưởng|Bạn gom ý tưởng rồi kể thành chuyện. Giá trị nằm ở chỗ khơi gợi, không ở chỗ phải làm hết.|A teller of ideas|You gather ideas and turn them into stories. Their value is in sparking, not in doing them all.
12-22|Cảm xúc thành lời|Khi có hứng, lời bạn chạm được tới người khác. Hãy để tâm trạng quyết định lúc nói.|Feeling put into words|When the mood is right your words reach people. Let the mood set the time to speak.
13-33|Giữ và kể lại|Bạn nghe nhiều, lùi lại ngẫm, rồi kể điều học được đúng lúc.|Keeping and retelling|You listen a lot, step back to reflect, then tell what was learned at the right time.
16-48|Tài năng có chiều sâu|Bạn lặp lại một kỹ năng cho tới khi thành tài. Niềm vui khi tập dẫn tới độ sâu.|Skill with depth|You repeat a skill until it becomes talent. Enjoying practice is the way to depth.
17-62|Sắp ý có dữ kiện|Bạn giải thích một quan điểm bằng chi tiết rõ ràng, giỏi sắp xếp và tổ chức.|Ideas backed by facts|You explain a view with clear details, and you are good at ordering and organizing.
18-58|Sửa cho hay hơn|Bạn thấy ngay chỗ có thể tốt hơn và vui khi cải thiện nó. Dùng cho việc, nhẹ tay với người.|Making it better|You spot what could improve and enjoy improving it. Aim it at the work and go gently with people.
19-49|Nhạy với nhu cầu chung|Bạn cảm được ai cần gì và nhóm cần quy ước nào để ở được với nhau.|Tuned to shared needs|You feel who needs what, and which agreements let a group live together.
20-34|Bận rộn vui vẻ|Nghĩ tới là làm, và làm rất nhanh. Bận với việc mình muốn thì khỏe, bận vì người khác giục thì mệt.|Happily busy|You go straight from impulse to action, and fast. Busy with what you want, you are well.
20-57|Bắt sóng rồi nói|Bạn nhận ra tín hiệu và nói ra ngay. Câu bật ra đầu tiên thường đáng nghe.|Catch it and say it|You pick up a signal and say it at once. The first sentence is often worth hearing.
21-45|Tự quản nguồn lực|Bạn hợp với việc nắm và chia nguồn lực, làm tốt khi được tự quyết phần mình.|Managing resources|You are suited to holding and sharing resources, and do well when you run your own part.
23-43|Hiểu lạ, nói gọn|Bạn có cách hiểu rất riêng. Đợi đúng lúc và đúng người thì nó thành lời giải hay.|Odd insight, plain words|You understand things in a way of your own. With the right timing it becomes a fine solution.
24-61|Người ngẫm|Bạn nghĩ sâu về câu hỏi lớn và lâu lâu bật ra một hiểu biết mới.|The ponderer|You think long about big questions, and now and then a new understanding appears.
25-51|Dám bước vào cái lạ|Bạn có can đảm bước vào điều chưa ai thử, và giúp người khác dám theo.|Daring the unknown|You have the courage to step into the untried, and help others dare as well.
26-44|Biết đưa đúng thứ tới đúng người|Bạn nhớ điều gì từng hiệu quả và biết cách mời người khác nhận nó.|The right thing to the right person|You remember what has worked and know how to offer it.
27-50|Người chăm lo|Bạn tự nhiên nuôi dưỡng và giữ nề nếp cho người quanh mình. Nhớ chừa phần cho mình.|The caretaker|You naturally look after people and keep good customs. Remember to leave a share for yourself.
28-38|Bền bỉ vì điều đáng|Bạn chịu được đoạn khó khi thấy nó có nghĩa. Việc cần làm là chọn điều đáng để cố.|Holding on for what matters|You can take the hard stretch when it means something. The work is choosing what is worth it.
29-46|Nhận lời và trải nghiệm trọn|Bạn đi trọn một trải nghiệm bằng cả cơ thể rồi mới hiểu hết ý nghĩa của nó.|Say yes and live it fully|You go through an experience with your whole body and understand it only afterwards.
30-41|Mơ và khao khát|Bạn có trí tưởng tượng mạnh về điều muốn trải qua. Mong muốn dẫn đường, còn kết quả thì để ngỏ.|Dream and desire|You imagine strongly what you would like to live. The wish leads; the outcome stays open.
32-54|Đi lên bền vững|Bạn có sức vươn lên và biết điều gì đủ bền để đầu tư công sức.|Rising to last|You have the drive to rise and a sense for what is solid enough to invest in.
34-57|Phản xạ sống|Trực giác và sức lực nối thẳng với nhau, nên cơ thể phản ứng rất nhanh.|Living reflex|Instinct and energy are wired together, so your body responds very quickly.
35-36|Thử cho biết|Bạn muốn trải nhiều chuyện và học từ mỗi lần. Đợi cảm xúc lắng rồi chọn chuyến kế tiếp.|Trying to know|You want many experiences and learn from each. Let feelings settle before choosing the next one.
37-40|Thỏa thuận thân tình|Bạn xây cộng đồng bằng cho và nhận. Nói rõ phần mỗi người thì tình cảm bền.|A warm agreement|You build community through giving and receiving. Clear shares keep the warmth.
39-55|Sóng cảm xúc sáng tạo|Tâm trạng của bạn lên xuống mạnh và nuôi sự sáng tạo. Cần khoảng riêng khi sóng thấp.|A creative tide|Your moods rise and fall strongly and feed your creativity. Give yourself space at low tide.
42-53|Bắt đầu và kết thúc|Bạn học theo chu kỳ: mở ra, trải qua, khép lại. Khép xong thì chu kỳ sau mới nhẹ.|Beginning to end|You learn in cycles: open, live through, close. The next one is lighter once this one is closed.
47-64|Ghép ký ức thành nghĩa|Đầu bạn đầy hình ảnh và dần dần ghép thành câu chuyện có nghĩa. Kể cho người khác nghe giúp rõ hơn.|Memory into meaning|Your head is full of images that slowly form a story. Telling it to someone makes it clearer.`.split('\n').map(l=>l.split('|')).reduce((o,a)=>{o[a[0]]={vi:[a[1],a[2]],en:[a[3],a[4]]};return o;},{});
const vi={
 std:{h:'Head',j:'Ajna',t:'Throat',g:'G',e:'Heart',s:'Spleen',p:'Solar Plexus',c:'Sacral',r:'Root'},astd:{emotional:'Emotional',sacral:'Sacral',splenic:'Splenic',ego:'Ego',egoproj:'Ego',self:'Self-projected',mental:'Mental',lunar:'Lunar'},
 centers:{h:'Đỉnh đầu',j:'Trí não',t:'Cổ họng',g:'Bản thể',e:'Ý chí',s:'Trực giác',p:'Cảm xúc',c:'Sinh lực',r:'Gốc rễ'},
 planets:{Sun:'Mặt Trời',Earth:'Trái Đất',Node:'La Hầu',SNode:'Kế Đô',Moon:'Mặt Trăng',Mercury:'Sao Thủy',Venus:'Sao Kim',Mars:'Sao Hỏa',Jupiter:'Sao Mộc',Saturn:'Sao Thổ',Uranus:'Thiên Vương',Neptune:'Hải Vương',Pluto:'Diêm Vương'},
 types:{
  generator:['Người kiến tạo','Generator','Chờ có điều gì đó tới rồi đáp lại','hài lòng','bực bội','Bạn có nguồn sức bền, nạp lại mỗi ngày khi được làm việc mình thích. Bạn hợp với việc đáp lại hơn là tự ép mình khởi xướng: một lời rủ, một câu hỏi, một việc hiện ra trước mắt, rồi cơ thể cho biết có muốn hay không.','Trong tuần này, thử nhờ người khác hỏi bạn câu có hoặc không, rồi để ý phản ứng đầu tiên của cơ thể.'],
  mg:['Người kiến tạo biểu hiện','Manifesting Generator','Đáp lại trước, rồi báo cho người liên quan và làm','hài lòng','bực bội, nóng ruột','Bạn có sức bền của người kiến tạo và chuyển sang hành động rất nhanh. Bạn hay làm vài việc cùng lúc, bỏ bớt bước, đôi khi phải quay lại làm nốt. Đó là cách làm của bạn, không phải lỗi.','Trước khi lao vào việc mới, dừng một nhịp để xem mình có thật muốn không, rồi nhắn một câu cho người bị ảnh hưởng.'],
  projector:['Người dẫn hướng','Projector','Chờ được mời hoặc được nhìn nhận, nhất là với việc lớn','thấy mình thành công, được trân trọng','chua chát','Bạn giỏi nhìn ra cách người khác và công việc vận hành, nên lời khuyên của bạn có giá trị khi được hỏi. Sức của bạn đi theo đợt, không đều như người có trung tâm Sinh lực xác định, nên nghỉ đủ là một phần của cách làm.','Để ý ai thật sự hỏi ý bạn. Dành lời góp ý cho họ và giữ sức ở chỗ chưa ai hỏi.'],
  manifestor:['Người khởi xướng','Manifestor','Báo trước cho người liên quan rồi làm','bình yên','tức giận','Bạn có thể tự bắt đầu mà không cần chờ ai. Người khác đôi khi thấy khó đoán, nên một câu báo trước giúp đường đi êm hơn. Sức của bạn mạnh theo đợt và cần nghỉ sau mỗi đợt.','Với một việc sắp làm, thử báo trước cho hai người bị ảnh hưởng. Đây là báo cho biết, không phải xin phép.'],
  reflector:['Người phản chiếu','Reflector','Với quyết định lớn, chờ khoảng một tuần trăng (28 đến 29 ngày)','ngạc nhiên thích thú','thất vọng','Không trung tâm nào của bạn xác định cố định, nên bạn cảm và phản ánh rất rõ không khí nơi mình ở. Nơi chốn và người xung quanh ảnh hưởng tới bạn nhiều, vì vậy chọn đúng chỗ là chăm mình.','Ghi lại một câu mỗi ngày trong một tháng về cảm giác với quyết định đang nghĩ, rồi đọc lại cả chuỗi.']},
 auths:{
  emotional:['Theo cảm xúc','Chờ qua hết sóng cảm xúc','Cảm xúc của bạn đi theo sóng, nên lúc hứng nhất hay buồn nhất đều chưa phải lúc quyết. Ngủ một đêm, hoặc vài đêm với việc lớn. Khi lòng lặng và ý vẫn còn đó thì đi tiếp.'],
  sacral:['Theo sinh lực','Nghe phản ứng của cơ thể','Cơ thể đáp ngay bằng cảm giác muốn hay không muốn, trước khi lý lẽ kịp tới. Câu hỏi có hoặc không giúp nghe rõ hơn câu hỏi mở.'],
  splenic:['Theo trực giác','Nghe tín hiệu khẽ ngay lúc đó','Trực giác của bạn lên tiếng rất nhẹ và thường chỉ một lần, vào đúng lúc đó. Khi thấy hợp hay không hợp mà chưa giải thích được, hãy ghi nhận nó.'],
  ego:['Theo ý chí','Hỏi mình có thật muốn và đủ sức không','Điều bạn thật lòng muốn là la bàn tốt. Nghe chính mình nói về việc đó: câu "tôi muốn" có chắc không, và bạn có sẵn lòng giữ lời không.'],
  egoproj:['Theo ý chí','Hỏi việc này có gì cho mình','Khi có lời mời, hãy hỏi thẳng việc này mang lại gì cho mình và mình có thật muốn không. Muốn điều tốt cho mình ở đây là thành thật.'],
  self:['Theo tiếng nói của mình','Nói ra để nghe chính mình','Bạn hiểu mình rõ hơn khi nói ra với người biết lắng nghe. Người đó không cần khuyên gì. Nghe lại giọng mình là đủ thấy hướng.'],
  mental:['Theo môi trường và trò chuyện','Bàn với vài người, ở nơi thấy dễ chịu','Bạn không có một tiếng nói cố định bên trong cho mọi quyết định. Nói chuyện với vài người tin cậy ở nơi thấy dễ chịu, rồi để câu trả lời hiện dần.'],
  lunar:['Theo tuần trăng','Đi qua một tuần trăng trước việc lớn','Cảm giác của bạn đổi theo ngày và theo nơi. Với việc lớn, xem lại câu hỏi đó ở nhiều ngày khác nhau trong khoảng một tháng.']},
 lines:{1:['Người đào nền','muốn hiểu chắc nền tảng rồi mới yên tâm bước tiếp'],2:['Người có khiếu tự nhiên','có năng khiếu mà mình ít để ý, cần khoảng riêng và hay được người khác gọi ra'],3:['Người thử nghiệm','học bằng cách thử, vấp rồi chỉnh, nên hiểu rất thực tế'],4:['Người kết nối','cơ hội tới qua người quen, tình thân là nền của công việc'],5:['Người gỡ rối','được trông đợi đưa ra cách giải thực tế, nên cần nói rõ mình làm được gì'],6:['Người nhìn xa','nhìn đời theo chặng dài: thử nhiều lúc trẻ, lùi lại quan sát, rồi sống theo điều đã hiểu']},
 split:['Không có','Một khối (Single)','Hai khối (Split)','Ba khối (Triple split)','Bốn khối (Quadruple split)'],
 splitT:['Mọi trung tâm đều mở, bạn nhận và phản ánh môi trường quanh mình.','Các trung tâm xác định nối liền nhau, nên bạn thường tự xử lý thông tin khá trọn vẹn. Vẫn nên nghe thêm góc nhìn khác.','Có hai cụm tách nhau. Bạn có thể cần thời gian hoặc một người trò chuyện để hai phía gặp nhau. Cảm giác thiếu gì đó chỉ là khoảng trống giữa hai cụm, không phải khiếm khuyết.','Có ba cụm. Gặp nhiều người và đổi không gian trong ngày giúp bạn nghĩ thông hơn. Đừng để ai giục quyết định.','Có bốn cụm. Bạn khá vững trong cách của mình và cần nhiều thời gian để tiêu hóa thông tin.'],
 cd:{h:['Bạn có dòng câu hỏi và cảm hứng đều đặn của riêng mình.','Bạn dễ bắt được câu hỏi của người khác. Không phải câu nào cũng cần bạn trả lời.'],
  j:['Bạn có cách suy nghĩ ổn định, và người khác nhận ra kiểu nghĩ đó.','Bạn linh hoạt trong cách nghĩ và nhìn được nhiều phía. Không cần tỏ ra chắc chắn.'],
  t:['Bạn có cách nói và thể hiện khá nhất quán.','Cách nói của bạn đổi theo người đối diện. Không cần cố để được chú ý, đúng lúc sẽ có người hỏi.'],
  g:['Bạn có cảm nhận khá vững về mình là ai và muốn đi đâu.','Bạn hòa vào nhiều môi trường và nhiều vai. Nơi chốn dễ chịu thường dẫn tới người phù hợp.'],
  e:['Bạn có ý chí để giữ lời khi thật lòng muốn. Nhớ nghỉ sau khi gắng sức.','Bạn không cần chứng minh giá trị của mình. Hứa ít lại và giữ được là đủ.'],
  s:['Bạn có cảm nhận nhanh và ổn định về điều hợp hay không hợp ngay lúc này.','Bạn nhạy với trạng thái của người khác. Để ý khi mình níu một thứ chỉ vì quen.'],
  p:['Cảm xúc của bạn có sóng riêng, lên rồi xuống. Bạn mang không khí vào một căn phòng.','Bạn dễ nhận và khuếch đại cảm xúc quanh mình. Lùi ra một chút giúp biết cảm xúc nào là của mình.'],
  c:['Bạn có sức bền nạp lại mỗi ngày, nhất là khi làm việc mình đáp lại bằng cả cơ thể.','Sức làm việc của bạn đến theo đợt. Dừng trước khi cạn và nghỉ sớm là cách làm hợp với bạn.'],
  r:['Bạn có cách riêng để xử lý áp lực và biến nó thành đà làm việc.','Bạn dễ thấy vội khi người khác vội. Không phải việc gấp nào cũng là của mình.']},
 angle:{right:['Góc phải','Chủ đề nghiêng về hành trình của chính bạn: tự tìm hiểu, tự đi qua.'],left:['Góc trái','Chủ đề thường hiện ra qua những cuộc gặp và quan hệ với người khác.'],juxta:['Đường giữa','Chủ đề nằm giữa hai phía trên, với một hướng đi khá cố định của riêng bạn.']},
 u:{aria:'Biểu đồ Human Design',def:'xác định',open:'mở',may:'chưa rõ',center:'Trung tâm',gate:'Cổng',line:'hào',p:'Ý thức',d:'Vô thức',both:'Cả hai',pl:'Ý thức (Personality)',dl:'Vô thức (Design)',
  type:'Loại hình (Type)',strat:'Cách bắt đầu (Strategy)',auth:'Cách quyết định (Authority)',profile:'Hồ sơ (Profile)',split:'Cấu trúc (Definition)',cross:'Chữ thập cuộc đời (Incarnation Cross)',sign:'Khi thuận',off:'Khi lệch nhịp',
  hint:'Chạm vào một trung tâm hoặc một cổng có màu để đọc lời giải.',legDef:'Trung tâm xác định',legOpen:'Trung tâm mở',legMay:'Chưa rõ vì thiếu giờ sinh',
  actH:'26 vị trí',actN:(d)=>`Vị trí ý thức lấy lúc sinh. Vị trí vô thức lấy lúc Mặt Trời ở trước vị trí lúc sinh đúng 88 độ, ngày ${d}.`,body:'Thiên thể',
  sens:'Giờ sinh lệch thì đổi gì',sensNone:'Mọi dòng ở trên giữ nguyên dù giờ sinh lệch sớm hoặc muộn tới 60 phút.',sensB:(m,k,v)=>`Sinh sớm hơn từ ${m} phút: ${k} thành ${v}`,sensA:(m,k,v)=>`Sinh muộn hơn từ ${m} phút: ${k} thành ${v}`,sensOk:l=>`Giữ nguyên trong khoảng 60 phút: ${l}.`,
  readH:'Luận giải',tryIt:'Thử xem',chH:'Kênh',chNone:'Không có kênh nào nối đủ hai cổng.',ceH:'Chín trung tâm',gaH:'Các cổng đang bật',links:(a,b)=>`nối ${a} và ${b}`,prof:(a,b,ta,tb)=>`Hào ${a} ở phần ý thức: ${ta}. Hào ${b} ở phần vô thức: ${tb}.`,
  crossT:(s,e,ds,de)=>`Mặt Trời lúc sinh ở cổng ${s}, Trái Đất ở cổng ${e}. Phần vô thức là cổng ${ds} và cổng ${de}.`,gateIn:c=>`ở trung tâm ${c}`,gateHalf:g=>`Kênh sẽ nối đủ khi có thêm cổng ${g}.`,gateFull:n=>`Nằm trong kênh ${n}.`,
  open_:'Mở hết',close_:'Thu gọn',ask:'Hỏi AI về Human Design của mình',askN:'Soạn sẵn thông số và câu hỏi để bạn chép sang ứng dụng AI',
  unk:'Không rõ giờ sinh, trang tính cả ngày hôm đó, cứ 10 phút một lần. Kết quả nào đứng yên suốt ngày thì tin được, kết quả nào đổi thì trang ghi rõ từng khoảng giờ.',sure:'Chắc chắn dù sinh giờ nào',vary:'Đổi theo giờ sinh',none:'Không có mục nào đứng yên cả ngày.',changes:'đổi trong ngày',share:(p)=>`${p}% của ngày`,unkMore:n=>`và ${n} khả năng khác`,unkChart:'Biểu đồ chỉ vẽ các cổng có mặt suốt ngày.',unkGate:'Các cổng có mặt suốt ngày',
  how:'Cách tính',and:' và ',err:'Chưa tính được Human Design cho ngày giờ này.',first:'Bạn bấm Lập bản đồ ở phần thông tin sinh trước nhé.'}
};
const en={
 centers:{h:'Head',j:'Ajna',t:'Throat',g:'G',e:'Heart',s:'Spleen',p:'Solar Plexus',c:'Sacral',r:'Root'},
 planets:{Sun:'Sun',Earth:'Earth',Node:'North Node',SNode:'South Node',Moon:'Moon',Mercury:'Mercury',Venus:'Venus',Mars:'Mars',Jupiter:'Jupiter',Saturn:'Saturn',Uranus:'Uranus',Neptune:'Neptune',Pluto:'Pluto'},
 types:{
  generator:['Generator','','Wait for something to come, then respond','satisfaction','frustration','You have lasting energy that refills each day when you do work you like. Responding suits you better than pushing yourself to start: an invitation, a question or a task appears, and your body tells you whether you want it.','This week, ask someone to put yes-or-no questions to you, and notice the first reaction in your body.'],
  mg:['Manifesting Generator','','Respond first, then tell the people involved and act','satisfaction','frustration and impatience','You have the lasting energy of a Generator and move into action very quickly. You often do several things at once, skip steps, and sometimes go back to finish them. That is your way of working, not a fault.','Before jumping into something new, pause to see whether you really want it, then send one line to whoever is affected.'],
  projector:['Projector','','Wait to be invited or recognized, above all for big things','a sense of success and appreciation','bitterness','You see well how people and work function, so your advice is valuable when someone asks for it. Your energy comes in waves rather than steadily, so proper rest is part of how you work.','Notice who truly asks for your view. Give your advice to them, and save your energy where nobody has asked.'],
  manifestor:['Manifestor','','Tell the people involved, then act','peace','anger','You can start things without waiting for anyone. Others may find you hard to predict, so a word in advance smooths the way. Your energy comes in strong bursts and needs rest after each one.','For one thing you are about to do, tell two people it affects. You are letting them know, not asking permission.'],
  reflector:['Reflector','','For big decisions, wait about one lunar cycle (28 to 29 days)','pleasant surprise','disappointment','None of your centers is fixed, so you sense and mirror the mood of a place very clearly. Places and people affect you a lot, which makes choosing the right place a form of self-care.','For one month, write one line a day about a decision you are weighing, then read the whole series.']},
 auths:{
  emotional:['Emotional','Let the wave of feeling pass','Your feelings move in waves, so neither the highest nor the lowest point is the time to decide. Sleep on it, or give a big matter several nights. When you are calm and still want it, go on.'],
  sacral:['Sacral','Listen to your body’s reaction','Your body answers at once with wanting or not wanting, before the reasons arrive. Yes-or-no questions make it easier to hear than open ones.'],
  splenic:['Splenic','Hear the quiet signal in the moment','Your instinct speaks softly and usually only once, right then. When something feels right or wrong and you cannot explain it yet, take note of it.'],
  ego:['Heart','Ask whether you truly want it and can carry it','What you sincerely want is a good compass. Listen to how you talk about it: is the “I want” solid, and are you willing to keep the promise?'],
  egoproj:['Heart','Ask what is in it for you','When an invitation comes, ask plainly what it brings you and whether you really want it. Wanting something good for yourself is honesty here.'],
  self:['Self-projected','Say it aloud to hear yourself','You understand yourself better when you talk to someone who listens well. They need not advise you. Hearing your own voice is enough to see the direction.'],
  mental:['Mental','Talk it over with a few people in a good place','You have no single inner voice for every decision. Talk with a few trusted people somewhere that feels right, and let the answer appear.'],
  lunar:['Lunar','Go through one lunar cycle before a big step','Your feelings shift with the day and the place. For big matters, look at the question again on many different days over about a month.']},
 lines:{1:['The groundworker','wants to understand the foundation before moving on'],2:['The natural','has gifts it hardly notices, needs time alone and is often called out by others'],3:['The experimenter','learns by trying, stumbling and adjusting, so its knowledge is practical'],4:['The connector','finds opportunity through people it knows, with friendship as the base of its work'],5:['The problem-solver','is expected to bring practical answers, so it helps to be clear about what it can do'],6:['The far-seer','sees life in long stages: many trials when young, then stepping back to observe, then living what it has understood']},
 split:['No definition','Single','Split','Triple split','Quadruple split'],
 splitT:['All centers are open. You take in and mirror your surroundings.','Your defined centers are all linked, so you usually process things fairly completely on your own. Other views are still worth hearing.','There are two separate groups. You may need time, or someone to talk with, for the two sides to meet. A feeling that something is missing is only the gap between them, not a defect.','There are three groups. Meeting different people and changing places during the day helps you think. Let nobody rush your decisions.','There are four groups. You are quite settled in your ways and need plenty of time to digest information.'],
 cd:{h:['You have a steady flow of questions and inspiration of your own.','You easily pick up other people’s questions. Not every one of them needs your answer.'],
  j:['You have a stable way of thinking, and others recognize it.','You are flexible in thought and see many sides. There is no need to appear certain.'],
  t:['Your way of speaking and expressing yourself is fairly consistent.','Your way of speaking changes with whoever is there. No need to seek attention; at the right time someone will ask.'],
  g:['You have a fairly firm sense of who you are and where you want to go.','You blend into many settings and roles. A place that feels right often leads to the right people.'],
  e:['You have the will to keep a promise when you truly mean it. Remember to rest after the effort.','You have nothing to prove about your worth. Promising less and keeping it is enough.'],
  s:['You have a quick and steady sense of what suits you right now.','You are sensitive to the state other people are in. Notice when you hold on to something only out of habit.'],
  p:['Your feelings have their own wave, up and then down. You bring a mood into a room.','You easily take in and amplify the feelings around you. Stepping away a little shows which ones are yours.'],
  c:['You have lasting energy that refills daily, above all in work your whole body says yes to.','Your working energy comes in waves. Stopping before you are drained and resting early suits you.'],
  r:['You have your own way of handling pressure and turning it into momentum.','You easily feel rushed when others rush. Not every urgent thing is yours.']},
 angle:{right:['Right angle','The theme leans toward your own journey: finding out and living through things yourself.'],left:['Left angle','The theme tends to appear through encounters and relationships with others.'],juxta:['Middle line','The theme sits between the other two, with a fairly fixed direction of its own.']},
 u:{aria:'Human Design chart',def:'defined',open:'open',may:'uncertain',center:'Center',gate:'Gate',line:'line',p:'Conscious',d:'Unconscious',both:'Both',pl:'Conscious (Personality)',dl:'Unconscious (Design)',
  type:'Type',strat:'Strategy',auth:'Authority',profile:'Profile',split:'Definition',cross:'Incarnation Cross',sign:'When in tune',off:'When out of step',
  hint:'Tap a center or a colored gate to read about it.',legDef:'Defined center',legOpen:'Open center',legMay:'Uncertain without a birth time',
  actH:'26 positions',actN:(d)=>`Conscious positions are taken at birth. Unconscious positions are taken when the Sun was exactly 88 degrees before its birth position, on ${d}.`,body:'Body',
  sens:'What changes if the birth time is off',sensNone:'Every line above stays the same even if the birth time is up to 60 minutes early or late.',sensB:(m,k,v)=>`Born ${m} minutes earlier or more: ${k} becomes ${v}`,sensA:(m,k,v)=>`Born ${m} minutes later or more: ${k} becomes ${v}`,sensOk:l=>`Unchanged within 60 minutes: ${l}.`,
  readH:'Reading',tryIt:'Try this',chH:'Channels',chNone:'No channel has both of its gates.',ceH:'Nine centers',gaH:'Active gates',links:(a,b)=>`links ${a} and ${b}`,prof:(a,b,ta,tb)=>`Conscious line ${a}: ${ta}. Unconscious line ${b}: ${tb}.`,
  crossT:(s,e,ds,de)=>`At birth the Sun is in gate ${s} and the Earth in gate ${e}. The unconscious side is gate ${ds} and gate ${de}.`,gateIn:c=>`in the ${c} center`,gateHalf:g=>`Gate ${g} would complete the channel.`,gateFull:n=>`Part of channel ${n}.`,
  open_:'Open all',close_:'Close all',ask:'Ask AI about my Human Design',askN:'Prepares the data and a question for you to copy into an AI app',
  unk:'With no birth time, the page calculates the whole day, once every 10 minutes. Results that stay the same all day can be trusted; for those that change, each time range is shown.',sure:'Certain at any birth time',vary:'Depends on the birth time',none:'Nothing stays the same all day.',changes:'changes during the day',share:(p)=>`${p}% of the day`,unkMore:n=>`and ${n} more possibilities`,unkChart:'The chart shows only gates present all day.',unkGate:'Gates present all day',
  how:'How it is calculated',and:' and ',err:'Human Design could not be calculated for this date and time.',first:'Please press Create chart in the birth details first.'}
};
H.text={vi,en,GATES,CH};
})(typeof window!=='undefined'?window:globalThis);
// Phần hiển thị: trả về chuỗi HTML, không tự đụng vào trang.
(function(root){
'use strict';
const H=root.HumanDesign,G={Sun:'☉',Earth:'⊕',Node:'☊',SNode:'☋',Moon:'☽',Mercury:'☿',Venus:'♀',Mars:'♂',Jupiter:'♃',Saturn:'♄',Uranus:'♅',Neptune:'♆',Pluto:'♇'};
const tx=l=>H.text[l==='en'?'en':'vi'],L2=l=>l==='en'?'en':'vi',cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const cN=(T,k)=>T.std?`${T.std[k]} (${T.centers[k]})`:T.centers[k];
const tN=(T,k)=>T.types[k][1]?`${T.types[k][1]} (${T.types[k][0]})`:T.types[k][0];
const aN=(T,k)=>T.astd?`${T.astd[k]} (${T.auths[k][0]})`:T.auths[k][0];
const crN=(T,c)=>`${T.angle[c.angle][0]}, ${c.gates.slice(0,2).join('/')} | ${c.gates.slice(2).join('/')}`;
const crH=(T,c)=>bl(T)?v2(`${E().angle[c.angle][0]}, ${c.gates.slice(0,2).join('/')} | ${c.gates.slice(2).join('/')}`,T.angle[c.angle][0]):crN(T,c);
const VAL={type:(T,r)=>tN(T,r.type),auth:(T,r)=>aN(T,r.auth),profile:(T,r)=>r.profile,split:(T,r)=>T.split[r.split],cross:(T,r)=>crN(T,r.cross)};
const short=s=>s.replace(/ \([^)]*\)$/,'');
// Thuật ngữ Human Design giữ tiếng Anh, chú thích tiếng Việt nhỏ bên dưới (chỉ khi trang đang ở tiếng Việt)
const E=()=>H.text.en,bl=T=>T!==H.text.en,v2=(e,v)=>`${e}<span class="vi2">${v}</span>`;
const lab=(T,s)=>{const m=/^(.*) \((.*)\)$/.exec(s);return bl(T)&&m?v2(m[2],m[1]):s;};
const typE=(T,k)=>bl(T)?E().types[k][0]:T.types[k][0],typV=(T,k)=>T.types[k][0];
const autE=(T,k)=>bl(T)?E().auths[k][0]:T.auths[k][0],autV=(T,k)=>T.auths[k][0];
const cenE=(T,k)=>bl(T)?E().centers[k]:T.centers[k];
const lnE=(T,a,b)=>{const L=bl(T)?E().lines:T.lines;return `${L[a][0]} / ${L[b][0].charAt(0).toLowerCase()+L[b][0].slice(1)}`;};
const lnV=(T,p)=>{const [a,b]=p.split('/').map(Number);return `${T.lines[a][0]} / ${T.lines[b][0].charAt(0).toLowerCase()+T.lines[b][0].slice(1)}`;};
const chT=(T)=>({c:bl(T)?E().centers:T.centers,cv:bl(T)?T.centers:null,aria:T.u.aria,center:(k,st)=>`${T.u.center} ${T.centers[k]}, ${T.u[st==='may'?'may':st]}`,gate:(g,k)=>`${T.u.gate} ${g}, ${T.u[k==='b'?'both':k]}`});
const cls=(r,k)=>r.def[k]?'def':r.maybe&&r.maybe[k]?'may':'open';
const legend=(T,may)=>`<ul class="hdleg"><li><i class="p"></i>${T.u.pl}</li><li><i class="d"></i>${T.u.dl}</li><li><i class="cd"></i>${T.u.legDef}</li>${may?`<li><i class="cm"></i>${T.u.legMay}</li>`:''}<li><i class="co"></i>${T.u.legOpen}</li></ul>`;
const dt=(ms,o)=>{const d=new Date(ms+o.tzh*36e5),c=x=>String(x).padStart(2,'0');return o.lang==='en'?`${d.getUTCDate()} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()]} ${d.getUTCFullYear()}`:`${c(d.getUTCDate())}/${c(d.getUTCMonth()+1)}/${d.getUTCFullYear()}`;};
const hm=(ms,o)=>new Date(ms+o.tzh*36e5).toISOString().slice(11,16);
const row=(k,v,s)=>`<div><dt>${k}</dt><dd><b>${v}</b>${s?`<span>${s}</span>`:''}</dd></div>`;
const det=(h,sm,body,id,open)=>`<details data-k="${id}"${open?' open':''}><summary><span>${h}</span>${sm?`<small>${sm}</small>`:''}</summary><div class="hdb">${body}</div></details>`;
const P=t=>`<p>${t}</p>`;
function chanItems(T,l,ids){return ids.map(id=>{const [a,b]=id.split('-').map(Number),c=H.text.CH[id][l];return bl(T)?det(`${id} ${H.text.CH[id].en[0]}`,`${c[0]} · ${T.u.links(cenE(T,H.GC[a]),cenE(T,H.GC[b]))}`,P(c[1]),'ch'+id):det(`${id} ${c[0]}`,T.u.links(T.centers[H.GC[a]],T.centers[H.GC[b]]),P(c[1]),'ch'+id);}).join('');}
function centerItems(T,r){return H.CK.map(k=>{const st=cls(r,k);return st==='may'?'':bl(T)?det(cenE(T,k),`${T.centers[k]} · ${T.u[st]}`,P(T.cd[k][st==='def'?0:1]),'ce'+k):det(cN(T,k),T.u[st],P(T.cd[k][st==='def'?0:1]),'ce'+k);}).join('');}
function gateHead(T,g,o){const h=o.hex&&o.hex(g),l=L2(o.lang);return {t:`${T.u.gate} ${g}`,k:cap(H.text.GATES[g][l][0]),e:cap(H.text.GATES[g].en[0]),h:h||''};}
function gateItems(T,r,o,gs){const l=L2(o.lang);return gs.map(g=>{const a=r.acts[g],h=gateHead(T,g,o),who=a?[a.p.length?`${T.u.p}: ${a.p.map(i=>T.planets[i]+' ('+T.u.line+' '+r.P[i].line+')').join(', ')}`:'',a.d.length?`${T.u.d}: ${a.d.map(i=>T.planets[i]+' ('+T.u.line+' '+r.D[i].line+')').join(', ')}`:''].filter(Boolean).join('. '):'';
  return det(bl(T)?`${g} ${h.e}`:`${g} ${h.k}`,bl(T)?`${h.k}${h.h?' · '+h.h:''}`:h.h,P(H.text.GATES[g][l][1])+(who?`<p class="hdn">${cap(who)}.</p>`:''),'ga'+g);}).join('');}
const sec=(t,b)=>`<h3 class="hdh">${t}</h3>${b}`;
const tools=T=>`<div class="hdtools"><button type="button" data-hdx="open">${T.u.open_}</button><button type="button" data-hdx="close">${T.u.close_}</button></div>`;
const profT=(T,p)=>{const [a,b]=p.split('/').map(Number);return T.u.prof(a,b,T.lines[a][1],T.lines[b][1]);};
const profN=(T,p)=>{const [a,b]=p.split('/').map(Number);return `${T.lines[a][0]} / ${T.lines[b][0].charAt(0).toLowerCase()+T.lines[b][0].slice(1)}`;};
const typeB=(T,k)=>{const t=T.types[k];return P(t[5])+`<p class="hdn">${T.u.sign}: ${t[3]}. ${T.u.off}: ${t[4]}.</p>`+`<p class="hdtry"><b>${T.u.tryIt}</b> ${t[6]}</p>`;};
const crossB=(T,c,l)=>{const w=g=>`${g} (${H.text.GATES[g][l][0]})`;return P(T.angle[c.angle][1])+P(T.u.crossT(...c.gates.map(w)));};
function table(T,rows){return `<table class="hdt"><thead><tr><th scope="col">${T.u.body}</th><th scope="col"><i class="p"></i>${T.u.p}</th><th scope="col"><i class="d"></i>${T.u.d}</th></tr></thead><tbody>${rows.map(([id,p,d])=>`<tr><th scope="row"><span class="gl">${id==='Earth'?'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.2"/><path d="M8 1.8v12.4M1.8 8h12.4"/></svg>':G[id]+'\uFE0E'}</span>${bl(T)?v2(E().planets[id],T.planets[id]):T.planets[id]}</th><td>${p}</td><td>${d}</td></tr>`).join('')}</tbody></table>`;}
const gb=(g,l)=>`<button type="button" class="hdgb" data-hdg="${g}">${g}${l?'.'+l:''}</button>`;
// o: {lang, tzh, hex(g)->tên quẻ, sens}
function view(r,o){
  const T=tx(o.lang),l=L2(o.lang),t=T.types[r.type],a=T.auths[r.auth];
  const gates=Object.keys(r.acts).map(Number).sort((x,y)=>x-y),s=o.sens;
  let sens='';
  if(s){const li=[],ok=[];Object.keys(VAL).forEach(k=>{const n=short(T.u[k]);if(s[k].before)li.push(T.u.sensB(s[k].before.min,n.toLowerCase(),short(VAL[k](T,s[k].before.to))));if(s[k].after)li.push(T.u.sensA(s[k].after.min,n.toLowerCase(),short(VAL[k](T,s[k].after.to))));if(!s[k].before&&!s[k].after)ok.push(n.toLowerCase());});
    sens=`<div class="hdsens"><h3>${T.u.sens}</h3>${li.length?`<ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul>${ok.length?`<p>${T.u.sensOk(ok.join(', '))}</p>`:''}`:`<p>${T.u.sensNone}</p>`}</div>`;}
  const facts=`<dl class="hdk">${row(lab(T,T.u.type),bl(T)?v2(typE(T,r.type),typV(T,r.type)):tN(T,r.type))}${row(lab(T,T.u.strat),t[2])}${row(lab(T,T.u.auth),bl(T)?v2(autE(T,r.auth),autV(T,r.auth)):aN(T,r.auth),a[1])}${row(lab(T,T.u.profile),r.profile,bl(T)?v2(lnE(T,...r.profile.split('/').map(Number)),lnV(T,r.profile)):profN(T,r.profile))}${row(lab(T,T.u.split),bl(T)?v2(E().split[r.split],short(T.split[r.split])):T.split[r.split])}${row(lab(T,T.u.cross),crH(T,r.cross))}</dl>`;
  const read=`<div class="hdr"><div class="hdrh"><h2>${T.u.readH}</h2>${tools(T)}</div>
${det(bl(T)?typE(T,r.type):tN(T,r.type),bl(T)?`${typV(T,r.type)} · ${short(T.u.type)}`:short(T.u.type),typeB(T,r.type),'type',true)}
${det(bl(T)?autE(T,r.auth):aN(T,r.auth),bl(T)?`${autV(T,r.auth)} · ${short(T.u.auth)}`:short(T.u.auth),P(a[2]),'auth',true)}
${det(bl(T)?`Profile ${r.profile}`:`${short(T.u.profile)} ${r.profile}`,bl(T)?`${lnE(T,...r.profile.split('/').map(Number))} · ${lnV(T,r.profile)}`:profN(T,r.profile),P(profT(T,r.profile)),'prof')}
${det(bl(T)?E().split[r.split]:T.split[r.split],bl(T)?`${short(T.split[r.split])} · ${short(T.u.split)}`:short(T.u.split),P(T.splitT[r.split]),'split')}
${det(bl(T)?'Incarnation Cross':short(T.u.cross),bl(T)?`${E().angle[r.cross.angle][0]}, ${r.cross.gates.slice(0,2).join('/')} | ${r.cross.gates.slice(2).join('/')} · ${short(T.u.cross)}`:crN(T,r.cross),crossB(T,r.cross,l),'cross')}
${sec(T.u.chH,r.channels.length?chanItems(T,l,r.channels.map(c=>c.join('-'))):P(T.u.chNone))}
${sec(T.u.ceH,centerItems(T,r))}</div>`;
  const tb=table(T,H.PLANETS.map(id=>[id,gb(r.P[id].gate,r.P[id].line),gb(r.D[id].gate,r.D[id].line)]));
  return `<div class="hdw"><div class="hdc1">${H.chart(r,chT(T))}${legend(T)}<p class="hdn hdhint">${T.u.hint}</p></div><div class="hdc2">${facts}${sens}</div></div>
<div class="hdw rev"><div class="hdc2"><h3 class="hdh">${T.u.actH}</h3>${tb}<p class="hdn note fine">${T.u.actN(dt(r.dms,o))}</p><div class="hdr">${sec(T.u.gaH,gateItems(T,r,o,gates))}</div></div><div class="hdc1">${read}</div></div>`;
}
// s: kết quả dayScan -> lá "chung" chỉ gồm phần đứng yên cả ngày
function dayChart(s){
  const acts={},def={},maybe={};s.gates.forEach(g=>acts[g]={p:[],d:[]});
  s.gatesP.forEach(g=>acts[g].p.push(''));s.gatesD.forEach(g=>acts[g].d.push(''));
  // cổng luôn có mặt nhưng lúc ở phần ý thức, lúc ở phần vô thức: vẽ cả hai màu
  Object.values(acts).forEach(a=>{if(!a.p.length&&!a.d.length){a.p.push('');a.d.push('');}});
  s.def.forEach(k=>def[k]=true);H.CK.forEach(k=>{if(!def[k]&&!s.open.includes(k))maybe[k]=true;});
  return {acts,def,maybe,channels:s.channels.map(c=>c.split('-').map(Number))};
}
function viewDay(s,o){
  const T=tx(o.lang),l=L2(o.lang),r=dayChart(s),end=s.step*6e4;
  const pc=e=>{const p=e.share*100;return p<1?'<1':String(Math.round(p));};
  const runs=e=>e.runs.map(([a,b])=>`${hm(a,o)}–${hm(b+end-6e4,o)}`).join(', ');
  const sure=[],vary=[];
  Object.keys(VAL).forEach(k=>{const t=s.T[k],n=T.u[k];if(t.length===1)sure.push(row(lab(T,n),k==='type'&&bl(T)?v2(typE(T,t[0].r.type),typV(T,t[0].r.type)):k==='auth'&&bl(T)?v2(autE(T,t[0].r.auth),autV(T,t[0].r.auth)):k==='split'&&bl(T)?v2(E().split[t[0].r.split],short(T.split[t[0].r.split])):k==='cross'?crH(T,t[0].r.cross):VAL[k](T,t[0].r)));
    else{const top=t.slice(0,k==='cross'?3:5);vary.push(`<div class="hdv"><h4>${n}</h4><ul>${top.map(e=>`<li><b>${short(VAL[k](T,e.r))}</b><span class="bar"><i style="width:${Math.max(2,e.share*100)}%"></i></span><small>${T.u.share(pc(e))}${e.runs.length<=3?': '+runs(e):''}</small></li>`).join('')}</ul>${t.length>top.length?`<p class="hdn">${cap(T.u.unkMore(t.length-top.length))}</p>`:''}</div>`);}});
  const one=k=>s.T[k].length===1?s.T[k][0].r:null,rd=[];
  let x;if((x=one('type')))rd.push(det(bl(T)?typE(T,x.type):tN(T,x.type),bl(T)?`${typV(T,x.type)} · ${short(T.u.type)}`:short(T.u.type),typeB(T,x.type),'type',true));
  if((x=one('auth')))rd.push(det(bl(T)?autE(T,x.auth):aN(T,x.auth),bl(T)?`${autV(T,x.auth)} · ${short(T.u.auth)}`:short(T.u.auth),P(T.auths[x.auth][2]),'auth',true));
  if((x=one('profile')))rd.push(det(bl(T)?`Profile ${x.profile}`:`${short(T.u.profile)} ${x.profile}`,bl(T)?`${lnE(T,...x.profile.split('/').map(Number))} · ${lnV(T,x.profile)}`:profN(T,x.profile),P(profT(T,x.profile)),'prof'));
  if((x=one('split')))rd.push(det(bl(T)?E().split[x.split]:T.split[x.split],bl(T)?`${short(T.split[x.split])} · ${short(T.u.split)}`:short(T.u.split),P(T.splitT[x.split]),'split'));
  if((x=one('cross')))rd.push(det(bl(T)?'Incarnation Cross':short(T.u.cross),bl(T)?`${E().angle[x.cross.angle][0]}, ${x.cross.gates.slice(0,2).join('/')} | ${x.cross.gates.slice(2).join('/')} · ${short(T.u.cross)}`:crN(T,x.cross),crossB(T,x.cross,l),'cross'));
  const ce=centerItems(T,r),gs=s.gates.slice().sort((a,b)=>a-b);
  const q=Object.assign({},r,{P:{},D:{}});// không ghi hào vì hào có thể đổi trong ngày
  const gi=gs.map(g=>{const h=gateHead(T,g,o);return det(bl(T)?`${g} ${h.e}`:`${g} ${h.k}`,bl(T)?`${h.k}${h.h?' · '+h.h:''}`:h.h,P(H.text.GATES[g][l][1]),'ga'+g);}).join('');
  const ch=`<em>${T.u.changes}</em>`;
  const tb=table(T,s.planets.map(p=>[p.id,p.p?gb(p.p):ch,p.d?gb(p.d):ch]));
  return `<p class="hdunk">${T.u.unk}</p><div class="hdw"><div class="hdc1">${H.chart(q,chT(T))}${legend(T,true)}<p class="hdn hdhint">${T.u.unkChart}</p></div><div class="hdc2"><h3 class="hdh">${T.u.sure}</h3>${sure.length?`<dl class="hdk">${sure.join('')}</dl>`:P(T.u.none)}${vary.length?`<h3 class="hdh">${T.u.vary}</h3>${vary.join('')}`:''}</div></div>
<div class="hdw rev"><div class="hdc2"><h3 class="hdh">${T.u.actH}</h3>${tb}<div class="hdr">${sec(T.u.unkGate,gi)}</div></div><div class="hdc1"><div class="hdr"><div class="hdrh"><h2>${T.u.readH}</h2>${tools(T)}</div>${rd.join('')}${s.channels.length?sec(T.u.chH,chanItems(T,l,s.channels)):''}${ce?sec(T.u.ceH,ce):''}</div></div></div>`;
}
// nội dung hộp thoại khi chạm cổng hoặc trung tâm: {title, sub, html}
function sheet(kind,key,r,o){
  const T=tx(o.lang),l=L2(o.lang);
  if(kind==='c'){const st=cls(r,key),b=st==='may'?P(T.cd[key][0])+P(T.cd[key][1]):P(T.cd[key][st==='def'?0:1]);return {title:cN(T,key),sub:`${T.u.center}, ${T.u[st]}`,html:`<div class="lgs">${b}</div>`};}
  const g=+key,h=gateHead(T,g,o),on=new Set(r.channels.map(c=>c.join('-')));
  const cs=H.CHANNELS.filter(c=>c.includes(g)).map(c=>{const id=c.join('-'),x=c[0]===g?c[1]:c[0];return on.has(id)?T.u.gateFull(`${id} (${H.text.CH[id][l][0]})`):!r.maybe?T.u.gateHalf(x):'';}).filter(Boolean);
  const a=r.acts[g],w=a&&!r.maybe?[...a.p.map(i=>`${T.planets[i]}, ${T.u.p.toLowerCase()}, ${T.u.line} ${r.P[i].line}: ${T.lines[r.P[i].line][1]}`),...a.d.map(i=>`${T.planets[i]}, ${T.u.d.toLowerCase()}, ${T.u.line} ${r.D[i].line}: ${T.lines[r.D[i].line][1]}`)]:[];
  return {title:`${h.t}: ${h.k}`,sub:cap([h.h,T.u.gateIn(T.centers[H.GC[g]])].filter(Boolean).join(', ')),html:`<div class="lgs">${P(H.text.GATES[g][l][1])}${w.length?`<ul class="hdw2">${w.map(x=>`<li>${x}.</li>`).join('')}</ul>`:''}${cs.length?`<p class="n">${cs.join(' ')}</p>`:''}</div>`};
}
// chữ để chép sang ứng dụng AI
function ask(r,o,when){
  const T=tx(o.lang),l=L2(o.lang),en=l==='en',ln=S=>H.PLANETS.map(i=>`${T.planets[i]} ${S[i].gate}.${S[i].line}`).join(', ');
  const body=`${T.u.type}: ${tN(T,r.type)}\n${T.u.auth}: ${aN(T,r.auth)}\n${T.u.profile}: ${r.profile}\n${T.u.split}: ${T.split[r.split]}\n${T.u.cross}: ${crN(T,r.cross)}\n${T.u.legDef}: ${H.CK.filter(k=>r.def[k]).map(k=>cN(T,k)).join(', ')||'0'}\n${T.u.legOpen}: ${H.CK.filter(k=>!r.def[k]).map(k=>cN(T,k)).join(', ')||'0'}\n${T.u.chH}: ${r.channels.map(c=>c.join('-')).join(', ')||'0'}\n${T.u.pl}: ${ln(r.P)}\n${T.u.dl}: ${ln(r.D)}`;
  return en?`You know Human Design well. The data below was already calculated by software. Use it as it is and do not recalculate gates or lines.\n\nPlease give me an overview of how I work, decide and rest, based on this data.\n\nSay which type, center, channel or gate each point comes from. Treat it as something to reflect on, not a certainty.\n\nHUMAN DESIGN${when?'\n'+when:''}\n${body}`
   :`Bạn là người am hiểu Human Design. Dưới đây là thông số đã được tính sẵn bằng phần mềm. Hãy dùng đúng các thông số này, không tự tính lại cổng hay hào.\n\nHãy cho tôi cái nhìn tổng quan về cách tôi làm việc, ra quyết định và nghỉ ngơi, dựa trên các thông số này.\n\nKhi trả lời: viết bằng tiếng Việt, nói rõ mỗi ý dựa vào loại hình, trung tâm, kênh hoặc cổng nào, và coi đây là gợi ý để tự ngẫm, không phải điều chắc chắn.\n\nHUMAN DESIGN${when?'\n'+when:''}\n${body}`;
}
Object.assign(H,{view,viewDay,dayChart,sheet,ask});
})(typeof window!=='undefined'?window:globalThis);
