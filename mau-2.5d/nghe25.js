/* ==========================================================
   CÂY KỸ NĂNG, SỨC KHOẺ, VÀ VIỆC CỦA PET Ở QUÁN. Luật của bản gốc:
   skill tự mở theo giai đoạn lớn, mang 3 ô (4 ô khi gắn bó 80, đời ba hoặc quà sổ sưu tầm), luôn giữ ít nhất 1;
   8 bệnh ở DB.disease, chữa bằng việc chăm (progressCure); 6 vị trí ở DB.shopRoles, hợp chỉ số thì lợi gấp 1,5.
   Bản gốc để hai lợi ích 'recipe' và 'trip' chưa nối vào đâu, nên ở đây Pha chế có cơ hội giữ lại ly sau trận,
   còn Giao hàng có cơ hội nhặt thêm một món ở mỗi điểm trên đường.
   ========================================================== */
Object.assign(ICO,{
  skill:v24(`<path d="M12 22V11" ${OSO} stroke-width="3.500"/><path d="M12 16L6 12M12 14l6-4" fill="none" ${OSO}/><circle cx="5" cy="10.500" r="3.600" fill="#5fb2e8" ${OSO}/><circle cx="19" cy="9" r="3.600" fill="#8fc49a" ${OSO}/><circle cx="12" cy="6" r="4.600" fill="#ffd24a" ${OSO}/><path d="M12 3.800l.8 1.500 1.600.2-1.200 1.100.3 1.700-1.500-.8-1.500.8.3-1.700-1.200-1.100 1.600-.2z" fill="#e8583c"/>`),
  khoe:v24(`<path d="M12 21Q2 14 2.500 8 3 3 8 3q3 0 4 3 1-3 4-3 5 0 5.500 5 .5 6-9.500 13z" fill="#ff5f7d" ${OSO}/><path d="M12 8v7M8.500 11.500h7" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>`),
  nvien:v24(`<path d="M5 21q0-7 7-7t7 7z" fill="#5f8fb8" ${OSO}/><path d="M9.500 14.500L10 21h4l.5-6.500z" fill="#fff4dc" ${OSO}/><circle cx="12" cy="9.500" r="4.500" fill="#e8b27a" ${OSO}/><path d="M6.500 7.500Q7 3 12 3t5.500 4.500z" fill="#e8583c" ${OSO}/><path d="M5.500 7.700h13" ${OSO}/>`),
  vt_cashier:v24(`<path d="M4 11h16v10H4z" fill="#c98a52" ${OSO}/><path d="M7 4h10v7H7z" fill="#8fd1e6" ${OSO}/><path d="M7 14.500h.1M11 14.500h.1M15 14.500h.1M7 17.500h.1M11 17.500h.1M15 17.500h.1" ${OSO} stroke-width="2.400"/><path d="M9.500 7.500h5" ${OSO}/>`),
  vt_server:v24(`<path d="M3 16q0-9 9-9t9 9z" fill="#dfe6ec" ${OSO}/><circle cx="12" cy="5.500" r="1.700" fill="#ffd24a" ${OSO}/><path d="M2 16.500h20l-2 3.500H4z" fill="#c98a52" ${OSO}/><path d="M7 13q1-3 4-3.500" stroke="#fff" stroke-width="1.800" fill="none" stroke-linecap="round"/>`),
  vt_shipper:v24(`<circle cx="5.500" cy="18" r="3.200" fill="#fff" ${OSO}/><circle cx="18.500" cy="18" r="3.200" fill="#fff" ${OSO}/><path d="M2 14q0-3 4-3h6l1 3h2V7h-2V5h4l2 9q-3 0-3.500 3.500H9Q9 14 5.500 14z" fill="#e8583c" ${OSO}/><path d="M2.500 4.500h7V11h-7z" fill="#ffd24a" ${OSO}/>`),
  vt_qc:v24(`<path d="M15 15l6 6" ${OSO} stroke-width="4"/><circle cx="10" cy="10" r="7.300" fill="#d8f0fa" ${OSO}/><path d="M6.500 10l2.500 2.500 4.500-5" fill="none" stroke="#3f9a4a" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>`),
  cs_int:v24(`<path d="M12 4Q8 1.500 6 5 2.500 5.500 3.500 9.500 1.500 13 5 15q0 5 4.500 4.500 2 1.500 2.500-.5zM12 4q4-2.500 6 1 3.500.5 2.500 4.500 2 3.500-1.500 5.500 0 5-4.500 4.500-2 1.500-2.500-.5z" fill="#ff9ab0" ${OSO}/><path d="M7 9q2 0 2 2M17 9q-2 0-2 2M8 15q0-2 2-2M16 15q0-2-2-2" fill="none" ${OSO} stroke-width="1.300"/>`),
  cs_spd:v24(`<path d="M8 3h7v8q6 2 6.500 6v3H7q0-9 1-17z" fill="#5fb2e8" ${OSO}/><path d="M7 20h14.500" ${OSO} stroke-width="3"/><path d="M1.500 8h4M1 12h4.500M1.500 16h4" ${OSO}/>`),
  cs_luck:v24(`<path d="M12 13q1 5 4 8" fill="none" ${OSO}/><path d="M12 12Q5 13 4 9t4-4q0-3 4-2 4-1 4 2 5 0 4 4t-8 3z" fill="#6fb84a" ${OSO}/><path d="M12 12V6M12 12L7 9M12 12l5-3" ${OSO} stroke-width="1.100"/>`),
  b_starving:v24(`<path d="M3 11h18q-1 9-9 9T3 11z" fill="#fff" ${OSO}/><path d="M2 11h20" ${OSO}/><path d="M9 7l6-4M9 3l6 4" stroke="#e8483f" stroke-width="2.200" stroke-linecap="round"/>`),
  b_cold:v24(`<circle cx="12" cy="11" r="8.500" fill="#cfe8f6" ${OSO}/><path d="M7.500 9.500h2.500M14 9.500h2.500" ${OSO}/><circle cx="12" cy="13" r="2.500" fill="#ff7a6a" ${OSO}/><path d="M12 15.500q3.500 4 0 6.500-3.500-2.500 0-6.500z" fill="#5fb2e8" ${OSO}/>`),
  b_infection:v24(`<circle cx="12" cy="12" r="8.500" fill="#c9b27a" ${OSO}/><circle cx="8.500" cy="10" r="1.700" fill="#e8483f"/><circle cx="14.500" cy="8.500" r="1.300" fill="#e8483f"/><circle cx="15" cy="14.500" r="2" fill="#e8483f"/><circle cx="9.500" cy="15.500" r="1.300" fill="#e8483f"/><path d="M1.500 5l3 2M22.500 5l-3 2M1.500 19l3-2M22.500 19l-3-2" ${OSO}/>`),
  b_burnout:v24(`<path d="M3 7h16v10H3z" fill="#fff" ${OSO}/><path d="M19 10h2.500v4H19z" fill="#5a2c18" ${OSO}/><path d="M5 9h3v6H5z" fill="#e8483f"/><path d="M13 8.500l-2.500 4h3L11.500 16" fill="none" stroke="#a89a8a" stroke-width="1.500"/>`),
  b_depressed:v24(`<path d="M6 13q-4 0-4-4t5-4q2-4 6-3t4 4q5 0 5 4t-4 3z" fill="#a9b6c6" ${OSO}/><path d="M7 16l-1 3M12 16l-1 5M17 16l-1 3" stroke="#4f9ad0" stroke-width="2.200" stroke-linecap="round"/>`),
  b_indigestion:v24(`<circle cx="12" cy="13" r="9" fill="#ffcf8a" ${OSO}/><path d="M8 13q2-3 4 0t4 0M8 16.500q2-3 4 0t4 0" fill="none" stroke="#c25a3c" stroke-width="1.700"/><path d="M9 3q-1-1.500 0-2.500M15 3q-1-1.500 0-2.500" ${OSO}/>`),
  b_fever:v24(`<path d="M9.500 14V4.500a2.500 2.500 0 015 0V14a5 5 0 11-5 0z" fill="#fff" ${OSO}/><circle cx="12" cy="18" r="3" fill="#e8483f"/><path d="M12 18V7" stroke="#e8483f" stroke-width="2.200"/><path d="M17.500 5h3M17.500 9h3" ${OSO}/>`),
  b_melting:v24(`<path d="M3 20q0-3 4-3 0-13 5-14 5 1 5 14 4 0 4 3 0 2-9 2t-9-2z" fill="#aee4fa" ${OSO}/><path d="M8 7q-3 2-1 5M9.500 13v2" stroke="#fff" stroke-width="1.800" fill="none" stroke-linecap="round"/>`)
});
const VTIC={barista:'counter',cashier:'vt_cashier',server:'vt_server',manager:'viec',shipper:'vt_shipper',qc:'vt_qc'}, CSIC={int:'cs_int',spd:'cs_spd',def:'giap',luck:'cs_luck'}, CSTEN={int:'Trí lực',spd:'Tốc độ',def:'Thủ',luck:'May mắn'};
const CHUA={feed:'kitchen',sleep:'loft',clean:'wash',play:'play'}, NG={sel:'',vt:'barista',benh:'starving',nang:0};
TABSO.kn=[['skill','skill','Kỹ năng'],['khoe','khoe','Sức khoẻ']]; TABSO.cho.push(['nv','nvien','Nhân viên']);
/* ---------- cây kỹ năng ---------- */
const VITRI={chung:{0:[[50,86]],1:[[13,80],[31,68],[11,53],[29,45]],2:[[14,27]]},rieng:{1:[[87,80],[69,68],[89,55],[71,45],[88,33]],3:[[68,24],[85,12]]}};
/* cành mọc ra đúng chỗ có quả */
const CAYNEN=L=>`<svg class="nen28" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 96q50-8 100 0v4H0z" fill="#d9b98a"/><g fill="none" stroke="#8a5230" stroke-linecap="round"><path d="M50 97V16" stroke-width="5"/>${L.filter(v=>v[0]!==50).map(v=>`<path d="M50 ${v[1]+7}Q${(50+v[0])/2} ${v[1]+8} ${v[0]} ${v[1]}" stroke-width="2.200"/>`).join('')}</g><g fill="#6fae4a" opacity=".6">${L.filter(v=>v[0]!==50).map((v,i)=>{ const x=50+(v[0]-50)*.55, y=v[1]+6, d=v[0]<50?-1:1; return `<path d="M${x} ${y}q${4*d} -7 ${8*d} -4 ${-2*d} 7 ${-8*d} 4zM${x-6*d} ${y+1}q${4*d} 5 ${7*d} 3 ${-1*d} -5 ${-7*d} -3z"/>` }).join('')}</g></svg>`;
const viet=t=>t.replace(/SPD/g,'Tốc độ').replace(/DEF/g,'Thủ').replace(/ATK/g,'Công').replace(/INT/g,'Trí lực').replace(/HP/g,'máu').replace(/ < /g,' dưới ').replace(/ > /g,' trên ');
const skNut=(id,cls,at='')=>{ const s=DB.skillById[id]; return `<button class="qua28 ${tone(id)?'dk2':''} ${cls}" ${at} aria-label="${s.name}">${id==='tackle'?ICO.nam:glyphSVG(id)}</button>` };
TRANG.skill=()=>{
  const p=S.pet; learnable(p).forEach(s=>p.skills.includes(s.id)||p.skills.push(s.id)); if(!p.equipped.length) refreshSkills(p); const dem={}, n=skillSlots(p), evo=p.stage==='evo', cu=evo?chieu(p):null; if(!NG.sel||(NG.sel!=='ult'&&!AN[NG.sel]&&!learnableAll(p).includes(NG.sel))) NG.sel=p.equipped[0];
  const nut=s=>{ const g=s.species==='all'?'chung':'rieng', k=g+s.stage, v=(VITRI[g][s.stage]||[])[dem[k]=(dem[k]||0)]; dem[k]++; if(!v) return ''; canh.push(v); const co=p.skills.includes(s.id), mang=p.equipped.includes(s.id); return `<span style="left:${v[0]}%;top:${v[1]}%">${skNut(s.id,(co?'':'khoa')+(mang?' mang':'')+(NG.sel===s.id?' on':''),`data-so="sk" data-v="${s.id}"`)}${co?'':`<i>${ICO.o_khoa}</i>`}</span>` };
  const canh=[], qua=learnableAll(p).map(id=>nut(DB.skillById[id])).join(''), cay=`<div class="cay28">${CAYNEN(canh)}<span class="ngon28" style="left:50%;top:11%"><button class="qua28 ult28 ${evo?'':'khoa'} ${NG.sel==='ult'?'on':''}" data-so="sk" data-v="ult" aria-label="Chiêu cuối">${evo?ICO[cu.ic]:ICO.star}</button>${evo?'':`<i>${ICO.o_khoa}</i>`}</span>${qua}</div>`;
  const o=`<div class="o28">${times(4,i=>{ const id=p.equipped[i]; return i>=n?`<span class="qua28 trong khoa">${ICO.o_khoa}</span>`:id?skNut(id,(NG.sel===id?'on ':'')+(NG.doi?'doi28':''),`data-so="o" data-v="${i}"`):`<span class="qua28 trong">${ICO.plus||''}</span>` })}${anO(p)}</div>`; const an_=AN[NG.sel]&&anTrang(p);
  if(an_) return [an_[0],`<div class="dau28"><img src="${svgPetNho(p)}" alt="">${o}</div>${an_[1]}`];
  let ct; if(NG.sel==='ult'){ const u=evo&&ultOf(p); ct=evo?`<div class="huy28"><b class="vang">${ICO[cu.ic]}</b></div><h3>${cu.ten}</h3><p>Chiêu cuối của nhánh ${esc25(formName(p))}. Đầy nộ thì tung, luôn mang sẵn.</p><p>${u&&viet(u.desc||'')||''}</p>`:`<h3>Chiêu cuối</h3><p>Mở khi ${esc25(p.name)} tiến hoá. Mỗi nhánh một chiêu riêng.</p>` }
  else { const s=DB.skillById[NG.sel], co=p.skills.includes(s.id), mang=p.equipped.includes(s.id), day=p.equipped.length>=n;
    ct=`<div class="huy28"><b class="${tone(s.id)?'dk2':''}">${s.id==='tackle'?ICO.nam:glyphSVG(s.id)}</b></div><h3>${s.name}</h3><div class="so28">${s.pow>0?`<b>${ICO.swords}${Math.round(s.pow*100)}%</b>`:`<b>${ICO[s.type==='heal'?'heart':'giap']}${s.type==='heal'?'Hồi phục':s.type==='debuff'?'Làm yếu':'Trợ lực'}</b>`}<b>${ICO.gym}${s.cost||0}</b></div><p>${viet(s.desc)}</p><div class="cuoi27">${!co?`<p class="mo28">${ICO.o_khoa}Mở ở giai đoạn ${DB.stages[s.stage].name}</p>`:mang?`<button class="nhan26 dem" data-so="thao" data-v="${s.id}" ${p.equipped.length>1?'':'disabled'}>Cất đi</button>`:NG.doi?`<p class="mo28">Chạm ô muốn thay</p>`:`<button class="nhan26" data-so="lap" data-v="${s.id}">${day?'Thay vào':'Mang theo'}</button>`}</div>` }
  return [cay,`<div class="dau28"><img src="${svgPetNho(p)}" alt="">${o}</div>${ct}`];
};
const learnableAll=p=>DB.skills.filter(s=>s.species==='all'||s.species===p.species).map(s=>s.id);
/* ---------- sức khoẻ ---------- */
const benhConLai=(p,a)=>{ const D=DB.diseaseById[a.id]; return D.cureAct==='wait'?Math.ceil(waitCureLeft(p,a))+' giờ':'' };
const chuaHinh=(D,a)=>`<span class="chua28">${ICO[CHUA[D.cureAct]||'gio']}${D.cureAct==='wait'?'':times(D.cureN,i=>`<u class="${a&&i<(a.prog||0)?'c':''}"></u>`)}</span>`;
function benhNay(){ const a=S.pet.ailments[0]; if(a) NG.benh=a.id }
TRANG.khoe=()=>{
  const p=S.pet, L=p.ailments, D=DB.diseaseById[NG.benh], CS=[['health','khoe'],['hunger','kitchen'],['energy','loft'],['happy','play'],['clean','wash'],['mental','cs_int']], TENCS={atk:'Công',def:'Thủ',spd:'Tốc độ',int:'Trí lực',hp:'Máu',all:'Mọi chỉ số'};
  const tr=`<div class="than28"><div class="to26"><img src="${petTo(p,L.length?'sick':p.care.health<40?'sad':'happy')}" alt="${esc25(p.name)}">${L.map(a=>`<i>${ICO['b_'+a.id]}</i>`).join('')}</div><div class="cs28">${CS.map(([k,ic])=>`<span>${ICO[ic]}${vach(p.care[k],100,p.care[k]<35?'#e8483f':p.care[k]<65?'#f0a02c':'#58b84e')}</span>`).join('')}</div></div>`
    +(L.length?L.map(a=>{ const d=DB.diseaseById[a.id]; return `<div class="dong26 benh"><i>${ICO['b_'+a.id]}</i><div><b>${d.name}</b>${chuaHinh(d,a)}</div>${d.cureAct==='wait'?`<em class="cho28">${ICO.gio}${benhConLai(p,a)}</em>`:`<button class="nhan26" data-so="chua" data-v="${d.cureAct}">Chữa</button>`}</div>` }).join(''):`<h3>${esc25(p.name)} khoẻ mạnh</h3>`);
  const ef=Object.entries(D.effect||{}).map(([k,v])=>`${TENCS[k]} −${Math.round((1-v)*100)}%`).concat(D.expMult?['Kinh nghiệm −50%']:[],D.feedMult?['Ăn chỉ no một nửa']:[],D.block?['Không rèn được']:[]);
  const ph=`<div class="luoi26 c b28">${DB.disease.map(d=>`<button data-so="benh" data-v="${d.id}" class="${NG.benh===d.id?'on':''} ${L.some(a=>a.id===d.id)?'dang28':''}" aria-label="${d.name}">${ICO['b_'+d.id]}</button>`).join('')}</div><h3>${D.name}</h3><p>${viet(D.trig)}</p><p class="mo28">${ef.join(' · ')}</p><p class="mo28">${chuaHinh(D)}${D.cure}</p><div class="cuoi27">${L.some(a=>a.id===D.id)?'':D.id==='melting'&&p.species!=='glacio'?`<p class="mo28">Chỉ Glacio mắc bệnh này</p>`:`<button class="nhan26 dem" data-so="mac" data-v="${D.id}">Mắc thử</button>`}</div>`;
  return [tr,ph];
};
/* sáu con đang chọn nằm ở MINE chứ không ở chuồng */
petById=id=>id?(S.pet.id===id?S.pet:khoPet().find(p=>p.id===id)||null):null;
/* ---------- nhân viên quán ---------- */
const NVO={qc:[13,53,1],barista:[33,53,1],cashier:[54,53,1],server:[20,98],manager:[49,98],shipper:[84,98]};
const QUANNEN=`<svg class="nen28" viewBox="0 0 400 300" preserveAspectRatio="none">${bx(0,0,400,215,0,'#e9b77e')+bx(0,120,400,95,0,'#c98a52')+times(14,i=>bx(i*30,120,3,95,0,'#a8653a'))+bx(0,215,400,85,0,'#d9a066')+times(5,i=>bx(0,215+i*18,400,2,0,'#b87d48'))+bx(20,22,80,50,6,'#3a2c26','stroke="#8a5230" stroke-width="5"')+times(3,i=>bx(32,34+i*12,[44,36,50][i],4,2,'#ffe9c0'))+bx(120,52,120,6,2,'#8a4f2a')+times(6,i=>bx(126+i*19,30,13,22,3,['#c93a3a','#6b8f3c','#5a3626','#e8b04a','#4f8fc4','#f3e6cf'][i]))+bx(286,40,94,175,6,'#8a4f2a')+bx(294,48,78,167,4,'#bfe4f2')+bx(331,48,4,167,0,'#8a4f2a')+bx(276,26,114,18,5,'#e8583c','stroke="#5a2c18" stroke-width="3"')}</svg>`;
const QUAYNEN=`<svg class="quay28" viewBox="0 0 400 300" preserveAspectRatio="none">${bx(10,152,250,66,5,'#a8653a','stroke="#5a2c18" stroke-width="3"')+bx(4,144,262,13,5,'#f3d6a6','stroke="#5a2c18" stroke-width="3"')+times(5,i=>bx(22+i*48,166,36,42,4,'#c07a48'))}</svg>`;
const nvLoi={recipe:v=>['counter',`${v} giữ lại ly sau trận`],coin:v=>[null,`+${v} xu khi bán và làm việc`],quest:v=>['viec',`+${v} thưởng nhiệm vụ`],decay:v=>['khoe',`Pet chính đói, mệt chậm hơn ${v}`],trip:v=>['map',`${v} nhặt thêm đồ khi phiêu lưu`],waste:v=>['rac',`Bớt ${v} rác, quán sạch hơn`]};
TRANG.nv=()=>{
  capQuan(); const st=shopState(), r=DB.shopRoleById[NG.vt], ch=petById(st.roles[r.id]), c=shopLvInfo(), n=shopLvNext(), rd=shopLvReady(), sat=shopSat().total, pc=v=>String(Math.round(v*1000)/10).replace('.',',')+'%';
  const o=q=>{ const p=petById(st.roles[q.id]), v=NVO[q.id]; return `<button class="cho28 ${NG.vt===q.id?'on':''}" style="left:${v[0]}%;top:${v[1]}%" data-so="vt" data-v="${q.id}" aria-label="${q.name}">${p?`<img src="${svgPetNho(p)}" alt="">`:`<s>${ICO.plus||'+'}</s>`}<i class="${roleMatch(q,p)?'hop':''}">${ICO[VTIC[q.id]]}</i></button>` };
  const tr=`<div class="quan28">${QUANNEN}${DB.shopRoles.filter(q=>NVO[q.id][2]).map(o).join('')}${QUAYNEN}${DB.shopRoles.filter(q=>!NVO[q.id][2]).map(o).join('')}</div><div class="cap28"><span>${ICO[sat>=60?'heart':'nguoi']}${vach(sat,100,sat>=60?'#58b84e':'#f0a02c')}<b>${sat}</b></span><span>${ICO.cho}${times(3,i=>`<u class="${i<c.lv?'c':''}"></u>`)}</span>${n?`<button class="nhan26 ${rd.ok?'':'dem'}" data-so="nang" ${rd.ok?'':'disabled'}>${NG.nang?'Chắc chưa?':ITEM.coin+n.cost}</button>`:''}</div>${n&&!rd.ok?`<small class="mo28">${n.name}: ${rd.why.replace('Cần chơi','chơi').replace('Cần','cần')}</small>`:''}`;
  const L=[S.pet,...khoPet()].filter(p=>!isAutoma(p)).map(p=>[p,effStats(p)[r.want]||0]).sort((a,b)=>b[1]-a[1]), [ic,tx]=nvLoi[r.perk.type](pc(ch?shopPerks()[r.perk.type]:r.perk.val));
  return [tr,`<div class="vt28"><i>${ICO[VTIC[r.id]]}</i><div><h3>${r.name}</h3><p>${ic?ICO[ic]:ITEM.coin}<span>${tx}</span></p></div></div><p class="mo28">${ICO[CSIC[r.want]]}<span>${CSTEN[r.want]} từ ${DB.shop.minStat}: lợi gấp rưỡi</span></p><div class="luoi26 nv28">${L.map(([p,v])=>{ const q=roleOf(p.id); return `<button data-so="nhanviec" data-v="${esc25(p.id)}" class="${q&&q.id===r.id?'on':''}" aria-label="${esc25(p.name)}"><img src="${svgPetNho(p)}" alt=""><em class="${v>=DB.shop.minStat?'hop':''}">${ICO[CSIC[r.want]]}${v}</em>${q&&q.id!==r.id?`<i>${ICO[VTIC[q.id]]}</i>`:''}</button>` }).join('')}</div>${r.id==='qc'&&Math.round(S.waste||0)>0?`<div class="cuoi27"><button class="nhan26 dem" data-so="rac" ${S.coin>=Math.round(S.waste)*DB.waste.cleanCost?'':'disabled'}>${ICO.rac}Dọn ${Math.round(S.waste)} rác ${ITEM.coin}${Math.round(S.waste)*DB.waste.cleanCost}</button></div>`:''}`];
};
function capQuan(){ DB.sellDrink.capDay=12+(shopLvInfo().cap||0) }
/* ---------- bấm trong sổ ---------- */
function ngheBam(b){
  const {so:k,v}=b.dataset, p=S.pet; if(k!=='nang') NG.nang=0; if(k!=='lap'&&k!=='o') NG.doi=false;
  if(anTrangBam(k,v)){}
  else if(k==='sk'){ NG.sel=v; S_('tap') }
  else if(k==='o'){ const i=+v; if(NG.doi){ p.equipped[i]=NG.sel; NG.doi=false; S_('levelup') } else { NG.sel=p.equipped[i]; S_('tap') } LUU.ban=true }
  else if(k==='lap'){ if(p.equipped.length>=skillSlots(p)){ NG.doi=true; S_('nav') } else { p.equipped.push(v); S_('levelup'); LUU.ban=true } }
  else if(k==='thao'){ if(p.equipped.length>1){ p.equipped=p.equipped.filter(x=>x!==v); S_('tap'); LUU.ban=true } }
  else if(k==='benh'){ NG.benh=v; S_('tap') }
  else if(k==='mac'){ if(!p.ailments.some(a=>a.id===v)){ p.ailments.push({id:v,since:Date.now(),prog:0}); if(v==='indigestion') p.lastFeed=Date.now(); LUU.ban=true; S_('lose') } }
  else if(k==='chua'){ const i=ZONES.findIndex(z=>z.id===CHUA[v]); setMode('home'); goRoom(i,true); return true }
  else if(k==='vt'){ NG.vt=v; S_('tap') }
  else if(k==='nhanviec'){ const st=shopState(), co=st.roles[NG.vt]===v; assignRole(NG.vt,v); LUU.ban=true; S_(co?'tap':'levelup') }
  else if(k==='nang'){ const n=shopLvNext(); if(!n||!shopLvReady().ok) return; if(!NG.nang){ NG.nang=1; S_('nav') } else { NG.nang=0; S.coin-=n.cost; S.shopLv=n.lv; capQuan(); LUU.ban=true; S_('levelup') } }
  else if(k==='rac'){ cleanWaste(); LUU.ban=true; S_('clean') }
  else return false;
  soVe(); return true;
}
/* ---------- ngoài nhà: thẻ bệnh, chặn việc, nhân viên đứng ở chỗ làm ---------- */
function benhThe(){
  let e=$q('.benh28'); if(!e){ e=document.createElement('button'); e.className='benh28'; $q('.gau').after(e); e.onclick=ev=>{ ev.stopPropagation(); try{ sndInit() }catch(_){} const D=DB.diseaseById[(S.pet.ailments[0]||{}).id]; if(!D||HM.busy) return; if(CHUA[D.cureAct]) goRoom(ZONES.findIndex(z=>z.id===CHUA[D.cureAct]),true); else { SO.tab='khoe'; setMode('kn') } } }
  const a=S.pet.ailments[0], D=a&&DB.diseaseById[a.id]; e.classList.toggle('co',!!D); if(D){ e.setAttribute('aria-label',D.name+': '+D.cure); e.innerHTML=`<i>${ICO['b_'+a.id]}</i><b>${D.name}</b>${chuaHinh(D,a)}${D.cureAct==='wait'?`<b>${benhConLai(S.pet,a)}</b>`:''}` }
}
function chanViec(k){
  const c=S.pet.care; if(ailmentBlocks(S.pet,k)) return ['loft','Phải ngủ đã']; if(k==='feed'&&S.coin<5||k==='clean'&&S.coin<3) return ['cho','Thiếu xu'];
  if(k==='play'&&c.energy<20||k==='train'&&c.energy<30) return ['loft','Mệt quá']; return null;
}
async function khongLam(q){ const u=U.A; S_('lose'); face(u,'sad'); add({k:'badge',x:u.x,y:-TRAY-u.h-124,z:u.z,img:pic(q[0]),s:58,life:900,follow:u}); num(u,q[1],'#ffe27a',30); for(let i=0;i<3;i++){ await tw(u,{rot:6},70); await tw(u,{rot:-6},70) } await tw(u,{rot:0},70); await sleep(700) }
/* bấm chăm xong: bệnh đỡ một nấc, hoặc khỏi hẳn */
function sauCham(tr){
  const p=S.pet, het=tr.filter(a=>!p.ailments.some(b=>b.id===a.id)), u=U.A;
  if(het.length){ S_('levelup'); num(u,'Khỏi rồi','#8ff08a',38); burst(mid(u),pic('heart'),14,280,26); sparks(mid(u),'#fff',16) } else if(tr.some(a=>{ const b=p.ailments.find(x=>x.id===a.id); return b&&(b.prog||0)>a.prog })){ num(u,'Đỡ rồi','#8ff08a',30) } benhThe();
}
function benhTick(ms){ if(!S.pet.ailments.length||HM.busy||BA.on) return; if((NG.t=(NG.t||0)+ms)<2300) return; NG.t=0; const u=U.A; add({img:pic('b_'+S.pet.ailments[0].id),x:u.x+44,y:-TRAY-u.h-6,z:u.z+20,vy:-34,s:40,life:1500,grow:1}) }
function nvDung(){
  const st=shopState(), i=ZONES.findIndex(z=>z.id==='counter'), j=ZONES.findIndex(z=>z.id==='street'), dong=['pourover','espresso','grinder','icemaker','gooseneck','blender'].filter(bayRoi).length>1, cao=dong?136:102, X={qc:[i,166,-190,cao],barista:[i,284,-190,cao],manager:[i,398,-190,cao],cashier:[i,508,-190,cao],server:[i,592,-40,0],shipper:[j,232,30,20]};
  DB.shopRoles.forEach((r,n)=>{ const p=petById(st.roles[r.id]); if(!p||p===S.pet) return; const [zi,x,z,y]=X[r.id], s=r.id==='shipper'?120:134; host=HM.rm[zi]; if(r.id==='shipper') bill(ICO.vt_shipper.replace('<svg ','<svg width="150" height="150" '),150,150,zi*RW+x,z-6,0,'nvl28'); const e=imb(petTo(p,'happy'),s,s,zi*RW+x-(r.id==='shipper'?4:0),z,y+(r.id==='shipper'?34:0)-s*.1,'nvl28'); e.firstElementChild.style.animationDelay=-n*.37+'s'; bill(V(40,40,el_(20,20,18,18,'#fff4dc','stroke="#5a2c18" stroke-width="3"')+`<svg x="8" y="8" width="24" height="24" viewBox="0 0 24 24">${inner(ICO[VTIC[r.id]])}</svg>`),40,40,zi*RW+x+44,z+4,y+(r.id==='shipper'?34:0)+4) }); host=null;
}
