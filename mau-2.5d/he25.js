/* ==========================================================
   HỆ THỐNG: người chơi mới, mở dần tính năng, sao lưu và chuyển máy, nhận tiến độ từ bản đang phát hành,
   ngủ đông, nhạc nền và âm lượng, điều khoản, bảng Cài đặt. 
   ========================================================== */
Object.assign(ICO,{
  luu38:v24(`<path d="M3 3h15l3 3v15H3z" fill="#5fb2e8" ${OSO}/><path d="M7 3h9v6H7zM6.500 13h11v8h-11z" fill="#fff" ${OSO}/><path d="M13 4.500v3" ${OSO}/>`),
  trang38:v24(`<path d="M20 14.500A9 9 0 119.500 4a7 7 0 0010.500 10.500z" fill="#ffe27a" ${OSO}/><path d="M15 3h5l-5 5h5" fill="none" ${OSO}/>`),
  dk38:v24(`<path d="M5 2h11l4 4v16H5z" fill="#fff" ${OSO}/><path d="M9 9h7M9 13h7M9 17h4" ${OSO}/>`),
  nhac46:v24(`<path d="M9 18V5l11-2v13" fill="none" ${OSO}/><path d="M9 5l11-2v4L9 9z" fill="#ff8a5a" ${OSO}/><ellipse cx="6.200" cy="18" rx="3.400" ry="2.800" fill="#ffd24a" ${OSO}/><ellipse cx="17.200" cy="16" rx="3.400" ry="2.800" fill="#ffd24a" ${OSO}/>`),
  loa38:v24(`<path d="M3 9v6h4l6 5V4L7 9z" fill="#ffd24a" ${OSO}/><path d="M16 9q2 3 0 6M18.500 6.500q4 5.500 0 11" fill="none" ${OSO}/>`),
  nhap38:v24(`<path d="M4 13v8h16v-8" fill="#ffd9a0" ${OSO}/><path d="M12 2v13M7 10.500l5 5 5-5" fill="none" ${OSO}/>`)
});
/* ---------- mục 45: ván mới đúng luật bản gốc (150 xu, 2 vé tháp, 2 lượt đi), thêm một cây chín và nguyên liệu cho phần hướng dẫn ---------- */
function nguoiMoi(){
  for(const k in MINE) delete MINE[k]; S=fresh(); S.moi=1; S.diff='easy'; S.dau=true; S.onboarded=false; S.dex={}; S.rar={}; const p=makePet({species:'beano',rarity:'common'}); S.pet=p; MINE.beano=p; me='beano'; S.eggs=[]; EG.got=[]; EG.slots=[null,null,null]; EG.seen=0; TV.best=0; TV.f=TV.pf=1; BA.biet={}; AD.at=AD.sel=0; boss='caonguyen'; S.haVung={}; S.bossNgay={}; HM.z=1;
  const g=gardenState(), inv=invOf(); g.slots[0]={seed:'arabica',start:Date.now()-DB.seedById.arabica.hours*36e5}; inv.seeds={arabica:2,orange:2}; inv.expSeed=3; Object.assign(p.care,{hunger:55,energy:80,happy:70,clean:70}); ['sugar','ice','milk'].forEach(k=>S.mats[k]=6); invCrop().arabica=2; invCrop().orange=2; S.an25=1; LUU.ban=true;
}
/* ---------- mục 46: mở dần theo ngày hoặc theo việc đã làm, luật và lời của bản gốc ---------- */
const KHOAM={quick:'quick',tower:'tower',boss:'adv',adv:'adv',road:'adv',egg:'egg',gear:'gear',fash:'fash',cho:'shop',doi:'team',hang:'hang'};
/* tầng nói thẳng: tuần đầu mở từng thứ một. Ngày đầu phần hướng dẫn đi từ nuôi, vườn, bán hàng tới trận đấu đầu tiên */
const NV_=DB.unlockNav, SB_=DB.unlockSub, MO42={
  quick:{name:'Đấu đơn',day:2,alt:()=>!hdDang(),altT:'hoặc xong phần làm quen',line:'Có bạn rủ mình ra sân. Đánh thử nhé?',ic:'swords'},
  tower:{name:'Leo tháp',day:2,alt:()=>(statsOf().wins||0)>=3,altT:'hoặc thắng 3 trận',line:NV_.battle.line,ic:'tower'},
  shop:{...NV_.shop,name:'Cửa hàng',day:3,ic:'cho'}, adv:{...SB_.adv,day:4,ic:'map'}, egg:{...NV_.egg,day:5,ic:'egg'},
  gear:{...SB_.gear,day:6,ic:'giap'}, team:{...SB_.team,day:6,ic:'doi'}, fash:{...SB_.fash,day:7,ic:'mu'}, hang:{name:'Bảng xếp hạng',day:7,alt:()=>thapTot()>=10,altT:'hoặc qua tầng 10',line:'Mình muốn xem quán khác nuôi tới đâu rồi.',ic:'crown'} };
