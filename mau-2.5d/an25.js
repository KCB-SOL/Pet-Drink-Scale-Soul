/* ==========================================================
   KỸ NĂNG ẨN VÀ LINH HỒN HỖ TRỢ.
   8 kỹ năng ẩn chỉ rơi từ hộp kỳ ngộ bạc và vàng. Mỗi con gắn tối đa một, gỡ sang con khác được,
   mỗi trận tự bấm một lần, không tốn thể lực, không ăn vào thanh nộ.
   Sức mạnh chạy qua act() của bản gốc, chỉ thêm hai điều bản gốc chưa có: độc tăng dần và xuyên khiên.
   ========================================================== */
const AO='stroke="#5a2c18" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round"', AN={};
[['an_loc','Lốc lá trà','Gió','Cuốn địch 3 nhịp liền, không né được.','#4f9a3a','#a9e36c','#e6ffc4',`<g fill="#a9e36c" ${AO}><ellipse cx="12" cy="5.500" rx="9" ry="3"/><ellipse cx="13" cy="11" rx="6.500" ry="2.500"/><ellipse cx="11.500" cy="16" rx="4.200" ry="2"/><ellipse cx="12.500" cy="20.300" rx="2" ry="1.400"/></g>`,.5,{fx:{hits:3,acc:1}}],
 ['an_lua','Lửa rang','Lửa','Gây sát thương rồi đốt cháy 5% máu mỗi lượt, 3 lượt.','#c8431c','#ff7a2a','#ffe06a',`<path d="M12 1.500c1 4 6.500 6.500 6.500 13a6.500 6.500 0 01-13 0c0-3 1.500-4.500 2.500-6.500 1 1.500 1.500 2 2 2 .5-3 .5-5.500 2-8.500z" fill="#ff7a2a" ${AO}/><path d="M12 12c2 2 3 3 3 5a3 3 0 01-6 0c0-2 2-3 3-5z" fill="#ffe06a"/>`,.8,{fx:{acc:1,burn:5,turns:3}}],
 ['an_doc','Men độc','Độc','Máu địch tụt tăng dần 4%, 6%, 8% trong 3 lượt.','#7a35b8','#a24be0','#b6ea5a',`<path d="M9 2h6M10 2v6L4.500 18a2.500 2.500 0 002 4h11a2.500 2.500 0 002-4L14 8V2" fill="#eaffd0" ${AO}/><path d="M7.500 14h9l2 4.500a1.600 1.600 0 01-1.500 2.300H7a1.600 1.600 0 01-1.500-2.300z" fill="#a24be0"/><circle cx="10" cy="17.500" r="1.300" fill="#eaffd0"/><circle cx="14" cy="16" r="1" fill="#eaffd0"/>`,.6,{fx:{acc:1,bleed:4,turns:3}}],
 ['an_da','Đá xay','Băng','Đóng băng: địch đứng im 1 lượt.','#2f86c9','#8fdcff','#ffffff',`<path d="M12 2l8 4.500v11L12 22l-8-4.500v-11z" fill="#8fdcff" ${AO}/><path d="M4 6.500l8 4.500 8-4.500M12 11v11" fill="none" ${AO}/><path d="M6.500 9.500v5" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/>`,.9,{fx:{acc:1,stun:1}}],
 ['an_set','Sét ga','Sét','Một đòn mạnh, đánh xuyên khiên và nửa sức thủ.','#3a49b8','#ffe04a','#ffffff',`<path d="M13.500 1.500L4.500 13.500h6l-2 9 10-13h-6.500z" fill="#ffe04a" ${AO}/>`,1.5,{fx:{acc:1,pierce:.5}}],
 ['an_sua','Sóng sữa','Nước','Vừa đánh vừa hồi máu bằng 70% sát thương.','#2f9fae','#ffffff','#b9e2f2',`<path d="M2 20c0-10 5-16 12-16 5 0 7 3.500 7 6 0 2-1.500 3.500-3 3.500-2 0-2.500-1.500-2.500-2.500-4 0-4.500 9 6.500 9z" fill="#fff" ${AO}/><path d="M5 18c1-5 3-9 6.500-11" fill="none" stroke="#8fd1e6" stroke-width="1.800" stroke-linecap="round"/>`,1.1,{fx:{acc:1,lifesteal:.7}}],
 ['an_gai','Gai ca cao','Đất','Nứt sàn, địch mất 40% sức thủ trong 3 lượt.','#6d3a1c','#b87544','#e0b070',`<path d="M2 21l4-10 3 5L13 2l4 12 2-3 3 10z" fill="#9a5a32" ${AO}/><path d="M13 2l1.500 12" stroke="#d9a06a" stroke-width="1.700" stroke-linecap="round"/>`,1.2,{fx:{acc:1,defDown:.6,turns:3}}],
 ['an_nang','Nắng mật ong','Sáng','Hồi 14% máu và xoá mọi hiệu ứng xấu.','#d98a10','#ffd24a','#fff6c0',`<g stroke="#ffb01e" stroke-width="2.400" stroke-linecap="round"><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.600 4.600l2 2M17.400 17.400l2 2M4.600 19.400l2-2M17.400 6.600l2-2"/></g><circle cx="12" cy="12" r="5.500" fill="#ffd24a" ${AO}/>`,0,{type:'heal',fx:{healPct:14,cleanse:1}}]
].forEach(([id,ten,he,y,nen,c,c2,ve_,pow,o])=>{
  ICO[id]=`<svg viewBox="0 0 24 24">${ve_}</svg>`; const s=SK(id,ten,pow,0,Object.assign({species:'none',stage:99,desc:y},o)); s.an=1; DB.skillById[id]=s; DB.skillFx[id]={...DB.skillFx.tackle,c};
  AN[id]={id,ten,he,y,nen,c,c2,ic:id,dien:id,s};
});
const anCo=()=>S.an=S.an||[], anId=p=>p&&AN[p.an]&&anCo().includes(p.an)?p.an:null, anMang=id=>[...khoPet(),S.pet].find(p=>p&&p.an===id);
function anGan(p,id){ [...khoPet(),S.pet].forEach(q=>{ if(q&&q.an===id) q.an=null }); p.an=id; LUU.ban=true }
/* hộp bạc hoặc vàng: còn chiêu chưa có thì chắc chắn ra một chiêu */
function anRoi(kind){ if(kind==='thuong') return null; const L=Object.keys(AN).filter(k=>!anCo().includes(k)); if(!L.length) return null; const id=pick(L); S.an.push(id); LUU.ban=true; return id }
/* bản chơi thử tặng sẵn một hộp bạc, một hộp vàng để thử ngay */
function anTang(){ if(S.an25) return; S.an25=1; anCo(); encState().boxes.unshift('vang','hiem') }

