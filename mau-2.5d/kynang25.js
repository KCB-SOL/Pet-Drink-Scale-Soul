/* ==========================================================
   8 KỸ NĂNG ẨN, BẢN HÀNH ĐỘNG: chiêu nào cũng nắm lấy đối thủ, đưa đi, thả xuống rồi choáng váng.
   Chỉ là cách diễn, sức mạnh giữ nguyên trong an25.js. d.treo: đang bị nhấc thì bỏ động tác trúng đòn thường.
   ========================================================== */
{ const c0=dinhDon; dinhDon=async(d,...a)=>{ if(!d.treo) return c0(d,...a); const sx=d.sx,sy=d.sy; hitstop(90); await tw(d,{sx:sx*.8,sy:sy*1.2},60); tw(d,{sx,sy},180,'back') } }
/* sao bay quanh đầu, lảo đảo */
function choang(d,ms=1300){
  if(skip) return; face(d,'sick'); T_n(5,i=>{ const o=i/5*TAU; add({img:pic('star'),s:32,life:ms,path:(p,t)=>{ const r=d.w*.36+14; p.x=d.x+Math.cos(o+t*9)*r; p.z=d.z+Math.sin(o+t*9)*r*.7+6; p.y=-TRAY+d.y-d.h-14+Math.sin(o*2+t*12)*6; p.s=32*Math.min(1,(1-t)*5) }}) });
  (async()=>{ for(const g of [9,-8,6,-4,0]) await tw(d,{rot:g},150,'io') })();
}
/* rơi cắm xuống sàn: bẹp, sàn nứt, bụi, nảy một cái */
async function dapSan(v,o={}){
  const {d,s}=v; await tw(d,{y:0,x:o.x==null?s.x:o.x,z:s.z,rot:o.rot||0},o.ms||150,'in'); d.sx=1.5; d.sy=.46; if(o.rot) d.rot=0; bump(o.b||26); hitstop(70); S_('crack'); sanVo(d.x,d.z,true); ring(d.x,d.z,o.c||'#fff3cf',290,560,24); dust(d,14); manh_({x:d.x,y:-TRAY-12,z:d.z},o.manh||['#c98a5a','#8a4a28','#ecc27c'],12,480); d.treo=0;
}
async function dayLai(v){ const {d,s}=v; choang(d); await tw(d,{sx:.9,sy:1.14,y:-34},130); await tw(d,{sx:1.12,sy:.88,y:0},110,'in'); tw(d,{sx:1,sy:1,x:s.x,z:s.z},220,'back'); await sleep(420) }
/* thả hình và giữ lại đúng vật đã thả để kéo đi tiếp (add tạo bản sao) */
const datV=o=>{ const n=parts.length; add(o); return parts.length>n?parts[parts.length-1]:o };
/* máy quay lùi ra, ngẩng lên: đủ chỗ cho cú tung */
const camXa=(x=0,k=1)=>camTo({x:x*.3,y:-62-96*k,d:-190*k,pitch:7},340);
const hetMau=(v,ev)=>{ const l=B.live; return !l||(v.d.side==='B'?l.f2:l.f1).hp<=0 };
const bong43=(d,f,ms)=>add({k:'pool',x:d.x,y:-TRAY,z:d.z,c:'#2a1018',r:60,life:ms,back:1,path:(p,t)=>{ p.x=d.x; p.z=d.z; p.r=f(t) }});

