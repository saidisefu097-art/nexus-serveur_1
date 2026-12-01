// NEXUS VORTEX DEV — Serveur de notifications (comme WhatsApp)
const express = require('express');
const webpush = require('web-push');
const fs = require('fs');
const app = express();
app.use(express.json());
app.use(express.static(__dirname));
const VAPID_PUBLIC = 'BKMkuUZPtT9llw8j-vXMUZselut7j2Y6QzW-qS8Z1TOSJrwx7jIC-QLpyJSMPjeouSMnkK9esjMXP69bBX-9FT4';
const VAPID_PRIVATE = 'RSr9R55pc1YIzv9rDFuKvzHkCL8gbeTdjoIWIAekT-0';
webpush.setVapidDetails('mailto:nexus@vortex.dev', VAPID_PUBLIC, VAPID_PRIVATE);
let subs = []; try { subs = JSON.parse(fs.readFileSync('subs.json')); } catch (e) {}
let rems = []; try { rems = JSON.parse(fs.readFileSync('rems.json')); } catch (e) {}
function save() { try { fs.writeFileSync('subs.json', JSON.stringify(subs)); fs.writeFileSync('rems.json', JSON.stringify(rems)); } catch (e) {} }
app.post('/api/subscribe', (req, res) => { const s = req.body; if (s && s.endpoint && !subs.find(x => x.endpoint === s.endpoint)) { subs.push(s); save(); } res.json({ ok: true }); });
app.post('/api/reminder', (req, res) => { const r = req.body; if (r && r.what && r.when) { rems.push({ what: r.what, when: r.when, done: false }); save(); } res.json({ ok: true }); });
setInterval(() => { const now = Date.now(); let ch = false; rems.forEach(r => { if (!r.done && r.when <= now) { r.done = true; ch = true; subs.forEach(s => { webpush.sendNotification(s, JSON.stringify({ title: 'NEXUS VORTEX DEV', body: '⏰ Rappel : ' + r.what })).catch(() => {}); }); } }); if (ch) save(); }, 30000);
app.listen(process.env.PORT || 3000, () => console.log('NEXUS serveur en ligne'));
