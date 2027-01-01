// An sao Tử Vi Đẩu Số (cách an phổ biến ở Việt Nam) cho trang Lập bản đồ sao.
// Đầu vào là ngày tháng năm âm lịch và giờ sinh (địa chi). Mọi vị trí là chỉ số địa chi: Tý=0 … Hợi=11.
(function(root){
const CAN=["Giáp","Ất","Bính","Đinh","Mậu","Kỷ","Canh","Tân","Nhâm","Quý"];
const CHI=["Tý","Sửu","Dần","Mão","Thìn","Tỵ","Ngọ","Mùi","Thân","Dậu","Tuất","Hợi"];
const NAPAM=["Hải Trung Kim","Lư Trung Hỏa","Đại Lâm Mộc","Lộ Bàng Thổ","Kiếm Phong Kim","Sơn Đầu Hỏa","Giản Hạ Thủy","Thành Đầu Thổ","Bạch Lạp Kim","Dương Liễu Mộc","Tuyền Trung Thủy","Ốc Thượng Thổ","Tích Lịch Hỏa","Tùng Bách Mộc","Trường Lưu Thủy","Sa Trung Kim","Sơn Hạ Hỏa","Bình Địa Mộc","Bích Thượng Thổ","Kim Bạch Kim","Phú Đăng Hỏa","Thiên Hà Thủy","Đại Dịch Thổ","Thoa Xuyến Kim","Tang Đố Mộc","Đại Khê Thủy","Sa Trung Thổ","Thiên Thượng Hỏa","Thạch Lựu Mộc","Đại Hải Thủy"];
const HANH=["Mộc","Hỏa","Thổ","Kim","Thủy"];
// 12 cung, đếm thuận (theo chiều địa chi tăng) từ cung Mệnh
const CUNG=["Mệnh","Phụ Mẫu","Phúc Đức","Điền Trạch","Quan Lộc","Nô Bộc","Thiên Di","Tật Ách","Tài Bạch","Tử Tức","Phu Thê","Huynh Đệ"];
const CUC={"Thủy":2,"Mộc":3,"Kim":4,"Thổ":5,"Hỏa":6};
const CUC_TEN={2:"Thủy nhị cục",3:"Mộc tam cục",4:"Kim tứ cục",5:"Thổ ngũ cục",6:"Hỏa lục cục"};
// hành của 14 chính tinh (để tô màu)
const CHINH_H={"Tử Vi":2,"Thiên Cơ":0,"Thái Dương":1,"Vũ Khúc":3,"Thiên Đồng":4,"Liêm Trinh":1,"Thiên Phủ":2,"Thái Âm":4,"Tham Lang":4,"Cự Môn":4,"Thiên Tướng":4,"Thiên Lương":0,"Thất Sát":3,"Phá Quân":4};
const LOC_TON=[2,3,5,6,5,6,8,9,11,0];
// Thiên Khôi, Thiên Việt theo can năm
const KHOI_VIET=[[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[6,2],[6,2],[3,5],[3,5]];
// Tứ hóa theo can năm: Lộc, Quyền, Khoa, Kỵ
const TU_HOA=[
 ["Liêm Trinh","Phá Quân","Vũ Khúc","Thái Dương"],
 ["Thiên Cơ","Thiên Lương","Tử Vi","Thái Âm"],
 ["Thiên Đồng","Thiên Cơ","Văn Xương","Liêm Trinh"],
 ["Thái Âm","Thiên Đồng","Thiên Cơ","Cự Môn"],
 ["Tham Lang","Thái Âm","Hữu Bật","Thiên Cơ"],
 ["Vũ Khúc","Tham Lang","Thiên Lương","Văn Khúc"],
 ["Thái Dương","Vũ Khúc","Thái Âm","Thiên Đồng"],
 ["Cự Môn","Thái Dương","Văn Khúc","Văn Xương"],
 ["Thiên Lương","Tử Vi","Tả Phù","Vũ Khúc"],
 ["Phá Quân","Cự Môn","Thái Âm","Tham Lang"]];
const HOA=["Lộc","Quyền","Khoa","Kỵ"];
const THIEN_QUAN=[7,4,5,2,3,9,11,9,10,6],THIEN_PHUC=[9,8,0,11,3,2,6,5,6,5];
const LUU_HA=[9,10,7,8,5,6,4,3,11,2],THIEN_TRU=[5,6,0,5,6,8,2,6,9,10];
const BAC_SI=["Bác Sĩ","Lực Sĩ","Thanh Long","Tiểu Hao","Tướng Quân","Tấu Thư","Phi Liêm","Hỷ Thần","Bệnh Phù","Đại Hao","Phục Binh","Quan Phủ"];
const THAI_TUE=["Thái Tuế","Thiếu Dương","Tang Môn","Thiếu Âm","Quan Phù","Tử Phù","Tuế Phá","Long Đức","Bạch Hổ","Phúc Đức","Điếu Khách","Trực Phù"];
const TRANG_SINH=["Tràng Sinh","Mộc Dục","Quan Đới","Lâm Quan","Đế Vượng","Suy","Bệnh","Tử","Mộ","Tuyệt","Thai","Dưỡng"];
// Mệnh chủ và Thân chủ đều theo địa chi năm sinh (khớp tuvi.vn)
const MENH_CHU=["Tham Lang","Cự Môn","Lộc Tồn","Văn Khúc","Liêm Trinh","Vũ Khúc","Phá Quân","Vũ Khúc","Liêm Trinh","Văn Khúc","Lộc Tồn","Cự Môn"];
const THAN_CHU=["Linh Tinh","Thiên Tướng","Thiên Lương","Thiên Đồng","Văn Xương","Thiên Cơ","Hỏa Tinh","Thiên Tướng","Thiên Lương","Thiên Đồng","Văn Xương","Thiên Cơ"];
// phụ tinh xếp cột xấu (sát, hung, bại tinh); còn lại xếp cột tốt
const XAU=new Set(["Kình Dương","Đà La","Hỏa Tinh","Linh Tinh","Địa Không","Địa Kiếp","Hóa Kỵ","Thiên Hình","Thiên Riêu","Thiên Khốc","Thiên Hư","Cô Thần","Quả Tú","Kiếp Sát","Phá Toái","Thiên La","Địa Võng","Thiên Thương","Thiên Sứ","Thái Tuế","Tang Môn","Quan Phù","Tử Phù","Tuế Phá","Bạch Hổ","Điếu Khách","Trực Phù","Tiểu Hao","Đại Hao","Phi Liêm","Bệnh Phù","Phục Binh","Quan Phủ","Thiên Không","Đẩu Quân","Lưu Hà"]);
// độ sáng: M miếu, V vượng, Đ đắc, B bình hòa, H hãm; chuỗi 12 ký tự theo địa chi Tý … Hợi (bảng Thái Thứ Lang, khớp tuvi.vn)
const DS_TEN={M:"miếu",V:"vượng",Đ:"đắc",B:"bình hòa",H:"hãm"};
const DO_SANG={
 "Tử Vi":"BĐMBVMMĐMBVB","Thiên Cơ":"ĐĐHMMVĐĐVMMH","Thái Dương":"HĐVVVMMĐHHHH","Vũ Khúc":"VMVĐMHVMVĐMH",
 "Thiên Đồng":"VHMĐHĐHHMHHĐ","Liêm Trinh":"VĐVHMHVĐVHMH","Thiên Phủ":"MBMBVĐMĐMBVĐ","Thái Âm":"VĐHHHHHĐVMMM",
 "Tham Lang":"HMĐHVHHMĐHVH","Cự Môn":"VHVMHHVHĐMHĐ","Thiên Tướng":"VĐMHVĐVĐMHVĐ","Thiên Lương":"VĐVVMHMĐVHMH",
 "Thất Sát":"MĐMHHVMĐMHHV","Phá Quân":"MVHHĐHMVHHĐH",
 "Kình Dương":"HĐHHĐHHĐHHĐH","Đà La":"HĐHHĐHHĐHHĐH","Hỏa Tinh":"HHĐĐĐĐĐHHHHH","Linh Tinh":"HHĐĐĐĐĐHHHHH",
 "Địa Không":"HHĐHHĐHHĐHHĐ","Địa Kiếp":"HHĐHHĐHHĐHHĐ"};
const mod=(x,n)=>((x%n)+n)%n;
const idx60=(c,ch)=>{for(let i=0;i<60;i++)if(i%10===c&&i%12===ch)return i;return -1;};
const napam=(c,ch)=>NAPAM[idx60(c,ch)>>1];
const hanhOf=name=>HANH.indexOf(name.split(" ").pop());
// vị trí Tử Vi theo số cục và ngày âm lịch
function viTriTuVi(cuc,d){
  const q=Math.ceil(d/cuc),diff=q*cuc-d;
  let p=2+(q-1);p+=diff%2?-diff:diff;return mod(p,12);
}
// o: {y,m,d,leap} âm lịch (y là năm âm lịch dạng số dương lịch tương ứng), hb: địa chi giờ 0..11,
// male: true/false, leapMode: 'prev' (tháng nhuận tính như tháng trước) | 'split' (từ ngày 16 tính tháng sau)
function lapLaSo(o){
  const ys=mod(o.y-4,10),yb=mod(o.y-4,12),hb=o.hb,d=o.d;
  let m=o.m;if(o.leap&&o.leapMode==='split'&&d>=16)m=m%12+1;
  const duong=ys%2===0,male=!!o.male,thuan=duong===male,dir=thuan?1:-1;
  const cells=CHI.map((chi,b)=>({b,chi,can:null,cung:null,than:false,stars:[],ts:null,dh:null,th:null,tuan:false,triet:false}));
  const put=(pos,name,kind)=>{const c=cells[mod(pos,12)];const s={n:name,k:kind||(XAU.has(name)?"xau":"tot")};if(DO_SANG[name])s.ds=[...DO_SANG[name]][c.b];c.stars.push(s);return s;};
  // cung Mệnh, cung Thân
  const menh=mod(2+(m-1)-hb,12),than=mod(2+(m-1)+hb,12);
  CUNG.forEach((n,k)=>{cells[mod(menh+k,12)].cung=n;});
  cells[than].than=true;
  // can của 12 cung (ngũ hổ độn)
  const canDan=mod(ys*2+2,10);
  cells.forEach(c=>{c.can=mod(canDan+mod(c.b-2,12),10);});
  // cục
  const menhNapam=napam(cells[menh].can,menh),cuc=CUC[menhNapam.split(" ").pop()];
  // Tử Vi tinh hệ (nghịch)
  const tv=viTriTuVi(cuc,d),P={};
  const chinh=(pos,n)=>{P[n]=mod(pos,12);const s=put(pos,n,"chinh");s.h=CHINH_H[n];};
  chinh(tv,"Tử Vi");chinh(tv-1,"Thiên Cơ");chinh(tv-3,"Thái Dương");chinh(tv-4,"Vũ Khúc");chinh(tv-5,"Thiên Đồng");chinh(tv-8,"Liêm Trinh");
  // Thiên Phủ tinh hệ (thuận)
  const tp=mod(4-tv,12);
  chinh(tp,"Thiên Phủ");chinh(tp+1,"Thái Âm");chinh(tp+2,"Tham Lang");chinh(tp+3,"Cự Môn");chinh(tp+4,"Thiên Tướng");chinh(tp+5,"Thiên Lương");chinh(tp+6,"Thất Sát");chinh(tp+10,"Phá Quân");
  // Lộc Tồn, Kình Dương, Đà La, vòng Bác Sĩ
  const lt=LOC_TON[ys];P["Lộc Tồn"]=lt;
  put(lt,"Lộc Tồn");put(lt+1,"Kình Dương");put(lt-1,"Đà La");
  BAC_SI.forEach((n,i)=>put(lt+dir*i,n));
  put(lt+3,"Lưu Niên Văn Tinh");put(lt+5,"Đường Phù");put(lt+8,"Quốc Ấn");
  // vòng Thái Tuế
  THAI_TUE.forEach((n,i)=>put(yb+i,n));
  put(yb+1,"Thiên Không");put(yb+5,"Nguyệt Đức");put(yb+9,"Thiên Đức");
  // vòng Tràng Sinh
  const tsStart={2:8,3:11,4:5,5:8,6:2}[cuc];
  TRANG_SINH.forEach((n,i)=>{cells[mod(tsStart+dir*i,12)].ts=n;});
  // sao theo tháng
  const ta=mod(4+(m-1),12),hu=mod(10-(m-1),12);P["Tả Phù"]=ta;P["Hữu Bật"]=hu;
  put(ta,"Tả Phù");put(hu,"Hữu Bật");
  put(9+(m-1),"Thiên Hình");put(1+(m-1),"Thiên Riêu");put(1+(m-1),"Thiên Y");
  put(8+(m-1),"Thiên Giải");put(7+(m-1),"Địa Giải");
  // sao theo giờ
  const vk=mod(4+hb,12),vx=mod(10-hb,12);P["Văn Khúc"]=vk;P["Văn Xương"]=vx;
  put(vx,"Văn Xương");put(vk,"Văn Khúc");
  put(11+hb,"Địa Kiếp");put(11-hb,"Địa Không");
  put(vk+2,"Thai Phụ");put(vk-2,"Phong Cáo");
  // Hỏa Tinh, Linh Tinh: khởi cung theo nhóm năm, Hỏa đi cùng chiều âm dương, Linh đi ngược
  const g=yb%4; // 0 Thân Tý Thìn, 1 Tỵ Dậu Sửu, 2 Dần Ngọ Tuất, 3 Hợi Mão Mùi
  const hk=[2,3,1,9][g],lk=[10,10,3,10][g];
  put(hk+dir*hb,"Hỏa Tinh");put(lk-dir*hb,"Linh Tinh");
  // sao theo ngày
  put(ta+(d-1),"Tam Thai");put(hu-(d-1),"Bát Tọa");
  put(vx+(d-2),"Ân Quang");put(vk-(d-2),"Thiên Quý");
  // sao theo can năm
  put(KHOI_VIET[ys][0],"Thiên Khôi");put(KHOI_VIET[ys][1],"Thiên Việt");
  put(THIEN_QUAN[ys],"Thiên Quan");put(THIEN_PHUC[ys],"Thiên Phúc");
  put(LUU_HA[ys],"Lưu Hà");put(THIEN_TRU[ys],"Thiên Trù");
  // sao theo chi năm
  put(4+yb,"Long Trì");put(10-yb,"Phượng Các");put(10-yb,"Giải Thần");
  put(6-yb,"Thiên Khốc");put(6+yb,"Thiên Hư");
  put(3-yb,"Hồng Loan");put(9-yb,"Thiên Hỷ");
  const ma=[2,11,8,5][g];put(ma,"Thiên Mã");put(ma+2,"Hoa Cái");put(ma+3,"Kiếp Sát");put(ma+7,"Đào Hoa");
  const co=mod(3*Math.floor(mod(yb+1,12)/3)+2,12);put(co,"Cô Thần");put(co-4,"Quả Tú");
  put([5,1,9][yb%3],"Phá Toái");
  put(menh+yb,"Thiên Tài");put(than+yb,"Thiên Thọ");
  put(yb-(m-1)+hb,"Đẩu Quân");
  // sao cố định
  put(4,"Thiên La");put(10,"Địa Võng");
  put(menh+5,"Thiên Thương");put(menh+7,"Thiên Sứ");
  // tứ hóa: gắn vào sao được hóa và ghi thêm sao Hóa
  const hoa=TU_HOA[ys].map((n,i)=>{
    const pos=P[n];const c=cells[pos];const s=c.stars.find(x=>x.n===n);if(s)s.hoa=HOA[i];
    put(pos,"Hóa "+HOA[i],i===3?"xau":"tot");return {sao:n,hoa:HOA[i],b:pos};
  });
  // Tuần, Triệt
  const tu=mod(yb-ys+10,12);cells[tu].tuan=true;cells[mod(tu+1,12)].tuan=true;
  const tr=8-2*(ys%5);cells[tr].triet=true;cells[tr+1].triet=true;
  // đại hạn
  cells.forEach(c=>{c.dh=cuc+mod((c.b-menh)*dir,12)*10;});
  // tiểu hạn: khởi cung theo nhóm năm, nam thuận nữ nghịch
  const thStart=[10,7,4,1][g],sdir=male?1:-1;
  for(let k=0;k<12;k++)cells[mod(thStart+sdir*k,12)].th=CHI[mod(yb+k,12)];
  // bản mệnh, quan hệ Cục và Mệnh
  const banMenh=napam(ys,yb),hm=hanhOf(banMenh),hc=hanhOf(menhNapam);
  let quanHe;
  if(hm===hc)quanHe="Cục và Mệnh bình hòa";
  else if(mod(hc+1,5)===hm)quanHe="Cục sinh Mệnh";
  else if(mod(hm+1,5)===hc)quanHe="Mệnh sinh Cục";
  else if(mod(hc+2,5)===hm)quanHe="Cục khắc Mệnh";
  else quanHe="Mệnh khắc Cục";
  return {
    cells,menh,than,cuc,cucTen:CUC_TEN[cuc],menhNapam,banMenh,quanHe,
    amDuong:(duong?"Dương":"Âm")+" "+(male?"Nam":"Nữ"),thuan,
    canNam:CAN[ys],chiNam:CHI[yb],namTen:CAN[ys]+" "+CHI[yb],
    thang:m,thangGoc:o.m,leap:!!o.leap,ngay:d,gio:CHI[hb],
    menhChu:MENH_CHU[yb],thanChu:THAN_CHU[yb],thanCu:cells[than].cung,hoa,pos:P,y:o.y
  };
}
// sao lưu, đại vận và tiểu hạn của một năm xem (năm âm lịch nx). Trả về {lists[12], dv, th, tuoi, namTen}
function saoLuu(r,nx){
  const s=mod(nx-4,10),b=mod(nx-4,12),g=b%4,lists=CHI.map(()=>[]);
  const add=(pos,n,k)=>lists[mod(pos,12)].push({n:"Lưu "+n,k:k||(XAU.has(n)?"xau":"tot")});
  add(b,"Thái Tuế");add(b+2,"Tang Môn");add(b+8,"Bạch Hổ");
  const lt=LOC_TON[s];add(lt,"Lộc Tồn");add(lt+1,"Kình Dương");add(lt-1,"Đà La");
  add([2,11,8,5][g],"Thiên Mã");
  add(KHOI_VIET[s][0],"Thiên Khôi");add(KHOI_VIET[s][1],"Thiên Việt");
  TU_HOA[s].forEach((n,i)=>{const p=r.pos[n];if(p!=null)add(p,"Hóa "+HOA[i],i===3?"xau":"tot");});
  add(6-b,"Thiên Khốc");add(6+b,"Thiên Hư");
  add([9,6,3,0][g],"Đào Hoa");add(3-b,"Hồng Loan");add([5,2,11,8][g],"Kiếp Sát");
  add(9-b,"Thiên Hỷ");add(b+9,"Phúc Đức");add(b+9,"Thiên Đức");add(b+7,"Long Đức");add(b+5,"Nguyệt Đức");
  {const dir=r.thuan?1:-1;add(lt+dir*7,"Hỷ Thần");add(lt+dir*3,"Tiểu Hao");add(lt+dir*9,"Đại Hao");}
  const tuoi=nx-r.y+1;
  const dvc=r.cells.find(c=>tuoi>=c.dh&&tuoi<c.dh+10);
  const thc=r.cells.find(c=>c.th===CHI[b]);
  return {lists,tuoi,namTen:CAN[s]+" "+CHI[b],dv:dvc?dvc.b:null,th:thc?thc.b:null,hoa:TU_HOA[s].map((n,i)=>({sao:n,hoa:HOA[i],b:r.pos[n]}))};
}
// sao lưu theo một cặp can chi (dùng cho nguyệt vận và đại vận); ghi vào lists, trả về tứ hóa
function saoCanChi(r,s,b,lists){
  const g=b%4;
  const add=(pos,n,k)=>lists[mod(pos,12)].push({n,k:k||(XAU.has(n)?"xau":"tot")});
  const hoa=TU_HOA[s].map((n,i)=>({sao:n,hoa:HOA[i],b:r.pos[n]}));
  hoa.forEach(h=>{if(h.b!=null)add(h.b,"Hóa "+h.hoa,h.hoa==="Kỵ"?"xau":"tot");});
  const lt=LOC_TON[s];add(lt,"Lộc Tồn");add(lt+1,"Kình Dương");add(lt-1,"Đà La");
  add([2,11,8,5][g],"Thiên Mã");add(KHOI_VIET[s][0],"Thiên Khôi");add(KHOI_VIET[s][1],"Thiên Việt");
  add([9,6,3,0][g],"Đào Hoa");add(3-b,"Hồng Loan");add(9-b,"Thiên Hỷ");
  return hoa;
}
// đại vận: 12 vận theo thứ tự tuổi, can chi của vận là can chi của cung
function daiVan(r){
  return r.cells.slice().sort((x,y)=>x.dh-y.dh).map(c=>{const lists=CHI.map(()=>[]);
    const hoa=saoCanChi(r,c.can,c.b,lists);
    return {b:c.b,tu:c.dh,den:c.dh+9,nam:r.y+c.dh-1,ten:CAN[c.can]+" "+CHI[c.b],lists,hoa};});
}
// nguyệt vận: tháng âm lịch m (1..12) của năm âm lịch nx.
// phai 'th': khởi từ cung tiểu hạn; 'tt': khởi từ cung Lưu Thái Tuế. Từ đó đếm nghịch tới tháng sinh, đếm thuận tới giờ sinh, được cung tháng Giêng.
function nguyetVan(r,nx,m,phai){
  const ys=mod(nx-4,10),yb=mod(nx-4,12),th=r.cells.find(c=>c.th===CHI[yb]);
  const goc=phai==='tt'||!th?yb:th.b,hb=CHI.indexOf(r.gio),gieng=mod(goc-(r.thang-1)+hb,12);
  const b=mod(m+1,12),s=mod(ys*2+2+(m-1),10),lists=CHI.map(()=>[]);
  const hoa=saoCanChi(r,s,b,lists);
  return {m,b:mod(gieng+m-1,12),can:s,chi:b,ten:CAN[s]+" "+CHI[b],lists,hoa};
}
// phi tứ hóa: can của mỗi cung hóa Lộc, Quyền, Khoa, Kỵ vào sao nào, sao đó ở cung nào.
// Trả về mảng 12 phần tử theo địa chi: {b, can, hoa:[{sao,hoa,b,tu}]}; tu = tự hóa (sao nằm ngay tại cung phát)
function phiHoa(r){
  return r.cells.map(c=>({b:c.b,can:c.can,hoa:TU_HOA[c.can].map((n,i)=>({sao:n,hoa:HOA[i],b:r.pos[n],tu:r.pos[n]===c.b}))}));
}
const api={CAN,CHI,CUNG,HANH,NAPAM,DS_TEN,lapLaSo,saoLuu,nguyetVan,daiVan,phiHoa,viTriTuVi,napam};
root.TuVi=api;
if(typeof module!=="undefined")module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
