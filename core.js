(function(root){
const D2R=Math.PI/180, R2D=180/Math.PI;
const mod=x=>((x%360)+360)%360;
const SIGNS=["Bạch Dương","Kim Ngưu","Song Tử","Cự Giải","Sư Tử","Xử Nữ","Thiên Bình","Bọ Cạp","Nhân Mã","Ma Kết","Bảo Bình","Song Ngư"];
const GLYPH_SIGN=["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];
const BODIES=[
 {id:"Sun",vi:"Mặt Trời",g:"☉"},{id:"Moon",vi:"Mặt Trăng",g:"☽"},{id:"Mercury",vi:"Thủy",g:"☿"},
 {id:"Venus",vi:"Kim",g:"♀"},{id:"Mars",vi:"Hỏa",g:"♂"},{id:"Jupiter",vi:"Mộc",g:"♃"},
 {id:"Saturn",vi:"Thổ",g:"♄"},{id:"Uranus",vi:"Thiên Vương",g:"♅"},{id:"Neptune",vi:"Hải Vương",g:"♆"},
 {id:"Pluto",vi:"Diêm Vương",g:"♇"}];
function lonOf(A,body,time){
  const v=A.GeoVector(A.Body[body],time,true);
  const r=A.RotateVector(A.Rotation_EQJ_ECT(time),v);
  return mod(A.SphereFromVector(r).lon);
}
function tcent(time){return (time.tt-0)/36525;} // time.tt = days since J2000 (TT)
function meanNode(T){return mod(125.0445479-1934.1362891*T+0.0020754*T*T);}
function meanLilith(T){return mod(83.3532465+4069.0137287*T-0.0103200*T*T+180);}
// longitude on ecliptic from RA (equator point) for Placidus
function raToLon(ra,eps){return mod(Math.atan2(Math.sin(ra*D2R),Math.cos(ra*D2R)*Math.cos(eps*D2R))*R2D);}
function decOfRa(ra,eps){return Math.atan(Math.tan(eps*D2R)*Math.sin(ra*D2R))*R2D;}
function semiArc(dec,lat){
  const x=-Math.tan(lat*D2R)*Math.tan(dec*D2R);
  if(x>=1)return 0; if(x<=-1)return 180;
  return Math.acos(x)*R2D;
}
function placidus(ramc,lat,eps){
  const cusp={};
  const cfg={11:[1/3,'d'],12:[2/3,'d'],2:[1/3,'n'],3:[2/3,'n']};
  for(const h of [11,12,2,3]){
    const [f,t]=cfg[h]; let ra=mod(ramc+(t==='d'?30*(h===11?1:2):(h===2?120:150)));
    for(let i=0;i<60;i++){
      const dec=decOfRa(ra,eps), H=semiArc(dec,lat);
      const nra= t==='d'? ramc+f*H : ramc+H+f*(180-H);
      const n=mod(nra); if(Math.abs(((n-ra+540)%360)-180)<1e-9){ra=n;break;} ra=n;
    }
    cusp[h]=raToLon(ra,eps);
  }
  return cusp;
}
function houses(A,time,lat,lon,sys){
  const eps=A.e_tilt(time).tobl;
  const ramc=mod((A.SiderealTime(time)*15)+lon);
  const mc=mod(Math.atan2(Math.sin(ramc*D2R),Math.cos(ramc*D2R)*Math.cos(eps*D2R))*R2D);
  let asc=mod(Math.atan2(Math.cos(ramc*D2R),-(Math.sin(ramc*D2R)*Math.cos(eps*D2R)+Math.tan(lat*D2R)*Math.sin(eps*D2R)))*R2D);
  // choose the ascendant on the eastern side (ASC is 0-180 ahead of MC)
  if(mod(asc-mc)>180) asc=mod(asc+180);
  const c=new Array(13);
  if(sys==='whole'){const s=Math.floor(asc/30)*30;for(let i=1;i<=12;i++)c[i]=mod(s+(i-1)*30);}
  else if(sys==='equal'){for(let i=1;i<=12;i++)c[i]=mod(asc+(i-1)*30);}
  else{
    const p=placidus(ramc,lat,eps);
    c[1]=asc;c[10]=mc;c[4]=mod(mc+180);c[7]=mod(asc+180);
    for(const h of [11,12,2,3]){c[h]=p[h];}
    c[5]=mod(c[11]+180);c[6]=mod(c[12]+180);c[8]=mod(c[2]+180);c[9]=mod(c[3]+180);
  }
  return {cusps:c,asc,mc,eps,ramc};
}
// Vertex: giao điểm phía tây của hoàng đạo với vòng tròn thẳng đứng đông tây. Bằng công thức Cung Mọc với RAMC + 180 độ và vĩ độ phụ.
function vertex(ramc,lat,eps,mc){
  const f=lat>=0?90-lat:-90-lat,r=(ramc+180)*D2R,e=eps*D2R;
  let v=mod(Math.atan2(Math.cos(r),-(Math.sin(r)*Math.cos(e)+Math.tan(f*D2R)*Math.sin(e)))*R2D);
  if(Math.abs(lat)<=eps){const d=((v-mc+540)%360+360)%360-180;if(d>0)v=mod(v+180);}
  return v;
}
function houseOf(x,c){
  for(let i=1;i<=12;i++){const a=c[i],b=c[i%12+1];const d=mod(b-a),e=mod(x-a);if(e<d)return i;}
  return 1;
}
const ASPECTS=[
 {k:"conj",vi:"Hợp",ang:0,orb:8,g:"☌",on:true,major:true},
 {k:"opp",vi:"Xung",ang:180,orb:8,g:"☍",on:true,major:true},
 {k:"tri",vi:"Tam hợp",ang:120,orb:7,g:"△",on:true,major:true},
 {k:"sq",vi:"Vuông",ang:90,orb:7,g:"□",on:true,major:true},
 {k:"sext",vi:"Lục hợp",ang:60,orb:5,g:"⚹",on:true,major:true},
 {k:"quinc",vi:"Quincunx",ang:150,orb:3,g:"⚻",on:true},
 {k:"ssext",vi:"Bán lục hợp",ang:30,orb:2,g:"⚺",on:false},
 {k:"ssq",vi:"Bán vuông",ang:45,orb:2,g:"∠",on:false},
 {k:"sesq",vi:"Vuông rưỡi",ang:135,orb:2,g:"⚼",on:false},
 {k:"quint",vi:"Ngũ phân",ang:72,orb:1.5,g:"Q",on:false},
 {k:"biq",vi:"Song ngũ phân",ang:144,orb:1.5,g:"bQ",on:false}];
// cfg: on[k] bật/tắt từng góc, orb[k] orb từng góc, lum cộng thêm khi có Mặt Trời/Mặt Trăng,
// pt orb tối đa cho điểm phụ (Chiron, Giao điểm, Lilith, PoF), ang orb tối đa cho ASC/MC
function defaultOrbs(){const on={},orb={};for(const s of ASPECTS){on[s.k]=s.on;orb[s.k]=s.orb;}return {on,orb,lum:0,pt:3,ang:3};}
const sepOf=(x,y)=>{let d=Math.abs(x-y)%360;return Math.min(d,360-d);};
function aspectsOf(pts,cfg){
  cfg=cfg||defaultOrbs();
  const asp=[];
  const major=pts.filter(p=>p.id!=='SNode');
  for(let i=0;i<major.length;i++)for(let j=i+1;j<major.length;j++){
    const a=major[i],b=major[j];
    if(a.kind==='angle'&&b.kind==='angle')continue;
    const df=sepOf(a.lon,b.lon);
    const lum=a.id==='Sun'||a.id==='Moon'||b.id==='Sun'||b.id==='Moon';
    const pointish=a.small||a.kind==='point'||b.small||b.kind==='point';
    const angle=a.kind==='angle'||b.kind==='angle';
    let best=null;
    for(const s of ASPECTS){
      if(!cfg.on[s.k])continue;
      let orb=+cfg.orb[s.k]||0; if(lum)orb+=+cfg.lum||0;
      if(pointish&&!lum)orb=Math.min(orb,+cfg.pt);
      if(angle)orb=Math.min(orb,+cfg.ang);
      const od=Math.abs(df-s.ang); if(od<=orb&&(!best||od<best.orb))best={a:a.id,b:b.id,asp:s,orb:od,max:orb};
    }
    if(!best)continue;
    // đang tiến (applying) hay đang tách (separating): so orb sau 1 phút theo tốc độ hiện tại
    if(isFinite(a.speed)&&isFinite(b.speed)&&(a.speed||b.speed)){
      const h=1/1440,od2=Math.abs(sepOf(a.lon+a.speed*h,b.lon+b.speed*h)-best.asp.ang);
      best.applying=od2<best.orb;
    }
    asp.push(best);
  }
  asp.sort((x,y)=>x.orb-y.orb);
  return asp;
}
// ===== Transit =====
const wrap180=x=>((x%360)+540)%360-180;
// tp: điểm transit, np: điểm gốc. to: orb transit {maj, min}; cfg.on dùng chung để bật/tắt loại góc
function transitAspects(tp,np,cfg,to){
  cfg=cfg||defaultOrbs();to=to||{maj:2,min:1};
  const out=[];
  for(const a of tp)for(const b of np){
    const df=sepOf(a.lon,b.lon);let best=null;
    for(const s of ASPECTS){
      if(!cfg.on[s.k])continue;
      const orb=s.major?+to.maj:+to.min,od=Math.abs(df-s.ang);
      if(od<=orb&&(!best||od<best.orb))best={t:a.id,n:b.id,asp:s,orb:od,max:orb};
    }
    if(!best)continue;
    if(isFinite(a.speed)&&a.speed){const h=1/1440;best.applying=Math.abs(sepOf(a.lon+a.speed*h,b.lon)-best.asp.ang)<best.orb;}
    out.push(best);
  }
  out.sort((x,y)=>x.orb-y.orb);
  return out;
}
// Thời điểm góc chính xác gần nhất. lonAt(ms) -> kinh độ transit; nl: kinh độ gốc; ang: góc; t0: ms hiện tại
// step, max tính bằng ngày. Quét lần lượt ra hai phía, gặp chỗ đổi dấu thì chia đôi.
function exactTime(lonAt,nl,ang,t0,step,max){
  const l0=lonAt(t0);if(!isFinite(l0))return null;
  const cands=ang===0||ang===180?[mod(nl+ang)]:[mod(nl+ang),mod(nl-ang)];
  const tg=cands.reduce((b,c)=>Math.abs(wrap180(l0-c))<Math.abs(wrap180(l0-b))?c:b);
  const f=t=>wrap180(lonAt(t)-tg),D=864e5,h=step*D;
  const cross=(a,b)=>(a<=0&&b>=0||a>=0&&b<=0)&&Math.abs(a-b)<90;
  const bis=(a,b,fa)=>{for(let i=0;i<60&&b-a>20000;i++){const m=(a+b)/2,fm=f(m);if(cross(fa,fm))b=m;else{a=m;fa=fm;}}return (a+b)/2;};
  const v0=f(t0);if(v0===0)return t0;
  let tf=t0,vf=v0,tb=t0,vb=v0;
  for(let k=1;k*step<=max;k++){
    const t1=t0+k*h,v1=f(t1);if(cross(vf,v1))return bis(tf,t1,vf);tf=t1;vf=v1;
    const t2=t0-k*h,v2=f(t2);if(cross(v2,vb))return bis(t2,tb,v2);tb=t2;vb=v2;
  }
  return null;
}
// Kinh độ một thiên thể bằng Astronomy Engine (La Hầu, Lilith bản mean; không có Chiron)
function epsAt(A,ms){return A.e_tilt(A.MakeTime(new Date(ms))).tobl;}
function lonAt(A,ms,id){
  const time=A.MakeTime(new Date(ms));
  if(id==='Node')return meanNode(tcent(time));
  if(id==='Lilith')return meanLilith(tcent(time));
  if(BODIES.some(b=>b.id===id))return lonOf(A,id,time);
  return NaN;
}
// ===== Synastry =====
// pa: điểm của người A, pb: điểm của người B. so: orb synastry {maj, min, lum, pt, ang}; cfg.on dùng chung để bật/tắt loại góc
function synAspects(pa,pb,cfg,so){
  cfg=cfg||defaultOrbs();so=so||{maj:6,min:2,lum:1,pt:3,ang:4};
  const out=[];
  for(const a of pa)for(const b of pb){
    const df=sepOf(a.lon,b.lon);
    const lum=a.id==='Sun'||a.id==='Moon'||b.id==='Sun'||b.id==='Moon';
    const pointish=a.small||a.kind==='point'||b.small||b.kind==='point';
    const angle=a.kind==='angle'||b.kind==='angle';
    let best=null;
    for(const s of ASPECTS){
      if(!cfg.on[s.k])continue;
      let orb=s.major?+so.maj:+so.min;if(lum)orb+=+so.lum||0;
      if(pointish&&!lum)orb=Math.min(orb,+so.pt);
      if(angle)orb=Math.min(orb,+so.ang);
      const od=Math.abs(df-s.ang);if(od<=orb&&(!best||od<best.orb))best={a:a.id,b:b.id,asp:s,orb:od,max:orb};
    }
    if(best)out.push(best);
  }
  // cùng một cặp thiên thể tạo góc theo cả hai chiều (ví dụ Kim A với Hỏa B và Hỏa A với Kim B)
  const ks=new Set(out.map(x=>x.a+'|'+x.b));
  for(const x of out)if(x.a!==x.b&&ks.has(x.b+'|'+x.a))x.both=true;
  out.sort((x,y)=>x.orb-y.orb);
  return out;
}
// ===== Solar return =====
// Thời điểm (ms UTC) Mặt Trời trở về đúng kinh độ target, tìm quanh ms0 bằng phương pháp Newton.
// lonAt(ms) -> kinh độ biểu kiến của Mặt Trời. Trả null nếu không hội tụ trong khoảng ±5 ngày.
function solarReturn(lonAt,target,ms0){
  let t=ms0;
  for(let i=0;i<40;i++){
    const l=lonAt(t);if(!isFinite(l))return null;
    const d=wrap180(target-l);
    if(Math.abs(d)<2e-7)break;
    const sp=wrap180(lonAt(t+36e5)-l)/36e5;if(!(sp>0))return null;
    t+=d/sp;
  }
  return Math.abs(t-ms0)<5*864e5?t:null;
}
// ===== Progressed (secondary progression: một ngày sau khi sinh ứng với một năm tuổi) =====
const TROP=365.24219;
// thời điểm tiến trình (ms UTC) ứng với ngày cần xem t, sinh lúc b
function progMs(b,t){return b+(t-b)/TROP;}
function ageYears(b,t){return (t-b)/(TROP*864e5);}
const raOf=(lon,eps)=>mod(Math.atan2(Math.sin(lon*D2R)*Math.cos(eps*D2R),Math.cos(lon*D2R))*R2D);
// RAMC tiến trình. m: 'sara' solar arc theo xích kinh, 'naibod' 0°59'08" mỗi năm theo xích kinh, 'salon' solar arc theo kinh độ
// n: {ramc0, mc0, sun0, eps0} của lá gốc; sunP, epsP: Mặt Trời tiến trình và độ nghiêng hoàng đạo lúc tiến trình; age: tuổi (năm)
function progRamc(m,n,sunP,epsP,age){
  if(m==='naibod')return mod(n.ramc0+age*0.98564733);
  if(m==='salon')return raOf(mod(n.mc0+mod(sunP-n.sun0)),epsP);
  return mod(n.ramc0+mod(raOf(sunP,epsP)-raOf(n.sun0,n.eps0)));
}
// Nhà từ RAMC (Astronomy Engine). Placidus không tính được gần vùng cực thì dùng Porphyry như Swiss Ephemeris.
function housesArmc(ramc,lat,eps,sys){
  const mc=raToLon(ramc,eps);
  let asc=mod(Math.atan2(Math.cos(ramc*D2R),-(Math.sin(ramc*D2R)*Math.cos(eps*D2R)+Math.tan(lat*D2R)*Math.sin(eps*D2R)))*R2D);
  if(mod(asc-mc)>180)asc=mod(asc+180);
  const c=new Array(13);let porph=false;
  if(sys==='whole'){const s=Math.floor(asc/30)*30;for(let i=1;i<=12;i++)c[i]=mod(s+(i-1)*30);}
  else if(sys==='equal'){for(let i=1;i<=12;i++)c[i]=mod(asc+(i-1)*30);}
  else{
    c[1]=asc;c[10]=mc;c[4]=mod(mc+180);c[7]=mod(asc+180);
    if(Math.abs(lat)>=90-eps){porph=true;const a=mod(asc-mc),b=mod(mc+180-asc);c[11]=mod(mc+a/3);c[12]=mod(mc+2*a/3);c[2]=mod(asc+b/3);c[3]=mod(asc+2*b/3);}
    else{const p=placidus(ramc,lat,eps);for(const h of [11,12,2,3])c[h]=p[h];}
    c[5]=mod(c[11]+180);c[6]=mod(c[12]+180);c[8]=mod(c[2]+180);c[9]=mod(c[3]+180);
  }
  return {cusps:c,asc,mc,porph};
}
// Lúc kinh độ f(t) đi qua target, tìm từ t0 về một phía (dir = 1 hoặc -1). step, max tính bằng ngày.
function crossTime(f,target,t0,step,max,dir){
  const g=t=>wrap180(f(t)-target),D=864e5,sg=(a,b)=>(a<=0&&b>=0||a>=0&&b<=0)&&Math.abs(a-b)<90;
  let ta=t0,ga=g(t0);if(!isFinite(ga))return null;
  for(let k=1;k*step<=max;k++){
    const tb=t0+dir*k*step*D,gb=g(tb);
    if(sg(ga,gb)){let lo=ta,hi=tb,gl=ga;for(let i=0;i<60&&Math.abs(hi-lo)>6e4;i++){const mi=(lo+hi)/2,gm=g(mi);if(sg(gl,gm))hi=mi;else{lo=mi;gl=gm;}}return (lo+hi)/2;}
    ta=tb;ga=gb;
  }
  return null;
}
function compute(A,o){
  // o: {y,m,d,hh,mm,tz,lat,lon,sys}
  // o.ut (ms UTC) nếu có thì dùng trực tiếp, chính xác đến mili giây (solar return)
  const utc=o.ut!=null?new Date(o.ut):new Date(Date.UTC(o.y,o.m-1,o.d,o.hh,o.mm,0)-o.tz*3600000);
  const time=A.MakeTime(utc), t2=A.MakeTime(new Date(utc.getTime()+3600000));
  const T=tcent(time);
  const hs=houses(A,time,o.lat,o.lon,o.sys);
  const pts=[];
  for(const b of BODIES){
    const l=lonOf(A,b.id,time), l2=lonOf(A,b.id,t2);
    const dl=((l2-l+540)%360)-180,retro=dl<0;
    pts.push({id:b.id,vi:b.vi,g:b.g,lon:l,retro,kind:'planet',speed:dl*24});
  }
  const nn=meanNode(T);
  pts.push({id:'Node',vi:'La Hầu (trung bình)',g:'☊',lon:nn,retro:true,kind:'point',speed:-0.05295});
  pts.push({id:'SNode',vi:'Kế Đô (trung bình)',g:'☋',lon:mod(nn+180),retro:true,kind:'point'});
  pts.push({id:'Lilith',vi:'Lilith (trung bình)',g:'⚸',lon:meanLilith(T),retro:false,kind:'point',speed:0.11140});
  pts.push({id:'ASC',vi:'ASC',g:'Asc',lon:hs.asc,retro:false,kind:'angle'});
  pts.push({id:'MC',vi:'MC',g:'MC',lon:hs.mc,retro:false,kind:'angle'});
  const sun=pts[0].lon,moon=pts[1].lon;
  const day=houseOf(sun,hs.cusps)>=7;
  pts.push({id:'Fortune',vi:'Điểm May Mắn',g:'⊗',lon:day?mod(hs.asc+moon-sun):mod(hs.asc+sun-moon),retro:false,kind:'point'});
  pts.push({id:'Vertex',vi:'Vertex',g:'Vx',lon:vertex(hs.ramc,o.lat,hs.eps,hs.mc),retro:false,kind:'point'});
  for(const p of pts)p.house=houseOf(p.lon,hs.cusps);
  const asp=aspectsOf(pts);
  return {pts,cusps:hs.cusps,asc:hs.asc,mc:hs.mc,aspects:asp,utc,notes:[],engine:'Astronomy Engine'};
}
function fmt(x){const s=Math.floor(x/30),r=x%30;const dg=Math.floor(r);let mn=Math.floor((r-dg)*60);return {sign:SIGNS[s],glyph:GLYPH_SIGN[s],deg:dg,min:mn,text:`${dg}°${String(mn).padStart(2,'0')}' ${SIGNS[s]}`,si:s};}
const api={compute,solarReturn,progMs,ageYears,progRamc,housesArmc,crossTime,raOf,aspectsOf,transitAspects,synAspects,exactTime,lonAt,epsAt,wrap180,defaultOrbs,houseOf,fmt,SIGNS,GLYPH_SIGN,ASPECTS,BODIES};
if(typeof module!=='undefined')module.exports=api; else root.AstroCore=api;
})(typeof window!=='undefined'?window:globalThis);
