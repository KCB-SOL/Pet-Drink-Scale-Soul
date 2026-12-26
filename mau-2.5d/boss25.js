/* ==========================================================
   BOSS: báo chiêu, 12 chiêu riêng, cơ chế bị động, đổi pha.
   Boss lấy từ dữ liệu gốc (DB.bossSkills, mech); file này chỉ lo phần diễn.
   ========================================================== */
const drop_=(c,h)=>`<svg viewBox="0 0 16 16"><path d="M8 .8Q14 8 13.2 11A5.300 5.300 0 012.8 11Q2 8 8 .8z" fill="${c}" stroke="#fff" stroke-width=".7"/><ellipse cx="6" cy="10" rx="1.3" ry="2.200" fill="${h}"/></svg>`;
Object.assign(ICO,{
  bubble:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.800" fill="#bfe6f7" fill-opacity=".55" stroke="#fff" stroke-width="1.100"/><path d="M4 7.500q.4-3 3.200-3.600" stroke="#fff" stroke-width="1.500" fill="none" stroke-linecap="round"/></svg>',
  foam:'<svg viewBox="0 0 16 16"><g fill="#ffb020" stroke="#fff3c8" stroke-width=".7"><circle cx="5" cy="10" r="4"/><circle cx="11" cy="10" r="4"/><circle cx="8" cy="6" r="4.500"/></g><circle cx="6.500" cy="5" r="1.200" fill="#fff"/></svg>',
  cream:'<svg viewBox="0 0 16 16"><path d="M8 1q2 3 5 4 3 4 0 7-5 4-10 0-3-3 0-7 4-1 5-4z" fill="#fff6dc" stroke="#c9b88a" stroke-width=".7"/></svg>',
  boba:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#33201a" stroke="#c99a70" stroke-width=".9"/><ellipse cx="5.500" cy="5" rx="2" ry="1.400" fill="#c59a80"/></svg>',
  sachet:'<svg viewBox="0 0 16 16"><path d="M3 2l1.500-1L6 2l2-1 2 1 1.500-1L13 2v12l-1.500 1L10 14l-2 1-2-1-1.500 1L3 14z" fill="#c9602c" stroke="#fff" stroke-width=".7"/><rect x="4.500" y="5" width="7" height="6" rx="1" fill="#ffe2b0"/><circle cx="8" cy="8" r="1.800" fill="#6b3a1c"/></svg>',
  label:'<svg viewBox="0 0 24 16"><rect x=".7" y=".7" width="22.600" height="14.600" rx="2" fill="#fff" stroke="#4a8fc4" stroke-width="1.400"/><path d="M4 4h10M4 7h7" stroke="#4a8fc4" stroke-width="1.500"/><path d="M4 10v3M6 10v3M7.500 10v3M10 10v3M12 10v3" stroke="#222"/><circle cx="18" cy="8" r="3.200" fill="#e8483f"/></svg>',
  cap:'<svg viewBox="0 0 16 16"><path d="M2 4q6-3.500 12 0l.8 9q-6.800 3-13.600 0z" fill="#2f9a62" stroke="#0f4a2c" stroke-width=".7"/><path d="M4 5.500v7.500M6.500 6v8M9.500 6v8M12 5.500v7.500" stroke="#7fe0a8" stroke-width=".9"/><ellipse cx="8" cy="4" rx="5.500" ry="1.600" fill="#8fe6b4"/></svg>',
  mole:'<svg viewBox="0 0 16 16"><path d="M4 5l4 3 4-4M8 8l1 5" stroke="#fff" stroke-width="1.600"/><circle cx="4" cy="5" r="2.600" fill="#ff8fc0"/><circle cx="12" cy="4" r="2.300" fill="#ffd24a"/><circle cx="8" cy="8" r="2.800" fill="#b07aff"/><circle cx="9" cy="13" r="2.200" fill="#7fe0c0"/></svg>',
  syr:drop_('#ff4f86','#ffd0de'), dropr:drop_('#e0203c','#ffb0b8'), dropo:drop_('#ff9a2c','#fff0c0'),
  gauge:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#fff" stroke="#5a7686" stroke-width="1.200"/><path d="M8 2.500v2M13.500 8h-2M2.500 8h2" stroke="#5a7686"/><path d="M8 9l3-4" stroke="#e8483f" stroke-width="1.500"/><circle cx="8" cy="9" r="1.300" fill="#5a7686"/></svg>',
  bolt:'<svg viewBox="0 0 16 16"><path d="M8 1l6 3.500v7L8 15l-6-3.500v-7z" fill="#aeb9c4" stroke="#3f4650"/><circle cx="8" cy="8" r="3" fill="#59606a"/></svg>',
  crown:'<svg viewBox="0 0 24 24"><path d="M3 18L2 7l6 4 4-7 4 7 6-4-1 11z" fill="#ffd24a" stroke="#8a4a14" stroke-width="1.600" stroke-linejoin="round"/><circle cx="12" cy="14" r="1.900" fill="#e8483f"/></svg>',
  tower:'<svg viewBox="0 0 24 24"><path d="M6 22V9h12v13z" fill="#ffe2b0" stroke="#5a2c18" stroke-width="1.600"/><path d="M4 9l8-7 8 7z" fill="#e8583c" stroke="#5a2c18" stroke-width="1.600" stroke-linejoin="round"/><path d="M6 13.500l12-2.500M6 18l12-2.500" stroke="#c9743a" stroke-width="2"/><path d="M10 22v-4h4v4z" fill="#5a2c18"/></svg>'
});
/* chiêu của boss: hình hạt, kiểu chuyển động */
const BFX={gasburst:['bubble','rise'],fizzflood:['foam','wave'],syruppour:['syr','pour'],creamveil:['cream','veil'],chewlock:['boba','stick'],instant:['sachet','cloud'],relabel:['label','slap'],sealcap:['cap','cap'],aromabomb:['mole','swirl'],dilute:['dropo','drain'],redglaze:['dropr','pour'],recalibrate:['gauge','scan']};
const bossOf=u=>u.pet&&u.pet._boss, bossSk=u=>bossOf(u)&&DB.bossSkills[bossOf(u).name];
const dimTo=(v,ms=260)=>tw(DIM,{v},ms);
const shell=(u,c,life=900)=>add({k:'shell',...mid(u),follow:u,z:u.z,c,s:Math.max(u.w,u.h)*.72,life});

