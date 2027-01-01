(function(root){
// Tìm nơi sinh và tính múi giờ lịch sử (dữ liệu múi giờ IANA có sẵn trong trình duyệt)
const fc={};
function dtf(tz){return fc[tz]||(fc[tz]=new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',era:'short',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}));}
// độ lệch (giây) của múi giờ IANA tại thời điểm UTC ms
function zoneOff(tz,ms){
  const p={};for(const x of dtf(tz).formatToParts(new Date(ms)))p[x.type]=x.value;
  let y=+p.year;if(/^B/i.test(p.era||''))y=1-y;
  const d=new Date(0);d.setUTCFullYear(y,+p.month-1,+p.day);d.setUTCHours((+p.hour)%24,+p.minute,+p.second,0);
  return Math.round((d.getTime()-Math.floor(ms/1000)*1000)/1000);
}
// Việt Nam: dữ liệu IANA Asia/Ho_Chi_Minh theo miền Nam; miền Bắc (từ vĩ tuyến 17) giữ UTC+7 trong 1960–1975
const N0=Date.UTC(1959,11,31,16),N1=Date.UTC(1975,5,12,16);
const north=pl=>pl.cc==='VN'&&pl.lat>=17;
function offAt(pl,ms){if(north(pl)&&ms>=N0&&ms<N1)return 25200;return zoneOff(pl.tz,ms);}
// giờ địa phương -> UTC. status: ok | gap (giờ không tồn tại) | amb (giờ lặp hai lần)
function localToUtc(t,pl){
  const a=new Date(0);a.setUTCFullYear(t.y,t.m-1,t.d);a.setUTCHours(t.hh,t.mm,0,0);const L=a.getTime();
  const offs=[...new Set([offAt(pl,L-864e5),offAt(pl,L),offAt(pl,L+864e5)])];
  const ok=offs.map(o=>L-o*1000).filter(ms=>offAt(pl,ms)*1000===L-ms).sort((a,b)=>a-b);
  if(ok.length===0){const o=offAt(pl,L-864e5);return {ms:L-o*1000,off:o,status:'gap',offs};}
  const ms=ok[0];return {ms,off:offAt(pl,ms),status:ok.length>1?'amb':'ok',offs};
}
const D=(y,m,d,h=0)=>Date.UTC(y,m-1,d,h);
function why(pl,ms,off){
  if(pl.cc==='VN'){
    if(ms<D(1911,4,30,17))return 'Trước tháng 5/1911 Việt Nam dùng giờ trung bình địa phương (lệch UTC 7 giờ 6 phút 30 giây).';
    if(ms>=D(1942,12,31,16)&&ms<D(1945,3,14,15))return 'Từ 1/1/1943 đến 14/3/1945 Đông Dương dùng UTC+8.';
    if(ms>=D(1945,3,14,15)&&ms<D(1945,9,1,15))return 'Từ 15/3 đến 1/9/1945, thời Nhật chiếm đóng, dùng giờ Tokyo UTC+9.';
    if(ms>=D(1947,3,31,17)&&ms<D(1955,6,30,17))return 'Từ 1/4/1947 đến 30/6/1955 dùng UTC+8 theo quy định của chính quyền Pháp.';
    if(ms>=N0&&ms<N1)return north(pl)?'Giai đoạn 1960–1975 miền Bắc vẫn dùng UTC+7, còn miền Nam dùng UTC+8.':'Từ 1/1/1960 đến 12/6/1975 miền Nam dùng UTC+8 (giờ Sài Gòn), miền Bắc dùng UTC+7.';
    return '';
  }
  const y=new Date(ms).getUTCFullYear();
  const a=zoneOff(pl.tz,D(y,1,15)),b=zoneOff(pl.tz,D(y,7,15));
  if(a!==b&&off>Math.min(a,b))return 'Lúc này nơi sinh đang dùng giờ mùa hè, trang đã tính sẵn.';
  return '';
}
const norm=s=>String(s||'').replace(/[đĐðÐ]/g,'d').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
let rv=null,re=null;
try{rv=new Intl.DisplayNames(['vi'],{type:'region'});re=new Intl.DisplayNames(['en'],{type:'region'});}catch(e){}
const country=cc=>{try{return (rv&&rv.of(cc))||cc}catch(e){return cc}};
const countryEn=cc=>{try{return (re&&re.of(cc))||''}catch(e){return ''}};
function label(pl){const parts=[pl.name];if(pl.adm&&norm(pl.adm)!==norm(pl.name))parts.push(pl.adm);parts.push(country(pl.cc));return parts.join(', ');}
let rows=[];
function load(data){
  const cn={};
  rows=data.c.map(r=>{
    const cc=r[1];if(!(cc in cn))cn[cc]=norm(country(cc)+' '+countryEn(cc)+' '+cc);
    const pl={name:r[0],cc,adm:data.adm[r[2]]||'',lat:r[3],lon:r[4],tz:data.tz[r[5]],pop:r[6]||0};
    const n=norm(pl.name),al=norm(r[7]||'');
    pl._n=n;pl._s=n.replace(/ /g,'');pl._al=al;pl._h=' '+n+' '+al+' '+norm(pl.adm)+' '+cn[cc]+' ';
    pl._b=Math.log10(pl.pop+1)*40+(cc==='VN'?60:0);
    return pl;
  });
  return rows.length;
}
function search(q,lim=8){
  q=norm(q);if(!q)return [];
  const qs=q.replace(/ /g,''),tk=q.split(' '),out=[];
  for(const p of rows){
    let s=0;
    if(p._n===q||p._s===qs)s=1000;
    else if(p._n.startsWith(q)||p._s.startsWith(qs))s=800;
    else if(p._al&&(' '+p._al).includes(' '+q))s=760;
    else if((' '+p._n).includes(' '+tk[0])&&tk.every(t=>p._h.includes(' '+t)))s=500;
    else if(q.length>2&&p._n.includes(q))s=300;
    if(s)out.push([s+p._b,p]);
  }
  out.sort((a,b)=>b[0]-a[0]);
  return out.slice(0,lim).map(x=>x[1]);
}
function nearest(lat,lon){let b=null,bd=1e9;for(const p of rows){const d=(p.lat-lat)**2+((p.lon-lon)*Math.cos(lat*Math.PI/180))**2;if(d<bd){bd=d;b=p;}}return b;}
const DEFAULT={name:'TP. Hồ Chí Minh',cc:'VN',adm:'TP. Hồ Chí Minh',lat:10.823,lon:106.6297,tz:'Asia/Ho_Chi_Minh',pop:3467};
const api={all:()=>rows,zoneOff,offAt,localToUtc,why,norm,country,label,load,search,nearest,DEFAULT};
if(typeof module!=='undefined')module.exports=api;else root.Place=api;
})(typeof window!=='undefined'?window:globalThis);
