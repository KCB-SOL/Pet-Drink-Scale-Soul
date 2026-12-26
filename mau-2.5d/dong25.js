/* ==================== chuyển động khi tung skill, trúng đòn, né đòn ==================== */
/* bóng sáng để lại phía sau khi di chuyển nhanh: chép dáng pet một lần rồi dùng lại */
const bongSang=u=>{ if(!u.bs_||u.bsOf!==u.pics){ const c=u.bs_||document.createElement('canvas'); c.width=c.height=200; const g=c.getContext('2d'); if(u.base.width>1) g.drawImage(u.base,0,0,200,200); g.globalCompositeOperation='source-in'; g.fillStyle='#fff6d8'; g.fillRect(0,0,200,200); u.bs_=c; u.bsOf=u.pics } return u.bs_ };
const boMat=(u,a=.5,life=260,t=0)=>{ const s=BOX*u.k, im=bongSang(u); add({img:im,back:1,s,a,life,t,x:u.x,y:-TRAY+u.y-(u.foot*u.k-s/2),z:u.z-6,rot:u.rot*Math.PI/180}) };
const vet=(u,n=4,gap=34)=>{ if(LV>1) return; for(let i=0;i<n;i++) sleep(i*gap).then(()=>boMat(u,.42,220)) };

/* lấy đà: mỗi kiểu skill một tư thế */
async function laDa(u,k,id,d){
  const s=spot(u.side), F=DB.skillFx[id]||DB.skillFx.tackle, c=F.c, m=mid(u);
  if(k>1){ tw(u,{sx:1.16,sy:.8,rot:-7*d,x:s.x-16*d},75); await sleep(85); return }
  T_n(N_(9),i=>{ const o=i/9*TAU; add({k:'glow',c,s:rnd(14,24),life:260,t:-i*10,path:(p,t)=>{ const r=86*(1-E.in(t)); p.x=m.x+Math.cos(o+t*3)*r; p.y=mid(u).y+Math.sin(o+t*3)*r*.8; p.z=m.z+12 }}) });
  if(MELEE.has(id)){ tw(u,{sx:1.24,sy:.72,rot:-13*d,x:s.x-34*d},190,'out'); await sleep(200); dust(u,5) }                                  /* thu mình rồi lao */
  else if(['orbit','fly'].includes(F.m)){ tw(u,{y:-54,rot:-360*d,sx:.94,sy:1.08},250,'out').then(()=>{ u.rot=0; tw(u,{y:0},90,'in') }); await sleep(260) }  /* nhảy xoay một vòng */
  else if(F.m==='quake'){ tw(u,{y:-92,sx:.9,sy:1.14},150); await sleep(160); await tw(u,{y:0,sx:1.3,sy:.7},80,'in'); ring(u.x,u.z,c,150,380,16); dust(u,8) }   /* bật lên giậm đất */
  else { tw(u,{sx:.88,sy:1.16,rot:-15*d,x:s.x-22*d,y:-12},190,'out'); await sleep(200) }                                                   /* ngả ra sau rồi ném */
}

/* trúng đòn: nhẹ thì giật mình, nặng thì bật lùi nảy đất, chí mạng thì văng xoay một vòng */
async function dinhDon(d,dir,pow,crit,big){
  const s=spot(d.side), x1=s.x+dir*(18+pow*46);
  if(crit){
    tw(d,{sx:.66,sy:1.3,x:s.x+dir*14,rot:dir*8},50); hitstop(120); await sleep(56); vet(d,4,40);
    tw(d,{sx:1,sy:1},90); tw(d,{x:x1+dir*12,rot:dir*360},250,'out'); await tw(d,{y:-78-pow*46},140); await tw(d,{y:0},130,'in'); d.rot=0; dust(d,8); ring(d.x,d.z,'#f3d2a2',120,300,12);
    await tw(d,{sx:1.32,sy:.66},60); tw(d,{sx:1,sy:1},300,'back'); await tw(d,{y:-16},70); await tw(d,{y:0},70,'in'); tw(d,{x:s.x},260+pow*120,'io');
  } else if(pow>.45){
    tw(d,{sx:.74,sy:1.2,rot:dir*18,x:s.x+dir*10},50); hitstop(60*big); await sleep(54);
    tw(d,{x:x1,rot:dir*26,sx:.94,sy:1.06},170,'out'); await tw(d,{y:-40},90); await tw(d,{y:0},90,'in'); dust(d,6); tw(d,{rot:-dir*8,sx:1.18,sy:.82},80).then(()=>tw(d,{rot:0,sx:1,sy:1},240,'back')); await sleep(90); tw(d,{x:s.x},280,'io');
  } else {
    tw(d,{sx:.8,sy:1.16,x:s.x+dir*20,rot:dir*10},50); hitstop(60*big); await sleep(60); dust(d,4);
    for(const q of [-7,5,0]) await tw(d,{x:s.x+dir*(12+q),rot:q*dir,sx:1,sy:1},44,'io'); tw(d,{x:s.x,rot:0},190,'back');
  }
}

/* né đòn: bốn kiểu, để lại bóng mờ ở chỗ cũ, thời gian chậm lại một nhịp */
let neLan=0;
async function neDon(d,dir,near){
  const s=spot(d.side); S_('nav'); boMat(d,.7,480); if(!skip&&!calm){ slow=.55; sleep(150).then(()=>slow=1) } face(d,'happy');
  add({img:glyph('quickstep'),x:d.x,y:-TRAY-d.h-44,z:d.z,vy:-50,s:44,life:700}); vet(d,3,36);
  const kieu=(neLan++)%4;
  if(kieu===0){ dust(d,5); await tw(d,{x:s.x+dir*78,rot:dir*20},110); tw(d,{rot:0},140) }                                                    /* lách ra sau */
  else if(kieu===1){ await tw(d,{y:-150,sx:.88,sy:1.16,rot:-dir*180},150); await tw(d,{y:-104,rot:-dir*360},120,'lin'); await tw(d,{y:0,sx:1.2,sy:.8},90,'in'); d.rot=0; dust(d,8) }  /* lộn qua đầu */
  else if(kieu===2){ await tw(d,{sx:1.42,sy:.42},80); await sleep(190); tw(d,{sx:.92,sy:1.14,y:-22},110) }                                     /* rạp người cho đòn bay qua */
  else { await tw(d,{z:s.z+78,x:s.x+dir*26,rot:-dir*16},120); await sleep(60); tw(d,{rot:0},120) }                                            /* bước ngang */
}