/* tụ lực: vòng đỏ dưới chân mục tiêu + hình chiêu trên đầu boss, giữ tới lượt tung */
async function bossWarn(u,sk){
  const F=BFX[sk], B_=bossSk(u); if(!F) return; const col=B_.col;
  face(u,'sad'); S_('mem'); u.charge={c:col,t:0};
  add({k:'badge',key:'charge',x:u.x,y:-TRAY-u.h-54,z:u.z,img:pic(F[0]),s:74,life:60000,follow:u,pulse:1,dk:['boba','sachet','cap'].includes(F[0])?0:1});
  camTo({x:u.x*.6,z:u.z*.5,yaw:5,d:170},320); tw(u,{sx:1.14,sy:.86},260); bump(5); await sleep(620); tw(u,{sx:1,sy:1},200); camTo({},320);
}
const uncharge=u=>{ u.charge=null; parts=parts.filter(p=>p.key!=='charge') };
function chargeTick(u,dt){
  const c=u.charge; if(!c||skip) return; c.t+=dt; const d=other(u);
  if(c.t>150){ c.t=0; const o=rnd(0,TAU); add({k:'glow',x:u.x+Math.cos(o)*120,z:u.z+Math.sin(o)*90,y:-TRAY-rnd(20,u.h),c:c.c,s:16,life:420,path:(p,t)=>{ p.x+=(u.x-p.x)*.09; p.z+=(u.z-p.z)*.09; p.y+=(mid(u).y-p.y)*.09 }});
    c.n=(c.n||0)+1; if(c.n%4===1) ring(d.x,d.z,'#ff4a3a',96,620,10) }
}
async function bossSkill(u,sk){
  const B_=bossSk(u), F=BFX[sk], d=other(u); uncharge(u); if(!F||skip) return; const c=B_.col, img=pic(F[0]), m=mid(d), a=mid(u), S=spot(u.side), D=spot(d.side);
  hud.classList.add('cine'); dimTo(.5); S_('crit'); camTo({x:S.x*.8,z:S.z,yaw:9,pitch:home.pitch-4,d:230},280); await tw(u,{sx:1.2,sy:.78},240); add({k:'lines',life:620}); flash=.4; bump(10);
  for(let i=0;i<2;i++) ring(u.x,u.z,c,220+i*70,560+i*120,22); tw(u,{sx:.9,sy:1.16,y:-70},180); await sleep(300); tw(u,{sx:1,sy:1,y:0},140,'in'); camTo({x:D.x*.6,z:D.z*.5,yaw:-6,d:130},280); await sleep(140); dust(u,8); face(d,'sad');
  const at=(n,f,gap=14)=>{ for(let i=0;i<n;i++) add({img,s:rnd(22,44),vr:rnd(-4,4),life:900,t:-i*gap,...f(i,i/n*TAU)}) };
  if(F[1]==='rise'){ at(46,()=>({x:m.x+rnd(-90,90),y:-TRAY,z:m.z+rnd(-60,70),vy:-rnd(160,380),s:rnd(18,58),life:1100}),12); tw(d,{y:-46},420); await sleep(560); tw(d,{y:0},150,'in') }
  else if(F[1]==='wave'){ at(54,i=>{ const o=rnd(-80,80),h=rnd(.6,1.3); return {s:rnd(40,84),life:760,path:(p,t)=>{ const q=E.io(clamp01(t*1.25)); p.x=lerp(a.x,m.x-60,q); p.z=lerp(a.z,m.z,q)+o; p.y=-TRAY-Math.sin(Math.PI*Math.min(1,q))*110*h-20 }} },9); await sleep(640); ring(d.x,d.z,c,230,900,24) }
  else if(F[1]==='pour'){ at(60,()=>({x:m.x+rnd(-26,26),z:m.z+rnd(-20,24),y:-560,vy:900,g:700,s:rnd(34,62),vr:0,life:520,floor:1}),12); await sleep(330); add({k:'pool',x:m.x,y:-TRAY-1,z:m.z,c,r:130,life:2200,back:1}); tw(d,{sx:1.18,sy:.82},300); await sleep(420) }
  else if(F[1]==='veil'){ at(30,(i,o)=>({orb:d,s:rnd(34,60),life:1200,path:(p,t)=>{ const r=lerp(230,52,E.out(clamp01(t*1.6))); p.x=m.x+Math.cos(o+t*5)*r; p.z=m.z+Math.sin(o+t*5)*r; p.y=m.y+Math.sin(o*3)*44 }}),8); await sleep(620); shell(d,'#fff3cf',900) }
  else if(F[1]==='stick'){ at(16,(i,o)=>({s:rnd(28,40),life:1900,vr:0,path:(p,t)=>{ const q=clamp01(t*5); p.x=lerp(a.x,d.x+Math.cos(o)*d.w*.42,q); p.z=lerp(a.z,d.z+18,q); p.y=lerp(a.y,-TRAY+d.y-d.h*.45+Math.sin(o)*d.h*.4,q)-Math.sin(Math.PI*q)*120 }}),46); await sleep(900); tw(d,{sx:1.2,sy:.8},160) }
  else if(F[1]==='cloud'){ at(6,(i,o)=>({x:m.x+Math.cos(o)*70,z:m.z+Math.sin(o)*40,y:-430,vy:360,g:500,s:60,life:640}),50); await sleep(360); for(let i=0;i<34;i++) add({k:'puff',...m,x:m.x+rnd(-60,60),y:m.y+rnd(-40,50),vx:rnd(-160,160),vy:rnd(-90,20),c:pick(['#a8693a','#d9a56c','#7a4526']),s:rnd(34,72),life:rnd(500,1000),t:-i*8}); await sleep(320) }
  else if(F[1]==='slap'){ for(let i=0;i<5;i++){ const o=[-.4,.35,-.12,.5,0][i]; add({img,...m,x:m.x+[-34,36,-22,28,0][i],y:m.y+[-30,-18,30,34,0][i],z:m.z+30+i,rot:o,s:i===4?170:112,wide:1,grow:1,life:1300}); S_('hit'); bump(6); tw(d,{rot:o*26},60); await sleep(110) } tw(d,{rot:0},200) }
  else if(F[1]==='cap'){ const top=m.y-d.h*.42; add({img,s:240,x:m.x,z:m.z+10,life:1500,path:(p,t)=>{ p.y=lerp(-760,top,E.in(clamp01(t*3.6))) }}); await sleep(410); bump(24); hitstop(90); ring(d.x,d.z,c,280,640,28); dust(d,14); tw(d,{sx:1.34,sy:.6},70); await sleep(520); tw(d,{sx:1,sy:1},240,'back') }
  else if(F[1]==='swirl'){ at(35,(i,o)=>({orb:d,s:rnd(36,62),life:1200,path:(p,t)=>{ const r=170*(1-E.in(t))+22; p.x=m.x+Math.cos(o*5+t*13)*r; p.z=m.z+Math.sin(o*5+t*13)*r; p.y=m.y+Math.sin(o*2+t*7)*76 }}),8); tw(d,{rot:14},300); await sleep(420); tw(d,{rot:-14},260); await sleep(420); tw(d,{rot:0},160); glow(m,'#c89aff',150,420) }
  else if(F[1]==='drain'){ tw(d,{sx:.8,sy:.94},600); at(44,()=>{ const o=rnd(-50,50),h=rnd(20,150); return {s:rnd(20,40),life:680,path:(p,t)=>{ p.x=lerp(m.x,a.x,t); p.z=lerp(m.z,a.z,t); p.y=lerp(m.y+o,a.y,t)-Math.sin(Math.PI*t)*h }} },16); await sleep(900); heal(u); tw(d,{sx:1,sy:1},240,'back') }
  else { at(1,()=>({...m,y:m.y-d.h-20,s:130,grow:1,life:1300,vr:0})); for(let i=0;i<4;i++){ ring(0,0,'#ffffff',520,760,34); S_('nav'); await sleep(170) } flash=.6; await sleep(120) }
  S_('hit'); bump(12); face(d,'sick'); sparks(m,c,14); tw(d,{x:D.x+(d.side==='A'?-22:22),rot:d.side==='A'?-9:9},70); await sleep(200); tw(d,{x:D.x,rot:0,sx:1,sy:1},260,'back'); hud.classList.remove('cine'); dimTo(dimBase,300); camTo({},400); await sleep(260); face(d,'ok'); face(u,'ok');
}
/* cơ chế bị động */
async function mech(u,ev){
  const b=bossOf(u), k=b&&b.mech, m=mid(u);
  if(k==='regen'){ for(let i=0;i<12;i++) add({img:pic('bubble'),x:u.x+rnd(-60,60),y:-TRAY,z:u.z+rnd(-20,40),vy:-rnd(90,230),s:rnd(16,36),life:900,t:-i*26}); num(u,'+'+ev.dmg,'#a8f58a',30); hp(ev); await sleep(260) }
  else if(k==='ramp'){ u.k=Math.min(u.k0*1.16,u.k*1.025); add({img:pic('up'),x:u.x+u.w*.5,y:-TRAY-u.h*.6,z:u.z+20,vy:-70,s:44,life:800}); at_(u,pic('syr'),8); await tw(u,{sx:1.1,sy:1.08},130); tw(u,{sx:1,sy:1},200) }
  else if(k==='burst'){ burst({...m,y:m.y-u.h*.4},pic(b.hue<36&&b.sat>50?'foam':'mole'),20,420,40); bump(6); await sleep(260) }
  else if(k==='coat'){ S_('crack'); shell(u,'#fff3cf',800); await sleep(260) }
  else if(k==='tough'){ add({img:glyph('guard'),...m,z:m.z+40,s:u.h*.8,grow:1,life:420}); sparks(m,'#dfe8ec',12) }
  else if(k==='standard'){ for(let i=0;i<2;i++) ring(0,0,'#ffffff',460,640+i*160,28); flash=.3; await sleep(260) }
  else if(ev.hp1!=null) hp(ev);
}
const at_=(u,img,n)=>{ for(let i=0;i<n;i++){ const o=i/n*TAU; add({img,orb:u,s:24,life:800,path:(p,t)=>{ const r=110*(1-t)+20; p.x=u.x+Math.cos(o+t*5)*r; p.z=u.z+Math.sin(o+t*5)*r; p.y=-TRAY-t*u.h }}) } };
/* Bản Chuẩn đổi pha */
async function phase(u,ph){
  const c={p1:'#7fc8e8',p2:'#b07aff',p3:'#ff5a4a'}[ph]; S_('levelup'); camTo({x:u.x*.9,z:u.z,yaw:8,d:300},320); dimTo(.6);
  await tw(u,{sx:1.2,sy:.8},260); add({k:'lines',life:900}); for(let i=0;i<4;i++){ ring(u.x,u.z,c,320,520,26); bump(8); await sleep(120) }
  flash=1; bump(20); u.k=u.k0*({p1:1,p2:1.08,p3:1.16}[ph]); u.body.style.filter=ph==='p1'?'':ph==='p2'?`drop-shadow(0 0 14px ${c}) saturate(2.400) hue-rotate(60deg)`:`drop-shadow(0 0 18px ${c}) invert(.86) saturate(2)`;
  burst(mid(u),pic(ph==='p3'?'bolt':'mole'),18,460,34); tw(u,{sx:1,sy:1,y:-60},180); await sleep(260); await tw(u,{y:0},140,'in'); ring(u.x,u.z,c,360,700,30); dimBase=ph==='p3'?.36:0; dimTo(dimBase,420); buffsNow(); camTo({},420); await sleep(200);
}
const petPic=sp=>sprite('p:'+sp,petSVG(DEMO[sp].face=DEMO[sp].face||demoPet(sp),'ok','q'),192);
async function absorb(u){
  const l=(B.live&&B.live.f2.absorb)||[]; S_('mem'); camTo({x:u.x*.7,d:170,yaw:6},260);
  l.forEach((sp,i)=>add({img:petPic(sp),orb:u,s:130,life:1000,path:(p,t)=>{ const r=170*(1-E.in(t)),o=i*Math.PI+t*7; p.x=u.x+Math.cos(o)*r; p.z=u.z+Math.sin(o)*r; p.y=mid(u).y-30; p.s=lerp(130,40,E.in(t)) }})); await sleep(820); glow(mid(u),'#c89aff',200,420); await tw(u,{sx:1.14,sy:1.1},110); tw(u,{sx:1,sy:1},200,'back'); camTo({},300);
}
/* boss ngã: rã thành ốc vít rồi nổ */
async function bossFall(l){
  uncharge(l); dimBase=0; dimTo(0,300); for(let i=0;i<5;i++){ const m=mid(l); glow({x:m.x+rnd(-60,60),y:m.y+rnd(-60,60),z:m.z+40},'#ffd24a',110,300); burst(m,pic('bolt'),4,360,30); bump(9); S_('hit'); tw(l,{rot:rnd(-9,9),sx:rnd(.9,1.12)},70); await sleep(130) }
  slow=.4; flash=1; bump(30); glow(mid(l),'#fff0a0',340,700); ring(l.x,l.z,'#fff3cf',420,900,40); burst(mid(l),pic('bolt'),22,620,40); burst(mid(l),pic('star'),14,560,40); await sleep(140); slow=1;
}
/* boss ra sân: rơi từ trên xuống, kèm biển tên */
async function bossIn(u){
  const b=bossOf(u); u.y=-620; $q('.ttl').innerHTML=''; Object.assign(cam,{yaw:14,d:-60,pitch:home.pitch-3}); camTo({x:u.x*.5,z:u.z*.5,yaw:7,d:150},700); await sleep(320); await tw(u,{y:0},250,'in');
  bump(26); S_('crit'); hitstop(70); ring(u.x,u.z,TH.in?TH.trim:'#fff3cf',330,800,34); dust(u,18); tw(u,{sx:1.32,sy:.68},70).then(()=>tw(u,{sx:1,sy:1},320,'back')); tw(U.A,{y:-40},110).then(()=>tw(U.A,{y:0},130,'in')); face(U.A,'sad');
  const t=$q('.ttl'); t.innerHTML=ICO.crown+'<b></b>'; t.lastChild.textContent=b.name; t.classList.add('on'); await sleep(1100); t.classList.remove('on'); face(U.A,'ok'); camTo({},420); await sleep(260);
}
