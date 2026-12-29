/* ==========================================================
   LEO THÁP: tháp tròn xoay theo từng tầng, vẽ trên canvas.
   110 tầng, 11 chặng, phó boss, boss, sức mạnh đối thủ, phần thưởng: lấy từ DB.tower.
   ========================================================== */
const TV={on:false,f:9,best:8,pf:9,look:0,hop:0,busy:false,hits:[]};
const FH=56, TR=()=>port?132:178, TP=()=>port?168:226;
const stOf=f=>Math.max(1,Math.min(11,Math.floor((Math.round(f)-1)/10)+1));
const ghost=f=>{ const b=DB.isBossFloor(f)?DB.towerStage(f).boss:DB.isMiniFloor(f)?DB.miniOf(f):null; if(!b) return null; const key='t:'+f; if(IMG[key]) return IMG[key]; const g=(DB.isBossFloor(f)?bossGhost:miniGhost)(f); g.name=b.name; return sprite(key,petSVG(g,'ok','t'+f,{industrial:true}),220) };
const MARK=i=>sprite('mk'+i,propSVG(i,0),220);
function towerDraw(ms){
  const c=twc, S0=SC*dpr, foc=TV.pf+TV.look, cx=W/2+(port?-14:0), cy=H*(port?.58:.62), R=TR(), RP=TP(), rot=foc*36, Y=f=>cy-(f-foc)*FH, el=.24;
  c.setTransform(S0,0,0,S0,0,0);
  /* trời đổi từ sáng đất đỏ lên đêm đầy sao */
  const u=clamp01(foc/110), mixc=(a,b,t)=>`rgb(${[1,3,5].map(i=>Math.round(lerp(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),t))).join()})`, seg=(l,t)=>{ const x=t*(l.length-1),i=Math.min(l.length-2,Math.floor(x)); return mixc(l[i],l[i+1],x-i) };
  const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,seg(['#4fa6d8','#5a7fd0','#4a3f96','#14163c'],u)); g.addColorStop(.6,seg(['#ffe2a6','#ffc1a0','#c98ac0','#3a3a80'],u)); g.addColorStop(1,seg(['#ffb98a','#ff9a8a','#8a6ab8','#5a5aa8'],u)); c.fillStyle=g; c.fillRect(0,0,W,H);
  if(u>.45) for(let i=0;i<70;i++){ c.globalAlpha=(u-.45)*1.8*(.5+.5*Math.sin(T/500+i)); c.fillStyle='#fff'; c.fillRect((i*137.5)%W,(i*83.1+foc*4)%H,i%5?2:3.5,i%5?2:3.5) } c.globalAlpha=1;
  for(let i=0;i<9;i++){ const y=((i*173+foc*FH*.34)%(H+200))-100, x=((i*311+T*.012*(1+i%3))%(W+400))-200, s=.7+i%3*.35; c.fillStyle=`rgba(255,255,255,${.5-u*.32})`; c.beginPath(); c.ellipse(x,y,90*s,20*s,0,0,TAU); c.ellipse(x+30*s,y-16*s,48*s,26*s,0,0,TAU); c.ellipse(x-34*s,y-8*s,40*s,18*s,0,0,TAU); c.fill() }
  /* chân tháp */
  const gy=Y(.2); if(gy<H+420){ c.fillStyle='#7fa25e'; c.beginPath(); c.ellipse(W*.15,gy+60,W*.6,110,0,0,TAU); c.ellipse(W*.95,gy+70,W*.6,130,0,0,TAU); c.fill(); c.fillStyle='#b9552f'; c.fillRect(0,gy+58,W,H); c.beginPath(); c.ellipse(W/2,gy+58,W*.9,60,0,0,TAU); c.fill(); c.fillStyle='rgba(60,14,20,.35)'; c.beginPath(); c.ellipse(cx,gy+14,RP*1.4,RP*.42,0,0,TAU); c.fill() }
  const lo=Math.max(1,Math.floor(foc-9)), hi=Math.min(110,Math.ceil(foc+13)), pos=(f,r)=>{ const a=(f*36-rot)*Math.PI/180, z=Math.cos(a), k=1+z*.16; return {x:cx+Math.sin(a)*r*k,y:Y(f)+z*r*el,z,k} };
  TV.hits=[];
  /* bậc nối giữa hai tầng */
  const step=f=>{ for(const q of [.3,.5,.7]){ const p=pos(f+q,RP-12),t=IN[stOf(f+q)]; c.fillStyle=t.dark; c.beginPath(); c.ellipse(p.x,p.y+7*p.k,19*p.k,8*p.k,0,0,TAU); c.fill(); c.fillStyle=f<TV.best+1?'#ffe2a0':'#dfe5ea'; c.beginPath(); c.ellipse(p.x,p.y,19*p.k,8*p.k,0,0,TAU); c.fill() } };
  const plat=f=>{ const p=pos(f,RP), boss=DB.isBossFloor(f), mini=DB.isMiniFloor(f), t=IN[stOf(f)], done=f<=TV.best, w=(boss?76:mini?58:46)*p.k, h=w*.34, dk=clamp01((1-p.z)/2)*.5; if(p.y<-260||p.y>H+80) return;
    c.fillStyle=t.dark; c.beginPath(); c.ellipse(p.x,p.y+13*p.k,w,h,0,0,TAU); c.rect(p.x-w,p.y,w*2,13*p.k); c.fill(); c.fillStyle=done?'#6fb54a':t.wall; c.beginPath(); c.ellipse(p.x,p.y,w,h,0,0,TAU); c.fill(); c.lineWidth=4*p.k; c.strokeStyle=boss?'#ffd24a':mini?t.trim:done?'#b8e27a':'#fff'; c.stroke();
    if(f===TV.f&&!TV.busy){ c.lineWidth=5; c.strokeStyle='#ffd24a'; c.globalAlpha=.5+.5*Math.sin(T/160); c.beginPath(); c.ellipse(p.x,p.y,w+9,h+5,0,0,TAU); c.stroke(); c.globalAlpha=1 }
    const im=done?null:ghost(f), bob=Math.sin(T/330+f)*2.5; if(im){ const s=(boss?178:124)*p.k; if(boss){ c.save(); c.globalAlpha=.55; const q=c.createRadialGradient(p.x,p.y-s*.4,0,p.x,p.y-s*.4,s*.62); q.addColorStop(0,t.trim); q.addColorStop(1,t.trim+'00'); c.fillStyle=q; c.fillRect(p.x-s,p.y-s*1.1,s*2,s*1.4); c.restore() } c.drawImage(im,p.x-s/2,p.y-s*.92+bob,s,s); if(boss){ const w2=40*p.k; c.drawImage(pic('crown'),p.x-w2/2,p.y-s*.95+bob,w2,w2) } }
    else if(done){ const s=(boss?64:40)*p.k; c.drawImage(boss||mini?pic('star'):pic('garden'),p.x-s/2-(f===Math.round(TV.pf)?w*.6:0),p.y-s*.86,s,s) }
    c.font=`800 ${15*p.k}px "Be Vietnam Pro",system-ui,sans-serif`; c.textAlign='center'; c.lineWidth=4; c.lineJoin='round'; c.strokeStyle='#4a2114'; c.strokeText(f,p.x,p.y+18*p.k); c.fillStyle='#fff'; c.fillText(f,p.x,p.y+18*p.k);
    if(dk>.02&&p.z<0){ c.fillStyle=`rgba(40,20,50,${dk*.5})`; c.beginPath(); c.ellipse(p.x,p.y+5,w,h+10,0,0,TAU); c.fill() }
    if(p.z>-.1) TV.hits.push({f,x:p.x,y:p.y-(im?34:10),r:Math.max(34,w)}) };
  const order=[]; for(let f=lo;f<=hi;f++) order.push(f);
  const zOf=f=>Math.cos((f*36-rot)*Math.PI/180); order.filter(f=>zOf(f)<0).sort((a,b)=>zOf(a)-zOf(b)).forEach(f=>{ plat(f); step(f) });
  /* thân tháp */
  for(let s=stOf(lo);s<=stOf(hi);s++){ const t=IN[s], y0=Y((s-1)*10+.4), y1=Y(s*10+.4), g2=c.createLinearGradient(cx-R,0,cx+R,0); g2.addColorStop(0,t.dark); g2.addColorStop(.3,t.wall); g2.addColorStop(.38,'#ffffffcc'); g2.addColorStop(.46,t.wall); g2.addColorStop(.66,t.wall); g2.addColorStop(1,t.dark); c.fillStyle=g2; c.beginPath(); c.moveTo(cx-R,y1); c.lineTo(cx-R,y0); c.ellipse(cx,y0,R,R*el,0,Math.PI,0,true); c.lineTo(cx+R,y1); c.ellipse(cx,y1,R,R*el,0,0,Math.PI,false); c.fill(); c.strokeStyle=t.dark; c.lineWidth=3; c.globalAlpha=.4; for(let f=(s-1)*10+2.4;f<s*10;f+=2){ const y=Y(f); if(y>-60&&y<H+60){ c.beginPath(); c.ellipse(cx,y,R,R*el,0,0,Math.PI); c.stroke() } } c.globalAlpha=1 }
  for(let f=lo-3;f<=hi+3;f++) for(const o of [18,198,108]){ if(f<1||f>110) continue; const a=((f*36+o)-rot)*Math.PI/180, z=Math.cos(a); if(z<.12) continue; const st=stOf(f),t=IN[st],x=cx+Math.sin(a)*R*.985,y=Y(f)+z*R*el-34,w=30*z,on=f<=TV.best;
    if((f+o)%4===2){ const s=112; c.save(); c.translate(x,y+14); c.scale(z,1); c.drawImage(MARK(st),-s/2,-s/2,s,s); c.restore(); continue } c.fillStyle=t.dark; c.fillRect(x-w/2-3*z,y-4,w+6*z,40); c.fillStyle=on?'#ffe27a':t.lamp; c.globalAlpha=on?1:.75; c.fillRect(x-w/2,y,w,32); c.globalAlpha=1; c.fillStyle='rgba(255,255,255,.6)'; c.fillRect(x-w*.3,y,w*.2,32) }
  for(let s=stOf(lo);s<=stOf(hi);s++){ const t=IN[s], y=Y(s*10+.4); if(s===11){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(cx,y,R+18,(R+18)*el,0,0,TAU); c.fill(); continue } for(const [d,col] of [[16,t.dark],[0,t.trim]]){ c.lineWidth=16; c.strokeStyle=col; c.beginPath(); c.ellipse(cx,y+d*.7,R+8,(R+8)*el,0,-.05,Math.PI+.05); c.stroke() } }
  order.filter(f=>zOf(f)>=0).sort((a,b)=>zOf(a)-zOf(b)).forEach(f=>{ step(f); plat(f) });
  /* pet của người chơi */
  const p=pos(TV.pf,RP), im=TV.img, s=126*p.k, hp_=Math.abs(Math.sin(TV.pf*Math.PI))*46, br=1+Math.sin(T/330)*.02; if(im&&p.z>-.3){ c.fillStyle='rgba(60,14,24,.35)'; c.beginPath(); c.ellipse(p.x-6,p.y+3,30*p.k,10*p.k,0,0,TAU); c.fill(); const off=!TV.busy&&ghost(TV.f)&&TV.f>TV.best?-58*p.k:0; c.drawImage(im,p.x-s/2+off,p.y-s*.93*br-hp_+(off?12:0),s,s*br) }
}
const petSprite=()=>{ TV.img=sprite('me:'+S.pet.id+macKey(),petSVG(S.pet,'happy','tw'),260) };
async function climbTo(f){
  if(TV.busy) return; TV.busy=true; const n=Math.abs(f-TV.pf); tw(TV,{look:0},260); TV.f=f; towerSign(); if(n>3){ S_('nav'); await tw(TV,{pf:f},Math.min(2200,300+n*70),'io') } else while(TV.pf!==f){ const t=TV.pf+Math.sign(f-TV.pf); S_('tap'); await tw(TV,{pf:t},330,'lin') } TV.pf=f; TV.busy=false; towerSign();
}
function towerSign(){ const s=stOf(TV.f), e=$q('.sign'); const suc=petPower(S.pet), can=thapSuc(TV.f), tl=suc/can; e.innerHTML=(DB.isBossFloor(TV.f)?ICO.crown:DB.isMiniFloor(TV.f)?ICO.star:ICO.tower)+`<b>${TV.f}</b><span class="suc34 ${tl>=1?'tot34':tl>=.8?'vua34':'yeu34'}" aria-label="Sức bé ${suc}, tầng cần ${can}">${ICO.swords}<b>${suc}</b>/<b>${can}</b></span><button data-h="ve" aria-label="Vé tháp">${ICO.ve34}<b>${towerState().tickets}</b></button><button data-h="kho" aria-label="Độ khó ${DB.diff[diffNow()].name}">${times(3,i=>`<i class="${i<bacKho()?'':'mo34'}">${ICO.ot34}</i>`)}</button>`; e.dataset.t=IN[s]&&DB.tower.stages[s-1].name; e.dataset.d=DB.towerStage(TV.f).desc; root.querySelectorAll('.rail button').forEach(b=>b.classList.toggle('on',+b.dataset.st===s)) }
function towerOpen(){
  TV.on=true; TV.busy=false; thapTot(); if(TV.f>TV.best+1) TV.f=TV.pf=Math.min(110,TV.best+1); petSprite(); root.classList.add('thap'); $q('.side').className='side rail'; $q('.side').innerHTML=times(11,i=>`<button data-st="${11-i}" style="background:${IN[11-i].trim}" aria-label="${DB.tower.stages[10-i].name}"></button>`); TV.pf=TV.f; towerSign();
}
/* đánh một tầng: đối thủ, luật và sức mạnh thật của bản gốc. Tầng mới tốn vé; tầng đã qua thì đánh lại không thưởng */
async function towerFight(){
  if(TV.busy||fighting) return; const f=TV.f, moi=f>TV.best, tl=towerState(), gia=DB.tower.ticketCost(f); if(f>TV.best+1){ S_('nav'); bao34(ICO.o_khoa,`Qua tầng ${TV.best+1} trước đã`,1); climbTo(TV.best+1); return } if(moi&&met34(10)) return; if(moi&&!S.thu&&tl.tickets<gia){ S_('nav'); VH.ve(); return } if(moi&&!S.thu) tl.tickets-=gia; if(moi) S.pet.care.energy=clamp(S.pet.care.energy-6); LUU.ban=true;
  TV.busy=true; const id=seq, foe=khongDo(()=>makeFloorFoe(f)), b=foe._boss; await fade(1); TV.busy=false; if(seq!==id){ fade(0); return } TV.on=false; root.classList.remove('thap'); setTheme(IN[stOf(f)]);
  putFoe(foe,b?(foe._mini?1.2:1.42):1.04); setPet('A',S.pet); plate('a',S.pet); full(); Object.assign(cam,home); fade(0); if(b){ await truocBoss('t:'+f,foe); if(seq!==id) return }
  const pr=(DB.tower.pressure?DB.tower.pressure(f):1)*(foe._scale||1)*thapHe(f), won=(await B.run(battleLive(S.pet,foe,{...truocTran({},f),autoPassive:automaPassive(),regionFit:petFitsFloor(S.pet,f)},Object.assign({ai:Math.min(1,.3+f/60)},b?{mech:b.mech,mechP:b.mechP,mult:(b.mult||1)*pr,name:b.name,bossSkill:DB.bossSkills[b.name]||null}:{mult:pr,name:foe.name}))))==='A';
  sauTran(won); if(won&&moi){ TV.best=f; towerState().best=f; towerState().floor=Math.min(110,f+1); S.pet.bond=clamp(S.pet.bond+1); if(b){ sqMark&&sqGhi34(f); lifeAdd('boss','Hạ '+b.name) } loot(f); exp34(18+f) } else if(!won&&moi){ exp34(6); if(b) sqGhi34(f,1) } await sleep(won?2600:1500); if(seq!==id) return; await fade(1); if(seq!==id){ fade(0); return } setMode('tower'); fade(0); if(won&&f<110){ await sleep(350); if(TV.on&&TV.f===f) climbTo(f+1); if(moi||keChua(f)) quaTang35(f) }
}
function loot(f){ let r; try{ r=floorReward(f) }catch(_){ return } const L=[[ITEM.coin,r.coin],[ITEM.expSeed,r.expSeed],...(r.gear?[[gearArt(r.gear),1]]:[]),...(r.core?[[ICO.loi34,1]]:[]),...(r.goldEgg?[[eggSVG('golden'),1]]:[]),...Object.entries((r.seeds||[]).reduce((o,s)=>(o[s]=(o[s]||0)+1,o),{})).map(([s,n])=>[ITEM[s],n])].filter(x=>x[0]&&x[1]); lootShow(L) }
function lootShow(L){ const e=$q('.loot'); e.innerHTML=L.map((x,i)=>`<span style="animation-delay:${i*110}ms">${x[0]}<b>+${x[1]}</b></span>`).join(''); e.classList.add('on'); S_('coin'); clearTimeout(lootShow.t); lootShow.t=setTimeout(()=>e.classList.remove('on'),2600/speed) }
