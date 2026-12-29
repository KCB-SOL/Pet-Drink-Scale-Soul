/* ==========================================================
   DÒNG HỌ VÀ KỶ NIỆM: lai mỗi ngày một lần, thả pet, đổi tên, huy hiệu đời F, cây gia phả, album ảnh.
   Luật đời, quyền lợi từng đời và 18 kỷ niệm lấy từ bản gốc (DB.lineage, DB.memories).
   Khác bản gốc: cả tài khoản lai một lần mỗi ngày, pet do lai thả ra được 0 xu.
   ========================================================== */
const GP={id:'',q:1,tha:'',ky:''};
Object.assign(ICO,{
  cay32:v24(`<path d="M12 9v6M12 12H5.500v3M12 12h6.500v3" fill="none" ${OSO}/><circle cx="12" cy="5.500" r="4" fill="#ffd24a" ${OSO}/><circle cx="5.500" cy="18.500" r="3.500" fill="#8fd1e6" ${OSO}/><circle cx="18.500" cy="18.500" r="3.500" fill="#ff9ab0" ${OSO}/>`),
  anh32:v24(`<path d="M6 3l15 3-3 15-15-3z" fill="#fff" ${OSO}/><path d="M7.800 5.600l10.500 2.100-1.700 8.300-10.500-2.100z" fill="#8fd1e6" ${OSO}/><path d="M6.600 12l3-2.500 2.200 2.500 2-1.300 3 3.300-.4 1.900-10.400-2.100z" fill="#5fae4a"/>`),
  but32:v24(`<path d="M4 20l1.200-5L16 4.200l3.800 3.800L9 18.800z" fill="#ffd24a" ${OSO}/><path d="M14 6.200l3.800 3.800" ${OSO}/>`),
  tha32:v24(`<path d="M3 21q3-9 9-9t9 9z" fill="#5fae4a" ${OSO}/><path d="M12 14V3M8 7l4-4 4 4" fill="none" ${OSO}/>`),
  mai32:v24(`<path d="M20 14.500A8.500 8.500 0 119.500 4a7 7 0 0010.500 10.500z" fill="#ffe27a" ${OSO}/>`)
});
TABSO.so.push(['gia','cay32','Gia phả'],['kyn','anh32','Kỷ niệm']);
const daLai=()=>S.laiNgay===today();
const huyF=p=>p&&p.gen>0?`<b class="f32">F${p.gen}</b>`:'';
/* ---------- tìm pet: còn nuôi, hay chỉ còn trong sổ dòng họ ---------- */
const nhaPet=()=>[...new Set([S.pet,...Object.values(MINE),...(S.stash||[])])];
const dang32=p=>({id:p.id,species:p.species,rarity:p.rarity,stage:p.stage,form:p.form||null,traits:(p.traits||[]).slice(),dna:p.dna});
function anhVe(v,sp){ try{ if(v&&v.dna) return svgPetNho(Object.assign(makePet({species:v.species,rarity:v.rarity,pers:'calm'}),v)) }catch(_){} return anhPet({key:sp+':adult',sp,stage:'adult'}) }
{ const g=lineNote; lineNote=(p,par)=>{ g(p,par); lineState().pets[p.id].ve=JSON.parse(JSON.stringify(dang32(p))) } }
function nguoiNha(id){
  const p=nhaPet().find(x=>x.id===id), L=lineOf(id); if(!p&&!L) return null;
  return p?{id,ten:p.name,sp:p.species,gen:p.gen||0,rar:p.rarity,par:p.parents||null,mem:p.inherited||[],anh:svgPetNho(p),p}:{id,ten:L.name,sp:L.sp,gen:L.gen||0,rar:L.rar,par:L.par,mem:L.mem||[],anh:anhVe(L.ve,L.sp)};
}
const conCua=id=>[...new Set([...lineChildren(id).map(x=>x.id),...nhaPet().filter(p=>(p.parents||[]).includes(id)).map(p=>p.id)])];
/* ---------- cây gia phả ---------- */
const QIC={mem:'so',trad:'home',slot:'skill',team:'doi',floor:'star',twin:'egg'};
TRANG.gia=()=>{
  const ho=[...new Set([...nhaPet().filter(p=>p.parents).map(p=>p.id),...Object.keys(lineState().pets)])].map(nguoiNha).filter(Boolean).sort((a,b)=>b.gen-a.gen);
  const g=nguoiNha(GP.id)||ho[0]||nguoiNha(S.pet.id); GP.id=g.id; const bo=(g.par||[]).map(nguoiNha), ong=bo.map(b=>b&&b.par?b.par.map(nguoiNha):[]), co3=ong.some(o=>o.length);
  const Y=co3?[13,45,79]:[0,25,72], nut=(n,x,y,c)=>n?`<button class="ng32 ${c} ${n.p?'':'xa32'}" data-so="gia" data-v="${esc25(n.id)}" style="left:${x}%;top:${y}%;--h:${RAR[n.rar][0]}" aria-label="${esc25(n.ten)}"><i><img src="${n.anh}" alt=""></i>${n.gen?`<b class="f32">F${n.gen}</b>`:''}<em>${esc25(n.ten)}</em></button>`:`<span class="ng32 ${c} trung32" style="left:${x}%;top:${y}%"><i>${ICO.egg}</i></span>`;
  const day=(x,y,x2,y2)=>`<path d="M${x} ${y}C${x} ${(y+y2)/2} ${x2} ${(y+y2)/2} ${x2} ${y2}"/>`; let d='', n='';
  if(bo.length) bo.forEach((b,i)=>{ const x=i?76:24; d+=day(x,Y[1],50,Y[2]); (ong[i]||[]).forEach((o,j)=>{ const xx=x+(j?13:-13); d+=day(xx,Y[0],x,Y[1]); n+=nut(o,xx,Y[0],'nho32') }); n+=nut(b,x,Y[1],'') });
  else { d=day(50,Y[1],50,Y[2]); n=nut(null,50,Y[1],'') }
  n+=nut(g,50,Y[2],'to32');
  const con=conCua(g.id).map(nguoiNha).filter(Boolean), U_=DB.lineage.unlocks, nay=houseGen(), q=U_[GP.q], ky=g.mem.map(m=>DB.memoryById[m]).filter(Boolean);
  return [`<div class="cay32"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${d}</svg>${n}</div>${ho.length?`<div class="ho32">${ho.map(h=>`<button data-so="gia" data-v="${esc25(h.id)}" class="${h.id===g.id?'on':''} ${h.p?'':'xa32'}" aria-label="${esc25(h.ten)}"><img src="${h.anh}" alt="">${h.gen?`<b class="f32">F${h.gen}</b>`:''}</button>`).join('')}</div>`:`<p class="ghi26">Lai hai bé đã lớn, gắn bó từ 60, để có đời F1.</p>`}`,
  `<h3>${esc25(g.ten)}${g.gen?`<b class="f32">F${g.gen}</b>`:''}</h3><p>${DB.species[g.sp].name}${g.gen?`, +${Math.round(Math.min(10,g.gen)*DB.lineage.genPerk*100)}% trần tiềm năng`:''}${g.p?'':', đã về vườn'}</p>
   ${con.length?`<div class="con32"><small>Các con</small>${con.slice(0,6).map(c=>`<button data-so="gia" data-v="${esc25(c.id)}" class="${c.p?'':'xa32'}" aria-label="${esc25(c.ten)}"><img src="${c.anh}" alt=""></button>`).join('')}</div>`:''}
   ${ky.length?`<div class="con32"><small>Ký ức bố mẹ trao</small>${ky.map(m=>`<span title="${m.t}">${anhKy(m.id,g.p||{species:g.sp,id:g.id},g.anh)}<em>${m.t}</em></span>`).join('')}</div>`:''}
   <div class="quyen32"><small>Quyền lợi của nhà, ${nay?`đang ở đời F${nay}`:'chưa có đời F1'}</small><div>${Object.keys(U_).map(k=>`<button data-so="quyen" data-v="${k}" class="${+k<=nay?'mo32':''} ${+k===GP.q?'on':''}" aria-label="F${k}: ${+k<=Math.max(1,nay)?U_[k].t:'chưa rõ'}">${+k<=Math.max(1,nay)?ICO[QIC[U_[k].id]]:'<em class="hoi42">?</em>'}<b>F${k}</b></button>`).join('')}</div><p>${+GP.q<=Math.max(1,nay)?`<b>${q.t}</b>${q.d}`:`<b>? ? ?</b>“${DOI42[GP.q]}”`}</p></div>`];
};
/* ---------- album kỷ niệm: mỗi kỷ niệm là một tấm ảnh ---------- */
const KY={first_meet:['nha','heart','Gặp bé đầu tiên'],first_feed:['nha','kitchen','Cho bé ăn'],first_play:['nha','play','Chơi cùng bé'],first_sick:['dem','khoe','Chữa bé khỏi ốm'],streak3:['quan','gio','Làm việc 3 ngày liền'],streak7:['quan','lua','Làm việc 7 ngày liền'],first_egg:['dem','egg','Có một quả trứng'],first_hatch:['nha','star','Có thêm một bé'],first_boss:['san','swords','Hạ một boss'],first_evo:['dem','up','Tiến hoá'],first_craft:['quan','counter','Mở một công thức'],first_garden:['vuon','garden','Trồng cây ở vườn'],first_trip:['vuon','map','Đi phiêu lưu'],first_gear:['san','giap','Mặc đủ 4 món cùng chất liệu'],first_automa:['quan','gen','Có một Automa'],ops_good:['quan','bieu','Nhận việc Đạt mục tiêu doanh thu'],ops_clean:['quan','viec','Xong hết việc trong ngày'],bond_high:['vuon','heart','Gắn bó từ 80']};
const NENKY={
  nha:'<path d="M0 0h120v92H0z" fill="#f7c98f"/><path d="M0 66h120v26H0z" fill="#b9753f"/><path d="M12 12h30v26H12z" fill="#bfe6f2" stroke="#8a5230" stroke-width="3"/><path d="M27 12v26M12 25h30" stroke="#8a5230" stroke-width="2"/><ellipse cx="58" cy="80" rx="42" ry="8" fill="#e8583c" opacity=".55"/>',
  vuon:'<path d="M0 0h120v92H0z" fill="#9adcf2"/><circle cx="98" cy="17" r="10" fill="#ffe27a"/><path d="M0 52q30-22 60-6t60-8v54H0z" fill="#7cc35a"/><path d="M0 70q40-12 120 0v22H0z" fill="#5fa344"/>',
  dem:'<path d="M0 0h120v92H0z" fill="#46407a"/><circle cx="22" cy="19" r="9" fill="#ffe9a8"/><path d="M52 14l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1zM98 12l1.500 3 3 .5-2 2.500.5 3-3-1.500-3 1.500.5-3-2-2.500 3-.5z" fill="#fff4c4"/><path d="M0 68h120v24H0z" fill="#6d5a9e"/>',
  quan:'<path d="M0 0h120v92H0z" fill="#8a5a3c"/><path d="M0 10h120" stroke="#6b3f26" stroke-width="3"/><path d="M14 16h36v22H14z" fill="#3a2a22" stroke="#d9a45c" stroke-width="3"/><path d="M20 23h18M20 29h23" stroke="#fff4dc" stroke-width="2"/><path d="M0 62h120v30H0z" fill="#d99a5e"/><path d="M0 62h120v5H0z" fill="#f3c48c"/>',
  san:'<path d="M0 0h120v92H0z" fill="#ffb27a"/><path d="M0 40l24-18 22 16 30-22 44 26v50H0z" fill="#d97a5a"/><ellipse cx="60" cy="78" rx="62" ry="17" fill="#8a5230"/><ellipse cx="60" cy="75" rx="58" ry="14" fill="#c98a52"/>'
};
const anhKy=(id,p,src,mo=true)=>{ const K=KY[id]; return `<u class="ky32 ${mo?'':'toi32'}"><svg viewBox="0 0 120 92" preserveAspectRatio="xMidYMid slice">${NENKY[K[0]]}</svg>${src?`<img src="${src}" alt="">`:''}<i>${ICO[K[1]]||ICO.star}</i></u>` };
function tenKy(m){ const p=m.pid&&(nhaPet().find(x=>x.id===m.pid)||lineOf(m.pid)); return p?p.name:m.pet }
function loiKy(m){ const D=DB.memoryById[m.id], t=typeof D.d==='function'?D.d({name:tenKy(m)}):D.d; return t.replace('{form}',m.extra||'dạng mới') }
TRANG.kyn=()=>{
  S.kyMoi=0; const L=memState(), co=id=>L.find(m=>m.id===id), all=[...DB.memories].sort((a,b)=>(co(a.id)?co(a.id).at:9e15)-(co(b.id)?co(b.id).at:9e15)); if(!DB.memoryById[GP.ky]) GP.ky=(L[L.length-1]||all[0]).id;
  const D=DB.memoryById[GP.ky], m=co(GP.ky), src=x=>x&&(x.ve?anhVe(x.ve,x.ve.species):svgPetNho(S.pet));
  return [`<div class="album32">${all.map(d=>{ const x=co(d.id); return `<button data-so="kyn" data-v="${d.id}" class="${d.id===GP.ky?'on':''}" aria-label="${x?d.t:'Chưa có ảnh này'}">${anhKy(d.id,null,src(x),!!x)}</button>` }).join('')}</div>`,
  `<div class="tam32">${anhKy(D.id,null,src(m),!!m)}<b>${m?D.t:'? ? ?'}</b></div>${m?`<p class="loi32">${esc25(loiKy(m))}</p><p><small>${new Date(m.at).toLocaleDateString('vi-VN')}, cùng ${esc25(tenKy(m))}</small></p>`:`<p class="loi32">“${KY42[D.id]}”</p>`}<div class="cuoi26"><b>${L.length}/${DB.memories.length}</b>${vach(L.length,DB.memories.length,'#ff9ab0')}</div>`];
};
showMemToast=()=>{};
addMem=(id,extra)=>{ if(hasMem(id)||!DB.memoryById[id]) return false; memState().push({id,at:Date.now(),pet:S.pet.name,pid:S.pet.id,extra:extra||null,ve:JSON.parse(JSON.stringify(dang32(S.pet)))}); S.kyMoi=(S.kyMoi||0)+1; LUU.ban=true; return true };
/* rà các mốc: luật của bản gốc, cộng những mốc bản 2.5D đếm theo cách riêng */
function kyRa(){
  if(!S.pet||S.dau) return; const n0=memState().length; try{ scanMems() }catch(_){}
  if(S.pet.ailments.length) S.tungOm=S.pet.id; else if(S.tungOm){ if(S.tungOm===S.pet.id) addMem('first_sick'); S.tungOm=null }
  const R=Object.values(regState()); if(R.some(r=>r&&r.trips>0)) addMem('first_trip'); if(S.haBoss||R.some(r=>r&&r.boss>0)) addMem('first_boss'); if(EG.slots.some(Boolean)) addMem('first_egg');
  if(S.quest.done.includes('target')) addMem('ops_good'); if(DB.quests.every(q=>S.quest.done.includes(q.id))) addMem('ops_clean');
  const M=memState(), them=M.length-n0; if(them>0&&HM.on&&!$q('.hd29.on')) kyBay(M[M.length-1],them);
}
function kyBay(m,n){ const cu=$q('.bay32'); if(cu) cu.remove(); const b=document.createElement('button'); b.className='bay32'; b.setAttribute('aria-label','Xem kỷ niệm mới'); b.innerHTML=`${anhKy(m.id,null,anhVe(m.ve,m.ve.species))}<span><small>Kỷ niệm mới${n>1?` (${n})`:''}</small>${DB.memoryById[m.id].t}</span>`; b.onclick=ev=>{ ev.stopPropagation(); b.remove(); if(!HM.on) return; GP.ky=m.id; SO.tab='kyn'; const t=$q('.side [data-m=so]'); if(t) t.click() }; root.append(b); S_('mem'); setTimeout(()=>b.remove(),5200) }
/* ---------- đổi tên ---------- */
function tenMo(p){
  const e=document.createElement('div'); e.className='ten33'; e.innerHTML=`<form><img src="${svgPetNho(p)}" alt=""><input maxlength="14" value="${esc25(p.name)}" aria-label="Tên của bé" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button type="submit" aria-label="Lưu tên">${ICO.xong}</button></form>`; root.append(e); const i=e.querySelector('input'), dong=()=>{ i.blur(); e.remove(); scrollTo(0,0); root.scrollTop=root.scrollLeft=0; document.body.scrollTop=0 };
  e.addEventListener('pointerdown',ev=>{ ev.stopPropagation(); if(ev.target===e) dong() }); e.addEventListener('click',ev=>ev.stopPropagation());
  e.querySelector('form').onsubmit=ev=>{ ev.preventDefault(); const t=i.value.replace(/[<>&"'`\\{}]/g,'').replace(/\s+/g,' ').trim().slice(0,14); if(t){ p.name=t; const L=lineOf(p.id); if(L) L.name=t; LUU.ban=true; S_('levelup') } dong(); if(SO.on) soVe() };
  i.focus({preventScroll:true}); i.select();
}
/* ---------- thả pet: con do lai được 0 xu, pet khác 60% sức mạnh như bản gốc ---------- */
const giaTha=p=>p.parents?0:Math.max(20,Math.round(petPower(p)*.6));
const thaDuoc=p=>(S.stash||[]).includes(p)&&p!==S.pet&&!Object.values(MINE).includes(p);
function thaPet(p){ if(!thaDuoc(p)||(S.team||[]).includes(p.id)) return false; const L=lineOf(p.id); if(L){ L.name=p.name; L.ve=JSON.parse(JSON.stringify(dang32(p))) } S.stash=S.stash.filter(x=>x!==p); S.coin+=giaTha(p); const r=shopState().roles; for(const k in r) if(r[k]===p.id) r[k]=null; try{ noteEvent('release',p.name) }catch(_){} LUU.ban=true; return true }
/* phần dưới thẻ pet trong Chuồng */
function theDuoi(s,dang){
  const doi=(S.team||[]).includes(s.id), hoi=GP.tha===s.id;
  return `<div class="nut32">${DEMO[s.species]?`<button class="nhan26" data-so="nuoi" data-v="${esc25(s.id)}" ${dang?'disabled':''}>${dang?'Đang đi cùng':'Cho đi cùng'}</button>`:''}<button class="nhan26 dem" data-so="cay" data-v="${esc25(s.id)}">${ICO.cay32}Gia phả</button>${thaDuoc(s)?`<button class="nhan26 ${hoi?'do32':'dem'}" data-so="tha" data-v="${esc25(s.id)}" ${doi?'disabled':''}>${doi?'Đang ở đội':hoi?`Thả thật, ${giaTha(s)} xu`:ICO.tha32+'Thả'}</button>`:''}</div>`;
}
function giaBam(b){
  const {so:k,v}=b.dataset; if(k!=='tha') GP.tha='';
  if(k==='ten'){ const p=nhaPet().find(x=>x.id===v); if(p){ S_('tap'); tenMo(p) } return true }
  if(k==='cay'){ GP.id=v; SO.tab='gia'; S_('nav'); soVe(1); return true }
  if(k==='tha'){ const p=nhaPet().find(x=>x.id===v); if(!p) return true; if(GP.tha!==v){ GP.tha=v; S_('nav') } else { const n=giaTha(p); GP.tha=''; if(thaPet(p)){ SO.sel=''; if(n) xuBay(b,'+'+n); else S_('nav') } } soVe(); return true }
  if(k==='gia'){ GP.id=v; S_('tap'); soVe(); return true } if(k==='quyen'){ GP.q=+v; S_('tap'); soVe(); return true } if(k==='kyn'){ GP.ky=v; S_('tap'); soVe(); return true }
  return false;
}
