/* ==========================================================
   CẢNH: 6 vùng nguyên liệu ngoài trời + 11 chặng tháp trong nhà máy.
   Mỗi cảnh chỉ là một bảng màu và một vật trang trí, dùng chung một cách dựng.
   ========================================================== */
const OUT={
  caonguyen:{sky:['#4fa6d8','#a9dcd9','#ffe2a6','#ffb98a'],h:['#c39ab8','#a583ad','#7fa25e','#5f8c4a','#5b8a42'],tree:['#3f7a3c','#4f8f42','#376b38'],strip:'#8f5a34',edge:'#a5613a',
    g:['#e9a878','#cf7447','#b9552f','#8a3a22'],disc:'rgba(222,132,84,.9)',fur:['rgba(110,38,20,.24)','rgba(255,190,130,.2)'],grit:['rgba(100,34,18,.35)','rgba(255,205,150,.32)','rgba(140,60,34,.5)'],leaf:['#2f6b3a','#418a42','#66ad4c','#a5d264'],fruit:['#d9362c','#ffc0a0',5],lm:'rong',amb:['leaf','bean']},
  doisuong:{sky:['#7fa9c9','#c3d9de','#eee9dc','#f3d9c4'],h:['#b9c3d6','#9fb0c4','#7f9f8c','#648a74','#4f7d62'],tree:['#3a6b52','#4a7f5e','#315c48'],strip:'#7a6248',edge:'#8a6a4a',
    g:['#cdb89a','#ab8660','#8d6745','#644630'],disc:'rgba(190,156,116,.9)',fur:['rgba(70,44,24,.24)','rgba(240,220,180,.18)'],grit:['rgba(70,44,24,.35)','rgba(245,230,200,.3)','rgba(100,120,80,.4)'],leaf:['#23573f','#33754f','#549663','#93c07c'],fruit:['#c93a3a','#ffc9b5',4.5],lm:'thong',amb:['leaf','leaf'],fog:1},
  doitra:{sky:['#63b7d6','#b5e3d4','#f4f2b8','#ffdf9a'],h:['#a9c9b4','#8cb898','#8fbf62','#6fa548','#5f9a40'],tree:['#4a8a3a','#61a346','#3d7834'],strip:'#7f7a3c',edge:'#8d8a44',
    g:['#d9d08a','#b3a655','#8f8a42','#63662e'],disc:'rgba(214,200,132,.85)',fur:['rgba(60,80,20,.26)','rgba(240,240,170,.2)'],grit:['rgba(70,80,30,.35)','rgba(250,245,190,.3)','rgba(90,110,40,.4)'],leaf:['#3a7d33','#55a03d','#83c455','#c3ea82'],fruit:null,lm:'choi',amb:['leaf','leaf']},
  mietvuon:{sky:['#39a5cf','#9fe0dc','#ffeaa8','#ffc77e'],h:['#a7cbc4','#7fb8b0','#6fae7a','#4e9460','#4b8f4a'],tree:['#2f7d4a','#469653','#276b3f'],strip:'#8c7442',edge:'#a08550',
    g:['#ead9a6','#cfae6c','#b08a4c','#7d5c30'],disc:'rgba(232,208,150,.9)',fur:['rgba(90,60,20,.18)','rgba(255,240,190,.2)'],grit:['rgba(100,70,30,.3)','rgba(255,245,210,.35)','rgba(90,130,70,.4)'],leaf:['#1f6b45','#2f8a52','#5cb060','#a4d970'],fruit:['#c9782c','#ffe0a0',7],lm:'dua',amb:['leaf','choc']},
  vuoncam:{sky:['#55aee0','#b7e6e0','#fff0b0','#ffc98a'],h:['#b5bfcf','#9bb0b8','#9dbb5c','#7ba045','#74a03c'],tree:['#4c8a34','#66a040','#3f7a2e'],strip:'#a07a3c',edge:'#b08a48',
    g:['#ecd08c','#d0a455','#b28440','#805a2a'],disc:'rgba(236,204,132,.9)',fur:['rgba(100,70,10,.2)','rgba(255,240,170,.22)'],grit:['rgba(110,80,30,.32)','rgba(255,246,200,.35)','rgba(110,140,60,.4)'],leaf:['#2e6f2f','#43903a','#6db348','#b0da60'],fruit:['#ff9427','#fff0c0',8.5],lm:'choi',amb:['leaf','peel']},
  thunglung:{sky:['#6f9fe0','#b9d3f4','#fbe3ec','#ffc9c4'],h:['#b9b6dc','#9d9fcf','#7fa8a0','#5f8f86','#5a9070'],tree:['#36765a','#4a8c68','#2d664d'],strip:'#6b4b48',edge:'#7c5650',
    g:['#c9a69c','#9c7068','#7c524e','#553434'],disc:'rgba(196,156,146,.85)',fur:['rgba(50,20,24,.28)','rgba(255,220,220,.16)'],grit:['rgba(50,20,24,.32)','rgba(255,226,220,.28)','rgba(80,120,90,.4)'],leaf:['#24603f','#358050','#5aa863','#a2d88a'],fruit:['#f0324f','#ffe3c8',7],lm:'kinh',amb:['leaf','ice']}
};
/* chặng tháp: tường, tường tối, viền, sàn sáng, sàn tối, đèn */
const IN=[null,
  ['#dfe9ec','#9fb4bd','#e8483f','#e9eef0','#b9c8ce','#ffffff'],
  ['#ffd9a0','#d99a58','#ff8a2a','#f6dcae','#d9ab6c','#fff0c0'],
  ['#f2b8c6','#b8607c','#d93f6c','#efc6cf','#c58095','#ffe0ea'],
  ['#efe6cf','#b8a884','#4f8fc4','#efe6cf','#cbb890','#fffbe6'],
  ['#c8a98c','#7d5a44','#ffb52e','#d2b190','#9c7657','#ffe6b8'],
  ['#d9a878','#8e5434','#e0622e','#dcb48c','#aa734c','#ffd9a0'],
  ['#a9cbe6','#557fa6','#ffd23c','#c5d9e6','#86a7c2','#eaf7ff'],
  ['#a9d8b8','#4f8f6c','#2fae6a','#c0e0c8','#7fb394','#e6fff0'],
  ['#cdb9ea','#7a62a8','#a05ce0','#d5c8ea','#9b86c2','#f4e8ff'],
  ['#f6be7c','#b06a2c','#ff7a1c','#efc48c','#bf854a','#ffe8b8'],
  ['#f4f8fa','#c3d0d8','#7fc8e8','#f7fafb','#d5dfe4','#ffffff']
].map(a=>a&&{in:1,wall:a[0],dark:a[1],trim:a[2],fa:a[3],fb:a[4],lamp:a[5],edge:a[4],amb:[]});
IN.forEach((t,i)=>{ if(t) t.st=i });
let TH=OUT.caonguyen;

