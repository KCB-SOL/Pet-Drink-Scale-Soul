/* ==========================================================
   CÓ GÌ MỚI: vào game lần đầu sau mỗi bản cập nhật thì hiện một lần; xem lại trong Cài đặt.
   RA BẢN MỚI: tăng BANSO ở luu25.js, thêm một mục vào đầu BAN46. Ba nhóm: moi (tính năng), sk (sự kiện), sua (sửa lỗi).
   KHÔNG viết vào đây những thứ để người chơi tự khám phá: nhánh bí ẩn, món bí mật, khách đêm mưa, manh mối.
   ========================================================== */
const BE49=(q=>{ Object.assign(q.dna,{hue:46,sat:84,light:58,pattern:1,size:1.1,ear:1,tail:2}); q.stage='adult'; q.traits=[]; return q })(makePet({species:'citrus',rarity:'common'}));
const BAN46=[
  {v:'2.2.3',ngay:'2027-01', moi:[], sk:[], sua:['Cho bé ăn, tắm, chơi, ngủ, tập luyện không còn lướt qua trong chớp mắt sau khi đấu. Nút x2 giờ chỉ tăng tốc trận đấu và đường đi.']},
  {v:'2.2.2',ngay:'2027-01', moi:[[ICO.chonbe,'Hai phái có tên mới: Trí thành Thông Thái, Chiến thành Đấu Sĩ. Bé, chiêu và tiến trình giữ nguyên.']], sk:[], sua:[]},
  {v:'2.2.1',ngay:'2027-01',
   moi:[[ICO.chonbe,'Màn chọn bé vẽ mới: sáu nhà, mỗi nhà một vùng đất, và sáu lá cờ môn phái. Mở từ lò ấp lúc đặt trứng mới.'],
        [ICO.s1,'Bấm vào tên chiêu ở màn chọn phái để xem chiêu trên cả màn hình.']],
   sk:[], sua:['Trên iPhone và iPad, phần xem trước chiêu không còn tràn ra ngoài khung.']},
  {v:'2.2.0',ngay:'2027-01',
   moi:[[lySVG('tra_dao_cam_sa'),'Vẽ lại cả 42 món đồ uống, nhìn ly là biết bên trong có gì.'],
        [lySVG('sua_tuoi_tcdd'),'Công thức sát ngoài đời hơn: Trà Đào Cam Sả có trà, đào, cam và sả. Bấm vào món trong Sổ để xem lại trước khi pha.'],
        [veNL('sa'),'Cửa hàng thêm 9 nguyên liệu: hồng trà, sả, mật ong, soda, sữa chua, đường đen, hoa atisô đỏ khô, quế, ớt bột. Quán được tặng mỗi thứ 3 phần.']],
   sk:[], sua:['Hình các món trong trang nguyên liệu không còn bị cắt mất một phần.']},
  {v:'2.1.1',ngay:'2027-01',
   moi:[[eggSVG('golden'),'Trứng càng hiếm, bé nở ra càng nhiều đặc điểm: Cực hiếm 2 đến 3, Huyền thoại 3 đến 4, Thần thoại luôn có 4.'],
        [ICO.heart,'Ghép đôi khéo thì bé con nhận thêm đặc điểm của bố mẹ, nhiều nhất là 5.']],
   sk:[], sua:['Tai to và Đuôi đôi vẽ lại, nhìn rõ hơn. Các bé bạn đang nuôi giữ nguyên đặc điểm.']},
  {v:'2.1.0',ngay:'2027-01',
   moi:[[goiHat('orange'),'Vườn dễ trồng hơn: ô đang mở nằm phía trước, ô chờ mở nằm phía sau. Gói hạt ghi sẵn số giờ lớn.'],
        [ICO.gio,'Chạm vào cây đang lớn để xem còn bao lâu thì chín.'],
        [ICO.chan,'Chạm vào bé để xem đặc điểm riêng: bạch tạng, hắc thể, đuôi đôi và lời giải thích.'],
        [petSVG(BE49,'happy','ban49'),'Mỗi bé một hoa văn, dáng tai, dáng đuôi riêng. Bé bạn đang nuôi cũng có nét riêng của mình.'],
        [ICO.gop49,'Nút Góp ý, báo lỗi trong Cài đặt mở nhóm Zalo của game. Chơi vài ngày sẽ có lời nhắc sao lưu.'],
        [ICO.loa38,'Chỉnh riêng nhạc nền và âm hiệu ứng, kéo hết về trái là tắt.'],
        [ICO.luot34,'Vẽ lại hạt giống, hạt kinh nghiệm, vé, xu, thuốc, hộp quà, đồ nghề và thời trang.'],
        ...(MAYCHU?[[ICO.hang39,'Bảng xếp hạng giữa các quán: quán nhiều thành tựu nhất và pet khỏe nhất.']]:[])],
   sk:[], sua:['Thanh chọn hạt không còn che tên bé và luống đất.']},
  {v:'2.0.0',ngay:'2026-12',
   moi:[[ICO.home,'Bản 2.5D đầu tiên: tám phòng, vườn sau, phiêu lưu sáu vùng, tháp 110 tầng.'],[eggSVG('ancient'),'Tự chọn trứng muốn ấp. Thuốc ủ ấm chỉ tác dụng lên quả được chọn.']],sk:[],sua:[]}
];
const nhom46=(ic,t,L,f)=>L&&L.length?`<h4>${ic}${t}</h4><ul>${L.map(f).join('')}</ul>`:'', ban46=b=>nhom46(ICO.star,'Mới',b.moi,x=>`<li><i>${x[0]}</i><span>${x[1]}</span></li>`)+nhom46(ICO.tuoi34,'Sự kiện',b.sk,x=>`<li><i>${x[0]}</i><span>${x[1]}</span></li>`)+nhom46(ICO.sua36,'Đã sửa',b.sua,x=>`<li class="cham46"><span>${x}</span></li>`);
function banVe(het){ const L=het?BAN46:BAN46.slice(0,1); hop(`<h3>Có gì mới</h3><div class="ban46">${L.map(b=>`<p class="so46">Bản ${b.v}</p>${ban46(b)}`).join('')}</div><div class="cuoi34">${het||BAN46.length<2?'':'<button class="nut34 phu34" data-h="bancu">Các bản trước</button>'}<button class="nut34" data-h="dong">Vào chơi</button></div>`,'rong34') }
VH.banmoi=()=>{ S_('tap'); banVe() }; VH.bancu=()=>{ S_('tap'); banVe(true) };
function banXet(){ if(S.banXem===BANSO||fighting||S.dau||!ranh34()) return; S.banXem=BANSO; LUU.ban=true; S_('levelup'); banVe() }
/* đang chơi mà bản mới tải xong: mời mở lại, không tự tải lại trang */
if(PHAT&&navigator.serviceWorker&&navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange',async()=>{ if(LUU.moi46) return; /* trang đang mở đã là bản mới thì thôi */ try{ const t=await (await fetch('sw.js',{cache:'no-store'})).text(); if((t.match(/VER='([\d.]+)-/)||[])[1]===BANSO) return }catch(_){ return } LUU.moi46=1; XEP.push(()=>hop(`<h3>Có bản cập nhật</h3><div class="to34">${ICO.nhap38}</div><p>Mở lại game để dùng bản mới. Quán và các bé giữ nguyên.</p><div class="cuoi34"><button class="nut34 phu34" data-h="dong">Để sau</button><button class="nut34" data-h="molai46">Mở lại</button></div>`)) });
VH.molai46=()=>{ luuGhi(); location.reload() };
