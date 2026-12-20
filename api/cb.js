// عنوان العودة الموحّد بعد إذن إنستغرام أو إكس: يعيد الرمز إلى التطبيق ليكمل الربط بجلسته الآمنة.
module.exports = (req, res) => {
  const q = req.query || {};
  const code = String(q.code || '').replace(/#_$/, '');
  const state = String(q.state || '');
  const err = String(q.error_description || q.error || '');
  const h = new URLSearchParams(err ? { sc_err: err.slice(0, 200), state } : { sc: state, code });
  res.setHeader('Cache-Control', 'no-store');
  res.writeHead(302, { Location: '/#' + h.toString() });
  res.end();
};
