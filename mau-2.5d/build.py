"""Ghép bản mẫu màn đánh 2.5D từ index.html của game. index.html gốc chỉ được ĐỌC.
Chạy: python3 mau-2.5d/build.py <đường dẫn file ra>"""
import pathlib, sys
here=pathlib.Path(__file__).resolve().parent
s=(here.parent/'index.html').read_text(encoding='utf-8')
def once(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
doc=lambda n:(here/n).read_text(encoding='utf-8')
js=doc('tran25.js').replace('/*@GHEP*/',''.join(doc(n+'25.js') for n in ('canh','sang','dang','boss','trung','san','chieu','dong','tienhoa','nha','vong','thap','quai','phieuluu','bando','quan','do','luu','so','noi','doi','nghe','huongdan','an','kynang','chon','gia','can','tinh','tiem','he','truyen','hang','vung','sotc','bimat','nhiemvu')))
# bản mẫu không khởi động phần còn lại của game, không đụng dữ liệu lưu của người chơi
boot="boot();\nif('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});"
once(boot,"S=fresh(); S.diff='easy'; save=mount=toast=floaty=say=closeSheet=paintGarden=paintPet=setPose=showBanner=function(){};\n"+js+"\nB25.open();")
once('<body>','<body class="b25mau">')
# ngày theo giờ máy của người chơi, chỉ tiến không lùi: vặn đồng hồ lùi lại không có thêm lượt
once("const today=()=>new Date().toISOString().slice(0,10);","const today=()=>{ const d=new Date(), n=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); if(!S) return n; const c=[n,S.ngayMax||'',(S.quest&&S.quest.date)||''].sort()[2]; if(S.ngayMax!==c) S.ngayMax=c; return c };")
once("const monthKey=()=>new Date().toISOString().slice(0,7);","const monthKey=()=>today().slice(0,7);")
once("function weekKey(d){ d=d||new Date();","function weekKey(d){ d=d||new Date(today()+'T12:00');")
s=s.replace('</style>','body.b25mau{overflow:hidden}body.b25mau>:not(#b25):not(script){display:none!important}\n'+(here/'tran25.css').read_text(encoding='utf-8')+'</style>',1)
once('<link rel="manifest" href="./manifest.webmanifest">','')
a=s.index('<title>'); b=s.index('</title>'); s=s[:a]+'<title>Pet Drink: mẫu 2.5D</title>\n<meta name="claude:search" content="Bản mẫu chơi thử game thú cưng đồ uống Pet Drink đồ họa 2.5D: nhà 8 khu, vườn trồng cây, đấu nhanh, 6 boss vùng, phiêu lưu 6 vùng nguyên liệu, leo tháp 110 tầng, bán ở quán, trang bị, thời trang, cửa hàng, nội thất, tổ đội, lai tạo, bảng xếp hạng, cây kỹ năng, bệnh và chữa bệnh, nhân viên quán, hướng dẫn người mới, sổ sưu tầm, công thức, nhiệm vụ, lò ấp nở trứng, chọn loài và lộ trình tiến hoá 6 nhánh.">'+s[b+8:]
pathlib.Path(sys.argv[1]).write_text(s,encoding='utf-8'); print(len(s))
