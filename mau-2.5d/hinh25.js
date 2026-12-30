/* ==========================================================
   VẼ LẠI HÌNH CŨ: những hình còn lấy từ bản gốc (hạt kinh nghiệm, xu, vé, thuốc, hộp quà, đồ nghề) vẽ lại
   cùng một nét viền nâu, màu tươi. Ghi đè vào ITEM, ICO và hai hàm hình của bản gốc nên chỗ nào dùng cũng đổi theo.
   ========================================================== */
const O46='stroke="#5a2c18" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"', v46=s=>`<svg viewBox="0 0 40 40">${s}</svg>`;
const ve46=(nen,dam,x)=>v46(`<g transform="rotate(-7 20 20)"><path d="M3 9h34v7.500a3.500 3.500 0 000 7V31H3v-7.500a3.500 3.500 0 000-7z" fill="${nen}" ${O46}/><path d="M4.200 27h31.600v2.800H4.200z" fill="${dam}"/><path d="M29 9.500v21" stroke="#5a2c18" stroke-width="1.700" stroke-dasharray="2.200 2.600"/><path d="M33 17.500l.8 1.700 1.800.2-1.300 1.300.3 1.800-1.600-.9-1.600.9.3-1.800-1.300-1.300 1.800-.2z" fill="#fff6d8"/>${x}</g>`);
const thuoc46=(c,d,x)=>v46(`<path d="M14 4h12v5q9 5 9 15 0 13-15 13T5 24Q5 14 14 9z" fill="#eaf7fb" ${O46}/><path d="M7.300 21q6-3 12.700 0t12.700 0Q35 35 20 35T7.300 21z" fill="${c}"/><path d="M29.500 21.800q2 11-9 12.900 12 .3 12.300-10.200z" fill="${d}"/><path d="M13 2.500h14v5.500H13z" fill="#c98a52" ${O46}/><path d="M10 17q1.500-3.500 4.500-5" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M14 4h12v5q9 5 9 15 0 13-15 13T5 24Q5 14 14 9z" fill="none" ${O46}/>${x}`);
Object.assign(ITEM,VE,{
  expSeed:v46(`<path d="M20 11q-1-7 7-9 1 7-7 9z" fill="#8fdc62" ${O46}/><path d="M20 9q13 4 13 16 0 12-13 12T7 25Q7 13 20 9z" fill="#2fb89a" ${O46}/><path d="M31 21q3 14-11 15 9-3 11-15z" fill="#1c8a78"/><path d="M20 15.500l2.700 5.800 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200-4.600-4.300 6.300-.8z" fill="#ffe06a" ${O46.replace('2.2','1.6')}/><path d="M11 20q1-4.500 5-6.500" stroke="#c8fff0" stroke-width="2.600" fill="none" stroke-linecap="round"/>`),
  coin:v46(`<circle cx="20" cy="21.500" r="15.500" fill="#b8701a" ${O46}/><circle cx="20" cy="19" r="15.500" fill="#ffc93c" ${O46}/><circle cx="20" cy="19" r="11" fill="#ffdf70" stroke="#d98a1e" stroke-width="1.800"/><ellipse cx="20" cy="19" rx="5.200" ry="7.400" transform="rotate(28 20 19)" fill="#8a4a1c"/><path d="M23.200 12.800q-5 3.200-3.200 6.200t-3.200 6.200" stroke="#ffdf70" stroke-width="1.900" fill="none" stroke-linecap="round"/><path d="M8.800 15q2-5 7-7" stroke="#fff" stroke-width="2.400" fill="none" stroke-linecap="round" opacity=".85"/>`),
  potWarm:thuoc46('#ff8a3c','#e0602a','<path d="M20 20q5 4.500 3 9-1 2.500-3 2.500t-3-2.500q-1-2 1-4 0 1.500 1 1.800 1.500-3 1-6.800z" fill="#ffe27a"/>'),
  potGrow:thuoc46('#6fd06a','#46a84e','<path d="M20 33V26M20 27q-6 0-6-5 6 0 6 5zM20 26q0-5 6-5 0 5-6 5z" fill="#eaffc8" stroke="#2f7a3a" stroke-width="1.400" stroke-linejoin="round"/>')
});
/* vé leo tháp có hình tháp, vé phiêu lưu có hình núi và cờ: nhìn là phân biệt được */
ICO.ve34=ITEM.ticket=ve46('#ffcf4a','#f0a02a','<path d="M10 26v-9h11v9z" fill="#b48af0" stroke="#5a2c18" stroke-width="1.500"/><path d="M8.500 17.500l7-7 7 7z" fill="#e8483f" stroke="#5a2c18" stroke-width="1.500" stroke-linejoin="round"/><path d="M13.700 26v-3.500q1.800-2 3.600 0V26z" fill="#5a2c18"/><path d="M10 20.500h11" stroke="#5a2c18" stroke-width="1.200"/>');
ICO.luot34=ve46('#9fdc8a','#5fae5a','<path d="M6 26l6.500-11 4 6 2.500-3.500L25.500 26z" fill="#5a9a78" stroke="#5a2c18" stroke-width="1.500" stroke-linejoin="round"/><path d="M12.500 15l2.200 3.600-2.200 1.200-1.900-1.300z" fill="#fff"/><path d="M19 17.500v-6l5 2-5 2" fill="#e8483f" stroke="#5a2c18" stroke-width="1.400" stroke-linejoin="round"/>');
/* hộp quà: gỗ, bạc, vàng; nắp cong, nẹp hai bên, khóa giữa, hộp vàng có ngôi sao */
boxArt=function(kind){
  const c={thuong:['#c9853f','#a5642a','#7a431c','#e8b070'],hiem:['#b9cdd8','#8fa8b8','#5f7a8c','#eaf4fa'],vang:['#ffc93c','#eaa022','#c0761a','#fff0a8']}[kind]||['#c9853f','#a5642a','#7a431c','#e8b070'];
  return v46(`<path d="M5 18h30v15q0 3-3 3H8q-3 0-3-3z" fill="${c[1]}" ${O46}/><path d="M3.500 18q0-13 16.500-13t16.500 13z" fill="${c[0]}" ${O46}/><path d="M8 13.500Q11 8.500 18 7.800" stroke="${c[3]}" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M9 18.500h4.500V36H9zM26.500 18.500H31V36h-4.500zM9.500 17.500q0-6 3.500-9.500l3-.8q-3 4-3 10.300zM27 17.500q0-6-3-10.300l3 .8q3.500 3.500 3.500 9.500z" fill="${c[2]}"/><path d="M5.500 26.500h30" stroke="${c[2]}" stroke-width="1.500" opacity=".6"/><path d="M5 18h30" ${O46}/>`+(kind==='vang'?`<path d="M20 12l2.800 5.500 6 .9-4.400 4.200 1 6-5.400-2.800-5.400 2.800 1-6-4.400-4.200 6-.9z" fill="#ff6a4a" ${O46.replace('2.2','1.8')}/>`:`<path d="M15 15h10v8q-5 5-10 0z" fill="${kind==='hiem'?'#7ed0ff':'#ffcf4a'}" ${O46.replace('2.2','1.8')}/><circle cx="20" cy="19" r="1.700" fill="#5a2c18"/>`));
};
/* đồ nghề của pet: giữ dáng từng món, đổi màu tươi, viền dày, thêm vệt sáng */
const MAU46={plastic:'#4fb4ee',paper:'#e8b26a',glass:'#a4ecec',ceramic:'#ff9fbc',steel:'#b8c6d6'};
gearArt=function(g){
  const f=(GEAR_ART[g.slot]||{})[g.mat]; if(!f) return v46('');
  const s=f(MAU46[g.mat],'#5a2c18').replace(/stroke-width="([\d.]+)"/g,(_,n)=>`stroke-width="${(+n*(+n<1.45?1.15:1.35)).toFixed(2)}"`).replace(/(stroke="#5a2c18")/g,'$1 stroke-linejoin="round"').replace(/opacity="\.(55|62|72|78|8)"/g,(m,n)=>n==='55'?m:'opacity=".92"');
  const sang={weapon:'M15.500 8v5',armor:'M14.500 15l1.200 13',shield:'M9.500 20q3-3.500 7-4',cloak:'M13.500 20v10'}[g.slot];
  const b=s+`<path d="${sang}" stroke="#fff" stroke-width="2.200" stroke-linecap="round" fill="none" opacity=".75"/>`;
  return g.slot==='weapon'?`<svg viewBox="0 0 42 42"><g transform="rotate(38 21 21) translate(3 0)">${b}</g></svg>`:g.slot==='shield'?`<svg viewBox="1 5 38 30">${b}</svg>`:`<svg viewBox="0 0 40 42">${b}</svg>`;
};
/* thời trang: cùng nét viền nâu dày với các hình khác, màu tươi hơn một chút */
{ const cu=fashArt; fashArt=function(f,m){ return cu(f,m).replace(/#2b3733/g,'#5a2c18').replace(/stroke-width="([\d.]+)"/g,(_,n)=>`stroke-width="${(+n*(+n<1.3?1.1:1.4)).toFixed(2)}"`).replace('<svg ','<svg style="filter:saturate(1.25) brightness(1.12)" stroke-linejoin="round" ') } }