/* ---------- luật trong trận ---------- */
{ const act0=act; act=(at,df,L,turn)=>{
    const h=at.anQueued&&AN[at.an]; if(!h) return act0(at,df,L,turn);
    at.anQueued=false; at.anXong=true; const p=at.pet, eq=p.equipped, ts=at.teamSkills, un=at.ultNow, ty=at.tay; let kh=[];
    L({t:'sys',a:at.side,sk:h.id,m:`${at.name} tung kỹ năng ẩn: ${h.ten}`,kind:'an'});
    if(h.id==='an_set'){ kh=df.buffs.filter(b=>b.shield||b.block||b.evade); df.buffs=df.buffs.filter(b=>!kh.includes(b)) }
    p.equipped=[h.id]; at.teamSkills=[]; at.ultNow=false; at.tay=h.id;
    try{ act0(at,df,L,turn) } finally{ p.equipped=eq; at.teamSkills=ts; at.ultNow=un; at.tay=ty; df.buffs.push(...kh) }
    if(h.id==='an_doc'){ const b=df.buffs[df.buffs.length-1]; if(b&&b.dot&&b.label==='chảy máu'){ b.label='men độc'; b.tang=2; b.moi=1 } }
  };
  const tick0=window.tick; window.tick=(f,L)=>{ f.buffs.forEach(b=>{ if(b.tang){ if(b.moi) b.moi=0; else b.dot+=b.tang } }); return tick0(f,L) }; }

