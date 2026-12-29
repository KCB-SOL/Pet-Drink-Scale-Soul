/* ==========================================================
   LÒ ẤP VÀ NỞ TRỨNG
   Ô lò, giờ ấp, ghép trứng, tỉ lệ độ hiếm: lấy từ luật gốc (eggIncubate, eggDist, DB.eggFuse).
   Gõ ba lần; ánh sáng leo dần từng nấc độ hiếm rồi trứng mới vỡ.
   ========================================================== */
const EG={on:false,busy:false,slots:[null,null,null],nests:[],hero:null,tap:null,got:[]};
const RAR={common:['#f3e2bd'],uncommon:['#7be08a'],rare:['#5fc0ff'],epic:['#c07aff'],legendary:['#ffd24a'],mythic:['#ff7ab8','#ffd24a','#7be08a','#5fc0ff','#c07aff']};
const rarIx=r=>DB.rarOrder.indexOf(r);
const SHELL={common:['#fff8e6','#e6d3a6','#a88a56'],rare:['#d8f2ff','#74bfe4','#2f6f96'],ancient:['#eadcff','#a47cd2','#5a3788'],golden:['#fff6c8','#eebd48','#9a6a16']};
let eggUid=0;
/* lớp xa phía sau tường: cùng màu gỗ, để khe hở giữa các tấm tường không lộ cảnh khác */
const GO={...IN[5],wall:'#c08048',dark:'#b5743f',edge:'#a5683a',far:['#c08048','#c08048','#7f4a28']};
function eggSVG(type,crack=0,light='#fff3c0'){
  const [a,b,d]=SHELL[type], id='e25'+(++eggUid), S0='M50 6C28 6 10 42 10 74c0 32 17 50 40 50s40-18 40-50C90 42 72 6 50 6z';
  const pat={common:el_(32,56,8,6,d,'opacity=".4"')+el_(66,44,6,5,d,'opacity=".4"')+el_(58,84,9,7,d,'opacity=".4"')+el_(30,98,6,5,d,'opacity=".4"')+el_(76,72,5,4,d,'opacity=".4"'),
    rare:`<g fill="none" stroke="#fff" stroke-width="5" opacity=".75"><path d="M4 58q12-12 23 0t23 0 23 0 23 0"/><path d="M4 88q12-12 23 0t23 0 23 0 23 0"/></g>`+el_(50,73,5,5,'#fff')+el_(26,73,4,4,'#fff')+el_(74,73,4,4,'#fff'),
    ancient:`<g fill="none" stroke="#fff" stroke-width="3.500" opacity=".7"><path d="M50 34l17 25-17 25-17-25z"/><path d="M50 46l8 13-8 13-8-13z" fill="#fff"/><path d="M8 84l16 16M92 84l-16 16M50 92v26"/></g>`,
    golden:`<path d="M50 34l6 16 17 1-13 11 4 17-14-9-14 9 4-17-13-11 17-1z" fill="#fff" opacity=".85"/><path d="M10 92q40 22 80 0M16 104q34 18 68 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`}[type];
  const C=['','M50 40l-9 12 12 8-9 12','M22 62l12-7 7-3 12 8-9 12 14 7','M10 72l13-9 11 9 9-9 12 11 11-11 12 10 12-7'].slice(1,crack+1);
  return `<svg viewBox="0 0 100 130" width="200" height="260"><defs><radialGradient id="${id}" cx=".62" cy=".24" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="${a}"/><stop offset=".68" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></radialGradient><clipPath id="${id}c"><path d="${S0}"/></clipPath></defs>
    <path d="${S0}" fill="url(#${id})" stroke="${d}" stroke-width="3"/><g clip-path="url(#${id}c)">${pat}<path d="M84 50q8 60-34 74" stroke="#4a1030" stroke-width="16" opacity=".12" fill="none"/></g>
    <ellipse cx="66" cy="32" rx="9" ry="14" fill="#fff" opacity=".8" transform="rotate(-24 66 32)"/>
    ${C.map(p=>`<path d="${p}" stroke="${d}" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${p}" stroke="${light}" stroke-width="3.500" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}</svg>`;
}
const nestAt=i=>port?[{x:-118,z:-120},{x:118,z:-120},{x:0,z:40}][i]:[{x:-270,z:-10},{x:0,z:-60},{x:270,z:-10}][i];
const slotEgg=i=>{ const id=EG.slots[i]; return id&&(S.eggs||[]).find(e=>e.id===id) };
const eggPct=e=>Math.min(1,(Date.now()-e.start)/36e5/hatchHours(e.type));
function eggScene(){
  wipe(); bushes=[]; const w=port?1100:1600;
  flr(-w/2-700,F0(),420,w+1400,812,planks('#c98a52','#a56a38',56)); flr(-w/2,F0()-.4,-306,w,84,'linear-gradient(rgba(60,20,30,.45),transparent)');
  /* tường ghép từ tấm nhỏ: tấm quá lớn bị trình duyệt bỏ mất mảng khi nghiêng máy */
  const wall=times(56,i=>bx(i*50,0,47,860,0,i%3?'#bd7c46':'#c5854d'))+bx(0,0,2800,130,0,'#5c2c1c','opacity=".35"')+bx(0,770,2800,90,0,'#7f4a28')+bx(0,762,2800,12,0,'#d99a5e')+`<g transform="translate(${1400-w/2} 300)">`+win(w/2-420,120,150,190,'#2c3f78')+win(w/2+270,120,150,190,'#2c3f78')+times(12,i=>el_(w/2-410+i*37%130+(i%2)*690,140+i*41%150,2.6,2.6,'#ffe9a8'))
    +(port?'':times(2,s=>times(2,r=>bx(s?w/2+470:w/2-720,190+r*110,250,12,3,'#7f4a28')+times(4,i=>`<g transform="translate(${(s?w/2+486:w/2-704)+i*60} ${142+r*110}) scale(.4)">${bx(0,30,100,90,16,'#d9a45c')}${bx(10,20,80,20,6,'#8a5a34')}${bx(24,56,52,34,6,['#fff3dc','#8fd14c','#ff9d4a','#ffb0c8'][(i+r+s)%4])}</g>`))))
    +`<path d="M${w/2-190} 470V250a190 190 0 01380 0v220z" fill="#8a4f2a"/><path d="M${w/2-166} 470V252a166 166 0 01332 0v218z" fill="#5c2c1c"/>`+el_(w/2,430,150,110,'#ff9d4a','opacity=".45"')+el_(w/2,460,96,80,'#ffd98a','opacity=".5"')+'</g>';
  for(let c=port?1:0;c<(port?6:7);c++) for(const r of [0,1]) pl(400,430,`translate3d(${c*400-1400}px,${F0()-860+r*430}px,-394px)`,'#a5683a',`<svg viewBox="${c*400} ${r*430} 400 430" width="400" height="430">${wall}</svg>`,'wal');
  if(!port) for(const x of [-560,560]){ blob(x,-170,220,100); bill(V(200,150,`<path d="M10 60h180l-14 86H24z" fill="#a8713f"/><path d="M10 60h180l-3 18H13zM17 104h166l-3 16H20z" fill="#7f4a28"/>`+times(26,i=>`<path d="M${14+i*7} 62q${i%2?10:-8}-26 ${i%3*6-6}-${34+i*13%22}" stroke="${i%2?'#ffd98a':'#e8b04a'}" stroke-width="5" fill="none" stroke-linecap="round"/>`)),220,165,x,-190) }
  EG.nests=[0,1,2].map(i=>{ const {x,z}=nestAt(i), k=port?.86:1; blob(x,z,230*k,130*k,.42);
    const back=bill(V(190,110,el_(95,70,88,30,'#8a5a24')+el_(95,64,72,20,'#5c3420')+times(22,j=>`<path d="M${12+j*8} 66q${j%2?8:-8}-14 ${j%3*8-8}-${18+j*7%12}" stroke="${j%2?'#e8b04a':'#c98a2e'}" stroke-width="5" fill="none" stroke-linecap="round"/>`)),190*k,110*k,x,z-8,62*k);
    const egg=hot(bill('',96*k,124*k,x,z,84*k,'tr25'),'nest'+i);
    const front=hot(bill(V(190,150,`<path d="M4 44q91 48 182 0l-8 30q-83 34-166 0z" fill="#c98a2e"/>`+times(26,j=>`<path d="M${8+j*7} ${50+Math.sin(j/26*3.14)*22}q${j%2?14:-12} 6 ${j%3*9-9} ${16+j*5%12}" stroke="${['#ffd98a','#e8b04a','#b8792a'][j%3]}" stroke-width="5" fill="none" stroke-linecap="round"/>`)
      +cyl(20,84,150,54,'#d97a3c')+bx(20,92,150,6,0,'#8f4420')+bx(20,126,150,6,0,'#8f4420')+times(5,j=>el_(34+j*30.5,95,3,3,'#ffd9a0'))),190*k,150*k,x,z+14,-6),'nest'+i);
    const dial=hot(bill('<i></i>',46*k,46*k,x,z+42,8*k,'dial25'),'nest'+i);
    bill(V(90,330,`<path d="M45 0v216" stroke="#3f2a20" stroke-width="4"/><path d="M8 262q0-46 37-46t37 46z" fill="#e8583c"/><path d="M20 256q2-30 25-32" stroke="#ffb09a" stroke-width="5" fill="none" stroke-linecap="round"/>`+el_(45,264,24,9,'#fff3b8')),90*k,330*k,x,z-2,232*k);
    const beam=bill(V(220,220,`<path d="M88 0h44l84 214H4z" fill="#ffe08a" opacity=".3"/>`),220*k,220*k,x,z-4,56*k,'den25');
    return {x,z,k,egg,front,dial,beam,key:''} });
  for(const k of ['A','B']) world1.append(U[k].sh,U[k].co); eggPaint();
}
function eggPaint(){
  EG.nests.forEach((n,i)=>{ const e=slotEgg(i), v=e?eggPct(e):0, key=e?e.id+(v>=1):'0'; n.dial.style.setProperty('--v',Math.round(v*100)); if(key===n.key) return; const was=n.key; n.key=key;
    n.egg.innerHTML=e?eggSVG(e.type,v>=1?1:0)+(e.loai?`<img class="loai31" src="${anhLT(e.loai,'adult')}" alt="">`:''):V(100,130,el_(50,92,24,24,'#fff3dc','opacity=".8"')+'<path d="M50 80v24M38 92h24" stroke="#5a2c18" stroke-width="7" stroke-linecap="round"/>'); n.egg.classList.toggle('ripe',!!e&&v>=1); n.beam.style.opacity=e?1:.25; n.dial.classList.toggle('on',!!e); n.dial.classList.toggle('xong',v>=1);
    if(was&&e&&v>=1){ S_('mem'); burst({x:n.x,y:-170*n.k,z:n.z+30},pic('star'),6,160,20) } });
}
function eggDock(){
  const st=eggStored(), n=t=>st.filter(e=>e.type===t).length, N=DB.fuseN||5;
  $q('.rooms').innerHTML=`<button class="rm lo31" data-lo="1" data-t="Chọn loài" data-d="xem 6 loài và lộ trình rồi ấp" aria-label="Chọn loài và lộ trình">${ICO.chonbe}</button>`+DB.eggs.map(t=>{ const c=n(t.id), nx=DB.eggFuse[t.id]; return `<button class="rm qt25" data-egg="${t.id}" ${c?'':'disabled'} data-t="${t.name}" data-d="ấp ${Math.round(hatchHours(t.id))} giờ" aria-label="Ấp ${t.name}, còn ${c}">${eggSVG(t.id)}<b>${c}</b></button>`+(nx?`<button class="gh5" data-fuse="${t.id}" ${c>=N?'':'disabled'} data-t="Ghép ${N} ${t.name}" data-d="thành 1 ${DB.eggById[nx].name}" aria-label="Ghép ${N} ${t.name}"><b>${N}</b>${ICO.s1}</button>`:'') }).join('');
}
function shelf(){ const e=$q('.side'); e.className='side bosses ke25'; e.innerHTML=EG.got.slice(-5).reverse().map(p=>`<button data-got="${p.id}" style="--c:${RAR[p.rarity][0]}" aria-label="${p.name}, ${DB.rarityById[p.rarity].name}">${petSVG(p,'ok','k')}</button>`).join('') }
const giveEgg=(t,n=1)=>{ for(let i=0;i<n;i++){ const e={id:uid(),type:t,start:null}; S.eggs.push(e); eggSeen()[e.id]=1 } };
function eggStock(){ S.eggs=S.eggs||[]; if(eggStored().length) return; giveEgg('common',6); giveEgg('rare',5); giveEgg('ancient',5); giveEgg('golden',2) }
/* pet đang nuôi đứng cạnh lò xem em mình nở */
function eggGuest(){ setPet('A',S.pet,port?.62:.8); if(EG.dau){ U.A.el.style.display='none'; U.A.sh.style.opacity=0 } Object.assign(U.A,port?{x:-140,z:235}:{x:-420,z:120}); U.B.pet=null; U.B.el.style.display='none'; U.B.sh.style.opacity=0 }
function eggOpen(){
  EG.on=true; EG.busy=false; EG.tap=null; EG.hero&&EG.hero.el.remove(); EG.hero=null; TH=GO; backdrop(); eggStock();
  if(!EG.seen&&S.thu&&eggStored().length>9){ EG.seen=1; ['rare','ancient'].forEach((t,i)=>{ const e=eggStored().find(x=>x.type===t); e.start=Date.now()-hatchHours(t)*36e5*[1.01,.45][i]; EG.slots[i]=e.id }) }
  /* trứng đang ấp từ bản lưu cũ chưa có ổ thì xếp vào ổ trống */
  eggActive().filter(e=>!EG.slots.includes(e.id)).forEach(e=>{ const i=EG.slots.findIndex((_,n)=>!slotEgg(n)); if(i>=0) EG.slots[i]=e.id });
  eggGuest(); eggScene(); eggDock(); shelf(); oChon(null);
}
function eggTick(ms){
  /* trứng nở theo giờ thật; chế độ thử thì 8 đến 20 giây */
  if(S.thu) EG.slots.forEach((id,i)=>{ const e=slotEgg(i); if(e) e.start-=ms*hatchHours(e.type)*36e5/(6000+DB.eggById[e.type].hours*300) }); if((EG.t=(EG.t||0)+ms)>200){ EG.t=0; eggPaint() }
  const h=EG.hero; if(h){ h.el.style.transform=`translate3d(${h.x}px,${F0()+h.y}px,${h.z}px) rotateY(${-(cam.yaw+cam.sw)}deg) rotate(${h.rot+Math.sin(T/40)*h.shk}deg) scale(${h.s*h.sx*.5},${h.s*h.sy*.5})`;
    if(EG.tap&&(h.p=(h.p||0)+ms)>900){ h.p=0; ring(h.x,h.z,'#fff3cf',190,800,10); tw(h,{rot:-5},90).then(()=>tw(h,{rot:5},120)).then(()=>tw(h,{rot:0},90)) } }
}
async function eggPut(type){
  const i=EG.o!=null&&!slotEgg(EG.o)?EG.o:EG.slots.findIndex((_,n)=>!slotEgg(n)); if(i<0||EG.busy){ S_('nav'); if(i<0) bao34(ICO.egg,'Ba ổ đều đang ấp',1); return } oChon(null);
  const act=new Set(eggActive().map(e=>e.id)); eggIncubate(type); const e=eggActive().find(x=>!act.has(x.id)); if(!e) return; EG.slots[i]=e.id; const n=EG.nests[i]; eggDock(); eggPaint();
  n.egg.classList.remove('roi25'); void n.egg.offsetWidth; n.egg.classList.add('roi25'); S_('tap'); await sleep(260); for(let j=0;j<8;j++) add({k:'puff',x:n.x+rnd(-60,60),y:-100*n.k,z:n.z+30,vx:rnd(-60,60),vy:-40,c:'#ffd98a',s:18,life:420});
}
/* ghép 5 quả thành 1 quả bậc trên: xoáy vào nhau rồi loé ra quả mới */
async function eggFuse25(type){
  const N=DB.fuseN||5, nx=DB.eggFuse[type], st=eggStored().filter(e=>e.type===type); if(!nx||st.length<N||EG.busy) return; EG.busy=true; const my=seq;
  const drop=new Set(st.slice(0,N).map(e=>e.id)); S.eggs=S.eggs.filter(e=>!drop.has(e.id)); giveEgg(nx); root.classList.add('le25'); dimTo(.6); const c={x:0,y:-190,z:140}, im=sprite('egg:'+type,eggSVG(type),160), im2=sprite('egg:'+nx,eggSVG(nx),200);
  for(let i=0;i<N;i++) add({img:im,life:1500,s:92,path:(p,t)=>{ const o=i/N*TAU+E.in(t)*13, r=190*(1-E.in(t)); p.x=c.x+Math.cos(o)*r; p.y=c.y+Math.sin(o)*r*.6; p.z=c.z; p.rot=E.in(t)*8 }}); S_('levelup'); await sleep(1430); if(my!==seq) return;
  flash=.8; bump(10); S_('hatch'); glow(c,SHELL[nx][1],260,600); add({k:'rays',...c,c:[SHELL[nx][1]],s:420,life:1500,back:1}); burst(c,pic('star'),16,420,28); add({img:im2,...c,s:170,grow:1,life:1500}); await sleep(1400); if(my!==seq) return; dimTo(0,300); root.classList.remove('le25'); eggDock(); EG.busy=false;
}
/* ---------- nghi thức nở ---------- */
async function eggHatch(i){
  const e=slotEgg(i), n=EG.nests[i]; if(EG.busy||!e||eggPct(e)<1) return; EG.busy=true; const my=seq, live=()=>my===seq;
  const p=makePet({rarity:distPick(eggDist(e)),species:e.loai}), lv=rarIx(p.rarity), cols=RAR[p.rarity], out=k=>RAR[DB.rarOrder[k]][0];
  root.classList.add('le25'); const el=document.createElement('div'); el.className='hero25'; el.innerHTML=eggSVG(e.type,0); world2.append(el); n.egg.style.opacity=0;
  const h=EG.hero={el,x:n.x,y:-84*n.k,z:n.z,s:.96*n.k,sx:1,sy:1,rot:0,shk:0}; dimTo(.66,500); camTo({y:-112,d:port?120:210,z:40},700); S_('nav');
  tw(h,{y:-240},300).then(()=>tw(h,{y:0},300,'in')); await tw(h,{x:0,z:110,s:1.7},600,'io'); if(!live()) return; bump(6); dust({x:0,z:110},8); tw(h,{sx:1.14,sy:.86},80).then(()=>tw(h,{sx:1,sy:1},240,'back'));
  const paint=(c,l)=>el.innerHTML=eggSVG(e.type,c,l), mid_=()=>({x:h.x,y:F0()-120+h.y,z:h.z+10});
  for(let k=1;k<=DB.intro.taps;k++){ await new Promise(r=>EG.tap=r); if(!live()) return; EG.tap=null; S_('crack'); paint(k,'#fff3c0'); bump(5+k*3); hitstop(50); glow(mid_(),'#fff3c0',90+k*40,260); sparks(mid_(),'#fff',6+k*3); burst(mid_(),sprite('vo:'+e.type,shard(e.type),64),3+k*2,220,20); tw(h,{rot:k%2?13:-13,sx:1.12,sy:.9},60).then(()=>tw(h,{rot:0,sx:1,sy:1},260,'back')); await sleep(300) }
  /* leo từng nấc độ hiếm: dừng ở nấc nào là ra nấc đó */
  h.shk=1.5; for(let k=0;k<=lv;k++){ const c=out(k); paint(3,c); S_(k===lv?'levelup':'mem'); add({k:'rays',...mid_(),z:h.z-20,c:k===5?RAR.mythic:[c],s:230+k*60,life:760,back:1}); glow(mid_(),c,150+k*26,520); ring(h.x,h.z,c,190+k*36,620,14+k*2); bump(3+k*2.4); h.shk=1.5+k*1.1; tw(h,{s:1.7+k*.07,sx:1.1,sy:.92},110).then(()=>tw(h,{sx:1,sy:1},240,'back')); await sleep(k===lv?760:470+k*50); if(!live()) return }
  tw(h,{sx:.8,sy:1.16},170); await sleep(180); if(!live()) return;
  flash=1; bump(14+lv*4); S_('hatch'); burst(mid_(),sprite('vo:'+e.type,shard(e.type),64),18,480,38); el.remove(); EG.hero=null;
  S.eggs=S.eggs.filter(x=>x.id!==e.id); EG.slots[i]=null; S.stash=S.stash||[]; S.stash.push(p); if(e.duong) p.duong=e.duong; p.that=1; gapPet(p); S.stats&&(S.stats.hatched=(S.stats.hatched||0)+1); EG.got.push(p);
  setPet('B',p,port?1.45:1.75); const u=U.B; Object.assign(u,{x:0,z:110,y:-70,sx:.4,sy:.4}); face(u,'happy'); face(U.A,'happy'); tw(u,{sx:.92,sy:1.12,y:-190},260); hatchFx(lv,cols,u); await sleep(280); await tw(u,{y:0},260,'in'); if(!live()) return; dust(u,12); ring(0,110,cols[0],300,640,24); bump(10+lv*2); tw(u,{sx:1.24,sy:.74},80).then(()=>tw(u,{sx:1,sy:1},360,'back')); if(lv>=3) S_('win');
  await sleep(320); if(!live()) return; title(`<span class="sao25">${times(lv+1,()=>ICO.star)}</span><span style="color:${cols[0]}">${DB.rarityById[p.rarity].name}</span>`);
  for(let j=0;j<2;j++){ await tw(u,{y:-44},150); await tw(u,{y:0},140,'in') } tw(U.A,{y:-40},150).then(()=>tw(U.A,{y:0},140,'in')); await new Promise(r=>{ EG.tap=r; sleep(4200).then(r) }); EG.tap=null; if(!live()) return;
  title(); if(EG.dau){ root.classList.remove('le25'); EG.busy=false; ltVeNha(p); return }
  dimTo(0,400); camTo({},600); face(u,'ok'); await tw(u,{y:-120,x:port?150:460,z:60,sx:.6,sy:.6},420,'io'); if(!live()) return; u.pet=null; u.el.style.display='none'; u.sh.style.opacity=0; shelf(); S_('coin'); n.egg.style.opacity=1; eggStock(); eggDock(); eggPaint(); face(U.A,'ok'); root.classList.remove('le25'); EG.busy=false;
}
const shard=t=>`<svg viewBox="0 0 16 16"><path d="M2 5l6-4 6 5-3 8-6-1z" fill="${SHELL[t][1]}" stroke="${SHELL[t][2]}"/><path d="M4 5l4-2.500 3 2.500z" fill="#fff" opacity=".7"/></svg>`;
/* mỗi độ hiếm thêm một tầng hiệu ứng */
function hatchFx(lv,cols,u){
  const m={x:0,y:-120,z:100}, c=i=>cols[i%cols.length]; burst(m,pic('leaf'),8+lv*3,340,24); if(lv<1) return;
  add({k:'rays',...m,z:60,c:cols,s:300+lv*70,life:3600+lv*500,back:1}); for(let i=0;i<=lv;i++) ring(0,110,c(i),220+i*50,700+i*150,18);
  if(lv>=2) for(let i=0;i<14+lv*6;i++){ const o=i*.7; add({img:pic(['star','bubble','ice'][i%3]),orb:u,s:rnd(16,32),life:2400,t:-i*30,path:(p,t)=>{ p.x=Math.cos(o+t*8)*(150-t*40); p.z=110+Math.sin(o+t*8)*110; p.y=-TRAY-t*260 }}) }
  if(lv>=3){ add({k:'lines',life:900}); add({k:'pillar',x:0,y:-TRAY,z:90,c:cols,s:170+lv*22,life:3000,back:1}) }
  if(lv>=4) for(let i=0;i<70;i++) add({img:pic(i%4?'star':'crown'),x:rnd(-420,420),y:-rnd(420,760),z:rnd(-60,200),vy:rnd(90,170),g:160,s:rnd(16,34),vr:rnd(-5,5),life:rnd(2400,3800),floor:1,t:-i*26});
  if(lv>=5) for(let i=0;i<48;i++){ const o=rnd(0,TAU), q=rnd(240,620); add({k:'glow',...m,c:c(i),s:rnd(24,60),vx:Math.cos(o)*q,vy:Math.sin(o)*q,life:rnd(700,1500),t:-(i>>3)*170}) }
}
/* chữ lớn giữa màn, chỉ hiện ở khoảnh khắc chính */
function title(h){ const e=$q('.ttl'); if(h){ e.innerHTML=h; e.classList.add('on') } else e.classList.remove('on') }
function eggTap(k){ if(EG.tap){ EG.tap(); return } if(EG.busy||!k||!k.startsWith('nest')) return; const i=+k.slice(4), e=slotEgg(i), n=EG.nests[i];
  if(e&&eggPct(e)>=1) eggHatch(i); else if(e){ S_('tap'); n.egg.classList.remove('lac25'); void n.egg.offsetWidth; n.egg.classList.add('lac25'); amXem(e.id) } else { S_('tap'); const co=eggStored().length; oChon(co?i:null); bao34(ICO.egg,co?'Chọn trứng để đặt vào ổ này':'Trong kho chưa có trứng',!co) } }
