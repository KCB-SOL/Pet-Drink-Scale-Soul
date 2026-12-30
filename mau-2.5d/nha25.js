/* ==========================================================
   GIAO DIỆN CHÍNH: dải quán 8 khu của game gốc (ZONES), dựng thành nhà búp bê 2.5D.
   Pet đi bộ giữa các khu; mỗi khu có một việc; Vườn sau trồng cây thật theo gardenState().
   ========================================================== */
const RW=640, WH=330, ZB=-300, ZF=170, DEP=ZF-ZB, NZ=ZONES.length, F0=()=>-TRAY;
const LUONG=70; /* chiều cao luống sau của vườn */
const HM={on:false,z:1,busy:false,tx:0,pick:null,plots:[],zoom:0};
const XC=i=>(i+.5)*RW;
Object.assign(ICO,{
  street:'<svg viewBox="0 0 24 24"><path d="M4 22V9h16v13z" fill="#ffe2b0" stroke="#5a2c18" stroke-width="1.600"/><path d="M2 10l2-6h16l2 6q-2 3-5 0-2.500 3-5 0-2.500 3-5 0-3 3-5 0z" fill="#e8583c" stroke="#5a2c18" stroke-width="1.400" stroke-linejoin="round"/><path d="M9 22v-7h6v7z" fill="#8fd1e6" stroke="#5a2c18" stroke-width="1.300"/></svg>', home:'<svg viewBox="0 0 24 24"><path d="M3 12l9-8 9 8v9H3z" fill="#ffe2b0" stroke="#5a2c18" stroke-width="1.600" stroke-linejoin="round"/><path d="M1.500 12.500L12 3l10.500 9.500" fill="none" stroke="#e8583c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 21v-6h4v6z" fill="#5a2c18"/></svg>',
  counter:'<svg viewBox="0 0 24 24"><path d="M4 8h13v7a5 5 0 01-5 5H9a5 5 0 01-5-5z" fill="#fff" stroke="#5a2c18" stroke-width="1.600"/><path d="M17 10h2.500a2 2 0 010 5H17" fill="none" stroke="#5a2c18" stroke-width="1.600"/><path d="M5 9h11v2H5z" fill="#8a4a2a"/><path d="M8 5q-1-1.500 0-3M12 5q-1-1.500 0-3" stroke="#c9743a" stroke-width="1.400" fill="none"/></svg>',
  kitchen:'<svg viewBox="0 0 24 24"><path d="M3 12h18q0 8-6 8H9q-6 0-6-8z" fill="#ff9d4a" stroke="#5a2c18" stroke-width="1.600"/><circle cx="8.500" cy="10" r="3" fill="#7a4526"/><circle cx="13" cy="8.500" r="3.300" fill="#c9602c"/><circle cx="16.500" cy="10.500" r="2.600" fill="#ffd24a"/><path d="M2.500 12h19" stroke="#5a2c18" stroke-width="1.800"/></svg>',
  wash:'<svg viewBox="0 0 24 24"><path d="M12 2q8 9 8 13a8 8 0 01-16 0q0-4 8-13z" fill="#6fc8ee" stroke="#2a6a8a" stroke-width="1.500"/><circle cx="9" cy="15" r="2.200" fill="#fff"/><circle cx="14" cy="12.500" r="1.400" fill="#fff"/></svg>',
  play:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.500" fill="#ff5f6d" stroke="#5a2c18" stroke-width="1.500"/><path d="M12 2.500q6 9.500 0 19M12 2.500q-6 9.500 0 19M3 10q9 4 18 0" fill="none" stroke="#fff3d0" stroke-width="2"/></svg>',
  loft:'<svg viewBox="0 0 24 24"><path d="M16 3a9 9 0 105 13A8 8 0 0116 3z" fill="#ffe27a" stroke="#6a4a8a" stroke-width="1.500"/><path d="M15 9h4l-4 4h4" stroke="#6a4a8a" stroke-width="1.500" fill="none"/></svg>',
  gym:'<svg viewBox="0 0 24 24"><path d="M8 12h8" stroke="#5a2c18" stroke-width="3"/><rect x="5" y="5.500" width="4" height="13" rx="1.500" fill="#e8583c" stroke="#5a2c18" stroke-width="1.300"/><rect x="15" y="5.500" width="4" height="13" rx="1.500" fill="#e8583c" stroke="#5a2c18" stroke-width="1.300"/><rect x="1.800" y="8.500" width="3" height="7" rx="1" fill="#8a4a2a"/><rect x="19.200" y="8.500" width="3" height="7" rx="1" fill="#8a4a2a"/></svg>',
  garden:'<svg viewBox="0 0 24 24"><path d="M12 20V10" stroke="#3f7a48" stroke-width="2.400"/><path d="M12 13Q3 12 3 5q8 0 9 8zM12 10q1-7 9-7 0 7-9 7z" fill="#6fc04e" stroke="#2f6b32" stroke-width="1.200"/><path d="M4 20q8-4 16 0v2H4z" fill="#8a4a2a"/></svg>',
  zz:'<svg viewBox="0 0 16 16"><path d="M3 3h9L4 13h9" stroke="#fff" stroke-width="3.400" fill="none" stroke-linejoin="round"/><path d="M3 3h9L4 13h9" stroke="#7a6ac8" stroke-width="1.900" fill="none" stroke-linejoin="round"/></svg>'
});
const V=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${DEFS}${b}</svg>`;
/* ---------- khối dựng hình; host: hộp chứa của từng phòng, phòng khuất thì tắt cả hộp ---------- */
let host=null;
const pl=(w,h,tf,bg,inner='',cls='')=>{ const e=document.createElement('div'); e.className='pl '+cls; e.style.cssText=`width:${w}px;height:${h}px;transform:${tf};background:${bg}`; e.innerHTML=inner; (host||world1).append(e); return e };
const flr=(x,y,z,w,d,bg)=>{ const e=document.createElement('div'); e.style.cssText=`width:${w}px;height:${d}px;background:${bg}`; (host||world1).append(flat(e,x+w/2,y,z-d/2,w,d,w,d)); return e };
/* hộp: x mép trái, z mặt trước, đứng trên sàn (hoặc trên cao y) */
function box3(x,z,w,h,d,c,inner='',y=0){
  const t=F0()-y-h; pl(d,h,`translate3d(${x}px,${t}px,${z}px) rotateY(90deg)`,c[2]); pl(d,h,`translate3d(${x+w}px,${t}px,${z}px) rotateY(90deg)`,c[2]);
  flr(x,t,z,w,d,c[1]); if(y===0) flr(x-16,F0()-.8,z+26,w+32,40,'radial-gradient(closest-side,rgba(36,8,16,.55),rgba(36,8,16,0))').classList.add('ao25');
  return pl(w,h,`translate3d(${x}px,${t}px,${z}px)`,c[0],inner,'mat25');
}
const bill=(svg,w,h,x,z,y=0,cls='')=>pl(w,h,`translate3d(${x-w/2}px,${F0()-y-h}px,${z}px)`,'none',svg,cls);
/* bóng đồ vật: mảng đổ trượt theo nắng, cộng mảng tiếp xúc sẫm nằm sát chân */
const blob=(x,z,w,d,o=.34)=>{ const e=flr(x-w/2,F0()-.6,z+d/2,w,d,`radial-gradient(closest-side,rgba(60,20,20,${o+.1}),rgba(60,20,20,${o*.7}) 55%,rgba(60,20,20,0))`); e.classList.add('cast25'); flr(x-w*.4,F0()-.9,z+d*.3,w*.8,d*.5,'radial-gradient(closest-side,rgba(36,8,16,.62),rgba(36,8,16,.4) 55%,rgba(36,8,16,0))').classList.add('ao25'); return e };
const hot=(e,k)=>{ e.classList.add('hot'); e.dataset.h=k; return e };
const win=(x,y,w,h,s='var(--ws,#bfe8f7)')=>bx(x-8,y-8,w+16,h+16,6,'#8a5a34')+bx(x,y,w,h,2,s)+`<path d="M${x+w*.2} ${y+h}L${x+w*.6} ${y}h${w*.16}L${x+w*.36} ${y+h}z" fill="#fff" opacity=".5"/><path d="M${x+w/2} ${y}v${h}M${x} ${y+h/2}h${w}" stroke="#8a5a34" stroke-width="6"/>`+bx(x-14,y+h+6,w+28,9,3,'#a8713f');
let lampX=[];
const lamp=(x,c='#e8583c')=>(lampX.push(x),`<path d="M${x} 0v44" stroke="#5a3a28" stroke-width="4"/><path d="M${x-24} 66q24-42 48 0z" fill="${c}"/><path d="M${x-20} 66h40l60 264h-160z" fill="#ffe9a8" opacity=".17"/>`+el_(x,68,12,6,'#fff3b8'));
const planks=(a,b,n)=>`repeating-linear-gradient(90deg,${a} 0 ${n-3}px,${b} ${n-3}px ${n}px)`;
const tile=(a,b,n)=>`repeating-conic-gradient(${a} 0 25%,${b} 0 50%) 0 0/${n*2}px ${n*2}px`;
const ROOM={
  street:{f:tile('#d9cdbb','#c9bba6',40)},
  counter:{w:'#e9b77e',f:planks('#c98a52','#a56a38',44),b:()=>bx(0,230,640,100,0,'#a8653a')+times(16,i=>bx(i*40,230,4,100,0,'#8a4f2a'))+bx(0,224,640,10,0,'#d99a5e')+bx(60,58,190,112,8,'#3a2c26','stroke="#d99a5e" stroke-width="8"')+times(4,i=>bx(84,80+i*20,[70,90,58,80][i],6,3,'#ffe9c0')+bx(200,80+i*20,24,6,3,'#ff9d4a'))+times(2,r=>bx(340,96+r*64,240,10,3,'#8a4f2a')+times(6,i=>(r?bayRoi('cups')&&i<3:(bayRoi('teapot')&&i<2)||(bayRoi('scale')&&i>3))?'':[bx(352+i*38,62+r*64,24,34,5,['#c93a3a','#6b8f3c','#5a3626','#e8b04a','#4f8fc4','#f3e6cf'][(i+r*2)%6])+bx(352+i*38,58+r*64,24,8,3,'#f7ead0')])).replace(/,/g,'')+lamp(300)+lamp(470)},
  kitchen:{w:'#f5e3bd',f:tile('#f7ecd6','#d98f63',36),b:()=>`<rect width="640" height="330" fill="#f5e3bd"/>`+times(10,r=>times(16,c=>bx(c*40+2,130+r*20+2,36,16,2,(r+c)%5?'#fff6e2':'#ffd9a8')))+win(70,44,130,86)+bx(250,40,330,8,4,'#5a3a28')+times(5,i=>`<path d="M${280+i*64} 44v22" stroke="#5a3a28" stroke-width="4"/>`+el_(280+i*64,86,[24,18,26,16,22][i],[24,18,26,16,22][i],['#59606a','#c9602c','#6d7680','#e8b04a','#59606a'][i])+el_(274+i*64,80,8,8,'#fff','opacity=".25"'))},
  wash:{w:'#bfe6ee',f:tile('#e4f6f8','#a5d4de',36),b:()=>times(9,r=>times(16,c=>bx(c*40+2,r*37+2,36,33,4,(r*3+c)%7?'#d6f1f5':'#8fd0dc')))+win(430,50,120,90,'#eafcff')+bx(0,190,640,14,0,'#ffd88a')+`<path d="M210 0v60h-60" stroke="#8fa8b0" stroke-width="12" fill="none"/><path d="M128 56h44l10 18h-64z" fill="#aebfc6"/>`},
  play:{w:'#ffd3a0',f:planks('#e8b878','#c99252',50),b:()=>times(16,i=>bx(i*40,0,20,330,0,'#ffc488'))+bx(0,262,640,68,0,'#fff3dc')+times(4,i=>`<path d="M${60+i*160} 40q80 60 160 0" stroke="#8a5a34" stroke-width="3" fill="none"/>`+times(4,j=>`<path d="M${78+i*160+j*36} ${54+[4,14,14,4][j]}h26l-13 26z" fill="${['#ff5f6d','#ffd24a','#5fc7b0','#8f7ae0'][(i+j)%4]}"/>`))+win(260,110,120,90)+bx(450,120,110,84,6,'#fff','stroke="#e8583c" stroke-width="7"')+el_(486,160,18,18,'#ffd24a')+`<path d="M456 200l40-34 24 20 14-12 22 26z" fill="#6fc04e"/>`},
  loft:{w:'#5a4a86',f:planks('#a87a5a','#855a40',44),b:()=>`<rect width="640" height="330" fill="#54457f"/>`+times(24,i=>el_(i*97%640,i*53%300,2.5,2.5,'#fff','opacity=".25"'))+bx(376,40,168,140,70,'#8a5a34')+bx(386,50,148,122,61,'#1c2350')+times(9,i=>el_(400+i*31%120,66+i*23%90,2.4,2.4,'#ffe9a8'))+`<path d="M486 72a24 24 0 1016 40 26 26 0 01-16-40z" fill="#ffe27a"/>`+`<path d="M0 22q80 44 160 0t160 0 160 0 160 0" stroke="#c9b6ff" stroke-width="3" fill="none"/>`+times(15,i=>el_(22+i*42,30+Math.abs(Math.sin(i*1.65))*16,6,7,['#ffe27a','#ffb0c8','#a8e4ff'][i%3])+el_(22+i*42,30+Math.abs(Math.sin(i*1.65))*16,15,15,'#ffe9a8','opacity=".16"'))+bx(0,270,640,60,0,'#43356a')},
  gym:{w:'#e08e6a',f:tile('#5f6d7a','#53606c',40),b:()=>times(11,r=>times(9,c=>bx(c*76-(r%2)*38+2,r*30+2,72,26,3,(r*5+c)%6?'#d9805c':'#c56a48')))+bx(230,50,220,150,8,'#cfe9f2','stroke="#5a3a28" stroke-width="9"')+`<path d="M250 200l70-150h34l-70 150z" fill="#fff" opacity=".5"/>`+lamp(110,'#ffc93c')+lamp(560,'#ffc93c')},
  garden:{f:'linear-gradient(#a8703f,#8a5430)'}
};
/* ---------- đồ đạc từng khu; x0 = mép trái khu ---------- */
const TOWER=V(200,430,[0,1,2,3,4,5].map(i=>{ const t=IN[[1,3,5,7,9,11][i]],y=360-i*56,w=120-i*9,x=100-w/2; return bx(x,y,w,58,0,t.wall)+bx(x,y,w,58,0,'url(#cy)')+times(3,j=>bx(x+w*(.16+j*.27),y+16,w*.15,24,5,'#fff3b0'))+bx(x-7,y+50,w+14,10,4,t.trim) }).join('')+`<path d="M58 82L100 16l42 66z" fill="#e8583c"/><path d="M100 16l42 66h-30z" fill="#b93a26"/><path d="M100 18V0" stroke="#5a3a28" stroke-width="4"/><path d="M100 0l26 8-26 9z" fill="#ffd24a"/><path d="M82 430v-32q18-22 36 0v32z" fill="#4a2a1c"/>`);
const GATE=V(220,230,bx(14,60,30,170,4,'#59606a')+bx(176,60,30,170,4,'#59606a')+bx(14,60,30,170,4,'url(#cy)')+bx(176,60,30,170,4,'url(#cy)')+`<path d="M4 70Q110-34 216 70v24Q110 0 4 94z" fill="#e8483f" stroke="#7a1f1c" stroke-width="4"/><path d="M44 230V104q66-56 132 0v126z" fill="#2a1a2c"/>`+times(6,i=>bx(54+i*21,86,6,144,3,'#aeb9c4'))+`<g transform="translate(74 6) scale(3)"><path d="M3 18L2 7l6 4 4-7 4 7 6-4-1 11z" fill="#ffd24a" stroke="#8a4a14" stroke-width="1.200"/></g>`+el_(84,150,9,7,'#ff5a4a')+el_(136,150,9,7,'#ff5a4a'));
const RING=V(200,150,`<path d="M6 40h188M6 66h188M6 92h188" stroke="#fff" stroke-width="7"/><path d="M6 40h188" stroke="#e8483f" stroke-width="7"/>`+bx(0,20,16,120,5,'#e8483f')+bx(184,20,16,120,5,'#4f8fc4')+`<g transform="translate(66 14) scale(2.900)" color="#5a2c18"><path d="M4 4l12 12M20 4L8 16M13.500 18.500l5-5M10.500 18.500l-5-5" fill="none" stroke="#5a2c18" stroke-width="4.500" stroke-linecap="round"/><path d="M4 4l12 12M20 4L8 16M13.500 18.500l5-5M10.500 18.500l-5-5" fill="none" stroke="#ffd24a" stroke-width="2.200" stroke-linecap="round"/></g>`);
const FURN={
  street(x){ blob(x+120,-170,190,90); hot(bill(TOWER,215,462,x+120,-180),'tower'); blob(x+330,-150,220,80); hot(bill(GATE,210,220,x+335,-150),'boss'); blob(x+530,-130,220,80); hot(bill(RING,190,142,x+530,-120),'quick');
    for(const q of [226,440]) bill(V(50,250,bx(21,40,8,210,3,'#3f4650')+bx(10,14,30,34,8,'#ffe9a8','stroke="#3f4650" stroke-width="4"')+el_(25,30,40,40,'#ffe9a8','opacity=".18"')),50,250,x+q,-60);
    blob(x+612,30,90,36); hot(bill(V(110,150,bx(50,40,11,108,3,'#8a5a34')+`<path d="M6 14h78l22 22-22 22H6z" fill="#ffe2a8" stroke="#5a2c18" stroke-width="5" stroke-linejoin="round"/><g transform="translate(26 17) scale(1.600)">${ICO.map.replace(/<\/?svg[^>]*>/g,'')}</g>`),110,150,x+590,30),'adv') },
  counter(x){ blob(x+330,-120,470,130); const f=V(420,110,bx(0,0,420,110,4,'#a8653a')+times(7,i=>bx(12+i*58,16,46,80,5,'#c07a48')+bx(12+i*58,16,46,8,4,'#dba06a'))); box3(x+120,-80,420,110,90,['none','linear-gradient(#f3d6a6,#e0b578)','#8a4f2a'],f);
    if(!bayRoi('espresso')) bill(V(130,100,bx(4,10,122,84,10,'#d9dfe4','stroke="#59606a" stroke-width="4"')+bx(14,20,102,20,5,'#e8483f')+times(3,i=>el_(34+i*30,30,6,6,'#fff'))+bx(22,46,86,34,4,'#59606a')+times(2,i=>bx(40+i*36,46,12,14,2,'#2a2a30')+bx(36+i*36,64,20,14,3,'#fff'))),130,100,x+210,-110,110);
    if(!['icemaker','gooseneck','bellprop','blender'].some(bayRoi)) bill(V(110,70,times(3,i=>`<g transform="translate(${i*36} ${[10,0,14][i]})">${bx(4,8,26,50,5,['#fff3','#fff3','#fff3'][i])}<path d="M4 10h28l-4 48H8z" fill="${['#8fd14c','#ff9d4a','#c98a5e'][i]}" stroke="#fff" stroke-width="2.500"/>${bx(1,4,34,8,4,'#fff')}<path d="M20 4L26-10" stroke="#e8483f" stroke-width="4"/></g>`)),110,70,x+430,-100,110);
    if(!bayRoi('ghe_bar')) for(const q of [190,330,470]) box3(x+q-24,20,48,46,44,['#8a4f2a','radial-gradient(#ff7a5c,#d9482f)','#6f3d20']) },
  kitchen(x){ blob(x+200,-160,330,120); hot(box3(x+60,-140,170,116,100,['none','linear-gradient(#59606a,#3f4650)','#6d7680'],V(170,116,bx(0,0,170,116,6,'#e8eef0')+times(4,i=>el_(28+i*38,18,8,8,'#e8483f'))+bx(18,38,134,64,8,'#2a2a30')+bx(26,46,118,48,6,'#ff9d4a','opacity=".75"')+el_(85,82,40,10,'#ffe27a','opacity=".7"'))),'act');
    bill(V(90,66,`<path d="M8 22h74l-6 40H14z" fill="#e8583c"/>`+el_(45,22,38,9,'#ffb45a')+el_(45,21,30,6,'#c9602c')+`<path d="M30 8q-6-6 0-12M48 6q-6-6 0-12" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>`),90,66,x+140,-180,116);
    box3(x+240,-140,150,100,100,['none','#f3d6a6','#a8653a'],V(150,100,bx(0,0,150,100,4,'#d99a5e')+bx(8,10,64,80,4,'#c07a48')+bx(78,10,64,80,4,'#c07a48')+el_(66,50,4,4,'#ffe9c0')+el_(84,50,4,4,'#ffe9c0')));
    bill(V(110,60,el_(34,44,26,12,'#fff')+el_(34,38,18,9,'#ff9d2e')+bx(66,14,30,42,6,'#8fd1e6')+el_(81,14,15,5,'#fff')),110,60,x+316,-180,100);
    box3(x+470,-130,110,220,100,['none','#9fd8d0','#6fb0a8'],V(110,220,bx(0,0,110,220,10,'#8fd8cc')+bx(8,8,94,74,8,'#aee8de')+bx(8,90,94,122,8,'#aee8de')+bx(16,44,7,28,3,'#fff')+bx(16,100,7,44,3,'#fff')));
    blob(x+330,60,110,46); hot(bill(V(110,54,`<path d="M8 20h94l-12 32H20z" fill="#e8483f"/>`+el_(55,20,47,11,'#ffd9a0')+times(9,i=>el_(26+i*7.5,17+i%3*3,7,5,['#7a4526','#c9743a','#a85a30'][i%3]))+`<path d="M55 28q8-8 12 0-4 8-12 12-8-4-12-12 4-8 12 0z" fill="#fff"/>`),110,54,x+330,60),'act') },
  wash(x){ blob(x+190,-60,350,150); hot(box3(x+60,-20,270,70,130,['none','linear-gradient(#aee6f7,#7fcbe6)','#d3e4ea'],V(270,70,bx(0,0,270,70,16,'#fff')+bx(0,0,270,12,6,'#e3eef2')+bx(0,40,270,30,14,'#d3e4ea')+el_(60,40,9,9,'#8fd0dc')+el_(135,40,9,9,'#ffb0c8')+el_(210,40,9,9,'#8fd0dc'))),'act');
    HM.tub=pl(270,70,`translate3d(${x+60}px,${F0()-70}px,${72}px)`,'none',V(270,70,times(11,i=>el_(22+i*23,6+i%2*5,17,14,'#fff')+el_(17+i*23,2+i%2*5,5,4,'#d6f1f5'))+bx(0,10,270,60,16,'#fff')+bx(0,40,270,30,14,'#d3e4ea')+el_(60,38,9,9,'#8fd0dc')+el_(135,38,9,9,'#ffb0c8')+el_(210,38,9,9,'#8fd0dc')),'tubf'); world2.append(HM.tub);
    box3(x+420,-150,150,96,80,['none','#fff','#a5c4cc'],V(150,96,bx(0,0,150,96,5,'#8fd0dc')+bx(8,10,64,76,4,'#aee6ee')+bx(78,10,64,76,4,'#aee6ee')));
    bill(V(140,74,bx(10,24,26,50,8,'#ff8fb4')+bx(16,12,14,14,3,'#fff')+bx(46,34,24,40,7,'#ffd24a')+bx(51,24,14,12,3,'#fff')+`<g fill="#fff" stroke="#c9dce2" stroke-width="2">${bx(82,52,52,20,9,'#fff')}${bx(86,34,44,20,9,'#ffd9a0')}</g>`),140,74,x+495,-180,96) },
  play(x){ const r=flr(x+150,F0()-.8,130,340,250,bayRoi('rug')?'radial-gradient(closest-side,#ffd24a 0 26%,#5f9ac4 27% 52%,#fff4dc 53% 74%,#c2384f 75% 94%,#5a2c18 95%)':'repeating-radial-gradient(closest-side,#ff7a6a 0 18%,#ffd98a 18% 36%,#5fc7b0 36% 54%)'); r.style.borderRadius='50%';
    blob(x+520,-120,200,90); box3(x+440,-110,150,70,90,['none','#8a5a34','#a8653a'],V(150,70,bx(0,0,150,70,6,'#d99a5e')+times(3,i=>bx(10+i*47,12,38,46,5,['#ff7a6a','#ffd24a','#5fc7b0'][i]))));
    bill(V(150,80,el_(34,52,26,26,'#ffd24a')+el_(26,44,7,7,'#fff','opacity=".7"')+el_(82,46,30,30,'#8f7ae0')+`<path d="M58 26l-4-20 18 12M106 26l4-20-18 12" fill="#8f7ae0"/>`+el_(72,44,4,5,'#2a1a40')+el_(92,44,4,5,'#2a1a40')+bx(114,34,30,44,5,'#5fc7b0')),150,80,x+514,-160,62);
    blob(x+100,-90,190,90); bill(V(170,120,`<path d="M10 104Q0 40 50 22Q90-10 126 24q44 26 34 80-74 26-150 0z" fill="#8f7ae0"/><path d="M50 22Q90-10 126 24q-20 34-76-2z" fill="#a99af0"/><path d="M20 96q64 18 130 0" stroke="#6a55b8" stroke-width="5" fill="none"/>`),170,120,x+100,-110);
    blob(x+420,70,70,34); HM.ball=hot(bill(V(64,64,`<g transform="scale(2.670)">${ICO.play.replace(/<\/?svg[^>]*>/g,'')}</g>`),64,64,x+420,72),'act') },
  loft(x){ blob(x+210,-70,380,210); hot(box3(x+60,-10,300,54,180,['none','linear-gradient(90deg,#fff6e2 0 26%,#ff8fb4 26% 100%)','#8a4f2a'],V(300,54,bx(0,0,300,54,6,'#a8653a')+bx(0,0,300,26,8,'#ff8fb4')+bx(0,0,78,26,8,'#fff6e2')+times(6,i=>el_(100+i*36,14,6,6,'#ffd0de'))+bx(0,40,300,14,4,'#8a4f2a'))),'act');
    bill(V(30,150,bx(0,0,30,150,10,'#a8653a')),30,150,x+54,-14); bill(V(110,60,bx(4,8,102,48,24,'#fff')+bx(12,14,86,30,15,'#fff6e2')),110,60,x+118,-120,54);
    box3(x+440,-160,110,80,80,['none','#e0a870','#8a4f2a'],V(110,80,bx(0,0,110,80,5,'#c07a48')+bx(8,10,94,28,4,'#d99a5e')+bx(8,44,94,28,4,'#d99a5e')+el_(55,24,4,4,'#ffe9c0')+el_(55,58,4,4,'#ffe9c0')));
    bill(V(120,140,el_(60,50,60,50,'#ffe9a8','opacity=".28"')+bx(54,70,12,60,4,'#8a5a34')+`<path d="M22 74l18-50h40l18 50z" fill="#ffc93c"/><path d="M22 74l18-50h14l-8 50z" fill="#ffe27a"/>`+el_(60,132,28,8,'#8a5a34')),120,140,x+495,-190,80);
    blob(x+510,70,130,56); hot(bill(V(120,130,`<g transform="translate(22 0) scale(.76)">${eggSVG('golden').replace(/ width="200" height="260"/,' width="100" height="130"')}</g><path d="M4 84q56 26 112 0l-12 38q-44 14-88 0z" fill="#c98a2e"/>`+times(18,j=>`<path d="M${8+j*6} ${88+Math.sin(j/5.7)*8}q${j%2?10:-9} 8 ${j%3*7-7} 22" stroke="${j%2?'#ffd98a':'#a8712a'}" stroke-width="4" fill="none" stroke-linecap="round"/>`)),120,130,x+510,72),'egg') },
  gym(x){ const m=flr(x+230,F0()-.8,130,250,170,'repeating-linear-gradient(90deg,#4fb0a0 0 60px,#46a090 60px 63px)'); m.style.borderRadius='12px';
    bill(V(20,120,bx(8,0,4,120,0,'#3f4650')),20,120,x+320,-30,210); HM.bag=hot(bill(V(90,180,bx(12,10,66,160,30,'#e8483f')+bx(12,10,66,160,30,'url(#cy)')+bx(12,56,66,14,0,'#fff3dc')+bx(12,112,66,14,0,'#fff3dc')+`<path d="M24 14L45 0l21 14" stroke="#3f4650" stroke-width="5" fill="none"/>`),90,180,x+320,-28,36),'act'); blob(x+320,-24,90,40);
    blob(x+110,-150,210,90); box3(x+30,-130,170,90,70,['none','#59606a','#3f4650'],V(170,90,bx(0,0,170,90,6,'#6d7680')+times(2,r=>bx(8,30+r*40,154,7,0,'#3f4650')+times(3,i=>`<g transform="translate(${14+i*50} ${10+r*40})">${bx(12,8,18,6,0,'#cfd6dc')}${bx(0,0,12,22,4,['#ffc93c','#5fc7b0','#ff7a6a'][i])}${bx(30,0,12,22,4,['#ffc93c','#5fc7b0','#ff7a6a'][i])}</g>`))));
    blob(x+540,-90,170,80); bill(V(170,150,bx(14,60,12,90,3,'#59606a')+bx(144,60,12,90,3,'#59606a')+bx(0,58,170,8,4,'#cfd6dc')+times(2,i=>el_(18+i*134,62,16,44,'#3f4650')+el_(18+i*134,62,9,28,'#e8483f'))),170,150,x+530,-110);
    blob(x+520,74,120,54); hot(bill(gemSVG({id:'nha',col:'#a07af0',d:'M12 4l6 7h-3.500v6h-5v-6H6z'},.8),84,160,x+520,74),'evo') },
  /* bốn ô mở sẵn ở hàng trước cho dễ chạm; bốn ô mở thêm nằm phía sau, trên luống cao */
  garden(x){ for(let i=0;i<13;i++) bill(V(50,86,`<path d="M12 86V18l13-16 13 16v68z" fill="${i%2?'#e0b070':'#d9a460'}"/><path d="M25 2l13 16v68H28z" fill="#b57c40"/>`),50,86,x+25+i*49,ZB+16); bill(V(640,12,bx(0,0,640,11,3,'#a8713f')),640,12,x+320,ZB+18,46);
    HM.plots=[]; for(let i=0;i<8;i++){ const px=x+58+(i%4)*136, sau=i>3, z=sau?-150:-16, f=hot(box3(px,z,116,sau?LUONG:24,92,['linear-gradient(#b57c40,#8a5a2c)','#5c3420','#8a5a2c']),'plot'+i), t=f.previousSibling; t.style.background='repeating-linear-gradient(0deg,#6b3d24 0 12px,#54301c 12px 18px)'; t.style.boxShadow='inset 0 0 0 7px #b57c40'; hot(t,'plot'+i);
      HM.plots.push({x:px+58,z:z-34,cao:sau?LUONG-24:0,el:hot(bill('',130,170,px+58,z-34,sau?LUONG-4:20,'pln'),'plot'+i),k:''}) }
    blob(x+604,-120,80,40); bill(V(70,90,bx(6,10,58,78,12,'#a8713f')+times(2,i=>bx(4,26+i*36,62,7,2,'#59606a'))+el_(35,12,29,8,'#6fc8ee')),66,86,x+606,-150) }
};
/* ---------- cây trong vườn: 4 nấc lớn, quả đúng loại hạt ---------- */
const CROP={arabica:['#d9362c','#3f8a42'],robusta:['#a8402a','#356f3a'],green:['#b7e36a','#4f9a3c'],oolong:['#8fb84c','#3f7d3a'],cacao:['#c9782c','#3a7d42'],lemon:['#ffe23c','#55a040'],orange:['#ff9427','#43903a'],berry:['#f0324f','#4a9a4c'],mint:['#8ff0b8','#3fb070'],ginger:['#e8c070','#6fa848'],
  bo:['#5f8a34','#3a7a42'],saurieng:['#b8b04a','#4a8a3c'],dao:['#ff9a8a','#5a9a4c'],hong:['#ff7a2a','#4a8a42'],shan:['#dff0c0','#3f7a4a'],dua:['#9ac45a','#2f8a4c'],xoai:['#ffc02e','#3a8548'],buoi:['#e0e070','#4a9444'],atiso:['#a88ad0','#6aa88a']};
/* mầm non: hạt nứt vỏ trên ụ đất, rồi thân vươn lên với hai lá mầm */
function mamSVG(id,p,lf){
  const vo=HATVO[id]||'#a86a3a', h=10+p*1.1, r=.55+p/52;
  return el_(65,160,32,9,'#3f2114')+el_(63,157,27,8,'#6b3d24')+el_(54,155,8,3,'#8a5636')+
   `<path d="M65 154q-3-${h*.6} 0-${h}" stroke="#8fce5a" stroke-width="6" fill="none" stroke-linecap="round"/>`+
   `<g transform="translate(65 ${155-h}) scale(${r})"><path d="M0 2C-8-16-26-20-36-12-32 6-14 10 0 2z" fill="${lf}"/><path d="M0 2C6-20 26-28 38-18 34 2 16 10 0 2z" fill="${lf}"/><path d="M0 2C6-20 26-28 38-18 24-18 10-10 0 2zM0 2C-8-16-26-20-36-12-24-12-10-8 0 2z" fill="#fff" opacity=".28"/><path d="M0 2q3-9 1-17-7 7-1 17z" fill="#b8e87a"/></g>`+
   (p<20?`<g transform="translate(78 153) rotate(24)">${el_(0,0,11,8,vo)}${el_(-3,-3,4,2,'#fff','opacity=".45"')}<path d="M-9 1q9 5 18-1" stroke="#0004" stroke-width="2" fill="none"/></g>`:'');
}
const HATVO={arabica:'#d9a45a',robusta:'#8a5230',green:'#7a5a34',oolong:'#7a5a34',shan:'#7a5a34',cacao:'#8a3f22',lemon:'#efe0a8',orange:'#f0dfb4',buoi:'#f0dfb4',berry:'#e0b040',mint:'#4a3a2a',ginger:'#e2b765',bo:'#a8683a',saurieng:'#d8b070',dao:'#b8683a',hong:'#6a3a1c',dua:'#8a5230',xoai:'#e8c884',atiso:'#8a7a5a'};
/* gói hạt giống: túi giấy cùng màu với loại cây, hình nông sản ở giữa, mầm nhú trên miệng túi */
const GOIHAT={};
function goiHat(id){
  if(GOIHAT[id]) return GOIHAT[id]; const [fc,lf]=CROP[id]||['#ffd24a','#4a9a5c'], O='stroke="#5a2c18" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', q=veNL(id).replace('<svg ','<svg x="13" y="20" width="22" height="22" ');
  return GOIHAT[id]=`<svg viewBox="0 0 48 48"><path d="M24 12V8" ${O} fill="none"/><path d="M24 9Q15 10 13 2q10-1 11 7zM24 9q8 1 11-6-9-2-11 6z" fill="#7ec95a" ${O}/><path d="M9 12h30l1.500 31q-16.500 4-33 0z" fill="${lf}" ${O}/><path d="M33.500 17h5.700l1.300 26q-3 .8-6 1.300z" fill="#000" opacity=".14"/><path d="M8 11.500l3-2.500 3 2.500 3.300-2.500 3.300 2.500L24 9l3.400 2.500L30.700 9l3.300 2.500L37 9l3 2.500V17H8z" fill="${fc}" ${O}/><circle cx="24" cy="31" r="12.500" fill="#fffbe9" ${O}/>${q}</svg>`;
}
/* thời gian còn lại của cây, tính theo giờ thật */
const conCay=st=>{ const m=Math.max(1,Math.ceil((st.left||0)*60)), h=Math.floor(m/60); return h?h+' giờ'+(m%60?' '+m%60+' phút':''):m+' phút' };
function plantSVG(id,p){
  const [fc,lf]=CROP[id]||['#ffd24a','#4a9a5c'], n=p>=100?3:p>62?2:p>26?1:0, tea=id==='green'||id==='oolong'||id==='mint'||id==='shan', k=.7+.3*((p%37)/37); let s='';
  if(n===0) s=mamSVG(id,p,lf);
  else { const h=[0,54,88,100][n], L=(x,y,r,c)=>el_(x,y,r,r*.82,c); s=`<path d="M65 162Q61 ${162-h*.5} 65 ${162-h*.7}" stroke="#7a4a2c" stroke-width="${5+n*2}" fill="none"/>`;
    const pts=[[0,0,1],[-.55,.22,.8],[.55,.24,.8],[-.3,-.42,.72],[.32,-.4,.72],[0,-.72,.55]], q=[0,17,28,34][n]; pts.forEach(a=>s+=L(65+a[0]*q*1.6,162-h*.72+a[1]*q*1.500,q*a[2],lf)); pts.forEach(a=>s+=L(68+a[0]*q*1.500,157-h*.72+a[1]*q*1.500,q*a[2]*.62,'#fff" opacity=".16'));
    if(n===2) [[-20,4],[16,-12],[2,18],[-6,-28],[28,14]].forEach(a=>s+=times(5,i=>el_(65+a[0]+Math.cos(i*1.257)*5,162-h*.72+a[1]+Math.sin(i*1.257)*5,4,4,id==='cacao'?'#ffb0c8':'#fff'))+el_(65+a[0],162-h*.72+a[1],3,3,'#ffd24a'));
    if(n===3) [[-34,8],[30,-6],[4,26],[-14,-26],[36,26],[0,0],[16,-44]].forEach(a=>{ const X=65+a[0],Y=162-h*.72+a[1]; s+=tea?`<path d="M${X} ${Y+10}q-13-10 0-26 13 16 0 26z" fill="${fc}" stroke="${lf}" stroke-width="2"/>`:el_(X,Y,id==='cacao'?8:10,id==='cacao'?14:10,fc,'stroke="#fff3" stroke-width="1"')+el_(X-3,Y-4,3,3,'#fff','opacity=".8"') }) }
  return V(130,170,s);
}
function gardenPaint(){
  HM.plots.forEach((q,i)=>{ const st=plotState(i), n=st.kind==='growing'?Math.floor(st.pct/6):0, k=st.kind+(st.seed||'')+n+(HM.pick===i?'p':''); if(k===q.k) return; const was=q.k; q.k=k;
    q.el.innerHTML=st.kind==='locked'?V(130,170,`<g transform="translate(40 96)">${bx(4,22,42,36,7,'#ffc93c','stroke="#8a5a14" stroke-width="3"')}<path d="M13 22v-8a12 12 0 0124 0v8" fill="none" stroke="#8a9aa8" stroke-width="6"/>${el_(25,38,5,5,'#8a5a14')}</g>`):st.kind==='empty'?V(130,170,`<g opacity="${HM.pick===i?1:.6}">${el_(65,146,17,17,HM.pick===i?'#ffd24a':'#fff3dc')}<path d="M65 137v18M56 146h18" stroke="#5a2c18" stroke-width="5" stroke-linecap="round"/></g>`):plantSVG(st.seed,st.pct);
    q.el.classList.toggle('ripe',st.kind==='ready'); if(was&&st.kind==='ready'&&HM.on&&HM.z===NZ-1){ for(let j=0;j<6;j++) add({img:pic('star'),x:q.x+rnd(-40,40),y:-60-q.cao-rnd(0,90),z:q.z+20,vy:-40,s:20,life:700}); S_('mem') } });
}
/* ---------- dựng cả dải ---------- */
function homeScene(){
  wipe(); HM.tub&&HM.tub.remove(); bushes=[]; HM.th=HM.z; HM.tv=0; HM.dich=null; HM.cuon=HM.cuon||0; datTron();
  /* đèn đường và đèn từng phòng, sáng khi trời tối */
  LIGHTS=[226,440].flatMap(q=>[{x:q,y:F0()-219,z:-60,r:170,a:1},{x:q,y:F0(),z:-30,r:200,a:.55,f:.34}]);  LIGHTS.push({x:(NZ-1)*RW+604,y:F0()-150,z:-120,r:170,a:.9});
  const src=[1,2,3].map(i=>'data:image/svg+xml,'+encodeURIComponent(bushSVG(i)));
  HM.bui=h=>[[0,-60,-420],[0,60,-520],[0,250,-600],[0,450,-540],[0,620,-620],[0,-70,-170],[0,-60,-300],...[0,1,2,3,4].map(i=>[NZ-1,60+i*130,-470-i%2*90])].forEach((b,i)=>{ if(b[0]!==h) return; const im=document.createElement('img'); im.src=src[i%3]; im.alt=''; im.className='bush'; im.style.cssText=`width:160px;height:136px;left:-80px;top:-136px;transform:translate3d(${b[0]*RW+b[1]}px,0,${b[2]}px) scale(1.15)`; host.append(im) });
  HM.rm=[];
  ZONES.forEach((Z,i)=>{ lampX=[]; const R_=ROOM[Z.id], x=i*RW, out=!R_.w; host=document.createElement('div'); host.className='rm3'; world1.append(host); HM.rm.push(host); pl(RW,TRAY,`translate3d(${x}px,${-TRAY}px,${ZF}px)`,'linear-gradient(#c98a52,#7f4a28)'); if(!out) flr(x,F0()-WH,ZB+16,RW,30,'#a8653a'); flr(x,F0(),ZF,RW,DEP,R_.f).style.backgroundPosition='0 0';
    if(!out){ pl(RW,WH,`translate3d(${x}px,${F0()-WH}px,${ZB}px)`,R_.w,V(RW,WH,R_.b()),'wal'); flr(x,F0()-.4,ZB+90,RW,90,'linear-gradient(rgba(44,12,24,.6),rgba(44,12,24,.18) 45%,transparent)'); }
    for(const [dx,c] of [i>0&&[7,'#d9bd94'],i<NZ-1&&[RW-7,'#e8d2b0']].filter(Boolean)) pl(240,WH,`translate3d(${x+dx}px,${F0()-WH}px,${ZB+240}px) rotateY(90deg)`,`linear-gradient(90deg,${c},#b08a60)`);
    for(const dx of [i>0&&1,i<NZ-1&&RW-13].filter(Boolean)) pl(12,WH,`translate3d(${x+dx}px,${F0()-WH}px,${ZB+240}px)`,'linear-gradient(90deg,#fff3dc,#e0c090)');
    if(i<NZ-1) noiPhong(i,x); HM.bui(i);
    if(!out){ if(!lampX.length) lampX=[320]; for(const l of lampX) LIGHTS.push({x:x+l,y:F0()-WH+70,z:ZB+16,r:120,a:1},{x:x+l,y:F0()-WH+150,z:ZB+30,r:210,a:Z.id==='loft'?.25:.5}); LIGHTS.push({x:x+320,y:F0(),z:50,r:300,a:Z.id==='loft'?.3:.55,f:.36}) }
    FURN[Z.id](x) }); host=null; nvDung(); HM.tubT=HM.tub.style.transform; vongXoay(1);
  for(const k of ['A','B']) world1.append(U[k].sh,U[k].co); HM.plots.forEach(q=>q.k=''); gardenPaint(); if(BA.on) BA.g.forEach((g,i)=>g&&khachDung(g,i));
}
/* ---------- đi lại và làm việc ---------- */
const petAt=()=>zoneIx(U.A.x), zoneIx=x=>(Math.floor(x/RW)%NZ+NZ)%NZ;
async function walk(x,z=80){
  const u=U.A, id=HM.wid=(HM.wid||0)+1; x=Math.max(50,Math.min(NZ*RW-50,x)); z=Math.max(30,Math.min(130,z)); noiVong(x); HM.dich=x;
  u.face_=x>u.x?1:-1; while(Math.hypot(x-u.x,z-u.z)>4&&HM.wid===id&&HM.on){ const far=Math.abs(x-u.x), st=far>900?230:far>300?130:74, d=Math.hypot(x-u.x,z-u.z), q=Math.min(1,st/d); tw(u,{y:-26,sx:.95,sy:1.07},85).then(()=>tw(u,{y:0,sx:1.07,sy:.93},85,'in')); await tw(u,{x:lerp(u.x,x,q),z:lerp(u.z,z,q)},175,'lin'); if(Math.random()<.5) dust(u,1) }
  if(HM.wid!==id||!HM.on) return false; tw(u,{sx:1,sy:1},120); u.face_=1; return true;
}
const setZone=i=>{ if(HM.z===i) return; HM.z=i; homeDock() };
async function goRoom(i,then){ HM.pick=null; HM.z=i; homeDock(); const ok=await walk(XC(i)+(i===0?20:0),80); if(ok&&then) await doRoom(i) }
const care=k=>{ const lv0=S.pet.level, tr=S.pet.ailments.map(a=>({id:a.id,prog:a.prog||0})); try{ applyAct(k) }catch(_){} gauges(); sauCham(tr); if(S.pet.level>lv0) lenCap(S.pet) };
const VIECO={kitchen:'feed',wash:'clean',play:'play',loft:'sleep',gym:'train'};
async function doRoom(i){
  if(HM.busy||!HM.on) return; HM.busy=true; const vk=VIECO[ZONES[i].id], cam_=vk&&chanViec(vk); if(cam_){ await khongLam(cam_); HM.busy=false; if(HM.on) face(U.A,'ok'); return } const u=U.A, id=ZONES[i].id, x=i*RW, hop=async(X,Z,Y,ms=360)=>{ tw(u,{sx:1.15,sy:.82},90); await sleep(100); tw(u,{x:X,z:Z,sx:1,sy:1},ms,'lin'); await tw(u,{y:Y-110},ms/2); u.gy=-Y; await tw(u,{y:Y},ms/2,'in') };
  try{
    if(id==='kitchen'){ await walk(x+250,64); face(u,'happy'); for(let n=0;n<4;n++){ for(let j=0;j<4;j++) add({img:pic(['bean','choc','bean'][j%3]),x:x+300+rnd(-20,20),y:-60,z:90,vx:rnd(-60,60),vy:-rnd(120,220),g:700,s:rnd(12,20),life:520,floor:1}); S_('feed'); await tw(u,{rot:14,sx:1.08,sy:.92},110); await tw(u,{rot:0,sx:1,sy:1},120) } hearts(u); care('feed') }
    else if(id==='wash'){ await walk(x+195,90); await hop(x+195,10,-34); face(u,'happy'); S_('clean'); HM.tub.classList.add('on'); for(let n=0;n<34;n++) add({img:pic('bubble'),x:u.x+rnd(-120,120),y:-90,z:80,vy:-rnd(60,170),vx:rnd(-30,30),s:rnd(16,46),life:1500,t:-n*60}); for(let n=0;n<5;n++){ await tw(u,{rot:8},190); await tw(u,{rot:-8},190) } tw(u,{rot:0},100); HM.tub.classList.remove('on'); await hop(x+400,90,0); burst(mid(u),pic('dropw'),14,260,18); for(let j=0;j<5;j++) add({img:pic('star'),x:u.x+rnd(-60,60),y:-TRAY-rnd(20,130),z:u.z+20,s:26,grow:1,life:700,t:-j*70}); care('clean') }
    else if(id==='play'){ const b=HM.ball; b.style.opacity=0; await walk(x+300,90); face(u,'happy'); for(let n=0;n<4;n++){ S_('play'); add({img:pic('play'),s:60,life:640,vr:9,path:(p,t)=>{ p.x=u.x+Math.sin(t*3.14)*(n%2?-90:90); p.z=u.z+10; p.y=-TRAY-u.h-24-Math.sin(t*3.140)*190 }}); await sleep(500); await tw(u,{y:-70},100); await tw(u,{y:0},110,'in') } b.style.opacity=1; hearts(u); care('play') }
    else if(id==='loft'){ await walk(x+230,100); await hop(x+215,-62,-54); face(u,'sleepy'); dimTo(.5,700); S_('sleep'); tw(u,{sy:.86,sx:1.08},400); for(let n=0;n<4;n++){ add({img:pic('zz'),x:u.x+50,y:-TRAY-54-u.h,z:u.z+30,vx:26,vy:-60,s:30+n*7,life:1300}); await sleep(620) } dimTo(0,500); face(u,'happy'); tw(u,{sx:1,sy:1},200); await hop(x+250,90,0); care('sleep') }
    else if(id==='gym'){ await walk(x+250,40); const b=HM.bag; for(let n=0;n<5;n++){ await tw(u,{x:x+270,rot:12,sx:1.12},80,'in'); S_('hit'); bump(6); const m={x:x+322,y:-130,z:0}; glow(m,'#ffd24a',70,200); sparks(m,'#fff',7); b.classList.remove('hitb'); void b.offsetWidth; b.classList.add('hitb'); await tw(u,{x:x+226,rot:0,sx:1},170) } const con34=trainLeft(); if(con34) num(u,'+1','#ffd93b',34); else bao34(ICO.gym,'Hôm nay tập đủ rồi, mai tập tiếp'); hearts(u); care('train') }
    else if(id==='counter'){ HM.busy=false; banMo(); return }
    else if(id==='garden'){ const r=HM.plots.findIndex((q,n)=>plotState(n).kind==='ready'), e=HM.plots.findIndex((q,n)=>plotState(n).kind==='empty'); HM.busy=false; if(r>=0) await plotTap(r); else if(e>=0) await plotTap(e); return }
    else if(id==='street'){ HM.busy=false; return }
    LUU.ban=true;
  } finally{ HM.busy=false; if(HM.on&&!BA.on){ await sleep(300); face(u,'ok'); Object.assign(u,{rot:0}) } }
}
const hearts=u=>{ for(let i=0;i<6;i++) add({img:pic('heart'),x:u.x+rnd(-46,46),y:-TRAY-u.h*rnd(.5,1),z:u.z+20,vy:-rnd(60,110),s:rnd(18,32),life:950,t:-i*60}) };
const cropPic=id=>sprite('c:'+id,veNL(id),96);
async function plotTap(i){
  if(HM.busy) return; const st=plotState(i), q=HM.plots[i]; if(st.kind==='locked'){ if(i===gardenState().plots){ datMua(); return } S_('nav'); q.el.classList.remove('nod'); void q.el.offsetWidth; q.el.classList.add('nod'); return }
  if(st.kind==='empty'){ HM.pick=i; homeDock(); gardenPaint(); S_('tap'); walk(q.x+(i%4===3?-90:86),70); return }
  if(!await walk(q.x+(i%4===3?-90:86),70)||HM.busy||plotState(i).kind!==st.kind) return; q.el.classList.remove('nod'); void q.el.offsetWidth; q.el.classList.add('nod');
  if(st.kind==='growing'){ S_('nav'); bao34(veNL(st.seed),'Còn '+conCay(plotState(i))+' nữa là chín') }
  if(st.kind==='ready'){ HM.busy=true; const had=haveMat(st.seed); harvest(i); const n=haveMat(st.seed)-had; S_('coin'); face(U.A,'happy'); burst({x:q.x,y:-110-q.cao,z:q.z+20},pic('leaf'),10,220,22); for(let j=0;j<Math.max(3,n);j++) add({img:cropPic(st.seed),s:54,life:900,t:-j*90,path:(p,t)=>{ p.x=lerp(q.x,U.A.x,E.io(t)); p.z=lerp(q.z+30,U.A.z+10,t); p.y=lerp(-110-q.cao,-70,t)-Math.sin(Math.PI*t)*150 }}); gardenPaint(); await sleep(820); num(U.A,'+'+n,'#ffd93b',40); await tw(U.A,{y:-56},140); await tw(U.A,{y:0},130,'in'); face(U.A,'ok'); HM.busy=false; homeDock() }
}
async function sow(seed){
  const i=HM.pick, q=HM.plots[i]; if(i==null||HM.busy) return; HM.busy=true; HM.pick=null; homeDock(); await walk(q.x+(i%4===3?-90:86),70); tw(U.A,{rot:12},120); S_('tap');
  for(let j=0;j<5;j++) add({img:pic('bean'),s:15,life:420,t:-j*50,path:(p,t)=>{ p.x=lerp(U.A.x,q.x+(j-2)*14,t); p.z=lerp(U.A.z,q.z+20,t); p.y=lerp(-80,-40-q.cao,t)-Math.sin(Math.PI*t)*70 }}); await sleep(560); plantSeed(i,seed); gardenPaint(); for(let j=0;j<5;j++) add({k:'puff',x:q.x+rnd(-30,30),y:-40-q.cao,z:q.z+20,vy:-40,c:'#a8703f',s:20,life:420}); tw(U.A,{rot:0},140); HM.busy=false;
}
/* ---------- thanh dưới, đồng hồ chăm sóc ---------- */
function homeDock(){
  const e=$q('.rooms'); if(BA.on){ e.classList.remove('sao30','mo30'); return banDock() } e.classList.remove('sao30','mo30'); if(HM.pick!=null){ const inv=invOf(); e.innerHTML=Object.keys(CROP).filter(k=>DB.seedById[k]&&inv.seeds[k]>0).map(k=>`<button class="rm gieo25" data-seed="${k}" data-t="${DB.seedById[k].name}" data-d="${inv.seeds[k]} hạt, lớn trong ${DB.seedById[k].hours} giờ" aria-label="Gieo ${DB.seedById[k].name}, lớn trong ${DB.seedById[k].hours} giờ">${goiHat(k)}<em>${DB.seedById[k].hours} giờ</em><u>${inv.seeds[k]}</u></button>`).join(''); return }
  saoVe(e);
}
const GA=[['hunger','kitchen'],['energy','loft'],['happy','play'],['clean','wash']];
function gauges(){ $q('.gau').innerHTML=GA.map(([k,ic])=>{ const v=Math.round(S.pet.care[k]); return `<button class="gg" data-room="${ZONES.findIndex(z=>z.id===ic)}" data-go="1" style="--v:${v};--c:${v<35?'#e8483f':v<65?'#f0a02c':'#58b84e'}" aria-label="${k} ${v}">${ICO[ic]}</button>` }).join('')+(v=>`<button class="gg ${S.pet.ailments.length?'om28':''}" data-m="kn" data-trang="khoe" style="--v:${v};--c:${v<35?'#e8483f':v<65?'#f0a02c':'#58b84e'}" aria-label="Sức khoẻ ${v}">${ICO.khoe}</button>`)(Math.round(S.pet.care.health)); benhThe() }
function homeOpen(){
  HM.on=true; HM.busy=false; HM.pick=null; HM.wid=(HM.wid||0)+1; TH=OUT.caonguyen; backdrop(); homeScene(); const u=U.A; U.B.pet=null; U.B.el.style.display='none'; U.B.sh.style.opacity=0; face(u,'ok'); Object.assign(u,{gy:0,x:XC(HM.z),z:80,y:0,rot:0,sx:1,sy:1,op:1,down:false}); HM.ox=0; Object.assign(cam,home,{x:u.x}); homeDock(); gauges(); $q('.side').className='side nut27'; $q('.side').innerHTML=nutNgan('side',ICO.o4)+`<button data-m="gear" aria-label="Trang bị">${ICO.giap}</button><button data-m="fash" aria-label="Thời trang">${ICO.mu}</button><button data-m="so" aria-label="Sổ sưu tầm">${ICO.so}</button><button data-m="viec" aria-label="Nhiệm vụ">${ICO.viec}</button><button data-m="sotc" aria-label="Sổ thu chi, báo cáo">${ICO.sotc41}</button><button data-m="cho" aria-label="Cửa hàng">${ICO.cho}</button><button data-m="doi" aria-label="Tổ đội và lai tạo">${ICO.doi}</button><button data-m="kn" data-trang="skill" aria-label="Cây kỹ năng">${ICO.skill}</button><button data-m="truyen" aria-label="Truyện, thư, sổ quái">${ICO.truyen35}</button>`; baoViec(); khungVe();
}
function homeTick(ms){ benhTick(ms); tinhTick(ms);
  vongTick(ms); const u=U.A, tx=BA.on?15:(vong(u.x,u.z).x-XC(HM.th))*.5; HM.ox=(HM.ox||0)+(tx-(HM.ox||0))*Math.min(1,ms/260); cam.x=XC(HM.th)+HM.ox; if(petAt()!==HM.z&&!HM.busy&&HM.pick==null) setZone(petAt());
  /* cây lớn theo giờ thật; chế độ thử thì chín trong khoảng 40 giây */
  if(S.thu) gardenState().slots.forEach(s=>{ if(s) s.start-=ms*DB.seedById[s.seed].hours*36e5/40000 }); if((HM.gt=(HM.gt||0)+ms)>400){ HM.gt=0; gardenPaint() }
}
/* chạm xuống sàn: đổi điểm trên màn hình ra vị trí trên mặt sàn */
function floorAt(X,Y){
  const b=-cam.pitch*Math.PI/180,c=Math.cos(b),s=Math.sin(b),h=F0()-cam.y,A_=(X-OX)/P,B_=(Y-OY)/P, z1=(B_*(P-h*s-cam.d)-h*c)/(B_*c-s), x1=A_*(P-(h*s+z1*c+cam.d)), a=-(cam.yaw+cam.sw)*Math.PI/180;
  return vongNguoc(x1*Math.cos(a)+z1*Math.sin(a)+cam.x,-x1*Math.sin(a)+z1*Math.cos(a)+cam.z);
}
ICO.dropw=drop_('#6fc8ee','#fff');
