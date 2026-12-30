/* PET DRINK: MÁY CHỦ BẢNG XẾP HẠNG (Cloudflare Worker, cơ sở dữ liệu D1 gắn tên DB). Bản 2: chia theo tháng.
   GET  /bang?loai=luc|tt|tang&ky=nay|truoc|tong&id=mã   một bảng, kèm hạng của quán hỏi và giờ chốt tháng
   POST /gui          quán gửi điểm; lần đầu thì ghi tên, các lần sau phải đúng khóa của quán đó
   POST /bo           quán tự gỡ tên, gỡ cả khỏi top các tháng trước
   Điểm tháng = điểm hiện tại trừ mức cao nhất đã có trước tháng này. Sang tháng mới thì lần gọi đầu tiên tự chốt top 10 tháng cũ.
   Không lưu tên thật, email hay địa chỉ mạng. Chống gửi ồ ạt bằng dấu băm đổi theo ngày. */
const NOI = ['https://kcb-sol.github.io'];
const DAU = 100, MOI_NGAY = 200, CACH = 20000, NHO = 60000, THANG_DAU = '2027-01';
const LOAI = ['beano', 'milku', 'matcha', 'cacao', 'citrus', 'glacio'];
const CHI_SO = ['hp', 'atk', 'def', 'spd', 'int', 'luck'], DANG = ['hue', 'sat', 'light', 'pattern', 'size', 'ear', 'tail'];
const BANG = ['luc', 'tt', 'tang'], COT = 'id, ten, luc, tt, tang, m_luc, m_tt, m_tang, t_luc, t_tt, t_tang, pets';
const gio = () => Date.now(), VN = 7 * 3600000;
const thangCua = t => new Date(t + VN).toISOString().slice(0, 7);
const hetThang = t => { const d = new Date(t + VN); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) - VN; };
let nho = {}, thangMo = '';