const khoaDef=m=>MO42[KHOAM[m]], moDS=()=>{ if(!S.mo42) S.mo42=S.daMo?Object.keys(MO42).filter(k=>isOpenDef(MO42[k])):[]; return S.mo42 };
function khoaM(m){ if(!S.moi||S.thu||S.dau||EG.dau) return null; const d=khoaDef(m); if(!d||moDS().includes(KHOAM[m])) return null; if(hdDang()&&BUOC[S.tut.step].o===m) return null; return d }
function khoaVe(){ root.querySelectorAll('.modes [data-m],.side [data-m]').forEach(b=>{ if(b.dataset.m!=='home') b.classList.toggle('khoa38',!!khoaM(b.dataset.m)) }) }
{ const s0=setMode; setMode=m=>{ const d=khoaM(m); if(d){ S_('nav'); bao34(ICO.o_khoa,isOpenDef(d)?`${d.name}: sắp mở, chờ chút nhé`:`${d.name}: ngày ${d.day}${d.altT?', '+d.altT:''}`,1); return } s0(m); khoaVe() }
  const g0=goRoom; goRoom=(i,then)=>g0(i,then) }
/* vừa mở thêm phần nào thì bé nói một câu */
let moLuc=0;
function moKiem(){
  if(!S.moi||S.dau||S.thu||hdDang()||Date.now()-moLuc<25e3) return; const k=Object.keys(MO42).find(k=>!moDS().includes(k)&&isOpenDef(MO42[k])); if(!k||!ranh34()) return;
  const d=MO42[k]; moLuc=Date.now(); moDS().push(k); LUU.ban=true; khoaVe(); S_('levelup'); hop(`<h3>Mở thêm: ${d.name}</h3><div class="to34">${ICO[d.ic]||ICO.star}</div><p>“${esc25(d.line||'Có chỗ mới để đi rồi!')}”</p><div class="cuoi34"><button class="nut34" data-h="dong">Hay quá</button></div>`);
}
/* ---------- trứng: lấy từ rương, chuỗi việc, thám hiểm, hoặc mua bằng xu như bản gốc ---------- */
eggStock=()=>{ S.eggs=S.eggs||[]; if(!S.thu||eggStored().length) return; giveEgg('common',6); giveEgg('rare',5); giveEgg('ancient',5); giveEgg('golden',2) };
{ const d0=eggDock; eggDock=()=>{ d0(); if(EG.dau) return; $q('.rooms').querySelectorAll('.qt25[disabled]').forEach(b=>{ const t=DB.eggById[b.dataset.egg]; if(!t.cost) return; b.disabled=false; b.classList.add('mua38'); b.dataset.h='muatrung'; b.dataset.v=t.id; delete b.dataset.egg; b.querySelector('b').innerHTML=ITEM.coin+t.cost; b.setAttribute('aria-label',`Mua ${t.name} ${t.cost} xu`) }) } }
VH.muatrung=v=>{ const t=DB.eggById[v]; S_('tap'); hop(`<h3>${t.name}</h3><div class="to34 trung38">${eggSVG(v)}</div><p>Ấp ${Math.round(hatchHours(v))} giờ là nở. Trứng còn rơi từ rương, thám hiểm và chuỗi việc hằng ngày.</p><div class="cuoi34"><button class="nut34" data-h="muatrungok" data-v="${v}" ${S.coin>=t.cost?'':'disabled'}>${ITEM.coin}${t.cost}${S.coin>=t.cost?' Mua':'<small>Chưa đủ xu</small>'}</button></div>`) };
VH.muatrungok=v=>{ const t=DB.eggById[v]; if(!t.cost||S.coin<t.cost) return; S.coin-=t.cost; S.eggs=S.eggs||[]; giveEgg(v,1); S_('coin'); LUU.ban=true; hopDong(true); if(EG.on) eggDock() };
/* ---------- mục 47, 48: mã sao lưu, nhận cả mã của bản đang phát hành ---------- */
const goiLuu=()=>({v:1,S,mine:MINE,me,got:[],slots:EG.slots,seen:EG.seen,f:TV.f,best:TV.best,biet:BA.biet,at:AD.at,boss});
function tuBanGoc(o){
  const m=fresh(), s=safeDeep(o); for(const k in m) if(s[k]===undefined) s[k]=m[k]; const mine={[s.pet.species]:s.pet}, con=[];
  (s.stash||[]).slice().sort((a,b)=>(b.level||0)-(a.level||0)).forEach(p=>{ if(DEMO[p.species]&&!mine[p.species]&&!p.evpet&&!p.spirit) mine[p.species]=p; else con.push(p) }); s.stash=con; s.tut={step:99,done:true}; s.dau=false; s.moi=0; s.an25=1; s.onboarded=true; s.tuGoc=1;
  const b=(s.tower||{}).best||0, slots=(s.eggs||[]).filter(e=>e.start).slice(0,3).map(e=>e.id); return {v:1,S:s,mine,me:s.pet.species,got:[],slots,f:Math.min(110,b+1),best:b,biet:{},at:0,boss:'caonguyen'};
}
function docMa(t){ let o; try{ o=decodeB64(String(t).replace(/\s+/g,'')) }catch(_){ return null } if(!o||typeof o!=='object') return null; if(o.S&&o.S.pet&&DB.species[o.S.pet.species]&&o.mine) return o; if(o.pet&&DB.species[o.pet.species]) return tuBanGoc(o); return null }
/* thay bản lưu rồi mở lại; bản đang chơi được cất sang một ô riêng để quay lại được */
function thayLuu(o){ try{ const cu=localStorage.getItem(LUU.khoa); if(cu) localStorage.setItem(LUU.khoa+'.truoc',cu); LUU.xoa=true; localStorage.setItem(LUU.khoa,JSON.stringify(o)); location.reload(); return true }catch(_){ LUU.xoa=false; bao34(null,'Máy không cho lưu, chưa thay được',1); return false } }
VH.saoluu=()=>{ luuGhi(); S_('tap'); let m=''; try{ m=encodeB64(goiLuu()) }catch(_){} let cu=false, goc=false; try{ cu=!!localStorage.getItem(LUU.khoa+'.truoc'); goc=!!localStorage.getItem('petpocket.v1') }catch(_){}
  hop(`<h3>Sao lưu, chuyển máy</h3><div class="so36"><div><p><b>Mang đi.</b> Chép mã này, cất vào ghi chú hoặc gửi cho mình.</p><textarea class="ma38" readonly aria-label="Mã sao lưu">${m}</textarea><button class="nut34" data-h="chep">${ICO.luu38}Chép mã</button></div><div><p><b>Nhận vào.</b> Dán mã sao lưu của game này, hoặc mã từ bản Pet Drink cũ.</p><textarea class="ma38 vao38" aria-label="Dán mã vào đây" placeholder="Dán mã vào đây"></textarea><button class="nut34" data-h="nhan">${ICO.nhap38}Nhận tiến độ</button></div></div>${goc?`<button class="nut34 phu34" data-h="tugoc">Máy này có tiến độ bản cũ, lấy sang</button>`:''}${(()=>{ try{ return localStorage.getItem(KHOA0+'.'+LANMOI) }catch(_){} })()?`<button class="nut34 phu34" data-h="laycu">Lấy lại quán trước bản mới</button>`:''}${cu?`<button class="nut34 phu34" data-h="quaylai">Quay lại tiến độ trước lần nhận</button>`:''}`,'rong34') };
