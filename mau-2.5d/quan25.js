/* ==========================================================
   BÁN Ở QUÁN: ngay tại Quầy chính. Khách ngồi vào ghế, trên đầu là hình món muốn uống;
   người chơi bỏ đúng nguyên liệu vào bình rồi lắc. Món khách gọi theo giờ (DB.shopHours), nguyên liệu, giá,
   12 ly một ngày: đúng sellDrink() của bản gốc. Pha cho pet mình thì dùng craft() và drinkOpt().
   ========================================================== */
const BA={on:false,g:[null,null,null],sel:0,pha:[],khay:[],busy:false,me:false,ly:null,cho:0,goi:0,ct:0,biet:{}};
const CHO=75000, GHE=[190,330,470], anh=s=>s.replace(/<animate[\s\S]*?\/>/g,''), lySVG=id=>anh(drinkSVG(DB.recipeById[id])), lyPic=id=>sprite('ly:'+id,lySVG(id),SM?160:220), unitsOf=r=>Object.entries(r.mats).flatMap(([k,n])=>times2(n,k)), times2=(n,k)=>Array.from({length:n},()=>k);
Object.assign(ICO,{
  binh:'<svg viewBox="0 0 24 24"><path d="M6.500 10h11l-1.500 11.500q-4 1.500-8 0z" fill="#dfe6ec" stroke="#4a2114" stroke-width="1.600" stroke-linejoin="round"/><path d="M7.500 10Q7.500 5.500 10 5h4q2.500.500 2.500 5z" fill="#fff" stroke="#4a2114" stroke-width="1.600" stroke-linejoin="round"/><path d="M10 5V2.500h4V5z" fill="#aeb9c4" stroke="#4a2114" stroke-width="1.500"/><path d="M9.500 12.500l.8 6.500" stroke="#fff" stroke-width="1.600" stroke-linecap="round"/><path d="M2 8q1.500 2 0 4M22 8q-1.500 2 0 4" stroke="currentColor" stroke-width="1.600" fill="none" stroke-linecap="round"/></svg>',
  lui:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H5M11 5l-7 7 7 7"/></svg>'
});
/* hình nguyên liệu vẽ lại cho dễ nhận: nhìn hình là biết, không cần đọc chữ */
const VE=(()=>{
  const O='stroke="#5a2c18" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"', v=s=>`<svg viewBox="0 0 32 32">${s}</svg>`, la='<path d="M16 7q2-6 9-5-1 7-9 5z" fill="#5fae4a" '+O+'/>', bong='<path d="M9 14q1-4 5-5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>';
  const qua=(c,d,x='')=>v(`<path d="M16 7q12-1 12 11 0 11-12 11T4 18Q4 6 16 7z" fill="${c}" ${O}/><path d="M27 16q1 12-11 12 9-3 11-12z" fill="${d}"/>${x}${bong}${la}`);
  const mui=(c,d)=>v(`<circle cx="16" cy="16" r="13" fill="${c}" ${O}/><circle cx="16" cy="16" r="9.800" fill="#fff8e0"/>${[0,60,120,180,240,300].map(a=>`<path d="M16 15L12.400 8.200q3.600-2.400 7.200 0z" fill="${d}" transform="rotate(${a} 16 16)"/>`).join('')}`);
  const hat=(c,d)=>v(`<g transform="rotate(-28 13 18)"><ellipse cx="12" cy="18" rx="8" ry="10.500" fill="${c}" ${O}/><path d="M12 8q-4 5 0 10t0 10" ${O} fill="none"/></g><g transform="rotate(24 22 13)"><ellipse cx="22" cy="13" rx="6" ry="8.500" fill="${d}" ${O}/><path d="M22 5q-3 4 0 8t0 8" ${O} fill="none"/></g>`);
  const bup=(c,d,x='')=>v(`<path d="M16 30V15" ${O} fill="none"/><path d="M16 21Q4 21 3 9q12 0 13 12zM16 21q12 0 13-12-12 0-13 12z" fill="${c}" ${O}/><path d="M16 17q-5-7 0-15 5 8 0 15z" fill="${d}" ${O}/>${x}`);
  const hop=(c,x)=>v(`<path d="M7 9l4-6h10l4 6v20H7z" fill="#fff" ${O}/><path d="M7 14h18v10H7z" fill="${c}"/><path d="M7 9h18v20H7zM11 3v3h10V3" fill="none" ${O}/>${x}`);
  return {
    arabica:hat('#c8322a','#e2564a'), robusta:hat('#6b3a1c','#8a5230'), cacao:v(`<path d="M5 27Q2 10 24 4q8 18-19 23z" fill="#c9702c" ${O}/><path d="M7 25Q10 12 24 5M6 21q3-9 15-15M11 26q11-5 14-18" stroke="#8a4418" stroke-width="1.500" fill="none"/><path d="M24 4l4-2" ${O}/>`),
    green:bup('#5fb04a','#a8dc6a'), oolong:v(`<path d="M4 18h24q-1 11-12 11T4 18z" fill="#c97a4a" ${O}/>${[[9,15],[14,12],[19,14],[23,16],[16,16],[11,18],[20,18]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="3.200" fill="#5f7a34" stroke="#3a4a1c" stroke-width="1.200"/>`).join('')}<path d="M4 19h24" ${O}/>`), shan:bup('#8fc49a','#f2fbe8','<circle cx="6" cy="26" r="1.800" fill="#fff" stroke="#9ab8a0"/><circle cx="26" cy="25" r="2" fill="#fff" stroke="#9ab8a0"/>'),
    lemon:mui('#c8dc3a','#e6ee6a'), orange:mui('#ff9427','#ffb75a'), buoi:mui('#f2dc6a','#ff9a8a'),
    berry:v(`<path d="M16 30Q3 21 5 12q11-6 22 0 2 9-11 18z" fill="#e8304a" ${O}/>${[[11,15],[17,14],[22,16],[13,20],[19,20],[16,25]].map(a=>`<path d="M${a[0]} ${a[1]}v1.600" stroke="#ffe27a" stroke-width="1.700" stroke-linecap="round"/>`).join('')}<path d="M6 11l5-6 5 4 5-4 5 6q-10 5-20 0z" fill="#5fae4a" ${O}/>`),
    mint:v(`<path d="M16 30q-1-9 0-14" ${O} fill="none"/><path d="M16 22Q4 25 2 14q11-3 14 8zM16 22q12 3 14-8-11-3-14 8zM16 15Q8 9 16 2q8 7 0 13z" fill="#56c98a" ${O}/><path d="M5 16l9 5M27 16l-9 5M16 5v8" stroke="#2f8a5a" stroke-width="1.200"/>`),
    ginger:v(`<path d="M3 20q0-6 7-5 1-9 7-7 4 1 3 6 9-2 9 5 0 5-7 4 1 6-5 6-5 0-5-5-9 2-9-4z" fill="#e2b765" ${O}/><path d="M9 18q2 2 1 4M17 12q2 1 1 4M23 17q-1 2 0 4M15 22q2 0 3 2" stroke="#a87a34" stroke-width="1.400" fill="none"/>`),
    bo:v(`<path d="M16 3q6 0 7 9 6 6 3 12-3 6-10 6T6 24q-3-6 3-12 1-9 7-9z" fill="#4f7a2c" ${O}/><path d="M16 6q4 0 5 7 5 5 3 10-3 4-8 4t-8-4q-2-5 3-10 1-7 5-7z" fill="#e4ec8a"/><circle cx="16" cy="21" r="5" fill="#8a5230" ${O}/>`),
    saurieng:v(`<path d="M16 5l3 2 4-1 1 4 4 1-1 4 3 3-3 3 1 4-4 1-1 3-4-1-3 3-3-3-4 1-1-3-4-1 1-4-3-3 3-3-1-4 4-1 1-4 4 1z" fill="#a8b04a" ${O}/><path d="M12 13q4-4 8 0 2 9-4 12-6-3-4-12z" fill="#ffe27a" ${O}/><path d="M16 5V1" ${O}/>`),
    dao:qua('#ff9a7a','#f0704a','<path d="M16 8q-5 9 0 20" stroke="#d85a40" stroke-width="1.500" fill="none"/>'), hong:v(`<path d="M16 9q13-2 13 9 0 10-13 10T3 18Q3 7 16 9z" fill="#ff7a22" ${O}/><path d="M28 17q0 10-12 10 9-3 12-10z" fill="#d9560e"/><path d="M8 9l6-1 2-4 2 4 6 1-5 4h-6z" fill="#6fa84a" ${O}/>`),
    xoai:v(`<path d="M8 10Q16 2 25 9q7 9-1 17-9 6-17 0Q1 19 8 10z" fill="#ffc02e" ${O}/><path d="M27 13q4 14-13 15 11-3 13-15z" fill="#f08a2a"/><path d="M9 15q2-4 6-5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/><path d="M12 7q-1-5 5-5 1 4-5 5z" fill="#5fae4a" ${O}/>`),
    dua:v(`<circle cx="16" cy="16" r="13" fill="#8a5230" ${O}/><ellipse cx="17" cy="14" rx="10" ry="8.500" fill="#fff" ${O}/><ellipse cx="17" cy="15.500" rx="6.500" ry="4.800" fill="#dff3f8"/>`), atiso:v(`<path d="M16 30v-5" ${O}/><path d="M16 3q13 10 9 18-4 6-9 6t-9-6Q3 13 16 3z" fill="#8ab86a" ${O}/><path d="M16 3q6 8 0 15-6-7 0-15zM7 14q8 2 9 12M25 14q-8 2-9 12" fill="#b48ad0" fill-opacity=".55" ${O}/>`),
    sugar:v(`<path d="M4 14l7-3 7 3v8l-7 3-7-3zM15 9l6-3 7 3v8l-7 3-6-3z" fill="#fff" ${O}/><path d="M4 14l7 3 7-3M11 17v8M15 9l6 3 7-3M21 12v8" fill="none" stroke="#b9a58a" stroke-width="1.400"/>`),
    salt:v(`<path d="M9 11h14l2 17q-9 3-18 0z" fill="#dff0fa" ${O}/><path d="M9 11Q10 3 16 3t7 8z" fill="#8fa3b4" ${O}/><path d="M13 7h.1M16 6h.1M19 7h.1" ${O}/><path d="M8.500 20l15-1 1 8q-8 3-17 0z" fill="#fff"/>`),
    ice:v(`<path d="M16 2l12 6v15l-12 7-12-7V8z" fill="#aee4fa" ${O}/><path d="M4 8l12 6 12-6L16 2z" fill="#e8faff" ${O}/><path d="M16 14v16" ${O}/><path d="M8 14v6" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/>`),
    milk:hop('#5fb2e8','<path d="M16 15.500q4 5 0 7-4-2 0-7z" fill="#fff"/>'), cond:v(`<path d="M6 8v17q10 5 20 0V8z" fill="#ffd24a" ${O}/><ellipse cx="16" cy="8" rx="10" ry="4" fill="#fff8e6" ${O}/><path d="M13 9q-1 9 2 9t2-9" fill="#fff8e6" ${O}/><path d="M6 21q10 5 20 0" stroke="#e8583c" stroke-width="3" fill="none"/>`),
    cream:v(`<path d="M8 20h16l-2 9H10z" fill="#ffb27a" ${O}/><path d="M5 20q-1-6 5-6-1-6 5-6-1-4 3-6 0 4 3 6 3 3 0 6 7 0 6 6z" fill="#fffdf4" ${O}/><path d="M10 17q6 2 11-1M14 11q3 1 5-1" stroke="#e0cfae" stroke-width="1.500" fill="none"/>`),
    syrup:v(`<path d="M12 2h8v6q5 3 5 8v11q-9 4-18 0V16q0-5 5-8z" fill="#e8a03a" ${O}/><path d="M12 2h8v5h-8z" fill="#c2384f" ${O}/><path d="M8 17h16v7H8z" fill="#fff4dc"/><path d="M16 17.500q3 4 0 5.500-3-1.500 0-5.500z" fill="#c2384f"/>`),
    boba:v(`<path d="M4 15h24q-1 14-12 14T4 15z" fill="#fff4dc" ${O}/>${[[9,13],[15,11],[21,12],[12,16],[18,16],[24,15]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="3.700" fill="#3a2018" stroke="#1c0e08"/><circle cx="${a[0]-1}" cy="${a[1]-1.200}" r="1" fill="#fff" opacity=".7"/>`).join('')}<path d="M5 19q11 4 22 0" stroke="#5fb2e8" stroke-width="2" fill="none"/>`)
  };
})();
const veNL=k=>VE[k]||itemIcon(k);
const gioQuan=()=>DB.shopHours[SUN.t<.2?0:SUN.t<.42?1:SUN.t<.62?2:3];
const phaDuoc=r=>Object.entries(r.mats).every(([k,n])=>haveMat(k)>=n);
/* ---------- khách ---------- */
const khachAnh=(g,m)=>g.im[m]||(g.im[m]=svgImg(petSVG(g.p,m,'kh'),300,300));
const bongAnh=r=>svgImg(V(120,132,`<path d="M10 6h100q8 0 8 8v88q0 8-8 8H72l-12 18-12-18H10q-8 0-8-8V14q0-8 8-8z" fill="#fffbe9" stroke="#5a2c18" stroke-width="4"/><svg x="17" y="10" width="86" height="98" viewBox="0 0 100 120">${inner(lySVG(r))}</svg>`),240,264);
function khachDung(g,i){
  host=HM.rm[1]; g.e=hot(imb(khachAnh(g,g.m),186,186,g.x,g.z,0,'khach25'),'khach'+i); g.b=hot(imb(g.la?bongLa():bongAnh(g.r),86,95,g.x,g.z+4,0,'bong25'),'khach'+i); g.t=pl(74,10,'none','#5a2c18','<i></i>','kien25'); host=null; khachVe(g,i);
}
function khachVe(g,i){
  const y=g.y, on=g.st==='ngoi', s=BA.sel===i&&!BA.me&&on?1.14:1; g.e.style.transform=`translate3d(${g.x-93}px,${F0()-y-172+(g.st==='vao'||g.st==='ra'?-Math.abs(Math.sin(T/90))*16:0)}px,${g.z}px)`;
  g.b.style.opacity=on?1:0; g.b.style.transform=`translate3d(${g.x-43*s}px,${F0()-y-134-95*s-Math.sin(T/380+i)*3}px,${g.z+4}px) scale(${s})`; g.b.classList.toggle('chon25k',s>1); g.t.style.opacity=on?1:0; g.t.style.transform=`translate3d(${g.x-37}px,${F0()-y-131}px,${g.z+6}px)`; const q=clamp01(g.kien); g.t.firstChild.style.cssText=`transform:scaleX(${q.toFixed(3)});background:${q>.5?'#7bd05a':q>.22?'#ffb52e':'#ff5a4a'}`;
}
const khachMat=(g,m)=>{ if(g.m===m) return; g.m=m; if(g.e) g.e.firstChild.src=khachAnh(g,m) };
async function khachVao(i){
  if(sellState().n+BA.g.filter(Boolean).length>=DB.sellDrink.capDay) return; const co=BA.g.filter(Boolean).map(g=>g.r); let L=gioQuan()[3].filter(id=>DB.recipeById[id]&&phaDuoc(DB.recipeById[id])); if(L.filter(id=>!co.includes(id)).length<2) L=DB.recipes.filter(phaDuoc).map(r=>r.id); L=L.filter(id=>!co.includes(id)); if(!L.length) return;
  const dung=BA.g.filter(Boolean).map(g=>g.p.species), C=shopCrowd().filter(p=>!dung.includes(p.species)&&p.species!==S.pet.species), p=pick(C), g=BA.g[i]={p,r:pick(L),im:{},m:'ok',x:RW+590,y:0,z:130,kien:1,st:'vao'}; C.length&&khachDung(g,i);
  await tw(g,{x:RW+GHE[i]+30,z:104},900+(2-i)*260,'lin'); if(BA.g[i]!==g) return; g.st='nhay'; tw(g,{x:RW+GHE[i],z:22},300,'lin'); await tw(g,{y:96},170); if(BA.g[i]!==g) return; await tw(g,{y:46},140,'in'); if(BA.g[i]!==g) return; g.st='ngoi'; S_('tap'); khachMat(g,'ok');
  if(!BA.me&&(!BA.g[BA.sel]||BA.g[BA.sel].st!=='ngoi')) chonKhach(i);
}
async function khachRa(i,vui){
  const g=BA.g[i]; if(!g||g.st==='ra') return; g.st='nhay'; khachMat(g,vui?'happy':'sad'); if(vui) await sleep(900); if(BA.g[i]!==g) return; tw(g,{x:g.x+34,z:108},260,'lin'); await tw(g,{y:86},130); await tw(g,{y:0},130,'in'); if(BA.g[i]!==g) return; g.st='ra'; await tw(g,{x:RW+680},1000,'lin'); if(BA.g[i]!==g) return; [g.e,g.b,g.t].forEach(e=>e.remove()); BA.g[i]=null; if(BA.sel===i&&!BA.me){ const n=BA.g.findIndex(q=>q&&q.st==='ngoi'); if(n>=0) chonKhach(n); else { BA.pha=[]; homeDock() } } banSign();
}
/* ---------- chọn món, bày khay ---------- */
const donNay=()=>BA.me?BA.ly:BA.g[BA.sel]&&BA.g[BA.sel].st==='ngoi'?BA.g[BA.sel].r:null;
function bayKhay(id){ const r=DB.recipeById[id], need=Object.keys(r.mats), all=[...DB.mats.map(m=>m.id),...Object.keys(CROP)].filter(k=>!need.includes(k)&&haveMat(k)>0).sort(()=>Math.random()-.5); BA.khay=[...need,...all.slice(0,8-need.length)].sort(()=>Math.random()-.5); BA.pha=[]; BA.cho=T }
function chonKhach(i){ const g=BA.g[i]; if(!g||g.st!=='ngoi'||BA.busy) return; BA.me=false; BA.sel=i; S_('tap'); bayKhay(g.r); homeDock() }
const nl=k=>DB.seedById[k]?DB.seedById[k].name:DB.matById[k].name;
function banDock(){
  const e=$q('.rooms'), id=donNay(), back=`<button class="rm lui26" data-ban="thoat" aria-label="Thôi bán">${ICO.lui}</button>`;
  if(BA.me&&!BA.ly){ const L=DB.recipes.filter(phaDuoc).slice(0,8); e.innerHTML=`<button class="rm lui26" data-ban="khach" aria-label="Về phục vụ khách">${ICO.lui}</button>`+L.map(r=>`<button class="rm ly26" data-ban="ly" data-id="${r.id}" data-t="${r.name}" data-d="Pet uống trước trận: ${buffText(r.buff)}" aria-label="Pha ${r.name}">${lySVG(r.id)}</button>`).join('')+(L.length?'':`<button class="rm" data-room="${NZ-1}" data-ban="vuon" aria-label="Ra vườn">${ICO.garden}</button>`); return }
  const me_=`<button class="rm me26 ${S.drink?'co':''}" data-ban="me" data-t="Pha cho pet" data-d="Uống trước trận để tăng sức" aria-label="Pha cho pet của mình">${petSVG(S.pet,'happy','mb')}<i>${S.drink?lySVG(baseId(S.drink)):ICO.plus}</i></button>`;
  if(!id){ e.innerHTML=back+me_+(DB.recipes.some(phaDuoc)?'':`<button class="rm" data-ban="vuon" aria-label="Ra vườn">${ICO.garden}</button>`); return }
  const U_=unitsOf(DB.recipeById[id]), full_=BA.pha.length>=U_.length, la=!BA.me&&BA.g[BA.sel]&&BA.g[BA.sel].la, moi=!la&&!BA.biet[id], goi=!la&&(T-BA.cho>7000||BA.goi>0), lo=!la&&(moi||BA.goi>0), con_=(()=>{ const c=[...U_]; const r=Array(U_.length); BA.pha.forEach(k=>{ const i=c.indexOf(k); if(i>=0) c.splice(i,1) }); for(let j=BA.pha.length;j<r.length;j++) r[j]=c[j-BA.pha.length]||U_[j]; return r })();
  e.innerHTML=back+(BA.me?'':me_)+`<div class="don26" data-t="${la?'? ? ?':DB.recipeById[id].name}" data-d="${la?la.do:DB.recipeById[id].group}">${la?HOI42:lySVG(id)}<div>${U_.map((_,j)=>BA.pha[j]?`<button data-ban="bo" data-j="${j}" aria-label="Bỏ ${nl(BA.pha[j])} ra">${veNL(BA.pha[j])}</button>`:lo?`<i class="mo26">${veNL(con_[j])}</i>`:'<i></i>').join('')}</div></div>`
    +BA.khay.map(k=>{ const con=haveMat(k)-BA.pha.filter(x=>x===k).length, can=U_.filter(x=>x===k).length>BA.pha.filter(x=>x===k).length; return `<button class="rm nl26 ${goi&&can&&!full_?'goi26':''}" data-ban="nl" data-k="${k}" ${con>0?'':'disabled'} data-t="${nl(k)}" data-d="Còn ${con}" aria-label="${nl(k)}">${veNL(k)}</button>` }).join('')
    +`<button class="go lac26 ${full_?'':'cho26'}" data-ban="pha" aria-label="Lắc và đưa món">${ICO.binh}</button>`;
}
function banSign(){ const e=$q('.sign'); e.innerHTML=`${ITEM.coin}<b>${S.coin}</b><span>${ICO.counter}<b>${sellState().n}/${DB.sellDrink.capDay}</b></span>`; e.dataset.t='Bán ở quán'; e.dataset.d=`Mỗi ngày bán tối đa ${DB.sellDrink.capDay} ly` }
function banBam(b){
  const k=b.dataset.ban; if(k==='thoat'){ banDong(); chotCa(); return } if(k==='vuon'){ banDong(); goRoom(NZ-1); return } if(BA.busy) return;
  if(k==='me'){ BA.me=true; BA.ly=null; BA.pha=[]; S_('tap') } else if(k==='khach'){ BA.me=false; const n=BA.g.findIndex(q=>q&&q.st==='ngoi'); if(n>=0){ chonKhach(n); return } }
  else if(k==='ly'){ BA.ly=b.dataset.id; bayKhay(BA.ly); S_('tap') } else if(k==='bo'){ BA.pha.splice(+b.dataset.j,1); S_('tap') }
  else if(k==='nl'){ const id=donNay(); if(!id||BA.pha.length>=unitsOf(DB.recipeById[id]).length){ S_('nav'); return } BA.pha.push(b.dataset.k); BA.cho=T; S_('feed') }
  else if(k==='pha'){ banPha(); return } homeDock();
}
async function banPha(){
  const id=donNay(), u=U.A, sq=seq; if(!id) return; const r=DB.recipeById[id], need=unitsOf(r).sort().join(), co=[...BA.pha].sort().join(), me_=BA.me, i=BA.sel, g=BA.g[i];
  if(BA.pha.length<unitsOf(r).length&&!(CT_MOI&&!(g&&g.la&&!me_)&&monBi(co))){ S_('nav'); BA.goi=1; homeDock(); const b=$q('.lac26'); b&&b.classList.add('lac25'); return }
  BA.busy=true; if(!me_) g.giu=true; root.classList.add('lacban'); face(u,'happy');
  add({img:sprite('binh',ICO.binh,160),life:1050,s:78,path:(p,t)=>{ p.x=u.x+34+Math.sin(t*46)*12; p.y=-TRAY-u.h*.72-Math.abs(Math.sin(t*23))*46; p.z=u.z+30; p.rot=Math.sin(t*46)*.5 }}); for(let n=0;n<5;n++){ S_('tap'); await tw(u,{rot:7,sy:1.05},100); await tw(u,{rot:-7,sy:.96},100) } tw(u,{rot:0,sy:1},80); if(seq!==sq||!BA.on) return;
  const bm=need!==co&&!(g&&g.la&&!me_)?monBi(co):null; if(g&&g.la&&!me_) await phaLa(g,i,need===co,sq); else if(bm) await phaBi(bm,me_,g,i,sq);
  else if(need!==co){ BA.goi=1; S_('lose'); face(u,'sad'); add({k:'puff',x:u.x+30,y:-TRAY-u.h*.8,z:u.z+30,c:'#8a7a6a',s:44,life:700,vy:-50}); if(g&&!me_){ g.kien-=.12; khachMat(g,'sad') } BA.pha=[]; homeDock(); await sleep(750); if(seq!==sq) return; face(u,'ok'); if(g&&!me_&&g.st==='ngoi') khachMat(g,'ok') }
  else if(me_){ craft(id); S.drink=id; BA.biet[id]=1; BA.goi=0; S_('levelup'); add({img:lyPic(id),life:1000,s:86,grow:1,path:(p,t)=>{ p.x=u.x+26*(1-t); p.y=-TRAY-u.h*(1.2-.6*E.in(t)); p.z=u.z+30 }}); await sleep(800); if(seq!==sq) return; hearts(u); num(u,buffText(r.buff).split(' · ')[0],'#8ff08a',30); BA.me=false; BA.ly=null; BA.pha=[]; const n=BA.g.findIndex(q=>q&&q.st==='ngoi'); BA.busy=false; if(n>=0) chonKhach(n) }
  else { const c0=S.coin; sellDrink(id); BA.biet[id]=1; if(!invOf().recipes.includes(id)){ invOf().recipes.push(id); S.coin+=40 } const an=S.coin-c0; BA.goi=0; add({img:lyPic(id),s:92,life:520,path:(p,t)=>{ p.x=lerp(u.x+30,g.x+30,E.io(t)); p.z=lerp(u.z+20,g.z+24,t); p.y=lerp(-TRAY-u.h*.7,-120,t)-Math.sin(Math.PI*t)*120 }}); await sleep(520); if(seq!==sq) return; khachMat(g,'happy'); S_('coin'); add({img:lyPic(id),x:g.x+34,y:-116,z:g.z+24,s:84,life:900});
    const m={x:g.x,z:g.z,h:150}; for(let j=0;j<6;j++) add({img:pic('heart'),x:g.x+rnd(-50,50),y:-150-rnd(0,70),z:g.z+20,vy:-rnd(60,110),s:rnd(20,34),life:950,t:-j*60}); add({k:'num',x:g.x,y:-250,z:g.z+20,vy:-60,txt:'+'+an,c:'#ffd93b',s:44,life:1100}); for(let j=0;j<5;j++) add({img:sprite('xu',ITEM.coin,96),s:34,life:700,t:-j*70,path:(p,t)=>{ p.x=lerp(g.x,u.x,E.io(t)); p.z=u.z+20; p.y=lerp(-140,-80,t)-Math.sin(Math.PI*t)*110 }}); banSign(); BA.pha=[]; khachRa(i,true); tw(u,{y:-46},140).then(()=>tw(u,{y:0},130,'in')); await sleep(500); face(u,'ok') }
  BA.busy=false; root.classList.remove('lacban'); if(g) g.giu=false; if(BA.on) homeDock(); banSign();
}
const homeCam25=()=>{ const x=cam.x; homeCam(); home.x=x; Object.assign(cam,{x}) };
async function banMo(){
  if(BA.on) return; capQuan(); BA.on=true; BA.ca={n:0,thu:0,von:0,mon:{}}; BA.busy=false; BA.me=false; BA.ly=null; BA.pha=[]; BA.g=[null,null,null]; BA.ct=0; root.classList.add('ban'); homeCam25(); banSign(); homeDock(); S_('nav'); const u=U.A; HM.wid++; walk(RW+80,96); await sleep(300); for(const i of [1,0,2]){ if(!BA.on) return; khachVao(i); await sleep(800) }
}
function banDong(){ if(!BA.on) return; BA.on=false; BA.busy=false; root.classList.remove('ban','lacban'); if(HM.on) homeCam25(); BA.g.forEach(g=>g&&g.e&&[g.e,g.b,g.t].forEach(e=>e.remove())); BA.g=[null,null,null]; if(HM.on){ face(U.A,'ok'); U.A.rot=0; homeDock() } }
function banTick(ms){ if(BA.ke) return;
  BA.g.forEach((g,i)=>{ if(!g||!g.e) return; if(g.st==='ngoi'&&!g.giu&&!g.la){ g.kien-=ms/CHO/kienGhe()*(BA.me?.3:1); if(g.kien<.22) khachMat(g,'sad'); if(g.kien<=0) khachRa(i,false) } khachVe(g,i) });
  if((BA.ct+=ms*satGuests())>2600){ BA.ct=0; const i=BA.g.indexOf(null); if(i>=0) khachVao(i); if(!BA.me&&donNay()&&T-BA.cho>7000&&!BA.busy&&!$q('.goi26')) homeDock() }
}
/* pet uống ly mang theo rồi mới đánh; trang bị cộng chí mạng và miễn nhiễm theo bộ */
/* o.yeu: nhóm vị mà boss vùng sợ. Ly đúng nhóm thì gây thêm 25%, như lời mô tả boss; bản gốc chỉ tính cho boss tháp */
function truocTran(o={},tang=1){ const g=gearBonus(), d=drinkOpt(tang); if(o.yeu){ const l=drinkBuffFor(tang); if(l&&!l.synth&&l.r.group===o.yeu) d.weakBonus=DB.weakBonusMult } return Object.assign({team:coDoi()?teamPets():[]},o,d,{gearCrit:g.crit,gearCleanse:g.cleanse}) }
function sauTran(won){ thangTran(won); consumeGear(won); if(S.drink&&Math.random()>=shopPerks().recipe) consumeDrink() }
/* đồ của người chơi không được cộng cho đối thủ: tạm cởi khi tính sức của con khác */
function khongDo(f){ const g=gearState(), e=g.equip; g.equip={weapon:null,armor:null,shield:null,cloak:null}; try{ return f() } finally{ g.equip=e } }
{ const e0=effStats, r0=makeRegionFoe; effStats=p=>p===S.pet?e0(p):khongDo(()=>e0(p)); makeRegionFoe=id=>khongDo(()=>r0(id)) }
