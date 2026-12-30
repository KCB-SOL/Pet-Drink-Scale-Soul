/* ==========================================================
   SỔ CỦA QUÁN: cuốn sổ mở hai trang. Sổ sưu tầm (pet, công thức, thẻ tri thức, thành tựu, chuồng)
   và bảng việc (hành trình, việc ngày, tuần, tháng, kỳ ngộ). Dữ liệu và luật thưởng: của bản gốc.
   ========================================================== */
{ const d0=dexEntries, ten=(sp,f)=>formName({species:sp,form:f}); dexEntries=()=>{ const L=d0(), co=new Set(L.map(e=>e.key)); DB.speciesList.forEach(sp=>NHANH.forEach(f=>{ if(!co.has(sp+':'+f)) L.push({key:sp+':'+f,sp,label:ten(sp,f),form:f,stage:'evo'}) })); return L.filter(e=>e.form!=='hidden'||S.dex[e.key]) } }
const SO={on:false,loai:'so',tab:'pet',sp:'beano',sel:'',vi:'chua',ly:'',vung:'caonguyen',xoa:0,mo:null};
const OSO='stroke="#5a2c18" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round"', v24=s=>`<svg viewBox="0 0 24 24">${s}</svg>`;
Object.assign(ICO,{
  so:v24(`<path d="M4 4q5-2 8 1 3-3 8-1v15q-5-2-8 1-3-3-8-1z" fill="#fff4dc" ${OSO}/><path d="M12 5v15M6.500 8h3M6.500 11h3M14.500 8h3M14.500 11h3" ${OSO}/><path d="M16 3v6l1.800-1.500L19.500 9V3.200" fill="#e8583c" ${OSO}/>`),
  viec:v24(`<path d="M4.500 4h15v17h-15z" fill="#c98a52" ${OSO}/><path d="M6.500 6.500h11V19h-11z" fill="#fff" stroke="none"/><path d="M9 2.500h6V6H9z" fill="#ffd24a" ${OSO}/><path d="M8.500 10l1 1 1.800-2M8.500 15l1 1 1.800-2M13.500 10.500h3M13.500 15.500h3" ${OSO} fill="none"/>`),
  khoa:v24(`<circle cx="8" cy="8" r="5" fill="#ffd24a" ${OSO}/><circle cx="7" cy="7" r="1.500" fill="#5a2c18"/><path d="M11.500 11.500L20 20l-2 2-2-2 .8-.8-1.600-1.600-1.400.8-2-2z" fill="#ffd24a" ${OSO}/>`),
  bieu:v24(`<path d="M3 3h18v18H3z" fill="#fff" ${OSO}/><path d="M6 13h3v5H6z" fill="#5fae4a"/><path d="M10.500 10h3v8h-3z" fill="#ffb52e"/><path d="M15 6h3v12h-3z" fill="#e8583c"/>`),
  thung:v24(`<path d="M3 8l9-5 9 5v9l-9 5-9-5z" fill="#d9a45c" ${OSO}/><path d="M3 8l9 5 9-5M12 13v9" fill="none" ${OSO}/><path d="M7.500 5.500l9 5v3" stroke="#fff1cf" stroke-width="2" fill="none"/>`),
  nguoi:v24(`<path d="M4 21q0-8 8-8t8 8z" fill="#5f8fb8" ${OSO}/><circle cx="12" cy="9" r="4.500" fill="#ffd9b0" ${OSO}/><path d="M7 8Q6 3 9 3.500q3-3 6 0 3-.5 2 4.500z" fill="#fff" ${OSO}/>`),
  dich:v24(`<circle cx="12" cy="12" r="9.500" fill="#e8583c" ${OSO}/><circle cx="12" cy="12" r="6.200" fill="#fff"/><circle cx="12" cy="12" r="3" fill="#e8583c"/><path d="M12 12l8-9" ${OSO}/><path d="M18 2.500l.5 3 3 .5" fill="none" ${OSO}/>`),
  choi:v24(`<path d="M20 3l-8 9" stroke="#5a2c18" stroke-width="4.500" stroke-linecap="round"/><path d="M20 3l-8 9" stroke="#c98a52" stroke-width="2" stroke-linecap="round"/><path d="M9 10l5 5q-1 6-7 6.500L2.500 17Q3 11 9 10z" fill="#ffd24a" ${OSO}/><path d="M6 14l4 4M4.500 16.500l3 3" ${OSO}/>`),
  rac:v24(`<path d="M5 7h14l-1.500 14h-11z" fill="#8fc49a" ${OSO}/><path d="M3 7h18M9 7V4h6v3M10 11v6M14 11v6" fill="none" ${OSO}/>`),
  cup:v24(`<path d="M7 3h10v6q0 5-5 5T7 9z" fill="#ffd24a" ${OSO}/><path d="M7 5H3q0 5 5 5M17 5h4q0 5-5 5" fill="none" ${OSO}/><path d="M12 14v4M8 21h8l-1-3H9z" fill="#c98a52" ${OSO}/>`),
  mudh:v24(`<path d="M12 4l11 5-11 5L1 9z" fill="#5f8fb8" ${OSO}/><path d="M6 12v5q6 4 12 0v-5" fill="#8fb4d4" ${OSO}/><path d="M21 10v6" ${OSO}/>`),
  gio:v24(`<circle cx="12" cy="12" r="9.500" fill="#fff" ${OSO}/><path d="M12 6v6l4 2.500" fill="none" ${OSO}/>`),
  lua:v24(`<path d="M12 2q7 6 7 12a7 7 0 01-14 0q0-3 2.500-5 .5 2 2 2Q9 6 12 2z" fill="#ff7a22" ${OSO}/><path d="M12 12q3 2.500 3 5a3 3 0 01-6 0q0-2.500 3-5z" fill="#ffd24a"/>`),
  gen:v24(`<path d="M7 2q0 5 5 10t5 10M17 2q0 5-5 10T7 22" fill="none" stroke="#5a2c18" stroke-width="3.500" stroke-linecap="round"/><path d="M7 2q0 5 5 10t5 10" fill="none" stroke="#e8583c" stroke-width="1.500"/><path d="M17 2q0 5-5 10T7 22" fill="none" stroke="#5fb2e8" stroke-width="1.500"/><path d="M8 6h8M8 18h8" ${OSO}/>`),
  ghe:v24(`<path d="M5 8h14v4H5z" fill="#e8583c" ${OSO}/><path d="M7 12L5.500 21M17 12l1.500 9M7 17h10" fill="none" ${OSO}/>`),
  den:v24(`<path d="M12 2a7 7 0 014 12.500V18H8v-3.500A7 7 0 0112 2z" fill="#ffe27a" ${OSO}/><path d="M9 21h6" ${OSO}/><path d="M12 14v-3l-2-2M12 11l2-2" fill="none" ${OSO}/>`),
  chan:v24(`<ellipse cx="12" cy="16" rx="5.500" ry="4.700" fill="#c98a52" ${OSO}/><circle cx="5" cy="11" r="2.200" fill="#c98a52" ${OSO}/><circle cx="9.500" cy="6.500" r="2.300" fill="#c98a52" ${OSO}/><circle cx="14.500" cy="6.500" r="2.300" fill="#c98a52" ${OSO}/><circle cx="19" cy="11" r="2.200" fill="#c98a52" ${OSO}/>`),
  co:v24(`<path d="M5 22V3" ${OSO}/><path d="M5 4q5-3 8 0t7 0v9q-4 3-7 0t-8 0z" fill="#e8583c" ${OSO}/>`),
  o_khoa:v24(`<path d="M7 11V8a5 5 0 0110 0v3" fill="none" ${OSO}/><path d="M5 11h14v10H5z" fill="#c9b79a" ${OSO}/><path d="M12 15v3" ${OSO}/>`)
});
const VIC={open:'khoa',pnl:'bieu',stock:'thung',hr:'nguoi',target:'dich',close:'choi',w_pnl:'bieu',w_stock:'thung',w_hr:'nguoi',w_target:'dich',w_waste:'rac',m_close:'so',m_count:'thung',m_kpi:'cup',m_cost:'counter',m_train:'mudh'};
const TTIC={time:'gio',streak:'lua',quest:'viec',care:'heart',win:'swords',hatch:'egg',dex:'so',gen:'gen',bond:'heart',furn:'ghe'};
const VIIC={chua:['lemon','#c8dc3a'],'đắng':['robusta','#8a5230'],'chát':['green','#5fb04a'],'ngọt':['sugar','#ff9ab0'],thanh:['mint','#56c98a'],cay:['ginger','#e2a03a']};
const TABSO={so:[['pet','chan','Pet'],['ly','counter','Công thức'],['the','den','Tri thức'],['tt','cup','Thành tựu'],['chuong','home','Chuồng']],viec:[['hanh','co','Hành trình'],['d','viec','Hôm nay'],['w','bieu','Tuần'],['m','cup','Tháng'],['e','star','Kỳ ngộ']]};
const esc25=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- ảnh pet trong sổ, vẽ một lần rồi dùng lại ---------- */
const anhSo={};
function petMau(e){ const sp=DB.species[e.sp], p=makePet({species:e.sp,rarity:'common',pers:'calm'}); p.id='so'+e.key.replace(':','_'); p.traits=[]; p.dna={...p.dna,hue:Math.round((sp.hue[0]+sp.hue[1])/2),pattern:0,size:1,ear:0,tail:0}; p.stage=e.stage; p.form=e.form||null; return dangMau(p) }
const anhPet=e=>anhSo[e.key]||(anhSo[e.key]=svgImg(petSVG(petMau(e),'ok','so'),200,200));
const anhLy=id=>anhSo['ly'+id]||(anhSo['ly'+id]=svgImg(lySVG(id).replace('<svg','<svg width="150" height="180"'),150,180));
const vach=(a,b,c='#7bd05a')=>`<div class="va26"><i style="width:${Math.min(100,b?a/b*100:0)}%;background:${c}"></i></div>`;
const xuNut=(n,k,them='')=>`<button class="nhan26" ${k}>${ITEM.coin}${n}${them}</button>`;
/* ---------- đếm việc có thưởng đang chờ nhận ---------- */
function choNhan(){ const st=statsOf(); let tt=0; DB.achievements.forEach(a=>a.tiers.forEach(t=>{ if((st[a.metric]||0)/a.div>=t.v&&!S.achGot.includes(a.id+':'+t.v)) tt++ })); const J=journeyState(), i=journeyActive(); return {tt,hanh:i>=0&&(J.prog[i]||0)>=DB.journey[i].n?1:0,e:encState().boxes.length} }
function baoViec(){ kyNgo(); const c=choNhan(), a=$q('.side [data-m=so]'), b=$q('.side [data-m=viec]'); if(a) a.classList.toggle('bao26',c.tt>0||S.kyMoi>0); if(b) b.classList.toggle('bao26',c.hanh+c.e>0) }
function kyNgo(){ const st=encState(); DB.encounters.forEach(e=>{ if(!st.done.includes(e.id)&&encProgress(e)>=e.goal){ st.done.push(e.id); st.boxes.push(e.box); LUU.ban=true } }) }
/* ---------- từng trang ---------- */
const TRANG={
  pet(){
    const all=dexEntries(), n=all.filter(e=>S.dex[e.key]).length, L=all.filter(e=>e.sp===SO.sp); if(!L.some(e=>e.key===SO.sel)) SO.sel=(L.find(e=>S.dex[e.key])||L[0]).key; const s=L.find(e=>e.key===SO.sel), co=S.dex[s.key], path=PATHS().find(p=>p.id===s.form), b=S.rar[SO.sp];
    return [`<div class="loai26">${DB.speciesList.filter(k=>DEMO[k]||all.some(e=>e.sp===k&&S.dex[e.key])).map(k=>`<button data-so="sp" data-v="${k}" class="${k===SO.sp?'on':''}" aria-label="${DB.species[k].name}"><img src="${anhPet({key:k+':adult',sp:k,stage:'adult'})}" alt=""></button>`).join('')}</div><div class="luoi26 vp">${L.map(e=>`<button data-so="sel" data-v="${e.key}" class="${S.dex[e.key]?'':'bong'} ${e.key===SO.sel?'on':''}" aria-label="${S.dex[e.key]?esc25(e.label):'Chưa gặp'}"><img src="${anhPet(e)}" alt=""></button>`).join('')}</div>`,
    `<div class="to26 ${co?'':'bong'}"><img src="${anhPet(s)}" alt=""></div><h3>${co?esc25(s.label):'? ? ?'}</h3><p>${path?`<svg viewBox="0 0 24 24"><path d="${path.d}" fill="none" stroke="${path.col}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>${path.name}: ${path.hint}`:s.stage==='baby'?'Nở ra từ trứng':'Nuôi lớn lên'}</p>${b?`<p class="sao26">${times(rarIx(b)+1,()=>ICO.star)}<span>${DB.rarityById[b].name}</span></p>`:''}<div class="cuoi26"><b>${n}/${all.length}</b>${vach(n,all.length)}<div class="moc26">${DB.dexRewards.map(r=>`<i style="left:${r.pct}%" class="${S.perks.includes(r.id)?'c':''}" title="${r.name}">${ICO.star}</i>`).join('')}</div><small>${(DB.dexRewards.find(r=>!S.perks.includes(r.id))||{name:'Đủ bộ rồi'}).name}</small></div>`];
  },
  ly(){
    const known=invOf().recipes, L=DB.recipes.filter(r=>r.group===SO.vi); if(!L.some(r=>r.id===SO.ly)) SO.ly=(L.find(r=>known.includes(r.id))||L[0]).id; const r=DB.recipeById[SO.ly], co=known.includes(r.id);
    return [`<div class="loai26">${DB.tasteGroups.map(g=>`<button data-so="vi" data-v="${g}" class="${g===SO.vi?'on':''}" aria-label="Vị ${g}">${veNL(VIIC[g][0])}<em>${g}</em></button>`).join('')}</div><div class="luoi26 l">${L.map(x=>`<button data-so="ly" data-v="${x.id}" class="${known.includes(x.id)?'':'bong'} ${x.id===r.id?'on':''}" aria-label="${known.includes(x.id)?x.name:'Chưa pha'}"><img src="${anhLy(x.id)}" alt=""></button>`).join('')}</div>`,
    `<div class="mon26"><img class="${co?'':'bong'}" src="${anhLy(r.id)}" alt=""><div><h3>${co?r.name:'? ? ?'}</h3><div class="nl27">${Object.entries(r.mats).map(([k,n])=>`<span title="${nl(k)}">${veNL(k)}<b>${n}</b></span>`).join('')}</div><p class="tang26">${ICO.up}${buffText(r.buff)}</p></div></div>${co?`<div class="that26"><b>Bản đời thật, ${r.real.ml} ml</b><p>${r.real.dl}</p><p>Giá vốn ước tính <b>${r.real.von.toLocaleString('vi-VN')}đ</b>, bán gợi ý <b>${r.real.ban}đ</b>, biên gộp <b>${grossMargin(r)}%</b></p><small>Chưa gồm nhân công, bao bì, hao hụt.</small></div>`:`<div class="that26"><p>Pha được ly này ở quầy là mở công thức, thưởng 40 xu.</p></div>`}<div class="cuoi26"><b>${known.length}/${DB.recipes.length}</b>${vach(known.length,DB.recipes.length,'#ffb52e')}</div>`];
  },
  the(){
    const R=regState(), M=DB.maps.filter(m=>m.id!=='pandora'), got=R[SO.vung].cards, L=DB.knowByRegion[SO.vung], s=L.find(c=>c.id===SO.sel&&got.includes(c.id))||L.find(c=>got.includes(c.id));
    return [`<div class="vung26">${M.map((m,i)=>`<button data-so="vung" data-v="${m.id}" class="${m.id===SO.vung?'on':''}"><img src="${anhSo['d'+i]||(anhSo['d'+i]=svgImg(islandSVG(i),180,180))}" alt=""><em>${m.name}</em><u>${times(3,j=>`<i class="${j<R[m.id].cards.length?'c':''}"></i>`)}</u></button>`).join('')}</div>`,
    `<div class="the26">${L.map(c=>got.includes(c.id)?`<button data-so="sel" data-v="${c.id}" class="${s===c?'on':''}">${ICO.den}</button>`:`<button disabled>${ICO.o_khoa}</button>`).join('')}</div>${s?`<h3>${s.t}</h3><p class="doc26">${s.d}</p>`:`<p class="doc26">Đi phiêu lưu vùng này thêm vài chuyến để mở thẻ.</p>`}`];
  },
  tt(){
    const st=statsOf(), H=a=>{ const cur=(st[a.metric]||0)/a.div, rdy=a.tiers.find(t=>cur>=t.v&&!S.achGot.includes(a.id+':'+t.v)), nx=a.tiers.find(t=>cur<t.v)||a.tiers[a.tiers.length-1], n=a.tiers.filter(t=>S.achGot.includes(a.id+':'+t.v)).length;
      return `<div class="dong26 ${rdy?'san':''}"><i>${ICO[TTIC[a.id]]}</i><div><b>${a.name}</b>${vach(cur,nx.v,'#ffb52e')}<small>${a.div>1?cur.toFixed(1):Math.round(cur)}/${nx.v} ${a.unit}<span>${times(a.tiers.length,i=>`<u class="${i<n?'c':''}"></u>`)}</span></small></div>${rdy?xuNut(rdy.c,`data-so="tt" data-v="${a.id}" data-n="${rdy.v}"`):''}</div>` };
    return [DB.achievements.slice(0,5).map(H).join(''),DB.achievements.slice(5).map(H).join('')];
  },
  chuong(){
    const nuoi=Object.values(MINE), L=[...nuoi,...(S.stash||[])], s=L.find(p=>p.id===SO.sel)||S.pet, dang=s===S.pet;
    return [`<div class="luoi26 c">${L.map(p=>`<button data-so="sel" data-v="${esc25(p.id)}" class="${p===s?'on':''}" style="--h:${RAR[p.rarity][0]}" aria-label="${esc25(p.name)}"><img src="${svgPetNho(p)}" alt="">${huyF(p)}${p===S.pet?`<i>${ICO.heart}</i>`:''}</button>`).join('')}</div>`,
    `<div class="to26"><img src="${svgPetNho(s)}" alt=""></div><h3><button class="ten32" data-so="ten" data-v="${esc25(s.id)}" aria-label="Đổi tên ${esc25(s.name)}">${esc25(s.name)}${ICO.but32}</button>${huyF(s)}</h3><p>${esc25(formName(s))}, ${DB.stages.find(x=>x.id===s.stage).name.toLowerCase()}, cấp ${s.level}</p><p class="sao26">${times(rarIx(s.rarity)+1,()=>ICO.star)}<span>${DB.rarityById[s.rarity].name}</span></p><div class="chi26"><span>${ICO.swords}${petPower(s)}</span><span>${ICO.heart}${Math.round(s.bond)}</span></div>${theDuoi(s,dang)}<div class="xoa26"><button data-so="xoa">${SO.xoa?'Bấm lần nữa để xoá hết':'Chơi lại từ đầu'}</button><small>${LUU.ok?'Tiến trình tự lưu trên máy này.':'Trình duyệt này không cho lưu tiến trình.'}</small></div>`];
  },
  hanh(){
    const J=journeyState(), a=journeyActive(), d=journeyDay(), H=(g,i)=>{ const got=J.got.includes(i), on=i===a, pr=J.prog[i]||0, ic={feed:'kitchen',quest:'viec',care:'heart',harvest:'garden',win:'swords',trip:'map'}[g.type]; return `<div class="dong26 ${got?'xong':on?pr>=g.n?'san':'':'khoa'}"><i>${ICO[ic]||ICO.star}</i><div><b>${i+1}. ${g.t.replace('{pet}',esc25(S.pet.name))}</b>${on?vach(pr,g.n):''}<small>${got?'Đã nhận':on?`${pr}/${g.n}. Thưởng ${g.rl}`:i+1>d?`Mở vào ngày ${i+1}`:g.rl}</small></div>${got?`<em>${ICO.xong}</em>`:on&&pr>=g.n?`<button class="nhan26" data-so="hanh" data-v="${i}">Nhận</button>`:''}</div>` };
    return [DB.journey.slice(0,4).map(H).join(''),DB.journey.slice(4).map((g,i)=>H(g,i+4)).join('')+`<div class="cuoi26"><b>Ngày ${Math.min(7,Math.max(1,d))}/7</b>${vach(J.got.length,7)}</div>`];
  },
  d(){
    const q=S.quest, H=x=>{ const done=q.done.includes(x.id), lk=!done&&questLock(x.id); return `<div class="dong26 ${done?'xong':lk?'khoa':''}"><i>${ICO[VIC[x.id]]}</i><div><b>${x.name}</b><small>${lk||x.hint}</small></div>${done?`<em>${ICO.xong}</em>`:lk?`<em>${ICO.gio}</em>`:xuNut(x.coin,`data-so="viec" data-v="${x.id}"`)}</div>` };
    return [DB.quests.slice(0,3).map(H).join('')+`<p class="ghi26">Đây là việc thật ở quán. Làm xong ngoài đời thì bấm nhận xu.</p>`,DB.quests.slice(3).map(H).join('')+`<div class="cuoi26 tuan26"><b>${ICO.lua}${q.streak} ngày liền</b><div>${times(7,i=>`<u class="${i<(q.streak%7||(q.streak?7:0))?'c':''}"></u>`)}</div><small>Đủ 7 ngày: trứng hiếm. Đủ 30 ngày: trứng cổ.</small></div>`];
  },
  ky(per){
    const W=per==='W', L=W?DB.questsW:DB.questsM, st=W?S.questW:S.questM, H=x=>{ const done=st.done.includes(x.id), pr=Math.min(x.need,st.prog[x.id]||0), lk=!done&&questLock(x.id); return `<div class="dong26 ${done?'xong':lk?'khoa':''}"><i>${ICO[VIC[x.id]]}</i><div><b>${x.name}</b>${x.need>1?`<span class="cham26">${times(x.need,i=>`<u class="${done||i<pr?'c':''}"></u>`)}</span>`:''}<small>${lk||x.hint}</small></div>${done?`<em>${ICO.xong}</em>`:lk?`<em>${ICO.gio}</em>`:pr+1>=x.need?xuNut(x.coin,`data-so="ky" data-p="${per}" data-v="${x.id}"`,x.egg?eggSVG(x.egg):''):`<button class="nhan26 dem" data-so="ky" data-p="${per}" data-v="${x.id}" aria-label="Ghi nhận hôm nay">+1</button>`}</div>` };
    return [L.slice(0,3).map(H).join(''),L.slice(3).map(H).join('')+`<p class="ghi26">${W?'Đặt lại vào thứ Hai.':'Đặt lại vào ngày 1.'} Mỗi việc ghi tối đa một lần một ngày.</p>`];
  },
  w(){ return TRANG.ky('W') }, m(){ return TRANG.ky('M') },
  e(){
    const st=encState(), H=e=>{ const done=st.done.includes(e.id), p=encProgress(e), lo=done||p/e.goal>=DB.encRevealAt; return `<div class="dong26 nho ${done?'xong':lo?'':'khoa'}"><i>${done||lo?boxArt(e.box,1):ICO.o_khoa}</i><div><b>${done?e.t:lo?e.hint:'? ? ?'}</b>${done?'':vach(lo?p:0,e.goal,'#8a6ad0')}</div>${done?`<em>${ICO.xong}</em>`:lo?`<small>${p}/${e.goal}</small>`:''}</div>` };
    return [DB.encounters.slice(0,6).map(H).join(''),(st.boxes.length?`<div class="hop26">${st.boxes.slice(0,5).map((k,i)=>`<button data-so="hop" data-v="${i}" aria-label="Mở ${DB.box[k].name}">${boxArt(k,1)}</button>`).join('')}</div>`:'')+DB.encounters.slice(6).map(H).join('')];
  }
};
const svgPetNho=p=>{ const k='c'+p.id+p.stage+p.form; return anhSo[k]||(anhSo[k]=svgImg(petSVG(dangMau(p),'ok','ch'),200,200)) };
/* ---------- mở sổ, lật trang ---------- */
function soVe(lat){
  $q('.so25').classList.toggle('bang39',SO.loai==='hang'); if(SO.loai==='hang') return veHang();
  const e=$q('.so25'), T_=TABSO[SO.loai], c=choNhan(), P=TRANG[SO.tab](), bao={kyn:S.kyMoi>0&&SO.tab!=='kyn',tt:c.tt,hanh:c.hanh,e:c.e,...(SO.loai==='viec'?nvBao():{})}, oT=k=>SO.tab===k||(k==='d'&&(SO.tab==='w'||SO.tab==='m'));
  if(!lat&&e.querySelector('.trang26')){ const Q=e.querySelectorAll('.trang26>div'); [0,1].forEach(i=>{ const y=Q[i].scrollTop; Q[i].innerHTML=P[i]; Q[i].scrollTop=y }); e.querySelector('.xu26').innerHTML=ITEM.coin+S.coin; T_.forEach(t=>e.querySelector(`[data-so=tab][data-v=${t[0]}]`).classList.toggle('bao26',!!bao[t[0]])); return }
  e.innerHTML=`<div class="tab26"><button data-so="ve" class="ve26" aria-label="Về nhà">${ICO.lui}</button>${T_.map(t=>`<button data-so="tab" data-v="${t[0]}" class="${oT(t[0])?'on':''} ${bao[t[0]]?'bao26':''}" aria-label="${t[2]}">${ICO[t[1]]}<b>${t[2]}</b></button>`).join('')}<span class="xu26">${ITEM.coin}${S.coin}</span></div><div class="quyen26"><div class="trang26 t"><div>${P[0]}</div></div><div class="trang26 phai ${lat?'lat':''}"><div>${P[1]}</div></div>${lat?'<div class="to_lat"></div>':''}<div class="gay26"></div></div>`;
}
function soMo(loai){ SO.on=true; SO.loai=loai; Object.values(MINE).forEach(p=>{ S.dex[dexKey(p)]=1; if(!S.rar[p.species]) noteRarity(p) }); ngayMoi(); kyNgo(); const c=choNhan(); benhNay(); SO.tab=loai==='sotc'?(SO.tab==='bc'?'bc':'tc'):loai==='hang'?(TABSO.hang.some(t=>t[0]===SO.tab)?SO.tab:TABSO.hang[0][0]):loai==='kn'?(TABSO.kn.some(t=>t[0]===SO.tab)?SO.tab:'skill'):loai==='cho'?(TABSO.cho.some(t=>t[0]===SO.tab)?SO.tab:'quan'):loai==='truyen'?(TABSO.truyen.some(t=>t[0]===SO.tab)?SO.tab:'ct'):loai==='so'?(TABSO.so.some(t=>t[0]===SO.tab)?SO.tab:'pet'):c.e?'e':nvTab(); if(SO.tab==='pet') SO.sp=me; SO.xoa=0; $q('.so25').classList.toggle('cho27',loai==='cho'); root.classList.add('moso'); wipe(); bushes=[]; for(const k of ['A','B']) U[k].el.style.display='none'; soVe(1); S_('nav') }
function xuBay(b,txt){ const r=b.getBoundingClientRect(), d=document.createElement('div'); d.className='bay26'; d.innerHTML=ITEM.coin+txt; d.style.left=r.left+r.width/2+'px'; d.style.top=r.top+'px'; $q('.so25').append(d); setTimeout(()=>d.remove(),1000); S_('coin') }
function soBam(b){
  const {so:k,v,p}=b.dataset; if(k==='ve'){ setMode('home'); return } if(giaBam(b)||ngheBam(b)||hangBam(b)||tinhBam(b)||tiemBam(b)||truyenBam(b)||thuBam(b)||nvBam(b)) return; if(k!=='xoa') SO.xoa=0; SO.xu0=S.coin;
  if(k==='tab'){ if(SO.tab===v) return; SO.tab=v; SO.sel=''; if(v==='khoe') benhNay(); S_('nav'); soVe(1); if(SO.loai==='hang') tai39(); return }
  if(k==='sp'){ SO.sp=v; SO.sel=''; S_('tap') } else if(k==='sel'){ SO.sel=v; S_('tap') } else if(k==='vi'){ SO.vi=v; SO.ly=''; S_('tap') } else if(k==='ly'){ SO.ly=v; S_('tap') } else if(k==='vung'){ SO.vung=v; S_('tap') }
  else if(k==='tt'||k==='viec'||k==='ky'||k==='hanh'){ const c0=S.coin; if(k==='tt') claimAch(v,+b.dataset.n); if(k==='viec') claim(v); if(k==='ky') bumpQuest(p,v); if(k==='hanh') journeyClaim(+v); xuBay(b,S.coin>c0?'+'+(S.coin-c0):''); kyNgo() }
  else if(k==='nuoi'){ const x=(S.stash||[]).find(q=>q.id===v)||Object.values(MINE).find(q=>q.id===v); if(!x) return; const cu=MINE[x.species]; if(cu!==x){ S.stash=S.stash.filter(q=>q!==x); if(cu) S.stash.push(cu); MINE[x.species]=x } if(!x.equipped||!x.equipped.length){ try{ refreshSkills(x) }catch(_){} } me=x.species; S.pet=x; LUU.ban=true; S_('levelup') }
  else if(['mua','bay','treo','xem'].includes(k)){ choBam(k,v); if(k==='xem') return; if(k==='mua'&&S.coin<+SO.xu0) xuBay(b,'−'+(SO.xu0-S.coin)) }
  else if(k==='hop'){ moHop(+v); return }
  else if(k==='xoa'){ if(!SO.xoa){ SO.xoa=1; S_('nav') } else { LUU.xoa=true; try{ localStorage.removeItem(LUU.khoa) }catch(_){} location.reload(); return } }
  soVe();
}
/* mở hộp bí ẩn: hộp lắc, bật nắp, quà bay ra */
function moHop(i){ const st=encState(), kind=st.boxes[i]; if(!kind) return; st.boxes.splice(i,1); const L=rollBox(kind), d=document.createElement('div'); d.className='mohop26'; d.innerHTML=`<button data-so="dong" aria-label="Nhận quà"><div class="h26">${boxArt(kind)}</div><div class="q26">${L.map((q,j)=>`<span style="--d:${.75+j*.14}s"><i>${q.ic}</i><b>${q.q}</b></span>`).join('')}</div></button>`; $q('.so25').append(d); S_('mem'); setTimeout(()=>S_('levelup'),720); const an=anRoi(kind); d.onclick=ev=>{ ev.stopPropagation(); d.remove(); an?anHien(an):soVe() }; LUU.ban=true }
