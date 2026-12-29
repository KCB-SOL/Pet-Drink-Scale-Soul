/* ==========================================================
   TIẾN HOÁ: đài đá giữa đêm, mỗi con đường là một tinh thể.
   Tinh thể đầy theo đúng thước đo DB.lifePath của game; con đường đầy nhất là con đường game sẽ chọn.
   Bản mẫu cho chạm chọn đường bất kỳ để xem hết các dạng.
   ========================================================== */
const EV25={on:false,busy:false,sel:null,cr:[],pet:null};
const PATHS=()=>[...DB.lifePath,{id:'hidden',name:'Bí ẩn',col:'#8be0ff',hint:'Chưa ai biết',d:'M8.500 9a3.500 3.500 0 117 0c0 2.500-3.500 2.500-3.500 5.500M12 18v.8'}];
/* nhánh Bí ẩn: không nhắc tới ở đâu cả cho tới khi pet đủ bốn điều kiện của bản gốc, hoặc người chơi đã gặp dạng đó */
const duBiAn=p=>p.form==='hidden'||DB.evoRules.find(r=>r.path==='hidden').test({...p,ageDays:ageDays(p)}), gapBiAn=sp=>!!(S.dex&&S.dex[sp+':hidden']);
const DUONG=()=>EV25.pet&&duBiAn(EV25.pet)?PATHS():DB.lifePath;
{ const g=DB.traitById.mutagen; if(g) g.desc='Trong người bé có gì đó khác lạ...' }
const NIGHT={sky:['#1b1b4d','#46368a','#9a5aa8','#f0908a'],h:['#6a5aa0','#574a92','#4a5a86','#3d4a74','#38506a'],tree:['#2c3f5e','#35496a','#263652'],strip:'#3b3560',edge:'#4a3f6c',
  g:['#8a78b0','#6a5a96','#53467e','#3a305e'],disc:'rgba(150,130,200,.55)',fur:['rgba(30,20,70,.22)','rgba(220,200,255,.1)'],grit:['rgba(30,20,70,.35)','rgba(230,215,255,.25)','rgba(120,200,190,.3)'],leaf:['#25506a','#2f6a78','#43928c','#7fd0b0'],fruit:['#b9a4ff','#fff',5],lm:'thong',amb:['star','leaf'],rim:['#3d3566','#5a4f8a'],disk:evoDisk};
