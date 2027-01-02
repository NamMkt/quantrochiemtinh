(()=>{
const root=document.querySelector('#journey'),q=s=>root.querySelector(s),ring=q('.ring'),art=q('.focusArt'),copy=q('.orbit-copy'),skies=root.querySelectorAll('.sky')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const data=[
['la-so','Chiêm tinh',q('p').textContent,'Lập bản đồ sao'],
['tu-vi','Tử Vi','Theo dấu các vì sao trong mười hai cung để hiểu mình và những chặng đường phía trước.','Lập lá số ngay'],
['bat-tu','Bát Tự','Tìm hiểu thế cân bằng của ngũ hành qua năm, tháng, ngày và giờ sinh.','Lập Tứ Trụ'],
['tarot','Tarot','Giữ trong lòng một câu hỏi, để từng lá bài mở ra một góc nhìn mới.','Trải bài ngay'],
['than-so-hoc','Thần số học','Khám phá những con số gắn với tên bạn và nhịp chuyển của từng năm cá nhân.','Xem chỉ số'],
['human-design','Human Design','Lắng nghe cách cơ thể phản hồi trước mỗi lựa chọn của bạn.','Khám phá thiết kế'],
['kinh-dich','Kinh Dịch','Tĩnh tâm trước khi gieo quẻ, chiêm nghiệm lẽ biến đổi của sự việc.','Gieo quẻ ngay']]
let current=0,steps=0,layer=0,revision=0;
["Dùng ngày, giờ và nơi sinh để xem Mặt Trời, Mặt Trăng, Cung Mọc, 12 nhà và các góc chiếu.","Nhập ngày, giờ sinh và giới tính để xem chính tinh, phụ tinh, liên hệ giữa 12 cung và các đại vận.","Từ ngày, giờ sinh và giới tính, xem bốn trụ, ngũ hành, thập thần và các giai đoạn đại vận.","Nghĩ về một câu hỏi, chọn kiểu trải rồi tự rút bài để khám phá ý nghĩa từng lá.","Dùng ngày sinh để xem số chủ đạo, biểu đồ ngày sinh và bốn đỉnh cao. Thêm họ tên để xem các chỉ số theo tên.","Nhập ngày, giờ và nơi sinh để xem loại hình, cách ra quyết định và 9 trung tâm trên BodyGraph.","Tập trung vào một vấn đề, gieo sáu hào rồi xem quẻ chủ, hào động và quẻ biến nếu có."].forEach((t,i)=>data[i][2]=t)
const dock=[...document.querySelectorAll('header nav a[href*="#"]')]
dock.forEach((a,i)=>{
 a.setAttribute('aria-label',data[i][1])
 a.classList.toggle('chosen7',!i)
 a.style.setProperty('--art7','url(orbit7-'+(i?'thumb':'')+i+'.webp)')
})
const nodes=data.map(([,name],i)=>{
 const n=document.createElement('button'),angle=i*2*Math.PI/7
 n.className='node';n.type='button'
 n.style.left=50+50*Math.sin(angle)+'%';n.style.top=50-50*Math.cos(angle)+'%'
 n.innerHTML='<img alt="" src="orbit7-'+(i?'thumb':'')+i+'.webp"><span>'+name+'</span>'
 n.setAttribute('aria-pressed',String(!i));n.onclick=()=>select(i)
 n.onkeydown=e=>{let d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();select((i+d+7)%7);nodes[current].focus({preventScroll:true})}}
 ring.append(n);return n
})
function select(i){
 if(i===current||!data[i])return
 steps+=(i-current+10)%7-3;current=i
 dock.forEach((a,k)=>a.classList.toggle("chosen7",k===i))
 ring.style.transform='rotate('+(-steps*360/7)+'deg)'
 nodes.forEach((n,k)=>{n.style.transform='rotate('+(steps*360/7)+'deg)';n.setAttribute('aria-pressed',String(i===k))})
 const [slug,name,detail,cta]=data[i]
 q('h1').textContent=name;q('p').textContent=detail
 q('.primary').textContent=cta;q('.primary').href='tool.html'+([3,6].includes(i)?'':'?edit')+'#'+slug
 q('.center7').href=q('.primary').href;q('.center7').ariaLabel='Mở '+name
 q('.sample').hidden=i!==0
 art.src='orbit7-'+i+'.webp'
 if(!reduced.matches)for(const el of [art,copy]){
 el.getAnimations().forEach(a=>a.cancel())
 el.animate([{opacity:0,transform:el===art?'scale(.7) rotate(-24deg)':'translateY(18px)'},{opacity:1,transform:'none'}],{duration:el===art?740:480,easing:'ease-out'})}
 const stamp=++revision,img=new Image();img.src='orbit7-bg'+i+'.webp'
 img.decode().then(()=>{if(stamp!==revision)return
 skies[layer].style.opacity=0;layer=1-layer;skies[layer].style.backgroundImage='url('+img.src+')';skies[layer].style.opacity=1}).catch(()=>{})
}
let last=0,total=0,previous=0
root.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.metaKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||(scrollY>5&&root.getBoundingClientRect().bottom>innerHeight+1))return
 let t=performance.now(),d=Math.sign(e.deltaY)
 if(!d)return
 e.preventDefault()
 if(t-previous>170||Math.sign(total)!==d)total=0
 previous=t
 if(t-last<780)return
 total+=e.deltaY*(e.deltaMode?40:1)
 if(Math.abs(total)>=42){select((current+d+7)%7);last=t;total=0}
},{passive:false})
let start
root.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
root.addEventListener('touchend',e=>{if(!start)return
 let dx=start.clientX-e.changedTouches[0].clientX,dy=start.clientY-e.changedTouches[0].clientY;start=null
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4)select((current+Math.sign(dx)+7)%7)
},{passive:true})

})()

