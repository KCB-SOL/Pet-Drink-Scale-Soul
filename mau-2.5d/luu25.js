/* ==========================================================
   LƯU TIẾN TRÌNH của bản mẫu: ô nhớ riêng, không đụng bản lưu 'petpocket.v1' của game đang phát hành.
   Lưu S của bản gốc cùng vài biến chỉ bản 2.5D có. Trình duyệt chặn ô nhớ thì vẫn chơi được, chỉ là không lưu.
   ========================================================== */
/* bản phát hành: build.py đổi thành true. Bỏ quán thử, chế độ thử, bảng xếp hạng (mở ở bản sau) */
const PHAT=false, BANSO='2.2.2';
/* bảng xếp hạng (may-chu/). Khi MOBANG còn tắt, bản phát hành giấu bảng và không gửi gì đi. Tới bản cập nhật mở bảng thì đổi thành true */
const MOBANG=false, MAYCHU=PHAT&&MOBANG?'https://petdrink-bang.kcb-sol.workers.dev':'', coBang=!PHAT||!!MAYCHU;
const LUU={khoa:'petdrink25.v1',ban:false,t:0,ok:true,xoa:false};
function luuGhi(){
  if(LUU.xoa||!LUU.san||SAVE_STALE) return; LUU.ban=false; S.last=Date.now();
  try{ localStorage.setItem(LUU.khoa,JSON.stringify({v:1,S,mine:MINE,me,got:EG.got.slice(-5).map(p=>p.id),slots:EG.slots,seen:EG.seen,f:TV.f,best:TV.best,biet:BA.biet,at:AD.at,boss})); LUU.ok=true }catch(_){ LUU.ok=false }
}
/* bản v21: mở lần đầu thì chơi lại từ đầu như người mới; bản đang chơi được cất ở ô riêng, lấy lại trong Cài đặt, Sao lưu */
const LANMOI='v21';
function choiLai(){ if(PHAT) return; try{ const k=LUU.khoa; if(localStorage.getItem(k+'.lan')===LANMOI) return; const cu=localStorage.getItem(k); if(cu){ localStorage.setItem(k+'.'+LANMOI,cu); localStorage.removeItem(k); LUU.cat=1 } localStorage.setItem(k+'.lan',LANMOI) }catch(_){} }
/* hai quán tách riêng: 'thu' mở sẵn mọi tính năng để kiểm, 'moi' chơi từ đầu đúng luật. Mở lần đầu là quán thử */
let CHE=PHAT?'moi':'thu'; if(!PHAT) try{ CHE=localStorage.getItem('petdrink25.che')||'thu' }catch(_){}
const KHOA0=LUU.khoa;
function doiQuan(k){ luuGhi(); try{ localStorage.setItem('petdrink25.che',k); LUU.xoa=true; location.reload() }catch(_){ LUU.xoa=false; bao34(null,'Máy không cho lưu, chưa đổi được',1) } }
function moDu(){
  LUU.du=1; S.coin=20000; Object.keys(DEMO).forEach(k=>{ if(!MINE[k]) MINE[k]=demoPet(k) }); DB.mats.forEach(m=>S.mats[m.id]=40); Object.keys(CROP).forEach(k=>{ invCrop()[k]=20; if(DB.seedById[k]) invOf().seeds[k]=10 }); invOf().expSeed=40; DB.gear.forEach(g=>addGear(g.id,1));
  towerState().tickets=20; advState().passes=20; TV.best=towerState().best=30; TV.f=TV.pf=31; S.cores=3; anCo().push(...Object.keys(AN).filter(id=>!anCo().includes(id))); encState().boxes.push('thuong','hiem','vang'); S.tut={step:99,done:true}; S.dk=DB.terms.v; S.onboarded=true; LUU.ban=true;
}
const chaoDu=()=>hop(`<h3>Bản thử, đã mở đủ tính năng</h3><p>Có sẵn 6 bé lớn, đầy kho, 20.000 xu, tháp tới tầng 31, cả 6 vùng. Muốn xem người mới sẽ thấy gì thì chơi từ đầu, hai quán lưu riêng.</p><div class="cuoi34"><button class="nut34 phu34" data-h="quan43" data-v="moi">Chơi từ đầu</button><button class="nut34 phu34" data-h="dong">Vào quán thử</button><button class="nut34" data-h="dt_ve">Tới Đấu trường</button></div>`,'rong34');
/* mã quán: đứng yên từ ngày đầu, để bảng xếp hạng mở sau này nhận ra đúng quán. Không chứa gì về người chơi */
const maQuan=()=>{ if(!S.maQuan){ const b=new Uint8Array(12); (window.crypto||{getRandomValues:x=>x.forEach((_,i)=>x[i]=Math.random()*256)}).getRandomValues(b); S.maQuan=[...b].map(x=>x.toString(16).padStart(2,'0')).join(''); S.vao25=today(); LUU.ban=true } return S.maQuan };
function luuDoc(){
  choiLai(); if(CHE==='thu') LUU.khoa=KHOA0+'.thu'; let o=null; try{ o=JSON.parse(localStorage.getItem(LUU.khoa)||'null') }catch(_){ return false } if(!o||o.v!==1||!o.S||!o.S.pet||!o.mine) return false;
  if(PHAT){ o.S.thu=0; o.S.tua=0; o.S.troi=0; o.S.skThu=0 } tuaDat(o.S.tua); const moi=fresh(); S=safeDeep(o.S); for(const k in moi) if(S[k]===undefined) S[k]=moi[k];
  if(S.moi||S.tuGoc) for(const k in MINE) delete MINE[k]; Object.assign(MINE,safeDeep(o.mine)); me=MINE[o.me]||DEMO[o.me]?o.me:'beano'; if(MINE[me]) S.pet=MINE[me]; else MINE[me]=S.pet;
  const tim=id=>(S.stash||[]).find(p=>p.id===id); EG.got=(o.got||[]).map(tim).filter(Boolean); EG.slots=(o.slots||[]).concat([null,null,null]).slice(0,3); EG.seen=o.seen; TV.f=TV.pf=o.f||9; TV.best=o.best||0; BA.biet=o.biet||{}; if(o.at!=null) AD.at=AD.sel=o.at; if(OUT[o.boss]) boss=o.boss; const gio=(Date.now()-(o.S.last||Date.now()))/36e5; if(gio>.016) simulate(S.pet,gio); return true;
}
/* sang ngày, tuần, tháng mới: cùng luật với boot() của bản gốc */
function ngayMoi(){
  let doi=false; if(S.quest.date!==today()){ const gap=Math.round((new Date(today())-new Date(S.quest.date))/864e5); if(gap===1&&S.quest.done.length) S.quest.streak++; else if(S.quest.streak>0){ const sv=saverState(); if(!sv.used&&gap<=2) sv.used=true; else S.quest.streak=0 } S.quest.date=today(); S.quest.done=[]; S.pet.todayFeed=S.pet.todayPat=0; S.pet.bond=clamp(S.pet.bond+DB.bondGain.login); towerState(); try{ grantStreak() }catch(_){} doi=true }
  if(S.questW.key!==weekKey()){ S.questW={key:weekKey(),prog:{},done:[]}; doi=true } if(S.questM.key!==monthKey()){ S.questM={key:monthKey(),prog:{},done:[]}; doi=true } if(doi) LUU.ban=true; return doi;
}
save=()=>{ LUU.ban=true };
function luuTick(ms){ LUU.phut=(LUU.phut||0)+ms; if(LUU.phut>=60000){ LUU.phut-=60000; statsOf().minutes++; ngayMoi(); simulate(S.pet,1/60); if(HM.on&&!HM.busy) gauges() } if((LUU.t+=ms)>4000&&!fighting){ LUU.t=0; luuGhi(); kyRa(); if(HM.on) baoViec(); canTick(); tenVe(); boDo(); tiemTick(); heTick(); truyenTick() } }
addEventListener('pagehide',luuGhi); document.addEventListener('visibilitychange',()=>{ if(document.hidden) luuGhi() });
/* ghi vào sổ: gặp dạng nào của loài nào, bậc hiếm cao nhất */
function gapPet(p){ if(!p||!DB.species[p.species]) return false; const k=dexKey(p), moi=!S.dex[k]; if(moi){ S.dex[k]=1; S.coin+=DB.dexNewEntryCoin; checkPerks() } noteRarity(p); LUU.ban=true; return moi }
function thangTran(won){ if(!won) return; S.stats.wins=(S.stats.wins||0)+1; S.pet.hist.win=(S.pet.hist.win||0)+1; evTick('win'); if(mode==='boss') S.haBoss=1 }
