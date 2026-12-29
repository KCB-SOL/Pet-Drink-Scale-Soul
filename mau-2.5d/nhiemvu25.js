/* ==========================================================
   NHIỆM VỤ TRONG GAME: chính tuyến (cuốn sổ mất trang, sáu vùng), cốt truyện (bốn người khách), việc phụ mỗi ngày.
   Việc vận hành ở quán thật giữ nguyên, gom vào một trang "Quán thật".
   ========================================================== */
const D44=(ten,sp)=>t=>({who:'dan',get im(){ return dan40(sp) },ten,text:t}), N44=t=>({who:'npc',text:t}), P44=t=>({who:'pet',text:t});
/* mỗi bước: truoc = lời trước việc, m = việc. k: chuyen (đi vùng), hat (đưa hạt giống), nop (đưa nguyên liệu), do (câu đố), ban, pha, hai, thang, tang */
const TRANG44=[
 {v:'caonguyen',t:'Trang đỏ',hat:'robusta',b0:[N44('Dưới đáy ngăn kéo có cuốn sổ pha chế của chủ cũ. Bị xé mất sáu trang.'),P44('Ai xé vậy?'),N44('Chính tay người đó. Mỗi trang đem gửi lại một vùng, nơi thứ trong trang được trồng ra. Đi từ Cao nguyên đỏ trước.')],
  b1:['Cuốn sổ hả? Có. Người đó dặn: ai mang được hạt giống về đây thì mới đưa.','Mình có mang.'],
  hoi:['Sân phơi có hai rổ. Rổ này đỏ hết, rổ kia lẫn quả xanh. Rổ lẫn quả xanh pha ra sẽ thế nào?',['Chát, gắt cổ','Ngọt hơn','Thơm mùi hoa'],'Quả xanh chưa kịp có đường. Nghĩ tới lúc cắn quả chuối xanh xem.'],
  tr:'“Hạt ngon bắt đầu từ bàn tay hái. Rổ nào cũng phải đỏ.”',meo:['Quả chín mới đáng hái','Lẫn nhiều quả xanh thì ly cà phê chát và gắt, rang khéo mấy cũng không gỡ được. Mua hạt nhân, bốc một nắm xem màu có đều không.']},
 {v:'doisuong',t:'Trang sương',hat:'arabica',b0:[N44('Trang thứ hai lạnh ngắt, chắc nằm trên cao.'),P44('Vậy là lên Đồi sương.')],
  b1:['Khẽ thôi. Trang giấy tôi kẹp trong bao hạt cho khỏi ẩm. Đưa hạt giống đây, tôi đổi.','Đây, còn nguyên.'],
  hoi:['Mẻ này vừa rang sáng nay. Muốn pha espresso ngon thì nên làm gì?',['Để nghỉ chừng một tuần','Pha ngay cho thơm','Cất tủ lạnh rồi pha liền'],'Hạt mới rang còn đầy khí, nước chảy qua sủi bọt, không đều.'],
  tr:'“Rang xong đừng vội. Ghi ngày rang lên bao, đếm ngày mà pha.”',meo:['Ghi ngày rang lên bao','Hạt mới rang nhả khí nhiều, pha máy dễ chảy không đều. Thường để nghỉ khoảng một tuần rồi mới pha espresso, pha giấy lọc thì sớm hơn vài ngày.']},
 {v:'doitra',t:'Trang xanh',hat:'green',b0:[N44('Trang thứ ba có vết trà loang ở mép. Đọc được đúng một chữ: “lửa”.'),P44('Trà thì liên quan gì tới lửa?')],
  b1:['Lửa là để dừng lá lại. Muốn hiểu thì phải có cây trong tay. Hạt trà của cậu đâu?','Mình để dành cho bạn đó.'],
  hoi:['Khách chê trà xanh đắng chát. Sửa gì trước tiên?',['Hạ nước còn 75 tới 80 độ','Bỏ thêm đường','Ủ lâu hơn cho ngọt'],'Nước đang sôi làm chất chát ra ào ào. Đường chỉ che đi thôi.'],
  tr:'“Trà không dở. Tại nước nóng quá.”',meo:['Đo nước trước khi đổi trà','Trà xanh hợp nước khoảng 75 tới 80 độ, trà đen chịu được nước gần sôi. Mua một cây nhiệt kế rẻ hơn nhiều so với đổi loại trà.']},
 {v:'mietvuon',t:'Trang nâu',hat:'cacao',b0:[N44('Trang thứ tư thơm mùi men, ai đó kẹp nó trong thùng ủ.'),P44('Miệt vườn rồi, xuống ghe thôi.')],
  b1:['Trang giấy hả, nằm trong thùng ủ thiệt. Đưa hạt ca cao đây, tui bới lên cho.','Bới nhẹ tay nha.'],
  hoi:['Hạt ca cao mà bỏ khúc nào thì rang mấy cũng không ra mùi sô cô la?',['Ủ men','Phơi nắng','Bóc vỏ'],'Khúc này kéo dài mấy ngày, tay ai làm cũng ám mùi.'],
  tr:'“Có những thứ phải chờ. Chờ cũng là một nguyên liệu.”',meo:['Thời gian cũng là nguyên liệu','Ủ men tạo ra những chất mà lúc rang mới thành mùi sô cô la. Ở quán cũng vậy: cold brew, trà ủ lạnh, bột nghỉ đều cần đủ giờ, rút ngắn là mất vị.']},
 {v:'vuoncam',t:'Trang cam',hat:'orange',b0:[N44('Trang thứ năm dính nước cam, chữ nhoè gần hết.'),P44('Mình qua Vườn cam hỏi thử.')],
  b1:['Trang giấy tôi lót dưới rổ cam đó. Đưa hạt giống đây rồi tôi rút ra cho, nhẹ thôi kẻo rách.','Từ từ, từ từ.'],
  hoi:['Ly cam vắt bị đắng dù cam rất ngọt. Tại đâu?',['Ép nát cả vỏ và cùi trắng','Cam vỏ còn xanh','Bỏ ít đá quá'],'Vắt thêm được chút nước cuối, mà trả giá bằng cả bình.'],
  tr:'“Đừng tiếc giọt cuối cùng. Nó làm hỏng những giọt trước.”',meo:['Đừng vắt kiệt','Vỏ và cùi trắng của cam có chất đắng. Ép vừa tay, bỏ chút nước cuối, rồi lọc hạt. Vắt xong nên bán trong ngày.']},
 {v:'thunglung',t:'Trang hồng',hat:'berry',b0:[N44('Còn một trang. Mép giấy có dấu tay nhỏ xíu màu hồng.'),P44('Thung lũng dâu!')],
  b1:['Tụi nhỏ lấy trang đó gói dâu, may mà còn. Đổi hạt giống lấy giấy nha.','Đổi liền.'],
  hoi:['Dâu hái xong chưa dùng ngay. Giữ mùi bằng cách nào?',['Cấp đông liền','Để ngoài cho chín thêm','Rửa sạch rồi cất'],'Dâu hái rồi không chín thêm, còn gặp nước thì mau hỏng.'],
  tr:'“Thứ ngon nhất thường không đợi ai.”',meo:['Giữ mùi phải nhanh','Dâu hái xuống không chín thêm nữa, mùi bay từng giờ. Phần chưa bán thì rửa ngay trước khi dùng, còn lại để ráo và cấp đông sớm.']}
];
const CT44=[...TRANG44.map((x,i)=>{ const w=DB.wildOf[x.v], d=D44(DB.species[w].name,w), vg=DB.maps.find(m=>m.id===x.v); return {id:'t'+i,t:x.t,ic:x.hat,qua:{coin:120+i*30,expSeed:2,...(i%2?{box:'thuong'}:{})},meo:x.meo,ket:[d('Đúng rồi. Trang của cậu đây.'),P44(x.tr),N44(i<5?`Được ${i+1} trang. Tôi dán lại rồi.`:'Đủ sáu trang. Nhưng cuối sổ còn một chỗ trống.')],b:[
  {truoc:x.b0,m:{k:'chuyen',v:x.v,n:1},chu:'Đi một chuyến '+vg.name},{truoc:[d(x.b1[0]),P44(x.b1[1])],m:{k:'hat',nl:x.hat,n:2},chu:'Đưa 2 hạt giống '+GOCT[x.hat][0].toLowerCase()},{truoc:[],m:{k:'do',h:x.hoi},chu:'Trả lời '+DB.species[w].name}]} }),
 {id:'cuoi',t:'Trang trống',ic:null,qua:{coin:1000,box:'hiem',expSeed:5},meo:['Phần sổ không ghi được','Công thức chép lại được, còn cái tay thì phải làm mỗi ngày. Ghi thêm ba thứ hay bị quên: nước bao nhiêu độ, bao lâu, mạnh tay cỡ nào. Người sau đọc là làm được gần giống.'],
  ket:[P44('Trang này chủ cũ quên viết à?'),N44('Không quên. Người đó để tôi lại đây cùng cuốn sổ, dặn đúng một câu.'),N44('“Trang cuối để người mở cửa sáng mai viết.”'),P44('Vậy là mình rồi.')],b:[
  {truoc:[N44('Sáu trang, sáu vùng. Chỗ trống này tôi giữ mười mấy năm, chưa ai hỏi tới.'),P44('Vậy viết gì vào đó?'),N44('Pha đã. Viết sau.')],m:{k:'ban',n:6},chu:'Bán 6 ly cho khách'},
  {truoc:[],m:{k:'do',h:['Cùng công thức, hai người pha ra hai ly khác nhau. Trong sổ thiếu thứ gì?',['Nhiệt độ, thời gian, lực tay','Tên nguyên liệu','Màu cái ly'],'Nguyên liệu thì sổ ghi đủ rồi. Nghĩ tới bàn tay người pha.']},chu:'Viết trang cuối'}]}];
