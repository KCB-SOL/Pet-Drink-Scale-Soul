/* ==========================================================
   CHỌN BÉ VÀ LỘ TRÌNH: màn đầu tiên của người chơi mới, cũng mở được từ lò ấp.
   Màn 1: chọn nhà (6 loài, mỗi loài một vùng, hồ sơ và 6 chỉ số). Màn 3: chọn phái (6 nhánh), bấm vào chiêu thì diễn trên cả màn hình bằng sân đấu thật.
   Chỉ giới thiệu 6 nhánh trong DB.lifePath. Muốn đổi phần thưởng nuôi hợp nhánh: sửa THUONG.
   ========================================================== */
const LT={on:false,man:1,sp:'beano',f:'care',dich:null,vao:'dau',ban:false,cho:null};
/* tên phái hiện cho người chơi, đủ hai tiếng như các phái khác; mã id giữ nguyên nên quán đang chơi không đổi gì */
for(const [id,name] of [['care','Chăm Sóc'],['mind','Thông Thái'],['battle','Đấu Sĩ']]) DB.lifePath.find(l=>l.id===id).name=name;
const THUONG=.06; /* nuôi khớp nhánh 100% thì cộng thêm 6% tiềm năng của 4 chỉ số */
const CSO=[['hp',1/1.2,'#ef5a5a','Máu','<path d="M12 20s-8-5-8-11a4.500 4.500 0 018-2.700A4.500 4.500 0 0120 9c0 6-8 11-8 11z" fill="#ef5a5a" stroke="#5a2c18" stroke-width="1.800"/>'],
  ['atk',1.9,'#f08a3c','Công','<path d="M19 3l2 2-9 11-4-4zM6 12l6 6M4 20l4-4" fill="#dfe6ec" stroke="#5a2c18" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'],
  ['def',1.9,'#6fb6e8','Thủ','<path d="M12 2l8 3v7c0 5-4 8-8 10-4-2-8-5-8-10V5z" fill="#6fb6e8" stroke="#5a2c18" stroke-width="1.800"/>'],
  ['spd',1.85,'#ffcb3a','Tốc độ','<path d="M14 2L5 13h6l-1 9 9-12h-6z" fill="#ffd24a" stroke="#5a2c18" stroke-width="1.800" stroke-linejoin="round"/>']];
