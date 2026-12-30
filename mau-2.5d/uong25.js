/* ==========================================================
   ĐỒ UỐNG VẼ LẠI: ly có miệng tròn nhìn hơi từ trên xuống, nước chuyển màu, đá trong, topping vẽ chi tiết.
   Mỗi món một thiết kế trong LY50: [ly, các lớp màu từ đáy lên [màu, phần], đồ trong ly, đồ trang trí].
   Khung hình vẫn 100x120 như bản gốc nên thay vào drinkSVG là mọi màn đổi theo.
   ========================================================== */
const LY_MOI=false; /* bật khi bộ hình được duyệt */
const VI='#4a2114', G5=(w=2.2)=>`stroke="${VI}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
/* trộn màu: k>0 sáng lên, k<0 tối đi */
const mau5=(c,k)=>{ const n=parseInt(c.slice(1),16), t=k>0?255:20; return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(t-v)*Math.abs(k)).toString(16).padStart(2,'0')).join('') };
/* ly: tâm x, miệng (y, rx, ry), đáy (y, rx, ry), mức nước */
const COC5={
  cao:{x:49,t:[27,22,5.6],d:[107,16.500,4.400],m:36},
  nap:{x:49,t:[40,24,6],d:[108,17,4.400],m:45},
  thap:{x:50,t:[52,27,7],d:[106,22.500,5.600],m:60},
  tulip:{x:49,t:[33,23,6],d:[93,11,3.200],m:39},
  tach:{x:46,t:[58,27,8],d:[100,14,4],m:62},
  coc:{x:45,t:[48,23,6.600],d:[105,20,5],m:52}
};
const mep5=(C,y)=>{ const k=(y-C.t[0])/(C.d[0]-C.t[0]); return [C.t[1]+(C.d[1]-C.t[1])*k,C.t[2]+(C.d[2]-C.t[2])*k] };
const than5=(C,k,y0=C.t[0])=>{ const [r,ry]=mep5(C,y0), x=C.x, [yd,rd,qd]=C.d; if(k==='tulip') return `M${x-r} ${y0}Q${x-r} ${yd-16} ${x-rd} ${yd}A${rd} ${qd} 0 0 0 ${x+rd} ${yd}Q${x+r} ${yd-16} ${x+r} ${y0}`; if(k==='tach') return `M${x-r} ${y0}Q${x-r+1} ${yd-6} ${x-rd} ${yd}A${rd} ${qd} 0 0 0 ${x+rd} ${yd}Q${x+r-1} ${yd-6} ${x+r} ${y0}`; return `M${x-r} ${y0}L${x-rd} ${yd}A${rd} ${qd} 0 0 0 ${x+rd} ${yd}L${x+r} ${y0}` };
const elp=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
/* viên đá: ba mặt trong suốt */
let PHANG5=false; /* nhìn thẳng, mảng phẳng như hình bản gốc */
const da5=(x,y,s,a,m='#dff3fb')=>PHANG5?`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><rect x="-6.500" y="-6.500" width="13" height="13" rx="3.200" fill="#d6ebf2" fill-opacity=".86" stroke="#9cc3d4" stroke-width="2.600"/><path d="M-3.200 2.500V-1.500Q-3.200-3.200-1.500-3.200H1" fill="none" stroke="#fff" stroke-width="1.900" stroke-linecap="round"/></g>`:`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-7-3L0-7 7-3 7 5 0 9-7 5z" fill="${m}" fill-opacity=".5" stroke="#fff" stroke-opacity=".85" stroke-width="1.300" stroke-linejoin="round"/><path d="M-7-3L0-7 7-3 0 1z" fill="#fff" fill-opacity=".72"/><path d="M0 1L7-3V5L0 9z" fill="${mau5(m,-.25)}" fill-opacity=".28"/><path d="M-4.500 1.500v3" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/></g>`;
/* lát cam chanh: vỏ, cùi, múi, bóng */
const lat5=(x,y,r,c,a=0,w=1.900)=>`<g transform="translate(${x} ${y}) rotate(${a})">${elp(1.500,1.300,r,r,mau5(c,-.3),G5(w))}${elp(0,0,r,r,c,G5(w))}${elp(0,0,r*.83,r*.83,'#fff7dc')}${times(8,i=>`<path d="M0-1.200L${-r*.24}${-r*.7}Q0${-r*.84} ${r*.24}${-r*.7}z" fill="${mau5(c,.12)}" transform="rotate(${i*45})"/>`)}<path d="M${-r*.55}${-r*.3}Q${-r*.3}${-r*.62} ${r*.05}${-r*.64}" stroke="#fff" stroke-width="1.400" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
const la5=(x,y,s,a,c='#58ad4c')=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0Q-8-7-3-17 7-12 0 0z" fill="${c}" ${G5(1.700)}/><path d="M0 0Q5-7-3-17 7-12 0 0z" fill="${mau5(c,-.2)}"/><path d="M0-1Q-.500-8-2.500-14" stroke="${mau5(c,.5)}" stroke-width="1" fill="none" stroke-linecap="round"/></g>`;
const hoi5=x=>[[-9,0],[1,-5],[11,0]].map(([d,y])=>`<path d="M${x+d} ${48+y}q-6-7 0-14t0-14" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" opacity=".85"/><path d="M${x+d} ${48+y}q-6-7 0-14t0-14" fill="none" stroke="#d9c4a8" stroke-width="1.600" stroke-linecap="round"/>`).join('');
/* ống hút: thân tròn, sọc chéo, miệng ống hở */
const ong5=(x1,y1,x2,y2,w,c,id)=>{ const a=Math.atan2(y2-y1,x2-x1)*180/Math.PI-90, L=Math.hypot(x2-x1,y2-y1); return `<g transform="translate(${x1} ${y1}) rotate(${a})"><path d="M${-w/2} 0V${L}H${w/2}V0z" fill="#fffaf0" ${G5(1.900)}/>${times(Math.floor(L/9),i=>`<path d="M${-w/2+.9} ${i*9+7}L${w/2-.9} ${i*9+3}v3.600L${-w/2+.9} ${i*9+10.600}z" fill="${c}"/>`)}<path d="M${w/2-1.700} 1V${L}" stroke="#4a2114" stroke-opacity=".18" stroke-width="1.800"/>${elp(0,0,w/2,w/4.200,mau5(c,-.35),G5(1.700))}</g>` };
/* kem: ba tầng bông, viền dưới chảy nhẹ */
const kem5=(x,y,r,c='#fff6e4')=>`<path d="M${x-r} ${y+2}Q${x-r-3} ${y-9} ${x-r*.62} ${y-10}Q${x-r*.6} ${y-19} ${x-r*.12} ${y-18}Q${x+r*.1} ${y-25} ${x+r*.32} ${y-17}Q${x+r*.74} ${y-18} ${x+r*.7} ${y-9}Q${x+r+3} ${y-8} ${x+r} ${y+2}Q${x+r*.72} ${y+9} ${x+r*.42} ${y+4}Q${x+r*.1} ${y+11} ${x-r*.22} ${y+5}Q${x-r*.6} ${y+11} ${x-r} ${y+2}z" fill="${c}" ${G5(2)}/><path d="M${x-r*.6} ${y-9}Q${x} ${y-3} ${x+r*.66} ${y-8}M${x-r*.1} ${y-17}Q${x+r*.12} ${y-13} ${x+r*.32} ${y-16}" stroke="${mau5(c,-.16)}" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M${x+r*.7} ${y-8}Q${x+r+1} ${y-7} ${x+r-.8} ${y+1}Q${x+r*.74} ${y+6} ${x+r*.45} ${y+2}Q${x+r*.8} ${y} ${x+r*.7} ${y-8}z" fill="${mau5(c,-.12)}"/><path d="M${x-r*.78} ${y-5}q1-3 3.500-3.500" stroke="#fff" stroke-width="2.200" fill="none" stroke-linecap="round"/>`;
/* đồ nằm trong ly: x, y tính theo tâm ly và mức nước m */
const TRONG5={
  da:(C,m)=>da5(C.x-9,m+7,1.050,-12)+da5(C.x+7,m+9,1.050,16)+da5(C.x-3,m+22,.95,8),
  dakhuay:(C,m)=>da5(C.x-10,m+5,1.100,-10)+da5(C.x+8,m+6,1.100,14)+da5(C.x-1,m+19,1,30),
  tranchau:(C)=>[[-11,-3],[-4,-1],[4,-1.500],[11,-3],[-8,-9],[0,-8],[8,-9],[-12,-15],[-3,-15],[5,-15.500],[12,-15],[-7,-21.500],[1.500,-22],[9,-21]].map(([x,y])=>elp(C.x+x,C.d[0]+y,4.100,4,'#3a2015','stroke="#1f0f08" stroke-width="1"')+elp(C.x+x-1.300,C.d[0]+y-1.400,1.200,.9,'#c98a5a')).join(''),
  duongden:(C,m)=>[[-15,4,40],[-6,2,30],[5,3,44],[14,2,34]].map(([x,y,h])=>`<path d="M${C.x+x} ${m+y}q5 ${h*.25} 0 ${h*.5}t-1 ${h*.5}" fill="none" stroke="#8a4a1c" stroke-width="5.500" stroke-linecap="round" opacity=".8"/><path d="M${C.x+x-1} ${m+y+2}q4 ${h*.22} 0 ${h*.42}" fill="none" stroke="#d9984e" stroke-width="1.600" stroke-linecap="round" opacity=".8"/>`).join(''),
  van:(C,m)=>[[-12,14],[2,10],[12,16]].map(([x,h])=>`<path d="M${C.x+x-4} ${m+18}q2 ${h} 6 ${h*.5}t5 ${h}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".38"/>`).join(''),
  dao:(C,m)=>[[-8,30,-18],[7,40,20],[-5,52,8]].map(([x,y,a])=>`<g transform="translate(${C.x+x} ${m+y}) rotate(${a})"><path d="M-9 1Q0-9 9 1 0 8-9 1z" fill="#ffab5e" ${G5(1.600)}/><path d="M-6.500 0Q0-6 6.500 0" fill="none" stroke="#ff7a4a" stroke-width="2"/><path d="M-4 3Q0 4.500 4 3" fill="none" stroke="#ffe0ac" stroke-width="1.600" stroke-linecap="round"/></g>`).join(''),
  hatdam:(C,m)=>times(9,i=>elp(C.x-14+(i*11)%29,m+13+(i*17)%44,.9,.9,'#5f7f2a','opacity=".5"'))
};
/* đồ trên mặt và miệng ly */
const NGOAI5={
  ongdo:(C,m,id)=>'', /* ống hút vẽ riêng, nằm sau thành ly */
  kemmuoi:(C,m)=>kem5(C.x,C.t[0]+2,C.t[1]-.5)+[[-10,-9],[-3,-14],[5,-12],[11,-5],[-14,-2],[1,-4]].map(([x,y])=>`<path d="M${C.x+x-1.400} ${C.t[0]+y}l1.400-1.400 1.400 1.400-1.400 1.400z" fill="#fff" stroke="#b98a5c" stroke-width=".8"/>`).join('')+[[-7,-5],[4,-7],[9,-10],[-1,-10]].map(([x,y])=>elp(C.x+x,C.t[0]+y,1,1,'#7a4522')).join(''),
  cam:C=>lat5(C.x+C.t[1]-1,C.t[0]-3,11.500,'#ff9d2e',12), chanh:C=>lat5(C.x+C.t[1]-2,C.t[0]-2,10,'#a4d64a',12),
  sa:C=>`<g transform="translate(${C.x-13} ${C.t[0]+15}) rotate(-13)"><path d="M-3 0V-24Q-5-31-9-35 0-34 1-27 4-33 9-34 4-28 3-22V0z" fill="#b8d86a" ${G5(1.800)}/><path d="M0-1V-23M-3-9H3M-3-16H3" stroke="#7fa63a" stroke-width="1.300"/><path d="M-3 0V-12H3V0z" fill="#f3efc6" opacity=".75"/></g>`,
  bacha:C=>la5(C.x-11,C.t[0]+1,1,-48)+la5(C.x-9,C.t[0]+1,1.050,22)+la5(C.x-10,C.t[0]+2,1.150,-12,'#6cc25a'),
  bot:(C,m,id,mau='#5f8f34')=>times(13,i=>elp(C.x-13+(i*7.300)%27,m-1.800+(i*2.700)%4.500,.95+(i%3)*.3,.7,mau)),
  timsua:(C,m)=>`<g transform="translate(${C.x} ${m})"><path d="M0 3.500Q-13-.5-7-3.600-2.500-5 0-2 2.500-5 7-3.600 13-.5 0 3.500z" fill="#fff8e8"/><path d="M-10 1.500Q0 6 10 1.500" stroke="#fff8e8" stroke-width="1.300" fill="none" stroke-linecap="round"/></g>`,
  bo:C=>`<g transform="translate(${C.x+C.t[1]-1} ${C.t[0]-4}) rotate(24)"><path d="M0-15Q7-13 8.500-3 10 9 0 10-10 9-8.500-3-7-13 0-15z" fill="#3f7a34" ${G5(1.900)}/><path d="M0-12Q5-10 6.300-2.500 7.500 7.300 0 7.800-7.500 7.300-6.300-2.500-5-10 0-12z" fill="#dbe87e"/><path d="M0-12Q5-10 6.300-2.500 7.500 7.300 0 7.800 5 4 4-2.500 3-9 0-12z" fill="#a9cc52"/>${elp(0,2,3.700,3.900,'#8a4e26',G5(1.300))}${elp(-1.200,.7,1,1,'#d99a62')}</g>`,
  suadac:(C,m)=>`<path d="M${C.x-14} ${m-.5}q5-4 9 0t9 0 9-.5" fill="none" stroke="#fff6dc" stroke-width="2.600" stroke-linecap="round"/>`,
  atiso:(C,m)=>`<g transform="translate(${C.x-2} ${m-3})">${[-72,-38,38,72,0].map((a,i)=>`<path d="M0 3Q-7-4 0-15 7-4 0 3z" fill="${i===4?'#f0567a':i%2?'#d8345e':'#c02650'}" ${G5(1.600)} transform="rotate(${a})"/>`).join('')}<path d="M-5 2Q0 6 5 2 3-3 0-3T-5 2z" fill="#8fbf4e" ${G5(1.400)}/><path d="M0-3V-9" stroke="#ffd24a" stroke-width="1.600" stroke-linecap="round"/></g>`,
  gung:(C,m)=>[[-8,1,-14],[7,-1,16]].map(([x,y,a])=>`<g transform="translate(${C.x+x} ${m+y}) rotate(${a})">${elp(0,1.200,7,3.300,'#b98a3a')}${elp(0,0,7,3.300,'#f6dc8c',G5(1.500))}${elp(0,0,4.200,1.700,'none','stroke="#d4a84a" stroke-width="1.100"')}</g>`).join(''),
  /* nụ atisô xanh Đà Lạt: vảy xếp ba tầng, chóp ánh tím */
  nuatiso:C=>`<g transform="translate(17 97) rotate(-14)"><path d="M-2.500 6V12H2.500V6z" fill="#8fb35a" ${G5(1.700)}/>${[[-7,2,-38],[7,2,38],[-4,-2,-20],[4,-2,20],[0,-5,0]].map(([x,y,a])=>`<path d="M0 7Q-7 2-4.500-6-2-10 0-12 2-10 4.500-6 7 2 0 7z" fill="#8fbf5e" transform="translate(${x} ${y}) rotate(${a})" ${G5(1.600)}/><path d="M-2.600-7.500Q-1-10.500 0-11.500 1-10.500 2.600-7.500 0-5.500-2.600-7.500z" fill="#a884c8" transform="translate(${x} ${y}) rotate(${a})"/>`).join('')}<path d="M0 9Q-9 7-7-1-2 1 0 6 2 1 7-1 9 7 0 9z" fill="#78a84c" ${G5(1.600)}/></g>`,
  hoi:C=>hoi5(C.x)
};
const LY50={
  ca_phe_muoi:['cao',[['#f3dcae',.12],['#8a5a34',.1],['#2a150c',.44],['#5a3018',.34]],'da','kemmuoi',{ong:'#e8583c'}],
  tra_dao_cam_sa:['cao',[['#e8782e',.45],['#f7a83c',.55]],'dao dakhuay','sa cam',{ong:'#ff8fa8'}],
  sua_tuoi_tcdd:['nap',[['#c98a4e',.2],['#f5e2c4',.3],['#fffaf0',.5]],'duongden tranchau','',{ong:'#8a5ae0',to:1}],
  matcha_latte:['cao',[['#fffaf0',.48],['#a9cf6a',.12],['#6fae3e',.4]],'van dakhuay','bot',{ong:'#5fae4a'}],
  sinhto_bo:['tulip',[['#a8c94e',.5],['#c6de72',.5]],'hatdam','suadac bo',{ong:'#5fae4a',to:1}],
  atiso_nong:['tach',[['#a86a1c',.5],['#d99a3a',.5]],'','gung nuatiso hoi',{men:['#fff4e0','#e8c79a','#6f9f4a']}]
};
let UID5=0;
function ly50(r){
  const D=LY50[r.id]; if(!D) return null;
  const [k,L,trong,ngoai,o]=D, C0=COC5[k], C=PHANG5&&k!=='tach'&&k!=='coc'?{...C0,t:[C0.t[0],C0.t[1],.6],d:[C0.d[0]+2,C0.d[1],1.200]}:C0, id='l5'+(UID5++), x=C.x, [yt,rt,qt]=C.t, [yd,rd,qd]=C.d, m=C.m, [rm,qm]=mep5(C,m), su=k==='tach'||k==='coc', day=yd+qd, B=than5(C,k), tren=L[L.length-1][0], ds=s=>s.split(' ').filter(Boolean);
  let y=1; const st=[]; L.forEach(([c,f],i)=>{ const e=PHANG5?.002:.035; st.push([y-(i?e:0),c]); y-=f; st.push([y+e,c]) });
  const grad=`<linearGradient id="${id}n" x1="0" x2="0" y1="${m}" y2="${day}" gradientUnits="userSpaceOnUse">${st.reverse().map(s=>`<stop offset="${Math.max(0,Math.min(1,s[0])).toFixed(3)}" stop-color="${s[1]}"/>`).join('')}</linearGradient><linearGradient id="${id}b" x1="0" x2="1"><stop offset="0" stop-color="#2a0f04" stop-opacity=".3"/><stop offset=".2" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0f04" stop-opacity=".34"/></linearGradient><clipPath id="${id}c"><path d="${than5(C,k,m)}z"/>${elp(x,m,rm,qm,'#000')}</clipPath>`;
  const bong=elp(x+2,su||k==='tulip'?111:110.500,rd+13,5,'#3a1a0e','opacity=".2"'), hut=o.ong?(o.to?ong5(x+12,7,x+3,yd-7,8,o.ong):ong5(x+9,4,x+1,yd-6,5.400,o.ong)):'';
  const DS=ds(ngoai), ve=t=>NGOAI5[t]?NGOAI5[t](C,m,id):'', matN=['bot','timsua','suadac','atiso','gung'], truoc=DS.filter(t=>!matN.includes(t)&&t!=='sa'), mat=DS.filter(t=>matN.includes(t));
  let s;
  if(su){ const [a,b,v]=o.men; s=`${elp(x,105,rd+22,8,mau5(b,-.1),G5(2.200))}${elp(x,102.500,rd+22,7.500,a,G5(2.200))}${elp(x,102.500,rd+12,4.300,b,'opacity=".7"')}
    <path d="M${x+rt-3} ${yt+8}q17-3 15 10-2 12-21 12" fill="none" ${G5(8.500)}/><path d="M${x+rt-3} ${yt+8}q17-3 15 10-2 12-21 12" fill="none" stroke="${a}" stroke-width="4.500" stroke-linecap="round"/>
    <path d="${B}z" fill="${a}" ${G5(2.400)}/><path d="${B}z" fill="url(#${id}b)"/><path d="M${x-rt+2.500} ${yt+13}Q${x} ${yt+26} ${x+rt-2.500} ${yt+13}" fill="none" stroke="${v}" stroke-width="3.400"/><path d="M${x-rt+6} ${yt+21}Q${x} ${yt+33} ${x+rt-6} ${yt+21}" fill="none" stroke="${v}" stroke-width="1.500"/>
    ${elp(x,yt,rt,qt,a,G5(2.400))}${elp(x,yt+1.300,rt-3.200,qt-2,mau5(L[0][0],-.15))}${elp(x,yt+2.200,rt-4.500,qt-2.900,tren)}<path d="M${x-rt+9} ${yt+1}q7-4 14-3.600" stroke="#fff" stroke-width="1.800" fill="none" stroke-linecap="round" opacity=".7"/>${mat.map(ve).join('')}<path d="M${x-rt+5} ${yt+12}q1 11 7 18" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round" opacity=".85"/>${truoc.map(ve).join('')}` }
  else { const chan=k==='tulip'?`<path d="M${x-4} ${yd+2}Q${x-2.500} ${yd+8} ${x-4} ${yd+11}H${x+4}Q${x+2.500} ${yd+8} ${x+4} ${yd+2}z" fill="#dcebf0" ${G5(2)}/>${elp(x,107,15,4.500,'#e9f4f7',G5(2.200))}<path d="M${x-9} 106q4-2 9-2" stroke="#fff" stroke-width="1.800" fill="none" stroke-linecap="round"/>`:'';
    s=`${chan}<path d="${B}z" fill="#eaf6fa" fill-opacity=".62"/>${elp(x,yt,rt,qt,'#f4fbfd','fill-opacity=".8"')}${DS.includes('sa')?ve('sa'):''}
    <g clip-path="url(#${id}c)"><path d="M0 ${m-9}H100V120H0z" fill="url(#${id}n)"/></g>${elp(x,m,rm,qm,mau5(tren,.22))}${elp(x,m+.8,rm-2.500,Math.max(.2,qm-1.400),tren)}
    ${hut}${mat.map(ve).join('')}<g clip-path="url(#${id}c)">${hut?`<path d="M0 ${m+2.500}H100V120H0z" fill="url(#${id}n)" opacity="${o.to||L.length>2?.93:.72}"/>`:''}${ds(trong).map(t=>TRONG5[t]?TRONG5[t](C,m):'').join('')}<path d="${B}z" fill="url(#${id}b)"/></g>
    <path d="${B}" fill="none" ${G5(2.400)}/><path d="M${x-rd+.6} ${yd-1.500}A${rd} ${qd} 0 0 0 ${x+rd-.6} ${yd-1.500}" fill="none" stroke="#fff" stroke-width="1.700" opacity=".55"/>
    <path d="M${x-rt+5.500} ${yt+13}L${x-rd+(k==='tulip'?-3:4)} ${yd-(k==='tulip'?22:16)}" stroke="#fff" stroke-width="3.600" stroke-linecap="round" opacity=".72"/><path d="M${x+rt-5} ${yt+17}l-1.200 15" stroke="#fff" stroke-width="1.900" stroke-linecap="round" opacity=".55"/>
    <path d="M${x-rt} ${yt}A${rt} ${qt} 0 0 0 ${x+rt} ${yt}" fill="none" ${G5(2.400)}/><path d="M${x-rt} ${yt}A${rt} ${qt} 0 0 1 ${x+rt} ${yt}" fill="none" ${G5(k==='nap'?0:1.800)}/>
    ${k==='nap'?`<path d="M${x-rt-1.500} ${yt}Q${x-rt+1} ${yt-23} ${x-7} ${yt-24}H${x+7}Q${x+rt-1} ${yt-23} ${x+rt+1.500} ${yt}A${rt+1.500} ${qt} 0 0 1 ${x-rt-1.500} ${yt}z" fill="#f2fafc" fill-opacity=".5" ${G5(2.400)}/><path d="M${x-rt-2.500} ${yt}A${rt+2.500} ${qt+1} 0 0 0 ${x+rt+2.500} ${yt}v3.500A${rt+2.500} ${qt+1} 0 0 1 ${x-rt-2.500} ${yt+3.500}z" fill="#fff" ${G5(2)}/><path d="M${x-rt+5} ${yt-6}q1.500-9 8-12" stroke="#fff" stroke-width="3.200" fill="none" stroke-linecap="round"/>${o.ong?ong5(x+12,7,x+9.300,yt-19.500,8,o.ong):''}`:''}${(PHANG5?`<path d="M${x-rt-2.500} ${yt}H${x+rt+2.500}" stroke="#c5d6d6" stroke-width="5.800" stroke-linecap="round"/>`:'')+truoc.map(ve).join('')}`;
    if(k==='cao') s+=[[-15,52,1.500],[13,63,1.700],[-11,78,1.300],[11,86,1.200]].map(([a,b,c])=>`<path d="M${x+a} ${b-c*2}q${c*1.500} ${c*2} 0 ${c*3}t0-${c*3}z" fill="#fff" opacity=".75"/>${elp(x+a,b,c,c*1.200,'#fff','opacity=".8"')}`).join('') }
  return `<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg"><defs>${grad}</defs>${bong}${s}</svg>`;
}
/* nét: 'dam' viền nâu đậm; 'nhat' viền mảnh cùng tông với từng mảng; 'cu' thành ly dày xanh nhạt, mảng phẳng như hình bản gốc */
const NET5={ nhat:{ly:'#a3bcc4',w:.86,wly:1.15,am:.42}, cu:{ly:'#c5d6d6',w:1.1,wly:1.95,am:.26} };
const am5=(c,k)=>{ const n=parseInt(c.slice(1),16), t=[122,66,34]; return '#'+[n>>16,n>>8&255,n&255].map((v,i)=>Math.round(v+(t[i]-v)*k).toString(16).padStart(2,'0')).join('') };
function net5(svg,kieu,su){
  const N=NET5[kieu]; if(!N) return svg;
  svg=svg.replace(/<(path|ellipse|circle)\b[^>]*stroke="#4a2114"[^>]*>/g,t=>{ if(/stroke-opacity/.test(t)) return t; const f=(t.match(/ fill="(#[0-9a-f]{6})"/)||[])[1], ly=!f||f==='#f2fafc'||f==='#dcebf0'||f==='#e9f4f7'||(!su&&/v3\.500A/.test(t)), c=ly?(su?'#dcc6a4':N.ly):am5(f,N.am), k=ly&&!su?N.wly:N.w; return t.replace('stroke="#4a2114"',`stroke="${c}"`).replace(/stroke-width="([\d.]+)"/,(_,w)=>`stroke-width="${(w*k).toFixed(2)}"`) });
  if(kieu==='cu') svg=svg.replace(/(<linearGradient id="\w+b"[\s\S]*?<\/linearGradient>)/,m=>m.replace(/stop-opacity="([\d.]+)"/g,(_,o)=>`stop-opacity="${(o*.12).toFixed(2)}"`)).replace(/stroke="#fff" stroke-opacity="\.85" stroke-width="1\.300"/g,'stroke="#8fc3dc" stroke-width="1.700"').replace(/fill-opacity="\.5" stroke="#8fc3dc"/g,'fill-opacity=".72" stroke="#8fc3dc"');
  return svg;
}
const lyCu5=drinkSVG, NET_LY='nhat', lyMoi5=(r,k=NET_LY)=>{ PHANG5=k==='cu'; const s=ly50(r); PHANG5=false; return s&&net5(s,k,LY50[r.id][0]==='tach'||LY50[r.id][0]==='coc') };
if(LY_MOI) drinkSVG=r=>lyMoi5(r)||lyCu5(r);
