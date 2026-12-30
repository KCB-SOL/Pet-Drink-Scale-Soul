/* ==========================================================
   CÔNG THỨC SÁT THỰC TẾ (anh Minh duyệt bảng 30/12/2026): thêm 9 nguyên liệu mua ở quầy, sửa 41 trong 42 món.
   Chỉ công thức phổ thông, không có định lượng của quán nào. Mã món, nhóm vị, chỉ số cộng và giá bán lẻ gợi ý giữ nguyên,
   nên bản lưu và trận đấu không đổi. Giá vốn thật: đơn giá thư viện nguyên liệu 12/2026, trái tươi là ước chừng.
   ========================================================== */
const CT_MOI=false; /* bật cùng lúc với LY_MOI ở uong25.js, cho bản cập nhật đầu tháng 1 */
const CT50={ /* id:[nguyên liệu trong game, ml, công thức thật, giá vốn, tên mới] */
  ca_phe_muoi:[{robusta:1,cond:1,cream:1,salt:1,ice:1},300,"Cà phê phin đậm 40ml · sữa đặc 25ml · kem muối 50ml (kem tươi 45ml + muối 0.6g) · đá 140g",12500],
  tra_dao_cam_sa:[{hongtra:1,dao:1,orange:1,sa:1,syrup:1,ice:1},450,"Hồng trà 150ml · syrup đào 25ml · nước cam 20ml · đào miếng 40g · sả 1 cây · đá 150g",7500],
  sua_tuoi_tcdd:[{milk:2,boba:1,duongden:1,ice:1},450,"Sữa tươi 180ml · đường đen 30ml · trân châu 70g · đá 130g",11000],
  matcha_latte:[{green:2,milk:1,ice:1},350,"Matcha 4g · nước 80°C 50ml · sữa tươi 130ml · đá 130g · đường tuỳ khách",7500],
  sinhto_bo:[{bo:2,milk:1,cond:1,ice:1},400,"Bơ chín 120g · sữa tươi 100ml · sữa đặc 30ml · đá 120g, xay mịn",13000],
  atiso_nong:[{atiso:2,ginger:1,matong:1},300,"Trà atisô khô 6g · gừng 4g · mật ong 15ml · nước sôi 250ml, hãm 7 phút",5000,"Trà Atisô Đà Lạt Nóng"],
  cam_muoi:[{orange:2,salt:1,ice:1},350,"Cam vắt 170ml · đường nước 10ml · muối 0.5g · đá 130g",10500],
  chanh_sa:[{lemon:1,sa:1,matong:1,ice:1},400,"Cốt chanh 25ml · sả 2 tép · mật ong 25ml · nước 160ml · đá 150g",7000],
  espresso_tonic:[{arabica:1,soda:1,ice:1},300,"Espresso 36ml · tonic 130ml · đá 110g, rót tonic trước",12500],
  dau_chanh:[{berry:2,lemon:1,sugar:1,ice:1},450,"Dâu 80g · cốt chanh 15ml · đường nước 25ml · nước 60ml · đá 200g, xay",12500],
  robusta_da:[{robusta:2,sugar:1,ice:1},250,"Cà phê phin 40ml · đường nước 10ml · đá 150g",4500],
  cacao_nguyen:[{cacao:2,sugar:1},250,"Bột cacao 12g · nước nóng 210ml · đường 10g",2500],
  bac_xiu:[{robusta:1,cond:1,milk:1,ice:1},300,"Cà phê phin 30ml · sữa đặc 25ml · sữa tươi 100ml · đá 130g",8500,"Bạc Xỉu"],
  oolong_sua:[{oolong:2,milk:1,cond:1,ice:1},400,"Trà ô long đậm 150ml · sữa tươi 50ml · sữa đặc 25ml · đá 150g",5500],
  tra_tran_chau:[{green:2,boba:1,sugar:1,ice:1},450,"Trà xanh 180ml · đường nước 20ml · trân châu 60g · đá 150g",3500],
  hojicha_da:[{green:2,sugar:1,ice:1},350,"Hojicha 8g · nước 100°C 180ml, hãm 1 phút · đường nước 10ml · đá 140g",3500],
  sua_chua_dau:[{suachua:1,berry:2,cond:1,ice:1},400,"Sữa chua 100g · dâu 70g · sữa đặc 20ml · đá 150g",16500],
  cacao_kem:[{cacao:1,milk:1,cream:1,sugar:1,ice:1},400,"Bột cacao 12g · sữa tươi 180ml · đường 12g · kem tươi 40ml · đá 110g",15000],
  bac_ha_soda:[{mint:1,lemon:1,soda:1,syrup:1,ice:1},400,"Soda 170ml · syrup bạc hà 20ml · cốt chanh 15ml · đá 150g",8500],
  mojito:[{mint:1,lemon:1,sugar:1,soda:1,ice:1},400,"Bạc hà 10 lá · cốt chanh 25ml · đường nước 25ml · soda 120ml · đá 160g",7500],
  tra_bac_ha:[{green:1,mint:1,sugar:1,ice:1},400,"Trà xanh 180ml · bạc hà 6 lá · đường nước 15ml · đá 160g",2500],
  chanh_bac_ha:[{lemon:2,mint:1,sugar:1,ice:1},400,"Cốt chanh 30ml · bạc hà 6 lá · đường nước 25ml · nước 170ml · đá 150g",4000],
  gung_mat_ong:[{ginger:2,matong:1},300,"Gừng tươi 8g · mật ong 25ml · nước nóng 240ml; để dưới 60°C mới cho mật ong",4000],
  cacao_gung:[{cacao:1,ginger:1,milk:1,sugar:1,ice:1},350,"Bột cacao 10g hoà nước nóng 30ml · sữa tươi 130ml · nước gừng 10ml · đường 12g · đá 130g",8000],
  tra_gung_sa:[{green:1,ginger:1,sa:1,matong:1,ice:1},400,"Trà xanh 160ml · gừng 6g · sả 1 cây · mật ong 20ml · đá 140g",5000],
  ca_phe_gung:[{robusta:1,ginger:1,cond:1,ice:1},280,"Cà phê phin 35ml · nước gừng 10ml · sữa đặc 25ml · đá 140g",6000],
  bo_caphe:[{bo:2,robusta:1,cond:1,ice:1},350,"Bơ 90g · cà phê đậm 35ml · sữa đặc 25ml · sữa tươi 50ml · đá 110g",12500],
  kem_saurieng:[{saurieng:2,cream:1,cond:1,ice:1},300,"Cơm sầu riêng 70g · kem tươi 50ml · sữa đặc 20ml · đá 100g, xay",26500],
  saurieng_dua:[{saurieng:1,dua:2,cond:1,ice:1},400,"Cơm sầu riêng 50g · nước cốt dừa 50ml · nước dừa 100ml · sữa đặc 15ml · đá 140g",19500],
  tra_dao_moi:[{hongtra:1,dao:2,syrup:1,ice:1},400,"Hồng trà 160ml · đào ngâm 50g · syrup đào 25ml · đá 150g",6500],
  dao_soda:[{dao:2,soda:1,syrup:1,ice:1},400,"Đào xay 50g · syrup đào 20ml · soda 160ml · đá 150g",10000],
  hong_sua:[{hong:2,milk:1,cond:1,ice:1},350,"Hồng chín mềm 90g · sữa tươi 110ml · sữa đặc 20ml · đá 120g",11000],
  tra_hong:[{oolong:1,hong:1,que:1,sugar:1,ice:1},400,"Trà ô long 180ml · hồng miếng 40g · quế 1 thanh · đường nước 15ml · đá 150g",6000],
  shan_moc:[{shan:2},250,"Trà shan tuyết 4g · nước 90°C 220ml",4000],
  shan_sua:[{shan:1,milk:1,sugar:1,ice:1},400,"Trà shan đậm 160ml · sữa tươi 50ml · đường nước 15ml · đá 150g",5000],
  dua_dam:[{dua:2,cond:1,boba:1,ice:1},400,"Cùi dừa non 50g · nước dừa 70ml · nước cốt dừa 50ml · sữa đặc 20ml · trân châu 40g · đá bào 140g",11500],
  dua_caphe:[{robusta:1,dua:1,cond:1,ice:1},400,"Cà phê đậm 30ml · nước cốt dừa 70ml · sữa đặc 35ml · đá xay 200g",11000],
  sinhto_xoai:[{xoai:2,milk:1,cond:1,ice:1},400,"Xoài chín 130g · sữa tươi 70ml · sữa đặc 25ml · đá 130g, xay mịn",11000],
  xoai_muoi:[{xoai:2,salt:1,ot:1,sugar:1,ice:1},400,"Xoài xanh 100g · muối ớt 2g · đường nước 20ml · nước 110ml · đá 130g",4500],
  buoi_matong:[{green:1,buoi:2,matong:1,ice:1},400,"Trà xanh 150ml · tép bưởi 60g · mật ong 25ml · đá 150g",9000],
  buoi_soda:[{buoi:2,soda:1,syrup:1,ice:1},400,"Nước bưởi hồng 60ml · syrup 20ml · soda 160ml · đá 150g",12500],
  atiso_do:[{bupgiam:2,matong:1,ice:1},400,"Hoa atisô đỏ khô 5g · nước nóng 180ml, hãm 8 phút · mật ong 25ml · đá 150g",5500]
};
const MAT50=[['hongtra','Hồng trà',30,'chát'],['sa','Sả',20,'thơm'],['matong','Mật ong',45,'ngọt'],['soda','Soda, tonic',35,'sủi'],['suachua','Sữa chua',45,'chua'],['duongden','Đường đen',35,'ngọt'],['bupgiam','Hoa atisô đỏ khô',40,'chua'],['que','Quế',20,'ấm'],['ot','Ớt bột',15,'cay']];
if(CT_MOI){
  MAT50.forEach(([id,name,cost,tag])=>{ const m={id,name,cost,tag}; DB.mats.push(m); DB.matById[id]=m });
  Object.entries(CT50).forEach(([id,[mats,ml,dl,von,ten]])=>{ const r=DB.recipeById[id]; r.mats=mats; r.real={...r.real,ml,dl,von}; if(ten) r.name=ten });
  Object.assign(GOCT,{
    hongtra:['Hồng trà','Cùng một loài cây với trà xanh, khác ở chỗ lá được vò rồi để oxy hoá kỹ nên nước đỏ nâu. Nền quen của trà đào, trà sữa.'],
    sa:['Sả','Cây họ lúa, quen thuộc ở Đông Nam Á. Thơm mùi chanh nhờ tinh dầu citral, đập dập khúc gốc trắng là dậy mùi.'],
    matong:['Mật ong','Ong lấy mật hoa rồi quạt cho bớt nước. Chờ ly nguội dưới 60 độ hãy cho vào thì còn giữ được mùi hoa.'],
    soda:['Soda, tonic','Nước nén khí CO2 nên sủi. Tonic có thêm quinine và đường, hơi đắng, hợp với espresso. Rót nhẹ, khuấy ít để giữ ga.'],
    suachua:['Sữa chua','Sữa ủ với vi khuẩn lactic, đường trong sữa hoá chua và đạm đông lại. Chua dịu nên đi với dâu rất vừa.'],
    duongden:['Đường đen','Đường mía còn giữ mật nên nâu sẫm và thơm. Nấu tới khi sánh thì mới bám thành vệt trên ly.'],
    bupgiam:['Hoa atisô đỏ khô','Là đài hoa bụp giấm, họ hàng với dâm bụt, khác hẳn cây atisô Đà Lạt. Nước đỏ tươi và chua tự nhiên.'],
    que:['Quế','Vỏ khô của cây quế. Văn Yên và Trà My là hai vùng quế lâu đời. Ngâm cả thanh thì nước thơm mà vẫn trong.'],
    ot:['Ớt bột','Quê ở châu Mỹ, theo thuyền buôn sang châu Á từ thế kỷ 16. Cay là cảm giác nóng do capsaicin, không phải một vị.']
  });
  const O='stroke="#5a2c18" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"', v=s=>`<svg viewBox="0 0 32 32">${s}</svg>`;
  Object.assign(VE,{
    hongtra:v(`<path d="M4 13h20q1 14-10 14T4 13z" fill="#fff8ea" ${O}/><path d="M24 15q5-1 4 4-1 4-6 4" fill="none" ${O}/><ellipse cx="14" cy="13" rx="10" ry="3.400" fill="#b8431c" ${O}/><path d="M9 12.600q3-1.200 6-.8" stroke="#f0a070" stroke-width="1.400" stroke-linecap="round" fill="none"/><path d="M10 7q-2-2 0-4M16 7q-2-2 0-4" stroke="#c9a88a" stroke-width="1.700" stroke-linecap="round" fill="none"/>`),
    sa:v(`<path d="M12 29Q9 18 5 5q8 4 10 13 0-9 5-15 3 8 0 16 3-7 8-9-1 10-8 19z" fill="#8fc04e" ${O}/><path d="M12 29q-1-6-2-10 6 3 10 0 0 5-1 10z" fill="#f6f2cc" ${O}/><path d="M15 29V20M8 9q3 4 5 9M21 8q0 6-2 10" stroke="#5f8f2c" stroke-width="1.200" fill="none"/>`),
    matong:v(`<path d="M7 9h18q3 9 0 19-9 3-18 0-3-10 0-19z" fill="#ffb52e" ${O}/><path d="M6 4h20v5H6z" fill="#e8583c" ${O}/><path d="M6 14q10 3 20 0v9q-10 3-20 0z" fill="#fff4dc"/><path d="M16 14.800l3.600 2v4l-3.600 2-3.600-2v-4z" fill="#ffc94a" ${O}/><path d="M9 12v1" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`),
    soda:v(`<path d="M9 5h14l2 4v17l-2 3H9l-2-3V9z" fill="#7fcfe8" ${O}/><path d="M9 5h14M7 9h18M7 26h18" ${O}/><path d="M7 14q9-4 18 0v7q-9 4-18 0z" fill="#fff"/><circle cx="12" cy="17.500" r="2" fill="#5fb2e8"/><circle cx="17.500" cy="16" r="1.500" fill="#5fb2e8"/><circle cx="20" cy="19.500" r="1.800" fill="#5fb2e8"/><path d="M14 5q2-3 5 0" fill="none" ${O}/>`),
    suachua:v(`<path d="M6 11h20l-3 18H9z" fill="#fff" ${O}/><path d="M7 17q9 3 18 0l-1.200 7q-8 3-15.600 0z" fill="#8ac6f0"/><path d="M4 11q-1-5 6-5 1-4 7-3 5 0 5 4 7 0 6 4-12 4-24 0z" fill="#fffdf4" ${O}/><path d="M10 9q4 1.500 8-1" stroke="#dccfb4" stroke-width="1.500" stroke-linecap="round" fill="none"/>`),
    duongden:v(`<path d="M4 15l8-4 8 4v9l-8 4-8-4zM15 8l6-3 7 3v9l-7 3-1-.5V15l-5-2.500z" fill="#8a4a1c" ${O}/><path d="M4 15l8 4 8-4-8-4z" fill="#b8702e"/><path d="M15 8l6 3 7-3-7-3z" fill="#b8702e"/><path d="M4 15l8 4 8-4M12 19v9M15 8l6 3 7-3" fill="none" ${O}/>`),
    bupgiam:v(`<path d="M16 30v-6" ${O}/>${[-62,62,-32,32,0].map((a,i)=>`<path d="M16 25Q8 16 16 4q8 12 0 21z" fill="${i>3?'#e8486a':i%2?'#c02a4a':'#d23a5a'}" transform="rotate(${a} 16 24)" ${O}/>`).join('')}<path d="M10 24q6 5 12 0-6-4-12 0z" fill="#8a1c34" ${O}/>`),
    que:v(`<g transform="rotate(-38 16 16)"><path d="M3 9h26v7H3z" fill="#b8703a" ${O}/><path d="M3 16h26v7H3z" fill="#9a5426" ${O}/><path d="M3 9q-3 3.500 0 7 3-3.500 0-7zM3 16q-3 3.500 0 7 3-3.500 0-7z" fill="#5a2c18" ${O}/><path d="M9 12h9M22 12h3M10 19.500h5M19 19.500h6" stroke="#e0a468" stroke-width="1.400" stroke-linecap="round"/></g>`),
    ot:v(`<path d="M22 9q6 7-2 14T4 27q9-3 11-11 1-7 7-7z" fill="#e8382a" ${O}/><path d="M19 12q-2 2-2.500 6" stroke="#ffa08a" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M17 10q3-5 8-2 1 3-1 4-3-2-7-2z" fill="#5fae4a" ${O}/><path d="M23 7q0-4 4-5" fill="none" ${O}/>`)
  });
  /* mỗi quán nhận một lần, 3 phần mỗi thứ, để món đang bán không bị đứt nguyên liệu */
  const lt50=luuTick; luuTick=ms=>{ if(!S.ct50&&!S.dau){ S.ct50=1; S.mats=S.mats||{}; MAT50.forEach(([id])=>S.mats[id]=(S.mats[id]||0)+3); LUU.ban=true } return lt50(ms) };
}
