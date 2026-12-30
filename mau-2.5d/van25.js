/* ==========================================================
   MỖI BÉ MỘT KHÁC: hoa văn, dáng tai, dáng đuôi theo DNA riêng.
   Bản gốc đã gieo dna.ear, dna.tail nhưng chưa vẽ ra, và mỗi kiểu hoa văn chỉ có một hình cho mọi bé.
   Ở đây vị trí, cỡ, số lượng, hình đốm lấy từ chính DNA nên một bé luôn ra đúng một hình, không cần lưu thêm.
   ========================================================== */
function hat49(p){ const d=p.dna||{}, k=[p.species,Math.round(d.hue),d.size,d.ear,d.tail,d.pattern].join(); let h=2166136261; for(let i=0;i<k.length;i++){ h^=k.charCodeAt(i); h=Math.imul(h,16777619) }
  return (a=0,b=1)=>{ h=h+0x6D2B79F5|0; let t=Math.imul(h^h>>>15,1|h); t=t+Math.imul(t^t>>>7,61|t)^t; return a+((t^t>>>14)>>>0)/4294967296*(b-a) } }
const HINH49=[r=>`<circle r="${r}"/>`,
  r=>`<path d="M0 ${-r*1.25}L${r*1.15} ${r*.8}H${-r*1.15}z" stroke-width="2" stroke-linejoin="round"/>`,
  r=>`<path d="M0 ${-r*1.35}L${r} 0 0 ${r*1.35} ${-r} 0z" stroke-width="2" stroke-linejoin="round"/>`,
  r=>`<path d="M0 ${-r*1.4}Q${r*1.3} ${r*.2} ${r*.7} ${r*.8}Q0 ${r*1.4} ${-r*.7} ${r*.8}Q${-r*1.3} ${r*.2} 0 ${-r*1.4}z"/>`,
  r=>`<path d="M0 ${r}C${-r*2} ${-r*.3} ${-r*.8} ${-r*1.5} 0 ${-r*.4}C${r*.8} ${-r*1.5} ${r*2} ${-r*.3} 0 ${r}z"/>`,
  r=>`<circle r="${r}" fill="none" stroke-width="${r*.55}"/>`];
/* chỗ đặt đốm: trán, hai bên má ngoài, hông, chừa mắt miệng */
const CHO49=[[-13,-27],[13,-26],[0,-34],[-33,-6],[33,-4],[-36,16],[36,18],[-31,36],[31,38],[-17,52],[16,53],[-26,-18],[26,-17]];
function van49(p,c,idp){
  const R=hat49(p), k=p.dna.pattern, sang=R()<.38, d=sang?c.lite:c.line, m=sang?1.35:1, op=v=>Math.min(.95,v*m).toFixed(2), n1=v=>v.toFixed(1), dat=(x,y,r,h,g)=>`<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})">${HINH49[h](+n1(r))}</g>`;
  if(k===0){ const s=R()<.5?-1:1, h=Math.floor(R(0,6)); return `<g fill="${d}" stroke="${d}" opacity="${op(.6)}">${dat(s*R(20,30),R(-22,-15),R(4.2,6.2),h,R(-35,35))}</g>` }
  if(k===1){ const h=Math.floor(R(0,6)), n=5+Math.floor(R(0,5)), L=CHO49.map(v=>[R(),v]).sort((a,b)=>a[0]-b[0]).slice(0,n); return `<g fill="${d}" stroke="${d}" opacity="${op(.58)}">${L.map(([,[x,y]])=>dat(x+R(-4,4),y+R(-4,4),R(4.6,8.6),h,h===4?R(-20,20):R(0,120))).join('')}</g>` }
  if(k===2){ const n=3+Math.floor(R(0,3)), g=R(-24,24), w=R(4,7.5), nua=R()<.45, b=R(-7,7); let o=''; for(let i=0;i<n;i++){ const y=-26+i*78/(n-1); o+=nua?`<path d="M-52 ${n1(y)}q14 ${n1(b)} ${n1(R(19,29))} ${n1(R(-2,5))}"/><path d="M52 ${n1(y+R(-3,3))}q-14 ${n1(b)} ${n1(-R(19,29))} ${n1(R(-2,5))}"/>`:`<path d="M-54 ${n1(y)}Q0 ${n1(y+b*2)} 54 ${n1(y+R(-3,3))}"/>` } return `<g transform="rotate(${n1(nua?g*.3:g)} 0 16)" fill="none" stroke="${d}" stroke-width="${n1(w)}" stroke-linecap="round" opacity="${op(.5)}">${o}</g>` }
  if(k===3){ const s=R()<.5?-1:1, kieu=Math.floor(R(0,3)), h=R(16,32); const A=kieu===0?`<path d="M-60 ${n1(h)}q${n1(R(12,20))} ${n1(R(-24,-8))} ${n1(R(34,46))} ${n1(R(-6,6))}t40 ${n1(R(-6,6))} 40 0V90H-60z"/>`:kieu===1?`<path d="M${s*-4} -60Q${n1(s*R(4,14))} ${n1(R(-10,2))} ${n1(s*R(24,34))} ${n1(R(10,20))}T${s*60} ${n1(R(24,44))}V-60z"/>`:`<path d="M-60 -60H60V${n1(R(-22,-12))}Q${n1(R(18,30))} ${n1(R(-12,-2))} 0 ${n1(R(-26,-18))}T-60 ${n1(R(-18,-8))}z"/>`;
    return `<g fill="${d}" stroke="${d}" opacity="${op(.46)}">${A}${dat(-s*R(27,34),R(22,40),R(4,7),0,0)}</g>` }
  if(k===4){ const a=Math.floor(R(0,8))*45; return `<g transform="rotate(${a} 0 16)"><rect x="-80" y="-70" width="160" height="172" fill="url(#gr${idp})" opacity="${n1(R(.75,.95))}"/></g><g fill="${c.lite}" opacity=".6">${[0,1,2].map(()=>{ const [x,y]=CHO49[Math.floor(R(0,11))]; return `<circle cx="${n1(x+R(-3,3))}" cy="${n1(y+R(-3,3))}" r="${n1(R(1.8,3.6))}"/>` }).join('')}</g>` }
  const n=3+Math.floor(R(0,3)), am=R(5,12), bw=R(18,32), g=R(-30,30); let o=''; for(let i=0;i<n;i++){ const y=-26+i*80/(n-1), x=-66+R(-8,8); o+=`<path d="M${n1(x)} ${n1(y)}q${n1(bw/2)} ${n1(am)} ${n1(bw)} 0t${n1(bw)} 0 ${n1(bw)} 0 ${n1(bw)} 0 ${n1(bw)} 0"/>` }
  return `<g transform="rotate(${n1(g)} 0 16)" fill="none" stroke="${d}" stroke-width="${n1(R(2.6,4.4))}" opacity="${op(.55)}">${o}</g>`;
}
/* Glacio: mặt cắt băng hình thoi, tam giác riêng từng bé, thay cho hai hình thoi giống nhau ở mọi bé */
function bang49(p){ const R=hat49(p); for(let i=0;i<40;i++) R(); const n=3+Math.floor(R(0,3)), L=[[-24,-14],[25,-8],[-27,22],[27,26],[-9,44],[12,42],[2,-32]].map(v=>[R(),v]).sort((a,b)=>a[0]-b[0]).slice(0,n);
  return `<g fill="#fff">${L.map(([,[x,y]])=>{ const a=R(5,11), b=a*R(1.3,1.9), t=R()<.5; return `<path transform="translate(${(x+R(-4,4)).toFixed(1)} ${(y+R(-4,4)).toFixed(1)}) rotate(${R(-28,28).toFixed(0)})" d="${t?`M0 ${(-b).toFixed(1)}L${a.toFixed(1)} ${(b*.6).toFixed(1)}H${(-a).toFixed(1)}z`:`M0 ${(-b).toFixed(1)}L${a.toFixed(1)} 0 0 ${b.toFixed(1)} ${(-a).toFixed(1)} 0z`}" opacity="${R(.28,.55).toFixed(2)}"/>` }).join('')}</g>` }