VH.chep=async()=>{ const t=$q('.ma38'); let ok=false; try{ await navigator.clipboard.writeText(t.value); ok=true }catch(_){ t.focus(); t.setSelectionRange(0,t.value.length); try{ ok=document.execCommand('copy') }catch(_){} } if(ok){ S.nhacLuu=Date.now()+30*NGAY49; LUU.ban=true } bao34(ICO.luu38,ok?'Đã chép mã':'Nhấn giữ vào ô mã để chép',!ok) };
const nhanHoi=o=>{ HOP.ma=o; const p=(o.mine&&o.mine[o.me])||o.S.pet, n=Object.keys(o.mine).length+(o.S.stash||[]).length; hop(`<h3>Nhận tiến độ này?</h3><div class="moi34"><img src="${petTo(p,'happy')}" alt=""></div><p><b>${esc25(p.name)}</b>, cấp ${+p.level||1}. ${n} pet, ${Math.round(+o.S.coin||0)} xu, tháp tầng ${Math.round(+o.best||0)}.</p><p><small>Tiến độ đang chơi được cất lại, có nút quay về.</small></p><div class="cuoi34"><button class="nut34 phu34" data-h="saoluu">Thôi</button><button class="nut34" data-h="nhanok">Nhận</button></div>`) };
VH.nhan=()=>{ const e=$q('.vao38'), o=docMa(e.value); if(!o){ S_('nav'); lac34(e); bao34(null,'Mã này không đọc được',1); return } o.S=safeDeep(o.S); o.mine=safeDeep(o.mine); nhanHoi(o) };
VH.tugoc=()=>{ let o=null; try{ o=JSON.parse(localStorage.getItem('petpocket.v1')) }catch(_){} if(!o||!o.pet||!DB.species[o.pet.species]){ bao34(null,'Bản lưu cũ không đọc được',1); return } nhanHoi(tuBanGoc(o)) };
VH.nhanok=()=>{ if(HOP.ma) thayLuu(HOP.ma) };
VH.quan43=v=>{ S_('tap'); doiQuan(v) };
VH.laycu=()=>{ let o=null; try{ o=JSON.parse(localStorage.getItem(KHOA0+'.'+LANMOI)) }catch(_){} if(o&&o.S) nhanHoi(o) };
VH.quaylai=()=>{ let o=null; try{ o=JSON.parse(localStorage.getItem(LUU.khoa+'.truoc')) }catch(_){} if(o&&o.S) nhanHoi(o) };
/* ---------- mục 49: ngủ đông tối đa 30 ngày, giữ chuỗi việc ---------- */
{ const s0=simulate; simulate=function(p,h){ if(S.hib&&S.hib.on) return {hours:0,notes:[]}; return s0.apply(this,arguments) } }
VH.ngudong=()=>{ const sv=saverState(); S_('tap'); hop(`<h3>Ngủ đông</h3><div class="moi34"><img src="${petTo(S.pet,'sleepy')}" alt=""></div><p>Đi xa thì cho cả nhà ngủ, tối đa ${DB.hibernate.maxDays} ngày. Bé không đói, không mất chuỗi việc, không có hoá đơn. Đổi lại là chưa chơi được cho tới khi đánh thức.</p><p><small>Lỡ quên một ngày thì mỗi tháng có một lần tự cứu chuỗi: ${sv.used?'tháng này đã dùng':'còn 1 lần'}.</small></p><div class="cuoi34"><button class="nut34" data-h="ngu">${ICO.trang38}Cho cả nhà ngủ</button></div>`) };
VH.ngu=()=>{ const h=hibState(); h.on=true; h.since=Date.now(); S.last=Date.now(); LUU.ban=true; luuGhi(); S_('mem'); nguVe() };
function nguVe(){ const d=Math.floor((Date.now()-hibState().since)/864e5); hop(`<h3>Cả nhà đang ngủ</h3><div class="moi34 ngu38"><img src="${petTo(S.pet,'sleepy')}" alt=""></div><p>${d?`Đã ngủ ${d} ngày.`:'Suỵt, khẽ thôi.'}</p><div class="cuoi34"><button class="nut34" data-h="thuc">${ICO.day}Đánh thức</button></div>`,'toi34',null,true) }
VH.thuc=()=>{ const h=hibState(), t=Date.now(), d=(t-h.since)/864e5, du=Math.max(0,d-DB.hibernate.maxDays), L=ledgerState(); h.on=false; h.days=(h.days||0)+Math.floor(d); if(d>=1){ S.quest.date=today(); S.quest.done=[]; [['w:',weekStart(t)],['m:',monthStart(t)]].forEach(([k,at])=>{ if(h.since<at) L.paid.push({key:k+dStr(at),at:t,total:0,paid:0,zero:1,items:[]}) }) } S.last=t; if(du>.02) simulate(S.pet,du*24); LUU.ban=true; hopDong(true); S_('levelup'); hearts(U.A); if(HM.on) gauges(); noi35('Ngủ đã ghê!','happy') };
/* ---------- mục 50: nhạc nền của bản gốc, một thanh âm lượng ---------- */
/* bài lo-fi tự soạn cho game (nhac-lofi.py), thay bài 8-bit của bản gốc. Tải trọn tệp rồi mới phát để iPhone tua lặp được. Không có tệp thì im lặng, không dùng nhạc tút */
mmOn=()=>false; bgmWanted=()=>true; bgmFail=()=>{ BGM.failed=true; SND.playing=false; SND.mode=null };
Object.assign(DB.bgm,{src:'nhac-lofi.mp3',title:'Quán chiều',by:'Pet Drink',from:'tự soạn',gain:.7}); const NHAC={tai:null}; const nhacTai=()=>NHAC.tai||(NHAC.tai=fetch(DB.bgm.src).then(r=>{ if(!r.ok) throw 0; return r.blob() }).then(b=>{ DB.bgm.src=URL.createObjectURL(b.type.startsWith('audio')?b:new Blob([b],{type:'audio/mpeg'})) }).catch(()=>{}).then(()=>{ NHAC.co=true }));
/* hiệu ứng đi đường riêng ra loa, không qua nút tổng: nút tổng giờ chỉ còn chỉnh nhạc nền. s.hu là âm lượng hiệu ứng, 0 là tắt hẳn */
const huVol=()=>{ const s=sndState(); return s.hu==null?s.vol:s.hu };
function huDat(){
  sndState().sfx=huVol()>.01; if(!SND.ready||!SND.sfxBus) return;
  if(!SND.hu46) try{ const g=SND.ctx.createGain(); g.connect(SND.ctx.destination); SND.sfxBus.disconnect(); SND.sfxBus.connect(g); if(SND.verb){ const w=SND.ctx.createGain(); w.gain.value=.22; SND.verb.disconnect(); SND.verb.connect(w); w.connect(g) } SND.hu46=g }catch(_){ return }
  SND.hu46.gain.value=huVol();
}
const nhacDat=()=>{ const s=sndState(); s.music=true; huDat(); if(s.vol<=.01){ if(SND.playing) musicStop(); return } if(BGM.failed) return; if(!NHAC.co){ nhacTai(); return } if(SND.ready&&!SND.playing&&!document.hidden) try{ musicStart() }catch(_){} };
document.addEventListener('visibilitychange',()=>{ if(!SND.ready) return; if(document.hidden){ try{ musicStop() }catch(_){} } else nhacDat() });
/* ---------- mục 60: điều khoản, đọc một lần đầu ---------- */
const DKN=()=>DB.terms.items.map(([t,d])=>`<p><b>${t}.</b> ${d.replace(/hãy dùng Sao lưu tiến độ trong Cài đặt/,'hãy dùng Sao lưu trong Cài đặt').replace(/Nhạc nền “8-Bit.*?Pixabay\./,'Nhạc nền lo-fi làm riêng cho game.').replace(!coBang?'~':'không gửi dữ liệu cá nhân đi đâu.','không gửi dữ liệu cá nhân đi đâu. Riêng khi bạn bấm Tham gia ở Bảng xếp hạng thì tên quán, pet và điểm được đưa lên bảng chung; bấm Rời bảng là gỡ xuống.')}</p>`).join('');
VH.dieukhoan=()=>{ S_('tap'); hop(`<h3>${DB.terms.title}</h3><div class="dk38">${DKN()}</div>`,'rong34') };
/* màn đăng nhập: sáu bé trước nương cà phê; nút chỉ bấm được khi đã tích ô đồng ý */
function dkHoi(){
  const e=hop('<div class="nen53"></div><div class="noi53"></div>','mo53',null,true); dkVe53(e); const f=()=>{ if(e.isConnected) dkVe53(e); else removeEventListener('resize',f) }; addEventListener('resize',f);
}
function dkVe53(e){
  const K=khung53(e.querySelector('.the34')), n=e.querySelector('.noi53'), chan=K.h*.81, m=K.w/2, da=!!(n.querySelector('[data-h=tich]')||{}).checked, g=Math.min(1.35,1+(K.f-1)*1.4); nen53(e,'beano',{sr:1.5});
  n.style.cssText=`width:${K.w}px;height:${K.h}px;transform:scale(${K.s})`;
  n.innerHTML=[['glacio',-230,116],['cacao',224,122],['milku',-141,128],['citrus',140,122],['matcha',48,138],['beano',-50,142]].map(t=>`<i class="bong53" style="left:${m+t[1]*g-t[2]*g*.4}px;top:${chan-6}px;width:${t[2]*g*.8}px"></i>`+pet53(anh53(t[0],'adult'),m+t[1]*g,chan,t[2]*g,PC53.al(PC53.V.beano.lit,.7))).join('')
    +`<div class="logo53" style="top:${20+(K.h-393)*.45}px"><h1>Pet Drink</h1><p>Scale &amp; Soul</p></div>
    <label class="dk53" style="left:${K.pl}px"><input type="checkbox" data-h="tich" ${da?'checked':''}><i><svg viewBox="0 0 24 24"><path d="M4 12l6 6L20 6" fill="none" stroke="#ffe08a" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span>${DB.terms.agree} <button data-h="docdk">Đọc điều khoản</button></span></label>
    <button class="nut53" data-h="dongy" style="right:${K.pr}px;min-width:170px" ${da?'':'disabled'}>Vào chơi</button>`;
}
VH.docdk=()=>{ S_('tap'); const e=$q('.mo53'), d=document.createElement('div'); d.className='doc53'; d.innerHTML=`<div><h3>${DB.terms.title}</h3><div class="dk38">${DKN()}</div><button class="nut53" data-h="xongdk">Đã đọc</button></div>`; e.append(d) };
VH.xongdk=()=>{ S_('tap'); const d=$q('.doc53'); if(d) d.remove() };
VH.tich=(v,b)=>{ $q('[data-h=dongy]').disabled=!b.checked; S_('tap') };
VH.dongy=()=>{ bo53($q('.mo53')); S.dk=DB.terms.v; LUU.ban=true; luuGhi(); hopDong(true); S_('levelup') };
/* ---------- nhóm Zalo của game và nhắc sao lưu ---------- */
const NHOM49='https://zalo.me/g/ardoy9nf92u7e6dkoep9';
ICO.gop49=v24(`<path d="M4 4.500h16a1.500 1.500 0 0 1 1.500 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-8L7 21v-4.500H4A1.500 1.500 0 0 1 2.500 15V6A1.500 1.500 0 0 1 4 4.500z" fill="#8fd0ff" ${OSO}/><path d="M7 9h10M7 12.300h6" fill="none" stroke="#5a2c18" stroke-width="1.800" stroke-linecap="round"/>`);
/* chơi đủ 3 ngày mà chưa chép mã thì nhắc; để sau thì 7 ngày nữa nhắc lại, đã chép thì 30 ngày */
const NGAY49=864e5;
function luuNhac(){ const n=Date.now(); if(!S.nhacLuu||S.nhacLuu>n+31*NGAY49){ S.nhacLuu=n+3*NGAY49; LUU.ban=true; return } if(n<S.nhacLuu||fighting||S.dau||S.thu||!ranh34()) return; S.nhacLuu=n+7*NGAY49; LUU.ban=true;
  hop(`<h3>Cất một bản sao lưu nhé</h3><div class="to34">${ICO.luu38}</div><p>Quán và các bé đang lưu trên máy này. Xóa dữ liệu trình duyệt là mất hết. Chép mã sao lưu rồi cất vào ghi chú là yên tâm.</p><div class="cuoi34"><button class="nut34 phu34" data-h="dong">Để sau</button><button class="nut34" data-h="saoluu">Sao lưu ngay</button></div>`) }
