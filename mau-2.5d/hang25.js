/* ==========================================================
   BẢNG XẾP HẠNG: bốn bảng (lực chiến tổ đội, thành tựu, leo tháp, lai tạo), mỗi bảng xem theo tháng này, tháng trước hoặc tổng.
   Bảng tháng tính phần tăng thêm trong tháng, máy chủ tính và ghi giờ đạt điểm. Chạm vào một quán để xem pet của họ.
   Bảng lai tạo thì khác: chấm bé lai điểm cao nhất, bảng tháng chỉ tính bé sinh trong tháng (cách chấm ở gen25.js).
   Chỉ gửi đi khi người chơi tự bấm Tham gia: tên quán, pet chính, pet hỗ trợ và điểm. Không gửi tên thật hay tài khoản.
   Nơi cất dữ liệu nằm sau MAY39 (tai, gui, bo), nên khi phát hành chỉ thay phần đó.
   ========================================================== */
ICO.hang39=v24(`<path d="M2 14h6.500v8H2zM15.500 16H22v6h-6.500z" fill="#c9d6de" ${OSO}/><path d="M8.500 10h7v12h-7z" fill="#ffd24a" ${OSO}/><path d="M12 1.500l1.300 2.600 2.800.4-2 2 .5 2.800-2.600-1.300-2.600 1.300.5-2.800-2-2 2.800-.4z" fill="#ff8a3c" ${OSO} stroke-width="1.500"/>`);
const HX={ds:[],b:{},ky:'nay',het:0,lech:0,id:null,tt:'cho',xem:null,luc:0,gui:0,ma:''};
const han39=(p,ms)=>Promise.race([p,new Promise((_,k)=>setTimeout(()=>k(new Error('lau')),ms))]);
const MAY39={
  /* bản phát hành: máy chủ Cloudflare. Bản mẫu trên claude.ai: kho dữ liệu của trang */
  goi:(p,b)=>fetch(MAYCHU+p,b?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}:{cache:'no-store'}).then(async r=>{ const o=await r.json().catch(()=>({})); if(!r.ok) throw new Error(o.loi||'mang'); return o }),
  khoa(){ if(!/^[0-9a-f]{48}$/.test(S.khoaQuan||'')){ const b=crypto.getRandomValues(new Uint8Array(24)); S.khoaQuan=[...b].map(x=>x.toString(16).padStart(2,'0')).join(''); LUU.ban=true; luuGhi() } return {id:maQuan(),khoa:S.khoaQuan} },
  noi(){ if(!MAY39.p) MAY39.p=(async()=>{ const c=window.claude; if(!c||!c.use) return null; const db=await c.use('db'); if(!db) return null; const u=await c.use('user').catch(()=>null); return {db,id:u?await u.id().catch(()=>null):null} })().catch(()=>null); return MAY39.p },
  async tai(k,ky){ if(MAYCHU){ HX.id=maQuan(); const r=await MAY39.goi(`/bang?loai=${k}&ky=${ky}&id=${HX.id}`); HX.het=+r.het||0; HX.lech=(+r.gio||Date.now())-Date.now(); HX.b[k+ky]={at:Date.now(),thang:String(r.thang||''),toi:r.toi||null}; return (r.ds||[]).map(d=>sach39(d.id,d)).filter(Boolean) } const m=await MAY39.noi(); if(!m) return null; HX.id=m.id; const s=await m.db.collection('bxh').limit(300).get(); return s.docs.map(d=>sach39(d.id,d.data())).filter(Boolean) },
  async gui(o){ if(MAYCHU) return MAY39.goi('/gui',{...o,...MAY39.khoa()}); const m=await MAY39.noi(); if(!m||!m.id) throw new Error('khong'); await m.db.doc('bxh/'+m.id).set(o) },
  async bo(){ if(MAYCHU) return MAY39.goi('/bo',MAY39.khoa()); const m=await MAY39.noi(); if(m&&m.id) await m.db.doc('bxh/'+m.id).delete() }
};
/* gói pet gọn; khi đọc về thì dựng lại từng trường, vì dữ liệu do máy người khác gửi */
const DN39=['hue','sat','light','pattern','size','ear','tail'];
const goi39=p=>({id:String(p.id),species:p.species,stage:p.stage,form:p.form||null,rarity:p.rarity,name:String(p.name).slice(0,14),level:p.level||1,gen:p.gen||0,pers:p.pers,dna:Object.fromEntries(DN39.map(k=>[k,+p.dna[k]||0])),traits:(p.traits||[]).filter(t=>typeof t==='string').slice(0,8),luc:petPower(p),cs:Object.fromEntries(STATK.map(k=>[k,Math.round(effStats(p)[k])]))});
const so39=(x,a,b)=>{ x=Math.round(+x); return isFinite(x)?Math.max(a,Math.min(b,x)):a };
function pet39(p){
  if(!p||typeof p!=='object'||typeof p.species!=='string'||!Object.hasOwn(DEMO,p.species)) return null; const st=['baby','teen','adult','evo'].includes(p.stage)?p.stage:'baby', fo=typeof p.form==='string'&&Object.hasOwn(DB.evo[p.species]||{},p.form)?p.form:null, d=p.dna||{}, c=p.cs||{};
  const q={id:'x'+so39(d.hue,-999,999)+so39(d.sat,0,999)+so39(d.light,0,999)+p.species,species:p.species,stage:st==='evo'&&!fo?'adult':st,form:st==='evo'?fo:null,rarity:typeof p.rarity==='string'&&Object.hasOwn(RAR,p.rarity)?p.rarity:'common',name:String(p.name||'Bé').slice(0,14),level:so39(p.level,1,99),gen:so39(p.gen,0,99),pers:DB.opinion.boss[p.pers]?p.pers:'calm',dna:{},traits:(Array.isArray(p.traits)?p.traits:[]).filter(t=>typeof t==='string'&&/^\w{1,20}$/.test(t)).slice(0,8),luc:so39(p.luc,0,99999),cs:{},care:{},hist:{},equipped:[],...(p.tn!=null?{tn:so39(p.tn,0,100),diem:so39(p.diem,0,1000)}:{})};
  for(const k of DN39){ const v=d[k]; if(typeof v!=='number'||!isFinite(v)) return null; q.dna[k]=Math.max(-360,Math.min(360,v)) } q.dna.genes={}; STATK.forEach(k=>q.cs[k]=so39(c[k],0,9999)); return q;
}
function sach39(id,o){ if(!o||typeof o!=='object') return null; const L=(Array.isArray(o.pets)?o.pets:[]).slice(0,3).map(pet39).filter(Boolean); if(!L.length||!(+o.luc<=5000)) return null; return {id,ten:String(o.ten||'Quán Nhỏ').slice(0,20),luc:so39(o.luc,0,99999),tt:so39(o.tt,0,99),tang:so39(o.tang,0,110),thu:!!o.thu,diem:so39(o.diem,0,99999),dat:+o.luc_dat>0?+o.luc_dat:0,pets:L,lai:(Array.isArray(o.lai)?o.lai:[]).slice(0,2).map(p=>{ const q=pet39(p); if(q) q.sinh=+p.sinh||0; return q&&q.tn!=null?q:null }).filter(Boolean)} }
const TT39=DB.achievements.reduce((a,x)=>a+x.tiers.length,0);
/* bé lai điểm cao nhất, và bé điểm cao nhất trong số sinh tháng này */
const lai39=()=>{ const L=conLai(), t=thangVN(Date.now()+HX.lech); return [...new Set([nhat50(L),nhat50(L.filter(p=>thangVN(p.born)===t))])].filter(Boolean).map(p=>({...goi39(p),tn:tn50(p),diem:diem50(p).tong,sinh:p.born||0})) };
const minh39=()=>{ const T=teamPets().filter(Boolean); return {ten:shopState().name.slice(0,20),luc:petPower(S.pet)+T.reduce((s,p)=>s+Math.round(petPower(p)*DB.team.statShare),0),tt:(S.achGot||[]).length,tang:thapTot(),thu:!!(S.thu||S.tua),pets:[S.pet,...T].slice(0,3).map(goi39),lai:lai39()} };
/* ---------- tải bảng, gửi điểm của mình ---------- */
const COTK={luc:'luc',tich:'tt',leo:'tang',lai:'lai'}, khoa39=()=>COTK[SO.tab]+HX.ky;
async function tai39(moi){
  if(HX.ban) return; const k=COTK[SO.tab]||'luc', ky=HX.ky, o=k+ky; if(MAYCHU&&!moi&&HX.b[o]&&Date.now()-HX.b[o].at<60000){ HX.tt='co'; ve39(); return }
  HX.ban=true; HX.tt='cho'; ve39(); try{
    if(S.hang39&&MAYCHU) await gui39().catch(()=>{});
    const L=await han39(MAY39.tai(k,ky),12000); if(!L) HX.tt='khong'; else { HX.tt='co'; HX.luc=Date.now(); if(MAYCHU) HX.b[o].ds=L; else { HX.ds=L; if(S.hang39&&HX.id) await gui39() } }
  }catch(_){ HX.tt=HX.b[o]&&HX.b[o].ds?'co':'loi' } HX.ban=false; if(khoa39()!==o&&SO.on&&SO.loai==='hang') return tai39(); ve39();
}
async function gui39(){ const o=minh39(), m=JSON.stringify(o); if(HX.ma!==m){ await han39(MAY39.gui(MAYCHU?o:{...o,luc_dat:Date.now()}),12000); HX.ma=m; HX.gui=Date.now(); HX.b={} } if(!MAYCHU){ const cu=HX.ds.find(x=>x.id===HX.id); HX.ds=HX.ds.filter(x=>x.id!==HX.id); HX.ds.push(sach39(HX.id,{...JSON.parse(m),luc_dat:cu&&cu.dat||Date.now()})) } }
const ve39=()=>{ if(SO.on&&SO.loai==='hang') soVe() };
function hangTick(){ if(MAYCHU) return tuGui(); if(S.hang39&&HX.id&&!HX.ban&&!fighting&&Date.now()-HX.gui>300000&&HX.tt==='co'){ HX.gui=Date.now(); gui39().catch(()=>{}) } }
/* bản phát hành: hỏi một lần, đồng ý rồi thì điểm tự lên, 10 phút một lần và chỉ khi có thay đổi. Mất mạng thì để lần sau */
function tuGui(){
  if(fighting||S.dau||HX.ban) return; if(S.hang39==null&&!S.hoi39&&!khoaM('hang')&&ranh34()&&navigator.onLine!==false){ S.hoi39=1; LUU.ban=true; moi39(); return }
  if(S.hang39&&Date.now()-HX.gui>600000&&navigator.onLine!==false){ HX.gui=Date.now(); HX.id=maQuan(); const o=minh39(), m=JSON.stringify(o); if(HX.ma!==m) han39(MAY39.gui(o),12000).then(()=>HX.ma=m).catch(()=>{}) }
}
function moi39(){ hop(`<h3>Bảng xếp hạng đã mở</h3><div class="to34">${ICO.hang39}</div><p>Quán <b>${esc25(shopState().name)}</b> có ${(S.achGot||[]).length} thành tựu, ${esc25(S.pet.name)} đạt sức ${minh39().luc}.</p><p><small>Lên bảng thì mọi người thấy tên quán, tên pet và điểm. Đừng dùng tên thật. Điểm tự cập nhật, rời bảng lúc nào cũng được.</small></p><div class="cuoi34"><button class="nut34 phu34" data-h="tenquan">Đổi tên quán</button><button class="nut34 phu34" data-h="dong">Để sau</button><button class="nut34" data-h="lenbang">Lên bảng</button></div>`,'rong34',()=>{}) }
VH.lenbang=()=>{ hopDong(true); S.hang39=1; HX.gui=0; HX.ma=''; LUU.ban=true; S_('levelup'); setMode('hang') };
/* ---------- màn bảng xếp hạng: thẻ chọn bảng, danh sách, bục vinh danh ---------- */
const anh39=(p,c=300)=>{ const k='h39'+c+p.id+p.stage+p.form+p.traits.join('')+Object.values(p.dna).slice(0,7).join('_'); return anhSo[k]||(anhSo[k]=svgImg(petSVG(p,'happy','hx',{}),c,c)) };
TABSO.hang=[['luc','swords','Lực chiến'],['tich','cup','Thành tựu'],['leo','tower','Leo tháp'],['lai','heart','Lai tạo']];
const COT39={luc:'Sức',tich:'Thành tựu',leo:'Tầng',lai:'Điểm'}, tenPet39=()=>SO.tab==='luc'||SO.tab==='lai',
  /* pet đứng tên ở từng bảng: bảng lai tạo từ máy chủ đã kèm sẵn bé lai, còn quán mình và bản mẫu thì tự chọn trong lai */
  beLai=x=>x.lai.length?(HX.ky==='nay'?x.lai.filter(p=>thangVN(p.sinh)===thangVN(Date.now()+HX.lech)):x.lai).slice().sort((a,b)=>b.diem-a.diem)[0]||null:x.pets[0].diem!=null?x.pets[0]:null, be39=x=>SO.tab==='lai'&&beLai(x)||x.pets[0],
  giaT=x=>SO.tab==='luc'?x.luc:SO.tab==='tich'?x.tt:SO.tab==='lai'?(beLai(x)||{diem:0}).diem:x.tang, diem39=x=>MAYCHU&&x.id!=='toi'?x.diem:giaT(x), cong39=n=>(HX.ky==='tong'||SO.tab==='lai'?'':'+')+n;
