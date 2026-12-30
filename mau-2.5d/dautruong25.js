/* ==========================================================
   ĐẤU TRƯỜNG (bản chơi thử): vượt 7 bot theo bậc, rồi vào bảng top thách các quán khác. Thắng thì hai bên đổi hạng, thua không mất gì.
   Hai bên cùng luật: đấu đơn, không đồ uống, không độ khó, không kỹ năng ẩn, bên nào cũng có nộ và tuyệt chiêu.
   Mỗi trận chạy theo một số gieo và ghi lại lệnh người chơi bấm từng lượt, nên máy chủ chạy lại là ra đúng kết quả (chống sửa điểm).
   MAYDT đóng vai máy chủ, đang giữ dữ liệu giả ngay trong máy. Khi mở thật chỉ thay phần đó bằng lời gọi mạng.
   ========================================================== */
const DTMO=!PHAT;                                   // bản phát hành chưa có Đấu trường
const DTL={luot:5,tren:5,nghi:36e5,doi:864e5,so:20};  // lượt mỗi ngày, thách được mấy hạng trên mình, bảo vệ sau khi mất hạng, hạn đòi lại, số quán giả
ICO.dau52=v24(`<path d="M3.500 3h17v7.500q0 8-8.500 11-8.500-3-8.500-11z" fill="#e8483f" ${OSO}/><path d="M8 7.500l8 8M16 7.500l-8 8" stroke="#fff" stroke-width="2.600" stroke-linecap="round" fill="none"/>`);
/* ---------- luật trận ---------- */
function gieo52(o,f){ const cu=Math.random; Math.random=()=>{ let t=o.s=(o.s+0x6D2B79F5)|0; t=Math.imul(t^t>>>15,t|1); t^=t+Math.imul(t^t>>>7,t|61); return ((t^t>>>14)>>>0)/4294967296 }; try{ return f() } finally{ Math.random=cu } }
{ const e0=effStats; effStats=p=>p&&p._cs?{...p._cs}:e0(p) }
/* bản chụp pet: chỉ số đã tính cả trang bị, không kèm đồ uống */
const chup52=p=>{ const g=p===S.pet?gearBonus():{}; return {...goi39(p),eq:p.equipped.slice(0,4),gb:p.bond>=95?1:0,gc:+g.crit||0,gl:g.cleanse?1:0} };
function pet52(o){ const q=pet39(o); if(!q) return null; q._cs=q.cs; q._dt=o; q.bond=o.gb?95:50; q.ailments=[]; q.equipped=(Array.isArray(o.eq)?o.eq:[]).filter(id=>typeof id==='string'&&DB.skillById[id]).slice(0,4); return q }
function mo52({g,A,B}){
  const o={s:g|0,lenh:[]}, a=pet52(A), b=pet52(B), opt=x=>({gearCrit:Math.max(0,Math.min(.3,+x.gc||0)),gearCleanse:!!x.gl}), kho=S.diff; S.diff='easy';
  const c=gieo52(o,()=>battleInit(a,b,{...opt(A),tactic:'bal'},{...opt(B),ai:1})); S.diff=kho; c.dt=o; c.f2.ult=ultOf(b); if(c.f2.ult){ c.f2.rage=0; c.f2.rageMul=1 } c.f2.autoUlt=true; return c;
}
/* lệnh một lượt: [chiêu tự chọn hoặc 0, có tung tuyệt chiêu không]. c.may: trận do máy đánh hoặc xem lại, lấy lệnh có sẵn */
{ const b0=battleStep; battleStep=c=>{ if(!c.dt) return b0(c); const f=c.f1, i=c.turn-1; if(c.may){ const l=c.may[i]||(c.may.length?[0,0]:[0,1]); f.tay=l[0]||null; f.ultQueued=!!l[1]; f.autoUlt=false } f.anQueued=false; c.dt.lenh.push([f.tay||0,f.ultQueued||f.autoUlt?1:0]); return gieo52(c.dt,()=>b0(c)) } }
const tinh52=(T,lenh)=>{ const c=mo52(T); c.may=lenh||[]; while(!battleStep(c)); return c };
/* ---------- bot và quán giả ---------- */
const BOT52=[['Mầm','matcha',9,140,'common'],['Vỏ Cam','citrus',12,190,'common'],['Sữa Đá','milku',16,240,'rare'],['Hạt Rang','beano',20,285,'rare'],['Đá Núi','glacio',24,340,'rare'],['Ca Cao Đắng','cacao',31,405,'epic'],['Thợ Cả','beano',36,440,'legendary']];
const QUAN52=['Quán Nắng','Trà Đêm','Góc Phố','Nhà Mây','Cà Phê Sương','Bếp Gỗ','Vườn Sau','Hiên Trước','Ly Đầy','Chú Tư Rang','Mây Sữa','Tiệm Lá','Đá Viên','Bờ Hồ','Phin Nhôm','Cô Ba Trà','Ngõ Nhỏ','Gác Mái','Sân Ga','Hẻm Hoa','Đầu Dốc','Ấm Đất','Muỗng Gỗ','Chiều Mưa','Bến Sông','Lò Than'];
const TEN52=['Mộc','Rêu','Than','Bông','Tuyết','Chanh','Rang','Lá','Đốm','Nâu','Kem','Mơ','Sỏi','Gừng','Tiêu','Bắp','Nếp','Vani','Mây','Quế','Hạt','Đậu','Mận','Sương','Cốm','Bưởi'];
/* bé lớn dùng đúng bộ chiêu của sáu bé mẫu (chọn chiêu tối ưu thì cùng sức mà mạnh hơn hẳn, đã đo); bé nhỏ: hai chiêu đánh, một chiêu thủ */
function dung52(sp,lv,luc,hiem,ten,k){
  const p=makePet({species:sp,rarity:hiem}); p.level=lv; p.stage=lv>=28?'evo':lv>=18?'adult':lv>=8?'teen':'baby'; if(p.stage==='evo'){ const f=Object.keys(DB.evo[sp]).filter(x=>x!=='hidden'); p.form=f[k%f.length] } p.name=ten; p.bond=60;
  const L=learnable(p), m=s=>s.pow*((s.fx&&s.fx.hits)||1), d=L.filter(s=>s.type==='atk'&&(s.species===sp||lv<18)).sort((a,b)=>m(b)-m(a)).slice(0,2), t=L.filter(s=>s.species===sp&&(s.type==='buff'||s.type==='debuff')).slice(0,1); p.equipped=lv>=18?DEMO[sp][1].filter(id=>L.some(s=>s.id===id)):[...d,...t].map(s=>s.id); p.skills=p.equipped.slice();
  const o=khongDo(()=>chup52(p)), cs=o.cs; for(let i=0;i<6;i++){ const q=petPower(pet52(o)); STATK.forEach(x=>cs[x]=Math.max(1,Math.round(cs[x]*luc/q))) } o.luc=petPower(pet52(o)); return o;
}
const DT={xem:null,ds:[],tt:'cho',ban:false,bi:0}, nho52={};
const bot52=i=>nho52['b'+i]||(nho52['b'+i]=gieo52({s:5200+i},()=>{ const b=BOT52[i]; return dung52(b[1],b[2],b[3],b[4],b[0],i) }));
/* sức quán giả tính theo bé của người chơi lúc vào Đấu trường, từ khoảng 0,85 lần ở cuối bảng tới 1,15 lần ở hạng 1 */
const quan52=i=>nho52['q'+i]||(nho52['q'+i]=gieo52({s:9100+i*7},()=>{ const n=DTL.so-1, he=i<=n?1.15-.3*i/n:.98, sp=Object.keys(DEMO)[(i*5+2)%6]; return {id:i,ten:QUAN52[i%QUAN52.length],pet:dung52(sp,i<14?28+((i*5)%9):20+i%7,Math.round(so52().goc*he),['epic','rare','legendary','rare'][i%4],TEN52[i%TEN52.length],i)} }));
/* ---------- máy chủ giả ---------- */
const so52=()=>{ let d=S.dt; if(!d||d.v!==1){ d=S.dt={v:1,bac:0,ngay:'',luot:0,cao:0,goc:Math.max(300,petPower(S.pet)),top:Array.from({length:DTL.so},(_,i)=>i),moi:DTL.so,nghi:{},nk:[],tran:null,giu:null}; LUU.ban=true } if(d.ngay!==today()){ d.ngay=today(); d.luot=DTL.luot; LUU.ban=true } return d };
const hang52=id=>so52().top.indexOf(id)+1, toi52=()=>hang52('toi'), aiO52=id=>id==='toi'?{id:'toi',ten:shopState().name,pet:so52().giu||chup52(S.pet)}:quan52(id), so32=()=>(Math.random()*2**32)|0;
function ghi52(o){ const d=so52(); d.nk.unshift({t:Date.now(),...o}); d.nk.length=Math.min(d.nk.length,12); LUU.ban=true }
function doiHang52(a,b){ const d=so52(), i=d.top.indexOf(a), j=d.top.indexOf(b); d.top[i]=b; d.top[j]=a; d.nghi[b]=Date.now()+DTL.nghi; delete d.nghi[a]; const h=toi52(); if(h&&(!d.cao||h<d.cao)) d.cao=h }
const LOI52={luot:'Hết lượt thách hôm nay',bac:'Vượt hết 7 bậc trước đã',xa:'Chỉ thách được 5 hạng ngay trên mình',nghi:'Quán này vừa mất hạng, đang được nghỉ',doi:'Không còn đòi lại được nữa'};
const MAYDT={
  async bang(){ const d=so52(); if(d.tran){ const t=d.tran; d.tran=null; if(t.b==null) ghi52({k:'bo',ten:t.ten}) } return {ds:d.top.map((id,i)=>({...aiO52(id),hang:i+1,toi:id==='toi',nghi:Math.max(0,(d.nghi[id]||0)-Date.now())})),toi:toi52(),luot:d.luot,cao:d.cao,bac:d.bac,nk:d.nk} },
  /* nhận lời thách: trừ lượt ngay, trả về số gieo và hai bản chụp */
  async thach({bac,id,doi}){
    const d=so52(), t={g:so32(),A:chup52(S.pet)}, loi=k=>{ throw new Error(LOI52[k]) };
    if(bac!=null){ if(bac!==d.bac) loi('bac'); Object.assign(t,{b:bac,B:bot52(bac),ten:BOT52[bac][0]}) }
    else{ const me=toi52(), h=hang52(id), q=aiO52(id); if(!me) loi('bac'); if(doi!=null){ const n=d.nk[doi]; if(!n||n.k!=='mat'||n.het||n.id!==id||Date.now()-n.t>DTL.doi||!h||h>me) loi('doi'); n.het=1 } else { if(!h||h>=me||h<me-DTL.tren) loi('xa'); if((d.nghi[id]||0)>Date.now()) loi('nghi'); if(d.luot<1) loi('luot'); d.luot-- } Object.assign(t,{id,B:q.pet,ten:q.ten,doi:doi!=null}) }
    d.tran=t; LUU.ban=true; return t;
  },
  /* người chơi gửi lại các lệnh đã bấm; máy chủ tự chạy lại trận, chỉ tin kết quả của mình */
  async xong(lenh){
    const d=so52(), t=d.tran; if(!t) throw new Error('Trận này không còn hiệu lực'); d.tran=null; const thang=tinh52(t,lenh).winner==='A', tr={g:t.g,A:t.A,B:t.B,lenh}; LUU.ban=true;
    if(t.b!=null){ let vao=0; if(thang){ d.bac=t.b+1; if(d.bac===BOT52.length&&!toi52()){ d.top.push('toi'); d.giu=t.A; vao=toi52(); d.cao=vao; ghi52({k:'vao',den:vao}) } } return {thang,vao,bac:d.bac} }
    const tu=toi52(), den=hang52(t.id); if(thang&&den<tu){ doiHang52('toi',t.id); d.giu=t.A } ghi52({k:thang?'thang':'thua',id:t.id,ten:t.ten,tu,den:thang?den:tu,tr}); return {thang,tu,den:thang?den:tu,doi:t.doi};
  },
  /* chỉ có ở bản thử: một quán giả bên dưới thách người chơi, bé của người chơi do máy đánh từ bản chụp */
  async bi(chac){
    const d=so52(), tu=toi52(); if(!tu) return null; if(!chac&&(d.nghi.toi||0)>Date.now()) return null; if(tu===d.top.length) d.top.push(d.moi++); const duoi=d.top.slice(tu,tu+DTL.tren), id=duoi[Math.floor(Math.random()*duoi.length)], q=quan52(id), t={A:structuredClone(q.pet),B:d.giu}; let w; for(let i=0;i<(chac?300:1);i++){ if(i&&i%20===0){ STATK.forEach(x=>t.A.cs[x]=Math.round(t.A.cs[x]*1.06)); t.A.luc=petPower(pet52(t.A)) } t.g=so32(); w=tinh52(t).winner; if(w==='A') break }
    const den=hang52(id), mat=w==='A'; if(mat) doiHang52(id,'toi'); ghi52({k:mat?'mat':'giu',id,ten:q.ten,tu,den:mat?den:tu,tr:{...t,lenh:[]}}); return {mat,q,tu,den:mat?den:tu};
  }
};
/* ---------- vào trận ---------- */
{ const s0=setMode; setMode=m=>{ s0(m); if(m==='dau') for(const k of ['.pick25']) $q(k).classList.add('off'); root.classList.remove('xem52') } }
async function san52(T,may){
  const id=seq, a=may?pet52(T.A):S.pet, b=pet52(T.B); await fade(1); if(seq!==id){ fade(0); return null } hopDong(true); setMode('dau'); const s1=seq; setTheme(Object.values(OUT)[Object.keys(DEMO).indexOf(T.B.species)%Object.keys(OUT).length]); putFoe(b,1); setPet('A',a); plate('a',a); full(); root.classList.toggle('xem52',!!may); Object.assign(cam,home); fade(0);
  const c=mo52(T); if(may) c.may=may; const w=await B.run({live:c,log:c.log,winner:null}); return {w,lenh:c.dt.lenh,con:()=>seq===s1};
}
async function dau52(o){
  if(DT.ban||fighting) return; DT.ban=true; let t; try{ t=await MAYDT.thach(o) }catch(e){ DT.ban=false; S_('nav'); bao34(ICO.o_khoa,e.message,1); tai52(); return }
  DT.ban=false; LUU.ban=true; const r=await san52(t); if(!r) return; let k; try{ k=await MAYDT.xong(r.lenh) }catch(e){ if(r.con()) ve52(); return } LUU.ban=true; if(!r.con()) return; await sleep(500); if(!r.con()) return; kq52(k,t); if(k.thang) S_('levelup');
}
const mat52=(o,c=300)=>anh39(pet52(o),c), doi52=(a,b,g)=>`<div class="hai52"><div><img src="${mat52(a.pet)}" alt=""><b>${esc25(a.ten)}</b><small>${a.chu}</small></div><i>${g}</i><div><img src="${mat52(b.pet)}" alt=""><b>${esc25(b.ten)}</b><small>${b.chu}</small></div></div>`;
const nutH=(h,chu,phu,v)=>`<button class="nut34 ${phu?'phu34':''}" data-h="${h}"${v!=null?` data-v="${v}"`:''}>${chu}</button>`;
function kq52(k,t){
  const ta={pet:t.A,ten:t.A.name,chu:'Sức '+t.A.luc}, no={pet:t.B,ten:t.B.name,chu:t.id!=null?'Quán '+esc25(t.ten.replace(/^quán /i,'')):'Sức '+t.B.luc}; let h, p='', n='';
  if(t.b!=null){ if(k.vao){ h='Vượt đủ 7 bậc'; p=`Quán bạn vào bảng top ở <b>hạng ${k.vao}</b>. Giờ thách được các quán ngay trên mình.`; n=nutH('dt_ve','Xem bảng top') } else if(k.thang){ h=`Qua bậc ${t.b+1}`; p=`Bậc ${t.b+2} mạnh hơn: sức ${BOT52[t.b+1][3]}.`; n=nutH('dt_ve','Về bậc thang',1)+nutH('dt_bot','Đấu bậc '+(t.b+2)) } else { h=`Chưa qua bậc ${t.b+1}`; p=t.A.luc<t.B.luc*.95?`${esc25(t.A.name)} có sức ${t.A.luc}, đối thủ ${t.B.luc}. Nuôi thêm hoặc đổi bé khắc chế rồi quay lại.`:'Sức ngang nhau rồi, thử đổi thứ tự chiêu hoặc đổi bé khắc chế.'; n=nutH('dt_ve','Về bậc thang',1)+nutH('dt_bot','Đấu lại') } }
  else if(k.thang){ h=k.doi?'Đòi lại được hạng':'Thắng, hai bên đổi hạng'; p=k.den<k.tu?`Bạn từ hạng ${k.tu} lên <b>hạng ${k.den}</b>, ${esc25(t.ten)} xuống hạng ${k.tu}.`:'Quán đó đã tụt xuống dưới bạn từ trước, hạng giữ nguyên.'; n=nutH('dt_ve','Về bảng top') }
  else { h='Chưa thắng'; p=k.doi?`Bạn vẫn ở hạng ${k.tu}. Lượt đòi lại miễn phí đã dùng, vẫn thách được bằng lượt thường.`:`Thua không mất gì, bạn vẫn ở <b>hạng ${k.tu}</b>. Còn ${so52().luot} lượt hôm nay.`; n=nutH('dt_ve','Về bảng top') }
  hop(`<h3>${h}</h3>${doi52(ta,no,k.thang?'thắng':'thua')}<p>${p}</p><div class="cuoi34">${n}</div>`,'rong34',()=>ve52());
}
const ve52=x=>{ if(x) DT.xem=x; SO.tab='dau'; setMode('hang'); SO.tab='dau'; soVe(); tai52() };
VH.dt_ve=()=>{ hopDong(true); ve52(so52().bac<BOT52.length?'bac':'top') };
VH.dt_bot=()=>hoi52({bac:so52().bac});
VH.dt_vao=()=>{ const o=DT.hoi; if(!o) return; DT.hoi=null; dau52(o) };
VH.dt_doi=v=>{ const i=+v||0, n=so52().nk[i]; if(n) dau52({id:n.id,doi:i}) };
VH.dt_xem=v=>xemLai52(+v||0);
VH.dt_be=v=>{ choose(v); $q('.pick25').classList.add('off'); LUU.ban=true; hoi52(DT.hoi) };
async function xemLai52(i){ const n=so52().nk[i]; if(!n||!n.tr||fighting) return; S_('tap'); const r=await san52(n.tr,n.tr.lenh); if(r&&r.con()){ await sleep(500); if(r.con()) ve52('nk') } }
/* trước trận: hai bé, ai khắc ai, đổi bé ngay tại đây */
function hoi52(o){
  DT.hoi=o; const bot=o.bac!=null, d=so52(), q=bot?{ten:BOT52[o.bac][0],pet:bot52(o.bac)}:aiO52(o.id), sp=q.pet.species, A=chup52(S.pet), kh=DB.counter[A.species]===sp?`<span class="tot52">${ICO.up} Bé của bạn khắc chế đối thủ</span>`:DB.counter[sp]===A.species?`<span class="xau52">${ICO.down} Bé của bạn bị khắc chế</span>`:'Hai loài không khắc nhau.';
  hop(`<h3>${bot?`Bậc ${o.bac+1}: ${esc25(q.ten)}`:`Thách hạng ${hang52(o.id)}: ${esc25(q.ten)}`}</h3>${doi52({pet:A,ten:A.name,chu:'Sức '+A.luc},{pet:q.pet,ten:q.pet.name,chu:'Sức '+q.pet.luc},ICO.swords)}<div class="be52">${Object.keys(MINE).filter(k=>MINE[k]&&k!=='automa').map(k=>`<button data-h="dt_be" data-v="${k}" class="${MINE[k]===S.pet?'on':''}" aria-label="${esc25(MINE[k].name)}"><img src="${anh39(MINE[k],120)}" alt="">${khacVe(k,sp)}</button>`).join('')}</div><p>${kh}${bot?'':` Tốn 1 lượt, còn ${d.luot}.`}</p><div class="cuoi34">${nutH('dong','Để sau',1)}${nutH('dt_vao','Vào trận')}</div>`,'rong34',()=>{ if(mode==='dau') ve52() });
}
/* ---------- có người lấy hạng ---------- */
async function bi52(chac){
  const r=await MAYDT.bi(chac); LUU.ban=true; if(!r) return; if(!r.mat){ bao34(ICO.dau52,`${esc25(r.q.ten)} vừa thách bạn, ${esc25(so52().giu.name)} giữ được hạng ${r.tu}`); return }
  S_('lose'); const d=so52(); hop(`<h3>Có người vừa lấy hạng của bạn</h3>${doi52({pet:r.q.pet,ten:r.q.ten,chu:'Lên hạng '+r.tu},{pet:d.giu,ten:shopState().name,chu:'Xuống hạng '+r.den},'thắng')}<p>Hạng cao nhất từng đạt vẫn giữ: hạng ${d.cao}. Bạn có một lượt đòi lại miễn phí trong 24 giờ, và một giờ không ai thách được.</p><div class="cuoi34">${nutH('dt_xem','Xem lại trận',1,0)}${nutH('dt_doi','Đòi lại hạng',0,0)}</div>`,'rong34',()=>{ if(SO.on&&SO.tab==='dau') tai52() });
}
{ const h0=hangTick; hangTick=()=>{ h0(); if(!DTMO||!S.dt||!toi52()||!ranh34()) return; if(!DT.bi) DT.bi=Date.now(); if(Date.now()-DT.bi>6e5){ DT.bi=Date.now(); bi52() } } }
/* ---------- màn hình ---------- */
if(DTMO) TABSO.hang.unshift(['dau','dau52','Đấu trường']);
async function tai52(){ try{ const r=await MAYDT.bang(); Object.assign(DT,r,{tt:'co'}) }catch(_){ DT.tt='loi' } if(SO.on&&SO.loai==='hang'&&SO.tab==='dau') soVe() }
{ const t0=tai39; tai39=m=>SO.tab==='dau'?tai52():t0(m) }
const lau52=ms=>{ const m=Math.ceil(ms/6e4); return m>=60?Math.floor(m/60)+' giờ'+(m%60?' '+m%60+' phút':''):m+' phút' };
const NK52={vao:n=>['Vào bảng top',`Ở hạng ${n.den}`],thang:n=>[`Thắng ${n.ten}`,n.den<n.tu?`Hạng ${n.tu} lên ${n.den}`:`Vẫn hạng ${n.tu}`],thua:n=>[`Thua ${n.ten}`,`Vẫn hạng ${n.tu}`],mat:n=>[`${n.ten} lấy hạng`,`Hạng ${n.tu} xuống ${n.den}`],giu:n=>[`Giữ được hạng trước ${n.ten}`,`Vẫn hạng ${n.tu}`],bo:n=>[`Bỏ dở trận với ${n.ten}`,'Tính là thua']};
function veDau(){
  const e=$q('.so25'), d=so52(), du=d.bac>=BOT52.length; if(!DT.xem) DT.xem=du?'top':'bac'; const x=DT.xem, cu=e.querySelector('.ds39'), y=cu&&DT.ve===x?cu.scrollTop:null; DT.ve=x;
  const trai=`<div class="trai39 nam52"><button data-so="ve" class="ve39" aria-label="Về nhà">${ICO.lui}</button>${TABSO.hang.map(t=>`<button data-so="tab" data-v="${t[0]}" class="${SO.tab===t[0]?'on':''}"><i>${ICO[t[1]]}</i><b>${t[2]}</b></button>`).join('')}</div>`;
  const chon=`<div class="ky39">${[['bac','Bậc bot'],['top','Bảng top'],['nk','Nhật ký']].map(t=>`<button data-so="dt_x" data-v="${t[0]}" class="${x===t[0]?'on':''}">${t[1]}</button>`).join('')}</div>`, dau=t=>`<div class="ten39"><i></i><h2>${t}</h2><i></i></div>`, thu=(v,c)=>`<button class="thu52" data-so="dt_thu" data-v="${v}">Thử: ${c}</button>`;
  if(x==='bac'){
    e.innerHTML=`<div class="bx39 rong52">${trai}<div class="phai39 pb52">${dau(du?'Đã vượt đủ 7 bậc':'Vượt 7 bậc để vào bảng top')}<div class="hang52">${chon}${du?'':thu('qua','qua nhanh')}</div><div class="bac52">${BOT52.map((b,i)=>{ const o=bot52(i), xong=i<d.bac, nay=i===d.bac; return `<div class="${xong?'xong52':nay?'nay52':'khoa52'}"><img src="${mat52(o)}" alt=""><b>${xong||nay?esc25(b[0]):'? ? ?'}</b><small>${xong?'Đã thắng':'Sức '+b[3]}</small><div class="tru52" style="--c:${i}"><u>${i+1}</u>${nay?`<button class="nutT52" data-so="dt_bot">Đấu</button>`:''}</div></div>` }).join('')}</div></div></div>`; return;
  }
  const L=DT.tt==='co'?DT.ds:[], me=du?toi52():0, ta=me?aiO52('toi').pet:chup52(S.pet), con=d.luot;
  const H=q=>{ const xa=me&&q.hang<me-DTL.tren, duoi=!me||q.hang>me; return `<button data-so="dt_q" data-v="${q.id}" class="h39 ${q.toi?'toi39':''}"><i class="b39 n${q.hang<4?q.hang:0}">${q.hang}</i><span class="kh39"><img src="${mat52(q.pet,120)}" alt=""></span><span class="t39"><b>${esc25(q.ten)}</b><small>${esc25(q.pet.name)}, sức ${q.pet.luc}</small></span>${q.toi?'<em class="nho52">Quán của bạn</em>':xa||duoi?'':q.nghi?`<em class="nutT52 mo52">Nghỉ ${lau52(q.nghi)}</em>`:`<em class="nutT52 ${con?'':'mo52'}">Thách đấu</em>`}</button>` };
  const N=(n,i)=>{ const [a,b]=NK52[n.k](n), doi=n.k==='mat'&&!n.het&&Date.now()-n.t<DTL.doi&&hang52(n.id)<me; return `<div class="h39 nk52 ${n.k==='mat'?'mat52':''}"><span class="t39"><b>${esc25(a)}</b><small>${b} · ${gio39(n.t)}</small></span>${n.tr?`<button class="nutT52 xam52" data-so="dt_xem" data-v="${i}">Xem lại</button>`:''}${doi?`<button class="nutT52" data-so="dt_doi" data-v="${i}">Đòi lại</button>`:''}</div>` };
  const o=i=>{ const q=L[i]; return `<div class="o39 v${i+1}">${q?`<button data-so="dt_q" data-v="${q.id}" aria-label="Hạng ${i+1}, ${esc25(q.ten)}"><span class="bien39" style="--m:${BUC39[i][2]}">${VM39(BUC39[i][2],BUC39[i][3])}<b>${esc25(q.ten)}</b><small>${esc25(q.pet.name)}</small></span><img src="${mat52(q.pet)}" alt=""></button>`:''}${buc39(i)}</div>` };
  e.innerHTML=`<div class="bx39">${trai}<div class="giua39"><div class="ta39"><span class="kh39"><img src="${mat52(ta,120)}" alt=""></span><span class="t39"><b>${esc25(shopState().name)}</b><small>${me?`${esc25(ta.name)} giữ hạng, sức ${ta.luc}`:`Đã qua ${d.bac}/7 bậc`}</small></span><span class="hg39"><b>${me?'Hạng '+me:'Chưa vào bảng'}</b><small>${me?`Cao nhất hạng ${d.cao}`:''}</small></span></div>
   <div class="ds39">${x==='nk'?d.nk.map(N).join('')||'<p>Chưa có trận nào trên bảng top.</p>':L.map(H).join('')}</div>
   <div class="ch39"><small>${!me?'Vượt đủ 7 bậc bot để vào bảng.':x==='nk'?'Bị lấy hạng thì có một lượt đòi lại miễn phí.':`Còn <b>${con}/${DTL.luot}</b> lượt hôm nay. Thua không mất gì.`}</small>${!me?'<button class="nn39 to" data-so="dt_x" data-v="bac">Tới bậc bot</button>':x==='nk'?thu('mat','bị lấy hạng'):con<DTL.luot?thu('luot','đầy lượt'):thu('mat','bị lấy hạng')}</div></div>
   <div class="phai39">${dau('Đấu trường')}${chon}<div class="san39">${o(1)}${o(0)}${o(2)}</div></div></div>`;
  const s=e.querySelector('.ds39'), t=s.querySelector('.toi39'); s.scrollTop=y!=null?y:t?Math.max(0,t.offsetTop-s.offsetTop-s.clientHeight+t.offsetHeight+4):0;
}
{ const v0=veHang; veHang=()=>SO.tab==='dau'?veDau():v0() }
{ const b0=hangBam; hangBam=b=>{ const {so:k,v}=b.dataset; if(!/^dt_/.test(k)) return b0(b); const d=so52();
  if(k==='dt_x'){ DT.xem=v; S_('nav'); soVe() }
  else if(k==='dt_bot'){ S_('tap'); hoi52({bac:d.bac}) }
  else if(k==='dt_q'){ if(v==='toi'){ S_('nav'); return true } const id=+v, me=toi52(), h=hang52(id); S_('tap'); if(!me) bao34(ICO.o_khoa,LOI52.bac,1); else if(h>me) bao34(null,'Quán này đang ở dưới bạn',1); else if(h<me-DTL.tren) bao34(ICO.o_khoa,LOI52.xa,1); else if((d.nghi[id]||0)>Date.now()) bao34(ICO.o_khoa,LOI52.nghi,1); else if(!d.luot) bao34(ICO.o_khoa,LOI52.luot,1); else hoi52({id}) }
  else if(k==='dt_xem') xemLai52(+v);
  else if(k==='dt_doi'){ S_('tap'); dau52({id:d.nk[+v].id,doi:+v}) }
  else if(k==='dt_thu'){ S_('tap'); LUU.ban=true; if(v==='luot'){ d.luot=DTL.luot; tai52() } else if(v==='mat') bi52(true).then(tai52); else if(v==='qua'){ d.bac=BOT52.length; if(!toi52()){ d.top.push('toi'); d.giu=chup52(S.pet); d.cao=toi52(); ghi52({k:'vao',den:d.cao}) } DT.xem='top'; tai52() } }
  return true } }
