/* ==========================================================
   CHẠM VÀO BÉ: hiện đặc điểm ngoại hình và gen (Bạch tạng, Hắc thể, Tai to...) kèm lời giải thích.
   Gen đột biến chỉ nói mơ hồ (lời ở tienhoa25.js), không nhắc nhánh bí ẩn.
   ========================================================== */
const LOAI48={look:['anh32','Ngoại hình'],stat:['cs_atk','Chỉ số'],care:['khoe','Chăm sóc'],rare:['gen','Quý hiếm']}, CS48={hp:'Máu',atk:'Công',def:'Thủ',spd:'Tốc độ',int:'Trí lực',luck:'May mắn'};
const dac48=p=>(p.traits||[]).map(t=>DB.traitById[t]).filter(Boolean);
const chip48=p=>`<p class="tt35">${dac48(p).map(t=>`<button data-be="${esc25(p.id)}" aria-label="${t.name}, xem giải thích">${t.name}</button>`).join('')}</p>`;
const loi48=t=>{ const l=viet(t.desc).replace(/Bond/g,'Gắn bó').replace(/LUCK/g,'May mắn').replace(/1 trait/g,'một đặc điểm').replace(/(\d+)h–(\d+)h/,'Từ $1 giờ đến $2 giờ'); const m=t.kind==='look'&&t.mod?Object.entries(t.mod).map(([k,v])=>`${CS48[k]} ${v>1?'+':'-'}${Math.round(Math.abs(v-1)*100)}%`).join(', '):''; return l+(m?` ${m}.`:'') };
function beXem(p){
  const L=dac48(p), T=(DB.stages.find(s=>s.id===p.stage)||{}).name||'', goc=p.spirit||p.model; S_('tap'); if(p===S.pet&&HM.on) hearts(U.A);
  hop(`<div class="be48"><div class="hinh48"><img src="${petTo(p,'happy')}" alt=""><h3>${esc25(p.name)}</h3><p>${DB.species[p.species]?DB.species[p.species].name:''}, ${T.toLowerCase()}, cấp ${p.level||1}</p><p>${(DB.rarityById[p.rarity]||{}).name||''}${!goc&&DB.persById[p.pers]?', '+DB.persById[p.pers].name.toLowerCase():''}</p>${coBang&&conLai().includes(p)?`<p class="cham50">${ICO.hang39}<b>${diem50(p).tong}</b> điểm lai</p>`:''}</div>
   <div class="ds48"><b>Đặc điểm riêng</b>${L.length?L.map(t=>`<div><i>${ICO[LOAI48[t.kind][0]]}</i><span><b>${t.name}</b><small>${LOAI48[t.kind][1]}</small><em>${loi48(t)}</em></span></div>`).join(''):'<p>Bé chưa có đặc điểm riêng. Các bé nở từ trứng hoặc ghép đôi có thể mang màu lạ, tai to, đuôi đôi.</p>'}</div></div><div class="cuoi34">${p===S.pet&&HM.on?'<button class="nut34" data-h="the48">Xem thẻ của bé</button>':'<button class="nut34" data-h="dong">Đóng</button>'}</div>`,'rong34');
}
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('#b25 [data-be]'); if(!b) return; e.stopPropagation(); e.preventDefault(); const p=[S.pet,...nhaPet()].find(x=>String(x.id)===b.dataset.be); if(p) beXem(p) },true);
VH.the48=()=>{ hopDong(true); VH.the() };
/* chạm trúng thân bé: lấy phần giữa người, chừa hai bên để vẫn chạm được đồ phía sau */
function chamBe(x,y){ const u=U.A, b=u.base.getBoundingClientRect(); if(!b.width||!u.pet) return false; const cx=b.left+b.width/2, d=u.sh.getBoundingClientRect(), y1=d.top+d.height/2, h=(u.h||100)*b.width/BOX; return Math.abs(x-cx)<b.width*.2&&y<y1&&y>y1-h*1.02 }
