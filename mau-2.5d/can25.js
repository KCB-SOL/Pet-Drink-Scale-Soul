/* ==========================================================
   CÂN BẰNG VÀ CHẶN CÀY: điều kiện lớn lên, hạt kinh nghiệm, vé tháp, độ khó, thưởng trận, trần pet hoang, lượt đi, bán đồ thừa.
   Con số lấy từ bản gốc. Kèm bảng nổi dùng chung và chế độ thử (mở trong Cài đặt, mặc định tắt).
   ========================================================== */
const VH={}, HOP={sau:null}, XEP=[];
Object.assign(ICO,{
  cai:v24(`<path d="M10 2h4l.6 2.800 2 .9L19 4l2.700 2.700-1.600 2.500.8 2L23.500 12v0l-.1 2.300-2.800.6-.8 2 1.500 2.400-2.700 2.700-2.400-1.600-2 .8L13.700 24h-3.500l-.7-2.800-2-.8L5.100 22l-2.700-2.700L4 16.900l-.9-2L.500 14.200v-4L3.200 9.500l.9-2L2.500 5.100 5.200 2.400l2.400 1.600 1.900-.8z" transform="scale(.94) translate(.7 .2)" fill="#c9d6de" ${OSO}/><circle cx="12" cy="12" r="3.800" fill="#fff" ${OSO}/>`),
  dong34:v24('<path d="M6 6l12 12M18 6L6 18" stroke="#5a2c18" stroke-width="3.800" stroke-linecap="round"/>'),
  ve34:v24(`<path d="M2 7h20v3.500a2 2 0 000 4V18H2v-3.500a2 2 0 000-4z" fill="#ffd24a" ${OSO}/><path d="M15.500 7v11" stroke="#5a2c18" stroke-width="1.500" stroke-dasharray="2 2"/><path d="M8.500 9.500l1 2.200 2.300.2-1.800 1.500.6 2.300-2.100-1.300-2.100 1.300.6-2.300-1.800-1.500 2.300-.2z" fill="#e8583c"/>`),
  luot34:v24(`<path d="M4 10q0-6 8-6t8 6v10H4z" fill="#c98a52" ${OSO}/><path d="M8 5q0-3 4-3t4 3" fill="none" ${OSO}/><path d="M4 11h16M8 14h8v6H8z" fill="#ffd9a0" ${OSO}/><path d="M12 14v2.500" ${OSO}/>`),
  ot34:v24(`<path d="M5 8q8-2 11 4 2.500 6-1 10Q3 21 5 8z" fill="#e8483f" ${OSO}/><path d="M5 8q-1-4 3-5M8 8q0-3-3 0-2 1 0 2" fill="#5fae4a" ${OSO}/>`),
  tuoi34:v24(`<path d="M4 5h16v16H4z" fill="#fff" ${OSO}/><path d="M4 5h16v5H4z" fill="#e8583c" ${OSO}/><path d="M8 2.500v4M16 2.500v4M8 14h.1M12 14h.1M16 14h.1M8 18h.1M12 18h.1" ${OSO} stroke-width="2.400"/>`)
});
/* ---------- bảng nổi và dòng báo nhỏ ---------- */
function hop(html,cls='',sau=null,giu=false){ root.querySelectorAll(".bao34").forEach(e=>e.remove());
  hopDong(true); const e=document.createElement('div'); e.className='hop34 '+cls; e.innerHTML=`<div class="the34">${giu?'':`<button class="x34" data-h="dong" aria-label="Đóng">${ICO.dong34}</button>`}${html}</div>`; root.append(e); HOP.sau=sau; HOP.giu=giu;
  e.addEventListener('pointerdown',ev=>ev.stopPropagation());
  e.addEventListener('click',ev=>{ ev.stopPropagation(); const b=ev.target.closest('[data-h]'); if(b){ if(!b.disabled){ try{ sndInit() }catch(_){} vhBam(b) } } else if(ev.target===e&&!HOP.giu) hopDong() }); return e;
}
function hopDong(im){ const e=$q('.hop34'); if(!e) return; e.remove(); scrollTo(0,0); root.scrollTop=root.scrollLeft=0; const f=HOP.sau; HOP.sau=null; if(!im){ S_('tap'); if(f) f() } }
const hopOn=()=>!!$q('.hop34,.thoai35');
function vhBam(b){ const f=VH[b.dataset.h]; if(f) f(b.dataset.v,b) }
VH.dong=()=>hopDong();
function bao34(ic,txt,xau){ let k=$q('.bao34'); if(!k){ k=document.createElement('div'); k.className='bao34'; root.append(k) } const d=document.createElement('div'); d.className=xau?'xau34':''; d.innerHTML=(ic?`<i>${ic}</i>`:'')+`<b>${txt}</b>`; k.append(d); while(k.children.length>3) k.firstChild.remove(); setTimeout(()=>d.remove(),2700) }
const lac34=e=>{ if(!e) return; e.classList.remove('lac25'); void e.offsetWidth; e.classList.add('lac25') };
/* bảng tự hiện (thư, mốc, chương truyện): chỉ hiện khi đang rảnh ở nhà */
const ranh34=()=>HM.on&&!BA.on&&!HM.busy&&!LT.on&&!hopOn()&&!SO.on&&!S.dau&&!EG.dau&&!hdDang()&&!root.querySelector('.ten33,.con27,.mo30');
function xepTick(){ if(XEP.length&&ranh34()) XEP.shift()() }
/* ---------- chế độ thử ---------- */
const D0=Date, TUA={n:0};
function tuaDat(n){ TUA.n=n||0; if(TUA.n&&Date===D0) window.Date=class extends D0{ constructor(...a){ if(a.length) super(...a); else super(D0.now()+TUA.n*864e5) } static now(){ return D0.now()+TUA.n*864e5 } } }
function thuHTML(){
  const N=(k,ic,t)=>`<button class="o34" data-h="thu" data-v="${k}"><i>${ic}</i><b>${t}</b></button>`;
  return `<h3>Chế độ thử</h3><p class="quan43">Đang ở quán ${CHE==='thu'?'thử, mở đủ tính năng':'chơi từ đầu'}. Bản phát hành không có mục này.<button class="nut34 phu34 mua42" data-h="quan43" data-v="${CHE==='thu'?'moi':'thu'}">${CHE==='thu'?'Chơi từ đầu':'Về quán thử'}</button></p><div class="gach34"><b>Bỏ qua điều kiện</b><button class="nut34 phu34 mua42" data-h="thu" data-v="mua">${S.troi?'Tạnh mưa':'Cho mưa đêm'}</button><button class="gat34 ${S.thu?'on':''}" data-h="thu" data-v="bat" role="switch" aria-checked="${!!S.thu}" aria-label="Bỏ qua điều kiện"></button></div>
    <div class="luoi34">${N('ngay',ICO.tuoi34,'Qua 1 ngày')}${N('tuan',ICO.tuoi34,'Qua 7 ngày')}${N('cap',ICO.up,'Bé thêm 5 cấp')}${N('xu',ITEM.coin,'Thêm 3.000 xu')}${N('kho',ICO.thung,'Đầy kho đồ')}${N('sau',ICO.doi,'Đủ 6 bé lớn')}${N('ve',ICO.ve34,'Thêm vé, lượt đi')}${N('tang',ICO.tower,'Tới tầng 29')}</div><p><small>Đang tua ${TUA.n} ngày so với giờ máy.</small></p>`;
}
VH.thu=(v)=>{
  const p=S.pet; S_('tap');
  if(v==='mo'){ hop(thuHTML(),'rong34'); return }
  if(v==='bat'){ S.thu=S.thu?0:1; if(mode==='home') homeOpenNut() }
  if(v==='mua'){ S.troi=S.troi?null:'rain'; if(S.troi){ SUN.go=0; SUN.t=.64 } bao34(ICO.mai32,S.troi?'Trời mưa, quán lên đèn':'Trời theo lịch như cũ') }
  if(v==='ngay'||v==='tuan'){ const n=v==='ngay'?1:7; for(let i=0;i<n;i++){ S.tua=(S.tua||0)+1; tuaDat(S.tua); ngayMoi(); try{ quanNgay() }catch(_){} } bao34(ICO.tuoi34,`Hôm nay là ${new Date().toLocaleDateString('vi-VN')}`) }
  if(v==='cap'){ const t=Math.min(30,p.level+5); p.level=S.thu?t:Math.min(lvCap(p),t); p.exp=0; coreState(); bao34(ICO.up,`${esc25(p.name)} cấp ${p.level}${p.level<t?', đụng trần':''}`) }
  if(v==='xu'){ S.coin+=3000; bao34(ITEM.coin,'+3.000 xu') }
  if(v==='kho'){ DB.mats.forEach(m=>S.mats[m.id]=(S.mats[m.id]||0)+12); Object.keys(CROP).forEach(k=>{ invCrop()[k]=(invCrop()[k]||0)+8; if(DB.seedById[k]) invOf().seeds[k]=(invOf().seeds[k]||0)+6 }); invOf().expSeed+=40; DB.gear.slice(0,12).forEach(g=>addGear(g.id,2)); bao34(ICO.thung,'Đầy kho') }
  if(v==='sau'){ Object.keys(DEMO).forEach(k=>{ if(!MINE[k]){ MINE[k]=demoPet(k); S.dex[dexKey(MINE[k])]=1 } }); bao34(ICO.doi,'Có đủ 6 loài') }
  if(v==='ve'){ towerState().tickets+=10; advState().passes+=10; bao34(ICO.ve34,'+10 vé, +10 lượt đi') }
  if(v==='tang'){ TV.best=Math.max(TV.best,29); towerState().best=TV.best; TV.f=TV.pf=TV.best+1; bao34(ICO.tower,'Đã qua tầng '+TV.best) }
  LUU.ban=true; if($q('.hop34')) $q('.the34').innerHTML=`<button class="x34" data-h="dong" aria-label="Đóng">${ICO.dong34}</button>`+thuHTML(); if(HM.on) gauges(); if(TV.on) towerSign();
};
/* ---------- mục 8: lớn lên và tiến hoá cần đủ tuổi, đủ cấp ---------- */
const LON={baby:['teen',2,4],teen:['adult',5,10],adult:['evo',9,18]};
checkStage=()=>null; /* bé chỉ lớn ở đài tiến hoá, người chơi tự bấm và tự chọn nhánh */
const laNha=p=>p.species!=='automa'&&!p.evpet&&!isSpirit(p), lonDK=p=>laNha(p)&&!(p.stage==='adult'&&DB.species[p.species].wild)?LON[p.stage]:null;
function lonDu(p){ const k=lonDK(p); return !!k&&(!!S.thu||ageDays(p)>=k[1]&&p.level>=k[2]) }
function lonHTML(p){ const k=lonDK(p); if(!k) return ''; const d=ageDays(p), O=(ic,a,b,t)=>`<span class="${a>=b?'du34':''}" aria-label="${t} ${Math.floor(a)}/${b}"><i>${ic}</i>${vach(Math.min(a,b),b,a>=b?'#6fd06a':'#ffb52e')}<b>${a>=b?ICO.xong:`${Math.floor(a)}/${b}`}</b></span>`; return O(ICO.tuoi34,d,k[1],'Ngày tuổi')+O(ICO.up,p.level,k[2],'Cấp') }
function lonVe(){ let e=$q('.lon34'); if(!EV25.on||!EV25.pet||S.thu){ if(e) e.remove(); return } const h=lonHTML(EV25.pet); if(!h){ if(e) e.remove(); return } if(!e){ e=document.createElement('div'); e.className='lon34'; hud.append(e) } e.innerHTML=h }
/* bấm nút lớn mà chưa đủ thì rung thước đo và nói còn thiếu gì */
function lonCho(p){
  if(p.stage==='evo'){ if(S.thu) return true; bao34(ICO.evo,'Bé đã tiến hoá rồi',1); S_('nav'); return false }
  if(lonDu(p)) return true; const k=lonDK(p); S_('nav'); if(!k){ bao34(ICO.o_khoa,'Bé này không tiến hoá',1); return false } const d=Math.ceil(k[1]-ageDays(p)), c=k[2]-p.level; lac34($q('.lon34')); bao34(ICO.tuoi34,'Còn '+[d>0?d+' ngày':'',c>0?c+' cấp':''].filter(Boolean).join(' và '),1); return false;
}
function lonBao(){ const p=S.pet, du=!S.thu&&lonDu(p); const b=$q('.modes [data-m=evo]'); if(b) b.classList.toggle('bao26',du); const t=$q('.modes .tay30'); if(t&&HM.on) t.classList.toggle('bao26',du); if(du&&p.baoLon!==p.stage&&ranh34()){ p.baoLon=p.stage; bao34(ICO.evo,`${esc25(p.name)} ${p.stage==='adult'?'tiến hoá':'lớn lên'} được rồi`); S_('mem') } }
/* ---------- kinh nghiệm: cộng rồi báo nếu lên cấp ---------- */
function exp34(n,p=S.pet){ const l=p.level; addExp(p,n); if(p.level>l) lenCap(p); LUU.ban=true }
function lenCap(p){ if(p===S.pet) coreState(); bao34(ICO.up,`${esc25(p.name)} lên cấp ${p.level}`); if(HM.on&&p===S.pet){ num(U.A,'Cấp '+p.level,'#8ff08a',38); ring(U.A.x,U.A.z,'#8ff08a',190,600,14) } }
/* ---------- mục 10, 14: khay cho ăn ở bếp; chạm hoặc kéo vào bé ---------- */
function khayVe(){
  let e=$q('.khay34'); const co=HM.on&&!BA.on&&HM.pick==null&&ZONES[HM.z].id==='kitchen'&&!hdDang(); if(!co){ if(e) e.remove(); return }
  const p=S.pet, sd=invOf().expSeed||0, cr=Object.keys(CROP).filter(k=>invCrop()[k]>0), t=tasteOf(p), cap=lvCap(p), day=p.level>=cap, them=Math.max(1,Math.ceil((expNeed(p.level)-p.exp)/DB.expPerSeed)), vi=k=>{ const g=tagOfFood(k); return g===t.like?'thich34':g===t.hate?'ghet34':'' };
  const h=`<div class="cap34"><b>${p.level}</b>${vach(day?1:p.exp,day?1:expNeed(p.level),day?'#b9a58a':'#6fd06a')}</div>${expCan(p)&&sd?`<button data-h="an" data-v="exp" data-n="1" ${day?'disabled':''} aria-label="Cho ăn 1 hạt kinh nghiệm">${ITEM.expSeed}<b>${sd}</b></button>${them>1&&sd>=them?`<button data-h="an" data-v="exp" data-n="${them}" ${day?'disabled':''} aria-label="Cho ăn ${them} hạt để lên cấp">${ICO.up}<b>${them}</b></button>`:''}`:''}${cr.map(k=>`<button data-h="an" data-v="${k}" class="${vi(k)}" aria-label="Cho ăn ${nl(k)}">${ITEM[k]}<b>${invCrop()[k]}</b></button>`).join('')}`;
  if(!e){ e=document.createElement('div'); e.className='khay34'; hud.append(e); khayKeo(e) } if(e.dataset.k!==h){ e.dataset.k=h; e.innerHTML=h }
}
function khayKeo(e){
  let k=null; e.addEventListener('pointerdown',ev=>{ const b=ev.target.closest('button'); ev.stopPropagation(); if(!b||b.disabled) return; k={b,x:ev.clientX,y:ev.clientY,g:null} });
  addEventListener('pointermove',ev=>{ if(!k) return; const dy=ev.clientY-k.y; if(!k.g){ if(dy>-14) return; k.g=k.b.cloneNode(true); k.g.className='keo34'; root.append(k.g) } k.g.style.left=ev.clientX+'px'; k.g.style.top=ev.clientY+'px' });
  const xong=ev=>{ if(!k) return; const q=k; k=null; if(!q.g) return; q.g.remove(); q.b.dataset.keo=1; setTimeout(()=>delete q.b.dataset.keo,60); const r=U.A.el.getBoundingClientRect(); if(ev.type==='pointerup'&&ev.clientX>r.left-70&&ev.clientX<r.right+70&&ev.clientY<r.bottom+50&&ev.clientY>r.top-90) anMon(q.b.dataset.v,+q.b.dataset.n||1) }; addEventListener('pointerup',xong); addEventListener('pointercancel',xong);
}
VH.an=(v,b)=>{ if(!b.dataset.keo) anMon(v,+b.dataset.n||1) };
async function anMon(v,n){
  if(HM.busy) return; const p=S.pet, u=U.A, cam_=chanViec('feed'); if(cam_&&v!=='exp'){ HM.busy=true; await khongLam(cam_); HM.busy=false; if(HM.on) face(u,'ok'); return }
  HM.busy=true; const im=sprite('an:'+v,v==='exp'?ITEM.expSeed:ITEM[v],96), k=Math.min(8,v==='exp'?n:1), g0=p.bond, l0=p.level, tag=v==='exp'?'':tagOfFood(v), t=tasteOf(p);
  if(v==='exp'){ n=Math.min(n,invOf().expSeed||0); if(!n||p.level>=lvCap(p)){ HM.busy=false; return } invOf().expSeed-=n; addExp(p,n*DB.expPerSeed) } else feedCrop(v);
  for(let i=0;i<k;i++) add({img:im,s:v==='exp'?34:52,life:460,t:-i*60,path:(q,e)=>{ q.x=u.x+(1-e)*(i%2?-90:90); q.z=u.z+24; q.y=-TRAY-u.h*.45-Math.sin(e*Math.PI)*90 }}); S_('feed'); khayVe(); gauges();
  await sleep(380+k*50); const ghet=v!=='exp'&&tag===t.hate, thich=v!=='exp'&&tag===t.like; face(u,ghet?'sad':'happy'); for(let i=0;i<2;i++){ await tw(u,{sx:1.12,sy:.88,rot:ghet?-6:0},90); await tw(u,{sx:1,sy:1,rot:ghet?6:0},100) } tw(u,{rot:0},80);
  if(v==='exp') num(u,'+'+n*DB.expPerSeed,'#8ff08a',34); else { num(u,'+'+Math.max(0,Math.round(p.bond-g0)),thich?'#ff8fb4':'#ffe27a',34); if(!ghet) hearts(u); try{ noi35(pick(DB.tasteLines[thich?'like':ghet?'hate':'like']),thich?'happy':ghet?'sad':'ok') }catch(_){} } if(p.level>l0) lenCap(p);
  LUU.ban=true; khayVe(); gauges(); await sleep(420); if(HM.on) face(u,'ok'); HM.busy=false;
}
/* ---------- mục 23, 25: vé tháp, độ khó, sức thật ---------- */
const KHO={easy:['Dễ',1],mid:['Vừa',2],hard:['Khó',3]}, KHOA=Object.keys(DB.diff);
const thapTot=()=>{ TV.best=Math.max(TV.best||0,towerState().best||0); towerState().best=TV.best; towerState().floor=Math.min(110,TV.best+1); return TV.best };
/* CÂN LẠI THÁP (30/12/2026). Đo bằng trận mô phỏng: bản cũ có boss và phó boss đòi sức gấp 1,3 tới 2 lần tầng ngay cạnh,
   còn tầng 65 khó hơn tầng 110. DICH là sức cần để thắng khoảng 8/10 trận sau khi cân, HE là hệ số nhân lên đối thủ để ra đúng mức đó. */
