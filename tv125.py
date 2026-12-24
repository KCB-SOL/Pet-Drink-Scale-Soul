# v1.2.5: khiên chặn đúng phần trăm đã ghi · quà 50% sổ sưu tầm mở thật ô kỹ năng thứ 4
from playwright.sync_api import sync_playwright
import pathlib, sys, json
GAME='file://'+str(pathlib.Path('index.html').resolve())
F=[]
def ck(n,c,x=''):
    print(('  OK   ' if c else '  HỎNG ')+n+(' · '+str(x) if x!='' else ''))
    if not c: F.append(n)
SETUP="""(()=>{S.onboarded=true;S.lic={grand:true};(document.getElementById('lockscr')||{remove(){}}).remove();
  S.started=Date.now()-30*864e5;S.unl={seen:['n:battle','n:shop','n:egg','s:adv','s:team','s:gear','s:shop','s:fash']};
  S.opsSeen=DB.opsCards.map(c=>c.id);S.ch={done:DB.chapterAll.map(c=>c.id),cur:0};S.bondSeen=[25,50,75,90,100];
  S.npc={met:true,revealed:true};S.tut.done=true;S.stash=[];S.team=[];S.perks=[];
  S.pet=makePet({species:'beano',rarity:'rare'});S.pet.stage='adult';S.pet.level=18;S.pet.bond=50;refreshSkills(S.pet);
  save();const e=document.getElementById('intro');if(e)e.remove();mount()})()"""
# sát thương trung bình của cùng một đòn, có và không có khiên của kỹ năng `id`; tỉ lệ còn lại phải là 1 - mức chặn
RATIO="""(id=>{const sk=DB.skillById[id], hit=on=>{let t=0,n=0;for(let i=0;i<4000;i++){
    const A=makePet({species:'milku'}),B=S.pet; A.equipped=['tackle']; A.stage='adult'; A.level=30; A.traits=[]; A.bond=0;
    const a=mkFighter(HIT.a||(HIT.a=A),{}), b=mkFighter(B,{}); a.side='A'; b.side='B'; a.hp=a.max=b.hp=b.max=99999;
    if(on) b.buffs.push({shield:sk.fx.shield,turns:2});
    act(a,b,o=>{ if(o.kind==='hit'&&!o.crit){t+=o.dmg;n++} },1)} return t/n};
  return hit(1)/hit(0)})"""
with sync_playwright() as pw:
    b=pw.chromium.launch(); ctx=b.new_context(viewport={'width':390,'height':844}); pg=ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:140]))
    pg.goto(GAME); pg.wait_for_timeout(1500); E=lambda j: pg.evaluate(j)
    E(SETUP); pg.wait_for_timeout(400)
    print('— khiên —')
    ck('mọi kỹ năng ghi mức chặn dạng tỉ lệ 0–1', E("DB.skills.concat(Object.values(DB.ult)).filter(s=>s.fx&&s.fx.shield&&!(s.fx.shield>0&&s.fx.shield<1)).map(s=>s.id)")==[])
    E("window.HIT={}")
    for i,v in [('crema',.25),('w_dua',.22),('ult_care',.20)]:
        r=E(RATIO+"('%s')"%i); ck(f'{i}: đòn trúng còn {1-v:.0%} sát thương', abs(r-(1-v))<.02, round(r,3))
    E("openSkill('crema')"); pg.wait_for_timeout(300)
    ck('bảng kỹ năng ghi "Chắn 25% sát thương"', 'Chắn 25% sát thương' in pg.locator('body').inner_text()); E("closeSheet()")
    print('— ô kỹ năng thứ 4 —')
    ck('chưa đủ 50% sổ: 3 ô', E("skillSlots(S.pet)")==3)
    E("(()=>{const all=dexEntries();S.dex={};all.slice(0,Math.ceil(all.length/2)).forEach(e=>S.dex['x'+Object.keys(S.dex).length]=1);checkPerks()})()")
    ck('đủ 50% sổ: nhận quà', E("S.perks.includes('slot4')"))
    ck('đủ 50% sổ: 4 ô', E("skillSlots(S.pet)")==4)
    E("(()=>{S.pet.equipped=S.pet.skills.slice(0,3);toggleSkill(S.pet.skills[3])})()")
    four=E("S.pet.equipped"); ck('trang bị được kỹ năng thứ 4', len(four)==4, four)
    E("save()"); pg.reload(); pg.wait_for_timeout(1500)
    ck('mở lại game: vẫn giữ đủ 4 kỹ năng', E("S.pet.equipped")==four, E("S.pet.equipped"))
    E("(()=>{S.perks=[];S.pet.gen=3;S.pet.equipped=S.pet.skills.slice(0,4);save()})()"); pg.reload(); pg.wait_for_timeout(1500)
    ck('dòng dõi đời ba: mở lại game vẫn giữ 4 kỹ năng', E("S.pet.equipped.length")==4)
    E("(()=>{S.perks=['slot4'];S.pet.gen=0})()")
    ck('đối thủ không được hưởng quà của người chơi', E("[...Array(12)].every(()=>makeOpponent().equipped.length<=3)"))
    ck('không lỗi', not errs, errs[:2]); b.close()
print('\nHỎNG:',F if F else 'không có'); sys.exit(1 if F else 0)
