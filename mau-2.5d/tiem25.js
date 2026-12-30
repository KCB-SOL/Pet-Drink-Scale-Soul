/* ==========================================================
   QUÁN: hoá đơn treo ở quầy, máy hỏng, băng rôn khuyến mãi, lời khách, câu hỏi đào tạo, thẻ quản trị,
   mở ô đất, thời tiết, đổi tên quán. Luật và số của bản gốc; khác một chỗ: người chơi tự chạm để trả hoá đơn.
   ========================================================== */
Object.assign(ICO,{
  don36:v24(`<path d="M5 2h14v19l-2.300-1.700L14.300 21 12 19.300 9.700 21l-2.400-1.700L5 21z" fill="#fffdf4" ${OSO}/><path d="M8 7h8M8 11h8M8 15h4" ${OSO}/><circle cx="15.500" cy="15" r="1.800" fill="#ffd24a" ${OSO}/>`),
  sua36:v24(`<path d="M14 9.500L5 18.500a2 2 0 003 3L17 12.500a5 5 0 005.500-7L19 9l-3-.5-.5-3L19 2a5 5 0 00-5 7.500z" fill="#a9bac5" ${OSO}/>`),
  loa36:v24(`<path d="M3 9v6h4l10 5V4L7 9z" fill="#ff8a3c" ${OSO}/><path d="M7 15l1 6h3l-1-5M20 9.500q1.500 2.500 0 5" fill="none" ${OSO}/>`),
  hoi36:v24(`<path d="M3 4h18v13H11l-5 4.500V17H3z" fill="#fff4dc" ${OSO}/><path d="M9.500 8.500q.3-2 2.500-2t2.500 2q0 1.500-2.500 2.700V12M12 14.300v.1" fill="none" ${OSO} stroke-width="2.200"/>`),
  but36:v24(`<path d="M4 20l1-5L16 4l4 4L9 19z" fill="#ffd24a" ${OSO}/><path d="M13.500 6.500l4 4M4 20l5-1" ${OSO}/>`),
  mua36:v24(`<path d="M7 15a4.500 4.500 0 010-9 6 6 0 0111 0 4.500 4.500 0 010 9z" fill="#dfe8f2" ${OSO}/><path d="M8 18l-1 3.500M12.500 18l-1 3.500M17 18l-1 3.500" stroke="#4f9fd0" stroke-width="2.200" stroke-linecap="round"/>`)
});
/* ---------- mục 37: hoá đơn treo ở quầy, chạm để trả ---------- */
const treoL=()=>ledgerState().treo||(ledgerState().treo=[]);
ledgerTick=()=>{
  const L=ledgerState(), now=Date.now(), ws=weekStart(now), ms=monthStart(now), treo=treoL(), them=(key,at,items,why)=>{ if(at<=L.since||L.paid.some(p=>p.key===key)||treo.some(p=>p.key===key)) return; const t=items.reduce((a,i)=>a+i[1],0); if(t<=0||now-L.since<DB.costs.graceDays*864e5){ ledgerPay(key,items,why); return } treo.push({key,items,why,at:now}) };
  them('w:'+dStr(ws),ws,weeklyBill(),'Chi phí tuần'); them('m:'+dStr(ms),ms,[[`Thuế ${Math.round(DB.costs.taxPct*100)}% doanh thu tháng trước`,Math.round(DB.costs.taxPct*salesBetween(monthStart(ms-864e5),ms))]],'Thuế tháng'); while(treo.length>3) treo.shift();
  if(treo.some(p=>now-p.at>3*864e5)) L.morale=Math.max(L.morale||0,now+864e5); /* để quá 3 ngày thì nhân sự buồn tới khi trả */
  if(!L.inc&&now-L.since>DB.costs.graceDays*864e5&&now-(L.incAt||0)>10*864e5&&L.incDay!==today()){ L.incDay=today(); if(Math.random()<.15) hongMay() }
};
const hongMay=()=>{ const L=ledgerState(); L.inc={k:pick(['Máy pha cà phê kêu lạ','Máy làm đá chảy nước','Vỡ một chồng ly']),cost:80+Math.floor(Math.random()*7)*10,at:Date.now()} };
function quanNgay(){ ledgerTick(); capQuan(); LUU.ban=true; if(HM.on) quanBay() }
VH.hoadon=()=>{
  const L=ledgerState(), t=treoL(), d=t[0], now=Date.now(), ws=weekStart(now), vao=salesBetween(ws,now+864e5), ra=L.paid.filter(p=>p.at>=ws).reduce((a,p)=>a+p.paid,0), B=bizDay(), up=billsUpcoming(); S_('tap');
  const dong=x=>x.items.map(i=>`<div class="kv36"><span>${esc25(i[0])}</span><b>${i[1]}</b></div>`).join(''), tong=x=>x.items.reduce((a,i)=>a+i[1],0);
  hop(`<div class="so36"><div><h3>${d?d.why:'Sổ thu chi'}</h3>${d?`${dong(d)}<div class="kv36 tong36"><span>Tổng</span><b>${ITEM.coin}${tong(d)}</b></div><button class="nut34" data-h="tra" ${S.coin>0?'':'disabled'}>${ICO.don36}${S.coin>=tong(d)?'Trả':'Trả '+S.coin+' xu'}</button>${S.coin<tong(d)?'<p><small>Trả thiếu thì nhân sự buồn 7 ngày.</small></p>':''}`:up.map(u=>`<div class="kv36"><span>${u.key[0]==='w'?'Tuần tới':'Thuế tháng này'}</span><b>${tong(u)}</b></div>`).join('')+(now-L.since<DB.costs.graceDays*864e5?'<p>Tuần đầu mở quán được miễn chi phí.</p>':'')}</div>
   <div><h3>Tuần này</h3><div class="kv36"><span>Thu</span><b>+${vao}</b></div><div class="kv36"><span>Chi</span><b>-${ra}</b></div><div class="kv36 tong36"><span>Lãi</span><b class="${vao<ra?'am36':''}">${vao-ra}</b></div><p>Hôm nay ${B.n} ly${B.satN?`, khách vui ${Math.round(B.sat/B.satN)}/100`:''}</p>${cot7()}</div></div>`,'rong34');
};
function cot7(){ const D=(ledgerState().days)||{}, L=[]; for(let i=6;i>=0;i--){ const t=new Date(Date.now()-i*864e5), k=dStr(t); L.push([['CN','T2','T3','T4','T5','T6','T7'][t.getDay()],(D[k]||{}).n||0]) } const mx=Math.max(4,...L.map(x=>x[1])); return `<div class="cot36">${L.map(([n,v])=>`<span><i style="height:${Math.round(v/mx*100)}%"></i><b>${v||''}</b><small>${n}</small></span>`).join('')}</div>` }
VH.tra=()=>{ const t=treoL(), d=t.shift(), L=ledgerState(); if(!d) return; const tg=d.items.reduce((a,i)=>a+i[1],0), thieu=S.coin<tg; ledgerPay(d.key,d.items,d.why); if(!thieu&&!t.length) L.morale=0; S_(thieu?'lose':'coin'); bao34(ICO.don36,thieu?'Trả thiếu, nhân sự buồn 7 ngày':`Đã trả ${tg} xu`,thieu); LUU.ban=true; quanBay(); if(t.length) VH.hoadon(); else hopDong(true); if(BA.on) banSign() };
/* ---------- mục 38: sự cố và khuyến mãi ---------- */
VH.suco=()=>{ const i=ledgerState().inc; if(!i) return; S_('tap'); hop(`<h3>${i.k}</h3><div class="to34">${ICO.sua36}</div><p>Để sau thì khách kém vui 3 ngày.</p><div class="cuoi34">${i.later?'':'<button class="nut34 phu34" data-h="suasau">Để sau</button>'}<button class="nut34" data-h="sua" ${S.coin>=i.cost?'':'disabled'}>${ITEM.coin}${i.cost} Sửa ngay</button></div>`) };
VH.sua=()=>{ const L=ledgerState(), i=L.inc; if(!i||S.coin<i.cost) return; S.coin-=i.cost; L.paid.push({key:'i:'+i.at,at:Date.now(),total:i.cost,paid:i.cost,items:[[i.k,i.cost]]}); L.inc=null; L.incAt=Date.now(); LUU.ban=true; S_('clean'); hopDong(true); quanBay(); bao34(ICO.sua36,'Máy chạy lại rồi') };
VH.suasau=()=>{ const i=ledgerState().inc; if(i) i.later=Date.now()+3*864e5; LUU.ban=true; hopDong(true); quanBay() };
VH.qc=()=>{ const L=ledgerState(), c=DB.costs.mkt, on=L.mkt>Date.now(), h=Math.ceil((L.mkt-Date.now())/36e5); S_('tap'); hop(`<h3>Khuyến mãi</h3><div class="to34">${ICO.loa36}</div><p>${on?`Còn ${h>48?Math.ceil(h/24)+' ngày':h+' giờ'}. Mỗi ngày bán thêm ${c.cap} ly.`:`Treo băng rôn ${c.days} ngày: mỗi ngày bán thêm ${c.cap} ly, khách vui hơn.`}</p>${on?'':`<div class="cuoi34"><button class="nut34" data-h="qcchay" ${S.coin>=c.cost?'':'disabled'}>${ITEM.coin}${c.cost} Treo lên</button></div>`}`) };
VH.qcchay=()=>{ const L=ledgerState(), c=DB.costs.mkt; if(L.mkt>Date.now()||S.coin<c.cost) return; S.coin-=c.cost; L.mkt=Date.now()+c.days*864e5; L.paid.push({key:'k:'+Date.now(),at:Date.now(),total:c.cost,paid:c.cost,items:[['Khuyến mãi',c.cost]]}); capQuan(); LUU.ban=true; S_('levelup'); hopDong(true); quanBay(); bao34(ICO.loa36,'Băng rôn đã treo') };
{ const c0=capQuan; capQuan=()=>{ c0(); if(ledgerState().mkt>Date.now()) DB.sellDrink.capDay+=DB.costs.mkt.cap } }
/* vật bày ở quầy: hoá đơn, máy hỏng, băng rôn */
const DONSVG=V(90,130,`<path d="M45 0v16" stroke="#5a2c18" stroke-width="4"/><path d="M8 14h74v104l-12-9-12 9-13-9-13 9-12-9-12 9z" fill="#fffdf4" stroke="#5a2c18" stroke-width="5" stroke-linejoin="round"/><rect x="33" y="6" width="24" height="16" rx="4" fill="#e8583c" stroke="#5a2c18" stroke-width="4"/><path d="M20 42h50M20 58h50M20 74h28" stroke="#b9a58a" stroke-width="6" stroke-linecap="round"/><circle cx="62" cy="84" r="13" fill="#ffd24a" stroke="#5a2c18" stroke-width="4"/>`),
  KHOI=V(120,150,[0,1,2].map(i=>`<circle cx="${50+i*12}" cy="120" r="${15+i*3}" fill="#6a6470" opacity=".7"><animate attributeName="cy" values="130;10" dur="2.400s" begin="${-i*.8}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".75;0" dur="2.400s" begin="${-i*.8}s" repeatCount="indefinite"/></circle>`).join('')),
  SUASVG=V(76,76,el_(38,38,34,34,'#ffd24a','stroke="#5a2c18" stroke-width="5"')+`<svg x="15" y="15" width="46" height="46" viewBox="0 0 24 24">${inner(ICO.sua36)}</svg>`),
  RONSVG=on=>V(150,190,`<path d="M20 186V20M130 186V20" stroke="#8a5a34" stroke-width="9" stroke-linecap="round"/><path d="M12 24h126v74q-63 22-126 0z" fill="${on?'#e8483f':'#d9c4a0'}" stroke="#5a2c18" stroke-width="5" stroke-linejoin="round"/><path d="M12 24h126v14H12z" fill="${on?'#ffd24a':'#c3aa80'}" stroke="#5a2c18" stroke-width="4"/><svg x="50" y="40" width="50" height="50" viewBox="0 0 24 24">${inner(ICO.loa36)}</svg>`);
