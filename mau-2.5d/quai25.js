/* ==========================================================
   QUÁI TRÊN ĐƯỜNG: 24 con theo đúng tên trong DB.critters (sâu, mọt, nấm, chuột, sương...).
   Thân lấy của bộ hình gốc, gắn thêm râu, cánh, chân, mũ nấm, vỏ ốc. Vẽ phẳng, viền đậm như pet.
   [loài thân, sắc, đậm, sáng, bộ phận]
   ========================================================== */
const QUAI={
  'Mọt hạt':['beano',28,34,40,'chan rau'],'Sâu đục thân':['cacao',14,58,56,'chan rau gai'],'Nấm rỉ sắt':['milku',34,46,82,'mu'],'Chim ăn quả':['citrus',204,48,56,'canhchim mo'],
  'Rầy xanh':['matcha',96,56,56,'canh rau chan'],'Bọ xít muỗi':['beano',52,50,42,'canh vo2 rau chan'],'Nhện đỏ':['citrus',4,68,50,'nhen'],'Sương muối':['glacio',198,38,84,'bang'],
  'Muỗi vườn':['citrus',228,20,48,'canh voi chan rau'],'Ốc bươu':['milku',44,40,70,'oc rau'],'Chuột dừa':['beano',30,26,56,'tai duoi ria'],'Nước mặn':['matcha',186,58,58,'giot'],
  'Ruồi vàng':['citrus',44,84,56,'canh rau chan'],'Sâu vẽ bùa':['cacao',74,50,58,'chan rau gai'],'Rệp sáp':['milku',40,14,90,'bong chan'],'Nắng gắt':['citrus',22,92,58,'tia'],
  'Bọ trĩ':['cacao',62,62,46,'canh chan rau'],'Nấm mốc':['milku',150,18,74,'mu bong'],'Sương giá':['glacio',208,60,80,'bang'],'Chuột đồng':['beano',24,34,46,'tai duoi ria']
};
{ const K='stroke="#4a2114" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"', two=s=>s+`<g transform="scale(-1 1)">${s}</g>`;
  const B4={
    chan:()=>two(`<path d="M26 22l22-8 8 14M28 34l24 0 6 14M24 46l20 8 2 12" fill="none" stroke="#4a2114" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`),
    nhen:()=>two([[-30,-34,-10],[-12,-6,14],[10,16,40],[24,40,62]].map(a=>`<path d="M22 16L52 ${a[0]}L66 ${a[2]}" fill="none" stroke="#5a1414" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`).join('')),
    canh:()=>two(`<path d="M20 4Q44-58 78-34 84 6 24 18z" fill="#e8fbff" opacity=".88" ${K}/><path d="M26 6Q50-26 70-28M28 12Q54 0 72-10" stroke="#7fb8c8" stroke-width="2" fill="none"/><path d="M22 20Q58 14 64 38 42 50 22 32z" fill="#cfeef6" opacity=".88" ${K}/>`),
    canhchim:c=>two(`<path d="M26 14Q60-18 82-6 74 4 78 14 66 18 66 28 54 28 50 38 34 38 26 30z" fill="${c.dark}" ${K}/>`)+`<path d="M-8 52l-6 24 14-8 14 8-6-24z" fill="${c.dark}" ${K}/>`,
    gai:c=>[-26,-9,9,26].map(x=>`<path d="M${x-8} ${-22+Math.abs(x)*.5}l8-20 8 20z" fill="${c.dark}" ${K}/>`).join(''),
    oc:()=>`<circle cx="26" cy="2" r="40" fill="#b5703a" ${K}/><path d="M26 2q10-8 14 4 0 16-18 14-20-4-16-24 8-20 32-14 22 10 16 36" fill="none" stroke="#6a3a1c" stroke-width="5" stroke-linecap="round"/>`,
    tai:c=>two(`<circle cx="26" cy="-24" r="17" fill="${c.body}" ${K}/><circle cx="26" cy="-23" r="9.500" fill="#f2b0a8"/>`),
    duoi:()=>`<path d="M30 48Q74 60 66 26 62 10 76 6" fill="none" stroke="#4a2114" stroke-width="9" stroke-linecap="round"/><path d="M30 48Q74 60 66 26 62 10 76 6" fill="none" stroke="#e8a89c" stroke-width="4.500" stroke-linecap="round"/>`,
    tia:()=>times(12,i=>`<path d="M-9-44L0-68 9-44z" fill="${i%2?'#ffd24a':'#ff8a2a'}" ${K} transform="translate(0 18) rotate(${i*30})"/>`),
    bang:()=>[[-30,-14,-34],[-12,-26,-10],[10,-26,12],[30,-12,36]].map(a=>`<path d="M-9 12L-5-22 2-34 9-16 9 12z" fill="#dff6ff" ${K} transform="translate(${a[0]} ${a[1]}) rotate(${a[2]})"/><path d="M-3 8L0-26" stroke="#8fd0ee" stroke-width="3" transform="translate(${a[0]} ${a[1]}) rotate(${a[2]})"/>`).join(''),
    giot:c=>two(`<path d="M34 44q30-6 34 14-14 10-34-2z" fill="${c.body}" ${K}/>`)
  }, F4={
    rau:()=>two(`<path d="M9-14Q14-40 30-46" fill="none" stroke="#4a2114" stroke-width="4" stroke-linecap="round"/><circle cx="31" cy="-47" r="6" fill="#ffd24a" ${K}/>`),
    mu:c=>`<path d="M-54-2Q-54-54 0-56 54-54 54-2 28 10 0 6-28 10-54-2z" fill="hsl(18 66% 48%)" ${K}/><path d="M-46-8Q-42-44-6-50" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35" fill="none"/>${[[-28,-22,9],[4,-38,8],[30,-18,10],[-4,-12,6]].map(a=>el_(a[0],a[1],a[2],a[2]*.8,'#ffe9c4')).join('')}`,
    mo:()=>`<path d="M-10 22Q0 14 10 22L0 42z" fill="#ffb52e" ${K}/>`,
    voi:()=>`<path d="M0 22q2 18-6 34" stroke="#4a2114" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    ria:()=>two(`<path d="M10 24l26-6M10 28l26 4" stroke="#4a2114" stroke-width="2.200" stroke-linecap="round"/>`)+`<path d="M-5 32h10v9h-10z" fill="#fff" stroke="#4a2114" stroke-width="2"/><path d="M0 32v9" stroke="#4a2114" stroke-width="1.600"/>`,
    vo2:c=>`<path d="M-34 0Q0-40 34 0 0-14-34 0z" fill="${c.dark}" ${K}/>`,
    bong:()=>[[-34,30],[34,28],[-24,50],[24,52],[0,-22],[-28,-6],[28,-8]].map(a=>el_(a[0],a[1],11,10,'#fff','stroke="#cbb8a0" stroke-width="2"')).join('')
  };
  const e0=evoLayers, sp0=speciesParts;
  evoLayers=(p,behind)=>{ const q=p._quai&&QUAI[p._quai]; if(!q) return e0(p,behind); const c=petColors(p), P4=behind?B4:F4; let s=q[4].split(' ').map(k=>P4[k]?P4[k](c):'').join('');
    if(!behind){ const y=bodyOf(p).face.y; s+=two(`<path d="M6 ${y-9}L23 ${y-15}" stroke="#3a1710" stroke-width="5" stroke-linecap="round"/>`) } return s };
  speciesParts=(p,c)=>{ const r=sp0(p,c); return p._quai&&QUAI[p._quai]?{...r,ears:'',tail:''}:r };
}
/* sức quái dò theo pet của người chơi, như luật tháp và boss vùng */
function quaiFoe(name,k=.8){
  const q=QUAI[name]||QUAI['Mọt hạt'], p=khongDo(()=>tunePet(Math.round(petPower(S.pet)*k),{species:q[0],rarity:'common'}));
  const dich=petPower(p); p.name=name; p._quai=name; p.stage='adult'; p.form=null; p.traits=[]; p._he=Math.min(1,dich/(petPower(p)||1)); /* vẽ dáng trưởng thành nhưng sức giữ như đã dò: trước đây bé sơ sinh gặp quái mạnh gấp đôi mình */ Object.assign(p.dna,{hue:q[1],sat:q[2],light:q[3],pattern:0,size:1}); return p;
}
/* sức hai trận quái trên đường so với bé; và phần nới cho bé khi gặp boss vùng */
const QUAI_K=[.95,1.08], bossV=id=>id==='doitra'?1.75:1.4;
