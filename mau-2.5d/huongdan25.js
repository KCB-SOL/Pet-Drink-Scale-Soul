/* ==========================================================
   HƯỚNG DẪN NGƯỜI MỚI: bàn tay chỉ đúng nút cần chạm, vài chữ, bỏ qua lúc nào cũng được.
   Muốn đổi thứ tự, bớt hay thêm bước: sửa bảng BUOC. Mỗi bước gồm
   chu (câu ngắn), ic (hình), dem() (con số tăng lên là xong bước), tro() (trả về phần tử cần chỉ, null là chờ).
   Đổi chỗ nút thì chỉ cần sửa bộ chọn trong tro().
   ========================================================== */
const HD={t:0,cu:null,buoc:-1,tran:0,danh:false,x:0};
ICO.hoi='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"><path d="M7.500 8.500q0-5 4.500-5t4.500 4.500q0 3-4.500 4.500v2.500"/><path d="M12 20.500h.1"/></svg>';
ICO.tay=v24(`<path d="M9 13V4.200a1.900 1.900 0 013.800 0V10q3-.8 4 .7 2.700-.2 3.200 2 .9 5-1.500 9.300H10Q6.500 18 4 14.500q1.800-2.600 5-.5z" fill="#fff" ${OSO}/><path d="M12.800 10v3M16.800 10.700v2.500" ${OSO}/>`);
const nutPhong=id=>{ const i=ZONES.findIndex(z=>z.id===id); return i===HM.z&&$q('.lam30')||troNgan(`.rooms .rm[data-room="${i}"]`) }, dangO=id=>ZONES[HM.z].id===id;
const BUOC=[
  {chu:'Bé đói rồi, cho ăn nhé',ic:'kitchen',dem:()=>S.pet.hist.feed,tro:()=>$q('.gg[data-room]')},
  {chu:'Hái quả chín ngoài vườn',ic:'garden',dem:()=>Object.keys(CROP).reduce((s,k)=>s+haveMat(k),0),tro:()=>{ if(!dangO('garden')) return nutPhong('garden'); const i=HM.plots.findIndex((q,n)=>plotState(n).kind==='ready'); return i<0?null:HM.plots[i].el }},
  {chu:'Mở quán, pha cho khách',ic:'counter',dem:()=>sellState().n,ban:true,tro:()=>{
    if(!BA.on) return nutPhong('counter'); const id=donNay(); if(!id||BA.me||BA.busy) return null;
    const c=unitsOf(DB.recipeById[id]); for(const k of BA.pha){ const j=c.indexOf(k); if(j<0) return $q('.don26 [data-ban=bo]'); c.splice(j,1) } return c.length?$q(`[data-ban=nl][data-k="${c[0]}"]`):$q('.lac26') }},
  {chu:'Ra sân đấu thử một trận',ic:'swords',dem:()=>HD.tran,o:'quick',tro:()=>BA.on?$q('.lui26'):mode==='quick'?$q('.pick25 .go'):troNgan('.modes [data-m=quick]')},
  {chu:'Xem việc và nhận quà ở đây',ic:'viec',dem:()=>SO.on&&SO.loai==='viec'?1:0,tro:()=>troNgan('.side [data-m=viec]')}
];
const hdDang=()=>S.tut&&!S.tut.done&&S.tut.step<BUOC.length;
function hdMo(){ S.tut={step:0,done:false}; HD.buoc=-1; LUU.ban=true }
function hdThoi(){ S.tut={step:BUOC.length,done:true}; HD.buoc=-1; LUU.ban=true; hdVe(null) }
/* người mới (chưa có bản lưu) thì tự chạy; bản lưu cũ thì mở lại bằng nút dấu hỏi */
function hdDung(moi){
  const e=document.createElement('div'); e.className='hd29'; e.innerHTML=`<div class="vong29"></div><div class="tay29">${ICO.tay}</div><div class="chu29"><i></i><b></b><span></span><button aria-label="Bỏ qua hướng dẫn">Bỏ qua</button></div>`; root.append(e); HD.e=e;
  e.querySelector('button').addEventListener('click',ev=>{ ev.stopPropagation(); S_('tap'); hdThoi() }); if(moi) hdMo(); else if(!S.tut) S.tut={step:BUOC.length,done:true};
}
function hdVe(t){
  const e=HD.e; if(!e) return; if(!t){ e.classList.remove('on'); HD.cu=null; return }
  const r=t.getBoundingClientRect(), q=root.getBoundingClientRect(), x=r.left-q.left+r.width/2, y=r.top-q.top+r.height/2; if(!r.width||x<0||y<0||x>q.width||y>q.height){ hdVe(null); return }
  const mo=!!t.closest('.mo30'); if(mo!==HD.mo){ HD.mo=mo; HD.cho=performance.now()+(mo?380:0) } if(performance.now()<HD.cho){ e.classList.remove('on'); HD.cu=null; return } /* chờ bảng nở xong mới chỉ */
  const B_=BUOC[S.tut.step], k=S.tut.step+'|'+Math.round(x)+'|'+Math.round(y); if(HD.cu===k) return; HD.cu=k; e.classList.add('on');
  const c=e.querySelector('.chu29'), s=Math.min(96,Math.max(r.width,r.height)+14); e.firstChild.style.cssText=`width:${s}px;height:${s}px;left:${x-s/2}px;top:${y-s/2}px`;
  c.querySelector('i').innerHTML=ICO[B_.ic]; c.querySelector('b').textContent=B_.chu; c.querySelector('span').innerHTML=BUOC.map((_,i)=>`<u class="${i<S.tut.step?'c':i===S.tut.step?'n':''}"></u>`).join('');
  const w=c.offsetWidth, h=c.offsetHeight, tren=y>q.height*.55; let X=x-w/2, Y=tren?y-s/2-h-14:y+s/2+44; if(x<120&&!tren){ X=x+s/2+34; Y=y-h/2 } else if(x>q.width-160&&!tren){ X=x-s/2-w-16; Y=y-h/2 }
  const sao=t.closest('.sao30.mo30'); if(sao&&!t.closest('.lam30')){ const b=sao.getBoundingClientRect(); X=b.left-q.left-w-46; Y=y-h/2 } /* ngôi sao đang mở: đặt chữ ra ngoài cho khỏi che */
  c.style.left=Math.max(10,Math.min(q.width-w-10,X))+'px'; c.style.top=Math.max(8,Math.min(q.height-h-8,Y))+'px'; const ta=e.children[1]; ta.style.left=x-6+'px'; ta.style.top=Math.min(q.height-46,y+4)+'px';
}
function hdTick(ms){
  if(fighting!==HD.danh){ HD.danh=fighting; if(!fighting) HD.tran++ } if(!hdDang()||(HD.t+=ms)<130) return; HD.t=0;
  const i=S.tut.step, b=BUOC[i], n=b.dem(); if(HD.buoc!==i){ HD.buoc=i; HD.n=n } if(n>HD.n){ S.tut.step++; HD.buoc=-1; LUU.ban=true; S_('levelup'); hdVe(null); HD.t=-900; if(S.tut.step>=BUOC.length) S.tut.done=true; return } HD.n=n;
  const di=HM.on&&!BA.on&&Math.abs(U.A.x-HD.x)>3; HD.x=U.A.x; /* đang đi thì cất bàn tay cho đỡ che */
  if(LT.on||EG.dau||di||fighting||HM.busy||root.classList.contains('xoay')||root.classList.contains('le25')||+($q('.fade').style.opacity||0)>0){ hdVe(null); return }
  /* đi lạc sang màn khác thì chỉ đường về nhà */
  let t; if(SO.on) t=$q('.ve26'); else if(BA.on&&!b.ban) t=$q('.lui26'); else if(mode!=='home'&&mode!==b.o) t=AD.on||EG.busy||EV25.busy?null:troNgan('.modes [data-m=home]'); else t=b.tro(); hdVe(t);
}