/* ---------- nút bấm trong trận ---------- */
const thoi=(id,cls='',at='')=>`<span class="thoi30 ${cls}" style="--h:${AN[id]?AN[id].nen:'#5a3ab0'}" ${at}>${AN[id]?ICO[id]:ICO.plus||''}</span>`;
const anNut=p=>{ const id=anId(p), h=AN[id]; return h?`<button class="an30" data-t="${h.ten}" data-d="${h.y} Mỗi trận một lần." aria-label="Kỹ năng ẩn ${h.ten}">${thoi(id)}</button>`:'' };
function anBam(b){ const f=B.live&&B.live.f1; if(!f||f.anXong||f.anQueued||!f.an) return; f.anQueued=true; b.classList.add('cho30'); S_('levelup') }
const anVe=()=>{ const b=$q('.an30'), f=B.live&&B.live.f1; if(b&&f){ b.classList.toggle('het30',!!f.anXong); b.classList.toggle('cho30',!!f.anQueued) } };
async function anMo(u,id){
  const h=AN[id], c=h.c, a=mid(u), dir=u.side==='A'?1:-1, img=pic(id); ultK=h; combo={}; anVe(); if(skip) return;
  hud.classList.add('cine'); badge(u,null,img); S_('levelup'); dimTo(.5,250); camTo({x:u.x*.8,z:u.z*.7,yaw:-dir*8,d:port?190:230},300); face(u,'happy');
  T_n(N_(22),i=>{ const o=rnd(0,TAU),r0=rnd(130,230); add({...(i%3?{k:'glow',c}:{img}),orb:u,s:rnd(16,30),life:560,t:-i*12,path:(p,t)=>{ const r=r0*(1-E.in(t)); p.x=u.x+Math.cos(o+t*6)*r; p.z=u.z+Math.sin(o+t*6)*r; p.y=a.y-(1-t)*50*Math.sin(o*3) }}) });
  tw(u,{sx:1.16,sy:.82},360,'io'); ring(u.x,u.z,c,190,560,18); await sleep(420); title(`<span style="color:${light(c)?c:'#fff'}">${h.ten}</span>`);
  add({k:'thoi30',c:h.nen,img,x:u.x,y:a.y-52,z:u.z-30,s:150,life:640}); glow(mid(u),c,170,460); flash=.35; bump(7); S_('crit'); tw(u,{sx:.9,sy:1.15,y:-36},150); await sleep(480);
  title(); tw(u,{sx:1,sy:1,y:0},150,'in'); camTo({x:0,d:-30,yaw:dir*3},300); await sleep(180);
}
PK.thoi30=(c,p,u,q)=>{ const s=p.s*q.k*E.back(clamp01(u*3)); c.save(); c.rotate(Math.PI/4); c.fillStyle=p.c; c.strokeStyle='#ffd24a'; c.lineWidth=s*.07; c.beginPath(); c.rect(-s*.42,-s*.42,s*.84,s*.84); c.fill(); c.stroke(); c.restore(); c.drawImage(p.img,-s*.34,-s*.34,s*.68,s*.68) };

