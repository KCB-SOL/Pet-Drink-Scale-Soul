/* ==========================================================
   SỔ THU CHI VÀ BÁO CÁO: sổ tiền theo tuần, báo cáo lời lỗ 7 ngày hoặc 4 tuần, món bán chạy, điểm hoà vốn, chốt ca.
   Tiền thuê, lương, điện nước, thuế, sự cố, khuyến mãi: của bản gốc. Thêm: ghi tiền mua nguyên liệu, sắm đồ và giá vốn từng ly.
   ========================================================== */
Object.assign(ICO,{ sotc41:v24(`<path d="M4 3h13a2 2 0 012 2v16H6a2 2 0 01-2-2z" fill="#5fae8a" ${OSO}/><path d="M8 3v18" ${OSO}/><path d="M10.500 6.500h6v4h-6z" fill="#fff4dc" ${OSO}/><circle cx="17.500" cy="16.500" r="5" fill="#ffd24a" ${OSO}/><path d="M17.500 14v5M15.800 15.500q1.700-1.500 3.400 0M15.800 17.600q1.700 1.500 3.400 0" fill="none" stroke="#8a5a14" stroke-width="1.300"/>`) });
TABSO.sotc=[['tc','sotc41','Thu chi'],['bc','bieu','Báo cáo']];
const so_=n=>(n<0?'−':'')+Math.abs(Math.round(n)).toLocaleString('vi-VN'), CT=d=>{ const L=ledgerState(), c=L.ct||(L.ct={}); if(!c[d]){ c[d]={mua:0,sam:0,von:0,mon:{}}; const K=Object.keys(c).sort(); while(K.length>70) delete c[K.shift()] } return c[d] };
const vonLy=r=>Object.entries(r.mats).reduce((a,[k,n])=>a+(DB.matById[k]?DB.matById[k].cost*n:0),0);
{ const s0=sellDrink; sellDrink=function(id){ const c0=S.coin, r=s0.apply(this,arguments), an=S.coin-c0; if(an>0){ const c=CT(today()), v=vonLy(DB.recipeById[id]), m=c.mon[id]||(c.mon[id]=[0,0,0]); m[0]++; m[1]+=an; m[2]+=v; c.von+=v; if(BA.on&&BA.ca){ const q=BA.ca; q.n++; q.thu+=an; q.von+=v; q.mon[id]=(q.mon[id]||0)+1 } LUU.ban=true } return r };
  const m0=buyMat; buyMat=function(){ const c0=S.coin, r=m0.apply(this,arguments); if(S.coin<c0) CT(today()).mua+=c0-S.coin; return r };
  const f0=buyFurn; buyFurn=function(id){ const c0=S.coin, r=f0.apply(this,arguments); if(S.coin<c0&&furnPlace(id)==='shop') CT(today()).sam+=c0-S.coin; return r } }