const bac44=D44('Bác Phin','beano'), kem44=D44('Cô Bơ','milku'), chanh44=D44('Cậu Chanh','citrus'), dem44=D44('Chị Ca Đêm','cacao');
const TR44=[
 {id:'phin',t:'Hai ly phin',ai:'beano',ten:'Bác Phin',can:0,qua:{coin:200,expSeed:3},meo:['Nhớ khách trước khi nhớ món','Khách quen quay lại vì thấy mình được nhớ. Ghi cho nhân viên ba thứ của mỗi khách quen: tên, món, chỗ ngồi. Tốn một dòng sổ.'],
  b:[{truoc:[bac44('Cho tôi hai ly phin. Một ly để đó.'),P44('Bác đợi ai hả?'),bac44('Ừ, đợi. Quán cứ bán đi, kệ tôi.')],m:{k:'ban',n:3},chu:'Bán 3 ly, để bác ngồi yên'},
   {truoc:[P44('Bác ơi, ly bên kia nguội rồi.'),bac44('Nó uống phin hay chê nhạt. Cậu biết sao phin nhạt không?')],m:{k:'do',h:['Phin nhỏ giọt quá nhanh, cà phê nhạt. Sửa sao?',['Xay mịn hơn một chút','Đổ thêm nước','Nới nắp gài ra'],'Nước chạy nhanh vì đường đi quá thoáng.']},chu:'Chỉnh lại phin cho bác'},
   {truoc:[bac44('Ừ, vị này rồi. Nó mà còn thì nó khen.'),P44('…Bác ấy không tới nữa hả?'),bac44('Hai năm rồi. Hai đứa tôi mở hàng quán này từ hồi chủ cũ.')],m:{k:'pha',n:1},chu:'Pha một ly để dành cho bác'}],
  ket:[P44('Mai cháu để sẵn hai ly nha bác.'),bac44('Thôi, một ly được rồi. Ly kia cậu uống với tôi.')]},
 {id:'sua',t:'Bốn hộp sữa',ai:'milku',ten:'Cô Bơ',can:1,qua:{coin:240,box:'thuong'},meo:['Đếm trước khi ký','Nhận hàng thì đếm, cân, xem hạn dùng rồi mới ký. Thiếu thì ghi ngay lên phiếu giao, cả hai bên cùng ký. Để hôm sau mới gọi là khó nói.'],
  b:[{truoc:[kem44('Sữa của quán đây, mười thùng, mỗi thùng mười hai hộp. Ký giùm cô với.'),P44('Khoan, để mình đếm.')],m:{k:'do',h:['Mười thùng, mỗi thùng 12 hộp. Đếm được 116 hộp. Thiếu bao nhiêu?',['4 hộp','6 hộp','Đủ rồi'],'Mười lần mười hai là một trăm hai mươi.']},chu:'Đếm lại số sữa'},
   {truoc:[kem44('Trời, thiếu thật. Chắc rớt ở Đồi sương, đoạn dốc đó xe nhảy dữ lắm.'),P44('Để mình đi một vòng coi sao.')],m:{k:'chuyen',v:'doisuong',n:1},chu:'Đi tìm ở Đồi sương'},
   {truoc:[P44('Có một hộp nằm bên vệ đường, ba hộp kia bể rồi.'),kem44('Vậy cô bù ba hộp. Còn hộp này pha được không?')],m:{k:'do',h:['Hộp sữa nằm ngoài nắng cả buổi, chưa bể. Làm gì với nó?',['Bỏ đi, ghi vào sổ hao hụt','Đun lại rồi bán','Pha cho nhân viên uống'],'Sữa tươi cần lạnh suốt đường. Tiếc một hộp, mất cả một khách.']},chu:'Quyết định với hộp sữa'}],
  ket:[kem44('Cậu làm vậy cô mới dám giao lâu dài. Từ mai cô đếm trước mặt cậu.'),P44('Hai người đếm thì nhanh hơn mà.')]},
 {id:'chanh',t:'Quán bên kia đường',ai:'citrus',ten:'Cậu Chanh',can:2,qua:{coin:280,expSeed:4},meo:['Đối thủ gần giúp cả con phố','Hai quán gần nhau mà khác món thì khách có thêm lý do ghé phố. Đừng chép menu bên cạnh, chọn thứ mình làm tốt hơn.'],
  b:[{truoc:[chanh44('Suỵt. Tôi làm ở quán đối diện. Bên đó toàn siro, tôi muốn học pha trái cây thật.'),P44('Vậy ra vườn trước đi.')],m:{k:'hai',n:2},chu:'Hái 2 lần ngoài vườn'},
   {truoc:[chanh44('Hái xong rồi, giờ vắt hết để sẵn từ sáng cho nhanh ha?')],m:{k:'do',h:['Nước chanh vắt sẵn từ sáng, tối mới dùng thì sao?',['Kém tươi, vị đắng dần lên','Ngon hơn vì ngấm','Không khác gì'],'Vắt ra là bắt đầu gặp không khí.']},chu:'Dạy cậu Chanh một điều'},
   {truoc:[chanh44('Ông chủ bên đó biết tôi qua đây rồi, đòi đấu một trận cho ra lẽ.'),P44('Được thôi, đấu cho vui.')],m:{k:'thang',n:2},chu:'Thắng 2 trận'}],
  ket:[chanh44('Tôi nghỉ bên đó rồi. Tôi mở xe nước chanh ở cuối phố, không giành khách với cậu đâu.'),P44('Khách ăn mặn xong ghé bạn, uống xong ghé mình. Vậy là hay.')]},
 {id:'dem',t:'Gói bột không tên',ai:'cacao',ten:'Chị Ca Đêm',can:4,qua:{coin:360,box:'hiem'},meo:['Hiểu lúc khách uống','Cùng một người, sáng cần nhanh, tối cần ngồi lâu. Trước khi chê một thứ, hỏi xem người ta uống nó lúc mấy giờ, ở đâu.'],
  b:[{truoc:[dem44('Quán có bán cái này không? Gói bột, ba mươi giây là uống được.'),P44('Của gã Bột Hoà Tan! Đưa mình, mình đem trả gã trên tháp.')],m:{k:'tang',n:2},chu:'Qua 2 tầng tháp tìm gã'},
   {truoc:[P44('Gã nói gói này không phải gã bỏ quên. Có người mua đàng hoàng.'),dem44('Tôi mua đó. Tôi trực đêm ở bệnh viện, ba giờ sáng làm gì có quán nào mở.')],m:{k:'do',h:['Người trực đêm cần ly mang theo, để được vài tiếng vẫn ngon. Chọn món nào?',['Cold brew đựng chai, để lạnh','Cappuccino bọt dày','Trà xanh nóng ủ sẵn'],'Bọt sữa xẹp sau vài phút, trà nóng để lâu thì đắng.']},chu:'Tìm món cho ca đêm'},
   {truoc:[dem44('Để thử. Cả khoa tôi có sáu người, ai cũng thức.')],m:{k:'ban',n:5},chu:'Bán 5 ly cho cả khoa'}],
  ket:[dem44('Ba giờ sáng hôm qua, sáu đứa ngồi uống chung. Lần đầu có đứa nói mùi này là mùi hoa.'),N44('Gói bột thì sao?'),dem44('Vẫn để trong ngăn tủ. Hôm nào hết chai thì còn có nó.')]}
];
/* đố nguyên liệu: hai gợi ý, chọn hình. Sự thật lấy từ thẻ nguồn gốc và kiến thức phổ thông */
const DO44={robusta:['Đắng đậm, nhiều caffeine.','Tây Nguyên trồng nhiều nhất nước.'],arabica:['Chua sáng, ưa vùng cao lạnh.','Quê ở Ethiopia.'],green:['Hái một tôm hai lá.','Pha nước sôi già là chát.'],oolong:['Nằm giữa trà xanh và trà đen.','Tên có nghĩa là rồng đen.'],cacao:['Quả mọc thẳng từ thân cây.','Phải ủ men rồi mới rang.'],dua:['Có nước, có cùi, có cả vỏ làm chất đốt.','Xứ Bến Tre nổi tiếng nhất.'],orange:['Cháu lai của bưởi và quýt.','Vỏ xanh mà ruột vẫn ngọt.'],lemon:['Tinh dầu thơm nằm ở vỏ.','Vài giọt là cả ly tỉnh hẳn.'],berry:['Hạt nằm ở ngoài vỏ.','Hái xuống là không chín thêm nữa.'],mint:['Vỗ nhẹ là dậy mùi.','Làm lưỡi tưởng là đang lạnh.'],boba:['Làm từ bột củ sắn.','Dẻo nhất trong vài tiếng đầu.'],salt:['Một nhúm làm vị đắng dịu xuống.','Quán ở Huế làm nó nổi tiếng cùng cà phê.'],saurieng:['Người mê thì mê, người sợ thì chạy.','Vỏ đầy gai.'],bo:['Quả mà béo như sữa.','Xay với sữa đặc là thành món Đà Lạt.'],cond:['Ngọt, sánh, để được lâu.','Bạn thân của cà phê phin.'],ice:['Viên to thì tan chậm.','Nước không sạch thì nó cũng không sạch.']};
const NV=()=>{ const o=S.nv44=S.nv44||{}; o.ct=o.ct||{i:0,b:0}; o.tr=o.tr||{}; return o }, trS=id=>NV().tr[id]=NV().tr[id]||{b:0};
const hatCo=k=>(invOf().seeds||{})[k]||0;
const coBn=(m,q)=>m.k==='hat'?hatCo(m.nl):m.k==='nop'?haveMat(m.nl):q.p||0, duV=(m,q)=>m.k!=='do'&&coBn(m,q)>=m.n;
const LOAI44={chuyen:'trip',ban:'sell',pha:'craft',hai:'harvest',thang:'win',tang:'tower'}, ICV={chuyen:'map',ban:'counter',pha:'binh',hai:'garden',thang:'swords',tang:'tower',hat:'garden',nop:'thung',do:'hoi36'};
/* những việc đang nhận: [bước, trạng thái] */
function dang44(){ const L=[], n=NV(), c=CT44[n.ct.i]; if(c) L.push([c.b[n.ct.b],n.ct]); TR44.forEach(x=>{ const q=n.tr[x.id]; if(q&&!q.xong&&x.b[q.b]) L.push([x.b[q.b],q]) }); if(n.ph&&n.ph.ngay===today()) n.ph.ds.forEach(x=>{ if(!x.xong) L.push([x,x]) }); return L.filter(([b,q])=>q.nghe||q===b) }
{ const e0=evTick; evTick=(t,n)=>{ const r=e0(t,n); if(!S.dau) dang44().forEach(([b,q])=>{ const m=b.m; if(LOAI44[m.k]!==t||(m.v&&!(AD.trip&&AD.trip.id===m.v))||(q.p||0)>=m.n) return; q.p=Math.min(m.n,(q.p||0)+(n||1)); LUU.ban=true; if(q.p>=m.n) setTimeout(()=>bao34(ICO.viec,'Xong: '+b.chu),900) }); return r } }
function thuong44(q){ S.coin+=q.coin||0; if(q.expSeed) invOf().expSeed=(invOf().expSeed||0)+q.expSeed; if(q.box) encState().boxes.push(q.box); LUU.ban=true }
const quaVe=q=>[[ITEM.coin,q.coin],[ITEM.expSeed,q.expSeed],[q.box&&boxArt(q.box,1),q.box?1:0]].filter(x=>x[1]).map(([i,n])=>`<span>${i}<b>${n}</b></span>`).join('');
/* ---------- việc phụ: bốn việc một ngày, đổi theo ngày ---------- */
function gieo44(s){ let h=2166136261; for(const c of s) h=Math.imul(h^c.charCodeAt(0),16777619); return ()=>{ h=Math.imul(h^h>>>15,2246822507); h=Math.imul(h^h>>>13,3266489909); return ((h^=h>>>16)>>>0)/4294967296 } }
function phu44(){
  const n=NV(); if(n.ph&&n.ph.ngay===today()) return n.ph.ds; const r=gieo44(today()+(S.pet.id||'')), lay=L=>L[Math.floor(r()*L.length)], tron=L=>{ L=[...L]; for(let i=L.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [L[i],L[j]]=[L[j],L[i]] } return L }, K=Object.keys(DO44);
  const k=lay(K), do1={chu:'Đoán xem đây là gì?',m:{k:'do',g:k,o:tron([k,...tron(K.filter(x=>x!==k)).slice(0,3)])},qua:{coin:40}};
  const R=DB.recipes.filter(x=>Object.keys(x.mats).length>=3), re=lay(R), trong=tron(Object.keys(re.mats)).slice(0,3), la=lay(K.filter(x=>!re.mats[x])), do2={chu:'Thứ nào không có trong ly '+re.name+'?',m:{k:'do',ly:re.id,g:la,o:tron([la,...trong])},qua:{coin:40}};
  const vg=lay(AV.filter((_,i)=>avMo(i))), ml=lay(DB.mats.filter(m=>GOCT[m.id])), so=2+Math.floor(r()*2);
  const V=tron([{chu:'Đi một chuyến '+vg.name,m:{k:'chuyen',v:vg.id,n:1},qua:{coin:70,expSeed:1}},{chu:`Quán hàng xóm mượn ${so} ${GOCT[ml.id][0].toLowerCase()}`,m:{k:'nop',nl:ml.id,n:so},qua:{coin:Math.round((ml.cost||ml.price||10)*so*1.25)+30}},{chu:'Bán 4 ly',m:{k:'ban',n:4},qua:{coin:60}},{chu:'Hái 2 lần ngoài vườn',m:{k:'hai',n:2},qua:{coin:50,expSeed:1}},{chu:'Thắng 2 trận',m:{k:'thang',n:2},qua:{coin:60}},{chu:'Pha 2 ly cho bé',m:{k:'pha',n:2},qua:{coin:60}}]);
  n.ph={ngay:today(),ds:[do1,do2,V[0],V[1]]}; LUU.ban=true; return n.ph.ds;
}
/* ---------- đi làm việc ---------- */
function di44(m){ hopDong(true); S_('nav'); const Z=id=>ZONES.findIndex(z=>z.id===id), phong=(id,then)=>{ setMode('home'); setTimeout(()=>goRoom(Z(id),then),350) }; if(m.k==='chuyen'||m.k==='hat'){ setMode('adv') } else if(m.k==='ban') setMode('shop'); else if(m.k==='pha') phong('kitchen',true); else if(m.k==='hai') phong('garden'); else if(m.k==='tang') setMode('tower'); else if(m.k==='thang') setMode('quick'); else if(m.k==='nop'){ SO.tab='nl'; setMode('cho') } }
/* ---------- câu đố ---------- */
const HO44={};
function doMo(m,xong){ const h=m.h, hinh=!h; if(!m.tt) m.tt=hinh?m.o.map((_,i)=>i):[0,1,2].sort(()=>Math.random()-.5); HO44.m=m; HO44.xong=xong; HO44.sai=[]; doVe() }
function doVe(){
  const {m,sai}=HO44, h=m.h, dau=h?`<h3 class="cau44">${h[0]}</h3>`:m.ly?`<div class="de44"><i class="ly44">${lySVG(m.ly)}</i><h3>Thứ nào không có trong ly ${DB.recipeById[m.ly].name}?</h3></div>`:`<h3 class="cau44">“${DO44[m.g].join(' ')}”</h3>`;
  hop(`${dau}<div class="${h?'chu44':'hinh44'}">${m.tt.map(j=>{ const x=sai.includes(j)?'disabled class="sai44"':''; return h?`<button data-h="do44" data-v="${j}" ${x}>${h[1][j]}</button>`:`<button data-h="do44" data-v="${j}" ${x}><i>${veNL(m.o[j])}</i><b>${(GOCT[m.o[j]]||[(DB.seedById[m.o[j]]||{}).name||''])[0]}</b></button>` }).join('')}</div>${sai.length?`<p class="goi44">${ICO.den}${h?h[2]:m.ly?'Nhìn màu trong ly, rồi nghĩ xem vị nào lạc nhất.':'Đọc lại gợi ý thứ hai.'}</p>`:''}`,'rong34 do44');
}
VH.do44=v=>{ const {m,sai,xong}=HO44, j=+v; if(m.h?j===0:m.o[j]===m.g){ S_('levelup'); hopDong(true); LUU.ban=true; xong(sai.length) } else { sai.push(j); S_('hit'); doVe() } };
/* ---------- bấm nút của một nhiệm vụ nhiều bước ---------- */
function buoc44(Q,q,het){
  const b=Q.b[q.b]; if(!q.nghe){ const mo=()=>{ q.nghe=1; q.p=0; LUU.ban=true; veLai44(); if(b.m.k==='do') doMo(b.m,()=>qua44(Q,q,het)) }; if(b.truoc.length) thoai(b.truoc,{},mo); else mo(); return }
  if(b.m.k==='do') return doMo(b.m,()=>qua44(Q,q,het)); if(!duV(b.m,q)) return di44(b.m);
  if(b.m.k==='hat') invOf().seeds[b.m.nl]-=b.m.n; else if(b.m.k==='nop') takeMat(b.m.nl,b.m.n); S_('coin'); qua44(Q,q,het);
}
function qua44(Q,q,het){ q.b++; q.nghe=0; q.p=0; LUU.ban=true; if(q.b<Q.b.length){ veLai44(); return buoc44(Q,q,het) } thoai(Q.ket,{},()=>{ het(); thuong44(Q.qua); veLai44(); S_('levelup'); hop(`<h3>${Q.t}</h3><div class="qua44">${quaVe(Q.qua)}</div><div class="meo35">${ICO.den}<div><b>${Q.meo[0]}</b><p>${Q.meo[1]}</p></div></div><div class="cuoi34"><button class="nut34" data-h="dong">Nhận</button></div>`,'rong34') }) }
const veLai44=()=>{ if(SO.on&&SO.loai==='viec') soVe() };
/* ---------- ba trang sổ ---------- */
Object.assign(ICO,{
  sach44:v24(`<path d="M12 5Q8 2.500 2.500 3.500v15Q8 17.500 12 20.500z" fill="#fff4dc" ${OSO}/><path d="M12 5q4-2.500 9.500-1.500v15Q16 17.500 12 20.500z" fill="#ffd98a" ${OSO}/><path d="M15 8l4-.6M15 11.500l4-.6" stroke="#b0633a" stroke-width="1.500" stroke-linecap="round"/><path d="M5 8l2.500 1.500L5 11l3 2" fill="none" stroke="#e8483f" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"/>`),
  nguoi44:v24(`<path d="M3 4h18v12h-8l-5 5v-5H3z" fill="#ffd0dc" ${OSO}/><circle cx="8" cy="10" r="1.500" fill="#5a2c18"/><circle cx="12" cy="10" r="1.500" fill="#5a2c18"/><circle cx="16" cy="10" r="1.500" fill="#5a2c18"/>`),
  phu44:v24(`<path d="M3 3h18v18H3z" fill="#e2b06a" ${OSO}/><path d="M6 6h6v6H6z" fill="#fffdf4" ${OSO}/><path d="M13.500 10.500h5v7h-5z" fill="#c4e8a0" ${OSO}/><circle cx="9" cy="6" r="1.500" fill="#e8483f"/><circle cx="16" cy="10.500" r="1.500" fill="#e8483f"/>`)});
