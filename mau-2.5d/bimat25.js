/* ==========================================================
   BA TẦNG KHÁM PHÁ. Nói thẳng: mở dần trong tuần đầu (he25.js, MO42). Úp mở: bóng đen kèm một câu.
   Giấu hẳn: món ngoài thực đơn và vị khách đêm mưa, game không nhắc tới, chỉ có lời đồn qua bé, thư, khách quen.
   Thưởng là chuyện, bảng tên, đồ bày, không phải sức mạnh. Mỗi DLC thêm món vào BI42 và chuyện vào LA42.
   ========================================================== */
const BI=()=>S.biMat||(S.biMat={ct:{},la:{n:0,ngay:''}});
/* ---------- món ngoài thực đơn: pha đúng bộ nguyên liệu là ra, dù khách đang gọi món khác ---------- */
const BI42=[
  {id:'bi_nang',name:'Nắng Quán Cũ',group:'chua',mats:{arabica:1,orange:1,syrup:1},buff:{spd:1.08},ke:'Cà phê gặp nước cam. Nghe ngược đời, uống lại thấy hợp.',real:{ml:300,dl:'Espresso 40 ml, nước cam 110 ml, syrup 10 ml, đá 130 g. Rót cam trước, cà phê sau.'},ve:['rocks',[[C_.orange,.6],[C_.arabica,.4]],'ice slice:orange']},
  {id:'bi_lua',name:'Đốm Lửa',group:'cay',mats:{arabica:1,ginger:1,cacao:1},buff:{atk:1.08},ke:'Cà phê, ca cao và gừng. Ấm từ cổ xuống bụng.',real:{ml:240,dl:'Espresso 40 ml, bột ca cao 10 g, nước gừng 15 ml, nước nóng 150 ml. Khuấy ca cao tan rồi mới rót cà phê.'},ve:['mug',[[C_.cacao,.7],[C_.arabica,.3]],'ginger']},
  {id:'bi_vuon',name:'Vườn Sau Mưa',group:'thanh',mats:{oolong:1,mint:1,buoi:1},buff:{hp:1.06},ke:'Ô long, bưởi, bạc hà. Thơm như lúc trời vừa tạnh.',real:{ml:400,dl:'Trà ô long 180 ml, tép bưởi 30 g, nước bưởi 40 ml, bạc hà 5 lá, đá 130 g. Vỗ nhẹ lá, đừng giã.'},ve:['tall',[[C_.oolong,.65],[C_.buoi,.35]],'ice mint']},
  {id:'bi_nui',name:'Đêm Trên Núi',group:'dang',mats:{shan:1,milk:1,salt:1},buff:{def:1.08},ke:'Trà núi, sữa và muối. Dân vùng cao ở nhiều nơi uống trà mặn cho đỡ lạnh.',real:{ml:240,dl:'Trà shan đậm 150 ml, sữa nóng 80 ml, muối 0,4 g. Đánh nổi bọt rồi uống nóng.'},ve:['teacup',[[C_.shan,.55],[C_.milk,.45]],'']},
  {id:'bi_suada',name:'Cà Phê Sữa Đá',group:'dang',mats:{robusta:1,cond:1,ice:1},buff:{atk:1.05,spd:1.05},ke:'Quen quá nên chẳng ai nhớ ghi vào thực đơn.',real:{ml:220,dl:'Cà phê phin 40 ml, sữa đặc 25 ml, đá 130 g. Khuấy tan sữa trước khi cho đá.'},ve:['tall',[[C_.cond,.3],[C_.robusta,.7]],'ice']}
], MONBI={};
BI42.forEach(r=>{ MONBI[r.id]=r; if(!DB.tasteGroups.includes(r.group)) r.group=DB.tasteGroups[0]; DB.recipeById[r.id]=r; DK_DESIGN[r.id]=r.ve });
const boNL=L=>[...L].sort().join(), monBi=co=>(BI42.find(r=>boNL(unitsOf(r))===co)||{}).id, daBi=()=>BI42.filter(r=>BI().ct[r.id]);
/* khay thỉnh thoảng có đủ đồ cho một món chưa ai biết, tuỳ người pha có nhận ra không */
{ const k0=bayKhay; bayKhay=id=>{ k0(id); if(MONBI[id]||hdDang()) return; const n=unitsOf(DB.recipeById[id]).length, L=BI42.filter(r=>!BI().ct[r.id]&&(CT_MOI?unitsOf(r).length<=n:unitsOf(r).length===n)&&phaDuoc(r)); if(!L.length||Math.random()<.5) return; const need=Object.keys(DB.recipeById[id].mats), them=Object.keys(pick(L).mats).filter(k=>!need.includes(k)); BA.khay=[...new Set([...need,...them,...BA.khay])].slice(0,8).sort(()=>Math.random()-.5) } }
const theBi=(id,dau)=>{ const r=MONBI[id]; return `${dau?`<small class="nho40">${dau}</small>`:''}<div class="bi42"><img src="${anhLy(id)}" alt=""><div><h3>${r.name}</h3><div class="nl27">${Object.keys(r.mats).map(k=>`<span title="${nl(k)}">${veNL(k)}</span>`).join('')}</div><p>${r.ke}</p><p class="that42"><b>Pha thử ngoài đời, ${r.real.ml} ml.</b> ${r.real.dl}</p></div></div>` };
const hopBi=(id,dau)=>new Promise(r=>{ S_('hatch'); hop(theBi(id,dau)+'<div class="cuoi34"><button class="nut34" data-h="dong">Nhớ vị này</button></div>','rong34',r) });
VH.monbi=v=>{ S_('tap'); hop(theBi(v)+'<div class="cuoi34"><button class="nut34" data-h="dong">Đóng</button></div>','rong34') };
function lyBay(id,g){ const u=U.A; add({img:lyPic(id),s:92,life:620,path:(p,t)=>{ p.x=lerp(u.x+30,g?g.x+30:u.x+26,E.io(t)); p.z=lerp(u.z+20,g?g.z+24:u.z+30,t); p.y=lerp(-TRAY-u.h*(g?.7:1.2),g?-120:-TRAY-u.h*.6,t)-Math.sin(Math.PI*t)*(g?120:20) }}) }
function ghiBi(id,ban){ const r=MONBI[id], moi=!BI().ct[id]; if(ban&&sellState().n<DB.sellDrink.capDay) sellDrink(id); else Object.entries(r.mats).forEach(([k,n])=>takeMat(k,n)); BI().ct[id]=BI().ct[id]||today(); if(moi) lifeAdd('craft','Pha ra '+r.name); LUU.ban=true; return moi }
/* pha trúng món ngoài thực đơn, khi khách gọi món khác hoặc khi pha cho bé */
async function phaBi(id,me_,g,i,sq){
  const u=U.A, r=MONBI[id], moi=ghiBi(id,!me_); if(me_) S.drink=id; BA.pha=[]; BA.goi=0; lyBay(id,me_?null:g); await sleep(620); if(seq!==sq) return;
  S_('levelup'); (me_?hearts(u):(khachMat(g,'happy'),0)); num(u,me_?buffText(r.buff).split(' · ')[0]:r.name,'#ffe27a',30);
  if(moi){ BA.ke=true; await sleep(500); await hopBi(id,me_?'Một ly không có trong thực đơn':'Khách gọi món khác, mà uống xong lại cười'); BA.ke=false } if(me_){ BA.me=false; BA.ly=null } else khachRa(i,true);
}
/* ---------- vị khách đêm mưa ---------- */
const LA42=[
  {mon:'bi_nang',do:'Cho tôi một ly có nắng. Quả cam, hạt cà phê thơm, và một thứ ngọt đã tan sẵn.',nhac:'Đường hạt gặp đồ lạnh là lắng xuống đáy. Tôi cần thứ đã tan rồi.',ke:['Đúng vị rồi.','Ngày trước chỗ này chỉ có một chiếc xe đẩy và một ngọn đèn. Trời mưa thì tôi nép vào mái che của nó.']},
  {mon:'bi_lua',do:'Đêm nay lạnh. Hạt cà phê thơm, một củ cay dưới đất, và bột nâu của loài quả mọc thẳng trên thân cây.',nhac:'Quả mọc trên thân, không phải trên cành. Người ta làm chocolate từ nó.',ke:['Ấm thật.','Chủ xe hay pha những ly không có trong sổ. Dở thì nhiều, ngon thì ít. Ly này là một trong số ít đó.']},
  {mon:'bi_vuon',do:'Tôi thèm mùi vườn vừa tạnh mưa. Trà lên men dở chừng, lá làm mát cổ, và loại quả to nhất họ cam.',nhac:'Trà xanh thì chưa tới, trà đen thì đã quá. Tôi cần loại ở giữa.',ke:['Mùi này đây.','Có đêm mưa tới sáng, cả phố tắt đèn, còn mỗi chiếc xe đó sáng. Tôi là người khách duy nhất.']},
  {mon:'bi_nui',do:'Trên núi cao người ta uống trà lạ lắm: lá của cây trà cổ thụ, sữa, và một thứ chẳng ai nghĩ sẽ bỏ vào trà.',nhac:'Thứ đó lấy từ biển.',ke:['Mặn một chút, vậy mới ấm.','Chủ xe dặn tôi: ly nào ngon thì nhớ lấy vị, công thức thì ai cũng chép được.']},
  {mon:'bi_suada',do:'Hôm nay tôi gọi ly đầu tiên tôi uống ở đây. Đậm, ngọt, lạnh. Cả phố ai cũng uống rồi nên chẳng quán nào ghi là đặc biệt.',nhac:'Cà phê đậm của cao nguyên, sữa trong lon, và đá.',ke:['Vẫn y như ngày đó.','Vậy là quán còn người giữ. Tôi yên tâm rồi.','Mưa tạnh rồi. Tôi để lại chiếc ô, đêm nào có người cần thì đưa giúp tôi nhé.']}
];
const laAnh=m=>{ const k='la42'+(m==='happy'?1:0); return anhSo[k]||(anhSo[k]=svgImg(V(300,300,`<path d="M54 272Q42 92 150 34 258 92 246 272 200 288 150 288T54 272z" fill="#e9b93a" stroke="#4a2114" stroke-width="8" stroke-linejoin="round"/><path d="M246 272Q258 92 150 34 214 96 206 281z" fill="#c9962a"/><path d="M78 172Q80 92 150 84 220 92 222 172 220 214 150 214T78 172z" fill="#2a2036" stroke="#4a2114" stroke-width="7"/>${m==='happy'?'<path d="M104 160q12-16 24 0M172 160q12-16 24 0" fill="none" stroke="#ffe9a8" stroke-width="8" stroke-linecap="round"/><path d="M134 184q16 14 32 0" fill="none" stroke="#ffe9a8" stroke-width="6" stroke-linecap="round"/>':'<circle cx="116" cy="156" r="10" fill="#ffe9a8"/><circle cx="184" cy="156" r="10" fill="#ffe9a8"/>'}<path d="M150 214v70" stroke="#4a2114" stroke-width="6"/><circle cx="136" cy="238" r="6" fill="#4a2114"/><circle cx="136" cy="262" r="6" fill="#4a2114"/><path d="M40 110q-8 14 0 18 8-4 0-18zM262 84q-8 14 0 18 8-4 0-18zM270 178q-8 14 0 18 8-4 0-18zM30 200q-8 14 0 18 8-4 0-18z" fill="#8fc8ea" stroke="#4a2114" stroke-width="3"/>`),300,300)) };
const HOI42='<svg viewBox="0 0 100 120"><path d="M29 24h42l-5 82H34z" fill="#4a3a52" stroke="#2a2036" stroke-width="4" stroke-linejoin="round"/><text x="50" y="84" font-size="52" font-weight="800" text-anchor="middle" fill="#ffe9a8">?</text></svg>';
const bongLa=()=>svgImg(V(120,132,`<path d="M10 6h100q8 0 8 8v88q0 8-8 8H72l-12 18-12-18H10q-8 0-8-8V14q0-8 8-8z" fill="#fffbe9" stroke="#5a2c18" stroke-width="4"/><svg x="17" y="10" width="86" height="98" viewBox="0 0 100 120">${inner(HOI42)}</svg>`),240,264);
const laDen=()=>BI().la.ngay!==today()||!!S.thu, laTen=()=>BI().la.n>=5?'Khách đêm mưa':'? ? ?', laThoai=(g,L)=>new Promise(r=>{ BA.ke=true; thoai(L.map(t=>typeof t==='string'?{who:'dan',im:laAnh(g.m),ten:laTen(),text:t}:t),{},()=>{ BA.ke=false; r() }) });
const laDuoc=()=>!S.dau&&!hdDang()&&!BA.la&&laDen()&&(S.thu||dayNo()>=2)&&troiNay()==='rain'&&gioQuan()===DB.shopHours[3];
{ const v0=khachVao; khachVao=async i=>{
  if(!laDuoc()) return v0(i); BA.la=1; const n=BI().la.n, D=n<5?LA42[n]:pick(LA42), g=BA.g[i]={p:{species:'la',id:'la'},la:D,sai:0,r:D.mon,im:{ok:laAnh('ok'),sad:laAnh('ok'),happy:laAnh('happy')},m:'ok',x:RW+590,y:0,z:130,kien:1,st:'vao'};
  khachDung(g,i); S_('mem'); await tw(g,{x:RW+GHE[i]+30,z:104},1900+(2-i)*400,'lin'); if(BA.g[i]!==g) return; g.st='nhay'; tw(g,{x:RW+GHE[i],z:22},420,'lin'); await tw(g,{y:70},220); if(BA.g[i]!==g) return; await tw(g,{y:46},200,'in'); if(BA.g[i]!==g) return; g.st='ngoi';
} }
{ const m0=banMo; banMo=async()=>{ if(!BA.on) BA.la=0; BA.ke=false; return m0() } }
{ const c0=chonKhach; chonKhach=i=>{ c0(i); const g=BA.g[i]; if(!g||!g.la||g.st!=='ngoi'||BA.busy||BA.me||BA.sel!==i||g.noi||BA.ke) return; g.noi=1; laThoai(g,[...(BI().la.n===0?['Mưa lớn quá. Cho tôi ngồi nhờ một lát.']:BI().la.n<5?['Lại mưa. Lại là tôi đây.']:['Đèn vẫn sáng. Tốt rồi.']),g.la.do,...(phaDuoc(DB.recipeById[g.r])?[]:[{who:'pet',text:'Hình như nhà mình đang thiếu một thứ.'}])]) } }
async function phaLa(g,i,dung,sq){
  const la=BI().la, D=g.la; BA.pha=[];
  if(!dung){ g.sai++; if(g.sai>=3){ la.ngay=today(); LUU.ban=true; await laThoai(g,['Không sao. Đêm mưa sau tôi lại ghé.']); khachRa(i,false) } else await laThoai(g,['Chưa phải.',D.nhac]); return }
  const n=la.n, moi=ghiBi(g.r,true); lyBay(g.r,g); await sleep(620); if(seq!==sq) return; khachMat(g,'happy'); S_('mem'); la.ngay=today(); if(n<5) la.n=n+1; LUU.ban=true;
  await sleep(300); await laThoai(g,n<5?D.ke:['Vị vẫn vậy. Cảm ơn nhé.']); BA.ke=true; if(moi) await hopBi(g.r,'Một ly không có trong thực đơn');
  if(n===4){ lifeAdd('moc','Vị khách đêm mưa để lại chiếc ô'); await new Promise(r=>hop(`<h3>Chiếc ô để quên</h3><div class="to34 o42">${O42}</div><p>Dựng ở góc quầy, chờ đêm mưa sau.</p><div class="cuoi34"><button class="nut34" data-h="dong">Giữ giúp</button></div>`,'',r)) } BA.ke=false; khachRa(i,true);
}
const O42='<svg viewBox="0 0 70 150"><path d="M35 8v18" stroke="#4a2114" stroke-width="5" stroke-linecap="round"/><path d="M35 20Q56 74 46 112H24Q14 74 35 20z" fill="#d9483f" stroke="#4a2114" stroke-width="4" stroke-linejoin="round"/><path d="M35 20q4 50 2 92h9Q56 74 35 20z" fill="#a8322c"/><path d="M22 92h26" stroke="#ffd24a" stroke-width="5"/><path d="M35 112v18q0 12 10 12t9-10" fill="none" stroke="#4a2114" stroke-width="6" stroke-linecap="round"/></svg>';
{ const h0=homeScene; homeScene=()=>{ h0(); if(BI().la.n<5) return; host=HM.rm[1]; imb(svgImg(O42.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="70" height="150" '),140,300),56,120,RW+610,-60,-10,'o42n'); host=null } }
/* hai bảng tên chỉ hiện trong sổ khi đã có */
const BIEN42=[{id:'ngoai-so',name:'Pha ngoài sổ',from:'Tự tìm ra ba món không có trong thực đơn',buff:['spd',.02],cls:'kraft',has:()=>daBi().length>=3},{id:'giu-den',name:'Giữ đèn đêm mưa',from:'Nghe hết chuyện của vị khách đêm mưa',buff:['hp',.02],cls:'heart',has:()=>BI().la.n>=5}];
{ const b0=bienXet; bienXet=()=>{ BIEN42.forEach(x=>{ if(x.has()&&!DB.plates.includes(x)){ x.note=x.from; DB.plates.push(x); if(DB.plateById) DB.plateById[x.id]=x } }); b0() } }
/* Sổ, trang Công thức: kệ riêng cho món tự tìm ra, chưa có món nào thì không hiện gì */
{ const l0=TRANG.ly; TRANG.ly=()=>{ const L=l0(), D=daBi(); if(D.length) L[0]+=`<div class="ke42"><small>Ngoài thực đơn</small>${D.map(r=>`<button data-h="monbi" data-v="${r.id}" aria-label="${r.name}"><img src="${anhLy(r.id)}" alt=""></button>`).join('')}</div>`; return L } }
/* ---------- lời đồn: bé lỡ miệng, khách quen kể lúc chốt ca, thư cuối tuần ---------- */
const DON42=[
  {con:()=>BI().la.n<1,pet:'Đêm mưa hay có người lạ.',khach:'Hình như có vị khách chỉ ghé khi trời mưa, mà phải tối cơ. Tôi thấy ngồi ở quầy một lần.',thu:'Đêm mưa hôm nọ mình nghe có tiếng gõ ở quầy. Chạy ra thì không thấy ai.'},
  {con:()=>BI().la.n>0&&BI().la.n<5,pet:'Mưa tối là mình ngóng.',khach:'Người mặc áo mưa vàng lại ghé à? Lần nào cũng gọi món chẳng có trong thực đơn.',thu:'Mình vẫn để ý mấy đêm mưa, xem người mặc áo mưa vàng có quay lại không.'},
  {con:()=>daBi().length<5,pet:'Lắc bừa có khi lại ngon.',khach:'Quán cũ ngày trước có mấy ly không ghi trong thực đơn. Ai pha nhầm mới biết.',thu:'Mình nghĩ có vài ly ngon mà chưa ai ghi vào sổ. Hôm nào mình thử lắc khác đi nhé.'},
  {con:()=>daBi().length<5&&!BI().ct.bi_nang,pet:'Cam với cà phê… lạ nha.',khach:'Có lần tôi uống cà phê pha nước cam, tưởng dở mà hoá ra hợp. Ngọt bằng syrup, không phải đường.',thu:'Mình mơ thấy một ly cà phê có mùi cam. Tỉnh dậy vẫn còn thèm.'},
  {con:()=>anCo().length<8,pet:'Trong hộp có gì động đậy.',khach:'Hộp đẹp thì đừng mở vội. Con tôi mở một cái, học được chiêu lạ lắm.',thu:'Mình nghe mấy bé khác kể có những chiêu không ai dạy, phải gặp may mới có.'},
  {con:()=>!automaUnlocked()&&thapTot()>=5,pet:'Trên tháp có tiếng máy.',khach:'Người leo tháp về kể trên cao có tiếng bánh răng, mà không phải quái.',thu:'Đêm yên, mình nghe tiếng bánh răng từ phía tháp.'},
  {con:()=>houseGen()>0&&houseGen()<6,pet:'Bé con giống bố ghê.',khach:'Nhà nuôi lâu đời thì mỗi đời lại hé ra một điều. Ông bà tôi bảo thế.',thu:'Các bé đời sau có gì đó khác. Mình chưa gọi tên được.'},
  {con:()=>thapTot()>=60&&!endingSeen(),pet:'Trên đỉnh có ai đó.',khach:'Trên đỉnh tháp nghe nói có kẻ giữ một công thức duy nhất.',thu:'Càng lên cao mình càng thấy quen, như từng ở đó rồi.'}
];
let donCu=-1; function tinDon(k){ const L=DON42.map((_,i)=>i).filter(i=>{ if(i===donCu) return false; try{ return DON42[i].con() }catch(_){ return false } }); if(!L.length||S.dau||hdDang()) return null; donCu=pick(L); return DON42[donCu][k] }
{ const n0=noiGi; noiGi=()=>{ const c=S.pet.care; if(Math.random()<.14&&!S.pet.ailments.length&&Math.min(c.hunger,c.energy,c.clean,c.happy)>=35&&(S.thu||dayNo()>=2)){ const t=tinDon('pet'); if(t) return noi35(t,'ok',4200) } n0() } }
{ const l0=letterCompose; letterCompose=d=>{ const L=l0(d), t=L&&tinDon('thu'); if(t) L.lines.splice(-1,0,t); return L } }
const khachKe=()=>{ if(Math.random()>.45) return ''; const t=tinDon('khach'); if(!t) return ''; const p=pick(shopCrowd().filter(p=>p.species!==S.pet.species)); return `<div class="don42"><img src="${dan40(p.species)}" alt=""><p>“${t}”</p></div>` };
/* ---------- câu úp mở cho những ô còn là bóng đen ---------- */
const AN42={an_loc:'Có chiêu làm lá trà bay thành vòng.',an_lua:'Có chiêu nóng như mẻ rang vừa ra lò.',an_doc:'Có chiêu để càng lâu càng ngấm.',an_da:'Có chiêu làm cả sân đứng im.',an_set:'Có chiêu nổ như mở lon nước ngọt.',an_sua:'Có chiêu vừa đánh vừa êm.',an_gai:'Có chiêu làm nứt cả vỏ cứng nhất.',an_nang:'Có chiêu ấm như mật ong phơi nắng.'};
const DOI42={1:'',2:'Đời thứ hai bắt đầu có nếp nhà.',3:'Đời thứ ba khéo tay hơn cha ông một chút.',4:'Đời thứ tư đông vui hơn.',5:'Đời thứ năm không còn ai tầm thường.',6:'Đời thứ sáu, đôi khi trong trứng có hai tiếng gõ.'};
const KY42={first_meet:'Lần đầu nhìn thấy nhau.',first_feed:'Mùi thơm từ căn bếp.',first_play:'Tiếng cười trong phòng chơi.',first_sick:'Một đêm thức trông bé.',streak3:'Ba buổi sáng liền có mặt.',streak7:'Đèn quán sáng suốt bảy ngày.',first_egg:'Có thứ gì tròn tròn, âm ấm.',first_hatch:'Tiếng gõ từ bên trong vỏ.',first_boss:'Kẻ to lớn đã ngã xuống.',first_evo:'Một đêm toả sáng.',first_craft:'Ly đầu tiên tự tay lắc.',first_garden:'Tay dính đất.',first_trip:'Con đường ra khỏi phố.',first_gear:'Bốn món, cùng một chất.',first_automa:'Một người bạn biết kêu tích tắc.',ops_good:'Ngày quán đạt đúng điều mong.',ops_clean:'Bảng việc không còn dòng nào.',bond_high:'Hai đứa không cần nói cũng hiểu.'};