function quanBay(){
  if(!HM.on||!HM.rm||!HM.rm[1]) return; HM.rm[1].querySelectorAll('.vat36').forEach(e=>e.remove()); if(HM.rm[0]) HM.rm[0].querySelectorAll('.vat36').forEach(e=>e.remove()); if(S.dau) return; const L=ledgerState(), on=L.mkt>Date.now(), h0=host;
  host=HM.rm[1]; if(treoL().length){ hot(bill(DONSVG,74,107,RW+92,-74,150,'vat36 rung36'),'q36:hoadon') }
  if(L.inc){ bill(KHOI,110,138,RW+226,-104,190,'vat36'); if(!L.inc.later||L.inc.later<Date.now()) hot(bill(SUASVG,70,70,RW+226,-96,236,'vat36 rung36'),'q36:suco'); else hot(bill(SUASVG,56,56,RW+226,-96,210,'vat36'),'q36:suco') }
  host=HM.rm[0]; if(L.mkt||(S.stats&&S.stats.questDone>=3)||S.thu) hot(bill(RONSVG(on),118,150,448,40,0,'vat36'),'q36:qc'); host=h0;
}
{ const s0=homeScene; homeScene=()=>{ s0(); quanBay() } }
/* ---------- mục 39: khách vui hay mếu, kèm một lời ngắn ---------- */
const LOIKH={good:['Ngon quá!','Mai lại ghé!','Quán xinh ghê!','Pha chuẩn vị!'],ok:['Cảm ơn nha.','Vị ổn đó.'],'Chỗ ngồi':['Ít ghế quá…'],'Phục vụ':['Chờ lâu ghê…'],'Sạch sẽ':['Bàn chưa lau…'],'Menu':['Ít món quá…'],bo:['Thôi mình đi…','Đợi lâu quá!']};
const MATKH=k=>V(80,80,el_(40,40,35,35,k==='good'?'#ffd24a':k==='ok'?'#ffe9a8':'#9fc3e0','stroke="#5a2c18" stroke-width="5"')+`<path d="M28 32v5M52 32v5" stroke="#5a2c18" stroke-width="7" stroke-linecap="round"/><path d="${k==='good'?'M24 48q16 20 32 0':k==='ok'?'M27 53h26':'M25 60q15-17 30 0'}" fill="none" stroke="#5a2c18" stroke-width="6" stroke-linecap="round"/>`+(k==='low'?'<path d="M58 40q8 11 0 15-8-4 0-15z" fill="#4f9fd0"/>':''));
function khachNoi(g,vui){ let k='low', t; if(!vui) t=pick(LOIKH.bo); else { const f=window.__lastSay||guestSay(); k=f.k; t=k==='low'?null:pick(LOIKH[k]||LOIKH.ok); if(!t){ const s=shopSat().parts.filter(p=>p[2]>0).sort((a,b)=>a[1]/a[2]-b[1]/b[2])[0]; t=pick(LOIKH[s&&s[0]]||LOIKH.ok) } } add({img:sprite('mat36'+k,MATKH(k),100),x:g.x,y:-250,z:g.z+22,vy:-26,s:62,life:1500,grow:1}); add({k:'num',x:g.x,y:-200,z:g.z+22,vy:-14,txt:t,c:'#fff',s:26,life:1700}) }
{ const r0=khachRa; khachRa=(i,vui)=>{ const g=BA.g[i]; if(g&&g.st!=='ra') khachNoi(g,vui); return r0(i,vui) } }
/* ---------- mục 40: ba câu đào tạo mỗi ngày ---------- */
VH.quiz=()=>{
  const q=quizState(), n=q.ans.length, dung=q.ans.filter(a=>a.ok).length; S_('tap'); if(n>=DB.quiz.perDay||!q.list[n]){ hop(`<h3>Xong buổi hôm nay</h3><div class="to34">${ICO.hoi36}<b>${dung}/${DB.quiz.perDay}</b></div>${Object.entries(DB.quizTopics).map(([k,t])=>{ const s=Math.max(...t.roles.map(r=>S.skill[r]||0)); return `<div class="kv36"><span>${t.name}</span><b>${s}</b></div>` }).join('')}<p>Tay nghề càng cao, pet đứng vị trí đó càng giỏi. Mai có 3 câu mới.</p>`); return }
  const {t,i}=q.list[n], x=DB.quizBank[t][i], o=quizOpts(t,i); hop(`<div class="dau36"><b>${DB.quizTopics[t].name}</b><span>${times(DB.quiz.perDay,j=>`<u class="${j<n?(q.ans[j].ok?'dung36':'sai36'):''}"></u>`)}</span></div><h3 class="cau36">${x[0]}</h3><div class="chon36">${o.map((a,j)=>`<button data-h="tl" data-v="${j}">${a}</button>`).join('')}</div>`,'rong34');
};
VH.tl=(v)=>{ const q=quizState(), n=q.ans.length; if(n>=DB.quiz.perDay) return; const {t,i}=q.list[n], x=DB.quizBank[t][i], o=quizOpts(t,i), k=+v, ok=o[k]===x[1]; q.ans.push({t,i,ok}); if(ok){ S.coin+=DB.quiz.coin; DB.quizTopics[t].roles.forEach(r=>S.skill[r]=(S.skill[r]||0)+satSkill()) } S_(ok?'coin':'nav'); LUU.ban=true; const e=$q('.hop34'); e.querySelectorAll('.chon36 button').forEach((b,j)=>{ b.disabled=true; b.className=o[j]===x[1]?'dung36':j===k?'sai36':'mo34' }); const d=document.createElement('div'); d.className='giai36'; d.innerHTML=`<p><b>${ok?`Đúng, +${DB.quiz.coin} xu.`:'Chưa đúng.'}</b> ${x[5]}</p><button class="nut34" data-h="quiz">${q.ans.length>=DB.quiz.perDay?'Xem kết quả':'Câu tiếp'}</button>`; e.querySelector('.the34').append(d); if(SO.on) soVe() };
/* ---------- mục 41: thẻ quản trị trong tab Tri thức ---------- */
{ const t0=TRANG.the; TRANG.the=()=>{
  const q=quizState(), con=DB.quiz.perDay-q.ans.length, dau=`<div class="loc36"><button data-so="tri" data-v="" class="${SO.tri?'':'on'}">${ICO.map}Vùng</button><button data-so="tri" data-v="1" class="${SO.tri?'on':''}">${ICO.cho}Quản quán</button><button data-h="quiz" class="${con>0?'bao26':''}">${ICO.hoi36}Hỏi đáp ${q.ans.length}/${DB.quiz.perDay}</button></div>`;
  if(!SO.tri){ const L=t0(); L[0]=dau+L[0]; return L }
  const s=DB.opsCards.find(c=>c.id===SO.ops&&opsOpen(c))||DB.opsCards.find(opsOpen), n=DB.opsCards.find(c=>!opsOpen(c)); return [dau+DB.opsGroups.map(g=>`<div class="nhom36" style="--c:${g.col}"><b>${g.name}</b><div>${DB.opsCards.filter(c=>c.g===g.id).map(c=>opsOpen(c)?`<button data-so="ops" data-v="${c.id}" class="${s===c?'on':''}" aria-label="${esc25(c.t)}">${ICO.den}</button>`:`<button disabled aria-label="Xong ${c.at} việc để mở">${ICO.o_khoa}</button>`).join('')}</div></div>`).join(''),
   (s?`<h3>${s.t}</h3><p class="doc26">${s.d}</p>${s.tip?`<p class="doc26 meo36"><b>Mẹo:</b> ${s.tip}</p>`:''}`:'<p class="doc26">Làm việc ở quán để mở thẻ.</p>')+`<div class="cuoi26"><b>${opsCount()}/${DB.opsCards.length}</b>${vach(opsCount(),DB.opsCards.length,'#ffb52e')}${n?`<small>Thẻ kế mở khi xong ${n.at} việc, đang có ${opsDone()}</small>`:''}</div>`];
} }
function tiemBam(b){ const {so:k,v}=b.dataset; if(k==='tri'){ SO.tri=v; S_('nav') } else if(k==='ops'){ SO.ops=v; S_('tap') } else return false; soVe(); return true }
/* ---------- mục 42: mua thêm ô đất ---------- */
function datMua(){ const g=gardenState(), s=DB.garden.expand.find(e=>e.at===g.plots+1); if(!s) return; S_('tap'); hop(`<h3>Mở ô đất số ${s.at}</h3><div class="to34">${ICO.garden}</div><div class="cuoi34"><button class="nut34" data-h="muadat" ${S.coin>=s.cost?'':'disabled'}>${ITEM.coin}${s.cost}${S.coin>=s.cost?'':'<small>Chưa đủ xu</small>'}</button></div>`) }
VH.muadat=()=>{ const g=gardenState(), n=g.plots; expandGarden(); if(g.plots===n) return; hopDong(true); LUU.ban=true; S_('levelup'); HM.plots.forEach(q=>q.k=''); gardenPaint(); const q=HM.plots[n]; if(q) for(let j=0;j<8;j++) add({k:'puff',x:q.x+rnd(-40,40),y:-40,z:q.z+20,vy:-60,c:'#a8703f',s:26,life:520}) };
/* ---------- mục 43: thời tiết theo ngày, dùng chung lớp rơi của khung lễ ---------- */
const troiNay=()=>S.troi||weatherToday();
function troiVe(){
  let e=$q('.troi36'); const w=troiNay(), ngoai=['street','garden'].includes((ZONES[HM.z]||{}).id), k=HM.on&&!S.dau?w+(ngoai?'n':'t'):''; if(!e){ e=document.createElement('div'); e.className='troi36'; $q('.khung25').before(e) } if(e.dataset.k===k) return; e.dataset.k=k;
  e.innerHTML=!k||w==='sun'?'':`<s style="opacity:${w==='rain'?(ngoai?.34:.2):(ngoai?.18:.08)}"></s>`+(w==='rain'&&ngoai&&!calm?times(SM?16:28,i=>`<i style="left:${((i+Math.random())/(SM?16:28)*108-4).toFixed(1)}%;animation-duration:${rnd(.55,.9).toFixed(2)}s;animation-delay:${(-rnd(0,.9)).toFixed(2)}s"></i>`):'');
}
/* ---------- mục 44: tên quán ---------- */
VH.tenquan=()=>{ hop(`<h3>Tên quán của bạn</h3><input class="nhap34" maxlength="20" value="${esc25(shopState().name)}" aria-label="Tên quán"><div class="cuoi34"><button class="nut34" data-h="luuquan">Lưu</button></div>`); const i=$q('.nhap34'); i.focus(); i.select() };
VH.luuquan=()=>{ const v=$q('.nhap34').value.trim().slice(0,20); if(!v){ lac34($q('.nhap34')); return } shopState().name=v; LUU.ban=true; S_('levelup'); hopDong(true); if(SO.on) soVe(); else if(PHAT&&MAYCHU&&S.hoi39&&S.hang39==null) moi39() };
{ const n0=TRANG.nv; TRANG.nv=()=>{ const L=n0(); L[0]=`<button class="bienq36" data-h="tenquan" aria-label="Đổi tên quán"><b>${esc25(shopState().name)}</b>${ICO.but36}</button>`+L[0]; return L } }
const quanCham=k=>VH[k]&&VH[k]();
function tiemTick(){ troiVe() }
