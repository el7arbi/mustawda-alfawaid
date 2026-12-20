// تحقق مشترك: يقبل الطلب فقط من جلسة Supabase صحيحة لصاحب المستودع (ALLOWED_EMAIL).
// إن لم يُضبط ALLOWED_EMAIL تُرفض الطلبات، حتى لا يستعمل غريبٌ سجّل في الموقع مفتاحك أو يقرأ تقويمك.
const SU = process.env.SUPABASE_URL || 'https://umbfpxotvvkanfwjlpzy.supabase.co';
const SK = process.env.SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVtYmZweG90dnZrYW5md2pscHp5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2Njg5ODIsImV4cCI6MjExMzI0NDk4Mn0.E0PqgjahjslV5eRP3WDHIIjC-KjvfiG4CA1C4r68x0c';
module.exports = async function owner(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return { status: 401, error: 'auth required' };
  const u = await fetch(SU + '/auth/v1/user', { headers: { apikey: SK, Authorization: auth } });
  if (!u.ok) return { status: 401, error: 'bad session' };
  const user = await u.json();
  const allowed = (process.env.ALLOWED_EMAIL || '').trim().toLowerCase();
  if (!allowed) return { status: 403, error: 'ALLOWED_EMAIL not set' };
  if (String(user.email || '').toLowerCase() !== allowed) return { status: 403, error: 'forbidden' };
  return { user };
};
module.exports.SU = SU;
module.exports.SK = SK;
