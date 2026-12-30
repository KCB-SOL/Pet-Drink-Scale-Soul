/* Pet Drink: máy chủ bảng xếp hạng (Cloudflare Worker + D1, biến nối tên DB).
   GET  /bang?id=mã   100 quán đầu của hai bảng, kèm hạng của quán hỏi
   POST /gui          quán gửi điểm; lần đầu thì ghi tên, các lần sau phải đúng khóa của quán đó
   POST /bo           quán tự gỡ tên
   Không lưu tên thật, email hay địa chỉ mạng. Chống gửi ồ ạt bằng dấu băm đổi theo ngày. */
const NOI = ['https://kcb-sol.github.io'];
const DAU = 100, MOI_NGAY = 200, CACH = 20000, NHO = 60000;
const LOAI = ['beano', 'milku', 'matcha', 'cacao', 'citrus', 'glacio'];
const CHI_SO = ['hp', 'atk', 'def', 'spd', 'int', 'luck'], DANG = ['hue', 'sat', 'light', 'pattern', 'size', 'ear', 'tail'];
let nho = null;

export default {
  async fetch(req, env) {
    const u = new URL(req.url), o = req.headers.get('Origin') || '';
    const H = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin', 'X-Content-Type-Options': 'nosniff' };
    if (NOI.includes(o)) { H['Access-Control-Allow-Origin'] = o; H['Access-Control-Allow-Methods'] = 'GET, POST'; H['Access-Control-Allow-Headers'] = 'Content-Type'; H['Access-Control-Max-Age'] = '86400'; }
    const tra = (x, s = 200) => new Response(JSON.stringify(x), { status: s, headers: H });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: H });
    try {
      if (req.method === 'GET' && u.pathname === '/') return tra({ ok: true, ten: 'Pet Drink, bảng xếp hạng', quan: (await env.DB.prepare('SELECT COUNT(*) n FROM quan').first()).n });
      if (req.method === 'GET' && u.pathname === '/bang') return tra(await bang(env, u.searchParams.get('id')));
      if (req.method === 'POST' && (u.pathname === '/gui' || u.pathname === '/bo')) {
        if (!NOI.includes(o)) return tra({ loi: 'noi' }, 403);
        const t = await req.text(); if (t.length > 6000) return tra({ loi: 'dai' }, 413);
        let b; try { b = JSON.parse(t); } catch { return tra({ loi: 'ma' }, 400); }
        if (!b || !/^[0-9a-f]{24}$/.test(b.id) || !/^[0-9a-f]{48}$/.test(b.khoa)) return tra({ loi: 'ma' }, 400);
        const khoa = await bam(b.khoa), cu = await env.DB.prepare('SELECT khoa, sua FROM quan WHERE id=?').bind(b.id).first();
        if (cu && cu.khoa !== khoa) return tra({ loi: 'khoa' }, 403);
        if (u.pathname === '/bo') { if (cu) { await env.DB.prepare('DELETE FROM quan WHERE id=? AND khoa=?').bind(b.id, khoa).run(); nho = null; } return tra({ ok: true }); }
        const q = sach(b); if (!q) return tra({ loi: 'diem' }, 400);
        const nay = Date.now();
        if (cu) {
          if (nay - cu.sua < CACH) return tra({ loi: 'nhanh' }, 429);
          await env.DB.prepare('UPDATE quan SET ten=?, luc=?, tt=?, tang=?, pets=?, sua=? WHERE id=? AND khoa=?').bind(q.ten, q.luc, q.tt, q.tang, q.pets, nay, b.id, khoa).run();
        } else {
          const ngay = new Date(nay).toISOString().slice(0, 10), noi = (await bam(ngay + (req.headers.get('CF-Connecting-IP') || ''))).slice(0, 16);
          const d = await env.DB.prepare('INSERT INTO dem (ngay, noi, n) VALUES (?, ?, 1) ON CONFLICT (ngay, noi) DO UPDATE SET n=n+1 RETURNING n').bind(ngay, noi).first();
          if (d.n === 1) await env.DB.prepare('DELETE FROM dem WHERE ngay<?').bind(ngay).run();
          if (d.n > MOI_NGAY) return tra({ loi: 'nhieu' }, 429);
          await env.DB.prepare('INSERT INTO quan (id, khoa, ten, luc, tt, tang, pets, tao, sua) VALUES (?,?,?,?,?,?,?,?,?) ON CONFLICT (id) DO NOTHING').bind(b.id, khoa, q.ten, q.luc, q.tt, q.tang, q.pets, nay, nay).run();
        }
        nho = null; return tra({ ok: true });
      }
      return tra({ loi: 'khong co' }, 404);
    } catch (e) { console.error(e); return tra({ loi: 'may chu' }, 500); }
  }
};

async function bam(s) { return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(x => x.toString(16).padStart(2, '0')).join(''); }

async function bang(env, id) {
  if (!nho || Date.now() - nho.at > NHO) {
    const cot = 'id, ten, luc, tt, tang, pets', [a, b] = await env.DB.batch([
      env.DB.prepare(`SELECT ${cot} FROM quan WHERE an=0 ORDER BY luc DESC, tang DESC LIMIT ${DAU}`),
      env.DB.prepare(`SELECT ${cot} FROM quan WHERE an=0 ORDER BY tt DESC, tang DESC LIMIT ${DAU}`)]);
    const L = new Map(); for (const r of [...a.results, ...b.results]) L.set(r.id, { ...r, pets: JSON.parse(r.pets) });
    nho = { at: Date.now(), ds: [...L.values()] };
  }
  let toi = null;
  if (/^[0-9a-f]{24}$/.test(id || '')) {
    const m = await env.DB.prepare('SELECT luc, tt FROM quan WHERE id=?').bind(id).first();
    if (m) { const [x, y] = await env.DB.batch([env.DB.prepare('SELECT COUNT(*) n FROM quan WHERE an=0 AND luc>?').bind(m.luc), env.DB.prepare('SELECT COUNT(*) n FROM quan WHERE an=0 AND tt>?').bind(m.tt)]); toi = { luc: x.results[0].n + 1, tt: y.results[0].n + 1 }; }
  }
  return { ds: nho.ds, toi };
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