/* ---------- vật trang trí ---------- */
const bx=(x,y,w,h,r,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`, el_=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const cyl=(x,y,w,h,f)=>`${el_(x+w/2,y+h,w/2,w*.13,f)}${bx(x,y,w,h,0,f)}${bx(x,y,w,h,0,'url(#cy)')}${el_(x+w/2,y+h,w/2,w*.13,'#000','opacity=".18"')}${bx(x,y+h-4,w,4,0,f)}${el_(x+w/2,y,w/2,w*.13,f)}${el_(x+w/2,y,w/2,w*.13,'#fff','opacity=".38"')}`;
const PROP={
  1:v=>bx(8,20,144,176,5,'#f7fbfc')+bx(14,26,132,166,3,'#c4d3da')+times(3,r=>times(5,c=>cyl(20+c*25,38+r*54,18,32,['#e0392f','#2a2326','#2f86c9','#f0b429','#3f9a5c'][(c+r*2+v)%5]))+bx(12,76+r*54,136,8,2,'#fff')+bx(12,82+r*54,136,4,0,'#e8483f')),
  2:v=>times(7,i=>`<path d="M${8+i*20.6} 40h20.6v26q-10.3 14-20.6 0z" fill="${(i+v)%2?'#fff3dc':'#ff8a2a'}"/>`)+bx(14,30,132,14,6,'#d9641c')+bx(20,60,7,80,0,'#8a5a34')+bx(133,60,7,80,0,'#8a5a34')+times(5,c=>bx(34+c*20,92,14,34,4,['#ff9d2e','#ffd84a','#8fd14c','#ff6f91','#c46bd9'][(c+v)%5])+bx(38+c*20,84,6,10,1,'#fff'))+bx(14,124,132,50,6,'#c9743a')+bx(14,124,132,10,4,'#ffd9a0')+times(2,i=>el_(42+i*76,180,16,16,'#4a2a1c')+el_(42+i*76,180,7,7,'#e0b070')),
  3:v=>times(2,i=>bx(34+i*84,170,9,26,0,'#6b4a56'))+cyl(24,30,112,146,'#e3d3d9')+bx(44,58,40,96,16,'#7d3a50')+bx(47,72+v*8,34,79-v*8,13,'#ff5f8f')+el_(64,74+v*8,16,4,'#ffb3c8')+`<path d="M136 60h18v100" fill="none" stroke="#b8909c" stroke-width="10"/>`+el_(108,90,13,13,'#fff')+`<path d="M108 90l6-8" stroke="#d93f6c" stroke-width="3"/>`,
  4:v=>times(v%2?3:5,i=>{ const x=[8,78,42,14,72][i],y=[142,142,94,94,48][i]; return bx(x,y,74,54,16,['#fff9e8','#f3e9cf','#fffdf3'][i%3],'stroke="#b8a884" stroke-width="3"')+`<path d="M${x+12} ${y+4}q25 9 50 0" stroke="#cbb890" stroke-width="3" fill="none"/>`+`<path d="M${x+37} ${y+17}q12 14 0 22q-12-8 0-22z" fill="#4f8fc4"/>` }),
  5:v=>`<path d="M44 20h72l-20 50H64z" fill="#e6b98c" stroke="#7d5a44" stroke-width="4"/>`+bx(68,66,24,30,3,'#7d5a44')+bx(6,112,148,26,13,'#4a3a34')+bx(12,117,136,7,3,'#6d5a50')+times(6,i=>el_(22+i*24,107,11,11,'#2c1a14')+el_(18+i*24,102,3.4,3,'#a8785c'))+times(3,i=>bx(22+i*54,136,10,60,0,'#8a6a54'))+times(3,i=>el_(27+i*54,126,6,6,'#ffb52e')),
  6:v=>bx(12,34,136,158,14,'#e8d3bc','stroke="#8e5434" stroke-width="5"')+el_(80,100,50,50,'#8e5434')+el_(80,100,40,40,'#ffb45a')+times(9,i=>el_(58+i*17%46,82+i*23%44,7,6,'#7a4526'))+`<path d="M52 86q12-22 34-24" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/>`+times(3,i=>bx(34+i*22,44,13,8,4,['#e0622e','#ffd23c','#5fb54e'][(i+v)%3]))+bx(30,166,100,14,4,'#8e5434'),
  7:v=>bx(10,120,140,74,8,'#6f96b8')+bx(10,120,140,12,5,'#8fb4d4')+el_(54,76,44,44,'#fff','stroke="#86a7c2" stroke-width="4"')+el_(54,76,28,28,'#e4eef5')+el_(54,76,12,12,'#557fa6')+`<path d="M92 92L136 128v52" stroke="#fff" stroke-width="22" fill="none"/>`+times(3,i=>bx(128,134+i*17,16,11,2,['#ffd23c','#e8483f','#5fb54e'][(i+v)%3]))+times(2,i=>el_(30+i*24,162,7,7,i?'#5fe08a':'#ffd23c')),
  8:v=>bx(10,14,140,182,8,'#2d6b4c')+bx(18,24,124,150,4,'#d8f6e2')+times(3,r=>times(5,c=>bx(24+c*24,36+r*48,16,34,5,(c+r+v)%4?'#5fb54e':'#c9a23c')+bx(28+c*24,29+r*48,8,9,2,'#fff')+bx(24+c*24,48+r*48,16,11,0,'#fff6d8'))+bx(18,70+r*48,124,5,0,'#8fc4a4'))+`<path d="M24 30h26l-22 130h-4z" fill="#fff" opacity=".35"/>`,
  9:v=>bx(8,140,144,14,4,'#f3ecff')+bx(18,154,10,42,0,'#9b86c2')+bx(132,154,10,42,0,'#9b86c2')+times(3,i=>{ const x=36+i*44,c=['#ff7fb8','#8fe07a','#ffce4a','#6fd0ff'][(i+v)%4],h=[0,22,8][i]; return `<path d="M${x-7} ${78-h}h14v22l16 32q3 8-6 8h-34q-9 0-6-8l16-32z" fill="#fff" opacity=".75"/><path d="M${x-13} ${116-h/3}h26l9 18q2 6-5 6h-34q-7 0-5-6z" fill="${c}"/>`+el_(x-3,126,3,3,'#fff')+el_(x+5,120-h/2,4,4,c)+el_(x+2,66-h,6,6,c,'opacity=".7"') }),
  10:v=>times(2,i=>bx(34+i*82,168,10,28,0,'#7a4a24'))+cyl(20,56,120,116,'#e08a3c')+times(3,i=>bx(20,76+i*36,120,6,0,'#8f4d1c','opacity=".55"'))+el_(80,56,52,11,'#ffb02e')+el_(66,54,14,4,'#ffe59a')+times(3,i=>el_(60+i*20,30-i*9,12-i*2,10-i*2,'#fff','opacity=".5"'))+`<path d="M124 60v132M142 60v132M124 84h18M124 110h18M124 136h18M124 162h18" stroke="#6b4020" stroke-width="5"/>`,
  11:v=>cyl(46,104,68,86,'#eef4f7')+`<path d="M58 44h44l-6 54H64z" fill="#dff2fb" stroke="#a9c3d0" stroke-width="3"/><path d="M61 62h38l-4 34H65z" fill="#bfe4f6"/>`+bx(76,24,5,50,2,'#9fc4d4')
};
const DEFS='<defs><linearGradient id="cy" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#200" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity=".25"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#200" stop-opacity=".38"/></linearGradient></defs>';
const propSVG=(st,v)=>`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 160 200">${DEFS}${PROP[st](v)}</svg>`;
const bushSVG=v=>{ let s='',n=0; const L=TH.leaf,r=(a,b)=>a+((Math.sin(v*91.7+(++n)*47.3)*43758.5)%1+1)%1*(b-a), blob=(x,y,q,c)=>el_(x.toFixed(0),y.toFixed(0),q.toFixed(0),(q*.8).toFixed(0),c);
  [[9,34,126,62,112,24,34],[10,34,120,44,92,17,26],[9,42,118,34,72,10,17],[8,62,122,30,54,5,9]].forEach((a,j)=>{ for(let i=0;i<a[0];i++) s+=blob(r(a[1],a[2]),r(a[3],a[4]),r(a[5],a[6]),L[j]) });
  if(TH.fruit) for(let i=0;i<13;i++){ const x=r(28,132),y=r(48,112),q=TH.fruit[2]; s+=el_(x,y,q,q,TH.fruit[0])+el_(x+q*.3,y-q*.34,q*.3,q*.3,TH.fruit[1]) }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="272" viewBox="0 0 160 136"><path d="M74 134q4-24 0-44h12q-4 20 0 44z" fill="#6a3a22"/>${s}</svg>` };

/* ---------- các lớp phía xa ---------- */
const LM={
  rong:(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k*1.5} ${k})"><path d="M-30 0Q-22-60-10-104Q0-112 10-104Q22-60 30 0z" fill="#8a5a34"/><path d="M4-108Q20-60 30 0H12Q12-60 4-108z" fill="#c98a4e"/><path d="M-26 0h52v16h-52z" fill="#6a3f28"/><path d="M-5 2h10v14H-5z" fill="#ffd98a"/><path d="M-22 16v16M0 16v16M22 16v16" stroke="#4a2a1c" stroke-width="4"/></g>`,
  choi:(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k*1.6} ${k})"><path d="M-44 0L0-52 44 0z" fill="#a8693a"/><path d="M0-52L44 0H20z" fill="#d9995a"/><path d="M-32 0h64v36h-64z" fill="#e8cf9a"/><path d="M-8 10H8v26H-8z" fill="#7a4a2c"/></g>`,
  thong:(x,y,k)=>times(5,i=>`<g transform="translate(${x+(i-2)*46} ${y+20}) scale(${k*(1+i%2*.4)})"><path d="M0-150l34 60h-16l26 46h-88l26-46h-16z" fill="#2f5f50"/><path d="M0-150l34 60h-16l26 46H6z" fill="#4a8068"/><path d="M-5-44H5V0H-5z" fill="#5a4030"/></g>`),
  dua:(x,y,k)=>times(4,i=>`<g transform="translate(${x+(i-1.5)*70} ${y+26}) scale(${k*(1+i%2*.35)})"><path d="M-5 0Q8-70 0-130h8Q16-70 7 0z" fill="#9a6e42"/>${[-150,-110,-60,-25,10].map(a=>`<path d="M0 0Q40-26 78 6Q40-6 0 6z" fill="${a<-80?'#3f9a55':'#2f7d46'}" transform="translate(4 -130) rotate(${a})"/>`).join('')}</g>`),
  kinh:(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k*2} ${k})"><path d="M-60 30V-20Q0-80 60-20V30z" fill="#e8f7ff" opacity=".85"/><path d="M-60 30V-20Q0-80 60-20V30zM-30 30V-40M0 30V-51M30 30V-40M-60-4H60" stroke="#8fb0c4" stroke-width="3" fill="none"/></g>`
};
/* dải nền vẽ hai lần nối nhau, để trôi vòng mà không lộ mép */
const sv=b=>`<svg viewBox="0 0 3200 300" preserveAspectRatio="none">${DEFS}<g>${b}</g><g transform="translate(1600 0)">${b}</g></svg>`;
const PX=[2,4.5,8,14,22];
function hills(){
  const t=TH; if(t.far) return t.far.map(c=>sv(bx(0,0,1600,300,0,c)));
  if(t.in){ const w=t.wall,d=t.dark,c=t.trim;
    return [sv(`<rect width="1600" height="300" fill="${w}"/><rect width="1600" height="120" fill="${d}" opacity=".45"/>`+times(10,i=>bx(i*160,0,4,300,0,d,'opacity=".6"')+(i%2?bx(i*160+22,84,120,96,10,'#fff','opacity=".9"')+bx(i*160+28,90,108,84,6,t.lamp)+`<path d="M${i*160+40} 174l44-84h26l-44 84z" fill="#fff" opacity=".8"/>`:bx(i*160+24,96,112,150,6,d,'opacity=".28"')))
      +bx(0,56,1600,16,0,c)+bx(0,56,1600,5,0,'#fff','opacity=".45"')+times(12,i=>bx(i*140+20,52,12,24,3,d))+bx(0,22,1600,9,0,d)
      +times(5,i=>`<path d="M${i*320+160} 0v34" stroke="${d}" stroke-width="5"/><path d="M${i*320+124} 50q36-30 72 0z" fill="${c}"/><path d="M${i*320+130} 50h60l90 250h-240z" fill="${t.lamp}" opacity=".26"/>`)),
      sv(times(9,i=>{ const x=i*180+20,h=[120,170,96][i%3]; return bx(x,300-h,i%2?96:130,h,i%2?30:8,d,'opacity=".75"')+bx(x+12,318-h,18,h,6,w,'opacity=".5"')+(i%3===1?`<path d="M${x+60} ${300-h}v-60h120" stroke="${d}" stroke-width="14" fill="none" opacity=".75"/>`:'') })+bx(0,274,1600,26,0,d)),
      sv(bx(0,262,1600,38,0,'#3a3236')+times(54,i=>`<path d="M${i*30} 262h15l-14 14h-15z" fill="#ffc93c"/>`))] }
  const ridge=(y,a,n,c)=>{ let d=`M0 300V${y}`; for(let i=1;i<=n;i++){ const x=1600/n; d+=`q${x/2} ${i%2?-a:-a*.45} ${x} ${i===n&&n%2?0:i%2?6:-6}` } return `<path d="${d}V300z" fill="${c}"/>` };
  const rows=(y,c,n)=>times(n,i=>`<path d="M0 ${y+i*13}q400 ${-46+i*7} 800 0t800 0" stroke="${c}" stroke-width="6" stroke-dasharray="11 5" fill="none" stroke-linecap="round"/>`), m=LM[t.lm];
  return [sv(ridge(170,150,5,t.h[0])), sv(ridge(205,96,7,t.h[1])), sv(ridge(196,130,3,mixHex(t.h[1],t.h[2]))+m(300,180,.36)),
    sv(ridge(206,104,4,t.h[2])+rows(200,t.h[3],5)+m(620,180,.62)+m(1230,188,.5)+(t.fog?`<path d="M0 230q200-40 400 0t400 0 400 0 400 0v70H0z" fill="#fff" opacity=".5"/>`:'')),
    sv(ridge(246,50,8,t.h[4])+times(34,i=>el_(i*49+8,252+i%3*7,34,24,t.tree[i%3]))+(t.fog?`<path d="M0 262q200-34 400 0t400 0 400 0 400 0v40H0z" fill="#fff" opacity=".55"/>`:'')+bx(0,270,1600,30,0,t.strip))];
}
/* ---------- lớp nền vẽ vào canvas cỡ vừa đủ: để nguyên SVG thì điện thoại màn 3x tốn hàng trăm MB và sập trang ---------- */
function strip(el,svg,i,w){
  const h=i===9?165:[262,240,226,224,168][i], r=SM?1:Math.min(2,(devicePixelRatio||1)*SC), k=i===9?r*.6:r; let c=el.querySelector('canvas'); if(!c||el.children.length>1){ el.innerHTML=''; c=document.createElement('canvas'); el.append(c) }
  const W_=Math.round(w*k), H_=Math.round(h*k), key=W_+svg; if(c.k_===key) return; c.k_=key; c.width=W_; c.height=H_; const im=new Image();
  im.onload=()=>{ if(c.k_===key){ c.getContext('2d').clearRect(0,0,W_,H_); c.getContext('2d').drawImage(im,0,0,W_,H_) } }; im.src='data:image/svg+xml,'+encodeURIComponent(svg.replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${W_}" height="${H_}" `));
}
const fillCv=(el,w,h,stops,extra)=>{ let c=el.querySelector('canvas'); if(!c){ c=document.createElement('canvas'); el.append(c) } c.width=w; c.height=h; const g=c.getContext('2d'), q=g.createLinearGradient(0,0,0,h); stops.forEach(([o,k])=>q.addColorStop(o,k)); g.fillStyle=q; g.fillRect(0,0,w,h); extra&&extra(g) };
function skyDraw(){
  const s=TH.in?[TH.dark,TH.dark,TH.wall,TH.wall]:TH.sky; fillCv($q('.sky25'),4,256,[0,.45,.78,1].map((o,i)=>[o,s[i]]));
  if(duskEl.firstChild) return; fillCv(duskEl,4,256,[[0,'#7a5aa8'],[.34,'#e8786a'],[.56,'#ffb45a'],[.72,'#ffd98a'],[1,'#ffd98a']]);
  fillCv(nightEl,1000,400,[[0,'#0a1038'],[.4,'#1c2a66'],[.66,'#3a4a8c'],[.8,'#54609c'],[1,'#54609c']],g=>{ for(let i=0;i<90;i++){ g.globalAlpha=.45+i%4*.17; g.fillStyle=i%5?'#fff':'#ffe9b0'; g.beginPath(); g.arc(i*137.5%1000,i*61.8%330,i%7?1.1:2,0,TAU); g.fill() } });
}
/* trả bộ nhớ canvas cũ ngay khi đổi cảnh: iPhone dọn rất chậm */
function wipe(){ world1.querySelectorAll('canvas').forEach(c=>c.width=c.height=0); world1.innerHTML='' }
const cloud=(w,o)=>`<svg viewBox="0 0 200 70" width="${w}" style="opacity:${o}"><g fill="#fff"><ellipse cx="62" cy="48" rx="48" ry="17"/><ellipse cx="98" cy="34" rx="38" ry="26"/><ellipse cx="142" cy="46" rx="44" ry="18"/></g><path d="M20 54q80 18 162-2-10 14-82 14T20 54z" fill="#f3c9b8" opacity=".7"/></svg>`;

/* ---------- mặt đất và sàn đấu ---------- */
let bushes=[];
function ground(bare){
  const c=document.createElement('canvas'),N=SM?1024:1536,w=3200,z0=-2300,L=3100,k=N/w,kz=N/L,t=TH; c.width=c.height=N;
  const g=c.getContext('2d'), X=x=>(x+w/2)*k, Z=z=>(z-z0)*kz, disc=(x,z,rx,rz,f)=>{ g.fillStyle=f; g.beginPath(); g.ellipse(X(x),Z(z),rx*k,rz*kz,0,0,TAU); g.fill() };
  if(t.in){ const q=160; for(let z=z0,j=0;z<800;z+=q,j++) for(let x=-1600,i=0;x<1600;x+=q,i++){ g.fillStyle=(i+j)%2?t.fa:t.fb; g.fillRect(X(x),Z(z),q*k+1,q*kz+1); g.fillStyle='rgba(255,255,255,.28)'; g.fillRect(X(x),Z(z),q*k,3) }
    for(const s of [-1,1]){ const x=s*((port?330:470)+66); g.fillStyle='#3a3236'; g.fillRect(X(x-14),0,28*k,N); g.fillStyle='#ffc93c'; for(let z=z0;z<800;z+=60) g.fillRect(X(x-14),Z(z),28*k,30*kz) }
    const s=g.createLinearGradient(0,0,0,N); s.addColorStop(0,t.dark+'cc'); s.addColorStop(.45,t.dark+'22'); s.addColorStop(.72,t.dark+'00'); s.addColorStop(1,t.dark+'bb'); g.fillStyle=s; g.fillRect(0,0,N,N); disc(0,0,620,560,'rgba(255,255,255,.2)');
  } else {
    const gr=g.createLinearGradient(0,0,0,N); [0,.3,.62,1].forEach((o,i)=>gr.addColorStop(o,t.g[i])); g.fillStyle=gr; g.fillRect(0,0,N,N);
    for(let x=-1560;x<1600;x+=130){ g.fillStyle=t.fur[0]; g.fillRect(X(x),0,26*k,N); g.fillStyle=t.fur[1]; g.fillRect(X(x+26),0,16*k,N) }
    disc(0,0,620,560,t.disc);
    for(let i=0;i<900;i++){ const r=rnd(3,11); disc(rnd(-1600,1600),rnd(z0,800),r,r*.8,pick(t.grit)) }
    for(let i=0;i<240;i++){ const x=rnd(-1500,1500),z=rnd(-1500,780); if(Math.hypot(x,z)<430) continue; g.strokeStyle=pick(t.leaf.slice(1)); g.lineWidth=5*k; for(let j=-2;j<3;j++){ g.beginPath(); g.moveTo(X(x),Z(z)); g.lineTo(X(x+j*9),Z(z-16)); g.stroke() } } }
  const sd=t.in?'rgba(40,24,40,.3)':'rgba(70,16,20,.42)'; const r=port?258:352;
  /* bóng khe: sát gốc cây và viền mâm, nằm yên */
  const ao=(x,z,rx,rz,a)=>{ g.save(); g.translate(X(x),Z(z)); g.scale(rx*k,rz*kz); const q=g.createRadialGradient(0,0,.35,0,0,1); q.addColorStop(0,`rgba(44,10,18,${a})`); q.addColorStop(1,'rgba(44,10,18,0)'); g.fillStyle=q; g.beginPath(); g.arc(0,0,1,0,TAU); g.fill(); g.restore() };
  bushes.forEach(b=>ao(b.x,b.z+4,74*b.s,34*b.s,.75)); if(!bare){ g.save(); g.translate(X(0),Z(6)); g.scale(k,kz); const q=g.createRadialGradient(0,0,r*.93,0,0,r*1.2); q.addColorStop(0,'rgba(44,10,18,.7)'); q.addColorStop(1,'rgba(44,10,18,0)'); g.fillStyle=q; g.beginPath(); g.arc(0,0,r*1.2,0,TAU); g.fill(); g.restore() }
  /* bóng đổ: một tấm riêng, trượt theo hướng nắng */
  const s2=document.createElement('canvas'),M=N/2; s2.width=s2.height=M; const h=s2.getContext('2d'); h.scale(.5,.5); const d2=(x,z,rx,rz)=>{ h.fillStyle=sd; h.beginPath(); h.ellipse(X(x),Z(z),rx*k,rz*kz,0,0,TAU); h.fill() };
  bushes.forEach(b=>d2(b.x,b.z+6,80*b.s,34*b.s)); if(!bare) d2(0,20,r,r); s2.classList.add('cast25');
  return {c,w,L,z0,N,s2,M};
}
/* ngoài trời: nong tre phơi nguyên liệu. Trong tháp: mâm xoay thép của dây chuyền */
function tray(){
  const N=1100,c=document.createElement('canvas'); c.width=c.height=N; const g=c.getContext('2d'),R=N/2,t=TH;
  const disc=(r,f)=>{ g.beginPath(); g.arc(0,0,r,0,TAU); g.fillStyle=f; g.fill() }, circ=(r,w,s)=>{ g.lineWidth=w; g.strokeStyle=s; g.beginPath(); g.arc(0,0,r,0,TAU); g.stroke() };
  g.translate(R,R);
  if(t.in){ disc(R-2,'#59606a'); for(let a=0,i=0;a<TAU-.01;a+=TAU/48,i++){ g.fillStyle=i%2?'#ffc93c':'#3a3236'; g.beginPath(); g.arc(0,0,R*.985,a,a+TAU/48); g.arc(0,0,R*.9,a+TAU/48+.03,a+.03,true); g.fill() }
    disc(R*.89,'#c3ccd4'); for(let r=R*.86;r>R*.2;r-=R*.06) circ(r,3,'rgba(70,84,100,.35)'); disc(R*.6,t.trim+'55'); circ(R*.6,12,t.trim); circ(R*.585,4,'rgba(255,255,255,.7)');
    for(let i=0;i<12;i++){ const a=i/12*TAU,x=Math.cos(a)*R*.76,y=Math.sin(a)*R*.76; g.fillStyle='rgba(40,48,60,.55)'; g.beginPath(); g.arc(x,y,17,0,TAU); g.fill(); g.fillStyle='#eef3f7'; g.beginPath(); g.arc(x-2,y-3,13,0,TAU); g.fill() }
    const q=g.createLinearGradient(-R,-R,R,R); q.addColorStop(0,'rgba(255,255,255,.55)'); q.addColorStop(.42,'rgba(255,255,255,0)'); q.addColorStop(.55,'rgba(255,255,255,.28)'); q.addColorStop(.7,'rgba(255,255,255,0)'); q.addColorStop(1,'rgba(30,30,60,.4)'); disc(R*.89,q); return c }
  disc(R-2,'#b9793c'); g.save(); g.beginPath(); g.arc(0,0,R*.93,0,TAU); g.clip(); g.fillStyle='#ecc27c'; g.fillRect(-R,-R,N,N);
  const s=30; for(let y=-R,j=0;y<R;y+=s,j++) for(let x=-R,i=0;x<R;x+=s,i++){ const h=(i+j)%2; g.fillStyle=h?'#e2b068':'#f4d394'; g.fillRect(x+1.5,y+1.5,s-3,s-3); g.fillStyle='rgba(140,84,34,.22)'; h?g.fillRect(x+1.5,y+s-7,s-3,5):g.fillRect(x+s-7,y+1.5,5,s-3) }
  const q=g.createRadialGradient(-R*.3,-R*.3,R*.1,0,0,R*.95); q.addColorStop(0,'rgba(255,246,210,.5)');q.addColorStop(.6,'rgba(255,230,170,0)');q.addColorStop(1,'rgba(120,58,24,.45)'); g.fillStyle=q; g.fillRect(-R,-R,N,N);
  const tea=!t.fruit, cf=t===OUT.caonguyen||t===OUT.doisuong, dry=cf?['#7a4526','#8f5630','#64361d']:tea?['#4a6b2c','#6f8f3c','#38542a']:t.leaf.slice(1);
  for(let i=0;i<620;i++){ const a=rnd(0,TAU), r=R*(.92-Math.pow(Math.random(),1.7)*.22), red=!tea&&Math.random()<.35;
    g.save(); g.translate(Math.cos(a)*r,Math.sin(a)*r); g.rotate(rnd(0,3)); g.fillStyle='rgba(80,34,14,.35)'; g.beginPath(); g.ellipse(-2,4,11,8,0,0,TAU); g.fill();
    g.fillStyle=red?t.fruit[0]:pick(dry); g.beginPath(); g.ellipse(0,0,red?10.5:12,red?8.5:cf?7.5:5,0,0,TAU); g.fill();
    if(red){ g.fillStyle=t.fruit[1]; g.beginPath(); g.arc(-3,-3,2,0,TAU); g.fill() } else { g.strokeStyle='rgba(40,20,8,.7)'; g.lineWidth=2; g.beginPath(); g.moveTo(-9,0); g.quadraticCurveTo(0,3,9,0); g.stroke() } g.restore() }
  g.restore(); circ(R*.962,R*.07,'#c98843');
  g.lineWidth=3; for(let a=0;a<TAU;a+=TAU/110){ g.strokeStyle='#8a4f22'; g.beginPath(); g.moveTo(Math.cos(a)*R*.93,Math.sin(a)*R*.93); g.lineTo(Math.cos(a+.05)*R*.995,Math.sin(a+.05)*R*.995); g.stroke() }
  circ(R*.935,5,'rgba(255,232,176,.7)'); return c;
}
const mixHex=(a,b)=>hx(a,b,.5);
const LW=()=>Math.max(W*1.4,1350);
const flat=(el,x,y,z,w,l,pw,ph)=>{ el.classList.add('flat'); el.style.transform=`translate3d(${x-w/2}px,${y}px,${z-l/2}px) rotateX(90deg) scale(${w/pw},${-l/ph}) translateY(${-ph}px) scaleY(-1) translateY(${-ph}px)`; return el };
function scene(){
  const R=port?330:470, I=TH.in; bushes=[]; let v=0;
  if(I) for(let z=-1500;z<=130;z+=270) for(const s of [-1,1]) for(const o of [190,460,730]){ v++; if(z>0&&port) continue; bushes.push({x:s*(R+o),z:z+(o===460?60:0),s:1.3,v:v%4}) }
  else for(let z=-1900;z<=300;z+=170) for(let x=-1430;x<=1430;x+=260){ v++;
    const px=x+rnd(-20,20), pz=z+rnd(-24,24); if(Math.hypot(px,pz*.9)<R+120) continue; if(z<-900&&v%2) continue; if(z>120&&Math.abs(px)<(port?420:760)) continue;
    bushes.push({x:px,z:pz,s:rnd(.85,1.15),v:v%4}) }
  bushes.sort((a,b)=>a.z-b.z);
  const G=ground(); wipe(); world1.append(flat(G.c,0,0,G.z0+G.L/2,G.w,G.L,G.N,G.N), flat(G.s2,0,-.5,G.z0+G.L/2,G.w,G.L,G.M,G.M));
  const D=port?500:680, rim=TH.rim||(I?['#3f4650','#59606a']:['#7f4720','#9a5c2a']);
  for(let i=0;i<6;i++){ const d=document.createElement('div'); d.style.cssText=`width:${D/2}px;height:${D/2}px;border-radius:50%;background:${rim[i%2]}`; world1.append(flat(d,0,-i*(TRAY/6),0,D,D,D/2,D/2)) }
  world1.append(flat(TH.disk?TH.disk():tray(),0,-TRAY,0,D,D,1100,1100));
  for(const k of ['A','B']) world1.append(U[k].sh,U[k].co);
  const ph=I?200:136, src=[0,1,2,3].map(i=>'data:image/svg+xml,'+encodeURIComponent(I?propSVG(TH.st,i):bushSVG(i+1)));
  bushes.forEach(b=>{ const im=document.createElement('img'); im.src=src[b.v]; im.alt=''; im.className='bush'; im.style.cssText=`width:160px;height:${ph}px;left:-80px;top:${-ph}px;transform:translate3d(${b.x}px,0,${b.z}px) scale(${b.s})`; world1.append(im) });
  LIGHTS=[]; if(!I&&TH!==NIGHT) for(const s of [-1,1]){ const x=s*(port?262:455), z=port?-250:-150, e=document.createElement('div'); e.className='pl'; e.style.cssText=`width:50px;height:250px;transform:translate3d(${x-25}px,-250px,${z}px)`; e.innerHTML=LANTERN(); world1.append(e); LIGHTS.push({x,y:-219,z,r:190,a:1},{x,y:-4,z:z+30,r:230,a:.6,f:.34}) }
  if(LIGHTS.length) LIGHTS.push({x:0,y:-TRAY,z:0,r:port?380:520,a:.42,f:.36});
}
/* đổi cảnh: vẽ lại lớp xa rồi dựng lại mặt đất */
function setTheme(t){
  if(TH===t) return; TH=t; backdrop(); scene();
}
function backdrop(){
  root.classList.toggle('nha',!!TH.in); root.style.setProperty('--edge',TH.edge); 
  const h=hills(), n5=h.length>3; skyDraw(); layers.filter(l=>!l.vx).forEach((l,j)=>{ const i=n5?j:j-2; l.el.style.display=i<0?'none':''; if(i<0) return; strip(l.el,h[i],i,LW()*2); l.h=(n5?[262,240,226,224,168]:TH.in?[330,190,90]:[250,230,170])[i]; l.dy=(n5?[26,40,54,70,86]:TH.in?[44,60,74]:[34,64,86])[i]; l.px=n5?PX[i]:[3,6,10][i]; l.el.style.height=l.h+'px' });
  if(TH.in) nearEl.innerHTML=''; else strip(nearEl,nearSVG(),9,nearW());
}
