/* ==========================================================
   PHONG CẢNH MÀN MỞ ĐẦU: vẽ một lần lên canvas, mỗi nhà một vùng. Dùng: PC53.canh(canvas,'matcha',{dx,sx,sr}).
   dx, sx: chỗ sáng trên đất và chỗ mặt trời (0..1 chiều ngang), sr: phóng mặt trời. Cũng giữ huy hiệu (an) và bục đá (buc).
   ========================================================== */
const PC53=(()=>{
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mixc=(a,b,t)=>{const h=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));a=h(a);b=h(b);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const al=(c,a)=>c+Math.round(a*255).toString(16).padStart(2,'0');
const rr=(x,a,b,w,h,r)=>{x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
/* mỗi nhà một vùng: sky trời trên xuống, sun [x,y,bán kính,màu], m ba lớp núi, g đất, lit ánh sáng, dk màu tối viền, jag độ nhọn của núi */
const V={
 beano:{sky:['#5b3a78','#c4547a','#f58a5a','#ffd08a'],sun:[.5,.5,.17,'#fff0c0'],m:['#a9587f','#8a3f62','#6b2b45'],mist:'#ffb27a',g:['#a8442c','#3a1220'],lit:'#ffb36a',dk:'#240a18',jag:.2},
 milku:{sky:['#5f8fc4','#a7cbe6','#f6e6d6','#ffe9c4'],sun:[.5,.42,.13,'#fffaf0'],m:['#a9bfda','#86a9b8','#6d9a86'],mist:'#fff4e2',g:['#7fb064','#1f4a3a'],lit:'#fff3cf',dk:'#12302c',jag:.35},
 matcha:{sky:['#1f6f6c','#5fb59a','#d6ecb0','#fff3b8'],sun:[.5,.4,.14,'#fffde0'],m:['#7fbfa0','#4f9a78','#2f7a56'],mist:'#eaf7c8',g:['#4f9a3c','#0d3324'],lit:'#e6f79a',dk:'#062019',jag:.45},
 cacao:{sky:['#2a1540','#7a2350','#d9484a','#ffa25e'],sun:[.5,.56,.19,'#ffd9a0'],m:['#8a2c50','#5f1c40','#431232'],mist:'#ff8a5a',g:['#5a2028','#1a0818'],lit:'#ff9a5a',dk:'#14040f',jag:.15},
 citrus:{sky:['#2f9ac0','#8fd4cc','#ffeb9a','#ffc65a'],sun:[.5,.42,.17,'#fffbd8'],m:['#a5cfae','#8cba62','#6b9e3a'],mist:'#fff2b0',g:['#8f9a34','#2c3812'],lit:'#fff0a0',dk:'#22260a',jag:.25},
 glacio:{sky:['#0c1b4a','#1d4a8a','#4fa0c8','#c4ecf2'],sun:[.5,.34,.1,'#f2fdff'],m:['#7fb6da','#4c84b8','#2d5a92'],mist:'#cdeffa',g:['#7fc0dc','#143462'],lit:'#d8f8ff',dk:'#08153a',jag:1}};
function ridge(x,W,y,amp,r,jag){const p=[...Array(5)].map((_,i)=>[r()*6.3,(1.3+i*1.7+r())*6.3/W,amp/(1+i*.9)]),q=[];const n=[...Array(40)].map(()=>r());
 for(let i=0;i<=W+4;i+=3){let v=0;for(const a of p)v+=Math.sin(i*a[1]+a[0])*a[2]*.5;const u=i/W*13,k=u|0,f=u-k;v=v*(1-jag*.6)+jag*amp*1.5*((n[k]*(1-f)+n[k+1]*f)-.5)+jag*amp*.3*((n[(u*2|0)%39]*(1-(u*2%1))+n[((u*2|0)+1)%39]*(u*2%1))-.5);q.push([i,y-v])}
 x.beginPath();x.moveTo(0,9999);for(const a of q)x.lineTo(...a);x.lineTo(W,9999);x.closePath();return i=>q[Math.max(0,Math.min(q.length-1,Math.round(i/3)))][1]}
function canh(cv,k,o={}){
 const W=cv.width,H=cv.height,x=cv.getContext('2d'),c=V[k],r=rnd(o.seed||7+k.length*13+k.charCodeAt(0)),S=H/393,hz=H*.62;
 let g=x.createLinearGradient(0,0,0,hz*1.08);c.sky.forEach((q,i)=>g.addColorStop([0,.38,.74,1][i],q));x.fillStyle=g;x.fillRect(0,0,W,H);
 const sx=W*(o.sx||c.sun[0]),sy=H*c.sun[1],sr=H*c.sun[2]*(o.sr||1);
 if(k==='glacio'){for(let i=0;i<130;i++){x.fillStyle=al('#ffffff',.25+r()*.6);x.beginPath();x.arc(r()*W,r()*H*.45,(.4+r()*1.1)*S,0,7);x.fill()}
  for(let j=0;j<3;j++){x.save();x.globalCompositeOperation='screen';for(let i=0;i<W;i+=3*S){const y=H*(.1+j*.07)+Math.sin(i/W*7+j*2)*H*.06+Math.sin(i/W*17+j)*H*.02,h=H*(.2+.08*Math.sin(i/W*23+j*3));const q=x.createLinearGradient(0,y,0,y+h);q.addColorStop(0,al(['#5affc8','#6ad8ff','#b08aff'][j],0));q.addColorStop(.25,al(['#5affc8','#6ad8ff','#b08aff'][j],.26));q.addColorStop(1,al('#5affc8',0));x.fillStyle=q;x.fillRect(i,y,3*S+1,h)}x.restore()}}
 // quầng và tia
 x.save();x.globalCompositeOperation='screen';g=x.createRadialGradient(sx,sy,sr*.4,sx,sy,sr*4.6);g.addColorStop(0,al(c.sun[3],.75));g.addColorStop(.3,al(c.sky[3],.35));g.addColorStop(1,al(c.sky[3],0));x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let i=0;i<16;i++){const a=i/16*6.283+r()*.25,w=.035+r()*.05;const q=x.createRadialGradient(sx,sy,sr,sx,sy,W*.55);q.addColorStop(0,al(c.sun[3],.2));q.addColorStop(1,al(c.sun[3],0));x.fillStyle=q;x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+Math.cos(a-w)*W,sy+Math.sin(a-w)*W);x.lineTo(sx+Math.cos(a+w)*W,sy+Math.sin(a+w)*W);x.fill()}x.restore();
 x.fillStyle=c.sun[3];x.beginPath();x.arc(sx,sy,sr,0,7);x.fill();
 // mây dải kiểu giấy cắt
 for(let i=0;i<9;i++){const cx=r()*W,cy=H*(.08+r()*.34),l=(60+r()*120)*S,h=(5+r()*6)*S;const q=x.createLinearGradient(cx-l,0,cx+l,0);const cl=mixc(c.sky[3],'#ffffff',.3);q.addColorStop(0,al(cl,0));q.addColorStop(.5,al(cl,.62));q.addColorStop(1,al(cl,0));x.fillStyle=q;x.beginPath();for(let j=0;j<5;j++){const ex=cx+(j-2)*l*.3,ew=l*(.22+r()*.16),eh=h*(1+r()*1.3)*(1-Math.abs(j-2)*.22);x.moveTo(ex+ew,cy);x.ellipse(ex,cy,ew,eh,0,0,Math.PI*2)}rr(x,cx-l*.8,cy-h*.35,l*1.6,h*.7,h*.35);x.fill()}
 // núi
 for(let i=0;i<3;i++){const y=H*[.47,.54,.6][i],a=H*[.13,.1,.06][i];const f=ridge(x,W,y,a*(1+c.jag*.5),r,c.jag);g=x.createLinearGradient(0,y-a,0,y+H*.17);g.addColorStop(0,c.m[i]);g.addColorStop(1,mixc(c.m[i],c.mist,.75));x.fillStyle=g;x.fill();
  x.save();x.clip();
  if(k==='glacio'&&i<2){for(let j=0;j<46;j++){const px=r()*W,py=f(px);x.fillStyle=al('#ffffff',.5-.15*i);x.beginPath();x.moveTo(px,py-2);x.lineTo(px+(10+r()*16)*S,py+(18+r()*26)*S);x.lineTo(px+3*S,py+(9+r()*8)*S);x.lineTo(px-(5+r()*9)*S,py+(16+r()*20)*S);x.fill()}}
  if(k==='matcha'){x.lineWidth=1.3*S;for(let j=1;j<16;j++){x.strokeStyle=al(j%2?mixc(c.m[i],'#ffffff',.35):mixc(c.m[i],c.dk,.35),.5);x.beginPath();for(let q=0;q<=W;q+=6)x.lineTo(q,f(q)*(1-j*.03)+(y+a)*(j*.03)+j*6*S);x.stroke()}}
  // viền sáng sống núi
  x.strokeStyle=al(c.lit,.55);x.lineWidth=2.2*S;x.beginPath();for(let q=0;q<=W;q+=3){const d=Math.abs(q-sx)/W;if(d<.42)x.lineTo(q,f(q)+1)}x.stroke();x.restore();
  if(i<2){g=x.createLinearGradient(0,y,0,y+H*.14);g.addColorStop(0,al(c.mist,0));g.addColorStop(1,al(c.mist,.45));x.fillStyle=g;x.fillRect(0,y,W,H)}}
 vung(x,k,c,W,H,S,r,sx);
 // mặt đất gần
 g=x.createRadialGradient(W*(o.dx||.5),H*.86,0,W*(o.dx||.5),H*.86,W*.42);g.addColorStop(0,mixc(c.g[0],c.lit,.4));g.addColorStop(.45,c.g[0]);g.addColorStop(1,c.g[1]);x.fillStyle=g;x.beginPath();x.moveTo(0,H);x.lineTo(0,H*.8);x.bezierCurveTo(W*.25,H*.74,W*.35,H*.76,W*.5,H*.755);x.bezierCurveTo(W*.7,H*.75,W*.8,H*.76,W,H*.79);x.lineTo(W,H);x.fill();
 for(let i=0;i<70;i++){const px=r()*W,py=H*(.79+r()*.2),d=1-Math.min(1,Math.abs(px/W-.5)*2),s=(.5+(py/H-.79)*4)*S;if(Math.abs(px/W-(o.dx||.5))<.13)continue;x.fillStyle=al(r()<.6?mixc(c.g[0],c.lit,.45):c.g[1],.25+.5*d);for(let q=-2;q<3;q++){x.beginPath();x.moveTo(px+q*2*s-1.6*s,py);x.quadraticCurveTo(px+q*3*s,py-7*s,px+q*5*s,py-(13-Math.abs(q)*3)*s);x.quadraticCurveTo(px+q*3.4*s+s,py-5*s,px+q*2*s+1.6*s,py);x.fill()}}
 // hạt sáng bay
 x.save();x.globalCompositeOperation='screen';for(let i=0;i<46;i++){const px=r()*W,py=H*(.25+r()*.65),q=(1+r()*2.6)*S;const h=x.createRadialGradient(px,py,0,px,py,q*3);h.addColorStop(0,al(c.lit,.9));h.addColorStop(.3,al(c.lit,.4));h.addColorStop(1,al(c.lit,0));x.fillStyle=h;x.fillRect(px-q*3,py-q*3,q*6,q*6)}x.restore();
 if(!o.trong) khung(x,k,c,W,H,S,r);
 g=x.createRadialGradient(W/2,H*.5,H*.5,W/2,H*.5,W*.64);g.addColorStop(0,al(c.dk,0));g.addColorStop(1,al(c.dk,.72));x.fillStyle=g;x.fillRect(0,0,W,H);
}
function vung(x,k,c,W,H,S,r,sx){
 const rows=(y0,y1,n,fn)=>{for(let j=0;j<n;j++){const t=j/(n-1),y=y0+(y1-y0)*t*t,s=.28+t*.95;fn(y,s,t,j)}};
 const field=(a,b)=>{const g=x.createLinearGradient(0,H*.6,0,H*.8);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,H*.635,W,H)};
 const bui=(px,py,s,cl,li)=>{x.fillStyle=cl;for(const q of [[-.6,-.3,.55],[.55,-.32,.55],[0,-.62,.72],[0,-.2,.8]]){x.beginPath();x.arc(px+q[0]*s,py+q[1]*s,q[2]*s,0,7);x.fill()}x.fillStyle=li;for(const q of [[-.1,-.95,.4],[.5,-.6,.26],[-.62,-.55,.24]]){x.beginPath();x.ellipse(px+q[0]*s,py+q[1]*s,q[2]*s,q[2]*s*.6,0,0,7);x.fill()}};
 if(k==='beano'){field('#c95f45','#7a2a26');rows(H*.655,H*.79,7,(y,s,t,j)=>{for(let i=-15;i<=15;i++){const px=W/2+i*62*S*s+(j%2)*31*S*s;if(Math.abs(px-W/2)<W*.05*t*2)continue;const cl=mixc('#4a2a3c','#2a3a24',t);bui(px,y+4*S,13*S*s,cl,al('#ff9a5c',.55));x.fillStyle='#e8322a';for(let q=0;q<5;q++){x.beginPath();x.arc(px+(r()-.5)*20*S*s,y-r()*13*S*s,1.7*S*s,0,7);x.fill()}}})
  nha(x,W*.2,H*.665,.8*S,c,1);nha(x,W*.79,H*.66,.62*S,c,1)}
 if(k==='milku'){const f=ridge(x,W,H*.665,H*.035,r,0);x.fillStyle='#9cc77e';x.fill();const f2=ridge(x,W,H*.72,H*.03,r,0);let g=x.createLinearGradient(0,H*.68,0,H*.85);g.addColorStop(0,'#a9d17c');g.addColorStop(1,'#5a9455');x.fillStyle=g;x.fill();
  const bo=(px,s,f,d)=>{const y=f(px);x.save();x.translate(px,y-8*s);x.scale(d*s,s);x.fillStyle='#fffaf0';x.beginPath();rr(x,-13,-8,24,13,6);x.fill();x.beginPath();x.ellipse(14,-9,6,5,.3,0,7);x.fill();x.fillStyle='#4a3a3c';x.beginPath();x.ellipse(-4,-4,5,3.6,.4,0,7);x.ellipse(5,-6,3,2.6,0,0,7);x.fill();x.fillRect(-10,4,3,6);x.fillRect(6,4,3,6);x.fillStyle='#ffb9b0';x.beginPath();x.ellipse(18,-7.5,2.6,2.6,0,0,7);x.fill();x.restore()};
  bo(W*.16,.8*S,f,1);bo(W*.24,.7*S,f,-1);bo(W*.3,.6*S,f,1);bo(W*.7,.7*S,f,-1);bo(W*.86,.95*S,f2,-1);bo(W*.1,1.05*S,f2,1);
  x.strokeStyle='#8a6a52';x.lineWidth=2.4*S;for(let i=0;i<30;i++){const px=W*i/29;if(Math.abs(px-W/2)<W*.1)continue;const y=f2(px)+9*S;x.beginPath();x.moveTo(px,y);x.lineTo(px,y-14*S);x.stroke();if(Math.abs(px+W/29-W/2)>=W*.1){const y2=f2(px+W/29)+9*S;x.beginPath();x.moveTo(px,y-10*S);x.lineTo(px+W/29,y2-10*S);x.moveTo(px,y-5*S);x.lineTo(px+W/29,y2-5*S);x.stroke()}}
  nha(x,W*.79,H*.66,.75*S,c,0)}
 if(k==='matcha'){field('#7fbb5a','#2f7238');rows(H*.655,H*.8,9,(y,s,t)=>{const cl=mixc('#5fa35a','#1f5a30',t);x.fillStyle=cl;x.beginPath();x.moveTo(0,y+9*S*s);for(let i=0;i<=W;i+=9*S*s)x.quadraticCurveTo(i+4.5*S*s,y-9*S*s-Math.sin(i/W*6.3)*5*S,i+9*S*s,y-2*S*s-Math.sin(i/W*6.3)*5*S);x.lineTo(W,y+9*S*s);x.fill();x.fillStyle=al('#d9f59a',.5);for(let i=0;i<W;i+=9*S*s){x.beginPath();x.ellipse(i+4.5*S*s,y-5.5*S*s-Math.sin(i/W*6.3)*5*S,3.2*S*s,1.5*S*s,0,0,7);x.fill()}});nha(x,W*.22,H*.66,.72*S,c,1);
  for(const p of [[.76,1],[.8,.75],[.12,.8]]){const px=W*p[0],s=p[1]*S;x.fillStyle='#1f5a40';for(let i=0;i<4;i++){x.beginPath();x.moveTo(px-(18-i*3.5)*s,H*.665-i*14*s);x.lineTo(px,H*.665-(26+i*14)*s);x.lineTo(px+(18-i*3.5)*s,H*.665-i*14*s);x.fill()}}}
 if(k==='cacao'){let g=x.createLinearGradient(0,H*.62,0,H*.8);g.addColorStop(0,'#ff9a5e');g.addColorStop(1,'#6a1c3c');x.fillStyle=g;x.fillRect(0,H*.63,W,H);for(let i=0;i<90;i++){const t=r(),y=H*(.635+t*.14);x.fillStyle=al(r()<.6?'#ffe0a8':'#5a1838',.25+.4*r());const px=r()<.55?sx+(r()-.5)*H*.4*(1+t):r()*W;x.beginPath();x.ellipse(px,y,(8+r()*30)*S*(.4+t),1.1*S*(.6+t),0,0,7);x.fill()}
  const dua=(px,y,s,l)=>{x.strokeStyle='#35102c';x.lineCap='round';x.lineWidth=5*s;x.beginPath();x.moveTo(px,y);x.quadraticCurveTo(px+l*8*s,y-50*s,px+l*26*s,y-92*s);x.stroke();const tx=px+l*26*s,ty=y-92*s;x.fillStyle='#35102c';for(let i=0;i<8;i++){const a=-3.5+i*.56,L=40*s;x.beginPath();x.moveTo(tx,ty);x.quadraticCurveTo(tx+Math.cos(a)*L*.6,ty+Math.sin(a)*L*.7-9*s,tx+Math.cos(a)*L,ty+Math.sin(a)*L*.5+13*s);x.quadraticCurveTo(tx+Math.cos(a)*L*.5,ty+Math.sin(a)*L*.4,tx,ty);x.fill()}x.fillStyle='#7a2a2a';for(const q of [-5,3])x.beginPath(),x.arc(tx+q*s,ty+5*s,4*s,0,7),x.fill()};
  dua(W*.1,H*.7,1.25*S,1);dua(W*.2,H*.67,.85*S,-1);dua(W*.27,H*.655,.6*S,1);dua(W*.9,H*.7,1.3*S,-1);dua(W*.8,H*.67,.8*S,1);dua(W*.74,H*.655,.55*S,-1);
  x.fillStyle='#2a0c24';x.beginPath();x.moveTo(W*.31,H*.69);x.quadraticCurveTo(W*.35,H*.715,W*.4,H*.685);x.quadraticCurveTo(W*.355,H*.7,W*.31,H*.69);x.fill();x.beginPath();x.arc(W*.35,H*.672,4*S,0,7);x.fill();x.fillRect(W*.35-3*S,H*.675,6*S,10*S);x.beginPath();x.moveTo(W*.35-9*S,H*.667);x.lineTo(W*.35,H*.648);x.lineTo(W*.35+9*S,H*.667);x.fill()}
 if(k==='citrus'){field('#c4c25a','#7a8a2c');rows(H*.66,H*.8,5,(y,s,t,j)=>{for(let i=-9;i<=9;i++){const px=W/2+(i+(j%2)*.5)*104*S*s;if(Math.abs(px-W/2)<W*(.03+.08*t))continue;x.fillStyle='#6b4a22';x.fillRect(px-2*S*s,y-8*S*s,4*S*s,12*S*s);bui(px,y-10*S*s,19*S*s,mixc('#7aa644','#3f7a2c',t),al('#e6f07a',.5));x.fillStyle='#ff9a1f';for(let q=0;q<7;q++){x.beginPath();x.arc(px+(r()-.5)*32*S*s,y-(7+r()*21)*S*s,2.9*S*s,0,7);x.fill()}}});nha(x,W*.2,H*.655,.66*S,c,1)}
 if(k==='glacio'){field('#bfe8f4','#5a9cc8');const kh=(px,y,h,w,a)=>{x.save();x.translate(px,y);x.rotate(a);let g=x.createLinearGradient(-w,0,w,0);g.addColorStop(0,'#eefcff');g.addColorStop(.48,'#9fdcf2');g.addColorStop(.5,'#4f9ed0');g.addColorStop(1,'#8accf0');x.fillStyle=g;x.beginPath();x.moveTo(-w*.7,4);x.lineTo(-w,-h*.7);x.lineTo(-w*.1,-h);x.lineTo(w,-h*.62);x.lineTo(w*.7,4);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.moveTo(-w,-h*.7);x.lineTo(-w*.1,-h);x.lineTo(w,-h*.62);x.lineTo(0,-h*.6);x.fill();x.restore()};
  for(const p of [[.13,1.1],[.24,.7],[.8,.75],[.9,1.15],[.71,.45],[.31,.42]]){const s=p[1]*S;for(const q of [[-22,46,8,-.3],[22,54,9,.28],[-8,78,11,-.08],[10,60,9,.1]])kh(W*p[0]+q[0]*s,H*(.66+.05*p[1]),q[1]*s,q[2]*s,q[3])}}
 const g=x.createLinearGradient(0,H*.54,0,H*.74);g.addColorStop(0,al(c.mist,0));g.addColorStop(.5,al(c.mist,.4));g.addColorStop(1,al(c.mist,0));x.fillStyle=g;x.fillRect(0,H*.54,W,H*.2);
}
function nha(x,px,y,s,c,l){x.save();x.translate(px,y);x.scale(s,s);x.fillStyle=mixc(c.dk,c.m[2],.5);x.fillRect(-20,-22,40,24);x.fillStyle=mixc(c.dk,c.m[2],.2);x.beginPath();x.moveTo(-30,-19);x.quadraticCurveTo(-14,-26,-9,-42);x.lineTo(9,-42);x.quadraticCurveTo(14,-26,30,-19);x.fill();x.fillStyle='#ffd98a';x.fillRect(-13,-15,8,9);x.fillRect(4,-15,8,9);x.restore()}
/* lá gần ống kính: vẽ nhỏ rồi phóng lên cho mờ, vì Safari không có ctx.filter */
function khung(x0,k,c,W,H,S,r){
 const cv=document.createElement('canvas'), F=6; cv.width=W/F|0; cv.height=H/F|0; const x=cv.getContext('2d'); x.scale(1/F,1/F); x.fillStyle=mixc(c.dk,c.g[1],.35);
 const la=(px,py,a,L,w)=>{x.save();x.translate(px,py);x.rotate(a);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(L*.45,-w,L,0);x.quadraticCurveTo(L*.45,w,0,0);x.fill();x.restore()};
 for(const d of [0,1]){for(let i=0;i<9;i++){const px=(d?W:0)+(d?-1:1)*(i*15-10)*S,a=-1.57+(d?-1:1)*(i*.13-.15);la(px,H+12*S,a+(r()-.5)*.3,(150-i*11+r()*26)*S,(k==='glacio'?6:15)*S)}
  for(let i=0;i<6;i++)la((d?W+6*S:-6*S),(i*9-6)*S,(d?Math.PI-.15-i*.22:.15+i*.22),(120-i*12+r()*30)*S,14*S)}
 x0.imageSmoothingEnabled=true; x0.imageSmoothingQuality='high'; x0.drawImage(cv,0,0,W,H);
}
const HU={beano:'<ellipse cx="12" cy="12" rx="5.6" ry="8" transform="rotate(24 12 12)"/><path d="M14.800 4.800c-4 3.200-.5 6-3 8.200s-2.400 4-2.600 6.200" stroke="var(--n)" stroke-width="1.500" fill="none"/>',
milku:'<path d="M9 3.500h6v3l2.500 3.500v9.500a1.500 1.500 0 01-1.500 1.500H8a1.500 1.500 0 01-1.500-1.500V10L9 6.500z"/><path d="M6.500 14c2-1.800 3.500 1.200 5.500 0s3.500-1.500 5.500 0" stroke="var(--n)" stroke-width="1.500" fill="none"/>',
matcha:'<path d="M12 21C5 17 5 9 12 2.500 19 9 19 17 12 21z"/><path d="M12 20V8M12 12l3-2.500M12 15.500l-3-2.700" stroke="var(--n)" stroke-width="1.300" fill="none"/>',
cacao:'<path d="M12 2.500c5 3 6 7.500 5.500 11.500S14.500 21 12 21.500C9.500 21 7 18 6.500 14S7 5.500 12 2.500z"/><path d="M12 4v16M9.300 6.500c-1.300 4-1 9 .7 12.500M14.700 6.500c1.300 4 1 9-.7 12.500" stroke="var(--n)" stroke-width="1.100" fill="none"/>',
citrus:'<circle cx="12" cy="12" r="8.800"/><circle cx="12" cy="12" r="6.900" fill="none" stroke="var(--n)" stroke-width="1"/><path d="M12 5.500v13M6.400 8.700l11.200 6.600M17.600 8.700L6.400 15.300" stroke="var(--n)" stroke-width="1.200"/>',
glacio:'<path d="M12 2.500v19M3.800 7.200l16.400 9.600M20.200 7.200L3.800 16.800M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500M4 11l3.300-.9L6.400 6.700M20 13l-3.300.9.900 3.400M20 11l-3.300-.9.900-3.400M4 13l3.300.9-.9 3.400" fill="none" stroke="#fff4d8" stroke-width="1.700" stroke-linecap="round"/>'};
const MA={beano:'#8a3a22',milku:'#5f8a9c',matcha:'#2f7a3c',cacao:'#7a1f33',citrus:'#c97a12',glacio:'#2a62a8'};
const an=(k,cl='',st='')=>{
 return `<div class="an53 ${cl}" style="${st}"><svg viewBox="0 0 64 64"><g fill="#f3c765">${[...Array(20)].map((_,i)=>`<circle cx="${32+Math.cos(i/20*6.283)*27.500}" cy="${32+Math.sin(i/20*6.283)*27.500}" r="4.300"/>`).join('')}<circle cx="32" cy="32" r="28"/></g><circle cx="32" cy="32" r="25" fill="${MA[k]}"/><circle cx="32" cy="32" r="22" fill="none" stroke="#f3c765" stroke-width=".9" opacity=".8"/><g transform="translate(14.500 14.500) scale(1.460)" fill="#fff4d8" stroke-linecap="round" style="--n:${MA[k]}">${HU[k]}</g></svg></div>`};
