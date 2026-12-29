/* ==========================================================
   VÒNG 8 PHÒNG VÀ NÚT GỌN.
   Mọi luật đi lại, chạm, vườn, bán hàng vẫn tính trên dải thẳng (phòng i nằm ở x = i*RW .. (i+1)*RW).
   Chỉ lúc vẽ mới uốn dải thành vòng tròn: người xem đứng giữa, phòng xếp quanh, phòng 8 nối phòng 1.
   HM.th là phòng đang quay về phía người xem (số lẻ khi đang xoay). Chỉ dựng phòng đang đứng và phòng kề bên cho nhẹ máy.
   ========================================================== */
/* góc giữa hai phòng khi nhìn: để 24 độ cho thấy được phòng kế bên; chỉ hai phòng kề bên được dựng nên vòng vẫn khép kín */
const GOC=24*Math.PI/180, TAM=ZF+RW/2/Math.tan(GOC/2), VONG=NZ*RW, RAD=180/Math.PI;
const lechP=r=>{ let d=(r-HM.th)%NZ; if(d>NZ/2) d-=NZ; if(d<-NZ/2) d+=NZ; return d };
const xaPhong=x=>Math.abs(lechP(Math.floor(x/RW)))>1.4;
/* điểm trên dải thẳng -> điểm trên vòng; sát mép phòng thì dồn góc dần để bước qua khe không bị giật */
function vong(x,z){
  const r=Math.floor(x/RW), dx=x-XC(r), Z=z-TAM, e=clamp01((Math.abs(dx)-240)/80), a=lechP(r)*GOC+(e?Math.sign(dx)*e*e*(GOC/2-Math.atan2(RW/2,-Z)):0), c=Math.cos(a), s=Math.sin(a);
  return {x:XC(HM.th)+dx*c-Z*s,z:TAM+dx*s+Z*c};
}
function vongNguoc(x,z){
  const X=x-XC(HM.th), Z=z-TAM, g=Math.round(HM.th); for(const k of [0,1,-1]){ const r=g+k, a=(r-HM.th)*GOC, c=Math.cos(a), s=Math.sin(a), l=X*c+Z*s, d=-X*s+Z*c; if(Math.abs(l)<=RW/2) return {x:((XC(r)+l)%VONG+VONG)%VONG,z:d+TAM} }
  return {x:XC((g%NZ+NZ)%NZ)+Math.sign(X)*(RW/2-40),z:z};
}
const phongTf=i=>`translate3d(${XC(HM.th)}px,0,${TAM}px) rotateY(${-lechP(i)*GOC*RAD}deg) translate3d(${-XC(i)}px,0,${-TAM}px)`;
function vongXoay(ep){
  const k=HM.th.toFixed(4); if(!ep&&HM.thk===k) return; HM.thk=k; const xa=W>1250?1.42:1.3;
  HM.rm.forEach((e,i)=>{ const v=Math.abs(lechP(i))<xa; if(e.style.display!==(v?'':'none')) e.style.display=v?'':'none'; if(v) e.style.transform=phongTf(i) });
  if(HM.dat) HM.dat.style.transform=`translate3d(${XC(HM.th)}px,0,${TAM}px) rotateY(${(HM.th*GOC*RAD)%360}deg) rotateX(90deg)`;
  if(HM.tub){ const b=ZONES.findIndex(z=>z.id==='wash'); HM.tub.style.visibility=Math.abs(lechP(b))<xa?'':'hidden'; HM.tub.style.transform=phongTf(b)+' '+HM.tubT }
}
/* vòng xoay theo chân pet, có quán tính; đi xa thì xoay liền một mạch */
function vongTick(ms){
  const u=U.A, d=u.x-(HM.dich==null?u.x:HM.dich), dich=Math.abs(d)>RW*.8?u.x/RW-.5:Math.floor(u.x/RW), s=Math.min(ms,40)/1000;
  HM.tv=(HM.tv||0)+((dich-HM.th)*110-HM.tv*20)*s; HM.th+=HM.tv*s; if(Math.abs(dich-HM.th)<.0015&&Math.abs(HM.tv)<.01){ HM.th=dich; HM.tv=0 } vongXoay();
}
/* phòng 8 nối phòng 1: đi đường nào gần hơn thì đi */
function noiVong(x){ const u=U.A, d=x-u.x>VONG/2?VONG:u.x-x>VONG/2?-VONG:0; if(!d) return; u.x+=d; HM.th+=d/RW; cam.x+=d; HM.cuon-=d; HM.thk=''; parts.forEach(p=>p.x+=d); tweens=tweens.filter(t=>t.o!==u||!('x' in t.to)||(t.r(),false)) }
/* nền đất tròn quanh tâm vòng: màu chạy từ tâm ra nên phòng nào nhìn cũng như nhau */
function datTron(){
  const N=SM?1024:1536, R=3240, c=document.createElement('canvas'); c.width=c.height=N; const g=c.getContext('2d'), t=TH; g.scale(N/2/R,N/2/R); g.translate(R,R);
  const q=g.createRadialGradient(0,0,140,0,0,R); [[0,3],[.38,2],[.7,1],[1,0]].forEach(([o,i])=>q.addColorStop(o,t.g[i])); g.fillStyle=q; g.beginPath(); g.arc(0,0,R,0,TAU); g.fill();
  for(let r=300;r<R;r+=130){ g.lineWidth=26; g.strokeStyle=t.fur[0]; g.beginPath(); g.arc(0,0,r,0,TAU); g.stroke(); g.lineWidth=16; g.strokeStyle=t.fur[1]; g.beginPath(); g.arc(0,0,r+21,0,TAU); g.stroke() }
  for(let i=0;i<900;i++){ const a=rnd(0,TAU), r=R*Math.sqrt(Math.random()), s=rnd(5,15); g.fillStyle=pick(t.grit); g.beginPath(); g.arc(Math.cos(a)*r,Math.sin(a)*r,s,0,TAU); g.fill() }
  c.className='flat dat30'; c.style.cssText=`width:${R*2}px;height:${R*2}px;left:${-R}px;top:${-R}px;transform-origin:50% 50%`; world1.append(c); HM.dat=c;
}
/* chỗ nối hai phòng: bậc thềm hình nêm và một mảng tường nhỏ bịt khe */
const NOITUONG=i=>V(190,330,bx(0,0,190,330,0,['#e2c79c','#d9bd94'][i%2])+bx(0,268,190,62,0,'#a8653a')+bx(0,260,190,10,0,'#d99a5e')+`<path d="M95 0v64" stroke="#5a3a28" stroke-width="4"/>`+(i%2?([-1,1,-.45,.45,0].map((k,j)=>`<path d="M95 92q${k*46} -14 ${k*50} ${52+j*13}" stroke="#3f8a42" stroke-width="4" fill="none"/>`+times(4,n=>el_(95+k*(28+n*8),92+n*(14+j*3),9,6,n%2?'#5fae3c':'#7fc94e'))).join('')+`<path d="M66 70h58l-8 34H74z" fill="#e8583c" stroke="#5a2c18" stroke-width="4" stroke-linejoin="round"/>`):`<rect x="58" y="60" width="74" height="86" rx="8" fill="#fff4dc" stroke="#8a4f2a" stroke-width="7"/><svg x="70" y="78" width="50" height="50" viewBox="0 0 24 24">${ICO.counter.replace(/<\/?svg[^>]*>/g,'')}</svg>`));
function noiPhong(i,x){
  const X=XC(i), D=(RW/2)*Math.cos(GOC/2)-(TAM-ZB-240)*Math.sin(GOC/2), R=(RW/2)*Math.sin(GOC/2)+(TAM-ZB-240)*Math.cos(GOC/2), w=Math.abs(D)*2+6, k=`translate3d(${X}px,0px,${TAM}px) rotateY(${-GOC/2*RAD}deg)`;
  const nen=document.createElement('div'); nen.className='flat'; const d0=TAM-ZF, L=R/Math.cos(GOC/2)-d0+30, B=w+30; nen.style.cssText=`width:${B}px;height:${L}px;left:${-B/2}px;top:0;transform-origin:50% 0;background:linear-gradient(#a56a38,#7f4a28);clip-path:polygon(50% 0,100% 100%,0 100%);transform:${k} translate3d(0,${F0()+1.5}px,${-d0-26}px) rotateX(-90deg)`; host.append(nen);
  pl(w,WH,`${k} translate3d(${-w/2}px,${F0()-WH}px,${-R}px)`,'none',NOITUONG(i),'wal').firstChild.setAttribute('width',w);
}
/* ---------- nút hai bên thu gọn: chạm thì mở ngăn, chọn xong tự khép ---------- */
ICO.o4='<svg viewBox="0 0 24 24"><g fill="#5a2c18"><rect x="3.500" y="3.500" width="7.500" height="7.500" rx="2"/><rect x="13" y="3.500" width="7.500" height="7.500" rx="2"/><rect x="3.500" y="13" width="7.500" height="7.500" rx="2"/><rect x="13" y="13" width="7.500" height="7.500" rx="2"/></g></svg>';
const muiTen=p=>`<u><svg viewBox="0 0 12 12"><path d="${p?'M4 2l4 4-4 4':'M8 2L4 6l4 4'}" fill="none" stroke="#fff4dc" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></u>`;
const nutNgan=(b,ic)=>`<button class="tay30" data-ngan="${b}" aria-label="${b==='modes'?'Mở các chế độ chơi':'Mở đồ, sổ, tiệm'}">${ic}${muiTen(b==='modes')}</button>`;
function nganDong(tru){ root.querySelectorAll('.mo30').forEach(e=>{ if(e!==tru) e.classList.remove('mo30') }) }
function nganBam(b){ const e=$q('.'+b); nganDong(e); e.classList.toggle('mo30'); S_('tap') }
function modesVe(){ const e=$q('.modes'), on=e.querySelector('button.on:not(.tay30)')||e.querySelector('[data-m=home]'), t=e.querySelector('.tay30'); t.innerHTML=on.innerHTML+muiTen(1); nganDong() }
/* nút đang nằm trong ngăn khép thì chỉ vào tay nắm của ngăn */
const troNgan=s=>{ const t=$q(s); if(!t) return null; const n=t.closest('.modes,.side.nut27,.sao30'); return n&&!n.classList.contains('mo30')?n.querySelector('.tay30,.tam30'):t };
/* ---------- ngôi sao 8 cánh: hai hình vuông đan chéo, mỗi cánh một phòng ---------- */
const SAO30=`<svg class="nen30" viewBox="0 0 200 200"><g stroke="#5a2c18" stroke-width="4.5" stroke-linejoin="round"><rect x="38" y="38" width="124" height="124" fill="#ffc93c" transform="rotate(45 100 100)"/><rect x="38" y="38" width="124" height="124" fill="#ffe9bd"/><path d="M100 12.300L187.700 100 100 187.700 12.300 100z" fill="none"/></g><circle cx="100" cy="100" r="50" fill="#fff4dc" stroke="#d9a860" stroke-width="4"/></svg>`;
function saoVe(e){
  const lam=['street'].includes(ZONES[HM.z].id)?'':`<button class="lam30" data-room="${HM.z}" data-go="1" aria-label="Làm việc ở ${ZONES[HM.z].name}">${ICO[ZONES[HM.z].id]}<s>${ICO.s1}</s></button>`, mo=e.classList.contains('mo30');
  e.className='dk rooms sao30'+(mo?' mo30':'');
  e.innerHTML=lam+`<div class="sao31">${SAO30}<div class="canh30" style="--g:${-HM.z*45}deg">${ZONES.map((Z,i)=>`<i class="${i===HM.z?'on':''}" style="--i:${i*45}deg"></i>`).join('')}</div>${ZONES.map((Z,i)=>{ const a=i*TAU/NZ-TAU/4; return `<button class="rm ${i===HM.z?'on':''}" style="--x:${Math.cos(a).toFixed(3)};--y:${Math.sin(a).toFixed(3)}" data-room="${i}" data-t="${Z.name}" aria-label="${Z.name}">${ICO[Z.id]}</button>` }).join('')}<button class="tam30" data-ngan="rooms" aria-label="Chọn phòng">${ICO[ZONES[HM.z].id]}</button></div>`;
}

