/* ==========================================================
   CHUYỆN VÙNG: AM-00 kể về đất và cây (DB.maps của bản gốc), pet bản địa kể tiếp 5 đoạn ngắn theo số chuyến,
   nhặt được nguyên liệu mới thì có thẻ nguồn gốc. Nghe rồi thì xem lại trong Sổ, trang Tri thức.
   ========================================================== */
/* mỗi đoạn: [bản địa, bé, bản địa]; đoạn 1 ở chuyến đầu, các đoạn sau mở theo số chuyến */
const DOAN=[0,2,5,9,14], KEV={
  caonguyen:[
    ['Khách à? Coi chừng dép, đất đỏ ở đây bám một lần là nhớ cả đời.','Mình đi tìm hạt cho quán.','Vậy đi tới chỗ sân phơi. Hạt ngon hay dở, nửa đời nó nằm ở cái sân đó.'],
    ['Lại gặp. Người ta bảo robusta là hạt rẻ tiền, cậu có tin không?','Quán mình pha phin toàn dùng nó.','Rẻ vì dễ trồng, đâu phải vì dở. Hái xanh hay hái chín mới ra chuyện.'],
    ['Năm nay nhà bên hái cả quả xanh cho nhanh. Xe tới cân, họ trả bằng giá hái chín.','Vậy ai còn muốn hái kỹ?','Người nào còn uống ly của chính mình. Cậu nhìn kỹ rổ nhé, đỏ hết mới lấy.'],
    ['Có gã vào xưởng xát, mang theo gói bột. Gã nói ba mươi giây là có cà phê.','Bột Hoà Tan. Mình gặp gã rồi.','Gã không sai về giờ giấc. Chỉ là trong gói đó không ai biết hạt lớn lên ở đâu.'],
    ['Cậu tới nhiều đến mức chó trong rẫy hết sủa. Tôi có việc nhờ.','Cứ nói đi.','Ghi tên rẫy này lên bảng ở quán. Một dòng phấn thôi, để người uống biết đường mà nhớ.']],
  doisuong:[
    ['Khẽ thôi. Sương chưa tan, quả còn đang ngủ.','Quả mà cũng ngủ à?','Ở trên cao cái gì cũng chậm. Chín chậm thì mới ngọt được lâu.'],
    ['Cậu nếm thử quả chín này đi. Vỏ mỏng, cơm ngọt như mật.','Ngọt vậy mà pha ra lại chua?','Chua sáng, như cắn miếng cam. Khách mới uống hay tưởng hỏng, cậu nhớ nói trước.'],
    ['Có xe từ dưới lên, chở hạt ở đâu tới, đóng vào bao in chữ Cầu Đất.','Vậy bao thật thì sao?','Nằm cạnh bao giả, giá như nhau. Không ai hỏi thì không ai biết.'],
    ['Nhà rang bảo mẻ hôm nay thơm lắm, đem pha ngay đi.','Ngay bây giờ hả?','Đợi vài hôm. Hạt vừa rang còn đầy hơi, nước chảy không đều. Vội là phí cả mùa.'],
    ['Tôi giữ cho cậu một bao, hái đúng tuần sương dày nhất.','Mình sẽ ghi rõ là của ai.','Ghi cả độ cao nữa. Người ta in tên thì dễ, đứng đây lúc năm giờ sáng mới khó.']],
  doitra:[
    ['Đứng thẳng lên, hái trà mà khom là chiều đau lưng.','Hái thế nào mới đúng?','Một tôm hai lá. Ngắt bằng đầu ngón tay, đừng bấm móng, lá dập là đỏ mép.'],
    ['Hỏi cậu một câu. Trà xanh với ô long, cây nào trồng khó hơn?','Ô long chứ gì?','Sai rồi. Cùng một loài cây. Khác nhau ở chỗ để lá nằm héo bao lâu rồi mới cho gặp lửa.'],
    ['Bữa trước có người pha trà của tôi bằng nước đang sôi sùng sục.','Rồi sao?','Họ nhăn mặt, bảo trà dở. Trà có tội gì đâu. Hạ xuống bảy mươi lăm độ là khác liền.'],
    ['Quán dưới phố đổi sang trà đóng chai hết rồi. Khỏi ủ, khỏi canh giờ.','Tiện thật mà.','Tiện. Nhưng khách tới quán đâu phải để uống thứ mua được ở tạp hoá.'],
    ['Gốc cổ thụ kia già hơn cả làng này. Năm nào cũng đâm búp mới.','Mình muốn pha nó cho khách.','Thì pha ít thôi, pha cho kỹ. Cây sống lâu là nhờ không ai hái cạn.']],
  mietvuon:[
    ['Xuống ghe đi, ở đây đi bộ là lội kênh đó.','Ca cao mọc ở đâu vậy?','Dưới tán dừa kìa. Quả đâm ra từ thân cây, nhìn lạ hen.'],
    ['Cậu bẻ thử hạt tươi coi. Ngọt ngọt chua chua, có thấy sô cô la đâu.','Không có thật.','Phải ủ mấy ngày cho nó lên men, rồi phơi, rồi rang. Bỏ khúc ủ là hỏng hết khúc sau.'],
    ['Hồi giá ca cao rớt, nhà nào cũng tính đốn vườn trồng cây khác.','Sao còn lại vườn này?','Ông chủ vườn nói đốn một buổi là xong, trồng lại mất mấy năm. Vậy là ráng.'],
    ['Có người mang lọ nước trong veo, nhỏ một giọt là thơm mùi dừa cả ghe.','Giống dừa thật không?','Giống tới mức tôi giật mình. Mà trái nào cũng y chang nhau thì đâu phải dừa.'],
    ['Lò ủ mẻ này là để phần quán cậu đó. Bảy ngày, đảo mấy lượt, tay ai cũng ám mùi men.','Mình pha sao cho xứng đây?','Đừng cho nhiều đường quá, để người ta còn nếm được mấy ngày đó.']],
  vuoncam:[
    ['Nhìn quả nào cũng muốn hái phải không? Khoan, bóp nhẹ thử đã.','Nặng tay thì sao?','Nặng quả là nhiều nước. Nặng tay là dập vỏ, để qua đêm hỏng cả rổ.'],
    ['Quả này vỏ còn xanh, cậu có chê không?','Xanh thì chắc chua lắm.','Nếm đi. Đêm không đủ lạnh thì vỏ không vàng, chứ ruột ngọt rồi. Đừng mua bằng mắt.'],
    ['Chòi ép có người mới, ép mạnh tay lắm, vắt kiệt không chừa giọt nào.','Vậy được nhiều nước hơn chứ?','Được thêm một ly, đắng cả bình. Vỏ với cùi mà nát thì vị đắng ra theo.'],
    ['Có xe bồn tới mua. Họ cô nước cam lại, chở đi xa rồi pha thêm nước vào.','Một thành bảy, mình nghe rồi.','Thứ bay mất trên đường không ai tính. Mà đó lại là thứ làm người ta nhắm mắt khi ngửi.'],
    ['Quả cuối vụ đây, để dành cho quán cậu.','Mình vắt trong ngày thôi.','Ừ, vắt trước mặt khách. Người ta thấy quả cam thì khỏi cần giải thích gì nữa.']],
  thunglung:[
    ['Kéo cửa nhà kính lại giùm, lạnh vào là tụi nhỏ co lá hết.','Dâu ở đây bé xíu.','Bé mà thơm. Cầm nhẹ thôi, dâu nhớ từng dấu tay đó.'],
    ['Cậu ngửi đi, ngay lúc này nè. Chiều là mùi đã khác rồi.','Nhanh vậy sao?','Dâu hái xuống là bắt đầu quên. Muốn giữ thì cấp đông liền, đừng chờ.'],
    ['Có người giã nát bạc hà cho ra nhiều nước xanh. Uống vào toàn mùi cỏ.','Mình cũng từng giã nát.','Vỗ nhẹ giữa hai lòng tay thôi. Lá dậy mùi là đủ, đừng bắt nó khóc.'],
    ['Người ta gửi trả dâu, chê không đỏ đều như trong ảnh.','Ảnh chụp siro thì có.','Vậy là năm sau họ trồng giống đẹp mã, ít thơm hơn. Tại mắt khách đó.'],
    ['Lứa này quả đỏ quả hồng, tụi mình không lựa màu nữa.','Quán mình lấy hết.','Vậy nhớ để nguyên quả trên ly nha. Cho khách thấy dâu thật nó như thế nào.']]
};
/* nguồn gốc: [tên, một hai câu]. Phần bản gốc chưa có, viết thêm từ tài liệu phổ thông */
const GOCT={
  robusta:['Cà phê Robusta','Quê ở những khu rừng thấp Trung và Tây Phi. Chịu nóng, ít sâu bệnh nên hợp Tây Nguyên, nơi trồng nhiều nhất nước.'],
  bo:['Bơ','Quê ở Mexico và Trung Mỹ. Sang Việt Nam thì quen đất Lâm Đồng, Đắk Lắk; rộ nhất vào mùa mưa.'],
  saurieng:['Sầu riêng','Quê ở vùng đảo Borneo và Sumatra. Ri6 và Dona là hai giống hay gặp nhất ở Việt Nam.'],
  arabica:['Cà phê Arabica','Quê ở cao nguyên Ethiopia, đi qua Yemen rồi mới ra thế giới. Ưa lạnh nên ở ta chỉ hợp vùng cao như Cầu Đất, Sơn La, Khe Sanh.'],
  dao:['Đào','Quê ở Trung Quốc, được trồng từ mấy nghìn năm trước. Ở ta đào ngon ở vùng núi lạnh phía Bắc như Sa Pa, Mẫu Sơn.'],
  hong:['Quả hồng','Quả quen của Đông Á. Hồng treo gió Đà Lạt làm theo kỹ thuật Nhật: gọt vỏ, treo lên, để gió và nắng làm phần còn lại.'],
  green:['Trà xanh','Cây trà có quê ở vùng tây nam Trung Quốc và các nước kề bên, trong đó có miền núi phía Bắc nước ta. Lá diệt men sớm nên giữ màu xanh.'],
  oolong:['Trà ô long','Cách làm ra đời ở Phúc Kiến rồi nổi tiếng ở Đài Loan. Lâm Đồng trồng nhiều giống Đài Loan như Kim Tuyên.'],
  shan:['Trà shan tuyết','Cây cổ thụ trên núi cao phía Bắc như Suối Giàng, Hà Giang. Búp phủ lông trắng như tuyết nên mới có tên đó.'],
  cacao:['Ca cao','Quê ở rừng Amazon. Người Maya và Aztec uống ca cao từ rất lâu trước khi có thanh sô cô la.'],
  dua:['Dừa','Có hai cái nôi riêng, bên Thái Bình Dương và bên Ấn Độ Dương, theo nghiên cứu gen năm 2011. Ở ta nhiều dừa nhất là xứ Bến Tre.'],
  xoai:['Xoài','Quê ở Nam Á, được trồng từ mấy nghìn năm trước. Xoài cát Hoà Lộc của miền Tây nổi tiếng thơm và ít xơ.'],
  orange:['Cam','Cam là con lai giữa bưởi và quýt, trong tự nhiên không có sẵn. Cam Vinh, cam Cao Phong là hai cái tên quen ở miền Bắc.'],
  lemon:['Chanh','Họ cam chanh có quê ở châu Á. Tinh dầu thơm nằm ở vỏ, nên bào chút vỏ là ly nước dậy mùi.'],
  buoi:['Bưởi','Quê ở Đông Nam Á, là một trong những loài gốc sinh ra cam và bưởi chùm. Năm Roi, Da Xanh, Diễn mỗi vùng một vị.'],
  berry:['Dâu','Dâu tây vườn là con lai của hai loài châu Mỹ, gặp nhau trong vườn ở Pháp vào thế kỷ 18. Đà Lạt lạnh nên trồng hợp.'],
  mint:['Bạc hà','Bạc hà Âu là con lai của hai loài bạc hà khác, được ghi nhận ở Anh cuối thế kỷ 17. Vị mát là do menthol đánh lừa cảm giác lạnh.'],
  atiso:['Atisô','Quê ở Địa Trung Hải, theo người Pháp sang Đà Lạt. Phần ăn được là cái nụ, chưa kịp nở thành hoa.'],
  sugar:['Đường','Mía được thuần hoá ở New Guinea từ hàng nghìn năm trước. Trong ly nước, đường còn làm vị chua, vị đắng dịu lại.'],
  milk:['Sữa tươi','Đánh nóng khoảng 60 tới 65 độ thì sữa ngọt và mịn nhất. Nóng quá là mất ngọt.'],
  cond:['Sữa đặc','Có từ giữa thế kỷ 19, nhờ cô bớt nước và thêm đường nên để được lâu. Ngày trước sữa tươi khó giữ, cà phê phin mới gặp sữa đặc.'],
  syrup:['Syrup','Bản đơn giản nhất là một phần đường, một phần nước. Đường đã tan sẵn nên khuấy vào đồ lạnh không bị lắng.'],
  boba:['Trân châu','Làm từ bột năng, tức là tinh bột củ sắn. Trà sữa trân châu ra đời ở Đài Loan vào thập niên 1980.'],
  cream:['Kem tươi','Là phần béo tách ra từ sữa. Phải đủ béo, tầm 30% trở lên, và thật lạnh thì mới đánh bông được.'],
  ice:['Đá viên','Viên to tan chậm, ly ít bị loãng. Nước không sạch thì đá cũng không sạch, nên quán kỹ là lọc nước trước khi làm đá.'],
  salt:['Muối biển','Một chút muối làm vị đắng dịu đi. Món cà phê muối nổi lên từ một quán nhỏ ở Huế khoảng năm 2010.']
};
const VK=()=>S.keVung||(S.keVung={}), DG=()=>S.gocXem||(S.gocXem=[]), vungM=id=>DB.maps.find(m=>m.id===id), cauM=t=>{ const a=t.match(/[^.!?]+[.!?]+/g)||[t], n=Math.ceil(a.length/2); return [a.slice(0,n).join('').trim(),a.slice(n).join('').trim()] };
const dan40=id=>{ const k='dan'+id; if(!anhSo[k]){ const p=makePet({species:id,rarity:'uncommon'}), sp=DB.species[id]; p.id=k; p.traits=[]; p.stage='adult'; p.dna={...p.dna,hue:Math.round((sp.hue[0]+sp.hue[1])/2),pattern:0,size:1,ear:0,tail:0}; anhSo[k]=svgImg(petSVG(p,'happy','dan'),420,420) } return anhSo[k] };
const lineV=(id,k)=>{ const m=vungM(id), w=DB.wildOf[id], im=dan40(w), ten=DB.species[w].name, d=KEV[id][k]; return [...(k?[]:cauM(m.story).map(text=>({who:'npc',text}))),{who:'dan',im,ten,text:d[0]},{who:'pet',text:d[1]},{who:'dan',im,ten,text:d[2]}] };
/* đầu chuyến: tới đoạn mới thì trả về hàm kể, không thì đi luôn */
function keVung(id){ const n=VK()[id]||0; if(S.dau||hdDang()||n>=5||regState()[id].trips<DOAN[n]) return null; return sau=>thoai(lineV(id,n),{},()=>{ VK()[id]=n+1; LUU.ban=true; sau() }) }
VH.ngheke=v=>{ const [id,k]=v.split(':'); hopDong(true); thoai(lineV(id,+k),{}) };
/* nhặt xong một chặng: có thứ chưa từng gặp thì mở một thẻ nguồn gốc */
const theGoc=k=>`<div class="goc40t"><i>${veNL(k)}</i><div><h3>${GOCT[k][0]}</h3><p>${GOCT[k][1]}</p></div></div>`;
function gocMoi(t){ const k=Object.keys(t.bag).find(k=>GOCT[k]&&!DG().includes(k)); if(!k||hdDang()) return Promise.resolve(); DG().push(k); LUU.ban=true; S_('mem'); return new Promise(r=>hop(`<small class="nho40">Nguồn gốc nguyên liệu</small>${theGoc(k)}<div class="cuoi34"><button class="nut34" data-h="dong">Đi tiếp</button></div>`,'rong34',r)) }
/* bản đồ: xem chuyện vùng đang chọn */
VH.vung=()=>{ const i=AD.sel, id=AV[i].id, m=vungM(id), mo=avMo(i); S_('tap'); hop(`<h3>${m.name}</h3><small class="nho40">${m.region}</small>${mo?`<p class="ke40">${m.story}</p><p class="ke40 su40"><b>Chuyện thật:</b> ${m.fact}</p>`:'<p>Đi hết vùng trước để mở đường tới đây.</p>'}${mo?nghe40(id):''}`,'rong34') };
const nghe40=id=>{ const n=VK()[id]||0, x=n<5?DOAN[n]:0; return `<div class="nghe40"><img src="${dan40(DB.wildOf[id])}" alt=""><b>${DB.species[DB.wildOf[id]].name} kể</b>${times(5,k=>k<n?`<button data-h="ngheke" data-v="${id}:${k}" aria-label="Nghe đoạn ${k+1}">${k+1}</button>`:`<button disabled aria-label="Chưa mở">${ICO.o_khoa}</button>`)}${n<5?`<small>Đoạn ${n+1}: ${x<=regState()[id].trips?'chuyến tới':'sau '+x+' chuyến'}</small>`:''}</div>` };
/* Sổ, trang Tri thức: thêm chuyện vùng và nguồn gốc vào trước ba thẻ */
{ const t0=TRANG.the; TRANG.the=()=>{ const L=t0(); if(SO.tri) return L; const id=SO.vung, m=vungM(id), R=regState()[id], co=R.trips>0||(VK()[id]||0)>0, K=[...m.seeds,m.mat], s=SO.sel, g=K.includes(s)&&DG().includes(s), the=(DB.knowByRegion[id]||[]).some(c=>c.id===s&&R.cards.includes(c.id));
  const hang=`<div class="hang40"><button data-so="sel" data-v="" class="${g||the?'':'on'}" aria-label="Chuyện vùng">${ICO.so}</button>${K.map(k=>DG().includes(k)?`<button data-so="sel" data-v="${k}" class="${s===k?'on':''}" aria-label="${GOCT[k][0]}">${veNL(k)}</button>`:`<button disabled class="bong" aria-label="Chưa gặp">${veNL(k)}</button>`).join('')}</div>`, i=L[1].indexOf('</div>')+6, the26=L[1].slice(0,i);
  L[1]=hang+(the?L[1]:the26.replace(/class="on"/g,'class=""')+(g?`<h3>${GOCT[s][0]}</h3><p class="doc26">${GOCT[s][1]}</p>`:co?`<h3>${m.name}</h3><p class="doc26">${m.story}</p><p class="doc26 su40"><b>Chuyện thật:</b> ${m.fact}</p>${nghe40(id)}`:`<h3>${m.name}</h3><p class="doc26">Đi phiêu lưu vùng này để nghe chuyện và nhặt nguyên liệu.</p>`)); return L } }