/* tai co giãn quanh chính gốc tai nên không trôi khỏi đầu; Tai to (bản gốc phóng cả cụm 1.35 quanh giữa thân) cũng tính lại quanh gốc và cắm sâu hơn vào đầu */
const TAI49=[[1,1],[.94,1.32],[1.2,.94],[.86,.74]], GOC49={beano:[21,-31],milku:[24,-27],cacao:[19,-31],glacio:[21,-31],matcha:[0,-42],citrus:[0,-37]};
function tai49(p,s){ const [kx,ky]=TAI49[p.dna.ear&3], to=p.traits&&p.traits.includes('bigear'), f=to?1.5:1, [gx,gy]=GOC49[p.species]||[0,-34], ng=to?1/1.35:1, sau=to?({beano:9,glacio:11}[p.species]||4):0, vao=to&&gx?({beano:3,glacio:5}[p.species]||0):0;
  const t=x=>`${ng===1?'':`scale(${ng.toFixed(4)}) `}translate(${x-Math.sign(x)*vao} ${gy+sau}) scale(${(kx*f).toFixed(3)} ${(ky*f).toFixed(3)}) translate(${-x} ${-gy})`;
  if(!to&&kx===1&&ky===1) return s; if(/<g/.test(s)||!gx) return [s,t(0)];
  return s.replace(/<(path|ellipse|rect|circle)([^>]*?(?: d="M| cx="| x=")(-?[\d.]+))/g,(m,a,b,x)=>`<${a} transform="${t(+x<0?-gx:gx)}"${b}`) }
/* Đuôi đôi: đuôi thứ hai xòe ra hẳn một hướng khác */
const XOE49={beano:58,citrus:58,matcha:62,glacio:-84,cacao:-62,milku:-72};
const duoiDoi=(p,s)=>p.traits&&p.traits.includes('twintail')?s.replace('<g transform="translate(-6 6)">',`<g transform="translate(35 39) rotate(${XOE49[p.species]||50}) scale(.95) translate(-35 -39)">`):s;
const DUOI49=['','translate(35 39) rotate(16) scale(1.04 1.18) translate(-35 -39)','translate(35 39) scale(1.28) translate(-35 -39)','translate(35 39) scale(.76) translate(-35 -39)'];
{ const s0=speciesParts, v0=patternDefs, rieng=p=>p.dna&&p.species!=='automa'&&!p.spirit&&!p.model&&!p._quai&&!p._tet, boc=(s,t,k)=>s?`<g class="ta49" data-k="${k}"${t?` transform="${t}"`:''}>${s}<!--ta--></g>`:s;
  speciesParts=function(p,c){ const r=s0(p,c); return rieng(p)?{...r,accent:p.species==='glacio'?bang49(p):r.accent,ears:(e=>Array.isArray(e)?boc(e[0],e[1],'tai'):boc(e,'','tai'))(tai49(p,r.ears)),tail:boc(r.tail,DUOI49[p.dna.tail&3],'duoi')}:r };
  patternDefs=function(p,c,id){ return rieng(p)?van49(p,c,id):v0(p,c,id) };
}
