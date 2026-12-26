/* ==========================================================
   TỔ ĐỘI VÀ LAI TẠO: hai việc trong cùng một phòng.
   Luật của bản gốc: 2 pet phụ (đời cao mở ô thứ 3) góp 15% chỉ số và tung một skill tiếp ứng khi pet chính dưới nửa máu;
   lai tạo cần hai bên trưởng thành và gắn bó từ 60 (breedOk, breedPair). Bản mẫu nuôi 6 con ở MINE nên "kho" gồm cả MINE lẫn chuồng.
   ========================================================== */
const TD={on:false,tab:'doi',b:null,busy:false,e:[],k:null,tran:[]};
const khoPet=()=>[...new Set([...Object.values(MINE),...(S.stash||[])])].filter(p=>p!==S.pet);
teamClean=()=>{ const L=khoPet(); return S.team=(S.team||[]).filter(id=>L.some(p=>p.id===id)).slice(0,teamSize()) };
teamPets=()=>{ const L=khoPet(); return teamClean().map(id=>L.find(p=>p.id===id)) };
const petTo=(p,m='ok')=>{ const k='t'+p.id+p.stage+p.form+m; return anhSo[k]||(anhSo[k]=svgImg(petSVG(dangMau(p),m,'td'),420,420)) };
const VTRI=()=>teamSize()>2?[[-250,-40],[250,-40],[0,-170]]:[[-235,-30],[235,-30]];
const BINH=V(150,230,`<path d="M52 10h46v26H52z" fill="#dfe7ec" ${ONT}/><path d="M42 36h66l14 40H28z" fill="#c3d0d8" ${ONT}/><path d="M28 80h94l-12 132q-35 12-70 0z" fill="#eef4f7" ${ONT}/><path d="M42 92l9 108" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M108 92l-9 112" stroke="#a9bac5" stroke-width="9" stroke-linecap="round"/><path d="M24 74h102v11H24z" fill="#8fa3b4" ${ONT}/><path d="M75 176q-34-20-32-42 2-15 17-13 10 2 15 11 5-9 15-11 15-2 17 13 2 22-32 42z" fill="#ff5f7d" ${ONT}/><path d="M54 134q0-8 7-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`);
function doiCanh(){
  wipe(); HM.tub&&HM.tub.remove(); bushes=[]; host=null; TD.e=[]; const x0=-1000,w=2000,hW=620, lai=TD.tab==='lai';
  LIGHTS=[-260,0,260].flatMap(x=>[{x,y:F0()-330,z:-280,r:150,a:1},{x,y:F0(),z:0,r:260,a:.5,f:.36}]);
  flr(x0,F0(),380,w,700,lai?tile('#f8e2dc','#eec4bc',52):planks('#c98a52','#a56a38',56));
  pl(w,hW,`translate3d(${x0}px,${F0()-hW}px,-310px)`,lai?'#f0b8b4':'#5f8a7a',V(w,hW,times(25,i=>bx(i*80,0,40,hW,0,lai?'#f5c6c0':'#6b988a'))+bx(0,hW-90,w,90,0,lai?'#fff3ea':'#8a5638')+bx(0,hW-96,w,9,0,lai?'#e08a8a':'#d99a5e')
    +times(3,i=>{ const x=740+i*260; return `<path d="M${x} 0v${hW-346}" stroke="#5a3a28" stroke-width="4"/><path d="M${x-34} ${hW-318}q34-56 68 0z" fill="#ffc93c"/><path d="M${x-28} ${hW-318}h56l70 318h-196z" fill="#ffe9a8" opacity=".13"/>` })
    +(lai?times(9,i=>`<path d="M${620+i*96} ${280+i%2*90}q-18-10-17-22 1-8 9-7 6 1 8 6 2-5 8-6 8-1 9 7 1 12-17 22z" fill="#ff9ab0" opacity=".6"/>`):times(5,i=>`<path d="M${560+i*180} 250h120v116l-60-28-60 28z" fill="${['#e8583c','#ffd24a','#fff4dc','#5fb2e8','#8fc49a'][i]}" stroke="#5a2c18" stroke-width="5" stroke-linejoin="round"/><svg x="${592+i*180}" y="262" width="56" height="56" viewBox="0 0 24 24">${inner(ICO[['so','star','cup','egg','gen'][i]])}</svg>`))));
  const buc=(x,z,r,h,c)=>{ [[r+14,'#5a2c18',0],[r,c,h*.5],[r-18,'#fff4dc',h]].forEach(a=>{ const e=flr(x-a[0],F0()-a[2],z+a[0]*.55,a[0]*2,a[0]*1.100,a[1]); e.style.borderRadius='50%' }) };
  if(lai){ buc(-240,0,120,14,'#8fd1e6'); buc(240,0,120,14,'#ff9ab0'); TD.binh=hot(bill(BINH,150,230,0,10,0,'binh27'),'lac'); blob(0,14,170,60); themPet(S.pet,-240,4,14,205,'me'); if(TD.b) themPet(TD.b,240,4,14,205,'bo'); else hot(bill(trong27(),120,120,240,4,20),'chon') }
  else { buc(0,60,140,16,'#ffd24a'); const T=teamPets(); VTRI().forEach((v,i)=>{ buc(v[0],v[1],108,12,'#8fd1e6'); const p=T[i]; if(p){ themPet(p,v[0],v[1]+4,12,186,'rut'+i); host=null; hot(bill(V(76,34,bx(2,2,72,30,15,'#5a2c18')+`<text x="38" y="24" font-size="19" font-weight="800" text-anchor="middle" fill="#ffe27a" font-family="inherit">+${Math.round(petPower(p)*(DB.team.statShare))}</text>`),76,34,v[0],v[1]+70,0),'rut'+i) } else bill(trong27(),104,104,v[0],v[1]+4,16) }); themPet(S.pet,0,64,16,236,'me') }
  for(const k of ['A','B']) world1.append(U[k].sh,U[k].co);
}
const trong27=()=>V(120,120,`<circle cx="60" cy="60" r="52" fill="#fff4dc" opacity=".55" stroke="#5a2c18" stroke-width="5" stroke-dasharray="14 12"/><path d="M60 36v48M36 60h48" stroke="#5a2c18" stroke-width="9" stroke-linecap="round"/>`);
function themPet(p,x,z,y,s,k){ const e=hot(imb(petTo(p,'happy'),s,s,x,z,y-s*.13,'td27'),k); TD.e.push(e); return e }
function doiMo(){ TD.on=true; TD.busy=false; TD.b=TD.b&&khoPet().includes(TD.b)?TD.b:null; PD.on=false; TH=PHONG; backdrop(); root.classList.add('doi27'); for(const k of ['A','B']){ U[k].pet=null; U[k].el.style.display='none'; U[k].sh.style.opacity=0 } doiCanh(); doiUI() }
const lyDo=p=>{ const w=breedOk(p); return w?w.replace('chưa Trưởng thành','Chưa lớn'):'' };
function doiUI(){
  const lai=TD.tab==='lai', T=teamClean(), e=$q('.side'), d=$q('.pick25'), cong=teamPets().reduce((s,p)=>s+Math.round(petPower(p)*DB.team.statShare),0); e.className='side doi28';
  e.innerHTML=`<button data-doi="doi" class="${lai?'':'on'}">${ICO.doi}<b>Tổ đội</b></button><button data-doi="lai" class="${lai?'on':''}">${ICO.heart}<b>Lai tạo</b></button>`;
  $q('.sign').dataset.t=lai?'Lai tạo':'Tổng sức mạnh'; $q('.sign').dataset.d=''; const why=lai?(lyDo(S.pet)&&S.pet.name+': '+lyDo(S.pet))||(TD.b&&lyDo(TD.b)&&TD.b.name+': '+lyDo(TD.b)):'';
  $q('.sign').innerHTML=lai?`${ICO.heart}<b>${why||(TD.b?'Chạm bình để lắc':'Chọn bạn cho '+esc25(S.pet.name))}</b>`:`${ICO.swords}<b>${petPower(S.pet)}</b>${cong?`<b class="cong27">+${cong}</b>`:''}`;
  d.classList.remove('off'); const y=d.scrollLeft; d.innerHTML=khoPet().map(p=>{ const on=lai?p===TD.b:T.includes(p.id), l=lai&&lyDo(p); return `<button class="pk ${on?'on':''} ${l?'mo27':''}" data-doi="p" data-v="${esc25(p.id)}" aria-label="${esc25(p.name)}"><img src="${svgPetNho(p)}" alt="">${l?`<em>${l.startsWith('Gắn')?ICO.heart+l.slice(7):ICO.baby||l}</em>`:''}</button>` }).join('')+(lai?`<button class="go lac28" data-doi="lac" ${TD.b&&!why?'':'disabled'} aria-label="Lắc bình lai tạo">${ICO.heart}</button>`:''); d.scrollLeft=y;
}
function doiBam(k,v){
  if(TD.busy) return; if(k==='doi'||k==='lai'){ TD.tab=k; S_('nav'); doiCanh(); doiUI(); return }
  if(k==='dong'){ $q('.con27').remove(); doiCanh(); doiUI(); return }
  if(k==='lac'){ laiTao(); return }
  if(k==='bo'){ TD.b=null; S_('tap') }
  else if(k&&k.startsWith('rut')){ const T=teamClean(); T.splice(+k.slice(3),1); S_('tap') }
  else if(k==='p'){ const p=khoPet().find(q=>q.id===v); if(!p) return; if(TD.tab==='lai') TD.b=TD.b===p?null:p; else { const T=teamClean(), i=T.indexOf(p.id); if(i>=0) T.splice(i,1); else { if(T.length>=teamSize()) T.shift(); T.push(p.id) } } S_('tap') }
  else { if(k==='me'){ S_('tap'); TD.e.forEach(e=>{ if(e.dataset.h==='me'){ e.classList.remove('nay25'); void e.offsetWidth; e.classList.add('nay25') } }) } return }
  LUU.ban=true; doiCanh(); doiUI(); const x=k==='p'&&TD.e.find(e=>TD.tab==='lai'?e.dataset.h==='bo':e.dataset.h==='rut'+teamClean().indexOf(v)); if(x) x.classList.add('nay25');
}
/* lắc bình: hai con nhảy vào, bình lắc, con mới bật ra */
async function laiTao(){
  const a=S.pet, b=TD.b, sq=seq; if(TD.busy||!b||breedOk(a)||breedOk(b)) return; TD.busy=true; $q('.pick25').classList.add('off'); const [ea,eb]=[TD.e.find(e=>e.dataset.h==='me'),TD.e.find(e=>e.dataset.h==='bo')], A={k:0};
  const nhay=async(e,x)=>{ const o={t:0}, im=e.firstElementChild; const ve=()=>{ im.style.transform=`translate(${-x*o.t}px,${-Math.sin(Math.PI*Math.min(1,o.t))*190-o.t*120}px) scale(${1-o.t*.75})` }; TD.k=ve; const go=tw(o,{t:1},620,'in'); S_('nav'); await go; ve(); e.style.opacity=0; TD.k=null; for(let i=0;i<6;i++) add({k:'puff',x:rnd(-30,30),y:-TRAY-210,z:40,vy:-60,c:'#fff',s:26,life:420}) };
  await nhay(ea,-240); if(seq!==sq) return; await nhay(eb,240); if(seq!==sq) return; const im=TD.binh; im.classList.add('lac27'); S_('mem');
  for(let n=0;n<7;n++){ for(let j=0;j<4;j++) add({img:pic(j%2?'heart':'star'),x:rnd(-90,90),y:-TRAY-rnd(60,230),z:60,vy:-rnd(50,120),vx:rnd(-50,50),s:rnd(16,32),life:800}); S_('tap'); bump(3+n); await sleep(210); if(seq!==sq) return }
  im.classList.remove('lac27'); flash=.6; S_('levelup'); const c=breedPair(a,b), doi_=(S.stash||[]).find(p=>p.name===c._twin&&p.parents&&p.parents[0]===a.id); S.stash=S.stash||[]; S.stash.push(c); gapPet(c); if(doi_) gapPet(doi_); S.stats.bestGen=Math.max(S.stats.bestGen||0,c.gen||0); LUU.ban=true;
  glow({x:0,y:-TRAY-160,z:60},RAR[c.rarity][0],320,700); burst({x:0,y:-TRAY-170,z:60},pic('heart'),18,300,26); sparks({x:0,y:-TRAY-170,z:60},'#fff',24); await sleep(360); if(seq!==sq) return; conRa(c,a,b,doi_); TD.busy=false; TD.b=null;
}
function conRa(c,a,b,d2){
  const e=document.createElement('div'); e.className='con27'; e.style.setProperty('--h',RAR[c.rarity][0]); const tr=(c.traits||[]).map(t=>DB.traitById[t]).filter(Boolean), mem=(c.inherited||[]).length;
  e.innerHTML=`<button data-doi="dong" aria-label="Xong"><div><div class="nha27"><img src="${svgPetNho(a)}" alt="">${ICO.heart}<img src="${svgPetNho(b)}" alt=""></div><div class="hai28">${[c,d2].filter(Boolean).map(p=>`<img class="moi27" src="${petTo(p,'happy')}" alt="">`).join('')}</div></div><div><h3>${esc25(c.name)}${d2?' và '+esc25(d2.name):''}</h3><p>${times(rarIx(c.rarity)+1,()=>ICO.star)}<b>${DB.rarityById[c.rarity].name}</b></p><p>${ICO.gen}Đời ${c.gen||0}${c.genBonus?`<b class="cong27">+${Math.round(c.genBonus*100)}% tiềm năng</b>`:''}</p>${tr.length?`<p>${tr.map(t=>`<i>${t.name}</i>`).join('')}</p>`:''}${mem?`<p>${ICO.so}Mang theo ${mem} ký ức của bố mẹ</p>`:''}</div></button>`; root.append(e); S_('coin');
}
/* ---------- pet phụ đứng sau pet chính trong trận ---------- */
function doiVao(){
  doiRa(); const s=spot('A'); TD.tran=teamPets().map((p,i)=>{ host=null; const e=imb(petTo(p),116,116,s.x-[128,-92,40][i]*(port?.6:1),s.z-[-14,96,170][i],-14,'phu27'); e.p_=p; return e });
}
function doiRa(){ TD.tran.forEach(e=>e.remove()); TD.tran=[] }
function tiepUng(ev){ const e=TD.tran.find(q=>!q.xong&&(ev.m||'').startsWith(q.p_.name)); if(!e) return; e.xong=1; e.firstElementChild.src=petTo(e.p_,'happy'); e.classList.add('ung27'); S_('levelup'); num(U.A,e.p_.name,'#ffe27a',30) }