/* ---------- bảng Cài đặt ---------- */
VH.cai=()=>{ if(fighting) return; S_('tap'); const v=Math.round(sndState().vol*100), AM=(k,ic,t,v)=>`<label class="am38 ${v?'':'tat46'}" data-am="${k}"><i>${ic}</i><b>${t}</b><input type="range" min="0" max="100" value="${v}" aria-label="Âm lượng ${t.toLowerCase()}"><em>${v||'Tắt'}</em></label>`, N=(h,ic,t,x='')=>`<button class="o34" data-h="${h}" ${x}><i>${ic}</i><b>${t}</b></button>`; hop(`<h3>Cài đặt</h3><div class="am46">${AM('nhac',ICO.nhac46,'Nhạc nền',v)}${AM('hu',ICO.loa38,'Hiệu ứng',Math.round(huVol()*100))}</div><div class="luoi34">${N('saoluu',ICO.luu38,'Sao lưu')}${N('ngudong',ICO.trang38,'Ngủ đông')}${N('tenquan',ICO.but36,'Tên quán')}${N('dieukhoan',ICO.dk38,'Điều khoản')}${N('huongdan',ICO.hoi,'Hướng dẫn')}${N('banmoi',ICO.thu35,'Có gì mới')}<a class="o34 gop49" href="${NHOM49}" target="_blank" rel="noopener"><i>${ICO.gop49}</i><b>Góp ý, báo lỗi</b></a>${daCai()?'':N('caimay',ICO.may44,'Cài lên máy')}${PHAT?'':N('thu',ICO.cai,'Chế độ thử','data-v="mo"')}</div>${PHAT?`<p><small>Bản ${BANSO}</small></p>`:''}`,'rong34'); root.querySelectorAll('.am38 input').forEach(o=>{ const l=o.closest('.am38'), hu=l.dataset.am==='hu'; o.addEventListener('input',()=>{ const n=+o.value; if(hu) sndState().hu=n/100; else{ const h=huVol(); setVol(n/100); sndState().hu=h } mute=false; LUU.ban=true; l.classList.toggle('tat46',!n); l.querySelector('em').textContent=n||'Tắt'; nhacDat() }); if(hu) o.addEventListener('change',()=>S_('coin')) }) };
VH.huongdan=()=>{ hopDong(true); hdMo(); if(mode!=='home') setMode('home') };
function homeOpenNut(){ khoaVe(); if(HM.on) pickDock() }
/* ---------- cài lên máy: Android có hộp cài sẵn, iPhone và iPad thì chỉ cách ---------- */
ICO.may44=v24(`<path d="M3 6.500h18v11H3z" fill="#bfe6ff" ${OSO}/><circle cx="18.500" cy="12" r="1" fill="#5a2c18"/><path d="M11 8.500v5M8.800 11.500l2.200 2.500 2.200-2.500" fill="none" stroke="#e8483f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
ICO.chiase44=v24(`<path d="M7 10H5v11h14V10h-2" fill="#fffdf4" stroke="#2f7de0" stroke-width="2" stroke-linejoin="round"/><path d="M12 15V3M8.500 6.500L12 3l3.500 3.500" fill="none" stroke="#2f7de0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
let CAI44=null; addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); CAI44=e }); const daCai=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||window.top!==window;
VH.caimay=async()=>{ S_('tap'); if(CAI44){ const e=CAI44; CAI44=null; hopDong(true); try{ await e.prompt() }catch(_){} return } const ip=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1); luuGhi(); let m=''; try{ m=encodeB64(goiLuu()) }catch(_){}
  hop(`<h3>Cài lên máy</h3>${ip?`<div class="cai44"><i>${ICO.chiase44}</i><p>Bấm nút Chia sẻ của Safari, rồi chọn <b>Thêm vào MH chính</b>.</p></div><p>Bản cài mở toàn màn hình, chơi được khi mất mạng, nhưng có ô lưu riêng. Đang chơi dở thì vào Sao lưu chép mã trước, mở bản cài rồi dán vào.</p><div class="cuoi34"><button class="nut34 phu34" data-h="saoluu">Mở Sao lưu</button><button class="nut34" data-h="dong">Hiểu rồi</button></div>`:`<div class="cai44"><i>${ICO.may44}</i><p>Mở menu của trình duyệt, chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.</p></div><div class="cuoi34"><button class="nut34" data-h="dong">Hiểu rồi</button></div>`}`,'rong34') };
