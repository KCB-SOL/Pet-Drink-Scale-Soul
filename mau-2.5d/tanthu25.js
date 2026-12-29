/* ==========================================================
   QUÀ TÂN THỦ: một hộp bạc riêng cho mỗi quán, mở sau phần làm quen (bỏ qua phần làm quen vẫn có).
   Trứng cổ chắc chắn có, và lò ấp mở luôn để ấp được ngay. Không rơi kỹ năng ẩn như hộp bạc thường. Muốn đổi quà: sửa QUA44.
   Bảng tên kỷ niệm cho người vào chơi trong ba ngày đầu, chỉ để đẹp.
   ========================================================== */
const QUA44={trung:'ancient',xu:300,hat:{robusta:2,green:2,orange:2},ve:2,luot:2,do:'weapon_ceramic'}, HAN44='2027-01-03';
const bien44={id:'khach-mo-hang',name:'Khách mở hàng',from:'Có mặt trong ba ngày đầu mở quán, 1 đến 3 tháng 1 năm 2027',buff:['luck',0],cls:'kraft',has:()=>!!S.vao25&&S.vao25<=HAN44};
const quaDS=()=>[[eggSVG(QUA44.trung),'Trứng cổ',1],[ITEM.coin,'Xu',QUA44.xu],...Object.entries(QUA44.hat).map(([k,n])=>[veNL(k),'Hạt '+GOCT[k][0].replace(/^Cà phê /,'').toLowerCase(),n]),[ICO.ve34,'Vé tháp',QUA44.ve],[ICO.luot34,'Lượt đi',QUA44.luot],[gearArt(DB.gearById[QUA44.do]),DB.gearById[QUA44.do].name,1]];
function quaMo(){ if(S.quaTT) return; hop(`<h3>Quà mở quán</h3><button class="hop44" data-h="moqua" aria-label="Mở hộp bạc">${boxArt('hiem')}</button><p>Ai đó để trước cửa một hộp bạc, không ghi tên.</p><div class="cuoi34"><button class="nut34" data-h="moqua">Mở hộp</button></div>`,'rong34 quatt44',null,true); S_('mem') }
VH.moqua=()=>{
  if(S.quaTT) return hopDong(true); S.quaTT=today(); S.eggs=S.eggs||[]; giveEgg(QUA44.trung,1); S.coin+=QUA44.xu; const inv=invOf(); Object.entries(QUA44.hat).forEach(([k,n])=>inv.seeds[k]=(inv.seeds[k]||0)+n); towerState().tickets+=QUA44.ve; advState().passes+=QUA44.luot; addGear(QUA44.do,1); if(S.moi&&!moDS().includes('egg')) moDS().push('egg'); LUU.ban=true; luuGhi(); S_('levelup');
  hop(`<h3>Quà mở quán</h3><div class="luoi44">${quaDS().map(([ic,t,n],i)=>`<span class="${i?'':'to44'}" style="--d:${(i*.09).toFixed(2)}s"><i>${ic}</i><b>${n>1?'+'+n:t}</b><small>${n>1?t:i?'':'75% nở ra bé hiếm trở lên'}</small></span>`).join('')}</div><div class="cuoi34"><button class="nut34 phu34" data-h="quaap">Ấp trứng ngay</button><button class="nut34" data-h="dong">Cất vào kho</button></div>`,'rong34');
};
VH.quaap=()=>{ hopDong(true); khoaVe(); setMode('egg') };
/* gọi mỗi nhịp lưu: đủ điều kiện thì xếp hàng một lần */
function quaTick(){ if(!DB.plates.includes(bien44)&&((plateState().owned||[]).includes(bien44.id)||today()<=HAN44)) DB.plates.push(bien44); if(S.quaTT||S.dau||hdDang()||fighting||XEP.some(f=>f.tt)) return; const f=()=>quaMo(); f.tt=1; XEP.unshift(f); xepTick() }
/* hai cửa sổ cùng mở: cửa sổ cũ dừng lưu, không ghi đè lên cửa sổ mới */
staleShow=()=>{ hop(`<h3>Quán đang mở ở cửa sổ khác</h3><p>Cửa sổ này đã dừng lưu để không ghi đè lên bên kia.</p><div class="cuoi34"><button class="nut34" data-h="choiday">Chơi ở đây</button></div>`,'',null,true) };
VH.choiday=()=>{ LUU.xoa=true; location.reload() };