const nut44=(b,q,kh)=>{ const m=b.m, t=!q.nghe?'Nghe':m.k==='do'?'Trả lời':duV(m,q)?(m.k==='hat'||m.k==='nop'?'Đưa':'Xong'):'Đi làm'; return `<button class="nhan26 dem ${q.nghe&&(duV(m,q)||m.k==='do')?'san44':''}" data-so="nv44" data-v="${kh}">${t}</button>` };
const muc44=(b,q)=>{ const m=b.m; if(!q.nghe) return ''; return `<div class="viec44"><i>${m.k==='hat'||m.k==='nop'?veNL(m.nl):ICO[ICV[m.k]]||ICO.star}</i><div><b>${b.chu}</b>${m.k==='do'?'':vach(coBn(m,q),m.n,'#e8952a')}</div>${m.k==='do'?'':`<u>${Math.min(m.n,coBn(m,q))}/${m.n}</u>`}</div>` };
TRANG.ctuyen=()=>{
  const c=NV().ct, xem=SO.ct44!=null&&SO.ct44<c.i?SO.ct44:null, i=xem==null?c.i:xem, Q=CT44[i];
  const L=`<div class="trang44">${CT44.map((x,j)=>`<button data-so="ct44" data-v="${j}" class="${j<c.i?'co44':j===c.i?'nay44':'rach44'} ${j===i?'on':''}" ${j>c.i?'disabled':''} aria-label="${j>c.i?'Chưa tìm thấy':x.t}"><i>${j>c.i?'?':x.ic?veNL(x.ic):ICO.sach44}</i>${j<c.i?ICO.xong:''}</button>`).join('')}</div><p class="ghi26">Cuốn sổ mất trang · ${Math.min(c.i,6)}/6 trang</p>`;
  if(!Q) return [L,`<div class="trong35">${ICO.sach44}<h3>Cuốn sổ đã đủ trang</h3><p>Chạm vào một trang để đọc lại.</p></div>`];
  const x=TRANG44[i], im=x?dan40(DB.wildOf[x.v]):matNPC();
  if(xem!=null) return [L,`<div class="gap44"><img src="${im}" alt=""><div><h3>${Q.t}</h3>${x?`<p>${x.tr}</p>`:''}</div></div><div class="meo35">${ICO.den}<div><b>${Q.meo[0]}</b><p>${Q.meo[1]}</p></div></div>`];
  const b=Q.b[c.b]; return [L,`<div class="gap44"><img src="${c.nghe?im:matNPC()}" alt=""><div><h3>${c.nghe||c.b?Q.t:i?'Còn trang nữa':'Dưới đáy ngăn kéo'}</h3><span class="cham44">${Q.b.map((_,j)=>`<u class="${j<c.b?'c':''}"></u>`).join('')}</span><div class="qua44">${quaVe(Q.qua)}</div></div></div>${muc44(b,c)}<div class="cuoi27">${nut44(b,c,'ct')}</div>`];
};
TRANG.ctruyen=()=>{
  const n=NV(), mo=x=>n.ct.i>=x.can||S.thu, X=TR44.find(x=>x.id===SO.tr44&&mo(x))||TR44.find(x=>mo(x)&&!(n.tr[x.id]||{}).xong)||TR44[0], q=n.tr[X.id]||{b:0}, H=x=>{ const o=mo(x), s=n.tr[x.id]||{}; return `<button data-so="tr44" data-v="${x.id}" class="${x===X?'on':''} ${o?'':'khoa44'}" ${o?'':'disabled'}><img src="${dan40(x.ai)}" alt=""><b>${o?x.t:x.can+' trang sổ'}</b>${s.xong?ICO.xong:''}</button>` };
  const b=X.b[q.b]; return [`<div class="khach44">${TR44.map(H).join('')}</div>`,`<div class="gap44"><img src="${dan40(X.ai)}" alt=""><div><h3>${X.t}</h3><p>${X.ten}</p><span class="cham44">${X.b.map((_,j)=>`<u class="${q.xong||j<q.b?'c':''}"></u>`).join('')}</span>${q.xong?'':`<div class="qua44">${quaVe(X.qua)}</div>`}</div></div>`+(q.xong?`<div class="meo35">${ICO.den}<div><b>${X.meo[0]}</b><p>${X.meo[1]}</p></div></div>`:`${muc44(b,q)}<div class="cuoi27">${nut44(b,q,X.id)}</div>`)];
};
TRANG.phu=()=>{
  const L=phu44(), H=(x,i)=>{ const m=x.m, du=duV(m,x); return `<div class="dong26 ${x.xong?'xong':du?'san':''}"><i>${m.k==='nop'?veNL(m.nl):m.ly?lySVG(m.ly):ICO[ICV[m.k]]||ICO.star}</i><div><b>${x.chu}</b>${x.xong||m.k==='do'?'':vach(coBn(m,x),m.n,'#e8952a')}<span class="qua44 nho44">${quaVe(x.qua)}</span></div>${x.xong?`<em>${ICO.xong}</em>`:`<button class="nhan26 dem ${du?'san44':''}" data-so="phu44" data-v="${i}">${m.k==='do'?'Đoán':du?(m.k==='nop'?'Đưa':'Nhận'):'Đi'}</button>`}</div>` };
  return [L.slice(0,2).map(H).join('')+`<p class="ghi26">Mỗi ngày bốn việc mới.</p>`,L.slice(2).map((x,i)=>H(x,i+2)).join('')+`<div class="cuoi26"><b>${ICO.phu44}${L.filter(x=>x.xong).length}/4</b><small>Đủ 4 việc: thêm một hộp quà.</small></div>`];
};
function nvBam(b){
  const {so:k,v}=b.dataset;
  if(k==='ct44'){ S_('tap'); SO.ct44=+v===NV().ct.i?null:+v } else if(k==='tr44'){ S_('tap'); SO.tr44=v }
  else if(k==='nv44'){ S_('tap'); if(v==='ct'){ const c=NV().ct; buoc44(CT44[c.i],c,()=>{ c.i++; c.b=0; c.nghe=0; SO.ct44=null }) } else { const X=TR44.find(x=>x.id===v), q=trS(v); SO.tr44=v; buoc44(X,q,()=>{ q.xong=1 }) } return true }
  else if(k==='phu44'){ const L=phu44(), x=L[+v], m=x.m, xong=()=>{ x.xong=1; thuong44(x.qua); S_('levelup'); bao34(ITEM.coin,'+'+x.qua.coin); if(L.every(y=>y.xong)&&!NV().ph.hop){ NV().ph.hop=1; encState().boxes.push('thuong'); setTimeout(()=>bao34(boxArt('thuong',1),'Đủ bốn việc, thêm một hộp quà'),1800) } veLai44() }; if(x.xong) return true; if(m.k==='do') doMo(m,xong); else if(!duV(m,x)) di44(m); else { if(m.k==='nop') takeMat(m.nl,m.n); xong() } return true }
  else if(k==='that44'){ SO.tab=v; S_('tap') } else return false; soVe(); return true;
}
/* ---------- gom ba trang việc thật, sắp lại thẻ, dấu báo ---------- */
{ const L=TABSO.viec, that=L.find(t=>t[0]==='d'); that[1]='counter'; that[2]='Quán thật'; TABSO.viec=[['ctuyen','sach44','Chính tuyến'],['ctruyen','nguoi44','Cốt truyện'],['phu','phu44','Việc phụ'],...L.filter(t=>t[0]!=='w'&&t[0]!=='m')];
  for(const k of ['d','w','m']){ const f=TRANG[k]; TRANG[k]=()=>{ const p=f(); return [`<div class="loc44">${[['d','Hôm nay'],['w','Tuần'],['m','Tháng']].map(([i,t])=>`<button data-so="that44" data-v="${i}" class="${i===k?'on':''}">${t}</button>`).join('')}</div>`+p[0],p[1]] } } }
const nvBao=()=>{ const n=NV(), c=CT44[n.ct.i], s=(b,q)=>!!b&&(!!q.nghe&&(duV(b.m,q)||b.m.k==='do')); return {ctuyen:!!c&&(s(c.b[n.ct.b],n.ct)||(!n.ct.i&&!n.ct.b&&!n.ct.nghe)),ctruyen:TR44.some(x=>{ const q=n.tr[x.id]; return q?!q.xong&&s(x.b[q.b],q):n.ct.i>=x.can }),phu:!!(n.ph&&n.ph.ngay===today()&&n.ph.ds.some(x=>!x.xong&&duV(x.m,x)))} };
const nvTab=()=>{ const x=SO.xin; SO.xin=null; if(x) return x; const b=nvBao(); return b.ctuyen||!b.ctruyen?'ctuyen':'ctruyen' };
