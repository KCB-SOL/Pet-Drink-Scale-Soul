/* ==========================================================
   PHIÊU LƯU: bản đồ 6 đảo nguyên liệu trên biển mây, rồi con đường 5 chặng trong từng vùng.
   Vùng, tên chặng, hạt giống, nguyên liệu, năng lượng, độ thân, boss: lấy từ DB.maps, DB.mapNodes, DB.region, DB.regionBoss.
   Khác bản gốc (đã duyệt): tự đi 5 chặng thay cho chờ 30 phút, chuyến nào cũng gặp boss (lúc đầu yếu), vùng sau mở khi xong vùng trước.
   ========================================================== */
const AV=DB.maps.slice(0,6), AK=['swords','ba','swords','ba','crown'];
const AD={map:false,on:false,sel:0,at:0,hop:0,busy:false,trip:null,fog:{},hits:[],its:[],len:3300,wid:0};
const dai=()=>HM.on||AD.on;
const avTrips=i=>regState()[AV[i].id].trips, avMo=i=>i===0||avTrips(i-1)>0;
Object.assign(ICO,{
  map:'<svg viewBox="0 0 24 24"><path d="M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3z" fill="#ffe2a8" stroke="#5a2c18" stroke-width="1.600" stroke-linejoin="round"/><path d="M8 3v15M16 6v15" stroke="#5a2c18" stroke-width="1.200"/><path d="M4.500 14q3-5 6-2t6-4" fill="none" stroke="#e8483f" stroke-width="1.800" stroke-dasharray="2 1.600"/><path d="M18 5l3 3M21 5l-3 3" stroke="#e8483f" stroke-width="1.800"/></svg>',
  ba:'<svg viewBox="0 0 24 24"><path d="M7 11Q7 3 12 3t5 8" fill="none" stroke="#5a2c18" stroke-width="2.200"/><path d="M2.500 10h19l-2.500 11h-14z" fill="#e8b46a" stroke="#5a2c18" stroke-width="1.700" stroke-linejoin="round"/><path d="M4 14.500h16M8 10.500l1 10M12 10.500v10M16 10.500l-1 10" stroke="#a8713f" stroke-width="1.400"/></svg>',
  toi:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 5l7 7-7 7"/></svg>',
  xong:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.500" fill="#6fb54a" stroke="#2f6b32" stroke-width="1.600"/><path d="M6.500 12.500l4 4 7.500-8.500" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/></svg>'
});
/* ---------- hình đảo: đất, cây, công trình của từng vùng ---------- */
const inner=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,''), svgImg=(s,w,h)=>'data:image/svg+xml,'+encodeURIComponent(s.replace(/<svg [^>]*?viewBox="([^"]+)"[^>]*>/,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="$1" width="${w}" height="${h}">`));
function islandSVG(i){
  const id=AV[i].id, t=OUT[id], was=TH; TH=t; const bs=[[-78,-16],[62,-22],[-20,-34],[96,4],[-104,12],[-52,24],[70,30],[4,38]].map((b,j)=>`<g transform="translate(${160+b[0]-34} ${120+b[1]-54}) scale(.42)">${inner(bushSVG(j%4+1))}</g>`); TH=was;
  const lm=LM[t.lm](0,0,.62), wide=/thong|dua/.test(t.lm);
  return `<svg viewBox="0 0 320 320">${DEFS}<path d="M18 128Q26 196 84 232 112 250 122 292 138 312 150 286 160 262 182 276 200 290 208 250 280 214 302 128z" fill="${t.g[3]}" stroke="#4a2114" stroke-width="5" stroke-linejoin="round"/>
   <path d="M160 150q120 0 142-22-6 60-58 98-24 18-36 24-6 40-26 26-6-60-22-126z" fill="#2a0c10" opacity=".28"/><path d="M30 158q60 34 126 30t130-34M52 196q50 26 100 18t104-26" stroke="${t.g[1]}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>
   <ellipse cx="160" cy="126" rx="146" ry="62" fill="${t.edge}" stroke="#4a2114" stroke-width="5"/><ellipse cx="160" cy="118" rx="143" ry="58" fill="${t.g[1]}"/><path d="M17 118a143 58 0 01286 0q-60-34-143-34T17 118z" fill="${t.g[0]}" opacity=".8"/>
   ${times(26,k=>el_(160+Math.cos(k*2.4)*132,118+Math.sin(k*2.4)*52,16,9,t.leaf[1+k%3]))}
   <path d="M150 178Q100 150 158 128T168 84" stroke="#fff1cf" stroke-width="15" fill="none" stroke-linecap="round" opacity=".55"/><path d="M150 178Q100 150 158 128T168 84" stroke="${t.g[0]}" stroke-width="9" fill="none" stroke-linecap="round"/>
   ${bs.slice(0,3).join('')}<g transform="translate(${wide?166:172} ${wide?88:92}) scale(${wide?.62:1})">${lm}</g>${bs.slice(3).join('')}</svg>`;
}
const isle=i=>sprite('dao:'+i,islandSVG(i),SM?380:560), mayPic=()=>sprite('mayto','<svg viewBox="0 0 200 200"><path d="M22 138Q2 136 6 114q4-20 28-18Q38 66 72 68q30 2 38 26 28-14 46 6 10 14 6 22 26 4 24 20-2 14-24 12H34q-12 0-12-16z" fill="#fff"/><path d="M22 138q60 16 164 2-2 14-24 14H34q-12 0-12-16z" fill="#c9d8ee"/><path d="M44 108q8-24 32-22" stroke="#e6eefa" stroke-width="7" fill="none" stroke-linecap="round"/></svg>',256);
const matPic=id=>sprite('m:'+id,veNL(id),96);
const avPos=i=>{ const x=[.155,.31,.465,.62,.775,.915][i], lo=i%2===0; return {x:Math.min(W-112,W*x+(port?0:14)),y:H*(lo?.53:.31)+Math.sin(T/1300+i*1.7)*5,k:(lo?1.02:.86)*Math.min(1,W/1120)} };
function mapDraw(ms){
  const c=twc, S0=SC*dpr; c.setTransform(S0,0,0,S0,0,0); AD.hits=[];
  const g=c.createLinearGradient(0,0,0,H); [['#3f97d4',0],['#8fd0ea',.42],['#ffe9b8',.72],['#ffd0a0',1]].forEach(a=>g.addColorStop(a[1],a[0])); c.fillStyle=g; c.fillRect(0,0,W,H);
  c.fillStyle='rgba(255,250,220,.5)'; c.beginPath(); c.arc(W*.86,H*.1,58,0,TAU); c.fill(); c.fillStyle='#fffbe0'; c.beginPath(); c.arc(W*.86,H*.1,38,0,TAU); c.fill();
  const M=mayPic(), bank=(y,v,s,a,n)=>{ c.globalAlpha=a; for(let i=0;i<n;i++){ const w=W+s, x=((i*w/n+T*v)%w)-s*.8, q=s*(.8+i%3*.16); c.drawImage(M,x,y+(i%2)*14-q*.5,q,q) } c.globalAlpha=1 };
  bank(H*.2,.006,190,.55,4); bank(H*.72,.01,300,.6,6);
  /* đường mây nối các đảo */
  for(let i=0;i<5;i++){ const a=avPos(i), b=avPos(i+1), on=avMo(i+1); for(let j=1;j<9;j++){ const t=j/9, x=lerp(a.x,b.x,t), y=lerp(a.y,b.y,t)+20-Math.sin(t*3.14)*34, r=on?6.5:4.5; c.globalAlpha=on?1:.55; c.fillStyle='#4a2114'; c.beginPath(); c.ellipse(x,y+3,r+1.5,r*.6+1.5,0,0,TAU); c.fill(); c.fillStyle=on?'#ffd24a':'#fff'; c.beginPath(); c.ellipse(x,y,r,r*.62,0,0,TAU); c.fill() } } c.globalAlpha=1;
  [1,3,5,0,2,4].forEach(i=>{ const p=avPos(i), s=236*p.k, on=avMo(i), sel=AD.sel===i, id=AV[i].id; const fg=AD.fog[i]==null?(AD.fog[i]=on?0:1):AD.fog[i];
    c.fillStyle='rgba(60,60,110,.16)'; c.beginPath(); c.ellipse(p.x,p.y+s*.78,s*.3,s*.07,0,0,TAU); c.fill();
    if(sel){ c.globalAlpha=.55+.25*Math.sin(T/220); c.drawImage(halo('#ffe27a'),p.x-s*.78,p.y-s*.6,s*1.56,s*1.2); c.globalAlpha=1 }
    c.drawImage(isle(i),p.x-s/2,p.y-s*.42,s,s); if(on||fg<1){ const L=regLevel(id); if(L>=DB.regionBossAt){ const w=34; c.drawImage(pic('crown'),p.x+s*.3,p.y-s*.36,w,w) } }
    if(fg>.01){ c.globalAlpha=fg; [[-.3,-.02,.66],[.28,.03,.62],[-.02,-.2,.7],[-.06,.17,.6]].forEach((m,j)=>{ const d=(1-fg)*s*.7, q=s*m[2]; c.drawImage(M,p.x+(m[0]+Math.sin(T/1700+j+i)*.03)*s+Math.sign(m[0])*d-q/2,p.y+m[1]*s-q/2-d*.2,q,q) }); c.globalAlpha=1 }
    /* biển tên và độ thân */
    const y=p.y+s*.36, n=AV[i].name; c.font='800 19px "Be Vietnam Pro",system-ui,sans-serif'; c.textAlign='center'; const w=c.measureText(n).width+26; c.fillStyle='#5a2c18'; c.beginPath(); c.roundRect?c.roundRect(p.x-w/2-3,y-17,w+6,36,18):c.rect(p.x-w/2-3,y-17,w+6,36); c.fill(); c.fillStyle=sel?'#ffd24a':on?'#fff4dc':'#d9cbb8'; c.beginPath(); c.roundRect?c.roundRect(p.x-w/2,y-14,w,28,14):c.rect(p.x-w/2,y-14,w,28); c.fill(); c.fillStyle='#4a2114'; c.fillText(n,p.x,y+6.500);
    if(on){ const L=regLevel(id); c.fillStyle='rgba(74,33,20,.72)'; c.beginPath(); c.roundRect?c.roundRect(p.x-58,y+20,116,22,11):c.rect(p.x-58,y+20,116,22); c.fill(); for(let j=0;j<5;j++){ c.globalAlpha=j<L?1:.3; c.drawImage(pic('heart'),p.x-51+j*21,y+22,18,18) } c.globalAlpha=1 }
    AD.hits.push({i,x:p.x,y:p.y+s*.08,r:s*.42}) });
  /* đồ của vùng đang chọn */
  if(!AD.busy&&avMo(AD.sel)){ const p=avPos(AD.sel), L=[...AV[AD.sel].seeds,AV[AD.sel].mat], w=L.length*44+16, x=Math.max(w/2+(port?8:226),Math.min(W-w/2-8,p.x)), y=p.y-236*p.k*.42-62-(AD.sel===AD.at?64:0), yy=Math.max(104,y); c.fillStyle='#5a2c18'; c.beginPath(); c.roundRect?c.roundRect(x-w/2-3,yy-29,w+6,58,20):c.rect(x-w/2-3,yy-29,w+6,58); c.fill(); c.fillStyle='#fffbe9'; c.beginPath(); c.roundRect?c.roundRect(x-w/2,yy-26,w,52,17):c.rect(x-w/2,yy-26,w,52); c.fill(); L.forEach((k,j)=>c.drawImage(matPic(k),x-w/2+10+j*44,yy-21,42,42)) }
  const a=avPos(Math.floor(AD.at)), b=avPos(Math.min(5,Math.ceil(AD.at))), t=AD.at%1, s=118, x=lerp(a.x,b.x,t), y=lerp(a.y,b.y,t)-26*lerp(a.k,b.k,t)-Math.sin(t*3.14)*96, br=1+Math.sin(T/330)*.02; if(AD.img){ c.fillStyle='rgba(60,14,24,.35)'; if(!t){ c.beginPath(); c.ellipse(x,y+6,30,9,0,0,TAU); c.fill() } c.save(); c.translate(x,y+12); if(AD.lat) c.scale(-1,1); c.drawImage(AD.img,-s/2,-s*.93*br,s,s*br); c.restore() }
  bank(H*.98,.02,330,.95,6);
}
const adSprite=()=>AD.img=sprite('me:'+S.pet.id+S.pet.form+macKey(),petSVG(S.pet,'happy','av'),260);
function mapScreen(){ AD.map=true; AD.busy=false; adSprite(); root.classList.add('thap'); let i=5; while(i>0&&!avMo(i)) i--; if(!AD.vao){ AD.vao=1; AD.sel=AD.at=0 } mapSign(); mapGo() }
const mapGo=()=>{ const b=$q('.pick25 .go'); if(b){ b.innerHTML=ICO.toi; b.setAttribute('aria-label','Đi vào vùng') } };
function mapSign(){ const v=Math.round(S.pet.care.energy), e=$q('.sign'), m=AV[AD.sel]; e.innerHTML=ICO.loft+`<b>${v}</b><button data-h="vung" aria-label="Chuyện vùng này">${ICO.so}</button><button data-h="luot" aria-label="Lượt đi">${ICO.luot34}<b>${advState().passes}</b></button>`+(S.drink?`<span class="ly27">${lySVG(baseId(S.drink))}</span>`:''); e.classList.toggle('het25',v<20); e.dataset.t='Năng lượng của pet'; e.dataset.d='Mỗi chuyến tốn 12, cần ít nhất 20. Cho pet ngủ ở gác để hồi.' }
async function mapTap(i){
  if(AD.busy) return; if(i===AD.sel){ if(avMo(i)) return avGo(); }
  if(!avMo(i)){ S_('nav'); for(let n=0;n<3;n++){ await tw(AD.fog,{[i]:.72},90); await tw(AD.fog,{[i]:1},120) } return }
  AD.sel=i; AD.busy=true; S_('tap'); mapSign(); while(AD.at!==i){ const n=AD.at+Math.sign(i-AD.at), at=AD.at; AD.lat=n<at; await tw(AD,{at:n},380,'io'); AD.at=n } AD.lat=false; AD.busy=false;
}
/* ---------- vào vùng ---------- */
const ri_=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
/* đồ nhặt được của một chuyến: đúng tỉ lệ của finishTrip() trong bản gốc */
function rollTrip(i){
  const m=AV[i], seeds={}, L=[]; m.seeds.forEach(s=>{ if(Math.random()<.75){ const n=ri_(1,3); for(let j=0;j<n;j++) L.push(s) } }); for(let j=ri_(1,3);j>0;j--) L.push(m.mat); L.sort(()=>Math.random()-.5); while(L.length<2) L.push('xu');
  const h=Math.ceil(L.length/2), names=[...(DB.critters[m.feature])].filter(n=>QUAI[n]).sort(()=>Math.random()-.5);
  return {i,id:m.id,step:0,done:0,x:120,items:{1:L.slice(0,h).map(k=>({k})),3:L.slice(h).map(k=>({k}))},foes:{0:quaiFoe(names[0],.96),2:quaiFoe(names[1],1.06),4:null},bag:{},coin:Math.round(ri_(18,34)*perkOf('coin'))};
}
async function avGo(){
  if(AD.busy||fighting) return; const i=AD.sel; if(!avMo(i)) return; const co=AD.trip&&AD.trip.i===i; if(!co&&!S.thu&&advState().passes<1){ S_('nav'); VH.luot(); return } if(!co&&S.pet.care.energy<20&&!S.thu){ S_('nav'); const e=$q('.sign'); e.classList.remove('lac25'); void e.offsetWidth; e.classList.add('lac25'); return }
  AD.busy=true; const id=seq; if(!co){ if(!S.thu) advState().passes--; S.pet.care.energy=clamp(S.pet.care.energy-12); AD.trip=rollTrip(i) } S_('nav'); await fade(1); if(seq!==id){ fade(0); return } setMode('road'); fade(0);
}
/* ---------- đồ dựng dọc đường, theo tên từng chặng ---------- */
const nha=(m,t,o='')=>V(220,210,bx(30,96,160,110,4,m)+bx(30,96,160,110,4,'url(#cy)')+times(6,i=>bx(34+i*27,96,2.5,110,0,'#4a2114','opacity=".22"'))+`<path d="M8 102L110 22l102 80z" fill="${t}" stroke="#4a2114" stroke-width="5" stroke-linejoin="round"/><path d="M110 22l102 80h-44z" fill="#2a0c10" opacity=".22"/>`+bx(84,138,52,68,5,'#4a2a1c')+bx(90,144,40,62,3,'#7a4a2c')+o);
const khoiNha=x=>`<g fill="#fff" opacity=".85">${el_(x,14,15,12,'#fff')}${el_(x+16,-6,19,14,'#fff')}${el_(x+38,-26,15,11,'#fff')}</g>`;
const DO={
  cong:()=>[V(230,220,bx(24,60,18,158,4,'#8a5a34')+bx(188,60,18,158,4,'#8a5a34')+`<path d="M4 62Q115 10 226 62l-10 18Q115 34 14 80z" fill="#c9602c" stroke="#4a2114" stroke-width="4"/>`+bx(60,72,110,30,6,'#ffe2a8','stroke="#4a2114" stroke-width="3"')+`<g transform="translate(98 70) scale(1.400)">${inner(ICO.leaf).replace(/16/g,'16')}</g>`),230,220],
  rao:()=>[V(300,80,times(7,i=>`<path d="M${8+i*42} 80V18l9-12 9 12v62z" fill="${i%2?'#c98a52':'#b57c40'}" stroke="#4a2114" stroke-width="2.500"/>`)+bx(0,36,300,9,3,'#a8713f')+bx(0,58,300,9,3,'#a8713f')),300,80],
  phoi:()=>[V(260,120,times(2,k=>`<g transform="translate(${k*124} ${k*14})">${bx(20,56,8,50,0,'#6a3f28')}${bx(104,56,8,50,0,'#6a3f28')}${el_(66,56,66,24,'#8a4f22')}${el_(66,51,62,21,'#ecc27c')}${times(30,i=>el_(66+Math.cos(i*2.4)*(i%6+2)*7,50+Math.sin(i*2.4)*(i%6+2)*2.300,5,3.500,['#d9362c','#7a4526','#8f5630'][i%3]))}</g>`)),260,120],
  xat:()=>[nha('#c98a52','#8a4a2a',khoiNha(168)+bx(156,18,18,40,2,'#6d5a50')+`<circle cx="40" cy="160" r="38" fill="none" stroke="#6a3f28" stroke-width="9"/>${times(6,i=>`<path d="M40 160v-38" stroke="#6a3f28" stroke-width="6" transform="rotate(${i*60} 40 160)"/>`)}`),220,210],
  rong:()=>[V(240,240,`<g transform="translate(120 196) scale(1.750)">${LM.rong(0,0,1)}</g>`),210,240],
  uom:()=>[V(270,120,`<path d="M10 118V50Q135-30 260 50v68" fill="#e8f7ff" opacity=".55" stroke="#8fb0c4" stroke-width="5"/>`+bx(24,84,222,12,3,'#a8713f')+times(8,i=>bx(30+i*27,68,20,18,4,'#c9602c')+`<path d="M${40+i*27} 68v-16q-14 0-14-12 14 0 14 12 0-14 14-14 0 14-14 14" fill="#5fae4e" stroke="#2f6b32" stroke-width="2"/>`)),270,120],
  thong:()=>[V(280,260,`<g transform="translate(140 222) scale(1.250)">${LM.thong(0,0,1)}</g>`),280,260],
  dinh:()=>[V(180,230,`<path d="M0 230Q30 120 90 110t90 120z" fill="#8a7a6a" stroke="#4a2114" stroke-width="4"/><path d="M60 122q24-16 58-4l-12 20-16-8-14 12z" fill="#fff"/>`+bx(86,18,8,100,2,'#6a3f28')+`<path d="M94 20h64l-16 20 16 20H94z" fill="#e8483f" stroke="#4a2114" stroke-width="3"/><g transform="translate(102 24) scale(2)">${inner(ICO.star)}</g>`),180,230],
  rang:()=>[nha('#e0b98c','#a8452c',khoiNha(170)+bx(158,20,20,46,2,'#8a4a3a')+`<g transform="translate(6 128)">${bx(0,40,64,38,5,'#59606a')}${el_(32,32,32,30,'#c9743a','stroke="#4a2114" stroke-width="4"')}${el_(32,32,16,15,'#ffb45a')}${times(5,i=>el_(24+i*4,28+i%3*5,3,4,'#5a2c18'))}</g>`),220,210],
  sao:()=>[nha('#e8cf9a','#7a8a3a',khoiNha(60)+`<g transform="translate(150 150)">${bx(6,26,54,32,4,'#8a5a4a')}${el_(33,28,38,13,'#3f3a3a')}${el_(33,25,32,9,'#6fa548')}${times(8,i=>el_(14+i*5,24+i%2*3,5,3,'#8fc45a'))}</g>`),220,210],
  cothu:()=>[V(300,330,`<path d="M128 330q14-70 2-130-26-26-44-60l16-8q18 30 40 44 0-50-10-86h20q10 40 8 84 24-20 44-54l16 10q-18 44-50 70-4 70 16 130z" fill="#8a5a34" stroke="#4a2114" stroke-width="5"/>`+[[70,120,62],[230,112,64],[150,66,76],[104,82,56],[204,70,56],[150,128,50]].map((a,i)=>el_(a[0],a[1],a[2],a[2]*.72,['#2f6b32','#3a7d33','#4a9a3c','#3f8a38','#55a040','#6db348'][i])).join('')+times(22,i=>`<path d="M0 0q-9-10 0-20 9 10 0 20z" fill="${i%2?'#a5d86a':'#7cc455'}" transform="translate(${36+i*47%230} ${40+i*31%110}) rotate(${i*50})"/>`)+times(3,i=>`<path d="M${84+i*62} ${150+i%2*14}v26" stroke="#4a2114" stroke-width="2"/>`+el_(84+i*62,184+i%2*14,9,12,'#e8483f','stroke="#ffd24a" stroke-width="3"'))),290,320],
  do:()=>[V(280,130,bx(0,58,130,12,3,'#a8713f')+times(4,i=>bx(10+i*34,62,8,66,0,'#6a3f28'))+`<path d="M130 86h146q-14 36-40 36h-74q-22 0-32-36z" fill="#8a5a34" stroke="#4a2114" stroke-width="4"/><path d="M130 86h146l-4 10H134z" fill="#c98a52"/>`+times(6,i=>el_(160+i*17,82-i%2*6,12,11,['#3f8a42','#c9782c','#ffb52e'][i%3],'stroke="#4a2114" stroke-width="2"'))),280,130],
  dua:()=>[V(280,240,`<g transform="translate(140 214) scale(1.250)">${LM.dua(0,0,1)}</g>`),280,240],
  u:()=>[V(270,130,times(3,i=>bx(6+i*88,46,80,78,5,'#a8653a','stroke="#4a2114" stroke-width="3.500"')+times(3,j=>bx(10+i*88,56+j*22,72,3,0,'#5a2c18','opacity=".5"'))+`<path d="M${8+i*88} 48q38-30 76 0z" fill="#5fae4e" stroke="#2f6b32" stroke-width="3"/>`+times(4,j=>el_(24+i*88+j*14,38-j%2*5,8,6,j%2?'#c9782c':'#8a4a2a'))+`<path d="M${40+i*88} 18q-8-8 0-18M${54+i*88} 16q-8-8 0-18" stroke="#fff" stroke-width="4" fill="none" opacity=".75" stroke-linecap="round"/>`)),270,130],
  choi:()=>[V(200,240,bx(34,120,9,118,0,'#6a3f28')+bx(156,120,9,118,0,'#6a3f28')+`<path d="M38 230l122-96M160 230L38 134" stroke="#8a5a34" stroke-width="6"/>`+bx(24,112,152,14,3,'#a8713f')+bx(36,70,128,46,3,'#e8cf9a')+`<path d="M8 74L100 10l92 64z" fill="#c98a2e" stroke="#4a2114" stroke-width="4"/><g transform="translate(74 66)">${el_(14,34,13,13,'#ff9427','stroke="#4a2114" stroke-width="2"')}${el_(38,34,13,13,'#ffb52e','stroke="#4a2114" stroke-width="2"')}${el_(26,18,13,13,'#ff9427','stroke="#4a2114" stroke-width="2"')}</g>`),200,240],
  kho:()=>[nha('#cfe6f2','#4f8fc4',`<g transform="translate(152 116)" stroke="#fff" stroke-width="5" stroke-linecap="round">${times(3,i=>`<path d="M16 0v36" transform="rotate(${i*60} 16 18)"/>`)}</g>`+el_(52,140,14,14,'#fff')+`<path d="M52 140l7-7" stroke="#e8483f" stroke-width="4"/>`),220,210],
  kinh:()=>[V(260,180,`<path d="M10 178V76Q130-34 250 76v102z" fill="#e8f7ff" opacity=".75" stroke="#7a9ab0" stroke-width="6"/>`+times(4,i=>`<path d="M${58+i*48} ${[40,14,14,40][i]}V178" stroke="#8fb0c4" stroke-width="4"/>`)+`<path d="M10 100h240" stroke="#8fb0c4" stroke-width="4"/>`+times(7,i=>el_(32+i*33,150,20,18,i%2?'#4a9a4c':'#5fb060')+el_(28+i*33,154,5,6,'#f0324f')+el_(40+i*33,146,5,6,'#f0324f'))+`<path d="M40 96L92 26h22L56 120z" fill="#fff" opacity=".6"/>`),260,180],
  dau:()=>[V(300,80,bx(0,46,300,32,8,'#6b3d24')+bx(0,42,300,14,7,'#e8eef0')+times(10,i=>el_(18+i*29,34,18,16,i%2?'#3f8a42':'#55a84e')+`<path d="M${10+i*29} 48q7-9 14 0-2 13-7 15-6-2-7-15z" fill="#f0324f" stroke="#8a1424" stroke-width="1.500"/>`)),300,80],
  bacha:()=>[V(280,130,`<path d="M0 130Q60 20 140 24t140 106z" fill="#3f9a6a"/>`+times(30,i=>`<path d="M0 0q-16-5-15-19 14 0 15 19zM0 0q16-5 15-19-14 0-15 19z" fill="${['#5fc78c','#8ff0b8','#4ab07a'][i%3]}" transform="translate(${26+i*47%230} ${126-Math.sin((26+i*47%230)/280*3.140)*(i%4)*22})"/>`)),280,130]
};
const CHANG={caonguyen:['cong','rao','phoi','xat','rong'],doisuong:['cong','uom','thong','dinh','rang'],doitra:['cong','rao','sao','rao','cothu'],mietvuon:['do','dua','u','rach','choi'],vuoncam:['cong','rao','choi','rao','kho'],thunglung:['cong','kinh','dau','bacha','suoi']};
const AX=i=>420+i*620, roadZ=x=>34+58*Math.sin((x-420)/620*Math.PI+.9), stopZ=i=>roadZ(AX(i));
function roadCv(t){
  const n=SM?1650:2200, c=document.createElement('canvas'), O=520, k=n/(AD.len+O*2), D=460, hz=SM?.5:.66; c.width=n; c.height=Math.round(D*hz); const g=c.getContext('2d'), X=x=>(x+O)*k, Z=z=>(z+200)*hz;
  const line=(w,s,dy=0)=>{ g.strokeStyle=s; g.lineWidth=w*hz; g.lineCap='round'; g.lineJoin='round'; g.beginPath(); for(let x=-O-20;x<=AD.len+O+20;x+=30) g.lineTo(X(x),Z(roadZ(x)+dy)); g.stroke() };
  line(128,'rgba(44,10,18,.28)',8); line(116,t.leaf[1]); line(104,t.g[3]); line(94,hx(t.g[0],'#ffe9c0',.35)); line(40,'rgba(255,255,255,.18)',-8);
  for(let i=0;i<420;i++){ const x=rnd(-O,AD.len+O), z=roadZ(x)+rnd(-42,42); g.fillStyle=pick(t.grit); g.beginPath(); g.ellipse(X(x),Z(z),rnd(2,7)*k,rnd(1.5,4)*hz,0,0,TAU); g.fill() }
  for(let i=0;i<150;i++){ const x=rnd(-O,AD.len+O), z=roadZ(x)+(i%2?1:-1)*rnd(50,64); g.fillStyle=pick(t.leaf); g.beginPath(); g.ellipse(X(x),Z(z),rnd(8,20)*k,rnd(4,9)*hz,0,0,TAU); g.fill() }
  for(let i=0;i<5;i++){ const e=(r,s)=>{ g.fillStyle=s; g.beginPath(); g.ellipse(X(AX(i)),Z(stopZ(i)),r*k,r*.62*hz,0,0,TAU); g.fill() }; e(112,'rgba(44,10,18,.35)'); e(104,'#8a5a34'); e(97,'#ecc27c'); e(82,i===4?'#ffb52e':'#f8dfa8'); e(74,'#ecc27c') }
  return c;
}
const imb=(src,w,h,x,z,y=0,cls='')=>{ const e=pl(w,h,`translate3d(${x-w/2}px,${F0()-y-h}px,${z}px)`,'none',`<img src="${src}" alt="" style="display:block;width:100%;height:100%" draggable="false">`,cls); e.x_=x; return e };
function roadScene(){
  const tr=AD.trip, t=TH; wipe(); HM.tub&&HM.tub.remove(); bushes=[]; LIGHTS=[]; const G=ground(true), L=AD.len; world1.append(flat(G.c,L/2,F0(),G.z0+G.L/2,G.w*1.9,G.L,G.N,G.N));
  const R=roadCv(t); world1.append(flat(R,L/2,F0()-.8,30,L+1040,460,R.width,R.height));
  const src=times(0,()=>'')||[1,2,3].map(i=>svgImg(bushSVG(i),320,272)), crop=AV[tr.i].seeds.map(s=>svgImg(plantSVG(s,100),260,340)); let s=7; const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let x=-420,i=0;x<L+420;x+=190,i++){ imb(src[i%3],200,170,x+r()*60,-620-r()*120); if(i%2) imb(src[(i+1)%3],180,153,x+r()*50,-400-r()*70) }
  /* luống cây đặc sản của vùng */
  for(let x=-300,i=0;x<L+300;x+=118,i++){ if([0,1,2,3,4].some(j=>Math.abs(x-AX(j)-20)<190)) continue; const k=crop[Math.floor(i/5)%crop.length]; imb(k,130,170,x+r()*16,-190-r()*24); if(i%2) imb(k,130,170,x+50,-300) }
  const water=(x,w)=>{ const e=flr(x-w/2,F0()-1.6,330,w,1500,'linear-gradient(90deg,#d9c08a 0 5%,#7fd0e8 9% 24%,#4aa8d0 46% 62%,#8fdcf0 88% 92%,#d9c08a 95%)'); e.x_=x; const b=flr(x-w/2-20,F0()-3,roadZ(x)+58,w+40,112,'repeating-linear-gradient(90deg,#c98a52 0 24px,#8a5a34 24px 28px)'); b.x_=x };
  CHANG[tr.id].forEach((k,i)=>{ const x=AX(i); if(k==='rach'||k==='suoi'){ water(x+215,170); if(k==='suoi') for(const q of [[-60,-150,60],[40,-210,84],[70,-120,46]]) imb(svgImg(V(100,70,`<path d="M4 70Q0 20 40 8q50-8 56 62z" fill="#a8a4ac" stroke="#4a2114" stroke-width="4"/><path d="M20 30q14-14 34-14" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".6"/>`),200,140),q[2]*1.4,q[2],x+215+q[0],q[1]); imb(svgImg(DO.choi()[0],400,480),180,216,x-20,-170); return }
    if(k==='do') water(x+190,260); const d=DO[k](); blob(x,-150,d[1]*.8,70); imb(svgImg(d[0],d[1]*2,d[2]*2),d[1],d[2],x+(k==='do'?90:0),-160);
    if(k==='rao'){ const c=crop[(i>>1)%crop.length]; for(let j=-2;j<3;j++) imb(c,150,196,x+j*66,-205) } });
  for(const i of [0,2,4]){ const x=AX(i)+126; imb(svgImg(LANTERN(),100,500),50,250,x,-90); LIGHTS.push({x,y:F0()-219,z:-90,r:180,a:1},{x,y:F0(),z:-60,r:220,a:.6,f:.34}) }
  for(let x=150;x<L;x+=310) imb(src[1],96,82,x+r()*90,210+r()*20);
  AD.co=[0,1,2,3,4].map(i=>{ const e=imb('',58,96,AX(i)-112,stopZ(i)-30); e.classList.add('co25'); return e }); coVe();
  for(const k of ['A','B']) world1.append(U[k].sh,U[k].co);
  AD.its=[]; for(const n of [1,3]) if(n>=tr.step) tr.items[n].forEach((it,j)=>{ if(it.ok) return; const N=tr.items[n].length, x=AX(n)+(N===1?150:lerp(-250,250,j/(N-1))), z=stopZ(n)+(j%2?-62:44), e=imb(svgImg(it.k==='xu'?ITEM.coin:itemIcon(it.k),180,180),84,84,x,z,6,'nhat25'); hot(e,'nhat'+n+'_'+j); blob(x,z-2,60,24); AD.its.push({n,j,it,x,z,e}) });
  AD.fo={}; for(const n of [0,2,4]) if(n>=tr.step&&!(n<tr.done)){ const f=foeOf(n), b=n===4, w=b?300:210, e=imb(svgImg(petSVG(f,'ok','rd'+n,b?{industrial:true}:null),w*2,w*2),w,w,AX(n)+(b?96:86),stopZ(n)-34,-(w*.07),'quai25'); hot(e,'quai'+n); blob(AX(n)+(b?96:86),stopZ(n)-34,w*.5,40); AD.fo[n]=e }
  AD.all=[...world1.children].filter(e=>e.x_!=null); roadCull();
}
const foeOf=n=>{ const t=AD.trip; return t.foes[n]||(t.foes[n]=makeRegionFoe(t.id)) };
/* cọc báo từng chặng: hình việc phải làm, xong thì thành dấu tích */
function coVe(){ const t=AD.trip; AD.co.forEach((e,i)=>{ const k=i<t.done?'xong':AK[i]; if(e.k_===k) return; e.k_=k; e.firstChild.src=svgImg(V(58,96,bx(25,44,8,52,2,'#6a3f28')+`<circle cx="29" cy="28" r="26" fill="${i<t.done?'#e6f5d0':i===4?'#ffd24a':'#fff4dc'}" stroke="#5a2c18" stroke-width="4"/><g transform="translate(11 10) scale(1.500)" color="#5a2c18" ${k==='swords'?'fill="none" stroke="#5a2c18" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"':''}>${inner(ICO[k])}</g>`),116,192) }) }
function roadCull(){ const r=W/2*1.5+260; (AD.all||[]).forEach(e=>{ const v=Math.abs(e.x_-cam.x)<r?'':'none'; if(e.style.display!==v) e.style.display=v }) }
function roadOpen(){
  const t=AD.trip; AD.on=true; AD.busy=false; AD.wid++; root.classList.add('duong'); TH=OUT[t.id]; backdrop(); roadScene(); const u=U.A; U.B.pet=null; U.B.el.style.display='none'; U.B.sh.style.opacity=0; setPet('A',S.pet,.86); Object.assign(u,{gy:0,face_:1,x:t.x,z:roadZ(t.x),y:0}); Object.assign(cam,home,{x:Math.max(W*.42,Math.min(AD.len-W*.42,t.x))}); roadDock();
  if(t.x<200||t.done>t.step){ const L=t.x<200&&!t.done&&keVung(t.id); if(L){ AD.busy=true; const sq=seq; setTimeout(()=>{ if(seq===sq) L(()=>{ if(seq===sq) roadNext(120) }) },500) } else roadNext(420) }
}
function roadDock(){
  const t=AD.trip, L=Object.entries(t.bag); $q('.pick25').classList.remove('off'); $q('.pick25').innerHTML=`<div class="gio25">${ICO.ba}${L.map(([k,n])=>`<span>${k==='xu'?ITEM.coin:veNL(k)}<b>${n}</b></span>`).join('')}</div>`+(t.done>=5?'':`<button class="go" aria-label="${t.step%2?'Nhặt đồ':'Đánh'}">${AD.busy?ICO.toi:t.step%2?ICO.ba:ICO.swords}</button>`);
  const e=$q('.sign'); e.innerHTML=[0,1,2,3,4].map(i=>`<i class="${i<t.done?'xg':i===t.step?'dg':''}">${ICO[i<t.done?'xong':AK[i]]}</i>`).join(''); e.dataset.t=AV[t.i].name; e.dataset.d=DB.mapNodes[t.id][t.step][2];
}
async function roadWalk(x,z){
  const u=U.A, id=++AD.wid, sq=seq; x=Math.max(60,Math.min(AD.len-60,x)); u.face_=x>=u.x?1:-1;
  while(Math.hypot(x-u.x,z-u.z)>4&&AD.wid===id&&AD.on){ const far=Math.abs(x-u.x), d=Math.hypot(x-u.x,z-u.z), st=far>700?190:far>260?130:78, q=Math.min(1,st/d), nx=lerp(u.x,x,q), nz=far>st*1.2?lerp(u.z,roadZ(nx),.7):lerp(u.z,z,q); tw(u,{y:-28,sx:.95,sy:1.07},85).then(()=>tw(u,{y:0,sx:1.07,sy:.93},85,'in')); await tw(u,{x:nx,z:nz},175,'lin'); if(Math.random()<.5) dust(u,1) }
  if(AD.wid!==id||!AD.on||seq!==sq) return false; AD.trip.x=u.x; tw(u,{sx:1,sy:1},120); u.face_=1; return true;
}
/* tự đi tới chặng kế */
async function roadNext(wait=0){
  const t=AD.trip, sq=seq; if(t.done>t.step) t.step=Math.min(4,t.done); AD.busy=true; roadDock(); await sleep(wait); if(seq!==sq) return; const n=t.step, ok=await roadWalk(AX(n)-(n%2?0:86),stopZ(n)+8); if(seq!==sq) return; AD.busy=false; roadDock(); if(!ok) return;
  if(n%2===0){ const e=AD.fo[n]; face(U.A,'sad'); S_(n===4?'crit':'nav'); add({k:'num',x:U.A.x,y:-TRAY-U.A.h-34,z:U.A.z+20,vy:-30,txt:'!',c:'#ff5a4a',s:64,life:700}); if(e){ e.classList.add('gam25') } tw(U.A,{y:-46},120).then(()=>tw(U.A,{y:0},130,'in')); await sleep(600); if(seq===sq) face(U.A,'ok') }
  else { S_('mem'); AD.its.filter(q=>q.n===n&&!q.it.ok).forEach((q,i)=>add({img:pic('star'),x:q.x,y:-60,z:q.z+10,vy:-50,s:30,grow:1,life:800,t:-i*90})) }
}
async function pickUp(q){
  if(AD.busy||q.it.ok||q.n!==AD.trip.step) return; const t=AD.trip, sq=seq, u=U.A; if(!await roadWalk(q.x-34,q.z+6)||q.it.ok) return; q.it.ok=true; q.e.style.visibility='hidden'; const k=q.it.k; const nh=1+(Math.random()<shopPerks().trip); t.bag[k]=(t.bag[k]||0)+nh; if(nh>1) num(u,'×2','#ffe27a',34); S_('coin');
  const img=k==='xu'?sprite('xu',ITEM.coin,96):matPic(k); add({img,s:62,life:620,path:(p,e)=>{ p.x=lerp(q.x,u.x,E.io(e)); p.z=q.z+12; p.y=-50-Math.sin(Math.PI*e)*130-e*40 }}); burst({x:q.x,y:-40,z:q.z},pic('leaf'),6,170,18); face(u,'happy'); tw(u,{y:-44},130).then(()=>tw(u,{y:0},130,'in')); num(u,'+1','#ffd93b',34); roadDock();
  if(t.items[q.n].every(i=>i.ok)){ t.done=q.n+1; coVe(); ring(AX(q.n),stopZ(q.n),'#ffe27a',150,600,14); await sleep(620); if(seq!==sq) return; await gocMoi(t); if(seq!==sq) return; face(u,'ok'); roadNext(200) } else { await sleep(300); if(seq===sq) face(u,'ok') }
}
/* nút tròn: chặng nhặt đồ thì nhặt hộ hết, chặng quái thì vào trận */
async function roadGo(){
  if(AD.busy||!AD.on) return; const t=AD.trip, sq=seq; if(t.step%2){ for(const q of AD.its.filter(q=>q.n===t.step&&!q.it.ok)){ await pickUp(q); if(seq!==sq) return } return }
  if(Math.abs(U.A.x-AX(t.step))>260) return roadNext(); return roadFight();
}
/* boss yếu ở chuyến đầu, đủ sức khi vùng đạt cấp cao nhất */
const bossK=id=>.7+.3*Math.min(1,regLevel(id)/DB.regionBossAt);
async function roadFight(){
  if(AD.busy||fighting) return; AD.busy=true; const id=seq, t=AD.trip, n=t.step, foe=foeOf(n), b=foe._boss; AD.wid++; await fade(1); if(seq!==id){ fade(0); return } AD.on=false; root.classList.remove('duong'); homeCam(); scene();
  putFoe(foe,b?1.42:1.04); setPet('A',S.pet); plate('a',S.pet); full(); fade(0); const k=b?bossK(t.id):1; if(b){ await truocBoss('v:'+t.id,foe); if(seq!==id) return }
  const won=(await B.run(battleLive(S.pet,foe,truocTran(b?{mult:t.id==='doitra'?1.55:1.4}:{}),b?{mech:b.mech,mechP:b.mechP,mult:b.mult*k,name:b.name,bossSkill:DB.bossSkills[b.name]||null}:{ai:.45+.06*regLevel(t.id)})))==='A';
  sauTran(won); if(won){ t.done=n+1; const c=n===0?Math.floor(t.coin*.3):n===2?Math.floor(t.coin*.3):t.coin-2*Math.floor(t.coin*.3); t.bag.xu=(t.bag.xu||0)+c; if(n<4) lootShow([[ITEM.coin,c]]) }
  await sleep(won?(n<4?1700:900):1300); if(seq!==id) return; if(won&&n===4){ await roadEnd(id); return } await fade(1); if(seq!==id){ fade(0); return } setMode('road'); fade(0);
}
/* hết đường: cất đồ vào kho, cộng độ thân, gặp pet hoang đúng tỉ lệ gốc */
async function roadEnd(id){
  const t=AD.trip, inv=invOf(), i=t.i, lv=regLevel(t.id), mo=i<5&&!avMo(i+1); S.mats=S.mats||{}; Object.entries(t.bag).forEach(([k,n])=>{ if(k==='xu') S.coin+=n; else if(DB.seedById[k]) inv.seeds[k]=(inv.seeds[k]||0)+n; else S.mats[k]=(S.mats[k]||0)+n });
  const gd=gearDropRoll('trip',false); exp34(8+ri_(...DB.adv.encounters)); inv.expSeed+=ri_(1,2); S.pet.bond=clamp(S.pet.bond+1); regState()[t.id].boss++; const rg=regAfterTrip(t.id,[]); const hg=hoang34(rg); evTick('trip'); fulfilWish('trip'); lifeAdd('trip','Đi '+AV[i].name);
  lootShow([...Object.entries(t.bag).map(([k,n])=>[k==='xu'?ITEM.coin:veNL(k),n]),...(gd?[[gearArt(gd),1]]:[]),...(hg?[hg]:[]),...(rg.level>lv?[[ICO.heart,1]]:[])]); AD.trip=null; S_('levelup');
  await sleep(2900); if(seq!==id) return; if(mo) AD.fog[i+1]=1; await fade(1); if(seq!==id){ fade(0); return } setMode('adv'); fade(0); if(mo){ AD.busy=true; await sleep(500); if(seq!==id+1) return; S_('levelup'); await tw(AD.fog,{[i+1]:0},1300,'io'); AD.busy=false; await mapTap(i+1) }
}
function roadTick(ms){
  if((AD.ct=(AD.ct||0)+ms)>120){ AD.ct=0; roadCull() } const u=U.A, t=AD.trip, tx=Math.max(W*.42,Math.min(AD.len-W*.36,u.x+(t.step%2?0:W*.07))); cam.x+=(tx-cam.x)*Math.min(1,ms/300);
}
function roadTap(k,p){
  if(AD.busy&&!k) return; if(k&&k.startsWith('nhat')){ const [n,j]=k.slice(4).split('_'), q=AD.its.find(q=>q.n===+n&&q.j===+j); if(q) pickUp(q); return } if(k&&k.startsWith('quai')){ if(+k.slice(4)===AD.trip.step) roadGo(); return }
  if(AD.busy) return; const f=floorAt(p.x,p.y); if(f.z>-120&&f.z<260){ const x=Math.min(f.x,AX(AD.trip.step)+(AD.trip.step%2?210:-70)); ring(x,Math.min(130,Math.max(-40,f.z)),'#fff3cf',40,360,6); roadWalk(x,Math.min(130,Math.max(-40,f.z))) }
}