/* người đang chơi bản cũ trên cùng địa chỉ: hỏi một lần lúc mở lần đầu. Bản lưu cũ chỉ được đọc */
const quanCu=()=>{ if(!PHAT) return null; try{ const o=JSON.parse(localStorage.getItem('petpocket.v1')||'null'); return o&&o.pet&&DB.species[o.pet.species]?o:null }catch(_){ return null } };
function chaoCu(){ const o=quanCu(); let im=''; try{ im=petTo(safeDeep(o.pet),'happy') }catch(_){} hop(`<h3>Quán cũ của bạn vẫn còn đây</h3><div class="moi34">${im?`<img src="${im}" alt="">`:''}</div><p>${esc25(o.pet.name||'Bé')}, cấp ${Math.round(o.pet.level||1)}, ${Math.round(o.coin||0)} xu. Mang hết sang bản mới nhé? Quán cũ vẫn giữ nguyên.</p><div class="cuoi34"><button class="nut34 phu34" data-h="moihan">Chơi từ đầu</button><button class="nut34" data-h="mangsang">Mang sang</button></div>`,'rong34',null,true) }
VH.mangsang=()=>{ const o=quanCu(); if(o) thayLuu(tuBanGoc(o)) }; VH.moihan=()=>{ hopDong(true); dkHoi() };
/* chạy một lần lúc mở game */
function heMo(co){ maQuan(); if(!co) S.banXem=BANSO; if(!co&&quanCu()){ nhacTai(); root.addEventListener('pointerup',()=>setTimeout(nhacDat,60)); return chaoCu() } nhacTai(); root.addEventListener('pointerup',()=>setTimeout(nhacDat,60)); S.moKhoa=S.moi?0:1; if(!S.thu&&S.dk!==DB.terms.v) dkHoi(); else if(hibState().on) nguVe(); }
function heTick(){ quaTick(); if(coBang) hangTick(); moKiem(); khoaVe(); banXet(); luuNhac() }
