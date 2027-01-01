// Thuật ngữ chiêm tinh phương Tây giữ tiếng Anh, chú thích tiếng Việt nhỏ bên dưới.
// Chỉ đụng vào các đoạn chữ ngắn là tên (hành tinh, cung, nhà, góc chiếu). Đoạn luận giải dài giữ nguyên tiếng Việt.
(function(){
'use strict';
var SIGN=[['Bạch Dương','Aries'],['Kim Ngưu','Taurus'],['Song Tử','Gemini'],['Cự Giải','Cancer'],['Sư Tử','Leo'],['Xử Nữ','Virgo'],['Thiên Bình','Libra'],['Bọ Cạp','Scorpio'],['Nhân Mã','Sagittarius'],['Ma Kết','Capricorn'],['Bảo Bình','Aquarius'],['Song Ngư','Pisces']];
var PT=[['Mặt Trời','Sun'],['Mặt Trăng','Moon'],['Thiên Vương','Uranus'],['Hải Vương','Neptune'],['Diêm Vương','Pluto'],
 ['La Hầu (thực)','North Node (true)'],['La Hầu (trung bình)','North Node (mean)'],['Kế Đô (thực)','South Node (true)'],['Kế Đô (trung bình)','South Node (mean)'],['La Hầu','North Node'],['Kế Đô','South Node'],
 ['Lilith (trung bình)','Lilith (mean)'],['Lilith (thực)','Lilith (true)'],['Điểm May Mắn','Part of Fortune'],['Cung Lặn (DC)','Descendant (DC)'],['Thiên Để (IC)','Imum Coeli (IC)'],['Mọc (ASC)','Ascendant (ASC)'],['Cung Mọc (ASC)','Ascendant (ASC)'],['Cung Mọc','Ascendant'],['Thiên Đỉnh (MC)','Midheaven (MC)'],['Thiên Đỉnh','Midheaven']];
var ONE=[['Thủy','Mercury'],['Kim','Venus'],['Hỏa','Mars'],['Mộc','Jupiter'],['Thổ','Saturn']];
var ASP=[['Song ngũ phân','Biquintile'],['Bán lục hợp','Semi-sextile'],['Bán vuông','Semi-square'],['Vuông rưỡi','Sesquiquadrate'],['Ngũ phân','Quintile'],['Tam hợp','Trine'],['Lục hợp','Sextile'],['Vuông','Square'],['Xung','Opposition'],['Hợp','Conjunction']];
ASP=ASP.concat(ASP.map(function(p){return [p[0].charAt(0).toLowerCase()+p[0].slice(1),p[1].charAt(0).toLowerCase()+p[1].slice(1)];}));
var MAP={};
function add(a){a.forEach(function(p){MAP[p[0]]=p[1];});}
add(SIGN);add(PT);add(ASP);
var SIGNPT=SIGN.concat(PT).sort(function(a,b){return b[0].length-a[0].length;});
var ESC=function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');};
var L='A-Za-zÀ-ỹ';
var reMulti=new RegExp('(^|[^'+L+'])(Sao )?('+SIGNPT.map(function(p){return ESC(p[0]);}).join('|')+')(?![' +L+'])','g');
var reHouse=/(^|[^A-Za-zÀ-ỹ])([Nn])hà (\d{1,2})(?!\d)/g;
var GLYPH='[\\u2600-\\u27BF\\u2190-\\u21FF\\u2295\\uFE0E\\uFE0F⊗⚸⚷☊☋]';
var reGlyph=new RegExp(GLYPH+'+','g');
var ALLOWED={'Sao':1,'nhà':1,'Nhà':1,'ở':1,'và':1,'R':1,'ᴿ':1,'transit':1,'Chiron':1,'quincunx':1,'Quincunx':1,'ASC':1,'MC':1,'gốc':1,'của':1,'năm':1,'chung':1,'tiến':1,'triển':1,'trình':1,'Lilith':1,'Part':1,'of':1,'Fortune':1,'Vertex':1};
var SKIP='SCRIPT,STYLE,OPTION,SELECT,TEXTAREA,INPUT,P,.note,.warn,.hdnone';
var DONE=new WeakSet();
function skipEl(el){
  for(var e=el;e&&e.nodeType===1;e=e.parentElement){
    var t=e.tagName;
    if(t==='SCRIPT'||t==='STYLE'||t==='OPTION'||t==='SELECT'||t==='TEXTAREA'||t==='INPUT'||t==='P'||t==='LABEL')return true;
    if(e.classList&&(e.classList.contains('note')||e.classList.contains('vi2')||e.classList.contains('rdp')||e.classList.contains('wx')))return true;
    if(e.id==='out'||e.id==='trout'||e.id==='snout'||e.id==='rout'||e.id==='pout'||e.id==='cout'||e.id==='gout'||e.id==='ttl')break;
  }
  return false;
}
function glossFor(txt){
  // txt đã bỏ ký hiệu: có đúng một thuật ngữ và không còn gì khác?
  var t=txt.replace(reGlyph,'').trim();
  var m=/^(Sao )?(.+)$/.exec(t);
  if(!m)return null;
  var k=m[2];
  if(MAP[k]&&!/^(Hợp|Xung|Vuông|Tam hợp|Lục hợp|Quincunx|Bán lục hợp|Bán vuông|Vuông rưỡi|Ngũ phân|Song ngũ phân)$/i.test(k))return {vi:t,en:MAP[k]};
  for(var i=0;i<ONE.length;i++)if(ONE[i][0]===k)return {vi:t,en:ONE[i][1]};
  var h=/^[Nn]hà (\d{1,2})$/.exec(t);
  if(h)return {vi:t,en:(t.charAt(0)==='N'?'House ':'house ')+h[1]};
  return null;
}
function onlyTerms(txt){
  var t=txt.replace(reGlyph,' ').replace(/\d+[°'′″.,]*\d*/g,' ');
  t=t.replace(reMulti,function(a,pre){return pre+' ';}).replace(reHouse,function(a,pre){return pre+' ';});
  ONE.forEach(function(p){t=t.replace(new RegExp('(^|[^'+L+'])'+p[0]+'(?![' +L+'])','g'),'$1 ');});
  ASP.forEach(function(p){t=t.replace(new RegExp('(^|[^'+L+'])'+ESC(p[0])+'(?![' +L+'])','g'),'$1 ');});
  var words=t.match(new RegExp('['+L+']+','g'))||[];
  for(var i=0;i<words.length;i++)if(!ALLOWED[words[i]])return false;
  return true;
}
function convert(txt,whole,paren){
  txt=txt.replace(/Điểm May Mắn \(Part of Fortune\)/g,'Điểm May Mắn');
  var Z='\u200B',zw=function(v){return v.charAt(0)+Z+v.slice(1);};
  var s=txt.replace(reMulti,function(a,pre,sao,name){return pre+MAP[name]+(paren?' ('+zw((sao||'')+name)+')':'');});
  s=s.replace(reHouse,function(a,pre,n,d){return pre+(n==='N'?'House ':'house ')+d+(paren?' ('+(n==='N'?'Nhà ':'nhà ')+d+')':'');});
  ONE.forEach(function(p){s=s.replace(new RegExp('(^|[^'+L+'])(Sao )?'+p[0]+'(?![' +L+'])','g'),paren?function(m,a,sao){return a+p[1]+' ('+zw((sao||'')+p[0])+')';}:'$1'+p[1]);});
  ASP.forEach(function(p){s=s.replace(new RegExp('(^|[^'+L+'])'+ESC(p[0])+'(?![' +L+'])','g'),paren?function(m,a){return a+p[1]+' ('+zw(p[0])+')';}:'$1'+p[1]);});
  if(paren)s=s.replace(/\u200B/g,'');
  if(whole){
    var t=txt.replace(reGlyph,'').trim(),m=/^(Sao )?(.+)$/.exec(t);
    if(m)for(var i=0;i<ONE.length;i++)if(ONE[i][0]===m[2])s=s.replace(t,ONE[i][1]);
    // góc chiếu đứng một mình
    var k=(m?m[2]:t);if(MAP[k]&&/^(Hợp|Xung|Vuông|Tam hợp|Lục hợp|Bán lục hợp|Bán vuông|Vuông rưỡi|Ngũ phân|Song ngũ phân)$/.test(k))s=s.replace(k,MAP[k]);
    if(k==='Quincunx')s=txt;
  }
  return s;
}
function doNode(n){
  if(DONE.has(n))return;DONE.add(n);
  var txt=n.nodeValue;if(!txt||txt.length>60)return;
  var el=n.parentElement;if(!el||skipEl(el))return;
  var trimmed=txt.trim();if(!trimmed)return;
  if(!onlyTerms(trimmed))return;
  var inSvg=el.closest&&el.closest('svg');
  var g=inSvg?null:glossFor(trimmed);
  var ns=convert(txt,true,el.tagName==='H3'&&!!el.closest('.rk'));
  if(ns===txt)return;
  n.nodeValue=ns;DONE.add(n);
  if(g&&n.parentNode&&el.children.length<=3){
    var sp=document.createElement('span');sp.className='vi2';sp.textContent=g.vi;
    n.parentNode.insertBefore(sp,n.nextSibling);
    var pr=n.parentNode,rr=pr.nextElementSibling;
    if(pr.tagName==='BUTTON'&&rr&&rr.classList&&rr.classList.contains('r')){pr.insertBefore(rr,sp);sp.textContent=g.vi+' · nghịch hành';}
  }
}
function run(root){
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),list=[],n;
  while((n=w.nextNode()))list.push(n);
  list.forEach(doNode);
}
var IDS=['out','trs','syn','srs','pgs','cps','gio'];
var pending=false,obs=null;
function tick(){
  pending=false;
  if(obs)obs.disconnect();
  IDS.forEach(function(id){var e=document.getElementById(id);if(e)run(e);});
  attach();
}
function attach(){
  if(!obs)obs=new MutationObserver(function(){if(!pending){pending=true;requestAnimationFrame(tick);}});
  IDS.forEach(function(id){var e=document.getElementById(id);if(e)obs.observe(e,{childList:true,subtree:true,characterData:true});});
}
function start(){tick();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
