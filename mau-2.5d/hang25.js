/* ==========================================================
   BẢNG XẾP HẠNG: hai bảng (lực chiến tổ đội, thành tựu), chạm vào một quán để xem pet của họ.
   Chỉ gửi đi khi người chơi tự bấm Tham gia: tên quán, pet chính, pet hỗ trợ và điểm. Không gửi tên thật hay tài khoản.
   Nơi cất dữ liệu nằm sau MAY39 (tai, gui, bo), nên khi phát hành chỉ thay phần đó.
   ========================================================== */
ICO.hang39=v24(`<path d="M2 14h6.500v8H2zM15.500 16H22v6h-6.500z" fill="#c9d6de" ${OSO}/><path d="M8.500 10h7v12h-7z" fill="#ffd24a" ${OSO}/><path d="M12 1.500l1.300 2.600 2.800.4-2 2 .5 2.800-2.600-1.300-2.600 1.300.5-2.800-2-2 2.800-.4z" fill="#ff8a3c" ${OSO} stroke-width="1.500"/>`);
const HX={ds:[],id:null,tt:'cho',xem:null,luc:0,gui:0,ma:''};
const han39=(p,ms)=>Promise.race([p,new Promise((_,k)=>setTimeout(()=>k(new Error('lau')),ms))]);
const MAY39={
  /* bản phát hành: máy chủ Cloudflare. Bản mẫu trên claude.ai: kho dữ liệu của trang */
  goi:(p,b)=>fetch(MAYCHU+p,b?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}:{cache:'no-store'}).then(async r=>{ const o=await r.json().catch(()=>({})); if(!r.ok) throw new Error(o.loi||'mang'); return o }),
  khoa(){ if(!/^[0-9a-f]{48}$/.test(S.khoaQuan||'')){ const b=crypto.getRandomValues(new Uint8Array(24)); S.khoaQuan=[...b].map(x=>x.toString(16).padStart(2,'0')).join(''); LUU.ban=true; luuGhi() } return {id:maQuan(),khoa:S.khoaQuan} },
  noi(){ if(!MAY39.p) MAY39.p=(async()=>{ const c=window.claude; if(!c||!c.use) return null; const db=await c.use('db'); if(!db) return null; const u=await c.use('user').catch(()=>null); return {db,id:u?await u.id().catch(()=>null):null} })().catch(()=>null); return MAY39.p },
  async tai(){ if(MAYCHU){ HX.id=maQuan(); const r=await MAY39.goi('/bang?id='+HX.id); HX.hang=r.toi; return (r.ds||[]).map(d=>sach39(d.id,d)).filter(Boolean) } const m=await MAY39.noi(); if(!m) return null; HX.id=m.id; const s=await m.db.collection('bxh').limit(300).get(); return s.docs.map(d=>sach39(d.id,d.data())).filter(Boolean) },
  async gui(o){ if(MAYCHU) return MAY39.goi('/gui',{...o,...MAY39.khoa()}); const m=await MAY39.noi(); if(!m||!m.id) throw new Error('khong'); await m.db.doc('bxh/'+m.id).set(o) },
  async bo(){ if(MAYCHU) return MAY39.goi('/bo',MAY39.khoa()); const m=await MAY39.noi(); if(m&&m.id) await m.db.doc('bxh/'+m.id).delete() }
};
/* gói pet gọn; khi đọc về thì dựng lại từng trường, vì dữ liệu do máy người khác gửi */
const DN39=['hue','sat','light','pattern','size','ear','tail'];
const goi39=p=>({id:String(p.id),species:p.species,stage:p.stage,form:p.form||null,rarity:p.rarity,name:String(p.name).slice(0,14),level:p.level||1,gen:p.gen||0,pers:p.pers,dna:Object.fromEntries(DN39.map(k=>[k,+p.dna[k]||0])),traits:(p.traits||[]).filter(t=>typeof t==='string').slice(0,8),luc:petPower(p),cs:Object.fromEntries(STATK.map(k=>[k,Math.round(effStats(p)[k])]))});
const so39=(x,a,b)=>{ x=Math.round(+x); return isFinite(x)?Math.max(a,Math.min(b,x)):a };
function pet39(p){
  if(!p||typeof p!=='object'||typeof p.species!=='string'||!Object.hasOwn(DEMO,p.species)) return null; const st=['baby','teen','adult','evo'].includes(p.stage)?p.stage:'baby', fo=typeof p.form==='string'&&Object.hasOwn(DB.evo[p.species]||{},p.form)?p.form:null, d=p.dna||{}, c=p.cs||{};
  const q={id:'x'+so39(d.hue,-999,999)+so39(d.sat,0,999)+so39(d.light,0,999)+p.species,species:p.species,stage:st==='evo'&&!fo?'adult':st,form:st==='evo'?fo:null,rarity:typeof p.rarity==='string'&&Object.hasOwn(RAR,p.rarity)?p.rarity:'common',name:String(p.name||'Bé').slice(0,14),level:so39(p.level,1,99),gen:so39(p.gen,0,99),pers:DB.opinion.boss[p.pers]?p.pers:'calm',dna:{},traits:(Array.isArray(p.traits)?p.traits:[]).filter(t=>typeof t==='string'&&/^\w{1,20}$/.test(t)).slice(0,8),luc:so39(p.luc,0,99999),cs:{},care:{},hist:{},equipped:[]};
  for(const k of DN39){ const v=d[k]; if(typeof v!=='number'||!isFinite(v)) return null; q.dna[k]=Math.max(-360,Math.min(360,v)) } q.dna.genes={}; STATK.forEach(k=>q.cs[k]=so39(c[k],0,9999)); return q;
}
function sach39(id,o){ if(!o||typeof o!=='object') return null; const L=(Array.isArray(o.pets)?o.pets:[]).slice(0,3).map(pet39).filter(Boolean); if(!L.length||!(+o.luc<=5000)) return null; return {id,ten:String(o.ten||'Quán Nhỏ').slice(0,20),luc:so39(o.luc,0,99999),tt:so39(o.tt,0,99),tang:so39(o.tang,0,110),thu:!!o.thu,pets:L} }
const TT39=DB.achievements.reduce((a,x)=>a+x.tiers.length,0);
const minh39=()=>{ const T=teamPets().filter(Boolean); return {ten:shopState().name.slice(0,20),luc:petPower(S.pet)+T.reduce((s,p)=>s+Math.round(petPower(p)*DB.team.statShare),0),tt:(S.achGot||[]).length,tang:thapTot(),thu:!!(S.thu||S.tua),pets:[S.pet,...T].slice(0,3).map(goi39)} };
/* ---------- tải bảng, gửi điểm của mình ---------- */
async function tai39(){
  if(HX.ban) return; HX.ban=true; HX.tt=HX.ds.length?'co':'cho'; try{
    const L=await han39(MAY39.tai(),12000); if(!L) HX.tt='khong'; else { HX.ds=L; HX.tt='co'; HX.luc=Date.now(); if(S.hang39&&HX.id) await gui39() }
  }catch(_){ HX.tt=HX.ds.length?'co':'loi' } HX.ban=false; ve39();
}
async function gui39(){ const o=minh39(), m=JSON.stringify(o); if(HX.ma!==m){ await han39(MAY39.gui(o),12000); HX.ma=m; HX.gui=Date.now() } HX.ds=HX.ds.filter(x=>x.id!==HX.id); HX.ds.push(sach39(HX.id,JSON.parse(m))) }
const ve39=()=>{ if(SO.on&&SO.loai==='hang') soVe() };
function hangTick(){ if(MAYCHU) return tuGui(); if(S.hang39&&HX.id&&!HX.ban&&!fighting&&Date.now()-HX.gui>300000&&HX.tt==='co'){ HX.gui=Date.now(); gui39().catch(()=>{}) } }
/* bản phát hành: hỏi một lần, đồng ý rồi thì điểm tự lên, 10 phút một lần và chỉ khi có thay đổi. Mất mạng thì để lần sau */
function tuGui(){
  if(fighting||S.dau||HX.ban) return; if(S.hang39==null&&!S.hoi39&&!khoaM('hang')&&ranh34()&&navigator.onLine!==false){ S.hoi39=1; LUU.ban=true; moi39(); return }
  if(S.hang39&&Date.now()-HX.gui>600000&&navigator.onLine!==false){ HX.gui=Date.now(); HX.id=maQuan(); const o=minh39(), m=JSON.stringify(o); if(HX.ma!==m) han39(MAY39.gui(o),12000).then(()=>HX.ma=m).catch(()=>{}) }
}
function moi39(){ hop(`<h3>Bảng xếp hạng đã mở</h3><div class="to34">${ICO.hang39}</div><p>Quán <b>${esc25(shopState().name)}</b> có ${(S.achGot||[]).length} thành tựu, ${esc25(S.pet.name)} đạt sức ${minh39().luc}.</p><p><small>Lên bảng thì mọi người thấy tên quán, tên pet và điểm. Đừng dùng tên thật. Điểm tự cập nhật, rời bảng lúc nào cũng được.</small></p><div class="cuoi34"><button class="nut34 phu34" data-h="tenquan">Đổi tên quán</button><button class="nut34 phu34" data-h="dong">Để sau</button><button class="nut34" data-h="lenbang">Lên bảng</button></div>`,'rong34',()=>{}) }
VH.lenbang=()=>{ hopDong(true); S.hang39=1; HX.gui=0; HX.ma=''; LUU.ban=true; S_('levelup'); setMode('hang') };
/* ---------- hai trang: danh sách bên trái, quán đang xem bên phải ---------- */
const anh39=p=>{ const k='h39'+p.id+p.stage+p.form+p.traits.join('')+Object.values(p.dna).slice(0,7).join('_'); return anhSo[k]||(anhSo[k]=svgImg(petSVG(p,'happy','hx',{}),300,300)) };
TABSO.hang=[['luc','swords','Lực chiến'],['tich','cup','Thành tựu']];
function trang39(k){
  const ta={...sach39('toi',minh39()),toi:1}, vao=!!(S.hang39&&HX.id), diem=x=>k==='luc'?x.luc:x.tt, L=HX.ds.map(x=>x.id===HX.id?{...x,toi:1}:x).sort((a,b)=>diem(b)-diem(a)||b.tang-a.tang||(a.id<b.id?-1:1)), i0=L.findIndex(x=>x.toi), s=L.find(x=>x.id===HX.xem)||(i0>=0?L[i0]:L[0])||ta;
  /* trùng tên quán thì thêm 4 ký tự mã quán để phân biệt */
  const dem={}; for(const x of L){ const n=x.ten.toLowerCase(); dem[n]=(dem[n]||0)+1 } const tenQ=x=>esc25(x.ten)+(dem[x.ten.toLowerCase()]>1&&!(x.id==='toi')?` <u>#${esc25(x.id.slice(0,4).toUpperCase())}</u>`:'');
  const H=(x,i)=>`<button data-so="hang" data-v="${esc25(x.id)}" class="h39 ${x===s?'on':''} ${x.toi?'toi39':''}"><i class="b39 n${i<3?i+1:0}">${i<0?HX.hang&&vao?HX.hang[k==='luc'?'luc':'tt']:'?':i+1}</i><img src="${anh39(x.pets[0])}" alt=""><span>${k==='luc'?`<b>${esc25(x.pets[0].name)}</b><small>${/^quán /i.test(x.ten)?'':'quán '}${tenQ(x)}`:`<b>${tenQ(x)}</b><small>${x.tang?'qua tầng '+x.tang:'chưa leo tháp'}`}${x.thu?' · bản thử':''}</small></span><em>${ICO[k==='luc'?'swords':'cup']}${diem(x)}</em></button>`;
  const loi={cho:'Đang mở bảng...',khong:MAYCHU?'Chưa nối được bảng chung.':'Chưa nối được bảng chung. Đăng nhập rồi mở lại game để xem các quán khác.',loi:'Mạng đang chậm, chưa tải được bảng.',co:'Chưa có quán nào. Vào bảng đầu tiên nhé.'}[HX.tt];
  const nut=HX.tt==='co'&&HX.id?(vao?`<button class="nhan26 dem" data-so="hangbo">Rời bảng</button>`:`<button class="nhan26 lon" data-so="hangvao">${ICO.hang39}Tham gia</button>`):HX.tt==='loi'?`<button class="nhan26" data-so="hangtai">Thử lại</button>`:'';
  const p=s.pets[0], phu=s.pets.slice(1);
  return [`<div class="ds39">${L.length?L.slice(0,100).map(H).join(''):`<p class="ghi26">${loi}</p>`}${i0<0||i0>99?H(ta,i0):''}</div><div class="cuoi27 ch39">${nut}</div>${vao||!nut?'':'<p class="ghi26">Mọi người sẽ thấy tên quán, pet và điểm của bạn.</p>'}`,
   `<h3>${tenQ(s)}</h3><div class="to26 to39"><img src="${anh39(p)}" alt="">${phu.map((q,i)=>`<img class="phu39 p${i}" src="${anh39(q)}" alt="${esc25(q.name)}">`).join('')}</div><h3>${esc25(p.name)}${huyF(p)}</h3><p>${esc25(formName(p))}, cấp ${p.level}</p><div class="cs39">${STATK.map(c=>`<span><i>${viet(STN[c])}</i><b>${p.cs[c]}</b></span>`).join('')}</div><div class="so39"><span>${ICO.swords}<b>${s.luc}</b></span><span>${ICO.cup}<b>${s.tt}/${TT39}</b></span><span>${ICO.tower}<b>${s.tang}</b></span></div>`];
}
TRANG.luc=()=>trang39('luc'); TRANG.tich=()=>trang39('tich');
function hangBam(b){
  const {so:k,v}=b.dataset; if(k==='hang'){ HX.xem=v; S_('tap') }
  else if(k==='hangtai'){ S_('tap'); tai39() }
  else if(k==='hangvao'){ if(HX.ban) return true; S_('tap'); HX.ban=true; (async()=>{ try{ HX.ma=''; await gui39(); S.hang39=1; LUU.ban=true; S_('levelup') }catch(e){ bao34(ICO.o_khoa,e&&e.message==='lau'||MAYCHU?'Chưa gửi được, thử lại sau':'Tài khoản này chỉ xem được bảng',1) } HX.ban=false; ve39() })(); return true }
  else if(k==='hangbo'){ if(HX.ban) return true; S_('nav'); HX.ban=true; (async()=>{ try{ await han39(MAY39.bo(),12000); S.hang39=0; HX.ma=''; HX.ds=HX.ds.filter(x=>x.id!==HX.id); LUU.ban=true }catch(_){ bao34(null,'Chưa rời được, thử lại sau',1) } HX.ban=false; ve39() })(); return true }
  else return false; soVe(); return true;
}
