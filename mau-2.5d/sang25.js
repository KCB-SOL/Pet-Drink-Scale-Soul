/* ==========================================================
   ÁNH SÁNG, CHẤT LIỆU, SỨC NẶNG
   1. Ngày đêm: mặt trời đi ngang trời, đổi màu trời, màu cảnh, hướng và độ dài bóng, viền sáng trên pet; đêm thì đèn sáng.
   2. Chất liệu: mỗi loài một kiểu bề mặt, phủ lên nét vẽ gốc.
   3. Sức nặng: lò xo giảm chấn chạy theo vận tốc thật của pet, nên mọi cú nhảy, ngã, dừng đều nảy và nghiêng.
   4. Tự giảm hiệu ứng khi máy chạy chậm.
   ========================================================== */
const DAY=240000; /* bản mẫu: một ngày dài 4 phút */
/* t, màu phủ, độ phủ, độ cao mặt trời, độ đêm, độ hoàng hôn, viền sáng, độ sáng pet */
const HOURS=[[0,'#ff8a5a',.16,.12,.12,.9,'#ffc48a',.97],[.12,'#ffe0a0',.03,.5,0,.15,'#ffe9b0',1],[.32,'#ffffff',0,1,0,0,'#fff6d8',1.03],[.5,'#ffd080',.06,.55,0,.15,'#ffe0a0',1.01],[.63,'#d8485a',.24,.14,.25,1,'#ffa060',.95],[.74,'#050828',.55,.3,1,.1,'#a8c8ff',.8],[.9,'#050828',.55,.6,1,0,'#a8c8ff',.8],[1,'#ff8a5a',.16,.12,.12,.9,'#ffc48a',.97]];
const SUN={t:.2,go:0,amb:'#fff',a:0,el:1,n:0,d:0,rim:'#fff6d8',b:1,az:0,key:'',ws:''}, WSK=[['#bfe8f7',0],['#ffc79a',1],['#2c3f78',2]];
const hx=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),t)).toString(16).padStart(2,'0')).join('');
const outdoor=()=>!TH.in&&TH!==NIGHT&&!TV.on;
Object.assign(ICO,{day:'<svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="4.500" fill="#ffd24a"/><path d="M9 1v2M9 15v2M1 9h2M3.300 3.300l1.500 1.500M14.700 3.300l-1.500 1.500M3.300 14.700l1.500-1.500" stroke="#ffd24a" stroke-width="2" stroke-linecap="round"/><path d="M18 11a6 6 0 104.500 9A6.500 6.500 0 0118 11z" fill="#cfe0ff"/></svg>'});
let LV=0,LIGHTS=[],gl_;
function sunTick(ms){
  if(SUN.go>0){ const q=Math.min(SUN.go,ms/DAY*26); SUN.go-=q; SUN.t=(SUN.t+q)%1 } else SUN.t=(SUN.t+ms/DAY)%1;
  const o=outdoor(), t=SUN.t; let i=0; while(HOURS[i+1][0]<t) i++; const a=HOURS[i], b=HOURS[i+1], q=(t-a[0])/(b[0]-a[0]), m=k=>lerp(a[k],b[k],q);
  Object.assign(SUN,o?{amb:hx(a[1],b[1],q),a:m(2),el:m(3),n:m(4),d:m(5),rim:hx(a[6],b[6],q),b:m(7),az:t<.7?1-t/.35:1-(t-.7)/.15}:{a:0,el:.8,n:0,d:0,rim:TH===NIGHT?'#c8b8ff':'#ffe9b0',b:1,az:.5});
  root.classList.toggle('dem25',SUN.n>.5); veil(ambEl,SUN.a); if(SUN.a>.005&&ambEl.mau!==SUN.amb) ambEl.style.backgroundColor=ambEl.mau=SUN.amb; veil(duskEl,SUN.d); veil(nightEl,SUN.n);
  const x=t<.7?W*(.92-t/.7*.84):0, y=H*(.36-.32*SUN.el); sunEl.style.transform=`translate(${x-75}px,${y-75-(HM.on?0:10)}px) scale(${1.25-.35*SUN.el})`; sunEl.style.opacity=o&&t<.7?1:0;
  /* bóng của đồ vật nghiêng theo mặt trời */
  const g=SM?.34:1, k=(Math.round(SUN.az*12*g)+'|'+Math.round(SUN.el*8*g)); if(k!==SUN.key){ SUN.key=k; root.style.setProperty('--shx',(-SUN.az*(1.15-SUN.el)*46).toFixed(0)+'px'); root.style.setProperty('--sho',(.95-.45*SUN.n).toFixed(2)); if(!fighting) for(const s of ['A','B']) relight(U[s]) }
  if(HM.on){ const w=SUN.n>.6?'#2c3f78':SUN.d>.5?'#ffb98a':'#bfe8f7'; if(w!==SUN.ws){ SUN.ws=w; root.style.setProperty('--ws',w) } }
}
/* đổi hướng khối sáng và màu viền ngay trên hình pet */
function relight(u){ if(!u.pet) return; const e=u.art.base, dir=u.side==='A'?1:-1; e.querySelectorAll('.vg25').forEach(g=>g.setAttribute('cx',(.5+dir*clamp01(SUN.az*.5+.5)*.26-dir*.06).toFixed(2))); e.querySelectorAll('.rim25').forEach(r=>r.setAttribute('stroke',SUN.rim)); bake(u) }
/* đèn: quầng sáng cộng thêm vào cảnh khi trời tối, và soi ấm pet đứng gần */
function lampDraw(c,S0){
  if(!gl_){ gl_=document.createElement('canvas'); gl_.width=gl_.height=128; const g=gl_.getContext('2d'), q=g.createRadialGradient(64,64,0,64,64,64); q.addColorStop(0,'rgba(255,214,130,.95)'); q.addColorStop(.25,'rgba(255,170,80,.42)'); q.addColorStop(1,'rgba(255,130,40,0)'); g.fillStyle=q; g.fillRect(0,0,128,128) }
  const n=outdoor()?clamp01((SUN.n-.15)*1.3):0; let used=false;
  if(n>.02){ c.globalCompositeOperation='lighter'; LIGHTS.forEach((l,i)=>{ const q=proj(l.x,l.y,l.z), r=l.r*q.k; if(q.x<-r||q.x>W+r) return; used=true; const f=n*(l.a||.8)*(.93+.07*Math.sin(T/90+i*2.3)); c.setTransform(S0,0,0,S0*(l.f||1),q.x*S0,q.y*S0); c.globalAlpha=f; c.drawImage(gl_,-r,-r,r*2,r*2) }); c.globalCompositeOperation='source-over';
    if(SUN.t>.7){ used=true; const x=W*(1.02-(SUN.t-.7)/.3*.9), y=H*(HM.on?.09:.15); c.setTransform(S0,0,0,S0,x*S0,y*S0); c.globalAlpha=n; const g=c.createRadialGradient(0,0,20,0,0,90); g.addColorStop(0,'rgba(200,220,255,.55)'); g.addColorStop(1,'rgba(160,190,255,0)'); c.fillStyle=g; c.fillRect(-90,-90,180,180); c.fillStyle='#f4f7ff'; c.beginPath(); c.arc(0,0,27,0,TAU); c.fill(); c.fillStyle='rgba(170,190,230,.55)'; for(const [a,b,r] of [[-8,-6,6],[9,4,4],[-3,11,3.5]]){ c.beginPath(); c.arc(a,b,r,0,TAU); c.fill() } } }
  return used;
}
const lit=u=>{ let s=0; if(SUN.n>.1) for(const l of LIGHTS){ const d=Math.hypot(l.x-u.x,(l.z-u.z)*.8); s=Math.max(s,clamp01(1-d/(l.r*1.7))*(l.a||.8)) } return s*SUN.n };
const LANTERN=()=>V(50,250,bx(21,40,8,210,3,'#3f4650')+bx(21,40,3,210,1,'#8a94a0')+bx(10,14,30,34,8,'#ffe9a8','stroke="#3f4650" stroke-width="4"')+`<path d="M5 14L25 0l20 14z" fill="#3f4650"/>`+el_(25,248,15,4,'#2a1a20','opacity=".5"'));
/* ---------- chất liệu ---------- */
/* gloss: độ gắt của vệt bóng, soft: mảng sáng mềm, dark: vùng khuất, thêm: chi tiết riêng */
const MAT={
  beano:{gloss:.9,soft:.42,dark:.5,x:()=>`<path d="M-27 -2q-7 24 5 46" stroke="#fff" stroke-width="3" fill="none" opacity=".22" stroke-linecap="round"/>`},
  milku:{gloss:.35,soft:.6,dark:.3,x:h=>`<ellipse cx="-26" cy="38" rx="20" ry="26" fill="hsl(${h+350} 90% 74%)" opacity=".2"/>`},
  matcha:{gloss:.55,soft:.46,dark:.42,x:h=>`<g stroke="hsl(${h+20} 80% 88%)" stroke-width="1.300" fill="none" opacity=".3"><path d="M0 -30v92M0 6l-22-14M0 26l-28-12M0 6l22-14M0 26l28-12"/></g>`},
  cacao:{gloss:.7,soft:.36,dark:.52,x:()=>`<path d="M-20 -14q-14 28 -2 60M20 -14q14 28 2 60" stroke="#fff" stroke-width="2.200" fill="none" opacity=".16"/>`},
  citrus:{gloss:.8,soft:.48,dark:.36,x:()=>`<g fill="#5a2a00" opacity=".2">${times(22,i=>`<circle cx="${(i*37%80)-40}" cy="${(i*53%92)-30}" r="1.300"/>`)}</g><g fill="#fff" opacity=".4">${times(22,i=>`<circle cx="${(i*37%80)-39.400}" cy="${(i*53%92)-30.700}" r=".7"/>`)}</g>`},
  glacio:{gloss:1,soft:.55,dark:.26,x:()=>`<path d="M-26 52L0 68l26-16-26-9z" fill="#fff" opacity=".42"/><path d="M-40 16l12-30 10 34-10 26z" fill="#fff" opacity=".2"/><path d="M12 -26l16 12 4 22z" fill="#fff" opacity=".35"/>`}
};
let mUid=0;
/* bề dày: chép bóng dáng lùi dần về phía sau lưng, tô màu cạnh, để thân thành một khối chứ không phải tấm bìa */
/* loài thân cứng (pha lê, hộp sữa, boss bao bì) có cạnh rõ; loài thân tròn thì cạnh hoà vào thân cho căng tròn */
const HARD={glacio:14,milku:11}, DAY_=(p,ind)=>ind?17:HARD[p.species]||7;
function thick(p,d,ind){
  const n=DAY_(p,ind), h=p.dna.hue, sa=Math.min(80,p.dna.sat+4), soft=!ind&&!HARD[p.species], li=Math.max(12,p.dna.light*(soft?.62:.5)), id='k'+(++mUid), at=i=>`translate(${(-i).toFixed(1)} ${(-i*.34).toFixed(1)})`, st=[]; for(let i=n;i>0;i-=1) st.push(i); if(soft) st.push(0);
  return `<g class="day25"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${h} ${sa}% ${li*1.75}%)"/><stop offset=".45" stop-color="hsl(${h} ${sa}% ${li}%)"/><stop offset="1" stop-color="hsl(${h+350} ${sa}% ${li*.5}%)"/></linearGradient></defs>${st.map(i=>`<path d="${d}" transform="${at(i)}" fill="none" stroke="${ind?'#20262b':`hsl(${h} ${sa}% 15%)`}" stroke-width="4"/>`).join('')}${st.map(i=>`<path d="${d}" transform="${at(i)}" fill="url(#${id})"/>`).join('')}</g>`;
}
/* mặt cắt pha lê: mỗi cạnh một mặt vát, sáng tối theo hướng cạnh so với nguồn sáng */
function facets(){
  const P=[[0,-36],[28,-14],[40,16],[26,52],[0,68],[-26,52],[-40,16],[-28,-14]], I=P.map(([x,y])=>[x*.62,16+(y-16)*.6]);
  return `<g stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-linejoin="round">${P.map((a,i)=>{ const j=(i+1)%8,b=P[j],nx=b[1]-a[1],ny=a[0]-b[0],l=Math.hypot(nx,ny),v=(nx*.55-ny*.83)/l; return `<path d="M${a}L${b}L${I[j]}L${I[i]}z" fill="${v>0?'#f2fbff':'#0a1c50'}" fill-opacity="${(v>0?.12+v*.55:.1-v*.5).toFixed(2)}"/>` }).join('')}</g>`;
}
function material(p,d,cb,ind){
  const M=MAT[p.species]||MAT.beano, id='m'+(++mUid), h=p.dna.hue, sh=`hsl(${h+350} ${Math.min(80,p.dna.sat+10)}% 11%)`, gr=TH.in?TH.fa:(TH.g||['#e9a878'])[0];
  return `<defs><radialGradient id="${id}" class="vg25" cx=".68" cy=".18" r=".98"><stop offset="0" stop-color="#fffdf0" stop-opacity="${M.soft+.12}"/><stop offset=".24" stop-color="#fff" stop-opacity="${M.soft*.3}"/><stop offset=".46" stop-color="#fff" stop-opacity="0"/><stop offset=".68" stop-color="${sh}" stop-opacity="${M.dark*.62}"/><stop offset=".88" stop-color="${sh}" stop-opacity="${Math.min(.8,M.dark*1.35)}"/><stop offset="1" stop-color="${sh}" stop-opacity="${M.dark}"/></radialGradient>
    <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset=".66" stop-color="${gr}" stop-opacity="0"/><stop offset=".9" stop-color="${gr}" stop-opacity=".34"/><stop offset=".94" stop-color="${sh}" stop-opacity=".18"/><stop offset="1" stop-color="${sh}" stop-opacity=".72"/></linearGradient>
    <radialGradient id="${id}s"><stop offset="0" stop-color="#fff" stop-opacity="${M.soft}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}c"><stop offset="0" stop-color="${sh}" stop-opacity=".62"/><stop offset=".22" stop-color="${sh}" stop-opacity=".16"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".68" stop-color="#fff" stop-opacity=".42"/><stop offset=".84" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="${sh}" stop-opacity=".4"/></linearGradient></defs>
    <g clip-path="url(#${cb})">${ind?`<path d="${d}" fill="url(#${id}c)"/>`:p.species==='glacio'?facets():M.x(h)}<path class="vol" d="${d}" fill="url(#${id})"/><path d="${d}" fill="url(#${id}b)"/><path class="rim25" d="${d}" fill="none" stroke="${SUN.rim}" stroke-opacity=".7" stroke-width="3.500" transform="translate(-4 4)"/><path d="${d}" fill="none" stroke="${gr}" stroke-opacity="${ind||HARD[p.species]?.2:0}" stroke-width="3" transform="translate(3 -2)"/>
    <ellipse cx="13" cy="-8" rx="21" ry="14" fill="url(#${id}s)"/><ellipse cx="18" cy="-12" rx="8.500" ry="4.300" fill="#fff" opacity="${M.gloss*.85}" transform="rotate(26 18 -12)"/><ellipse cx="28.500" cy="1" rx="2" ry="3.600" fill="#fff" opacity="${M.gloss*.7}" transform="rotate(-16 28 1)"/></g>`;
}
/* tai và đuôi cũng có khối: chép đúng nét gốc, phủ chuyển sắc trong suốt */
function trimShade(s){
  return s.replace(/<g transform="translate\(0 0\)">((?:(?!<g|<\/g>)[\s\S])*)<\/g>\s*<g transform="scale\(1\)">((?:(?!<g|<\/g>)[\s\S])*)<\/g>/,(m,a,b)=>{ const id='t'+(++mUid), f=x=>x.replace(/(fill|stroke)="(?!none)[^"]*"/g,`$1="url(#${id})"`); return `<defs><linearGradient id="${id}" x1=".8" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a0410" stop-opacity=".5"/></linearGradient></defs>${m}<g>${f(a)}</g><g>${f(b)}</g>` });
}
/* ---------- sức nặng ---------- */
function weigh(u,ms){
  const dt=ms*speed*slow, s=u.wt||(u.wt={y:u.y,x:u.x,vy:0,vx:0,q:0,qv:0,l:0,lv:0,air:0}); if(dt<=0||stop>0) return s; if(calm||skip||Math.abs(u.x-s.x)>260){ Object.assign(s,{y:u.y,x:u.x,vy:0,vx:0,q:0,qv:0,l:0,lv:0}); return s }
  const M=u.k0>1.2?1.7:1, vy=(u.y-s.y)/dt, vx=(u.x-s.x)/dt;
  if(s.vy>.22&&vy<s.vy*.35&&u.y>-60){ const f=Math.min(1.5,s.vy); s.qv+=f*5.2; if(f>.55&&u.y>-4){ if(M>1) bump(f*9); if(f>.8) dust(u,M>1?8:4) } }  /* chạm đất */
  if(vy<-.25&&s.vy>=-.05) s.qv-=1.6;                                                   /* bật lên */
  s.lv+=(vx-s.vx)*-150/M; s.y=u.y; s.x=u.x; s.vy=vy; s.vx=vx;
  for(let r=dt;r>0;r-=8){ const e=Math.min(8,r)/1000, w=20/Math.sqrt(M); s.qv+=(-w*w*s.q-2*.24*w*s.qv)*e; s.q+=s.qv*e; const g=15/Math.sqrt(M); s.lv+=(-g*g*s.l-2*.26*g*s.lv)*e; s.l+=s.lv*e }
  s.q=Math.max(-.2,Math.min(.3,s.q)); s.l=Math.max(-17,Math.min(17,s.l)); s.st=u.y<-6?Math.min(.13,Math.abs(vy)*.1):0; return s;
}
const jolt=(u,q,l=0)=>{ const s=u.wt; if(s&&!calm){ s.qv+=q; s.lv+=l } };
/* ---------- tự giảm hiệu ứng ---------- */
const PERF={n:0,sum:0,ok:0};
function perf(ms){
  if(ms>250||document.hidden) return; PERF.sum+=ms; if(++PERF.n<90) return; const a=PERF.sum/PERF.n; PERF.n=PERF.sum=0; PERF.avg=a; /* 30 hình/giây đều là do Safari ghìm trang nhúng hoặc máy tiết kiệm pin, không phải máy yếu */ if(a>39&&LV<2&&++PERF.ok>1){ PERF.ok=0; setLV(LV+1) } else if(a<=39) PERF.ok=0;
}
function setLV(v){ LV=v; root.classList.toggle('nhe1',v>0); root.classList.toggle('nhe2',v>1); sizeCv() }
/* ---------- lớp cận cảnh: lá to, mờ, trôi nhanh nhất ---------- */
const nearSVG=()=>{ const L=TH.leaf||['#2f6b3a','#418a42','#66ad4c']; const lf=(x,y,r,s,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0Q-34-50 0-130 34-50 0 0z" fill="${c}"/><path d="M0 0V-118" stroke="#000" stroke-opacity=".18" stroke-width="4"/></g>`, tuft=(x,k)=>times(7,i=>lf(x+(i-3)*20,250,(i-3)*19,k*(1.05-Math.abs(i-3)*.08),L[i%2]));
  return `<svg viewBox="0 0 2000 240" preserveAspectRatio="none"><defs><filter id="mo25" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation="3.500"/></filter></defs><g filter="url(#mo25)">${tuft(315,1.1)}${tuft(1685,1.15)}${TH===NIGHT?'':tuft(425,.7)}</g></svg>` };
