/* ==========================================================
   SÀN ĐẤU: mỗi vùng một chất liệu, bên thua ngã thì sàn hỏng theo đúng chất liệu đó.
   Vết hỏng chỉ là một tấm ảnh nhỏ vẽ một lần, sau đó đứng yên, không tốn thêm việc cho máy.
   ========================================================== */
const SAN={
  nong:{ten:'Nong tre phơi hạt',rim:['#7f4720','#9a5c2a'],vo:'rach',manh:['#f4d394','#c98843','#e2b068']},
  go:{ten:'Sàn gỗ thông',rim:['#4a2c1a','#6b4226'],vo:'nut',manh:['#b98350','#8a5a34','#d9a870'],sau:'#2a150b'},
  gom:{ten:'Đĩa gốm men trà',rim:['#2f5a48','#3f7560'],vo:'nut',manh:['#a9d6bd','#dff0e2','#5f9a80'],sau:'#6a3d28'},
  soco:{ten:'Phiến sô cô la',rim:['#2e160c','#4a2616'],vo:'nut',manh:['#6a3a22','#4a2616','#8f5a3a'],sau:'#1a0a05'},
  cam:{ten:'Chiếu cói lát cam',rim:['#a85a14','#d07a20'],vo:'rach',manh:['#ffb347','#fff0c0','#e07a1c']},
  bang:{ten:'Mặt băng siro',rim:['#6fa8c8','#a9d8ec'],vo:'bang',manh:['#e8f8ff','#a8e4ff','#ffffff'],sau:'#2f6f98'},
  thep:{ten:'Mâm thép',rim:['#3f4650','#59606a'],vo:'nut',manh:['#eef3f7','#8a94a0','#ffc93c'],sau:'#1c2028'}
};
const SAN_VUNG={caonguyen:'nong',doisuong:'go',doitra:'gom',mietvuon:'soco',vuoncam:'cam',thunglung:'bang'};
const FLOOR={id:'nong',disk:null,rim:[],vo:null};
const sanOf=()=>TH.in?'thep':mode==='boss'?SAN_VUNG[boss]||'nong':FLOOR.pick||'nong';
/* đấu nhanh: hơn nửa số trận vẫn là nong tre, còn lại đổi sang sàn của vùng khác */
const sanDoi=()=>{ const o=Object.values(SAN_VUNG).filter(k=>k!=='nong'); FLOOR.pick=Math.random()<.55?'nong':pick(o) };
function sanVe(id){
  if(id==='nong'||id==='thep') return tray();
  const N=1100,c=document.createElement('canvas'); c.width=c.height=N; const g=c.getContext('2d'),R=N/2; g.translate(R,R);
  const disc=(r,f)=>{ g.beginPath(); g.arc(0,0,r,0,TAU); g.fillStyle=f; g.fill() }, circ=(r,w,s)=>{ g.lineWidth=w; g.strokeStyle=s; g.beginPath(); g.arc(0,0,r,0,TAU); g.stroke() }, clip=(r,f)=>{ g.save(); g.beginPath(); g.arc(0,0,r,0,TAU); g.clip(); f(); g.restore() };
  const shade=(r,a=.5,b=.42)=>{ const q=g.createRadialGradient(-R*.3,-R*.35,R*.1,0,0,r); q.addColorStop(0,`rgba(255,250,225,${a})`); q.addColorStop(.6,'rgba(255,240,200,0)'); q.addColorStop(1,`rgba(50,20,20,${b})`); disc(r,q) };
  const rai=(n,f)=>{ for(let i=0;i<n;i++){ const a=rnd(0,TAU), r=R*(.9-Math.pow(Math.random(),1.8)*.16); g.save(); g.translate(Math.cos(a)*r,Math.sin(a)*r); g.rotate(rnd(0,TAU)); g.fillStyle='rgba(50,20,14,.35)'; g.beginPath(); g.ellipse(-2,4,12,8,0,0,TAU); g.fill(); f(i); g.restore() } };
  const la=(k,s=1)=>{ g.fillStyle=k; g.beginPath(); g.moveTo(-15*s,0); g.quadraticCurveTo(0,-11*s,15*s,0); g.quadraticCurveTo(0,11*s,-15*s,0); g.fill(); g.strokeStyle='rgba(255,255,255,.35)'; g.lineWidth=2; g.beginPath(); g.moveTo(-13*s,0); g.lineTo(13*s,0); g.stroke() };
  if(id==='go'){ disc(R-2,'#5a3720'); clip(R*.92,()=>{ const w=118; for(let x=-R,i=0;x<R;x+=w,i++){ g.fillStyle=['#b98350','#a8733f','#c6925c','#b07b48'][i%4]; g.fillRect(x,-R,w-5,N); g.fillStyle='#3a2010'; g.fillRect(x+w-5,-R,5,N); g.fillStyle='rgba(255,235,200,.3)'; g.fillRect(x+2,-R,5,N);
      g.strokeStyle='rgba(90,48,20,.38)'; g.lineWidth=3; for(let j=0;j<4;j++){ const u=x+18+j*24; g.beginPath(); g.moveTo(u,-R); for(let y=-R;y<R;y+=60) g.quadraticCurveTo(u+rnd(-9,9),y+30,u,y+60); g.stroke() }
      const y=((i*367)%800)-400; g.fillStyle='#3a2010'; g.fillRect(x,y,w-5,6); for(const d of [-20,26]) for(const e of [16,w-24]){ g.fillStyle='#4a4038'; g.beginPath(); g.arc(x+e,y+d,6,0,TAU); g.fill(); g.fillStyle='#d8cfc0'; g.beginPath(); g.arc(x+e-2,y+d-2,2.5,0,TAU); g.fill() }
      const ky=((i*211)%700)-350; for(let r=22;r>4;r-=6){ g.strokeStyle='rgba(74,36,14,.6)'; g.beginPath(); g.ellipse(x+w*.45,ky,r*.7,r,0,0,TAU); g.stroke() } } });
    circ(R*.955,R*.075,'#4a5058'); circ(R*.93,5,'rgba(255,255,255,.35)'); for(let i=0;i<20;i++){ const a=i/20*TAU; g.fillStyle='#c8ced6'; g.beginPath(); g.arc(Math.cos(a)*R*.955,Math.sin(a)*R*.955,9,0,TAU); g.fill() } shade(R*.92,.34,.4); rai(150,i=>la(i%3?'#3a7552':'#7f4a26',.9)) }
  if(id==='gom'){ disc(R-2,'#3f7560'); disc(R*.94,'#d9efdf'); disc(R*.9,'#a5d3b9'); for(let i=0;i<24;i++){ g.save(); g.rotate(i/24*TAU); g.translate(R*.8,0); la('#4f8f6c',2.6); g.restore() } circ(R*.69,7,'#4f8f6c'); circ(R*.66,3,'#4f8f6c'); disc(R*.65,'#e6f4e6');
    for(let i=0;i<8;i++){ g.save(); g.rotate(i/8*TAU); g.fillStyle='#8fc5a6'; g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(R*.24,-R*.17,R*.5,0); g.quadraticCurveTo(R*.24,R*.17,0,0); g.fill(); g.strokeStyle='#4f8f6c'; g.lineWidth=4; g.stroke(); g.beginPath(); g.moveTo(R*.06,0); g.lineTo(R*.44,0); g.stroke(); g.restore() } disc(R*.1,'#f0d27a'); circ(R*.1,5,'#4f8f6c');
    /* men rạn */ g.strokeStyle='rgba(60,110,90,.2)'; g.lineWidth=1.6; for(let i=0;i<130;i++){ let x=rnd(-R,R)*.8,y=rnd(-R,R)*.8; g.beginPath(); g.moveTo(x,y); for(let j=0;j<4;j++) g.lineTo(x+=rnd(-50,50),y+=rnd(-50,50)); g.stroke() }
    shade(R*.94,.7,.34); g.lineWidth=20; g.lineCap='round'; g.strokeStyle='rgba(255,255,255,.7)'; g.beginPath(); g.arc(0,0,R*.87,3.6,4.4); g.stroke() }
  if(id==='soco'){ disc(R-2,'#3a1d10'); clip(R*.93,()=>{ g.fillStyle='#4a2616'; g.fillRect(-R,-R,N,N); const s=137; for(let y=-R;y<R;y+=s) for(let x=-R;x<R;x+=s){ g.fillStyle='#2e160c'; g.fillRect(x,y,s,s); g.fillStyle='#8f5a3a'; g.fillRect(x+6,y+6,s-12,s-12); g.fillStyle='#57301c'; g.beginPath(); g.moveTo(x+s-6,y+6); g.lineTo(x+s-6,y+s-6); g.lineTo(x+6,y+s-6); g.fill(); const q=g.createLinearGradient(x,y,x+s,y+s); q.addColorStop(0,'#83502f'); q.addColorStop(1,'#613720'); g.fillStyle=q; g.fillRect(x+22,y+22,s-44,s-44); g.strokeStyle='rgba(255,220,180,.18)'; g.lineWidth=4; g.beginPath(); g.ellipse(x+s/2,y+s/2,16,24,.6,0,TAU); g.moveTo(x+s/2-10,y+s/2-16); g.quadraticCurveTo(x+s/2+6,y+s/2,x+s/2+10,y+s/2+16); g.stroke() } });
    circ(R*.955,R*.08,'#c98a3a'); circ(R*.975,5,'#ffdf8a'); circ(R*.92,5,'#7a4a18'); shade(R*.93,.32,.45); rai(110,i=>{ g.fillStyle=i%3?'#7a3f22':'#f0dcc0'; g.beginPath(); g.ellipse(0,0,12,8,0,0,TAU); g.fill(); g.strokeStyle='rgba(30,10,4,.6)'; g.lineWidth=2; g.beginPath(); g.moveTo(-9,0); g.lineTo(9,0); g.stroke() }) }
  if(id==='cam'){ disc(R-2,'#d07a20'); clip(R*.93,()=>{ g.fillStyle='#f0cf86'; g.fillRect(-R,-R,N,N); for(let y=-R,i=0;y<R;y+=16,i++){ g.fillStyle=i%2?'#e6bd6c':'#f6dc9c'; g.fillRect(-R,y,N,13) } for(let x=-R;x<R;x+=92){ g.fillStyle='rgba(150,90,30,.35)'; g.fillRect(x,-R,5,N) } });
    const lat=(x,y,r,a)=>{ g.save(); g.translate(x,y); g.rotate(a); g.fillStyle='rgba(90,40,10,.35)'; g.beginPath(); g.arc(3,7,r,0,TAU); g.fill(); for(const [k,f] of [[1,'#f08a1e'],[.9,'#fff0c0'],[.83,'#ffa62e']]){ g.fillStyle=f; g.beginPath(); g.arc(0,0,r*k,0,TAU); g.fill() } g.strokeStyle='#fff0c0'; g.lineWidth=r*.055; for(let i=0;i<10;i++){ const b=i/10*TAU; g.beginPath(); g.moveTo(0,0); g.lineTo(Math.cos(b)*r*.84,Math.sin(b)*r*.84); g.stroke() } g.fillStyle='#fff0c0'; g.beginPath(); g.arc(0,0,r*.09,0,TAU); g.fill(); g.restore() };
    lat(0,0,R*.36,.2); for(let i=0;i<14;i++){ const a=i/14*TAU; lat(Math.cos(a)*R*.79,Math.sin(a)*R*.79,R*.125,a) } circ(R*.955,R*.08,'#a85a14'); for(let i=0;i<90;i++){ const a=i/90*TAU; g.strokeStyle='#ffd07a'; g.lineWidth=5; g.beginPath(); g.moveTo(Math.cos(a)*R*.92,Math.sin(a)*R*.92); g.lineTo(Math.cos(a+.05)*R*.99,Math.sin(a+.05)*R*.99); g.stroke() } shade(R*.93,.4,.4); rai(60,i=>la(i%2?'#43903a':'#6db348',1)) }
  if(id==='bang'){ disc(R-2,'#8cc4de'); disc(R*.95,'#d9f2fb'); const q=g.createRadialGradient(0,0,0,0,0,R*.9); q.addColorStop(0,'#f2a8b8'); q.addColorStop(.45,'#cfe0f2'); q.addColorStop(1,'#9fd4ec'); disc(R*.9,q); clip(R*.9,()=>{ for(let i=0;i<26;i++){ const x=rnd(-R,R),y=rnd(-R,R),r=rnd(70,190); g.fillStyle=i%2?'rgba(255,255,255,.2)':'rgba(70,140,190,.13)'; g.beginPath(); for(let j=0;j<5;j++){ const a=j/5*TAU+i; g.lineTo(x+Math.cos(a)*r*rnd(.6,1),y+Math.sin(a)*r*rnd(.6,1)) } g.fill() }
      for(let i=0;i<34;i++){ const a=rnd(0,TAU),r=R*rnd(.1,.8),x=Math.cos(a)*r,y=Math.sin(a)*r; g.globalAlpha=.75; g.fillStyle='#d8284a'; g.beginPath(); g.moveTo(x,y+15); g.bezierCurveTo(x-20,y,x-11,y-15,x,y-9); g.bezierCurveTo(x+11,y-15,x+20,y,x,y+15); g.fill(); g.globalAlpha=.4; g.fillStyle='#e8f8ff'; g.beginPath(); g.arc(x,y,19,0,TAU); g.fill() } g.globalAlpha=1;
      for(let i=0;i<60;i++){ g.strokeStyle='rgba(255,255,255,.8)'; g.lineWidth=2.5; g.beginPath(); g.arc(rnd(-R,R),rnd(-R,R),rnd(4,11),0,TAU); g.stroke() } });
    g.lineCap='round'; for(const [a,b,w] of [[-.5,-.2,26],[-.62,-.42,12]]){ g.strokeStyle='rgba(255,255,255,.65)'; g.lineWidth=w; g.beginPath(); g.moveTo(R*a,-R*.1); g.lineTo(R*b,-R*.55); g.stroke() } circ(R*.95,R*.06,'#eaf9ff'); circ(R*.905,5,'#6fb4d4'); shade(R*.95,.3,.22); rai(90,i=>{ g.fillStyle=i%4?'#ffffff':'#bfe8fa'; g.beginPath(); g.moveTo(0,-14); g.lineTo(9,-2); g.lineTo(5,12); g.lineTo(-7,11); g.lineTo(-9,-3); g.fill(); g.strokeStyle='#7ab8d6'; g.lineWidth=2; g.stroke() }) }
  return c;
}
/* đặt sàn lên cảnh */
function sanDat(){
  const D=port?500:680, id=sanOf(), rim=SAN[id].rim; FLOOR.id=id; FLOOR.rim=[]; FLOOR.vo=null; 
  for(let i=0;i<6;i++){ const d=document.createElement('div'); d.style.cssText=`width:${D/2}px;height:${D/2}px;border-radius:50%;background:${rim[i%2]}`; FLOOR.rim.push(d); world1.append(flat(d,0,-i*(TRAY/6),0,D,D,D/2,D/2)) }
  FLOOR.disk=flat(TH.disk?TH.disk():sanVe(id),0,-TRAY,0,D,D,1100,1100); world1.append(FLOOR.disk);
}
/* trận mới: vá sàn, và có thể đổi sang sàn khác */
function sanMoi(){
  if(FLOOR.vo){ FLOOR.vo.remove(); FLOOR.vo.width=FLOOR.vo.height=0; FLOOR.vo=null } if(!FLOOR.disk||!FLOOR.disk.isConnected||TH.disk) return;
  const id=sanOf(); if(id===FLOOR.id) return; FLOOR.id=id; FLOOR.rim.forEach((d,i)=>d.style.background=SAN[id].rim[i%2]); const n=sanVe(id); const g=FLOOR.disk.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,1100,1100); g.drawImage(n,0,0); n.width=n.height=0;
}
/* bên thua ngã xuống: sàn rách hoặc nứt đúng chỗ đó */
function sanVo(x,z,big){
  const S1=SAN[FLOOR.id], D=port?500:680, L=(port?300:420)*(big?1.25:1), N=SM?512:768, k=N/L, c=document.createElement('canvas'); if(!FLOOR.disk||TH.disk||FLOOR.vo) return; c.width=c.height=N; const g=c.getContext('2d');
  g.beginPath(); g.arc(N/2-x*k,N/2-z*k,D/2*.93*k,0,TAU); g.clip(); g.translate(N/2,N/2); g.scale(N/2,N/2); g.lineJoin='round'; g.lineCap='round';
  /* một nhánh nứt gãy khúc, thon dần, thỉnh thoảng rẽ nhánh con */
  const nhanh=(a,r0,r1,w,out)=>{ const P=[]; let b=a; const n=5; for(let i=0;i<=n;i++){ const r=lerp(r0,r1,i/n); b+=i?rnd(-.16,.16):0; P.push([Math.cos(b)*r,Math.sin(b)*r,w*(1-i/n)+.002,b]) } out.push(P); if(r1>.5&&w>.012) for(let j=0;j<2;j++){ const q=P[2+j]; const m=[]; let bx=q[0],by=q[1],d=q[3]+(j?-.75:.75)+rnd(-.2,.2); m.push([bx,by,q[2]*.7,d]); for(let i=1;i<4;i++){ d+=rnd(-.3,.3); bx+=Math.cos(d)*.09; by+=Math.sin(d)*.09; m.push([bx,by,q[2]*.7*(1-i/3.6),d]) } out.push(m) } };
  const net=(P,dx,dy,f,m=1)=>{ g.beginPath(); P.forEach(([x,y,w,b],i)=>g.lineTo(x+dx-Math.sin(b)*w*m,y+dy+Math.cos(b)*w*m)); [...P].reverse().forEach(([x,y,w,b])=>g.lineTo(x+dx+Math.sin(b)*w*m,y+dy-Math.cos(b)*w*m)); g.closePath(); g.fillStyle=f; g.fill() };
  const T_=[]; 
  if(S1.vo==='rach'){
    /* đan lát: hai đường toạc dài, nan đứt chĩa ra hai mép */
    const toac=(a,l,w)=>{ const P=[]; for(let i=0;i<=10;i++){ const u=i/10*2-1; P.push([Math.cos(a)*u*l+rnd(-.02,.02),Math.sin(a)*u*l+rnd(-.02,.02),w*Math.pow(1-u*u,.7)*rnd(.75,1.15)+.002,a]) } T_.push([P,a]) }; toac(.3,.84,.2); toac(-1.05,.66,.13); toac(1.5,.5,.1);
    T_.forEach(([P])=>net(P,.012,.02,'rgba(60,24,8,.45)',1.35)); T_.forEach(([P])=>net(P,0,0,'#3a1a0c')); T_.forEach(([P])=>net(P,.004,.012,'#1e0c06',.7));
    T_.forEach(([P])=>P.slice(1,-1).forEach(([x,y,w,b],i)=>{ for(const s of [-1,1]) for(let j=0;j<3;j++){ const px=x+rnd(-.05,.05)-Math.sin(b)*w*s*1.1, py=y+rnd(-.04,.04)+Math.cos(b)*w*s*1.1, d=b+Math.PI/2*s+Math.PI+rnd(-.7,.7), l=rnd(.05,.13); g.strokeStyle='rgba(60,24,8,.5)'; g.lineWidth=.026; g.beginPath(); g.moveTo(px,py+.014); g.lineTo(px+Math.cos(d)*l,py+Math.sin(d)*l+.014); g.stroke(); g.strokeStyle=S1.manh[(i+j)%3]; g.lineWidth=.02; g.beginPath(); g.moveTo(px,py); g.lineTo(px+Math.cos(d)*l,py+Math.sin(d)*l); g.stroke() } }));
  } else {
    const ice=S1.vo==='bang', B_=[]; const n=9; for(let i=0;i<n;i++) nhanh(i/n*TAU+rnd(-.2,.2),.03,rnd(.6,.98),rnd(.026,.046),B_);
    /* hố lõm giữa và vài mảnh bật lên */
    const pit=[]; for(let i=0;i<11;i++){ const a=i/11*TAU,r=rnd(.15,.25); pit.push([Math.cos(a)*r,Math.sin(a)*r]) } const poly=(Q,f,dx=0,dy=0)=>{ g.beginPath(); Q.forEach(([x,y])=>g.lineTo(x+dx,y+dy)); g.closePath(); g.fillStyle=f; g.fill() };
    if(ice){ const q=g.createRadialGradient(0,0,0,0,0,.8); q.addColorStop(0,'rgba(255,255,255,.75)'); q.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=q; g.fillRect(-1,-1,2,2) }
    B_.forEach(P=>net(P,.01,.014,ice?'#ffffff':'rgba(255,240,210,.55)')); B_.forEach(P=>net(P,0,0,S1.sau)); 
    for(const r of [.36,.6]) for(let i=0;i<8;i++) if((i*7+r*10|0)%3){ const a=i/8*TAU+r; g.strokeStyle=S1.sau; g.lineWidth=.011; g.beginPath(); g.moveTo(Math.cos(a)*r,Math.sin(a)*r); g.lineTo(Math.cos(a+.3)*r*1.08,Math.sin(a+.3)*r*1.08); g.lineTo(Math.cos(a+.6)*r*.97,Math.sin(a+.6)*r*.97); g.stroke() }
    poly(pit,ice?'#ffffff':'rgba(255,240,210,.6)',.012,.018); poly(pit,S1.sau);
    for(let i=0;i<13;i++){ const a=i/13*TAU+rnd(-.2,.2), r=i%3?rnd(.1,.3):rnd(.34,.5), x=Math.cos(a)*r, y=Math.sin(a)*r, s=rnd(.04,.085), Q=times5(j=>{ const b=j/5*TAU+i; const q=s*rnd(.65,1.1); return [x+Math.cos(b)*q,y+Math.sin(b)*q] }); poly(Q,'rgba(20,6,6,.45)',.012,.026); poly(Q,S1.sau,0,.014); poly(Q,S1.manh[i%3]) }
  }
  const e=flat(c,x,-TRAY-.6,z,L,L,N,N); FLOOR.vo=e; world1.insertBefore(e,U.A.sh);
  S_('crack'); const n=LV?9:16; for(let i=0;i<n;i++) add({k:'manh',x:x+rnd(-20,20),y:-TRAY-6,z:z+rnd(-10,20),vx:rnd(-240,240),vy:rnd(-380,-140),vz:rnd(-80,120),g:900,floor:1,s:rnd(10,22),rot:rnd(0,6),vr:rnd(-10,10),c:S1.manh[i%3],dai:S1.vo==='rach',life:rnd(700,1200)});
}
const times5=f=>[0,1,2,3,4].map(f);
PK.manh=(c,p,u,q)=>{ const s=p.s*q.k; c.rotate(p.rot); c.fillStyle='rgba(40,16,10,.4)'; c.fillRect(-s/2+1,-s*(p.dai?.12:.4)+3,s,s*(p.dai?.24:.8)); c.fillStyle=p.c; if(p.dai) c.fillRect(-s*.7,-s*.12,s*1.4,s*.24); else { c.beginPath(); c.moveTo(-s*.5,-s*.2); c.lineTo(s*.1,-s*.5); c.lineTo(s*.5,s*.15); c.lineTo(-s*.15,s*.45); c.fill() } };
