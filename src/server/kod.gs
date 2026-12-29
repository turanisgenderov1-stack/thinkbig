// Think Big: hədiyyə sayğacı. Paket alan müştərinin saytdakı basışını yazır.
// Bu kodda gizli açar yoxdur: açarı panel özü yaradır, burada yalnız onun izi (SHA-256) saxlanır.
var P = PropertiesService.getScriptProperties();
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function get(k, d) { var v = P.getProperty(k); return v ? JSON.parse(v) : d; }
function put(k, v) { P.setProperty(k, JSON.stringify(v)); }
function state() { var s = get('S', { n: 0 }); return { n: s.n, win: s.win ? (s.win.name ? { no: s.win.no, name: s.win.name } : { no: s.win.no }) : null }; }
function print(k) { return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(k), Utilities.Charset.UTF_8)); }
function good(c) { return typeof c === 'string' && /^[A-HJKMNP-Z2-9]{6}$/.test(c); }

function doGet() { return out(state()); }

function doPost(e) {
  var q; try { q = JSON.parse(e.postData.contents); } catch (x) { return out({ err: 'bad' }); }
  if (q.op === 'check') { if (!good(q.code)) return out({ err: 'none' }); var c = get('c_' + q.code, null); return out(c ? { st: c.no ? 'done' : 'open', no: c.no || 0, s: state() } : { err: 'none' }); }
  var L = LockService.getScriptLock();
  try { L.waitLock(15000); } catch (x) { return out({ err: 'busy' }); }
  try { return out(q.op === 'press' ? press(q) : owner(q)); } finally { L.releaseLock(); }
}

// hər kod yalnız bir dəfə sayılır; ad yalnız qalib üçün saxlanır
function press(q) {
  if (!good(q.code)) return { err: 'none' };
  var c = get('c_' + q.code, null); if (!c) return { err: 'none' };
  if (c.no) return { st: 'done', no: c.no, again: true, s: state() };
  var s = get('S', { n: 0 }), every = get('E', 10); s.n++;
  var win = s.n % every === 0;
  if (win) { s.prev = s.win || null; s.win = { no: s.n, name: c.name, code: q.code }; }
  put('c_' + q.code, { no: s.n, at: Date.now() }); put('S', s);
  return { st: 'done', no: s.n, win: win, s: state() };
}

// yalnız sahibin paneli
function owner(q) {
  if (typeof q.k !== 'string' || q.k.length < 32) return { err: 'key' };
  var h = get('K', null); if (!h) { if (q.op !== 'claim') return { err: 'key' }; put('K', h = print(q.k)); }
  if (h !== print(q.k)) return { err: 'key' };
  if (q.op === 'claim') return { ok: true, s: state() };
  var s = get('S', { n: 0 }), all = P.getProperties(), k;
  if (q.op === 'undo') {
    var c = get('c_' + q.code, null); if (!c || c.no !== s.n || !s.n) return { err: 'last' };
    if (s.win && s.win.no === s.n) { s.win = s.prev || null; s.prev = null; }
    s.n--; put('S', s); put('c_' + q.code, { name: String(q.name || '') }); return { ok: true, s: state() };
  }
  if (q.op !== 'sync' || !Array.isArray(q.open)) return { err: 'bad' };
  if (q.every > 1) put('E', Math.floor(q.every));
  var want = {}, done = {}, change = false;
  q.open.forEach(function (x) { if (good(x[0])) want['c_' + x[0]] = String(x[1] || '').slice(0, 80); });
  for (k in all) if (k.indexOf('c_') === 0) {
    var v = JSON.parse(all[k]);
    if (v.no) { done[k.slice(2)] = [v.no, v.at]; if (s.win && s.win.code === k.slice(2) && k in want && s.win.name !== want[k]) { s.win.name = want[k]; change = true; } }
    else if (!(k in want)) P.deleteProperty(k);
    else if (v.name !== want[k]) put(k, { name: want[k] });
    delete want[k];
  }
  for (k in want) put(k, { name: want[k] });
  if (!Object.keys(done).length && q.base > s.n) { s.n = Math.floor(q.base); change = true; }
  if (change) put('S', s);
  return { ok: true, done: done, s: state() };
}