const CS6=[...CSO,['int',1,'#8f7be8','Trí','<path d="M12 3a6.500 6.500 0 00-4 11.500V18h8v-3.500A6.500 6.500 0 0012 3zM9.500 21h5" fill="#c9bcff" stroke="#5a2c18" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round"/>'],['luck',1,'#58b84e','May mắn','<path d="M12 12C7 13 4 11 4.500 8S9 5 12 12zM12 12c5 1 8-1 7.500-4S15 5 12 12zM12 12c-4 1-6 5-3.500 7S13 17 12 12zM12 12c4 1 6 5 3.500 7" fill="#7fd06a" stroke="#5a2c18" stroke-width="1.700" stroke-linejoin="round"/>']];
/* tả ngắn từng loài: [thế mạnh, tính riêng có lợi, điều cần để ý]. Số liệu khớp với luật gốc (DB.species, act train, addBond, bệnh tan chảy) */
const TA={beano:['Nhanh và khôn','Tập luyện hiệu quả hơn 20%','Mau hết sức, nhớ cho ngủ'],milku:['Máu dày nhất, thủ chắc nhất','Gắn bó tăng nhanh hơn 25%','Ra đòn chậm, mau đói, dễ bẩn'],matcha:['Trí cao nhất','Tinh thần tụt chậm hơn 30%','Đòn đánh nhẹ, cần chơi cùng'],cacao:['Đánh mạnh nhất','Máu dày thứ hai, ít mệt','Đói rất nhanh, ra đòn chậm'],citrus:['Nhanh nhất','Công và may mắn đều cao','Máu mỏng nhất, mau chán'],glacio:['May mắn nhất, thủ rất chắc','Lâu đói nhất trong 6 loài','Đánh nhẹ, để bẩn là hao máu']};
const dinhCS=k=>Math.max(...LOAI().map(s=>DB.species[s].base[k]));
const csSVG=c=>`<svg viewBox="0 0 24 24">${c[4]}</svg>`, coLT='<svg viewBox="0 0 24 24"><path d="M6 22V3" stroke="#5a2c18" stroke-width="2.600" stroke-linecap="round"/><path d="M7 4h12l-3 4 3 4H7z" fill="#e8322a" stroke="#5a2c18" stroke-width="1.800" stroke-linejoin="round"/></svg>';
ICO.chonbe=v24(`<path d="M12 21v-6M12 15q-7 0-7-6M12 15q7 0 7-6M12 15V8" fill="none" ${OSO} stroke-width="2.600"/><circle cx="5" cy="6.500" r="3" fill="#e0a02c" ${OSO}/><circle cx="12" cy="4.500" r="3" fill="#4f84e8" ${OSO}/><circle cx="19" cy="6.500" r="3" fill="#8a5ce8" ${OSO}/>`);
const duSVG=(L,c='#fff')=>`<svg viewBox="0 0 24 24"><path d="${L.d}" fill="none" stroke="${c}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const LOAI=()=>Object.keys(DEMO), anhLT=(sp,stage,form)=>anhPet({key:sp+':'+(form||stage),sp,stage,form});
const sanhSau=()=>Math.min(root.clientHeight,root.clientWidth)<430;
/* ---------- ba màn mở đầu: đăng nhập (dkHoi trong he25.js), chọn nhà (man 1), chọn phái (man 3) ---------- */
/* mỗi loài một vùng: nền vẽ ở canhve25.js, sân diễn chiêu lấy vùng gần nhất trong OUT */
const VUNG53={beano:'caonguyen',milku:'doisuong',matcha:'doitra',cacao:'mietvuon',citrus:'vuoncam',glacio:'thunglung'};
/* màu chuẩn để giới thiệu loài: sắc, độ tươi, độ sáng (bé nở ra vẫn có màu riêng) */
const MAU53={beano:[26,64,50],milku:[44,70,80],matcha:[108,58,52],cacao:[10,56,44],citrus:[48,92,56],glacio:[196,74,60]};
const anh53=(sp,st,f)=>{ const k='h53:'+sp+st+(f||''); if(!anhSo[k]){ const c=MAU53[sp], p=petMau({key:k,sp,stage:st,form:f}); Object.assign(p.dna,{hue:c[0],sat:c[1],light:c[2]}); anhSo[k]=svgImg(petSVG(p,'ok','so'),200,200) } return anhSo[k] };
const nhe53=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* khung ảo: vẽ ở cỡ 852x393 rồi phóng cả khối cho vừa máy; trả cỡ ảo và lề tai thỏ */
function khung53(e){ const w=root.clientWidth||852, h=root.clientHeight||393, s=Math.min(w/852,h/393), c=getComputedStyle(e); return {s,w:w/s,h:h/s,pl:Math.max(24,parseFloat(c.paddingLeft)/s||0),pr:Math.max(26,parseFloat(c.paddingRight)/s||0),f:Math.min(1.25,h/s/393)} }
/* nền: tấm mới hiện dần đè lên tấm cũ, xong thì bỏ tấm cũ để nhả bộ nhớ */
function nen53(e,k,o={}){
  const box=e.querySelector('.nen53'), key=[k,o.dx||'',root.clientWidth,root.clientHeight].join(); if(box.dataset.k===key) return; box.dataset.k=key;
  const w=root.clientWidth, h=root.clientHeight, d=Math.min(devicePixelRatio||1,2,1900/w), cu=[...box.children], cv=document.createElement('canvas'); cv.width=Math.round(w*d); cv.height=Math.round(h*d); PC53.canh(cv,k,o); box.append(cv);
  const bo=()=>cu.forEach(c=>{ c.width=c.height=0; c.remove() }); if(cu.length&&!nhe53()){ cv.className='moi53'; setTimeout(bo,480) } else bo();
}
const bo53=e=>{ if(e) e.querySelectorAll('.nen53 canvas').forEach(c=>c.width=c.height=0) };
const pet53=(src,cx,chan,s,lit,x='')=>`<div class="pet53 ${x}" style="left:${cx-s/2}px;top:${chan-s*.87}px;width:${s}px;height:${s}px;--lit:${lit}"><img src="${src}" alt=""></div>`;
const LUI53='<button class="lui53" data-lt="lui" aria-label="Quay lại"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" stroke="#fff8e8" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
function ltVe(){
  const e=$q('.lt31'); if(!e.firstChild) e.innerHTML='<div class="nen53"></div><div class="noi53"></div>'; if(LT.man!==3) LT.man=1;
  const K=khung53(e), n=e.lastChild, c=PC53.V[LT.sp]; e.style.setProperty('--lit',c.lit); e.style.setProperty('--dk',c.dk); n.dataset.man=LT.man; n.style.cssText=`width:${K.w}px;height:${K.h}px;transform:scale(${K.s})`; (LT.man===1?veNha53:vePhai53)(e,n,K);
}
const bieu53=k=>{ /* sáu chỉ số dạng mạng nhện; loài nào đứng đầu chỉ số nào thì ô đó có nền vàng */
  const b=DB.species[k].base, c=PC53.V[k], mx=CS6.map(q=>dinhCS(q[0])), P=(i,v)=>{ const a=-Math.PI/2+i*Math.PI/3; return [116+Math.cos(a)*v,116+Math.sin(a)*v] }, vong=f=>'M'+CS6.map((q,i)=>P(i,f(q[0],i)).map(n=>n.toFixed(1)).join(' ')).join('L')+'z';
  return `<svg class="bieu53" viewBox="0 0 232 232" role="img" aria-label="${CS6.map(q=>q[3]+' '+b[q[0]]).join(', ')}"><path d="${vong(()=>78)}" fill="${PC53.al(c.dk,.55)}" stroke="#fff8e8" stroke-opacity=".5"/><path d="${vong(()=>52)}${vong(()=>27)}" fill="none" stroke="#fff8e8" stroke-opacity=".22"/><path d="${CS6.map((q,i)=>'M116 116L'+P(i,78).join(' ')).join('')}" stroke="#fff8e8" stroke-opacity=".2"/><path d="${vong((q,i)=>18+58*Math.max(0,b[q]/mx[i]-.35)/.65)}" fill="${PC53.al(c.lit,.62)}" stroke="#fffbe8" stroke-width="2" stroke-linejoin="round"/>${CS6.map((q,i)=>{ const n=b[q[0]]===mx[i], p=P(i,97); return `<g transform="translate(${p[0]-13} ${p[1]-19})">${n?'<circle cx="13" cy="13" r="17" fill="#ffd45e"/>':''}${csSVG(q).replace('<svg','<svg width="26" height="26"')}</g><text x="${p[0]}" y="${p[1]+(n?21:17)}" text-anchor="middle">${q[3]}</text>` }).join('')}</svg>`;
};
const SAO53='<svg viewBox="0 0 24 24"><path d="M12 2l3 6.500 7 .800-5.200 4.800 1.400 7L12 17.600 5.800 21l1.400-7L2 9.300l7-.800z" fill="#ffd45e"/></svg>', TIM53='<svg viewBox="0 0 24 24"><path d="M12 20s-8-5-8-11a4.500 4.500 0 018-2.700A4.500 4.500 0 0120 9c0 6-8 11-8 11z" fill="#ff9ab0"/></svg>', NHAC53='<svg viewBox="0 0 24 24"><path d="M12 3l10 18H2z" fill="#ffb45a" stroke="#ffb45a" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.500v5M12 17.600v.1" stroke="#4a1c10" stroke-width="2.600" stroke-linecap="round"/></svg>';
/* màn chọn nhà */
function veNha53(e,n,K){
  const k=LT.sp, s=DB.species[k], t=TA[k], cx=K.w/2, chan=K.h*.745, c=PC53.V[k]; nen53(e,k);
  n.innerHTML=`<div class="toi53"></div>${LT.vao==='dau'?'':LUI53}${PC53.buc(cx,chan-2,186*K.f,k)}${pet53(anh53(k,'adult'),cx,chan,250*K.f,PC53.al(c.lit,.7),'vao53')}
    <div class="trai53" style="left:${K.pl+12}px;top:${K.h*.5-(LT.vao==="dau"?140:126)}px"><h2><small>Nhà</small>${s.name}</h2><p class="cau53">${DB.house[k].d}</p><p class="tn53">${SAO53}<b>${t[0]}</b></p><p class="tn53">${TIM53}<span>${t[1]}</span></p><p class="tn53">${NHAC53}<span>${t[2]}</span></p></div>
    <div class="phai53" style="right:${K.pr}px;top:${K.h*.5-155}px">${bieu53(k)}</div>
    <div class="day53">${LOAI().map(q=>`<button data-lt="loai" data-v="${q}" class="${q===k?'on':''}" aria-label="Nhà ${DB.species[q].name}, ${DB.species[q].vi}" aria-pressed="${q===k}">${PC53.an(q)}</button>`).join('')}</div>
    <button class="nut53" data-lt="huong" style="right:${K.pr}px">Vào nhà ${s.name}</button>`;
}
/* màn chọn phái: sáu lá cờ treo như rèm quán, lá đang chọn dài hơn */
const du53=(l,m)=>`<path d="${l.d}" fill="none" stroke="${m}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`;
function co53(b,n,on,x){
  const h=on?158:132, M=PC53.mixc, D='#000000', T='#ffffff', id='co53'+n;
  return `<button class="co53 ${on?'on':''}" data-lt="nhanh" data-v="${b.id}" style="left:${x}px;height:${h}px" aria-label="Phái ${b.name}" aria-pressed="${on}"><svg class="vai53" width="66" height="${h}" viewBox="0 0 66 ${h}"><defs><linearGradient id="${id}" x1="0" x2="1">${[[0,D,.05,.3],[.25,T,.16,0],[.55,D,.03,.24],[.8,T,.1,0],[1,D,.3,.3]].map(g=>`<stop offset="${g[0]}" stop-color="${M(b.col,g[1],on?g[2]:g[3])}"/>`).join('')}</linearGradient></defs><path d="M3 0H63V${h-16}L33 ${h-1}L3 ${h-16}z" fill="url(#${id})"/><path d="M7 0V${h-19}L33 ${h-6}L59 ${h-19}V0" fill="none" stroke="#ffe9b0" stroke-width="${on?2:1.2}" stroke-opacity="${on?1:.55}"/></svg><svg class="dau53" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#fff4d8"/><circle cx="24" cy="24" r="19" fill="none" stroke="${b.col}" stroke-width="1.200"/><g transform="translate(9.500 9.500) scale(1.210)">${du53(b,M(b.col,D,.25))}</g></svg><span>${b.name.replace(' ','<br>')}</span></button>`;
}
function vePhai53(e,n,K){
  const k=LT.sp, L=DB.lifePath, q=Math.max(0,L.findIndex(l=>l.id===LT.f)), l=L[q], c=PC53.V[k], x0=K.w-K.pr-438, cx=(x0+K.pl-20)/2+6, dx=+(cx/K.w).toFixed(2), chan=K.h*.735, R=Math.min(150*K.f,cx-14), ch=chieu({species:k,form:l.id}), ev=DB.evo[k][l.id]; nen53(e,k,{dx,sx:dx,sr:1.1});
  n.innerHTML=`<div class="toi53 toi3"></div>
    <svg class="hao53" style="left:${cx-R}px;top:${chan-115*K.f-R}px" width="${R*2}" height="${R*2}" viewBox="-150 -150 300 300"><defs><radialGradient id="hao53"><stop offset=".35" stop-color="${l.col}" stop-opacity=".75"/><stop offset="1" stop-color="${l.col}" stop-opacity="0"/></radialGradient></defs><circle r="150" fill="url(#hao53)"/><circle r="128" fill="none" stroke="#fff4d0" stroke-width="2" stroke-opacity=".85"/><circle r="119" fill="none" stroke="#fff4d0" stroke-opacity=".6"/>${times(48,i=>`<path d="M0-119V-${i%4?123:112}" transform="rotate(${i*7.5})" stroke="#fff4d0" stroke-opacity=".8" stroke-width="1.500"/>`)}${times(6,i=>{ const a=(i*60-90)*Math.PI/180; return `<g transform="translate(${Math.cos(a)*128} ${Math.sin(a)*128})"><circle r="12" fill="${l.col}" stroke="#fff4d0" stroke-width="1.800"/><g transform="translate(-7 -7) scale(.58)">${du53(l,'#fff')}</g></g>` })}</svg>
    ${PC53.buc(cx,chan-2,170*K.f,k)}${pet53(anh53(k,'evo',l.id),cx,chan,235*K.f,PC53.al(c.lit,.7),'vao53')}${LUI53}
    <i class="xa53" style="left:${x0-12}px"></i>${L.map((b,i)=>co53(b,i,i===q,x0+i*73)).join('')}
    <div class="ta53" style="left:${x0}px;right:${K.pr}px;top:${190+(K.h-393)*.4}px"><h2>${formName({species:k,stage:'evo',form:l.id})}</h2><p>${ev[1]}</p><p class="goi53">${l.hint}: thêm ${Math.round(THUONG*100)}% chỉ số</p></div>
    <button class="ch53" data-lt="dien" style="left:${x0}px" aria-label="Xem chiêu ${ch.ten}"><i>${ICO[ch.ic]}</i>${ch.ten}<svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z" fill="#ffe08a"/></svg></button>
    <button class="nut53 n3" data-lt="nuoi" style="right:${K.pr}px">Theo phái ${l.name}</button>`;
}
/* ---------- diễn chiêu trên cả màn hình bằng chính sân đấu thật ---------- */
function ltKhung(mo){
  const t=$q('.tren31'), c=mo&&chieu({species:LT.sp,form:LT.f}); root.classList.toggle('dien32',!!mo);
  t.innerHTML=mo?`<button data-lt="thoi" aria-label="Thôi xem chiêu"></button><span><i>${ICO[c.ic]}</i>${c.ten}</span>`:'';
}
function ltPet(){ const p=demoPet(LT.sp), h=MAU53[LT.sp]; p.dna={...p.dna,hue:h[0],sat:h[1],light:h[2],pattern:0,size:1}; p.form=LT.f; setPet('A',p,1); const b=demoPet(LOAI()[(LOAI().indexOf(LT.sp)+2)%6]); if(b.form==='hidden') b.form='mind'; setPet('B',b,1); for(const k of ['A','B']) Object.assign(U[k],spot(k),{y:0}); return p }
async function ltDien(){
  if(LT.man!==3||LT.ban) return; LT.ban=true; const k=DB.ult[LT.f], b={hp1:100,max1:100,hp2:100,max2:100,b1:[],b2:[]}; skip=false; combo={};
  if(TH!==OUT[VUNG53[LT.sp]]){ TH=OUT[VUNG53[LT.sp]]; backdrop(); scene() } ltPet(); homeCam(); fighting=true; root.classList.add('danh'); ltKhung(true);
  try{ await sleep(520); await play({kind:'ult',a:'A',sk:k.id}); if(k.pow>0){ const n=(k.fx&&k.fx.hits)||1; for(let i=0;i<n;i++) await play({kind:'hit',a:'A',sk:k.id,dmg:n>1?24:64,...b}) } else await play({kind:k.type==='heal'?'heal':'buff',a:'A',sk:k.id,heal:(k.fx&&k.fx.healPct)||0,...b}); await sleep(650) }
  finally{ if(ultK) ultEnd(); combo={}; fighting=false; skip=false; LT.ban=false; root.classList.remove('danh'); ltKhung() }
  const c=LT.cho; LT.cho=null; if(c) c();
}
/* đang diễn dở thì cho chiêu kết thúc ngay rồi mới rời màn */
const ltXong=f=>{ if(LT.ban){ LT.cho=f; skip=true } else f() };
/* ---------- vào, ra, bấm ---------- */
function ltMo(vao){ LT.vao=vao; LT.man=1; LT.sp=DEMO[me]?me:'beano'; LT.f=DB.lifePath[0].id; LT.dich=null; setMode('chon') }
function ltVao(){ LT.on=true; ltVe() }
function ltDong(){ if(!LT.on) return; LT.on=false; ltKhung(); const e=$q('.lt31'); bo53(e); e.innerHTML='' }
const ltDoi=v=>{ LT.sp=v; LT.dich=null; ltVe() };
function ltBam(b){
  const k=b.dataset.lt, v=b.dataset.v; if(LT.cho) return;
  if(k==='loai'){ if(v===LT.sp) return; S_('mem'); ltDoi(v) }
  else if(k==='huong'){ S_('levelup'); LT.man=3; LT.f=DB.lifePath[0].id; ltVe() }
  else if(k==='nhanh'){ if(v===LT.f) return; S_('mem'); LT.f=v; ltVe() }
  else if(k==='dien'){ S_('tap'); ltDien() }
  else if(k==='thoi'){ if(LT.ban) skip=true }
  else if(k==='lui'){ S_('nav'); if(LT.man>1){ LT.man=1; ltVe() } else setMode('egg') }
  else if(k==='nuoi'){ S_('levelup'); LT.dich=LT.f; ltXong(ltNuoi) }
}
/* vuốt ngang ở màn chọn nhà để sang nhà bên cạnh */
let vuot53=null;
addEventListener('pointerdown',e=>{ vuot53=LT.on&&LT.man===1&&!hopOn()&&e.target.closest&&e.target.closest('.lt31')?[e.clientX,e.clientY]:null });
addEventListener('pointerup',e=>{ const a=vuot53; vuot53=null; if(!a||!LT.on||LT.man!==1) return; const x=e.clientX-a[0]; if(Math.abs(x)<60||Math.abs(e.clientY-a[1])>70) return; const L=LOAI(); S_('mem'); ltDoi(L[(L.indexOf(LT.sp)+(x<0?1:5))%6]) });
/* bé được chọn nằm trong một quả trứng: loài đã biết, độ hiếm vẫn may rủi tới lúc nở */
function ltNuoi(){
  const dau=LT.vao==='dau'; S.eggs=S.eggs||[]; if(dau) EG.seen=1; else eggStock();
  let e=!dau&&(eggStored().find(x=>x.type==='common')||eggStored()[0]); const i=EG.slots.findIndex((_,n)=>!slotEgg(n));
  if(!dau&&i<0){ setMode('egg'); title('<span>Ba ổ đang bận</span>'); sleep(1600).then(()=>title()); return }
  if(!e&&!dau&&!S.thu){ setMode('egg'); VH.muatrung('common'); return } if(!e){ e={id:uid(),type:'common',start:null}; S.eggs.push(e); eggSeen()[e.id]=1 } e.loai=LT.sp; e.duong=LT.dich; e.start=Date.now()-(dau?hatchHours(e.type)*36e5*1.01:0); const o=dau?1:i; EG.slots[o]=e.id; LUU.ban=true;
  EG.dau=dau; setMode('egg'); if(dau) eggHatch(o);
}
/* quả đầu tiên nở xong: bé thành pet chính, về nhà và bắt đầu hướng dẫn */
function ltVeNha(p){ EG.dau=false; S.dau=false; S.stash=(S.stash||[]).filter(x=>x!==p); if(S.moi){ for(const k in MINE) delete MINE[k]; S.onboarded=true; S.started=Date.now(); S.stash=[]; S.dex={[dexKey(p)]:1}; S.rar={[p.species]:p.rarity}; p.born=p.born||Date.now(); HM.z=1 } const cu=MINE[p.species]; if(cu&&S.pet===cu) S.pet=p; MINE[p.species]=p; me=p.species; S.pet=p; TV.f=TV.pf=1; EG.got=[]; LUU.ban=true; hdMo(); fade(1).then(()=>{ setMode('home'); fade(0) }) }
/* ---------- thưởng nuôi hợp nhánh: độ đầy của viên đá lúc tiến hoá ---------- */
function thuongNhanh(p,f){
  if(p.hop){ for(const k in p.hop) p.trainBonus[k]=(p.trainBonus[k]||0)-p.hop[k]; p.hop=null } const L=DB.lifePath.find(l=>l.id===f); if(!L) return 0;
  const v=lpVal(L,p), pot=potential(p); p.hop={}; for(const c of CSO){ const n=Math.round(pot[c[0]]*THUONG*v); p.hop[c[0]]=n; p.trainBonus[c[0]]=(p.trainBonus[c[0]]||0)+n } return THUONG*v*100;
}
