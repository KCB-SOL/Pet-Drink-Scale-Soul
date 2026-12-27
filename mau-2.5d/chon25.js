/* ==========================================================
   CHỌN BÉ VÀ LỘ TRÌNH: màn đầu tiên của người chơi mới, cũng mở được từ lò ấp.
   Màn 1: 6 loài trên bục. Màn 2: lớn lên rồi rẽ 6 nhánh, chạm nhánh nào xem hình và chiêu cuối của nhánh đó.
   Ô diễn thử là chính sân đấu 2.5D thu nhỏ đặt vào khung (LT.khung), nên chiêu trông y như trong trận.
   Chỉ giới thiệu 6 nhánh trong DB.lifePath. Muốn đổi phần thưởng nuôi hợp nhánh: sửa THUONG.
   ========================================================== */
const LT={on:false,man:1,sp:'beano',f:'care',dich:null,vao:'dau',ban:false,cho:null,khung:null};
const THUONG=.06; /* nuôi khớp nhánh 100% thì cộng thêm 6% tiềm năng của 4 chỉ số */
const CSO=[['hp',1/1.2,'#ef5a5a','Máu','<path d="M12 20s-8-5-8-11a4.500 4.500 0 018-2.700A4.500 4.500 0 0120 9c0 6-8 11-8 11z" fill="#ef5a5a" stroke="#5a2c18" stroke-width="1.800"/>'],
  ['atk',1.9,'#f08a3c','Công','<path d="M19 3l2 2-9 11-4-4zM6 12l6 6M4 20l4-4" fill="#dfe6ec" stroke="#5a2c18" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'],
  ['def',1.9,'#6fb6e8','Thủ','<path d="M12 2l8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5z" fill="#6fb6e8" stroke="#5a2c18" stroke-width="1.800"/>'],
  ['spd',1.85,'#ffcb3a','Tốc độ','<path d="M14 2L5 13h6l-1 9 9-12h-6z" fill="#ffd24a" stroke="#5a2c18" stroke-width="1.800" stroke-linejoin="round"/>']];