/* gộp số trong khoảng [a,b) */
const LOAICHI=[['Nguyên liệu','thung'],['Mặt bằng','home'],['Lương','nguoi'],['Điện nước','light41'],['Thuế','so'],['Sửa chữa','sua36'],['Khuyến mãi','loa36'],['Sắm đồ','ghe']];
ICO.light41=v24(`<path d="M13 2L5 13h6l-1 9 9-12h-6z" fill="#ffd24a" ${OSO}/>`);
const loaiChi=t=>/mặt bằng/i.test(t)?1:/^Lương/.test(t)?2:/^Điện/.test(t)?3:/^Thuế/.test(t)?4:/khuyến mãi/i.test(t)?6:5;
function gop41(a,b){
  const L=ledgerState(), o={thu:salesBetween(a,b),chi:Array(8).fill(0),von:0,n:0,sat:0,satN:0,mon:{}}, trong=k=>{ const t=new Date(k+'T12:00:00').getTime(); return t>=a&&t<b };
  Object.entries(L.ct||{}).forEach(([k,c])=>{ if(!trong(k)) return; o.chi[0]+=c.mua; o.chi[7]+=c.sam; o.von+=c.von; Object.entries(c.mon).forEach(([id,m])=>{ const q=o.mon[id]||(o.mon[id]=[0,0,0]); m.forEach((v,i)=>q[i]+=v) }) });
  Object.entries(L.days||{}).forEach(([k,d])=>{ if(!trong(k)) return; o.n+=d.n||0; o.sat+=d.sat||0; o.satN+=d.satN||0 });
  L.paid.forEach(p=>{ if(p.at<a||p.at>=b||!p.paid) return; const k=p.paid/(p.total||p.paid); (p.items||[]).forEach(i=>o.chi[loaiChi(i[0])]+=i[1]*k) });
  o.chi=o.chi.map(Math.round); o.tong=o.chi.reduce((x,y)=>x+y,0); o.cd=o.chi.slice(1,7).reduce((x,y)=>x+y,0); return o;
}
const ngay41=t=>new Date(t).toLocaleDateString('vi-VN',{day:'numeric',month:'numeric'});
TRANG.tc=()=>{
  const L=ledgerState(), now=Date.now(), w=Math.max(0,Math.min(9,SO.tuan||0)), a=weekStart(weekStart(now)-w*7*864e5+36e5), b=weekStart(a+7.5*864e5), g=gop41(a,b), t=treoL(), up=billsUpcoming(), con=g.thu-g.tong, mien=now-L.since<DB.costs.graceDays*864e5;
  const hd=(x,nut)=>`<div class="hd41 ${nut?'treo41':''}"><b>${nut?x.why:(x.key[0]==='w'?'Tiền tuần, ':'Thuế, ')+ngay41(x.at)}</b><em>${so_(x.items.reduce((q,i)=>q+i[1],0))}</em><small>${x.items.filter(i=>i[1]>0).map(i=>i[0].replace(/ doanh thu.*| mặt bằng| nhân sự/,'')+' '+so_(i[1])).join(', ')}</small>${nut?'<button class="nhan26" data-h="hoadon">Trả</button>':''}</div>`;
  const G=L.paid.filter(p=>!p.zero&&p.at>=a&&p.at<b).slice(-4).reverse();
  return [`<div class="tuan41"><button data-so="tuan" data-v="1" ${w>8||a<=L.since?'disabled':''} aria-label="Tuần trước">${ICO.lui}</button><b>${w?`${ngay41(a)} đến ${ngay41(b-36e5)}`:'Tuần này'}</b><button data-so="tuan" data-v="-1" class="sau41" ${w?'':'disabled'} aria-label="Tuần sau">${ICO.lui}</button></div>
    <div class="so41"><div class="thu41"><i>${ICO.counter}</i><span>Bán ${g.n} ly</span><b>+${so_(g.thu)}</b></div>${LOAICHI.map(([n,ic],i)=>g.chi[i]?`<div><i>${ICO[ic]||ICO.so}</i><span>${n}</span><b>−${so_(g.chi[i])}</b></div>`:'').join('')||''}${g.tong?'':'<p>Chưa chi khoản nào.</p>'}</div><div class="con41 ${con<0?'am41':''}"><span>Còn lại</span><b>${con>0?'+':''}${so_(con)}</b></div>`,
   `${t.length?`<h4>Đang chờ trả</h4>${t.map(x=>hd(x,1)).join('')}`:''}<h4>Sắp tới hạn</h4>${up.map(x=>hd(x)).join('')}${mien?`<p class="ghi26">Quán mới mở được miễn hoá đơn, còn ${Math.ceil((L.since+DB.costs.graceDays*864e5-now)/864e5)} ngày.</p>`:''}${G.length?`<h4>Đã trả</h4>${G.map(p=>`<div class="tra41"><span>${ngay41(p.at)}</span><span>${p.items.map(i=>i[0].replace(/ \(.*| doanh thu.*/,'')).join(', ')}</span><b>${p.waived?'miễn':so_(p.paid)}</b></div>`).join('')}`:''}`];
};
/* lời khuyên từ chính số của quán, nhiều nhất hai câu */
function khuyen41(g,ct){
  const o=[], M=Object.entries(g.mon).filter(([k])=>DB.recipeById[k]), lo=M.filter(([,m])=>m[2]>m[1]).sort((x,y)=>(y[1][2]-y[1][1])-(x[1][2]-x[1][1]))[0], ty=g.thu?g.von/g.thu:0;
  if(!g.n) return ['Chưa bán ly nào trong khoảng này. Mở quầy là sổ bắt đầu có số.'];
  if(lo) o.push(`<b>${DB.recipeById[lo[0]].name}</b> bán ${Math.round(lo[1][1]/lo[1][0])} mà nguyên liệu mua hết ${Math.round(lo[1][2]/lo[1][0])}. Càng bán càng lỗ, để pha cho bé uống trước trận thì hợp hơn.`);
  if(ty>.35) o.push(`Nguyên liệu mua chiếm ${Math.round(ty*100)}% doanh thu. Ngoài đời nhiều quán cố giữ quanh 25 đến 35%. Dùng thêm đồ vườn nhà trồng thì nhẹ hơn.`);
  if(ct.can&&ct.tb<ct.can) o.push(`Đang bán ${ct.tb.toFixed(1)} ly một ngày, cần ${ct.can} ly mới đủ tiền nhà, lương, điện nước.`);
  if(o.length<2&&g.satN){ const x=shopSat().parts.filter(p=>p[2]>0).sort((p,q)=>p[1]/p[2]-q[1]/q[2])[0]; if(x&&x[1]/x[2]<.6) o.push(`Khách chấm thấp nhất ở <b>${x[0].toLowerCase()}</b>. Cải thiện chỗ này trước.`) }
  if(!o.length) o.push(`Số đẹp. Nguyên liệu mua chỉ ${Math.round(ty*100)}% doanh thu, giữ nhịp này nhé.`); return o.slice(0,2);
}
function hoaVon(g,ngay){ const cd=weeklyBill().reduce((a,i)=>a+i[1],0), lg=g.n?(g.thu*(1-DB.costs.taxPct)-g.von)/g.n:0; return {can:lg>0?Math.ceil(cd/7/lg):0,tb:g.n/ngay,cd} }
TRANG.bc=()=>{
  const now=Date.now(), dem=(()=>{ const d=new Date(now); d.setHours(0,0,0,0); return d.getTime() })(), T4=SO.ky41==='t', C=T4?times4(i=>{ const a=weekStart(weekStart(now)-(3-i)*7*864e5+36e5); return [i===3?'Tuần này':ngay41(a),gop41(a,weekStart(a+7.5*864e5))] }):Array.from({length:7},(_,i)=>{ const a=new Date(dem); a.setDate(a.getDate()-6+i); const b=new Date(a); b.setDate(b.getDate()+1); return [i===6?'Nay':['CN','T2','T3','T4','T5','T6','T7'][a.getDay()],gop41(a.getTime(),b.getTime())] });
  const a0=T4?weekStart(weekStart(now)-21*864e5+36e5):dem-6*864e5-36e5, g=gop41(a0,dem+864e5), L=ledgerState(), so=Math.max(1,Math.min(T4?28:7,Math.ceil((now-L.since)/864e5))), h=hoaVon(g,so), lai=g.thu-g.von-g.cd, mx=Math.max(60,...C.map(c=>Math.max(c[1].thu,c[1].von+c[1].cd))), M=Object.entries(g.mon).filter(([k])=>DB.recipeById[k]).sort((x,y)=>y[1][0]-x[1][0]).slice(0,innerHeight<430?2:4), m1=M.length?M[0][1][0]:1;
  return [`<div class="ky41"><button data-so="ky41" data-v="" class="${T4?'':'on'}">7 ngày</button><button data-so="ky41" data-v="t" class="${T4?'on':''}">4 tuần</button><span><u class="t"></u>thu<u class="c"></u>chi</span></div><div class="bd41">${C.map(([n,q])=>`<span><b>${q.thu?so_(q.thu):''}</b><div><i style="height:${q.thu/mx*100}%"></i><i class="c" style="height:${(q.von+q.cd)/mx*100}%"></i></div><small>${n}</small></span>`).join('')}</div>
    <div class="ll41"><span>Doanh thu<b>${so_(g.thu)}</b></span><span>Nguyên liệu đã dùng<b>${so_(-g.von)}</b></span><span>Nhà, lương, điện, thuế, khác<b>${so_(-g.cd)}</b></span><span class="${lai<0?'am41':''}">${lai<0?'Lỗ':'Lãi'}<b>${so_(lai)}</b></span></div>`,
   `<div class="ch41"><span><b>${g.n}</b>ly</span><span><b>${g.n?Math.round(g.thu/g.n):0}</b>xu mỗi ly</span><span><b>${g.thu?Math.round(g.von/g.thu*100):0}%</b>giá vốn</span><span><b>${g.satN?Math.round(g.sat/g.satN):'–'}</b>khách vui</span></div>
    ${M.length?`<h4>Bán chạy</h4>${M.map(([k,m])=>`<div class="mon41"><img src="${anhLy(k)}" alt=""><span><em>${DB.recipeById[k].name}</em>${vach(m[0],m1,'#ffb52e')}</span><b>${m[0]} ly</b><b class="${m[1]<m[2]?'am41':'la41'}">${m[1]<m[2]?'':'+'}${so_(m[1]-m[2])}</b></div>`).join('')}`:''}
    ${h.can?`<div class="hv41">${ICO.dich||ICO.star}<span>Hoà vốn: <b>${h.can} ly</b> một ngày. Đang bán <b>${h.tb.toFixed(1)}</b>.</span></div>`:''}<div class="am41k"><img src="${matNPC()}" alt=""><div>${khuyen41(g,h).map(t=>`<p>${t}</p>`).join('')}</div></div>`];
};
function times4(f){ return [0,1,2,3].map(f) }
function thuBam(b){ const {so:k,v}=b.dataset; if(k==='tuan'){ SO.tuan=Math.max(0,(SO.tuan||0)+ +v); S_('nav') } else if(k==='ky41'){ SO.ky41=v; S_('tap') } else return false; soVe(); return true }
/* hoá đơn ở quầy và trong sổ dùng chung một bảng */
{ const t0=VH.tra; VH.tra=()=>{ t0(); if(SO.on&&SO.loai==='sotc') soVe() }; const h0=VH.hoadon; VH.hoadon=()=>{ h0(); if(SO.on) return; const e=$q('.hop34 .so36>div+div'); if(e) e.insertAdjacentHTML('beforeend',`<button class="nut34 phu34" data-h="mosotc">${ICO.sotc41}Mở sổ thu chi</button>`) } }
VH.mosotc=v=>{ hopDong(true); SO.tab=v==='bc'?'bc':'tc'; SO.tuan=0; setMode('sotc') };
/* rời quầy sau khi có bán: chốt ca như quán thật */
function chotCa(){
  const q=BA.ca; if(!q||!q.n||hdDang()||S.dau||hopOn()) return; BA.ca=null; const B=bizDay(), M=Object.entries(q.mon).sort((a,b)=>b[1]-a[1])[0], sat=B.satN?Math.round(B.sat/B.satN):null; S_('levelup');
  hop(`<h3>Chốt ca</h3><div class="ca41"><div class="bill41"><b>${esc25(shopState().name||'Quán nhỏ')}</b><div class="kv36"><span>Số ly</span><b>${q.n}</b></div><div class="kv36"><span>Doanh thu</span><b>${so_(q.thu)}</b></div><div class="kv36"><span>Nguyên liệu mua</span><b>${so_(-q.von)}</b></div><div class="kv36 tong36"><span>Lãi gộp</span><b class="${q.thu<q.von?'am36':''}">${so_(q.thu-q.von)}</b></div></div><div class="ben41">${M?`<img src="${anhLy(M[0])}" alt=""><p>Chạy nhất: <b>${DB.recipeById[M[0]].name}</b></p>`:''}${sat!=null?`<p>Khách vui <b>${sat}/100</b></p>`:''}<p>Hôm nay <b>${B.n}</b>/${DB.sellDrink.capDay} ly</p></div></div>${khachKe()}<div class="cuoi34"><button class="nut34 phu34" data-h="mosotc" data-v="bc">Xem báo cáo</button><button class="nut34" data-h="dong">Nghỉ tay</button></div>`,'rong34');
}