const gio39=(t,nam)=>{ const d=new Date(t), h=n=>String(n).padStart(2,'0'); return t?`${h(d.getHours())}:${h(d.getMinutes())} ${d.getDate()}/${d.getMonth()+1}${nam?'/'+d.getFullYear():''}`:'' };
const con39=()=>{ const n=new Date(Date.now()+HX.lech+252e5), het=HX.het||Date.UTC(n.getUTCFullYear(),n.getUTCMonth()+1,1)-252e5, m=Math.max(0,Math.floor((het-Date.now()-HX.lech)/6e4)), g=Math.floor(m/60), d=Math.floor(g/24); return d?`${d} ngày ${g%24} giờ`:g?`${g} giờ ${m%60} phút`:`${m} phút` };
const thang39=()=>new Date(Date.now()+HX.lech+252e5).getUTCMonth()+1;
/* trùng tên quán thì thêm 4 ký tự mã quán để phân biệt */
const tenQ39=x=>esc25(x.ten)+(HX.dem&&HX.dem[x.ten.toLowerCase()]>1&&x.id!=='toi'?` <u>#${esc25(x.id.slice(0,4).toUpperCase())}</u>`:''), quanT=x=>(/^quán /i.test(x.ten)?'':'quán ')+tenQ39(x);
/* máy chủ đã xếp sẵn; bản mẫu tự xếp */
function xep39(){ const D=MAYCHU?(HX.b[khoa39()]||{}).ds||[]:HX.ky==='truoc'?[]:HX.ds, d={}; D.forEach(x=>{ const n=x.ten.toLowerCase(); d[n]=(d[n]||0)+1 }); HX.dem=d; const L=D.map(x=>x.id===HX.id?{...x,toi:1}:x); return MAYCHU?L:L.filter(x=>giaT(x)>0).sort((a,b)=>giaT(b)-giaT(a)||a.dat-b.dat||(a.id<b.id?-1:1)) }
const VM39=(m,s)=>`<svg class="vm39" viewBox="0 0 40 24"><path d="M4 21L2 6l9 6 9-11 9 11 9-6-2 15z" fill="${m}" stroke="#3a1a0e" stroke-width="2.500" stroke-linejoin="round"/><path d="M8 17.500h24" stroke="${s}" stroke-width="2.500" stroke-linecap="round"/><circle cx="20" cy="11.500" r="2.300" fill="${s}"/></svg>`;
/* bục: trụ gỗ rang cà phê, treo cờ số; hạt cà phê ở chân */
const BUC39=[['#e8483f','#ffc93c','#ffd24a','#fff0a8'],['#3f8fce','#d8e6ee','#dfe8ee','#ffffff'],['#d9762f','#f3c08a','#eaa468','#ffe0bd']];
const buc39=i=>{ const [m,v]=BUC39[i], h=[150,112,86][i]; return `<svg class="tru39" viewBox="0 0 120 ${h}" preserveAspectRatio="none"><path d="M14 16h92v${h-30}H14z" fill="#c98a55"/><path d="M14 16h20v${h-30}H14z" fill="#e2ab76"/><path d="M88 16h18v${h-30}H88z" fill="#99602f"/><path d="M47 16v${h-30}M74 16v${h-30}" stroke="#a96c3c" stroke-width="2"/><rect x="4" y="3" width="112" height="15" rx="6" fill="#f0c48e" stroke="#3a1a0e" stroke-width="3"/><rect x="4" y="${h-17}" width="112" height="15" rx="5" fill="#b87743" stroke="#3a1a0e" stroke-width="3"/><path d="M14 18v${h-35}M106 18v${h-35}" stroke="#3a1a0e" stroke-width="3"/><path d="M36 18h48v${h-52}l-24 14-24-14z" fill="${m}" stroke="#3a1a0e" stroke-width="3" stroke-linejoin="round"/><path d="M42 18v${h-56}l18 10.500 18-10.500V18" fill="none" stroke="${v}" stroke-width="3"/><text x="60" y="${h*.5+2}" text-anchor="middle" font-size="${h>100?34:28}" font-weight="900" fill="#fff8dc" stroke="#3a1a0e" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${i+1}</text></svg>` };
function vinh39(L){
  const o=i=>{ const x=L[i], p=x&&be39(x); return `<div class="o39 v${i+1}">${x?`<button data-so="hang" data-v="${esc25(x.id)}" aria-label="Hạng ${i+1}, ${esc25(tenPet39()?p.name:x.ten)}"><span class="bien39" style="--m:${BUC39[i][2]}">${VM39(BUC39[i][2],BUC39[i][3])}<b>${tenPet39()?esc25(p.name):tenQ39(x)}</b>${tenPet39()?`<small>${tenQ39(x)}</small>`:''}</span><img src="${anh39(p)}" alt=""></button>`:`<span class="trong39">Còn trống</span>`}${buc39(i)}</div>` };
  const n=thang39(); return `<div class="ten39"><i></i><h2>Bảng vàng</h2><i></i></div><div class="ky39">${[['nay','Tháng '+n],['truoc','Tháng '+(n===1?12:n-1)],['tong','Tổng']].map(t=>`<button data-so="ky39" data-v="${t[0]}" class="${HX.ky===t[0]?'on':''}">${t[1]}</button>`).join('')}</div><div class="san39">${o(1)}${o(0)}${o(2)}</div>`;
}
function veHang(){
  const e=$q('.so25'), k=SO.tab, cu=e.querySelector('.ds39'), y=cu&&HX.kyVe===k+HX.ky?cu.scrollTop:0, L=xep39(), vao=!!(S.hang39&&HX.id), i0=L.findIndex(x=>x.toi), ta=i0>=0?L[i0]:{...sach39('toi',minh39()),toi:1}, p0=be39(ta), chua=k==='lai'&&!beLai(ta);
  const vt=k+HX.ky; if(HX.kyVe!==vt){ HX.kyVe=vt; HX.n=30 } const may=(HX.b[khoa39()]||{}).toi, qua=HX.ky==='truoc', dTa=i0>=0?diem39(L[i0]):may?may.diem:giaT(ta), hang=qua?(i0>=0?'Hạng '+(i0+1):'Ngoài top 10'):!vao?'Chưa lên bảng':i0>=0?'Hạng '+(i0+1):may&&may.hang?'Hạng '+may.hang:HX.tt==='co'?'Chưa có hạng':'...', cot=COT39[k];
  const H=(x,i)=>`<button data-so="hang" data-v="${esc25(x.id)}" class="h39 ${x.toi?'toi39':''}"><i class="b39 n${i<3?i+1:0}">${i+1}</i><span class="kh39"><img src="${anh39(be39(x),120)}" alt=""></span><span class="t39"><b>${k==='lai'?esc25(be39(x).name)+huyF(be39(x)):k==='luc'?esc25(x.pets[0].name):tenQ39(x)}</b><small>${tenPet39()?quanT(x):esc25(x.pets[0].name)+', cấp '+x.pets[0].level}${x.thu?' · bản thử':''}</small></span><em>${cong39(diem39(x))}<small>${gio39(x.dat)}</small></em></button>`;
  const loi={cho:'Đang mở bảng...',khong:MAYCHU?'Chưa nối được bảng chung.':'Chưa nối được bảng chung. Đăng nhập rồi mở lại game để xem các quán khác.',loi:'Mạng đang chậm, chưa tải được bảng.',co:qua?'Chưa có bảng của tháng trước.':k==='lai'?'Chưa có bé lai nào. Ghép đôi hai bé đã lớn để vào bảng đầu tiên nhé.':HX.ky==='nay'?'Tháng này chưa quán nào có điểm. Chơi để vào bảng đầu tiên nhé.':'Chưa có quán nào. Vào bảng đầu tiên nhé.'}[HX.tt];
  const nut=HX.tt==='co'&&HX.id?(vao?`<button class="nn39" data-so="hangbo">Rời bảng</button>`:`<button class="nn39 to" data-so="hangvao">Lên bảng</button>`):HX.tt==='loi'?`<button class="nn39 to" data-so="hangtai">Thử lại</button>`:'';
  e.innerHTML=`<div class="bx39"><div class="trai39"><button data-so="ve" class="ve39" aria-label="Về nhà">${ICO.lui}</button>${TABSO.hang.map(t=>`<button data-so="tab" data-v="${t[0]}" class="${k===t[0]?'on':''}"><i>${ICO[t[1]]}</i><b>${t[2]}</b></button>`).join('')}</div>
   <div class="giua39"><button class="ta39" data-so="hang" data-v="${esc25(ta.id)}"><span class="kh39"><img src="${anh39(p0,120)}" alt=""></span><span class="t39"><b>${esc25(ta.ten)}</b><small>${chua?(HX.ky==='nay'?'Tháng này chưa có bé lai':'Chưa có bé lai'):esc25(p0.name)+(k==='lai'?', '+p0.traits.length+' đặc điểm':', cấp '+p0.level)}</small></span><span class="hg39"><b>${hang}</b><small>${qua&&i0<0?'':vao&&(i0>=0||may)?`${cot} ${cong39(dTa)}`:`${cot} ${giaT(ta)}`}</small></span></button>
   <div class="dau39"><i>Hạng</i><i>${tenPet39()?'Pet':'Quán'}</i><i>${HX.ky==='tong'||k==='lai'?cot:cot+' tăng thêm'}</i></div><div class="ds39">${L.length?L.slice(0,Math.min(100,HX.n)).map(H).join(''):`<p>${loi}</p>`}</div>
   <div class="ch39"><small>${!vao&&nut?'Mọi người sẽ thấy tên quán, tên pet và điểm.':qua?'Top 10 đã chốt.':HX.ky==='nay'?`${k==='lai'?'<span class="rong50">Bé sinh trong tháng. </span>':''}Chốt sau <b>${con39()}</b>`:'Tính từ ngày mở bảng.'}</small>${nut}</div></div>
   <div class="phai39">${vinh39(L)}</div></div>`;
  const d=e.querySelector('.ds39'); d.scrollTop=y; d.onscroll=()=>{ if(HX.n<Math.min(100,L.length)&&d.scrollTop+d.clientHeight>d.scrollHeight-160){ const n=HX.n; HX.n+=30; d.insertAdjacentHTML('beforeend',L.slice(n,Math.min(100,HX.n)).map((x,i)=>H(x,n+i)).join('')) } };
}
/* chạm một quán: pet, đội và điểm của quán đó */
function xem39(id){ const s=xep39().find(x=>x.id===id)||{...sach39('toi',minh39()),toi:1}, lai=SO.tab==='lai'&&!!beLai(s), p=be39(s), phu=lai?[]:s.pets.slice(1);
  hop(`<div class="xq39"><div class="hq39"><img src="${anh39(p)}" alt="">${phu.map((q,i)=>`<img class="p${i}" src="${anh39(q)}" alt="${esc25(q.name)}">`).join('')}</div><div><h3>${tenQ39(s)}</h3><p><b>${esc25(p.name)}</b>${huyF(p)} ${esc25(formName(p))}, ${lai?DB.rarityById[p.rarity].name.toLowerCase():'cấp '+p.level}</p>${lai?`<p class="dd50">${dac48(p).map(t=>`<i class="${t.kind}">${t.name}</i>`).join('')}</p>${bangDiem50(p,p.diem)}`:`<div class="cs39">${STATK.map(c=>`<span><i>${viet(STN[c])}</i><b>${p.cs[c]}</b></span>`).join('')}</div>`}<div class="so39"><span>${ICO.swords}<b>${s.luc}</b></span><span>${ICO.cup}<b>${s.tt}/${TT39}</b></span><span>${ICO.tower}<b>${s.tang}</b></span></div>${s.dat?`<p class="dat39">Lên bảng lúc ${gio39(s.dat,1)}</p>`:''}</div></div>`,'rong34') }