export default {
  async fetch(req, env) {
    const u = new URL(req.url), o = req.headers.get('Origin') || '';
    const H = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin', 'X-Content-Type-Options': 'nosniff' };
    if (NOI.includes(o)) { H['Access-Control-Allow-Origin'] = o; H['Access-Control-Allow-Methods'] = 'GET, POST'; H['Access-Control-Allow-Headers'] = 'Content-Type'; H['Access-Control-Max-Age'] = '86400'; }
    const tra = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: H });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    try {
      const nay = gio(), g = u.searchParams;
      if (req.method === 'GET' && u.pathname === '/') return tra({ ok: true, ten: 'Pet Drink, bảng xếp hạng', ban: 2, thang: thangCua(nay), quan: (await env.DB.prepare('SELECT COUNT(*) n FROM quan2').first()).n });
      if (req.method === 'GET' && u.pathname === '/bang') { await moThang(env, nay); return tra(await bang(env, nay, BANG.includes(g.get('loai')) ? g.get('loai') : 'luc', ['nay', 'truoc', 'tong'].includes(g.get('ky')) ? g.get('ky') : 'nay', g.get('id') || '')); }
      if (req.method === 'POST' && (u.pathname === '/gui' || u.pathname === '/bo')) {
        if (!NOI.includes(o)) return tra({ loi: 'noi' }, 403);
        const t = await req.text(); if (t.length > 6000) return tra({ loi: 'dai' }, 413);
        let b; try { b = JSON.parse(t); } catch { return tra({ loi: 'ma' }, 400); }
        if (!b || !/^[0-9a-f]{24}$/.test(b.id) || !/^[0-9a-f]{48}$/.test(b.khoa)) return tra({ loi: 'ma' }, 400);
        await moThang(env, nay);
        const khoa = await bam(b.khoa), cu = await env.DB.prepare('SELECT * FROM quan2 WHERE id=?').bind(b.id).first();
        if (cu && cu.khoa !== khoa) return tra({ loi: 'khoa' }, 403);
        if (u.pathname === '/bo') { if (cu) { await env.DB.batch([env.DB.prepare('DELETE FROM quan2 WHERE id=?').bind(b.id), env.DB.prepare('DELETE FROM chot WHERE id=?').bind(b.id)]); nho = {}; } return tra({ ok: true }); }
        const q = sach(b); if (!q) return tra({ loi: 'diem' }, 400);
        if (cu) {
          if (nay - cu.sua < CACH) return tra({ loi: 'nhanh' }, 429);
          const v = []; for (const k of BANG) v.push(q[k], Math.max(cu['d_' + k], q[k]), Math.max(0, q[k] - cu['g_' + k]), q[k] === cu[k] ? cu['t_' + k] : nay);
          await env.DB.prepare(`UPDATE quan2 SET ten=?, pets=?, sua=?, ${BANG.map(k => `${k}=?, d_${k}=?, m_${k}=?, t_${k}=?`).join(', ')} WHERE id=?`).bind(q.ten, q.pets, nay, ...v, b.id).run();
        } else {
          const ngay = new Date(nay).toISOString().slice(0, 10), noi = (await bam(ngay + (req.headers.get('CF-Connecting-IP') || ''))).slice(0, 16);
          const d = await env.DB.prepare('INSERT INTO dem (ngay, noi, n) VALUES (?, ?, 1) ON CONFLICT (ngay, noi) DO UPDATE SET n=n+1 RETURNING n').bind(ngay, noi).first();
          if (d.n === 1) await env.DB.prepare('DELETE FROM dem WHERE ngay<?').bind(ngay).run();
          if (d.n > MOI_NGAY) return tra({ loi: 'nhieu' }, 429);
          /* tháng đầu tiên ai cũng bắt đầu từ số không; từ tháng sau, quán mới lên bảng tính từ mức đang có */
          const dau = thangCua(nay) <= THANG_DAU, v = []; for (const k of BANG) { const g0 = dau ? 0 : q[k]; v.push(q[k], q[k], g0, q[k] - g0, nay); }
          await env.DB.prepare(`INSERT INTO quan2 (id, khoa, ten, pets, tao, sua, ${BANG.map(k => `${k}, d_${k}, g_${k}, m_${k}, t_${k}`).join(', ')}) VALUES (${Array(21).fill('?').join(',')}) ON CONFLICT (id) DO NOTHING`).bind(b.id, khoa, q.ten, q.pets, nay, nay, ...v).run();
        }
        nho = {}; return tra({ ok: true });
      }
      return tra({ loi: 'khong co' }, 404);
    } catch (e) { console.error(e); return tra({ loi: 'may chu' }, 500); }
  }
};

async function bam(s) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(x => x.toString(16).padStart(2, '0')).join(''); }

/* sang tháng mới: cất top 10 tháng cũ rồi đặt lại mức xuất phát. Cả cụm chạy một lượt; hai máy cùng gọi thì chỉ một bên ghi được */
async function moThang(env, nay) {
  const t = thangCua(nay); if (thangMo === t) return;
  const c = await env.DB.prepare('SELECT thang FROM ky ORDER BY thang DESC LIMIT 1').first();
  if (!c || c.thang < t) {
    const L = [env.DB.prepare('INSERT INTO ky (thang, mo) VALUES (?, ?)').bind(t, nay)];
    if (c) {
      for (const k of BANG) L.push(env.DB.prepare(`INSERT INTO chot (thang, loai, hang, id, ten, diem, luc_dat, luc, tt, tang, pets) SELECT ?, ?, ROW_NUMBER() OVER (ORDER BY m_${k} DESC, t_${k}, id), id, ten, m_${k}, t_${k}, luc, tt, tang, pets FROM quan2 WHERE an=0 AND m_${k}>0 ORDER BY m_${k} DESC, t_${k}, id LIMIT 10`).bind(c.thang, k));
      L.push(env.DB.prepare(`UPDATE quan2 SET ${BANG.map(k => `g_${k}=d_${k}, m_${k}=0`).join(', ')}`));
    }
    try { await env.DB.batch(L); } catch (e) { if (!(await env.DB.prepare('SELECT 1 x FROM ky WHERE thang=?').bind(t).first())) throw e; }
    nho = {};
  }
  thangMo = t;
}