/* chảo rang: lòng chảo, tay cầm */
PK.chao43=(c,p,u,q)=>{ const k=q.k*p.s/200*E.back(clamp01(u*6))*Math.min(1,(1-u)*7); if(k<=.01) return; c.rotate(p.rot||0); c.scale(k,k); c.lineJoin='round'; c.lineCap='round'; c.strokeStyle='#2a1a1c'; c.lineWidth=26; c.beginPath(); c.moveTo(120*-p.dir,-6); c.lineTo(250*-p.dir,-44); c.stroke(); c.strokeStyle='#8a4a28'; c.lineWidth=14; c.beginPath(); c.moveTo(170*-p.dir,-21); c.lineTo(248*-p.dir,-43); c.stroke(); c.fillStyle='#3a3238'; c.strokeStyle='#1e1216'; c.lineWidth=7; c.beginPath(); c.moveTo(-140,-22); c.quadraticCurveTo(-104,58,0,60); c.quadraticCurveTo(104,58,140,-22); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#5a4c50'; c.beginPath(); c.ellipse(0,-22,140,30,0,0,TAU); c.fill(); c.stroke(); c.fillStyle='#ff8a3c'; c.globalAlpha*=.55; c.beginPath(); c.ellipse(0,-18,104,19,0,0,TAU); c.fill() };
/* bong bóng men: vỏ trong, bóng sáng */
PK.bongbong43=(c,p,u,q)=>{ const k=q.k*p.s*E.back(clamp01(u*6)), w=1+Math.sin(T/110)*.05, m=p.mau||'#a24be0'; c.save(); c.scale(w,2-w); c.globalAlpha=.42; c.fillStyle=m; c.beginPath(); c.arc(0,0,k,0,TAU); c.fill(); c.globalAlpha=.95; c.lineWidth=k*.05; c.strokeStyle='#e9c4ff'; c.stroke(); c.lineWidth=k*.09; c.strokeStyle='#fff'; c.lineCap='round'; c.beginPath(); c.arc(0,0,k*.78,3.5,4.5); c.stroke(); c.globalAlpha=.8; c.fillStyle='#b6ea5a'; for(let i=0;i<5;i++){ const o=i*1.3+T/500; c.beginPath(); c.arc(Math.cos(o)*k*.5,Math.sin(o*1.4)*k*.6,k*.07,0,TAU); c.fill() } c.restore() };
/* cối xay đá: thành cối trong suốt và lưỡi dao */
PK.coi43=(c,p,u,q)=>{ const k=q.k*p.s/200*E.back(clamp01(u*6))*Math.min(1,(1-u)*7); if(k<=.01) return; c.scale(k,k); c.lineJoin='round'; if(p.dao){ const x=Math.cos(T/28)*92; c.fillStyle='#dfe8ee'; c.strokeStyle='#4a5a66'; c.lineWidth=4; for(const g of [1,-1]){ c.beginPath(); c.moveTo(0,-14); c.lineTo(x*g,-32); c.lineTo(x*g*.8,-8); c.closePath(); c.fill(); c.stroke() } return } c.globalAlpha=.26; c.fillStyle='#dff6ff'; c.beginPath(); c.moveTo(-150,-330); c.lineTo(150,-330); c.lineTo(112,-10); c.lineTo(-112,-10); c.closePath(); c.fill(); c.globalAlpha=.95; c.strokeStyle='#fff'; c.lineWidth=8; c.stroke(); c.lineWidth=10; c.beginPath(); c.moveTo(-118,-290); c.lineTo(-96,-90); c.stroke(); c.lineWidth=5; for(const y of [-100,-170,-240]){ c.beginPath(); c.moveTo(70,y); c.lineTo(112,y); c.stroke() } c.globalAlpha=1; c.fillStyle='#2f5f8a'; c.strokeStyle='#16324a'; c.lineWidth=6; c.beginPath(); c.moveTo(-124,-10); c.lineTo(124,-10); c.lineTo(140,40); c.lineTo(-140,40); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffd24a'; c.beginPath(); c.arc(0,15,12,0,TAU); c.fill() };
/* lon nước có ga */
PK.lon43=(c,p,u,q)=>{ const k=q.k*p.s/200*E.back(clamp01(u*6))*Math.min(1,(1-u)*7); if(k<=.01) return; c.rotate((p.lac||0)*Math.sin(T/22)); c.scale(k,k); c.lineJoin='round'; c.strokeStyle='#1e1e4a'; c.lineWidth=7; c.fillStyle='#3a49b8'; c.beginPath(); c.moveTo(-70,-170); c.lineTo(70,-170); c.lineTo(76,-150); c.lineTo(76,-16); c.lineTo(64,6); c.lineTo(-64,6); c.lineTo(-76,-16); c.lineTo(-76,-150); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#dfe8ee'; c.beginPath(); c.ellipse(0,-170,70,17,0,0,TAU); c.fill(); c.stroke(); c.fillStyle='#ffe04a'; c.lineWidth=5; c.beginPath(); c.moveTo(12,-140); c.lineTo(-38,-72); c.lineTo(-4,-72); c.lineTo(-18,-20); c.lineTo(40,-94); c.lineTo(6,-94); c.closePath(); c.fill(); c.stroke() };
CHUAN.an_loc=['leaf','star']; for(const k of ['lua','doc','da','set','sua','gai','nang']) CHUAN['an_'+k]=[...(CHUAN['an_'+k]||[]),'star'];

Object.assign(DANH,{
  /* 1. cuốn lên, quay tít, càng lên càng cao, rồi cắm đầu xuống */
  async an_loc(v){
    const {u,d,m,n,s,dir}=v;
    if(n===1){ v.d.treo=1; d.loc=1; add({k:'loc30',x:u.x,y:-TRAY+4,z:d.z+16,life:5200,path:(p,t)=>{ if(!d.loc&&p.life>p.t+240) p.life=p.t+240; const q=E.io(clamp01(p.t/420)); p.x=lerp(u.x+dir*50,d.gx==null?s.x:d.gx,q); p.z=lerp(u.z,s.z,q)+16 }}); S_('nav');
      T_n(N_(30),i=>{ const o=rnd(0,TAU),h=rnd(0,1); G_(pic('leaf'),rnd(20,36),3200,(p,t)=>{ if(!d.loc&&p.life>p.t+260) p.life=p.t+260; const r=(46+h*120)*Math.min(1,(1-t)*5), a=o+t*36; p.x=s.x+Math.cos(a)*r; p.z=s.z+Math.sin(a)*r*.7; p.y=-TRAY-14-h*330 },{orb:d,vr:8,t:-260-i*12}) }); await sleep(380); camXa(s.x) }
    if(n>1) camXa(s.x); const cao=[0,-120,-200,-280][Math.min(3,n)]; S_('nav'); tw(d,{x:s.x+(n%2?46:-46),y:cao},300,'io'); await tw(d,{rot:(d.rot||0)+dir*(n===1?380:300)},300,'lin'); await v.dau();
    if(n<3&&!hetMau(v)) return;
    /* ném lên khỏi khung, chỉ còn cái bóng to dần */
    d.loc=0; tw(d,{x:s.x},220,'io'); tw(d,{rot:d.rot+dir*540},420,'lin'); await tw(d,{y:-760},340,'out'); bong43(d,t=>20+t*120,520); await sleep(300); d.rot=180; await dapSan(v,{rot:180,ms:150,b:30,c:'#e6ffc4',manh:['#8fd06a','#c98a5a','#4f9a3a']}); T_n(N_(14),i=>add({img:pic('leaf'),x:d.x+rnd(-90,90),y:-TRAY-rnd(40,200),z:d.z+rnd(-20,50),vx:rnd(-90,90),vy:-rnd(10,90),g:160,vr:rnd(-6,6),s:rnd(18,30),life:1300})); await dayLai(v);
  },
  /* 2. hất vào chảo, đảo hai lần như rang cà phê, úp chảo */
  async an_lua(v){
    const {u,d,s,dir}=v, cs=Math.max(230,d.w*1.5); d.treo=1; camXa(s.x); const C=datV({k:'chao43',x:s.x-dir*420,y:-TRAY-10,z:s.z+24,s:cs,dir,rot:0,life:3300}); S_('nav'); await tw(C,{x:s.x},300,'in'); bump(10); S_('tap'); tw(d,{y:-54,rot:dir*20},130);
    const lua=ms=>{ add({k:'lua30',x:s.x,y:-TRAY+14,z:s.z+40,life:ms}); add({k:'lua30',x:s.x,y:-TRAY+4,z:s.z-30,life:ms,back:1}) }; lua(2100); vung(s.x,s.z,'#ff7a2a',140,2100);
    for(let i=0;i<2;i++){ S_('nav'); tw(C,{rot:dir*.26,y:-TRAY-34},130); T_n(N_(9),()=>G_(pic('bean'),30,760,((x0,x1,h)=>(p,t)=>{ p.x=lerp(x0,x1,t); p.z=s.z+30; p.y=-TRAY-50-Math.sin(t*3.14)*h })(s.x+rnd(-90,90),s.x+rnd(-90,90),rnd(120,300)),{vr:rnd(-12,12)})); tw(d,{rot:d.rot+dir*360},620,'lin'); await tw(d,{y:-250-i*70},300,'out'); tw(C,{rot:0,y:-TRAY-10},200); await tw(d,{y:-50,sx:1.16,sy:.84},300,'in'); bump(13); S_('crack'); tw(d,{sx:1,sy:1},120); T_n(N_(14),i=>add({k:'glow',c:i%2?'#ff9a2a':'#ffe27a',x:s.x+rnd(-80,80),y:-TRAY-50,z:s.z+30,vx:rnd(-160,160),vy:-rnd(140,380),g:500,s:rnd(12,24),life:700})) }
    tw(C,{rot:-dir*.5,y:-TRAY-60},160); tw(d,{rot:0},300,'lin'); await tw(d,{y:-330},280,'out'); C.life=Math.min(C.life,C.t+180); await dapSan(v,{b:28,c:'#ffb45a',manh:['#ff9a2a','#5a2c18','#ffe27a']}); add({k:'lua30',x:d.x,y:-TRAY+6,z:d.z+34,life:900}); await v.dau(); khoi(d.x,-TRAY-d.h,d.z+10,'#5a4a4a',10,60,46); await dayLai(v);
  },
  /* 3. nhốt trong bong bóng men, lơ lửng, xóc, nổ rồi rơi xuống vũng độc */
  async an_doc(v){
    const {u,d,m,img,s,dir}=v, a=mid(u), R=Math.max(d.w,d.h)*.68; G_(img,96,460,(p,t)=>{ p.x=lerp(a.x,m.x,t); p.z=lerp(a.z,m.z,t)+16; p.y=lerp(a.y,m.y,t)-Math.sin(t*3.14)*190 },{vr:11*dir}); S_('nav'); await sleep(450); manh_(m,['#eaffd0','#cfe8b0'],8,320); S_('crack'); d.treo=1;
    camXa(s.x); const O=datV({k:'bongbong43',x:d.x,y:m.y,z:d.z+30,s:R,life:9999,path:p=>{ p.x=d.x; p.z=d.z+30; p.y=-TRAY+d.y-d.h*.5 }}); vung(s.x,s.z,'#8a3bc9',150,3000); tw(d,{sx:.8,sy:.8},260); tw(d,{rot:dir*26},900,'io'); await tw(d,{y:-215},760,'io');
    for(let i=0;i<6;i++){ S_('tap'); tw(d,{rot:(i%2?1:-1)*34},86); await tw(d,{x:s.x+(i%2?1:-1)*(34+i*7)},86,'io'); T_n(N_(3),()=>add({k:'bot',c:i%2?'#a24be0':'#b6ea5a',s:rnd(9,20),x:d.x+rnd(-R,R),y:-TRAY+d.y-rnd(0,d.h),z:d.z+40,vy:-rnd(30,90),life:700})) }
    await tw(O,{s:R*1.35},160); O.life=0; flash=.35; S_('crit'); bump(14); T_n(N_(26),i=>{ const o=i/26*TAU; add({k:'bot',c:i%3?'#a24be0':'#e9c4ff',s:rnd(10,24),x:d.x,y:-TRAY+d.y-d.h*.5,z:d.z+30,vx:Math.cos(o)*rnd(200,460),vy:Math.sin(o)*rnd(200,460),g:300,life:640}) });
    await dapSan(v,{ms:210,rot:-150*dir,c:'#c98cff',manh:['#a24be0','#b6ea5a','#6a2a9a']}); T_n(N_(16),i=>add({k:'bot',c:i%2?'#a24be0':'#b6ea5a',s:rnd(9,20),x:d.x+rnd(-80,80),y:-TRAY-6,z:d.z+rnd(0,40),vx:rnd(-160,160),vy:-rnd(200,480),g:900,life:800})); await v.dau(); hoi(d.x,d.z,10,'#b07ae0',70); await dayLai(v);
  },
  /* 4. đông thành khối, bỏ vào cối, xay, hất ra ngoài */
  async an_da(v){
    const {d,m,s,dir}=v, C=Math.max(200,d.h*1.05); T_n(7,i=>G_(ultK.kh||(ultK.kh=pic('khoida')),rnd(38,60),360,(p,t)=>{ p.x=m.x+(i-3)*28; p.z=m.z+(i%3-1)*30; p.y=lerp(-620,-TRAY-20,E.in(t)) },{vr:5,t:-i*36})); await sleep(380); S_('crack'); bump(10); d.treo=1; face(d,'sick');
    camXa(s.x); const K=datV({k:'bang30',x:d.x,y:-TRAY+8,z:d.z+22,s:Math.max(180,d.h*1.05),life:2500,path:p=>{ p.x=d.x; p.y=-TRAY+8+d.y }}); await sleep(260); await tw(d,{y:-300},260,'out'); S_('nav'); add({k:'coi43',x:s.x,y:-TRAY+6,z:s.z-46,s:C,dao:1,life:2100,back:1}); add({k:'coi43',x:s.x,y:-TRAY+6,z:s.z+58,s:C,life:2100}); await sleep(200); await tw(d,{y:-46},190,'in'); bump(12); S_('hit');
    let i=0; for(;i<11;i++){ S_('tap'); bump(5); tw(d,{y:-46-(i%3)*34,sx:i%2?.62:1.1},66); await tw(d,{x:s.x+(i%2?18:-18),rot:(i%2?10:-10)},66,'lin'); T_n(N_(4),()=>add({k:'manh',x:s.x+rnd(-60,60),y:-TRAY-rnd(60,170),z:s.z+30,vx:rnd(-190,190),vy:-rnd(150,420),g:900,s:rnd(10,20),rot:rnd(0,6),vr:rnd(-10,10),c:['#e8f8ff','#8fdcff','#fff'][i%3],life:620})) }
    K.life=0; flash=.4; S_('crack'); manh_({...mid(d),y:-TRAY-120},['#e8f8ff','#8fdcff','#fff'],18,560); tw(d,{rot:dir*500,sx:1},460,'lin'); await tw(d,{y:-400,x:s.x+dir*30},300,'out'); await dapSan(v,{b:28,c:'#c9f0ff',manh:['#e8f8ff','#8fdcff','#fff']}); vung(d.x,d.z,'#c9f0ff',150,1700); await v.dau(); await dayLai(v);
  },
  /* 5. lon ga lắc dưới chân phun địch lên trời, sét đánh giữa không trung */
  async an_set(v){
    const {d,s,dir}=v; dimTo(.7,200); camXa(s.x); d.treo=1; const L=datV({k:'lon43',x:s.x,y:-TRAY+8,z:s.z+4,s:Math.max(150,d.w*.9),lac:.02,life:1500,back:1}); tw(d,{y:-L.s*.86,rot:dir*8},220,'back'); S_('nav'); await sleep(200); for(let i=0;i<5;i++){ L.lac=.05+i*.035; S_('tap'); bump(3+i); await sleep(90) }
    S_('crack'); bump(18); add({k:'pillar',x:s.x,y:-TRAY-L.s*.8,z:s.z+10,c:['#bfe6ff','#ffffff','#8fd0ff'],s:120,life:760}); T_n(N_(26),i=>add({k:'bot',c:'#dff4ff',s:rnd(7,16),x:s.x+rnd(-20,20),y:-TRAY-L.s*.86,z:s.z+20,vx:rnd(-240,240),vy:-rnd(420,900),g:900,life:900,t:-i*16})); tw(d,{rot:dir*730},620,'lin'); await tw(d,{y:-330},420,'out'); 
    dimTo(.86,80); for(const i of [0,1,2]){ flash=i===2?.9:.45; add({k:'set30',x:d.x,y:-TRAY+d.y-d.h*.4,z:d.z+20,r:[-60,70,10][i],s:[9,9,18][i],d_:times6(()=>rnd(-46,46)),life:i===2?460:220}); S_(i===2?'crit':'hit'); bump(i===2?20:8); tw(d,{sx:i%2?1.2:.8,x:s.x+(i%2?14:-14)},50); await sleep(i===2?60:130) }
    await v.dau(); tw(d,{sx:1,x:s.x},60); d.rot=160; await dapSan(v,{rot:160,ms:170,b:30,c:'#ffe04a',manh:['#ffe04a','#fff','#6a78ff']}); add({k:'set30',x:d.x,y:-TRAY+4,z:d.z+20,r:0,s:14,d_:times6(()=>rnd(-30,30)),life:240}); khoi(d.x,-TRAY-d.h*.6,d.z+10,'#4a4a5a',9,60,40); await dayLai(v);
  },
  /* 6. sóng cuốn địch lướt ra mép sân, lật nhào, kéo ngược về */
  async an_sua(v){
    const {u,d,s,dir}=v, xa=s.x+dir*190, S=datV({k:'song30',dir,s:230,x:u.x,y:-TRAY+18,z:u.z-26,life:3200,back:1}); camXa(s.x,.7); S_('nav'); tw(S,{z:s.z-30},420,'in'); const bot=(x,n)=>T_n(N_(n),()=>add({k:'bot',c:'#fff',s:rnd(8,18),x:x+rnd(-70,70),y:-TRAY-rnd(10,170),z:s.z+50,vx:rnd(-160,160),vy:-rnd(60,300),g:600,life:700})); await tw(S,{x:s.x-dir*46},420,'in'); S_('clean'); bump(16); d.treo=1; bot(s.x,14);
    tw(d,{y:-150,rot:dir*40},240,'out'); tw(S,{x:xa-dir*46},420,'lin'); await tw(d,{x:xa},420,'lin'); bot(xa,10); S.dir=-dir; tw(d,{rot:dir*400},460,'lin'); tw(d,{y:-220},230).then(()=>tw(d,{y:-120},230,'in')); S_('nav'); tw(S,{x:s.x-dir*30,s:270},460,'lin'); await tw(d,{x:s.x-dir*76},460,'lin'); bot(s.x,14); S.life=S.t+260; await tw(d,{y:-210,x:s.x},160,'out');
    await dapSan(v,{rot:200*dir,c:'#ffffff',manh:['#fff','#dff4ff','#b9e2f2']}); vung(d.x,d.z,'#ffffff',170,1200); bot(d.x,20); await v.dau(); hut(d,u,'#ffffff'); hearts(u); await dayLai(v);
  },
  /* 7. dậm chân, gai tung địch ba nhịp, rồi nhảy lên đạp xuống */
  async an_gai(v){
    const {u,d,s,su,dir}=v; camXa(s.x); await tw(u,{y:-110},170); await tw(u,{y:0,sx:1.25,sy:.75},110,'in'); tw(u,{sx:1,sy:1},200); bump(14); S_('crack'); ring(u.x,u.z,'#e0b070',240,420,20); for(let i=0;i<5;i++){ const q=(i+1)/6; add({k:'gai30',x:lerp(u.x+dir*60,s.x,q),y:-TRAY+4,z:lerp(u.z,s.z,q),s:50+i*16,rot:dir*.3,life:620}); await sleep(44) }
    d.treo=1; for(let i=0;i<3;i++){ const g=i%2?-1:1, x=s.x+[34,-44,0][i]; add({k:'gai30',x:d.x,y:-TRAY+6,z:s.z+10,s:170+i*46,rot:g*.2,life:640}); add({k:'gai30',x:d.x-g*50,y:-TRAY+6,z:s.z-20,s:110+i*30,rot:-g*.24,life:640,back:1}); manh_({x:d.x,y:-TRAY-10,z:s.z},['#8a4a28','#c98a5a'],7,420); S_('hit'); bump(12+i*3); hitstop(50); tw(d,{x,rot:g*dir*200},300,'lin'); await tw(d,{y:-190-i*70},220,'out'); if(i<2) await tw(d,{y:-70},150,'in') }
    /* pet bật lên cao hơn rồi đạp cả hai xuống */
    S_('nav'); tw(d,{rot:0},120); tw(u,{x:s.x,z:s.z+6,rot:dir*360},260,'io'); await tw(u,{y:-560},270,'out'); face(u,'happy'); u.rot=0; tw(u,{y:-d.h*.9},170,'in'); await dapSan(v,{ms:180,b:34,c:'#e0b070',manh:['#8a4a28','#c98a5a','#5a2c18']}); [[-104,160,-.3],[104,160,.3],[-54,120,-.14],[58,124,.14]].forEach(([x,q,r],i)=>add({k:'gai30',x:d.x+x,y:-TRAY+6,z:d.z-20+i%2*40,s:q,rot:r,life:900,back:i>1})); tw(u,{y:-d.h*.6},60).then(async()=>{ tw(u,{x:su.x,z:su.z,rot:-dir*360},380,'io'); await tw(u,{y:-260},190,'out'); await tw(u,{y:0},190,'in'); u.rot=0; dust(u,6) }); await v.dau(); await dayLai(v);
  },
  /* 8. nhảy lên ôm mặt trời mật, thả xuống: mình hồi máu, địch loá mắt lùi lại dính mật */
  async an_nang(v){
    const {u}=v, f=other(u), dir=u.side==='A'?1:-1, su=v.su||spot(u.side), sf=spot(f.side), y0=-TRAY-u.h*.5; dimTo(.35,240); camXa(0,.8); S_('nav'); const N=datV({img:pic('an_nang'),x:u.x,y:y0-330,z:u.z-14,s:20,life:2600,back:1}); tw(N,{s:210},420,'back'); add({k:'rays',x:u.x,y:y0-330,z:u.z-40,c:['#ffe27a','#fff6c0'],s:420,life:2000,back:1}); await tw(u,{sx:1.2,sy:.74},200); tw(u,{sx:.9,sy:1.12,rot:dir*360},300,'lin'); await tw(u,{y:-270},300,'out'); u.rot=0; S_('levelup'); await sleep(200);
    T_n(N_(20),i=>{ const x0=u.x+rnd(-130,130); add({k:'giot30',c:'#ffb01e',s:rnd(12,22),z:u.z+rnd(-20,50),life:rnd(620,900),t:-i*44,path:(p,t)=>{ p.x=x0; p.y=lerp(y0-250,-TRAY-4,E.in(t)) }}) }); tw(N,{y:y0,s:300},220,'in'); await tw(u,{y:0,sx:1.3,sy:.7},220,'in'); N.life=N.t+200; dimTo(.05,80); flash=.7; bump(20); S_('heal'); vung(u.x,u.z,'#ffd24a',190,1500); for(let i=0;i<3;i++) ring(u.x,u.z,'#ffc93c',240+i*150,520+i*90,22); tw(u,{sx:1,sy:1},260,'back'); hearts(u);
    if(f.pet&&!f.down){ face(f,'sick'); T_n(N_(10),i=>add({k:'giot30',c:'#ffb01e',s:rnd(14,24),life:460,t:-i*34,path:(p,t)=>{ p.x=lerp(u.x,sf.x+dir*40,t); p.z=lerp(u.z,sf.z,t)+20; p.y=y0-Math.sin(t*3.14)*(90+i*9) }})); await sleep(160); S_('hit'); vung(sf.x+dir*56,sf.z,'#ffb01e',110,1500); tw(f,{x:sf.x+dir*64,rot:dir*20},200,'out').then(()=>choang(f,1000)); T_n(N_(10),()=>add({k:'giot30',c:'#ffc93c',s:rnd(9,16),x:sf.x+dir*50+rnd(-50,50),y:-TRAY-rnd(60,150),z:sf.z+30,vy:40,g:260,life:800})) }
    for(let i=0;i<2;i++){ await tw(u,{y:-34,sx:.95,sy:1.06},170); await tw(u,{y:0,sx:1,sy:1},160,'in') } await sleep(200); if(f.pet&&!f.down) await tw(f,{x:sf.x,rot:0},260,'io');
  }
});
