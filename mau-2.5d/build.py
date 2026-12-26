"""Ghép bản mẫu màn đánh 2.5D từ index.html của game. index.html gốc chỉ được ĐỌC.
Chạy: python3 mau-2.5d/build.py <đường dẫn file ra>"""
import pathlib, sys
here=pathlib.Path(__file__).resolve().parent
s=(here.parent/'index.html').read_text(encoding='utf-8')
def once(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
# bản mẫu không khởi động phần còn lại của game, không đụng dữ liệu lưu của người chơi
boot="boot();\nif('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});"
once(boot,"S=fresh(); S.diff='easy'; window.save=function(){};\n"+(here/'tran25.js').read_text(encoding='utf-8')+"\nB25.open();")
once('<body>','<body class="b25mau">')
s=s.replace('</style>','body.b25mau{overflow:hidden}body.b25mau>:not(#b25):not(script){display:none!important}\n'+(here/'tran25.css').read_text(encoding='utf-8')+'</style>',1)
once('<link rel="manifest" href="./manifest.webmanifest">','')
a=s.index('<title>'); b=s.index('</title>'); s=s[:a]+'<title>Pet Drink: mẫu màn đánh 2.5D'+s[b:]
pathlib.Path(sys.argv[1]).write_text(s,encoding='utf-8'); print(len(s))
