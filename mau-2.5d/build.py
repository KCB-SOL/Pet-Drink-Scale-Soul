"""Ghép bản mẫu màn đánh 2.5D từ index.html của game. index.html gốc chỉ được ĐỌC.
Chạy: python3 mau-2.5d/build.py <đường dẫn file ra>"""
import pathlib, sys
here=pathlib.Path(__file__).resolve().parent
s=(here.parent/'index.html').read_text(encoding='utf-8')
def once(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
doc=lambda n:(here/n).read_text(encoding='utf-8')
PHAT=len(sys.argv)>2 and sys.argv[2]=='phathanh'
js=doc('tran25.js').replace('/*@GHEP*/',''.join(doc(n+'25.js') for n in ('canh','sang','dang','van','boss','trung','san','chieu','dong','tienhoa','nha','vong','thap','quai','phieuluu','bando','quan','do','luu','so','noi','doi','nghe','huongdan','an','kynang','canhve','chon','gia','gen','uong','can','hinh','tinh','tiem','he','truyen','hang','vung','sotc','bimat','nhiemvu','tanthu','congthuc','dautruong','be','banmoi') if not (PHAT and n=='dautruong')))   # Đấu trường còn là bản thử, chưa vào bản phát hành
if PHAT:
    assert js.count('const PHAT=false')==1; js=js.replace('const PHAT=false','const PHAT=true')
# ô nhớ của bản gốc: đổi tên hết để không ghi vào dữ liệu của bản 1.x nằm cùng địa chỉ (js của bản 2.5D đọc 'petpocket.v1' có chủ đích, ghép vào sau bước này)
s=s.replace("'petpocket.","'petdrink25.goc.")
once("function storedRev(){ try{","function storedRev(){ return 0; try{")
# bản mẫu không khởi động phần còn lại của game, không đụng dữ liệu lưu của người chơi
boot="boot();\nif('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});"
once(boot,"S=fresh(); S.diff='easy'; save=mount=toast=floaty=say=closeSheet=paintGarden=paintPet=setPose=showBanner=function(){};\n"+js+"\nB25.open();"+("\nif('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});\nif(navigator.storage&&navigator.storage.persist) addEventListener('pointerup',()=>navigator.storage.persist().catch(()=>{}),{once:true});" if PHAT else ''))
once('<body>','<body class="b25mau">')
# ngày theo giờ máy của người chơi, chỉ tiến không lùi: vặn đồng hồ lùi lại không có thêm lượt
once("const today=()=>new Date().toISOString().slice(0,10);","const today=()=>{ const d=new Date(), n=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); if(!S) return n; const c=[n,S.ngayMax||'',(S.quest&&S.quest.date)||''].sort()[2]; if(S.ngayMax!==c) S.ngayMax=c; return c };")
once("const monthKey=()=>new Date().toISOString().slice(0,7);","const monthKey=()=>today().slice(0,7);")
once("function weekKey(d){ d=d||new Date();","function weekKey(d){ d=d||new Date(today()+'T12:00');")
s=s.replace('</style>','body.b25mau{overflow:hidden}body.b25mau>:not(#b25):not(script){display:none!important}\n'+''.join(doc(n) for n in ('tran25.css','chu53.css','modau53.css'))+'</style>',1)
once('<link rel="manifest" href="./manifest.webmanifest">','<link rel="manifest" href="./manifest.webmanifest">\n<link rel="icon" href="./icon-192.png">\n<link rel="apple-touch-icon" href="./icon-180.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Pet Drink">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="description" content="Nuôi thú cưng đồ uống, mở quán, khám phá sáu vùng nguyên liệu Việt Nam. Chơi được khi mất mạng.">' if PHAT else '')
if not PHAT:
  a=s.index('<title>'); b=s.index('</title>'); s=s[:a]+'<title>Pet Drink: mẫu 2.5D</title>\n<meta name="claude:search" content="Bản mẫu chơi thử game thú cưng đồ uống Pet Drink đồ họa 2.5D: nhà 8 khu, vườn trồng cây, đấu nhanh, 6 boss vùng, phiêu lưu 6 vùng nguyên liệu, leo tháp 110 tầng, bán ở quán, trang bị, thời trang, cửa hàng, nội thất, tổ đội, lai tạo, bảng xếp hạng, cây kỹ năng, bệnh và chữa bệnh, nhân viên quán, hướng dẫn người mới, sổ sưu tầm, công thức, nhiệm vụ, lò ấp nở trứng, chọn loài và lộ trình tiến hoá 6 nhánh.">'+s[b+8:]
pathlib.Path(sys.argv[1]).write_text(s,encoding='utf-8'); print(len(s))