const csSVG=c=>`<svg viewBox="0 0 24 24">${c[4]}</svg>`, coLT='<svg viewBox="0 0 24 24"><path d="M6 22V3" stroke="#5a2c18" stroke-width="2.600" stroke-linecap="round"/><path d="M7 4h12l-3 4 3 4H7z" fill="#e8322a" stroke="#5a2c18" stroke-width="1.800" stroke-linejoin="round"/></svg>';
ICO.chonbe=v24(`<path d="M12 21v-6M12 15q-7 0-7-6M12 15q7 0 7-6M12 15V8" fill="none" ${OSO} stroke-width="2.600"/><circle cx="5" cy="6.500" r="3" fill="#e0a02c" ${OSO}/><circle cx="12" cy="4.500" r="3" fill="#4f84e8" ${OSO}/><circle cx="19" cy="6.500" r="3" fill="#8a5ce8" ${OSO}/>`);
const duSVG=(L,c='#fff')=>`<svg viewBox="0 0 24 24"><path d="${L.d}" fill="none" stroke="${c}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const LOAI=()=>Object.keys(DEMO), anhLT=(sp,stage,form)=>anhPet({key:sp+':'+(form||stage),sp,stage,form});
const sanhSau=()=>Math.min(root.clientHeight,root.clientWidth)<430;
/* ---------- vẽ hai màn ---------- */
function ltVe(){
  const e=$q('.lt31'); e.classList.toggle('nho31',sanhSau()); e.dataset.man=LT.man; LT.man===1?ltMan1(e):ltMan2(e); ltKhung();
}
function ltMan1(e){
  e.innerHTML=(LT.vao==='dau'?'':`<button class="lui31" data-lt="lui" aria-label="Quay lại">${ICO.lui31}</button>`)+`<h2>Chọn bé đồng hành</h2><div class="ke31">${LOAI().map(k=>{ const s=DB.species[k]; return `<button class="be31 ${k===LT.sp?'on':''}" data-lt="loai" data-v="${k}" aria-label="${s.name}, ${s.vi}"><span class="den31"><img src="${anhLT(k,'adult')}" alt=""></span><span class="the31"><b>${s.name}</b><em>${s.vi}</em>${CSO.map(c=>`<span class="cs31" title="${c[3]}">${csSVG(c)}<i><s style="width:${Math.min(100,s.base[c[0]]*c[1])}%;background:${c[2]}"></s></i></span>`).join('')}<span class="sau31">${DB.lifePath.map(L=>`<u style="background:${L.col}">${duSVG(L)}</u>`).join('')}</span></span></button>` }).join('')}</div>`;
}
/* cây lộ trình: tính theo cỡ khung thật để vừa cả iPad lẫn iPhone nằm ngang */
function ltMan2(e){
  const s=DB.species[LT.sp], nho=sanhSau(), P0=getComputedStyle(e), pl=parseFloat(P0.paddingLeft), pr=parseFloat(P0.paddingRight), w=e.clientWidth-pl-pr, h=e.clientHeight, pw=nho?Math.min(270,w*.36):Math.min(408,w*.37), aw=w-pw-(nho?14:24);
  const pad=nho?10:h*.075, st=(h-pad*2)/6, sz=Math.min(nho?42:84,st-(nho?6:9)), nw=Math.min(nho?206:332,aw*.5), nx=aw-nw-6, ay=h*(nho?.36:.44), d1=nho?44:84, d2=nho?60:114, bx=nho?72:85, ax=Math.max(bx+d1/2+d2/2+14,nx*.62);
  const y=i=>pad+st*i+st/2, L=DB.lifePath, on=L.findIndex(l=>l.id===LT.f);
  const day=(l,i)=>{ const q=`M${ax} ${ay}C${ax+(nx-ax)*.55} ${ay} ${nx-(nx-ax)*.6} ${y(i)} ${nx+10} ${y(i)}`, o=i===on; return `<path d="${q}" stroke="#5a2c18" stroke-width="${(o?17:11)*(nho?.68:1)}"/><path d="${q}" stroke="${l.col}" stroke-width="${(o?11:6)*(nho?.66:1)}"/>` };
  e.innerHTML=`<button class="lui31" data-lt="lui" aria-label="Quay lại">${ICO.lui31}</button><div class="cay31" style="width:${aw}px"><svg width="${aw}" height="${h}" viewBox="0 0 ${aw} ${h}" fill="none" stroke-linecap="round"><path d="M${bx} ${ay}H${ax}" stroke="#5a2c18" stroke-width="${nho?9:13}"/><path d="M${bx} ${ay}H${ax}" stroke="#ffe9bd" stroke-width="${nho?4:6}" stroke-dasharray="1 ${nho?9:14}"/>${L.map((l,i)=>i===on?'':day(l,i)).join('')}${day(L[on],on)}</svg>
    ${[[bx,d1,'baby'],[ax,d2,'adult']].map(q=>`<div class="moc31" style="left:${q[0]-q[1]/2}px;top:${ay-q[1]/2}px;width:${q[1]}px;height:${q[1]}px"><img src="${anhLT(LT.sp,q[2])}" alt=""></div>`).join('')}
    ${L.map((l,i)=>{ const c=chieu({species:LT.sp,form:l.id}); return `<button class="nh31 ${i===on?'on':''}" data-lt="nhanh" data-v="${l.id}" style="left:${nx}px;top:${y(i)-sz/2}px;width:${nw}px;height:${sz}px;--z:${sz}px;--c:${l.col}" aria-label="Nhánh ${l.name}, chiêu ${c.ten}"><img src="${anhLT(LT.sp,'evo',l.id)}" alt=""><u>${duSVG(l)}</u><b>${l.name}</b><em>${ICO[c.ic]}</em>${LT.dich===l.id?`<i class="co31">${coLT}</i>`:''}</button>` }).join('')}</div>
    <div class="tab31">${LOAI().map(k=>`<button data-lt="loai" data-v="${k}" class="${k===LT.sp?'on':''}" aria-label="${DB.species[k].name}"><img src="${anhLT(k,'adult')}" alt=""></button>`).join('')}</div>
    <div class="tam31" style="width:${pw}px">${ltTam()}</div>`;
}
function ltTam(){
  const l=DB.lifePath.find(x=>x.id===LT.f), c=chieu({species:LT.sp,form:LT.f}), dat=LT.dich===LT.f;
  return `<div class="dien31"></div>
    <div class="tt31"><img src="${anhLT(LT.sp,'evo',LT.f)}" alt=""><div><h3>${formName({species:LT.sp,stage:'evo',form:LT.f})}</h3><p class="hd31" style="--c:${l.col}"><u>${duSVG(l)}</u>${l.name}</p><p class="goi31">${l.hint}</p><p class="cong31" title="Nuôi hợp nhánh thì được thưởng chỉ số">${CSO.map(csSVG).join('')}<b>+${Math.round(THUONG*100)}%</b></p></div></div>
    <div class="nut31"><button data-lt="dich" class="${dat?'on':''}" aria-pressed="${dat}">${coLT}${dat?'Đã chọn':'Mục tiêu'}</button><button data-lt="nuoi" class="xanh31">${LT.vao==='dau'?'Nuôi':'Ấp'} ${DB.species[LT.sp].name}</button></div>`;
}
ICO.lui31='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="#5a2c18" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* ---------- đặt sân đấu thật vào ô diễn thử ---------- */
function ltKhung(){
  const o=LT.on&&$q('.dien31'), t=$q('.tren31'); root.classList.toggle('dien32',!!o); if(!o){ stage.style.transform=`scale(${SC})`; stage.style.clipPath=''; t.innerHTML=''; return }
  const r=o.getBoundingClientRect(), q=root.getBoundingClientRect(), x=r.left-q.left, y=r.top-q.top, w=r.width, h=o.clientHeight, k=Math.max(w/W,h/H), cx=(W-w/k)/2, cy=(H-h/k)*.8, bo=(sanhSau()?14:21)/k, c=chieu({species:LT.sp,form:LT.f});
  stage.style.transform=`translate(${x-cx*k}px,${y-cy*k}px) scale(${k})`; stage.style.clipPath=`inset(${cy}px ${cx}px ${H-cy-h/k}px ${cx}px round ${bo}px ${bo}px 0 0)`;
  t.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`; t.innerHTML=`<button data-lt="dien" aria-label="Diễn lại chiêu ${c.ten}">${ICO.s1}</button><span><i>${ICO[c.ic]}</i>${c.ten}</span>`;
}
function ltPet(){ const p=demoPet(LT.sp), s=DB.species[LT.sp]; p.dna={...p.dna,hue:Math.round((s.hue[0]+s.hue[1])/2),pattern:0,size:1}; p.form=LT.f; setPet('A',p,1); const b=demoPet(LOAI()[(LOAI().indexOf(LT.sp)+2)%6]); setPet('B',b,1); for(const k of ['A','B']) Object.assign(U[k],spot(k),{y:0}); return p }
async function ltDien(){
  if(LT.man!==2) return; if(LT.ban){ LT.lai=true; skip=true; return } LT.ban=true; const k=DB.ult[LT.f], b={hp1:100,max1:100,hp2:100,max2:100,b1:[],b2:[]}; skip=false; combo={}; ltPet(); fighting=true; root.classList.add('danh');
  try{ await sleep(320); await play({kind:'ult',a:'A',sk:k.id}); if(k.pow>0){ const n=(k.fx&&k.fx.hits)||1; for(let i=0;i<n;i++) await play({kind:'hit',a:'A',sk:k.id,dmg:n>1?24:64,...b}) } else await play({kind:k.type==='heal'?'heal':'buff',a:'A',sk:k.id,heal:(k.fx&&k.fx.healPct)||0,...b}); await sleep(500) }
  finally{ if(ultK) ultEnd(); combo={}; fighting=false; skip=false; LT.ban=false; root.classList.remove('danh') }
  const c=LT.cho, l=LT.lai; LT.cho=null; LT.lai=false; if(c) c(); else if(l) ltDien();
}
/* đang diễn dở thì cho chiêu kết thúc ngay rồi mới rời màn */
const ltXong=f=>{ if(LT.ban){ LT.cho=f; skip=true } else f() };
/* ---------- vào, ra, bấm ---------- */
function ltMo(vao){ LT.vao=vao; LT.man=1; LT.sp=DEMO[me]?me:'beano'; LT.f=DB.lifePath[0].id; LT.dich=null; setMode('chon') }
function ltVao(){ LT.on=true; homeCam(); TH=OUT.caonguyen; backdrop(); scene(); ltPet(); ltVe() }
function ltDong(){ if(!LT.on) return; LT.on=false; ltKhung(); $q('.lt31').innerHTML='' }
function ltBam(b){
  const k=b.dataset.lt, v=b.dataset.v; if(LT.cho) return;
  if(k==='loai'){ S_('tap'); LT.sp=v; if(LT.man===1){ LT.man=2; LT.f=DEMO[v][0] } LT.dich=null; if(!DB.lifePath.some(l=>l.id===LT.f)) LT.f=DB.lifePath[0].id; ltVe(); ltDien() }
  else if(k==='nhanh'){ S_('mem'); LT.f=v; ltVe(); ltDien() }
  else if(k==='dien'){ if(!LT.ban) ltDien() }
  else if(k==='dich'){ S_('levelup'); LT.dich=LT.dich===LT.f?null:LT.f; ltVe() }
  else if(k==='lui'){ S_('nav'); ltXong(()=>{ if(LT.man===2){ LT.man=1; ltVe() } else setMode('egg') }) }
  else if(k==='nuoi'){ S_('levelup'); ltXong(ltNuoi) }
}
/* bé được chọn nằm trong một quả trứng: loài đã biết, độ hiếm vẫn may rủi tới lúc nở */
function ltNuoi(){
  const dau=LT.vao==='dau'; S.eggs=S.eggs||[]; if(dau) EG.seen=1; else eggStock();
  let e=!dau&&(eggStored().find(x=>x.type==='common')||eggStored()[0]); const i=EG.slots.findIndex((_,n)=>!slotEgg(n));
  if(!dau&&i<0){ setMode('egg'); title('<span>Ba ổ đang bận</span>'); sleep(1600).then(()=>title()); return }
  if(!e){ e={id:uid(),type:'common',start:null}; S.eggs.push(e); eggSeen()[e.id]=1 } e.loai=LT.sp; e.duong=LT.dich; e.start=Date.now()-(dau?hatchHours(e.type)*36e5*1.01:0); const o=dau?1:i; EG.slots[o]=e.id; LUU.ban=true;
  EG.dau=dau; setMode('egg'); if(dau) eggHatch(o);
}
/* quả đầu tiên nở xong: bé thành pet chính, về nhà và bắt đầu hướng dẫn */
function ltVeNha(p){ EG.dau=false; S.dau=false; S.stash=(S.stash||[]).filter(x=>x!==p); const cu=MINE[p.species]; if(cu&&S.pet===cu) S.pet=p; MINE[p.species]=p; me=p.species; S.pet=p; TV.f=TV.pf=1; EG.got=[]; LUU.ban=true; hdMo(); fade(1).then(()=>{ setMode('home'); fade(0) }) }
/* ---------- thưởng nuôi hợp nhánh: độ đầy của viên đá lúc tiến hoá ---------- */
function thuongNhanh(p,f){
  if(p.hop){ for(const k in p.hop) p.trainBonus[k]=(p.trainBonus[k]||0)-p.hop[k]; p.hop=null } const L=DB.lifePath.find(l=>l.id===f); if(!L) return 0;
  const v=lpVal(L,p), pot=potential(p); p.hop={}; for(const c of CSO){ const n=Math.round(pot[c[0]]*THUONG*v); p.hop[c[0]]=n; p.trainBonus[c[0]]=(p.trainBonus[c[0]]||0)+n } return THUONG*v*100;
}
