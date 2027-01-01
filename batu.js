// Bát Tự (tứ trụ) và âm lịch Việt Nam cho trang Lập bản đồ sao.
// Tiết khí, Sóc (trăng mới) tính bằng Astronomy Engine. Âm lịch theo giờ UTC+7, quy tắc lịch Việt Nam hiện hành.
(function(root){
const CAN=["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
const CHI=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
const HANH=["Mộc","Hỏa","Thổ","Kim","Thủy"];
const CAN_H=[0,0,1,1,2,2,3,3,4,4];
const CHI_H=[4,2,0,0,2,1,1,2,3,3,2,4];
// tàng can (can chính đứng đầu)
const TANG=[[9],[5,9,7],[0,2,4],[1],[4,1,9],[2,4,6],[3,5],[5,3,1],[6,8,4],[7],[4,7,3],[8,0]];
const NAPAM=["Hải Trung Kim","Lư Trung Hỏa","Đại Lâm Mộc","Lộ Bàng Thổ","Kiếm Phong Kim","Sơn Đầu Hỏa","Giản Hạ Thủy","Thành Đầu Thổ","Bạch Lạp Kim","Dương Liễu Mộc","Tuyền Trung Thủy","Ốc Thượng Thổ","Tích Lịch Hỏa","Tùng Bách Mộc","Trường Lưu Thủy","Sa Trung Kim","Sơn Hạ Hỏa","Bình Địa Mộc","Bích Thượng Thổ","Kim Bạch Kim","Phú Đăng Hỏa","Thiên Hà Thủy","Đại Dịch Thổ","Thoa Xuyến Kim","Tang Đố Mộc","Đại Khê Thủy","Sa Trung Thổ","Thiên Thượng Hỏa","Thạch Lựu Mộc","Đại Hải Thủy"];
const GIO=[["Tý","23h–1h"],["Sửu","1h–3h"],["Dần","3h–5h"],["Mão","5h–7h"],["Thìn","7h–9h"],["Tỵ","9h–11h"],["Ngọ","11h–13h"],["Mùi","13h–15h"],["Thân","15h–17h"],["Dậu","17h–19h"],["Tuất","19h–21h"],["Hợi","21h–23h"]];
const TIET=["Lập Xuân","Kinh Trập","Thanh Minh","Lập Hạ","Mang Chủng","Tiểu Thử","Lập Thu","Bạch Lộ","Hàn Lộ","Lập Đông","Đại Tuyết","Tiểu Hàn"];
const mod=(x,n)=>((x%n)+n)%n;
const idx60=(c,ch)=>{for(let i=0;i<60;i++)if(i%10===c&&i%12===ch)return i;return -1;};
const pillar=(c,ch)=>({c,ch,can:CAN[c],chi:CHI[ch],name:CAN[c]+" "+CHI[ch],napam:NAPAM[idx60(c,ch)>>1],hc:CAN_H[c],hb:CHI_H[ch],tang:TANG[ch]});
// thập thần của can s so với nhật chủ d
function thapThan(d,s){
  const ed=CAN_H[d],es=CAN_H[s],same=(d%2)===(s%2);
  if(ed===es)return same?"Tỷ Kiên":"Kiếp Tài";
  if(mod(ed+1,5)===es)return same?"Thực Thần":"Thương Quan";
  if(mod(ed+2,5)===es)return same?"Thiên Tài":"Chính Tài";
  if(mod(es+2,5)===ed)return same?"Thất Sát":"Chính Quan";
  return same?"Thiên Ấn":"Chính Ấn";
}
let A=null;
const sunLon=ms=>A.SunPosition(new Date(ms)).elon;
// số ngày Julius của ngày dương lịch (trưa)
function jdn(y,m,d){const a=Math.floor((14-m)/12),Y=y+4800-a,M=m+12*a-3;return d+Math.floor((153*M+2)/5)+365*Y+Math.floor(Y/4)-Math.floor(Y/100)+Math.floor(Y/400)-32045;}
const VN=7*3600e3,DAY=864e5;
const dayVN=ms=>Math.floor((ms+VN)/DAY); // số thứ tự ngày theo giờ UTC+7
const startVN=d=>d*DAY-VN;
const nmCache=new Map();
// ngày (UTC+7) của các lần trăng mới trong [ms0, ms1]
function newMoonsBetween(ms0,ms1){
  const out=[];let t=ms0;
  for(let i=0;i<20;i++){
    const r=A.SearchMoonPhase(0,new Date(t),40);if(!r)break;const ms=r.date.getTime();if(ms>ms1)break;
    out.push(dayVN(ms));t=ms+20*DAY;
  }
  return out;
}
// ngày bắt đầu tháng 11 âm của năm có Đông chí năm y
function month11(y){
  if(nmCache.has(y))return nmCache.get(y);
  const ws=A.SearchSunLongitude(270,new Date(Date.UTC(y,11,1)),40).date.getTime(),wd=dayVN(ws);
  const nms=newMoonsBetween(ws-35*DAY,ws+2*DAY).filter(d=>d<=wd);
  const r=nms[nms.length-1];nmCache.set(y,r);return r;
}
const sector=d=>Math.floor(sunLon(startVN(d))/30);
const yCache=new Map();
function lunarYearOf(ya){ // các tháng từ tháng 11 năm ya đến tháng 11 năm ya+1
  if(yCache.has(ya))return yCache.get(ya);
  const a=month11(ya),b=month11(ya+1);
  const starts=newMoonsBetween(startVN(a)-2*DAY,startVN(b)+2*DAY).filter(d=>d>=a&&d<=b);
  if(starts[0]!==a)starts.unshift(a);if(starts[starts.length-1]!==b)starts.push(b);
  const n=starts.length-1;let leap=-1;
  if(n===13){for(let i=1;i<13;i++){if(sector(starts[i])===sector(starts[i+1])){leap=i;break;}}}
  const months=[];let num=11,yr=ya;
  for(let i=0;i<n;i++){
    if(i===leap){months.push({start:starts[i],end:starts[i+1],m:months[i-1].m,y:months[i-1].y,leap:true});continue;}
    if(i>0){num++;if(num>12){num=1;yr=ya+1;}}
    months.push({start:starts[i],end:starts[i+1],m:num,y:yr,leap:false});
  }
  const r={months};yCache.set(ya,r);return r;
}
// ngày âm lịch của ngày dương (y,m,d)
function lunar(y,m,d){
  const D=Math.floor(Date.UTC(y,m-1,d)/DAY);
  let ya=y;if(D<month11(ya))ya--;
  let L=lunarYearOf(ya);if(D>=L.months[L.months.length-1].end){ya++;L=lunarYearOf(ya);}
  const mo=L.months.find(x=>D>=x.start&&D<x.end);
  return {d:D-mo.start+1,m:mo.m,y:mo.y,leap:mo.leap,big:(mo.end-mo.start)===30,yearName:CAN[mod(mo.y-4,10)]+" "+CHI[mod(mo.y-4,12)]};
}
// phương trình thời gian (phút), công thức NOAA
function eot(ms){
  const d=new Date(ms),start=Date.UTC(d.getUTCFullYear(),0,1),doy=(ms-start)/DAY;
  const g=2*Math.PI/365*(doy-0.5);
  return 229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
}
// giờ dùng để định trụ giờ/ngày: giờ đồng hồ (offSec) hoặc giờ mặt trời thật (theo kinh độ)
function basisMs(ms,o){return o.solar?ms+(o.lon*4+eot(ms))*60000:ms+o.off*1000;}
// tứ trụ tại thời điểm UTC ms. o: {off (giây, múi giờ đồng hồ), lon, solar:bool, tyMidnight:bool}
function pillars(ms,o){
  const b=basisMs(ms,o),bd=new Date(b);
  const hh=bd.getUTCHours()+bd.getUTCMinutes()/60+bd.getUTCSeconds()/3600;
  const hb=Math.floor(mod(hh+1,24)/2);
  let dayIdx=Math.floor(b/DAY); // ngày theo giờ đã chọn
  if(!o.tyMidnight&&hh>=23)dayIdx++;
  const dd=new Date(dayIdx*DAY),J=jdn(dd.getUTCFullYear(),dd.getUTCMonth()+1,dd.getUTCDate());
  const d60=mod(J+49,60),dc=d60%10,dch=d60%12;
  const hc=mod(dc*2+hb,10);
  // năm, tháng theo tiết khí (kinh độ Mặt Trời thật tại thời điểm UTC)
  const sl=sunLon(ms),mi=Math.floor(mod(sl-315,360)/30); // 0 = tháng Dần
  const u=new Date(ms);let Y=u.getUTCFullYear();const mon=u.getUTCMonth();
  if(mon<6&&mi>=10)Y--; // trước Lập Xuân: còn tháng Tý, Sửu của năm trước
  const yc=mod(Y-4,10),ych=mod(Y-4,12);
  const mc=mod(mod(yc*2+2,10)+mi,10),mch=mod(2+mi,12);
  const P={year:pillar(yc,ych),month:pillar(mc,mch),day:pillar(dc,dch),hour:pillar(hc,hb)};
  P.dm=dc;P.tiet=TIET[mi];P.hb=hb;P.solarHH=hh;P.basis=b;
  // đếm ngũ hành của 8 chữ (thiên can + địa chi)
  const cnt=[0,0,0,0,0];for(const k of ["year","month","day","hour"]){cnt[P[k].hc]++;cnt[P[k].hb]++;}
  P.count=cnt;P.missing=cnt.map((n,i)=>n?-1:i).filter(i=>i>=0);
  return P;
}
// khóa so sánh để biết trụ có đổi trong một khoảng không
const key=P=>P.year.name+"|"+P.month.name+"|"+P.day.name+"|"+P.hour.name;
// tìm lúc tứ trụ đổi giữa a và b (ms), chính xác đến 1 giây
function changeAt(a,b,o){
  const ka=key(pillars(a,o));if(ka===key(pillars(b,o)))return null;
  while(b-a>1000){const m=(a+b)/2;if(key(pillars(m,o))===ka)a=m;else b=m;}
  return b;
}

// ===== Phần lá số Bát Tự đầy đủ =====
const TS=["Trường Sinh","Mộc Dục","Quan Đới","Lâm Quan","Đế Vượng","Suy","Bệnh","Tử","Mộ","Tuyệt","Thai","Dưỡng"];
const TS_GOC=[11,6,2,9,2,9,5,0,8,3]; // chi Trường Sinh của 10 can (Mậu theo Bính, Kỷ theo Đinh)
// vòng 12 trường sinh của can c tại chi ch
function truongSinh(c,ch){return TS[c%2?mod(TS_GOC[c]-ch,12):mod(ch-TS_GOC[c],12)];}
// không vong theo trụ (tuần giáp)
function khongVong(c,ch){const i=idx60(c,ch),st=mod(i-i%10,12);return [mod(st+10,12),mod(st+11,12)];}
const TAMHOP=[[8,0,4],[2,6,10],[5,9,1],[11,3,7]]; // Thủy, Hỏa, Kim, Mộc
const TAMHOP_H=[4,1,3,0];
const nhom=ch=>TAMHOP.findIndex(g=>g.includes(ch));
// thần sát thường dùng, trả về danh sách {n, ch hoặc c, theo}: ch là chi có sao, c là thiên can có sao
const LOC=[2,3,5,6,5,6,8,9,11,0]; // Lộc của 10 can
function thanSat(P){
  const dc=P.day.c,yc=P.year.c,out=[];
  const QN=[[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[2,6],[3,5],[3,5]];
  QN[dc].forEach(ch=>out.push({n:"Thiên Ất Quý Nhân",ch,theo:"can ngày"}));
  out.push({n:"Văn Xương",ch:[5,6,8,9,8,9,11,0,2,3][dc],theo:"can ngày"});
  out.push({n:"Kim Dư",ch:mod(LOC[dc]+2,12),theo:"can ngày"});
  for(const [c,lbl] of [[dc,"can ngày"],[yc,"can năm"]]){
    out.push({n:"Lộc Thần",ch:LOC[c],theo:lbl});
    out.push({n:"Kình Dương",ch:mod(LOC[c]+(c%2?-1:1),12),theo:lbl});
  }
  for(const [k,lbl] of [["year","chi năm"],["day","chi ngày"]]){
    const g=nhom(P[k].ch);
    out.push({n:"Đào Hoa",ch:[9,3,6,0][g],theo:lbl});
    out.push({n:"Dịch Mã",ch:[2,8,11,5][g],theo:lbl});
    out.push({n:"Hoa Cái",ch:[4,10,1,7][g],theo:lbl});
    out.push({n:"Kiếp Sát",ch:[5,11,2,8][g],theo:lbl});
    out.push({n:"Tai Sát",ch:[6,0,3,9][g],theo:lbl});
  }
  const s=Math.floor(mod(P.year.ch+1,12)/3);
  out.push({n:"Cô Thần",ch:[2,5,8,11][s],theo:"chi năm"});
  out.push({n:"Quả Tú",ch:[10,1,4,7][s],theo:"chi năm"});
  const m=P.month.ch,TD=[["ch",5],["c",6],["c",3],["ch",8],["c",8],["c",7],["ch",11],["c",0],["c",9],["ch",2],["c",2],["c",1]][m];
  out.push({n:"Thiên Đức",[TD[0]]:TD[1],theo:"chi tháng"});
  out.push({n:"Nguyệt Đức",c:[8,2,6,0][nhom(m)],theo:"chi tháng"});
  khongVong(P.day.c,P.day.ch).forEach(ch=>out.push({n:"Không Vong",ch,theo:"trụ ngày"}));
  return out;
}
// sao có ở trụ x không (theo chi, hoặc theo thiên can với Thiên Đức, Nguyệt Đức)
const coSao=(t,x)=>t.c!=null?t.c===x.c:t.ch===x.ch;
// thai nguyên: can tháng tiến 1, chi tháng tiến 3
const thaiNguyen=P=>pillar(mod(P.month.c+1,10),mod(P.month.ch+3,12));
// năm Bát Tự (đổi năm ở Lập Xuân) gần năm dương lịch gy
const namBatTu=(P,gy)=>gy-mod(gy-4-idx60(P.year.c,P.year.ch),60);
// mệnh quái Bát Trạch theo năm Bát Tự; trả về số quẻ 1..9 (không có 5)
function menhQuai(y,male){
  let k=male?mod(11-mod(y,9),9):mod(mod(y,9)+4,9);if(k===0)k=9;
  if(k===5)k=male?2:8;return k;
}
// quan hệ hợp, xung, hình, hại giữa các trụ
function quanHe(P,ten){
  const ks=["year","month","day","hour"],nm=ten||{year:"năm",month:"tháng",day:"ngày",hour:"giờ"},out=[];
  const HOP_H={0:"Thổ",1:"Kim",2:"Thủy",3:"Mộc",4:"Hỏa"};
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    const a=P[ks[i]],b=P[ks[j]],w=`trụ ${nm[ks[i]]} và trụ ${nm[ks[j]]}`;
    if(Math.abs(a.c-b.c)===5)out.push(`${a.can} hợp ${b.can} hóa ${HOP_H[Math.min(a.c,b.c)]} (${w})`);
    if(Math.abs(a.c-b.c)===6)out.push(`${a.can} xung ${b.can} (${w})`);
    if(a.ch===b.ch&&[4,6,9,11].includes(a.ch))out.push(`${a.chi} tự hình (${w})`);
    if(mod(a.ch+b.ch,12)===1)out.push(`${a.chi} lục hợp ${b.chi} (${w})`);
    if(mod(a.ch-b.ch,12)===6)out.push(`${a.chi} xung ${b.chi} (${w})`);
    if(mod(a.ch+b.ch,12)===7)out.push(`${a.chi} hại ${b.chi} (${w})`);
    const pha=[[0,9],[6,3],[8,5],[2,11],[4,1],[10,7]];
    if(pha.some(([x,y])=>(a.ch===x&&b.ch===y)||(a.ch===y&&b.ch===x)))out.push(`${a.chi} phá ${b.chi} (${w})`);
    if((a.ch===0&&b.ch===3)||(a.ch===3&&b.ch===0))out.push(`Tý Mão tương hình (${w})`);
  }
  const chis=ks.map(k=>P[k].ch),has=x=>chis.includes(x);
  TAMHOP.forEach((g,i)=>{const n=g.filter(has).length;if(n===3)out.push(`Tam hợp ${g.map(x=>CHI[x]).join(" ")} hóa ${HANH[TAMHOP_H[i]]}`);else if(n===2&&has(g[1]))out.push(`Bán hợp ${g.filter(has).map(x=>CHI[x]).join(" ")} (${HANH[TAMHOP_H[i]]})`);});
  [[2,3,4,0],[5,6,7,1],[8,9,10,3],[11,0,1,4]].forEach(([a,b,c,h])=>{if(has(a)&&has(b)&&has(c))out.push(`Tam hội ${CHI[a]} ${CHI[b]} ${CHI[c]} (${HANH[h]})`);});
  [[2,5,8,"Dần Tỵ Thân"],[1,10,7,"Sửu Tuất Mùi"]].forEach(([a,b,c,t])=>{const n=[a,b,c].filter(has).length;if(n===3)out.push(`Tam hình ${t}`);});
  return out;
}
// ngũ hành có tính tàng can: can lộ 1, chính khí 1, trung khí 0.5, dư khí 0.3
function nguHanh(P){
  const w=[0,0,0,0,0];
  for(const k of ["year","month","day","hour"]){const x=P[k];w[x.hc]+=1;x.tang.forEach((t,i)=>w[CAN_H[t]]+=[1,0.5,0.3][i]);}
  return w.map(v=>Math.round(v*10)/10);
}
// nhật chủ theo lệnh tháng: vượng, tướng, hưu, tù, tử
function lenhThang(P){
  const e=CAN_H[P.dm],ch=P.month.ch,s=[4,2,0,0,2,1,1,2,3,3,2,4][ch];
  const r=e===s?"Vượng":mod(s+1,5)===e?"Tướng":mod(e+1,5)===s?"Hưu":mod(e+2,5)===s?"Tù":"Tử";
  return {mua:HANH[s],trangThai:r,dacLenh:r==="Vượng"||r==="Tướng"};
}
// ===== Thân vượng nhược, mệnh khuyết, dụng thần =====
// Điểm thân 0..100 = lệnh tháng (40) + gốc ở chi năm, ngày, giờ (30) + thiên can năm, tháng, giờ (30).
const TI=n=>n===1?[1]:n===2?[.7,.3]:[.6,.25,.15];
function thanVuong(P){
  const e=CAN_H[P.dm],an=mod(e+4,5),tr=h=>h===e?1:h===an?.8:0; // hành cùng loại, hành sinh ra mình
  const the=h=>h===e?1:h===an?.8:h===mod(e+1,5)?.35:h===mod(e+2,5)?.15:0; // vượng, tướng, hưu, tù, tử
  const tg=(x,f)=>{const w=TI(x.tang.length);return x.tang.reduce((s,t,i)=>s+w[i]*f(CAN_H[t]),0);};
  const lenh=40*tg(P.month,the),dia=30*(.4*tg(P.day,tr)+.35*tg(P.hour,tr)+.25*tg(P.year,tr)),can=30*(.4*tr(P.month.hc)+.35*tr(P.hour.hc)+.25*tr(P.year.hc));
  const d=Math.round(lenh)+Math.round(dia)+Math.round(can),muc=d<16?0:d<34?1:d<=48?2:d<=68?3:4;
  const goc=["year","month","day","hour"].filter(k=>P[k].tang.some(t=>CAN_H[t]===e)),loCan=["year","month","hour"].filter(k=>tr(P[k].hc)>0);
  return {d,muc,lenh:Math.round(lenh),dia:Math.round(dia),can:Math.round(can),dacLenh:lenh>=22,dacDia:dia>=12,dacThe:can>=12,goc,loCan,e,an};
}
const MUC=["Rất nhược","Nhược","Cân bằng","Vượng","Rất vượng"];
// hành không có mặt trong 8 chữ: thiếu hẳn, hoặc còn ẩn trong tàng can của chi nào
function menhKhuyet(P){
  return P.missing.map(h=>({h,an:["year","month","day","hour"].filter(k=>P[k].tang.some(t=>CAN_H[t]===h))}));
}
// dụng, hỷ, kỵ theo phép phù ức; dh là điều hậu theo mùa sinh (null nếu sinh mùa xuân, mùa thu)
function dungThan(P,tv){
  tv=tv||thanVuong(P);const e=tv.e,w=nguHanh(P),H=i=>mod(e+i,5),g=i=>w[H(i)]; // 0 Tỷ Kiếp, 1 Thực Thương, 2 Tài, 3 Quan Sát, 4 Ấn
  let r,vi;
  if(tv.muc<2){const m=[1,2,3].reduce((a,b)=>g(b)>g(a)?b:a);r=m===3?[4,0,2]:m===1?[4,0,1]:[0,4,2];vi=m;}
  else if(tv.muc>2){const an=g(4)>g(0)-1;r=an?[2,1,4]:g(3)>=1?[3,2,0]:[1,2,4];vi=an?4:0;}
  else{const it=[0,1,2,3,4].reduce((a,b)=>g(b)<g(a)?b:a),nh=[4,3,2,1,0].reduce((a,b)=>g(b)>g(a)?b:a);r=[it,mod(it+4,5)===nh?mod(it+1,5):mod(it+4,5),nh];vi=nh;}
  const m=P.month.ch,dh=[11,0,1].includes(m)?1:[5,6,7].includes(m)?4:null; // đông cần Hỏa, hè cần Thủy
  const [d,h,k]=r.map(H),ds=["year","month","hour"];
  // điều kiện để nhắc xem kỹ: gần như không có gì đỡ (tòng), hoặc gần như toàn hành đỡ (chuyên vượng)
  const khongDo=!ds.some(x=>[e,H(4)].includes(P[x].hc))&&!["year","month","day","hour"].some(x=>[e,H(4)].includes(CAN_H[P[x].tang[0]]));
  const dacBiet=khongDo&&tv.d<16?"tong":tv.d>=76&&g(3)===0&&g(2)<1?"chuyen":"";
  return {d,h,k,vi:H(vi),nhom:r,viNhom:vi,dh,trung:dh==null?"":dh===d?"dung":dh===h?"hy":dh===k?"ky":"khac",dacBiet,muc:tv.muc};
}
// mức hợp của một hành với lá số, -1..1 (dùng cho biểu đồ vận thế)
function hopHanh(dt,e,x){
  if(x===dt.d)return 1;if(x===dt.h)return .7;if(x===dt.k)return -1;
  const g=mod(x-e,5),do_=g===0||g===4,v=dt.muc===2?-.2:(dt.muc<2)===do_?.3:-.6;return x===dt.dh?Math.max(v,.3):v;
}
// đại vận: male true/false; trả về {thuan, tuoi (năm, lẻ), ngay, list:[{c,ch,name,tuoi,nam}]}
function daiVan(ms,P,male,n){
  const thuan=(P.year.c%2===0)===!!male;
  const sl=sunLon(ms),mi=Math.floor(mod(sl-315,360)/30),Lc=mod(315+30*mi,360);
  let t;
  if(thuan)t=A.SearchSunLongitude(mod(Lc+30,360),new Date(ms),40).date.getTime();
  else t=A.SearchSunLongitude(Lc,new Date(ms-33*DAY),40).date.getTime();
  const ngay=Math.abs(t-ms)/DAY,tuoi=ngay/3;
  const i0=idx60(P.month.c,P.month.ch),list=[];
  const y0=new Date(ms+VN).getUTCFullYear();
  for(let k=1;k<=(n||10);k++){
    const i=mod(i0+(thuan?k:-k),60),c=i%10,ch=i%12,a=tuoi+10*(k-1);
    list.push({c,ch,name:CAN[c]+" "+CHI[ch],can:CAN[c],chi:CHI[ch],napam:NAPAM[i>>1],tuoi:a,nam:new Date(ms+VN+a*365.2422*DAY).getUTCFullYear()});
  }
  return {thuan,ngay,tuoi,y0,list};
}
// trụ năm của một năm dương lịch (tính từ Lập Xuân)
const truNam=y=>pillar(mod(y-4,10),mod(y-4,12));
const api={init(Astro){A=Astro;},CAN,CHI,HANH,CAN_H,CHI_H,TANG,NAPAM,GIO,TIET,TS,pillars,pillar,thapThan,lunar,eot,basisMs,changeAt,jdn,truongSinh,khongVong,thanSat,coSao,thaiNguyen,namBatTu,menhQuai,quanHe,nguHanh,lenhThang,daiVan,truNam};
Object.assign(api,{thanVuong,menhKhuyet,dungThan,hopHanh,MUC});
root.BaTu=api;
if(typeof module!=="undefined")module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