function hangBam(b){
  const {so:k,v}=b.dataset; if(k==='hang'){ S_('tap'); xem39(v); return true }
  else if(k==='ky39'){ if(HX.ky===v) return true; HX.ky=v; S_('nav'); if(MAYCHU) tai39(); else soVe(); return true }
  else if(k==='hangtai'){ S_('tap'); tai39(1) }
  else if(k==='hangvao'){ if(HX.ban) return true; S_('tap'); HX.ban=true; (async()=>{ try{ HX.ma=''; await gui39(); S.hang39=1; LUU.ban=true; HX.b={}; S_('levelup') }catch(e){ bao34(ICO.o_khoa,e&&e.message==='lau'||MAYCHU?'Chưa gửi được, thử lại sau':'Tài khoản này chỉ xem được bảng',1) } HX.ban=false; if(MAYCHU) tai39(1); else ve39() })(); return true }
  else if(k==='hangbo'){ if(HX.ban) return true; S_('nav'); HX.ban=true; (async()=>{ try{ await han39(MAY39.bo(),12000); S.hang39=0; HX.ma=''; HX.ds=HX.ds.filter(x=>x.id!==HX.id); HX.b={}; LUU.ban=true }catch(_){ bao34(null,'Chưa rời được, thử lại sau',1) } HX.ban=false; if(MAYCHU) tai39(1); else ve39() })(); return true }
  else return false; soVe(); return true;
}