function evoDisk(){
  const N=1100,c=document.createElement('canvas'); c.width=c.height=N; const g=c.getContext('2d'),R=N/2; g.translate(R,R);
  const disc=(r,f)=>{ g.beginPath(); g.arc(0,0,r,0,TAU); g.fillStyle=f; g.fill() }, circ=(r,w,s)=>{ g.lineWidth=w; g.strokeStyle=s; g.beginPath(); g.arc(0,0,r,0,TAU); g.stroke() };
  disc(R-2,'#8d82b8'); for(let r=0;r<3;r++) for(let i=0,n=[22,16,9][r];i<n;i++){ const a=i/n*TAU+r*.2,r1=R*[.97,.74,.5][r],r0=R*[.76,.52,.3][r],b=TAU/n-.02; g.fillStyle=['#a99dd0','#9c90c6','#b5aad8'][(i*7+r)%3]; g.beginPath(); g.arc(0,0,r1,a,a+b); g.arc(0,0,r0,a+b,a,true); g.fill() }
  disc(R*.3,'#7a6eaa'); circ(R*.3,12,'#ffe9a8'); circ(R*.62,8,'rgba(255,233,168,.8)'); DUONG().forEach((L,i,A)=>{ const a=Math.PI+(i+.5)/A.length*Math.PI; g.strokeStyle=L.col; g.lineWidth=14; g.lineCap='round'; g.beginPath(); g.moveTo(Math.cos(a)*R*.34,Math.sin(a)*R*.34); g.lineTo(Math.cos(a)*R*.9,Math.sin(a)*R*.9); g.stroke(); g.beginPath(); g.fillStyle=L.col; g.arc(Math.cos(a)*R*.62,Math.sin(a)*R*.62,24,0,TAU); g.fill() });
  g.fillStyle='#ffe9a8'; for(let i=0;i<8;i++){ g.save(); g.rotate(i/8*TAU); g.beginPath(); g.moveTo(0,-R*.26); g.lineTo(R*.045,-R*.06); g.lineTo(-R*.045,-R*.06); g.fill(); g.restore() }
  const q=g.createLinearGradient(-R,-R,R,R); q.addColorStop(0,'rgba(255,240,255,.35)'); q.addColorStop(.5,'rgba(255,255,255,0)'); q.addColorStop(1,'rgba(20,10,60,.45)'); disc(R-2,q); return c;
}
const crAt=i=>{ const a=(i+.5)/DUONG().length*Math.PI; return port?{x:-Math.cos(a)*178,z:40-Math.sin(a)*330}:{x:-Math.cos(a)*450,z:90-Math.sin(a)*430} };
const GEM='M50 4L84 40 74 116 50 140 26 116 16 40z';
function gemSVG(L,v){ const id='gm'+L.id, y=140-136*v; return V(100,190,`<clipPath id="${id}"><path d="${GEM}"/></clipPath>`+el_(50,168,42,14,'#3d3566')+bx(8,150,84,20,0,'#5a4f8a')+el_(50,150,42,14,'#9c90c6')+el_(50,150,30,9,L.col,'opacity=".55"')+`<path d="${GEM}" fill="${L.id==='hidden'?'#241c48':'#cfc6ee'}"/><g clip-path="url(#${id})">${bx(0,y,100,140,0,L.col)}${el_(50,y,60,5,'#fff','opacity=".65"')}<path d="M50 4L16 40l10 76 24 24z" fill="#fff" opacity=".22"/><path d="M50 4l34 36-10 76-24 24z" fill="#1a0a3a" opacity=".14"/><path d="M16 40l34 12 34-12M50 52v88" stroke="#fff" stroke-width="2.500" fill="none" opacity=".55"/></g><path d="${GEM}" fill="none" stroke="#fff" stroke-width="3.500" stroke-linejoin="round"/><g transform="translate(22 48) scale(2.350)"><path d="${L.d}" fill="none" stroke="#2a1a4a" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><path d="${L.d}" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></g>`) }
const topPath=p=>pickLifePath(p,{...p,ageDays:20});
function evoCrystals(){
  const p=EV25.pet, k=port?.55:.95; EV25.cr=DUONG().map((L,i)=>{ const {x,z}=crAt(i); blob(x,z,110*k,60*k,.4); const v=L.id==='hidden'?1:lpVal(L,p); return {L,x,z,el:hot(bill(gemSVG(L,v)+(p.duong===L.id?`<i class="co31">${coLT}</i>`:''),100*k,190*k,x,z,0,'gem25'),'cry'+i)} }); evoMark();
}
const evoMark=()=>EV25.cr.forEach(c=>{ c.el.classList.toggle('on',EV25.sel===c.L.id); c.el.classList.toggle('mo',EV25.pet.stage==='baby'||EV25.pet.stage==='teen') });
function evoScene(){ scene(); evoCrystals() }
/* số liệu nuôi của pet mẫu: mỗi con nghiêng về một đường khác nhau */
function evoSeed(p){ const f=DEMO[p.species]?DEMO[p.species][0]:'care', r=()=>rnd(.15,.6), k=id=>id===f?.96:r(); Object.assign(p.hist,{feed:Math.round(160*k('care')),play:0,clean:0,sleep:0,pat:0,train:Math.round(40*k('battle')),win:0,explore:Math.round(30*k('mind')),trip:Math.round(25*k('explorer')),quest:Math.round(60*k('worker'))}); p.care.mental=Math.max(p.care.mental,90); p.bond=Math.max(p.bond||0,Math.round(100*k('soul'))); p.born=Math.min(p.born,Date.now()-14*864e5) }
function evoSet(p){
  EV25.pet=p; EV25.busy=false; setPet('A',p,port?1:1.2); Object.assign(U.A,{x:0,z:40,y:0}); face(U.A,'ok'); EV25.sel=p.stage==='evo'&&!S.thu?p.form:p.stage==='adult'||p.stage==='evo'?p.duong||topPath(p):null; lonVe(); evoScene(); evoSign(); evoBtn();
}
const evoBtn=()=>{ const g=$q('.go'); if(g) g.innerHTML=ICO.lon };
function evoSign(){ const e=$q('.sign'), L=PATHS().find(l=>l.id===EV25.sel); e.style.visibility=L?'':'hidden'; if(L){ e.innerHTML=`<svg viewBox="0 0 24 24"><path d="${L.d}" fill="none" stroke="${L.col}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${L.name}</b>`; e.dataset.t='Con đường '+L.name; e.dataset.d=L.hint } }
/* bé mới nở thì nuôi tiếp chính nó; còn lại dùng pet đang chọn, lùi về lúc trưởng thành */
function evoStart(sp){
  if(!S.thu) return sp?MINE[sp]:S.pet; if(!sp&&S.pet.stage!=='evo') return S.pet; const p=sp?demoPet(sp):JSON.parse(JSON.stringify(S.pet)); p.stage='adult'; p.form=null; if(!p.hist.quest&&!p.that) evoSeed(p); return p;
}
function evoOpen(){ EV25.on=true; TH=NIGHT; const p=EV25.pet=evoStart(); backdrop(); U.B.pet=null; U.B.el.style.display='none'; U.B.sh.style.opacity=0; if(S.thu&&!p.hist.quest&&!p.that) evoSeed(p); evoSet(p) }
function evoSel(i){
  const c=EV25.cr[i], u=U.A; if(EV25.busy||!c) return; if(EV25.pet.stage==='baby'||EV25.pet.stage==='teen'){ S_('nav'); return } if(EV25.sel===c.L.id){ evoGo(); return }
  EV25.sel=c.L.id; evoMark(); evoSign(); S_('mem'); glow({x:c.x,y:-90,z:c.z+10},c.L.col,150,420); stream(c,u,8); tw(u,{y:-30,sx:.95,sy:1.06},130).then(()=>tw(u,{y:0,sx:1,sy:1},150,'in'));
}
const stream=(c,u,n,gap=45)=>{ const col=c.L.col; for(let i=0;i<n;i++){ const s=rnd(-60,60); add({k:'glow',c:col,s:rnd(18,34),life:620,t:-i*gap,a:1.1,path:(p,t)=>{ p.x=lerp(c.x,u.x,E.io(t))+Math.sin(t*3.14)*s; p.z=lerp(c.z+10,u.z+20,t); p.y=lerp(-100,u.y-TRAY-u.h*.5,t)-Math.sin(t*3.14)*90 }}) } };
/* đổi hình ngay tại chỗ, giữ nguyên vị trí đang bay */
function reshape(p){ const u=U.A, k={x:u.x,y:u.y,z:u.z,sx:u.sx,sy:u.sy,rot:u.rot}, f=u.body.style.filter; setPet('A',p,port?1:1.2); Object.assign(u,k); u.body.style.filter=f }
const WHITE='brightness(0) invert(1) drop-shadow(0 0 26px #fff)';
async function evoGo(){
  const p=EV25.pet, u=U.A; if(EV25.busy||!lonCho(p)) return; EV25.busy=true; const my=seq, live=()=>my===seq, form=EV25.sel;
  root.classList.add('le25'); title(); $q('.loot').classList.remove('on');
  if(p.stage==='evo'){ p.stage='adult'; p.form=null; glow(mid(u),'#fff',160,400); reshape(p); u.body.style.filter=''; await sleep(420); if(!live()) return }
  const grow=p.stage!=='adult', pw0=petPower(p), old={...p}, nw={...p}, c=EV25.cr.find(x=>x.L.id===form), col=grow?'#ffe9a8':c.L.col;
  if(grow){ nw.stage=p.stage==='baby'?'teen':'adult'; if(S.thu) nw.level=Math.max(p.level,nw.stage==='teen'?10:22) } else { nw.stage='evo'; nw.form=form }
  /* 1. gom sáng */
  face(u,'happy'); S_('levelup'); dimTo(.72,600); camTo({y:-112,z:u.z,d:port?70:190,pitch:home.pitch-3},900); if(c) stream(c,u,34,34); for(let i=0;i<3;i++){ ring(u.x,u.z,col,210+i*30,640,16); tw(u,{sx:1.1,sy:.9},120).then(()=>tw(u,{sx:1,sy:1},160)); await sleep(grow?200:380); if(!live()) return }
  /* 2. bay lên, hoá bóng trắng, hình cũ và mới đổi qua lại nhanh dần */
  add({k:'rays',follow:u,x:u.x,y:-190,z:u.z-20,c:[col,'#ffffff'],s:grow?300:440,life:grow?2300:4200,back:1}); await tw(u,{y:-76},520,'io'); if(!live()) return; u.body.style.filter=WHITE; S_('mem'); const N=grow?3:7;
  for(let i=0;i<N;i++){ reshape(i%2?old:nw); add({k:'glow',...mid(u),z:u.z-30,c:col,s:170+i*14,life:240,back:1}); bump(2+i); await tw(u,{sx:i%2?.9:1.12,sy:i%2?1.12:.92},Math.max(70,300-i*36),'io'); if(!live()) return }
  await tw(u,{sx:.5,sy:.5},220,'in'); if(!live()) return;
  /* 3. bung ra dạng mới */
  Object.assign(p,{stage:nw.stage,form:nw.form,level:nw.level}); const hop=grow?0:thuongNhanh(p,nw.form); try{ refreshSkills(p) }catch(_){} if(S.thu&&!p.that&&DEMO[p.species]){ p.skills=DEMO[p.species][1].slice(); p.equipped=p.skills.slice() } gapPet(p); lifeAdd(grow?'stage':'evo',grow?'Lớn lên: '+DB.stages.find(s=>s.id===p.stage).name:'Tiến hoá thành '+formName(p),undefined,p.id); reshape(p); u.body.style.filter=''; u.sx=u.sy=.5; face(u,'happy'); flash=1; bump(grow?10:22); S_('hatch'); add({k:'lines',life:700}); burst(mid(u),pic('star'),grow?8:16,460,30); tw(u,{sx:1,sy:1},360,'back');
  if(!grow){ await evoFx[form](u,col); if(!live()) return } await tw(u,{y:0,rot:0,x:0,z:40},240,'in'); if(!live()) return; dust(u,14); bump(14); ring(u.x,u.z,col,320,700,28); tw(u,{sx:1.26,sy:.74},80).then(()=>tw(u,{sx:1,sy:1},380,'back')); S_('win'); dimTo(.4,500);
  if(!grow){ title(`<span style="color:${light(col)?col:'#fff'}">${formName(p)}</span>`); const ul=ultOf(p); $q('.loot').innerHTML=`<span>${ICO.up}<b>+${Math.max(0,petPower(p)-pw0)}</b></span>`+(hop>=1?`<span title="Nuôi hợp nhánh">${duSVG(c.L,c.L.col)}<b>+${Math.round(hop)}%</b></span>`:'')+(ul?`<span class="ten25">${ICO[chieu(p).ic]}<b>${chieu(p).ten}</b></span>`:''); $q('.loot').classList.add('on'); MINE[p.species]=p; me=p.species; S.pet=p }
  else if(p.stage==='adult'){ if(S.thu&&!p.hist.quest&&!p.that) evoSeed(p); EV25.sel=p.duong||topPath(p); evoSign(); evoScene() } evoMark();
  for(let j=0;j<2;j++){ await tw(u,{y:-46},150); await tw(u,{y:0},140,'in') } if(!live()) return; await sleep(grow?200:2500); if(!live()) return; title(); $q('.loot').classList.remove('on'); face(u,'ok'); dimTo(0,500); camTo({},700); root.classList.remove('le25'); pickDock(); evoBtn(); EV25.busy=false; lonVe(); lonBao(); if(!grow) VH.evoXong&&VH.evoXong(p);
}
/* mỗi con đường một màn ra mắt */
const up_=(u,ic,n,o={})=>{ for(let i=0;i<n;i++) add({img:pic(ic),x:u.x+rnd(-150,150),y:-TRAY-rnd(0,60),z:u.z+rnd(-60,70),vy:-rnd(150,340),vx:rnd(-30,30),s:rnd(18,40),vr:rnd(-2,2),life:1700,t:-i*16,...o}) };
const twist=(u,ic,n,r=170,tn=13)=>{ for(let i=0;i<n;i++){ const o=rnd(0,TAU),h=rnd(0,1); add({img:pic(ic),orb:u,s:rnd(18,38),vr:8,life:1500,t:-i*9,path:(p,t)=>{ const y=(h+t*.6)%1, q=50+y*r; p.x=u.x+Math.cos(o+t*tn)*q; p.z=u.z+Math.sin(o+t*tn)*q; p.y=-TRAY-y*360 }}) } };
const evoFx={
  async care(u,c){ up_(u,'heart',46); for(let i=0;i<4;i++) ring(u.x,u.z,i%2?'#ffd0de':'#ff8fb4',200+i*60,800+i*140,20); await tw(u,{rot:-10},220,'io'); await tw(u,{rot:10},320,'io'); await tw(u,{rot:0},220,'io') },
  async battle(u,c){ for(const r of [.7,-.7,0]){ add({k:'slash',...mid(u),z:u.z+40,rot:r,c:'#ff6a3c',s:380,life:460}); S_('hit'); bump(12); burst(mid(u),pic('choc'),6,460,28); await sleep(190) } up_(u,'choc',14,{g:500}) },
  async mind(u,c){ twist(u,'leaf',70); S_('nav'); await tw(u,{y:-130},600,'io'); await sleep(420) },
  async explorer(u,c){ twist(u,'peel',26,120,9); for(let i=1;i<=16;i++){ const a=i/16*TAU; if(i%2) add({k:'puff',...mid(u),c:'#d8ffe8',s:46,life:420}); await tw(u,{x:Math.sin(a)*(port?110:210),z:40+(1-Math.cos(a))*-70,y:-60,rot:Math.cos(a)*14},62,'lin') } },
  async worker(u,c){ add({img:pic('counter'),x:0,y:-600,z:u.z+10,s:190,life:900,path:(p,t)=>{ p.x=u.x+(port?80:130); p.y=lerp(-640,-TRAY-95,E.in(clamp01(t*1.8))) }}); await sleep(500); bump(18); S_('hit'); ring(u.x,u.z,'#ffc26a',340,700,30); up_(u,'bean',46,{g:240}); await sleep(420) },
  async soul(u,c){ add({k:'pillar',x:u.x,y:-TRAY,z:u.z-20,c:['#8a5ce8','#ffe27a'],s:230,life:2600,back:1}); for(let i=0;i<60;i++){ const s=i%2; add({k:'glow',c:s?'#ffe27a':'#b58cff',s:30,life:900,t:-i*14,path:(p,t)=>{ const o=t*9+s*Math.PI; p.x=u.x+Math.cos(o)*(150-t*110); p.z=u.z+Math.sin(o)*100; p.y=-TRAY-t*330 }}) } S_('mem'); await sleep(900); up_(u,'star',26) },
  async hidden(u,c){ dimTo(.9,200); for(let i=0;i<15;i++){ const o=i/15*TAU,r=rnd(60,130); add({img:pic('ice'),foot:1,grow:1,x:u.x+Math.cos(o)*r,z:u.z+Math.sin(o)*r*.8,y:-TRAY,s:rnd(150,250),life:1100,t:-i*30,rot:Math.cos(o)*.25}) } S_('mem'); await sleep(1050); flash=1; bump(24); S_('crack'); burst(mid(u),pic('ice'),34,620,40); dimTo(.72,300); await sleep(260) }
};
ICO.lon='<svg viewBox="0 0 24 24"><path d="M12 2l8 9h-4.500v5h-7v-5H4z" fill="#fff"/><path d="M8.500 18.500h7v3h-7z" fill="#fff"/></svg>';
ICO.egg='<svg viewBox="0 0 24 24"><path d="M12 1.500c-4 0-7 6-7 11.200 0 5.300 3 8.300 7 8.300s7-3 7-8.300C19 7.500 16 1.500 12 1.500z" fill="#fff3d0" stroke="#5a2c18" stroke-width="1.600"/><path d="M5.500 14l3.200-2 2.600 2.300 2.400-2.300 2.300 2.300 2.500-2" fill="none" stroke="#e8583c" stroke-width="1.800" stroke-linejoin="round"/></svg>';
ICO.evo='<svg viewBox="0 0 24 24"><path d="M12 1.500l6 6.500-2 11-4 3.500L8 19 6 8z" fill="#a07af0" stroke="#5a2c18" stroke-width="1.500" stroke-linejoin="round"/><path d="M12 1.500L6 8l2 11 4 3.500z" fill="#fff" opacity=".3"/><path d="M12 8l3 3.500h-1.700V15h-2.600v-3.500H9z" fill="#ffe27a"/></svg>';
