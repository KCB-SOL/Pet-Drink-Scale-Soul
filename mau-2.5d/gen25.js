/* ==========================================================
   SỐ ĐẶC ĐIỂM THEO ĐỘ HIẾM VÀ ĐIỂM LAI TẠO.
   Nở từ trứng: Thường 0-1, Ít gặp 1, Hiếm 1-2, Cực hiếm 2-3, Huyền thoại 3-4, Thần thoại luôn 4. Con lai nhận thêm từ bố mẹ, tối đa 5. Pet đã có giữ nguyên.
   Điểm lai chỉ chấm pet do ghép đôi, từ những thứ có sẵn khi sinh ra, nên lên cấp hay mặc đồ không làm điểm đổi. Cao nhất 1000.
   ========================================================== */
const TRAN50=5;
Object.entries({epic:[2,3],legendary:[3,4],mythic:[4,4]}).forEach(([k,v])=>DB.rarityById[k].traits=v);
{ const g=breedPair; breedPair=(a,b)=>{ const c=g(a,b); c.traits=c.traits.slice(0,TRAN50); return c } }
/* đặc điểm càng khó gặp càng nhiều điểm; bốn đặc điểm quý hiếm bằng điểm nhau */
const HIEM50={common:0,uncommon:20,rare:50,epic:90,legendary:140,mythic:200}, dd50=t=>t.w<1?100:t.w<2?80:t.w<4?45:30;
const tn50=p=>p.tn!=null?p.tn:Math.round(STATK.reduce((s,k)=>s+(p.dna.genes[k]||0),0)/6);
function diem50(p){
  const T=[...new Set(p.traits||[])].map(t=>DB.traitById[t]).filter(Boolean).slice(0,TRAN50), dep=T.filter(t=>t.kind==='look').length, o={dd:T.reduce((s,t)=>s+dd50(t),0),hi:HIEM50[p.rarity]||0,tn:tn50(p)*2,bo:(T.length>=5?120:T.length===4?50:0)+Math.max(0,dep-1)*20};
  o.tong=o.dd+o.hi+o.tn+o.bo; return o;
}
const conLai=()=>nhaPet().filter(p=>p&&p.parents&&p.dna&&p.dna.genes), nhat50=L=>L.map(p=>[p,diem50(p).tong]).sort((a,b)=>b[1]-a[1]||(a[0].born||0)-(b[0].born||0)).map(x=>x[0])[0]||null;
const thangVN=t=>new Date((t||0)+252e5).toISOString().slice(0,7);
const bangDiem50=(p,tong)=>{ const d=diem50(p); return `<div class="diem50">${[['Đặc điểm',d.dd],['Độ hiếm',d.hi],['Tiềm năng',d.tn],['Thưởng bộ',d.bo]].map(x=>`<span><i>${x[0]}</i><b>${x[1]}</b></span>`).join('')}<span class="to50"><i>Điểm lai</i><b>${tong==null?d.tong:tong}</b></span></div>` };