let bn=0;
const buc=(cx,y,w,k)=>{const c=V[k],h=w*.2,u='bu53'+(++bn);return `<svg style="position:absolute;left:${cx-w/2-20}px;top:${y-h/2}px" width="${w+40}" height="${h+44}"><defs><linearGradient id="${u}" x1="0" x2="1"><stop offset="0" stop-color="${mixc(c.g[1],c.g[0],.25)}"/><stop offset=".5" stop-color="${mixc(c.g[0],c.lit,.35)}"/><stop offset="1" stop-color="${mixc(c.g[1],c.g[0],.15)}"/></linearGradient><radialGradient id="${u}t"><stop offset="0" stop-color="${mixc(c.lit,'#ffffff',.4)}"/><stop offset="1" stop-color="${mixc(c.g[0],c.lit,.45)}"/></radialGradient></defs><ellipse cx="${w/2+20}" cy="${h/2+30}" rx="${w/2+18}" ry="${h/2}" fill="${c.dk}" opacity=".45"/><path d="M12 ${h/2+15}v9a${w/2+8} ${h/2+3} 0 00${w+16} 0v-9z" fill="url(#${u})"/><ellipse cx="${w/2+20}" cy="${h/2+15}" rx="${w/2+8}" ry="${h/2+2}" fill="${mixc(c.g[0],c.lit,.3)}"/><path d="M20 ${h/2}v13a${w/2} ${h/2} 0 00${w} 0v-13z" fill="url(#${u})"/><ellipse cx="${w/2+20}" cy="${h/2}" rx="${w/2}" ry="${h/2-.500}" fill="url(#${u}t)" stroke="${mixc(c.lit,'#ffffff',.5)}" stroke-width="1.500"/><ellipse cx="${w/2+20}" cy="${h/2}" rx="${w*.39}" ry="${h*.38}" fill="none" stroke="${c.g[1]}" stroke-opacity=".35" stroke-width="1.500"/><ellipse cx="${w/2+20}" cy="${h/2}" rx="${w*.27}" ry="${h*.24}" fill="${c.dk}" opacity=".4"/></svg>`};
return {V,canh,mixc,al,an,buc,MA};
})();