const HE={5:[.74,140],10:[.64,190],15:[.88,205],20:[.81,285],25:[.92,315],30:[.72,405],35:[.92,440],40:[1.05,480],45:[.62,520],50:[.7,590],55:[.93,630],60:[.97,720],65:[.6,750],70:[.98,850],75:[.82,830],80:[.79,930],85:[1,865],90:[1,935],95:[1.1,790],100:[1,995],105:[1.07,820],110:[1,1110]};
const thapHe=f=>HE[f]?HE[f][0]:f>65&&f<80?1-.19*(f-65)/13:1;
const thapSuc=f=>Math.round((HE[f]?HE[f][1]:DB.tower.power(f)*thapHe(f))*DB.diff[diffNow()].mult);
/* giá bán: phần nguyên liệu mua ở chợ được tính vào giá, nên món nào cũng có lãi. Đồ hái ngoài vườn vẫn lãi nhất */
const BU_VON=.8; { const d0=drinkPrice; drinkPrice=r=>d0(r)+Math.round(BU_VON*vonLy(r)) }
const bacKho=()=>Math.max(1,KHOA.indexOf(diffNow())+1);
VH.kho=()=>{ S.diff=KHOA[(KHOA.indexOf(diffNow())+1)%KHOA.length]; S_('tap'); LUU.ban=true; bao34(ICO.ot34,`${DB.diff[S.diff].name}: đối thủ x${DB.diff[S.diff].mult}, xu x${DB.diff[S.diff].reward||1}`); if(TV.on) towerSign() };
VH.ve=()=>{ const t=towerState(), C=DB.tower.ticket, con=C.buyCapDay-t.boughtToday; hop(`<h3>Vé leo tháp</h3><div class="to34">${ICO.ve34}<b>${t.tickets}</b></div><p>Mỗi lần thử tầng mới tốn 1 vé, trên tầng 80 tốn 2. Tầng đã qua thì đánh lại miễn phí, không có thưởng.</p><p>Xong 2 việc ở quán được 1 vé.</p><div class="cuoi34"><button class="nut34" data-h="muave" ${con>0&&S.coin>=C.buyCost?'':'disabled'}>${ITEM.coin}${C.buyCost}<small>Mua 1 vé, còn ${con} lượt hôm nay</small></button></div>`) };
VH.muave=()=>{ const t=towerState(), n=t.tickets; buyTicket(); if(t.tickets>n){ S_('coin'); LUU.ban=true; if(TV.on) towerSign() } VH.ve() };
/* mục 24: đấu nhanh có xu, tối đa 50 xu một ngày; cả thắng lẫn thua đều được kinh nghiệm */
function thuongDau(won){ const p=S.pet; p.care.energy=clamp(p.care.energy-15); if(won){ p.bond=clamp(p.bond+DB.bondGain.win); const c=diffCoin(quickReward()); S.coin+=c; const q=qbState(); lootShow([[ITEM.coin,c],[ICO.up,26]].filter(x=>x[1])); if(!c) bao34(ITEM.coin,`Đủ ${DB.quickBattle.capDay} xu hôm nay`,1); exp34(26) } else { p.hist.lose=(p.hist.lose||0)+1; p.bond=clamp(p.bond+DB.bondGain.lose); exp34(10) } }
function met34(can){ if(S.thu||S.pet.care.energy>=can) return false; S_('nav'); bao34(ICO.loft,`${esc25(S.pet.name)} mệt, cho bé ngủ đã`,1); return true }
/* mục 29, 30: boss vùng. Thưởng và linh hồn chỉ có khi vùng đã thân cấp cao nhất, mỗi vùng một lần một ngày */
const bossCo=id=>regBossReady(id)&&((S.bossNgay=S.bossNgay||{})[id]!==today());
function thuongBoss(id,won){
  const p=S.pet; if(!bossCo(id)||S.pet.care.energy<20){ exp34(won?20:8); if(!regBossReady(id)) bao34(ICO.crown,`Đấu tập. Thân thiết vùng cấp ${regLevel(id)}/${DB.regionBossAt} mới có thưởng`,1); return }
  p.care.energy=clamp(p.care.energy-10); if(!won){ exp34(15); return } S.bossNgay[id]=today(); const r=regState()[id], dau=!S.haVung||!S.haVung[id]; (S.haVung=S.haVung||{})[id]=1; r.boss++;
  const c=Math.round((dau?600:180)*perkOf('coin')*(DB.diff[diffNow()].reward||1)), m=DB.mapById[id]||DB.maps.find(x=>x.id===id); S.coin+=c; m.seeds.forEach(s=>invOf().seeds[s]=(invOf().seeds[s]||0)+3); const h=trySpirit(id); lootShow([[ITEM.coin,c],...m.seeds.map(s=>[ITEM[s],3]),...(h?[[petSVG(h.pet,'happy','sp'),1]]:[])]); if(h){ bao34(ICO.star,`Thu phục ${esc25(h.spirit.name)}`); LUU.ban=true } exp34(dau?120:40);
}
/* mục 32: mỗi chuyến phiêu lưu tốn một lượt */
VH.luot=()=>{ const a=advState(); hop(`<h3>Lượt phiêu lưu</h3><div class="to34">${ICO.luot34}<b>${a.passes}</b></div><p>Mỗi chuyến đi tốn 1 lượt. Xong 3 việc ở quán được 1 lượt, tối đa ${DB.adv.pass.capDay} lượt mỗi ngày.</p><div class="cuoi34"><button class="nut34" data-h="toiviec">${ICO.viec}Tới bảng việc</button></div>`) };
VH.toiviec=()=>{ hopDong(true); SO.xin='d'; setMode('viec') };
/* mục 30: chuồng tối đa 3 pet hoang; đầy thì nhận hộp gỗ thay vào */
function hoang34(rg){ if(!rg.wild) return null; if(!wildFull()){ S.stash=S.stash||[]; S.stash.push(rg.wild); gapPet(rg.wild); return [petSVG(rg.wild,'happy','wd'),1] } rg.wild=null; encState().boxes.push('thuong'); bao34(ICO.home,`Chuồng đủ ${DB.wildMax} pet hoang, nhận hộp gỗ`); return [boxArt('thuong',1),1] }
/* mục 57: bán bớt đồ thừa, món đang mặc thì giữ */
function banDo(id){ const o=gearOwn(id); if(!o||gearFree(id,null)<1) return 0; const g=sellPrice(id); o.n--; if(o.n<=0) delete gearState().owned[id]; S.coin+=g; LUU.ban=true; return g }
function canTick(){ lonBao(); khayVe(); xepTick() }
/* thuốc ủ ấm: chọn đúng quả, chỉ quả đó bớt 4 giờ. Chưa chọn quả thì chưa mất xu */
const dangAp=()=>eggActive().filter(e=>eggPct(e)<1), conGio=e=>{ const m=Math.max(1,Math.ceil((1-eggPct(e))*hatchHours(e.type)*60)); return m>=60?Math.floor(m/60)+' giờ'+(m%60?' '+m%60+' phút':''):m+' phút' };
const amCon=()=>DB.potionById.warm.capDay-(potState().used.warm||0), amLoi=()=>amCon()<1?'Hết lượt hôm nay':S.coin<DB.potionById.warm.cost?'Chưa đủ xu':'';
function amUong(id){ const e=dangAp().find(x=>x.id===id), p=DB.potionById.warm; if(!e||amLoi()) return false; e.start-=4*36e5; S.coin-=p.cost; potState().used.warm=(potState().used.warm||0)+1; LUU.ban=true; S_('coin'); if(EG.on) eggPaint(); return true }
function amXem(id){ const e=dangAp().find(x=>x.id===id); if(!e) return; const t=DB.eggById[e.type], p=DB.potionById.warm, l=amLoi(); hop(`<h3>${t.name}</h3><div class="am25"><i>${eggSVG(e.type)}</i><p>Còn <b>${conGio(e)}</b> nữa là nở.</p></div><button class="nut34" data-h="am" data-v="${id}" ${l?'disabled':''}><i>${ITEM.potWarm}</i>${l||`Bớt 4 giờ, ${p.cost} xu`}</button><p><small>Thuốc chỉ tác dụng lên quả này. Hôm nay còn ${amCon()} lượt.</small></p>`) }
VH.am=id=>{ if(!amUong(id)) return; const e=dangAp().find(x=>x.id===id); bao34(ITEM.potWarm,e?'Bớt 4 giờ, còn '+conGio(e):'Trứng sắp nở'); if(e&&EG.on) amXem(id); else { hopDong(true); if(SO.on) soVe() } };
function amChon(){ const L=dangAp(); if(!L.length||amLoi()) return; hop(`<h3>Ủ ấm quả nào?</h3><div class="chonam25">${L.map(e=>`<button data-h="am" data-v="${e.id}" aria-label="Ủ ấm ${DB.eggById[e.type].name}">${eggSVG(e.type)}<b>${DB.eggById[e.type].name}</b><small>còn ${conGio(e)}</small></button>`).join('')}</div><p><small>Chỉ quả được chọn bớt 4 giờ.</small></p>`) }
