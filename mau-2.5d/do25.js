/* ==========================================================
   PHÒNG ĐỒ: trang bị (4 ô x 5 chất liệu, ghép, bộ 4 món) và thời trang (4 ô, 24 món).
   Vật phẩm, chỉ số, giá, luật ghép, hình vẽ: lấy của bản gốc (DB.gear*, DB.fuse, DB.fashion, gearArt, fashArt).
   Trang bị hiện lúc đánh, đồ thời trang mặc ở quán và lúc đi chơi, vào trận thì cởi ra, đúng như bản gốc.
   ========================================================== */
const PD={on:false,kieu:'gear',sel:null,o:'hat',thu:{},busy:false};
const PHONG={...IN[2]}, MUA={noel:'Mùa Noel',tet:'Mùa Tết',sakura:'Mùa hoa',trungthu:'Trung thu',autumn:'Mùa thu'};
Object.assign(ICO,{
  giap:'<svg viewBox="0 0 24 24"><path d="M12 2l9 3q0 12-9 17Q3 17 3 5z" fill="#8fb4d4" stroke="#5a2c18" stroke-width="1.700" stroke-linejoin="round"/><path d="M12 2l9 3q0 12-9 17z" fill="#5f8fb8"/><path d="M12 6v11M7.500 10.500h9" stroke="#fff4dc" stroke-width="2.200" stroke-linecap="round"/></svg>',
  mu:'<svg viewBox="0 0 24 24"><path d="M5 15Q4 5 12 5t7 10z" fill="#e8583c" stroke="#5a2c18" stroke-width="1.700"/><path d="M1.500 17q10.500-5 21 0-1 3-10.500 3T1.500 17z" fill="#ffd24a" stroke="#5a2c18" stroke-width="1.600" stroke-linejoin="round"/><circle cx="12" cy="4" r="2" fill="#fff4dc" stroke="#5a2c18" stroke-width="1.300"/></svg>',
  ghep:'<svg viewBox="0 0 24 24"><path d="M14 3l7 7-3 1-5-5zM15 8L4.500 18.500a2 2 0 003 3L18 11" fill="#d9e2ea" stroke="#5a2c18" stroke-width="1.600" stroke-linejoin="round"/><path d="M4 3v5M1.500 5.500h5M20 16v4M18 18h4" stroke="#ffd24a" stroke-width="2.200" stroke-linecap="round"/></svg>',
  cs_hp:'<svg viewBox="0 0 16 16"><path d="M8 14S1.600 10 1.600 5.900A3.400 3.400 0 018 4.200a3.400 3.400 0 016.400 1.700C14.400 10 8 14 8 14z" fill="#ff6a8a" stroke="#5a2c18"/></svg>',
  cs_atk:'<svg viewBox="0 0 16 16"><path d="M14 1.500L5 9.500 3.500 8 2.500 9l1.800 1.800L1.500 13.500l1 1 2.700-2.800L7 13.500l1-1L6.500 11z" fill="#e8583c" stroke="#5a2c18" stroke-linejoin="round"/></svg>',
  cs_def:'<svg viewBox="0 0 16 16"><path d="M8 1l6 2q0 8-6 12Q2 11 2 3z" fill="#5f8fb8" stroke="#5a2c18" stroke-linejoin="round"/></svg>',
  cs_spd:'<svg viewBox="0 0 16 16"><path d="M9.500 1L3 9h4l-1 6 7-8.500H8.500z" fill="#ffc93c" stroke="#5a2c18" stroke-linejoin="round"/></svg>'
});
/* đồ đang hiện trên người: vào trận thì trang bị, còn lại thì thời trang */
const mac=()=>{ const g=PD.on?PD.kieu==='gear':!(HM.on||AD.on||AD.map); if(EG.on||EV25.on) return null; const L=g?equipped().map(x=>x.id):PD.on?macThu():fashWorn(); return L.length?(g?{gear:L}:{fash:L}):null };
const macThu=()=>{ const e=fashState().equip; return DB.fashSlots.map(s=>s.id in PD.thu?PD.thu[s.id]:e[s.id]).filter(Boolean) };
const macKey=()=>JSON.stringify(mac()||0);
/* ---------- phòng thử: tường, bục xoay, đèn ---------- */
function doScene(){
  wipe(); HM.tub&&HM.tub.remove(); bushes=[]; LIGHTS=[]; host=null; const g=PD.kieu==='gear', x0=-900, w=2200, hW=620;
  flr(x0,F0(),380,w,680,g?planks('#a8713f','#8a5a34',56):tile('#f8e2dc','#eec4bc',52));
  pl(w,hW,`translate3d(${x0}px,${F0()-hW}px,-300px)`,g?'#7a4a30':'#f0b8b4',V(w,hW,g?times(28,i=>bx(i*80,0,76,hW,0,i%2?'#8a5638':'#824f33'))+bx(0,hW-70,w,70,0,'#5a3220')+bx(0,hW-76,w,8,0,'#c98a52')
    +bx(560,150,640,250,10,'#c98a52','stroke="#5a2c18" stroke-width="8"')+times(9,r=>times(23,c=>el_(584+c*27,172+r*26,2.500,2.500,'#8a5a34')))+['weapon_steel','shield_ceramic','armor_glass','cloak_paper','weapon_paper'].map((k,i)=>`<svg x="${590+i*122}" y="${200+i%2*50}" width="100" height="105" viewBox="0 0 40 42">${inner(gearArt(DB.gearById[k]))}</svg>`).join('')
    :times(28,i=>bx(i*80,0,40,hW,0,'#f5c6c0'))+bx(0,hW-80,w,80,0,'#fff3ea')+bx(0,hW-84,w,8,0,'#e08a8a')+`<path d="M700 ${hW-40}V270q0-150 200-150t200 150v${hW-310}z" fill="#dff3f8" stroke="#c98a2e" stroke-width="16"/><path d="M740 ${hW-80}V290q0-90 90-118" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity=".8"/>`+times(13,i=>el_(700+(1-Math.cos(i/12*Math.PI))*200,270-Math.sin(i/12*Math.PI)*150,9,9,'#fff6c8','stroke="#c98a2e" stroke-width="3"')))+bx(0,0,w,40,0,'#200','opacity=".16"'),'wal');
  [[330,'#5a2c18',0],[318,g?'#c98a52':'#d9707a',12],[300,g?'#e8b878':'#fff3ea',14]].forEach(a=>{ const e=flr(-a[0]/2,F0()-a[2],40+a[0]*.5,a[0],a[0],a[1]); e.style.borderRadius='50%' }); blob(0,40,300,170,.3);
  for(const k of ['A','B']) world1.append(U[k].sh,U[k].co);
}
function doOpen(k){
  PD.on=true; PD.kieu=k; PD.busy=false; PD.thu={}; TH=PHONG; backdrop(); root.classList.add('phongdo'); doScene(); U.B.pet=null; U.B.el.style.display='none'; U.B.sh.style.opacity=0; if(k==='gear') PD.sel=PD.sel&&DB.gearById[PD.sel]?PD.sel:'weapon_steel'; else PD.sel=fashState().equip[PD.o]||DB.fashBySlot[PD.o][0].id; doPet(); doUI();
}
/* bốn ô quanh pet: món đang mang, chạm vào để xem */
function oQuanh(){
  (PD.oe||[]).forEach(e=>e.remove()); PD.oe=[]; if(PD.kieu!=='gear') return; const g=gearState().equip; host=null;
  DB.gearSlots.forEach((s,i)=>{ const id=g[s.id], co=id&&gearOwn(id)&&gearOwn(id).n>0, L=i<2, svg=V(80,80,`<circle cx="40" cy="42" r="35" fill="#5a2c18"/><circle cx="40" cy="38" r="35" fill="${co?'#ffd24a':'#fff4dc'}" stroke="#5a2c18" stroke-width="4"/><svg x="16" y="13" width="48" height="50" ${co?'viewBox="0 0 40 42"':'viewBox="-3 -3 22 22" opacity=".45"'}>${inner(co?gearArt(DB.gearById[id]):ICO['cs_'+({weapon:'atk',armor:'hp',shield:'def',cloak:'spd'})[s.id]])}</svg>`); PD.oe.push(hot(imb(svgImg(svg,160,160),74,74,(L?-1:1)*(i%2?172:158),40,i%2?62:158,'o25'),'o:'+s.id)) });
}
function oBam(k){ const id=gearState().equip[k.slice(2)]||k.slice(2)+'_plastic'; PD.sel=id; S_('tap'); doUI() }
function doPet(nhun){ const u=U.A, k=macKey(); if(PD.k_!==k||!nhun){ PD.k_=k; setPet('A',S.pet,SM?1.2:1.36) } Object.assign(u,{x:0,z:44,y:0}); face(u,'happy'); if(nhun){ tw(u,{y:-40,sx:.94,sy:1.08},140).then(()=>tw(u,{y:0,sx:1,sy:1},170,'in')); for(let i=0;i<9;i++) add({img:pic('star'),x:rnd(-90,90),y:-TRAY-rnd(20,u.h+30),z:90,vy:-40,s:rnd(14,28),grow:1,life:700,t:-i*30}) } }
const giaGear=it=>Math.round(it.cost*(activeSet()==='paper'?1-DB.gearSets.paper.shopOff:1)), pct=v=>`${v>=0?'+':'−'}${Math.abs(Math.round(v*100))}%`;
function doUI(){
  oQuanh();
  const e=$q('.side'), d=$q('.pick25'); e.className='side bang25 '+PD.kieu; $q('.sign').innerHTML=`${ITEM.coin}<b>${S.coin}</b>`; $q('.sign').dataset.t='Xu'; $q('.sign').dataset.d='';
  if(PD.kieu==='gear'){
    const g=gearState(), st=activeSet(), it=DB.gearById[PD.sel], o=gearOwn(it.id), own=o&&o.n>0, on=g.equip[it.slot]===it.id&&own, lv=gearLv(it.id), mt=DB.gearMatById[it.mat], sl=DB.gearSlots.find(s=>s.id===it.slot), b=gearBonus();
    e.innerHTML=`<div class="dau25"><i></i>${DB.gearMats.map(m=>{ const n=equipped().filter(x=>x.mat===m.id).length; return `<span class="${st===m.id?'du':''}" data-t="${DB.gearSets[m.id].name}" data-d="${m.note} Đủ 4 món: ${DB.gearSets[m.id].desc}">${m.name}<em>${times(4,i=>`<u class="${i<n?'c':''}"></u>`)}</em></span>` }).join('')}</div>`
      +DB.gearSlots.map(s=>`<div class="hang25"><i data-t="${s.name}" data-d="${s.from}">${ICO['cs_'+({weapon:'atk',armor:'hp',shield:'def',cloak:'spd'})[s.id]]}</i>${DB.gearMats.map(m=>{ const id=s.id+'_'+m.id, w=gearOwn(id), n=w?w.n:0, l=gearLv(id); return `<button data-do="${id}" class="${n?'':'chua'} ${g.equip[s.id]===id&&n?'mac':''} ${PD.sel===id?'chon':''}" aria-label="${DB.gearById[id].name}">${gearArt(DB.gearById[id])}${n>1?`<b>${n}</b>`:''}${l?`<s>+${l}</s>`:''}</button>` }).join('')}</div>`).join('');
    const buff=Object.entries(sl.buff).filter(([k])=>ICO['cs_'+k]).map(([k,v])=>`<span>${ICO['cs_'+k]}${pct(v*mt.mult*(1+DB.fuse.bonusPerLv*lv))}</span>`).join('')+(mt.spdPenalty?`<span class="xau">${ICO.cs_spd}${pct(-mt.spdPenalty)}</span>`:''), can=canFuse(it.id), cap=lv>=fuseCap(it.id);
    d.innerHTML=`<div class="chi25" data-t="Tổng chỉ số đang mang" data-d="${st?DB.gearSets[st].desc:'Đủ 4 món cùng chất liệu thì có thưởng bộ'}">${['hp','atk','def','spd'].map(k=>`<span class="${b[k]<1?'xau':''}">${ICO['cs_'+k]}${pct(b[k]-1)}</span>`).join('')}</div><div class="mon25"><b>${it.name}${lv?' +'+lv:''}</b><div>${buff}</div></div>`
      +(own?`<button class="nut25 ${on?'thao':''}" data-lam="mac">${on?'Cất':'Mang'}</button><button class="nut25 ghep" data-lam="ghep" ${can?'':'disabled'} data-t="Ghép" data-d="${cap?'Đã kịch trần':`Cần ${fuseCost(it.id)} món thừa để lên +${lv+1}`}">${ICO.ghep}${cap?'Tối đa':`Ghép ${Math.max(0,o.n-1)}/${fuseCost(it.id)}`}</button>${gearFree(it.id,null)>0?`<button class="nut25 ban34" data-lam="ban" aria-label="Bán 1 món">${ITEM.coin}+${sellPrice(it.id)}</button>`:''}`:it.cost?`<button class="nut25 mua" data-lam="mua" ${S.coin>=giaGear(it)?'':'disabled'}>${ITEM.coin}${giaGear(it)}</button>`:`<span class="roi27" data-t="Không bán" data-d="Rơi ra khi leo tháp và phiêu lưu">${ICO.tower}${ICO.map}</span>`);
  } else {
    const st=fashState(), f=DB.fashById[PD.sel], own=fashOwned(f.id), on=st.equip[f.slot]===f.id, mo=fashUnlocked(f)&&!f.ev;
    e.innerHTML=`<div class="tab25">${DB.fashSlots.map(s=>`<button data-tab="${s.id}" class="${PD.o===s.id?'on':''}">${s.name}</button>`).join('')}</div><div class="moc25">${DB.fashBySlot[PD.o].filter(x=>!x.ev).slice(0,6).map(x=>{ const c=fashOwned(x.id); return `<button data-do="${x.id}" class="${st.equip[x.slot]===x.id&&!(x.slot in PD.thu)?'mac':''} ${PD.sel===x.id?'chon':''} ${c?'co':''}" data-t="${x.name}" data-d="${x.note}" aria-label="${x.name}">${fashArt(x)}<em>${c?ICO.xong:fashUnlocked(x)?ITEM.coin+x.cost:MUA[x.frame]||'Theo mùa'}</em></button>` }).join('')}</div>`;
    d.innerHTML=`<div class="mon25"><b>${f.name}</b><div>${f.note}</div></div>`+(own?`<button class="nut25 ${on?'thao':''}" data-lam="mac">${on?'Cởi':'Mặc'}</button>`:mo?`<button class="nut25 mua" data-lam="mua" ${S.coin>=f.cost?'':'disabled'}>${ITEM.coin}${f.cost}</button>`:`<span class="roi27 chu">${MUA[f.frame]||'Theo mùa'}</span>`);
  }
}
/* chạm món: có rồi thì mặc luôn, chưa có thì mặc thử (thời trang) hoặc xem giá (trang bị) */
function doBam(b){
  if(PD.busy) return; const {do:id,tab,lam}=b.dataset;
  if(tab){ PD.o=tab; PD.sel=fashState().equip[tab]||DB.fashBySlot[tab][0].id; S_('tap'); doUI(); return }
  if(id){ const lai=PD.sel===id; PD.sel=id; S_('tap'); if(PD.kieu==='gear'){ const o=gearOwn(id); if(o&&o.n>0&&gearState().equip[DB.gearById[id].slot]!==id) equipGear(id); else if(lai&&o&&o.n>0) equipGear(id) } else { const f=DB.fashById[id], st=fashState(); if(fashOwned(id)){ delete PD.thu[f.slot]; if(st.equip[f.slot]!==id||lai) wearFash(id) } else PD.thu[f.slot]=lai&&PD.thu[f.slot]===id?null:id; if(PD.thu[f.slot]===null) delete PD.thu[f.slot] } doPet(1); doUI(); return }
  if(PD.kieu==='gear'){ const it=DB.gearById[PD.sel]; if(lam==='mac') equipGear(it.id); if(lam==='mua'){ buyGear(it.id); S_('coin'); if(gearState().equip[it.slot]!==it.id) equipGear(it.id) } if(lam==='ban'){ const g=banDo(it.id); if(g){ S_('coin'); bao34(ITEM.coin,'+'+g+' xu') } } if(lam==='ghep'){ ghep(); return } }
  else { const f=DB.fashById[PD.sel]; if(lam==='mac') wearFash(f.id); if(lam==='mua'){ buyFash(f.id); delete PD.thu[f.slot]; if(fashOwned(f.id)&&fashState().equip[f.slot]!==f.id) wearFash(f.id); S_('coin') } }
  doPet(1); doUI();
}
/* ghép: các món thừa bay xoáy vào nhau rồi loé sáng */
async function ghep(){
  const id=PD.sel, it=DB.gearById[id], n=fuseCost(id), sq=seq; if(!canFuse(id)) return; PD.busy=true; const im=sprite('gr:'+id,gearArt(it),128), x=0, y=-TRAY-U.A.h-70; S_('mem');
  for(let i=0;i<n+1;i++) add({img:im,s:70,life:950,path:(p,t)=>{ const a=i/(n+1)*TAU+t*9, r=170*(1-E.in(t)); p.x=x+Math.cos(a)*r; p.y=y+Math.sin(a)*r*.5; p.z=80 }}); await sleep(930); if(seq!==sq) return; flash=.5; glow({x,y,z:90},'#ffd24a',230,520); sparks({x,y,z:90},'#fff',18); burst({x,y,z:90},pic('star'),10,320,30); bump(8); fuseGear(id); S_('levelup'); add({img:im,x,y,z:90,s:120,grow:1,life:1300}); num(U.A,'+'+gearLv(id),'#ffd93b',50); if(gearState().equip[it.slot]!==id) equipGear(id); await sleep(700); if(seq!==sq) return; PD.busy=false; doPet(1); doUI();
}
