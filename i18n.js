// Trang chỉ có tiếng Việt. Các hàm T, Tn và I18N giữ lại để mã chính gọi như cũ, tất cả đều trả chữ tiếng Việt.
(function(W){
'use strict';
function p2(n){return String(n).padStart(2,'0');}
// link cũ dạng #en-tu-vi hoặc #vi-tu-vi được đưa về #tu-vi
function tuHash(){
  var m=/^#(en|vi)(?:[\/-](.*))?$/.exec(location.hash||'');if(!m)return null;
  try{history.replaceState(null,'',m[2]?'#'+m[2]:location.pathname+location.search);}catch(e){}
  return 'vi';
}
W.T=function(s){
  if(s&&s.raw){for(var o=s[0],i=1;i<s.length;i++)o+=arguments[i]+s[i];return o;}
  return s;
};
W.Tn=function(ns,s){return s;};
W.I18N={en:false,cham:',',tuHash:tuHash,
  goc:function(h){return '#'+h;},
  ngay:function(d,m,y){return p2(d)+'/'+p2(m)+'/'+y;},
  thang:function(m,y){return p2(m)+'/'+y;},
  luc:function(ng,gio){return ng+' · '+gio;},
  huong:function(h){return h;},
  bang:function(){},batDau:function(){}};
tuHash();

})(window);