/* ---------- 8 cách diễn ---------- */
PK.loc30=(c,p,u,q)=>{ const k=q.k*E.out(clamp01(u*5)), n=10, t=T/1000; for(let i=0;i<n;i++){ const w=(22+i*13)*k, y=-i*27*k, x=Math.sin(t*7+i*.8)*12*k, g=c.createLinearGradient(0,y-10*k,0,y+12*k); g.addColorStop(0,'#e6ffc4'); g.addColorStop(1,'#6fb83c'); c.globalAlpha=.62*Math.min(1,(1-u)*5); c.fillStyle=g; c.beginPath(); c.ellipse(x,y,w,(8+i*2.2)*k,0,0,TAU); c.fill(); c.globalAlpha=.9*Math.min(1,(1-u)*5); c.strokeStyle='#fff'; c.lineWidth=3.5*k; c.lineCap='round'; const o=t*14+i*1.3; c.beginPath(); c.ellipse(x,y,w,(8+i*2.2)*k,0,o,o+1.9); c.stroke() } };
PK.lua30=(c,p,u,q)=>{ const k=q.k*Math.min(1,u*6)*Math.min(1,(1-u)*4); for(const [m,col,w0] of [[1,'#ff5a1e',26],[.78,'#ff9a2a',20],[.5,'#ffe27a',13]]) for(let i=0;i<7;i++){ const x=(i-3)*25*k, h=(90+Math.sin(i*1.7)*34+Math.sin(T/70+i*2)*18)*m*k, w=w0*k, s=Math.sin(T/90+i)*9*k; c.globalAlpha=.86; c.fillStyle=col; c.beginPath(); c.moveTo(x-w,8*k); c.bezierCurveTo(x-w*1.3,-h*.4,x-w*.2,-h*.5,x+s,-h); c.bezierCurveTo(x+w*.4,-h*.55,x+w*1.3,-h*.4,x+w,8*k); c.fill() } };
PK.bang30=(c,p,u,q)=>{ const k=q.k*E.back(clamp01(u*5))*p.s/200; c.scale(k,k); c.globalAlpha=.66*Math.min(1,(1-u)*7); c.fillStyle='#a9e6ff'; c.strokeStyle='#fff'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); [[-88,12],[-102,-150],[-46,-216],[46,-224],[102,-156],[90,12]].forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-102,-150); c.lineTo(-28,-138); c.lineTo(102,-156); c.moveTo(-28,-138); c.lineTo(-18,12); c.moveTo(-46,-216); c.lineTo(-28,-138); c.lineTo(46,-224); c.stroke(); c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(-82,-118); c.lineTo(-76,-40); c.stroke() };
PK.set30=(c,p,u,q)=>{ const k=q.k, H=560*k; let x=p.r*k,y=-H; const P=[[x,y]]; T_n(7,i=>{ y+=H/7; x=i===6?0:(p.d_[i]||0)*k+p.r*k*(1-(i+1)/7); P.push([x,y]) }); c.lineJoin='miter'; for(const [w,col,a] of [[p.s*2.4,'#6a78ff',.5],[p.s,'#ffe04a',1],[p.s*.45,'#fff',1]]){ c.globalAlpha=a*(1-u); c.lineWidth=w*k; c.strokeStyle=col; c.beginPath(); P.forEach(([a_,b],i)=>i?c.lineTo(a_,b):c.moveTo(a_,b)); c.stroke() } };
PK.song30=(c,p,u,q)=>{ const k=q.k*p.s/200*Math.min(1,u*5+.25)*Math.min(1,(1-u)*5); c.scale(k*p.dir,k); c.globalAlpha=.96; c.fillStyle='#fff'; c.strokeStyle='#8a6a50'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.moveTo(-170,14); c.bezierCurveTo(-150,-120,-80,-226,40,-218); c.bezierCurveTo(130,-210,166,-136,132,-90); c.bezierCurveTo(116,-120,80,-126,58,-100); c.bezierCurveTo(32,-68,60,6,190,14); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#b9e2f2'; c.lineWidth=10; c.lineCap='round'; for(const m of [1,.72,.45]){ c.beginPath(); c.moveTo(-170+(1-m)*170,4); c.bezierCurveTo(-120+(1-m)*130,-110*m,-60+(1-m)*70,-180*m,30,-186*m); c.stroke() } };
PK.gai30=(c,p,u,q)=>{ const k=q.k*p.s/200*E.back(clamp01(u*5))*Math.min(1,(1-u)*6); if(k<=.01) return; c.rotate(p.rot); c.scale(k,k); c.strokeStyle='#3a1a0c'; c.lineWidth=5; c.lineJoin='round'; c.fillStyle='#7a3f20'; c.beginPath(); c.moveTo(-36,8); c.lineTo(-16,-124); c.lineTo(0,-200); c.lineTo(19,-110); c.lineTo(36,8); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#b87544'; c.beginPath(); c.moveTo(0,-196); c.lineTo(-6,-100); c.lineTo(-10,6); c.lineTo(-33,6); c.lineTo(-15,-122); c.fill() };
Object.assign(DANH,{
  async an_loc(v){ const {u,d,m,n}=v; if(n===1){ add({k:'loc30',x:u.x+v.dir*60,y:-TRAY+4,z:d.z+16,life:3000,path:(p,t)=>{ const q=E.io(clamp01(t*7)); p.x=lerp(u.x+v.dir*60,d.x,q); p.z=lerp(u.z,d.z,q)+16 }}); S_('nav'); T_n(N_(30),i=>{ const o=rnd(0,TAU),h=rnd(0,1); G_(pic('leaf'),rnd(18,34),2500,(p,t)=>{ const r=(40+h*110)*Math.min(1,(1-t)*5), a=o+t*30; p.x=d.x+Math.cos(a)*r; p.z=d.z+Math.sin(a)*r*.7; p.y=-TRAY-14-h*250-Math.sin(t*20+o)*14 },{orb:d,vr:8,t:-300-i*14}) }); await sleep(430) }
    tw(d,{y:-34-n*16,rot:v.dir*(n%2?14:-14)},120); await sleep(130); await v.dau(); if(n===3) tw(d,{y:0,rot:0},200,'in') },
  async an_lua(v){ const {u,d,m,dir}=v, a=mid(u); T_n(9,i=>G_(pic('bean'),34,460,(p,t)=>{ p.x=lerp(a.x+dir*30,m.x+(i-4)*22,t); p.z=lerp(a.z,m.z,t)+20; p.y=lerp(a.y,-TRAY-14,t)-Math.sin(t*3.14)*130 },{vr:14,t:-i*38})); S_('nav'); await sleep(520); vung(d.x,d.z,'#ff7a2a',130,1700); add({k:'lua30',x:d.x,y:-TRAY+6,z:d.z+34,life:1500}); add({k:'lua30',x:d.x,y:-TRAY,z:d.z-40,life:1400,back:1}); S_('crack'); bump(12); T_n(N_(22),i=>add({k:'glow',c:i%2?'#ff9a2a':'#ffe27a',x:m.x+rnd(-90,90),y:-TRAY-rnd(0,60),z:m.z+rnd(-20,40),vy:-rnd(120,300),s:rnd(12,24),life:900,t:-i*40})); await sleep(220); await v.dau(); await sleep(260) },
  async an_doc(v){ const {u,d,m,img}=v, a=mid(u); G_(img,96,560,(p,t)=>{ p.x=lerp(a.x,m.x,t); p.z=lerp(a.z,m.z,t)+16; p.y=lerp(a.y,m.y,t)-Math.sin(t*3.14)*210 },{vr:11*v.dir}); S_('nav'); await sleep(550); manh_(m,['#eaffd0','#cfe8b0'],10,360); S_('crack'); vung(d.x,d.z,'#8a3bc9',140,2000); T_n(N_(26),i=>{ const x0=d.x+rnd(-100,100),w=rnd(0,6); add({k:'bot',c:i%3?'#a24be0':'#b6ea5a',s:rnd(10,26),z:d.z+rnd(-30,50),life:rnd(800,1300),t:-i*34,path:(p,t)=>{ p.x=x0+Math.sin(w+t*9)*12; p.y=-TRAY-8-t*rnd(178,182) }}) }); khoi(m.x,-TRAY-30,m.z+10,'#b07ae0',12,110,54); await sleep(300); await v.dau(); await sleep(260) },
  async an_da(v){ const {d,m}=v; T_n(9,i=>G_(ultK.kh||(ultK.kh=pic('khoida')),rnd(38,60),420,(p,t)=>{ p.x=m.x+(i-4)*24; p.z=m.z+(i%3-1)*30; p.y=lerp(-620,-TRAY-20,E.in(t)) },{vr:5,t:-i*42})); await sleep(430); S_('crack'); bump(10); add({k:'bang30',x:d.x,y:-TRAY+8,z:d.z+22,s:Math.max(190,d.h*1.12),life:1250}); vung(d.x,d.z,'#c9f0ff',140,1700); hoi(d.x,d.z,12,'#e8f8ff',90); await sleep(620); await v.dau(); manh_(m,['#e8f8ff','#8fdcff','#fff'],16,460); await sleep(140) },
  async an_set(v){ const {d,m}=v; dimTo(.82,120); T_n(N_(20),i=>{ const x0=d.x+rnd(-90,90); add({k:'bot',c:'#dff4ff',s:rnd(6,13),z:d.z+rnd(-30,40),life:700,t:-i*20,path:(p,t)=>{ p.x=x0; p.y=-TRAY-t*230 }}) }); await sleep(460); for(const i of [0,1,2]){ add({k:'set30',x:d.x+[-70,64,0][i],y:-TRAY+6,z:d.z+20,r:[-50,60,20][i],s:[9,9,17][i],d_:times6(()=>rnd(-46,46)),life:i===2?520:260}); flash=i===2?.9:.4; S_(i===2?'crit':'hit'); bump(i===2?22:8); await sleep(i===2?70:150) } T_n(N_(18),i=>{ const a=i/18*TAU; add({k:'streak',x:d.x,y:-TRAY-20,z:d.z,vx:Math.cos(a)*560,vy:Math.sin(a)*200-90,c:i%2?'#ffe04a':'#fff',s:8,life:340}) }); await v.dau() },
  async an_sua(v){ const {u,d,m,dir}=v; S_('nav'); add({k:'song30',dir,s:190,y:-TRAY+16,life:1050,path:(p,t)=>{ const q=E.io(clamp01(t*1.35)); p.x=lerp(u.x+dir*10,d.x+dir*40,q); p.z=lerp(u.z,d.z,q)+30 }}); T_n(N_(20),i=>add({k:'bot',c:'#fff',s:rnd(7,16),x:lerp(u.x,d.x,i/20),y:-TRAY-rnd(60,190),z:lerp(u.z,d.z,i/20)+40,vx:dir*rnd(60,200),vy:-rnd(20,140),g:500,life:700,t:-i*34})); await sleep(640); vung(d.x,d.z,'#ffffff',160,1000); khoi(m.x,m.y,m.z+20,'#ffffff',16,280,40); S_('clean'); bump(14); tw(d,{x:v.s.x+dir*46},100).then(()=>tw(d,{x:v.s.x},260,'back')); await v.dau(); hut(d,u,'#ffffff'); await sleep(200) },
  async an_gai(v){ const {u,d,m,dir}=v; await tw(u,{y:-90},170); await tw(u,{y:0,sx:1.2,sy:.8},110,'in'); tw(u,{sx:1,sy:1},200); bump(12); S_('crack'); sanVo(d.x,d.z+26,true); for(let i=0;i<6;i++){ const q=(i+1)/7; add({k:'gai30',x:lerp(u.x+dir*70,d.x,q),y:-TRAY+4,z:lerp(u.z,d.z,q)+rnd(-10,24),s:54+i*14,rot:rnd(-.2,.2),life:760}); manh_({x:lerp(u.x,d.x,q),y:-TRAY-10,z:d.z},['#8a4a28','#c98a5a'],2,240); await sleep(48) } [[-92,150,-.24,-24],[88,158,.24,-24],[-40,214,-.1,-34],[40,232,.12,-34],[0,140,0,34]].forEach(([x,s,r,z])=>add({k:'gai30',x:d.x+x,y:-TRAY+6,z:d.z+z,s,rot:r,life:1150,back:z<0})); bump(18); S_('hit'); tw(d,{y:-60},110).then(()=>tw(d,{y:0},200,'in')); await v.dau(); await sleep(300) },
  async an_nang(v){ const {u,m}=v; dimTo(.1,300); G_(pic('an_nang'),170,1700,(p,t)=>{ p.x=u.x; p.z=u.z-30; p.y=lerp(m.y-120,m.y-190,E.out(clamp01(t*3))); p.rot=t*1.2 },{grow:1,back:1}); add({k:'rays',follow:u,x:u.x,y:m.y-190,z:u.z-40,c:['#ffe27a','#fff6c0'],s:330,life:1700,back:1}); vung(u.x,u.z,'#ffd24a',150,1700); S_('heal'); T_n(N_(26),i=>{ const x0=u.x+rnd(-110,110); add({k:'giot30',c:'#ffb01e',s:rnd(12,22),z:u.z+rnd(-30,50),life:950,t:-i*44,path:(p,t)=>{ p.x=x0; p.y=lerp(m.y-210,-TRAY-4,E.in(t)) }}) }); for(let i=0;i<3;i++){ ring(u.x,u.z,'#ffc93c',150+i*50,640,14); await tw(u,{y:-30,sx:.95,sy:1.06},200); await tw(u,{y:0,sx:1,sy:1},180,'in') } }
});
const times6=f=>[0,1,2,3,4,5].map(f);
PK.giot30=(c,p,u,q)=>{ const k=p.s*q.k/10; c.scale(k,k); c.fillStyle=p.c; c.strokeStyle='#8a4a10'; c.lineWidth=1.4; c.beginPath(); c.moveTo(0,-12); c.bezierCurveTo(6,-4,9,0,9,4); c.arc(0,4,9,0,Math.PI); c.bezierCurveTo(-9,0,-6,-4,0,-12); c.fill(); c.stroke(); c.fillStyle='#fff'; c.globalAlpha*=.8; c.beginPath(); c.arc(-3,3,2.2,0,TAU); c.fill() };

/* ---------- linh hồn hỗ trợ: quả cầu sáng bay quanh pet chính, chỉ ở tháp và phiêu lưu ---------- */
const HON=[], coDoi=()=>mode==='tower'||mode==='road', MAUHON={beano:'#ffb45a',milku:'#fff1c8',matcha:'#a9f07a',cacao:'#ff9a6a',citrus:'#ffe04a',glacio:'#8be0ff'};
const anhHon=p=>{ const im=new Image(); im.src=petTo(p,'happy'); return im };
PK.hon30=(c,p,u,q)=>{ const s=p.s*q.k*(1+(p.phong||0)), a=p.a; if(s<2) return; c.globalAlpha=.75*a; c.drawImage(halo(p.c),-s*1.25,-s*1.25,s*2.5,s*2.5); c.globalAlpha=.34*a; c.fillStyle=p.c; c.beginPath(); c.arc(0,0,s*.62,0,TAU); c.fill(); c.globalAlpha=a; if(p.img.complete&&p.img.naturalWidth) c.drawImage(p.img,-s*.66,-s*.7,s*1.32,s*1.32); c.lineWidth=2.2*q.k; c.strokeStyle='#fff'; c.globalAlpha=.85*a; c.beginPath(); c.arc(0,0,s*.62,0,TAU); c.stroke(); c.lineWidth=4*q.k; c.lineCap='round'; c.beginPath(); c.arc(0,0,s*.5,3.5,4.4); c.stroke() };
doiRa=()=>{ HON.splice(0).forEach(p=>p.life=0) };
doiVao=()=>{
  doiRa(); if(!coDoi()||skip) return; const L=teamPets();
  L.forEach((q,i)=>{ const c=MAUHON[q.species]||`hsl(${q.dna.hue},85%,72%)`, o=i/L.length*TAU; let duoi=0;
    const p={k:'hon30',img:anhHon(q),c,ten:q.name,t:0,life:1e9,x:U.A.x,y:-200,z:0,vx:0,vy:0,vz:0,g:0,s:port?44:58,rot:0,vr:0,a:1,orb:U.A,phong:0};
    p.path=()=>{ const u=U.A, w=T/1150+o, R=u.w*.62+(port?34:62); let x=u.x+Math.cos(w)*R, z=u.z+Math.sin(w)*R*.75, y=-TRAY-u.h*.62+u.y*.5+Math.sin(T/420+o*2)*16;
      if(p.ung){ const t=(T-p.ung)/900, k=Math.sin(Math.PI*clamp01(t)); x=lerp(x,u.x+(port?20:46),k); y=lerp(y,-TRAY-u.h-74,k); z=lerp(z,u.z+40,k); p.phong=k*.7; if(t>=1){ p.ung=0; p.phong=0; p.xong=1; p.a=.45 } }
      const n=Math.min(1,.16); p.x+=(x-p.x)*n; p.y+=(y-p.y)*n; p.z+=(z-p.z)*n;
      if(LV<1&&T-duoi>70){ duoi=T; add({k:'glow',c,x:p.x,y:p.y+4,z:p.z-2,s:p.s*.5,life:420,a:.5*p.a,orb:U.A}) } };
    parts.push(p); HON.push(p) });
};
tiepUng=ev=>{ const p=HON.find(q=>!q.xong&&!q.ung&&(ev.m||'').startsWith(q.ten)); if(!p) return; p.ung=T; S_('levelup'); num(U.A,p.ten,'#ffe27a',30); glow({x:p.x,y:p.y,z:p.z},p.c,130,500); ring(U.A.x,U.A.z,p.c,190,560,14) };

/* ---------- trang gắn kỹ năng ẩn, nằm trong trang Kỹ năng ---------- */
const anO=p=>{ const id=anId(p); return `<button class="oan30 ${NG.sel&&NG.sel.startsWith('an_')?'on':''}" data-so="an" data-v="${id||'an_loc'}" aria-label="Kỹ năng ẩn">${id?thoi(id):thoi('','trong30')}</button>` };
function anTrang(p){
  const h=AN[NG.sel], co=anCo().includes(h.id), ai=co&&anMang(h.id), day=anId(p);
  const tr=`<h3 class="tan30">Kỹ năng ẩn <b>${anCo().length}/8</b></h3><div class="luoi30">${Object.values(AN).map(q=>{ const c=anCo().includes(q.id), m=c&&anMang(q.id); return `<button data-so="an" data-v="${q.id}" class="${q.id===h.id?'on':''}" aria-label="${c?q.ten:'Chưa có'}">${thoi(q.id,c?'':'mo30x')}${m?`<img src="${svgPetNho(m)}" alt="">`:''}<b>${c?q.ten:'?'}</b></button>` }).join('')}</div>`;
  const ct=co?`<div class="huy30">${thoi(h.id)}</div><h3>${h.ten}</h3><p>${h.he}: ${h.y} Tự bấm, mỗi trận một lần.</p><div class="cuoi27">${ai===p?`<button class="nhan26 dem" data-so="ango" data-v="${h.id}">Gỡ ra</button>`:`<button class="nhan26" data-so="angan" data-v="${h.id}">${ai?`Chuyển từ ${esc25(ai.name)}`:day?`Thay cho ${AN[day].ten}`:`Gắn cho ${esc25(p.name)}`}</button>`}</div>`
    :`<div class="huy30">${thoi(h.id,'mo30x')}</div><h3>Chưa có</h3><p>Rơi từ hộp bạc và hộp vàng trong Kỳ ngộ.</p><div class="hop30">${boxArt('hiem',1)}${boxArt('vang',1)}</div>`;
  return [tr,ct];
}
function anTrangBam(k,v){ if(k==='an') NG.sel=v; else if(k==='angan') anGan(S.pet,v); else if(k==='ango') S.pet.an=null; else return false; S_(k==='angan'?'levelup':'tap'); LUU.ban=true; return true }
/* màn mở được kỹ năng ẩn, hiện sau khi hộp bật nắp */
function anHien(id){
  const h=AN[id], p=S.pet, d=document.createElement('div'); d.className='mohop26 ra30'; d.innerHTML=`<div><svg class="tia30" viewBox="-100 -100 200 200">${times(12,i=>`<path d="M-7 -30L0 -98 7 -30z" fill="${h.c}" opacity=".55" transform="rotate(${i*30})"/>`)}</svg>${thoi(id,'to30')}<h3>${h.ten}</h3><p>${h.he}: ${h.y}</p><nav><button class="nhan26" data-k="gan">${anId(p)?`Thay cho ${AN[anId(p)].ten}`:`Gắn cho ${esc25(p.name)}`}</button><button class="nhan26 dem" data-k="sau">Để sau</button></nav></div>`;
  $q('.so25').append(d); S_('levelup'); d.onclick=ev=>{ ev.stopPropagation(); const b=ev.target.closest('[data-k]'); if(!b) return; if(b.dataset.k==='gan') anGan(p,id); S_('tap'); d.remove(); soVe() };
}