async function bang(env, nay, k, ky, id) {
  const o = k + ky, thang = thangCua(nay); let c = nho[o];
  if (!c || nay - c.at > NHO || c.thang !== thang) {
    let ds, tn = thang;
    if (ky === 'truoc') {
      const T = await env.DB.prepare('SELECT thang FROM ky WHERE thang<? ORDER BY thang DESC LIMIT 1').bind(thang).first(); tn = T ? T.thang : '';
      ds = T ? (await env.DB.prepare('SELECT c.id, c.ten, c.diem, c.luc_dat, c.luc, c.tt, c.tang, c.pets FROM chot c LEFT JOIN quan2 q ON q.id=c.id WHERE c.thang=? AND c.loai=? AND COALESCE(q.an,0)=0 ORDER BY c.hang').bind(tn, k).all()).results : [];
    } else {
      const v = ky === 'nay' ? 'm_' + k : k;
      ds = (await env.DB.prepare(`SELECT ${COT} FROM quan2 WHERE an=0 AND ${v}>0 ORDER BY ${v} DESC, t_${k} LIMIT ${DAU}`).all()).results.map(r => ({ id: r.id, ten: r.ten, diem: r[v], luc_dat: r['t_' + k], luc: r.luc, tt: r.tt, tang: r.tang, pets: r.pets }));
    }
    c = nho[o] = { at: nay, thang, tn, ds: ds.map(r => ({ ...r, pets: JSON.parse(r.pets) })) };
  }
  let toi = null;
  if (ky !== 'truoc' && /^[0-9a-f]{24}$/.test(id)) {
    const v = ky === 'nay' ? 'm_' + k : k, m = await env.DB.prepare(`SELECT ${v} v, t_${k} t FROM quan2 WHERE id=?`).bind(id).first();
    if (m) toi = { diem: m.v, luc_dat: m.t, hang: m.v > 0 ? (await env.DB.prepare(`SELECT COUNT(*) n FROM quan2 WHERE an=0 AND (${v}>? OR (${v}=? AND t_${k}<?))`).bind(m.v, m.v, m.t).first()).n + 1 : 0 };
  }
  return { thang: c.tn, het: hetThang(nay), gio: nay, ds: c.ds, toi };
}

/* dựng lại từng trường, chỉ giữ thứ game cần; số ngoài khoảng có thể có trong game thì từ chối */
function sach(b) {
  const so = (x, a, z) => Number.isFinite(x) && x >= a && x <= z ? Math.round(x) : null;
  const chu = (x, n) => typeof x === 'string' ? x.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n) : '';
  const ten = chu(b.ten, 20), luc = so(b.luc, 1, 5000), tt = so(b.tt, 0, 99), tang = so(b.tang, 0, 110);
  if (!ten || luc === null || tt === null || tang === null || !Array.isArray(b.pets) || !b.pets.length) return null;
  const pets = [];
  for (const p of b.pets.slice(0, 3)) {
    if (!p || typeof p !== 'object' || !/^\w{2,20}$/.test(p.species) || !['baby', 'teen', 'adult', 'evo'].includes(p.stage)) continue;
    const q = { species: p.species, stage: p.stage, form: /^\w{1,20}$/.test(p.form || '') ? p.form : null, rarity: /^[a-z]{1,12}$/.test(p.rarity) ? p.rarity : 'common', name: chu(p.name, 14) || 'Bé', level: so(p.level, 1, 99) || 1, gen: so(p.gen, 0, 99) || 0, pers: /^\w{1,16}$/.test(p.pers || '') ? p.pers : 'calm', dna: {}, traits: (Array.isArray(p.traits) ? p.traits : []).filter(t => typeof t === 'string' && /^\w{1,20}$/.test(t)).slice(0, 8), luc: so(p.luc, 0, 5000) || 0, cs: {} };
    for (const k of DANG) q.dna[k] = p.dna && Number.isFinite(p.dna[k]) ? Math.max(-360, Math.min(360, p.dna[k])) : 0;
    for (const k of CHI_SO) if (p.cs && Number.isFinite(p.cs[k])) q.cs[k] = so(p.cs[k], 0, 9999) || 0;
    pets.push(q);
  }
  if (!pets.length || !LOAI.includes(pets[0].species) || luc > pets.reduce((s, p) => s + p.luc, 0) + 3) return null;
  return { ten, luc, tt, tang, pets: JSON.stringify(pets) };
}
