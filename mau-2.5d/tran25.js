/* ==========================================================
   MÀN ĐÁNH 2.5D
   Luật chơi, chỉ số, chọn chiêu: dùng nguyên của game (battleLive / battleStep).
   File này chỉ thay phần HÌNH: đọc nhật ký trận rồi diễn trên sân khấu có chiều sâu.
   Pet vẫn do renderPet() vẽ, chỉ phủ thêm khối sáng tối.
   Toạ độ thế giới: x phải, y xuống (mặt đất = 0), z về phía người xem.
   ========================================================== */
const B25=(()=>{
const P=1000, TRAY=14, BOX=250, TAU=Math.PI*2;
const rnd=(a,b)=>a+Math.random()*(b-a), lerp=(a,b,t)=>a+(b-a)*t, clamp01=v=>Math.max(0,Math.min(1,v));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let twc,dimBase=0,mode='',me='beano';
const DIM={get v(){return dim},set v(x){dim=x}};
let root,stage,hud,fx,fxc,bk,bkc,world1,world2,cams,layers,dimEl,flashEl;
let W=0,H=0,SC=1,OX=0,OY=0,port=false,dpr=1,T=0,last=0,speed=1,slow=1,stop=0,skip=false,fighting=false,mute=false;
const cam={x:0,y:-62,z:0,yaw:0,pitch:11,d:0}, home={x:0,y:-62,z:0,yaw:0,pitch:11,d:0};
let SM=false;
let ambEl,sunEl,duskEl,nightEl,nearEl;
let shake=0, dim=0, flash=0, U={}, parts=[], tweens=[], sleeps=[];

/* ---------- đồng hồ riêng: tua nhanh, quay chậm, khựng đòn đều đi qua đây ---------- */
const E={out:t=>1-Math.pow(1-t,3),in:t=>t*t*t,io:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,back:t=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2),lin:t=>t};
/* nút x2 chỉ tăng tốc trận đấu và đường đi; chăm bé, ấp trứng, tiến hoá, lai tạo luôn chạy nhịp thường để còn kịp xem */
const nhip=()=>HM.on||EG.on||EV25.on||TD.on||LT.on?1:speed;
const sleep=ms=>skip?Promise.resolve():new Promise(r=>sleeps.push({at:T+ms,r}));
function tw(o,to,ms,ease='out'){
  tweens=tweens.filter(t=>{ if(t.o!==o) return true; for(const k in to) delete t.to[k]; if(Object.keys(t.to).length) return true; t.r(); return false });
  if(skip||ms<=0){ Object.assign(o,to); return Promise.resolve() }
  const from={}; for(const k in to) from[k]=o[k];
  return new Promise(r=>tweens.push({o,from,to:{...to},t0:T,ms,e:E[ease],r}));
}
const camTo=(to,ms,e='io')=>tw(cam,{...home,...(calm?{}:to)},ms,e);

/* ---------- chiếu điểm 3D ra màn hình, khớp với phép biến đổi CSS của .world ---------- */
function proj(x,y,z){
  if(HM.on){ const v=vong(x,z); x=v.x; z=v.z }
  const a=(cam.yaw+cam.sw)*Math.PI/180,b=-cam.pitch*Math.PI/180;
  x-=cam.x;y-=cam.y;z-=cam.z;
  const x1=x*Math.cos(a)+z*Math.sin(a), z1=-x*Math.sin(a)+z*Math.cos(a);
  const y2=y*Math.cos(b)-z1*Math.sin(b), z2=y*Math.sin(b)+z1*Math.cos(b)+cam.d;
  const k=P/Math.max(60,P-z2); return {x:OX+cam.sx+x1*k,y:OY+cam.sy+y2*k,k};
}

/* ---------- hình vẽ kỹ năng: lấy đúng bộ hình của game, đổi thành ảnh cho canvas ---------- */
const IMG={};
const glyphSVG=id=>(FXG[id]||FXG.tackle)((DB.skillFx[id]||DB.skillFx.tackle).c);
/* viền ngược sắc: hình sáng viền nâu, hình tối viền kem, để luôn nổi trên cảnh */
const light=c=>{ const n=parseInt(c.slice(1),16); return ((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)>165 };
function sprite(key,svg,size=96,line){
  if(IMG[key]) return IMG[key];
  const c=document.createElement('canvas'); c.width=c.height=size; IMG[key]=c;
  const im=new Image(); im.onload=()=>{ const g=c.getContext('2d'),q=size*.04; if(line){ g.shadowColor=line; for(let a=0;a<TAU;a+=TAU/10){ g.shadowOffsetX=Math.cos(a)*q; g.shadowOffsetY=Math.sin(a)*q; g.drawImage(im,q*1.4,q*1.4,size-q*2.8,size-q*2.8) } g.shadowColor='transparent' } g.drawImage(im,q*1.4,q*1.4,size-q*2.8,size-q*2.8) };
  im.src='data:image/svg+xml,'+encodeURIComponent(svg.replace(/ xmlns="[^"]*"/,'').replace(/(<svg[^>]*?) width="\d+" height="\d+"/,'$1').replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" `));
  return c;
}
const tone=id=>light((DB.skillFx[id]||DB.skillFx.tackle).c);
const glyph=id=>/^(ult|an)_/.test(id)?pic(ultK?ultK.ic:'star'):id==='tackle'?pic('star'):sprite('g:'+id,glyphSVG(FXG[id]?id:'tackle'),96,tone(id)?'#5a2c18':'#fff3d6');
const ICO={
  star:'<svg viewBox="0 0 16 16"><path d="M8 .8l2.1 4.6 5 .6-3.7 3.4 1 5L8 11.9l-4.4 2.5 1-5L.9 6l5-.6z" fill="#ffd24a" stroke="#b5701a" stroke-width=".8"/></svg>',
  heart:'<svg viewBox="0 0 16 16"><path d="M8 14S1.6 10 1.6 5.9A3.4 3.4 0 018 4.2a3.4 3.4 0 016.4 1.7C14.4 10 8 14 8 14z" fill="#ff7da6" stroke="#fff" stroke-width=".9"/></svg>',
  plus:'<svg viewBox="0 0 16 16"><path d="M6 2h4v4h4v4h-4v4H6v-4H2V6h4z" fill="#7be08a" stroke="#fff" stroke-width="1.1"/></svg>',
  bean:'<svg viewBox="0 0 16 16"><ellipse cx="8" cy="8" rx="5.2" ry="7" fill="#6b3a1c" stroke="#3a1d0e" stroke-width=".9"/><path d="M8 1.4q-2.6 6.6 0 13.2" stroke="#2b140a" stroke-width="1.5" fill="none"/><ellipse cx="5.5" cy="5" rx="1.2" ry="2.2" fill="#b5764a" opacity=".8"/></svg>',
  leaf:'<svg viewBox="0 0 16 16"><path d="M14.5 1.500Q4 1.5 1.8 9.500q4 5.5 9 4Q15 10 14.5 1.500z" fill="#5fb54e" stroke="#2f6b32" stroke-width=".9"/><path d="M14 2L4.5 11.5" stroke="#2f6b32"/></svg>',
  ice:'<svg viewBox="0 0 16 16"><path d="M8 0l3.6 6L10 16H6L4.4 6z" fill="#a8e4ff" stroke="#fff" stroke-width=".8"/><path d="M8 0L6.6 7 8 16z" fill="#fff" opacity=".6"/></svg>',
  peel:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.8" fill="#ff9d2e" stroke="#fff3d0" stroke-width="1.3"/><path d="M8 2.500v11M2.5 8h11M4 4l8 8M12 4l-8 8" stroke="#ffe0a0" stroke-width=".9"/></svg>',
  choc:'<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="10" rx="1.5" fill="#6a3a22" stroke="#3a1d10"/><path d="M8 3v10M2 8h12" stroke="#3a1d10"/><path d="M3.3 4.300h3.4" stroke="#a8694a"/></svg>',
  up:'<svg viewBox="0 0 16 16"><path d="M8 2l5 6h-3v6H6V8H3z" fill="#3f9a5c"/></svg>',
  down:'<svg viewBox="0 0 16 16"><path d="M8 14l5-6h-3V2H6v6H3z" fill="#d93d2f"/></svg>',
  swords:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l12 12M20 4L8 16M13.5 18.500l5-5M10.5 18.500l-5-5M17 17l3 3M7 17l-3 3"/></svg>',
  again:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12a7.5 7.5 0 11-2.3-5.400M19.5 3v4.500H15"/></svg>',
  s1:'<svg viewBox="0 0 24 24"><path d="M7 4l12 8-12 8z" fill="currentColor"/></svg>',
  s2:'<svg viewBox="0 0 24 24"><path d="M3 5l9 7-9 7zM12 5l9 7-9 7z" fill="currentColor"/></svg>',
  skip:'<svg viewBox="0 0 24 24"><path d="M4 4l11 8-11 8zM16 4h4v16h-4z" fill="currentColor"/></svg>',
  snd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" stroke-linejoin="round"/><path class="w" d="M16 9q2.5 3 0 6M19 6q5 6 0 12"/></svg>'
};
const pic=k=>sprite('i:'+k,ICO[k],128);
const BUF={shield:['g','guard'],reflect:['g','frostarmor'],evade:['g','peeldodge'],block:['g','foamwall'],hot:['i','plus'],first:['g','quickstep'],lowhp:['g','bitterrage'],dot:['g','roast'],stun:['i','star']};
const bufIcon=t=>{ const b=BUF[t]; return b?(b[0]==='g'?glyphSVG(b[1]):ICO[b[1]]):ICO[/Up$/.test(t)?'up':'down'] };

/*@GHEP*/
/* ---------- pet: giữ nét vẽ gốc, thêm khối ---------- */
function petSVG(p,mood,tag,o){
  if(!o&&p===S.pet) o=mac(); p=dangMau(p);
  if(o&&o.industrial&&p.dna.light<44) p={...p,dna:{...p.dna,light:p.dna.light+10,sat:Math.min(95,p.dna.sat+14)}};
  let s=duoiDoi(p,renderPet(p,{scale:1,static:1,mood,tag,...o}));
  s=s.replace(/<ellipse cx="100" cy="186"[^>]*\/>/,''); if(o&&o.industrial) s=s.replace(/(<rect x="(?:-20|7)" y="-6")/g,'$1 stroke="#fff1cf" stroke-width="2"').replace(/#c8973f/g,'#ffc93c').replace(/<rect [^>]*opacity="\.4"[^>]*\/>/,'');
  const D=dangOf(p); if(D){ const n=++mUid; s=s.replace(/(id="|url\(#)z(\d+)/g,`$1z$2_${n}`) } if(D&&D.mauMat) s=s.replace(/#2a2320/g,D.mauMat);
  const d=(s.match(/<clipPath id="[^"]*"><path d="([^"]+)"/)||[])[1], cb=(s.match(/<clipPath id="([^"]+)"/)||[])[1];
  return trimShade(s).replace('<g class="fg"',material(p,d,cb)+'<g class="fg"');
}
function makeUnit(side){
  const el=document.createElement('div'); el.className='unit'; el.innerHTML='<div class="body"><canvas class="dy25"></canvas><canvas></canvas><canvas class="mat25"></canvas><canvas></canvas><canvas class="phu25"></canvas></div>'; world2.append(el);
  const sh=document.createElement('div'); sh.style.cssText='width:120px;height:120px;border-radius:50%;background:radial-gradient(closest-side,rgba(50,12,24,.66),rgba(50,12,24,.42) 55%,transparent)'; sh.classList.add('flat');
  const co=document.createElement('div'); co.style.cssText='width:120px;height:120px;border-radius:50%;background:radial-gradient(closest-side,rgba(30,6,16,.95),rgba(30,6,16,.7) 45%,rgba(30,6,16,.28) 72%,transparent)'; co.classList.add('flat');
  const [back,base,fg,top,tint]=el.firstChild.children; return {side,el,sh,co,back,base,fg,top,tint,gen:0,flip:0,body:el.firstChild,x:0,y:0,z:0,sx:1,sy:1,rot:0,op:1,mood:'ok',faces:{},blink:rnd(1,3)*1000,k:1,k0:1,ph:rnd(0,6),down:false,glow:0};
}
function setPet(side,p,k=1,o=null){
  const u=U[side]; u.pet=p; u.down=false; u.faces={}; u.mood=''; u.k=u.k0=k; u.opt=o; u.el.style.display=''; u.body.style.filter=''; u.flip=0; uncharge(u);
  const dom=t=>{ const e=document.createElement('div'); e.innerHTML=t; return e.firstElementChild }, only=(e,keep)=>{ const g=e.querySelector('.fg').parentNode; [...g.children].forEach(c=>keep(c)||c.remove()); return e };
  let past=false; const order=c=>{ if(c.classList.contains('fg')) past=true; return past&&!c.classList.contains('fg') };
  for(const m of ['happy','sad','sick','sleepy','ok']) u.faces[m]=only(dom(petSVG(p,m,side,o)),c=>c.classList.contains('fg'));
  const whole=petSVG(p,'ok',side,o); u.art={base:dom(whole),back:only(dom(whole),c=>c.classList.contains('day25')),top:only(dom(whole),order)};
  { let on=true; [...u.art.base.querySelector('.fg').parentNode.children].forEach(c=>{ if(c.classList.contains('fg')) on=false; if(!on||c.classList.contains('day25')) c.remove() }) }
  const bb=boxOf(u.art.base.querySelector('.vol').getAttribute('d')); if(o&&k>1.1) k=u.k=u.k0=k*132/(Math.max(bb.width*.92,bb.height)*petScale(p)*BOX/200); const m=petScale(p)*k; u.fx=o?bb.x+bb.width/2:null;
  u.foot=(116+(bb.y+bb.height)*m/k)*BOX/200; u.w=bb.width*m*BOX/200; u.h=bb.height*m*BOX/200;
  u.px=petScale(p)*BOX/100; u.fs=o?Math.min(1,bb.width/54):1; bake(u); face(u,'ok'); Object.assign(u,spot(side),{y:0,sx:1,sy:1,rot:0,op:1});
}
/* pet là các tấm ảnh vẽ sẵn chồng lên nhau (đồ sau lưng, thân, mặt, đồ đeo, lớp phủ sáng tối):
   khi cử động chỉ dời tấm ảnh, không phải tô lại nét vẽ ở mỗi khung hình */
const boxOf=d=>{ const e=document.createElement('div'); e.style.cssText='position:absolute;visibility:hidden;width:0;height:0;overflow:hidden'; e.innerHTML=`<svg viewBox="0 0 200 200" width="200" height="200"><path d="${d}"/></svg>`; root.append(e); const b=e.querySelector('path').getBBox(); e.remove(); return b };
const PXS=()=>SM?640:1000;
const shot=e=>new Promise(r=>{ e.setAttribute('xmlns','http://www.w3.org/2000/svg'); e.setAttribute('width',PXS()); e.setAttribute('height',PXS()); const i=new Image(); i.onload=()=>r(i); i.onerror=()=>r(null); i.src='data:image/svg+xml,'+encodeURIComponent(new XMLSerializer().serializeToString(e)) });
const MX_=.18,MY_=.36,MW_=.64,MH_=.5; /* vùng có mắt miệng trên khung hình pet */
const paste=(c,i)=>{ const n=i?PXS():1; if(c.width!==n) c.width=c.height=n; const g=c.getContext('2d'); g.clearRect(0,0,n,n); if(i) g.drawImage(i,0,0,n,n) };
async function bake(u){
  const my=++u.gen, a=u.art, empty=e=>!e.querySelector('.fg,path:not(defs path),circle,ellipse:not(defs *),rect'), F=Object.keys(u.faces);
  const im=await Promise.all([empty(a.back)?null:a.back,a.base,empty(a.top)?null:a.top,...F.map(m=>u.faces[m])].map(e=>e?shot(e):null)); if(my!==u.gen) return;
  paste(u.back,im[0]); paste(u.base,im[1]); paste(u.top,im[2]); u.pics={}; F.forEach((m,i)=>{ const n=PXS(), c=u.pics[m]=document.createElement('canvas'); c.width=n*MW_; c.height=n*MH_; if(im[i+3]) c.getContext('2d').drawImage(im[i+3],-n*MX_,-n*MY_,n,n) }); u.shown=''; u.tn='';
}
const face=(u,m)=>{ u.mood=m==='ok'&&u.side==='A'&&HM.on&&S.pet.ailments.length?'sick':m };
const showFace=(u,m)=>{ if(u.pics&&u.shown!==m){ u.shown=m; const f=u.pics[m]; if(u.fg.width!==f.width||u.fg.height!==f.height){ u.fg.width=f.width; u.fg.height=f.height } const g=u.fg.getContext('2d'); g.clearRect(0,0,f.width,f.height); g.drawImage(f,0,0) } };
/* lớp phủ một màu theo đúng bóng dáng: trúng đòn thì sáng, đêm thì sẫm, gần đèn thì ấm */
const tintTo=(u,c,a)=>{ if(a>.01&&u.tn!==c&&u.pics){ u.tn=c; paste(u.tint,u.base); const g=u.tint.getContext('2d'); if(u.back.width>1) g.drawImage(u.back,0,0); g.globalCompositeOperation='source-in'; g.fillStyle=c; g.fillRect(0,0,PXS(),PXS()); g.globalCompositeOperation='source-over' } u.tint.style.opacity=a };
const spot=side=>port?(side==='A'?{x:-104,z:118}:{x:104,z:-104}):(side==='A'?{x:-188,z:62}:{x:188,z:-62});
const mid=u=>({x:u.x,y:-TRAY+u.y-u.h*.5,z:u.z});

/* ---------- hạt và hiệu ứng, sống trong toạ độ 3D ---------- */
const add=o=>{ if(!skip&&parts.length<420) parts.push(Object.assign({t:0,life:700,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,s:20,rot:0,vr:0,a:1},o)) };
const ring=(x,z,c,r=170,life=520,w=16)=>add({k:'ring',x,y:-TRAY,z,c,r,w,life,back:1});
const glow=(m,c,s=150,life=260)=>add({k:'glow',...m,c,s,life});
function burst(m,img,n,v=260,s=26,o={}){ for(let i=0;i<n;i++){ const a=rnd(0,TAU),b=rnd(-.2,1.2),q=v*rnd(.45,1); add({img,...m,z:m.z+8,vx:Math.cos(a)*q*Math.cos(b),vz:Math.sin(a)*q*.7*Math.cos(b),vy:-Math.abs(Math.sin(b))*q*1.2-60,g:620,s:s*rnd(.65,1.2),rot:rnd(0,6),vr:rnd(-9,9),life:rnd(480,900),floor:1,...o}) } }
function sparks(m,c,n=9){ for(let i=0;i<n;i++){ const a=rnd(0,TAU); add({k:'streak',...m,z:m.z+12,vx:Math.cos(a)*rnd(300,620),vy:Math.sin(a)*rnd(260,520),c,s:rnd(4,8),life:rnd(150,260)}) } }
const dust=(u,n=6)=>{ for(let i=0;i<n;i++) add({k:'puff',x:u.x+rnd(-30,30),y:-TRAY,z:u.z+rnd(-4,20),vx:rnd(-110,110),vy:rnd(-50,-10),c:'#f3d2a2',s:rnd(16,30),life:rnd(320,560)}) };
const num=(u,txt,c,s)=>add({k:'num',x:u.x+rnd(-10,10),y:-TRAY-u.h-26,z:u.z+20,vy:-70,txt,c,s,life:900});
const badge=(u,id,img)=>add({k:'badge',x:u.x,y:-TRAY-u.h-58,z:u.z,img:img||glyph(id),s:58,life:760,follow:u,dk:id&&!/^ult_|^tackle$/.test(id)&&tone(id)});
const hitstop=ms=>{ if(!skip&&!calm) stop=ms };
const bump=(v)=>{ if(!calm) shake=Math.max(shake,v) };

const shellDraw=(c,s,col,a)=>{ const g=c.createRadialGradient(-s*.3,-s*.35,s*.1,0,0,s); g.addColorStop(0,'rgba(255,255,255,.5)'); g.addColorStop(.55,col+'22'); g.addColorStop(.9,col+'aa'); g.addColorStop(1,col+'00'); c.globalAlpha=a; c.fillStyle=g; c.beginPath(); c.arc(0,0,Math.max(1,s),0,TAU); c.fill() };
/* quầng sáng vẽ sẵn theo màu, khỏi tạo chuyển sắc mới cho từng hạt ở mỗi khung hình */
/* mọi kiểu màu về #rrggbb để ghép được độ trong. hsl(...)+'00' thì Safari bỏ qua phần đuôi, quầng sáng thành ô vuông đặc */
const MAU6=document.createElement('canvas').getContext('2d'), mau6=k=>{ MAU6.fillStyle='#ffffff'; MAU6.fillStyle=k; return MAU6.fillStyle };
const HALO={}, halo=k=>HALO[k]||(HALO[k]=(()=>{ const n=128,c=document.createElement('canvas'); c.width=c.height=n; const x=c.getContext('2d'), g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2), C=mau6(k); g.addColorStop(0,'#fff'); g.addColorStop(.3,C+'cc'); g.addColorStop(1,C+'00'); x.fillStyle=g; x.fillRect(0,0,n,n); return c })());
/* lớp phủ kín màn hình: trong suốt thì tắt hẳn để máy khỏi trộn màu vô ích */
const veil=(e,a)=>{ a=Math.round(a*200)/200; if(e.va===a) return; e.va=a; e.style.opacity=a; e.style.visibility=a?'':'hidden' };
function draw(dt){
  const S0=SC*dpr; let usedB=false;
  bkc.setTransform(1,0,0,1,0,0); fxc.setTransform(1,0,0,1,0,0);
  if(draw.b) bkc.clearRect(0,0,bk.width,bk.height); fxc.clearRect(0,0,fx.width,fx.height);
  usedB=lampDraw(bkc,S0);
  parts=parts.filter(p=>(p.t+=dt)<p.life);
  for(const p of parts){
    const e=dt/1000, u=p.t/p.life; if(p.t<0) continue;
    p.vy+=p.g*e; p.x+=p.vx*e; p.y+=p.vy*e; p.z+=p.vz*e; p.rot+=p.vr*e;
    if(p.path) p.path(p,u); if(p.follow){ p.x=p.follow.x; p.z=p.follow.z }
    if(p.floor&&p.y>-TRAY){ p.y=-TRAY; p.vy*=-.35; p.vx*=.6; p.vz*=.6; p.vr*=.4 }
    const c=p.back||(p.orb&&p.z<p.orb.z)?(usedB=true,bkc):fxc, q=proj(p.x,p.y,p.z), fade=clamp01((1-u)*3)*p.a, s=p.s*q.k;
    c.setTransform(S0,0,0,S0,q.x*S0,q.y*S0); c.globalAlpha=fade; c.globalCompositeOperation='source-over';
    if(p.k==='ring'){ const r=p.r*E.out(u), y=Math.sin((cam.pitch+2)*Math.PI/180); c.scale(q.k,q.k*y*1.1); c.lineWidth=p.w*(1-u)+2; c.strokeStyle=p.c; c.beginPath(); c.arc(0,0,r,0,TAU); c.stroke(); if(p.fill){ c.globalAlpha=fade*.35; c.fillStyle=p.c; c.fill() } }
    else if(p.k==='glow'){ c.globalAlpha=(1-u)*.9*p.a; c.drawImage(halo(p.c),-s,-s,s*2,s*2) }
    else if(p.k==='streak'){ const l=.06; c.lineCap='round'; c.lineWidth=s*(1-u); c.strokeStyle=p.c; c.beginPath(); c.moveTo(0,0); c.lineTo(-p.vx*l,-p.vy*l); c.stroke() }
    else if(p.k==='puff'){ c.globalAlpha=(1-u)*.8*p.a; c.fillStyle=p.c; c.beginPath(); c.arc(0,0,s*(.5+u*.8),0,TAU); c.fill() }
    else if(p.k==='num'){ const z=p.t<130?lerp(.3,1.35,p.t/130):p.t<230?lerp(1.35,1,(p.t-130)/100):1; p.vy*=.94; c.scale(z,z); c.font=`900 ${p.s}px "Be Vietnam Pro",system-ui,sans-serif`; c.textAlign='center'; c.lineJoin='round'; c.lineWidth=p.s*.26; c.strokeStyle='#4a1710'; c.strokeText(p.txt,0,0); c.fillStyle=p.c; c.fillText(p.txt,0,0) }
    else if(p.k==='badge'){ const z=(p.t<160?E.back(p.t/160):1)*(p.pulse?1+Math.sin(p.t/110)*.09:1); c.scale(z*q.k,z*q.k); c.fillStyle=p.dk?'#8a4a2a':'#fffaec'; c.strokeStyle=p.dk?'#fff1cf':'#5a2c18'; c.lineWidth=4; c.beginPath(); c.arc(0,0,p.s*.56,0,TAU); c.moveTo(-9,p.s*.5); c.lineTo(0,p.s*.78); c.lineTo(9,p.s*.5); c.fill(); c.stroke(); c.beginPath(); c.arc(0,0,p.s*.52,0,TAU); c.fill(); c.drawImage(p.img,-p.s*.36,-p.s*.36,p.s*.72,p.s*.72) }
    else if(p.k==='pool'){ const y=Math.sin((cam.pitch+2)*Math.PI/180); c.scale(q.k,q.k*y*1.1); c.globalAlpha=fade*.8; c.fillStyle=p.c; c.beginPath(); c.arc(0,0,p.r*E.out(clamp01(u*4)),0,TAU); c.fill(); c.globalAlpha=fade*.5; c.fillStyle='#fff'; c.beginPath(); c.ellipse(-p.r*.3,-p.r*.4,p.r*.3,p.r*.12,0,0,TAU); c.fill() }
    else if(PK[p.k]) PK[p.k](c,p,u,q)
    else if(p.k==='shell') shellDraw(c,s*E.back(clamp01(u*4)),p.c,fade)
    else if(p.k==='slash'){ c.rotate(p.rot); const l=p.s*q.k*E.out(clamp01(u*2.2)); for(const [w,col] of [[30,p.c],[13,'#fff']]){ c.fillStyle=col; c.globalAlpha=fade*(w>20?.75:1); c.beginPath(); c.moveTo(-l,0); c.quadraticCurveTo(0,-w*q.k*(1-u),l,0); c.quadraticCurveTo(0,w*.35*q.k*(1-u),-l,0); c.fill() } }
    else if(p.k==='beam'){ const b=proj(p.x2,p.y2,p.z2), w=p.s*q.k*Math.sin(Math.PI*clamp01(u)); c.lineCap='round'; for(const [m,col] of [[1,p.c],[.45,'#fff']]){ c.lineWidth=w*m; c.strokeStyle=col; c.beginPath(); c.moveTo(0,0); c.lineTo(b.x-q.x,b.y-q.y); c.stroke() } }
    else if(p.k==='lines'){ c.setTransform(S0,0,0,S0,OX*S0,(OY-40)*S0); c.globalAlpha=.55*Math.sin(Math.PI*u); c.fillStyle='#fff'; const R=Math.hypot(W,H); for(let i=0;i<34;i++){ const a=i/34*TAU+((i*7+Math.floor(p.t/60))%5)*.05, r=R*(.33+((i*13+Math.floor(p.t/60)*5)%9)/45); c.beginPath(); c.moveTo(Math.cos(a)*r,Math.sin(a)*r); c.lineTo(Math.cos(a-.018)*R,Math.sin(a-.018)*R); c.lineTo(Math.cos(a+.018)*R,Math.sin(a+.018)*R); c.fill() } }
    else if(p.img){ const z=p.grow?E.back(clamp01(u*3)):1; c.rotate(p.rot); if(p.wide){ const h=s*z*.67; c.drawImage(p.img,0,p.img.height*.165,p.img.width,p.img.height*.67,-s*z/2,-h/2,s*z,h) } else if(p.foot) c.drawImage(p.img,-s/2,-s*z,s,s*z); else c.drawImage(p.img,-s*z/2,-s*z/2,s*z,s*z) }
  }
  /* lớp đỡ (váng, khiên) còn hiệu lực thì thấy quanh người */
  if(B.live) for(const [k,f] of [['A',B.live.f1],['B',B.live.f2]]) if(U[k].pet&&!U[k].down&&f.buffs.some(b=>b.shield)){ const u=U[k],m=mid(u),q=proj(m.x,m.y,m.z); fxc.setTransform(S0,0,0,S0,q.x*S0,q.y*S0); shellDraw(fxc,Math.max(u.w,u.h)*.68*q.k,'#ffe9b0',.55+.1*Math.sin(T/200)) }
  for(const c of [bkc,fxc]){ c.globalAlpha=1; c.globalCompositeOperation='source-over' } draw.b=usedB||false;
}

/* ---------- vòng lặp ---------- */
function tick(ms){
  let dt=Math.min(50,ms); const raw=dt; if(stop>0){ stop-=dt; dt=0 } dt*=nhip()*slow; T+=dt;
  tweens=tweens.filter(t=>{ const u=clamp01((T-t.t0)/t.ms),e=t.e(u); for(const k in t.to) t.o[k]=lerp(t.from[k],t.to[k],e); if(u>=1){ t.r(); return false } return true });
  sleeps=sleeps.filter(s=>{ if(T>=s.at||skip){ s.r(); return false } return true });
  hdTick(raw); if(TV.on){ towerDraw(raw); return } if(AD.map){ mapDraw(raw); return } luuTick(raw); if(TD.k) TD.k(); if(HM.on) homeTick(raw); if(BA.on) banTick(raw); if(AD.on) roadTick(raw); if(EG.on) eggTick(raw); if(U.B.charge) chargeTick(U.B,dt);
  shake*=Math.pow(.0025,raw/1000); if(shake<.3) shake=0;
  cam.sx=rnd(-1,1)*shake; cam.sy=rnd(-1,1)*shake*.7; cam.sw=calm?0:Math.sin(T/2600)*1.6;
  const yaw=cam.yaw+cam.sw, wt=`translate(${cam.sx}px,${cam.sy}px) translateZ(${cam.d}px) rotateX(${-cam.pitch}deg) rotateY(${yaw}deg) translate3d(${-cam.x}px,${-cam.y}px,${-cam.z}px)${SM?' scale3d(2,2,2)':''}`;
  world1.style.transform=world2.style.transform=wt;
  sunTick(raw);
  const hz=OY-P*Math.tan(cam.pitch*Math.PI/180), zoom=1+cam.d/2600;
  /* mỗi lớp nền một tốc độ: càng gần trôi càng nhanh; lớp nối vòng nên đi hết dải nhà vẫn liền */
  const cx=dai()?(cam.x+(HM.on?HM.cuon:0))*.011:cam.x*.05, lw=LW();
  layers.forEach(l=>{ const off=-yaw*l.px-cx*l.px+cam.sx*l.px*.04; l.el.style.transform=l.vx?`translate(${((T/1000*l.vx+l.x0-cx*l.px*.5)%(W+500)+W+500)%(W+500)-300}px,${hz-l.h+l.dy}px)`:`translate(${(((W-lw)/2+off)%lw-lw)%lw}px,${hz-l.h+l.dy+(home.y-cam.y)*l.px*.022+cam.sy*.3}px) scale(${zoom})` });
  if(LV<1) nearEl.style.transform=`translate(${(W-nearW())/2+Math.max(-W*.19,Math.min(W*.19,-yaw*26-(dai()?0:cam.x*.5)))}px,${H-(port?96:148)+(cam.y-home.y)*-.5+cam.d*.12+cam.sy}px)`;
  for(const k of ['A','B']) unitDraw(U[k],raw,yaw);
  veil(dimEl,dim); flash=Math.max(0,flash-raw/220); veil(flashEl,flash*.8);
  if(SUN.n>.6&&outdoor()&&parts.length<120&&Math.random()<raw/330) add({k:'glow',c:'#d8ff7a',x:cam.x+rnd(-W,W)*.5,y:-rnd(20,190),z:rnd(-280,180),s:rnd(9,16),life:2600,a:.9,vx:rnd(-20,20),path:(p,t)=>{ p.y+=Math.sin(t*20+p.s)*.5; p.a=.35+.6*Math.abs(Math.sin(t*9+p.s)) }}); else if(TH.amb.length&&Math.random()<raw/260&&parts.length<(LV?60:200)) add({img:pic(TH.amb[Math.random()<.7?0:1]),x:cam.x+rnd(-W,W)*.6-100,y:-rnd(180,420),z:rnd(-300,200),vx:rnd(30,80),vy:rnd(24,50),s:rnd(9,16),rot:rnd(0,6),vr:rnd(-2,2),life:5200,a:.8});
  draw(dt);
}
function unitDraw(u,ms,yaw){
  if(!u.pet){ u.sh.style.opacity=u.co.style.opacity=0; return }
  const wt=weigh(u,ms), v_=HM.on?vong(u.x,u.z):u, ux=v_.x, uz=v_.z;
  const br=u.down?0:Math.sin(T/330+u.ph)*.022, dir=u.side==='A'?1:-1, fl=dai()?u.face_||1:dir;
  u.el.style.transform=`translate3d(${ux}px,${-TRAY+2+u.y}px,${uz}px) rotateY(${-yaw}deg) rotateX(${cam.pitch}deg)`;
  u.body.style.transform=`rotate(${u.rot+wt.l}deg) translateY(${-u.h/2}px) rotate(${u.flip}deg) translateY(${u.h/2}px) scale(${u.sx*(1-br)*(1+wt.q*.75-(wt.st||0)*.7)*fl},${u.sy*(1+br)*(1-wt.q+(wt.st||0))}) scale(${.5*u.k}) translate(${-BOX}px,${-u.foot*2}px)`;
  u.body.style.opacity=u.op;
  /* mặt lệch về phía đối thủ, xê dịch theo góc máy: nhìn như đầu tròn đang quay */
  u.fg.style.transform=`translateX(${((u.fx!=null?u.fx+3:7+yaw*dir*.45)*u.px).toFixed(1)}px) scale(${u.fs})`; u.back.style.transform=`translateX(${(yaw*dir*.12*u.px).toFixed(1)}px)`;
  u.blink-=ms; showFace(u,!u.opt&&u.mood==='ok'&&u.blink<0&&u.blink>-120?'happy':u.mood); if(u.blink<-120) u.blink=rnd(1600,4200);
  const gy=dai()?u.gy||0:0, up=-(u.y+gy), k=clamp01(1-up/420)*u.op, hs=u.h/130, len=(1.12-SUN.el)*(135+up*.5)*hs, ox=-SUN.az*len, w=u.w*(1.12+up/520)*Math.max(.6,u.sx)+Math.abs(ox)*.8, d_=u.w*.6*(1+up/520);
  const put=(e,x,z,a,b,l)=>e.style.transform=`translate3d(${x-a/2}px,${-TRAY-l-gy}px,${z-b/2}px) rotateX(90deg) scale(${a/120},${-b/120}) translateY(-120px) scaleY(-1) translateY(-120px)`;
  put(u.sh,ux+ox*.6,uz-d_*.12+4,w,d_,1); u.sh.style.opacity=k*(.95-.4*SUN.n);
  /* bóng tiếp xúc: đậm, sát chân, nhấc chân là tan ngay */
  const cw=u.w*1.04*u.sx*(1+wt.q*.8); put(u.co,ux,uz+9,cw,cw*.4,1.6); u.co.style.opacity=clamp01(1-up/46)*u.op;
  const l=lit(u), hot_=u.hitT>T; hot_?tintTo(u,'#fff',.5):SUN.n>.02&&l>.45?tintTo(u,'#ff9c3c',l*.2):tintTo(u,'#0b1040',clamp01((1-SUN.b)*1.7*(1-l)));
}
const loop=t=>{ requestAnimationFrame(loop); if(!B.manual&&root&&!root.classList.contains('xoay')){ if(last) perf(t-last); tick(last?t-last:16); last=t }  };

/* ---------- diễn từng sự kiện trong nhật ký trận ---------- */
const MELEE=new Set(['tackle','bite','cocoasmash','citrusslash','doubleshot','w_mia','ganache','darkbloom']);
let combo={}, ultK=null;
/* ---------- tự chọn skill: chờ người chơi bấm rồi mới sang lượt; luật trận giữ nguyên ---------- */
let tay25=false; try{ tay25=!!localStorage.getItem('b25tay') }catch(_){}
ICO.nam='<svg viewBox="0 0 32 32"><path d="M6 14q0-6 5-6 1-3 5-2 4-2 6 1 5-1 5 5v6q0 9-9 9-10 0-12-9z" fill="#ffd9a8" stroke="#4a2414" stroke-width="2.200" stroke-linejoin="round"/><path d="M11 8v6M16 6.500V13M21.500 7.500V13M7 17h10q4 0 3 3-1 2-5 2" fill="none" stroke="#4a2414" stroke-width="2.200" stroke-linecap="round"/></svg>';
ICO.xoay25='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0114-5.300M20 12a8 8 0 01-14 5.300M18 2.500v4.500h-4.500M6 21.500V17h4.500"/></svg>';
const nutTay=()=>`<button class="nt25" data-a="tay" aria-label="Đổi cách chọn skill">${tay25?ICO.nam:ICO.xoay25}<span>${tay25?'Tự chọn':'Tự động'}</span></button>`;
const dungDuoc=(f,id)=>{ const s=DB.skillById[id]; return id==='tackle'||(s.cost<=f.st&&!(s.fx&&s.fx.once&&f.usedOnce[id])) };
const tayMark=()=>document.querySelectorAll('#b25 .fight .sk25').forEach(b=>b.classList.toggle('chon25',!!B.live&&B.live.f1.tay===b.dataset.id));
function chonTay(b,c){ const id=b.dataset.id; if(!dungDuoc(c.f1,id)){ S_('nav'); b.classList.remove('lac25'); void b.offsetWidth; b.classList.add('lac25'); return } S_('tap'); c.f1.tay=c.f1.tay===id?null:id; tayMark() }
async function choTay(c){
  const f=c.f1; if(f.stun||f.hp<=0) return; if(f.tay&&!dungDuoc(f,f.tay)) f.tay=null; sucBar(); tayMark();
  for(let n=0;tay25&&!f.tay&&!f.ultQueued&&!f.anQueued&&!skip&&!c.done;n++){ root.classList.add('cho25'); if(n%24===0) ring(U.A.x,U.A.z,'#ffe27a',130,620,10); await sleep(30) }
  root.classList.remove('cho25');
}
{ const cu=chooseSkillSmart; chooseSkillSmart=(at,df,pool)=>{ const id=at.side==='A'&&at.tay; return id&&(id==='tackle'?DB.skillById.tackle:pool.find(s=>s.id===id))||cu(at,df,pool) } }
const S_=n=>{ if(!mute&&!skip) sfx(n) };
const other=u=>U[u.side==='A'?'B':'A'];
async function cast(u,id){
  if(u.side==='A') document.querySelectorAll('#b25 .sk25').forEach(b=>b.classList.toggle('on',b.dataset.id===id));
  badge(u,id); S_('tap');
}
async function windup(u,k=1,id){ const d=u.side==='A'?1:-1; await laDa(u,k,id,d) }
async function hurt(d,ev,col,big=1){
  const m=mid(d), dir=d.side==='B'?1:-1, pc=ev.dmg/(d.side==='A'?ev.max1:ev.max2), pow=clamp01(pc*5);
  d.hitT=T+(ev.crit?110:70); jolt(d,2.4+pow*4,dir*(60+pow*150)); for(let i=0;i<3+pow*5;i++) add({k:'puff',x:d.x+rnd(-20,20),y:-TRAY,z:d.z+rnd(0,20),vx:dir*rnd(60,220),vy:rnd(-30,-6),c:'#f3d2a2',s:rnd(12,24),life:380,t:-i*26});
  face(d,'sick'); S_(ev.crit?'crit':'hit'); glow(m,col,84+pow*50+(ev.crit?40:0)); ring(d.x,d.z,'#fff3cf',130+pow*120); sparks(m,ev.crit?'#ffe27a':'#fff',ev.crit?18:9);
  if(ev.crit){ burst(m,pic('star'),9,380,34); flash=.55 }
  num(d,ev.dmg,ev.crit?'#ffd93b':'#fff',(ev.crit?58:38)+pow*20);
  if(ev.adv>0) add({img:pic('up'),x:d.x+62,y:-TRAY-d.h-30,z:d.z+20,vy:-70,s:34,life:800});
  hp(ev); bump(5+pow*12+(ev.crit?9:0)); await dinhDon(d,dir,pow,ev.crit,big); setTimeout(()=>{ if(!d.down&&d.mood==='sick') face(d,'ok') },420/speed);
}
/* mỗi kiểu chuyển động của game ứng với một cách diễn trong không gian */
async function strike(u,d,id){
  const F=DB.skillFx[id]||DB.skillFx.tackle, img=glyph(id), m=mid(d), a=mid(u), dir=u.side==='A'?1:-1;
  if(F.m==='beam'){ glow(a,F.c,90,300); add({k:'beam',x:a.x+dir*40,y:a.y,z:a.z,x2:m.x,y2:m.y,z2:m.z,c:'#ffb45a',s:64,life:420}); await sleep(120); burst(m,img,6,240,30); return }
  if(F.m==='drop'){ for(let i=0;i<12;i++) add({img,x:m.x+rnd(-70,70),y:-430-i*16,z:m.z+rnd(-40,50),vy:620,g:900,s:F.sz*2.3,rot:rnd(-.3,.3),life:620,floor:1,t:-i*22}); await sleep(330); return }
  if(F.m==='quake'){ for(let i=0;i<7;i++){ const q=(i+1)/7; add({img,foot:1,grow:1,x:lerp(u.x+dir*60,m.x,q)+rnd(-14,14),y:-TRAY,z:lerp(u.z,m.z,q)+rnd(-22,22),s:46+q*56,life:620,t:-i*45}) } bump(6); await sleep(330); return }
  if(F.m==='orbit'){ for(let i=0;i<9;i++){ const o=i/9*TAU; add({img,orb:d,s:F.sz*2.1,life:640,path:(p,t)=>{ const r=120*(1-t)+10; p.x=m.x+Math.cos(o+t*7)*r; p.z=m.z+Math.sin(o+t*7)*r; p.y=m.y+Math.sin(o*2+t*5)*26 }}) } await sleep(430); return }
  if(F.m==='fly'){ for(let i=0;i<22;i++){ const o=rnd(0,TAU),h=rnd(-70,60),r0=rnd(50,100); add({img,s:F.sz*rnd(1.3,2.3),vr:9,life:720,t:-i*12,path:(p,t)=>{ const q=clamp01(t*2.2); p.x=lerp(a.x,m.x,q)+Math.cos(o+t*13)*r0*q; p.z=lerp(a.z,m.z,q)+Math.sin(o+t*13)*r0*q; p.y=lerp(a.y,m.y,q)+h*q }}) } await sleep(400); return }
  const n=F.m==='arc'?6:4;
  for(let i=0;i<n;i++) add({img,s:F.sz*2.5,vr:12*dir,life:330,t:-i*42,path:(p,t)=>{ p.x=lerp(a.x+dir*30,m.x,t); p.z=lerp(a.z,m.z,t); p.y=lerp(a.y,m.y,t)-Math.sin(Math.PI*t)*(F.m==='arc'?120:26)+(i-n/2)*7 }});
  await sleep(330);
}
async function hit(ev){
  const u=U[ev.a], d=other(u), id=ev.sk||'tackle', F=DB.skillFx[id]||DB.skillFx.tackle, dir=u.side==='A'?1:-1, s=spot(u.side), t=spot(d.side), again=combo.k===ev.a+id&&combo.n>0;
  combo={k:ev.a+id,n:(again?combo.n:0)+1};
  if(ultK){ await ultFinish(u,d,ev); return }
  if(!again){ await cast(u,id); camTo({x:s.x*.32,z:s.z*.3,yaw:-dir*5,d:90},260) }
  await windup(u,again?2:1,id);
  if(MELEE.has(id)){
    camTo({x:t.x*.45,z:t.z*.4,yaw:dir*6,d:170},230);
    const leap=id==='cocoasmash'||id==='ganache'; dust(u);
    if(leap){ tw(u,{y:-190,sx:.9,sy:1.15},170); await tw(u,{x:t.x-dir*50,z:t.z+16,rot:10*dir},190,'lin'); await tw(u,{y:0,sx:1.25,sy:.75},100,'in'); ring(d.x,d.z,F.c,260,600,26); bump(14); dust(d,12) }
    else { tw(u,{sx:1.22,sy:.86,rot:12*dir},110); vet(u,4,30); await tw(u,{x:t.x-dir*74,z:t.z+16},150,'in') }
    if(['cut','spin'].includes(F.m)) for(const r of [-.6,.5]) add({k:'slash',...mid(d),z:d.z+24,rot:r*dir,c:F.c,s:150,life:300});
    burst(mid(d),glyph(id),8,300,F.sz*1.7);
    await hurt(d,ev,F.c,1.5); tw(u,{y:-46},120); await tw(u,{x:s.x,z:s.z,rot:0,sx:1,sy:1},230,'io'); tw(u,{y:0},90,'in');
  } else {
    tw(u,{sx:1.14,sy:.9,rot:14*dir,x:s.x+30*dir,y:0},90).then(()=>tw(u,{sx:.96,sy:1.06,rot:-4*dir,x:s.x+8*dir},130)); camTo({x:t.x*.4,z:t.z*.4,yaw:dir*5,d:130},330);
    await strike(u,d,id); burst(mid(d),glyph(id),7,260,F.sz*1.5); await hurt(d,ev,F.c); tw(u,{sx:1,sy:1,rot:0,x:s.x},180);
  }
  await sleep(140); camTo({},380);
}
async function selfFx(u,id,ev){
  const F=DB.skillFx[id]||DB.skillFx.guard, img=glyph(id), foe=other(u), deb=(DB.skillById[id]||{}).type==='debuff', d=deb?foe:u;
  await cast(u,id); camTo({x:d.x*.45,z:d.z*.4,d:140,yaw:u.side==='A'?-4:4},300);
  tw(u,{sx:1.12,sy:.86},130); await sleep(140); tw(u,{sx:.94,sy:1.12,y:-30},150); if(!deb) face(u,'happy');
  for(let i=0;i<2;i++) ring(d.x,d.z,F.c,110+i*50,620+i*160,14);
  for(let i=0;i<8;i++){ const o=i/8*TAU; add({img,orb:d,s:Math.min(34,F.sz*1.5),life:1000,path:(p,t)=>{ const r=deb?90*(1-t*.5):74; p.x=d.x+Math.cos(o+t*4)*r; p.z=d.z+Math.sin(o+t*4)*r; p.y=-TRAY-(deb?d.h*(1-t):t*d.h*1.2)-(i%2)*26 }}) }
  if(ev.kind==='heal') S_('heal'); hp(ev); await sleep(260); tw(u,{y:0,sx:1,sy:1},170,'in'); await sleep(380); face(u,'ok'); camTo({},360);
}
const heal=(u,n)=>{ S_('heal'); for(let i=0;i<8;i++) add({img:pic('plus'),x:u.x+rnd(-50,50),y:-TRAY-rnd(0,40),z:u.z+rnd(-10,30),vy:-rnd(70,140),s:rnd(16,28),life:900,t:-i*45}); if(n) num({...u,x:u.x+46},'+'+n,'#a8f58a',34) };

/* ---------- tuyệt chiêu ---------- */
async function ult(u,sk){
  const h=chieu(u.pet), c=h.c, img=pic(h.ic), a=mid(u), dir=u.side==='A'?1:-1; ultK=h; if(CHUAN[h.dien]) CHUAN[h.dien].forEach(pic);
  if(skip) return;
  hud.classList.add('cine'); badge(u,null,img); S_('levelup'); dimTo(.62);
  camTo({x:u.x*.92,z:u.z,y:-78,yaw:-dir*11,pitch:home.pitch-3,d:port?290:350},420); face(u,'happy');
  T_n(N_(30),i=>{ const o=rnd(0,TAU),r0=rnd(160,300); add({...(i%3?{k:'glow',c}:{img}),orb:u,s:rnd(16,32),vr:6,life:820,t:-i*16,path:(p,t)=>{ const r=r0*(1-E.in(t)); p.x=u.x+Math.cos(o+t*5)*r; p.z=u.z+Math.sin(o+t*5)*r; p.y=a.y-(1-t)*66*Math.sin(o*3) }}) });
  tw(u,{sx:1.18,sy:.8},500,'io'); for(let i=0;i<3;i++){ ring(u.x,u.z,c,170,560,18); await sleep(200) }
  title(`<span style="color:${light(c)?c:'#fff'}">${h.ten}</span>`); add({img,grow:1,x:u.x,y:a.y-46,z:u.z-34,s:250,life:760,orb:u,a:.92});
  add({k:'lines',life:760}); glow(mid(u),c,190,520); flash=.5; bump(9); S_('crit'); tw(u,{sx:.88,sy:1.18,y:-48},180); await sleep(620);
  title(); tw(u,{sx:1,sy:1,y:0},170,'in'); camTo({x:0,d:-40,yaw:dir*3},360); await sleep(300);
}
/* mỗi chiêu một cách diễn, nằm ở bảng CHIEU trong chieu25.js */
const canh_=(u,d,n)=>({u,d,n,m:mid(d),dir:u.side==='A'?1:-1,s:spot(d.side),su:spot(u.side),img:pic(ultK.ic),c:ultK.c,c2:ultK.c2});
async function ultFinish(u,d,ev){
  const v=canh_(u,d,combo.n); v.dau=async()=>{ await hurt(d,{...ev,crit:true},ultK.c,2); bump(22) };
  if(!combo.f) camTo({x:d.x*.5,z:d.z*.4,yaw:u.side==='A'?7:-7,d:120},260); combo.f=1;
  await DANH[ultK.dien](v); u.op=1; await sleep(120);
}
async function ultSelf(u){
  const c=ultK.c; camTo({x:u.x*.5,d:140},260); glow(mid(u),c,170,600); ring(u.x,u.z,c,200,700,24);
  await DANH[ultK.dien](canh_(u,u,1)); u.op=1; Object.assign(u,{rot:0}); ring(u.x,u.z,c,260,560,18); S_('win'); face(u,'ok'); await sleep(140);
}
function ultEnd(){ title(); ultK=null; dimTo(dimBase,300); hud.classList.remove('cine'); camTo({},420) }

async function play(ev){
  sucBar();
  const u=ev.a&&U[ev.a], d=u&&other(u), k=ev.kind;
  if(k!=='hit'&&k!=='dodge'&&k!=='block'&&k!=='reflect'&&!(k==='heal'&&!ev.sk)){ if(ultK&&combo.f) ultEnd(); combo={} }
  if(k==='turn'||k==='open'){ buffs(ev); await sleep(140) }
  else if(k==='ult') await ult(u,ev.sk);
  else if(k==='an') await anMo(u,ev.sk);
  else if(k==='hit') await hit(ev);
  else if(k==='dodge'||k==='block'){ if(ultK) ultEnd(); const id=ev.sk||'tackle',dir=d.side==='B'?1:-1; await cast(u,id); await windup(u,1,id); tw(u,{sx:1,sy:1,rot:0,x:spot(u.side).x},200);
    const s=spot(u.side), near=MELEE.has(id), st=near?(dust(u),tw(u,{x:spot(d.side).x-dir*84,z:spot(d.side).z+16},170,'in')):strike(u,d,id); if(k==='dodge'){ await sleep(150); await neDon(d,dir,near); await st; await tw(d,{x:spot(d.side).x,z:spot(d.side).z,y:0,rot:0,sx:1,sy:1},200,'io'); d.rot=0; face(d,'ok') }
    else { tw(d,{sx:1.12,sy:.86,rot:-6*dir},120); await st; S_('crack'); T_n(N_(6),i=>add({k:'puff',x:d.x,y:-TRAY,z:d.z+rnd(0,20),vx:-dir*rnd(-40,-200),vy:rnd(-30,0),c:'#f3d2a2',s:rnd(12,22),life:420})); tw(d,{x:spot(d.side).x+dir*34},90).then(()=>tw(d,{x:spot(d.side).x,sx:1,sy:1,rot:0},260,'back')); add({img:glyph('guard'),...mid(d),z:d.z+30,s:170,grow:1,life:520}); ring(d.x,d.z,'#bfe4f6',180); sparks(mid(d),'#dff4ff',12); await sleep(320) } if(near) await tw(u,{x:s.x,z:s.z,rot:0,sx:1,sy:1},230,'io'); buffs(ev) }
  else if(k==='heal'&&!ev.sk){ const h=/\d+/.exec(ev.m||''); heal(u,h&&h[0]); hp(ev); await sleep(340) }
  else if(k==='heal'||k==='buff'){ if(ultK){ await ultSelf(u); if(ev.heal) heal(u,ev.heal); hp(ev); await sleep(250); ultEnd() } else { if(ev.heal) setTimeout(()=>heal(u,ev.heal),300/speed); await selfFx(u,ev.sk,ev) } }
  else if(k==='dot'||k==='reflect'){ const v=k==='dot'?d:d; burst(mid(v),glyph(k==='dot'?'roast':'frostarmor'),5,150,24); face(v,'sad'); num(v,ev.dmg,'#ffb066',28); hp(ev); tw(v,{sx:1.08,sy:.92},90); await sleep(200); tw(v,{sx:1,sy:1},140); face(v,'ok') }
  else if(k==='stun'||k==='stunned'){ face(u,'sick'); for(let i=0;i<4;i++){ const o=i/4*TAU; add({img:pic('star'),s:24,life:900,path:(p,t)=>{ p.x=u.x+Math.cos(o+t*8)*52; p.z=u.z+Math.sin(o+t*8)*52; p.y=-TRAY-u.h-10 }}) } buffs(ev); await sleep(560); face(u,'ok') }
  else if(k==='warn') await bossWarn(u,ev.sk);
  else if(k==='bskill'){ await bossSkill(u,ev.sk); buffsNow() }
  else if(k==='phase') await phase(u,ev.phase);
  else if(k==='absorb') await absorb(u);
  else if(k==='mech') await mech(u,ev);
  else if(k==='team'){ tiepUng(ev); add({img:pic('heart'),x:u.x,y:-TRAY-u.h-40,z:u.z,s:54,grow:1,life:700}); S_('nav'); await sleep(260) }
  else if(k==='revive'){ glow(mid(u),'#ffe27a',180,700); heal(u); hp(ev); tw(u,{y:-60},200); await sleep(260); await tw(u,{y:0},160,'in') }
  else if(k!=='end'){ if(ev.hp1!=null) hp(ev); await sleep(120) }
}
async function finish(win){
  if(ultK) ultEnd(); const w=U[win], l=other(w); uncharge(U.B); dimBase=0; dimTo(0,300); if(bossOf(l)&&!skip) await bossFall(l); l.down=true; face(l,'sick'); face(w,'happy');
  camTo({x:l.x*.6,z:l.z*.5,d:200,yaw:win==='A'?8:-8},300); slow=.45; await tw(l,{y:-90,rot:(win==='A'?1:-1)*24,x:l.x*1.12},240); await tw(l,{y:0,rot:(win==='A'?1:-1)*10,sx:1.26,sy:.6},150,'in'); slow=1; sanVo(l.x,l.z+26,l.k0>1.2); bump(12); dust(l,14); ring(l.x,l.z,'#fff3cf',220);
  for(let i=0;i<5;i++){ const o=i/5*TAU; add({img:pic('star'),s:26,life:5200,path:(p,t)=>{ p.x=l.x+Math.cos(o+t*26)*56; p.z=l.z+Math.sin(o+t*26)*56; p.y=-TRAY-l.h*.62-16 }}) }
  await sleep(420); S_(win==='A'?'win':'lose'); camTo({x:w.x*.75,z:w.z*.7,d:230,yaw:win==='A'?-6:6},520);
  add({img:pic('star'),x:w.x,y:-TRAY-w.h-112,z:w.z,s:96,grow:1,life:2600,vy:-6});
  for(let i=0;i<60;i++) add({img:pic(['bean','leaf','heart','peel','star'][i%5]),x:w.x+rnd(-240,240),y:-rnd(420,640),z:w.z+rnd(-90,140),vx:rnd(-20,20),vy:rnd(60,140),g:120,s:rnd(14,28),vr:rnd(-5,5),life:rnd(2200,3600),floor:1,t:-i*22});
  /* ăn mừng: nhún lấy đà, lộn một vòng, dậm đất, rồi nảy tắt dần */
  tw(w,{sx:1.2,sy:.74},170); await sleep(190); S_('nav'); tw(w,{sx:.94,sy:1.1},120); tw(w,{flip:w.side==='A'?360:-360},520,'io'); await tw(w,{y:-150},280); await tw(w,{y:0},240,'in'); w.flip=0; tw(w,{sx:1,sy:1},120); ring(w.x,w.z,'#fff3cf',240,560,20); bump(9); dust(w,10);
  for(const h of [70,38]){ await sleep(90); await tw(w,{y:-h},100+h*1.3); await tw(w,{y:0},90+h*1.1,'in') }
}

/* ---------- bảng điều khiển ---------- */
const $q=s=>root.querySelector(s);
function hp(ev){ [['a',ev.hp1,ev.max1],['b',ev.hp2,ev.max2]].forEach(([k,v,m])=>{ if(v==null) return; const r=clamp01(v/m),h=$q(`.${k} .h`); h.style.transform=$q(`.${k} .gh25`).style.transform=`scaleX(${r})`; h.className='h'+(r<.25?' low':r<.55?' mid':''); $q('.plate.'+k).dataset.hp=Math.round(v)+' / '+Math.round(m) }); buffs(ev) }
/* thanh thể lực: đọc thẳng số của trận, chỉ hiển thị, không đổi luật */
function sucBar(){ const c=B.live, M=DB.battle.stamina; for(const [k,f] of [['a',c&&c.f1],['b',c&&c.f2]]){ const v=f?Math.max(0,f.st):M, e=$q('.plate.'+k); $q(`.${k} .suc25 i`).style.transform=`scaleX(${clamp01(v/M)})`; if(f) e.dataset.st=Math.round(v)+' / '+M; else delete e.dataset.st }
  document.querySelectorAll('#b25 .fight .sk25').forEach(b=>b.classList.toggle('het25',!!c&&!dungDuoc(c.f1,b.dataset.id))) }
function buffs(ev){ [['a',ev.b1],['b',ev.b2]].forEach(([k,l])=>{ const e=$q(`.${k} .bufs`), key=(l||[]).join(); if(e.dataset.k===key) return; e.dataset.k=key; e.innerHTML=(l||[]).map(t=>`<span class="${DB.buffIcon[t]&&DB.buffIcon[t].good?'':'bad'}${BUF[t]&&BUF[t][0]==='g'&&tone(BUF[t][1])?' dk2':''}">${bufIcon(t)}</span>`).join('') }) }
const buffsNow=()=>{};
function rage(c,ev){ const r=ev&&ev.r1!=null?ev.r1:Math.floor(c.f1.rage||0), b=$q('.ult'); b.style.setProperty('--r',r); b.classList.toggle('full',r>=100&&!c.f1.ultQueued); b.classList.toggle('wait25',!!c.f1.ultQueued) }
function plate(k,p){ const e=$q('.plate.'+k); e.dataset.t=p.name; e.dataset.d=`${DB.species[p.species].name}, cấp ${p.level}`; delete e.dataset.hp; e.classList.toggle('boss',!!p._boss); e.querySelector('.face25').innerHTML=petSVG(p,'ok','f'+k,p._boss||p._indus?{industrial:true}:null)+(p._boss?`<i class="cr">${ICO.crown}</i>`:'') }
/* bấm giữ (hoặc bấm vào ô chiêu) mới hiện chữ */
function tips(){
  let tm,box; const hide=()=>{ clearTimeout(tm); if(box){ box.remove(); box=null } };
  hud.addEventListener('pointerdown',e=>{ hide(); const t=e.target.closest('[data-t]'); if(!t) return; tm=setTimeout(()=>{ box=document.createElement('div'); box.className='tip'; const b=document.createElement('b'); b.textContent=t.dataset.t; box.append(b,[t.dataset.d,t.dataset.hp&&'Máu '+t.dataset.hp,t.dataset.st&&'Thể lực '+t.dataset.st].filter(Boolean).join(' · '));
    box.style[t.closest('.dk')?'bottom':'top']=t.closest('.dk')?'112px':(innerWidth<=520?'128px':'74px'); hud.append(box) },t.classList.contains('sk25')?0:320) });
  ['pointerup','pointercancel','pointerleave'].forEach(n=>hud.addEventListener(n,()=>{ clearTimeout(tm); setTimeout(hide,box?900:0) }));
}
function homeCam(){ Object.assign(home,TD.on?{x:0,y:SM?-104:-120,z:0,pitch:11,d:SM?120:60}:PD.on?{x:W*(port?0:.182),y:port?-128:-92,z:0,pitch:9,d:port?-60:70}:BA.on?{z:0,x:cam.x,y:port?-120:-84,pitch:11,d:port?-120:60}:EG.on?{x:0,y:port?-140:SC<.75?-92:-150,z:0,pitch:13,d:port?-70:-60}:EV25.on?{x:0,y:port?-120:-118,z:0,pitch:port?18:14,d:port?-60:-90}:dai()?{z:0,x:HM.on?XC(HM.z):W/2,y:port?-165:-128,pitch:port?13:12,d:port?-190:-70}:{x:0,y:port?-50:-62,z:0,pitch:port?17:11,d:0}); Object.assign(cam,home) }
const nearW=()=>Math.max(W*1.4,port?620:1100);
function sizeCv(){ const w=root.clientWidth,h=root.clientHeight; dpr=Math.min(LV>1?1:LV?1.3:SM?1.5:1.75,devicePixelRatio||1); for(const c of [fx,bk,twc.canvas]){ c.width=w*dpr; c.height=h*dpr; c.style.width=W+'px'; c.style.height=H+'px' } }
/* chốt màn ngang: máy cảm ứng cầm dọc thì hiện màn nhắc xoay và tạm dừng trò chơi */
function layout(){
  let w=root.clientWidth,h=root.clientHeight; const turn=h>w&&matchMedia('(pointer:coarse)').matches; root.classList.toggle('xoay',turn); if(turn){ if(W) return; [w,h]=[h,w] } port=h>w; SC=port?w/440:h/600; W=w/SC; H=h/SC; OX=W/2; OY=H*(port?.61:.66-.095*clamp01((430-h)/110)); SM=Math.min(w,h)<520; root.classList.toggle('nho25',SM); if(SM&&!LV&&matchMedia('(pointer:coarse)').matches) setLV(1);
  homeCam();
  stage.style.cssText=`width:${W}px;height:${H}px;transform:scale(${SC})`; cams.forEach(c=>{ c.style.perspective=P+'px'; c.style.perspectiveOrigin=`${OX}px ${OY}px`; c.firstChild.style.left=OX+'px'; c.firstChild.style.top=OY+'px' });
  sizeCv();
  layers.forEach(l=>{ if(!l.vx){ l.el.style.width=LW()*2+'px'; l.el.style.height=l.h+'px' } }); backdrop(); nearEl.style.width=nearW()+'px';
  if(HM.on) homeScene(); else if(AD.on) roadScene(); else if(PD.on) doScene(); else if(EG.on){ if(!EG.busy){ eggGuest(); eggScene() } } else if(EV25.on){ if(!EV25.busy) evoScene() } else { scene(); for(const k of ['A','B']) if(U[k].pet) Object.assign(U[k],spot(k)) }
  if(LT.on) ltVe();
}
function mountUI(){
  root=document.createElement('div'); root.id='b25';
  root.innerHTML=`<div class="hop25"><div class="st25"><div class="lay sky25" style="width:100%;height:62%"></div><div class="lay tr_ dusk25"></div><div class="lay tr_ night25"></div><div class="sun"></div>
    ${[['c',200,.9],['c',130,.7],['c',260,.85]].map(c=>`<div class="lay may25">${cloud(c[1],c[2])}</div>`).join('')}${[0,1,2,3,4].map(i=>`<div class="lay hl${i===4?' gnd25':''}"></div>`).join('')}
    <div class="cam3"><div class="w25"></div></div><div class="amb25"></div><div class="dim25"></div><canvas class="fx"></canvas><div class="cam3"><div class="w25"></div></div><canvas class="fx"></canvas><div class="lay near25"></div><div class="flash"></div><canvas class="fx tw"></canvas></div></div><div class="vig"></div><div class="quay25"><svg viewBox="0 0 120 120"><rect x="38" y="14" width="44" height="78" rx="8" fill="#fff4dc" stroke="#5a2c18" stroke-width="5"/><path d="M96 62a40 40 0 01-26 40M70 102l4-13M70 102l13 5" fill="none" stroke="#ffd24a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Xoay ngang máy để chơi</b></div>
    <div class="khung25"></div><div class="hud"><div class="plate a" data-t=""><div class="face25"></div><div><div class="bar25"><i class="gh25"></i><i class="h"></i></div><div class="suc25"><i></i></div><div class="bufs"></div></div></div>
      <div class="plate b" data-t=""><div class="face25"></div><div><div class="bar25"><i class="gh25"></i><i class="h"></i></div><div class="suc25"><i></i></div><div class="bufs"></div></div></div>
      <div class="ctl"><button data-a="spd" aria-label="Tốc độ">${ICO.s1}</button><button data-a="skip" aria-label="Bỏ qua trận">${ICO.skip}</button><button data-a="day" aria-label="Đổi giờ trong ngày">${ICO.day}</button><button data-h="cai" aria-label="Cài đặt">${ICO.cai}</button><button data-a="hoi" aria-label="Xem hướng dẫn">${ICO.hoi}</button></div>
      <div class="gau"></div><div class="sign" data-t=""></div><div class="ttl"></div><div class="loot"></div>
      <div class="modes">${nutNgan('modes',ICO.home)}${[['home','home','Nhà'],['quick','swords','Đấu nhanh'],['boss','crown','Đánh boss'],['tower','tower','Leo tháp'],['adv','map','Phiêu lưu'],['egg','egg','Lò ấp'],['evo','evo','Tiến hoá'],['hang','hang39','Bảng xếp hạng']].filter(m=>coBang||m[0]!=='hang').map(m=>`<button data-m="${m[0]}" aria-label="${m[2]}">${ICO[m[1]]}</button>`).join('')}</div><div class="side"></div>
      <div class="dk rooms off"></div><div class="dk pick25"></div><div class="dk fight off"></div></div><div class="so25"></div><div class="lt31"></div><div class="tren31"></div><div class="fade"></div>`;
  document.body.append(root); stage=$q('.st25'); hud=$q('.hud'); cams=[...root.querySelectorAll('.cam3')]; [world1,world2]=[...root.querySelectorAll('.w25')]; [bk,fx]=[...root.querySelectorAll('canvas.fx')]; twc=$q('canvas.tw').getContext('2d'); bkc=bk.getContext('2d'); fxc=fx.getContext('2d'); dimEl=$q('.dim25'); flashEl=$q('.flash'); ambEl=$q('.amb25'); sunEl=$q('.sun'); duskEl=$q('.dusk25'); nightEl=$q('.night25'); nearEl=$q('.near25');
  $q('.sun').style.cssText='position:absolute;left:0;top:0;width:150px;height:150px;border-radius:50%;background:radial-gradient(closest-side,#fffbe0 32%,rgba(255,236,160,.75) 36%,rgba(255,226,150,.25) 65%,transparent)';
  layers=[...root.querySelectorAll('.may25')].map((el,i)=>({el,px:1.5+i,h:150+i*46,dy:-40,vx:5+i*3,x0:300+i*420}));
  layers.push(...[...root.querySelectorAll('.hl')].map((el,i)=>({el,px:PX[i],h:250,dy:34})));
  U={A:makeUnit('A'),B:makeUnit('B')}; backdrop();
  root.addEventListener('click',e=>{ const b=e.target.closest('[data-doi]'); if(b&&!b.disabled){ try{ sndInit() }catch(_){} doiBam(b.dataset.doi,b.dataset.v) } });
  $q('.so25').addEventListener('click',e=>{ const b=e.target.closest('[data-so]'); if(b&&!b.disabled){ try{ sndInit() }catch(_){} soBam(b) } });
  for(const c of ['.lt31','.tren31']) $q(c).addEventListener('click',e=>{ const b=e.target.closest('[data-lt]'); if(b){ try{ sndInit() }catch(_){} ltBam(b) } });
  hud.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; try{ sndInit() }catch(_){}
    if(b.dataset.ngan){ if(!fighting) nganBam(b.dataset.ngan); return } if(!b.closest('.ctl')) nganDong();
    if(b.dataset.a==='spd'){ speed=speed===1?2:1; b.innerHTML=speed===1?ICO.s1:ICO.s2 }
    if(b.dataset.a==='skip'&&fighting) skip=true;
    if(b.dataset.a==='tay'){ tay25=!tay25; try{ localStorage.setItem('b25tay',tay25?1:'') }catch(_){} S_('tap'); b.outerHTML=nutTay(); root.classList.toggle('tay25',tay25); if(B.live){ if(!tay25) B.live.f1.tay=null; tayMark() } return }
    if(b.dataset.id&&fighting&&tay25&&B.live) chonTay(b,B.live);
    if(b.dataset.a==='day'){ const n=[.2,.62,.8].find(x=>x>SUN.t+.02)||1.2; SUN.go=n-SUN.t; S_('nav') }
    if(b.dataset.h){ vhBam(b); return }
    if(b.dataset.a==='hoi'){ hdDang()?hdThoi():hdMo(); S_('tap') }
    if(b.dataset.a==='snd'){ mute=!mute; b.style.opacity=mute?.45:1 }
    if(fighting&&!b.closest('.ctl,.fight')) return;
    if(root.classList.contains('le25')) return;
    if(b.dataset.doi) return; if(b.dataset.ban){ banBam(b); return } if(b.dataset.do||b.dataset.tab||b.dataset.lam){ doBam(b); return }
    if(b.dataset.thu){ if(b.dataset.thu==='mo'){ thu25=true; thuDock() } else thuChieu(b.dataset.thu); return }
    if(b.dataset.trang) SO.tab=b.dataset.trang; if(b.dataset.m) setMode(b.dataset.m);
    if(b.dataset.lo){ if(!EG.busy) ltMo('trung'); return }
    if(b.dataset.egg) eggPut(b.dataset.egg); if(b.dataset.fuse) eggFuse25(b.dataset.fuse);
    if(b.dataset.got){ const p=EG.got.find(x=>x.id===b.dataset.got); if(p&&!EG.busy){ S.pet=p; me=p.species; setMode('evo') } }
    if(b.dataset.rb){ boss=b.dataset.rb; setMode('boss') }
    if(b.dataset.st) climbTo(+b.dataset.st*10);
    if(b.dataset.room){ const i=+b.dataset.room; if(!HM.busy) goRoom(i,!!b.dataset.go||i===HM.z) }
    if(b.dataset.seed) sow(b.dataset.seed);
    if(b.dataset.sp) choose(b.dataset.sp);
    if(b.classList.contains('go')) mode==='evo'?evoGo():mode==='adv'?avGo():mode==='road'?roadGo():mode==='tower'?TV.on&&towerFight():B.fight();
    if(b.classList.contains('an30')){ anBam(b); return }
    if(b.classList.contains('ult')&&fighting&&B.live&&B.live.f1.ult&&B.live.f1.rage>=100&&!B.live.f1.ultQueued){ B.live.f1.ultQueued=true; b.classList.remove('full'); b.classList.add('wait25'); S_('levelup') } });
  touch(); tips();
  /* lần trước trang bị sập giữa chừng thì lần này mở ở mức nhẹ nhất */
  try{ if(sessionStorage.getItem('b25run')) setLV(2); sessionStorage.setItem('b25run','1'); addEventListener('pagehide',()=>sessionStorage.removeItem('b25run')) }catch(_){}
  let rt; addEventListener('resize',()=>{ clearTimeout(rt); rt=setTimeout(layout,180) });
  Object.keys(ICO).slice(0,10).forEach(pic); layout(); requestAnimationFrame(loop);
}

/* ---------- dữ liệu cho bản mẫu: 6 loài chính, mỗi loài một nhánh tiến hoá ---------- */
const DEMO={beano:['worker',['beanshot','roast','espresso','crema'],'Beano'],milku:['care',['splash','bite','creamheal','foamwall'],'Milku'],matcha:['mind',['leafcut','bitter','aroma','zen'],'Matcha'],cacao:['battle',['cocoasmash','truffle','darkbloom','hardshell'],'Cacao'],citrus:['explorer',['citrusslash','acidspray','sourshock','zest'],'Citrus'],glacio:['hidden',['iceshard','glacier','freeze','frostarmor'],'Glacio']};
function demoPet(sp,lv=22){ const p=makePet({species:sp,rarity:'common'}); p.level=lv; p.stage='evo'; p.form=DEMO[sp][0]; p.bond=80; p.traits=[]; p.dna.size=Math.max(.95,Math.min(1.05,p.dna.size)); p.skills=DEMO[sp][1].slice(); p.equipped=p.skills.slice(); return p }
/* bé còn nhỏ thì gặp đối thủ cùng tuổi, cùng cấp */
function foeNhanh(){ const f=demoPet(newFoe()), p=S.pet; if(p.stage!=='evo'){ Object.assign(f,{stage:p.stage,form:null,level:p.level,bond:p.bond,skills:[],equipped:[]}); try{ refreshSkills(f) }catch(_){} } return f }
const newFoe=()=>pick(Object.keys(DEMO).filter(k=>k!==me));
function full(){ sucBar(); hp({hp1:1,max1:1,hp2:1,max2:1,b1:[],b2:[]}); delete $q('.plate.a').dataset.hp; delete $q('.plate.b').dataset.hp }
const MINE={};
function pickDock(){ $q('.pick25').innerHTML=Object.keys(DEMO).filter(k=>MINE[k]||S.thu).map(k=>`<button class="pk ${k===me?'on':''}" data-sp="${k}" aria-label="${DEMO[k][2]}">${petSVG(MINE[k]=MINE[k]||demoPet(k),'ok','p')}${mode==='quick'&&U.B.pet?khacVe(k,U.B.pet.species):''}</button>`).join('')+(mode==='home'?'':(mode==='quick'?`<button class="pk khac35" data-h="khac" aria-label="Loài nào thắng loài nào">${ICO.again}</button><button class="pk xem25" data-thu="mo" data-t="Thử chiêu cuối" aria-label="Thử chiêu cuối">${ICO[chieu(MINE[me]).ic]}</button>`:'')+`<button class="go" aria-label="Vào trận">${ICO.swords}</button>`); thu25=false }
/* đặt đối thủ lên sân: boss và quái tháp vẽ theo kiểu hàng công nghiệp */
function putFoe(f,k=1){ if(mode==='quick') sanDoi(); sanMoi(); const ind=f._boss||f._indus; setPet('B',f,k,ind?{industrial:true,gear:f._gear}:null); plate('b',f); (f.equipped||[]).forEach(glyph); U.B.el.style.display='' }
let boss='caonguyen';
function choose(sp){
  if(mode==='evo'){ if(EV25.busy) return; me=sp; S_('tap'); evoSet(evoStart(sp)); pickDock(); evoBtn(); return }
  me=sp; const p=MINE[sp]=MINE[sp]||demoPet(sp); S.pet=p; const u=U.A, at={x:u.x,z:u.z}; setPet('A',p,HM.on?.86:1); if(HM.on) Object.assign(u,at); plate('a',p); u.y=-150; tw(u,{y:0},230,'in').then(()=>{ dust(u,8); tw(u,{sx:1.2,sy:.8},80).then(()=>tw(u,{sx:1,sy:1},220,'back')) });
  p.equipped.forEach(glyph); S_('tap'); parts=parts.filter(q=>q.life<5000);
  if(mode==='quick'&&(!U.B.pet||U.B.pet.species===sp||U.B.down||U.B.pet._boss||U.B.pet._indus||u.wasDown)) putFoe(foeNhanh());
  if(mode==='boss') putFoe(makeRegionFoe(boss),1.42);
  if(mode==='tower') petSprite(); if(mode==='adv') adSprite(); if(mode==='home') gauges(); full(); pickDock(); if(mode==='adv') mapGo();
}
const fade=v=>{ const e=$q('.fade'); e.style.opacity=v; return new Promise(r=>B.manual?r():setTimeout(r,v?260:60)) };
/* ---------- bốn chế độ: nhà, đấu nhanh, boss, tháp ---------- */
let seq=0;
function setMode(m){
  ltDong(); seq++; mode=m; skip=false; $q('.loot').classList.remove('on'); for(const x of root.querySelectorAll('.khay34,.lon34,.ten35,.bong35,.troi36')) x.remove(); parts=[]; stop=0; slow=1; dimBase=0; dim=0; tweens.splice(0).forEach(t=>t.r()); root.dataset.mode=m; HM.on=m==='home'; banDong(); SO.on=false; TD.on=TD.busy=false; TD.k=null; TD.tran=[]; root.classList.remove('doi27'); if($q('.con27')) $q('.con27').remove(); if($q('.so25').firstChild) $q('.so25').innerHTML=''; PD.on=false; PD.k_=''; AD.on=m==='road'; AD.map=m==='adv'; AD.busy=false; AD.wid++; $q('.sign').className='sign'; EG.on=m==='egg'; EV25.on=m==='evo'; EG.busy=EV25.busy=false; EG.tap=null; if(EG.hero){ EG.hero.el.remove(); EG.hero=null } U.A.body.style.filter=''; title(); root.classList.remove('le25'); $q('.sign').style.visibility=''; TV.on=false; HM.busy=false; root.classList.remove('thap','cho','duong','phongdo','ban','lacban','moso'); hud.classList.remove('cine'); homeCam(); uncharge(U.B); HM.tub&&HM.tub.remove();
  root.querySelectorAll('.modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===(m==='road'?'adv':m))); modesVe(); $q('.rooms').classList.remove('sao30'); $q('.rooms').classList.toggle('off',m!=='home'&&m!=='egg'); $q('.pick25').classList.toggle('off',m==='home'||m==='egg'); $q('.fight').classList.add('off'); $q('.side').className='side'; $q('.side').innerHTML='';
  if(m==='home'){ setPet('A',S.pet,.86); homeOpen(); plate('a',S.pet); pickDock(); return }
  if(m==='chon'){ ltVao(); return }
  if(m==='egg'){ eggOpen(); return }
  if(m==='evo'){ pickDock(); evoOpen(); pickDock(); evoBtn(); return }
  if(m==='tower'){ pickDock(); towerOpen(); return }
  if(m==='adv'){ pickDock(); mapScreen(); return }
  if(m==='road'){ roadOpen(); return }
  if(m==='so'||m==='viec'||m==='cho'||m==='kn'||m==='truyen'||m==='hang'||m==='sotc'){ soMo(m); if(m==='hang') tai39(); return }
  if(m==='doi'){ TD.on=true; homeCam(); doiMo(); return }
  if(m==='gear'||m==='fash'){ doOpen(m); homeCam(); return }
  TH=m==='boss'?OUT[boss]:OUT.caonguyen; backdrop(); scene(); U.B.pet=null; if(m==='boss'){ $q('.side').className='side bosses'; $q('.side').innerHTML=Object.entries(DB.regionBoss).map(([k,b])=>{ const g=makeGhost(b); return `<button data-rb="${k}" class="${k===boss?'on':''}" aria-label="${b.name}">${petSVG(g,'ok','rb',{industrial:true})}</button>` }).join('') }
  choose(me);
}
const makeGhost=b=>{ if(b._g) return b._g; const g=makePet({species:b.species,rarity:'rare'}); g.name=b.name; g.traits=[]; g.stage='adult'; Object.assign(g.dna,{hue:b.hue,sat:b.sat,light:b.light,pattern:2,size:1}); Object.defineProperty(b,'_g',{value:g,enumerable:false}); return g };
/* chạm vào cảnh: đồ vật trong nhà, mặt sàn, tầng tháp */
function touch(){
  let d=null; const pt=e=>({x:e.clientX/SC,y:e.clientY/SC});
  root.addEventListener('pointerdown',e=>{ if(!e.target.closest('.mo30')&&root.querySelector('.mo30')) nganDong(); if(e.target.closest('button,.plate,.sign,.so25,.con27,.khay34,.hop34,.thoai35,.bong35')||fighting) return; d={...pt(e),l:TV.look,t:e.target.closest('.hot'),m:0} });
  root.addEventListener('pointermove',e=>{ if(!d) return; const p=pt(e); d.m=Math.max(d.m,Math.hypot(p.x-d.x,p.y-d.y)); if(TV.on&&!TV.busy) TV.look=Math.max(1-TV.pf,Math.min(110-TV.pf,d.l+(p.y-d.y)/FH)) });
  root.addEventListener('pointercancel',()=>d=null);
  root.addEventListener('pointerup',e=>{ if(!d) return; const q=d,p=pt(e); d=null; try{ sndInit() }catch(_){} if(q.m>12){ if(HM.on&&!BA.on&&Math.abs(p.x-q.x)>60&&!HM.busy) goRoom((HM.z+(p.x<q.x?1:NZ-1))%NZ); return }
    if(TV.on){ const h=TV.hits.filter(h=>Math.hypot(h.x-p.x,h.y-p.y)<h.r+14).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]; if(h) h.f===TV.f?towerFight():climbTo(h.f); return }
    if(BA.on){ const k=q.t&&q.t.dataset.h; if(k&&k.startsWith('khach')) chonKhach(+k.slice(5)); else if(k&&k.startsWith('q36:')) quanCham(k.slice(4)); return } if(TD.on){ const k=q.t&&q.t.dataset.h; if(k) doiBam(k); return } if(PD.on){ const k=q.t&&q.t.dataset.h; if(k&&k.startsWith('o:')&&!PD.busy) oBam(k); return }
    if(AD.map){ const h=AD.hits.filter(h=>Math.hypot(h.x-p.x,h.y-p.y)<h.r).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]; if(h) mapTap(h.i); return } if(AD.on){ roadTap(q.t&&q.t.dataset.h,p); return }
    if(EG.on){ eggTap(q.t&&q.t.dataset.h); return } if(EV25.on){ const k=q.t&&q.t.dataset.h; if(k&&k.startsWith('cry')) evoSel(+k.slice(3)); return }
    if(!HM.on||HM.busy) return; if(HM.pick==null&&chamBe(e.clientX,e.clientY)) return beXem(S.pet); const k=q.t&&q.t.dataset.h; if(k==='act'){ const r=zoneIx(+q.t.style.transform.match(/translate3d\(([-\d.]+)/)[1]+60); HM.z=r; homeDock(); doRoom(r) } else if(k&&k.startsWith('plot')) plotTap(+k.slice(4)); else if(k&&k.startsWith('q36:')) quanCham(k.slice(4)); else if(k&&k.startsWith('noi:')) noiCham(k.slice(4)); else if(k) enter(k); else { const f=floorAt(p.x,p.y); if(f.z>ZB&&f.z<ZF+200){ HM.pick=null; homeDock(); ring(f.x,Math.min(130,Math.max(30,f.z)),'#fff3cf',40,360,6); walk(f.x,f.z) } } });
}
async function enter(m){ HM.busy=true; await walk({tower:120,boss:335,quick:530,adv:618,egg:5*RW+400,evo:6*RW+410}[m],40); await tw(U.A,{z:-60,y:-40},200); await fade(1); HM.busy=false; HM.z=zoneIx(U.A.x); setMode(m); fade(0) }
const B={
  open(){ me='beano'; S.pet=MINE.beano=demoPet('beano'); mountUI(); const inv=invOf(); Object.keys(CROP).slice(0,10).forEach(k=>{ if(DB.seedById[k]) inv.seeds[k]=6 }); S.coin=800; S.mats={}; DB.mats.forEach(m=>S.mats[m.id]=12); Object.keys(CROP).slice(0,10).forEach(k=>invCrop()[k]=8); [['weapon_steel',5],['armor_steel',1],['shield_steel',1],['weapon_plastic',1],['armor_ceramic',4],['shield_glass',1],['cloak_paper',2],['cloak_steel',1]].forEach(a=>addGear(...a)); Object.assign(gearState().equip,{weapon:'weapon_steel',armor:'armor_ceramic'}); fashState().owned.push('w_apron','h_beret','d_pot'); const g=gardenState(); g.plots=6; [['arabica',.99],['orange',.8],['berry',.5],['green',.2]].forEach(([k,p],i)=>g.slots[i]={seed:k,start:Date.now()-DB.seedById[k].hours*36e5*p}); Object.assign(S.pet.care,{hunger:58,energy:72,happy:64,clean:46}); const co=luuDoc(); if(!co) S.dex={}; if(!co) S.dau=true; if(!co){ if(S.dau&&CHE!=='thu') nguoiMoi(); else { const du=S.dau; S.dau=false; S.thu=1; if(du) moDu() } } anTang(); hdDung(!co&&!LUU.du); LUU.san=true; ngayMoi(); Object.values(MINE).forEach(p=>S.dex[dexKey(p)]=1); sqBu(); quanNgay(); if(co&&!S.dau) gioPhong(); setMode('home'); if(S.dau) ltMo('dau'); heMo(co); if(LUU.du) setTimeout(chaoDu,700) },
  /* phát một trận bất kỳ: res là kết quả của battleLive(), nên gắn vào game thật chỉ cần gọi hàm này thay playBattle */
  async run(res){
    const c=res.live; B.live=c; fighting=true; skip=false; let i=0; const p=c.f1.pet, uk=c.f1.ult?chieu(p):null;
    $q('.fight').innerHTML=nutTay()+['tackle',...p.equipped].map(id=>{ const s=DB.skillById[id]; return `<button class="sk25 ${id==='tackle'?'dtay25 ':''}${tone(id)?'dk2':''}" data-id="${id}" data-t="${s.name}" data-d="${s.desc}${s.cost?` · tốn ${s.cost} thể lực`:' · không tốn thể lực'}" aria-label="${s.name}">${id==='tackle'?ICO.nam:glyphSVG(id)}${s.cost?`<b class="tl25">${s.cost}</b>`:''}</button>` }).join('')+(uk?`<button class="ult" data-t="${uk.ten}" data-d="${c.f1.ult.desc}" aria-label="Tuyệt chiêu ${uk.ten}">${ICO[uk.ic]}</button>`:'')+(c.dt?'':anNut(p)); c.f1.an=c.dt?null:anId(p);
    $q('.pick25').classList.add('off'); $q('.fight').classList.remove('off'); root.classList.add('danh'); root.classList.toggle('tay25',tay25); hp({hp1:1,max1:1,hp2:1,max2:1,b1:[],b2:[]});
    doiVao(); if(bossOf(U.B)&&!skip) await bossIn(U.B); else {
    if(!calm){ Object.assign(cam,{yaw:-26,d:-240,pitch:home.pitch+10}); camTo({},1100,'out') } await sleep(700); for(const k of ['A','B']) tw(U[k],{y:-34},130).then(()=>tw(U[k],{y:0},120,'in')); await sleep(350); }
    for(;;){
      for(;i<res.log.length;i++){ const ev=res.log[i]; await play(ev); if(uk) rage(c,ev); document.querySelectorAll('#b25 .sk25.on').forEach(b=>b.classList.remove('on')) }
      if(skip){ c.f1.autoUlt=true; if(c.f1.an&&!c.f1.anXong) c.f1.anQueued=true } if(c.done) break;
      if(c.may); else if(tay25) await choTay(c); else if(uk&&c.f1.rage>=100&&!c.f1.ultQueued&&!c.f1.autoUlt&&!c.f1.paused){ c.f1.paused=true; slow=.3; S_('mem'); camTo({x:U.A.x*.4,d:120},300); for(let n=0;n<26&&!c.f1.ultQueued&&!skip;n++){ if(n%5===0) ring(U.A.x,U.A.z,uk.c,150,240); await sleep(30) } slow=1; camTo({},200) }
      battleStep(c); c.f1.tay=null; tayMark();
    }
    res.winner=c.winner; hp(res.log[res.log.length-1]); skip=false; stop=0; slow=1; await finish(res.winner);
    fighting=false; skip=false; B.live=null; doiRa(); /* bấm Bỏ qua lúc đang ăn mừng thì cũng hết hiệu lực ở đây, không theo về nhà */ U.A.wasDown=res.winner==='B'; root.classList.remove('danh'); $q('.fight').classList.add('off'); if(mode!=='tower'&&mode!=='road'&&mode!=='dau'){ $q('.pick25').classList.remove('off'); $q('.go').innerHTML=ICO.again } return res.winner;
  },
  async fight(){ if(U.A.down||U.B.down||U.A.wasDown){ choose(me); await sleep(420) } camTo({},300); const f=U.B.pet, b=f._boss; if(!b&&met34(15)) return; if(b){ const id=seq; await truocBoss('v:'+boss,f); if(seq!==id) return } const w=await B.run(battleLive(U.A.pet,f,truocTran(b?{mult:bossV(boss),yeu:b.weak}:{}),b?{mech:b.mech,mechP:b.mechP,mult:b.mult,name:b.name,bossSkill:DB.bossSkills[b.name]||null}:{mult:f._he||1,ai:.7})); if(b){ sauTran(w==='A'); thuongBoss(boss,w==='A') } else { thangTran(w==='A'); thuongDau(w==='A') } return w },
  tick, choose, demoPet, petSVG, dang(sp,f){ const p=MINE[sp]=demoPet(sp); p.stage='evo'; p.form=f; choose(sp); const q=demoPet(sp); q.stage='evo'; q.form=f; if(mode==='quick') putFoe(q) }, baseDna:s=>({...demoPet(s).dna,...(DB.species[s].dna||{})}), san(id,vo){ FLOOR.pick=id; sanMoi(); if(vo) sanVo(U.B.x,U.B.z+26,vo>1) }, manual:false, mode:setMode, climbTo, goRoom, thuChieu, CHIEU, set tay(v){ tay25=v },  tower:towerFight, eggHatch, evoSel, evoGo, quaiFoe, putFoe, banMo, luuGhi, get so(){ return SO }, luu:LUU, MINE, gapPet, ngayMoi, get me(){ return me }, get ban(){ return BA }, get do(){ return PD }, avGo, roadGo, mapTap, get state(){ return {AD,SUN,PERF,LV,setLV,EG,EV25,fighting,mode,parts:parts.length,T,U,cam,HM,TV} }
};
return B;
})();
window.B25=B25;