/* ---------- khung lễ: mỗi khung một kiểu rơi (hè thì bọt bay lên và có tia nắng) ---------- */
const HOA5=(c,g)=>`<svg viewBox="0 0 24 24">${[0,72,144,216,288].map(a=>`<ellipse cx="12" cy="6.500" rx="4" ry="5.500" fill="${c}" transform="rotate(${a} 12 12)"/>`).join('')}<circle cx="12" cy="12" r="2.600" fill="${g}"/></svg>`;
const ROI={
  tet:{n:14,a:[HOA5('#ff9dba','#ffe27a'),HOA5('#ffc93c','#e8742a'),'<svg viewBox="0 0 24 24"><path d="M12 3q8 8 0 18-8-10 0-18z" fill="#ff9dba"/></svg>']},
  sakura:{n:16,a:['<svg viewBox="0 0 24 24"><path d="M12 2q10 9 0 20-10-11 0-20z" fill="#ffc4d8"/></svg>','<svg viewBox="0 0 24 24"><path d="M12 4q8 7 0 16-8-9 0-16z" fill="#ffe3ec"/></svg>',HOA5('#ffb6cf','#fff0b0')]},
  summer:{n:12,len:1,nang:1,a:['<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#fff" fill-opacity=".28" stroke="#fff" stroke-width="1.800"/><path d="M6.500 9q1.500-3.500 5-4" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round"/></svg>']},
  autumn:{n:13,a:['<svg viewBox="0 0 24 24"><path d="M12 1l3 5 5-1-1 5 4 3-5 2 0 5-4-1-2 4-2-4-4 1 0-5-5-2 4-3-1-5 5 1z" fill="#f0a02c"/><path d="M12 6v17" stroke="#a8561c" stroke-width="1.500"/></svg>','<svg viewBox="0 0 24 24"><path d="M3 21C2 9 10 3 21 3c0 11-6 19-18 18z" fill="#ffc93c"/><path d="M3 21L16 8" stroke="#b8741c" stroke-width="1.500"/></svg>','<svg viewBox="0 0 24 24"><path d="M3 21C2 9 10 3 21 3c0 11-6 19-18 18z" fill="#d9622c"/><path d="M3 21L16 8" stroke="#8a3a14" stroke-width="1.500"/></svg>']},
  noel:{n:18,a:['<svg viewBox="0 0 24 24"><path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10M9 3.500l3 3 3-3M9 20.500l3-3 3 3" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg>','<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6" fill="#fff"/></svg>']},
  trungthu:{n:12,len:1,a:['<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#ffd24a" fill-opacity=".28"/><circle cx="12" cy="12" r="5" fill="#fff0a8"/></svg>']}};
function leRoi(id){
  const F=FRAME_ART[id].fall, q=ROI[id]||(F?{n:Math.min(12,F.n),a:[F.html]}:null); if(!q||calm) return ''; const n=SM?Math.ceil(q.n*.6):q.n;
  return `<div class="roi30 ${q.len?'len30':''}">${q.nang?'<b></b><b></b><b></b>':''}${times(n,i=>{ const t=rnd(8,15), s=Math.round(rnd(17,q.len?36:34)); return `<i style="left:${((i+rnd(.1,.9))/n*100).toFixed(1)}%;width:${s}px;height:${s}px;--l:${Math.round(rnd(-90,90))}px;animation-duration:${t.toFixed(1)}s;animation-delay:${(-rnd(0,t)).toFixed(1)}s">${q.a[i%q.a.length]}</i>` })}</div>`;
}
