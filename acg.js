// Astrocartography: tính đường hành tinh trên bản đồ thế giới. Đất liền: Natural Earth 1:50m (miền công cộng).
(function(root){
const R=Math.PI/180,KM=111.195,w180=x=>((x+180)%360+360)%360-180;
const BODY=[['Sun','Mặt Trời','☉'],['Moon','Mặt Trăng','☽'],['Mercury','Sao Thủy','☿'],['Venus','Sao Kim','♀'],['Mars','Sao Hỏa','♂'],['Jupiter','Sao Mộc','♃'],['Saturn','Sao Thổ','♄'],['Uranus','Thiên Vương','♅'],['Neptune','Hải Vương','♆'],['Pluto','Diêm Vương','♇']];
const ANG=['AC','DC','MC','IC'];
// điểm chiếu dưới mỗi hành tinh: vĩ độ = xích vĩ, kinh độ = xích kinh trừ giờ sao Greenwich
function subs(ms,S,A){
  const o={};
  if(S&&S.ready&&S.equ){const g=S.gst(ms);for(const [id] of BODY){const e=S.equ(ms,id);if(e)o[id]={lat:e.dec,lon:w180(e.ra-g)};}return o;}
  const t=A.MakeTime(new Date(ms)),g=A.SiderealTime(t)*15,rot=A.Rotation_EQJ_EQD(t);
  for(const [id] of BODY){const e=A.EquatorFromVector(A.RotateVector(rot,A.GeoVector(id,t,true)));o[id]={lat:e.dec,lon:w180(e.ra*15-g)};}
  return o;
}
// đường AC/DC: nơi hành tinh nằm đúng chân trời; trả các đoạn [kinh, vĩ], cắt ở kinh tuyến 180
function curve(p,k,lo,hi){
  const mx=Math.min(hi,90-Math.abs(p.lat)-1e-6),mn=Math.max(lo,-mx),out=[];let cur=[],last=null,fl=0;
  const N=Math.ceil((mx-mn)/1);
  for(let i=0;i<=N;i++){const f=mn+(mx-mn)*(1-Math.cos(Math.PI*i/N))/2,h=Math.acos(Math.max(-1,Math.min(1,-Math.tan(f*R)*Math.tan(p.lat*R))))/R,x=w180(p.lon+(k==='AC'?-h:h));
    if(last!==null&&Math.abs(x-last)>180){const s=last>0?180:-180,x2=x+2*s,q=(s-last)/((x2-last)||1),fm=fl+(f-fl)*q;cur.push([s,fm]);out.push(cur);cur=[[-s,fm]];}
    cur.push([x,f]);last=x;fl=f;}
  out.push(cur);return out;
}
// khoảng cách (km) từ một nơi tới đường của hành tinh
function dist(p,k,la,lo){
  const d=w180(lo-p.lon);
  if(k==='MC'||k==='IC'){const e=k==='MC'?d:w180(d+180);if(Math.abs(e)>90)return 1e9;return Math.asin(Math.abs(Math.cos(la*R)*Math.sin(e*R)))/R*KM;}
  // hành tinh mọc khi nơi đó nằm phía tây điểm chiếu
  if((k==='AC')!==(d<0))return 1e9;
  const c=Math.sin(la*R)*Math.sin(p.lat*R)+Math.cos(la*R)*Math.cos(p.lat*R)*Math.cos(d*R);
  return Math.abs(90-Math.acos(Math.max(-1,Math.min(1,c)))/R)*KM;
}
const TXT={
Sun:{AC:'Bạn dễ được chú ý và tự tin là chính mình hơn. Hợp khi muốn bắt đầu lại hoặc xây hình ảnh cá nhân.',DC:'Người bạn gặp ở đây thường nổi bật, có sức ảnh hưởng. Bạn học về mình qua các mối quan hệ.',MC:'Công việc và tên tuổi dễ được nhìn thấy. Hợp để theo đuổi mục tiêu lớn, đổi lại ít riêng tư hơn.',IC:'Nơi giúp bạn quay về với gốc rễ và gia đình. Hợp để sống chậm và hiểu mình đến từ đâu.'},
Moon:{AC:'Cảm xúc ở gần bề mặt, bạn nhạy và dễ đồng cảm hơn. Tâm trạng cũng dễ thay đổi theo người xung quanh.',DC:'Các mối quan hệ thiên về chăm sóc và gắn bó. Chú ý giữ ranh giới để không gánh cảm xúc thay người khác.',MC:'Công việc gần với chăm sóc, cộng đồng hoặc công chúng dễ có đất diễn. Cảm xúc riêng cũng dễ bị nhìn thấy.',IC:'Dễ có cảm giác như ở nhà. Hợp để lập tổ ấm hoặc nghỉ ngơi cho lại sức.'},
Mercury:{AC:'Đầu óc nhanh, nói nhiều, tò mò. Hợp để học, viết và làm quen người mới.',DC:'Gặp nhiều người để trò chuyện và trao đổi ý tưởng. Hợp tìm bạn học, đối tác làm việc.',MC:'Hợp nghề dùng chữ và lời nói như viết, dạy, bán hàng, truyền thông.',IC:'Nhà là nơi đọc, học và nói chuyện. Suy nghĩ có thể khó tắt khi cần nghỉ.'},
Venus:{AC:'Bạn thấy mình cuốn hút và dễ chịu hơn. Hợp để tận hưởng, làm đẹp và sáng tạo.',DC:'Đường nhiều người tìm khi nói về tình yêu: dễ gặp sự ấm áp, hòa hợp trong quan hệ.',MC:'Dễ được yêu mến trong công việc. Hợp nghề thẩm mỹ, nghệ thuật, ngoại giao.',IC:'Không gian sống dễ chịu và đẹp. Hợp để xây một mái nhà êm ấm.'},
Mars:{AC:'Nhiều năng lượng, dám làm và dám nói. Dễ nóng nảy hơn, nên có chỗ để xả sức như thể thao.',DC:'Quan hệ có lửa: hút nhau mạnh nhưng cũng dễ va chạm. Học cách tranh luận mà không làm đau nhau.',MC:'Có động lực cạnh tranh và bứt phá trong sự nghiệp. Coi chừng xung đột với cấp trên.',IC:'Trong nhà dễ có xáo động hoặc tranh cãi. Hợp ở ngắn ngày hay làm dự án cần sức hơn là để nghỉ.'},
Jupiter:{AC:'Bạn lạc quan và cởi mở hơn, dễ gặp cơ hội. Chỉ cần nhớ đừng hứa quá tay.',DC:'Dễ gặp người rộng lượng, người thầy hoặc đối tác mở đường cho bạn.',MC:'Hay được nhắc tới khi nói về phát triển sự nghiệp, mở rộng và được công nhận.',IC:'Cảm giác đủ đầy trong đời sống riêng. Hợp để an cư hoặc gần gia đình đông vui.'},
Saturn:{AC:'Bạn nghiêm túc và kỷ luật hơn, có khi thấy nặng hoặc cô đơn. Hợp khi cần tập trung dài hơi.',DC:'Quan hệ đi chậm, có trách nhiệm và cam kết. Có thể gặp người lớn tuổi hoặc khuôn phép.',MC:'Sự nghiệp cần nhiều công sức nhưng xây được nền vững. Áp lực trách nhiệm khá cao.',IC:'Có thể thấy xa cách hoặc gánh nặng gia đình. Hợp để sống tối giản và làm việc sâu.'},
Uranus:{AC:'Muốn tự do và làm khác đi. Hợp để thử phiên bản mới của mình, không hợp nếu cần ổn định.',DC:'Gặp người lạ, độc đáo, quan hệ đến nhanh và có thể đổi nhanh.',MC:'Hợp nghề công nghệ, sáng tạo hoặc làm riêng. Đường nghề dễ rẽ bất ngờ.',IC:'Nơi ở hay thay đổi hoặc cách sống khác thường. Khó thấy yên một chỗ lâu.'},
Neptune:{AC:'Mơ mộng, nhạy cảm, giàu trực giác. Ranh giới dễ mờ, nên giữ nhịp sinh hoạt rõ ràng.',DC:'Dễ lý tưởng hóa người khác. Tình cảm có thể rất thơ, nhưng cần nhìn người ta như họ vốn là.',MC:'Hợp nghệ thuật, chữa lành, việc thiện. Mục tiêu nghề nghiệp có thể không rõ trong một thời gian.',IC:'Hợp để tĩnh tâm, nghỉ và sáng tác. Chuyện nhà cửa, giấy tờ nên xem kỹ.'},
Pluto:{AC:'Trải nghiệm mạnh khiến bạn thay đổi sâu. Có sức hút, nhưng không phải nơi nhẹ nhàng.',DC:'Quan hệ sâu và dữ dội, dễ có chuyện kiểm soát. Hợp để hiểu mình hơn là tìm bình yên.',MC:'Tham vọng lớn, dễ chạm tới quyền lực và cũng dễ va với nó.',IC:'Chuyện gia đình và gốc rễ được đào lên để nhìn lại. Hợp cho quá trình chuyển hóa bên trong.'}};
root.ACG={BODY,ANG,subs,curve,dist,TXT,w180};
})(typeof window!=='undefined'?window:globalThis);
