// push-send: يرسل إشعارات «معين المعرفة» إلى الهواتف (Web Push)
// op=run  : يستدعيه pg_cron كل 10 دقائق، فيرسل ما حان من push_queue
// op=ping : حالة الإعداد للمستخدم (هل المفتاح الخاص مضاف ومطابق)
// op=test : إشعار تجريبي لأجهزة المستخدم
// المفتاح الخاص VAPID_PRIVATE_KEY يضيفه يحيى بنفسه في أسرار الدوال، ولا يُخزَّن في قاعدة البيانات
import { createClient } from 'npm:@supabase/supabase-js@2';
import { sendPush, vapidKey, vapidMatch } from './webpush.ts';

const SB_URL = Deno.env.get('SUPABASE_URL')!;
const SR = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const PRIV = (Deno.env.get('VAPID_PRIVATE_KEY') || '').trim();
const db = createClient(SB_URL, SR, { auth: { persistSession: false } });
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, content-type, apikey, x-client-info',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const J = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, 'content-type': 'application/json' } });

async function userOf(req: Request) {
  const t = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!t) return null;
  const { data } = await db.auth.getUser(t);
  return data && data.user ? data.user : null;
}
const KC = new Map<string, any>();
async function keyFor(pub?: string) {
  if (!PRIV || !pub) return null;
  if (KC.has(pub)) return KC.get(pub);
  let K = null;
  try { const k = await vapidKey(pub, PRIV); if (await vapidMatch(k)) K = k; } catch (_) { K = null; }
  KC.set(pub, K);
  return K;
}
const dubaiHour = () => (new Date().getUTCHours() + 4) % 24;
function isQuiet(q: any) {
  if (!q || !q.on) return false;
  const h = dubaiHour(), s = +q.s, e = +q.e;
  if (s === e) return false;
  return s > e ? (h >= s || h < e) : (h >= s && h < e);
}
type Msg = { title: string; body: string; url: string; tag: string };
async function deliver(uid: string, K: any, msgs: Msg[]) {
  const { data: subs } = await db.from('push_subs').select('*').eq('user_id', uid);
  let ok = 0;
  for (const s of subs || []) {
    let good = false, gone = false;
    for (const m of msgs) {
      let st = 0;
      try { st = await sendPush(K, s, m); } catch (_) { st = 0; }
      if (st >= 200 && st < 300) good = true;
      else if (st === 404 || st === 410) { gone = true; break; }
    }
    if (gone) await db.from('push_subs').delete().eq('id', s.id);
    else if (good) { ok++; await db.from('push_subs').update({ last_ok: new Date().toISOString(), fails: 0 }).eq('id', s.id); }
    else {
      const f = (s.fails || 0) + 1;
      if (f >= 20) await db.from('push_subs').delete().eq('id', s.id);
      else await db.from('push_subs').update({ fails: f }).eq('id', s.id);
    }
  }
  return { ok, devices: (subs || []).length };
}
const mark = (ids: number[], note: string) =>
  ids.length ? db.from('push_queue').update({ sent_at: new Date().toISOString(), note }).in('id', ids) : Promise.resolve();

async function run() {
  const now = Date.now(), nowI = new Date(now).toISOString(), old = new Date(now - 36 * 3600e3).toISOString();
  await db.from('push_queue').update({ sent_at: nowI, note: 'stale' }).is('sent_at', null).lt('at', old);
  const { data: Q, error } = await db.from('push_queue').select('*').is('sent_at', null).lte('at', nowI).order('at').limit(400);
  if (error) return { error: error.message };
  const by = new Map<string, any[]>();
  for (const r of Q || []) { if (!by.has(r.user_id)) by.set(r.user_id, []); by.get(r.user_id)!.push(r); }
  const out: any[] = [];
  for (const [uid, L] of by) {
    const { data: cfg } = await db.from('push_cfg').select('*').eq('user_id', uid).maybeSingle();
    if (!cfg) { await mark(L.map((x) => x.id), 'no-cfg'); continue; }
    const cats = cfg.cats || {};
    const skip = L.filter((x) => cats[x.cat] === false || (x.exp && Date.parse(x.exp) < now));
    await mark(skip.map((x) => x.id), 'skip');
    const live = L.filter((x) => !skip.includes(x));
    if (!live.length) continue;
    const K = await keyFor(cfg.pub);
    if (!K) { out.push({ uid, wait: 'key' }); continue; }
    // مواعيد الأدوية لا تنتظر ساعات الهدوء، ولا تُدمج في الملخّص
    const urg = live.filter((x) => String(x.k).includes(':med:'));
    const send = isQuiet(cfg.quiet) ? urg : live;
    if (!send.length) { out.push({ uid, wait: 'quiet', n: live.length }); continue; }
    const one = (x: any): Msg => ({ title: x.title, body: x.body || '', url: x.url || '/', tag: String(x.k).slice(0, 64) });
    const norm = send.filter((x) => !urg.includes(x));
    const msgs: Msg[] = [...urg.map(one), ...(norm.length > 3
      ? [{ title: 'معين المعرفة: ' + norm.length + ' تنبيهات', body: norm.slice(0, 4).map((x) => x.title).join(' · '), url: '/?go=nt', tag: 'digest' }]
      : norm.map(one))];
    const r = await deliver(uid, K, msgs);
    await mark(send.map((x) => x.id), r.ok ? 'sent' : r.devices ? 'failed' : 'nodev');
    out.push({ uid, sent: send.length, ...r });
  }
  await db.from('push_queue').delete().not('sent_at', 'is', null).lt('sent_at', new Date(now - 30 * 864e5).toISOString());
  return { users: out.length, out };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  let b: any = {};
  try { b = await req.json(); } catch (_) { b = {}; }
  const op = b.op || 'run';
  try {
    if (op === 'run') return J(await run());
    const u = await userOf(req);
    if (!u) return J({ error: 'سجّل الدخول أولاً' }, 401);
    const { data: cfg } = await db.from('push_cfg').select('pub').eq('user_id', u.id).maybeSingle();
    const K = await keyFor(cfg && cfg.pub);
    if (op === 'ping') {
      const { count } = await db.from('push_subs').select('id', { count: 'exact', head: true }).eq('user_id', u.id);
      return J({ ready: !!PRIV, hasPub: !!(cfg && cfg.pub), match: !!K, devices: count || 0 });
    }
    if (op === 'test') {
      if (!K) return J({ error: PRIV ? 'المفتاح الخاص لا يطابق المفتاح العام' : 'لم يُضف المفتاح الخاص بعد' }, 400);
      const r = await deliver(u.id, K, [{ title: '🔔 إشعار تجريبي', body: 'وصلت إشعارات «معين المعرفة» إلى هذا الجهاز', url: '/?go=nt', tag: 'test' }]);
      return J(r);
    }
    return J({ error: 'unknown op' }, 400);
  } catch (e) {
    return J({ error: String((e as Error).message || e) }, 500);
  }
});