/* bấm ổ trống là chọn ổ, người chơi tự chọn quả: không tự lấy quả nào thay họ */
function oChon(i){ EG.o=i; EG.nests.forEach((n,j)=>n.dial.classList.toggle('ochon25',j===i)); $q('.rooms').classList.toggle('moi25',i!=null) }
/* ---------- hai kiểu hạt mới: tia sáng xoay và cột sáng ---------- */
const PK={
  rays(c,p,u,q){ const R=p.s*q.k*Math.min(1,p.t/220), a=Math.min(1,(1-u)*2.5)*.75; c.rotate(T/2600); const n=14; for(let i=0;i<n;i++){ const col=p.c[i%p.c.length], g=c.createRadialGradient(0,0,R*.08,0,0,R); g.addColorStop(0,col); g.addColorStop(1,col+'00'); c.globalAlpha=a*(i%2?.55:1); c.fillStyle=g; const o=i/n*TAU; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(o-.12)*R,Math.sin(o-.12)*R); c.lineTo(Math.cos(o+.12)*R,Math.sin(o+.12)*R); c.fill() } },
  pillar(c,p,u,q){ const w=p.s*q.k*Math.min(1,p.t/200)*(1-u*u), n=p.c.length, a=Math.min(1,(1-u)*3); for(let i=0;i<n;i++){ const x=(-w/2)+i*w/n, g=c.createLinearGradient(x-w*.2,0,x+w/n+w*.2,0); g.addColorStop(0,p.c[i]+'00'); g.addColorStop(.5,p.c[i]); g.addColorStop(1,p.c[i]+'00'); c.globalAlpha=a*.75; c.fillStyle=g; c.fillRect(x-w*.2,-H*1.2,w/n+w*.4,H*1.2) } c.globalAlpha=a*.6; c.fillStyle='#fff'; c.fillRect(-w*.12,-H*1.2,w*.24,H*1.2); c.scale(1,.24); const b=c.createRadialGradient(0,0,0,0,0,w*.75); b.addColorStop(0,'#fff'); b.addColorStop(.5,p.c[n>>1]); b.addColorStop(1,p.c[n>>1]+'00'); c.globalAlpha=a; c.fillStyle=b; c.fillRect(-w,-w,w*2,w*2) }
};
