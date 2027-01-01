// Swiss Ephemeris (WASM) cho trang Lập bản đồ sao.
// Thư viện: swisseph-wasm 0.1.0 (Swiss Ephemeris 2.10.03, Astrodienst AG), giấy phép AGPL-3.0 / thương mại.
(function(root){
const mod=x=>((x%360)+360)%360;
const FL=2|256; // SEFLG_SWIEPH | SEFLG_SPEED
const PL=[["Sun",0,"Mặt Trời","☉"],["Moon",1,"Mặt Trăng","☽"],["Mercury",2,"Thủy","☿"],["Venus",3,"Kim","♀"],["Mars",4,"Hỏa","♂"],
 ["Jupiter",5,"Mộc","♃"],["Saturn",6,"Thổ","♄"],["Uranus",7,"Thiên Vương","♅"],["Neptune",8,"Hải Vương","♆"],["Pluto",9,"Diêm Vương","♇"]];
const HS={placidus:"P",whole:"W",equal:"A"};
let M=null,xx=0,serr=0,cp=0,am=0;
const api={ready:false,failed:false,version:"",status:"Đang tải Swiss Ephemeris…"};
function calc(jd,ipl){
  const r=M._swe_calc_ut(jd,ipl,FL,xx,serr);
  if(r<0)return {err:M.UTF8ToString(serr)};
  const b=xx>>3,H=M.HEAPF64;
  return {lon:H[b],lat:H[b+1],speed:H[b+3],moshier:!!(r&4)};
}
api.init=async function(onStatus){
  const say=s=>{api.status=s;if(onStatus)onStatus(s);};
  try{
    const base=document.baseURI;
    const S=(await import(new URL("swisseph.js",base).href)).default;
    // Dữ liệu lịch thiên văn (sepl/semo/seas_18.se1…) đóng gói dạng base64 trong swisseph-data.txt
    const res=await fetch(new URL("swisseph-data.txt",base).href);if(!res.ok)throw new Error("data");
    let txt;
    if(res.body&&res.body.getReader){const rd=res.body.getReader(),dec=new TextDecoder(),parts=[];let got=0;
      for(;;){const {done,value}=await rd.read();if(done)break;got+=value.length;parts.push(dec.decode(value,{stream:true}));say(`Đang tải Swiss Ephemeris… ${Math.round(got/1024)} KB`);}
      parts.push(dec.decode());txt=parts.join("");}
    else txt=await res.text();
    const bin=atob(txt.trim()),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);
    M=await S({locateFile:f=>new URL(f,base).href,print:()=>{},printErr:()=>{},getPreloadedPackage:()=>buf.buffer});
    M.ccall("swe_set_ephe_path",null,["string"],["/sweph"]);
    xx=M._malloc(6*8);serr=M._malloc(256);cp=M._malloc(13*8);am=M._malloc(10*8);
    const v=M._malloc(64);M._swe_version(v);api.version=M.UTF8ToString(v);M._free(v);
    api.ready=true;say("Swiss Ephemeris "+api.version);
  }catch(e){api.failed=true;say("Không tải được Swiss Ephemeris, trang đang tính bằng Astronomy Engine.");}
  return api.ready;
};
// o: {y,m,d,hh,mm,tz,lat,lon,sys,node:'true'|'mean',lilith:'mean'|'true'}; o.ut (ms UTC) nếu có thì thay cho ngày giờ
api.compute=function(o){
  const C=root.AstroCore;
  const utc=o.ut!=null?new Date(o.ut):new Date(Date.UTC(o.y,o.m-1,o.d,o.hh,o.mm,0)-o.tz*3600000);
  const hr=utc.getUTCHours()+utc.getUTCMinutes()/60+utc.getUTCSeconds()/3600+utc.getUTCMilliseconds()/3600000;
  const jd=M._swe_julday(utc.getUTCFullYear(),utc.getUTCMonth()+1,utc.getUTCDate(),hr,1);
  const notes=[];let moshier=false;
  // nhà
  let hr2=M._swe_houses_ex(jd,0,o.lat,o.lon,HS[o.sys].charCodeAt(0),cp,am);
  if(hr2<0&&o.sys==="placidus")notes.push("Placidus không tính được ở vĩ độ này, Swiss Ephemeris tự chuyển sang Porphyry.");
  const c=new Array(13),H=M.HEAPF64,cb=cp>>3,ab=am>>3;
  for(let i=1;i<=12;i++)c[i]=H[cb+i];
  const asc=H[ab],mc=H[ab+1],vx=H[ab+3];
  const pts=[];
  for(const [id,n,vi,g] of PL){const r=calc(jd,n);if(r.err){notes.push(vi+": "+r.err);continue;}moshier=moshier||r.moshier;pts.push({id,vi,g,lon:r.lon,retro:r.speed<0,kind:"planet",speed:r.speed});}
  const ch=calc(jd,15);
  if(ch.err)notes.push("Chiron chỉ tính được cho năm 1800 đến 2399 trong trang này.");
  else pts.push({id:"Chiron",vi:"Chiron",g:"⚷",lon:ch.lon,retro:ch.speed<0,kind:"planet",small:true,speed:ch.speed});
  const tn=o.node!=="mean",nd=calc(jd,tn?11:10);
  if(!nd.err){const L=tn?"thực":"trung bình";
    pts.push({id:"Node",vi:`La Hầu (${L})`,g:"☊",lon:nd.lon,retro:nd.speed<0,kind:"point",speed:nd.speed});
    pts.push({id:"SNode",vi:`Kế Đô (${L})`,g:"☋",lon:mod(nd.lon+180),retro:nd.speed<0,kind:"point"});}
  const tl=o.lilith==="true",li=calc(jd,tl?13:12);
  if(!li.err)pts.push({id:"Lilith",vi:`Lilith (${tl?"thực":"trung bình"})`,g:"⚸",lon:li.lon,retro:li.speed<0,kind:"point",speed:li.speed});
  pts.push({id:"ASC",vi:"ASC",g:"Asc",lon:asc,retro:false,kind:"angle"});
  pts.push({id:"MC",vi:"MC",g:"MC",lon:mc,retro:false,kind:"angle"});
  const sun=pts.find(p=>p.id==="Sun").lon,moon=pts.find(p=>p.id==="Moon").lon;
  const day=C.houseOf(sun,c)>=7;
  pts.push({id:"Fortune",vi:"Điểm May Mắn",g:"⊗",lon:day?mod(asc+moon-sun):mod(asc+sun-moon),retro:false,kind:"point"});
  if(isFinite(vx))pts.push({id:"Vertex",vi:"Vertex",g:"Vx",lon:mod(vx),retro:false,kind:"point"});
  for(const p of pts)p.house=C.houseOf(p.lon,c);
  if(moshier)notes.push("Ngày này nằm ngoài tệp lịch thiên văn có sẵn (1800 đến 2399), Swiss Ephemeris tự chuyển sang công thức Moshier, sai số chỉ vài giây góc.");
  return {pts,cusps:c,asc,mc,aspects:C.aspectsOf(pts),utc,jd,notes,engine:"Swiss Ephemeris "+api.version};
};
// Kinh độ một thiên thể tại thời điểm UTC ms (dùng để tìm ngày góc transit chính xác)
const IPL={Sun:0,Moon:1,Mercury:2,Venus:3,Mars:4,Jupiter:5,Saturn:6,Uranus:7,Neptune:8,Pluto:9,Chiron:15};
api.lonAt=function(ms,id,o){
  let n=IPL[id];
  if(id==="Node")n=o&&o.node==="mean"?10:11;
  if(id==="Lilith")n=o&&o.lilith==="true"?13:12;
  if(n===undefined||!M)return NaN;
  const r=calc(ms/864e5+2440587.5,n);return r.err?NaN:r.lon;
};
// Xích kinh, xích vĩ biểu kiến (độ) và giờ sao Greenwich (độ), dùng cho astrocartography
api.equ=function(ms,id){const r=M._swe_calc_ut(ms/864e5+2440587.5,IPL[id],2|2048,xx,serr);if(r<0)return null;const b=xx>>3;return {ra:M.HEAPF64[b],dec:M.HEAPF64[b+1]};};
api.gst=ms=>M._swe_sidtime(ms/864e5+2440587.5)*15;
// Độ nghiêng hoàng đạo thật (true obliquity) tại thời điểm UTC ms
api.eps=function(ms){const r=M._swe_calc_ut(ms/864e5+2440587.5,-1,2,xx,serr);return r<0?NaN:M.HEAPF64[xx>>3];};
// Nhà từ RAMC (dùng cho ASC, MC và nhà tiến trình). Placidus lỗi gần vùng cực thì Swiss Ephemeris tự dùng Porphyry.
api.housesArmc=function(armc,lat,eps,sys){
  const r=M._swe_houses_armc(armc,lat,eps,HS[sys].charCodeAt(0),cp,am);
  const H=M.HEAPF64,cb=cp>>3,ab=am>>3,c=new Array(13);for(let i=1;i<=12;i++)c[i]=H[cb+i];
  return {cusps:c,asc:H[ab],mc:H[ab+1],porph:r<0&&sys==="placidus"};
};
root.SweCore=api;
})(typeof window!=="undefined"?window:globalThis);
