/* ============================================================
   app.js — UI, state and flows. Depends on permissions.js + data.js.
   ============================================================ */
(() => {
'use strict';

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const show = s => s ? new Date(s + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
const showT = iso => new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
const money = n => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(+n) ? 0 : 2, maximumFractionDigits: 2 });
const round2 = n => Math.round(n * 100) / 100;
const hue = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
const avatar = m => m.photo ? `<span class="av"><img src="${m.photo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:0"></span>`
  : `<span class="av" style="background:hsl(${hue(m.name)} 55% 90%);color:hsl(${hue(m.name)} 60% 22%)" aria-hidden="true">${esc(initials(m.name))}</span>`;
const badge = (s, label) => `<span class="badge b-${s}">${esc(label || s)}</span>`;
const opts = (arr, sel) => arr.map(([v, l]) => `<option value="${esc(v)}" ${v === sel ? 'selected' : ''}>${esc(l)}</option>`).join('');
const ago = iso => { const m = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000)); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.floor(m / 60) + ' h ago' : Math.floor(m / 1440) + ' d ago'; };
const dur = ms => { const m = Math.max(1, Math.round(ms / 60000)); return m >= 60 ? Math.floor(m / 60) + 'h ' + String(m % 60).padStart(2, '0') + 'm' : m + ' min'; };

const IC = {
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>', userplus: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.6 3-6 7-6s7 2.4 7 6M19 8v6M16 11h6"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>', receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.6 3-6 7-6s7 2.4 7 6"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14.5c2.2.6 4 2.4 4 5.5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>', alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>', snow: '<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  swap: '<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>', ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>', list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', left: '<path d="M15 18l-6-6 6-6"/>', right: '<path d="M9 18l6-6-6-6"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16"/>', sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/>', arrowl: '<path d="m12 19-7-7 7-7M19 12H5"/>', nfc: '<path d="M6 8.3a8 8 0 0 1 0 7.4M10 6.3a12 12 0 0 1 0 11.4M14 4.3a16 16 0 0 1 0 15.4M18 2.5a19 19 0 0 1 0 19"/>', phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>', sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>', settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', moon: '<path d="M21 13A9 9 0 1111 3a7 7 0 0010 10z"/>', monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>', chev: '<path d="M9 6l6 6-6 6"/>', tick: '<path d="M5 12.5l4.5 4.5L19 7"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>', login: '<path d="M10 17l5-5-5-5M15 12H3M15 4h5v16h-5"/>', logout: '<path d="M14 7l-5 5 5 5M9 12h12M9 4H4v16h5"/>', upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>'
};
IC.qrcode = '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1"/>';
IC.bank = '<path d="M3 10l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 21h18"/>';
IC.dollar = '<path d="M12 4v16"/><path d="M16 8.5C16 7 14.2 6 12 6S8 7 8 8.7c0 3.4 8 1.6 8 5.3 0 1.7-1.8 3-4 3s-4-1.1-4-2.7"/>';
IC.trend = '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>';
IC.cash = '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v.01M18 14v.01"/>';
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
window.APP_ICON = n => IC[n] ? ico(n) : '';

/* deterministic QR-style pattern (illustrative, not scannable) */
/* Code 128 (set B) barcode as an SVG: scannable invoice number */
const C128 = '212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'.split(' ');
function barcode128(text, cls = 'bc128') {
  const v = [104]; let sum = 104;
  [...String(text)].forEach((ch, i) => { const c = ch.charCodeAt(0) - 32; if (c < 0 || c > 95) return; v.push(c); sum += c * (i + 1); });
  v.push(sum % 103, 106);
  let x = 10, bars = '', bar = true;
  v.forEach(k => { for (const w of C128[k]) { if (bar) bars += `<rect x="${x}" y="0" width="${w}" height="60"/>`; x += +w; bar = !bar; } bar = true; });
  return `<svg class="${cls}" viewBox="0 0 ${x + 10} 60" preserveAspectRatio="none" role="img" aria-label="Barcode ${esc(text)}" fill="currentColor">${bars}</svg>`;
}
function qrSvg(text, cls = 'qr') {
  let h = 2166136261; for (const c of text) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  const N = 25; let s = (h >>> 0) || 1; const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  const ring = (x, y) => x === 0 || y === 0 || x === 6 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4);
  const corners = [[0, 0], [N - 7, 0], [0, N - 7]]; let r = '';
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let on = null;
    for (const [cx, cy] of corners) { const lx = x - cx, ly = y - cy; if (lx >= -1 && lx <= 7 && ly >= -1 && ly <= 7) on = (lx < 0 || ly < 0 || lx > 6 || ly > 6) ? false : ring(lx, ly); }
    if (on === null) on = rnd() > .5; if (on) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return `<svg class="${cls}" viewBox="-1 -1 ${N + 2} ${N + 2}" role="img" aria-label="QR code (illustrative)" fill="#111">${r}</svg>`;
}

/* ---------- state ---------- */
let S;
try { S = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) { /* ignore */ }
if (!S || !S.members || !S.notifs) S = seedState();
else if (S.sampleV !== SAMPLE_V) { const keep = { role: S.role, me: S.me }; S = seedState(); if (keep.role) S.role = keep.role; if (keep.me) S.me = keep.me; }   // reset to the per-branch sample data
/* ---------- plan entitlements (access rules per plan) ---------- */
const FAC = [
  { k: 'pool', n: 'Swimming Pool', label: 'Swimming Pool', door: 'Swimming pool', how: 'Pool gate card scan + family seat check' },
  { k: 'courts', n: 'Tennis Courts', label: 'Tennis Courts', door: 'Tennis courts', how: 'Booking ledger + court check-in' },
  { k: 'sauna', n: 'Steam / Sauna', label: 'Steam / Sauna (\u179f\u17d2\u1791\u17bb\u1784 / \u179f\u17ca\u17b8\u1798)', door: 'Steam / Sauna', how: 'Wet-area gate tap + session duration timer' },
  { k: 'free', n: 'Free Weights', label: 'Free Weights (\u178a\u17bb\u17c6\u178a\u17c2\u1780)', door: 'Free-weights zone', how: 'Zone/Floor QR check-in' },
  { k: 'machines', n: 'Powered Machines', label: 'Powered / Electric Machines (\u1798\u17c9\u17b6\u179f\u17ca\u17b8\u1793\u1794\u17d2\u179a\u17be\u1797\u17d2\u179b\u17be\u1784)', door: 'Machine zone', how: 'Machine-group entitlement check (Cardio/Cable/Smart racks)' },
  { k: 'recovery', n: 'Locker', label: 'Locker', door: 'Recovery lounge', how: 'Add-on SKU check in active subscription' }
];
const MODES = [['none', 'Not included'], ['addon', 'Add-on only'], ['optional', 'Optional (add-on)'], ['included', 'Included'], ['unlimited', 'Unlimited'], ['priority', 'Priority'], ['limited', 'Limited / quota']];
const DOORS = ['Main entrance', ...FAC.map(f => f.door)];
const facOfDoor = d => FAC.find(f => f.door === d) || null;
((S.settings || {}).customFac || []).forEach(f => { FAC.push(f); DOORS.push(f.door); });
const defaultEnt = t => { const p = (t.perks || []).join(' ').toLowerCase(); return { free: { mode: 'included' }, machines: { mode: 'none' }, sauna: { mode: 'none' }, pool: { mode: t.courts || /pool|swim/.test(p) ? 'included' : 'none' }, courts: t.courts ? { mode: 'priority', note: 'Priority booking' } : { mode: 'none' }, recovery: { mode: 'none' } }; };
const entOf = (t, k) => { const e = (t && t.ent && t.ent[k]) || defaultEnt(t || {})[k] || { mode: 'none' }; return { mode: e.mode || 'none', limit: e.limit || null, per: e.per || 'month', note: e.note || '', listed: !!e.listed }; };
const REASON = { SUSPENDED: 'Suspended', TIER_RESTRICTED: 'Tier restricted', EXPIRED: 'Expired', FROZEN: 'Frozen', QUOTA_EXCEEDED: 'Quota exceeded', OUTSIDE_HOURS: 'Outside hours' };
const perKh = p => p === 'week' ? '\u179f\u1794\u17d2\u178f\u17b6\u17a0\u17cd' : '\u1781\u17c2';
if (S.perms) RBAC.apply(S.perms);
if (!S.users) { const seeded = seedState(); S.users = seeded.users; S.seq.user = seeded.seq.user; }
if (!S.branches) { const sd = seedState(); S.club = sd.club; S.branches = sd.branches; S.seq.branch = sd.seq.branch; S.seq.room = sd.seq.room; }
/* club settings defaults: timezone, logo and address */
if (S.club) {
  if (!S.club.tz) S.club.tz = 'Asia/Phnom_Penh';
  if (S.club.logo === undefined) S.club.logo = '';
  if (S.club.address === undefined) S.club.address = ((S.branches || []).find(b => b.primary) || {}).address || '';
}
(S.branches || []).forEach(b => { if (b.tz === undefined) b.tz = ''; if (b.logo === undefined) b.logo = ''; });
(S.branches || []).forEach(b => { if (b.id === 'B-1' && b.name === 'Riverside — Main Club') { b.name = 'Main Club - Phnom Penh'; if (b.address === 'Sisowath Quay, Phnom Penh') b.address = '#45, Street 315, Tuek Thla, Sen Sok, Phnom Penh'; } });
if (!S.audit) { S.audit = seedState().audit; }
if (S.brSeedV !== 2) { const sb = seedState().branches.find(b => b.id === 'B-2'), have = S.branches.find(b => /battambang/i.test(b.name + ' ' + b.address)); if (sb) { sb.rooms.forEach(r => { r.id = 'R-' + (S.seq.room++); }); if (have) have.rooms = sb.rooms; else { sb.id = 'B-' + (S.seq.branch++); S.branches.push(sb); } } S.brSeedV = 2; }
if (S.accessSeedV !== 2) { const sd = seedState(); S.visits = sd.visits; S.overrides = sd.overrides; S.seq.override = sd.seq.override; S.tiers.forEach(t => { const st = sd.tiers.find(x => x.name === t.name); t.ent = st ? st.ent : defaultEnt(t); t.courts = entOf(t, 'courts').mode !== 'none' && entOf(t, 'courts').mode !== 'addon'; }); S.members.forEach(m => { if (m.access) m.access = [...new Set(m.access.map(a => (FAC.find(f => f.n.toLowerCase() === String(a).toLowerCase()) || {}).n).filter(Boolean))]; }); S.accessSeedV = 2; }
S.overrides = S.overrides || [];
S.freezes.forEach(f => { if (f.status === 'APPROVED' && !f.approvedBy) { f.approvedBy = 'Sreymom Ek'; f.approvedAt = f.approvedAt || f.at; } });
if (S.fzSeedV !== 1) { if (!S.freezes.some(f => f.id === 'FR-100')) { const x = seedState().freezes.find(f => f.id === 'FR-100'); if (x) S.freezes.push(x); } S.fzSeedV = 1; }
S.tiers.forEach(t => { if (!t.ent) t.ent = defaultEnt(t); });
S.visits.forEach(v => { if (!v.door) v.door = 'Main entrance'; if (v.type === 'DENIED' && !v.reason) v.reason = v.note || 'UNKNOWN'; });
if (S.classSeedV !== 2) { S.sessions = seedState().sessions; S.seq.session = seedState().seq.session; S.classSeedV = 2; }
if (S.promoSeedV !== 2) { const sp = seedState().promos; S.promos = [...sp, ...S.promos.filter(p => !sp.some(x => x.id === p.id))]; S.promoSeedV = 2; }
S.promos.forEach(p => { if (!p.plans) p.plans = (p.plan && p.plan !== 'all') ? [p.plan] : []; delete p.plan; p.term = p.term || 'any'; if (p.used == null) p.used = S.receipts.filter(r => r.promoCode === p.code).length; if (p.limit === undefined) p.limit = null; });
S.settings.extDiscounts.forEach(d => { if (d.type === 'percent' || d.type === 'amount') { if (!d.name) d.name = d.label.replace(/\s*\((\d+(\.\d+)?%|\$\d+(\.\d+)?)\)\s*$/, ''); d.label = extLabelOf(d); } });
if (S.promoSampleV !== 1) { S.promoSampleV = 1; S.seq.promo = Math.max(S.seq.promo || 0, 7); const add = (a, b) => { if (!S.promos.some(x => x.id === a.id)) S.promos.push(a); };
  [{ id: 'PR-5', code: 'SUMMER27', name: 'Summer kick-off — 20% off', plans: [], term: 'any', type: 'percent', value: 20, start: addDays(TODAY, 15), end: addDays(TODAY, 75), active: true, used: 0, limit: 100 },
   { id: 'PR-6', code: 'FLASH5', name: 'Flash sale — $5 off', plans: [], term: 'any', type: 'amount', value: 5, start: addDays(TODAY, -45), end: addDays(TODAY, -15), active: true, used: 22, limit: 60 }].forEach(add);
  const addD = d => { if (!S.settings.extDiscounts.some(x => x.id === d.id)) { d.label = extLabelOf(d); S.settings.extDiscounts.splice(S.settings.extDiscounts.findIndex(x => x.id === 'custom'), 0, d); } };
  addD({ id: 'telecom', name: 'Smart loyalty members', type: 'percent', value: 8, cat: 'telecom', plans: [], method: 'any', start: addDays(TODAY, 20), end: addDays(TODAY, 80), active: true });
  addD({ id: 'cross', name: 'Neighbor gym partner', type: 'amount', value: 5, cat: 'cross', plans: [], method: 'any', start: addDays(TODAY, -60), end: addDays(TODAY, -10), active: true }); }
if (S.extSeedV !== 1) { if (!S.settings.extDiscounts.some(d => d.cat === 'bank')) { const bk = { id: 'bank', name: 'KHQR partner bank', type: 'percent', value: 5, cat: 'bank', plans: [], method: 'KHQR' }; bk.label = extLabelOf(bk); const ci = S.settings.extDiscounts.findIndex(d => d.id === 'custom'); S.settings.extDiscounts.splice(ci < 0 ? S.settings.extDiscounts.length : ci, 0, bk); } S.extSeedV = 1; }
S.settings.extDiscounts.forEach(d => { if (d.type === 'percent' || d.type === 'amount') { d.cat = d.cat || ({ student: 'student', corporate: 'corporate', referral: 'referral' }[d.id] || 'other'); if (!d.plans) d.plans = []; if (!d.method) d.method = 'any'; if (!d.term) d.term = 'any'; } });
S.users.forEach(u => { if (!u.uid) u.uid = (u.email || u.name).split('@')[0].toLowerCase().replace(/[^a-z0-9._-]/g, ''); });
const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };
/* ---------- club hours (global + per zone / facility) and daily backups ---------- */
const HDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], HDAYS_L = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const defaultHours = () => ({ enforce: false, global: HDAYS.map((d, i) => ({ open: '05:30', close: i === 5 ? '20:00' : i === 6 ? '18:00' : '22:00', closed: false })), zones: {} });
if (!S.hours || !Array.isArray(S.hours.global)) S.hours = defaultHours();
S.hours.zones = S.hours.zones || {};
FAC.forEach(f => { if (!S.hours.zones[f.k]) S.hours.zones[f.k] = { follow: true, open: '06:00', close: '21:00', days: [0, 1, 2, 3, 4, 5, 6] }; });
if (!S.backup || !Array.isArray(S.backup.history)) S.backup = { enabled: true, time: '02:00', keep: 7, history: [] };
const hhmm = d => String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
const dayIdx = d => (d.getDay() + 6) % 7;
/* ---------- club & branch settings: timezone helpers ---------- */
const TZ_LIST = [['Asia/Phnom_Penh', 'Phnom Penh (UTC+7)'], ['Asia/Bangkok', 'Bangkok (UTC+7)'], ['Asia/Ho_Chi_Minh', 'Ho Chi Minh City (UTC+7)'], ['Asia/Vientiane', 'Vientiane (UTC+7)'], ['Asia/Singapore', 'Singapore (UTC+8)'], ['Asia/Kuala_Lumpur', 'Kuala Lumpur (UTC+8)'], ['Asia/Manila', 'Manila (UTC+8)'], ['Asia/Shanghai', 'China (UTC+8)'], ['Asia/Seoul', 'Seoul (UTC+9)'], ['Asia/Tokyo', 'Tokyo (UTC+9)'], ['UTC', 'UTC']];
const tzOf = branchId => { const b = branchId && S.branches.find(x => x.id === branchId); return (b && b.tz) || (S.club && S.club.tz) || 'Asia/Phnom_Penh'; };
/* a Date whose local fields read as the wall-clock time in that timezone */
const nowIn = tz => { try { return new Date(new Date().toLocaleString('en-US', { timeZone: tz })); } catch (e) { return new Date(); } };
const clubNow = () => nowIn(tzOf(myBranch()));
/* opening window for a zone on a date: a zone can never be open while the club is closed */
function hoursAt(zoneKey, d) {
  const g = S.hours.global[dayIdx(d)]; if (!g || g.closed) return { closed: true };
  const z = zoneKey && S.hours.zones[zoneKey]; if (!z || z.follow) return { open: g.open, close: g.close };
  if (!(z.days || []).includes(dayIdx(d))) return { closed: true };
  const open = z.open > g.open ? z.open : g.open, close = z.close < g.close ? z.close : g.close;
  return open < close ? { open, close } : { closed: true };
}
const hoursText = h => h.closed ? 'Closed' : h.open + '\u2013' + h.close;
const isOpenNow = (zoneKey, d) => { d = d || clubNow(); const h = hoursAt(zoneKey, d), t = hhmm(d); return !h.closed && t >= h.open && t < h.close; };
const BK_PREFIX = 'riverside-mms-bk-';
const bkKb = n => (n / 1024 < 10 ? (n / 1024).toFixed(1) : Math.round(n / 1024)) + ' KB';
const bkTodayAuto = () => S.backup.history.some(h => h.kind === 'auto' && h.date === TODAY);
const bkPrune = () => { const b = S.backup, keep = Math.max(1, +b.keep || 7); while (b.history.length > keep) { const old = b.history.pop(); try { localStorage.removeItem(BK_PREFIX + old.id); } catch (e) { /* ignore */ } } };
function makeBackup(kind) {
  const b = S.backup, copy = Object.assign({}, S); delete copy.backup;
  const json = JSON.stringify(copy); S.seq.backup = (S.seq.backup || 0) + 1;
  const id = 'BK-' + String(S.seq.backup).padStart(4, '0'), put = () => localStorage.setItem(BK_PREFIX + id, json);
  try { put(); } catch (e) { try { const old = b.history.pop(); if (old) localStorage.removeItem(BK_PREFIX + old.id); put(); } catch (e2) { S.seq.backup--; return null; } }
  const rec = { id, at: new Date().toISOString(), date: TODAY, kind, size: json.length, members: copy.members.length, receipts: copy.receipts.length, by: kind === 'auto' ? 'Daily backup' : RBAC.ROLES[S.role].user };
  b.history.unshift(rec); bkPrune(); return rec;
}
function runDailyBackup() {
  const b = S.backup; if (!b || !b.enabled || bkTodayAuto() || hhmm(new Date()) < b.time) return false;
  const r = makeBackup('auto'); if (!r) return false;
  audit('Settings', 'Daily backup completed', r.id + ' \u00b7 ' + bkKb(r.size) + ' \u00b7 ' + r.members + ' members', 'Daily backup'); save(); return true;
}
runDailyBackup();

/* ---------- preferences (language, theme, profile photos) ---------- */
const PREF_KEY = 'riverside-mms-prefs';
let prefs = { lang: 'en', theme: 'system', accent: 'default', customAccent: '#0d9488', photos: {}, collapsed: false, notify: { toast: true, off: {} } };
try { Object.assign(prefs, JSON.parse(localStorage.getItem(PREF_KEY)) || {}); } catch (e) { /* ignore */ }
const savePrefs = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ } };
const KM = { 'Club Branches & Rooms': 'ក្លឹប សាខា និងបន្ទប់', 'Dashboard': 'ផ្ទាំងគ្រប់គ្រង', 'User & access': 'អ្នកប្រើប្រាស់ និងសិទ្ធិ', 'Onboarding & checkout': 'ចុះឈ្មោះ និងទូទាត់', 'Card check-in / out': 'ស្កេនកាតចូល/ចេញ', 'Members': 'សមាជិក', 'Classes': 'ថ្នាក់រៀន', 'My classes': 'ថ្នាក់របស់ខ្ញុំ', 'Receipts & income': 'បង្កាន់ដៃ និងចំណូល', 'Income': 'ចំណូល', 'Member': 'សមាជិក', 'Plans & promos': 'គម្រោង និងប្រូម៉ូសិន', 'RBAC matrix': 'តារាងសិទ្ធិ',
  'Overview': 'ទិដ្ឋភាពទូទៅ', 'Front desk': 'ផ្នែកទទួលភ្ញៀវ', 'Manage': 'គ្រប់គ្រង', 'Report': 'របាយការណ៍', 'Administration': 'រដ្ឋបាល',
  'Admin': 'អ្នកគ្រប់គ្រង', 'Front Desk': 'បុគ្គលិកទទួលភ្ញៀវ', 'Coach': 'គ្រូបង្វឹក', 'Settings': 'ការកំណត់', 'Language': 'ភាសា', 'Theme': 'រចនាប័ទ្ម', 'Accent color': 'ពណ៌សំខាន់', 'Log out': 'ចាកចេញ', 'Light': 'ភ្លឺ', 'Dark': 'ងងឹត', 'System': 'ប្រព័ន្ធ',
  'Demo role': 'តួនាទីសាកល្បង', 'Notifications': 'ការជូនដំណឹង', 'Mark all read': 'សម្គាល់ថាបានអានទាំងអស់', 'Riverside Sports Club': 'ក្លឹបកីឡារីវើរសាយ' };
const tr = k => (prefs.lang === 'km' && KM[k]) || k;
if (window.I18N) I18N.add(KM);
const ACCENTS = { default: ['Default', null], blue: ['Blue', '#2563eb'], indigo: ['Indigo', '#4f46e5'], violet: ['Violet', '#7c3aed'], rose: ['Rose', '#e11d48'], orange: ['Orange', '#ea580c'], green: ['Green', '#16a34a'], teal: ['Teal', '#0d9488'] };
const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const mixHex = (h, w, t) => '#' + hexRgb(h).map(c => Math.round(c + (w - c) * t).toString(16).padStart(2, '0')).join('');
const onColor = h => { const [r, g, b] = hexRgb(h); return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#18181b' : '#fff'; };
function applyAccent(dark) {
  const st = document.documentElement.style, vars = ['--primary', '--primary-foreground', '--accent', '--accent-dark', '--accent-hover', '--accent-soft', '--accent-soft-fg', '--ring'];
  const base = prefs.accent === 'custom' ? prefs.customAccent : (ACCENTS[prefs.accent] || [])[1];
  if (!base || !/^#[0-9a-f]{6}$/i.test(base)) { vars.forEach(v => st.removeProperty(v)); return; }
  const main = dark ? mixHex(base, 255, .25) : base;
  st.setProperty('--primary', main); st.setProperty('--accent', main);
  st.setProperty('--primary-foreground', onColor(main));
  st.setProperty('--accent-dark', dark ? mixHex(base, 255, .4) : mixHex(base, 0, .18));
  st.setProperty('--accent-soft', dark ? mixHex(base, 0, .7) : mixHex(base, 255, .9));
  st.setProperty('--accent-hover', dark ? mixHex(base, 255, .4) : mixHex(base, 0, .18));
  st.setProperty('--accent-soft-fg', dark ? mixHex(base, 255, .6) : mixHex(base, 0, .35));
  st.setProperty('--ring', `rgba(${hexRgb(base).join(', ')}, .35)`);
}
function applyTheme() {
  const dark = prefs.theme === 'dark' || (prefs.theme === 'system' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  applyAccent(dark);
  document.documentElement.lang = prefs.lang === 'km' ? 'km' : 'en';
  if (window.I18N) I18N.set(prefs.lang);
}
applyTheme();
if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (prefs.theme === 'system') applyTheme(); });
const isDesktop = () => window.matchMedia && matchMedia('(min-width: 1024px)').matches;
const applyCollapsed = () => { const a = document.querySelector('.app'); if (a) a.classList.toggle('collapsed', !!prefs.collapsed); };
const userAvatar = role => { const r = RBAC.ROLES[role], ph = prefs.photos[role]; return ph ? `<img src="${ph}" alt="">` : esc(initials(r.user)); };

const primaryBranch = () => S.branches.find(b => b.primary) || S.branches[0] || {};
const branchName = id => { const b = S.branches.find(x => x.id === id); return b ? b.name : '\u2014'; };
const tierAt = (t, bid) => !t || !t.branch || t.branch === bid;
/* inactive plans stay on existing members but can't be sold, renewed onto, or picked for new classes / promos */
const planOn = t => !t || t.active !== false;
/* plans can be set to allow / not allow class booking */
const planBooks = t => !t || t.classBooking !== false;
const myUser = () => S.users.find(u => u.id === S.me) || S.users.find(u => u.name === RBAC.ROLES[S.role].user);
/* Front Desk and Coach only work in their own branch. Admin may use every branch, and can narrow the view from the sidebar header. */
const homeBranch = () => { if (S.role === 'admin') return ''; const u = myUser(); return (u && u.branch) || ''; };
const myBranch = () => S.role !== 'admin' ? homeBranch() : S.branches.some(b => b.id === S.viewBranch) ? S.viewBranch : '';   // the branch being viewed ('' = all)
const inBr = bid => { const b = myBranch(); return !b || (bid || primaryBranch().id) === b; };
const mInScope = m => inBr(main(m).branch);
const roomBranch = name => { const b = S.branches.find(x => x.rooms.some(r => r.name === name)); return b ? b.id : ''; };
const sInScope = x => !myBranch() || roomBranch(x.loc) === myBranch();
const MEMS = () => S.members.filter(mInScope);
const RCP = () => S.receipts.filter(r => inBr(r.branch));
const VIS = () => S.visits.filter(v => { const m = S.members.find(x => x.id === v.memberId); return !m || mInScope(m); });
const FRZ = () => S.freezes.filter(f => { const m = S.members.find(x => x.id === f.memberId); return !m || mInScope(m); });
const fixUsers = () => S.users.forEach(u => { if (u.branch === undefined) u.branch = u.role === 'admin' ? '' : primaryBranch().id; });
fixUsers();
if (S.me === undefined) { const u0 = S.users.find(x => x.name === RBAC.ROLES[S.role].user); S.me = u0 ? u0.id : ''; }
{ const u0 = S.users.find(x => x.id === S.me); if (!u0 || u0.status !== 'ACTIVE') S.me = ''; else { S.role = u0.role; RBAC.ROLES[u0.role].user = u0.name; } }
const branchOpts = (cur, allLabel) => (allLabel ? `<option value="" ${cur ? '' : 'selected'}>${allLabel}</option>` : '') + S.branches.filter(b => !homeBranch() || b.id === homeBranch()).map(b => `<option value="${b.id}" ${cur === b.id ? 'selected' : ''}>${String(b.name).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</option>`).join('');
const freshOb = (x = {}) => Object.assign({ mode: 'new', branch: myBranch() || primaryBranch().id, name: '', phone: '', contact: '', idNo: '', photo: null, deps: [], plan: 'Gold Family', term: 'Yearly', member: '', promo: '', disc: 'none', custom: '', reason: '', method: 'KHQR', tendered: '' }, x);
const ui = { tab: RBAC.firstTab(S.role), q: '', modal: null, kiosk: null, ob: freshOb(), obErr: [], done: null, drawer: null, notifOpen: false, profileOpen: false, sub: null, signedOut: !S.me, live: true, focus: false };

const member = id => S.members.find(m => m.id === id);
const main = m => (m.parentId ? member(m.parentId) : m);
const tier = n => S.tiers.find(t => t.name === n);
const memBranch = m => main(m).branch || primaryBranch().id;
const deps = id => S.members.filter(m => m.parentId === id);
const session = id => S.sessions.find(s => s.id === id);
const status = m => { const e = main(m); return e.suspended ? 'SUSPENDED' : e.frozen ? 'FROZEN' : (e.expiry < TODAY ? 'EXPIRED' : 'ACTIVE'); };
/* Plan fields: joining fee (one-off, new members), duration in days of one monthly payment (yearly = 365), family seats. */
const joinFee = t => Math.max(0, +(t && t.joiningFee) || 0);
const termDays = (t, term) => term === 'Yearly' ? 365 : Math.max(1, Math.floor(+(t && t.durationDays)) || 30);
const isFamilyPlan = t => !!t && (t.isFamily != null ? !!t.isFamily : (t.maxDeps || 0) > 0);
/* Billing cycle a plan is sold on: MONTHLY, YEARLY, or BOTH (older plans). */
const planCycles = t => { const c = (t && t.billingCycle) || 'BOTH'; return c === 'MONTHLY' ? ['Monthly'] : c === 'YEARLY' ? ['Yearly'] : ['Monthly', 'Yearly']; };
const CYCLE_OPTS = [['MONTHLY', 'Monthly'], ['YEARLY', 'Yearly'], ['BOTH', 'Monthly & yearly']];
const cycleLabel = t => (CYCLE_OPTS.find(x => x[0] === ((t && t.billingCycle) || 'BOTH')) || CYCLE_OPTS[2])[1];
const price = (t, term) => tier(t)[term === 'Yearly' ? 'yearly' : 'monthly'];
const can = a => RBAC.can(S.role, a);
const isToday = iso => iso.slice(0, 10) === TODAY || fmtISO(new Date(iso)) === TODAY;
const inside = () => MEMS().filter(m => m.inside);
const visitsToday = () => VIS().filter(v => v.type === 'IN' && isToday(v.t)).length;
function extLabelOf(d) { return d.type === 'percent' ? `${d.name} (${d.value}%)` : d.type === 'amount' ? `${d.name} ($${d.value})` : d.label; }
const extUsed = d => S.receipts.filter(r => r.ext > 0 && (r.extId ? r.extId === d.id : r.extLabel === d.label)).length;
const TERM_OPTS = [['any', 'Any billing cycle'], ['Monthly', 'Monthly only'], ['Yearly', 'Yearly (annual) only']];
const DISC_CATS = [['corporate', 'Corporate Discount'], ['bank', 'Bank & Payment Partner Promo'], ['telecom', 'Telecom & Loyalty Apps'], ['affiliate', 'Promo Code / Affiliate'], ['cross', 'Cross-Promotion / Neighbor Partner'], ['student', 'Student / University Discount'], ['referral', 'Referral Program'], ['other', 'Other']];
const DISC_OTHER = DISC_CATS[DISC_CATS.length - 1];
const CAT_DESC = { corporate: 'Discount for employees of partner companies.', bank: 'Promotions with banks and payment providers, such as KHQR or cards.', telecom: 'Offers through telecom operators or loyalty and membership apps.', affiliate: 'Codes from influencers, KOLs or promotion partners.', cross: 'Discounts through neighbouring business partners.', student: 'Discount for students and university members.', referral: 'Reward for members who refer a friend.', other: 'Any other discount applied at checkout.' };
const catDesc = c => !c ? '' : CAT_DESC[c] || 'Your own category, applied at checkout.';
const catList = () => DISC_CATS.slice(0, -1).concat((S.settings.discCats || []).map(c => [c.id, c.name]), [DISC_OTHER]);
const catLabel = c => (catList().find(x => x[0] === c) || DISC_OTHER)[1];
const discOk = (d, plan, method, term) => d.type === 'none' || d.type === 'custom' || (d.active !== false && (!d.plans || !d.plans.length || d.plans.includes(plan)) && (!d.method || d.method === 'any' || d.method === method) && (!d.term || d.term === 'any' || d.term === term) && (!d.start || d.start <= TODAY) && (!d.end || d.end >= TODAY));
const applicableDiscs = (plan, method, term) => S.settings.extDiscounts.filter(d => discOk(d, plan, method, term));
const applicablePromos = (plan, term) => S.promos.filter(p => p.active && !(p.limit != null && (p.used || 0) >= p.limit) && p.start <= TODAY && p.end >= TODAY && (!p.plans.length || p.plans.includes(plan)) && (p.term === 'any' || p.term === term));
const planLabel = p => (p.plans && p.plans.length) ? p.plans.join(', ') : 'All plans';
const promoText = p => (p.type === 'percent' ? `−${p.value}%` : `−${money(p.value)}`);

/* disable + tooltip when the role lacks the permission */
const gate = (action, html) => can(action) ? html
  : `<span class="tip" data-tip="${esc(RBAC.needAction(action))}">${html.replace(/^<button/, '<button disabled aria-disabled="true"')}</span>`;

/* like gate(), but an action the role cannot use is left out instead of shown disabled */
const gateH = (action, html) => can(action) ? html : '';

function toast(msg, type = 'ok') {
  const el = document.createElement('div'), ms = type === 'err' ? 6000 : 4200;
  el.className = 'toast ' + type; el.setAttribute('role', type === 'err' ? 'alert' : 'status'); el.style.setProperty('--ms', ms + 'ms');
  el.innerHTML = `<span class="t-ic">${ico(type === 'ok' ? 'check' : type === 'err' ? 'alert' : 'info')}</span><div class="t-body"><b class="t-title">${type === 'ok' ? 'Success' : type === 'err' ? 'Something went wrong' : 'Notice'}</b><div class="t-msg">${esc(msg)}</div></div><button type="button" class="t-x" aria-label="Dismiss">${ico('x')}</button><i class="t-bar"></i>`;
  const box = $('#toasts'), kill = () => { if (!el.isConnected) return; el.classList.add('out'); setTimeout(() => el.remove(), 180); };
  el.querySelector('.t-x').addEventListener('click', kill);
  box.appendChild(el); while (box.children.length > 4) box.firstElementChild.remove();
  setTimeout(kill, ms);
}

/* ---------- notifications ---------- */
const NICON = { class: 'cal', user: 'users', payment: 'receipt', promo: 'tag', checkin: 'login', checkout: 'logout', alert: 'alert', freeze: 'snow' };
/* Who sees which notification:
   Front Desk -> every type they are allowed, but only for their own branch.
   Admin      -> only requests that need a decision (freeze requests), any branch.
   Coach      -> only check-in / check-out of members they have coached, at their branch. */
const coachTrained = () => { const me = RBAC.ROLES.coach.user, ids = new Set(); S.sessions.forEach(x => { if (x.coach === me) x.booked.forEach(i => ids.add(i)); }); return ids; };
function notifVisible(n) {
  if (!RBAC.sees(S.role, n.type)) return false;
  if (S.role === 'admin') return n.type === 'freeze' && /requested/i.test(n.title);
  if (n.branch && !inBr(n.branch)) return false;
  if (S.role === 'coach') {
    if (n.type === 'class') return n.coach === RBAC.ROLES.coach.user || n.from === RBAC.ROLES.coach.user;
    const mid = n.mid || (S.members.find(m => n.body && n.body.startsWith(m.name)) || {}).id, m = mid && member(mid);
    if (!m) return false;
    const t = coachTrained(); return t.has(m.id) || t.has(main(m).id);
  }
  return true;
}
const visibleNotifs = () => S.notifs.filter(notifVisible);
const AUDIT_CAT = { class: 'Classes', payment: 'Payments', promo: 'Plans & promos', checkin: 'Check-in', checkout: 'Check-in', freeze: 'Members', user: 'Access', alert: 'System', plan: 'Plans & promos' };
function audit(cat, title, body, actor, diff) {
  const r = RBAC.ROLES[S.role]; S.seq.audit = (S.seq.audit || 100) + 1;
  S.audit.unshift({ id: 'A' + S.seq.audit, at: new Date().toISOString(), actor: actor || r.user, role: actor ? 'system' : S.role, cat, title, body, diff });
  S.audit = S.audit.slice(0, 300);
}
function notify(type, title, body, bid, mid) {
  const cat = /branch|room|club/i.test(title) ? 'Club' : /\bplan\b/i.test(title) ? 'Plans & promos' : (AUDIT_CAT[type] || 'System');
  if (type !== 'checkin' && type !== 'checkout' && title !== 'Entry denied') audit(cat, title, body); // member card taps are not staff actions: not audited
  const nn = { id: 'N' + (S.seq.notif++), type, title, body, branch: bid || '', mid: mid || '', t: new Date().toISOString(), read: false };
  S.notifs.unshift(nn);
  S.notifs = S.notifs.slice(0, 60);
  if (notifVisible(nn) && nfToastOn(type)) toast(`${title} — ${body}`, type === 'alert' ? 'err' : 'info');
}
function renderBell() {
  const list = visibleNotifs(), unread = list.filter(n => !n.read).length, shown = Math.min(list.length, ui.notifShown || 5), left = list.length - shown;
  $('#notif').innerHTML = `<button class="bell" data-act="toggleNotif" aria-haspopup="true" aria-expanded="${ui.notifOpen}" aria-label="Notifications, ${unread} unread">${ico('bell')}${unread ? `<span class="count">${unread > 9 ? '9+' : unread}</span>` : ''}</button>
    ${ui.notifOpen ? `<div class="notif-panel" role="dialog" aria-label="Notification center"><div class="notif-head"><b>${esc(tr('Notifications'))}${unread ? `<span class="notif-n">${unread}</span>` : ''}</b><button class="btn small" data-act="readAll" ${unread ? '' : 'disabled'}>${esc(tr('Mark all read'))}</button></div>
    <div class="notif-list">${list.slice(0, shown).map(n => `<button class="notif-item ${n.read ? 'read' : 'unread'}" data-act="readOne" data-id="${n.id}"><span class="nicon ${n.type}">${ico(NICON[n.type])}</span><span class="nbody"><span class="ntitle">${esc(n.title)}</span><span class="ntext">${esc(n.body)}</span><span class="ntime">${ago(n.t)}</span></span><span class="dot" aria-hidden="true"></span></button>`).join('') || `<div class="notif-empty">${ico('bell')}<b>You're all caught up</b><span>No notifications for your role.</span></div>`}</div><div class="notif-foot"><button type="button" class="btn small" data-act="notifMore" ${left > 0 ? '' : 'disabled'}>Load more</button></div></div>` : ''}`;
  fitNotifList();
}
/* The list is exactly as tall as its first 5 items (with fewer or none, the CSS min-height holds it). After "Load more" it scrolls inside that height. */
function fitNotifList() {
  const l = $('.notif-list'); if (!l) return;
  const items = l.querySelectorAll('.notif-item');
  if (!items.length) { l.style.maxHeight = 'none'; return; }
  const last = items[Math.min(items.length, 5) - 1];
  const h = Math.ceil(last.getBoundingClientRect().bottom - items[0].getBoundingClientRect().top) + l.offsetHeight - l.clientHeight;   // + the list's own border
  l.style.maxHeight = `min(${h}px, calc(100vh - 140px))`;
  if (document.fonts.status === 'loading') document.fonts.ready.then(fitNotifList);   // item heights change when the web font arrives
}

/* ---------- chrome ---------- */
function renderNav() {
  $('#side').innerHTML = `
    ${brandHtml()}
    <nav aria-label="Sections">
    ${[...new Set(RBAC.TABS.filter(t => RBAC.tabAllowed(S.role, t.id)).map(t => t.group))].map(grp => `<div class="nav-group" role="group" aria-label="${esc(grp)}"><div class="nav-label">${esc(tr(grp))}</div>${RBAC.TABS.filter(t => t.group === grp && RBAC.tabAllowed(S.role, t.id)).map(t => {
      const ok = RBAC.tabAllowed(S.role, t.id);
      const btn = `<button class="nav-item ${ui.tab === t.id ? 'on' : ''}" title="${esc(tr(t.label))}" data-act="${ok ? 'tab' : 'locked'}" data-id="${t.id}" ${ui.tab === t.id ? 'aria-current="page"' : ''} ${ok ? '' : 'aria-disabled="true"'}>${ico(t.icon)}<span>${esc(tr(t.label))}</span>${ok ? '' : `<span class="lock">${ico('lock')}</span>`}</button>`;
      return ok ? btn : `<span class="tip" data-tip="${esc(RBAC.needTab(t.id))}">${btn}</span>`;
    }).join('')}</div>`).join('')}</nav>
`;
}
/* Sidebar header: club name + the branch in view. Admin gets a menu to switch; other roles see their own branch. */
function brandHtml() {
  const cn = (S.club && S.club.name) || 'Riverside Sports Club', b = myBranch(), name = b ? branchName(b) : 'All branches', can_ = S.role === 'admin';
  const lgSrc = (S.branches.find(x => x.id === b) || {}).logo || (S.club && S.club.logo) || '';
  const inner = `<div class="logo br-av" aria-hidden="true">${lgSrc ? `<img src="${esc(lgSrc)}" alt="">` : esc(cn.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase())}</div><div class="br-t"><b>${esc(cn)}</b><span>${esc(name)}</span></div>`;
  if (!can_) return `<div class="brand br-card" title="${esc(name)}">${inner}</div>`;
  const row = (id, label, icon, sub) => `<button type="button" class="br-item${b === id ? ' on' : ''}" role="menuitemradio" aria-checked="${b === id}" data-act="setBranch" data-id="${id}"><em class="br-ic">${ico(icon)}</em><span><b>${esc(label)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span>${b === id ? `<i aria-hidden="true">${ico('check')}</i>` : ''}</button>`;
  return `<div class="br-wrap"><button type="button" class="brand br-card br-btn" data-act="toggleBranch" aria-haspopup="menu" aria-expanded="${!!ui.brOpen}" aria-label="Switch branch, current: ${esc(name)}">${inner}<svg class="br-caret" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15 5 5 5-5M7 9l5-5 5 5"/></svg></button>
    ${ui.brOpen ? `<div class="br-menu" role="menu"><div class="br-h">Switch branch</div>${row('', 'All branches', 'globe', S.branches.length + ' location' + (S.branches.length === 1 ? '' : 's'))}${S.branches.map(x => row(x.id, x.name, 'pin', x.primary ? 'Primary branch' : (x.address || ''))).join('')}</div>` : ''}</div>`;
}
const LANGS = [['en', 'English'], ['km', 'ខ្មែរ (Khmer)']];
/* menu row that opens a nested dropdown (radio-style options) */
function subItem(key, icon, label, value, items, cur, act) {
  const open = ui.sub === key;
  return `<div class="menu-sub-wrap"><button class="menu-item" role="menuitem" data-act="subToggle" data-id="${key}" aria-haspopup="menu" aria-expanded="${open}">${ico(icon)}<span>${esc(label)}</span><span class="menu-value">${esc(value)}${ico('chev')}</span></button>
    ${open ? `<div class="submenu" role="menu" aria-label="${esc(label)}">${items.map(([v, l, ic]) => `<button class="menu-item" role="menuitemradio" aria-checked="${cur === v}" data-act="${act}" data-id="${v}">${ic ? ico(ic) : ''}<span>${esc(l)}</span><span class="tick">${cur === v ? ico('tick') : ''}</span></button>`).join('')}</div>` : ''}</div>`;
}
function profileMenu() {
  const r = RBAC.ROLES[S.role];
  const seg = (items, cur, act) => `<div class="menu-seg" role="group">${items.map(([v, l, ic]) => `<button type="button" data-act="${act}" data-id="${v}" aria-pressed="${cur === v}" ${ic ? `aria-label="${esc(l)}" title="${esc(l)}"` : ''}>${ic ? ico(ic) : esc(l)}</button>`).join('')}</div>`;
  return `<div class="menu" role="menu" aria-label="Account menu">
    <div class="menu-head"><span class="av lg">${userAvatar(S.role)}</span><div style="min-width:0"><div class="b" style="font-size:15px">${esc(r.user)}</div><div class="muted sm">${esc(tr(r.label))}</div></div></div>
    <div class="menu-sep"></div>
    <button class="menu-item" role="menuitem" data-act="settings">${ico('settings')}${esc(tr('Settings'))}</button>
    ${subItem('lang', 'globe', tr('Language'), LANGS.find(l => l[0] === prefs.lang)[1], LANGS.map(([v, l]) => [v, l, null]), prefs.lang, 'setLang')}
    ${subItem('theme', document.documentElement.dataset.theme === 'dark' ? 'moon' : 'sun', tr('Theme'), tr({ light: 'Light', dark: 'Dark', system: 'System' }[prefs.theme]), [['light', tr('Light'), 'sun'], ['dark', tr('Dark'), 'moon'], ['system', tr('System'), 'monitor']], prefs.theme, 'setTheme')}
    <div class="menu-sep"></div>
    <button class="menu-item danger" role="menuitem" data-act="logoutAsk">${ico('logout')}${esc(tr('Log out'))}</button></div>`;
}
/* Header: which branch the signed-in user is working in (Admin works across all) */
function topBranch() {
  const b = myBranch(), name = b ? branchName(b) : 'All branches';
  return `<span class="top-branch" title="${b ? 'You are working in this branch' : 'Admin: every branch'}">${ico(b ? 'pin' : 'globe')}<span>${esc(name)}</span></span>`;
}
/* ---------- AI Member Assistant (prototype) ----------
   A side panel for Admin and Front Desk, opened next to the bell. There is no AI model or server yet: aiAnswer() matches a
   few question types against the club data in the viewed branch. It only reads; it never changes a record. */
const aiOn = () => S.role === 'admin' || S.role === 'desk';
const AI_ASK = ['Who expires this week?', 'Which classes have space today?', 'Can Dara use the pool?', 'Draft a renewal message for Dara'];
const AI_FAC = [[/pool|swim/, 'Swimming Pool'], [/court|tennis/, 'Tennis Courts'], [/sauna|steam/, 'Steam / Sauna'], [/machine/, 'Powered Machines'], [/weight|gym/, 'Free Weights'], [/recovery|ice bath|locker/, 'Locker']];
const aiList = items => '<ul>' + items.slice(0, 8).map(x => '<li>' + x + '</li>').join('') + '</ul>' + (items.length > 8 ? '<p class="muted sm">and ' + (items.length - 8) + ' more</p>' : '');
/* members named in the question: by ID or full name first, else by any one part of the name */
function aiWho(q) {
  const all = MEMS(), words = q.split(/[^a-z0-9-]+/);
  const exact = all.filter(m => q.includes(m.name.toLowerCase()) || words.includes(m.id.toLowerCase()));
  return exact.length ? exact : all.filter(m => m.name.toLowerCase().split(/\s+/).some(p => p.length > 2 && words.includes(p)));
}
function aiAnswer(text) {
  const q = text.toLowerCase(), who = aiWho(q), fac = AI_FAC.find(f => f[0].test(q));
  if (who.length > 1) return 'I found ' + who.length + ' members. Ask again with the full name or ID:' + aiList(who.map(m => '<b>' + esc(m.name) + '</b> \u00b7 ' + m.id));
  if (who.length === 1) {
    const m = who[0], e = main(m), st = status(m), name = '<b>' + esc(m.name) + '</b>';
    if (fac) {
      const inPlan = hasAccess(m, fac[1]);
      if (st !== 'ACTIVE') return '<b>No.</b> ' + name + ' can\u2019t use it now: the membership is ' + st.toLowerCase() + '.';
      return inPlan ? '<b>Yes.</b> ' + name + '\u2019s ' + esc(e.tier) + ' membership includes ' + fac[1] + '. Visit limits are still checked at the gate.'
        : '<b>No.</b> ' + fac[1] + ' is not in ' + name + '\u2019s ' + esc(e.tier) + ' plan.';
    }
    if (/draft|message|remind|renew/.test(q)) return 'Draft for ' + name + '. Check it before sending:<blockquote>Hello ' + esc(m.name.split(' ')[0]) + ', your ' + esc(e.tier) + ' membership at ' + esc(S.club.name || 'Riverside Sports Club') + (e.expiry < TODAY ? ' expired on ' : ' ends on ') + show(e.expiry) + '. Visit the front desk to renew. See you soon!</blockquote>';
    return name + ' \u00b7 ' + m.id + aiList(['Plan: ' + esc(e.tier), 'Status: ' + st, (e.expiry < TODAY ? 'Expired: ' : 'Expires: ') + show(e.expiry), 'Phone: ' + esc(m.phone || '\u2014')]);
  }
  if (/expir|renew|due|laps/.test(q)) {
    const n = (q.match(/(\d+)\s*day/) || [])[1], days = n ? +n : /today/.test(q) ? 0 : /month/.test(q) ? 30 : 7, to = addDays(TODAY, days);
    const list = MEMS().filter(m => !m.parentId && m.expiry >= TODAY && m.expiry <= to).sort((a, b) => a.expiry.localeCompare(b.expiry));
    const when = days === 0 ? 'today' : 'in the next ' + days + ' days';
    return list.length ? '<b>' + list.length + '</b> membership' + (list.length === 1 ? '' : 's') + ' end' + (list.length === 1 ? 's' : '') + ' ' + when + ':' + aiList(list.map(m => '<b>' + esc(m.name) + '</b> \u00b7 ' + esc(m.tier) + ' \u00b7 ' + show(m.expiry))) : 'No memberships end ' + when + '.';
  }
  if (/class|session|space|spot|court/.test(q)) {
    const day = /tomorrow/.test(q) ? addDays(TODAY, 1) : TODAY, tonight = /tonight|evening/.test(q), label = day === TODAY ? (tonight ? 'tonight' : 'today') : 'tomorrow';
    const list = classScope().filter(x => x.date === day && sStatus(x)[0] === 'SCHEDULED' && x.booked.length < x.cap && (!tonight || x.time >= '17:00')).sort((a, b) => a.time.localeCompare(b.time));
    return list.length ? 'Sessions with space ' + label + ':' + aiList(list.map(x => '<b>' + x.time + ' ' + esc(x.title) + '</b> \u00b7 ' + (x.cap - x.booked.length) + ' left \u00b7 ' + esc(x.loc))) : 'No sessions with space ' + label + '.';
  }
  return 'I can\u2019t answer that yet. Try asking who expires soon, which classes have space, or about a member by name (plan, access or a renewal message).';
}
const aiLog = () => (ui.ai || []).map(x => x.me ? '<div class="ai-msg me">' + esc(x.t) + '</div>' : '<div class="ai-msg">' + x.t + '</div>').join('')
  || '<div class="ai-empty">' + ico('spark') + '<b>Ask about members and classes</b><span>Answers come from the club records. Nothing is changed.</span></div>';
function aiSend(text) {
  const t = text.trim(); if (!t || !aiOn()) return;
  (ui.ai || (ui.ai = [])).push({ me: true, t }, { t: aiAnswer(t) });
  const L = $('#aiLog'); if (L) { L.innerHTML = aiLog(); const mine = L.querySelectorAll('.ai-msg.me'); L.scrollTop = mine[mine.length - 1].offsetTop - L.offsetTop - 12; }
  const i = $('#aiq'); if (i) { i.value = ''; i.focus(); }
}
function dAssist() {
  return `<div class="scrim dscrim" data-act="closeDrawer"></div><aside class="drawer-right ai-drawer" role="dialog" aria-modal="true" aria-label="AI Member Assistant">
    <header class="dl-head"><div class="dl-ti"><span class="dl-ic">${ico('spark')}</span><div><h2>AI Member Assistant</h2><p class="muted sm">Prototype \u00b7 read-only</p></div></div><button class="icon-btn" data-act="closeDrawer" aria-label="Close">${ico('x')}</button></header>
    <div class="ai-log" id="aiLog" role="log" aria-live="polite" translate="no">${aiLog()}</div>
    <div class="ai-foot"><div class="ai-chips">${AI_ASK.map(a => `<button type="button" class="chip-btn" data-act="aiAsk" data-id="${esc(a)}">${esc(a)}</button>`).join('')}</div>
      <form class="ai-form" data-form="assist" autocomplete="off"><input type="text" id="aiq" placeholder="Ask about a member or class" aria-label="Your question" maxlength="200"><button type="submit" class="btn primary">Send</button></form></div></aside>`;
}

function renderTop() {
  const t = RBAC.TABS.find(x => x.id === ui.tab), r = RBAC.ROLES[S.role];
  $('#top').innerHTML = `<button class="icon-btn burger" data-act="toggleSide" aria-label="Toggle sidebar" aria-expanded="${!prefs.collapsed}" title="Toggle sidebar">${ico('menu')}</button><h1 class="sr-only">${esc(tr(t.label))}</h1><div class="grow"></div>
    <div class="top-right">${topBranch()}<span class="top-sep" aria-hidden="true"></span>${aiOn() ? `<button type="button" class="icon-btn ai-btn" data-act="aiOpen" aria-label="AI Member Assistant" title="AI Member Assistant">${ico('spark')}</button>` : ''}<div class="notif" id="notif"></div><span class="top-sep" aria-hidden="true"></span>
      <div class="profile-wrap"><button class="avatar-btn" data-act="toggleProfile" aria-haspopup="menu" aria-expanded="${ui.profileOpen}" aria-label="Account menu — ${esc(r.user)}, ${esc(r.label)}"><span class="av">${userAvatar(S.role)}</span></button>${ui.profileOpen ? profileMenu() : ''}</div>
    </div>`;
  renderBell();
  $('#roleBar').innerHTML = '';
}

/* ---------- onboarding & checkout ---------- */
function quote(ob) {
  const errors = [], t = tier(ob.plan), base = price(ob.plan, ob.term);
  const pr = S.promos.find(p => p.id === ob.promo);
  const promo = pr ? (pr.type === 'percent' ? round2(base * pr.value / 100) : Math.min(pr.value, base)) : 0;
  const after = round2(base - promo);
  const d = S.settings.extDiscounts.find(x => x.id === ob.disc) || S.settings.extDiscounts[0];
  let ext = 0, extLabel = null; const extId = d.id;
  if (!discOk(d, ob.plan, ob.method, ob.term)) errors.push(`${d.name} is not valid for ${ob.plan} (${ob.term}) paid by ${ob.method}.`);
  if (d.type === 'percent') { ext = round2(after * d.value / 100); extLabel = d.label; }
  else if (d.type === 'amount') { ext = Math.min(d.value, after); extLabel = d.label; }
  else if (d.type === 'custom') { ext = Math.min(Math.max(+ob.custom || 0, 0), after); extLabel = 'Custom discount'; if (ext > 0 && !ob.reason.trim()) errors.push('Enter a reason for the custom discount.'); }
  if (ext > 0) {
    if (!can('discount.apply')) errors.push('Your role cannot apply discounts.');
    const cap = round2(after * S.settings.deskDiscountCapPct / 100);
    if (ext > cap + 0.001 && !can('discount.override')) errors.push(`Front Desk discounts are capped at ${S.settings.deskDiscountCapPct}% (${money(cap)}). Ask an Admin to override.`);
  }
  const vd = ob.mode === 'new' ? ob.deps.filter(x => x.nm.trim()) : [];
  const cards = ob.mode === 'new' ? 1 + vd.filter(depEntry).length : 0, cardFee = cards * S.settings.cardFee;
  const joinF = ob.mode === 'new' ? joinFee(t) : 0;
  const total = round2(Math.max(0, after - ext) + cardFee + joinF);
  const change = ob.method === 'Cash' && ob.tendered !== '' ? round2(+ob.tendered - total) : null;
  return { base, promo, pr, ext, extLabel, extId, cards, cardFee, joinF, total, change, errors, t };
}
function summaryHtml() {
  const ob = ui.ob, q = quote(ob), errs = [...q.errors, ...ui.obErr.filter(e => !q.errors.includes(e))];
  return `<h3>Price breakdown</h3><p class="muted sm" style="margin-bottom:8px">${esc(ob.plan)} · ${ob.term}${ob.mode === 'renew' ? ' · renewal' : ''}</p>
    <div class="line"><span>${esc(ob.plan)} ${ob.term.toLowerCase()} plan</span><span>${money(q.base)}</span></div>
    ${q.promo ? `<div class="line neg"><span>Promo <span class="promo-chip">${esc(q.pr.code)}</span></span><span>−${money(q.promo)}</span></div>` : ''}
    ${q.ext ? `<div class="line neg"><span>${esc(q.extLabel)}</span><span>−${money(q.ext)}</span></div>` : ''}
    ${q.joinF ? `<div class="line sub"><span>Joining fee</span><span>${money(q.joinF)}</span></div>` : ''}
    ${q.cards ? `<div class="line sub"><span>Club Access Card × ${q.cards} (${money(S.settings.cardFee)} each)</span><span>${money(q.cardFee)}</span></div>` : ''}
    <div class="line total"><span>Total due</span><span>${money(q.total)}</span></div>
    ${q.change !== null ? `<div class="line ${q.change < 0 ? '' : 'sub'}"><span>${q.change < 0 ? 'Short by' : 'Change due'}</span><span>${money(Math.abs(q.change))}</span></div>` : ''}
    ${errs.length ? `<div class="banner bad" style="margin:12px 0" role="alert">${ico('alert')}<span>${errs.map(esc).join('<br>')}</span></div>` : ''}
    <div style="margin-top:14px">${gate('onboard.create', `<button class="btn primary" style="width:100%" data-act="checkout">${ico('check')}Complete payment & issue card</button>`)}</div>`;
}
/* searchable "Member to renew" dropdown */
const renewMatches = () => { const q = (ui.renewQ || '').trim().toLowerCase(); return MEMS().filter(m => !m.parentId && (!q || [m.name, m.id, m.phone, m.card].join(' ').toLowerCase().includes(q))); };
function renewOptions() {
  const list = renewMatches(), cur = ui.ob.member, ix = Math.min(ui.renewIdx || 0, Math.max(list.length - 1, 0));
  return list.map((m, i) => `<button type="button" class="cbx-opt${i === ix ? ' act' : ''}" role="option" aria-selected="${m.id === cur}" data-act="renewPick" data-id="${m.id}">${avatar(m)}<span class="cbx-t"><b>${esc(m.name)}</b><span class="muted sm">${m.id} \u00b7 ${esc(main(m).tier)} \u00b7 ${esc(m.phone || '\u2014')}</span></span>${badge(status(m))}${m.id === cur ? ico('tick') : ''}</button>`).join('') || '<div class="cbx-empty">No members match.</div>';
}
function renewField() {
  const cur = ui.ob.member ? member(ui.ob.member) : null, open = !!ui.renewOpen;
  const val = cur ? `<span class="cbx-val">${avatar(cur)}<span class="cbx-t"><b>${esc(cur.name)}</b><span class="muted sm">${cur.id} \u00b7 ${esc(main(cur).tier)}</span></span>${badge(status(cur))}</span>` : '<span class="cbx-ph">Select a member\u2026</span>';
  return `<div class="f"><div class="cbx-field"><span class="lb" id="renewLb">Member to renew</span><div class="cbx" id="renewCbx"><button type="button" class="cbx-btn" data-act="renewToggle" aria-haspopup="listbox" aria-expanded="${open}" aria-labelledby="renewLb">${val}<span class="cbx-chev">${ico('chev')}</span></button>
    ${open ? `<div class="cbx-pop"><div class="cbx-search">${ico('search')}<input type="text" id="renewQ" value="${esc(ui.renewQ || '')}" placeholder="Search name, ID or phone\u2026" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="renewList"></div><div class="cbx-list" id="renewList" role="listbox">${renewOptions()}</div></div>` : ''}</div></div></div>`;
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, TG_RE = /^@[A-Za-z0-9_]{5,32}$/, ID_RE = /^[A-Za-z0-9][A-Za-z0-9 \-]{3,19}$/;
/* "Email or Telegram" field -> { email, telegram } (both '' when empty); null when invalid */
function parseContact(v) { v = (v || '').trim(); if (!v) return { email: '', telegram: '' }; if (EMAIL_RE.test(v)) return { email: v, telegram: '' }; const t = v.startsWith('@') ? v : '@' + v; return TG_RE.test(t) && !v.includes('.') ? { email: '', telegram: t } : null; }
/* dependents: age / Junior-Minor policy / independent entry */
const ageOf = dob => { if (!dob) return null; const b = new Date(dob), n = new Date(TODAY); let a = n.getFullYear() - b.getFullYear(); const md = n.getMonth() - b.getMonth(); if (md < 0 || (md === 0 && n.getDate() < b.getDate())) a--; return a; };
const depAdult = d => { const a = ageOf(d.dob); return a !== null ? a >= 18 : d.rel !== 'Child'; };
const depEntry = d => (d.entry == null ? depAdult(d) : !!d.entry);
function depCard(d, i) {
  const age = ageOf(d.dob), adult = depAdult(d), entry = depEntry(d);
  const ph = d.photo ? `<img src="${d.photo}" alt="">` : esc(initials(d.nm || '+'));
  const chip = age === null ? '' : age < 18 ? `<span class="chip junior">Age ${age} \u00b7 Junior / Minor policy</span>` : `<span class="chip">Age ${age} \u00b7 Adult</span>`;
  return `<div class="dep-card"><div class="dep-ph"><label class="dep-av av" for="dph${i}" title="${d.photo ? 'Change photo' : 'Add photo'}">${ph}<span class="dep-cam">${ico('upload')}</span></label><input type="file" id="dph${i}" data-dph="${i}" class="sr-only" accept="image/png,image/jpeg,image/webp" aria-label="Dependent ${i + 1} photo">${d.photo ? `<button type="button" class="dep-lk" data-act="depPhotoDel" data-id="${i}">Remove</button>` : '<span class="muted sm">Photo</span>'}</div>
    <div class="dep-body"><div class="dep-grid">
      <label><span class="lb">Full name *</span><input type="text" data-dep="${i}:nm" value="${esc(d.nm)}" placeholder="Dependent full name" autocomplete="off"></label>
      <label><span class="lb">Relationship</span><select data-dep="${i}:rel">${opts(['Spouse', 'Child', 'Parent', 'Sibling'].map(x => [x, x]), d.rel)}</select></label>
      <label><span class="lb">Date of birth${d.rel === 'Child' ? ' *' : ''}</span><input type="date" data-dep="${i}:dob" value="${esc(d.dob || '')}" max="${TODAY}"></label>
      ${adult ? `<label><span class="lb">Phone <span class="hint">Adult</span></span><input type="tel" data-dep="${i}:phone" value="${esc(d.phone || '')}" placeholder="012 345 678" autocomplete="off"></label>` : '<div></div>'}
    </div>
    <div class="dep-meta">${chip}<label class="dep-entry"><input type="checkbox" data-dep="${i}:entry" ${entry ? 'checked' : ''}><span>Allow independent entry <span class="muted">\u2014 issues a personal card number &amp; QR</span></span></label></div></div>
    <button type="button" class="icon-btn" data-act="depDel" data-id="${i}" aria-label="Remove dependent ${i + 1}">${ico('trash')}</button></div>`;
}
function depSection(ob, t) {
  const full = ob.deps.length >= t.maxDeps;
  return `<section class="ob-sec ob-deps"><div class="ob-sec-h"><h4 class="ob-h">Family dependents <span class="chip">${ob.deps.length} / ${t.maxDeps}</span></h4>${t.maxDeps ? `<button type="button" class="btn small" data-act="depAdd" ${full ? 'disabled' : ''}>${ico('plus')}Add dependent</button>` : ''}</div>
    ${t.maxDeps === 0 ? `<p class="muted sm">${esc(t.name)} is an individual plan. Choose Gold Family or Platinum to add dependents.</p>`
    : ob.deps.length ? `${ob.deps.map(depCard).join('')}${full ? `<p class="hint">Quota reached for ${esc(t.name)}.</p>` : ''}`
    : `<p class="muted sm">No dependents added. ${esc(t.name)} allows up to ${t.maxDeps}. Date of birth decides Junior / Minor eligibility.</p>`}</section>`;
}
function tabOnboarding() {
  if (ui.done) return successView();
  { const o2 = ui.ob, t2 = tier(o2.plan); if (t2 && !planCycles(t2).includes(o2.term)) o2.term = planCycles(t2)[0]; }
  { const o = ui.ob; if (!o.branch || !S.branches.some(b => b.id === o.branch) || (homeBranch() && o.branch !== homeBranch())) o.branch = myBranch() || primaryBranch().id; if (o.mode === 'new') { const av = S.tiers.filter(x => tierAt(x, o.branch) && planOn(x)); if (av.length && !av.some(x => x.name === o.plan)) { o.plan = av[0].name; o.deps = o.deps.slice(0, av[0].maxDeps); } } }
  const ob = ui.ob, t = tier(ob.plan), renew = ob.mode === 'renew', promos = applicablePromos(ob.plan, ob.term); if (!discOk(S.settings.extDiscounts.find(x => x.id === ob.disc) || { type: 'none' }, ob.plan, ob.method, ob.term)) ob.disc = 'none';
  const heads = MEMS().filter(m => !m.parentId);
  const photo = ob.photo ? `<img src="${ob.photo}" alt="Photo preview">` : initials(ob.name || 'New');
  return `<div class="page-head"><div><h2>Member onboarding & checkout</h2><p class="muted">One screen: member details, family, plan, promo, discount and payment — then a Club Access Card is issued.</p></div>
    <div class="row-actions">${gate('booking.create', `<button type="button" class="btn" data-act="quickBook">${ico('cal')}Quick book</button>`)}<div class="seg" role="radiogroup" aria-label="Mode" style="min-width:300px">${[['new', 'New member'], ['renew', 'Renew existing']].map(([v, l]) => `<label><input type="radio" name="mode" data-ob="mode" value="${v}" ${ob.mode === v ? 'checked' : ''}>${l}</label>`).join('')}</div></div></div>
  <div class="ob-grid"><div>
    <div class="card pad ob-card"><div class="step"><b>1</b>Member</div>
    ${renew ? renewField()
    : `<div class="f">${uploader('photoIn', !!ob.photo, photo, 'obPhotoDel')}
      <div class="two"><label><span class="lb">Full name *</span><input type="text" data-ob="name" value="${esc(ob.name)}" autocomplete="off"></label><label><span class="lb">Phone *</span><input type="tel" data-ob="phone" value="${esc(ob.phone)}" placeholder="012 345 678"></label></div>
      <div class="two"><label><span class="lb">Email or Telegram<span class="hint">Optional</span></span><input type="text" data-ob="contact" value="${esc(ob.contact)}" placeholder="name@email.com or @username" autocomplete="off" inputmode="email"></label><label><span class="lb">ID number<span class="hint">Optional</span></span><input type="text" data-ob="idNo" value="${esc(ob.idNo)}" placeholder="National ID or passport no." autocomplete="off"></label></div><div class="two"><label><span class="lb">Branch *</span><select data-ob="branch">${branchOpts(ob.branch)}</select></label></div></div>${depSection(ob, t)}`}</div>
    <div class="card pad ob-card"><div class="step"><b>2</b>Plan, promo &amp; payment</div>
    <section class="ob-sec"><div class="ob-sec-h"><h4 class="ob-h">Membership plan</h4>
      <div class="seg ob-term" role="radiogroup" aria-label="Billing">${planCycles(t).map(v => `<label><input type="radio" name="term" data-ob="term" value="${v}" ${ob.term === v ? 'checked' : ''}>${v}</label>`).join('')}</div></div>
      <div class="plan-pick" role="radiogroup" aria-label="Plan">${(renew ? S.tiers.filter(x => planOn(x) || x.name === ob.plan) : S.tiers.filter(x => tierAt(x, ob.branch) && planOn(x))).map(x => { const cy = planCycles(x), tm = cy.includes(ob.term) ? ob.term : cy[0], yr = tm === 'Yearly'; return `<label><input type="radio" name="plan" data-ob="plan" value="${esc(x.name)}" ${ob.plan === x.name ? 'checked' : ''}><b>${esc(x.name)}</b><span class="muted sm">${money(yr ? x.yearly : x.monthly)} / ${yr ? 'year' : 'month'}${cy.length === 1 ? ` \u00b7 ${cy[0]} only` : ''}</span>${x.description ? `<span class="muted sm">${esc(x.description)}</span>` : ''}<span class="sm">${isFamilyPlan(x) ? `Family plan \u00b7 up to ${x.maxDeps || 0} family seats` : 'Individual'}</span><span class="muted sm">${yr ? '365 days' : termDays(x, 'Monthly') + ' days'} per term${!renew && joinFee(x) ? ` \u00b7 ${money(joinFee(x))} joining fee` : ''}</span><span class="muted sm">${planBooks(x) ? 'Classes included' : 'No class booking'} \u00b7 Freeze up to ${x.freezeMax} days</span>${entList(x, true)}</label>`; }).join('') || '<p class="muted sm">No plan is available at this branch yet. Add one in Plans &amp; promos.</p>'}</div></section>
    <section class="ob-sec"><div class="ob-sec-h"><h4 class="ob-h">Promo &amp; discount</h4></div>
      <div class="ob-fields two"><label><span class="lb">Plan promo</span><select data-ob="promo"><option value="">No promo</option>${opts(promos.map(p => [p.id, `${p.code} · ${p.name} (${promoText(p)})`]), ob.promo)}</select>${promos.length ? '' : '<span class="hint">No active promo for this plan and billing period.</span>'}</label>
      <label><span class="lb">External / checkout discount</span><select data-ob="disc">${opts(applicableDiscs(ob.plan, ob.method, ob.term).map(d => [d.id, d.label]), ob.disc)}</select><span class="hint">Presets are managed by Admin in Plans &amp; promos. Capped at ${S.settings.deskDiscountCapPct}% of the plan price for Front Desk; Admin can override.</span></label></div>
      ${ob.disc === 'custom' ? `<div class="ob-fields two" style="margin-top:12px"><label><span class="lb">Amount ($)</span><input type="number" min="0" step="0.5" data-ob="custom" value="${esc(ob.custom)}"></label><label><span class="lb">Reason</span><input type="text" data-ob="reason" value="${esc(ob.reason)}" placeholder="e.g. Partner gym voucher"></label></div>` : ''}</section>
    <section class="ob-sec"><div class="ob-sec-h"><h4 class="ob-h">Payment</h4>
      </div>
      <div class="pay-types" role="radiogroup" aria-label="Payment method">${[['KHQR', 'qrcode', 'KHQR', 'Scan with any bank app'], ['Cash', 'cash', 'Cash', 'Collect at the desk'], ['Card', 'card', 'Card', 'Tap or insert on terminal'], ['Bank Transfer', 'bank', 'Bank Transfer', 'Transfer to the club account']].map(([v, ic, l, d]) => `<label class="pay-type${ob.method === v ? ' on' : ''}"><input type="radio" name="method" data-ob="method" value="${v}" ${ob.method === v ? 'checked' : ''}><span class="pt-ic">${ico(ic)}</span><span class="pt-tx"><b>${l}</b><small>${d}</small></span><span class="pt-ck">${ico('check')}</span></label>`).join('')}</div>
    </section></div>
  </div><aside class="card pad summary" id="obSummary" aria-live="polite">${summaryHtml()}</aside></div>`;
}
function accessCard(m) {
  const e = main(m), c = S.club || {}, key = String(e.tier).split(' ')[0].toLowerCase(), tierTxt = String(e.tier).toUpperCase().split(' ').join(' \u2022 ');
  const role = m.parentId ? 'DEPENDENT' + (m.rel ? ' \u00b7 ' + String(m.rel).toUpperCase() : '') : 'MAIN MEMBER';
  const card = m.card || '\u2014';
  return `<div class="mc-set" data-tier="${esc(key)}">
    <div class="mc mc-front" data-tier="${esc(key)}" aria-label="Membership card front \u2014 ${esc(m.name)}">
      <div class="mc-top"><span class="mc-logo" aria-hidden="true">${esc((c.name || 'R')[0])}</span><div class="mc-club"><b>${esc(c.name || 'Riverside Sports Club')}</b><small>MEMBERSHIP CARD</small></div><span class="mc-nfc" title="Contactless">${ico('nfc')}</span></div>
      <div class="mc-mid"><span class="mc-ph">${m.photo ? `<img src="${m.photo}" alt="Photo of ${esc(m.name)}">` : esc(initials(m.name))}</span><div class="mc-who"><div class="mc-name">${esc(m.name)}</div><div class="mc-badges"><span class="mc-tier">${esc(tierTxt)}</span><span class="mc-role">${esc(role)}</span></div></div></div>
      <div class="mc-bot"><div class="mc-ids"><small>CARD ID</small><div class="mc-no">${esc(card)}</div></div><div class="mc-qr">${m.card ? qrSvg(m.card, 'qr" style="width:100%;height:100%;border:0;padding:0') : ''}</div></div>
    </div>
    <div class="mc mc-back" data-tier="${esc(key)}" aria-label="Membership card back \u2014 ${esc(m.name)}">
      <div class="mc-strip"><span>${ico('nfc')}Tap or scan to check in &amp; out</span><b>${esc(tierTxt)}</b></div>
      <div class="mc-bk"><div class="mc-manual"><small>CARD ID \u00b7 MANUAL ENTRY</small><div class="mc-no">${esc(card)}</div><small>Type this number at the kiosk if the QR code can\u2019t be read or the network is down.</small></div>
        <p class="mc-terms">Personal &amp; non-transferable. Present photo ID if asked. Report a lost card immediately so it can be blocked.</p>
        <div class="mc-help"><span class="mc-hi">${ico('phone')}</span><div><small>LOST CARD OR NEED HELP?</small><b>${esc(c.phone || '')}</b><small>${esc(c.email || '')}</small></div></div></div>
    </div></div>`;
}
function receiptHtml(r) {
  const m = member(r.memberId), n = Math.round(r.cardFee / S.settings.cardFee);
  return `<div class="line"><span>${esc(r.tier)} ${r.term.toLowerCase()} plan</span><span>${money(r.base)}</span></div>
    ${r.promo ? `<div class="line neg"><span>Promo <span class="promo-chip">${esc(r.promoCode)}</span></span><span>−${money(r.promo)}</span></div>` : ''}
    ${r.ext ? `<div class="line neg"><span>${esc(r.extLabel)}</span><span>−${money(r.ext)}</span></div>` : ''}
    ${r.joinFee ? `<div class="line sub"><span>Joining fee</span><span>${money(r.joinFee)}</span></div>` : ''}
    ${r.cardFee ? `<div class="line sub"><span>Club Access Card × ${n}</span><span>${money(r.cardFee)}</span></div>` : ''}
    <div class="line total"><span>Total paid · ${r.method}</span><span>${money(r.total)}</span></div>
    <p class="muted sm">${r.id} · ${esc(m ? m.name : r.memberId)} · ${r.kind} · ${show(r.date)} ${showT(r.at)} · ${esc(r.by)}</p>`;
}
const invNo = r => 'INV-' + String(r.id).replace(/^R-/, '');
function invoiceHtml(r) {
  const L = (en, km) => (prefs.lang === 'km' ? km : en);
  const m = member(r.memberId), c = S.club || {}, n = r.cardFee ? Math.round(r.cardFee / S.settings.cardFee) : 0;
  const inBr = S.branches.find(b => b.id === r.branch), fx = (S.settings && S.settings.fx) || 4100;
  const phone = m && m.phone && m.phone !== '\u2014' ? m.phone : '';
  const riel = usd => Math.round(usd * fx / 100) * 100;
  const khr = v => Number(v).toLocaleString('en-US') + ' \u17db';
  const row = (d, q, p, dc, amt) => `<tr><td>${d}</td><td class="r">${q}</td><td class="r">${p}</td><td class="r">${dc}</td><td class="r">${amt}</td></tr>`;
  const sub = r.base + (r.cardFee || 0) + (r.joinFee || 0), disc = (r.promo || 0) + (r.ext || 0);
  /* Discount cell: the amount taken off plus the figure the front desk picked (percent or fixed) */
  const pr = r.promoCode ? (S.promos || []).find(p => p.code === r.promoCode) : null, ex = r.extId ? ((S.settings.extDiscounts || []).find(d => d.id === r.extId)) : null;
  const pick = (amt, def, label) => {
    let t = def && def.value != null && def.type !== 'none' ? (def.type === 'percent' ? def.value + '%' : money(def.value)) : '';
    if (!t && label) { const mm = /\((\d+(?:\.\d+)?%)\)/.exec(label); if (mm) t = mm[1]; }
    if (!t && r.base) t = Math.round(amt / r.base * 100) + '%';
    return `<span class="dc"><b>\u2212${money(amt)}</b><small>${t}</small></span>`;
  };
  const dcell = disc ? (r.promo ? pick(r.promo, pr) : '') + (r.ext ? pick(r.ext, ex, r.extLabel) : '') : '\u2014';
  const tot = (l, v, cls = '') => `<div class="inv-tr ${cls}"><span>${l}</span><b>${v}</b></div>`;
  return `<article class="inv inv-mart" id="invoice" aria-label="Invoice ${invNo(r)}">
    <header class="im-h"><b class="im-name">${esc(c.name || 'Riverside Sports Club')}</b>
      <span>${esc((inBr && inBr.address) || (inBr && inBr.name) || c.city || '')}</span><span>${L('Tel', '\u1791\u17bc\u179a\u179f\u17d0\u1796\u17d2\u1791')}: ${esc((inBr && inBr.phone) || c.phone || '')}</span></header>
    <div class="im-title"><b>${L('INVOICE', '\u179c\u17b7\u1780\u17d2\u1780\u1799\u1794\u178f\u17d2\u179a')}</b></div>
    <dl class="im-meta">
      <div class="im-col">
        <div><dt>${L('Invoice No.', '\u179b\u17c1\u1781\u179c\u17b7\u1780\u17d2\u1780\u1799\u1794\u178f\u17d2\u179a')}</dt><dd>${invNo(r)}</dd></div>
        <div><dt>${L('Cashier', '\u17a2\u17d2\u1793\u1780\u1782\u17b7\u178f\u179b\u17bb\u1799')}</dt><dd>${esc(r.by)}</dd></div>
        <div><dt>${L('Date', '\u1780\u17b6\u179b\u1794\u179a\u17b7\u1785\u17d2\u1786\u17c1\u1791')}</dt><dd>${show(r.date)} \u00b7 ${showT(r.at)}</dd></div>
      </div>
      <div class="im-col">
        <div><dt>${L('Customer', '\u17a2\u178f\u17b7\u1790\u17b7\u1787\u1793')}</dt><dd>${esc(m ? m.name : r.memberId)}</dd></div>
        <div><dt>${L('Phone', '\u1791\u17bc\u179a\u179f\u17d0\u1796\u17d2\u1791')}</dt><dd>${phone ? esc(phone) : '\u2014'}</dd></div>
        <div><dt>${L('Payment', '\u1780\u17b6\u179a\u1791\u17bc\u1791\u17b6\u178f\u17cb')}</dt><dd>${esc(r.method)}</dd></div>
      </div>
    </dl>
    <table class="inv-t"><thead><tr><th>${L('Description', '\u1794\u179a\u17b7\u1799\u17b6\u1799')}</th><th class="r">${L('Qty', '\u1785\u17c6\u1793\u17bd\u1793')}</th><th class="r">${L('Price', '\u178f\u1798\u17d2\u179b\u17c3')}</th><th class="r">${L('Discount', '\u1794\u1789\u17d2\u1785\u17bb\u17c7\u178f\u1798\u17d2\u179b\u17c3')}</th><th class="r">${L('Amount', '\u1791\u17b9\u1780\u1794\u17d2\u179a\u17b6\u1780\u17cb')}</th></tr></thead><tbody>
      ${row(esc(r.tier) + ' membership \u00b7 ' + esc(r.term), 1, money(r.base), dcell, money(r.base - disc))}
      ${r.joinFee ? row('Joining fee', 1, money(r.joinFee), '\u2014', money(r.joinFee)) : ''}
      ${n ? row('Club Access Card', n, money(S.settings.cardFee), '\u2014', money(r.cardFee)) : ''}
    </tbody></table>
    <div class="im-tot">
      ${disc ? tot(L('Subtotal', '\u179f\u179a\u17bb\u1794\u179a\u1784'), money(sub)) + tot(L('Discount', '\u1794\u1789\u17d2\u1785\u17bb\u17c7\u178f\u1798\u17d2\u179b\u17c3'), '\u2212' + money(disc), 'neg') : ''}
      ${tot(L('Total (USD)', '\u179f\u179a\u17bb\u1794\u178a\u17bb\u179b\u17d2\u179b\u17b6\u179a'), money(r.total), 'big')}
      ${tot(L('Total (KHR)', '\u179f\u179a\u17bb\u1794\u1787\u17b6\u179a\u17c0\u179b'), khr(riel(r.total)), 'khr')}
    </div>
    <p class="im-fx">${L('Exchange rate', '\u17a2\u178f\u17d2\u179a\u17b6\u1794\u17d2\u178f\u17bc\u179a\u1794\u17d2\u179a\u17b6\u1780\u17cb')}: 1 USD = ${fx.toLocaleString('en-US')} ${L('KHR', '\u179a\u17c0\u179b')}</p>
    <footer class="im-f"><b class="im-ty">${L('Thank you!', '\u179f\u17bc\u1798\u17a2\u179a\u1782\u17bb\u178e')}</b>${barcode128(invNo(r))}<span class="im-pw">${L('Powered by', '\u178a\u17c6\u178e\u17be\u179a\u1780\u17b6\u179a\u178a\u17c4\u1799')} <b>KOSIGN</b></span></footer></article>`;
}
function printArea(id) {
  const el = document.getElementById(id); if (!el) return;
  el.classList.add('print-on'); document.body.classList.add('printing');
  const done = () => { el.classList.remove('print-on'); document.body.classList.remove('printing'); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done); window.print();
}
/* Print a copy of the invoice that lives directly under <body>, so the dialog's clipping, transform and dark theme cannot affect the paper copy */
function printInvoice() {
  const el = document.getElementById('invoice'); if (!el) return;
  const root = document.createElement('div'); root.id = 'printRoot';
  const copy = el.cloneNode(true); copy.removeAttribute('id'); root.appendChild(copy);
  document.body.appendChild(root); document.body.classList.add('printing-inv');
  const done = () => { root.remove(); document.body.classList.remove('printing-inv'); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done); window.print();
}
function successView() {
  const r = S.receipts.find(x => x.id === ui.done.receiptId), cards = ui.done.cardIds.map(member).filter(Boolean), pl = cards.length > 1 ? 's' : '', dn = ui.done, qm = member(dn.memberId || (cards[0] && cards[0].id)),
    sub = dn.renewed ? (dn.planChanged ? `${invNo(r)} saved. Plan changed from ${esc(dn.from)} to ${esc(dn.to)} \u2014 the card below shows the new plan, no reissue needed.` : `${invNo(r)} saved. Membership renewed on the same plan \u2014 the existing card stays valid, no new card needed.`) : `${invNo(r)} saved. Hand over the membership card${pl} \u2014 members check in and out on their own at the gate.`;
  return `<div class="page-head"><div class="ok-head"><span class="ok-ic">${ico('tick')}</span><div><h2>Payment complete</h2><p class="muted">${sub}</p></div></div>
    <div class="row-actions">${qm ? gate('booking.create', `<button class="btn" data-act="quickBook" data-id="${qm.id}">${ico('cal')}Quick book a class</button>`) : ''}<button class="btn primary" data-act="obNew">${ico('userplus')}Start new onboarding</button></div></div>
  <div class="ok-grid${cards.length ? '' : ' ok-one'}"><section class="card pad ok-inv"><div class="ok-bar"><h3>Invoice</h3><button type="button" class="btn small" data-act="printInv">${ico('receipt')}Print invoice</button></div>${invoiceHtml(r)}</section>
  ${cards.length ? `<section class="card pad ok-cards"><div class="ok-bar"><h3>Membership card${pl}</h3><div class="row-actions"><div class="cs-seg" role="group" aria-label="Card side">${[['both', 'Both'], ['front', 'Front'], ['back', 'Back']].map(([v, l]) => `<button type="button" class="${(ui.cardSide || 'both') === v ? 'on' : ''}" aria-pressed="${(ui.cardSide || 'both') === v}" data-act="cardSide" data-id="${v}">${l}</button>`).join('')}</div><button type="button" class="btn small" data-act="printCards">${ico('card')}Print</button></div></div><div class="cards-col" id="cardsArea" data-side="${ui.cardSide || 'both'}">${cards.map(accessCard).join('')}</div></section>` : ''}</div>`;
}
function completeCheckout() {
  if (!can('onboard.create')) return toast(RBAC.needAction('onboard.create'), 'err');
  const ob = ui.ob, q = quote(ob), errs = [...q.errors];
  if (ob.mode === 'new') {
    if (!ob.name.trim()) errs.push('Member name is required.');
    if (!ob.phone.trim()) errs.push('Phone number is required.');
    if (!parseContact(ob.contact)) errs.push('Enter a valid email (name@email.com) or Telegram username (@username).');
    if (ob.idNo.trim() && !ID_RE.test(ob.idNo.trim())) errs.push('ID number should be 4\u201320 letters, digits, spaces or dashes.');
    ob.deps.filter(d => d.nm.trim()).forEach(d => { if (d.rel === 'Child' && !d.dob) errs.push(`Date of birth is required for ${d.nm.trim()} (Junior / Minor policy).`); else if (d.dob && d.dob > TODAY) errs.push(`Date of birth for ${d.nm.trim()} cannot be in the future.`); });
    if (ob.deps.filter(d => d.nm.trim()).length > q.t.maxDeps) errs.push(`${q.t.name} allows ${q.t.maxDeps} dependents.`);
  } else if (!ob.member) errs.push('Select the member to renew.');
  if (ob.mode === 'new' && !S.branches.some(b => b.id === ob.branch)) errs.push('Choose a branch.');
  if (ob.mode === 'new' && !tierAt(tier(ob.plan), ob.branch)) errs.push('That plan is not available at the selected branch.');
  if (ob.method === 'Cash' && ob.tendered !== '' && +ob.tendered < q.total) errs.push('Cash tendered is less than the total due.');
  ui.obErr = errs; if (errs.length) { $('#obSummary').innerHTML = summaryHtml(); return; }
  let m, prevTier = null, prevState = null; const cardIds = [];
  if (ob.mode === 'new') {
    m = { id: 'M-' + (S.seq.member++), name: ob.name.trim(), phone: ob.phone.trim(), ...parseContact(ob.contact), idNo: ob.idNo.trim(), tier: ob.plan, term: ob.term, branch: ob.branch, card: 'RSC-' + (S.seq.card++), expiry: addDays(TODAY, termDays(tier(ob.plan), ob.term)), frozen: false, frozenUntil: null, joined: TODAY, parentId: null, rel: null, photo: ob.photo, inside: false, lastIn: null };
    S.members.push(m); cardIds.push(m.id);
    ob.deps.filter(d => d.nm.trim()).forEach(d => { const ent = depEntry(d), ad = depAdult(d); const dm = { id: 'M-' + (S.seq.member++), name: d.nm.trim(), phone: ad && d.phone ? d.phone.trim() : '\u2014', dob: d.dob || '', minor: !ad, entry: ent, tier: ob.plan, term: ob.term, branch: ob.branch, card: ent ? 'RSC-' + (S.seq.card++) : '', expiry: m.expiry, frozen: false, frozenUntil: null, joined: TODAY, parentId: m.id, rel: d.rel, photo: d.photo || null, inside: false, lastIn: null }; S.members.push(dm); if (ent) cardIds.push(dm.id); });
  } else {
    m = member(ob.member); const base = m.expiry > TODAY ? m.expiry : TODAY; prevTier = m.tier; prevState = { expiry: m.expiry, tier: m.tier, term: m.term };
    Object.assign(m, { tier: ob.plan, term: ob.term, expiry: addDays(base, termDays(tier(ob.plan), ob.term)), frozen: false, frozenUntil: null });
    deps(m.id).forEach(d => { d.tier = ob.plan; d.term = ob.term; d.expiry = m.expiry; }); cardIds.push(m.id);
  }
  const r = { id: 'R-' + (S.seq.receipt++), memberId: m.id, branch: memBranch(m), tier: ob.plan, term: ob.term, base: q.base, promoCode: q.pr ? q.pr.code : null, promo: q.promo, extLabel: q.extLabel, extId: q.ext > 0 ? q.extId : null, ext: q.ext, cardFee: q.cardFee, joinFee: q.joinF,
              total: q.total, method: ob.method, by: RBAC.ROLES[S.role].user, at: new Date().toISOString(), date: TODAY, kind: ob.mode === 'new' ? 'New member' : 'Renewal', prev: prevState };
  S.receipts.push(r); if (q.pr) q.pr.used = (q.pr.used || 0) + 1;
  notify('payment', 'Payment received', `${r.id} · ${m.name} · ${money(r.total)} via ${r.method}`, memBranch(m));
  const renewed = ob.mode === 'renew', planChanged = renewed && prevTier !== ob.plan;
  ui.done = { receiptId: r.id, cardIds: renewed && !planChanged ? [] : cardIds, memberId: m.id, renewed, planChanged, from: prevTier, to: ob.plan }; ui.obErr = []; ui.ob = freshOb();
  render(); window.scrollTo(0, 0);
}

/* ---------- self-service card check-in / out ---------- */
/* ---------- card gate: entitlement decision + tap ---------- */
const OPEN_OK = ['included', 'unlimited', 'priority'];
const periodStart = (per, m) => { const d = new Date(); d.setHours(0, 0, 0, 0); if (per === 'day') return d.getTime(); if (per === 'week') d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); else if (per === 'term' && m) { const e = main(m), x = new Date(e.expiry + 'T00:00:00'); x.setDate(x.getDate() - termDays(tier(e.tier), e.term)); return x.getTime(); } else d.setDate(1); return d.getTime(); };
const usedIn = (m, door, per) => { const from = periodStart(per, m); return S.visits.filter(v => v.memberId === m.id && v.type === 'IN' && !v.ovr && v.door === door && new Date(v.t).getTime() >= from).length; };
const openSession = (m, door) => { const last = [...S.visits].filter(v => v.memberId === m.id && v.door === door && v.type !== 'DENIED').sort((a, b) => b.t.localeCompare(a.t))[0]; return last && last.type === 'IN' && Date.now() - new Date(last.t).getTime() < 12 * 36e5 ? last : null; };
function decide(m, door) {
  const st = status(m); if (st !== 'ACTIVE') return { ok: false, reason: st };
  const f = facOfDoor(door);
  if (S.hours.enforce && !isOpenNow(f ? f.k : null)) return { ok: false, reason: 'OUTSIDE_HOURS', hrs: hoursText(hoursAt(f ? f.k : null, clubNow())) };
  if (!f) return { ok: true };
  const e = entOf(tier(main(m).tier), f.k), extra = (m.access || []).includes(f.n);
  if (OPEN_OK.includes(e.mode) || extra) return { ok: true };
  if (e.mode === 'limited') { const used = usedIn(m, door, e.per); if (used >= e.limit) return { ok: false, reason: 'QUOTA_EXCEEDED', used, limit: e.limit, per: e.per }; return { ok: true }; }
  return { ok: false, reason: 'TIER_RESTRICTED', mode: e.mode };
}
function tapCard(raw, door) {
  door = door || ui.door || 'Main entrance';
  const id = String(raw).trim().toUpperCase(), now = new Date().toISOString();
  const m = S.members.find(x => x.card && (x.card.toUpperCase() === id || x.card.toUpperCase() === 'RSC-' + id));
  if (!m) { ui.kiosk = { res: 'UNKNOWN', id }; return false; }
  const vid = () => 'V' + (S.seq.visit++), fac = facOfDoor(door), open = fac ? openSession(m, door) : null;
  if (open) {
    const du = dur(Date.now() - new Date(open.t)); S.visits.push({ id: vid(), memberId: m.id, type: 'OUT', t: now, note: du, door }); classOut(m, now);
    notify('checkout', 'Checked out', `${m.name} left ${door} after ${du}`, memBranch(m), m.id); ui.kiosk = { res: 'OUT', m, t: now, d: du, door }; return true;
  }
  const d = decide(m, door);
  if (!d.ok) {
    S.visits.push({ id: vid(), memberId: m.id, type: 'DENIED', t: now, door, reason: d.reason, note: d.reason });
    notify('alert', 'Entry denied', `${m.name} \u2014 ${REASON[d.reason].toLowerCase()} \u00b7 ${door}`, memBranch(m)); ui.kiosk = { res: 'DENIED', m, st: d.reason, door, d };
  } else if (fac) {
    S.visits.push({ id: vid(), memberId: m.id, type: 'IN', t: now, door }); classIn(m, now);
    notify('checkin', 'Checked in', `${m.name} \u00b7 ${door}`, memBranch(m), m.id); ui.kiosk = { res: 'IN', m, t: now, door };
  } else if (!m.inside) {
    m.inside = true; m.lastIn = now; S.visits.push({ id: vid(), memberId: m.id, type: 'IN', t: now, door }); classIn(m, now);
    notify('checkin', 'Checked in', `${m.name} tapped card \u2014 now INSIDE`, memBranch(m), m.id); ui.kiosk = { res: 'IN', m, t: now, door };
  } else {
    const du = dur(Date.now() - new Date(m.lastIn)); m.inside = false; S.visits.push({ id: vid(), memberId: m.id, type: 'OUT', t: now, note: du, door }); classOut(m, now);
    notify('checkout', 'Checked out', `${m.name} left after ${du}`, memBranch(m), m.id); ui.kiosk = { res: 'OUT', m, t: now, d: du, door };
  }
  return true;
}
function tabCard() {
  const k = ui.kiosk, pick = f => S.members.find(f);
  const samples = [['Inside', pick(x => x.inside)], ['Outside', pick(x => !x.inside && status(x) === 'ACTIVE')], ['Expired', pick(x => status(x) === 'EXPIRED')], ['Frozen', pick(x => status(x) === 'FROZEN')], ['Silver plan', pick(x => !x.parentId && x.tier === 'Silver' && status(x) === 'ACTIVE' && !x.inside)]].filter(x => x[1]);
  let scr = `<div><div style="color:var(--muted)">${ico('card')}</div><h3>Tap your club card</h3><p class="muted sm">Type the card ID below to simulate a tap</p></div>`;
  const kmeta = x => { const st = status(x); return `<p class="muted sm" style="margin-top:6px">Membership ${st === 'ACTIVE' ? 'active' : st.toLowerCase()} \u00b7 valid until ${show(main(x).expiry)}</p>`; };
  if (k) {
    if (k.res === 'IN') scr = `<div>${badge('INSIDE')}<h3>Welcome, ${esc(k.m.name.split(' ')[0])}!</h3><p>Checked IN${k.door && k.door !== 'Main entrance' ? ' \u00b7 ' + esc(k.door) : ''} at ${showT(k.t)}${k.ovr ? ' (staff override)' : ''}. ${k.door === 'Steam / Sauna' ? 'Session timer started. Tap again to end it.' : 'Enjoy your workout.'}</p>${kmeta(k.m)}</div>`;
    else if (k.res === 'OUT') scr = `<div>${badge('OUTSIDE')}<h3>Goodbye, ${esc(k.m.name.split(' ')[0])}</h3><p>Checked OUT${k.door && k.door !== 'Main entrance' ? ' \u00b7 ' + esc(k.door) : ''} at ${showT(k.t)} · ${k.door && k.door !== 'Main entrance' ? 'session' : 'visit'} ${k.d}.</p>${kmeta(k.m)}</div>`;
    else if (k.res === 'DENIED') { const pt = tier(main(k.m).tier) || {}, why = { EXPIRED: 'Membership expired. Please renew at the Front Desk.', FROZEN: 'Membership is frozen. Please contact the Front Desk.', TIER_RESTRICTED: k.d.mode === 'addon' || k.d.mode === 'optional' ? `${esc(k.door)} needs an add-on on the ${esc(pt.name)} plan. Ask the Front Desk.` : `${esc(pt.name)} doesn\u2019t include ${esc(k.door)}. Ask the Front Desk about upgrading.`, OUTSIDE_HOURS: `${esc(k.door)} is closed right now. Hours today: ${esc((k.d || {}).hrs || 'closed')}.`, QUOTA_EXCEEDED: `${({ day: 'Daily', week: 'Weekly', term: 'Membership' })[k.d.per] || 'Monthly'} limit reached for ${esc(k.door)} (${k.d.used}/${k.d.limit}).` }[k.st]; scr = `<div>${badge('DENIED', REASON[k.st].toUpperCase())}<h3>Access denied</h3><p>${why}</p>${kmeta(k.m)}</div>`; }
    else scr = `<div>${badge('DENIED', 'UNKNOWN CARD')}<h3>Card not recognised</h3><p>${esc(k.id)} is not an issued card.</p></div>`;
  }
  const door = ui.door || 'Main entrance', doorSel = `<div class="door-seg" role="group" aria-label="Access point">${DOORS.map(dd => `<button type="button" class="${door === dd ? 'on' : ''}" aria-pressed="${door === dd}" data-act="door" data-id="${esc(dd)}">${esc(dd)}</button>`).join('')}</div>`;
  const ovr = k && k.res === 'DENIED' && can('access.override') ? `<form class="f ovr-form" data-form="override"><div class="ovr-h">${ico('shield')}<b>Staff override</b><span class="muted sm">Admit despite the denial. Logged with your name.</span></div><div class="pk-g2"><label>Reason<select name="why">${opts(['Guest day pass', 'Payment in progress', 'Manager approval', 'Sales trial', 'Card or system error'].map(x => [x, x]), '')}</select></label><label>Note<input type="text" name="note" placeholder="Required for the audit trail" maxlength="120"></label></div><p class="err" data-err></p><button class="btn primary" type="submit">Override &amp; admit</button></form>` : '';
  const inn = inside(), log = [...VIS()].reverse().slice(0, 10);
  return `<div class="page-head"><div><h2>Card check-in / out</h2><p class="muted">Members tap their own Club Access Card at the gate: pick an access point, then tap. Cards are checked against the plan\u2019s entitlements: expired, frozen, tier-restricted or over-quota taps are denied and logged.</p></div></div>
  <div class="grid g2" style="align-items:start">
  <div class="kiosk"><div class="b" style="margin-bottom:10px">Self-service gate (kiosk)</div>${doorSel}
    <div class="screen ${k && k.res !== 'UNKNOWN' ? k.res : ''}" role="status">${scr}</div>${ovr}
    <form class="f" data-form="tap" style="margin-top:14px"><label>Club card ID<input type="text" name="code" placeholder="e.g. RSC-480101" autocomplete="off"></label>
      <div>${gate('card.tap', `<button class="btn primary" type="submit">${ico('card')}Tap card</button>`)}</div></form>
    <div style="margin-top:14px"><div class="hint" style="margin-bottom:6px">Demo cards</div><div class="row-actions">${samples.map(([l, m]) => `<button class="chip-btn" data-act="tap" data-id="${m.card}">${l}: ${esc(m.name.split(' ')[0])}</button>`).join('')}</div></div></div>
  <div class="grid" style="gap:16px"><div class="grid g4" style="gap:12px">
    <div class="card pad kpi"><div class="l">Inside now</div><div class="v">${inn.length}</div></div><div class="card pad kpi"><div class="l">Check-ins today</div><div class="v">${visitsToday()}</div></div></div>
    <div class="card"><div class="pad"><h3>INSIDE roster</h3><p class="muted sm">${inn.length} members currently in the club</p></div>
      <div class="list" style="padding:0 18px 12px">${inn.map(m => `<div><span class="who">${avatar(m)}<span><b>${esc(m.name)}</b><br><span class="muted sm">${main(m).tier} · since ${showT(m.lastIn)} (${dur(Date.now() - new Date(m.lastIn))})</span></span></span>${badge('INSIDE')}</div>`).join('') || '<div class="muted">Nobody inside.</div>'}</div></div>
    <div class="card"><div class="pad"><h3>Live activity</h3></div><div class="list" style="padding:0 18px 12px">${log.map(v => { const m = member(v.memberId); return `<div><span><b>${esc(m ? m.name : v.memberId)}</b> <span class="muted sm">${v.note ? '· ' + esc(v.note) : ''}</span><br><span class="muted sm">${showT(v.t)}</span></span>${badge(v.type === 'DENIED' ? 'DENIED' : v.type, v.type === 'IN' ? 'CHECK-IN' : v.type === 'OUT' ? 'CHECK-OUT' : 'DENIED')}</div>`; }).join('') || '<div class="muted">No activity yet.</div>'}</div></div></div></div>`;
}

/* ---------- dashboard ---------- */
const KPI_STYLE = [[/renewal rate/i, 'trend', 'green'], [/churn rate/i, 'alert', 'rose'], [/at-risk/i, 'alert', 'amber'], [/^total vs/i, 'users', 'indigo'], [/sign-ups vs/i, 'userplus', 'green'], [/net growth/i, 'trend', 'green'], [/plan distribution/i, 'card', 'blue'], [/discounts given/i, 'tag', 'amber'], [/cash (to hand|collected)/i, 'cash', 'green'], [/inside|check-in/i, 'login', 'teal'], [/income|receipt|collected|discount/i, 'receipt', 'green'], [/freeze/i, 'snow', 'blue'], [/promo/i, 'tag', 'amber'], [/session|booked/i, 'cal', 'indigo'], [/expir|no-show/i, 'alert', 'rose']];
const kpiIcon = l => { const k = KPI_STYLE.find(x => x[0].test(l)); return k ? [k[1], k[2]] : ['users', 'indigo']; };
const kpi = (l, v, sub) => { const [ic] = kpiIcon(l); return `<div class="card pad kpi ek"><div class="kpi-top"><div class="l">${l}</div><span class="ek-i">${ico(ic)}</span></div><div class="v">${v}</div><div class="ek-s">${sub || ''}</div></div>`; };
const monthKey = back => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - back); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
const paid = r => !r.status || r.status === 'PAID';
const monthIncome = back => (BASE_INCOME[5 - back] || 0) + RCP().filter(r => paid(r) && r.date.startsWith(monthKey(back))).reduce((n, r) => n + r.total, 0);
const todayReceipts = () => RCP().filter(r => r.date === TODAY && paid(r));
function dashBuckets(a, b) {
  const n = nDays(a, b), ca = n < 7 ? addDays(b, -6) : a, cn = nDays(ca, b), bk = [];
  if (cn <= 31) for (let d = ca; d <= b; d = addDays(d, 1)) bk.push({ x: d, y: d, label: String(+d.slice(8)), tip: show(d) });
  else for (let d = ca; d <= b; d = addDays(d, 7)) { const e = addDays(d, 6) > b ? b : addDays(d, 6); bk.push({ x: d, y: e, label: show(d).slice(0, 6), tip: show(d) + ' \u2013 ' + show(e) }); }
  return { bk, weekly: cn > 31, from: ca };
}
/* Charts share the Earning Overview look: big total, soft columns with a cap line, dashed grid, value tip on the peak / hover */
const niceMax = m => { const raw = Math.max(m, 1e-9) / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), q = raw / p, nq = q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10; return nq * p * 4; };
function stackedChart(title, sub, B, series, fmt) {
  const val = x => series.map(se => se.get(x)), tot = x => val(x).reduce((q, v) => q + v, 0);
  const mx = niceMax(Math.max(1, ...B.bk.map(tot))), all = B.bk.reduce((q, x) => q + tot(x), 0), n = B.bk.length;
  const grid = [0, 1, 2, 3, 4].map(i => `<div class="ir-gl" style="bottom:${i * 25}%"><span>${fmt(mx * i / 4)}</span></div>`).join('');
  const topI = B.bk.reduce((m, x, i) => tot(x) > tot(B.bk[m]) ? i : m, 0), gap = n > 16 ? 4 : n > 10 ? 8 : 14;
  const cols = B.bk.map((x, i) => { const t = tot(x); return `<div class="eo-col st${i === topI && t > 0 ? ' pk' : ''}" title="${esc(x.tip + ': ' + series.map(se => se.name + ' ' + fmt(se.get(x))).join(', '))}"><div class="eo-stk" style="height:${t / mx * 100}%">${t ? `<em>${fmt(t)}</em>` : ''}${series.slice().reverse().map(se => `<i style="flex:${se.get(x)} 1 0;background:${se.color}"></i>`).join('')}</div></div>`; }).join('');
  const many = n > 16, xs = B.bk.map((x, i) => `<span>${many && i % 2 ? '' : esc(x.label)}</span>`).join('');
  return `<section class="ir-c eo"><div class="ir-ch"><div><h3>${title}</h3><small>${sub}</small><div class="eo-tot"><b>${fmt(all)}</b></div></div><div class="ir-lg">${series.map(se => `<span><i style="background:${se.color}"></i>${se.name}</span>`).join('')}</div></div><div class="ir-cb"><div class="ir-plot" style="gap:${gap}px" role="img" aria-label="${esc(title)}">${grid}${cols}</div><div class="ir-xs" style="gap:${gap}px">${xs}</div></div></section>`;
}
const DN_COL = ['#94A3B8', 'var(--accent)', '#7C3AED', '#0F766E', '#C2410C', '#DC2626'];
/* Donut chart of [name, value] rows: centre total, legend with counts and shares */
function donut(rows, unit, o = {}) {
  const COL = o.cols || DN_COL, fmt = o.fmt || (v => v);
  const tot = rows.reduce((q, r) => q + r[1], 0), R_ = o.pie ? 30 : 44, W_ = o.pie ? 60 : 14, C = 2 * Math.PI * R_, gap = rows.filter(r => r[1] > 0).length > 1 ? (o.pie ? 1.4 : 2.5) : 0;
  let cum = 0;
  const topV = Math.max(0, ...rows.map(r => r[1])), segs = rows.map((r, i) => { const frac = tot ? r[1] / tot : 0, len = Math.max(0, frac * C - gap), off = cum; cum += frac * C; return r[1] ? `<circle class="dn-seg s${i}${r[1] === topV ? ' pk' : ''}" data-n="${esc(r[0])}" data-v="${esc(String(fmt(r[1])))}" cx="60" cy="60" r="${R_}" fill="none" stroke="${COL[i % COL.length]}" stroke-width="${W_}" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off - gap / 2).toFixed(2)}" style="--dn-c:${C.toFixed(2)};animation-delay:${i * 120}ms"><title>${esc(r[0])}: ${esc(String(fmt(r[1])))} (${Math.round(r[1] / tot * 100)}%)</title></circle>` : ''; }).join('');
  const legend = rows.map((r, i) => `<li class="s${i}${r[1] && r[1] === topV ? ' pk' : ''}" data-n="${esc(r[0])}" data-v="${esc(String(fmt(r[1])))}"><i style="background:${COL[i % COL.length]}"></i><span>${esc(r[0])}</span><b>${esc(String(fmt(r[1])))}</b><em>${tot ? Math.round(r[1] / tot * 100) : 0}%</em></li>`).join('');
  return `<div class="dn${o.pie ? ' pie' : ''}"><div class="dn-ch"><svg viewBox="0 0 120 120" role="img" aria-label="${esc(o.aria || unit + ' by plan')}"><circle cx="60" cy="60" r="${R_}" fill="none" class="dn-bg" stroke-width="${W_}"/><g transform="rotate(-90 60 60)">${segs}</g></svg><div class="dn-c"><b>${esc(String(fmt(tot)))}</b><span>${esc(o.label || 'Total ' + unit)}</span></div></div><ul class="dn-lg">${legend}</ul></div>`;
}
function dashCharts(withIncome) {
  const [a, b] = periodRange(), B = dashBuckets(a, b), sub = show(a) + (a !== b ? ' \u2013 ' + show(b) : '') + ' \u00b7 ' + (B.weekly ? 'per week' : 'per day');
  const inc = x => incomeStats(x.x, x.y), vis = (x, t) => VIS().filter(v => v.type === t && inPer(visitDay(v), x.x, x.y)).length;
  const kf = v => v >= 1000 ? (Math.round(v / 100) / 10) + 'k' : String(Math.round(v)), tt = B.bk.map(x => inc(x).cash + inc(x).khqr + inc(x).card + inc(x).bank);
  const c1 = `<section class="ir-c ir-fill"><div class="ir-ch"><div><h3>${withIncome ? 'Income' : 'Receipts collected'}</h3><small>${sub}</small></div></div><div class="ir-cb">${eoCols(tt, B.bk.map(x => x.label), v => money(v), '', v => '$' + kf(v))}</div></section>`;
  const all = MEMS(), mains = all.filter(m => !m.parentId), mxp = Math.max(1, ...S.tiers.map(t => all.filter(m => main(m).tier === t.name).length));
  const plan = `<section class="ir-c dn-sm"><div class="ir-ch"><div><h3>Members by plan</h3><small>${all.length} members</small></div></div><div class="ir-cb">${donut(S.tiers.map(t => [t.name, all.filter(m => main(m).tier === t.name).length]), 'members', { pie: true })}</div></section>`;
  /* latest 5 registered primary members, newest first */
  const latest = mains.slice().sort((x, y) => (parseInt(String(y.id).replace(/\D/g, '')) || 0) - (parseInt(String(x.id).replace(/\D/g, '')) || 0)).slice(0, 5);
  const act = can('member.delete') ? 'memManage' : 'memProfile';
  const lat = `<section class="ir-c"><div class="ir-ch"><div><h3>Latest members</h3><small>The 5 most recent registrations</small></div><button type="button" class="btn small" data-act="tab" data-id="members">View all members</button></div><div class="table-wrap"><table><thead><tr><th>Member</th><th>Plan</th><th class="hide-sm">Branch</th><th class="hide-sm">Joined</th><th>Status</th></tr></thead><tbody>${latest.map(m => { const e = main(m); return `<tr class="click" data-act="${act}" data-id="${m.id}"><td><div class="who">${avatar(m)}<div><div class="b">${esc(m.name)}</div><div class="muted sm">${m.id}</div></div></div></td><td>${esc(e.tier)}<div class="muted sm">${esc(e.term || '')}</div></td><td class="hide-sm">${esc(branchName(memBranch(m)))}</td><td class="hide-sm">${m.joined ? show(m.joined) : '<span class="muted">\u2014</span>'}</td><td>${badge(status(m))}</td></tr>`; }).join('') || '<tr><td colspan="5" class="empty">No members yet.</td></tr>'}</tbody></table></div></section>`;
  return `<div class="ir-g73">${c1}${plan}</div>${lat}`;
}
/* ---------- coach dashboard: KPI cards, charts and tables for the coach's own classes ---------- */
function coachDash() {
  const me = RBAC.ROLES.coach.user, mySes = S.sessions.filter(x => x.coach === me && !x.cancelled && sInScope(x));
  const today = mySes.filter(x => x.date === TODAY).sort((x, y) => x.time.localeCompare(y.time));
  const nowT = new Date().toTimeString().slice(0, 5), next = today.find(x => x.time >= nowT);
  const booked = today.reduce((n, x) => n + x.booked.length, 0), seats = today.reduce((n, x) => n + x.cap, 0);
  const from = addDays(TODAY, -27), past = mySes.filter(x => x.date >= from && x.date <= TODAY);
  const cnt = (list, v) => list.reduce((n, x) => n + Object.entries(x.att || {}).filter(([id, a]) => a === v && x.booked.includes(id)).length, 0);
  const pres = cnt(past, 'present'), nos = cnt(past, 'noshow'), rate = pres + nos ? Math.round(pres / (pres + nos) * 100) : null;
  const kpis = '<div class="grid g4">' + kpi('My sessions', today.length, next ? 'next at ' + next.time + ' \u00b7 ' + esc(next.title) : today.length ? 'all done for today' : 'nothing scheduled today') +
    kpi('Booked members', booked, seats ? Math.round(booked / seats * 100) + '% of ' + seats + ' spots today' : 'across my sessions') +
    kpi('Attendance rate', rate === null ? '\u2014' : rate + '%', 'last 4 weeks \u00b7 ' + pres + ' present') +
    kpi('No-shows', nos, 'last 4 weeks') + '</div>';
  /* chart 1: this week, per day */
  const wk = mondayOf(TODAY), B = { weekly: false, from: wk, bk: [0, 1, 2, 3, 4, 5, 6].map(i => { const d = addDays(wk, i); return { x: d, y: d, label: dayName(d) + ' ' + (+d.slice(8)), tip: show(d) }; }) };
  const dayS = x => mySes.filter(q => q.date === x.x), pc = (x, v) => cnt(dayS(x), v);
  const c1 = stackedChart('My classes this week', show(wk) + ' \u2013 ' + show(addDays(wk, 6)) + ' \u00b7 booked members per day', B, [
    { name: 'Present', color: 'var(--accent)', get: x => pc(x, 'present') }, { name: 'No-show', color: '#DC2626', get: x => pc(x, 'noshow') },
    { name: 'Not marked yet', color: '#94A3B8', get: x => dayS(x).reduce((n, q) => n + q.booked.length, 0) - pc(x, 'present') - pc(x, 'noshow') }], v => String(Math.round(v)));
  /* chart 2: the members I coach, by plan */
  const ids = new Set(); mySes.filter(x => x.date >= from).forEach(x => x.booked.forEach(i => ids.add(i)));
  const ppl = [...ids].map(member).filter(Boolean);
  const mix = '<section class="ir-c"><div class="ir-ch"><div><h3>Members I coach</h3><small>' + ppl.length + ' members \u00b7 last 4 weeks</small></div></div><div class="ir-cb">' + donut(S.tiers.map(t => [t.name, ppl.filter(m => main(m).tier === t.name).length]), 'members') + '</div></section>';
  /* tables */
  const sched = mySes.filter(x => x.date >= TODAY && x.date <= addDays(TODAY, 7)).sort((x, y) => (x.date + x.time).localeCompare(y.date + y.time));
  const srow = x => '<tr><td class="nowrap"><div class="b">' + (x.date === TODAY ? 'Today' : show(x.date)) + '</div><div class="muted sm cs-mono">' + x.time + '\u2013' + sEnd(x) + '</div></td><td><div class="b">' + esc(x.title) + '</div><div class="muted sm">' + esc(x.type) + '</div></td><td>' + esc(x.loc) + '</td><td>' + capCell(x) + '</td><td>' + sPill(x) + '</td><td class="cs-ta"><button class="btn small" data-act="roster" data-id="' + x.id + '">Open roster</button></td></tr>';
  const t1 = '<section class="card cd-tc"><div class="pad"><h3>My schedule <span class="chip">' + sched.length + '</span></h3><p class="muted sm">Today and the next 7 days</p></div><div class="table-wrap"><table class="cs-table"><thead><tr><th>Date &amp; time</th><th>Class</th><th>Room</th><th>Capacity</th><th>Status</th><th class="cs-ta"><span class="sr-only">Actions</span></th></tr></thead><tbody>' + (sched.slice(0, 8).map(srow).join('') || '<tr><td colspan="6" class="empty">No classes scheduled.</td></tr>') + '</tbody></table></div>' + (sched.length > 8 ? '<div class="cd-more"><button type="button" class="btn small" data-act="tab" data-id="bookings">View all ' + sched.length + ' in Classes</button></div>' : '') + '</section>';
  return kpis + '<div class="ir-g73" style="margin-top:16px">' + c1 + mix + '</div><div style="margin-top:16px">' + t1 + '</div>';
}
function tabDashboard() {
  const pend = FRZ().filter(f => f.status === 'PENDING'), soon = MEMS().filter(m => !m.parentId && status(m) === 'ACTIVE' && m.expiry <= addDays(TODAY, 7));
  const head = (t, extra) => { const h = new Date().getHours(), part = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening', r = RBAC.ROLES[S.role]; return `<section class="hero"><div><h2>Good ${part}, ${esc(r.user.split(' ')[0])}</h2><p>${t} · ${show(TODAY)}</p></div><div class="pillrow"><span class="pill">${r.label}</span><span class="pill">${inside().length} inside now</span><span class="pill">${visitsToday()} check-ins today</span>${extra || ''}</div></section>`; };
  if (S.role === 'admin') {
    const live = S.promos.filter(p => p.active && p.start <= TODAY && p.end >= TODAY && !(p.limit != null && (p.used || 0) >= p.limit));
    const [pa, pb] = periodRange(), ist = incomeStats(pa, pb), inN = VIS().filter(v => v.type === 'IN' && inPer(visitDay(v), pa, pb)).length, newN = MEMS().filter(m => m.joined && inPer(m.joined, pa, pb)).length;
    return periodBar() + head('Executive overview') + `<div class="grid g4">${kpi('Net income', money(ist.net), ist.G.length + ' receipts \u00b7 ' + periodLabel().toLowerCase())}${kpi('New members', newN, periodLabel().toLowerCase())}${kpi('Check-ins', inN, periodLabel().toLowerCase())}${kpi('Pending freezes', pend.length, 'need approval')}</div>
    <div style="margin-top:16px">${dashCharts(true)}</div>`;
  }
  if (S.role === 'desk') {
    const [pa, pb] = periodRange(), t = RCP().filter(r => inPer(r.date, pa, pb) && paid(r)), inN = VIS().filter(v => v.type === 'IN' && inPer(visitDay(v), pa, pb)).length;
    return periodBar() + head('Front desk shift', `<button type="button" class="hero-btn" data-act="obNew">${ico('userplus')}Onboard a member</button>`) + `<div class="grid g4">${kpi('Receipts', t.length, money(t.reduce((n, r) => n + r.total, 0)) + ' collected \u00b7 ' + periodLabel().toLowerCase())}${kpi('Check-ins', inN, periodLabel().toLowerCase())}${kpi('Live promos', S.promos.filter(p => p.active && p.start <= TODAY && p.end >= TODAY).length, 'applied at checkout')}${kpi('Expiring ≤ 7 days', soon.length, 'renewal chances')}</div>
    <div style="margin-top:16px">${dashCharts(false)}</div>`;
  }
  return head('Coach overview') + coachDash();
}

/* ---------- members ---------- */
function freezePanel() {
  const queue = freezePending();
  return queue + `<div id="fzdone">${freezeDone()}</div>`;
}
const freezeAllPending = () => FRZ().filter(f => f.status === 'PENDING').sort((x, y) => x.at.localeCompare(y.at));
const freezePendList = () => { const q = (ui.fpq || '').trim().toLowerCase(); return freezeAllPending().filter(f => { if (!q) return true; const m = member(f.memberId); return (f.id + ' ' + (m ? m.name : '') + ' ' + f.memberId + ' ' + f.reason + ' ' + f.by).toLowerCase().includes(q); }); };
function freezePendBody() {
  const pg = pgSlice('fzpend', freezePendList()), canA = can('freeze.approve');
  const rows = pg.list.map(f => { const m = member(f.memberId) || { name: f.memberId, tier: '' }, t = m.tier ? tier(main(m).tier) : null, over = t && f.days > t.freezeMax;
    return '<tr><td class="b nowrap">' + f.id + '</td><td><div class="b">' + esc(m.name) + '</div><div class="muted sm">' + (t ? esc(t.name) + ' \u00b7 ' : '') + f.memberId + '</div></td><td class="nowrap">' + show(f.start) + '<div class="muted sm">to ' + show(addDays(f.start, f.days)) + '</div></td><td>' + f.days + ' days' + (t ? '<div class="muted sm' + (over ? ' fz-over' : '') + '">limit ' + t.freezeMax + 'd</div>' : '') + '</td><td>' + esc(f.reason) + '</td><td><div class="b">' + esc(f.by) + '</div><div class="muted sm">' + auditDate(f.at) + ' ' + auditTime(f.at) + '</div></td><td>' + badge(f.status) + '</td><td class="cs-ta"><span class="row-actions">' + gate('freeze.approve', ia('fzApprove', f.id, 'check', 'Approve freeze ' + f.id, 'ok')) + gate('freeze.approve', ia('fzReject', f.id, 'x', 'Reject freeze ' + f.id, 'dng')) + '</span></td></tr>'; }).join('') || '<tr><td colspan="8" class="empty">' + (ui.fpq ? 'No pending requests match your search.' : 'No requests waiting for approval.') + '</td></tr>';
  return '<div class="table-wrap"><table class="al-table"><thead><tr><th>Request</th><th>Member</th><th>Freeze period</th><th>Days</th><th>Reason</th><th>Requested by</th><th>Status</th><th class="cs-ta"><span class="sr-only">Actions</span></th></tr></thead><tbody>' + rows + '</tbody></table></div>' + pgFoot('fzpend');
}
function freezePending() {
  const n = freezeAllPending().length;
  return '<section class="card" style="margin-bottom:16px"><div class="pad"><h3>Pending approval ' + (n ? '<span class="chip">' + n + '</span>' : '') + '</h3><p class="muted sm">' + (can('freeze.approve') ? 'Every freeze request needs Admin approval before it is listed below. Tier limits: ' + S.tiers.map(t => t.name + ' ' + t.freezeMax + 'd').join(' \u00b7 ') : 'Submit requests from a member profile. Only Admin can approve or reject; approved requests are listed below.') + '</p></div>' +
    '<div class="toolbar"><input type="search" id="fpq" placeholder="Search request, member, reason or requester" aria-label="Search pending requests" value="' + esc(ui.fpq || '') + '"></div><div id="fzpbody">' + freezePendBody() + '</div></section>';
}
const freezeAllApproved = () => FRZ().filter(f => f.status === 'APPROVED');
const freezeApproved = () => { const q = (ui.fq || '').trim().toLowerCase(); return freezeAllApproved().filter(f => { if (!q) return true; const m = member(f.memberId); return (f.id + ' ' + (m ? m.name : '') + ' ' + f.memberId + ' ' + f.reason + ' ' + f.by + ' ' + (f.approvedBy || '')).toLowerCase().includes(q); }).sort((x, y) => (y.approvedAt || y.at).localeCompare(x.approvedAt || x.at)); };
function freezeBody() {
  const done = freezeApproved();
  const pg = pgSlice('freeze', done), rows = pg.list.map(f => { const m = member(f.memberId) || { name: f.memberId, tier: '' }, t = m.tier ? main(m).tier : '';
    return `<tr><td class="b nowrap">${f.id}</td><td><div class="b">${esc(m.name)}</div><div class="muted sm">${t ? esc(t) + ' \u00b7 ' : ''}${f.memberId}</div></td><td class="nowrap">${show(f.start)}<div class="muted sm">to ${show(addDays(f.start, f.days))}</div></td><td>${f.days} days</td><td>${esc(f.reason)}</td><td><div class="b">${esc(f.by)}</div><div class="muted sm">${auditDate(f.at)} ${auditTime(f.at)}</div></td><td><div class="b">${esc(f.approvedBy || 'Admin')}</div><div class="muted sm">${f.approvedAt ? auditDate(f.approvedAt) + ' ' + auditTime(f.approvedAt) : ''}</div></td></tr>`; }).join('') || `<tr><td colspan="7" class="empty">${ui.fq ? 'No approved requests match your search.' : 'No approved requests yet. Requests appear here once an Admin approves them.'}</td></tr>`;
  return `<div class="table-wrap"><table class="al-table"><thead><tr><th>Request</th><th>Member</th><th>Freeze period</th><th>Days</th><th>Reason</th><th>Requested by</th><th>Approved by</th></tr></thead><tbody>${rows}</tbody></table></div>${pgFoot('freeze')}`;
}
function freezeDone() {
  return `<section class="card"><div class="pad"><h3>Approved requests <span class="chip">${freezeAllApproved().length}</span></h3><p class="muted sm">Only Admin-approved freeze requests are listed here. Rejected requests are not listed.</p></div>
    <div class="toolbar"><input type="search" id="fq" placeholder="Search request, member, reason or approver" aria-label="Search approved requests" value="${esc(ui.fq || '')}"></div>
    <div id="fzbody">${freezeBody()}</div></section>`;
}
/* ---------- Excel (.xlsx) export: minimal writer, no libraries ---------- */
const CRC_T = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC_T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function zipStore(files) {
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
  const u16 = n => [n & 255, (n >> 8) & 255], u32 = n => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];
  files.forEach(([name, text]) => {
    const nm = enc.encode(name), data = enc.encode(text), crc = crc32(data);
    const lh = new Uint8Array([0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(nm.length), ...u16(0)]);
    parts.push(lh, nm, data);
    cen.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(nm.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), nm);
    off += lh.length + nm.length + data.length;
  });
  const cdSize = cen.reduce((n, p) => n + p.length, 0), end = new Uint8Array([0x50, 0x4b, 5, 6, ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length), ...u32(cdSize), ...u32(off), ...u16(0)]);
  return new Blob([...parts, ...cen, end], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
const xlsxCol = i => String.fromCharCode(65 + i);
const xmlT = v => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* native Excel charts (stacked column or doughnut) for sheets that list them; "at" is [from column, from row, to column, to row] */
function xlsxCharts(sheets) {
  const H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', REL = 'http://schemas.openxmlformats.org/package/2006/relationships';
  const A = 'http://schemas.openxmlformats.org/drawingml/2006/main', CH = 'http://schemas.openxmlformats.org/drawingml/2006/chart', XDR = 'http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing', CT = 'application/vnd.openxmlformats-officedocument.';
  const files = [], types = [], override = (part, type) => types.push('<Override PartName="/' + part + '" ContentType="' + CT + type + '+xml"/>');
  const rels = list => H + '<Relationships xmlns="' + REL + '">' + list.map(([type, target], i) => '<Relationship Id="rId' + (i + 1) + '" Type="' + R + '/' + type + '" Target="' + target + '"/>').join('') + '</Relationships>';
  const solid = c => '<c:spPr><a:solidFill><a:srgbClr val="' + c + '"/></a:solidFill></c:spPr>';
  const pts = (vals, f) => '<c:ptCount val="' + vals.length + '"/>' + vals.map((v, i) => '<c:pt idx="' + i + '"><c:v>' + f(v) + '</c:v></c:pt>').join('');
  const series = (ch, se, i) => '<c:ser><c:idx val="' + i + '"/><c:order val="' + i + '"/><c:tx><c:v>' + xmlT(se.name) + '</c:v></c:tx>' + (se.color ? solid(se.color) : '') +
    (ch.type === 'bar' ? '<c:invertIfNegative val="0"/>' : (se.colors || []).map((c, j) => '<c:dPt><c:idx val="' + j + '"/><c:bubble3D val="0"/>' + solid(c) + '</c:dPt>').join('')) +
    '<c:cat><c:strRef><c:f>' + xmlT(ch.cats.ref) + '</c:f><c:strCache>' + pts(ch.cats.vals, xmlT) + '</c:strCache></c:strRef></c:cat><c:val><c:numRef><c:f>' + xmlT(se.ref) + '</c:f><c:numCache><c:formatCode>General</c:formatCode>' + pts(se.vals, Number) + '</c:numCache></c:numRef></c:val></c:ser>';
  const axis = (tag, id, cross, pos, extra) => '<c:' + tag + '><c:axId val="' + id + '"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="' + pos + '"/>' + extra + '<c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln><a:noFill/></a:ln></c:spPr><c:crossAx val="' + cross + '"/></c:' + tag + '>';
  const chartXml = ch => H + '<c:chartSpace xmlns:c="' + CH + '" xmlns:a="' + A + '" xmlns:r="' + R + '"><c:roundedCorners val="0"/><c:chart><c:title><c:tx><c:rich><a:bodyPr/><a:p><a:pPr><a:defRPr sz="1200" b="1"/></a:pPr><a:r><a:rPr lang="en-US" sz="1200" b="1"/><a:t>' + xmlT(ch.title) + '</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/><c:plotArea><c:layout/>' +
    (ch.type === 'bar' ? '<c:barChart><c:barDir val="col"/><c:grouping val="stacked"/><c:varyColors val="0"/>' + ch.series.map((se, i) => series(ch, se, i)).join('') + '<c:gapWidth val="60"/><c:overlap val="100"/><c:axId val="1"/><c:axId val="2"/></c:barChart>' + axis('catAx', 1, 2, 'b', '') + axis('valAx', 2, 1, 'l', '<c:numFmt formatCode="\\$#,##0" sourceLinked="0"/>')
      : '<c:doughnutChart><c:varyColors val="1"/>' + ch.series.map((se, i) => series(ch, se, i)).join('') + '<c:firstSliceAng val="0"/><c:holeSize val="65"/></c:doughnutChart>') +
    '</c:plotArea><c:legend><c:legendPos val="b"/><c:overlay val="0"/></c:legend><c:plotVisOnly val="1"/></c:chart><c:spPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:ln><a:noFill/></a:ln></c:spPr></c:chartSpace>';
  const anchor = (ch, i) => '<xdr:twoCellAnchor><xdr:from><xdr:col>' + ch.at[0] + '</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>' + ch.at[1] + '</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>' + ch.at[2] + '</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>' + ch.at[3] + '</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="' + (i + 2) + '" name="Chart ' + (i + 1) + '"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="' + CH + '"><c:chart xmlns:c="' + CH + '" r:id="rId' + (i + 1) + '"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>';
  let n = 0, d = 0;
  sheets.forEach((sh, si) => {
    if (!sh.charts) return; d++;
    const targets = sh.charts.map(ch => { n++; files.push(['xl/charts/chart' + n + '.xml', chartXml(ch)]); override('xl/charts/chart' + n + '.xml', 'drawingml.chart'); return ['chart', '../charts/chart' + n + '.xml']; });
    files.push(['xl/worksheets/_rels/sheet' + (si + 1) + '.xml.rels', rels([['drawing', '../drawings/drawing' + d + '.xml']])],
      ['xl/drawings/drawing' + d + '.xml', H + '<xdr:wsDr xmlns:xdr="' + XDR + '" xmlns:a="' + A + '" xmlns:r="' + R + '">' + sh.charts.map(anchor).join('') + '</xdr:wsDr>'],
      ['xl/drawings/_rels/drawing' + d + '.xml.rels', rels(targets)]);
    override('xl/drawings/drawing' + d + '.xml', 'drawing');
  });
  return { files, types: types.join('') };
}
function xlsxBook(sheets) {
  const sheetXml = sh => {
    const w = sh.widths || sh.rows[0].map((_, c) => Math.min(48, Math.max(10, ...sh.rows.map(r => String(r[c] == null ? '' : r[c]).length + 2))));
    const rows = sh.rows.map((r, ri) => '<row r="' + (ri + 1) + '">' + r.map((v, ci) => { const ref = xlsxCol(ci) + (ri + 1); let st = ri === 0 && !sh.plain ? ' s="1"' : ''; if (v && typeof v === 'object') { st = ' s="' + v.s + '"'; v = v.v; } return typeof v === 'number' ? '<c r="' + ref + '"' + st + '><v>' + v + '</v></c>' : '<c r="' + ref + '"' + st + ' t="inlineStr"><is><t xml:space="preserve">' + xmlT(v) + '</t></is></c>'; }).join('') + '</row>').join('');
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' + (sh.charts ? '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>' : '') + '<sheetViews><sheetView workbookViewId="0"' + (sh.grid === false ? ' showGridLines="0"' : '') + '>' + (sh.plain ? '' : '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>') + '</sheetView></sheetViews><cols>' + w.map((x, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + x + '" customWidth="1"/>').join('') + '</cols><sheetData>' + rows + '</sheetData>' + (sh.merges ? '<mergeCells count="' + sh.merges.length + '">' + sh.merges.map(m => '<mergeCell ref="' + m + '"/>').join('') + '</mergeCells>' : '') + (sh.charts ? '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.2" footer="0.2"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/><drawing r:id="rId1"/>' : '') + '</worksheet>';
  };
  const H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const parts = xlsxCharts(sheets);
  return zipStore([
    ['[Content_Types].xml', H + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + sheets.map((_, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('') + parts.types + '</Types>'],
    ['_rels/.rels', H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', H + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + sheets.map((sh, i) => '<sheet name="' + xmlT(sh.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels', H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + sheets.map((_, i) => '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join('') + '<Relationship Id="rId' + (sheets.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', H + '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="\\$#,##0.00"/></numFmts><fonts count="7"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="18"/><name val="Calibri"/></font><font><sz val="10"/><color rgb="FF71717A"/><name val="Calibri"/></font><font><b/><sz val="18"/><name val="Calibri"/></font><font><b/><sz val="12"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF005EB8"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF4F4F5"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left/><right/><top/><bottom style="thin"><color rgb="FFE4E4E7"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="13"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="3" fillId="3" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" indent="1"/></xf><xf numFmtId="0" fontId="4" fillId="3" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" indent="1"/></xf><xf numFmtId="0" fontId="3" fillId="3" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" indent="1"/></xf><xf numFmtId="0" fontId="5" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="6" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/><xf numFmtId="164" fontId="4" fillId="3" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" indent="1"/></xf><xf numFmtId="9" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/></cellXfs></styleSheet>'],
  ].concat(sheets.map((sh, i) => ['xl/worksheets/sheet' + (i + 1) + '.xml', sheetXml(sh)]), parts.files));
}
function downloadBlob(blob, name) { const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); }
const MEM_XCOLS = ['Member ID', 'Full name', 'Phone', 'Email', 'Telegram', 'ID number', 'Date of birth', 'Plan', 'Billing term', 'Role', 'Main member ID', 'Relationship', 'Card ID', 'Joined', 'Expiry date', 'Status'];
/* ---------- Excel (.xlsx) import ---------- */
async function readXlsx(file) {
  const buf = await file.arrayBuffer(), a = new Uint8Array(buf), dv = new DataView(buf), dec = new TextDecoder();
  let e = -1; for (let i = a.length - 22; i >= Math.max(0, a.length - 65600); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error('This is not a valid .xlsx file.');
  const n = dv.getUint16(e + 10, true), ents = {}; let p = dv.getUint32(e + 16, true);
  for (let i = 0; i < n; i++) { const nl = dv.getUint16(p + 28, true), name = dec.decode(a.subarray(p + 46, p + 46 + nl)); ents[name] = { m: dv.getUint16(p + 10, true), cs: dv.getUint32(p + 20, true), off: dv.getUint32(p + 42, true) }; p += 46 + nl + dv.getUint16(p + 30, true) + dv.getUint16(p + 32, true); }
  const get = async name => { const en = ents[name]; if (!en) return null; const lo = en.off, st = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), raw = a.subarray(st, st + en.cs); if (en.m === 0) return dec.decode(raw); if (en.m !== 8 || typeof DecompressionStream === 'undefined') throw new Error('Unsupported compression in this file.'); return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(); };
  const xml = t => new DOMParser().parseFromString(t, 'application/xml');
  const sstT = await get('xl/sharedStrings.xml'), sst = sstT ? [...xml(sstT).getElementsByTagName('si')].map(si => [...si.getElementsByTagName('t')].map(t => t.textContent).join('')) : [];
  const wb = await get('xl/workbook.xml'), rel = await get('xl/_rels/workbook.xml.rels'); let path = 'xl/worksheets/sheet1.xml';
  if (wb && rel) { const sh = xml(wb).getElementsByTagName('sheet')[0], rid = sh && (sh.getAttribute('r:id') || sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id')), r = [...xml(rel).getElementsByTagName('Relationship')].find(x => x.getAttribute('Id') === rid); if (r) { const t = r.getAttribute('Target'); path = t.startsWith('/') ? t.slice(1) : 'xl/' + t; } }
  const sx = await get(path); if (!sx) throw new Error('No worksheet found in this file.');
  const rows = [];
  [...xml(sx).getElementsByTagName('row')].forEach(r => { const row = []; [...r.getElementsByTagName('c')].forEach(c => { const ref = c.getAttribute('r') || '', col = ref.replace(/[0-9]/g, '').split('').reduce((x, ch) => x * 26 + ch.charCodeAt(0) - 64, 0) - 1, t = c.getAttribute('t'), v = c.getElementsByTagName('v')[0]; let val = ''; if (t === 'inlineStr') val = [...c.getElementsByTagName('t')].map(x => x.textContent).join(''); else if (v) val = t === 's' ? (sst[+v.textContent] || '') : v.textContent; row[col < 0 ? row.length : col] = String(val).trim(); }); rows.push(Array.from(row, x => x == null ? '' : x)); });
  return rows;
}
const xlIso = v => { v = String(v || '').trim(); if (!v) return ''; if (/^\d{4}-\d{2}-\d{2}/.test(v)) return v.slice(0, 10); if (/^\d{4,6}(\.\d+)?$/.test(v)) { const d = new Date(Date.UTC(1899, 11, 30) + Math.floor(+v) * 864e5); return d.toISOString().slice(0, 10); } return null; };
function importMembers(rows) {
  const hdr = (rows[0] || []).map(h => String(h).toLowerCase().replace(/[^a-z]/g, '')), ix = (...k) => { for (const x of k) { const i = hdr.indexOf(x); if (i >= 0) return i; } return -1; };
  const C = { name: ix('fullname', 'name'), phone: ix('phone'), email: ix('email'), tg: ix('telegram'), idn: ix('idnumber', 'id'), dob: ix('dateofbirth', 'dob'), plan: ix('plan'), term: ix('billingterm', 'term'), role: ix('role'), parent: ix('mainmemberid'), rel: ix('relationship'), joined: ix('joined'), exp: ix('expirydate', 'expiry') };
  if (C.name < 0) throw new Error('Column "Full name" was not found. Use the sample file as a template.');
  const g = (r, k) => C[k] < 0 ? '' : String(r[C[k]] == null ? '' : r[C[k]]).trim(), errs = [], made = { main: 0, dep: 0 };
  let lastMain = null;
  rows.slice(1).forEach((r, k) => {
    const rn = k + 2; if (!r.some(x => String(x || '').trim())) return;
    const bad = msg => { errs.push({ rn, name: g(r, 'name') || '(no name)', msg }); }, name = g(r, 'name'); if (!name) return bad('Full name is required.');
    const isDep = /dep/i.test(g(r, 'role')) || (!g(r, 'role') && !!g(r, 'parent'));
    const dob = xlIso(g(r, 'dob')); if (dob === null) return bad('Date of birth must be YYYY-MM-DD.');
    if (!isDep) {
      const phone = g(r, 'phone'); if (!phone) return bad('Phone is required for a main member.');
      if (S.members.some(m => !m.parentId && m.name.toLowerCase() === name.toLowerCase() && m.phone === phone)) return bad('Already a member (same name and phone).');
      const ct = parseContact(g(r, 'email') || g(r, 'tg')); if (!ct) return bad('Email or Telegram is not valid.');
      const idn = g(r, 'idn'); if (idn && !ID_RE.test(idn)) return bad('ID number should be 4\u201320 letters, digits, spaces or dashes.');
      const t = S.tiers.find(x => x.name.toLowerCase() === g(r, 'plan').toLowerCase()); if (!t) return bad('Plan "' + g(r, 'plan') + '" does not exist. Use: ' + S.tiers.filter(planOn).map(x => x.name).join(', ') + '.'); if (!planOn(t)) return bad('Plan "' + t.name + '" is inactive and can\u2019t be assigned.');
      const termT = g(r, 'term').toLowerCase(), term = termT.startsWith('y') ? 'Yearly' : !termT || termT.startsWith('m') ? 'Monthly' : null; if (!term) return bad('Billing term must be Monthly or Yearly.');
      const jn = xlIso(g(r, 'joined')), ex = xlIso(g(r, 'exp')); if (jn === null || ex === null) return bad('Joined and Expiry must be YYYY-MM-DD.');
      const m = { id: 'M-' + (S.seq.member++), name, phone, ...ct, idNo: idn, dob: dob || '', tier: t.name, term, branch: primaryBranch().id, card: 'RSC-' + (S.seq.card++), expiry: ex || addDays(TODAY, term === 'Yearly' ? 365 : 30), frozen: false, frozenUntil: null, joined: jn || TODAY, parentId: null, rel: null, photo: null, inside: false, lastIn: null };
      S.members.push(m); lastMain = m; made.main++; return;
    }
    const pid = g(r, 'parent'), par = pid ? S.members.find(x => x.id === pid && !x.parentId) : lastMain;
    if (!par) return bad(pid ? 'Main member ' + pid + ' was not found.' : 'No main member above this row to attach to.');
    const rel = ['Spouse', 'Child', 'Parent', 'Sibling'].find(x => x.toLowerCase() === g(r, 'rel').toLowerCase()); if (!rel) return bad('Relationship must be Spouse, Child, Parent or Sibling.');
    if (rel === 'Child' && !dob) return bad('Date of birth is required for a Child.');
    const mt = tier(par.tier) || { maxDeps: 0, name: par.tier }; if (deps(par.id).length >= mt.maxDeps) return bad(mt.name + ' allows ' + mt.maxDeps + ' dependent' + (mt.maxDeps === 1 ? '' : 's') + '. Quota reached for ' + par.name + '.');
    const d = { dob: dob || '', rel }, ad = depAdult(d), ent = ad, ph = ad ? g(r, 'phone') : '';
    const dm = { id: 'M-' + (S.seq.member++), name, phone: ph || '\u2014', dob: d.dob, minor: !ad, entry: ent, tier: par.tier, term: par.term, card: ent ? 'RSC-' + (S.seq.card++) : '', expiry: par.expiry, frozen: false, frozenUntil: null, joined: par.joined || TODAY, parentId: par.id, rel, photo: null, inside: false, lastIn: null };
    S.members.push(dm); made.dep++;
  });
  if (made.main + made.dep) { audit('Members', 'Members imported', made.main + ' main member' + (made.main === 1 ? '' : 's') + ' and ' + made.dep + ' dependent' + (made.dep === 1 ? '' : 's') + ' from Excel'); notify('payment', 'Members imported', made.main + ' main + ' + made.dep + ' dependents from Excel'); }
  return { made, errs };
}
async function memImportFile(file) {
  if (!file) return;
  if (!can('onboard.create')) return toast(RBAC.needAction('onboard.create'), 'err');
  if (!/\.xlsx$/i.test(file.name)) return toast('Please choose an Excel .xlsx file. Download the sample file for the layout.', 'err');
  if (file.size > 5 * 1024 * 1024) return toast('That file is over 5 MB.', 'err');
  try { const res = importMembers(await readXlsx(file)); ui.impRes = { ...res, file: file.name }; ui.modal = { type: 'impResult', id: '' }; ui.focus = true; render(); }
  catch (err) { toast(err && err.message ? err.message : 'Could not read that file.', 'err'); }
}
function mImpResult() {
  const r = ui.impRes || { made: { main: 0, dep: 0 }, errs: [] }, n = r.made.main + r.made.dep;
  const list = r.errs.length ? `<div class="imp-errs"><b class="sm">Rows that were skipped</b><ul>${r.errs.slice(0, 30).map(x => `<li><span class="muted">Row ${x.rn}</span> <b>${esc(x.name)}</b> \u2014 ${esc(x.msg)}</li>`).join('')}</ul>${r.errs.length > 30 ? `<p class="muted sm">And ${r.errs.length - 30} more.</p>` : ''}</div>` : n ? '<p class="muted sm">All rows were imported. New members have been issued cards.</p>' : '<p class="muted sm">Nothing was imported.</p>';
  return shell('Import from Excel', esc(r.file || ''), `<div class="imp-sum"><div class="imp-k ok"><b>${n}</b><span>Imported${n ? ' (' + r.made.main + ' main, ' + r.made.dep + ' dependents)' : ''}</span></div><div class="imp-k ${r.errs.length ? 'bad' : ''}"><b>${r.errs.length}</b><span>Skipped</span></div></div>${list}<div class="row-actions" style="margin-top:14px;justify-content:flex-end"><button type="button" class="btn primary" data-act="close">Done</button></div>`);
}
function memSampleXlsx() {
  const plans = S.tiers.map(p => p.name);
  const rows = [MEM_XCOLS,
    ['', 'Sokha Chan', '012 345 678', 'sokha@example.com', '', 'ID-1234567', '1990-05-14', plans[0] || 'Silver', 'Monthly', 'Main member', '', '', '', TODAY, addDays(TODAY, 30), 'ACTIVE'],
    ['', 'Dara Chan', '', '', '@dara_chan', '', '2012-09-02', plans[1] || plans[0] || 'Gold Family', 'Yearly', 'Dependent', '', 'Child', '', TODAY, addDays(TODAY, 365), 'ACTIVE']];
  const help = [['Column', 'What to enter'], ['Member ID', 'Ignored on import: the system assigns M-xxxx.'], ['Full name', 'Required.'], ['Phone', 'Required for main members. Optional for dependents.'], ['Email / Telegram', 'Use either: name@email.com or @username.'], ['ID number', 'National ID or passport, 4-20 letters, digits, spaces or dashes.'], ['Date of birth', 'YYYY-MM-DD. Required for a Child dependent.'], ['Plan', 'One of: ' + plans.join(', ')], ['Billing term', 'Monthly or Yearly'], ['Role', 'Main member or Dependent'], ['Main member ID', 'Dependents only: the ID of an existing main member. Leave blank to attach the dependent to the main-member row above it.'], ['Relationship', 'Dependents only: Spouse, Child, Parent or Sibling.'], ['Card ID', 'Ignored on import: a card is issued automatically (dependents only if adult).'], ['Joined / Expiry date', 'YYYY-MM-DD. Optional: joined defaults to today; expiry defaults to 30 days (Monthly) or 365 days (Yearly).'], ['Status', 'Ignored on import: status follows the expiry date.'], ['', 'The two rows on the Members sheet are examples. Delete them before use.']];
  downloadBlob(xlsxBook([{ name: 'Members', rows }, { name: 'Instructions', rows: help }]), 'members-sample.xlsx');
  toast('Sample file downloaded.', 'info');
}

function tabMembers() {
  const showReq = can('freeze.approve');   // Member Request tab: freeze approvals (Admin)
  const mt = ui.mtab === 'access' || (ui.mtab === 'requests' && showReq) ? ui.mtab : 'members', pendN = FRZ().filter(f => f.status === 'PENDING').length;
  const head = `<div class="page-head"><div><h2>Members</h2><p class="muted">Member directory, manual overrides and freezes at Riverside Sports Club. Click a row or Manage to open the member.</p></div></div>`;
  const tabs = `<div class="tabs" role="tablist">${[['members', 'Members', MEMS().length], ['access', 'Member Access', null]].concat(showReq ? [['requests', 'Member Request', pendN || null]] : []).map(([id, l, n]) => `<button role="tab" class="tab ${mt === id ? 'on' : ''}" aria-selected="${mt === id}" data-act="mtab" data-id="${id}">${l}${n == null ? '' : `<span class="tab-n">${n}</span>`}</button>`).join('')}</div>`;
  const list = `<div class="card mb-card"><div class="toolbar mb-bar"><div class="mb-search">${ico('search')}<input type="search" id="mq" placeholder="Search by name, ID, phone, card or plan" aria-label="Search members" autocomplete="off" spellcheck="false" value="${esc(ui.q || '')}"></div><span class="mb-tools" style="margin-left:auto"><span id="mbulk">${memBulk()}</span>${can('member.import') ? `<button type="button" class="btn small" data-act="memSample">${ico('sheet')}Sample file</button><label class="btn small" for="memImp" tabindex="0">${ico('upload')}Import from Excel</label><input type="file" id="memImp" class="sr-only" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet">` : ''}</span></div>
    <div id="mtable">${memTable()}</div></div>`;
  return head + tabs + `<div class="tab-pane">${mt === 'access' ? accessLogCard() : mt === 'requests' ? freezePanel() : list}</div>`;
}
const MSTAT = [['', 'All'], ['ACTIVE', 'Active'], ['EXPIRED', 'Expired'], ['SUSPENDED', 'Suspended'], ['FROZEN', 'Frozen'], ['SOON', 'Expiring soon']];
const daysTo = iso => Math.round((new Date(iso + 'T00:00:00') - new Date(TODAY + 'T00:00:00')) / 864e5);
const isSoon = m => status(m) === 'ACTIVE' && daysTo(main(m).expiry) <= 7;
const memMatch = (m, k) => !k || (k === 'SOON' ? isSoon(m) : status(m) === k);
function memCounts() { const c = {}; MSTAT.forEach(([k]) => { c[k] = MEMS().filter(m => memMatch(m, k)).length; }); return c; }
const leftText = m => { const st = status(m), d = daysTo(main(m).expiry); return st === 'FROZEN' ? 'Frozen' : st === 'SUSPENDED' ? 'Suspended' : d < 0 ? 'Expired ' + (-d) + ' d ago' : d === 0 ? 'Ends today' : d + ' day' + (d === 1 ? '' : 's') + ' left'; };
const MCOLS = [['name', 'Member'], ['contact', 'Contact', 'hide-sm'], ['phone', 'Phone'], ['card', 'Card', 'hide-sm'], ['plan', 'Plan'], ['family', 'Family', 'hide-sm'], ['pay', 'Last payment', 'hide-sm'], ['start', 'Start', 'hide-sm'], ['end', 'End', 'hide-sm'], ['status', 'Status']];
const lastPayMap = () => { const mp = {}; S.receipts.forEach(r => { if (!mp[r.memberId] || r.at > mp[r.memberId].at) mp[r.memberId] = r; }); return mp; };
const payOf = (m, mp) => mp[m.id] || mp[main(m).id] || null;
const memContact = m => m.email || m.telegram || '';
const famOf = m => m.parentId ? -1 : deps(m.id).length;
const famText = m => { if (m.parentId) return '<span class="muted">Dependent</span><div class="muted sm">of ' + esc(main(m).name) + '</div>'; const t = tier(main(m).tier); return t.maxDeps === 0 ? '<span class="muted">Individual</span>' : '<b>' + deps(m.id).length + ' / ' + t.maxDeps + '</b><div class="muted sm">dependents</div>'; };
const payText = r => { if (!r) return '<span class="muted">\u2014</span>'; const note = r.promoCode ? 'Promo ' + esc(r.promoCode) : r.extLabel ? esc(r.extLabel) : ''; return '<b>' + money(r.total) + '</b> <span class="muted sm">' + esc(r.method) + '</span><div class="muted sm">' + show(r.date) + (note ? ' \u00b7 ' + note : '') + '</div>'; };
function memList() {
  const q = (ui.q || '').toLowerCase(), so = ui.msort || { k: 'new', dir: -1 };
  const mp = lastPayMap(), val = m => { const e = main(m); return so.k === 'contact' ? memContact(m) : so.k === 'card' ? (m.card || '') : so.k === 'family' ? String(famOf(m) + 1).padStart(3, '0') : so.k === 'pay' ? ((payOf(m, mp) || {}).at || '') : so.k === 'new' ? String(parseInt(String(m.id).replace(/\D/g, ''), 10) || 0).padStart(8, '0') : so.k === 'phone' ? (m.phone || '') : so.k === 'plan' ? e.tier : so.k === 'status' ? status(m) : so.k === 'start' ? (m.joined || '') : so.k === 'end' ? e.expiry : m.name; };
  return MEMS().filter(m => memMatch(m, ui.ms) && (!q || [m.name, m.id, m.phone, m.card, m.email, m.telegram, m.idNo, branchName(memBranch(m)), main(m).tier, main(m).term, status(m)].join(' ').toLowerCase().includes(q))).sort((a, b) => String(val(a)).localeCompare(String(val(b))) * so.dir || a.name.localeCompare(b.name));
}
const memSel = () => { ui.msel = ui.msel || {}; return ui.msel; };
const memSelN = () => { const sel = memSel(); return S.members.filter(m => sel[m.id]).length; };
function memHead() {
  const so = ui.msort || { k: 'new', dir: -1 }, pg = pgSlice('members', memList()).list, sel = memSel(), n = pg.filter(m => sel[m.id]).length;
  return `<tr><th class="mt-cb" data-act="memSelAll"><input type="checkbox" aria-label="Select all on this page" data-act="memSelAll" ${pg.length && n === pg.length ? 'checked' : ''} ${pg.length ? '' : 'disabled'} data-ind="${n > 0 && n < pg.length ? 1 : 0}"></th>${MCOLS.map(([k, l, c]) => `<th class="${c || ''}"><button type="button" class="al-sort" data-act="msort" data-id="${k}">${l}<span>${so.k === k ? (so.dir > 0 ? '\u2191' : '\u2193') : '\u2195'}</span></button></th>`).join('')}<th class="right"><span class="sr-only">Actions</span></th></tr>`;
}
function memSelBar() {
  const n = memSelN(); if (!n || !can('member.delete')) return '';
  const pg = pgSlice('members', memList()).list, sel = memSel(), nPg = pg.filter(m => sel[m.id]).length;
  const cb = `<input type="checkbox" aria-label="Select all on this page" data-act="memSelAll" ${pg.length && nPg === pg.length ? 'checked' : ''} data-ind="${nPg > 0 && nPg < pg.length ? 1 : 0}">`;
  return `<div class="cs-hsel" role="status"><label class="cs-hsel-cb">${cb}</label><b>${n} selected</b><span class="cs-hsel-r">${gate('member.delete', `<button type="button" class="btn small cs-b-cancel" data-act="memDelSelAsk">${ico('trash')}Delete members (${n})</button>`)}</span></div>`;
}
const memTable = () => `<div class="cs-tw">${memSelBar()}<div class="table-wrap"><table class="mt ${can('member.delete') ? '' : 'nosel'}"><thead id="mhead">${memHead()}</thead><tbody id="mrows">${memberRows()}</tbody></table></div></div><div id="mfoot">${pgFoot('members')}</div>`;
const memBulk = () => { const n = 0; return n ? gate('member.delete', `<button type="button" class="btn small danger-o" data-act="memDelSelAsk">${ico('trash')}Delete (${n})</button>`) : ''; };
function memSync() { document.querySelectorAll('#mhead input[data-ind], #mtable .cs-hsel input[data-ind]').forEach(i => { i.indeterminate = i.dataset.ind === '1'; }); }
function memRefresh() { const t = $('#mtable'); if (t) t.innerHTML = memTable(); const b = $('#mbulk'); if (b) b.innerHTML = memBulk(); memSync(); }
function memberRows() {
  const sel = memSel(), mp = lastPayMap();
  return pgSlice('members', memList()).list.map(m => { const e = main(m);
    return `<tr class="click ${sel[m.id] ? 'sel' : ''}" data-act="${can('member.delete') ? 'memManage' : 'memProfile'}" data-id="${m.id}"><td class="mt-cb" data-act="memSel" data-id="${m.id}"><input type="checkbox" aria-label="Select ${esc(m.name)}" data-act="memSel" data-id="${m.id}" ${sel[m.id] ? 'checked' : ''}></td><td><div class="who">${avatar(m)}<div><div class="b">${esc(m.name)}</div><div class="muted sm">${m.id}</div></div></div></td><td class="hide-sm">${memContact(m) ? esc(memContact(m)) : '<span class="muted">\u2014</span>'}<div class="muted sm">${m.idNo ? 'ID ' + esc(m.idNo) : 'No ID on file'}</div></td><td>${esc(m.phone || '\u2014')}</td><td class="hide-sm"><span class="mono">${esc(m.card || '\u2014')}</span><div class="muted sm">${esc(branchName(memBranch(m)))}</div></td><td>${esc(e.tier)}<div class="muted sm">${e.term}</div></td><td class="hide-sm">${famText(m)}</td><td class="hide-sm">${payText(payOf(m, mp))}</td>
    <td class="hide-sm">${m.joined ? show(m.joined) : '<span class="muted">\u2014</span>'}</td><td class="hide-sm">${show(e.expiry)}<div class="muted sm">${leftText(m)}</div></td><td>${badge(status(m))}</td>
    <td class="right"><span class="row-actions" style="justify-content:flex-end">${can('member.delete') ? gate('member.edit', `<button class="btn small" data-act="memManage" data-id="${m.id}">${ico('sliders')}Manage</button>`) + gate('member.delete', ia('memDelAsk', m.id, 'trash', 'Delete ' + m.name, 'dng')) : ia('memProfile', m.id, 'eye', 'View profile \u00b7 ' + m.name)}</span></td></tr>`; }).join('') || '<tr><td colspan="12" class="empty">No members match.</td></tr>';
}

/* ---------- classes ---------- */
const pad2 = n => String(n).padStart(2, '0');
const toMin = t => { const a = String(t || '0:0').split(':'); return (+a[0]) * 60 + (+a[1] || 0); };
const fromMin = n => pad2(Math.floor(n / 60) % 24) + ':' + pad2(n % 60);
const mondayOf = iso => { const g = new Date(iso + 'T00:00:00').getDay(); return addDays(iso, g === 0 ? -6 : 1 - g); };
const dayName = iso => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(iso + 'T00:00:00').getDay()];
const sEnd = s => fromMin(toMin(s.time) + (s.minutes || 60));

/* Class time log: a member's learning period (check-in to check-out) is recorded on the session, only once they tap in at the gate */
const sStart = s => new Date(s.date + 'T' + s.time + ':00').getTime();
const sEndMs = s => sStart(s) + (s.minutes || 60) * 60000;
function classIn(m, nowIso) {
  const t = new Date(nowIso).getTime();
  S.sessions.forEach(s => {
    if (s.cancelled || !s.booked.includes(m.id) || (s.log && s.log[m.id])) return;
    if (t < sStart(s) - 30 * 60000 || t > sEndMs(s)) return;   // from 30 min before the start until the end of the class
    (s.log = s.log || {})[m.id] = { in: nowIso, out: null }; if (!s.att[m.id]) s.att[m.id] = 'present';
  });
}
function classOut(m, nowIso) {
  const t = new Date(nowIso).getTime();
  S.sessions.forEach(s => { const l = s.log && s.log[m.id]; if (l && !l.out && new Date(l.in).getTime() > t - 12 * 3600000) l.out = nowIso; });
}
function seedClassLogs() {
  if (S.logSeedV === 1) return; S.logSeedV = 1; const now = Date.now();
  const h = str => { let x = 0; for (const c of str) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  S.sessions.forEach(s => {
    s.log = s.log || {}; if (s.cancelled) return; const st = sStart(s), en = sEndMs(s); if (st > now) return;
    s.booked.forEach(mid => { const r = h(s.id + mid); if (r % 10 > 7) return;   // about 1 in 5 never taps in
      const inT = Math.min(st + ((r % 19) - 12) * 60000, now - 60000), outT = now >= en ? en - ((r >> 3) % 9) * 60000 : null;
      s.log[mid] = { in: new Date(inT).toISOString(), out: outT ? new Date(outT).toISOString() : null }; if (!s.att[mid]) s.att[mid] = 'present'; });
  });
}
seedClassLogs();
const sStatus = s => {
  if (s.cancelled) return ['CANCELLED_BY_CLUB', 'red'];
  const a = new Date(s.date + 'T' + s.time).getTime(), b = a + (s.minutes || 60) * 60000, now = Date.now();
  if (now > b) return ['COMPLETED', 'grey']; if (now >= a) return ['IN PROGRESS', 'blue'];
  return ['SCHEDULED', 'green'];
};
const CANCEL_REASONS = ['Instructor ill', 'Scheduling conflict', 'Weather', 'Insufficient participants', 'Other'];
const sPill = s => { const [l, t] = sStatus(s); return `<span class="cs-st ${t}">${l}</span>`; };
const isActive = u => String(u.status || '').toUpperCase() === 'ACTIVE';
const activeCoaches = () => [...new Set(S.users.filter(u => u.role === 'coach' && isActive(u)).map(u => u.name))];
const coachOff = s => { const u = S.users.find(x => x.role === 'coach' && x.name === s.coach); return !u || !isActive(u); };
/* class form: branches the user may create in, and the rooms / coaches / plans that belong to the chosen branch */
const classBranches = () => S.branches.filter(b => !myBranch() || b.id === myBranch());
const branchCoaches = bid => [...new Set(S.users.filter(u => u.role === 'coach' && isActive(u) && (!bid || !u.branch || u.branch === bid)).map(u => u.name))];
const classRooms = bid => [...new Set(S.branches.filter(b => bid ? b.id === bid : (!myBranch() || b.id === myBranch())).flatMap(b => b.rooms.filter(r => r.state !== 'maintenance').map(r => r.name)))];
const roomFind = name => { for (const b of S.branches) { const r = b.rooms.find(x => x.name === name); if (r) return r; } return null; };
const roomUnl = name => { const r = roomFind(name); return !!r && r.max == null; };
const roomMax = name => { for (const b of S.branches) { const r = b.rooms.find(x => x.name === name); if (r) return +r.max || 0; } return 0; };
const cwk = () => ui.cwk || (ui.cwk = mondayOf(TODAY));
const classScope = () => S.sessions.filter(s => (S.role !== 'coach' || s.coach === RBAC.ROLES.coach.user) && sInScope(s));
const weekAll = () => { const w = cwk(), e = addDays(w, 6); return classScope().filter(s => s.date >= w && s.date <= e); };
/* Coach "My classes": status chips + card view (see classList / classCardsHtml) */
const CCHIPS = [['all', 'All'], ['scheduled', 'Scheduled'], ['active', 'In progress'], ['completed', 'Completed'], ['cancelled', 'Cancelled by club']];
const chipOf = s => { const st = sStatus(s)[0]; return { all: true, scheduled: st === 'SCHEDULED', active: st === 'IN PROGRESS', completed: st === 'COMPLETED', cancelled: st === 'CANCELLED_BY_CLUB' }; };
const classBase = () => { const q = (ui.cq || '').trim().toLowerCase();
  return weekAll().filter(s => (!q || (s.title + ' ' + s.coach + ' ' + s.loc).toLowerCase().includes(q)) && (!ui.ccoach || s.coach === ui.ccoach) && (!ui.ctype || s.type === ui.ctype)); };
const chipBar = () => { const base = classBase(), cur = ui.cchip || 'all';
  return `<div class="cs-chips" role="group" aria-label="Filter by status">${CCHIPS.map(([k, l]) => { const n = base.filter(s => chipOf(s)[k]).length;
    return `<button type="button" class="cs-chip ${cur === k ? 'on' : ''}" aria-pressed="${cur === k}" data-act="cchip" data-id="${k}">${l}<b>${n}</b></button>`; }).join('')}</div>`; };
const planTags = s => { const all = S.tiers.filter(t => tierAt(t, roomBranch(s.loc))).map(t => t.name), p = (s.plans || []).filter(n => all.includes(n)); if (!p.length || p.length >= all.length) return '<div class="cs-pl"><span class="cs-pt all">All plans</span></div>'; return '<div class="cs-pl">' + p.map(n => '<span class="cs-pt">' + esc(n) + '</span>').join('') + '</div>'; };
const csRange = s => { const ser = seriesOf(s), a = ser[0].date, b = ser[ser.length - 1].date; return show(a) + ' \u2013 ' + show(b) + ' <small class="muted">\u00b7 ' + ser.length + (ser.length === 1 ? ' day' : ' days') + '</small>'; };
function classCardsHtml(list) {
  if (!list.length) return '<div class="cs-empty">No sessions match this week and filter.</div>';
  return `<div class="cs-cards">${list.map(s => { const n = s.booked.length, full = n >= s.cap, pct = Math.min(100, Math.round(n / s.cap * 100));
    return `<article class="cs-card ${s.cancelled ? 'cs-off' : ''}"><header><div><b>${esc(s.title)}</b><div class="muted sm">${esc(s.type)} \u00b7 ${esc(s.loc)}</div>${planTags(s)}</div>${sPill(s)}</header>
      <div class="cs-when">${ico('cal')}<span>${csRange(s)}</span></div><div class="cs-when">${ico('clock')}<span class="cs-mono">${s.time}\u2013${sEnd(s)}</span></div>
      <div class="cs-cap"><span class="${full ? 'cs-fullt' : ''}">${full ? 'FULL \u2022 ' : ''}${n}/${s.cap} booked</span><div class="bar ${full ? 'full' : ''}" role="progressbar" aria-valuenow="${n}" aria-valuemax="${s.cap}" aria-label="Capacity"><i style="width:${pct}%"></i></div></div>
      ${s.cancelled && s.cancelReason ? `<div class="muted sm">${esc(s.cancelReason)}</div>` : ''}${s.subFor ? `<div class="cs-sub">Substitute for ${esc(s.subFor)}</div>` : ''}
      <footer>${classActs(s)}</footer></article>`; }).join('')}</div>`;
}
/* the class list opens on IN PROGRESS only; picking "All statuses" (or any other status) overrides it */
const adminBase = () => { const q = (ui.cq || '').trim().toLowerCase();
  return weekAll().filter(s => (!q || (s.title + ' ' + s.coach + ' ' + s.loc).toLowerCase().includes(q)) && (!ui.ccoach || s.coach === ui.ccoach) && (!ui.ctype || s.type === ui.ctype)); };
const chipsHtml = () => S.role === 'coach' ? chipBar() : '';
const cStat = () => ui.cstatus === undefined ? '' : ui.cstatus;
/* list and card views show the most recently created class first (DESC by id); the calendar keeps each day in time order */
const sNum = s => +String(s.id).replace(/\D/g, '') || 0;
const byWhen = (a, b) => ui.cview === 'cal' ? (a.date + a.time).localeCompare(b.date + b.time) : (sNum(b) - sNum(a)) || (b.date + b.time).localeCompare(a.date + a.time);
const classList = () => {
  const q = (ui.cq || '').trim().toLowerCase();
  if (S.role === 'coach') return classBase().filter(s => chipOf(s)[ui.cchip || 'all']).sort(byWhen);
  return adminBase().filter(s => !cStat() || sStatus(s)[0] === cStat()).sort(byWhen);
};
const capCell = s => { const n = s.booked.length, full = n >= s.cap, pct = Math.min(100, Math.round(n / s.cap * 100));
  return `<div class="cs-cap"><span class="${full ? 'cs-fullt' : ''}">${full ? 'FULL \u2022 ' : ''}${n}/${s.cap}${s.waitlist ? ' \u2022 ' + s.waitlist + ' Waitlist' : ''}</span><div class="bar ${full ? 'full' : ''}" role="progressbar" aria-valuenow="${n}" aria-valuemax="${s.cap}" aria-label="Capacity"><i style="width:${pct}%"></i></div></div>`; };
const classActs = s => {
  const st = sStatus(s)[0], dead = st === 'CANCELLED_BY_CLUB' || st === 'COMPLETED', full = s.booked.length >= s.cap;
  return `<div class="cs-acts">${gateH('roster.view', ia('roster', s.id, 'users', 'Open roster'))}${gateH('roster.view', ia('attList', s.id, 'list', 'View attendance list (start to end date)'))}${gateH('class.manage', ia('classEdit', s.id, 'edit', 'Edit class', '', dead ? 'disabled' : ''))}${gateH('booking.create', ia('book', s.id, 'userplus', 'Book member', '', dead || full || coachOff(s) ? 'disabled' : ''))}${gateH('class.manage', ia('subAsk', s.id, 'swap', 'Assign substitute coach', '', dead ? 'disabled' : ''))}${gateH('class.manage', ia('cancelAsk', s.id, 'ban', 'Cancel session', 'dng', dead ? 'disabled' : ''))}</div>`;
};
const PGI = { first: 'M18 17l-5-5 5-5 M11 17l-5-5 5-5', prev: 'M15 18l-6-6 6-6', next: 'M9 18l6-6-6-6', last: 'M6 17l5-5-5-5 M13 17l5-5-5-5', down: 'M6 9l6 6 6-6', check: 'M20 6L9 17l-5-5' };
const pgSvg = (p, sz) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p.split(' M').map((d, i) => `<path d="${i ? 'M' : ''}${d}"/>`).join('')}</svg>`;
function pagerHtml(o) {
  const btn = ([a, l, off]) => `<button type="button" class="pg-btn icon" aria-label="${l}" ${off ? 'disabled' : ''} data-act="${o.pg}" data-id="${a}" data-k="${o.key || ''}">${pgSvg(PGI[a], 16)}</button>`;
  return `<div class="pg-foot"><span>${o.left != null ? o.left : o.n ? 'Showing ' + (o.from + 1) + '\u2013' + o.to + ' of ' + o.n + ' ' + o.noun + '(s).' : 'No ' + o.noun + 's.'}</span>
    <div class="pg-grp" style="gap:24px"><div class="pg-grp"><span>Rows per page</span><div class="pg-rows" style="position:relative"><button type="button" class="pg-btn" aria-haspopup="menu" aria-expanded="${!!o.menu}" data-act="${o.mn}" data-k="${o.key || ''}"><span>${o.per}</span>${pgSvg(PGI.down, 14)}</button>
      ${o.menu ? `<div class="pg-pop" role="menu">${[5, 10, 20].map(n => `<button type="button" class="pg-pmi" role="menuitem" data-act="${o.pr}" data-id="${n}" data-k="${o.key || ''}"><span style="flex:1">${n}</span>${o.per === n ? pgSvg(PGI.check, 14) : ''}</button>`).join('')}</div>` : ''}</div></div>
      <span>Page ${o.page} of ${o.count}</span><div class="pg-grp" style="gap:4px">${[['first', 'First page', o.page <= 1], ['prev', 'Previous page', o.page <= 1], ['next', 'Next page', o.page >= o.count], ['last', 'Last page', o.page >= o.count]].map(btn).join('')}</div></div></div>`;
}
function pgState(k) { ui.pgs = ui.pgs || {}; return ui.pgs[k] || (ui.pgs[k] = { page: 1, per: k === 'shift' ? 5 : 10, menu: false }); }
function pgSlice(k, all) { const st = pgState(k), count = Math.max(1, Math.ceil(all.length / st.per)); st.page = Math.min(Math.max(1, st.page), count); const from = (st.page - 1) * st.per; return { st, count, from, list: all.slice(from, from + st.per) }; }
const pgReset = k => { pgState(k).page = 1; };
const PG_NOUN = { roster: 'member', members: 'member', users: 'user', promos: 'item', plans: 'plan', audit: 'event', access: 'event', freeze: 'request', fzpend: 'request', branches: 'branch', rooms: 'room', shift: 'receipt', pfact: 'event', pfbk: 'booking', pfinv: 'invoice' };
const pgList = k => k === 'shift' ? shiftList() : k === 'roster' ? rosterList(session(ui.rosterId) || { booked: [], att: {} }) : k === 'members' ? memList() : k === 'users' ? userList() : k === 'promos' ? promoList() : k === 'plans' ? planList() : k === 'access' ? accessList() : k === 'pfact' ? pfActList() : k === 'pfbk' ? pfBkList() : k === 'pfinv' ? pfInvList() : k === 'freeze' ? freezeApproved() : k === 'fzpend' ? freezePendList() : k === 'branches' ? branchList() : k === 'rooms' ? roomList() : auditSorted(auditList());
function pgFoot(k) { const all = pgList(k), p = pgSlice(k, all); return pagerHtml({ n: all.length, from: p.from, to: p.from + p.list.length, page: p.st.page, count: p.count, per: p.st.per, menu: p.st.menu, noun: PG_NOUN[k], left: k === 'members' ? memSelN() + ' of ' + all.length + ' row(s) selected.' : null, mn: 'pgMenu', pr: 'pgPer', pg: 'pgGo', key: k }); }
function pgRefresh(k) {
  if (k === 'members') { memRefresh(); return; }
  if (k === 'shift') { const r = $('#shbody'); if (r) r.innerHTML = shiftBody(); const f = $('#shpg'); if (f) f.innerHTML = pgFoot('shift'); return; }
  if (k === 'roster') { rosRefresh(); return; }
  if (k === 'users') { const r = $('#ubody'); if (r) r.innerHTML = usersBody(); const f = $('#upg'); if (f) f.innerHTML = pgFoot('users'); }
  else if (k === 'plans') { const r = $('#plbody'); if (r) { r.innerHTML = plansBody(); plSync(); } const f = $('#plpg'); if (f) f.innerHTML = ui.pview === 'card' ? '' : pgFoot('plans'); }
  else if (k === 'promos') { const r = $('#pbody'); if (r) r.innerHTML = promoBody(); const f = $('#ppg'); if (f) f.innerHTML = pgFoot('promos'); }
  else if (k === 'audit') { const b = $('#abody'); if (b) b.innerHTML = auditBody(); }
  else if (k === 'access') { const b = $('#xbody'); if (b) b.innerHTML = accessBody(); }
  else if (k === 'pfinv') { const b = $('#pfibody'); if (b) b.innerHTML = pfInvBody(); }
  else if (k === 'pfbk') { const b = $('#pfbbody'); if (b) b.innerHTML = pfBkBody(); }
  else if (k === 'pfact') { const b = $('#pfabody'); if (b) b.innerHTML = pfActBody(); }
  else if (k === 'freeze') { const b = $('#fzbody'); if (b) b.innerHTML = freezeBody(); }
  else if (k === 'branches') { const b = $('#bbody'); if (b) { b.innerHTML = branchBody(); bsSync(); } }
  else if (k === 'rooms') { const b = $('#rmbody'); if (b) { b.innerHTML = roomsBody(); rsSync(); } }
  else if (k === 'fzpend') { const b = $('#fzpbody'); if (b) b.innerHTML = freezePendBody(); }
}
const csel = () => ui.csel || (ui.csel = {});
const cselN = () => { const sel = csel(); return S.sessions.filter(x => sel[x.id]).length; };
function csSync() { document.querySelectorAll('#cbody th input[data-ind]').forEach(i => { i.indeterminate = i.dataset.ind === '1'; }); }
function classListHtml(all) {
  const per = ui.cper || 10, count = Math.max(1, Math.ceil(all.length / per)); ui.cpage = Math.min(Math.max(1, ui.cpage || 1), count);
  const from = (ui.cpage - 1) * per, list = all.slice(from, from + per);
  const sel = csel(), nPg = list.filter(x => sel[x.id]).length, nSel = cselN();
  const rows = list.map(s => `<tr class="${s.cancelled || coachOff(s) ? 'cs-off' : ''}${can('class.manage') ? ' click' : ''}${sel[s.id] ? ' sel' : ''}" ${can('class.manage') ? 'data-act="classEdit" data-id="' + s.id + '" title="Click to edit this class"' : ''}><td class="mt-cb" data-act="cSel" data-id="${s.id}"><input type="checkbox" aria-label="Select ${esc(s.title)}" data-act="cSel" data-id="${s.id}" ${sel[s.id] ? 'checked' : ''}></td><td class="nowrap"><div class="b">${show(s.date)}</div><div class="muted sm cs-mono">${s.time}\u2013${sEnd(s)}</div></td>
    <td><div class="b">${esc(s.title)}</div><div class="muted sm">${esc(s.type)}${s.cancelled && s.cancelReason ? ' \u00b7 ' + esc(s.cancelReason) : ''}</div>${planTags(s)}</td><td>${esc(s.loc)}</td>
    <td>${esc(s.coach)}${coachOff(s) ? '<div class="cs-sub">Coach inactive \u2014 assign a substitute</div>' : ''}${s.subFor ? `<div class="cs-sub">Substitute for ${esc(s.subFor)}</div>` : ''}</td><td>${capCell(s)}</td><td>${sPill(s)}</td><td class="cs-ta">${classActs(s)}</td></tr>`).join('')
    || '<tr><td colspan="8" class="empty">No sessions match this week and filters.</td></tr>';
  const nLive = cselLive().length;
  const selBar = nSel ? `<div class="cs-hsel" role="status"><label class="cs-hsel-cb"><input type="checkbox" aria-label="Select all on this page" data-act="cSelAll" ${list.length && nPg === list.length ? 'checked' : ''} data-ind="${nPg > 0 && nPg < list.length ? 1 : 0}"></label><b>${nSel} selected</b><span class="cs-hsel-r">${gateH('class.manage', `<button type="button" class="btn small cs-b-cancel" data-act="cSelCancelAsk" ${nLive ? '' : 'disabled'}>${ico('ban')}Cancel classes (${nLive})</button>`)}</span></div>` : '';
  return `<div class="cs-tw">${selBar}<div class="table-wrap"><table class="cs-table"><thead><tr><th class="mt-cb" data-act="cSelAll"><input type="checkbox" aria-label="Select all on this page" data-act="cSelAll" ${list.length && nPg === list.length ? 'checked' : ''} ${list.length ? '' : 'disabled'} data-ind="${nPg > 0 && nPg < list.length ? 1 : 0}"></th><th>Date &amp; time</th><th>Class</th><th>Room</th><th>Coach</th><th>Capacity</th><th>Status</th><th class="cs-ta"><span class="sr-only">Actions</span></th></tr></thead><tbody>${rows}</tbody></table></div></div>` + pagerHtml({ n: all.length, from, to: from + list.length, page: ui.cpage, count, per, menu: ui.cmenu, noun: 'session', mn: 'cMenu', pr: 'cPer', pg: 'cPg' });
}
function classCalHtml(list) {
  const cols = [0, 1, 2, 3, 4, 5, 6].map(i => { const d = addDays(cwk(), i), items = list.filter(s => s.date === d);
    return `<div class="cs-day ${d === TODAY ? 'today' : ''}"><div class="cs-dh"><span>${dayName(d)}</span><b>${+d.slice(8)}</b></div>${items.map(s => `<div class="cs-ev ${sStatus(s)[1]} ${s.cancelled ? 'cs-off' : ''}"><div class="cs-evt">${s.time}\u2013${sEnd(s)}</div><b>${esc(s.title)}</b><div class="muted sm">${esc(s.coach)} \u00b7 ${esc(s.loc)}</div><div class="cs-evf"><span>${s.booked.length}/${s.cap}</span>${sPill(s)}</div><div class="cs-eva">${classActs(s)}</div></div>`).join('') || '<div class="muted sm cs-none">No classes</div>'}</div>`; }).join('');
  return `<div class="cs-cal">${cols}</div>`;
}
const classBody = () => { const l = classList(); if (S.role === 'coach') return ui.cview === 'cal' ? classCalHtml(l) : classCardsHtml(l); return ui.cview === 'cal' ? classCalHtml(l) : classListHtml(l); };
function rosterList(s) {
  const q = (ui.rq || '').trim().toLowerCase(), so = ui.rsort || { k: 'n', dir: 1 }, ids = s.cancelled ? s.voided || [] : s.booked, rk = mid => (s.remarks && s.remarks[mid]) || '';
  const val = r => so.k === 'id' ? r.m.id : so.k === 'name' ? r.m.name : so.k === 'phone' ? (r.m.phone || '') : so.k === 'remark' ? rk(r.mid) : r.n;
  return ids.map((mid, i) => ({ mid, n: i + 1, m: member(mid) })).filter(r => r.m && (!q || [r.m.id, r.m.name, r.m.phone, rk(r.mid)].join(' ').toLowerCase().includes(q)))
    .sort((a, b) => so.k === 'n' ? (a.n - b.n) * so.dir : String(val(a)).localeCompare(String(val(b)), undefined, { numeric: true }) * so.dir || a.n - b.n);
}
function rosTable(s) {
  const so = ui.rsort || { k: 'n', dir: 1 }, all = rosterList(s), p = pgSlice('roster', all), canNote = can('attendance.mark') && !s.cancelled;
  const th = (k, l, c) => `<th class="${c || ''}"><button type="button" class="al-sort" data-act="rsort" data-id="${k}">${l}<span>${so.k === k ? (so.dir > 0 ? '\u2191' : '\u2193') : '\u2195'}</span></button></th>`;
  const rows = p.list.map((r, i) => { const m = r.m, key = s.id + '|' + r.mid, rk = (s.remarks && s.remarks[r.mid]) || '';
    const cell = canNote ? (ui.rkEdit === key ? `<input type="text" id="rkIn" class="rs-rk" data-remark="${key}" value="${esc(rk)}" maxlength="120" aria-label="Remark for ${esc(m.name)}" autocomplete="off">` : `<button type="button" class="rs-rkb" data-act="rkEdit" data-id="${key}" aria-label="Edit remark for ${esc(m.name)}"><span>${esc(rk)}</span>${ico('edit')}</button>`) : esc(rk);
    return `<tr><td class="rs-n">${p.from + i + 1}</td><td>${m.id}</td><td><div class="who">${avatar(m)}<div class="b">${esc(m.name)}</div></div></td><td>${esc(m.phone || '\u2014')}</td><td class="rs-rm">${cell}</td></tr>`; }).join('') || `<tr><td colspan="5" class="empty">${ui.rq ? 'No members match.' : 'Nobody booked yet.'}</td></tr>`;
  return `<div class="table-wrap"><table class="cs-table rs-table"><thead><tr>${th('n', '#', 'rs-n')}${th('id', 'Member ID')}${th('name', 'Name')}${th('phone', 'Phone')}${th('remark', 'Remark')}</tr></thead><tbody>${rows}</tbody></table></div>${pgFoot('roster')}`;
}
function rosRefresh() { const t = $('#rtable'), s = session(ui.rosterId); if (t && s) t.innerHTML = rosTable(s); }
function saveRemark(sid, mid, v) { const x = session(sid); if (!x || !can('attendance.mark')) return; x.remarks = x.remarks || {}; v = String(v).trim().slice(0, 120); if (v) x.remarks[mid] = v; else delete x.remarks[mid]; save(); }
/* ---------- Attendance list: every day of a class, from its start date to its end date ---------- */
function seriesOf(s) {
  const same = x => s.series ? x.series === s.series : (!x.series && x.title === s.title && x.time === s.time && x.loc === s.loc && (x.minutes || 60) === (s.minutes || 60));
  const list = S.sessions.filter(same).sort((p, q) => p.date.localeCompare(q.date));
  return list.length ? list : [s];
}
const hmOf = ms => { const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
function attPeople(s, ser) {
  const q = (ui.atq || '').trim().toLowerCase();
  return [...new Set([...(s.cancelled ? s.voided || [] : s.booked), ...ser.flatMap(x => x.booked)])].map(member).filter(m => m && (!q || [m.id, m.name, m.phone].join(' ').toLowerCase().includes(q)));
}
function attTable(s) {
  const ser = seriesOf(s), canMark = can('attendance.mark'), needM = RBAC.needAction('attendance.mark'), ppl = attPeople(s, ser);
  const cell = (x, m) => {
    const d = show(x.date);
    if (x.cancelled) return `<td class="at-c"><span class="at off" title="${esc(d + ' \u00b7 Cancelled')}">\u2013</span></td>`;
    if (!x.booked.includes(m.id)) return `<td class="at-c"><span class="at na" title="${esc(d + ' \u00b7 Not booked')}">\u00b7</span></td>`;
    const v = x.att[m.id], l = x.log && x.log[m.id], fut = x.date > TODAY, lab = v === 'present' ? 'Present' : v === 'noshow' ? 'No-show' : 'Not marked';
    const tip = d + ' \u00b7 ' + lab + (l ? ' \u00b7 ' + hmOf(new Date(l.in).getTime()) + (l.out ? '\u2013' + hmOf(new Date(l.out).getTime()) : '') : '') + (fut ? ' \u00b7 Not started yet' : '');
    return `<td class="at-c"><button type="button" class="at ${v === 'present' ? 'ok' : v === 'noshow' ? 'no' : ''}" data-act="attendCell" data-id="${x.id}|${m.id}" title="${esc(canMark ? tip : needM)}" aria-label="${esc(m.name + ', ' + tip)}" ${!canMark || fut ? 'disabled' : ''}>${v === 'present' ? ico('check') : v === 'noshow' ? ico('x') : ''}</button></td>`;
  };
  const rows = ppl.map((m, i) => { const due = ser.filter(x => x.booked.includes(m.id) && !x.cancelled && x.date <= TODAY), pr = due.filter(x => x.att[m.id] === 'present').length;
    return `<tr><td class="rs-n">${i + 1}</td><td class="at-m">${m.id}</td><td><div class="who">${avatar(m)}<div class="b">${esc(m.name)}</div></div></td>${ser.map(x => cell(x, m)).join('')}<td class="cs-ta"><b>${pr}</b><span class="muted"> / ${due.length}</span></td></tr>`; }).join('') || `<tr><td colspan="${4 + ser.length}" class="empty">${ui.atq ? 'No members match.' : 'Nobody booked yet.'}</td></tr>`;
  const heads = ser.map(x => `<th class="at-h${x.id === s.id ? ' cur' : ''}${x.date === TODAY ? ' tod' : ''}${x.cancelled ? ' off' : ''}" title="${esc(show(x.date) + ' \u00b7 ' + x.time + '\u2013' + sEnd(x) + (x.cancelled ? ' \u00b7 Cancelled' : ''))}"><b>${dayName(x.date)}</b><span>${show(x.date).slice(0, 6)}</span>${x.date === TODAY ? '<em>Today</em>' : ''}</th>`).join('');
  return `<div class="table-wrap at-wrap"><table class="cs-table at-table"><thead><tr><th class="rs-n">#</th><th>Member ID</th><th>Name</th>${heads}<th class="cs-ta">Attended</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function attRefresh() { const t = $('#atable'), s = session(ui.attId); if (t && s) t.innerHTML = attTable(s); }
const DOW_L = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
function attPage(s) {
  const ser = seriesOf(s), first = ser[0].date, last = ser[ser.length - 1].date, held = ser.filter(x => !x.cancelled && x.date <= TODAY);
  const slots = held.reduce((n, x) => n + x.booked.length, 0), pres = held.reduce((n, x) => n + Object.entries(x.att).filter(([id, v]) => v === 'present' && x.booked.includes(id)).length, 0);
  const people = new Set(ser.flatMap(x => x.booked)).size, dow = [...new Set(ser.map(x => new Date(x.date + 'T00:00:00').getDay()))].sort((p, q) => (p || 7) - (q || 7));
  return `<div class="page-head"><div><button class="btn small" data-act="rosterBack">${ico('left')}Back to classes</button><h2 style="margin-top:10px">${esc(s.title)} \u00b7 Attendance</h2><p class="muted">${first === last ? show(first) : show(first) + ' \u2013 ' + show(last)} \u00b7 ${first === last ? 'One day' : 'Every ' + dow.map(d => DOW_L[d]).join(', ')} \u00b7 ${s.time}\u2013${sEnd(s)} \u00b7 ${esc(s.loc)} \u00b7 Coach ${esc(s.coach)}</p></div>
    <div class="row-actions">${gateH('roster.view', `<button class="btn" data-act="roster" data-id="${s.id}">${ico('users')}Open roster</button>`)}</div></div>
  <div class="grid g4">${kpi('Course days', ser.length, held.length + ' held so far \u00b7 ' + (first === last ? show(first) : show(first).slice(0, 6) + ' \u2013 ' + show(last).slice(0, 6)))}${kpi('Members', people, 'booked on any day')}${kpi('Present marks', pres, 'across held days')}${kpi('Attendance rate', slots ? Math.round(pres / slots * 100) + '%' : '\u2014', 'present of booked seats')}</div>
  <div class="card" style="margin-top:16px"><div class="toolbar mb-bar"><div class="mb-search">${ico('search')}<input type="search" id="atq" placeholder="Search member, phone" aria-label="Search attendance list" autocomplete="off" spellcheck="false" value="${esc(ui.atq || '')}"></div></div>
  <div class="at-lg muted sm">Click a day to mark it: present, then no-show, then clear. Days that have not started are locked. Hover a day for the check-in time.</div>
  <div id="atable">${attTable(s)}</div></div>`;
}
function rosterPage(s) {
  const n = s.booked.length, full = n >= s.cap, vals = Object.values(s.att), pres = vals.filter(x => x === 'present').length, nos = vals.filter(x => x === 'noshow').length, pct = Math.min(100, Math.round(n / s.cap * 100));
  const dead = sStatus(s)[0] === 'CANCELLED_BY_CLUB' || sStatus(s)[0] === 'COMPLETED';
  return `<div class="page-head"><div><button class="btn small" data-act="rosterBack">${ico('left')}Back to classes</button><h2 style="margin-top:10px">${esc(s.title)} \u00b7 Roster</h2><p class="muted">${show(s.date)} \u00b7 ${s.time}\u2013${sEnd(s)} \u00b7 ${esc(s.loc)} \u00b7 Coach ${esc(s.coach)}${s.subFor ? ' (substitute for ' + esc(s.subFor) + ')' : ''}</p></div>
    <div class="row-actions">${sPill(s)}${gateH('booking.create', `<button class="btn primary" data-act="book" data-id="${s.id}" ${dead || full ? 'disabled' : ''}>${ico('plus')}Book member</button>`)}</div></div>
  <div class="grid g4">${kpi('Booked seats', n + ' / ' + s.cap, full ? 'class is full' : (s.cap - n) + ' spots left')}${kpi('Present', pres, 'marked present')}${kpi('No-shows', nos, 'marked no-show')}${kpi('Waitlist', s.waitlist || 0, 'waiting for a spot')}</div>
  <div class="card" style="margin-top:16px"><div class="cs-tool"><div style="flex:1;min-width:220px"><div class="sm" style="display:flex;justify-content:space-between"><b>${n} / ${s.cap} booked</b>${full ? badge('FULL') : '<span class="muted">' + (s.cap - n) + ' spots left</span>'}</div><div class="bar ${full ? 'full' : ''}" style="margin-top:6px" role="progressbar" aria-valuenow="${n}" aria-valuemax="${s.cap}" aria-label="Capacity"><i style="width:${pct}%"></i></div></div></div>
  <div class="toolbar mb-bar"><div class="mb-search">${ico('search')}<input type="search" id="rq" placeholder="Search member, phone, remark" aria-label="Search roster" autocomplete="off" spellcheck="false" value="${esc(ui.rq || '')}"></div></div>
  <div id="rtable">${rosTable(s)}</div></div>`;
}
function tabClasses() {
  if (ui.attId) { const as = session(ui.attId); if (as) return attPage(as); ui.attId = null; }
  if (ui.rosterId) { const rs = session(ui.rosterId); if (rs) return rosterPage(rs); ui.rosterId = null; }
  const all = weekAll(), live = all.filter(s => !s.cancelled), seats = live.reduce((n, s) => n + s.cap, 0), taken = live.reduce((n, s) => n + s.booked.length, 0);
  const w = cwk(), label = show(w).slice(0, 6) + ' \u2013 ' + show(addDays(w, 6)), coaches = activeCoaches();
  const own = S.role === 'coach';
  const wkStats = x => { const e = addDays(x, 6), a2 = classScope().filter(s => s.date >= x && s.date <= e), l = a2.filter(s => !s.cancelled), sc = l.reduce((n, s) => n + s.cap, 0), tk = l.reduce((n, s) => n + s.booked.length, 0); return { n: l.length, tk, sc, open: sc - tk, rate: sc ? tk / sc * 100 : 0, can: a2.length - l.length }; };
  const cur = wkStats(cwk()), prv = wkStats(addDays(cwk(), -7));
  const dl = (c, p, good, unit) => { if (!prv.n && !prv.can) return ''; const d = Math.round((c - p) * 10) / 10, tone = d === 0 ? 'nu' : ((d > 0) === good ? 'ok' : 'bad'); return '<span class="ck-d ' + tone + '" title="Compared with the previous week">' + (d === 0 ? '' : ico('trend')) + (d > 0 ? '+' : d < 0 ? '\u2212' : '') + Math.abs(d) + (unit || '') + '</span>'; };
  const ckTile = (icon, tone, title, v, sub, d) => '<div class="ck"><div class="ck-h"><span class="ck-i ' + tone + '">' + ico(icon) + '</span><b>' + title + '</b></div><div class="ck-v">' + v + '</div><div class="ck-f"><span class="ck-s">' + sub + '</span>' + d + '</div></div>';
  const ckStrip = '<div class="ck-strip">' + ckTile('cal', 'amber', 'Sessions', cur.n, 'scheduled', dl(cur.n, prv.n, true)) + ckTile('users', 'green', 'Booked seats', cur.tk + ' / ' + cur.sc, 'across the week', dl(cur.tk, prv.tk, true)) + ckTile('trend', 'violet', 'Fill rate', cur.sc ? Math.round(cur.rate) + '%' : '\u2014', 'average capacity used', dl(Math.round(cur.rate), Math.round(prv.rate), true, '%')) + ckTile('check', 'blue', 'Open seats', cur.open, 'still available', dl(cur.open, prv.open, true)) + ckTile('alert', 'red', 'Cancelled', cur.can, 'by the club', dl(cur.can, prv.can, false)) + '</div>';
  return `<div class="page-head"><div><h2>${own ? 'My classes' : 'Classes'}</h2><p class="muted">${own ? 'Your own sessions \u2014 open a roster to mark attendance.' : 'Schedule classes and courts, manage coaches and watch capacity. Capacity is enforced on every booking.'}</p></div>
    <div class="row-actions">${S.role === 'admin' ? '' : gateH('booking.create', `<button class="btn" data-act="quickBook">${ico('cal')}Quick book</button>`)}${gateH('class.manage', `<button class="btn primary" data-act="classNew">${ico('plus')}Create class</button>`)}</div></div>
  ${ckStrip}
  <div class="card" style="margin-top:16px"><div class="cs-tool"><div class="cs-wk"><button class="icon-btn bd" data-act="cwk" data-id="-1" aria-label="Previous week">${ico('left')}</button><button class="btn small" data-act="cwk" data-id="0">Today</button><button class="icon-btn bd" data-act="cwk" data-id="1" aria-label="Next week">${ico('right')}</button><b class="cs-wl">${esc(label)}</b></div>
    <div class="cs-fl"><div class="cs-q"><span>${ico('search')}</span><input type="search" id="cq" placeholder="Search class, coach, room" aria-label="Search sessions" value="${esc(ui.cq || '')}"></div>
    ${own ? '' : `<select id="ccoach" aria-label="Coach"><option value="">All coaches</option>${coaches.map(c => `<option ${ui.ccoach === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>`}
    ${own ? '' : `<select id="cstatus" aria-label="Status"><option value="">All statuses</option>${['SCHEDULED', 'IN PROGRESS', 'COMPLETED', 'CANCELLED_BY_CLUB'].map(c => `<option value="${c}" ${cStat() === c ? 'selected' : ''}>${c}</option>`).join('')}</select>`}
    <select id="ctype" aria-label="Type"><option value="">Classes &amp; courts</option><option ${ui.ctype === 'Class' ? 'selected' : ''} value="Class">Classes</option><option ${ui.ctype === 'Court' ? 'selected' : ''} value="Court">Courts</option></select>
    <div class="cs-seg" role="group" aria-label="View">${(own ? [['card', 'Card', 'list'], ['cal', 'Calendar', 'cal']] : [['list', 'List', 'list'], ['cal', 'Calendar', 'cal']]).map(v => `<button type="button" class="${(ui.cview || (own ? 'card' : 'list')) === v[0] ? 'on' : ''}" aria-pressed="${(ui.cview || (own ? 'card' : 'list')) === v[0]}" data-act="cview" data-id="${v[0]}">${ico(v[2])}${v[1]}</button>`).join('')}</div></div></div>
    ${own ? `<div class="cs-chipbar" id="cchips">${chipBar()}</div>` : ''}<div id="cbody">${classBody()}</div></div>`;
}
/* create-class drawer */
const blankClass = () => { const bid = myBranch() || primaryBranch().id; return ({ branch: bid, title: '', type: 'Class', coach: branchCoaches(bid)[0] || '', date: addDays(TODAY, 1), endDate: addDays(TODAY, 1), start: '09:00', end: '10:00', room: classRooms(bid)[0] || '', cap: '15', recur: false, days: [1, 3, 5], weeks: '4', plans: S.tiers.filter(t => tierAt(t, bid)).map(t => t.name) }); };
function classOcc(c) {
  if (!c.date) return []; if (!c.recur) return [c.date];
  const out = [], end = c.endDate || c.date; if (end < c.date) return [];
  for (let i = 0; i <= 180; i++) { const d = addDays(c.date, i); if (d > end) break; if (c.days.includes(new Date(d + 'T00:00:00').getDay())) out.push(d); } return out;
}
const classConf = (c, occ, ignoreId) => {
  const a = toMin(c.start), b = toMin(c.end), out = []; if (!(b > a)) return out;
  occ.forEach(d => S.sessions.forEach(x => {
    if (x.cancelled || x.id === ignoreId || x.date !== d) return;
    const xa = toMin(x.time), xb = xa + (x.minutes || 60); if (!(a < xb && b > xa)) return;
    if (c.coach && x.coach === c.coach) out.push({ d, x, what: `Coach ${c.coach} is already teaching ${x.title}` });
    else if (c.room && x.loc === c.room) out.push({ d, x, what: `${c.room} is already booked for ${x.title}` });
  })); return out;
};
function rerenderDrawer() {
  const root = $('#drawerRoot'), b = root.querySelector('.dl-body'), y = b ? b.scrollTop : 0, a = document.activeElement, k = a && a.dataset ? a.dataset.cf : null;
  root.classList.add('still'); root.innerHTML = dClass();
  const n = root.querySelector('.dl-body'); if (n) n.scrollTop = y;
  if (k) { const f = root.querySelector('[data-cf="' + k + '"]'); if (f) f.focus(); }
}
/* a new class opens pre-filled with a realistic sample (the next one each time), using a coach and room that are free */
const CLASS_SAMPLES = [
  { title: 'Morning HIIT', type: 'Class', start: '06:30', end: '07:30', cap: 20, days: [1, 3, 5], room: /gym|floor/i },
  { title: 'Pilates Core', type: 'Class', start: '09:00', end: '10:00', cap: 15, days: [2, 4], room: /studio/i },
  { title: 'Evening Yoga Flow', type: 'Class', start: '18:00', end: '19:00', cap: 15, days: [1, 3], room: /studio/i },
  { title: 'Junior Tennis Clinic', type: 'Court', start: '16:00', end: '17:00', cap: 4, days: [6], room: /court/i },
  { title: 'Aqua Aerobics', type: 'Class', start: '07:30', end: '08:15', cap: 12, days: [2, 4], room: /pool|swim/i },
  { title: 'Weekend Boot Camp', type: 'Class', start: '08:00', end: '09:00', cap: 25, days: [6, 0], room: /gym|floor/i }
];
function applyClassSample(c) {
  const sp = CLASS_SAMPLES[(ui.sampleI = ((ui.sampleI || 0) + 1)) % CLASS_SAMPLES.length], rooms = classRooms(c.branch), coaches = branchCoaches(c.branch);
  const date = addDays(TODAY, 1);
  Object.assign(c, { title: sp.title, type: sp.type, start: sp.start, end: sp.end, date, endDate: addDays(date, 13), recur: true, days: sp.days.slice() });
  const pool = rooms.filter(r => sp.room.test(r)), roomList = pool.length ? pool : rooms;
  if (sp.type === 'Court') { const ok = S.tiers.filter(t => t.courts && tierAt(t, c.branch)).map(t => t.name); c.plans = ok.length ? ok : c.plans; }
  else c.plans = S.tiers.filter(t => tierAt(t, c.branch)).map(t => t.name);
  let pick = null;
  for (const r of roomList) for (const co of coaches) { if (!pick && !classConf({ ...c, room: r, coach: co }, classOcc(c), null).length) pick = [r, co]; }
  c.room = (pick ? pick[0] : roomList[0]) || ''; c.coach = (pick ? pick[1] : coaches[0]) || '';
  const mx = roomMax(c.room); c.cap = String(mx > 0 ? Math.min(sp.cap, mx) : sp.cap);
  return c;
}
function dClass() {
  const c = ui.cf, ed = !!c.editId, ses = ed ? session(c.editId) : null, occ = classOcc(c), conf = classConf(c, occ, c.editId), rooms = classRooms(c.branch), coaches = branchCoaches(c.branch), brs = classBranches();
  const sel = (k, items) => `<select data-cf="${k}">${items.map(i => `<option ${String(c[k]) === String(Array.isArray(i) ? i[0] : i) ? 'selected' : ''} value="${esc(Array.isArray(i) ? i[0] : i)}">${esc(Array.isArray(i) ? i[1] : i)}</option>`).join('')}</select>`;
  const fld = (label, inner) => `<label class="cs-f"><span>${label}</span>${inner}</label>`;
  const banner = conf.length ? `<div class="cs-conf" role="alert"><span>${ico('alert')}</span><div><b>Scheduling conflict${conf.length > 1 ? 's' : ''} detected</b>${conf.slice(0, 3).map(x => `<div>${esc(x.what)} on <b>${show(x.d)}</b> (${x.x.time}\u2013${sEnd(x.x)}, ${esc(x.x.loc)}).</div>`).join('')}${conf.length > 3 ? `<div>+ ${conf.length - 3} more conflicts.</div>` : ''}<div class="sm">Change the coach, room or time to continue.</div></div></div>`
    : (c.coach && c.room && occ.length && toMin(c.end) > toMin(c.start) ? `<div class="cs-ok" role="status">${ico('check')}<span>No conflicts for ${occ.length} session${occ.length === 1 ? '' : 's'}: coach and room are free.</span></div>` : '');
  const chip = t => { const on = c.plans.includes(t.name); return `<button type="button" class="cs-pc ${on ? 'on' : ''}" aria-pressed="${on}" data-act="cfPlan" data-id="${esc(t.name)}">${on ? ico('tick') : ''}${esc(t.name)}</button>`; };
  const days = [['Mon', 1], ['Tue', 2], ['Wed', 3], ['Thu', 4], ['Fri', 5], ['Sat', 6], ['Sun', 0]].map(([l, v]) => `<button type="button" class="${c.days.includes(v) ? 'on' : ''}" aria-pressed="${c.days.includes(v)}" data-act="cfDay" data-id="${v}">${l}</button>`).join('');
  const first = occ[0] ? show(occ[0]) : 'the selected date', rmx = roomMax(c.room), overCap = rmx > 0 && +c.cap > rmx;
  return `<div class="scrim dscrim" data-act="closeDrawer"></div><aside class="drawer-right cs-drawer" role="dialog" aria-modal="true" aria-label="${ed ? 'Edit class' : 'Create class'}">
    <header class="dl-head"><div class="dl-ti"><span class="dl-ic">${ico('cal')}</span><div><h2>${ed ? 'Edit class' : 'Create class'}</h2><p class="muted sm">${ed ? 'Change the schedule, room, coach or capacity. Booked members keep their bookings. Conflicts are checked automatically.' : 'Creates the class ready for booking in one step. Conflicts are checked automatically.'}</p></div></div><button class="icon-btn" data-act="closeDrawer" aria-label="Close">${ico('x')}</button></header>
    <form class="dl-form" data-form="class" autocomplete="off"><div class="dl-body cs-db">
      <div class="cs-sec">Class details</div>
      <div class="cs-g2">${fld('Class name', `<input type="text" data-cf="title" value="${esc(c.title)}" placeholder="e.g. Morning HIIT, Pilates Core" maxlength="40">`)}${fld('Assigned coach', coaches.length ? sel('coach', coaches) : '<select disabled><option>No active coaches</option></select><small class="muted">Add or activate a coach in User &amp; access.</small>')}</div>
      <div class="cs-sec">When &amp; where</div>
      <div class="cs-g2">${fld(ed ? 'Date' : 'Start date', `<input type="date" data-cf="date" value="${c.date}">`)}${ed ? '' : fld('End date', `<input type="date" data-cf="endDate" value="${c.endDate || c.date}" min="${c.date}">`)}</div>
      <div class="cs-g2">${fld('Start time', `<input type="time" data-cf="start" value="${c.start}">`)}${fld('End time', `<input type="time" data-cf="end" value="${c.end}">`)}</div>
      <div class="muted cs-s">The class moves to COMPLETED automatically after its end time.</div>
      ${fld('Branch', ed ? `<select disabled><option>${esc(branchName(c.branch))}</option></select><small class="muted">A class stays in its branch.</small>` : brs.length > 1 ? sel('branch', brs.map(b => [b.id, b.name])) : `<select disabled><option>${esc((brs[0] || {}).name || '\u2014')}</option></select>`)}
      <div class="cs-g2">${fld('Room / studio', sel('room', rooms.map(n => [n, n + (roomUnl(n) ? ' \u00b7 Unlimited' : roomMax(n) ? ' \u00b7 max ' + roomMax(n) : '')])) + (roomUnl(c.room) ? '<small class="cs-unl">' + ico('tick') + 'Unlimited room: no capacity limit</small>' : ''))}${fld('Capacity (max spots)', `<input type="number" data-cf="cap" min="${ses ? Math.max(1, ses.booked.length) : 1}" ${rmx ? 'max="' + rmx + '"' : ''} class="${overCap ? 'invalid' : ''}" value="${esc(c.cap)}"><small class="${overCap ? 'cs-bad' : 'muted'}">${rmx ? esc(c.room) + ' holds up to ' + rmx + (overCap ? ' \u2014 capacity can\u2019t exceed this' : '') : (roomUnl(c.room) ? esc(c.room) + ' is an unlimited room \u2014 set any class capacity you need' : 'No room capacity set')}</small>`)}</div>
      <div class="cs-swr" ${ed ? 'hidden' : ''}><div><b>Repeat weekly</b><div class="muted cs-s">Create the same session on several days.</div></div><label class="sw2"><input type="checkbox" role="switch" data-act="cfRecur" ${c.recur ? 'checked' : ''} aria-label="Repeat weekly"><i></i></label></div>
      ${c.recur ? `<div class="cs-f"><span>Repeat on</span><div class="cs-days">${days}</div><small class="muted">${occ.length ? occ.length + ' session' + (occ.length === 1 ? '' : 's') + ' from ' + show(occ[0]) + ' to ' + show(occ[occ.length - 1]) : 'No dates match these days in the range.'}</small></div>` : ''}
      ${banner}
      <div class="cs-sec">Eligible membership plans</div>
      <div class="cs-pk" role="group" aria-label="Eligible plans">${S.tiers.filter(t => tierAt(t, c.branch) && (planOn(t) || c.plans.includes(t.name)) && (c.type === 'Court' || planBooks(t) || c.plans.includes(t.name))).map(chip).join('')}</div>
      <div class="muted cs-s">Eligibility is based on an active membership only.</div>
    </div>
    <footer class="dl-foot cs-df"><span class="cs-err" data-err></span><span class="row-actions"><button class="btn" type="button" data-act="closeDrawer">Cancel</button>${gate('class.manage', `<button class="btn primary" type="submit" ${conf.length || overCap ? 'disabled' : ''}>${ed ? 'Save changes' : 'Create Class'}</button>`)}</span></footer></form></aside>`;
}
function subOpts(s) {
  const q = (ui.subQ || '').trim().toLowerCase();
  return branchCoaches(roomBranch(s.loc)).filter(c => c !== s.coach).map(c => { const u = S.users.find(x => x.name === c && x.role === 'coach') || {}; return { c, u, bad: classConf({ start: s.time, end: sEnd(s), coach: c, room: '' }, [s.date], s.id)[0] }; })
    .filter(o => (!ui.subAvail || !o.bad) && (!q || (o.c + ' ' + (o.u.branch ? branchName(o.u.branch) : '')).toLowerCase().includes(q)));
}
function subRows(s) {
  const list = subOpts(s);
  if (!list.length) return `<div class="qb-empty">${ico('users')}<b>No coach found</b><span>Try another search or clear the filter.</span></div>`;
  return list.map(o => { const on = ui.subCoach === o.c, av = o.u.photo ? `<span class="av"><img src="${o.u.photo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:0"></span>` : `<span class="av">${esc(initials(o.c))}</span>`;
    return `<button type="button" class="qb-row sb-row${on ? ' sel' : ''}${o.bad ? ' off' : ''}" data-act="subPick" data-id="${esc(o.c)}" ${o.bad ? 'disabled' : ''} role="radio" aria-checked="${on}">${av}<span class="qb-t"><b>${esc(o.c)}</b><span class="sm ${o.bad ? 'sb-busy' : 'sb-ok'}">${o.bad ? 'Busy: ' + esc(o.bad.x.title) + ' ' + o.bad.x.time : 'Available'}</span></span>${o.u.branch ? `<span class="chip">${esc(branchName(o.u.branch))}</span>` : ''}<span class="sb-radio" aria-hidden="true">${on ? ico('tick') : ''}</span></button>`; }).join('');
}
function mSub(id) {
  const s = session(id); if (!s) return '';
  const pick = ui.subCoach;
  const body = `<div class="qb">
    <div class="qb-who sb-sum"><span class="sb-ic">${ico('cal')}</span><div><b>${esc(s.title)}</b><div class="muted sm">${show(s.date)} \u00b7 ${s.time}\u2013${sEnd(s)} \u00b7 ${esc(s.loc)}</div></div><div class="sb-cur"><span class="muted sm">Current coach</span><b>${esc(s.coach)}</b></div></div>
    <div class="qb-filters"><div class="cbx-search qb-search qb-ss">${ico('search')}<input type="text" id="sbq" value="${esc(ui.subQ || '')}" placeholder="Search coach" autocomplete="off"></div><label class="qb-av"><input type="checkbox" id="sbAvail" ${ui.subAvail ? 'checked' : ''}>Available only</label></div>
    <div class="qb-list" id="sbList" role="radiogroup" aria-label="Substitute coach">${subRows(s)}</div>
    <div class="qb-foot"><span class="muted sm">${pick ? `<b>${esc(pick)}</b> takes over. ` : ''}Booked members keep their bookings.</span><span class="row-actions"><button type="button" class="btn" data-act="close">Cancel</button><button type="button" class="btn primary" data-act="subGo" data-id="${s.id}" ${pick ? '' : 'disabled'}>Assign coach</button></span></div></div>`;
  return shell('Assign substitute coach', 'Pick an available coach to take over this session.', body);
}
/* cancel one session (shared by single and bulk cancel): voids bookings, audits, alerts coach + front desk */
function doCancel(s, code, why) {
  const voided = s.booked.slice(), nb = voided.length;
  s.cancelled = true; s.status = 'CANCELLED_BY_CLUB'; s.cancelCode = code; s.cancelReason = why; s.voided = voided; s.booked = []; s.waitlist = 0; s.att = {};
  audit('Classes', 'Class cancelled', s.title + ' \u00b7 ' + show(s.date) + ' ' + s.time + (why ? ' \u00b7 ' + why : '') + ' \u00b7 ' + nb + ' booking' + (nb === 1 ? '' : 's') + ' cancelled', null, ['-status: SCHEDULED', '+status: CANCELLED_BY_CLUB', '-bookings: ' + nb]);
  S.notifs.unshift({ id: 'N' + (S.seq.notif++), type: 'class', title: 'Class cancelled', body: s.title + ' \u00b7 ' + show(s.date) + ' ' + s.time + ' \u00b7 Coach ' + s.coach + (why ? ' \u00b7 ' + why : '') + ' \u00b7 ' + nb + ' booking' + (nb === 1 ? '' : 's') + ' cancelled', branch: roomBranch(s.loc), mid: '', coach: s.coach, t: new Date().toISOString(), read: false });
  S.notifs = S.notifs.slice(0, 60);
}
const cancelReasonFields = () => `<div class="f" style="margin-top:12px"><label>Reason<select id="cancelCode">${CANCEL_REASONS.map(r => `<option value="${r}" ${ui.cancelCode === r ? 'selected' : ''}>${r}</option>`).join('')}</select></label><label>Details <span class="muted">(optional \u2014 required for Other)</span><input type="text" id="cancelReason" value="${esc(ui.cancelReason || '')}" placeholder="e.g. Coach has a fever, back next week"></label></div>`;
const cselLive = () => { const sel = csel(); return S.sessions.filter(x => sel[x.id] && !x.cancelled && !['CANCELLED_BY_CLUB', 'COMPLETED'].includes(sStatus(x)[0])); };
function mCancelClasses() {
  const L = cselLive(); if (!L.length) return '';
  const nb = L.reduce((n, s) => n + s.booked.length, 0), nw = L.reduce((n, s) => n + (s.waitlist || 0), 0);
  const names = L.slice(0, 4).map(s => `<div class="muted sm"><b>${esc(s.title)}</b> \u00b7 ${show(s.date)} ${s.time}</div>`).join('') + (L.length > 4 ? `<div class="muted sm">+ ${L.length - 4} more</div>` : '');
  return alertDlg({ tone: 'warn', icon: 'alert', title: `Cancel ${L.length} class${L.length === 1 ? '' : 'es'}?`, text: 'Cancelling changes each status to CANCELLED_BY_CLUB and sends an alert to the coach and Front Desk for every class. Members are not notified automatically.', target: `<div>${names}</div>`,
    extra: `<div class="cs-impact"><div><b>${L.length}</b><span>classes</span></div><div><b>${nb}</b><span>booked members</span></div><div><b>${nw}</b><span>on waitlist</span></div></div>` + cancelReasonFields(), cancel: 'Keep classes', act: 'cancelBulkGo', confirm: `Cancel ${L.length} class${L.length === 1 ? '' : 'es'}` });
}
function mCancelClass(id) {
  const s = session(id); if (!s) return '';
  return alertDlg({ tone: 'warn', icon: 'alert', title: 'Cancel this session?', text: 'Cancelling changes the status from SCHEDULED to CANCELLED_BY_CLUB and sends an alert to the coach and Front Desk. Members are not notified automatically.', target: adWho(`<span class="av">${ico('cal')}</span>`, s.title, show(s.date) + ' ' + s.time + '\u2013' + sEnd(s) + ' \u00b7 ' + esc(s.loc)),
    extra: `<div class="cs-impact"><div><b>${s.booked.length}</b><span>booked members</span></div><div><b>${s.waitlist || 0}</b><span>on waitlist</span></div><div><b>Coach + Front Desk</b><span>alert recipients</span></div></div>${cancelReasonFields()}`, cancel: 'Keep session', act: 'cancelGo', id: s.id, confirm: 'Cancel session' });
}

/* ---------- receipts & income ---------- */
/* Smooth area / line chart (used for Renewals due on the dashboard). Plot is SVG; dots, values and labels are HTML so text never stretches. */
function eoCols(vals, labels, fv, unit, yf) {
  yf = yf || fv; const n = vals.length, gap = n > 16 ? 4 : n > 10 ? 8 : 14, mx = niceMax(Math.max(...vals, 1)), pk = vals.indexOf(Math.max(...vals));
  const grid = [0, 1, 2, 3, 4].map(i => `<div class="ir-gl" style="bottom:${i * 25}%"><span>${yf(Math.round(mx * i / 4))}</span></div>`).join('');
  const cols = vals.map((v, i) => `<div class="eo-col${i === pk && v > 0 ? ' pk' : ''}" title="${esc(labels[i] + ': ' + fv(v) + (unit ? ' ' + unit : ''))}"><i style="height:${v / mx * 100}%">${v ? `<em>${fv(v)}</em>` : ''}</i></div>`).join('');
  return `<div class="eo"><div class="ir-plot" style="gap:${gap}px" role="img" aria-label="Column chart">${grid}${cols}</div><div class="ir-xs" style="gap:${gap}px">${labels.map((l, i) => `<span>${n > 16 && i % 2 ? '' : esc(l)}</span>`).join('')}</div></div>`;
}
const areaChart = (vals, labels, fv, unit) => eoCols(vals, labels, fv, unit);
const bars = (vals, labels, hl, fv) => eoCols(vals, labels, fv);
const recTable = rows => `<div class="table-wrap"><table><thead><tr><th>Receipt</th><th>Member</th><th class="hide-sm">Type</th><th>Method</th><th>Total</th><th class="hide-sm">Date</th></tr></thead><tbody>${rows.map(r => `<tr class="click" data-act="receipt" data-id="${r.id}"><td class="b">${r.id}</td><td>${esc(member(r.memberId)?.name || r.memberId)}<div class="muted sm">${esc(r.tier)} ${r.term}</div></td><td class="hide-sm">${r.kind}</td><td>${r.method}</td><td class="b">${money(r.total)}</td><td class="hide-sm">${show(r.date)} ${showT(r.at)}</td></tr>`).join('') || '<tr><td colspan="6" class="empty">No receipts.</td></tr>'}</tbody></table></div>`;
function shiftBlock() {
  const t = todayReceipts(), by = m => t.filter(r => r.method === m).reduce((n, r) => n + r.total, 0);
  return `<div class="card pad"><h3>Today's shift receipts</h3><p class="muted sm" style="margin-bottom:12px">${show(TODAY)} · ${t.length} receipts</p>
    <div class="grid g4" style="gap:12px;grid-template-columns:repeat(5,minmax(0,1fr))">${['Cash', 'KHQR', 'Card', 'Bank Transfer'].map(m => `<div class="kpi"><div class="l">${m}</div><div class="v" style="font-size:22px">${money(by(m))}</div></div>`).join('')}<div class="kpi"><div class="l">Shift total</div><div class="v" style="font-size:22px">${money(t.reduce((n, r) => n + r.total, 0))}</div></div></div></div>
    <div class="card" style="margin-top:16px">${recTable([...t].reverse())}</div>`;
}
const mshort = i => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + i); return d.toLocaleDateString('en-GB', { month: 'short' }); };
const mkey = i => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + i); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
/* ---------- Retention & churn (member report) ----------
   Renewal rate = renewed / (renewed + lapsed) for members whose term came due in the period.
   Lapsed = primary members whose term ended in the period and was not renewed. */
const RENEW_TARGET = 80;
function retentionStats(pa, pb) {
  const mains = MEMS().filter(m => !m.parentId), ids = m => [m.id, ...MEMS().filter(d => d.parentId === m.id).map(d => d.id)];
  const renewed = new Set(RCP().filter(r => r.kind === 'Renewal' && paid(r) && inPer(r.date, pa, pb)).map(r => { const m = member(r.memberId); return m ? main(m).id : r.memberId; }));
  const lapsed = mains.filter(m => m.expiry >= pa && m.expiry <= pb && m.expiry < TODAY && !renewed.has(m.id));
  const live = mains.filter(m => status(m) === 'ACTIVE'), price = m => { const t = tier(m.tier); return t ? (m.term === 'Yearly' ? t.yearly : t.monthly) : 0; };
  const d7 = live.filter(m => m.expiry >= TODAY && m.expiry <= addDays(TODAY, 7)), d30 = live.filter(m => m.expiry >= TODAY && m.expiry <= addDays(TODAY, 30));
  const lastIn = m => { let t = 0; const set = new Set(ids(m)); S.visits.forEach(v => { if (v.type === 'IN' && set.has(v.memberId) && v.t > t) t = v.t; }); return t; };
  const since = t => t ? Math.floor((Date.now() - t) / 864e5) : null;
  const risk = live.map(m => ({ m, d: since(lastIn(m)) })).filter(x => x.d == null ? (m => !m.joined || m.joined <= addDays(TODAY, -14))(x.m) : x.d >= 14);
  const r14 = risk, r30 = risk.filter(x => x.d == null || x.d >= 30);
  const cohort = renewed.size + lapsed.length, rate = cohort ? renewed.size / cohort * 100 : null;
  const plans = S.tiers.map((t, i) => { const rn = [...renewed].filter(id => { const m = member(id); return m && m.tier === t.name; }).length, lp = lapsed.filter(m => m.tier === t.name).length, c = rn + lp;
    return { name: t.name, i, renewed: rn, lapsed: lp, cohort: c, rate: c ? rn / c * 100 : null, d7: d7.filter(m => m.tier === t.name).length, d30: d30.filter(m => m.tier === t.name).length, risk: r14.filter(x => x.m.tier === t.name).length, lost: lapsed.filter(m => m.tier === t.name) }; });
  return { renewed: renewed.size, lapsed: lapsed.length, cohort, rate, churn: cohort ? 100 - rate : null, d7, d30, rev7: d7.reduce((q, m) => q + price(m), 0), rev30: d30.reduce((q, m) => q + price(m), 0), r14, r30, plans };
}
/* Retention rose, after the "Cloud Spend" budget rose: wedge width = members due, wedge length = renewal rate against the dashed target ring,
   shortfall hatched red, close-to-target marked amber, a drill-in panel on the right. */
const RS_COL = [['#6366F1', '#4338CA'], ['#14B8A6', '#0F766E'], ['#F59E0B', '#B45309'], ['#EC4899', '#9D174D'], ['#38BDF8', '#0369A1'], ['#A78BFA', '#6D28D9']];
function retentionRose(R, sel) {
  const rows = R.plans.filter(p => p.cohort > 0), tot = rows.reduce((q, p) => q + p.cohort, 0), c = 200, ri = 72, rr = 132, cap = 1.28;
  const P = (an, r) => [c + r * Math.cos(an), c + r * Math.sin(an)], f = n => n.toFixed(2);
  const arc = (a0, a1, r0, r1) => { const [x0, y0] = P(a0, r1), [x1, y1] = P(a1, r1), [x2, y2] = P(a1, r0), [x3, y3] = P(a0, r0), lg = a1 - a0 > Math.PI ? 1 : 0; return 'M' + f(x0) + ',' + f(y0) + ' A' + r1 + ',' + r1 + ' 0 ' + lg + ' 1 ' + f(x1) + ',' + f(y1) + ' L' + f(x2) + ',' + f(y2) + ' A' + r0 + ',' + r0 + ' 0 ' + lg + ' 0 ' + f(x3) + ',' + f(y3) + ' Z'; };
  const line = (a0, a1, r) => { const [x0, y0] = P(a0, r), [x1, y1] = P(a1, r); return 'M' + f(x0) + ',' + f(y0) + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + f(x1) + ',' + f(y1); };
  let an = -Math.PI / 2; const gap = rows.length > 1 ? .07 : 0, defs = [], out = [];
  rows.forEach(p => { const span = p.cohort / tot * Math.PI * 2, a0 = an + gap / 2, a1 = an + span - gap / 2, mid = (a0 + a1) / 2; an += span;
    const k = Math.min(p.rate / RENEW_TARGET, cap), r = ri + (rr - ri) * k, col = RS_COL[p.i % RS_COL.length], on = sel === p.name, sf = p.rate < RENEW_TARGET ? 1 - p.rate / RENEW_TARGET : 0;
    defs.push('<linearGradient id="rsg' + p.i + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + col[0] + '"/><stop offset="1" stop-color="' + col[1] + '"/></linearGradient>');
    const [lx, ly] = P(mid, rr * cap + 22), anc = Math.cos(mid) > .25 ? 'start' : Math.cos(mid) < -.25 ? 'end' : 'middle';
    out.push('<g class="rs-w' + (on ? ' on' : '') + '" data-act="roseSel" data-id="' + esc(p.name) + '"><title>' + esc(p.name + ': ' + Math.round(p.rate) + '% renewed (' + p.renewed + ' of ' + p.cohort + ' due)') + '</title>' +
      '<path class="rs-b" d="' + arc(a0 + .012, a1 - .012, ri + 2, Math.max(r, ri + 6)) + '" fill="url(#rsg' + p.i + ')" stroke="' + col[1] + '"/>' +
      (sf > .15 ? '<path d="' + arc(a0 + .012, a1 - .012, r + 3, rr) + '" fill="url(#rsh)" class="rs-sf"/>' : sf > 0 ? '<path d="' + line(a0 + .02, a1 - .02, rr) + '" class="rs-ar"/>' : '') +
      '<text class="rs-p" x="' + f(lx) + '" y="' + f(ly + 4) + '" text-anchor="' + anc + '">' + Math.round(p.rate) + '%</text></g>'); });
  const ctr = sel ? R.plans.find(p => p.name === sel) : null, rate = ctr ? ctr.rate : R.rate, lap = ctr ? ctr.lapsed : R.lapsed;
  return '<svg class="rs" viewBox="0 0 400 400" role="img" aria-label="Renewal rate by plan"><defs>' + defs.join('') + '<pattern id="rsh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="6" fill="#EF4444" opacity=".85"/></pattern></defs>' +
    '<circle class="rs-band" cx="' + c + '" cy="' + c + '" r="' + rr + '"/><circle class="rs-tg" cx="' + c + '" cy="' + c + '" r="' + rr + '"/><circle class="rs-hole" cx="' + c + '" cy="' + c + '" r="' + (ri - 8) + '"/>' + out.join('') +
    '<text class="rs-n" x="' + c + '" y="' + (c - 22) + '" text-anchor="middle">' + esc(ctr ? ctr.name : 'All plans') + '</text><text class="rs-t" x="' + c + '" y="' + (c + 14) + '" text-anchor="middle">' + (rate == null ? '\u2014' : Math.round(rate)) + '<tspan class="rs-u">' + (rate == null ? '' : '%') + '</tspan></text><text class="rs-s" x="' + c + '" y="' + (c + 36) + '" text-anchor="middle">' + lap + ' lapsed</text></svg>';
}
function retentionSection(pa, pb) {
  const R = retentionStats(pa, pb), len = Math.round((new Date(pb) - new Date(pa)) / 864e5) + 1, pp = retentionStats(addDays(pa, -len), addDays(pa, -1)), rows = R.plans, sel = rows.find(p => p.name === ui.roseSel) || null;
  const pct = v => v == null ? '\u2014' : (Math.round(v * 10) / 10) + '%', dot = i => '<i style="background:' + RS_COL[i % RS_COL.length][0] + '"></i>';
  const cur = sel || { name: 'All plans', rate: R.rate, renewed: R.renewed, lapsed: R.lapsed, cohort: R.cohort, d30: R.d30.length, risk: R.r14.length, lost: R.plans.flatMap(p => p.lost) }, prev = sel ? pp.plans.find(p => p.name === sel.name) : pp;
  const dl = cur.rate != null && prev && prev.rate != null ? cur.rate - prev.rate : null;
  const trend = dl == null ? '' : '<span class="rs-tr ' + (dl >= 0 ? 'up' : 'dn') + '">' + ico('trend') + (dl >= 0 ? '+' : '') + (Math.round(dl * 10) / 10) + ' pts</span>';
  const fill = Math.min(100, cur.rate || 0), left = Math.max(0, Math.round(cur.cohort * RENEW_TARGET / 100) - cur.renewed);
  const table = sel
    ? '<div class="rs-th"><span>Status</span><span>Members</span><span>Share</span></div>' + [['Renewed', cur.renewed, cur.cohort, '#22C55E'], ['Lapsed (not renewed)', cur.lapsed, cur.cohort, '#EF4444'], ['Expiring in 30 days', cur.d30, rows.length ? S.members.filter(m => !m.parentId && m.tier === cur.name && status(m) === 'ACTIVE').length : 0, '#F59E0B'], ['At risk (no check-in 14d+)', cur.risk, S.members.filter(m => !m.parentId && m.tier === cur.name && status(m) === 'ACTIVE').length, '#EC4899']].map(r => '<div class="rs-tr2"><span><i style="background:' + r[3] + '"></i>' + r[0] + '</span><b>' + r[1] + '</b><em>' + (r[2] ? Math.round(r[1] / r[2] * 1000) / 10 + '%' : '\u2014') + '</em></div>').join('')
    : '<div class="rs-th"><span>Plan</span><span>Due</span><span>Renewed</span></div>' + rows.map(p => '<button type="button" class="rs-tr2 rs-click" data-act="roseSel" data-id="' + esc(p.name) + '"><span>' + dot(p.i) + esc(p.name) + '</span><b>' + (p.cohort ? p.cohort : '\u2014') + '</b><em>' + (p.cohort ? pct(p.rate) : 'none due') + '</em></button>').join('');
  const lost = sel && cur.lost.length ? '<div class="rs-l"><span>Lapsed members</span>' + cur.lost.slice(0, 3).map(m => '<div>' + esc(m.name) + '<em>' + show(m.expiry) + '</em></div>').join('') + (cur.lost.length > 3 ? '<div class="muted sm">+ ' + (cur.lost.length - 3) + ' more</div>' : '') + '</div>' : '';
  const panel = '<div class="rs-pn"><div class="rs-hd">' + (sel ? '<button type="button" class="rs-bk" data-act="roseSel" data-id="" aria-label="Back to all plans">' + ico('chev') + '</button>' : '') + '<b>' + esc(cur.name) + '</b>' + trend + '</div>' +
    '<div class="rs-big"><b>' + pct(cur.rate) + '</b><span>renewal rate \u00b7 target ' + RENEW_TARGET + '%</span></div><div class="rs-bar"><i style="width:' + fill + '%"></i><u style="left:' + RENEW_TARGET + '%"></u></div><div class="rs-bm"><span><b>' + Math.round(cur.rate || 0) + '%</b> renewed</span><span>' + (left > 0 ? left + ' more to reach target' : 'target reached') + '</span></div>' + table + lost + '</div>';
  const chart = R.cohort ? '<div class="rs-wrap"><div class="rs-lp">' + retentionRose(R, sel && sel.name) + '</div>' + panel + '</div>' : '<p class="empty" style="padding:28px 0">No memberships came due in this period. Pick a longer period to see renewal and churn.</p>';
  return '<section class="ir-c rs-card" style="margin-top:16px"><div class="ir-ch"><div><h3>Retention by plan</h3><small>Renewal rate by plan, members due as the wedge width</small></div><span class="rs-per">' + ico('cal') + periodLabel() + '</span></div><div class="ir-cb">' + chart + '</div><div class="rs-ft"><span>' + show(pa) + ' to ' + show(pb) + '</span><span class="rs-lg"><span><u class="d"></u>Target</span><span><u class="a"></u>At risk</span><span><u class="o"></u>Below target</span></span></div></section>';
}
function tabMemReport() {
  const all = MEMS(), mains = all.filter(m => !m.parentId), st = x => all.filter(m => status(m) === x).length;
  const act = st('ACTIVE'), exp = st('EXPIRED'), frz = st('FROZEN'), inn = all.filter(m => m.inside).length;
  const soon = mains.filter(m => status(m) === 'ACTIVE' && m.expiry <= addDays(TODAY, 30)).sort((a, b) => a.expiry.localeCompare(b.expiry));
  const byPlan = S.tiers.map(t => [t.name, all.filter(m => main(m).tier === t.name).length]), mx = Math.max(1, ...byPlan.map(x => x[1]));
  const stat = [['ACTIVE', act], ['EXPIRED', exp], ['FROZEN', frz]], tot = Math.max(1, all.length);
  const due = [0, 1, 2, 3, 4, 5].map(i => mains.filter(m => m.expiry.slice(0, 7) === mkey(i)).length);
  const left = d => Math.max(0, Math.round((new Date(d) - new Date(TODAY)) / 864e5));
  const [pa, pb] = periodRange(), joinedN = all.filter(m => m.joined && inPer(m.joined, pa, pb)).length, renewN = RCP().filter(r => r.kind === 'Renewal' && paid(r) && inPer(r.date, pa, pb)).length, inN = VIS().filter(v => v.type === 'IN' && inPer(visitDay(v), pa, pb)).length, deniedN = S.visits.filter(v => v.type === 'DENIED' && inPer(visitDay(v), pa, pb)).length;
  const sus = st('SUSPENDED'), topP = byPlan.slice().sort((x, y) => y[1] - x[1])[0];
  const monthA = TODAY.slice(0, 8) + '01', prevB = addDays(monthA, -1), prevA = prevB.slice(0, 8) + '01';
  const joinIn = (x, y) => all.filter(m => m.joined && inPer(m.joined, x, y)).length, renIn = (x, y) => RCP().filter(r => r.kind === 'Renewal' && paid(r) && inPer(r.date, x, y)).length;
  const mJoin = joinIn(monthA, TODAY), mRen = renIn(monthA, TODAY), mLost = retentionStats(monthA, TODAY).lapsed, pJoin = joinIn(prevA, prevB), pRen = renIn(prevA, prevB), pNet = pJoin + pRen - retentionStats(prevA, prevB).lapsed;
  const netG = mJoin + mRen - mLost, vs = (c, p) => ' \u00b7 <span class="ks-d ' + (c >= p ? 'up' : 'dn') + '">' + (c >= p ? '+' : '\u2212') + Math.abs(c - p) + ' vs last month</span>';
  const ksTags = '<span class="ks-row">' + [['Active', act, '#22C55E'], ['Frozen', frz, '#38BDF8'], ['Expired', exp, '#9CA3AF'], ['Suspended', sus, '#F59E0B']].map(x => '<span class="ks"><i style="background:' + x[2] + '"></i>' + x[0] + ' <b>' + x[1] + '</b></span>').join('') + '</span>';
  const planBar = '<span class="ks-bar">' + byPlan.map((x, i) => '<i style="width:' + (x[1] / tot * 100) + '%;background:' + RS_COL[i % RS_COL.length][0] + '" title="' + esc(x[0]) + ' ' + Math.round(x[1] / tot * 100) + '%"></i>').join('') + '</span><span class="ks-row">' + byPlan.map((x, i) => '<span class="ks"><i style="background:' + RS_COL[i % RS_COL.length][0] + '"></i>' + esc(x[0]) + ' <b>' + Math.round(x[1] / tot * 100) + '%</b></span>').join('') + '</span>';
  return `<div class="page-head"><div><h2>Member report</h2><p class="muted">Membership status, plan mix and upcoming renewals across the club.</p></div><div class="row-actions"><button type="button" class="btn" data-act="repXls" data-id="member">${ico('sheet')}Export to Excel</button></div></div>${periodBar()}
  <div class="grid g4">${kpi('Total vs Active members', all.length + ' / ' + act, ksTags)}${kpi('New sign-ups vs Renewals', mJoin + ' / ' + mRen, 'new vs renewed this month' + vs(mJoin + mRen, pJoin + pRen))}${kpi('Net growth', (netG > 0 ? '+' : netG < 0 ? '\u2212' : '') + Math.abs(netG), '(' + mJoin + ' new + ' + mRen + ' returning) \u2212 ' + mLost + ' left, this month' + vs(netG, pNet))}${kpi('Plan distribution', topP && topP[1] ? esc(topP[0]) : '\u2014', planBar)}</div>
  ${retentionSection(pa, pb)}`;
}
/* ---------- Excel export for the reports (uses the period you have selected) ---------- */
const r2 = n => Math.round((+n || 0) * 100) / 100;
function incomeSheets() {
  const full = can('receipts.all'), [a, b] = full ? periodRange() : [TODAY, TODAY], n = nDays(a, b), pb = addDays(a, -1), pa = addDays(pb, -(n - 1));
  const K = incomeStats(a, b), P = incomeStats(pa, pb), sh = v => K.gross > 0 ? r2(v / K.gross * 100) : 0, span = show(a) + (a !== b ? ' \u2013 ' + show(b) : '');
  const summary = [['Item', 'Value', 'Note'], ['Report', 'Income', ''], ['Period', full ? periodLabel() : 'Today (shift)', span], ['Branch', myBranch() ? branchName(myBranch()) : 'All branches', ''],
    ['Gross collected', r2(K.gross), 'All receipts in the period'], ['Refunds & voids', r2(K.refunded), K.R.length + ' receipt(s)'], ['Net income', r2(K.net), ''],
    ['Cash', r2(K.cash), sh(K.cash) + '% of gross'], ['KHQR', r2(K.khqr), sh(K.khqr) + '% of gross'], ['Card', r2(K.card), sh(K.card) + '% of gross'], ['Bank Transfer', r2(K.bank), sh(K.bank) + '% of gross'],
    ['Previous period net', r2(P.net), show(pa) + ' \u2013 ' + show(pb)], ['Change vs previous period (%)', P.net > 0 ? r2((K.net - P.net) / P.net * 100) : '', P.net > 0 ? '' : 'no previous data'],
    ['Receipts', K.G.length, ''], ['Exported', new Date().toLocaleString('en-GB'), RBAC.ROLES[S.role].user]];
  const byPlan = [['Plan', 'Receipts', 'Gross', 'Refunded', 'Net', 'Share of gross (%)']].concat(S.tiers.map(t => { const g = K.G.filter(r => r.tier === t.name), gs = g.reduce((q, r) => q + r.total, 0), rs = g.filter(r => !paid(r)).reduce((q, r) => q + r.total, 0); return [t.name, g.length, r2(gs), r2(rs), r2(gs - rs), sh(gs)]; }));
  const weekly = n > 62, per = [['Period', 'Cash', 'KHQR', 'Card', 'Bank Transfer', 'Gross', 'Refunded', 'Net']];
  for (let d = a; d <= b; d = addDays(d, weekly ? 7 : 1)) { const e = weekly ? (addDays(d, 6) > b ? b : addDays(d, 6)) : d, st = incomeStats(d, e); per.push([weekly ? d + ' to ' + e : d, r2(st.cash), r2(st.khqr), r2(st.card), r2(st.bank), r2(st.gross), r2(st.refunded), r2(st.net)]); }
  const recs = [['Receipt', 'Date', 'Time', 'Member ID', 'Member', 'Plan', 'Term', 'Type', 'Method', 'Promo code', 'Total', 'Status', 'Branch', 'Staff']].concat([...K.G].sort((x, y) => x.at.localeCompare(y.at)).map(r => { const m = member(r.memberId); return [r.id, r.date, hmOf(new Date(r.at).getTime()), r.memberId, m ? m.name : '', r.tier, r.term, r.kind, r.method, r.promoCode || '', r2(r.total), recStatus(r), branchName(r.branch), r.by || '']; }));
  return [{ name: 'Summary', rows: summary }, { name: 'By plan', rows: byPlan }, { name: weekly ? 'By week' : 'By day', rows: per }, { name: 'Receipts', rows: recs }];
}
function memReportSheets() {
  const all = MEMS(), mains = all.filter(m => !m.parentId), st = x => all.filter(m => status(m) === x).length, tot = Math.max(1, all.length);
  const soon = mains.filter(m => status(m) === 'ACTIVE' && m.expiry <= addDays(TODAY, 30)).sort((p, q) => p.expiry.localeCompare(q.expiry)), left = d => Math.max(0, Math.round((new Date(d) - new Date(TODAY)) / 864e5));
  const [pa, pb] = periodRange(), joinedN = all.filter(m => m.joined && inPer(m.joined, pa, pb)).length, renewN = RCP().filter(r => r.kind === 'Renewal' && paid(r) && inPer(r.date, pa, pb)).length, inN = VIS().filter(v => v.type === 'IN' && inPer(visitDay(v), pa, pb)).length, deniedN = S.visits.filter(v => v.type === 'DENIED' && inPer(visitDay(v), pa, pb)).length;
  const summary = [['Item', 'Value', 'Note'], ['Report', 'Member', ''], ['Branch', myBranch() ? branchName(myBranch()) : 'All branches', ''], ['Period (for the first four rows)', periodLabel(), show(pa) + (pa !== pb ? ' \u2013 ' + show(pb) : '')],
    ['New members', joinedN, ''], ['Renewals', renewN, ''], ['Check-ins', inN, ''], ['Denied taps', deniedN, ''],
    ['Total members', all.length, mains.length + ' primary, ' + (all.length - mains.length) + ' dependents'], ['Active', st('ACTIVE'), Math.round(st('ACTIVE') / tot * 100) + '% of members'], ['Expired', st('EXPIRED'), ''], ['Frozen', st('FROZEN'), ''], ['Suspended', st('SUSPENDED'), ''],
    ['Expiring within 30 days', soon.length, 'renewal chances'], ['Inside now', all.filter(m => m.inside).length, 'live from the card gate'], ['Exported', new Date().toLocaleString('en-GB'), RBAC.ROLES[S.role].user]];
  const byPlan = [['Plan', 'Members', 'Share (%)']].concat(S.tiers.map(t => { const c = all.filter(m => main(m).tier === t.name).length; return [t.name, c, r2(c / tot * 100)]; }));
  const byStatus = [['Status', 'Members', 'Share (%)']].concat(['ACTIVE', 'EXPIRED', 'FROZEN', 'SUSPENDED'].map(x => [x, st(x), r2(st(x) / tot * 100)]));
  const due = [['Month', 'Primary memberships expiring']].concat([0, 1, 2, 3, 4, 5].map(i => [mkey(i), mains.filter(m => m.expiry.slice(0, 7) === mkey(i)).length]));
  const exp = [['Member ID', 'Name', 'Phone', 'Plan', 'Term', 'Expires', 'Days left']].concat(soon.map(m => [m.id, m.name, m.phone || '', m.tier, m.term, m.expiry, left(m.expiry)]));
  const list = [['Member ID', 'Name', 'Phone', 'Plan', 'Term', 'Role', 'Status', 'Joined', 'Expires', 'Branch']].concat(all.map(m => { const e = main(m); return [m.id, m.name, m.phone || '', e.tier, e.term, m.parentId ? 'Dependent' : 'Main member', status(m), m.joined || '', e.expiry, branchName(memBranch(m))]; }));
  return [{ name: 'Summary', rows: summary }, { name: 'By plan', rows: byPlan }, { name: 'By status', rows: byStatus }, { name: 'Renewals due', rows: due }, { name: 'Expiring soon', rows: exp }, { name: 'Members', rows: list }];
}
/* ---------- shared period filter (Today / Week / Month / Custom) ---------- */
const PER = [['day', 'Today'], ['week', 'This week'], ['month', 'This month'], ['custom', 'Custom']];
function periodRange() {
  const rng = PER.some(p => p[0] === ui.rng) ? ui.rng : 'day';
  if (rng === 'day') return [TODAY, TODAY];
  if (rng === 'week') { const off = (new Date(TODAY + 'T00:00:00').getDay() + 6) % 7; return [addDays(TODAY, -off), TODAY]; }
  if (rng === 'month') return [TODAY.slice(0, 8) + '01', TODAY];
  const a = ui.pfrom || addDays(TODAY, -6), b = ui.pto || TODAY; return a <= b ? [a, b] : [b, a];
}
const periodLabel = () => (PER.find(p => p[0] === ui.rng) || PER[0])[1];
const nDays = (a, b) => Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5) + 1;
const inPer = (iso, a, b) => iso >= a && iso <= b;
const visitDay = v => fmtISO(new Date(v.t));
function periodBar() {
  const r = ui.rng || 'day', [a, b] = periodRange();
  const seg = PER.map(([k, l]) => `<button type="button" class="${r === k ? 'on' : ''}" role="tab" aria-selected="${r === k}" data-act="per" data-id="${k}">${l}</button>`).join('');
  const custom = r === 'custom' ? `<label class="ir-dt"><input type="date" id="pfrom" aria-label="Start date" value="${a}"></label><span class="muted sm">to</span><label class="ir-dt"><input type="date" id="pto" aria-label="End date" value="${b}"></label>` : '';
  return `<div class="ir-bar"><div class="ir-seg" role="tablist" aria-label="Period">${seg}</div>${custom}<span class="muted sm">${show(a)}${a !== b ? ' \u2013 ' + show(b) : ''}</span></div>`;
}
const recStatus = r => r.status || 'PAID';
function incomeStats(a, b) {
  const G = RCP().filter(r => inPer(r.date, a, b)), R = G.filter(r => !paid(r)), sum = L => L.reduce((n, r) => n + r.total, 0);
  const gTot = sum(G), rTot = sum(R), by = m => sum(G.filter(r => r.method === m));
  return { G, R, gross: gTot, refunded: rTot, net: gTot - rTot, cash: by('Cash'), khqr: by('KHQR'), card: by('Card'), bank: by('Bank Transfer') };
}
function tabReceipts() {
  const head = `<div class="page-head"><div><h2>Income</h2><p class="muted">${can('receipts.all') ? 'Cash, KHQR, Card and Bank Transfer collected, by plan.' : 'Daily shift receipts. Executive financials are Admin-only.'}</p></div><div class="row-actions"><button type="button" class="btn" data-act="repXls" data-id="income">${ico('sheet')}Export to Excel</button></div></div>`;
  if (!can('receipts.all')) return head + shiftBlock() + `<div class="banner warn" style="margin-top:16px">${ico('lock')}<span><b>Executive financials locked.</b> Monthly income, plan revenue and the full receipt archive ${RBAC.needAction('receipts.all').toLowerCase()}.</span></div>`;
  const [a, b] = periodRange(), n = nDays(a, b), pb = addDays(a, -1), pa = addDays(pb, -(n - 1));
  const K = incomeStats(a, b), P = incomeStats(pa, pb), delta = P.net > 0 ? (K.net - P.net) / P.net * 100 : null;
  const dTxt = delta == null ? 'no previous data' : `<span class="ir-d ${delta >= 0 ? 'up' : 'dn'}">${delta >= 0 ? '+' : ''}${delta.toFixed(1)}%</span> vs previous ${n === 1 ? 'day' : n + ' days'}`;
  const share = v => K.gross > 0 ? Math.round(v / K.gross * 100) : 0;
  const nPaid = K.G.length - K.R.length;
  /* Month-to-date earnings against the same days of last month */
  const isoOf = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  const ms = TODAY.slice(0, 8) + '01', dn = +TODAY.slice(8), pd = new Date(TODAY + 'T00:00:00'); pd.setMonth(pd.getMonth() - 1, 1);
  const pm0 = isoOf(pd), pmLast = addDays(ms, -1), pm1 = addDays(pm0, dn - 1) > pmLast ? pmLast : addDays(pm0, dn - 1);
  const mNow = incomeStats(ms, TODAY).net, mPrev = incomeStats(pm0, pm1).net, growth = mPrev > 0 ? (mNow - mPrev) / mPrev * 100 : null;
  const planNet = S.tiers.map(t => [t.name, K.G.filter(r => r.tier === t.name && paid(r)).reduce((q, r) => q + r.total, 0)]).sort((x, y) => y[1] - x[1]), top = planNet[0] && planNet[0][1] > 0 ? planNet[0] : null;
  const ek = (l, v, sub, ic) => `<div class="card pad kpi ek"><div class="kpi-top"><div class="l">${l}</div><span class="ek-i">${ico(ic)}</span></div><div class="v">${v}</div><div class="ek-s">${sub}</div></div>`;
  const kpis = `<div class="grid g4" style="margin-bottom:14px">${ek('Total Earnings', money(K.net), dTxt, 'dollar')}${ek('Monthly Growth Rate', growth == null ? '\u2014' : (growth >= 0 ? '+' : '') + growth.toFixed(1) + '%', growth == null ? 'no data for last month' : 'Month to date vs last month', 'trend')}${ek('Receipts', String(nPaid), nPaid ? 'Avg ' + money(K.net / nPaid) + ' per receipt \u00b7 ' + periodLabel().toLowerCase() : 'None in ' + periodLabel().toLowerCase(), 'receipt')}${ek('Top plan', top ? esc(top[0]) : '\u2014', top ? money(top[1]) + ' \u00b7 ' + Math.round(top[1] / Math.max(1, K.net) * 100) + '% of earnings' : 'No earnings yet', 'star')}</div>`;
  let ca = a; if (n < 7) ca = addDays(b, -6);
  const cn = nDays(ca, b), bk = [];
  const PC = ['var(--accent)', '#0F766E', '#7C3AED', '#C2410C', '#DB2777', '#CA8A04'], pcol = i => PC[i % PC.length];
  const mk = (x, y, label, tip) => { const st = incomeStats(x, y); bk.push({ label, tip, vals: S.tiers.map(t => st.G.filter(r => r.tier === t.name && paid(r)).reduce((q, r) => q + r.total, 0)) }); };
  if (cn <= 31) for (let d = ca; d <= b; d = addDays(d, 1)) mk(d, d, String(+d.slice(8)), show(d));
  else for (let d = ca; d <= b; d = addDays(d, 7)) { const e = addDays(d, 6) > b ? b : addDays(d, 6); mk(d, e, show(d).slice(0, 6), show(d) + ' \u2013 ' + show(e)); }
  const sumv = x => x.vals.reduce((q, v) => q + v, 0);
  const mxv = (() => { const m = Math.max(1, ...bk.map(sumv)), p = Math.pow(10, Math.floor(Math.log10(m))), q = m / p; return (q <= 1 ? 1 : q <= 2 ? 2 : q <= 5 ? 5 : 10) * p; })();
  const kf = v => v >= 1000 ? (Math.round(v / 100) / 10) + 'k' : String(Math.round(v)), kmoney = v => '$' + kf(v);
  const grid = [0, 1, 2, 3, 4].map(i => `<div class="ir-gl" style="bottom:${i * 25}%"><span>${kmoney(mxv * i / 4)}</span></div>`).join('');
  const topI = bk.reduce((m, x, i) => sumv(x) > sumv(bk[m]) ? i : m, 0);
  const cols = bk.map((x, i) => { const tv = sumv(x); return `<div class="eo-col${i === topI && tv > 0 ? ' pk' : ''}" title="${esc(x.tip + ' \u00b7 ' + money(tv) + (tv ? ' (' + S.tiers.map((t, j) => t.name + ' ' + money(x.vals[j])).join(', ') + ')' : ''))}"><i style="height:${tv / mxv * 100}%">${tv ? `<em>${money(tv)}</em>` : ''}</i></div>`; }).join('');
  const many = bk.length > 16, xs = bk.map((x, i) => `<span>${many && i % 2 ? '' : esc(x.label)}</span>`).join('');
  const pill = delta == null ? '<span class="eo-vs">no previous data</span>' : `<span class="eo-pill ${delta >= 0 ? 'up' : 'dn'}">${ico('chev')}${delta >= 0 ? '+' : ''}${delta.toFixed(1)}%</span><span class="eo-vs">vs previous ${n === 1 ? 'day' : n + ' days'}</span>`;
  const chart = `<section class="ir-c ir-fill eo"><div class="ir-ch"><div><h3>Earning Overview</h3><div class="eo-tot"><b>${money(K.net)}</b>${pill}</div></div></div><div class="ir-cb"><div class="ir-plot" role="img" aria-label="Earnings per ${cn > 31 ? 'week' : 'day'}">${grid}${cols}</div><div class="ir-xs">${xs}</div></div></section>`;
  const pm = [['Cash', K.cash], ['KHQR', K.khqr], ['Card', K.card], ['Bank Transfer', K.bank]];
  const split = `<section class="ir-c dn-sm"><div class="ir-ch"><div><h3>Income by payment method</h3><small>Share of ${money(K.gross)} collected</small></div></div><div class="ir-cb">${donut(pm, 'income', { pie: true, fmt: money, aria: 'Income by payment method' })}</div></section>`;
  return head + periodBar() + kpis + `<div class="ir-g2">${chart}${split}</div>`;
}

/* ---------- plans & promos ---------- */
const planUse = n => S.members.filter(m => m.tier === n).length, planPromos = n => S.promos.filter(p => p.plans.includes(n)).length + S.settings.extDiscounts.filter(d => (d.plans || []).includes(n)).length;
function planCard(t, sel) { const used = planUse(t.name), pr = planPromos(t.name), lock = used || pr || S.tiers.length <= 1;
    const why = S.tiers.length <= 1 ? 'At least one plan is required' : used ? used + ' member(s) are on this plan' : pr + ' promo(s) use this plan';
    const on = planOn(t);
    return `<div class="card pad plan-card${on ? '' : ' off'}"><div class="plan-head"><div><h3>${esc(t.name)}${on ? '' : ' <span class="plan-off">Inactive</span>'}</h3><p class="muted sm">${esc(t.branch ? branchName(t.branch) : 'All branches')} · ${used} member${used === 1 ? '' : 's'}${pr ? ' · ' + pr + ' promo' + (pr === 1 ? '' : 's') : ''}</p></div><span class="row-actions">${can('plan.manage') ? `<label class="sw2" title="${on ? 'Active \u2014 click to turn off' : 'Inactive \u2014 click to turn on'}"><input type="checkbox" role="switch" ${on ? 'checked' : ''} data-act="planTog" data-id="${esc(t.name)}" aria-label="${esc(t.name)} active"><i></i></label>` : ''}${gate('plan.manage', ia('planEdit', esc(t.name), 'edit', 'Edit ' + t.name))}${gate('plan.manage', ia('planDelAsk', esc(t.name), 'trash', lock ? 'Cannot delete: ' + why : 'Delete ' + t.name, 'dng', lock ? 'disabled' : ''))}</span></div>
    <div style="margin:12px 0"><span style="font-size:28px;font-weight:700">${money(t.monthly)}</span><span class="muted"> / month</span><div class="muted">or ${money(t.yearly)} / year</div></div>
    <div class="sm" style="margin-top:10px">Max freeze: <b>${t.freezeMax} days</b> · Dependents: <b>${t.maxDeps}</b></div>
    ${entList(t)}</div>`;  }
const planFacs = t => FAC.filter(f => entOf(t, f.k).mode !== 'none');
const planList = () => {
  const q = (ui.plq || '').toLowerCase(), sf = ui.plstatus || 'all', fc = ui.plfac || 'all', so = ui.plsort || 'default';
  const L = S.tiers.filter(t => (sf === 'all' || (sf === 'ACTIVE') === planOn(t)) && (fc === 'all' || entOf(t, fc).mode !== 'none') &&
    (!q || (t.name + ' ' + (t.branch ? branchName(t.branch) : 'All branches') + ' ' + planFacs(t).map(f => f.n).join(' ')).toLowerCase().includes(q)));
  const cmp = { name: (x, y) => x.name.localeCompare(y.name), low: (x, y) => x.monthly - y.monthly, high: (x, y) => y.monthly - x.monthly, members: (x, y) => planUse(y.name) - planUse(x.name) };
  return cmp[so] ? L.sort(cmp[so]) : L;
};
/* Access summary for the list: only what the plan offers, colour-coded, with the limit */
const entShort = e => ({ addon: 'Add-on', optional: 'Optional', included: 'Included', unlimited: 'Unlimited', priority: 'Priority' })[e.mode] || (e.limit + '\u00d7/' + (({ week: 'wk', day: 'day', year: 'yr', term: 'term' })[e.per] || 'mo'));
const entTone = e => ({ addon: 'amber', optional: 'amber', included: 'ok', unlimited: 'ok', priority: 'blue' })[e.mode] || 'amber';
const planAccessCell = t => {
  const on = planFacs(t);
  const chips = on.map(f => { const e = entOf(t, f.k); return '<span class="ent-mini ' + entTone(e) + '" title="' + esc(f.n + ': ' + entShort(e) + (e.note ? ' \u00b7 ' + e.note : '')) + '">' + esc(f.n) + '<i>' + esc(entShort(e)) + '</i></span>'; }).join('');
  return '<div class="pl-acc"><div class="pl-acc-n"><b>' + on.length + '</b> of ' + FAC.length + ' facilities</div><div class="pl-chips">' + (chips || '<span class="muted sm">No facilities</span>') + '</div></div>';
};
const entMeans = (e, f) => ({ none: 'Not part of this plan. Entry to ' + f.door + ' is denied.', addon: 'Only with a paid add-on on top of the plan.', optional: 'Can be added to the plan for an extra fee.', included: 'Open to members during club hours.', unlimited: 'No limit on visits.', priority: 'Included, with priority when booking.' })[e.mode] || ('Up to ' + e.limit + ' visit' + (e.limit === 1 ? '' : 's') + ' per ' + (({ day: 'day', week: 'week', month: 'month', term: 'membership term' })[e.per] || 'month') + '; extra visits are denied.');
const planClasses = t => { const seen = {}, L = S.sessions.filter(x => !x.cancelled && x.date >= TODAY && (!x.plans || !x.plans.length || x.plans.includes(t.name)) && tierAt(t, roomBranch(x.loc))); L.forEach(x => { seen[x.title] = (seen[x.title] || 0) + 1; }); return { n: L.length, titles: Object.keys(seen).sort((a, b) => seen[b] - seen[a] || a.localeCompare(b)) }; };
/* Plan page: the plan's current access, opened from a row in the Plans table */
const planPage = t => {
  const used = planUse(t.name), pr = planPromos(t.name), perks = (t.perks || []).filter(Boolean), on = planOn(t), c = planClasses(t);
  const save = Math.max(0, (t.monthly || 0) * 12 - (t.yearly || 0));
  const stat = (k, v, sub) => '<div class="pp-stat"><span>' + k + '</span><b>' + v + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div>';
  const rule = (k, v) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>';
  const ent = FAC.map(f => { const e = entPre(t, f.k) || { mode: 'none' }; return '<li><div class="pp-en"><b>' + esc(f.n) + '</b></div>' + entCell(e) + '</li>'; }).join('');
  const chips = planBooks(t) && c.titles.length ? '<div class="pl-chips">' + c.titles.map(n => '<span class="ent-mini blue">' + esc(n) + '</span>').join('') + '</div>' : '';
  return `<div class="br-back"><button type="button" class="br-backbtn" data-act="plBack"><span class="br-ar">${ico('chev')}</span>Back to plans</button></div>
  <div class="pane-head"><div><h2 class="br-title">${esc(t.name)} <span class="st ${on ? 'ok' : ''}">${on ? 'Active' : 'Inactive'}</span></h2><p class="muted">${esc(t.branch ? branchName(t.branch) : 'All branches')}${t.created ? ' \u00b7 Created ' + show(t.created) : ''}</p>${t.description ? `<p class="pp-desc">${esc(t.description)}</p>` : ''}</div></div>
  <div class="pp-stats">${stat('Monthly', planCycles(t).includes('Monthly') ? money(t.monthly) : '\u2014', planCycles(t).includes('Monthly') ? 'per month' : 'not offered')}${stat('Yearly', planCycles(t).includes('Yearly') ? money(t.yearly) : '\u2014', !planCycles(t).includes('Yearly') ? 'not offered' : save && planCycles(t).length > 1 ? 'Save ' + money(save) + ' a year' : 'per year')}${stat('Members', used, used === 1 ? 'member on this plan' : 'members on this plan')}${stat('Promos', pr || 0, pr ? 'linked to this plan' : 'none linked')}</div>
  <div class="pp-grid">
    <section class="card pp-card pp-main"><h3>Access entitlements</h3><p class="muted sm">What members on this plan can use, and how entry is checked.</p><ul class="pp-ent">${ent}</ul></section>
    <div class="pp-side">
      <section class="card pp-card"><h3>Plan rules</h3><dl class="pp-rules">${rule('Joining fee', joinFee(t) ? money(joinFee(t)) : 'None') + rule('Duration', (planCycles(t).includes('Monthly') ? termDays(t, 'Monthly') + ' days (monthly)' : '') + (planCycles(t).length > 1 ? ' \u00b7 ' : '') + (planCycles(t).includes('Yearly') ? '365 days (yearly)' : '')) + rule('Class booking', planBooks(t) ? 'Allowed' : 'Not allowed') + rule('Family plan', isFamilyPlan(t) ? 'Yes' : 'No') + (isFamilyPlan(t) ? rule('Max family seats', t.maxDeps || 0) : '') + rule('Max freeze', t.freezeMax + ' days') + rule('Available at', esc(t.branch ? branchName(t.branch) : 'All branches'))}</dl></section>
      <section class="card pp-card"><h3>Bookable classes</h3><p class="muted sm">${!planBooks(t) ? 'Class booking is turned off for this plan.' : c.n ? c.n + ' upcoming session' + (c.n === 1 ? '' : 's') + ' across ' + c.titles.length + ' class' + (c.titles.length === 1 ? '' : 'es') : 'No upcoming sessions open to this plan'}</p>${chips}</section>
    </div>
  </div>`;
};
const plsel = () => ui.plsel || (ui.plsel = {});
const plLocked = t => planUse(t.name) || planPromos(t.name) || S.tiers.length <= 1;
const plDeletable = () => { const sel = plsel(); const picked = S.tiers.filter(t => sel[t.name] && !planUse(t.name) && !planPromos(t.name)); return picked.slice(0, Math.max(0, S.tiers.length - 1)); };
function plSync() { document.querySelectorAll('#plbody input[data-ind]').forEach(i => { i.indeterminate = i.dataset.ind === '1'; }); }
function plansBody() {
  const pv = ui.pview || 'list', all = planList(), pg = pgSlice('plans', all), list = pg.list, sel = plsel(), nPg = list.filter(t => sel[t.name]).length, nSel = S.tiers.filter(t => sel[t.name]).length, nDel = plDeletable().length;
  const allCb = `<input type="checkbox" aria-label="Select all on this page" data-act="plSelAll" ${list.length && nPg === list.length ? 'checked' : ''} ${list.length ? '' : 'disabled'} data-ind="${nPg > 0 && nPg < list.length ? 1 : 0}">`;
  const clr = gateH('plan.manage', `<button type="button" class="btn small cs-b-cancel" data-act="plSelDelAsk" ${nDel ? '' : 'disabled'}>${ico('trash')}Delete plans (${nDel})</button>`);
  const bar = nSel ? `<div class="cs-hsel" role="status"><label class="cs-hsel-cb">${allCb}</label><b>${nSel} selected</b><span class="cs-hsel-r">${clr}</span></div>` : '';
  const sw = t => { const on = planOn(t), lock = !can('plan.manage'); return `<span class="u-sw"><button type="button" class="tgl ${on ? 'on' : ''}" role="switch" aria-checked="${on}" aria-label="${esc(t.name)} ${on ? 'active' : 'inactive'}" title="${on ? 'Active \u2013 click to turn off' : 'Inactive \u2013 click to turn on'}" data-act="planTog" data-id="${esc(t.name)}" ${lock ? 'disabled' : ''}><i></i></button><span class="u-sw-l ${on ? 'on' : ''}">${on ? 'Active' : 'Inactive'}</span></span>`; };
  const acts = t => { const why = S.tiers.length <= 1 ? 'At least one plan is required' : planUse(t.name) ? planUse(t.name) + ' member(s) are on this plan' : planPromos(t.name) + ' promo(s) use this plan', lock = plLocked(t); return `<div class="cs-acts">${gate('plan.manage', ia('planEdit', esc(t.name), 'edit', 'Edit ' + t.name))}${gate('plan.manage', ia('planDelAsk', esc(t.name), 'trash', lock ? 'Cannot delete: ' + why : 'Delete ' + t.name, 'dng', lock ? 'disabled' : ''))}</div>`; };
  if (pv === 'card') { const cards = all.map(t => planCard(t, sel)).join(''); return `<div class="grid g3">${cards || '<p class="muted">No plans match.</p>'}</div>`; }
    const rows = list.map(t => { const used = planUse(t.name), pr = planPromos(t.name), on = planOn(t);
    return `<tr class="${on ? '' : 'off'}${sel[t.name] ? ' sel' : ''}" data-act="plShow" data-id="${esc(t.name)}" title="View access for ${esc(t.name)}"><td class="mt-cb" data-act="plSel" data-id="${esc(t.name)}"><input type="checkbox" aria-label="Select ${esc(t.name)}" data-act="plSel" data-id="${esc(t.name)}" ${sel[t.name] ? 'checked' : ''}></td><td><div class="pl-nm"><div><b class="pname">${esc(t.name)}</b><div class="muted sm pl-ds">${esc(t.description || (t.branch ? branchName(t.branch) : 'All branches'))}</div></div></div></td><td>${planCycles(t).includes('Monthly') ? `<b>${money(t.monthly)}</b> <span class="muted sm">/ month</span>` : `<b>${money(t.yearly)}</b> <span class="muted sm">/ year</span>`}${planCycles(t).length > 1 ? `<div class="muted sm">${money(t.yearly)} / year</div>` : ''}</td><td>${joinFee(t) ? money(joinFee(t)) : '<span class="muted">None</span>'}</td><td>${planCycles(t).includes('Monthly') ? termDays(t, 'Monthly') + ' days' : '365 days'}</td><td>${isFamilyPlan(t) ? 'Up to ' + (t.maxDeps || 0) + ' seats' : '<span class="muted">Individual</span>'}</td><td><b>${used}</b> <span class="muted sm">member${used === 1 ? '' : 's'}</span><div class="muted sm">${pr ? pr + ' promo' + (pr === 1 ? '' : 's') : 'No promos'}</div></td><td>${t.created ? show(t.created) : '\u2014'}</td><td data-act="bnone">${sw(t)}</td><td class="cs-ta" data-act="bnone">${acts(t)}</td></tr>`; }).join('') || '<tr><td colspan="10" class="empty">No plans match.</td></tr>';
  return `<div class="cs-tw">${bar}<div class="table-wrap"><table class="cs-table"><thead><tr><th class="mt-cb" data-act="plSelAll">${allCb}</th><th>Plan</th><th>Price</th><th>Joining fee</th><th>Duration</th><th>Family</th><th>Usage</th><th>Created at</th><th>Status</th><th class="cs-ta"><span class="sr-only">Actions</span></th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}
function plansPane() {
  const pv = ui.pview = 'list';
  void pv;
  return `<div class="${pv === 'card' ? 'plan-cards' : 'card'}"><div class="cs-tool"><div class="cs-fl"><div class="cs-q"><span>${ico('search')}</span><input type="search" id="plq" placeholder="Search plans" aria-label="Search plans" value="${esc(ui.plq || '')}"></div><select id="plstatus" aria-label="Filter by status"><option value="all">All statuses</option>${opts([['ACTIVE', 'Active'], ['INACTIVE', 'Inactive']], ui.plstatus || 'all')}</select></div>
    <div class="cs-fr">${gate('plan.manage', `<button class="btn primary" data-act="planNew">${ico('plus')}New plan</button>`)}</div></div>
    <div id="plbody">${plansBody()}</div><div id="plpg">${pv === 'card' ? '' : pgFoot('plans')}</div></div>`;
}
const pStatus = p => p.active === false ? ['INACTIVE', ''] : p.end < TODAY ? ['EXPIRED', 'bad'] : (p.limit != null && (p.used || 0) >= p.limit) ? ['EXHAUSTED', 'warn'] : p.start > TODAY ? ['SCHEDULED', 'info'] : ['ACTIVE', 'ok'];
const discItems = () => S.settings.extDiscounts.filter(d => d.type === 'percent' || d.type === 'amount').map(d => Object.assign({}, d, { __d: true }));
const discStatus = d => d.active === false ? ['INACTIVE', ''] : d.end && d.end < TODAY ? ['EXPIRED', 'bad'] : d.start && d.start > TODAY ? ['SCHEDULED', 'info'] : ['ACTIVE', 'ok'];
const pStat = p => p.__d ? discStatus(p) : pStatus(p);
const pkey = p => (p.__d ? 'd:' : 'p:') + p.id;
const promoList = () => { const q = (ui.pq || '').trim().toLowerCase(), tf = ui.ptype || 'all', sf = ui.pstatus || 'all'; return [...S.promos, ...discItems()].filter(p => (tf === 'all' || (tf === 'code') === !p.__d) && (sf === 'all' || pStat(p)[0] === sf) && (!q || ((p.code || '') + ' ' + p.name + ' ' + (p.__d ? catLabel(p.cat) : '')).toLowerCase().includes(q))); };
const tgPlans = (plans, term) => '<div class="tgs">' + ((plans || []).length ? plans.map(n => `<span class="tg">${esc(n)}</span>`).join('') : '<span class="tg all">All plans</span>') + '</div>' + (term && term !== 'any' ? `<div class="muted sm">${esc(term)} billing only</div>` : '');
const typeTag = isCode => isCode ? '<span class="pk-st code">PROMO CODE</span>' : '<span class="pk-st chk">CHECKOUT</span>';
const discAmt = x => `<b>${x.type === 'percent' ? x.value + '%' : money(x.value)}</b><div class="muted sm">${x.type === 'percent' ? 'Percentage' : 'Fixed amount'}</div>`;
const discExternal = d => !((d.plans || []).length || (d.term && d.term !== 'any'));
const pSw = (p, st, act) => { const on = p.active !== false, lock = !can('promo.manage'), lbl = st[0] === 'INACTIVE' ? 'Paused' : st[0].charAt(0) + st[0].slice(1).toLowerCase(), tip = on ? 'On \u2013 click to pause' : 'Paused \u2013 click to resume'; return `<td><span class="u-sw"><button type="button" class="tgl ${on ? 'on' : ''}" role="switch" aria-checked="${on}" aria-label="${esc(p.name)} ${on ? 'on' : 'off'}" title="${tip}" data-act="${act}" data-id="${p.id}" ${lock ? 'disabled' : ''}><i></i></button><span class="u-sw-l ${st[1]}">${esc(lbl)}</span></span></td>`; };
const pCb = p => `<td class="mt-cb" data-act="pSel" data-id="${pkey(p)}"><input type="checkbox" aria-label="Select ${esc(p.name)}" data-act="pSel" data-id="${pkey(p)}" ${psel()[pkey(p)] ? 'checked' : ''}></td>`;
const discRow = d => {
  const st = discStatus(d);
  const applies = discExternal(d) ? `<div class="tgs"><span class="tg ext">${esc(catLabel(d.cat))}</span></div>${d.cat === 'bank' ? `<div class="muted sm">${d.method && d.method !== 'any' ? 'Pay by ' + esc(d.method) : 'Any payment method'}</div>` : ''}` : tgPlans(d.plans, d.term);
  return `<tr class="${d.active === false ? 'off' : ''}${psel()[pkey(d)] ? ' sel' : ''}">${pCb(d)}<td><b class="pname">${esc(d.name)}</b><div class="muted sm">${discExternal(d) ? 'External / Checkout' : 'Membership plans'}</div></td><td>${typeTag(false)}</td><td>${discAmt(d)}</td><td>${applies}</td><td>${d.start && d.end ? `${show(d.start)}<div class="muted sm">to ${show(d.end)}</div>` : '<span class="muted">No expiry</span>'}</td><td class="usage"><div class="usage-t"><b>${extUsed(d)}</b> used \u00b7 unlimited</div></td>${pSw(d, st, 'discTog')}
  <td class="right"><span class="row-actions" style="justify-content:flex-end">${st[0] === 'EXPIRED' ? gate('promo.manage', ia('discDup', d.id, 'copy', 'Duplicate ' + d.name)) : ''}${gate('promo.manage', ia('discEdit', d.id, 'edit', 'Edit ' + d.name))}${gate('promo.manage', ia('discDelAsk', d.id, 'trash', 'Remove ' + d.name, 'dng'))}</span></td></tr>`;
};
function promoRows() {
  return pgSlice('promos', promoList()).list.map(p => {
    if (p.__d) return discRow(p);
    const st = pStatus(p), used = p.used || 0, pct = p.limit ? Math.min(100, Math.round(used / p.limit * 100)) : 0;
    return `<tr class="${p.active === false ? 'off' : ''}${psel()[pkey(p)] ? ' sel' : ''}">${pCb(p)}<td><b class="pname">${esc(p.name)}</b><div class="muted sm"><span class="pcode">${esc(p.code)}</span></div></td><td>${typeTag(true)}</td>
      <td>${discAmt(p)}</td>
      <td>${tgPlans(p.plans, p.term)}</td>
      <td>${show(p.start)}<div class="muted sm">to ${show(p.end)}</div></td>
      <td class="usage"><div class="usage-t"><b>${used}</b>${p.limit != null ? ' <span class="muted">/ ' + p.limit + ' used</span>' : ' used \u00b7 unlimited'}</div>${p.limit != null ? `<div class="ubar ${pct >= 100 ? 'red' : pct >= 80 ? 'amber' : ''}" role="progressbar" aria-label="${esc(p.code)} usage" aria-valuemin="0" aria-valuemax="${p.limit}" aria-valuenow="${used}"><i style="width:${pct}%"></i></div>` : ''}</td>
      ${pSw(p, st, 'promoTog')}
      <td class="right"><span class="row-actions" style="justify-content:flex-end">${st[0] === 'EXPIRED' ? gate('promo.manage', ia('promoDup', p.id, 'copy', 'Duplicate ' + p.code)) : ''}${gate('promo.manage', ia('promoEdit', p.id, 'edit', (st[0] === 'EXHAUSTED' ? 'Increase limit for ' : 'Edit ') + p.code))}${gate('promo.manage', ia('promoDelAsk', p.id, 'trash', 'Delete ' + p.code, 'dng'))}</span></td></tr>`; }).join('') || '<tr><td colspan="9" class="empty">No promotions found.</td></tr>';
}
const psel = () => ui.psel || (ui.psel = {});
const pselItems = () => { const sel = psel(); return [...S.promos, ...discItems()].filter(p => sel[pkey(p)]); };
function promoBody() {
  const list = pgSlice('promos', promoList()).list, sel = psel(), nPg = list.filter(p => sel[pkey(p)]).length, nSel = pselItems().length;
  const allCb = `<input type="checkbox" aria-label="Select all on this page" data-act="pSelAll" ${list.length && nPg === list.length ? 'checked' : ''} ${list.length ? '' : 'disabled'} data-ind="${nPg > 0 && nPg < list.length ? 1 : 0}">`;
  const bar = nSel ? `<div class="cs-hsel" role="status"><label class="cs-hsel-cb">${allCb}</label><b>${nSel} selected</b><span class="cs-hsel-r">${gateH('promo.manage', `<button type="button" class="btn small cs-b-cancel" data-act="pSelDelAsk">${ico('trash')}Delete (${nSel})</button>`)}</span></div>` : '';
  return `<div class="cs-tw">${bar}<div class="table-wrap"><table class="cs-table"><thead><tr><th class="mt-cb" data-act="pSelAll">${allCb}</th><th>Promotion</th><th>Type</th><th>Discount</th><th>Applies to</th><th>Valid dates</th><th>Usage</th><th>Status</th><th class="right"><span class="sr-only">Actions</span></th></tr></thead><tbody id="prows">${promoRows()}</tbody></table></div></div>`;
}
function mDelPromos() {
  const items = pselItems();
  return alertDlg({ title: `Delete ${items.length} promotion${items.length === 1 ? '' : 's'}?`, text: 'They can no longer be applied at checkout. Past receipts keep them for the record. This can\u2019t be undone.', target: `<div class="ad-list">${items.slice(0, 6).map(p => adWho(`<span class="av">${ico('tag')}</span>`, p.name, p.__d ? 'Checkout discount' : esc(p.code))).join('')}${items.length > 6 ? `<p class="muted sm">+ ${items.length - 6} more</p>` : ''}</div>`, act: 'promosDel', confirm: `${ico('trash')}Delete ${items.length} promotion${items.length === 1 ? '' : 's'}` });
}
function promosPane() {
  const sOpts = [['ACTIVE', 'Active'], ['SCHEDULED', 'Scheduled'], ['EXPIRED', 'Expired'], ['EXHAUSTED', 'Exhausted'], ['INACTIVE', 'Paused']];
  return `<section class="card promo-card"><div class="cs-tool"><div class="cs-fl"><div class="cs-q"><span>${ico('search')}</span><input type="search" id="pq" placeholder="Search promotions" aria-label="Search promotions" value="${esc(ui.pq || '')}"></div><select id="ptype" aria-label="Filter by type"><option value="all">All types</option>${opts([['code', 'Promo code'], ['checkout', 'Checkout discount']], ui.ptype || 'all')}</select><select id="pstatus" aria-label="Filter by status"><option value="all">All statuses</option>${opts(sOpts, ui.pstatus || 'all')}</select></div>${gate('promo.manage', `<button class="btn primary" data-act="promoNew">${ico('plus')}New Promotion</button>`)}</div>
  <div id="pbody">${promoBody()}</div><div id="ppg">${pgFoot('promos')}</div></section>
`;
}
function capForm() {
  const cap = S.settings.deskDiscountCapPct;
  return `<form class="disc-cap" data-form="deskcap" autocomplete="off"><label>Front Desk discount cap<span class="hint">Highest checkout discount Front Desk may give, as a % of the plan price. Admin can override.</span></label><span class="disc-cap-in"><input type="number" name="cap" min="0" max="100" step="1" value="${cap}" aria-label="Front Desk discount cap in percent" ${can('promo.manage') ? '' : 'disabled'}><span>%</span>${gate('promo.manage', '<button class="btn" type="submit">Save cap</button>')}</span><p class="err" data-err></p></form>`;
}
/* ---------- access tracker, leakage & upsell (admin) ---------- */
const evOf = v => v.type === 'IN' ? 'CHECK_IN' : v.type === 'OUT' ? 'CHECK_OUT' : 'DENIED';
const evTone = v => v.type === 'DENIED' ? 'red' : v.type === 'OUT' ? 'blue' : v.ovr ? 'amber' : 'green';
const reasonTone = r => (r === 'TIER_RESTRICTED' || r === 'QUOTA_EXCEEDED' || r === 'OUTSIDE_HOURS') ? 'amber' : 'red';
const sinceMs = n => Date.now() - n * 864e5;
const deniedSince = n => VIS().filter(v => v.type === 'DENIED' && new Date(v.t).getTime() >= sinceMs(n));
function accessStats() { const d7 = deniedSince(7), c = r => d7.filter(v => v.reason === r).length; return { total: d7.length, tier: c('TIER_RESTRICTED'), exp: c('EXPIRED'), frz: c('FROZEN'), quota: c('QUOTA_EXCEEDED'), ovr: S.overrides.filter(o => new Date(o.at).getTime() >= sinceMs(7)).length }; }
const entRank = e => e.mode === 'none' ? 0 : e.mode === 'addon' ? 1 : e.mode === 'optional' ? 2 : e.mode === 'limited' ? 3 + (e.limit || 0) * ({ day: 30, week: 4, term: 1 }[e.per] || 1) / 1000 : 10;
function upsellList() {
  const by = {};
  deniedSince(30).filter(v => v.reason === 'TIER_RESTRICTED' || v.reason === 'QUOTA_EXCEEDED').forEach(v => { const m = member(v.memberId); if (!m || !facOfDoor(v.door)) return; const k = main(m).id + '|' + v.door; (by[k] = by[k] || { m: main(m), door: v.door, n: 0, q: 0 }).n++; if (v.reason === 'QUOTA_EXCEEDED') by[k].q++; });
  return Object.values(by).filter(x => x.n >= 2 || x.q >= 1).map(x => {
    const cur = tier(x.m.tier), f = facOfDoor(x.door), ec = entOf(cur, f.k);
    const up = S.tiers.filter(t => t.monthly > cur.monthly && entRank(entOf(t, f.k)) > entRank(ec)).sort((a, b) => a.monthly - b.monthly)[0];
    return up ? Object.assign(x, { cur, up, f, uplift: up.monthly - cur.monthly }) : null;
  }).filter(Boolean).sort((a, b) => b.n - a.n);
}
function leakWidget(compact) {
  const st = accessStats(), up = upsellList(), uplift = up.reduce((n, x) => n + x.uplift, 0);
  const tile = (l, v, sub, tone) => `<div class="lk-tile ${tone || ''}"><span>${l}</span><b>${v}</b><small>${sub}</small></div>`;
  return `<section class="card pad lk-card"><div class="lk-head"><div><h3>Access leakage &amp; upsell</h3><p class="muted sm">Denied card taps in the last 7 days. Tier and quota denials are upgrade opportunities; overrides are staff exceptions.</p></div>${compact ? '<button class="btn small" data-act="goAccess">View tracker</button>' : ''}</div>
   <div class="lk-tiles">${tile('Denied attempts', st.total, 'last 7 days', 'red')}${tile('Tier restricted', st.tier, 'plan doesn\u2019t include it', 'amber')}${tile('Quota exceeded', st.quota, 'monthly limit hit', 'amber')}${tile('Expired / frozen', st.exp + st.frz, 'renewal follow-up', '')}${tile('Staff overrides', st.ovr, 'admitted manually', 'blue')}${tile('Upsell potential', money(uplift) + '/mo', up.length + ' opportunit' + (up.length === 1 ? 'y' : 'ies'), 'green')}</div>
   ${up.length ? `<div class="table-wrap" style="margin-top:12px"><table class="al-table"><thead><tr><th>Member</th><th>Blocked at</th><th>Denials (30d)</th><th>Suggested upgrade</th></tr></thead><tbody>${up.slice(0, compact ? 3 : 8).map(x => `<tr><td><div class="b">${esc(x.m.name)}</div><div class="muted sm">${esc(x.cur.name)} \u00b7 ${x.m.id}</div></td><td>${esc(x.door)}</td><td>${x.n}${x.q ? ' <span class="muted sm">(' + x.q + ' quota)</span>' : ''}</td><td><b>${esc(x.up.name)}</b> <span class="muted sm">+${money(x.uplift)}/mo</span></td></tr>`).join('')}</tbody></table></div>` : '<p class="muted sm" style="margin-top:10px">No upsell opportunities in the last 30 days.</p>'}</section>`;
}
const tierLbl = n => String(n).replace(/^(\S+) (\S+)$/, '$1 ($2)');
const entUnl = e => (e && (e.mode === 'included' || e.mode === 'priority')) ? Object.assign({}, e, { mode: 'unlimited' }) : e;
const entCell = e => {
  const chip = (cls, icon, txt) => '<span class="ent-chip ' + cls + '">' + ico(icon) + esc(txt) + '</span>';
  if (e.mode === 'none') return chip('none', 'x', 'Not included');
  if (e.mode === 'addon') return chip('amber', 'plus', 'Add-on');
  if (e.mode === 'optional') return chip('amber', 'plus', 'Optional');
  if (e.mode === 'included') return chip('ok', 'tick', 'Included');
  if (e.mode === 'unlimited') return chip('ok', 'tick', 'Unlimited');
  if (e.mode === 'priority') return chip('blue', 'star', 'Priority');
  return chip('amber', 'clock', e.limit + '\u00d7 / ' + (({ day: 'day', week: 'week', year: 'year', term: 'term' })[e.per] || 'month'));
};
const entNote = e => '';  /* labels can no longer be set, so none are shown */
const entList = (t, noHead) => '<div class="ent2">' + (noHead ? '' : '<h4>Access entitlements</h4>') + '<ul>' + FAC.map(f => { const e = entPre(t, f.k) || { mode: 'none' }; return '<li><span class="ent-n"><b>' + esc(f.n) + '</b>' + entNote(e) + '</span>' + entCell(e) + '</li>'; }).join('') + '</ul></div>';
const accessList = () => { const q = (ui.xq || '').trim().toLowerCase(), ev = ui.xev || 'all', rs = ui.xrs || 'all';
  return [...VIS()].sort((a, b) => b.t.localeCompare(a.t)).filter(v => (ev === 'all' || evOf(v) === ev) && (rs === 'all' || v.reason === rs) && (!q || (((member(v.memberId) || {}).name || '') + ' ' + v.memberId + ' ' + (v.door || '')).toLowerCase().includes(q))); };
const apCell = door => { const f = facOfDoor(door); return f ? `<div class="b">${esc(f.n)}</div><div class="muted sm">${esc(f.door)}</div>` : `<div class="b">${esc(door || 'Main entrance')}</div><div class="muted sm">${door === 'Freeze request' ? 'Plan rule' : 'Club gate'}</div>`; };
const reasonTag = r => `<span class="al-tag tone-${reasonTone(r)}">${esc(REASON[r] || r || 'Unknown')}</span>`;
const denialText = v => { const m = member(v.memberId), t = m ? main(m).tier : '', f = facOfDoor(v.door), cap = f ? f.n : (v.door || 'the club');
  if (v.door === 'Freeze request') return (REASON[v.reason] || '') + (v.note && v.note !== v.reason ? ' \u00b7 ' + v.note : '');
  return { TIER_RESTRICTED: t + ' plan doesn\u2019t include ' + cap, QUOTA_EXCEEDED: 'Plan limit reached for ' + cap, EXPIRED: 'Membership expired', FROZEN: 'Membership is frozen' }[v.reason] || (REASON[v.reason] || ''); };
function accessBody() {
  const all = accessList(), pg = pgSlice('access', all), list = pg.list;
  const rows = list.map(v => { const m = member(v.memberId); return `<tr><td class="nowrap"><div class="al-d">${auditDate(v.t)}</div><div class="al-m">${auditTime(v.t)}</div></td><td><div class="b">${esc(m ? m.name : v.memberId)}</div><div class="muted sm">${m ? esc(main(m).tier) + ' \u00b7 ' : ''}${v.memberId}</div></td><td>${apCell(v.door)}</td>
    <td><span class="al-tag tone-${evTone(v)}">${evOf(v)}</span>${v.ovr ? ' <span class="al-tag tone-amber">OVERRIDE</span>' : ''}</td><td>${v.type === 'DENIED' ? reasonTag(v.reason) : '<span class="muted">\u2014</span>'}</td><td class="muted sm">${esc(v.type === 'DENIED' ? denialText(v) : (v.note || ''))}</td></tr>`; }).join('') || '<tr><td colspan="6" class="empty">No access events match.</td></tr>';
  return `<div class="table-wrap"><table class="al-table"><thead><tr><th>Timestamp</th><th>Member</th><th>Access point</th><th>Event</th><th>Denial reason</th><th>Details</th></tr></thead><tbody>${rows}</tbody></table></div>${pgFoot('access')}`;
}
function overridePane() {
  const rows = S.overrides.map(o => { const m = member(o.memberId); return `<tr><td class="nowrap"><div class="al-d">${auditDate(o.at)}</div><div class="al-m">${auditTime(o.at)}</div></td><td><div class="b">${esc(o.staff)}</div><div class="muted sm">${auditRoleTxt(o.role)}</div></td><td><div class="b">${esc(m ? m.name : o.memberId)}</div><div class="muted sm">${m ? esc(main(m).tier) + ' \u00b7 ' : ''}${o.memberId}</div></td><td>${apCell(o.door)}</td><td>${reasonTag(o.denied)}</td><td><div class="b">${esc(o.why)}</div><div class="muted sm">${esc(o.note)}</div></td></tr>`; }).join('') || '<tr><td colspan="6" class="empty">No staff overrides yet.</td></tr>';
  return `<section class="card" style="margin-top:16px"><div class="pad lk-head"><div><h3>Staff override audit trail</h3><p class="muted sm">Every time staff admitted a member after a denied tap: who, when, what was denied and why. Also recorded in the Audit Log.</p></div></div><div class="table-wrap"><table class="al-table"><thead><tr><th>Timestamp</th><th>Staff</th><th>Member</th><th>Access point</th><th>Denied for</th><th>Override reason</th></tr></thead><tbody>${rows}</tbody></table></div></section>`;
}
function accessLogCard() {
  return `<div class="pane-title"><h3>Access log</h3><p class="muted sm">Self-service card CHECK_IN, CHECK_OUT and DENIED attempts, with the reason for every denial.</p></div>
  <section class="card"><div class="toolbar"><input type="search" id="xq" placeholder="Search member or access point" aria-label="Search access log" value="${esc(ui.xq || '')}"><select id="xev" aria-label="Event"><option value="all">All events</option>${opts([['CHECK_IN', 'CHECK_IN'], ['CHECK_OUT', 'CHECK_OUT'], ['DENIED', 'DENIED']], ui.xev || 'all')}</select><select id="xrs" aria-label="Denial reason"><option value="all">All reasons</option>${opts(Object.keys(REASON).map(r => [r, REASON[r]]), ui.xrs || 'all')}</select></div>
  <div id="xbody">${accessBody()}</div></section>`;
}
function tabPlans() {
  const pt = ui.ptab === 'promos' ? 'promos' : 'plans';
  const pp = pt === 'plans' && ui.plPage ? S.tiers.find(x => x.name === ui.plPage) : null;
  if (ui.plPage && !pp) ui.plPage = null;
  if (pp) return `<div class="tab-pane">${planPage(pp)}</div>`;
  return `<div class="page-head"><div><h2>Plans & promos</h2><p class="muted">Manage membership plans and the promos that apply to them.</p></div></div>
  <div class="tabs" role="tablist">${[['plans', 'Plans', S.tiers.length], ['promos', 'Promo Codes & Discounts', S.promos.length + discItems().length]].map(([id, l, n]) => `<button role="tab" class="tab ${pt === id ? 'on' : ''}" aria-selected="${pt === id}" data-act="ptab" data-id="${id}">${l}${n == null ? '' : `<span class="tab-n">${n}</span>`}</button>`).join('')}</div>
  <div class="tab-pane">${pt === 'plans' ? plansPane() : promosPane()}</div>`;
}

/* ---------- users (Administration) ---------- */
const contactOf = u => (u.email && u.email !== '—') ? u.email : (u.phone || '—');
const userSelf = u => u.name === RBAC.ROLES[S.role].user;
const adminsActive = () => S.users.filter(u => u.role === 'admin' && u.status === 'ACTIVE');
const userList = () => { const q = (ui.uq || '').toLowerCase(), rf = ui.urole || 'all', sf = ui.ustatus || 'all'; return S.users.filter(u => (rf === 'all' || u.role === rf) && (sf === 'all' || u.status === sf) && (!q || (u.name + u.uid + u.email + u.phone).toLowerCase().includes(q))); };
/* user list: same table / card layout and toolbar as the Classes list */
/* Selected users that may be deleted: never your own account, and at least one active Admin must remain. */
function uDeletable() {
  const sel = usel(), picked = S.users.filter(u => sel[u.id] && !userSelf(u));
  const keep = adminsActive().filter(a => !picked.includes(a));
  return keep.length ? picked : picked.filter(u => !(u.role === 'admin' && u.status === 'ACTIVE'));
}
const usel = () => ui.usel || (ui.usel = {});
const uselN = () => { const sel = usel(); return S.users.filter(u => sel[u.id]).length; };
function usSync() { document.querySelectorAll('#ubody input[data-ind]').forEach(i => { i.indeterminate = i.dataset.ind === '1'; }); }
function usersBody() {
  const list = pgSlice('users', userList()).list, card = false, sel = usel(), nPg = list.filter(u => sel[u.id]).length, nSel = uselN();
  const acts = u => `<div class="cs-acts">${gate('user.manage', ia('userEdit', u.id, 'edit', 'Edit ' + u.name))}${gate('user.manage', ia('userDelAsk', u.id, 'trash', userSelf(u) ? 'You cannot delete your own account' : 'Delete ' + u.name, 'dng', userSelf(u) ? 'disabled' : ''))}</div>`;
  const st = u => `<span class="cs-st ${u.status === 'ACTIVE' ? 'green' : 'grey'}">${esc(u.status)}</span>`;
  const stSw = u => { const on = u.status === 'ACTIVE', lock = !can('user.manage') || userSelf(u); return `<span class="u-sw"><button type="button" class="tgl ${on ? 'on' : ''}" role="switch" aria-checked="${on}" aria-label="${esc(u.name)} ${on ? 'active' : 'disabled'}" title="${userSelf(u) ? 'You can\u2019t disable your own account' : on ? 'Active \u2013 click to disable' : 'Disabled \u2013 click to activate'}" data-act="uTog" data-id="${u.id}" ${lock ? 'disabled' : ''}><i></i></button><span class="u-sw-l ${on ? 'on' : ''}">${on ? 'Active' : 'Disabled'}</span></span>`; };
  const you = u => userSelf(u) ? ' <span class="chip">You</span>' : '';
  const allCb = `<input type="checkbox" aria-label="Select all on this page" data-act="uSelAll" ${list.length && nPg === list.length ? 'checked' : ''} ${list.length ? '' : 'disabled'} data-ind="${nPg > 0 && nPg < list.length ? 1 : 0}">`;
  const nDel = uDeletable().length;
  const clr = gateH('user.manage', `<button type="button" class="btn small cs-b-cancel" data-act="uSelDelAsk" ${nDel ? '' : 'disabled'}>${ico('trash')}Delete users (${nDel})</button>`);
  if (card) return `<div class="cs-hsel static ${nSel ? 'on' : ''}" role="status"><label class="cs-hsel-cb">${allCb}</label><b>${nSel ? nSel + ' selected' : 'Select all on this page'}</b><span class="cs-hsel-r">${nSel ? clr : ''}</span></div>` + (list.length ? `<div class="cs-cards">${list.map(u => `<article class="cs-card ${u.status === 'ACTIVE' ? '' : 'cs-off'}${sel[u.id] ? ' sel' : ''}"><header><div class="who"><input type="checkbox" class="uc-cb" aria-label="Select ${esc(u.name)}" data-act="uSel" data-id="${u.id}" ${sel[u.id] ? 'checked' : ''}>${avatar(u)}<div><b>${esc(u.name)}${you(u)}</b><div class="muted sm">@${esc(u.uid)}</div></div></div>${st(u)}</header>
      <div class="cs-when"><span class="role-badge ${u.role}">${esc(tr(RBAC.ROLES[u.role].label))}</span>${ico('pin')}<span>${esc(u.branch ? branchName(u.branch) : 'All branches')}</span></div>
      <div class="muted sm">${esc(contactOf(u))}${u.phone && u.phone !== '\u2014' && contactOf(u) !== u.phone ? ' \u00b7 ' + esc(u.phone) : ''}</div><div class="muted sm">Created ${show(u.created)}</div>
      <footer>${acts(u)}</footer></article>`).join('')}</div>` : '<div class="cs-empty">No users match.</div>');
  const rows = list.map(u => `<tr class="${u.status === 'ACTIVE' ? '' : 'cs-off'}${can('user.manage') ? ' click' : ''}${sel[u.id] ? ' sel' : ''}" ${can('user.manage') ? 'data-act="userEdit" data-id="' + u.id + '"' : ''}><td class="mt-cb" data-act="uSel" data-id="${u.id}"><input type="checkbox" aria-label="Select ${esc(u.name)}" data-act="uSel" data-id="${u.id}" ${sel[u.id] ? 'checked' : ''}></td><td><div class="who">${avatar(u)}<div><div class="b">${esc(u.name)}${you(u)}</div><div class="muted sm">@${esc(u.uid)} \u00b7 ${esc(contactOf(u))}</div></div></div></td>
    <td><span class="role-badge ${u.role}">${esc(tr(RBAC.ROLES[u.role].label))}</span></td><td>${esc(u.branch ? branchName(u.branch) : 'All branches')}</td><td>${stSw(u)}</td><td class="hide-sm">${esc(u.phone)}</td><td class="hide-sm">${show(u.created)}</td><td class="cs-ta">${acts(u)}</td></tr>`).join('') || '<tr><td colspan="8" class="empty">No users match.</td></tr>';
  const bar = nSel ? `<div class="cs-hsel" role="status"><label class="cs-hsel-cb">${allCb}</label><b>${nSel} selected</b><span class="cs-hsel-r">${clr}</span></div>` : '';
  return `<div class="cs-tw">${bar}<div class="table-wrap"><table class="cs-table"><thead><tr><th class="mt-cb" data-act="uSelAll">${allCb.replace(' data-ind=', ' data-ind=')}</th><th>User</th><th>Role</th><th>Branch</th><th>Status</th><th class="hide-sm">Phone</th><th class="hide-sm">Created</th><th class="cs-ta"><span class="sr-only">Actions</span></th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}
const permNorm = d => JSON.stringify(RBAC.EDITABLE.map(r => [r, d[r].tabs.slice().sort(), d[r].actions.slice().sort()]));
const permDraft = () => ui.perm || (ui.perm = RBAC.clone(RBAC.snapshot()));
const permDirty = () => !!ui.perm && permNorm(ui.perm) !== permNorm(RBAC.snapshot());
function rolesPane() {
  const d = permDraft(), dirty = permDirty(), P = RBAC.PERMS, editable = can('user.manage');
  const on = (role, p) => role === 'admin' ? true : (p.kind === 'tab' ? d[role].tabs.includes(p.id) : d[role].actions.includes(p.id));
  const count = role => P.filter(p => on(role, p)).length;
  const RN = { admin: 'ADMIN', desk: 'FRONT DESK', coach: 'COACH' };
  const cards = ['admin', 'desk', 'coach'].map(r => `<div class="rl-card ${r}"><div class="rl-top"><span class="rb ${r}">${RN[r]}</span>${r === 'admin' ? `<span class="rl-lock" title="Core admin privileges are locked">${ico('lock')}Locked</span>` : ''}</div>
    <div class="rl-n"><b>${S.users.filter(u => u.role === r && u.status === 'ACTIVE').length}</b><span class="muted"> active staff</span></div><div class="rl-p"><b>${count(r)}</b><span class="muted"> / ${P.length} permissions enabled</span></div></div>`).join('');
  const cell = (role, p) => {
    if (role === 'admin') return `<td class="pc"><input type="checkbox" checked disabled title="Admin always has full access (locked)" aria-label="${esc(RN[role])}: ${esc(p.name)} (locked)"></td>`;
    const v = on(role, p), locked = p.kind === 'tab' && RBAC.LOCKED_TABS.includes(p.id);
    return `<td class="pc"><input type="checkbox" ${v ? 'checked' : ''} ${locked || !editable ? 'disabled' : ''} ${locked ? 'title="Every role keeps the dashboard"' : ''} aria-label="${esc(RN[role])}: ${esc(p.name)}" data-act="pt" data-id="${role}|${p.kind}:${p.id}"></td>`; };
  const rows = RBAC.GROUPS.map(g => `<tr class="rl-gh"><td colspan="4">${esc(g)}</td></tr>` + P.filter(p => p.group === g).map(p => `<tr><td><b>${esc(p.name)}</b><div class="muted sm">${esc(p.desc)}</div></td>${cell('admin', p)}${cell('desk', p)}${cell('coach', p)}</tr>`).join('')).join('');
  return `<div class="rl-cards">${cards}</div><section class="card"><div class="pad" style="padding-bottom:12px"><h3>Permission matrix</h3><p class="muted sm">Turn permissions on or off per role. Admin keeps every permission so nobody can lock themselves out. Nothing changes until you save.</p></div>
    <div class="table-wrap"><table class="mx"><thead><tr><th>Permission</th><th class="rh"><span class="rb admin">ADMIN</span></th><th class="rh"><span class="rb desk">FRONT DESK</span></th><th class="rh"><span class="rb coach">COACH</span></th></tr></thead><tbody>${rows}</tbody></table></div></section>
  <div class="rl-bar ${dirty ? 'dirty' : ''}"><span class="muted">${editable ? (dirty ? 'You have unsaved permission changes.' : 'All permissions saved and live.') : 'Only Admin can change permissions.'}</span><span class="row-actions"><button type="button" class="btn" data-act="permDefaults" ${editable ? '' : 'disabled'}>Restore defaults</button><button type="button" class="btn" data-act="permDiscard" ${dirty ? '' : 'disabled'}>Reset changes</button><button type="button" class="btn primary" data-act="permSave" ${dirty ? '' : 'disabled'}>Save & apply permissions</button></span></div>`;
}
const hrs = h => h[0] + '\u2013' + h[1];
function usersPane() {
  return `<div class="card"><div class="cs-tool"><div class="cs-fl"><div class="cs-q"><span>${ico('search')}</span><input type="search" id="uq" placeholder="Search name, user ID, email or phone" aria-label="Search users" value="${esc(ui.uq || '')}"></div><select id="urole" aria-label="Filter by role"><option value="all">All roles</option>${opts(Object.entries(RBAC.ROLES).map(([k, r]) => [k, r.label]), ui.urole || 'all')}</select><select id="ustatus" aria-label="Filter by status"><option value="all">All statuses</option>${opts([['ACTIVE', 'Active'], ['DISABLED', 'Disabled']], ui.ustatus || 'all')}</select></div>${gate('user.manage', `<button class="btn primary" data-act="userNew">${ico('plus')}New user</button>`)}</div>
    <div id="ubody">${usersBody()}</div><div id="upg">${pgFoot('users')}</div></div></div>`;
}
function clubPane() {
  if (ui.brPage) { const pb = S.branches.find(x => x.id === ui.brPage); if (pb) return roomsPage(pb); ui.brPage = null; }
  const c = S.club, multi = S.branches.length > 1, col = ui.brCol || {}, can_ = can('club.manage'), activeUsers = S.users.filter(u => u.status === 'ACTIVE').length;
  const room = (b, r) => { const on = r.state !== 'maintenance';
    return `<li class="${on ? '' : 'mt'}"><div class="rm-t"><b>${esc(r.name)}</b><span class="muted">${r.max == null ? 'Unlimited' : 'Max ' + r.max}</span></div><div class="rm-b"><label class="sw2"><input type="checkbox" role="switch" ${on ? 'checked' : ''} ${can_ ? '' : 'disabled'} data-act="rmTog" data-id="${b.id}|${r.id}" aria-label="${esc(r.name)} active"><i></i><span class="${on ? '' : 'mtx'}">${on ? 'Active' : 'Maintenance'}</span></label><span class="rm-a">${gate('club.manage', `<button class="ib sm" data-act="rmEdit" data-id="${b.id}|${r.id}" aria-label="Edit ${esc(r.name)}">${ico('edit')}</button>`)}${gate('club.manage', `<button class="ib sm" data-act="rmDelAsk" data-id="${b.id}|${r.id}" aria-label="Delete ${esc(r.name)}">${ico('trash')}</button>`)}</span></div></li>`; };
  void col;
  return `<div class="card"><div class="toolbar"><input type="search" id="bq" placeholder="Search branch, address or room" aria-label="Search branches" value="${esc(ui.bq || '')}"><select id="bst" aria-label="Filter by status"><option value="all">All statuses</option>${opts([['open', 'Open'], ['closed', 'Closed']], ui.bst || 'all')}</select><select id="brm" aria-label="Filter by rooms"><option value="all">All branches</option>${opts([['with', 'With rooms'], ['none', 'No rooms']], ui.brm || 'all')}</select>${gate('club.manage', `<button class="btn primary" data-act="brNew">${ico('plus')}Add New Branch</button>`)}</div>
  <div id="bbody">${branchBody()}</div></div>`;
}
/* Quick flag for UI and filtering: does this branch have at least one room? Derived, so it never goes stale. */
const hasRooms = b => (b.rooms || []).length > 0;
const branchList = () => { const q = (ui.bq || '').trim().toLowerCase(), st = ui.bst || 'all', rm = ui.brm || 'all';
  return S.branches.filter(b => (st === 'all' || (st === 'open') === !!b.open) && (rm === 'all' || (rm === 'with') === hasRooms(b)) && (!q || (b.name + ' ' + b.address + ' ' + (b.phone || '') + ' ' + b.rooms.map(r => r.name).join(' ')).toLowerCase().includes(q)))
    .sort((x, y) => (y.primary ? 1 : 0) - (x.primary ? 1 : 0) || x.name.localeCompare(y.name)); };
/* Rooms: one flat table across all branches (not nested inside a branch row). */
/* Branch selection (checkbox column): bulk delete skips the primary branch and any branch still in use. */
const bsel = () => ui.bsel || (ui.bsel = {});
const bselN = () => { const sel = bsel(); return S.branches.filter(b => sel[b.id]).length; };
const bDeletable = () => { const sel = bsel(); return S.branches.filter(b => sel[b.id] && !b.primary && !branchUse(b.id)); };
function bsSync() { document.querySelectorAll('#bbody input[data-ind]').forEach(i => { i.indeterminate = i.dataset.ind === '1'; }); }
function branchBody() {
  const can_ = can('club.manage'), pg = pgSlice('branches', branchList()), sel = bsel(), nPg = pg.list.filter(b => sel[b.id]).length, nSel = bselN(), nDel = bDeletable().length;
  const allCb = `<input type="checkbox" aria-label="Select all on this page" data-act="bSelAll" ${pg.list.length && nPg === pg.list.length ? 'checked' : ''} ${pg.list.length ? '' : 'disabled'} data-ind="${nPg > 0 && nPg < pg.list.length ? 1 : 0}">`;
  const bar = nSel ? `<div class="cs-hsel bt-bar" role="status"><label class="cs-hsel-cb">${allCb}</label><b>${nSel} selected</b><span class="cs-hsel-r">${gateH('club.manage', `<button type="button" class="btn small cs-b-cancel" data-act="bSelDelAsk" ${nDel ? '' : 'disabled'}>${ico('trash')}Delete branches (${nDel})</button>`)}</span></div>` : '';
  const rows = pg.list.map(b => { const live = b.rooms.filter(r => r.state !== 'maintenance'), unl = live.some(r => r.max == null), total = live.reduce((n, r) => n + (r.max || 0), 0);
    const del = b.primary ? (can_ ? '<span class="tip" data-tip="The primary branch can\u2019t be deleted. Set another branch as primary first.">' + ia('brDelAsk', b.id, 'trash', 'Delete branch (primary branch can\u2019t be deleted)', 'dng', 'disabled aria-disabled="true"') + '</span>' : '') : gate('club.manage', ia('brDelAsk', b.id, 'trash', 'Delete branch', 'dng'));
    return '<tr data-has-rooms="' + hasRooms(b) + '" data-act="brRooms" data-id="' + b.id + '" title="Show rooms of ' + esc(b.name) + '" class="' + (b.open ? '' : 'cs-off ') + (sel[b.id] ? 'sel' : '') + '"><td class="mt-cb" data-act="bSel" data-id="' + b.id + '"><input type="checkbox" aria-label="Select ' + esc(b.name) + '" data-act="bSel" data-id="' + b.id + '" ' + (sel[b.id] ? 'checked' : '') + '></td><td><div class="b bt-nm">' + (b.logo ? '<img class="bt-lg" src="' + esc(b.logo) + '" alt="">' : '') + esc(b.name) + '</div><div class="muted sm bt-ad">' + esc(b.address) + '</div></td><td><span class="pb ' + (b.primary ? 'pri' : '') + '">' + (b.primary ? 'Primary Branch' : 'Branch') + '</span><div class="muted sm">ID ' + esc(b.id) + '</div></td><td class="nowrap">' + esc(b.phone || '\u2014') + '<div class="muted sm">Mon\u2013Fri ' + hrs(b.wd) + '</div><div class="muted sm">Sat\u2013Sun ' + hrs(b.we) + '</div></td><td>' + (hasRooms(b) ? '<div class="b">' + b.rooms.length + ' room' + (b.rooms.length === 1 ? '' : 's') + '</div><div class="muted sm">' + (unl ? 'Unlimited' + (total ? ' + ' + total : '') : total) + ' capacity</div>' : '<span class="bt-nr">No rooms</span><div class="muted sm">Add a room to schedule classes</div>') + '</td><td data-act="bnone"><label class="sw2"><input type="checkbox" role="switch" ' + (b.open ? 'checked' : '') + ' ' + (can_ ? '' : 'disabled') + ' data-act="brOpenTog" data-id="' + b.id + '" aria-label="' + esc(b.name) + ' open"><i></i><span class="' + (b.open ? '' : 'mtx') + '">' + (b.open ? 'Open' : 'Closed') + '</span></label></td><td class="cs-ta"><span class="row-actions">' + gate('club.manage', ia('brEdit', b.id, 'edit', 'Edit branch info')) + (b.primary ? '' : gate('club.manage', ia('brPrimary', b.id, 'star', 'Set as primary branch'))) + del + '</span></td></tr>'; }).join('') || '<tr><td colspan="7" class="empty">' + (ui.bq || (ui.bst && ui.bst !== 'all') ? 'No branches match your filters.' : 'No branches yet.') + '</td></tr>';
  return '<div class="cs-tw">' + bar + '<div class="table-wrap"><table class="al-table bt-table"><thead><tr><th class="mt-cb" data-act="bSelAll">' + allCb + '</th><th>Branch</th><th>Type</th><th>Contact</th><th>Rooms</th><th>Status</th><th class="cs-ta"><span class="sr-only">Actions</span></th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' + pgFoot('branches');
}
const AUDIT_CATS = ['Payments', 'Members', 'Classes', 'Check-in', 'Plans & promos', 'Club', 'Access', 'System'];
const auditSlug = c => String(c).toLowerCase().replace(/[^a-z]+/g, '');
const auditCode = e => (e.code || e.title).toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
const auditRef = e => 'EV-' + String(e.id).replace(/\D/g, '').padStart(4, '0');
const STAFF_ROLES = ['admin', 'desk', 'coach'];
const auditAll = () => S.audit.filter(e => STAFF_ROLES.includes(e.role) && e.actor !== 'Card gate' && e.title !== 'Entry denied' && !/^(Checked in|Checked out)$/.test(e.title));
const auditList = () => { const q = (ui.aq || '').trim().toLowerCase(), c = ui.acat || 'all', r = ui.arole || 'all';
  return auditAll().filter(e => (c === 'all' || e.cat === c) && (r === 'all' || e.role === r) && (!q || (e.actor + ' ' + e.title + ' ' + e.body + ' ' + e.cat + ' ' + auditRef(e)).toLowerCase().includes(q))); };
const auditRole = r => r === 'system' ? '<span class="rb">SYSTEM</span>' : `<span class="rb ${r}">${esc(r === 'desk' ? 'FRONT DESK' : r.toUpperCase())}</span>`;
const AUDIT_ID = /\b[A-Z]{1,3}-\d{1,5}\b/;
const auditType = e => { const t = (e.title + ' ' + e.cat).toLowerCase(); return e.ttype || (/class|session|substitut/.test(t) ? 'Class' : /payment|onboard|receipt/.test(t) ? 'Receipt' : /promo/.test(t) ? 'Promo' : /plan/.test(t) ? 'Plan' : /room/.test(t) ? 'Room' : /branch|club/.test(t) ? 'Branch' : /permission/.test(t) ? 'Role' : /user/.test(t) ? 'User' : /attendance/.test(t) ? 'Class' : 'Member'); };
const auditParts = e => { const p = String(e.body || '').split(' \u00b7 '); let name = e.target || p[0] || '\u2014', rest = p.slice(1), id = e.tid || '';
  if (!e.target && AUDIT_ID.test(p[0]) && p[0].match(AUDIT_ID)[0] === p[0] && p.length > 1) { id = p[0]; name = p[1]; rest = p.slice(2); }
  if (!id) { const m = (name + ' ' + rest.join(' ')).match(AUDIT_ID); if (m) id = m[0]; }
  return { target: name, type: auditType(e), id, reason: e.reason || rest.join(' \u00b7 ') }; };
const auditTone = e => { const c = auditCode(e); return /VOID|DELETE|REJECT|DENIED|OFF|DISABLED|CANCEL/.test(c) ? 'red' : /APPROVED|CREATED|RECORDED|ONBOARDED|ACTIVE|PRESENT|IN$/.test(c) ? 'green' : /UPDATED|CHANGED|SAVED|ADDED/.test(c) ? 'blue' : /STATUS|MAINTENANCE|ROOM/.test(c) ? 'purple' : 'amber'; };
const auditDate = iso => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const auditTime = iso => new Date(iso).toLocaleTimeString('en-GB', { hour12: false });
const auditRoleTxt = r => r === 'system' ? 'System' : r === 'desk' ? 'Front Desk' : r === 'admin' ? 'Admin' : 'Coach';
const auditDiff = e => (e.diff && e.diff.length) ? '<div class="al-diff">' + e.diff.map(l => `<div class="${l[0] === '+' ? 'add' : l[0] === '-' ? 'del' : ''}"><i>${esc(l[0])}</i>${esc(l.slice(1).trim())}</div>`).join('') + '</div>' : '';
const AUDIT_COLS = [['at', 'Timestamp'], ['actor', 'Actor'], ['code', 'Action type'], ['target', 'Target'], [null, 'Details / reason']];
const auditSorted = list => { const k = (ui.asort && ui.asort.k) || 'at', dir = (ui.asort && ui.asort.dir) || -1;
  const val = e => k === 'at' ? e.at : k === 'actor' ? e.actor.toLowerCase() : k === 'code' ? auditCode(e) : auditParts(e).target.toLowerCase();
  return list.slice().sort((x, y) => (val(x) < val(y) ? -1 : val(x) > val(y) ? 1 : 0) * dir); };
function auditBody() {
  const all = auditSorted(auditList()), pg = pgSlice('audit', all), from = pg.from, list = pg.list, sk = (ui.asort && ui.asort.k) || 'at', sd = (ui.asort && ui.asort.dir) || -1;
  const head = AUDIT_COLS.map(([k, l]) => k ? `<th><button class="al-sort" data-act="asort" data-id="${k}">${l}<span>${sk === k ? (sd < 0 ? '\u2193' : '\u2191') : '\u21c5'}</span></button></th>` : `<th>${l}</th>`).join('');
  const rows = list.map(e => { const p = auditParts(e); return `<tr>
    <td class="nowrap"><div class="al-d">${auditDate(e.at)}</div><div class="al-m">${auditTime(e.at)}</div></td>
    <td><div class="b">${esc(e.actor)}</div><div class="muted sm">${auditRoleTxt(e.role)}</div></td>
    <td><span class="al-tag tone-${auditTone(e)}">${esc(auditCode(e))}</span></td>
    <td><div class="b">${esc(p.target)}</div><div class="muted sm">${esc(p.type)}${p.id ? ' \u00b7 <span class="al-id">' + esc(p.id) + '</span>' : ''}</div></td>
    <td class="al-det"><div>${esc(p.reason || e.title)}</div>${auditDiff(e)}</td></tr>`; }).join('') || '<tr><td colspan="5" class="empty">No audit events match your filters.</td></tr>';
  return `<div class="table-wrap"><table class="al-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>${pgFoot('audit')}`;
}
function auditPane() {
  const AL = auditAll(), today = TODAY, nToday = AL.filter(e => e.at.slice(0, 10) === today).length, nPay = AL.filter(e => e.cat === 'Payments').length, nAcc = AL.filter(e => e.cat === 'Access' || e.cat === 'Club').length;
  const stat = (l, v) => `<div class="al-stat"><span>${l}</span><b>${v}</b></div>`;
  return `<div class="pane-head"><div><h3 class="al-h">Audit log</h3><p class="muted">Append-only record of every change \u2014 who did it, what changed and when. Entries can't be edited or deleted.</p></div><button class="btn" data-act="auditCsv">${ico('upload')}Export CSV</button></div>
  <div class="al-stats">${stat('Total events', AL.length)}${stat('Today', nToday)}${stat('Payments', nPay)}${stat('Access & club changes', nAcc)}</div>
  <div class="card"><div class="toolbar"><input type="search" id="aq" placeholder="Search actor, action, detail or EV-id" aria-label="Search audit log" value="${esc(ui.aq || '')}"><select id="acat" aria-label="Filter by category"><option value="all">All categories</option>${opts(AUDIT_CATS.map(c => [c, c]), ui.acat || 'all')}</select><select id="arole" aria-label="Filter by role"><option value="all">All roles</option>${opts([['admin', 'Admin'], ['desk', 'Front Desk'], ['coach', 'Coach']], ui.arole || 'all')}</select></div>
  <div id="abody">${auditBody()}</div></div>`;
}
/* club-wide opening hours: one row per weekday, then optional zone / facility hours, then the gate-enforcement switch */
function hoursEditor() {
  const H = S.hours, g = H.global.map((d, i) => '<div class="hr-row' + (d.closed ? ' closed' : '') + '"><b>' + HDAYS_L[i] + '</b><span class="hr-t">' + stTime('go' + i, d.open) + '<i>to</i>' + stTime('gc' + i, d.close) + '</span><label class="sw2" title="Open this day"><input type="checkbox" role="switch" name="gon' + i + '" data-act="hrDay" ' + (d.closed ? '' : 'checked') + ' aria-label="' + HDAYS_L[i] + ' open"><i></i><span class="sw-t">' + (d.closed ? 'Closed' : 'Open') + '</span></label></div>').join('');
  return '<div class="hr-list">' + g + '</div>'
    + '<div class="st-list">' + stRow('Enforce hours at card gates', 'Deny card taps outside opening hours, with the reason \u201cOutside hours\u201d. Off = hours are informational only.', '<label class="sw2"><input type="checkbox" role="switch" name="enforce" ' + (H.enforce ? 'checked' : '') + ' aria-label="Enforce hours"><i></i></label>') + '</div>'
    + (can('club.manage') ? '<div><button class="btn small" type="button" data-act="hrReset">Reset hours to defaults</button></div>' : '');
}
/* Club settings: one editor, for the club or for one branch (picked by branch ID):
   name, logo, address, opening / closing hours and timezone. */
function clubSettings() {
  const ed = can('club.manage'), b = S.branches.find(x => x.id === ui.csScope), isB = !!b, c = S.club, o = isB ? b : c;
  const cf = (lbl, name, val, ex) => `<label class="cs-f"><span>${lbl}</span><input type="${(ex && ex.type) || 'text'}" name="${name}" value="${esc(val == null ? '' : val)}" autocomplete="off" ${(ex && ex.attr) || ''}></label>`;
  const clubTz = (TZ_LIST.find(t => t[0] === tzOf('')) || [])[1] || tzOf('');
  const scope = `<div class="cs-scope"><label class="cs-f"><span>Settings for</span><select id="csScope" data-noico><option value="">Club \u00b7 all branches</option>${S.branches.map(x => `<option value="${esc(x.id)}" ${x.id === (b && b.id) ? 'selected' : ''}>${esc(x.id)} \u00b7 ${esc(x.name)}</option>`).join('')}</select></label><span class="muted cs-s">${isB ? 'Branch ' + esc(b.id) + '. A timezone left on \u201cSame as club\u201d follows the club settings.' : 'Applies to every branch. Pick a branch to give it its own name, logo, hours and timezone.'}</span></div>`;
  const nameSec = `<section class="cp-sec"><div class="cs-sec">${isB ? 'Branch name' : 'Club name'}</div>${cf(isB ? 'Branch name *' : 'Club name *', 'nm', o.name, { attr: 'maxlength="60" placeholder="' + (isB ? 'e.g. Main Club - Toul Kork' : 'e.g. Riverside Sports Club') + '"' })}</section>`;
  const logoSec = `<section class="cp-sec"><div class="cs-sec">Logo</div>${logoField('logo', o.logo, isB ? 'Branch logo' : 'Club logo', initials(o.name || 'Club'), !ed)}<div class="muted cs-s">${isB ? 'Shown beside the branch name and in the sidebar while this branch is selected. Empty = the club logo.' : 'Shown on receipts, member cards and the sidebar.'}</div></section>`;
  const addrSec = `<section class="cp-sec"><div class="cs-sec">Address</div><label class="cs-f"><span>${isB ? 'Address *' : 'Address'}</span><textarea name="address" rows="2" placeholder="Street, district, city" autocomplete="off">${esc(o.address || '')}</textarea></label>${isB ? `<div class="cs-g2">${cf('Phone', 'phone', b.phone, { type: 'tel' })}${cf('Email', 'email', b.email, { type: 'email' })}</div>` : `<div class="cp-g3">${cf('City / country', 'city', c.city)}${cf('Phone', 'phone', c.phone, { type: 'tel' })}${cf('Email', 'email', c.email, { type: 'email' })}</div>`}</section>`;
  const hrsSec = `<section class="cp-sec"><div class="cs-sec">Opening / closing hours</div>${isB
    ? `<div class="cs-g2">${cf('Mon\u2013Fri opens', 'wd0', b.wd[0], { type: 'time' })}${cf('Mon\u2013Fri closes', 'wd1', b.wd[1], { type: 'time' })}</div><div class="cs-g2">${cf('Sat\u2013Sun opens', 'we0', b.we[0], { type: 'time' })}${cf('Sat\u2013Sun closes', 'we1', b.we[1], { type: 'time' })}</div><div class="muted cs-s">Shown to members. The club-wide hours (set under \u201cClub \u00b7 all branches\u201d) are what card gates enforce.</div>`
    : hoursEditor()}</section>`;
  const tzSec = `<section class="cp-sec"><div class="cs-sec">Timezone</div><div class="cp-tz"><label class="cs-f"><span>Timezone</span><select name="tz" data-noico>${isB ? tzOptions(b.tz || '', 'Same as club (' + clubTz + ')') : tzOptions(c.tz)}</select></label></div><div class="muted cs-s">Opening hours are read in this timezone.</div></section>`;
  return `<div class="cp-card">${scope}<form class="cp-form" data-form="clubSet" data-scope="${esc(b ? b.id : '')}" autocomplete="off"><fieldset class="cs-fs" ${ed ? '' : 'disabled'}>${nameSec}${logoSec}${addrSec}${hrsSec}${tzSec}</fieldset>
    <footer class="cp-foot"><span class="cs-err" data-err></span>${gate('club.manage', '<button class="btn primary" type="submit">Save settings</button>')}</footer></form></div>`;
}
/* Settings -> Club settings */
const stClubSettings = () => '<h3>Club settings</h3><p class="muted sm st-sub">Name, logo, address, opening hours and timezone, for the whole club or for one branch.</p>' + clubSettings();
function tabClub() {
  const pane = clubPane();   // may leave the rooms page if its branch was deleted
  return (ui.brPage ? '' : `<div class="page-head"><div><h2>${tr('Club Branches & Rooms')}</h2><p class="muted">Branches and the rooms in each branch.</p></div></div>`) + `
  <div class="tab-pane">${pane}</div>`;
}
function tabUsers() {
  const ut = ['users', 'roles', 'audit'].includes(ui.utab) ? ui.utab : 'users';
  const tabs = [['users', 'Users', S.users.length], ['roles', 'Roles & Permissions', null], ['audit', 'Audit Log', auditAll().length]];
  return `<div class="page-head"><div><h2>${tr('User & access')}</h2><p class="muted">Staff accounts and what each role is allowed to do.</p></div></div>
  <div class="tabs" role="tablist" aria-label="Sections">${tabs.map(([id, l, n]) => `<button role="tab" class="tab ${ut === id ? 'on' : ''}" aria-selected="${ut === id}" data-act="utab" data-id="${id}">${l}${n != null ? `<span class="tab-n">${n}</span>` : ''}</button>`).join('')}</div>
  <div class="tab-pane">${ut === 'users' ? usersPane() : ut === 'audit' ? auditPane() : rolesPane()}</div>`;
}
function dUser(id) {
  const u = id ? S.users.find(x => x.id === id) : null, self = u && userSelf(u), title = u ? 'Edit user' : 'New user', cur = u ? u.role : 'desk';
  const RI = { admin: 'shield', desk: 'card', coach: 'cal' }, RD = { admin: 'Full access', desk: 'Desk & billing', coach: 'Classes & rosters' };
  const roleCards = Object.entries(RBAC.ROLES).map(([k, r]) => `<label class="role-card"><input type="radio" name="role" value="${k}" ${k === cur ? 'checked' : ''} ${self ? 'disabled' : ''}><span class="rc-tick">${ico('tick')}</span><span class="rc-t"><b>${esc(tr(r.label))}</b><small>${esc(RD[k] || '')}</small></span></label>`).join('');
  return `<div class="scrim dscrim" data-act="closeDrawer"></div><aside class="drawer-right" role="dialog" aria-modal="true" aria-label="${title}">
    <header class="dl-head"><div class="dl-ti"><span class="dl-ic">${ico('users')}</span><div><h2>${title}</h2><p class="muted sm">${u ? 'Update this staff member\u2019s details, branch and role.' : 'Create a staff login and choose what it can do.'}</p></div></div><button class="icon-btn" data-act="closeDrawer" aria-label="Close">${ico('x')}</button></header>
    <form class="dl-form" data-form="user" data-id="${u ? u.id : ''}" id="userForm" autocomplete="off"><div class="dl-body f dsecs-u">
      <section class="dsec"><h4>Account info</h4>
      <label>Full name *<input type="text" name="nm" value="${esc(u ? u.name : '')}" autocomplete="off" placeholder="e.g. Sokha Chan"></label>
      <label>User ID *<input type="text" name="uid" value="${esc(u ? u.uid : '')}" autocomplete="off" placeholder="e.g. sokha.chan" spellcheck="false"></label>
      <label>Email<input type="email" name="email" value="${esc(u && u.email !== '\u2014' ? u.email : '')}" autocomplete="off" placeholder="name@riverside.club"></label>
      <label>Phone number<input type="tel" name="phone" value="${esc(u && u.phone !== '\u2014' ? u.phone : '')}" autocomplete="off" placeholder="012 345 678"></label>
      <p class="hint" style="margin-top:-6px">Provide at least one of email or phone number.</p></section>
      ${u ? '' : `<section class="dsec pwsec"><div class="pw-h"><h4>Login password</h4><button type="button" class="pw-tg" data-act="pwShow" aria-pressed="false">${ico('eye')}<span>Show</span></button></div><label>Password *<input type="password" name="pw" autocomplete="new-password" placeholder="8+ characters, a letter and a digit"></label><label>Confirm Password *<input type="password" name="pw2" autocomplete="new-password" placeholder="Re-enter password"></label><p class="pw-note">${ico('info')}<span>The user signs in with their <b>User ID</b> and this password. At least 8 characters, with a letter and a digit.</span></p></section>`}
      <section class="dsec"><h4>Access</h4>
      <label>Branch<select name="branch">${branchOpts(u ? u.branch || '' : primaryBranch().id, 'All branches')}</select><span class="hint">Which branch this staff member works at. "All branches" gives access to every branch.</span></label>
      <fieldset class="roles"><legend>Role *</legend><div class="role-cards">${roleCards}</div></fieldset>
      ${self ? '<p class="hint">You can\u2019t change your own role.</p>' : ''}
      </section><p class="err" data-err></p></div>
    <footer class="dl-foot"><span></span><span class="row-actions"><button class="btn" type="button" data-act="closeDrawer">Cancel</button>${gate('user.manage', `<button class="btn primary" type="submit">${u ? 'Save changes' : 'Create user'}</button>`)}</span></footer></form></aside>`;
}
const fld = (lbl, name, val, extra) => `<label>${lbl}<input type="${(extra && extra.type) || 'text'}" name="${name}" value="${esc(val == null ? '' : val)}" autocomplete="off" ${(extra && extra.attr) || ''}></label>`;
function setPrimary(b) {
  const prev = S.branches.find(x => x.primary);
  S.branches.forEach(x => { x.primary = x.id === b.id; });
  S.branches.sort((x, y) => (y.primary ? 1 : 0) - (x.primary ? 1 : 0));
  notify('user', 'Primary branch changed', (prev ? prev.name + ' \u2192 ' : '') + b.name);
}
const ROOM_TYPES = ['Gym', 'Pool', 'Court', 'Studio', 'Other'];
/* One editable room row inside the Add new branch drawer (name, type, capacity). Blank capacity = unlimited. */
const brRoomRow = () => `<div class="br-rr" data-rrow><label class="cs-f"><span>Room name</span><input type="text" class="rr-nm" maxlength="40" placeholder="e.g. Studio A" autocomplete="off"></label><label class="cs-f"><span>Room type</span><select class="rr-ty" data-noico>${ROOM_TYPES.map(x => `<option value="${x}" ${x === 'Studio' ? 'selected' : ''}>${x}</option>`).join('')}</select></label><label class="cs-f"><span>Capacity</span><input type="number" class="rr-mx" min="1" step="1" placeholder="Unlimited" autocomplete="off"></label><button type="button" class="ib dng" data-act="brRoomDel" aria-label="Remove room">${ico('trash')}</button></div>`;
const entPre = (t, k) => { const e = entOf(t, k); return e.mode === 'limited' ? e : ['included', 'priority', 'unlimited'].includes(e.mode) ? { mode: 'unlimited' } : (e.mode === 'none' && e.listed) ? { mode: 'none' } : null; };
const entNewRow = (pre, pk) => `<div class="br-rr ent-nr" data-erow><label class="cs-f"><span>Entitlement</span><select class="er-pick" data-noico><option value="">Choose\u2026</option>${FAC.map(f => `<option value="${f.k}"${pk === f.k ? ' selected' : ''}>${esc(f.n)}</option>`).join('')}<option value="__new">+ New entitlement\u2026</option></select><input type="text" class="er-nm" maxlength="24" placeholder="New entitlement name" autocomplete="off" hidden></label><label class="cs-f"><span>Access</span><select class="er-mode" data-noico>${opts([['none', 'Not included'], ['unlimited', 'Unlimited'], ['limited', 'Limited']], pre ? pre.mode : 'unlimited')}</select></label><label class="cs-f"><span>Limit</span><span class="er-lim"><input type="number" class="er-n" min="1" step="1" placeholder="e.g. 2" ${pre && pre.mode === 'limited' ? `value="${pre.limit}"` : 'disabled'} autocomplete="off"><select class="er-per" ${pre && pre.mode === 'limited' ? '' : 'disabled'} data-noico aria-label="Limit period">${[['day', '/ day'], ['week', '/ week'], ['month', '/ month'], ['term', '/ term']].map(([v, l]) => `<option value="${v}"${(pre && pre.mode === 'limited' ? pre.per : 'month') === v ? ' selected' : ''}>${l}</option>`).join('')}</select></span></label><button type="button" class="ib dng" data-act="entRowDel" aria-label="Remove entitlement">${ico('trash')}</button></div>`;
/* ---------- entitlement catalog: one list of things a plan can include; plans pick from it ---------- */
const catFind = name => FAC.find(x => x.n.toLowerCase() === String(name).trim().replace(/\s+/g, ' ').toLowerCase());
const catUses = k => S.tiers.filter(t => t.ent && t.ent[k] && t.ent[k].mode && t.ent[k].mode !== 'none');
const catCheck = (name, door, skipK) => {
  name = String(name || '').trim().replace(/\s+/g, ' '); door = String(door || name).trim().replace(/\s+/g, ' ');
  if (name.length < 2) return 'Name must be at least 2 characters.';
  if (FAC.some(x => x.k !== skipK && x.n.toLowerCase() === name.toLowerCase())) return '\u201c' + name + '\u201d already exists. Pick it from the list instead.';
  if (FAC.some(x => x.k !== skipK && x.door.toLowerCase() === door.toLowerCase()) || door.toLowerCase() === 'main entrance') return 'The door / zone \u201c' + door + '\u201d is already used by another entitlement.';
  return '';
};
function catAdd(name, how, door) {
  name = String(name).trim().replace(/\s+/g, ' '); door = String(door || name).trim().replace(/\s+/g, ' ');
  const e = catCheck(name, door); if (e) return { err: e };
  S.seq.fac = (S.seq.fac || 0) + 1;
  const f = { k: 'x' + S.seq.fac, n: name, label: name, door, how: String(how || '').trim() || 'Custom entitlement check', custom: true };
  FAC.push(f); DOORS.push(f.door); FACILITIES.push(f.n); S.settings.customFac = S.settings.customFac || []; S.settings.customFac.push(f);
  S.hours.zones[f.k] = { follow: true, open: '06:00', close: '21:00', days: [0, 1, 2, 3, 4, 5, 6] };
  audit('Plans & promos', 'Access entitlement added', name + ' \u00b7 door: ' + door, null, ['+entitlement: ' + name]);
  return { f };
}
const entTxt = e => !e ? 'Not included' : ({ none: 'Not included', addon: 'Add-on only', optional: 'Optional', included: 'Included', unlimited: 'Unlimited', priority: 'Priority' }[e.mode] || ('Limited ' + e.limit + '\u00d7 / ' + (({ day: 'day', week: 'week', month: 'month', term: 'membership term' })[e.per] || e.per)));
const planSnap = t => ({ monthly: t.monthly, yearly: t.yearly, freeze: t.freezeMax, seats: isFamilyPlan(t) ? t.maxDeps : 0, booking: planBooks(t) ? 'Allowed' : 'Not allowed', active: planOn(t) ? 'Active' : 'Inactive', branch: t.branch ? branchName(t.branch) : 'All branches', ent: Object.fromEntries(FAC.map(f => [f.k, entTxt(entOf(t, f.k))])) });
function planDiff(a, b) {
  const L = [], pair = (lbl, x, y) => { if (String(x) !== String(y)) L.push('-' + lbl + ': ' + x, '+' + lbl + ': ' + y); }, usd = v => money(v);
  pair('price', usd(a.monthly) + ' / month', usd(b.monthly) + ' / month'); pair('yearly', usd(a.yearly), usd(b.yearly)); pair('freeze limit', a.freeze + ' days', b.freeze + ' days');
  pair('family seats', a.seats, b.seats); pair('class booking', a.booking, b.booking); pair('status', a.active, b.active); pair('available at', a.branch, b.branch);
  let n = 0; FAC.forEach(f => { const x = a.ent[f.k] || 'Not included', y = b.ent[f.k] || 'Not included'; if (x !== y) { n++; L.push('-access ' + f.n + ': ' + x, '+access ' + f.n + ': ' + y); } });
  return { L, n };
}
function entSyncPicks(fm) { const picks = [...fm.querySelectorAll('.er-pick')], used = picks.map(p => p.value).filter(v => v && v !== '__new'); picks.forEach(p => { [...p.options].forEach(o => { if (o.value && o.value !== '__new') o.disabled = used.includes(o.value) && p.value !== o.value; }); }); }
/* Rooms of one branch: its own page (opened by clicking the branch row) with a datatable. */
const roomList = () => { const b = S.branches.find(x => x.id === ui.brPage); if (!b) return [];
  const q = (ui.rmq || '').trim().toLowerCase(), st = ui.rmst || 'all';
  return b.rooms.filter(r => (st === 'all' || (st === 'active') === (r.state !== 'maintenance')) && (!q || (r.name + ' ' + (r.type || '')).toLowerCase().includes(q))).sort((x, y) => x.name.localeCompare(y.name)); };
/* Room selection (checkbox column): bulk delete skips rooms that still have class sessions. */
const rsel = () => ui.rsel || (ui.rsel = {});
const rselRooms = () => { const sel = rsel(), b = S.branches.find(x => x.id === ui.brPage); return b ? b.rooms.filter(r => sel[r.id]) : []; };
const rDeletable = () => rselRooms().filter(r => !roomUse(r.name));
function rsSync() { document.querySelectorAll('#rmbody input[data-ind]').forEach(i => { i.indeterminate = i.dataset.ind === '1'; }); }
function roomsBody() {
  const b = S.branches.find(x => x.id === ui.brPage); if (!b) return '';
  const can_ = can('club.manage'), pg = pgSlice('rooms', roomList()), sel = rsel(), nPg = pg.list.filter(r => sel[r.id]).length, nSel = rselRooms().length, nDel = rDeletable().length;
  const allCb = `<input type="checkbox" aria-label="Select all on this page" data-act="rSelAll" ${pg.list.length && nPg === pg.list.length ? 'checked' : ''} ${pg.list.length ? '' : 'disabled'} data-ind="${nPg > 0 && nPg < pg.list.length ? 1 : 0}">`;
  const bar = nSel ? `<div class="cs-hsel bt-bar" role="status"><label class="cs-hsel-cb">${allCb}</label><b>${nSel} selected</b><span class="cs-hsel-r">${gateH('club.manage', `<button type="button" class="btn small cs-b-cancel" data-act="rSelDelAsk" ${nDel ? '' : 'disabled'}>${ico('trash')}Delete rooms (${nDel})</button>`)}</span></div>` : '';
  const rows = pg.list.map(r => { const on = r.state !== 'maintenance', rid = b.id + '|' + r.id;
    return '<tr class="' + (on ? '' : 'cs-off ') + (sel[r.id] ? 'sel' : '') + '"><td class="mt-cb" data-act="rSel" data-id="' + r.id + '"><input type="checkbox" aria-label="Select ' + esc(r.name) + '" data-act="rSel" data-id="' + r.id + '" ' + (sel[r.id] ? 'checked' : '') + '></td><td class="b">' + esc(r.name) + '</td><td><span class="rl-t">' + esc(r.type || 'Room') + '</span></td><td>' + (r.max == null ? 'Unlimited' : r.max) + '</td><td class="nowrap">' + (r.created ? show(r.created) : '\u2014') + '</td><td><label class="sw2"><input type="checkbox" role="switch" ' + (on ? 'checked' : '') + ' ' + (can_ ? '' : 'disabled') + ' data-act="rmTog" data-id="' + rid + '" aria-label="' + esc(r.name) + ' active"><i></i><span class="' + (on ? '' : 'mtx') + '">' + (on ? 'Active' : 'Maintenance') + '</span></label></td><td class="cs-ta"><span class="row-actions">' + gate('club.manage', ia('rmEdit', rid, 'edit', 'Edit room')) + gate('club.manage', ia('rmDelAsk', rid, 'trash', 'Delete room', 'dng')) + '</span></td></tr>'; }).join('');
  return '<div class="cs-tw">' + bar + '<div class="table-wrap"><table class="al-table bt-table"><thead><tr><th class="mt-cb" data-act="rSelAll">' + allCb + '</th><th>Room name</th><th>Room type</th><th>Capacity</th><th>Created at</th><th>Status</th><th class="cs-ta"><span class="sr-only">Actions</span></th></tr></thead><tbody>' + (rows || '<tr><td colspan="7" class="empty">' + (ui.rmq || (ui.rmst && ui.rmst !== 'all') ? 'No rooms match your search.' : 'No rooms yet. Use Add Room to create the first one.') + '</td></tr>') + '</tbody></table></div></div>' + pgFoot('rooms');
}
function roomsPage(b) {
  const live = b.rooms.filter(r => r.state !== 'maintenance'), unl = live.some(r => r.max == null), total = live.reduce((n, r) => n + (r.max || 0), 0);
  return `<div class="br-back"><button type="button" class="br-backbtn" data-act="brBack"><span class="br-ar">${ico('chev')}</span>Back to branches</button></div>
  <div class="pane-head"><div><h2 class="br-title">${esc(b.name)}</h2><p class="muted">${esc(b.address)} \u00b7 ${b.rooms.length} room${b.rooms.length === 1 ? '' : 's'}${b.rooms.length ? ' \u00b7 ' + (unl ? 'Unlimited' + (total ? ' + ' + total : '') : total) + ' capacity' : ''}</p></div></div>
  <div class="card"><div class="toolbar"><input type="search" id="rmq" placeholder="Search room or type" aria-label="Search rooms" value="${esc(ui.rmq || '')}"><select id="rmst" aria-label="Filter by status"><option value="all">All statuses</option>${opts([['active', 'Active'], ['maintenance', 'Maintenance']], ui.rmst || 'all')}</select>${gate('club.manage', `<button class="btn primary" data-act="rmNew" data-id="${b.id}">${ico('plus')}Add Room</button>`)}</div>
  <div id="rmbody">${roomsBody()}</div></div>`;
}
/* ---------- club / branch settings form pieces: logo and timezone ---------- */
const tzOptions = (sel, inheritLabel) => (inheritLabel ? `<option value="">${esc(inheritLabel)}</option>` : '') + TZ_LIST.map(([v, l]) => `<option value="${v}" ${sel === v ? 'selected' : ''}>${esc(l)}</option>`).join('') + (sel && !TZ_LIST.some(t => t[0] === sel) ? `<option value="${esc(sel)}" selected>${esc(sel)}</option>` : '');
/* square logo picker. The picked image goes into a hidden input and the preview is swapped in place, so nothing else in the form is lost. */
const lgSet = (box, d) => { box.querySelector('input[type=hidden]').value = d; const has = !!d; box.querySelector('.lg-pv').innerHTML = has ? '<img src="' + d + '" alt="">' : esc(box.dataset.fb || ''); box.classList.toggle('has', has); box.querySelector('.lg-ti').textContent = has ? 'Logo added' : 'Upload a logo'; box.querySelector('.lg-hint').textContent = has ? 'Drop a new image on this box to replace it.' : 'Drag & drop an image here, or browse. JPG, PNG or WebP, up to 5 MB. Cropped to a square.'; box.querySelector('.lg-bt').textContent = has ? 'Replace' : 'Browse files'; box.querySelector('.lg-del').hidden = !has; };
const logoField = (name, src, label, fallback, dis) => `<div class="upl${src ? ' has' : ''}" data-lg data-fb="${esc(fallback)}"><span class="upl-av lg-pv">${src ? `<img src="${esc(src)}" alt="">` : esc(fallback)}</span><div class="upl-t lg-t"><b class="lg-ti">${src ? 'Logo added' : 'Upload a logo'}</b><span class="muted sm lg-hint">${src ? 'Drop a new image on this box to replace it.' : 'Drag & drop an image here, or browse. JPG, PNG or WebP, up to 5 MB. Cropped to a square.'}</span><div class="row-actions"><label class="btn small${dis ? ' disabled' : ''}" for="lg_${name}">${ico('upload')}<span class="lg-bt">${src ? 'Replace' : 'Browse files'}</span></label><button type="button" class="btn small lg-del" data-act="lgDel" ${src ? '' : 'hidden'} ${dis ? 'disabled' : ''}>${ico('trash')}Remove</button></div></div><input type="file" id="lg_${name}" class="sr-only lg-file" accept="image/png,image/jpeg,image/webp" ${dis ? 'disabled' : ''}><input type="hidden" name="${name}" value="${esc(src || '')}"></div>`;
function dBranch(id) {
  const b = id ? S.branches.find(x => x.id === id) : { name: '', address: '', phone: '', wd: ['06:00', '21:00'], we: ['07:00', '20:00'], khqr: '', open: true, logo: '', tz: '', email: '' }, title = id ? 'Edit branch' : 'Add new branch';
  const cf = (lbl, name, val, extra) => `<label class="cs-f"><span>${lbl}</span><input type="${(extra && extra.type) || 'text'}" name="${name}" value="${esc(val == null ? '' : val)}" autocomplete="off" ${(extra && extra.attr) || ''}></label>`;
  return `<div class="scrim dscrim" data-act="closeDrawer"></div><aside class="drawer-right cs-drawer" role="dialog" aria-modal="true" aria-label="${title}">
    <header class="dl-head"><div class="dl-ti"><span class="dl-ic">${ico('pin')}</span><div><h2>${title}</h2><p class="muted sm">${id ? 'Update the profile and hours.' : 'Add a location for classes and staff.'}</p></div></div><button class="icon-btn" data-act="closeDrawer" aria-label="Close">${ico('x')}</button></header>
    <form class="dl-form" data-form="branch" data-id="${esc(id || '')}" autocomplete="off"><div class="dl-body cs-db">
      <div class="cs-sec">Branch details</div>
      ${cf('Branch name *', 'nm', b.name, { attr: 'placeholder="e.g. Main Club - Toul Kork"' })}
      <label class="cs-f"><span>City / address *</span><textarea name="address" rows="2" placeholder="Street, district, city" autocomplete="off">${esc(b.address || '')}</textarea></label>
      <div class="cs-g2">${cf('Phone', 'phone', b.phone, { type: 'tel' })}${cf('Email', 'email', b.email, { type: 'email' })}</div>
      <div class="cs-sec">Branch profile</div>
      ${logoField('logo', b.logo, 'Branch logo', initials(b.name || 'Branch'))}
      <div class="cp-tz"><label class="cs-f"><span>Timezone</span><select name="tz" data-noico>${tzOptions(b.tz || '', 'Same as club (' + ((TZ_LIST.find(t => t[0] === ((S.club && S.club.tz) || 'Asia/Phnom_Penh')) || [])[1] || 'Phnom Penh (UTC+7)') + ')')}</select></label></div>
      <div class="cs-sec">Operating hours</div>
      <div class="cs-g2">${cf('Mon\u2013Fri opens', 'wd0', b.wd[0], { type: 'time' })}${cf('Mon\u2013Fri closes', 'wd1', b.wd[1], { type: 'time' })}</div>
      <div class="cs-g2">${cf('Sat\u2013Sun opens', 'we0', b.we[0], { type: 'time' })}${cf('Sat\u2013Sun closes', 'we1', b.we[1], { type: 'time' })}</div>
      ${id ? '' : `<div class="cs-sec">Rooms (optional)</div><div class="br-rooms" id="brRooms"></div><button type="button" class="btn small br-add" data-act="brRoomAdd">${ico('plus')}Add room</button><div class="muted cs-s">Leave capacity empty for unlimited. You can add or change rooms later from the branch.</div>`}
      ${id ? '' : '<div class="muted cs-s">A second branch turns on branch filters across Dashboard, Schedule and Reports.</div>'}
    </div>
    <footer class="dl-foot cs-df"><span class="cs-err" data-err></span><span class="row-actions"><button class="btn" type="button" data-act="closeDrawer">Cancel</button>${gate('club.manage', `<button class="btn primary" type="submit">${id ? 'Save branch' : 'Add branch'}</button>`)}</span></footer></form></aside>`;
}
/* Add / Edit room: right drawer, same layout as Add new branch and Create class. */
function dRoom(id) {
  const [bid, rid] = id.split('|'), b = S.branches.find(x => x.id === bid), r = rid && b ? b.rooms.find(x => x.id === rid) : { name: '', type: 'Studio', max: 20 };
  if (rid && !r) return '';
  const title = rid ? 'Edit room' : 'Add room', unlOn = r.max == null && !!rid;
  const cf = (lbl, name, val, extra) => `<label class="cs-f"><span>${lbl}</span><input type="${(extra && extra.type) || 'text'}" name="${name}" value="${esc(val == null ? '' : val)}" autocomplete="off" ${(extra && extra.attr) || ''}></label>`;
  const pick = !bid ? `<label class="cs-f"><span>Branch *</span><select name="branch">${opts(S.branches.map(x => [x.id, x.name]), (S.branches[0] || {}).id)}</select></label>` : '';
  return `<div class="scrim dscrim" data-act="closeDrawer"></div><aside class="drawer-right cs-drawer" role="dialog" aria-modal="true" aria-label="${title}">
    <header class="dl-head"><div class="dl-ti"><span class="dl-ic">${ico('pin')}</span><div><h2>${title}</h2><p class="muted sm">${b ? esc(b.name) : 'Choose the branch this room belongs to.'}</p></div></div><button class="icon-btn" data-act="closeDrawer" aria-label="Close">${ico('x')}</button></header>
    <form class="dl-form" data-form="room" data-id="${esc(id)}" autocomplete="off"><div class="dl-body cs-db">
      <div class="cs-sec">Room details</div>
      ${pick}${cf('Room / studio name *', 'nm', r.name, { attr: 'placeholder="e.g. Studio C" maxlength="40"' })}
      <div class="cs-g2"><label class="cs-f"><span>Room type</span><select name="type" data-noico>${opts(['Gym', 'Pool', 'Court', 'Studio', 'Other'].map(x => [x, x]), r.type)}</select></label>${cf('Max capacity *', 'max', r.max == null ? '' : r.max, { type: 'number', attr: 'min="1" step="1"' + (unlOn ? ' disabled' : '') })}</div>
      <div class="cs-swr"><div><b>Unlimited capacity</b><div class="muted cs-s">No cap on how many people can use this room, e.g. an open gym floor.</div></div><label class="sw2"><input type="checkbox" name="unl" role="switch" ${unlOn ? 'checked' : ''} aria-label="Unlimited capacity"><i></i></label></div>
    </div>
    <footer class="dl-foot cs-df"><span class="cs-err" data-err></span><span class="row-actions"><button class="btn" type="button" data-act="closeDrawer">Cancel</button>${gate('club.manage', `<button class="btn primary" type="submit">${rid ? 'Save room' : 'Add room'}</button>`)}</span></footer></form></aside>`;
}
/* ---------- edit profile modal (photo + details) ---------- */
function emCapture() {
  const f = document.querySelector('#modalRoot form[data-form=edit]'); if (!f || !ui.em) return;
  ui.em.draft = { first: f.elements.first.value, last: f.elements.last.value, phone: f.elements.phone.value, contact: f.elements.contact.value, idNo: f.elements.idNo.value };
}
function mEditMember(id) {
  const m = member(id); if (!m) return '';
  if (!ui.em || ui.em.id !== id) { const parts = String(m.name || '').trim().split(/\s+/); ui.em = { id, photo: undefined, draft: { first: parts[0] || '', last: parts.slice(1).join(' '), phone: m.phone && m.phone !== '\u2014' ? m.phone : '', contact: m.email || m.telegram || '', idNo: m.idNo || '' } }; }
  const e = main(m), d = ui.em.draft, ed = can('member.edit'), dis = ed ? '' : 'disabled', ph = ui.em.photo === undefined ? m.photo : ui.em.photo;
  const av = ph ? `<img src="${ph}" alt="">` : esc(initials(m.name));
  const cf = (lbl, name, val, ex) => `<label class="cs-f"><span>${lbl}</span><input type="${(ex && ex.type) || 'text'}" name="${name}" value="${esc(val == null ? '' : val)}" autocomplete="off" ${(ex && ex.attr) || ''} ${ex && ex.ro ? 'readonly tabindex="-1"' : dis}>${ex && ex.hint ? `<small class="muted cs-s">${ex.hint}</small>` : ''}</label>`;
  return `<div class="scrim" data-act="close"></div><div class="modal em-modal" role="dialog" aria-modal="true" aria-label="Edit profile">
    <div class="modal-head"><div><h2>Edit profile</h2><p class="muted sm">Update the photo and contact details.</p></div><button class="icon-btn" data-act="close" aria-label="Close">${ico('x')}</button></div>
    <form class="em-form" data-form="edit" data-id="${m.id}" autocomplete="off">
      <div class="em-banner pv-b-${bannerTone(e.tier)}"><span class="em-bn-acts"><label class="icon-btn em-ic" for="emPhoto" title="Upload photo" aria-label="Upload photo">${ico('upload')}</label>${ph ? `<button type="button" class="icon-btn em-ic" data-act="emPhotoDel" title="Remove photo" aria-label="Remove photo">${ico('x')}</button>` : ''}</span></div>
      <div class="em-av-row"><label class="em-av" for="emPhoto" title="Change photo"><span class="em-av-in">${av}</span><span class="em-cam">${ico('upload')}</span></label><input type="file" id="emPhoto" accept="image/jpeg,image/png,image/webp" hidden ${dis}></div>
      <div class="em-body">
        <div class="cs-g2">${cf('First name *', 'first', d.first, { attr: 'maxlength="30" placeholder="e.g. Sokha"' })}${cf('Last name', 'last', d.last, { attr: 'maxlength="40" placeholder="e.g. Chan"' })}</div>
        <div class="cs-g2">${cf('Member ID', 'mid', m.id, { ro: true })}${cf('Plan', 'plan', e.tier + ' \u00b7 ' + e.term, { ro: true })}</div>
        <div class="cs-g2">${cf('Phone', 'phone', d.phone, { type: 'tel', attr: 'placeholder="e.g. 012 345 678"' })}${cf('Email or Telegram', 'contact', d.contact, { attr: 'placeholder="name@email.com or @username"' })}</div>
        ${cf('ID number', 'idNo', d.idNo, { attr: 'maxlength="20" placeholder="National ID or passport"' })}
        <input type="hidden" name="nm" value="${esc(m.name)}">
      </div>
      <div class="em-foot"><span class="cs-err" data-err></span><span class="row-actions"><button class="btn" type="button" data-act="close">Cancel</button>${gate('member.edit', '<button class="btn primary" type="submit">Save changes</button>')}</span></div>
    </form></div>`;
}
/* ---------- confirmation dialogs (one shared design) ---------- */
const alertDlg = o => `<div class="scrim" data-act="close"></div><div class="modal alert-dlg" role="alertdialog" aria-modal="true" aria-labelledby="adT" aria-describedby="adD">
  <div class="ad-body"><span class="ad-ic ${o.tone || 'danger'}">${ico(o.icon || 'trash')}</span><div class="ad-t"><h2 id="adT">${esc(o.title)}</h2><p id="adD">${o.text}</p></div></div>
  ${o.target ? `<div class="ad-target">${o.target}</div>` : ''}${o.extra ? `<div class="ad-extra">${o.extra}</div>` : ''}
  <div class="ad-foot"><button type="button" class="btn" data-act="close">${o.cancel || 'Cancel'}</button><button type="button" class="btn ${o.tone === 'warn' ? 'warn' : 'danger'}" data-act="${o.act}" ${o.id != null ? `data-id="${esc(o.id)}"` : ''}>${o.confirm}</button></div></div>`;
/* ---------- image upload (drag & drop + validation + square crop) ---------- */
const PHOTO_MAX = 5 * 1024 * 1024;
function readPhoto(file, size, cb) {
  if (!file) return;
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return toast('Please choose a JPG, PNG or WebP image.', 'err');
  if (file.size > PHOTO_MAX) return toast('That image is larger than 5 MB.', 'err');
  const rd = new FileReader();
  rd.onload = () => { const im = new Image(); im.onerror = () => toast('That image could not be read.', 'err'); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), sz = Math.min(im.width, im.height); x.drawImage(im, (im.width - sz) / 2, (im.height - sz) / 2, sz, sz, 0, 0, size, size); cb(c.toDataURL('image/jpeg', .85)); }; im.src = rd.result; };
  rd.readAsDataURL(file);
}
const setObPhoto = f => readPhoto(f, 160, d => { ui.ob.photo = d; render(); toast('Photo added.'); });
const setProfPhoto = f => readPhoto(f, 128, d => { prefs.photos[S.role] = d; savePrefs(); render(); toast('Photo updated.'); });
const uploader = (id, has, preview, delAct) => `<div class="upl${has ? ' has' : ''}" data-upl="${id}"><span class="upl-av">${preview}</span><div class="upl-t"><b>${has ? 'Photo added' : 'Upload a photo'}</b><span class="muted sm">${has ? 'Drop a new image on this box to replace it.' : 'Drag & drop an image here, or browse. JPG, PNG or WebP, up to 5 MB. Cropped to a square.'}</span><div class="row-actions"><label class="btn small" for="${id}">${ico('upload')}${has ? 'Replace' : 'Browse files'}</label>${has ? `<button type="button" class="btn small" data-act="${delAct}">${ico('trash')}Remove</button>` : ''}</div></div><input type="file" id="${id}" class="sr-only" accept="image/png,image/jpeg,image/webp"></div>`;
const adWho = (av, name, sub) => `<div class="who">${av}<div><div class="b">${esc(name)}</div><div class="muted sm">${sub}</div></div></div>`;
function mDelClub(arg) {
  const [kind, id] = arg.split(':'), isB = kind === 'b', b = isB ? S.branches.find(x => x.id === id) : S.branches.find(x => x.id === id.split('|')[0]), r = isB ? null : b && b.rooms.find(x => x.id === id.split('|')[1]);
  if (!b || (!isB && !r)) return '';
  return alertDlg({ title: isB ? 'Delete branch?' : 'Delete room?', text: isB ? `This removes the branch and its ${b.rooms.length} room(s). This can\u2019t be undone.` : `This removes the room from ${esc(b.name)}. This can\u2019t be undone.`, target: adWho(`<span class="av">${ico('pin')}</span>`, isB ? b.name : r.name, isB ? esc(b.addr || b.rooms.length + ' rooms') : esc(b.name)), act: isB ? 'brDel' : 'rmDel', id, confirm: `${ico('trash')}${isB ? 'Delete branch' : 'Delete room'}` });
}
const ia = (act, id, icon, label, cls = '', extra = '') => `<button class="icon-btn ia ${cls}" data-act="${act}"${id != null ? ` data-id="${id}"` : ''} title="${esc(label)}" aria-label="${esc(label)}" ${extra}>${ico(icon)}</button>`;
function mDelMembers() {
  const sel = memSel(), L = S.members.filter(m => sel[m.id]), kids = new Set(); L.forEach(m => deps(m.id).forEach(k => { if (!sel[k.id]) kids.add(k.id); }));
  return alertDlg({ title: 'Delete ' + L.length + ' member' + (L.length === 1 ? '' : 's') + '?', text: `This permanently removes the selected members and their Club Access Cards${kids.size ? `, plus ${kids.size} linked dependent${kids.size === 1 ? '' : 's'}` : ''}. Their invoices, visits, freeze requests and class bookings are deleted too. This can\u2019t be undone.`, target: L.slice(0, 4).map(m => adWho(avatar(m), m.name, m.id)).join('') + (L.length > 4 ? `<div class="muted sm" style="padding-top:6px">and ${L.length - 4} more</div>` : ''), act: 'memDelSel', confirm: `${ico('trash')}Delete ${L.length}` });
}
function mDelMember(id) {
  const m = member(id); if (!m) return '';
  const kids = deps(id);
  return alertDlg({ title: 'Delete member?', text: `This permanently removes the member and their Club Access Card ${esc(m.card)}.${kids.length ? ` Their ${kids.length} linked dependent${kids.length === 1 ? '' : 's'} (${kids.map(k => esc(k.name)).join(', ')}) will be removed too.` : ''} Their invoices, visits, freeze requests and class bookings are deleted too. This can\u2019t be undone.`, target: adWho(avatar(m), m.name, m.id + ' \u00b7 ' + esc(main(m).tier)), act: 'memDel', id: m.id, confirm: `${ico('trash')}Delete member` });
}
function mDelUsers() {
  const list = uDeletable(), skipped = uselN() - list.length;
  return alertDlg({ title: `Delete ${list.length} user${list.length === 1 ? '' : 's'}?`, text: 'They will lose access immediately. This can\u2019t be undone.', target: `<div class="ad-list">${list.slice(0, 6).map(u => adWho(avatar(u), u.name, esc(u.email))).join('')}${list.length > 6 ? `<p class="muted sm">+ ${list.length - 6} more</p>` : ''}</div>`, extra: skipped ? `<p class="muted sm">${skipped} selected user${skipped === 1 ? ' is' : 's are'} skipped (your own account, or the last active Admin).</p>` : '', act: 'usersDel', confirm: `${ico('trash')}Delete ${list.length} user${list.length === 1 ? '' : 's'}` });
}
function mDelBranches() {
  const list = bDeletable(), skipped = bselN() - list.length;
  return alertDlg({ title: `Delete ${list.length} branch${list.length === 1 ? '' : 'es'}?`, text: 'Their rooms are deleted with them. This can\u2019t be undone.', target: `<div class="ad-list">${list.slice(0, 6).map(b => adWho(ico('pin'), b.name, esc(b.address))).join('')}${list.length > 6 ? `<p class="muted sm">+ ${list.length - 6} more</p>` : ''}</div>`, extra: skipped ? `<p class="muted sm">${skipped} selected branch${skipped === 1 ? ' is' : 'es are'} skipped (the primary branch, or a branch that still has members, staff, plans or classes).</p>` : '', act: 'branchesDel', confirm: `${ico('trash')}Delete ${list.length} branch${list.length === 1 ? '' : 'es'}` });
}
function mDelRooms() {
  const list = rDeletable(), skipped = rselRooms().length - list.length;
  return alertDlg({ title: `Delete ${list.length} room${list.length === 1 ? '' : 's'}?`, text: 'This can\u2019t be undone.', target: `<div class="ad-list">${list.slice(0, 6).map(r => adWho(ico('pin'), r.name, esc((r.type || 'Room') + ' \u00b7 ' + (r.max == null ? 'Unlimited' : 'Capacity ' + r.max)))).join('')}${list.length > 6 ? `<p class="muted sm">+ ${list.length - 6} more</p>` : ''}</div>`, extra: skipped ? `<p class="muted sm">${skipped} selected room${skipped === 1 ? ' is' : 's are'} skipped because they still have class sessions.</p>` : '', act: 'roomsDel', confirm: `${ico('trash')}Delete ${list.length} room${list.length === 1 ? '' : 's'}` });
}
function mDelUser(id) {
  const u = S.users.find(x => x.id === id); if (!u) return '';
  return alertDlg({ title: 'Delete user?', text: 'They will lose access immediately. This can\u2019t be undone.', target: adWho(avatar(u), u.name, esc(u.email)), extra: '<p class="err" data-err></p>', act: 'userDel', id: u.id, confirm: `${ico('trash')}Delete user` });
}

/* ---------- modals ---------- */
const shell = (title, sub, body) => `<div class="scrim" data-act="close"></div><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-head"><div><h2>${esc(title)}</h2>${sub ? `<p class="muted sm">${sub}</p>` : ''}</div><button class="icon-btn" data-act="close" aria-label="Close">${ico('x')}</button></div><div class="modal-body">${body}</div></div>`;
const memOpts = (fn, sel) => opts(MEMS().filter(fn).map(m => [m.id, `${m.name} (${m.id}) — ${status(m)}`]), sel);

const FACILITIES = FAC.map(f => f.n);
const planAccess = t => FAC.filter(f => OPEN_OK.includes(entOf(t, f.k).mode) || entOf(t, f.k).mode === 'limited').map(f => f.n);
const hasAccess = (m, fac) => planAccess(tier(main(m).tier) || { perks: [] }).includes(fac) || (m.access || []).includes(fac);
function accessSection(m) {
  const t = tier(main(m).tier) || { perks: [] }, inc = planAccess(t), extra = (m.access || []).filter(f => !inc.includes(f)), left = FACILITIES.filter(f => !inc.includes(f) && !extra.includes(f)), edit = can('member.edit');
  return `<div class="sec"><h3>Access</h3><p class="muted sm">Facilities this member can use. Plan access is automatic; add extra access for this member only.</p>
    <div class="acc-chips">${inc.map(f => `<span class="acc-chip">${ico('tick')}${esc(f)}<small>Plan</small></span>`).join('')}${extra.map(f => `<span class="acc-chip extra">${ico('tick')}${esc(f)}<small>Added</small>${edit ? `<button type="button" class="acc-x" data-act="accDel" data-id="${m.id}|${esc(f)}" aria-label="Remove ${esc(f)} access" title="Remove access">${ico('x')}</button>` : ''}</span>`).join('')}</div>
    ${left.length ? `<form class="acc-add" data-form="addAcc" data-id="${m.id}"><select name="fac" aria-label="Facility" ${edit ? '' : 'disabled'}>${left.map(f => `<option>${esc(f)}</option>`).join('')}</select>${gate('member.edit', `<button class="btn small" type="submit">${ico('plus')}Add access</button>`)}</form>` : '<p class="muted sm">This member already has access to every facility.</p>'}</div>`;
}
function mMember(id, asPage) {
  const m = member(id); if (!m) return '';
  const e = main(m), st = status(m), t = tier(e.tier), ds = deps(m.id), full = ds.length >= t.maxDeps;
  const freezeForm = st === 'FROZEN' ? `<p class="sm">Frozen until <b>${show(e.frozenUntil)}</b>.</p>${gate('freeze.approve', `<button class="btn" data-act="unfreeze" data-id="${e.id}">${ico('snow')}Unfreeze now</button>`)}`
    : st === 'EXPIRED' ? '<p class="muted sm">Expired accounts cannot be frozen — renew first.</p>'
    : `<form class="f" data-form="freeze" data-id="${e.id}" data-calc="freeze"><div class="two"><label>Days<input type="number" name="days" min="1" value="${Math.min(7, t.freezeMax)}"></label><label>Start date<input type="date" name="start" value="${addDays(TODAY, 1)}" min="${TODAY}"></label></div>
      <label>Reason<input type="text" name="reason" placeholder="e.g. Travel, injury" autocomplete="off"></label><div class="hint" id="frzHint">${esc(t.name)} allows up to ${t.freezeMax} days per freeze.</div><p class="err" data-err></p>
      <div>${can('freeze.approve') ? gate('freeze.approve', '<button class="btn primary" type="submit">Freeze now</button>') : gate('freeze.request', '<button class="btn primary" type="submit">Submit freeze request</button>')}</div></form>`;
  const fam = m.parentId ? `<p class="sm">Dependent (${esc(m.rel)}) of <b>${esc(e.name)}</b> — shares the ${esc(e.tier)} plan; ${m.card ? 'own card ' + m.card : 'no personal card (enters with the main member)'}.</p>${gate('member.edit', `<button class="btn small danger" data-act="removeDep" data-id="${m.id}">${ico('trash')}Unlink from family</button>`)}`
    : t.maxDeps === 0 ? `<p class="muted sm">${esc(t.name)} is an individual plan.</p>`
    : `<div style="display:flex;justify-content:space-between" class="sm"><b>Dependent quota</b><b>${ds.length} / ${t.maxDeps}</b></div><div class="bar ${full ? 'full' : ''}" style="margin:6px 0"><i style="width:${Math.min(100, ds.length / t.maxDeps * 100)}%"></i></div>
      <div class="list">${ds.map(d => `<div><span class="who">${avatar(d)}<span><b>${esc(d.name)}</b><br><span class="muted sm">${esc(d.rel)} · ${d.card || 'no card'}</span></span></span><span class="row-actions">${badge(status(d))}${gate('member.edit', `<button class="btn small danger" data-act="removeDep" data-id="${d.id}" aria-label="Remove ${esc(d.name)}">Remove</button>`)}</span></div>`).join('') || '<div class="muted sm">No dependents linked.</div>'}</div>
      ${full ? `<div class="banner warn" style="margin-top:8px">${ico('alert')}<span>Quota reached for ${esc(t.name)}.</span></div>` : can('member.edit') ? `<form class="f" data-form="addDep" data-id="${m.id}" style="margin-top:10px"><div class="two"><label>Name<input type="text" name="nm" autocomplete="off"></label><label>Relationship<select name="rel">${opts(['Spouse', 'Child', 'Parent', 'Sibling'].map(x => [x, x]), '')}</select></label></div><p class="err" data-err></p><div><button class="btn small primary" type="submit">${ico('plus')}Add dependent</button></div></form>` : `<div style="margin-top:8px">${gate('member.edit', '<button class="btn small" type="button">Add dependent</button>')}</div>`}`;
  const subTxt = `${m.id} · card ${m.card || '\u2014'} · joined ${show(m.joined)}`, body = `
    <div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap">${badge(st)}${m.inside ? badge('INSIDE') : badge('OUTSIDE')}<span class="muted sm">${esc(e.tier)} · ${e.term} · expires ${show(e.expiry)}</span></div>
    <!--E--><form class="f" data-form="edit" data-id="${m.id}"><div class="two"><label>Name<input type="text" name="nm" value="${esc(m.name)}" ${can('member.edit') ? '' : 'disabled'}></label><label>Phone<input type="tel" name="phone" value="${esc(m.phone)}" ${can('member.edit') ? '' : 'disabled'}></label></div><div class="two"><label>Email or Telegram<input type="text" name="contact" value="${esc(m.email || m.telegram || '')}" placeholder="name@email.com or @username" ${can('member.edit') ? '' : 'disabled'}></label><label>ID number<input type="text" name="idNo" value="${esc(m.idNo || '')}" ${can('member.edit') ? '' : 'disabled'}></label></div><p class="err" data-err></p><div>${gate('member.edit', '<button class="btn small" type="submit">Save changes</button>')}</div></form>
    <!--R-->${can('onboard.create') ? `<div style="margin-top:10px"><button class="btn small" data-act="renew" data-id="${e.id}">${ico('receipt')}Renew / change plan</button></div>` : ''}
    <!--A-->${accessSection(m)}<!--F--><div class="sec"><h3>Freeze</h3>${freezeForm}</div><!--M--><div class="sec"><h3>Family membership</h3>${fam}</div>`;
  if (asPage) return { m, e, subTxt, body };
  return shell(m.name, subTxt, body);
}

/* ---------- member profile: summary tiles, membership details, class bookings, freeze history, recent activity ---------- */
function pfStats(m) {
  const e = main(m), mo = TODAY.slice(0, 7), vis = S.visits.filter(v => v.memberId === m.id).sort((a, b) => b.t.localeCompare(a.t));
  const ins = vis.filter(v => v.type === 'IN'), paid = S.receipts.filter(r => r.memberId === e.id && (!r.status || r.status === 'PAID')).sort((a, b) => b.at.localeCompare(a.at));
  const mine = S.sessions.filter(s => (s.booked || []).includes(m.id) && !s.cancelled), up = mine.filter(s => s.date >= TODAY).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const past = mine.filter(s => s.date < TODAY || (s.att && s.att[m.id])).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  return { e, vis, ins, last: ins[0], month: ins.filter(v => v.t.slice(0, 7) === mo).length, denied: vis.filter(v => v.type === 'DENIED').length, paid, total: paid.reduce((n, r) => n + Number(r.total || 0), 0), up, past,
    dLeft: Math.round((new Date(e.expiry + 'T00:00:00') - new Date(TODAY + 'T00:00:00')) / 864e5), frz: S.freezes.filter(f => f.memberId === e.id).sort((a, b) => b.at.localeCompare(a.at)) };
}
function pfDetails(m, x) {
  const e = x.e, br = S.branches.find(b => b.id === (e.branch || primaryBranch().id)) || {}, last = x.paid[0], st = status(m);
  const row = (k, v) => `<div><dt>${k}</dt><dd>${v || '\u2014'}</dd></div>`, mo = Math.max(1, Math.round((new Date(TODAY) - new Date(m.joined)) / 2592e6));
  return `<section class="card pad pf-det"><div class="mg-inv-h" style="padding:0 0 12px"><b>Membership details</b>${badge(st)}</div><dl class="pf-dl">
    ${row('Member ID', esc(m.id))}${row('Card', esc(m.card || 'No personal card'))}${row('Branch', esc(br.name))}${row('Member since', show(m.joined) + ' <span class="muted sm">' + (mo >= 12 ? Math.floor(mo / 12) + ' yr' + (mo % 12 ? ' ' + (mo % 12) + ' mo' : '') : mo + ' mo') + '</span>')}
    ${row('Plan', esc(e.tier) + ' · ' + esc(e.term))}${row('Expires', show(e.expiry))}${row('Plan price', tier(e.tier) ? money(price(e.tier, e.term)) + ' / ' + esc(e.term === 'Yearly' ? 'year' : 'month') : '')}
    ${row('Last payment', last ? money(last.total) + ' · ' + esc(last.method) + ' · ' + show(last.date) : 'No payment yet')}${row('Presence', m.inside ? 'Inside now' : 'Outside')}${row('Denied taps', x.denied ? '<b>' + x.denied + '</b>' : '0')}</dl></section>`;
}
function pfBookings(m, x) {
  const li = (s, past) => { const a = s.att && s.att[m.id]; return `<div class="pf-li"><span class="pf-d"><b>${s.date.slice(8)}</b><small>${new Date(s.date + 'T00:00:00').toLocaleDateString('en-GB', { month: 'short' })}</small></span><span><b>${esc(s.title)}</b><br><span class="muted sm">${s.time} · ${esc(s.loc)} · ${esc(s.coach)}</span></span>${past ? `<span class="pm pm-${a === 'present' ? 'PAID' : a === 'noshow' ? 'VOID' : 'REFUNDED'}">${a === 'present' ? 'Present' : a === 'noshow' ? 'No-show' : 'Not marked'}</span>` : '<span class="pm pm-PAID">Booked</span>'}</div>`; };
  return `<section class="card pad pf-bk"><div class="mg-inv-h" style="padding:0 0 12px"><b>Class bookings</b><span class="muted sm">${x.up.length} upcoming</span></div>
    ${x.up.slice(0, 4).map(s => li(s, false)).join('') || '<p class="muted sm">No upcoming classes.</p>'}${x.past.length ? '<div class="pf-sub">Recent</div>' + x.past.slice(0, 3).map(s => li(s, true)).join('') : ''}</section>`;
}
function pfFreeze(m, x) {
  const L = { APPROVED: ['PAID', 'Approved'], PENDING: ['REFUNDED', 'Pending'], REJECTED: ['VOID', 'Rejected'] };
  if (!x.frz.length) return '';
  return `<section class="card pad pf-fz"><div class="mg-inv-h" style="padding:0 0 12px"><b>Freeze history</b><span class="muted sm">${x.frz.length} request${x.frz.length === 1 ? '' : 's'}</span></div>
    ${x.frz.map(f => `<div class="pf-li"><span class="pf-d"><b>${f.days}</b><small>days</small></span><span><b>${show(f.start)}</b><br><span class="muted sm">${esc(f.reason || '')} · by ${esc(f.by)}</span></span><span class="pm pm-${(L[f.status] || L.PENDING)[0]}">${(L[f.status] || L.PENDING)[1]}</span></div>`).join('')}</section>`;
}
function pfEvents(m, x) {
  const ev = [], rel = (t, abs) => abs ? show(t.slice(0, 10)) + ' \u00b7 ' + t.slice(11, 16) : (Date.now() - new Date(t) < 3 * 864e5 ? ago(t) : '');
  x.vis.slice(0, 14).forEach(v => ev.push({ k: 'visits', t: v.t, ic: v.type === 'DENIED' ? 'ban' : 'login', cls: v.type === 'DENIED' ? 'bad' : v.type === 'IN' ? 'ok' : '', h: v.type === 'IN' ? 'Checked in' : v.type === 'OUT' ? 'Checked out' : 'Entry denied', s: [v.door, v.type === 'DENIED' ? v.reason : v.note].filter(Boolean).join(' \u00b7 '), r: rel(v.t) }));
  x.paid.slice(0, 6).forEach(r => ev.push({ k: 'payments', t: r.at, ic: 'receipt', cls: 'ok', h: (r.kind === 'Renewal' ? 'Renewal' : 'New membership') + ' \u00b7 ' + money(r.total), s: r.id + ' \u00b7 ' + r.method, r: rel(r.at) }));
  x.frz.slice(0, 4).forEach(f => ev.push({ k: 'freezes', t: f.at, ic: 'snow', cls: '', h: 'Freeze ' + String(f.status || 'PENDING').toLowerCase() + ' \u00b7 ' + f.days + ' days', s: f.reason || '', r: rel(f.at) }));
  x.past.slice(0, 5).forEach(s => { const a = s.att && s.att[m.id], t = s.date + 'T' + s.time + ':00'; ev.push({ k: 'classes', t, ic: 'cal', cls: a === 'present' ? 'ok' : a === 'noshow' ? 'bad' : '', h: (a === 'present' ? 'Attended ' : a === 'noshow' ? 'No-show \u00b7 ' : 'Booked ') + s.title, s: s.loc, r: rel(t, true), abs: true }); });
  const KL = { visits: ['Check-in', 'green'], payments: ['Payment', 'blue'], classes: ['Class', 'purple'], freezes: ['Freeze', 'amber'] };
  ev.forEach(e => { const loc = /Z$|[+-]\d\d:?\d\d$/.test(e.t) ? new Date(e.t) : null; e.d = loc ? loc.toLocaleDateString('en-CA') : e.t.slice(0, 10); e.tm = loc ? showT(e.t) : e.t.slice(11, 16); e.kl = KL[e.k][0]; e.tone = e.cls === 'bad' ? 'red' : KL[e.k][1]; });
  return ev.sort((a, b) => b.t.localeCompare(a.t));
}
const PF_ACT = [['all', 'All activity'], ['visits', 'Check-ins'], ['payments', 'Payments'], ['classes', 'Classes'], ['freezes', 'Freezes']];
function pfFamBody(m) {
  const e = main(m), group = [e].concat(deps(e.id)), q = String(ui.pfmq || '').trim().toLowerCase();
  const list = group.filter(p => (!q || (p.name + ' ' + (p.rel || 'main member') + ' ' + (p.card || '') + ' ' + (p.phone || '')).toLowerCase().includes(q)));
  const person = p => { const isMain = p.id === e.id, me = p.id === m.id;
    return `<div class="fm-row"><span class="fm-av">${avatar(p)}${p.inside ? '<i class="fm-dot" title="Inside now"></i>' : ''}</span>
      <div class="fm-who"><b>${esc(p.name)}${isMain ? ' <span class="pv-pill">Main</span>' : ''}${me ? ' <span class="muted sm">(this profile)</span>' : ''}</b><span class="muted sm">${isMain ? 'Main member' : esc(p.rel || 'Dependent')} \u00b7 ${esc(p.card || 'No personal card')} \u00b7 ${esc(p.phone && p.phone !== '\u2014' ? p.phone : 'No phone')}</span></div>
      <div class="fm-acts">${isMain ? '' : gate('member.edit', `<button type="button" class="btn small danger" data-act="removeDep" data-id="${p.id}" aria-label="Remove ${esc(p.name)}">${ico('trash')}<span>Remove</span></button>`)}</div></div>`; };
  return list.length ? `<div class="fm-grid">${list.map(person).join('')}</div>` : '<p class="muted sm fm-empty">No family members match your search.</p>';
}
function pfFamily(m) {
  const e = main(m), t = tier(e.tier) || { name: e.tier, maxDeps: 0 }, ds = deps(e.id), full = ds.length >= t.maxDeps;
  const quota = t.maxDeps === 0 ? `<p class="muted sm" style="margin:12px 0 0">${esc(t.name)} is an individual plan \u2014 no family seats.</p>` : `<div class="fm-quota"><div style="display:flex;justify-content:space-between" class="sm"><span class="muted">Family seats</span><b>${ds.length} / ${t.maxDeps}</b></div><div class="bar ${full ? 'full' : ''}" style="margin:6px 0 0"><i style="width:${Math.min(100, ds.length / t.maxDeps * 100)}%"></i></div></div>`;
  return `<section class="card pf-fam"><div class="fm-top"><div><b class="fm-t">Family members</b><p class="muted sm" style="margin:2px 0 0">People sharing the ${esc(e.tier)} membership of ${esc(e.name)}</p></div>
    <div class="fm-tools"><label class="fm-search">${ico('search')}<input type="text" id="pfmq" placeholder="Search by name, relation or card" aria-label="Search family" autocomplete="off" value="${esc(ui.pfmq || '')}"><button type="button" class="fm-x" data-act="pfmClear" aria-label="Clear search" ${ui.pfmq ? '' : 'hidden'}>${ico('x')}</button></label></div></div>
    ${quota}<div id="pfamBody">${pfFamBody(m)}</div></section>`;
}
const BK_ST = [['all', 'All bookings'], ['Booked', 'Booked'], ['Present', 'Present'], ['No-show', 'No-show'], ['Not marked', 'Not marked'], ['Cancelled', 'Cancelled']];
const BK_TONE = { Booked: 'blue', Present: 'green', 'No-show': 'red', 'Not marked': 'amber', Cancelled: 'purple' };
function pfBkList() {
  const m = member(ui.profile); if (!m) return [];
  const f = BK_ST.some(a => a[0] === ui.pfbs) ? ui.pfbs : 'all', q = String(ui.pfbq || '').trim().toLowerCase();
  return S.sessions.filter(s => (s.booked || []).includes(m.id) || (s.voided || []).includes(m.id)).map(s => {
    const a = s.att && s.att[m.id], voided = (s.voided || []).includes(m.id) || s.cancelled;
    return { s, st: voided ? 'Cancelled' : a === 'present' ? 'Present' : a === 'noshow' ? 'No-show' : s.date >= TODAY ? 'Booked' : 'Not marked' };
  }).filter(r => (f === 'all' || r.st === f) && (!q || (r.s.title + ' ' + r.s.loc + ' ' + r.s.coach + ' ' + r.s.date + ' ' + r.st).toLowerCase().includes(q)))
    .sort((a, b) => (b.s.date + b.s.time).localeCompare(a.s.date + a.s.time));
}
function pfBkBody() {
  const all = pfBkList(), pg = pgSlice('pfbk', all);
  const rows = pg.list.map(r => `<tr><td><b>${esc(r.s.title)}</b></td><td class="nowrap"><div class="al-d">${show(r.s.date)}</div><div class="al-m">${esc(r.s.time)}${r.s.minutes ? ' \u00b7 ' + r.s.minutes + ' min' : ''}</div></td><td>${esc(r.s.loc)}</td><td>${esc(r.s.coach)}</td><td><span class="al-tag tone-${BK_TONE[r.st]}">${r.st}</span></td></tr>`).join('') || `<tr><td colspan="5" class="empty">${ui.pfbq || (ui.pfbs && ui.pfbs !== 'all') ? 'No bookings match your search.' : 'No class bookings yet.'}</td></tr>`;
  return `<div class="table-wrap"><table class="al-table"><thead><tr><th>Class</th><th>Date</th><th>Room</th><th>Coach</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>${pgFoot('pfbk')}`;
}
function pfBookTable(m) {
  const f = BK_ST.some(a => a[0] === ui.pfbs) ? ui.pfbs : 'all';
  return `<section class="card pf-act"><div class="pv-h pv-h-lg" style="padding:20px 20px 0"><b>Class bookings</b></div>
    <div class="toolbar"><input type="search" id="pfbq" placeholder="Search class, room or coach" aria-label="Search bookings" value="${esc(ui.pfbq || '')}"><select id="pfbs" aria-label="Filter bookings">${BK_ST.map(([k, l]) => `<option value="${k}" ${k === f ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <div id="pfbbody">${pfBkBody()}</div></section>`;
}
const INV_ST = [['all', 'All invoices'], ['PAID', 'Paid'], ['REFUNDED', 'Refunded'], ['VOID', 'Void']];
function pfInvList() {
  const m = member(ui.profile); if (!m) return [];
  const e = main(m), f = INV_ST.some(a => a[0] === ui.pfis) ? ui.pfis : 'all', q = String(ui.pfiq || '').trim().toLowerCase();
  return S.receipts.filter(r => r.memberId === e.id || r.memberId === m.id).filter(r => (f === 'all' || (r.status || 'PAID') === f)
    && (!q || (r.id + ' ' + (r.kind === 'Renewal' ? 'Renewal ' + r.tier : 'New membership') + ' ' + r.method + ' ' + r.date + ' ' + r.total).toLowerCase().includes(q))).sort((x, y) => y.at.localeCompare(x.at));
}
function pfInvBody() {
  const all = pfInvList(), pg = pgSlice('pfinv', all), L = { PAID: 'Paid', REFUNDED: 'Refunded', VOID: 'Void' };
  const rows = pg.list.map(r => { const sx = r.status || 'PAID'; return `<tr><td class="nowrap"><b>${esc(r.id)}</b><div class="al-m">${show(r.date)}</div></td><td>${r.kind === 'Renewal' ? 'Renewal: ' + esc(r.tier) : 'New membership'}${r.promoCode ? ' <span class="muted sm">\u00b7 ' + esc(r.promoCode) + '</span>' : ''}</td><td><span class="pm pm-${String(r.method).replace(/[^A-Za-z]/g, '')}">${esc(r.method)}</span></td><td class="right"><b>${money(r.total)}</b></td><td><span class="pm pm-${sx}">${L[sx]}</span></td><td class="right"><span class="row-actions" style="justify-content:flex-end">${ia('receipt', r.id, 'receipt', 'View invoice')}</span></td></tr>`; }).join('') || `<tr><td colspan="6" class="empty">${ui.pfiq || (ui.pfis && ui.pfis !== 'all') ? 'No invoices match your search.' : 'No invoices yet.'}</td></tr>`;
  return `<div class="table-wrap"><table class="al-table"><thead><tr><th>Invoice</th><th>Description</th><th>Method</th><th class="right">Amount</th><th>Status</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>${rows}</tbody></table></div>${pgFoot('pfinv')}`;
}
function pfBilling(m) {
  const f = INV_ST.some(a => a[0] === ui.pfis) ? ui.pfis : 'all';
  return `<section class="card pf-act"><div class="pv-h pv-h-lg" style="padding:20px 20px 0"><b>Invoices &amp; receipts</b></div>
    <div class="toolbar"><input type="search" id="pfiq" placeholder="Search invoice, plan or method" aria-label="Search invoices" value="${esc(ui.pfiq || '')}"><select id="pfis" aria-label="Filter invoices">${INV_ST.map(([k, l]) => `<option value="${k}" ${k === f ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <div id="pfibody">${pfInvBody()}</div></section>`;
}
function pfCards(m) {
  const e = main(m), group = [e].concat(deps(e.id)).filter(x => x.card), side = ui.cardSide || 'both';
  const person = p => `<div class="pc-person"><div class="pc-who"><span class="who">${avatar(p)}<span><b>${esc(p.name)}</b><br><span class="muted sm">${p.id === e.id ? 'Main member' : esc(p.rel || 'Dependent')} \u00b7 ${esc(p.card)}</span></span></span></div>${accessCard(p)}</div>`;
  return `<section class="card pf-cardtab"><div class="fm-top"><div><b class="fm-t">Membership cards</b><p class="muted sm" style="margin:2px 0 0">${group.length ? group.length + ' card' + (group.length === 1 ? '' : 's') + ' on this membership \u2014 tap or scan at the gate' : 'No card has been issued yet.'}</p></div>
    <div class="fm-tools"><span class="cs-seg" role="group" aria-label="Card side">${[['both', 'Both'], ['front', 'Front'], ['back', 'Back']].map(([k, l]) => `<button type="button" class="${side === k ? 'on' : ''}" aria-pressed="${side === k}" data-act="cardSide" data-id="${k}">${l}</button>`).join('')}</span>${group.length ? `<button type="button" class="btn" data-act="printCards">${ico('card')}<span>Print</span></button>` : ''}</div></div>
    ${group.length ? `<div id="cardsArea" class="cards-col pc-list" data-side="${side}">${group.map(person).join('')}</div>` : '<p class="muted sm fm-empty">No card has been issued yet.</p>'}</section>`;
}
function pfActList() {
  const m = member(ui.profile); if (!m) return [];
  const f = PF_ACT.some(a => a[0] === ui.pfAct) ? ui.pfAct : 'all', q = String(ui.pfq || '').trim().toLowerCase();
  return pfEvents(m, pfStats(m)).filter(e => (f === 'all' || e.k === f) && (!q || (e.h + ' ' + e.s + ' ' + e.kl + ' ' + e.r + ' ' + e.d).toLowerCase().includes(q)));
}
function pfActBody() {
  const all = pfActList(), pg = pgSlice('pfact', all);
  const rows = pg.list.map(e => `<tr><td class="nowrap"><div class="al-d">${show(e.d)}</div><div class="al-m">${esc(e.tm)}${e.abs || !e.r ? '' : ' \u00b7 ' + esc(e.r)}</div></td><td><span class="al-tag tone-${e.tone}">${esc(e.kl)}</span></td><td><b>${esc(e.h)}</b></td><td class="muted sm">${esc(e.s) || '\u2014'}</td></tr>`).join('') || `<tr><td colspan="4" class="empty">${ui.pfq || ui.pfAct && ui.pfAct !== 'all' ? 'No activity matches your search.' : 'No activity yet.'}</td></tr>`;
  return `<div class="table-wrap"><table class="al-table"><thead><tr><th>When</th><th>Type</th><th>Event</th><th>Detail</th></tr></thead><tbody>${rows}</tbody></table></div>${pgFoot('pfact')}`;
}
function pfActivity(m, x) {
  const f = PF_ACT.some(a => a[0] === ui.pfAct) ? ui.pfAct : 'all';
  return `<section class="card pf-act"><div class="pv-h pv-h-lg" style="padding:20px 20px 0"><b>Activity stream</b></div>
    <div class="toolbar"><input type="search" id="pfq" placeholder="Search activity" aria-label="Search activity" value="${esc(ui.pfq || '')}"><select id="pfaf" aria-label="Filter activity">${PF_ACT.map(([k, l]) => `<option value="${k}" ${k === f ? 'selected' : ''}>${l}</option>`).join('')}</select><span style="flex:1"></span><button type="button" class="btn icon-only" data-act="pfActCsv" data-id="${m.id}" title="Download activity" aria-label="Download activity">${ico('download')}</button></div>
    <div id="pfabody">${pfActBody()}</div></section>`;
}

const bannerTone = n => { const k = String(n || '').toLowerCase(); return k.includes('platinum') ? 'plat' : k.includes('gold') ? 'gold' : k.includes('silver') ? 'silver' : 'x' + (Math.max(0, S.tiers.findIndex(t => t.name === n)) % 3); };
function pProfile(id) {
  const p = mMember(id, true); if (!p) return '';
  const m = p.m, e = p.e, x = pfStats(m), st = status(m), t = tier(e.tier), br = S.branches.find(b => b.id === (e.branch || primaryBranch().id)) || {};
  const part = k => ((p.body.split('<!--' + k + '-->')[1] || '').split(/<!--[A-Z]-->/)[0] || '');
  const nCard = [e].concat(deps(e.id)).filter(z => z.card).length, nFam = deps(e.id).length, nBk = x.up.length + x.past.length, nInv = S.receipts.filter(r => r.memberId === e.id || r.memberId === m.id).length;
  const tab = ['profile', 'family', 'bookings', 'billing', 'card'].includes(ui.pfTab) ? ui.pfTab : 'profile';
  const tabs = `<div class="pv-tabs" role="tablist">${[['profile', 'Profile', ''], ['family', 'Family', nFam], ['bookings', 'Bookings', nBk], ['billing', 'Billing', nInv], ['card', 'Card', nCard]].map(([k, l, n]) => `<button type="button" role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-act="pfTab" data-id="${k}">${l}${n !== '' ? `<span class="pv-n">${n}</span>` : ''}</button>`).join('')}</div>`;
  const steps = [['Upload a profile photo', !!m.photo], ['Add a phone number', !!m.phone && m.phone !== '\u2014'], ['Add email or Telegram', !!(m.email || m.telegram)], ['Add an ID number', !!m.idNo], ['Issue a membership card', !!m.card || !!m.parentId]];
  const done = steps.filter(s => s[1]).length, pct = Math.round(done / steps.length * 100);
  const complete = `<section class="card pad pv-card"><div class="pv-h"><b>Complete the profile</b><b>${pct}%</b></div><p class="muted sm" style="margin:-8px 0 10px">${done} of ${steps.length} steps done</p><div class="bar ${done === steps.length ? '' : 'full'}" style="margin:0 0 14px"><i style="width:${pct}%"></i></div>
    <ul class="pv-steps">${steps.map(([l, ok]) => `<li class="${ok ? 'ok' : ''}"><span>${ico('tick')}</span><em>${l}</em></li>`).join('')}</ul></section>`;
  const row = (ic, k, v) => `<div><dt>${ico(ic)}${k}</dt><dd>${v || '\u2014'}</dd></div>`, last = x.paid[0];
  const about = `<section class="card pad pv-card"><div class="pv-h"><b>About</b></div><dl class="pf-dl pv-dl">${row('card', 'Plan', esc(e.tier) + ' \u00b7 ' + esc(e.term))}${row('tag', 'Price', t ? money(price(e.tier, e.term)) + ' / ' + (e.term === 'Yearly' ? 'year' : 'month') : '')}${row('cal', 'Expires', show(e.expiry) + ' <span class="muted sm">' + (st === 'EXPIRED' ? 'Expired ' + Math.abs(x.dLeft) + ' d ago' : st === 'FROZEN' ? 'Frozen until ' + show(e.frozenUntil) : x.dLeft + ' days left') + '</span>')}${row('home', 'Branch', esc(br.name))}${row('login', 'Visits this month', x.month)}${row('clock', 'Last visit', x.last ? show(x.last.t.slice(0, 10)) + ' ' + showT(x.last.t) : 'No visits yet')}${row('receipt', 'Last payment', last ? money(last.total) + ' \u00b7 ' + esc(last.method) : 'No payment yet')}${row('sheet', 'Total paid', money(x.total))}</dl></section>`;
  const val = (v, ph) => v ? esc(v) : `<span class="muted">${ph}</span>`;
  const contact = `<section class="card pad pv-card" id="pvContact"><div class="pv-h"><b>Contact &amp; ID</b></div><dl class="pf-dl pv-dl">${row('users', 'Name', esc(m.name))}${row('phone', 'Phone', val(m.phone && m.phone !== '\u2014' ? m.phone : '', 'Not added'))}${row('globe', m.telegram && !m.email ? 'Telegram' : 'Email', val(m.email || m.telegram, 'Not added'))}${row('shield', 'ID number', val(m.idNo, 'Not added'))}</dl></section>`;
  const head = `<section class="card pv-head"><div class="pv-banner pv-b-${bannerTone(e.tier)}" aria-hidden="true"></div><div class="pv-body"><span class="pv-av">${avatar(m)}</span><div class="pv-acts">${gate('member.edit', `<button type="button" class="btn" data-act="pfEdit">${ico('edit')}<span>Edit profile</span></button>`)}${can('onboard.create') ? `<button class="btn primary" data-act="renew" data-id="${e.id}">${ico('receipt')}<span>Renew / change plan</span></button>` : ''}</div>
    <h2>${esc(m.name)}${st === 'ACTIVE' ? `<span class="pv-ver" title="Active member">${ico('tick')}</span>` : ''}</h2><p class="pv-handle"><span class="muted">${esc(m.id)}</span> \u00b7 <b>${esc(e.tier)}</b> \u00b7 ${m.parentId ? 'Dependent \u00b7 ' + esc(m.rel) : 'Main member'}</p>
    <div class="pv-meta"><span>${ico('pin')}${esc(br.name || '\u2014')}</span><span>${ico('card')}${esc(m.card || 'No personal card')}</span><span>${ico('cal')}Joined ${show(m.joined)}</span>${badge(m.inside ? 'INSIDE' : 'OUTSIDE')}</div></div>${tabs}</section>`;
  let main;
  if (tab === 'family') main = `<div class="pv-one">${pfFamily(m)}</div>`;
  else if (tab === 'bookings') main = `<div class="pv-one">${pfBookTable(m)}${pfFreeze(m, x)}</div>`;
  else if (tab === 'billing') main = `<div class="pv-one">${pfBilling(m)}</div>`;
  else if (tab === 'card') main = `<div class="pv-one">${pfCards(m)}</div>`;
  else main = `<div class="pv-grid"><div class="pv-col">${complete}${about}${contact}</div><div class="pv-col">${pfActivity(m, x)}</div></div>`;
  return `<div class="page-head pf-head"><div class="pf-title"><button type="button" class="btn small" data-act="pfBack">${ico('arrowl')}<span>Members</span></button></div></div>${head}<div class="pv-main">${main}</div>`;
}

function memCardsSec(m) {
  const e = main(m), ds = deps(e.id);
  const fam = [e].concat(ds).filter(x => x.card), side = ui.cardSide || 'both';
  const cardsSec = `<section class="mg-cards"><div class="mg-inv-h"><b>Membership card${fam.length > 1 ? 's' : ''}</b><span class="row-actions"><span class="cs-seg" role="group" aria-label="Card side">${[['both', 'Both'], ['front', 'Front'], ['back', 'Back']].map(([k, l]) => `<button type="button" class="${side === k ? 'on' : ''}" aria-pressed="${side === k}" data-act="cardSide" data-id="${k}">${l}</button>`).join('')}</span>${fam.length ? `<button type="button" class="btn small" data-act="printCards">${ico('card')}Print</button>` : ''}</span></div><div class="mg-cards-w">${fam.length ? `<div id="cardsArea" class="cards-col" data-side="${side}">${fam.map(accessCard).join('')}</div>` : '<p class="muted sm">No card has been issued yet.</p>'}</div></section>`;
  return cardsSec;
}

/* ---------- data integrity: keep related records in step with an action ---------- */
/* Deleting members also clears their card history, overrides and notifications (invoices stay: they are financial records). */
const purgeMembers = gone => {
  S.visits = S.visits.filter(v => !gone.includes(v.memberId));
  S.overrides = (S.overrides || []).filter(o => !gone.includes(o.memberId));
  S.notifs = S.notifs.filter(n => !gone.includes(n.mid));
  /* invoices / receipts billed to them, and the promo uses those invoices counted */
  S.receipts.filter(r => gone.includes(r.memberId) && r.promoCode && (!r.status || r.status === 'PAID')).forEach(r => { const pr = S.promos.find(p => p.code === r.promoCode); if (pr) pr.used = Math.max(0, (pr.used || 0) - 1); });
  S.receipts = S.receipts.filter(r => !gone.includes(r.memberId));
  S.visits = S.visits.filter(v => !gone.includes(v.memberId));
};
/* Refund / void gives back what the invoice granted: the membership period (and plan) and the promo use. */
function rollbackMembership(r) {
  const m = member(r.memberId); if (!m) return '';
  const e = main(m), group = [e].concat(deps(e.id));
  const latest = S.receipts.filter(x => x.memberId === e.id && (!x.status || x.status === 'PAID')).sort((a, b) => b.at.localeCompare(a.at))[0];
  const pr = r.promoCode && S.promos.find(p => p.code === r.promoCode); if (pr) pr.used = Math.max(0, (pr.used || 0) - 1);
  if (!latest || latest.id !== r.id) return 'earlier invoice \u2014 membership dates unchanged';
  if (r.kind === 'New member') { group.forEach(x => { x.expiry = addDays(TODAY, -1); x.frozen = false; x.frozenUntil = null; }); return 'membership ended'; }
  const p = r.prev || { expiry: addDays(e.expiry, -(r.term === 'Yearly' ? 365 : 30)), tier: e.tier, term: e.term };
  group.forEach(x => { x.expiry = p.expiry; x.tier = p.tier; x.term = p.term; });
  return 'membership back to ' + show(p.expiry) + (p.tier !== r.tier ? ' on ' + p.tier : '');
}
/* A branch / room that is still in use cannot be deleted (it would leave members, staff, plans or classes pointing at nothing). */
const branchUse = bid => { const b = S.branches.find(x => x.id === bid); if (!b) return ''; const pid = primaryBranch().id, names = b.rooms.map(r => r.name);
  const n = [['member', S.members.filter(m => !m.parentId && (m.branch || pid) === bid).length], ['staff user', S.users.filter(u => u.branch === bid).length], ['plan', S.tiers.filter(t => t.branch === bid).length], ['class session', S.sessions.filter(x => names.includes(x.loc)).length]].filter(x => x[1]);
  return n.length ? `${b.name} still has ${n.map(([k, c]) => c + ' ' + k + (c === 1 ? '' : 's')).join(', ')}. Move or remove them first.` : ''; };
const roomUse = name => { const c = S.sessions.filter(x => x.loc === name).length; return c ? `This room still has ${c} class session${c === 1 ? '' : 's'}. Cancel or move them first.` : ''; };

function memInvoices(m, first) {
  const e = main(m);
  const recs = S.receipts.filter(r => r.memberId === e.id || r.memberId === m.id).sort((x, y) => y.at.localeCompare(x.at));
  return `<div class="mg-inv${first ? ' first' : ''}"><div class="mg-inv-h"><b>Invoices & receipts</b><span class="muted sm">${recs.length} record${recs.length === 1 ? '' : 's'}</span></div>
    <div class="mg-inv-w"><table><thead><tr><th>Invoice</th><th>Description</th><th>Method</th><th class="right">Amount</th><th>Status</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>${recs.map(r => { const sx = r.status || 'PAID', cf = ui.mgConfirm || '', btnR = (a, l, ic, cls) => { const pk = a === 'mgRefund' ? 'receipt.refund' : 'receipts.all', ask = cf === a + r.id, lab = ask ? 'Confirm ' + l.toLowerCase() : l; return can(pk) ? ia(a, r.id, ask ? 'check' : ic, lab, ask ? 'ok ask' : cls) : `<button type="button" class="icon-btn ia ${cls}" disabled title="${esc(RBAC.needAction(pk))}" aria-label="${esc(l)}">${ico(ic)}</button>`; };
      return `<tr><td><b>${esc(r.id)}</b><div class="muted sm">${show(r.date)}</div></td><td>${r.kind === 'Renewal' ? 'Renewal: ' + esc(r.tier) : 'New membership'}</td><td><span class="pm pm-${String(r.method).replace(/[^A-Za-z]/g, '')}">${esc(r.method)}</span></td><td class="right">${money(r.total)}</td><td><span class="pm pm-${sx}">${{ PAID: 'Paid', REFUNDED: 'Refunded', VOID: 'Void' }[sx]}</span></td><td class="right"><span class="row-actions" style="justify-content:flex-end">${ia('receipt', r.id, 'receipt', 'View invoice')}</span></td></tr>`; }).join('') || '<tr><td colspan="6" class="empty">No invoices yet.</td></tr>'}</tbody></table></div></div>`;}

function dManage(id) {
  const m = member(id); if (!m) return '';
  const e = main(m), st = status(m), t = tier(e.tier), ds = deps(e.id), tab = ['ov', 'sub', 'bk'].includes(ui.mgTab) ? ui.mgTab : 'ov', pn = ui.mgPanel;
  const ov = can('member.override'), need = esc(RBAC.needAction('member.override'));
  const stL = { ACTIVE: 'Active', EXPIRED: 'Expired', FROZEN: 'Frozen', SUSPENDED: 'Suspended' }[st];
  const btn = (act, ic, label, cls, extra) => `<button type="button" class="mg-btn ${cls || ''}" data-act="${act}" ${extra || ''}>${ico(ic)}<span>${label}</span></button>`;
  const recs = S.receipts.filter(r => r.memberId === e.id || r.memberId === m.id).sort((a, b) => b.at.localeCompare(a.at));
  const books = S.sessions.filter(x => x.booked.includes(m.id) || (x.voided || []).includes(m.id)).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  const feed = [].concat(
    recs.map(r => ({ at: r.at, d: r.date, t: (r.kind === 'Renewal' ? 'Renewed on ' : 'Joined on ') + r.tier + ' plan. Total ' + money(r.total) })),
    recs.map(r => ({ at: r.at, d: r.date, t: 'Paid ' + money(r.total) + ' by ' + r.method })),
    books.map(x => ({ at: x.date + 'T' + x.time, d: x.date, t: (x.cancelled ? 'Booking cancelled: ' : 'Booked ') + x.title + ' on ' + show(x.date) + ' ' + x.time })),
    S.visits.filter(v => v.memberId === m.id && v.type !== 'DENIED').map(v => ({ at: v.t, d: v.t.slice(0, 10), t: (v.type === 'CHECK_OUT' ? 'Checked out' : 'Checked in') + (v.door ? ' \u00b7 ' + v.door : '') }))
  ).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6);
  const br = (S.branches.find(b => b.primary) || S.branches[0] || {}).name || '\u2014';
  const cell = (k, v) => `<div class="mg-c"><span>${k}</span><b>${v}</b></div>`;
  const over = `<section class="mg-over"><div class="mg-lbl">${ico('lock')}Admin overrides</div>
    <div class="mg-btns">${btn('mgPanel', 'cal', 'Extend / modify expiry date', pn === 'extend' ? 'on' : '', 'data-id="extend"' + (ov ? '' : ' disabled title="' + need + '"'))}${btn('mgPanel', 'snow', st === 'FROZEN' ? 'Manage freeze' : 'Freeze', pn === 'freeze' ? 'on' : '', 'data-id="freeze"')}
    ${st === 'SUSPENDED' ? btn('mgReinstate', 'tick', 'Reinstate account', '', ov ? '' : 'disabled title="' + need + '"') : btn('mgPanel', 'alert', 'Suspend account', 'warn' + (pn === 'suspend' ? ' on' : ''), 'data-id="suspend"' + (ov ? '' : ' disabled title="' + need + '"'))}</div>
    ${pn === 'extend' && ov ? `<form class="f mg-form" data-form="extend" data-id="${m.id}"><label>New expiry date<input type="date" name="date" value="${e.expiry}"></label><label>Reason<input type="text" name="reason" placeholder="e.g. Goodwill extension" autocomplete="off"></label><p class="err" data-err></p><div class="row-actions"><button class="btn small primary" type="submit">Save expiry</button><button class="btn small" type="button" data-act="mgPanel" data-id="extend">Cancel</button></div></form>` : ''}
    ${pn === 'suspend' && ov ? `<form class="f mg-form" data-form="suspend" data-id="${m.id}"><div class="banner warn">${ico('alert')}<span>Suspended members are denied at every card gate until reinstated.</span></div><label>Reason<input type="text" name="reason" placeholder="e.g. Unpaid balance" autocomplete="off"></label><p class="err" data-err></p><div class="row-actions"><button class="btn small danger" type="submit">Suspend account</button><button class="btn small" type="button" data-act="mgPanel" data-id="suspend">Cancel</button></div></form>` : ''}
    ${pn === 'freeze' ? `<div class="mg-form">${st === 'FROZEN' ? `<p class="sm">Frozen until <b>${show(e.frozenUntil)}</b>.</p>${gate('freeze.approve', `<button class="btn small" data-act="unfreeze" data-id="${e.id}">${ico('snow')}Unfreeze now</button>`)}` : st === 'EXPIRED' || st === 'SUSPENDED' ? `<p class="muted sm">${st === 'EXPIRED' ? 'Expired accounts cannot be frozen \u2014 renew first.' : 'Reinstate the account before freezing.'}</p>` : `<form class="f" data-form="freeze" data-id="${e.id}"><div class="two"><label>Days<input type="number" name="days" min="1" value="${Math.min(7, t.freezeMax)}"></label><label>Start date<input type="date" name="start" value="${addDays(TODAY, 1)}" min="${TODAY}"></label></div><label>Reason<input type="text" name="reason" placeholder="e.g. Travel, injury" autocomplete="off"></label><div class="hint">${esc(t.name)} allows up to ${t.freezeMax} days per freeze.</div><p class="err" data-err></p><div>${can('freeze.approve') ? gate('freeze.approve', '<button class="btn small primary" type="submit">Freeze now</button>') : gate('freeze.request', '<button class="btn small primary" type="submit">Submit freeze request</button>')}</div></form>`}</div>` : ''}
    ${!ov ? `<p class="hint">Extend expiry and Suspend are Admin-only. You can still submit a freeze request.</p>` : ''}</section>`;
  const tabs = `<div class="mg-tabs" role="tablist">${[['ov', 'Overview'], ['sub', 'Subscription & payments'], ['bk', 'Bookings']].map(([k, l]) => `<button type="button" role="tab" class="mg-tab ${tab === k ? 'on' : ''}" aria-selected="${tab === k}" data-act="mgTab" data-id="${k}">${l}</button>`).join('')}</div>`;
  const rowsOf = list => `<div class="mg-rows">${list.map(x => `<div><span class="muted">${x.d ? show(x.d) : ''}</span><span>${x.t}</span></div>`).join('') || '<div><span class="muted">No activity yet.</span></div>'}</div>`;
  const overview = `<div class="mg-box">${cell('Member ID', m.id)}${cell('Branch', esc(branchName(memBranch(m))))}${cell('Phone', esc(m.phone || '\u2014'))}${cell('Email', esc(m.email || '\u2014'))}${cell('Telegram', esc(m.telegram || '\u2014'))}${cell('ID number', esc(m.idNo || '\u2014'))}${m.dob ? cell('Date of birth', esc(show(m.dob)) + ' (' + ageOf(m.dob) + ' yrs)') : ''}${m.parentId ? cell('Policy', ageOf(m.dob) !== null && ageOf(m.dob) < 18 ? 'Junior / Minor' : 'Adult') : ''}${cell('Branch', esc(br))}${cell('Joined', m.joined ? show(m.joined) : '\u2014')}<div class="mg-c fill"></div></div>
    <h3 class="mg-h">Recent activity</h3>${rowsOf(feed.map(x => ({ d: x.d, t: esc(x.t) })))}
    <div style="margin-top:20px">${gate('member.edit', `<button type="button" class="btn small" data-act="mgFull">Open full profile</button>`)}</div>`;
  const sub = memInvoices(m, true);
  const bk = `<h3 class="mg-h" style="margin-top:0">Bookings</h3>${rowsOf(books.map(x => ({ d: x.date, t: esc(x.title) + ' \u00b7 ' + x.time + ' \u00b7 ' + esc(x.loc) + (x.cancelled ? ' \u00b7 <span class="muted">Cancelled</span>' : '') })))}`;
  return `<div class="scrim dscrim" data-act="closeDrawer"></div><aside class="drawer-right mg-drawer" role="dialog" aria-modal="true" aria-label="Manage member">
    <header class="dl-head"><div class="who">${avatar(m)}<div><h2>${esc(m.name)}</h2><p class="muted sm">${m.id} \u00b7 ${esc(e.tier)} \u00b7 ${stL}</p></div></div><button type="button" class="icon-btn" data-act="closeDrawer" aria-label="Close">${ico('x')}</button></header>
    ${over}${tabs}<div class="dl-body mg-body">${tab === 'ov' ? overview : tab === 'sub' ? sub : bk}</div></aside>`;
}
/* ---------- Settings page: Profile / Account / Notifications / Appearance ---------- */
const ST_TABS_ALL = [['profile', 'Profile', 'users'], ['account', 'Account', 'shield'], ['notifications', 'Notifications', 'bell'], ['appearance', 'Appearance', 'sliders'], ['club', 'Club settings', 'pin', 'club.manage'],['backup', 'Daily backup', 'sheet', 'club.manage']];
const stTabs = () => ST_TABS_ALL.filter(t => !t[3] || can(t[3]));
const NTYPE = { payment: ['Payments & refunds', 'Payments received, refunds and voided invoices'], promo: ['Promotions', 'Promo codes going live or ending'], checkin: ['Check-ins', 'Members tapping in at a gate'], checkout: ['Check-outs', 'Members tapping out'],
  alert: ['Alerts', 'Denied entries and suspended accounts'], freeze: ['Freeze requests', 'Requests waiting for a decision'], class: ['Class updates', 'Classes scheduled or cancelled'], user: ['Club & staff changes', 'Users, branches and rooms'] };
const nfOn = type => !(prefs.notify && prefs.notify.off && prefs.notify.off[type]);
const nfToastOn = type => !(prefs.notify && prefs.notify.toast === false) && nfOn(type);
const stRow = (title, desc, ctl) => `<div class="st-row"><div><b>${title}</b>${desc ? `<div class="muted sm">${desc}</div>` : ''}</div><div class="st-ctl">${ctl}</div></div>`;
const stSwitch = (act, id, on, label) => `<label class="sw2"><input type="checkbox" role="switch" data-act="${act}" data-id="${id}" ${on ? 'checked' : ''} aria-label="${esc(label)}"><i></i></label>`;
function stProfile() {
  const u = myUser() || {}, r = RBAC.ROLES[S.role];
  return `<h3>${esc(tr('Profile'))}</h3><p class="muted sm st-sub">How you appear to the rest of the team.</p>
    ${uploader('profPhoto', !!prefs.photos[S.role], userAvatar(S.role), 'photoDel')}
    <form class="f st-form" data-form="stProfile" autocomplete="off">
      <div class="two"><label>Full name<input type="text" value="${esc(u.name || r.user)}" disabled></label>
        <label>Role<input type="text" value="${esc(tr(r.label))}" disabled></label></div>
      <div class="two"><label>Email<input type="email" name="email" value="${esc(u.email || '')}" placeholder="name@riverside.club" maxlength="80"></label>
        <label>Phone<input type="tel" name="phone" value="${esc(u.phone || '')}" placeholder="012 345 678" maxlength="20"></label></div>
      <label>Branch<input type="text" value="${esc(homeBranch() ? branchName(homeBranch()) : 'All branches')}" disabled></label>
      <p class="err" data-err role="alert"></p>
      <div class="row-actions"><button class="btn primary" type="submit">Save profile</button></div></form>`;
}
function stAccount() {
  const u = myUser() || {}, r = RBAC.ROLES[S.role];
  return `<h3>${esc(tr('Account'))}</h3><p class="muted sm st-sub">Sign-in details and security.</p>
    <div class="st-list">${stRow('Username', 'Used to sign in', `<code>${esc(u.uid || '\u2014')}</code>`)}${stRow('Role', esc(r.blurb), `<span class="role-badge ${S.role}">${esc(tr(r.label))}</span>`)}${stRow('Status', '', badge(String(u.status || 'ACTIVE').toUpperCase() === 'ACTIVE' ? 'ACTIVE' : 'EXPIRED', String(u.status || 'ACTIVE').toLowerCase().replace(/^./, c => c.toUpperCase())))}</div>
    <h4 class="st-h4">Change password</h4>
    <form class="f st-form" data-form="stPass" autocomplete="off">
      <label>Current password<input type="password" name="cur" autocomplete="current-password"></label>
      <div class="two"><label>New password<input type="password" name="nw" autocomplete="new-password" placeholder="At least 8 characters"></label><label>Confirm new password<input type="password" name="cf" autocomplete="new-password"></label></div>
      <p class="err" data-err role="alert"></p>
      <div class="row-actions"><button class="btn primary" type="submit">Update password</button></div></form>
    <h4 class="st-h4">Session &amp; demo data</h4>
    <div class="st-list">${stRow('Sign out', 'End this session on this browser', `<button class="btn" data-act="logoutAsk">${ico('logout')}Sign out</button>`)}
      ${stRow('Live demo feed', 'Simulated card taps while you work', stSwitch('liveTog', 'live', ui.live, 'Live demo feed'))}
      ${stRow('Reset demo data', 'Return members, receipts and classes to the sample data', `<button class="btn" data-act="reset">Reset demo data</button>`)}</div>`;
}
function stNotifications() {
  const types = RBAC.ROLES[S.role].notify, master = !(prefs.notify && prefs.notify.toast === false);
  return `<h3>${esc(tr('Notifications'))}</h3><p class="muted sm st-sub">Choose which pop-up alerts you see on this browser. The bell keeps a full list for your role either way.</p>
    <div class="st-list">${stRow('Pop-up alerts', 'Show a message in the corner when something happens', stSwitch('nfTog', '*', master, 'Pop-up alerts'))}</div>
    <h4 class="st-h4">Alert types for ${esc(tr(RBAC.ROLES[S.role].label))}</h4>
    <div class="st-list ${master ? '' : 'st-off'}">${types.filter(t => NTYPE[t]).map(t => stRow(esc(NTYPE[t][0]), esc(NTYPE[t][1]), stSwitch('nfTog', t, nfOn(t), NTYPE[t][0]))).join('')}</div>`;
}
function stAppearance() {
  const th = prefs.theme, accName = prefs.accent === 'custom' ? 'Custom' : (ACCENTS[prefs.accent] || ['Default'])[0];
  const themeCard = (k, label, desc) => `<button type="button" class="opt-card th-card ${th === k ? 'on' : ''}" role="radio" aria-checked="${th === k}" data-act="stTheme" data-id="${k}">
    <span class="th-prev th-${k}" aria-hidden="true"><i class="tp-side"></i><i class="tp-bar"></i><i class="tp-card"></i><i class="tp-card b"></i></span>
    <span class="opt-t"><b>${label}</b><small>${desc}</small></span>${th === k ? `<span class="opt-tick">${ico('tick')}</span>` : ''}</button>`;
  const langCard = (k, glyph, label, desc) => `<button type="button" class="opt-card lg-card ${prefs.lang === k ? 'on' : ''}" role="radio" aria-checked="${prefs.lang === k}" data-act="setLang" data-id="${k}">
    <span class="lg-glyph" aria-hidden="true">${glyph}</span><span class="opt-t"><b>${label}</b><small>${desc}</small></span>${prefs.lang === k ? `<span class="opt-tick">${ico('tick')}</span>` : ''}</button>`;
  return `<h3>${esc(tr('Appearance'))}</h3><p class="muted sm st-sub">Make the app look the way you like. Saved in this browser.</p>
    <div class="st-block"><div class="st-bh"><b>${esc(tr('Theme'))}</b><span class="muted sm">Choose how the app looks. System follows your device.</span></div>
      <div class="opt-grid th-grid" role="radiogroup" aria-label="${esc(tr('Theme'))}">${themeCard('light', esc(tr('Light')), 'Bright and clean')}${themeCard('dark', esc(tr('Dark')), 'Easy on the eyes')}${themeCard('system', esc(tr('System')), 'Match my device')}</div></div>
    <div class="st-block"><div class="st-bh"><b>${esc(tr('Accent color'))}</b><span class="muted sm">Buttons, links and highlights. Now: <b>${esc(accName)}</b></span></div>
      <div class="swatches" role="radiogroup" aria-label="${esc(tr('Accent color'))}">${Object.entries(ACCENTS).map(([k, [l, c]]) => `<button type="button" class="swatch${k === 'default' ? ' none' : ''}" role="radio" aria-checked="${prefs.accent === k}" aria-label="${l}" title="${l}" data-act="setAccent" data-id="${k}" ${c ? `style="--sw:${c}"` : ''}></button>`).join('')}<label class="swatch custom" title="Custom" aria-checked="${prefs.accent === 'custom'}"><input type="color" data-accent-custom value="${prefs.customAccent}" aria-label="Custom accent color"></label></div>
      <div class="acc-prev" aria-label="Preview"><button type="button" class="btn primary small" tabindex="-1">Primary action</button><button type="button" class="btn small" tabindex="-1">Secondary</button><span class="badge b-ACTIVE">Active</span><a href="#" class="acc-link" tabindex="-1" onclick="return false">Link</a></div></div>
    <div class="st-block"><div class="st-bh"><b>${esc(tr('Language'))}</b><span class="muted sm">Khmer translates the interface labels. Names and notes you type stay as entered.</span></div>
      <div class="opt-grid lg-grid" role="radiogroup" aria-label="${esc(tr('Language'))}">${langCard('en', 'EN', 'English', 'Default')}${langCard('km', '\u1781\u17d2', '\u1781\u17d2\u1798\u17c2\u179a (Khmer)', 'Interface in Khmer')}</div></div>
    <div class="st-block"><div class="st-bh"><b>Layout</b></div><div class="st-list">${stRow('Compact sidebar', 'Show only icons in the sidebar to leave more room for content', stSwitch('sideTog', 'side', !!prefs.collapsed, 'Compact sidebar'))}</div></div>`;
}

const stTime = (name, v, dis) => '<input type="time" name="' + name + '" value="' + esc(v) + '" step="300" required ' + (dis ? 'disabled' : '') + '>';
function stEntitlements() {
  const ed = ui.entEdit || '', ask = ui.entAsk || '', mng = can('plan.manage');
  const rows = FAC.map(f => {
    const uses = catUses(f.k), editing = mng && ed === f.k && f.custom;
    const used = uses.length ? '<span class="cs-st blue" title="' + esc(uses.map(t => t.name).join(', ')) + '">' + uses.length + ' plan' + (uses.length === 1 ? '' : 's') + '</span>' : '<span class="muted">Not used</span>';
    const nameC = editing ? '<input form="entEditForm" name="nm" value="' + esc(f.n) + '" maxlength="24" required aria-label="Name">' : '<b>' + esc(f.n) + '</b> <span class="cs-st ' + (f.custom ? 'amber' : 'grey') + '">' + (f.custom ? 'Custom' : 'Built-in') + '</span>';
    const doorC = editing ? '<input form="entEditForm" name="door" value="' + esc(f.door) + '" maxlength="40" required aria-label="Door / zone">' : esc(f.door);
    const howC = editing ? '<input form="entEditForm" name="how" value="' + esc(f.how) + '" maxlength="80" aria-label="How it is checked">' : '<span class="muted">' + esc(f.how) + '</span>';
    let act = '';
    if (mng && editing) act = '<button class="btn small primary" type="submit" form="entEditForm">Save</button><button class="btn small" type="button" data-act="entCatCancel">Cancel</button>';
    else if (mng && f.custom) act = ia('entCatEdit', f.k, 'edit', 'Edit ' + f.n) + (uses.length ? ia('entCatDel', f.k, 'trash', 'Used by ' + uses.length + ' plan' + (uses.length === 1 ? '' : 's') + ' \u2014 set it to Not included there first', 'dng', 'disabled') : ask === 'del' + f.k ? ia('entCatDel', f.k, 'tick', 'Confirm delete', 'ok ask') : ia('entCatDel', f.k, 'trash', 'Delete ' + f.n, 'dng'));
    else if (!f.custom) act = '<span class="muted sm">Locked</span>';
    return '<tr><td>' + nameC + '</td><td>' + doorC + '</td><td>' + howC + '</td><td>' + used + '</td><td class="right"><span class="row-actions" style="justify-content:flex-end">' + act + '</span></td></tr>';
  }).join('');
  return '<h3>Entitlements</h3><p class="muted sm st-sub">The catalog of things a plan can include. Create an entitlement once here, then pick it in any plan \u2014 no retyping, no duplicates.</p>'
    + (mng ? '<form class="f st-form" data-form="stEntAdd" autocomplete="off"><div class="two"><label>Name *<input type="text" name="nm" maxlength="24" placeholder="e.g. Yoga Studio"></label><label>Door / zone<input type="text" name="door" maxlength="40" placeholder="Same as the name"></label></div><label>How it\u2019s checked<input type="text" name="how" maxlength="80" placeholder="e.g. Studio door QR scan"></label><p class="err" data-err role="alert"></p><div class="row-actions"><button class="btn primary" type="submit">' + ico('plus') + 'Add to catalog</button></div></form>' : '')
    + (ed ? '<form id="entEditForm" data-form="stEntEdit" data-id="' + esc(ed) + '"><p class="err" data-err role="alert"></p></form>' : '')
    + '<div class="st-list bk-tbl ent-cat"><table><thead><tr><th>Entitlement</th><th>Door / zone</th><th>How it\u2019s checked</th><th>Used by</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>' + rows + '</tbody></table></div>'
    + '<p class="muted sm">Built-in entitlements are locked. Custom ones can be renamed (plans, members\u2019 add-ons and past visits follow the new name) and deleted once no plan uses them.</p>';
}
function stBackup() {
  const b = S.backup, last = b.history[0], now = new Date(), due = !bkTodayAuto() && hhmm(now) < b.time ? 'today at ' + b.time : 'tomorrow at ' + b.time;
  const cf = (a, id) => ui.bkAsk === a + id, btn = (a, id, icon, label, cls) => { const ask = cf(a, id); return ia(a, id, ask ? 'tick' : icon, ask ? 'Confirm ' + label.toLowerCase() : label, ask ? 'ok ask' : cls); };
  const rows = b.history.map(h => '<tr><td><b>' + h.id + '</b><div class="muted sm">' + show(h.date) + ' ' + showT(h.at) + '</div></td><td><span class="cs-st ' + (h.kind === 'auto' ? 'blue' : 'grey') + '">' + (h.kind === 'auto' ? 'Daily' : 'Manual') + '</span></td><td>' + h.members + ' members \u00b7 ' + h.receipts + ' receipts<div class="muted sm">' + bkKb(h.size) + ' \u00b7 ' + esc(h.by) + '</div></td><td class="right"><span class="row-actions" style="justify-content:flex-end">' + ia('bkDl', h.id, 'download', 'Download backup') + btn('bkRestore', h.id, 'swap', 'Restore this backup', '') + btn('bkDel', h.id, 'trash', 'Delete backup', 'dng') + '</span></td></tr>').join('') || '<tr><td colspan="4" class="empty">No backups yet. Press \u201cBack up now\u201d.</td></tr>';
  return '<h3>Daily backup</h3><p class="muted sm st-sub">A full snapshot of members, receipts, classes, plans and settings, kept in this browser. Download a copy to store it elsewhere.</p>'
    + '<div class="bk-stat"><div><small>Last backup</small><b>' + (last ? show(last.date) + ' ' + showT(last.at) : 'Never') + '</b></div><div><small>Next daily backup</small><b>' + (b.enabled ? due : 'Off') + '</b></div><div><small>Stored</small><b>' + b.history.length + ' / ' + b.keep + '</b></div></div>'
    + '<form class="f st-form" data-form="stBackup" autocomplete="off"><div class="st-list">' + stRow('Daily backup', 'Create a backup automatically once a day', '<label class="sw2"><input type="checkbox" role="switch" name="enabled" ' + (b.enabled ? 'checked' : '') + ' aria-label="Daily backup"><i></i></label>')
    + stRow('Backup time', 'Runs the first time the app is open after this time', '<input type="time" name="time" value="' + esc(b.time) + '" required>')
    + stRow('Keep backups', 'Older backups are removed automatically', '<select name="keep">' + [3, 7, 14, 30].map(n => '<option value="' + n + '" ' + (+b.keep === n ? 'selected' : '') + '>' + n + ' days</option>').join('') + '</select>') + '</div>'
    + '<p class="err" data-err role="alert"></p><div class="row-actions"><button class="btn primary" type="submit">Save backup settings</button><button class="btn" type="button" data-act="bkNow">' + ico('sheet') + 'Back up now</button></div></form>'
    + '<h4 class="st-h4">Backups</h4><div class="st-list bk-tbl"><table><thead><tr><th>Backup</th><th>Type</th><th>Contents</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>' + rows + '</tbody></table></div>';
}
function pSettings() {
  const tabs = stTabs(), tab = tabs.some(t => t[0] === ui.stab) ? ui.stab : 'profile';
  const body = { profile: stProfile, account: stAccount, notifications: stNotifications, appearance: stAppearance, club: stClubSettings, entitlements: stEntitlements,backup: stBackup }[tab]();
  return `<div class="page-head"><div><h2>${esc(tr('Settings'))}</h2><p class="muted">Manage your profile, account, notifications and appearance${can('club.manage') ? ', plus club settings and daily backups' : ''}.</p></div>
    <div class="row-actions"><button class="btn" data-act="settingsBack">${ico('arrowl')}Back</button></div></div>
  <div class="st-wrap"><nav class="st-nav" role="tablist" aria-label="Settings sections">${tabs.map(([k, l, ic]) => `<button type="button" role="tab" class="${tab === k ? 'on' : ''}" aria-selected="${tab === k}" data-act="stab" data-id="${k}">${ico(ic)}<span>${esc(tr(l))}</span></button>`).join('')}</nav>
    <section class="card pad st-pane" role="tabpanel">${body}</section></div>`;
}
/* ---------- sign-in: demo-only client-side check. Real authentication must be done on the backend. ---------- */
const sha256 = (() => {
  const K = [], H0 = []; let n = 2, c = 0; const isP = x => { for (let i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; };
  while (c < 64) { if (isP(n)) { if (c < 8) H0[c] = (Math.pow(n, .5) % 1) * 4294967296 | 0; K[c] = (Math.cbrt(n) % 1) * 4294967296 | 0; c++; } n++; }
  const rr = (v, s) => (v >>> s) | (v << (32 - s));
  return str => {
    const b = new TextEncoder().encode(str), len = b.length, nb = ((len + 8) >> 6) + 1, w = new Int32Array(nb * 16), x = new Int32Array(64), h = H0.slice();
    for (let i = 0; i < len; i++) w[i >> 2] |= b[i] << (24 - (i % 4) * 8);
    w[len >> 2] |= 0x80 << (24 - (len % 4) * 8); w[nb * 16 - 1] = len * 8;
    for (let o = 0; o < w.length; o += 16) {
      for (let t = 0; t < 16; t++) x[t] = w[o + t];
      for (let t = 16; t < 64; t++) { const s0 = rr(x[t - 15], 7) ^ rr(x[t - 15], 18) ^ (x[t - 15] >>> 3), s1 = rr(x[t - 2], 17) ^ rr(x[t - 2], 19) ^ (x[t - 2] >>> 10); x[t] = (x[t - 16] + s0 + x[t - 7] + s1) | 0; }
      let [a, b2, c2, d, e, f, g, hh] = h;
      for (let t = 0; t < 64; t++) { const S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25), ch = (e & f) ^ (~e & g), t1 = (hh + S1 + ch + K[t] + x[t]) | 0, S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22), mj = (a & b2) ^ (a & c2) ^ (b2 & c2), t2 = (S0 + mj) | 0; hh = g; g = f; f = e; e = (d + t1) | 0; d = c2; c2 = b2; b2 = a; a = (t1 + t2) | 0; }
      [a, b2, c2, d, e, f, g, hh].forEach((v, i) => { h[i] = (h[i] + v) | 0; });
    }
    return h.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  };
})();
const DEMO_PW = 'Riverside@123';
const pwOk = (u, pw) => u.pwHash ? u.pwHash === sha256((u.salt || '') + ':' + pw) : pw === DEMO_PW;
const setPw = (u, pw) => { u.salt = Math.random().toString(36).slice(2, 10); u.pwHash = sha256(u.salt + ':' + pw); };
const QUICK_LOGIN = [['admin', 1], ['desk', 2], ['coach', 2]];
const quickUsers = () => QUICK_LOGIN.flatMap(([r, n]) => S.users.filter(u => u.role === r && u.status === 'ACTIVE').slice(0, n));
function signInAs(u) {
  S.me = u.id; S.role = u.role; RBAC.ROLES[u.role].user = u.name; S.viewBranch = ''; ui.brOpen = false; ui.ai = null;
  ui.signedOut = false; ui.settingsPage = false; ui.ob = freshOb(); ui.done = null; ui.drawer = null; ui.modal = null; ui.profile = null; ui.msel = {}; ui.profileOpen = ui.notifOpen = false; ui.sub = null;
  if (!RBAC.tabAllowed(u.role, ui.tab)) ui.tab = RBAC.firstTab(u.role);
  save(); render(); window.scrollTo(0, 0); toast('Signed in as ' + u.name + ' (' + RBAC.ROLES[u.role].label + ').', 'info');
}
function loginHtml() {
  const ru = prefs.rememberUser || '', q = quickUsers(), cn = (S.club && S.club.name) || 'Riverside Sports Club', tag = (S.club && S.club.tagline) || 'Gym \u00b7 Pool \u00b7 Tennis';
  return `<div class="auth auth-split">
    <main class="lg-side"><div class="login-wrap">
      <form class="login" data-form="login" autocomplete="on" novalidate>
        <div class="login-brand"><div class="logo" aria-hidden="true">${esc(cn[0])}</div><div><b>${esc(cn)}</b><span class="muted sm">Membership management</span></div></div>
        <h2>Welcome back</h2><p class="muted sm lg-sub">Sign in with your username and password.</p>
        <label class="lg-f"><span>Username</span><input type="text" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(ru)}" placeholder="e.g. bunna.seng"></label>
        <label class="lg-f"><span>Password</span><span class="pw"><input type="password" name="password" autocomplete="current-password" placeholder="Enter your password"><button type="button" class="pw-btn" data-act="pwToggle" aria-label="Show or hide password">${ico('key')}</button></span></label>
        <label class="lg-rem"><input type="checkbox" name="remember" ${ru ? 'checked' : ''}><span>Remember me</span></label>
        <p class="err" data-err role="alert"></p>
        <button class="btn primary lg-go" type="submit">${ico('login')}Sign in</button>
      </form>
      <section class="ql" aria-label="Quick login"><div class="ql-h"><span class="ql-line"></span><b>Quick login</b><span class="ql-line"></span></div>
        <div class="ql-list">${q.map(u => `<button type="button" class="ql-item" data-act="qlogin" data-id="${u.id}"><span class="av">${esc(initials(u.name))}</span><span class="ql-t"><b>${esc(u.name)}</b><span class="muted sm">${esc(u.branch ? branchName(u.branch) : 'All branches')}</span></span><span class="role-badge ${u.role}">${esc(tr(RBAC.ROLES[u.role].label))}</span></button>`).join('') || '<p class="muted sm">No active accounts.</p>'}</div>
        <p class="muted sm ql-note">Demo accounts \u00b7 password <code>${DEMO_PW}</code></p></section>
    </div></main></div>`;
}
function renderAuth() {
  const root = $('#authRoot'), app = $('.app'), was = !!root.querySelector('.login');
  app.hidden = ui.signedOut; root.innerHTML = ui.signedOut ? loginHtml() : '';
  if (ui.signedOut && !was) { const f = root.querySelector(prefs.rememberUser ? 'input[name=password]' : 'input[name=username]'); if (f) f.focus(); }
}
function mReceipt(id) {
  const r = S.receipts.find(x => x.id === id); if (!r) return '';
  const m = member(r.memberId), no = invNo(r);
  return `<div class="scrim" data-act="close"></div><div class="modal inv-dlg" role="dialog" aria-modal="true" aria-label="Invoice ${no}">
    <div class="inv-dh"><span class="ad-ic info">${ico('receipt')}</span><div class="inv-dt"><h2>Invoice ${no}</h2><p>${esc(m ? m.name : r.memberId)} \u00b7 ${show(r.date)}</p></div><button class="icon-btn" data-act="close" aria-label="Close">${ico('x')}</button></div>
    <div class="inv-db">${invoiceHtml(r)}</div>
    <div class="ad-foot"><button type="button" class="btn" data-act="close">Close</button><button type="button" class="btn primary" data-act="printInv">${ico('receipt')}Print invoice</button></div></div>`;
}
/* ---------- quick booking: find member -> tap a session ---------- */
const qbMatch = m => { const q = ((ui.qb && ui.qb.q) || '').trim().toLowerCase(); return status(m) === 'ACTIVE' && (!q || [m.name, m.id, m.phone, m.card].join(' ').toLowerCase().includes(q)); };
const qbReason = (s, m) => s.booked.includes(m.id) ? 'Booked' : s.booked.length >= s.cap ? 'Full' : (s.type !== 'Court' && !planBooks(tier(main(m).tier))) ? 'Plan can\u2019t book classes' : (s.plans && s.plans.length && !s.plans.includes(main(m).tier)) ? 'Plan not eligible' : (s.type === 'Court' && !hasAccess(m, 'Tennis Courts')) ? 'No court access' : '';
function qbMembers() {
  const list = MEMS().filter(qbMatch).sort((a, b) => a.name.localeCompare(b.name)).slice(0, 6);
  return list.map(m => `<button type="button" class="cbx-opt" data-act="qbPick" data-id="${m.id}">${avatar(m)}<span class="cbx-t"><b>${esc(m.name)}</b><span class="muted sm">${m.id} \u00b7 ${esc(main(m).tier)} \u00b7 ${esc(m.phone || '\u2014')}</span></span>${badge(status(m))}</button>`).join('') || '<div class="cbx-empty">No active member matches.</div>';
}
function qbSessions(m) {
  const q = ui.qb || {}, end = addDays(TODAY, 14), sq = (q.sq || '').trim().toLowerCase();
  const list = classScope().filter(x => x.date <= end && sStatus(x)[0] === 'SCHEDULED' && (!q.type || x.type === q.type) && (!q.avail || !qbReason(x, m)) && (!sq || [x.title, x.coach, x.loc].join(' ').toLowerCase().includes(sq))).sort((p, r) => (p.date + p.time).localeCompare(r.date + r.time)).slice(0, 40);
  if (!list.length) return `<div class="qb-empty">${ico('cal')}<b>No sessions found</b><span>Try another filter or clear the search.</span></div>`;
  let day = '';
  return list.map(x => { const r = qbReason(x, m), left = x.cap - x.booked.length, pct = Math.min(100, Math.round(x.booked.length / x.cap * 100)), head = x.date !== day ? (day = x.date, `<div class="qb-day">${x.date === TODAY ? 'Today' : x.date === addDays(TODAY, 1) ? 'Tomorrow' : dayName(x.date)} <span>${show(x.date)}</span></div>`) : '';
    const act = r === 'Booked' ? `<span class="qb-done">${ico('tick')}Booked</span>` : r ? `<span class="qb-no">${r}</span>` : `<button type="button" class="btn small primary" data-act="qbBook" data-id="${x.id}">Book</button>`;
    return head + `<div class="qb-row${r ? ' off' : ''}${r === 'Booked' ? ' got' : ''}"><div class="qb-time"><b>${x.time}</b><span>${sEnd(x)}</span></div><div class="qb-t"><span class="qb-ti"><b>${esc(x.title)}</b>${x.type === 'Court' ? '<span class="chip">Court</span>' : ''}</span><span class="muted sm">${esc(x.loc)} \u00b7 ${esc(x.coach)}</span><span class="qb-cap"><span class="qb-bar ${pct >= 100 ? 'full' : left <= 2 ? 'low' : ''}"><i style="width:${pct}%"></i></span><span class="qb-sp">${left > 0 ? left + (left === 1 ? ' spot' : ' spots') + ' left' : 'Full'}</span></span></div><div class="qb-act">${act}</div></div>`; }).join('');
}
/* shown over quick booking after "Book"; Cancel, the backdrop and Escape all return to the session list */
function mQuickConfirm(x, m) {
  return alertDlg({ tone: 'info', icon: 'cal', title: 'Confirm booking?', text: 'The member takes one spot in this session.',
    target: adWho(avatar(m), m.name, m.id + ' \u00b7 ' + esc(main(m).tier) + ' plan') + adWho(`<span class="av">${ico('cal')}</span>`, x.title, show(x.date) + ' \u00b7 ' + x.time + '\u2013' + sEnd(x) + ' \u00b7 ' + esc(x.loc) + ' \u00b7 ' + esc(x.coach)),
    act: 'qbConfirm', id: x.id, confirm: `${ico('tick')}Confirm booking` })
    .replace(/data-act="close"/g, 'data-act="qbBack"').replace('class="btn danger" data-act="qbConfirm"', 'class="btn primary" data-act="qbConfirm"');
}
function mQuick() {
  const q = ui.qb || (ui.qb = { q: '', mid: '' }), m = q.mid ? member(q.mid) : null;
  if (m && q.ask && session(q.ask)) return mQuickConfirm(session(q.ask), m);
  const steps = `<div class="qb-steps"><span class="${m ? 'done' : 'on'}"><b>${m ? ico('tick') : 1}</b>Member</span><i></i><span class="${m ? 'on' : ''}"><b>2</b>Session</span></div>`;
  const chip = (v, l) => `<button type="button" class="${(q.type || '') === v ? 'on' : ''}" aria-pressed="${(q.type || '') === v}" data-act="qbType" data-id="${v}">${l}</button>`;
  const body = m
    ? `<div class="qb-who">${avatar(m)}<div><b>${esc(m.name)}</b><div class="muted sm">${m.id} \u00b7 ${esc(main(m).tier)} plan</div></div>${badge(status(m))}<button type="button" class="btn small" data-act="qbChange">Change</button></div>
      <div class="qb-filters"><div class="cs-seg" role="group" aria-label="Type">${chip('', 'All')}${chip('Class', 'Classes')}${chip('Court', 'Courts')}</div><div class="cbx-search qb-search qb-ss">${ico('search')}<input type="text" id="qbs" value="${esc(q.sq || '')}" placeholder="Search class, coach, room" autocomplete="off"></div><label class="qb-av"><input type="checkbox" id="qbAvail" ${q.avail ? 'checked' : ''}>Available only</label></div>
      <div class="qb-list" id="qbSess">${qbSessions(m)}</div>`
    : `<div class="cbx-search qb-search">${ico('search')}<input type="text" id="qbq" value="${esc(q.q || '')}" placeholder="Search member by name, ID, phone or card\u2026" autocomplete="off"></div><div class="qb-members" id="qbList">${qbMembers()}</div>`;
  const foot = `<div class="qb-foot"><span class="muted sm">${q.count ? `<b>${q.count}</b> booking${q.count > 1 ? 's' : ''} made` : 'You will be asked to confirm each booking.'}</span><button type="button" class="btn ${q.count ? 'primary' : ''}" data-act="close">${q.count ? 'Done' : 'Close'}</button></div>`;
  return shell('Quick booking', m ? 'Pick a session and tap Book.' : 'Find the member you want to book (active members only).', `<div class="qb">${steps}${body}${foot}</div>`);
}
/* booking modal: pick one or more active members; plan / court rules are checked per member */
const bkWhy = (s, m) => (s.type !== 'Court' && !planBooks(tier(main(m).tier))) ? `${main(m).tier} plan doesn\u2019t include class booking` : (s.plans && s.plans.length && !s.plans.includes(main(m).tier)) ? `${main(m).tier} plan not eligible`
  : (s.type === 'Court' && !hasAccess(m, 'Tennis Courts')) ? 'No court access' : '';
const bkLeft = s => Math.max(0, s.cap - s.booked.length);
function bkRows(s) {
  const q = (ui.bkQ || '').trim().toLowerCase(), sel = ui.bkSel || [], left = bkLeft(s);
  const list = MEMS().filter(x => status(x) === 'ACTIVE' && !s.booked.includes(x.id) && (!q || (x.name + ' ' + x.id + ' ' + (x.phone || '')).toLowerCase().includes(q)));
  if (!list.length) return `<div class="qb-empty">${ico('users')}<b>No member found</b><span>Try another search. Only active members who are not booked yet are listed.</span></div>`;
  return list.map(m => { const on = sel.includes(m.id), why = bkWhy(s, m), blocked = !on && (why || sel.length >= left), note = why || (blocked ? 'No spots left' : main(m).tier + ' \u00b7 ' + m.id);
    return `<button type="button" class="qb-row sb-row${on ? ' sel' : ''}${blocked ? ' off' : ''}" data-act="bkPick" data-id="${esc(m.id)}" ${blocked ? 'disabled' : ''} role="checkbox" aria-checked="${on}">${avatar(m)}<span class="qb-t"><b>${esc(m.name)}</b><span class="sm ${why ? 'sb-busy' : 'muted'}">${esc(note)}</span></span><span class="sb-radio sb-check" aria-hidden="true">${on ? ico('tick') : ''}</span></button>`; }).join('');
}
function bkFoot(s) {
  const n = (ui.bkSel || []).length, left = bkLeft(s);
  return `<span class="muted sm">${n ? `<b>${n}</b> selected \u00b7 ` : ''}${left} spot${left === 1 ? '' : 's'} left</span><span class="row-actions"><button class="btn" type="button" data-act="close">Cancel</button><button class="btn primary" type="submit" ${n ? '' : 'disabled'}>${n > 1 ? `Book ${n} members` : 'Confirm booking'}</button></span>`;
}
function mBook(sid) {
  const s = session(sid);
  const body = `<form class="qb bk" data-form="book" data-id="${sid}">
    <div class="qb-who sb-sum"><span class="sb-ic">${ico('cal')}</span><div><b>${esc(s.title)}</b><div class="muted sm">${show(s.date)} \u00b7 ${s.time}\u2013${sEnd(s)} \u00b7 ${esc(s.loc)}</div></div><div class="sb-cur"><span class="muted sm">Booked</span><b>${s.booked.length} / ${s.cap}</b></div></div>
    <div class="bk-find"><div class="cbx-search qb-search qb-ss">${ico('search')}<input type="text" id="bkq" value="${esc(ui.bkQ || '')}" placeholder="Search member by name, ID or phone" autocomplete="off"></div></div>
    <div class="qb-list bk-list" id="bkList" role="group" aria-label="Members">${bkRows(s)}</div>
    <p class="err" data-err></p>
    <div class="qb-foot" id="bkFoot">${bkFoot(s)}</div></form>`;
  return shell(`Book: ${s.title}`, 'Select one or more active members to book into this session.', body);
}
function mRoster(sid) {
  const s = session(sid), n = s.booked.length, a = Object.values(s.att);
  return shell(s.title, `${show(s.date)} · ${s.time} · ${esc(s.loc)} · Coach ${esc(s.coach)}`, `
    <div style="display:flex;justify-content:space-between" class="sm"><b>${n} / ${s.cap} booked</b>${n >= s.cap ? badge('FULL') : `<span class="muted">${s.cap - n} spots left</span>`}</div>
    <div class="bar ${n >= s.cap ? 'full' : ''}" style="margin:6px 0 10px"><i style="width:${Math.min(100, n / s.cap * 100)}%"></i></div>
    <div class="row-actions sm">${badge('PRESENT', 'PRESENT ' + a.filter(x => x === 'present').length)}${badge('NOSHOW', 'NO-SHOW ' + a.filter(x => x === 'noshow').length)}</div>
    <div class="list" style="margin-top:6px">${s.booked.map(mid => { const m = member(mid), at = s.att[mid];
      return `<div><span class="who">${avatar(m)}<span><b>${esc(m.name)}</b><br><span class="muted sm">${esc(main(m).tier)} ${m.inside ? '· ' + 'INSIDE' : ''}</span></span></span><span class="row-actions">${at ? badge(at === 'present' ? 'PRESENT' : 'NOSHOW', at === 'present' ? 'PRESENT' : 'NO-SHOW') : ''}
      ${gate('attendance.mark', `<button class="btn small" data-act="attend" data-id="${s.id}|${mid}|present">Present</button>`)}${gate('attendance.mark', `<button class="btn small danger" data-act="attend" data-id="${s.id}|${mid}|noshow">No-show</button>`)}
      ${can('booking.create') ? `<button class="icon-btn" data-act="unbook" data-id="${s.id}|${mid}" aria-label="Remove booking for ${esc(m.name)}">${ico('trash')}</button>` : ''}</span></div>`; }).join('') || '<div class="muted">Nobody booked yet.</div>'}</div>`);
}
const entRow = (t, f, rm) => { const e = entOf(t, f.k), lm = e.mode === 'limited'; return `<div class="ent-row v2${lm ? ' lm' : ''}${e.mode === 'none' ? ' no' : ''}${e.note ? ' hn' : ''}" data-fac="${f.k}"><b>${esc(f.label)}</b>${rm ? `<button type="button" class="icon-btn sm ent-del" data-act="entRowDel" data-id="${f.k}" title="Remove ${esc(f.n)} from this plan" aria-label="Remove ${esc(f.n)} from this plan">${ico('x')}</button>` : f.custom ? `<button type="button" class="icon-btn sm ent-del" data-act="entDel" data-id="${f.k}" title="Remove ${esc(f.n)}" aria-label="Remove ${esc(f.n)}">${ico('trash')}</button>` : ''}<select name="mode_${f.k}" aria-label="${esc(f.n)} access" class="ent-mode">${opts([['none', 'Not included'], ['unlimited', 'Unlimited'], ['limited', 'Limited']].concat(['none', 'unlimited', 'limited'].includes(e.mode) ? [] : MODES.filter(m => m[0] === e.mode)), e.mode)}</select><button type="button" class="ent-lbl" data-act="entLbl">+ Add label</button><input type="number" name="lim_${f.k}" min="1" step="1" value="${e.limit || ''}" placeholder="Limit" ${lm ? '' : 'disabled'} aria-label="${esc(f.n)} limit"><select name="per_${f.k}" ${lm ? '' : 'disabled'} aria-label="${esc(f.n)} period"><option value="day" ${e.per === 'day' ? 'selected' : ''}>per day</option><option value="week" ${e.per === 'week' ? 'selected' : ''}>per week</option><option value="month" ${!['day', 'week', 'term'].includes(e.per) ? 'selected' : ''}>per month</option><option value="term" ${e.per === 'term' ? 'selected' : ''}>per term</option></select><input type="text" name="note_${f.k}" value="${esc(e.note)}" placeholder="Label (optional), e.g. Quota" maxlength="40" aria-label="${esc(f.n)} label" class="ent-note"></div>`; };
function dPlan(name) {
  const t = name ? tier(name) : { name: '', monthly: 40, yearly: 400, freezeMax: 14, maxDeps: 0, courts: false, perks: [], ent: Object.fromEntries(FAC.map(f => [f.k, { mode: 'none' }])) }, isNew = !name, title = isNew ? 'New plan' : 'Edit ' + t.name;
  if (isNew) return dPlanAdd(t);
  return `<div class="scrim dscrim" data-act="closeDrawer"></div><aside class="drawer-right cs-drawer" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <header class="dl-head"><div class="dl-ti"><span class="dl-ic">${ico('card')}</span><div><h2>${esc(title)}</h2><p class="muted sm">Update pricing, limits and access.</p></div></div><button class="icon-btn" data-act="closeDrawer" aria-label="Close">${ico('x')}</button></header>
    <form class="dl-form" data-form="plan" data-id="${esc(name || '')}" data-cyc="${esc(t.billingCycle || 'BOTH')}" autocomplete="off"><div class="dl-body cs-db">
      <div class="cs-sec">Plan details</div>
      <div><label class="cs-f"><span>Plan name *</span><input type="text" name="nm" value="${esc(t.name)}" maxlength="24" autocomplete="off" readonly></label></div>
      <label class="cs-f"><span>Description</span><textarea name="description" rows="3" maxlength="240" placeholder="Short summary shown to staff, e.g. Best for students aged 16\u201325" autocomplete="off">${esc(t.description || '')}</textarea></label>
      <div class="muted cs-s">The plan name can\u2019t be changed after it is created.</div>
      <label class="cs-f"><span>Available at</span><select name="branch" data-noico>${branchOpts(t.branch || '', 'All branches')}</select></label>
      <div class="cs-swr"><div><b>Active</b><div class="muted cs-s">Inactive plans are hidden from checkout, renewals and new classes. Current members keep their plan.</div></div><label class="sw2"><input type="checkbox" name="active" role="switch" data-act="plActive" ${planOn(t) ? 'checked' : ''} aria-label="Active"><i></i><span id="plActLbl" class="sw-t">${planOn(t) ? 'Active' : 'Inactive'}</span></label></div>
      <div class="cs-sec">Pricing</div>
      <div class="cs-g2"><label class="cs-f"><span>Monthly ($) *</span><input type="number" name="monthly" min="1" step="0.01" value="${t.monthly}" autocomplete="off" ${planCycles(t).includes('Monthly') ? '' : 'disabled'}></label><label class="cs-f"><span>Yearly ($) *</span><input type="number" name="yearly" min="1" step="0.01" value="${t.yearly}" autocomplete="off" ${planCycles(t).includes('Yearly') ? '' : 'disabled'}></label></div>
      <div class="cs-g2"><label class="cs-f"><span>Joining fee ($)</span><input type="number" name="joiningFee" min="0" step="0.01" value="${joinFee(t)}" autocomplete="off"></label><label class="cs-f"><span>Duration (days)</span><input type="number" name="durationDays" min="1" step="1" value="${t.durationDays || 30}" autocomplete="off"></label></div>
      <div class="muted cs-s">Yearly can\u2019t exceed 12\u00d7 monthly. The price for a cycle you don\u2019t sell is greyed out. The joining fee is charged once, to new members. A yearly payment always covers 365 days.</div>
      <div class="cs-sec">Family &amp; freeze</div>
      <div class="cs-swr"><div><b>Class booking</b><div class="muted cs-s">Members on this plan can book classes. Turn off for plans that don\u2019t include classes.</div></div><label class="sw2"><input type="checkbox" name="classBooking" role="switch" ${planBooks(t) ? 'checked' : ''} aria-label="Class booking"><i></i></label></div>
      <div class="cs-swr"><div><b>Family plan</b><div class="muted cs-s">The main member can add family members who share this plan.</div></div><label class="sw2"><input type="checkbox" name="isFamily" role="switch" ${isFamilyPlan(t) ? 'checked' : ''} aria-label="Family plan"><i></i></label></div>
      <div class="cs-g2"><label class="cs-f"><span>Max family seats</span><input type="number" name="maxDeps" min="1" step="1" value="${t.maxDeps || ''}" placeholder="e.g. 3" ${isFamilyPlan(t) ? '' : 'disabled'} autocomplete="off"></label><label class="cs-f"><span>Max freeze (days)</span><input type="number" name="freezeMax" min="1" value="${t.freezeMax}" autocomplete="off"></label></div>
      <div class="cs-sec">Access entitlements</div><div class="br-rooms" id="entRows">${FAC.filter(f => entPre(t, f.k)).map(f => entNewRow(entPre(t, f.k), f.k)).join('')}</div><button type="button" class="btn small br-add" data-act="entRowAdd">${ico('plus')}Add entitlement</button>
      <div class="muted cs-s">Checked at the card gate. A limit counts visits per day, per week, per month, or over the whole membership term, and starts again at the end of each period.</div>
    </div>
    <footer class="dl-foot cs-df"><span class="cs-err" data-err></span><span class="row-actions"><button class="btn" type="button" data-act="closeDrawer">Cancel</button>${gate('plan.manage', `<button class="btn primary" type="submit">Save plan</button>`)}</span></footer></form></aside>`;
}
/* New plan: right drawer, same size and layout as Add new branch. */
/* live "what members pay" line for the plan form */
function plSumRefresh(fm) { const el = fm.querySelector('[data-plsum]'); if (!el) return; const g = n => fm.elements[n] ? +fm.elements[n].value : 0, c = fm.elements.billingCycle ? fm.elements.billingCycle.value : (fm.dataset.cyc || 'BOTH'); el.innerHTML = plSumText(c, g('monthly'), g('yearly'), g('joiningFee'), g('durationDays')); }
function plSumText(cyc, mo, yr, jf, dd) {
  const parts = [];
  if (cyc !== 'YEARLY' && mo > 0) parts.push('<b>' + money(mo) + '</b> / month');
  if (cyc !== 'MONTHLY' && yr > 0) parts.push('<b>' + money(yr) + '</b> / year');
  let h = parts.length ? 'Members pay ' + parts.join(' or ') + '.' : 'Enter a price to see what members pay.';
  if (cyc === 'BOTH' && mo > 0 && yr > 0) { const sv = mo * 12 - yr; h += sv > 0 ? ' <span class="ok">Yearly saves ' + money(sv) + ' (' + Math.round(sv / (mo * 12) * 100) + '%).</span>' : sv < 0 ? ' <span class="bad">Yearly costs more than 12 months.</span>' : ''; }
  if (cyc === 'YEARLY' && yr > 0) h += ' That is ' + money(yr / 12) + ' / month.';
  if (jf > 0) h += ' Joining fee ' + money(jf) + ', charged once.';
  if (dd > 0 && cyc !== 'YEARLY') h += ' A monthly payment covers ' + dd + ' days.';
  return h;
}
function dPlanAdd(t) {
  const name = '', isNew = true, title = 'New plan';
  return `<div class="scrim dscrim" data-act="closeDrawer"></div><aside class="drawer-right cs-drawer" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <header class="dl-head"><div class="dl-ti"><span class="dl-ic">${ico('card')}</span><div><h2>${esc(title)}</h2><p class="muted sm">${isNew ? 'Add a plan for checkout and promos.' : 'Update pricing, limits and access.'}</p></div></div><button class="icon-btn" data-act="closeDrawer" aria-label="Close">${ico('x')}</button></header>
    <form class="dl-form" data-form="plan" data-id="${esc(name || '')}" autocomplete="off"><div class="dl-body cs-db">
      <div class="cs-sec">Plan details</div>
      <div><label class="cs-f"><span>Plan name *</span><input type="text" name="nm" value="${esc(t.name)}" maxlength="24" placeholder="e.g. Student, Corporate" autocomplete="off" ${isNew ? '' : 'readonly'}></label></div>
      <label class="cs-f"><span>Description</span><textarea name="description" rows="3" maxlength="240" placeholder="Short summary shown to staff, e.g. Best for students aged 16\u201325" autocomplete="off">${esc(t.description || '')}</textarea></label>
      ${isNew ? '' : '<div class="muted cs-s">The plan name can\u2019t be changed after it is created.</div>'}
      <div class="cs-sec">Pricing</div>
      <div class="cs-g2"><label class="cs-f"><span>Monthly ($) *</span><input type="number" name="monthly" min="1" step="0.01" value="${t.monthly}" autocomplete="off" ${planCycles(t).includes('Monthly') ? '' : 'disabled'}></label><label class="cs-f"><span>Yearly ($) *</span><input type="number" name="yearly" min="1" step="0.01" value="${t.yearly}" autocomplete="off" ${planCycles(t).includes('Yearly') ? '' : 'disabled'}></label></div>
      <div class="cs-g2"><label class="cs-f"><span>Joining fee ($)</span><input type="number" name="joiningFee" min="0" step="0.01" value="${joinFee(t)}" autocomplete="off"></label><label class="cs-f"><span>Duration (days)</span><input type="number" name="durationDays" min="1" step="1" value="${t.durationDays || 30}" autocomplete="off"></label></div>
      <div class="muted cs-s">Yearly can\u2019t exceed 12\u00d7 monthly. The price for a cycle you don\u2019t sell is greyed out. The joining fee is charged once, to new members. A yearly payment always covers 365 days.</div>
      <div class="cs-sec">Family &amp; freeze</div>
      <div class="cs-swr"><div><b>Class booking</b><div class="muted cs-s">Members on this plan can book classes. Turn off for plans that don\u2019t include classes.</div></div><label class="sw2"><input type="checkbox" name="classBooking" role="switch" ${planBooks(t) ? 'checked' : ''} aria-label="Class booking"><i></i></label></div>
      <div class="cs-swr"><div><b>Family plan</b><div class="muted cs-s">The main member can add family members who share this plan.</div></div><label class="sw2"><input type="checkbox" name="isFamily" role="switch" ${isFamilyPlan(t) ? 'checked' : ''} aria-label="Family plan"><i></i></label></div>
      <div class="cs-g2"><label class="cs-f"><span>Max family seats</span><input type="number" name="maxDeps" min="1" step="1" value="${t.maxDeps || ''}" placeholder="e.g. 3" ${isFamilyPlan(t) ? '' : 'disabled'} autocomplete="off"></label><label class="cs-f"><span>Max freeze (days)</span><input type="number" name="freezeMax" min="1" value="${t.freezeMax}" autocomplete="off"></label></div>
      <div class="cs-sec">Access entitlements (optional)</div><div class="br-rooms" id="entRows"></div><button type="button" class="btn small br-add" data-act="entRowAdd">${ico('plus')}Add entitlement</button>
      <div class="muted cs-s">Checked at the card gate. A limit counts visits per day, per week, per month, or over the whole membership term, and starts again at the end of each period.</div>
    </div>
    <footer class="dl-foot cs-df"><span class="cs-err" data-err></span><span class="row-actions"><button class="btn" type="button" data-act="closeDrawer">Cancel</button>${gate('plan.manage', `<button class="btn primary" type="submit">${isNew ? 'Create plan' : 'Save plan'}</button>`)}</span></footer></form></aside>`;
}
function mDelPromo(id) {
  const p = S.promos.find(x => x.id === id); if (!p) return '';
  return alertDlg({ title: 'Delete promo code?', text: 'It can no longer be applied at checkout. Past receipts keep the code for the record. This can\u2019t be undone.', target: `<div class="who"><span class="av">${ico('tag')}</span><div><div class="b"><span class="pcode">${esc(p.code)}</span></div><div class="muted sm">${esc(p.name)}</div></div></div>`, act: 'promoDel', id: p.id, confirm: `${ico('trash')}Delete promo code` });
}
function mDelPlans() {
  const items = plDeletable();
  return alertDlg({ title: `Delete ${items.length} plan${items.length === 1 ? '' : 's'}?`, text: 'They disappear from checkout. This can\u2019t be undone.', target: `<div class="ad-list">${items.map(t => adWho(`<span class="av">${ico('card')}</span>`, t.name, money(t.monthly) + '/mo \u00b7 ' + money(t.yearly) + '/yr')).join('')}</div>`, act: 'plansDel', confirm: `${ico('trash')}Delete ${items.length} plan${items.length === 1 ? '' : 's'}` });
}
function mDelPlan(name) {
  const t = tier(name); if (!t) return '';
  return alertDlg({ title: 'Delete plan?', text: 'It disappears from checkout. This can\u2019t be undone.', target: adWho(`<span class="av">${ico('card')}</span>`, t.name, money(t.monthly) + '/mo \u00b7 ' + money(t.yearly) + '/yr'), act: 'planDel', id: t.name, confirm: `${ico('trash')}Delete plan` });
}
function mLogout() { const r = RBAC.ROLES[S.role]; return alertDlg({ tone: 'warn', icon: 'logout', title: 'Log out?', text: 'You will be signed out of this session and need to sign in again.', target: adWho(`<span class="av">${userAvatar(S.role)}</span>`, r.user, esc(tr(r.label))), act: 'logout', confirm: `${ico('logout')}Log out` }); }
function mReset() { return alertDlg({ tone: 'warn', icon: 'alert', title: 'Reset all demo data?', text: 'Members, receipts, bookings and settings return to the original sample data. Your role and preferences are kept.', act: 'resetGo', confirm: 'Reset demo data' }); }
function dDisc(id) { return dOffer('disc', id); }
function mDelDisc(id) {
  const d = S.settings.extDiscounts.find(x => x.id === id); if (!d) return '';
  return alertDlg({ title: 'Remove checkout discount?', text: 'It can no longer be picked at checkout. Past receipts keep it for the record. This can\u2019t be undone.', target: `<div class="who"><span class="av">${ico('tag')}</span><div><div class="b">${esc(d.name)}</div><div class="muted sm">${d.type === 'percent' ? d.value + '%' : money(d.value)}</div></div></div>`, act: 'discDel', id: d.id, confirm: `${ico('trash')}Remove discount` });
}
function dPromo(id) { return dOffer('code', id); }
function dOffer(base, id) {
  const p = base === 'code' ? (id ? S.promos.find(x => x.id === id) : { name: '', code: '', plans: [], term: 'any', type: 'percent', value: '', start: '', end: '', active: true, used: 0, limit: null }) : null;
  const d = base === 'disc' ? (id ? S.settings.extDiscounts.find(x => x.id === id) : { name: '', type: 'percent', value: '', cat: '', plans: [], method: 'any', term: 'any' }) : null;
  const o = p || d; if (!o) return '';
  const kind = p ? 'code' : o.type, plans = o.plans || [], scope = (p || plans.length || (o.term && o.term !== 'any')) ? 'plans' : 'external';
  const v = { name: o.name || '', code: p ? p.code : '', type: o.type, value: o.value, term: o.term || 'any', cat: id ? (o.cat || 'other') : '', method: o.method || 'any', start: p ? p.start : (id ? (d.start || '') : ''), end: p ? p.end : (id ? (d.end || '') : ''), limit: p ? p.limit : null, active: p ? p.active !== false : true };
  const chip = (key, label, on, cls) => `<button type="button" class="chipx ${cls || ''} ${on ? 'on' : ''}" role="checkbox" aria-checked="${on}" data-act="prPlan" data-id="${esc(key)}">${on ? ico('tick') : ''}${esc(label)}</button>`;
  const chips = chip('__all', 'All plans', !plans.length, 'all') + S.tiers.filter(t => planOn(t) || plans.includes(t.name)).map(t => chip(t.name, t.name, plans.includes(t.name))).join('');
  const title = id ? 'Edit promotion' : 'New Promotion';
  const pills = id ? '' : `<div class="pkf"><span>Type</span><div class="seg2 pills p3" role="group" data-seg="kind">${[['percent', 'Percentage'], ['amount', 'Fixed amount'], ['code', 'Promo Code']].map(([k, l]) => `<button type="button" class="${k === kind ? 'on' : ''}" aria-pressed="${k === kind}" data-act="newKind" data-id="${k}">${l}</button>`).join('')}</div></div>`;
  const unit = `<div class="seg2 unit" role="group" data-seg="type" aria-label="Discount unit">${[['percent', '%'], ['amount', '$']].map(([k, l]) => `<button type="button" class="${v.type === k ? 'on' : ''}" aria-pressed="${v.type === k}" data-act="prType" data-id="${k}">${l}</button>`).join('')}</div>`;
  return `<div class="scrim dscrim" data-act="closeDrawer"></div><aside class="drawer-right" role="dialog" aria-modal="true" aria-label="${title}">
    <header class="dl-head"><div class="dl-ti"><span class="dl-ic">${ico('tag')}</span><div><h2>${title}</h2><p class="muted sm">Create a discount or offer</p></div></div><button class="icon-btn" data-act="closeDrawer" aria-label="Close">${ico('x')}</button></header>
    <form class="dl-form${id ? '' : ' create'}" data-form="promo" data-kind="${kind}" data-scope="${scope}" data-id="${id || ''}" autocomplete="off"><div class="dl-body f dsecs">
      <section class="dsec"><h4>Details</h4>
        <label>Name *<input type="text" name="name" value="${esc(v.name)}" maxlength="60" placeholder="e.g. Summer sale"></label>
        ${pills}
        <div class="pkf scope-sw"><span>Applies to</span><div class="seg2 pills" role="group" data-seg="scope">${[['plans', 'Membership plans'], ['external', 'External / Checkout']].map(([k, l]) => `<button type="button" class="${k === scope ? 'on' : ''}" aria-pressed="${k === scope}" data-act="prScope" data-id="${k}">${l}</button>`).join('')}</div><input type="hidden" name="scope" value="${scope}"></div>
        <div class="sc-plans">
        <div class="pkf"><span class="sc-lbl">Membership plans</span><div class="chips" id="prChips">${chips}</div><span class="hint" id="prChipHint">${S.tiers.length} plan${S.tiers.length === 1 ? '' : 's'} in the system \u00b7 All plans, or pick specific ones (e.g. Gold Family, Platinum).</span></div>
        <label>Billing cycle<select name="term">${opts(TERM_OPTS, v.term)}</select><span class="hint">For example, 15\u201320% off for annual payments.</span></label>
        </div>
        <div class="sc-ext"><div class="pk-g2${v.cat === 'bank' ? '' : ' no-pm'}" id="catRow"><label>Category<select name="cat" data-add="catNew" data-add-label="New category"><option value="" ${v.cat ? '' : 'selected'}>Select a category</option>${opts(catList(), v.cat)}</select></label><label class="pm-f">Payment method<select name="method">${opts([['any', 'Any method'], ['KHQR', 'KHQR only'], ['Card', 'Card only'], ['Cash', 'Cash only'], ['Bank Transfer', 'Bank Transfer only']], v.method)}</select></label></div><span class="hint" id="catHint">${esc(catDesc(v.cat))}</span></div>
        <div class="pkf"><span id="prValLbl">${v.type === 'percent' ? 'Discount (%)' : 'Discount ($)'}</span><div class="val-unit"><input type="number" name="value" min="0" step="0.01" value="${v.value}" placeholder="e.g. 10">${unit}<input type="hidden" name="type" value="${v.type}"></div></div></section>
      <section class="dsec"><h4>Schedule</h4>
        <div class="pk-g2"><label>Start date<input type="date" name="start" value="${v.start}"></label><label>End date<input type="date" name="end" value="${v.end}"></label></div></section>
      <section class="dsec k-code"><h4>Promo code</h4>
        <label>Code *<input type="text" name="code" value="${esc(v.code)}" maxlength="20" placeholder="e.g. SPRING20" style="text-transform:uppercase" ${id && p ? 'readonly' : ''}></label>
        <label><span>Usage limit <span class="muted">(optional)</span></span><input type="number" name="limit" min="1" step="1" value="${v.limit == null ? '' : v.limit}" placeholder="Unlimited"><span class="hint">${id && p ? (p.used || 0) + ' used so far \u00b7 leave empty for unlimited' : 'Leave empty for unlimited'}</span></label></section>
      <p class="err" data-err></p></div>
    <footer class="dl-foot"><span></span><span class="row-actions"><button class="btn" type="button" data-act="closeDrawer">Cancel</button>${gate('promo.manage', `<button class="btn primary" type="submit"><span class="k-code">${id ? 'Save promo code' : 'Create promo code'}</span><span class="k-disc">${id ? 'Save discount' : 'Add discount'}</span></button>`)}</span></footer></form></aside>`;
}

/* ---------- render ---------- */
/* ---------- shift report (Front Desk) ---------- */
const SHIFT_METHODS = [['Cash', 'var(--accent)'], ['KHQR', '#0F766E'], ['Card', '#7C3AED'], ['Bank Transfer', '#C2410C']];
const shiftWho = () => RBAC.ROLES[S.role].user;
/* own receipts within the period picked in the filter bar (Today by default, as on the dashboard) */
const shiftToday = () => periodRange().every(d => d === TODAY);
const shiftRows = () => { const [a, b] = periodRange(), all = RCP().filter(r => inPer(r.date, a, b)).sort((a, b) => a.at.localeCompare(b.at)); return all.filter(r => r.by === shiftWho()); };
function shiftStats() {
  const rows = shiftRows(), ok = rows.filter(paid), off = r => (r.promo || 0) + (r.ext || 0), cut = ok.filter(r => off(r) > 0), sum = L => L.reduce((n, r) => n + r.total, 0), collected = sum(ok);
  return { rows, ok, collected, discounts: cut.reduce((n, r) => n + off(r), 0), discounted: cut.length, news: ok.filter(r => r.kind === 'New member').length, renewals: ok.filter(r => r.kind !== 'New member').length,
    by: SHIFT_METHODS.map(([m, c]) => { const L = ok.filter(r => r.method === m); return { m, c, n: L.length, amt: sum(L) }; }) };
}
/* datatable: search, filters and sortable columns (newest first until a header is clicked), 5 rows per page */
const SHIFT_COLS = [['at', 'Time'], ['id', 'Receipt'], ['member', 'Member'], ['kind', 'Type', 'hide-sm'], ['method', 'Payment'], ['by', 'Staff', 'hide-sm'], ['total', 'Total'], ['status', 'Status']];
const shiftSort = () => ui.shSort || { k: 'at', dir: -1 };
function shiftList() {
  const q = (ui.shq || '').trim().toLowerCase(), mf = ui.shMethod || 'all', sf = ui.shStatus || 'all', { k, dir } = shiftSort();
  const name = r => (member(r.memberId) || {}).name || r.memberId;
  const val = r => k === 'total' ? r.total : k === 'member' ? name(r).toLowerCase() : k === 'status' ? recStatus(r) : String(r[k] || '').toLowerCase();
  return shiftRows().filter(r => (mf === 'all' || r.method === mf) && (sf === 'all' || recStatus(r) === sf) && (!q || [r.id, r.memberId, name(r)].join(' ').toLowerCase().includes(q)))
    .sort((x, y) => (val(x) < val(y) ? -1 : val(x) > val(y) ? 1 : 0) * dir);
}
function shiftBody() {
  const stc = { PAID: ['Paid', 'ok'], REFUNDED: ['Refunded', 'warn'], VOID: ['Void', 'bad'] }, { k: sk, dir: sd } = shiftSort();
  const head = SHIFT_COLS.map(([k, l, c]) => `<th class="${c || ''}" aria-sort="${sk !== k ? 'none' : sd < 0 ? 'descending' : 'ascending'}"><button type="button" class="al-sort" data-act="shSort" data-id="${k}">${l}<span>${sk === k ? (sd < 0 ? '\u2193' : '\u2191') : '\u21c5'}</span></button></th>`).join('');
  const none = shiftRows().length ? 'No receipts match.' : 'No receipts in this period.';
  const rows = pgSlice('shift', shiftList()).list.map(r => { const m = member(r.memberId), st = stc[recStatus(r)] || stc.PAID; return `<tr class="click" data-act="receipt" data-id="${r.id}"><td>${shiftToday() ? '' : show(r.date) + ' '}${showT(r.at)}</td><td class="b">${r.id}</td><td>${esc(m ? m.name : r.memberId)}<div class="muted sm">${esc(r.tier)} ${esc(r.term)}</div></td><td class="hide-sm">${esc(r.kind)}</td><td>${esc(r.method)}</td><td class="hide-sm">${esc(r.by || '')}</td><td class="b">${money(r.total)}</td><td><span class="pk-st ${st[1]}">${st[0].toUpperCase()}</span></td><td class="cs-ta"><div class="cs-acts">${ia('receipt', r.id, 'receipt', 'View receipt ' + r.id)}</div></td></tr>`; }).join('') || `<tr><td colspan="9" class="empty">${none}</td></tr>`;
  return `<div class="table-wrap"><table class="cs-table"><thead><tr>${head}<th class="cs-ta"><span class="sr-only">Actions</span></th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
/* money collected, stacked by payment type: per hour for a single day (08:00-17:00, wider if needed), else per day or week */
function shiftSeries(ok) {
  const [from, to] = periodRange(), series = bucket => SHIFT_METHODS.map(([m, c]) => ({ name: m, color: c, get: x => ok.filter(r => r.method === m && bucket(r, x)).reduce((n, r) => n + r.total, 0) }));
  if (from !== to) { const D = dashBuckets(from, to); return { title: D.weekly ? 'Collected by week' : 'Collected by day', unit: D.weekly ? 'Week' : 'Day', B: D, series: series((r, x) => inPer(r.date, x.x, x.y)) }; }
  const hr = r => new Date(r.at).getHours(), hs = ok.map(hr), lo = Math.min(8, ...hs), hi = Math.max(17, ...hs), two = n => String(n).padStart(2, '0');
  const B = { bk: Array.from({ length: hi - lo + 1 }, (_, i) => ({ h: lo + i, label: two(lo + i), tip: two(lo + i) + ':00' })) };
  return { title: 'Collected by hour', unit: 'Hour', B, series: series((r, x) => hr(r) === x.h) };
}
function shiftChart(ok) {
  const C = shiftSeries(ok);
  return stackedChart(C.title, 'Paid receipts in this period', C.B, C.series, v => money(v));
}
/* share of collected money per payment type, drawn as a doughnut */
function shiftPay(K) {
  const R_ = 46, W = 18, C = 2 * Math.PI * R_, gap = K.by.filter(x => x.amt > 0).length > 1 ? 2.5 : 0;
  const pct = x => K.collected > 0 ? Math.round(x.amt / K.collected * 100) : 0;
  let cum = 0;
  const topA = Math.max(0, ...K.by.map(x => x.amt)), segs = K.by.map((x, i) => { const frac = K.collected > 0 ? x.amt / K.collected : 0, len = Math.max(0, frac * C - gap), off = cum; cum += frac * C; return x.amt > 0 ? `<circle class="dn-seg${x.amt === topA ? ' pk' : ''}" cx="60" cy="60" r="${R_}" fill="none" stroke="${x.c}" stroke-width="${W}" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off - gap / 2).toFixed(2)}" style="--dn-c:${C.toFixed(2)};animation-delay:${i * 120}ms"><title>${x.m}: ${money(x.amt)} (${pct(x)}%)</title></circle>` : ''; }).join('');
  return `<h3 class="sh-h">Collected by payment type</h3>
    <div class="dn"><div class="dn-ch"><svg viewBox="0 0 120 120" role="img" aria-label="Collected by payment type"><circle cx="60" cy="60" r="${R_}" fill="none" class="dn-bg" stroke-width="${W}"/><g transform="rotate(-90 60 60)">${segs}</g></svg><div class="dn-c"><b>${money(K.collected)}</b><span>Total collected</span></div></div>
    <ul class="dn-lg">${K.by.map(x => `<li title="${x.n} receipt${x.n === 1 ? '' : 's'}"><i style="background:${x.c}"></i><span>${x.m}</span><b>${money(x.amt)}</b><em>${pct(x)}%</em></li>`).join('')}</ul></div>`;
}
function tabShift() {
  const K = shiftStats(), cash = K.by[0].amt;
  return `<div class="page-head"><div><h2>Shift report</h2>${periodBar()}</div><div class="row-actions"><button type="button" class="btn" data-act="shiftXls">${ico('sheet')}Export to Excel</button></div></div>
  <div class="grid g4" style="margin-bottom:16px">${kpi('Total collected', money(K.collected), K.ok.length + ' receipt' + (K.ok.length === 1 ? '' : 's'))}${kpi(shiftToday() ? 'Cash to hand over' : 'Cash collected', money(cash), periodLabel().toLowerCase())}${kpi('New members \u00b7 Renewals', K.news + ' \u00b7 ' + K.renewals, periodLabel().toLowerCase())}${kpi('Discounts given', money(K.discounts), K.discounted + ' discounted receipt' + (K.discounted === 1 ? '' : 's'))}</div>
  <div class="sh-grid">${shiftChart(K.ok)}<section class="card pad" id="shpay">${shiftPay(K)}</section></div>
  <div class="card"><div class="cs-tool"><div class="cs-fl"><div class="cs-q"><span>${ico('search')}</span><input type="search" id="shq" placeholder="Search receipt or member" aria-label="Search receipts" value="${esc(ui.shq || '')}"></div><select id="shmethod" aria-label="Filter by payment type"><option value="all">All payment types</option>${opts(SHIFT_METHODS.map(([m]) => [m, m]), ui.shMethod || 'all')}</select><select id="shstatus" aria-label="Filter by status"><option value="all">All statuses</option>${opts([['PAID', 'Paid'], ['REFUNDED', 'Refunded'], ['VOID', 'Void']], ui.shStatus || 'all')}</select></div></div>
    <div class="cs-tw" id="shbody">${shiftBody()}</div><div id="shpg">${pgFoot('shift')}</div></div>`;
}
/* the Excel report mirrors the screen: title and period, the four cards, both charts, then the table as searched, filtered and sorted */
function shiftSheets() {
  const K = shiftStats(), C = shiftSeries(K.ok), L = shiftList(), [a, b] = periodRange(), T = v => (prefs.lang === 'km' && window.I18N ? I18N.t(v) : v);
  const cell = (v, s) => ({ v, s }), hex = c => { const v = c.startsWith('var(') ? getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() : c; return /^#[0-9a-f]{6}$/i.test(v) ? v.slice(1).toUpperCase() : '2563EB'; };
  const colors = SHIFT_METHODS.map(([, c]) => hex(c)), pct = x => (K.collected > 0 ? x.amt / K.collected : 0);
  /* chart data sheet: payment types in rows 2-5, then one row per hour, day or week */
  const data = [[T('Payment type'), T('Receipts'), T('Amount'), T('Share')].map(v => cell(v, 8))]
    .concat(K.by.map(x => [cell(T(x.m), 9), cell(x.n, 9), cell(r2(x.amt), 10), cell(pct(x), 12)]), [[]], [[T(C.unit)].concat(C.series.map(se => T(se.name))).map(v => cell(v, 8))],
      C.B.bk.map(x => [cell(x.label, 9)].concat(C.series.map(se => cell(r2(se.get(x)), 10)))));
  const first = 8, last = first + C.B.bk.length - 1, ref = col => "'Chart data'!$" + col + '$' + first + ':$' + col + '$' + last;
  const charts = [
    { type: 'bar', at: [0, 8, 6, 28], title: T(C.title), cats: { ref: ref('A'), vals: C.B.bk.map(x => x.label) }, series: C.series.map((se, i) => ({ name: T(se.name), color: colors[i], ref: ref(xlsxCol(i + 1)), vals: C.B.bk.map(x => r2(se.get(x))) })) },
    { type: 'doughnut', at: [6, 8, 9, 28], title: T('Collected by payment type') + ' \u00b7 ' + money(K.collected), cats: { ref: "'Chart data'!$A$2:$A$5", vals: K.by.map(x => T(x.m)) }, series: [{ name: T('Amount'), ref: "'Chart data'!$C$2:$C$5", vals: K.by.map(x => r2(x.amt)), colors }] }];
  /* the four cards, each two or three columns wide */
  const card = (vals, s) => [cell(vals[0], s), cell('', s), cell(vals[1], s), cell('', s), cell(vals[2], s), cell('', s), cell(vals[3], s), cell('', s), cell('', s)];
  const filters = [ui.shq ? T('Search') + ': ' + ui.shq.trim() : '', ui.shMethod && ui.shMethod !== 'all' ? T(ui.shMethod) : '', ui.shStatus && ui.shStatus !== 'all' ? T(ui.shStatus) : ''].filter(Boolean).join(' \u00b7 ');
  const rows = [
    [cell(T('Shift report'), 2)],
    [cell(T(periodLabel()) + ' \u00b7 ' + T(show(a) + (a !== b ? ' \u2013 ' + show(b) : '')) + ' \u00b7 ' + shiftWho() + ' \u00b7 ' + T(myBranch() ? branchName(myBranch()) : 'All branches'), 3)],
    [],
    card([T('Total collected'), T(shiftToday() ? 'Cash to hand over' : 'Cash collected'), T('New members \u00b7 Renewals'), T('Discounts given')], 4),
    [cell(r2(K.collected), 11), cell('', 5), cell(r2(K.by[0].amt), 11), cell('', 5), cell(K.news + ' \u00b7 ' + K.renewals, 5), cell('', 5), cell(r2(K.discounts), 11), cell('', 5), cell('', 5)],
    card([T(K.ok.length + ' receipt' + (K.ok.length === 1 ? '' : 's')), T(periodLabel().toLowerCase()), T(periodLabel().toLowerCase()), T(K.discounted + ' discounted receipt' + (K.discounted === 1 ? '' : 's'))], 6)
  ];
  while (rows.length < 29) rows.push([]);
  rows.push([cell(T('Receipts') + ' (' + L.length + ')' + (filters ? ' \u00b7 ' + filters : ''), 7)]);
  rows.push(['Time', 'Receipt', 'Member', 'Plan', 'Type', 'Payment', 'Staff', 'Total', 'Status'].map(v => cell(T(v), 8)));
  L.forEach(r => { const m = member(r.memberId); rows.push([(shiftToday() ? '' : show(r.date) + ' ') + showT(r.at), r.id, m ? m.name : r.memberId, T(r.tier + ' ' + r.term), T(r.kind), T(r.method), r.by || ''].map(v => cell(v, 9)).concat([cell(r2(r.total), 10), cell(T(recStatus(r)), 9)])); });
  if (!L.length) rows.push([cell(T(K.rows.length ? 'No receipts match.' : 'No receipts in this period.'), 3)]);
  const merges = [4, 5, 6].flatMap(n => ['A' + n + ':B' + n, 'C' + n + ':D' + n, 'E' + n + ':F' + n, 'G' + n + ':I' + n]);
  return [{ name: 'Shift report', rows, plain: true, grid: false, widths: [20, 13, 24, 22, 15, 16, 16, 14, 12], merges, charts }, { name: 'Chart data', rows: data, plain: true, widths: [22, 14, 14, 14, 16] }];
}
const TABS_FN = { shift: tabShift, club: tabClub, users: tabUsers, dashboard: tabDashboard, onboarding: tabOnboarding, card: tabCard, members: tabMembers, bookings: tabClasses, receipts: tabReceipts, memreport: tabMemReport, plans: tabPlans };
function render() {
  if (!RBAC.tabAllowed(S.role, ui.tab)) ui.tab = RBAC.firstTab(S.role);
  renderNav(); renderTop();
  if (ui.profile && !(ui.tab === 'members' && member(ui.profile))) ui.profile = null;
  $('#page').innerHTML = ui.settingsPage ? pSettings() : ui.profile ? pProfile(ui.profile) : TABS_FN[ui.tab]();
  const m = ui.modal;
  $('#modalRoot').innerHTML = m ? ({ member: () => mMember(m.id), memEdit: () => mEditMember(m.id), book: () => mBook(m.id), roster: () => mRoster(m.id), sub: () => mSub(m.id), cancelClass: () => mCancelClass(m.id), delUsers: () => mDelUsers(), delBranches: () => mDelBranches(), delRooms: () => mDelRooms(), cancelClasses: () => mCancelClasses(), receipt: () => mReceipt(m.id), impResult: mImpResult,  quick: mQuick, logout: mLogout, delUser: () => mDelUser(m.id), delMember: () => mDelMember(m.id), delMembers: mDelMembers, resetAsk: mReset, delPlan: () => mDelPlan(m.id), delPlans: () => mDelPlans(), delPromo: () => mDelPromo(m.id), delPromos: () => mDelPromos(), delDisc: () => mDelDisc(m.id), delClub: () => mDelClub(m.id) }[m.type])() : '';
  const dw = ui.drawer, dkey = dw ? dw.type + ':' + (dw.id || '') : null, droot = $('#drawerRoot'), dbody = droot.querySelector('.dl-body'), dscroll = dbody ? dbody.scrollTop : 0;
  droot.classList.toggle('still', !!dkey && dkey === ui.dkey); ui.dkey = dkey;
  droot.innerHTML = dw ? (dw.type === 'manage' ? dManage(dw.id) : dw.type === 'class' ? dClass() : dw.type === 'plan' ? dPlan(dw.id) : dw.type === 'branch' ? dBranch(dw.id) : dw.type === 'room' ? dRoom(dw.id) : dw.type === 'promo' ? dPromo(dw.id) : dw.type === 'disc' ? dDisc(dw.id) : dw.type === 'assist' ? dAssist() : dUser(dw.id)) : '';
  if (dw && droot.classList.contains('still')) { const nb = droot.querySelector('.dl-body'); if (nb) nb.scrollTop = dscroll; }
  if (dw && ui.dfocus) { ui.dfocus = false; const f = $('#drawerRoot input'); if (f) f.focus(); }
  renderAuth(); applyCollapsed(); memSync();
  if (ui.renewFocus) { ui.renewFocus = false; const q = $('#renewQ'); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }
  if (m && ui.focus) { ui.focus = false; const f = $('#modalRoot input:not([type=radio]),#modalRoot select,#modalRoot button'); if (f) f.focus(); }
  document.body.style.overflow = (m || ui.drawer) ? 'hidden' : '';
  save();
}
/* leave the booking confirmation and keep the session list where it was */
const qbBack = () => { ui.qb.ask = ''; render(); const L = $('#qbSess'); if (L) L.scrollTop = ui.qb.top || 0; };
const openModal = (type, id) => { ui.modal = { type, id }; ui.focus = true; render(); };
const err = (f, msg) => { const e = f.querySelector('[data-err]'); if (e) e.textContent = msg; return false; };
const closeNav = () => { $('#side').classList.remove('open'); $('#navScrim').hidden = true; };

function setRole(r) {
  const prev = ui.tab; S.role = r; ui.ai = null; ui.modal = null; ui.drawer = null; ui.notifOpen = false; ui.profileOpen = false; ui.sub = null;
  if (!RBAC.tabAllowed(r, prev)) {
    ui.tab = RBAC.firstTab(r);
    toast(`${RBAC.TABS.find(t => t.id === prev).label} is restricted for ${RBAC.ROLES[r].label} — redirected to ${RBAC.TABS.find(t => t.id === ui.tab).label}.`, 'info');
  } else toast(`Now viewing as ${RBAC.ROLES[r].label}.`, 'info');
  render(); const ab = $('.avatar-btn'); if (ab) ab.focus();
}

/* ---------- events ---------- */
document.addEventListener('click', ev => {
  if (ui.notifOpen && !ev.target.closest('.notif')) { ui.notifOpen = false; renderBell(); }
  if (ui.renewOpen && !ev.target.closest('.cbx')) { ui.renewOpen = false; render(); }
  if (ui.brOpen && !ev.target.closest('.br-wrap')) { ui.brOpen = false; renderNav(); }
  if (ui.profileOpen && !ev.target.closest('.profile-wrap')) { ui.profileOpen = false; ui.sub = null; renderTop(); }
  if (ui.pgs && !ev.target.closest('.pg-rows')) Object.keys(ui.pgs).forEach(k => { if (ui.pgs[k].menu) { ui.pgs[k].menu = false; pgRefresh(k); } });
  if (ui.cmenu && !ev.target.closest('.pg-rows')) { ui.cmenu = false; const cb = $('#cbody'); if (cb) cb.innerHTML = classBody(); }
  const tipEl = ev.target.closest('.tip[data-tip]');
  if (tipEl && !ev.target.closest('[data-act="locked"]')) { toast(tipEl.dataset.tip, 'info'); return; }
  const el = ev.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, id = el.dataset.id;
  switch (a) {
    case 'tab': ui.brPage = null; ui.plPage = null; ui.tab = id; ui.settingsPage = false; ui.profile = null; ui.rosterId = null; ui.attId = null; ui.modal = null; closeNav(); render(); window.scrollTo(0, 0); break;
    case 'locked': toast(RBAC.needTab(id) + ' to open this tab.', 'info'); break;
    case 'pwShow': { const box = el.closest('.pwsec'), ins = box.querySelectorAll('input[name=pw], input[name=pw2]'), show = ins[0].type === 'password'; ins.forEach(i => { i.type = show ? 'text' : 'password'; }); el.querySelector('span').textContent = tr(show ? 'Hide' : 'Show'); el.setAttribute('aria-pressed', String(show)); break; }
    case 'pwToggle': { const i = el.parentElement.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; break; }
    case 'userNew': if (can('user.manage')) { ui.drawer = { id: '' }; ui.dfocus = true; render(); } break;
    case 'userEdit': if (can('user.manage')) { ui.drawer = { id }; ui.dfocus = true; render(); } break;
    case 'closeDrawer': ui.drawer = null; render(); break;
    case 'aiOpen': if (aiOn()) { ui.drawer = { type: 'assist' }; ui.notifOpen = ui.profileOpen = false; ui.sub = null; render(); const i = $('#aiq'); if (i) i.focus(); } break;
    case 'aiAsk': aiSend(id); break;
    case 'accDel': { if (!can('member.edit')) return; const [mid, fac] = id.split('|'), m = member(mid); if (!m) return; m.access = (m.access || []).filter(x => x !== fac); audit('Members', 'Access removed', m.name + ' \u00b7 ' + m.id + ' \u00b7 ' + fac, null, ['-access: ' + fac]); toast(fac + ' access removed.', 'info'); render(); break; }
    case 'door': ui.door = id; ui.kiosk = null; render(); break;
    case 'goAccess': ui.tab = 'members'; ui.mtab = 'access'; render(); window.scrollTo(0, 0); break;
    case 'memDelAsk': if (!can('member.delete')) return toast(RBAC.needAction('member.delete'), 'err'); if (member(id)) openModal('delMember', id); break;
    case 'memDel': {
      if (!can('member.delete')) return; const m = member(id); if (!m) { ui.modal = null; render(); return; }
      const gone = [m.id, ...deps(m.id).map(k => k.id)];
      S.members = S.members.filter(x => !gone.includes(x.id)); S.freezes = S.freezes.filter(f => !gone.includes(f.memberId));
      S.sessions.forEach(x => { x.booked = x.booked.filter(b => !gone.includes(b)); gone.forEach(g => delete x.att[g]); }); purgeMembers(gone);
      audit('Members', 'Member deleted', m.name + ' \u00b7 ' + m.id + (gone.length > 1 ? ' \u00b7 +' + (gone.length - 1) + ' dependent' + (gone.length > 2 ? 's' : '') : ''), null, ['-member: ' + m.name + ' (' + m.id + ')']);
      toast(m.name + ' deleted.', 'info'); ui.modal = null; render(); break;
    }
    case 'userDelAsk': { const u = S.users.find(x => x.id === id); if (!can('user.manage')) return toast(RBAC.needAction('user.manage'), 'err'); if (userSelf(u)) return toast('You cannot delete your own account.', 'err'); openModal('delUser', id); break; }
    case 'userDel': {
      if (!can('user.manage')) return; const u = S.users.find(x => x.id === id);
      if (userSelf(u)) return toast('You cannot delete your own account.', 'err');
      if (u.role === 'admin' && u.status === 'ACTIVE' && adminsActive().length <= 1) { const e = $('#modalRoot [data-err]'); if (e) e.textContent = 'At least one active Admin must remain.'; return; }
      S.users = S.users.filter(x => x.id !== id); ui.modal = null; ui.drawer = null; notify('user', 'User deleted', u.name + ' (' + RBAC.ROLES[u.role].label + ')'); render(); break;
    }
    case 'toggleSide': if (isDesktop()) { prefs.collapsed = !prefs.collapsed; savePrefs(); applyCollapsed(); renderTop(); } else { $('#side').classList.toggle('open'); $('#navScrim').hidden = !$('#side').classList.contains('open'); } break;
    case 'openNav': $('#side').classList.add('open'); $('#navScrim').hidden = false; break;
    case 'closeNav': closeNav(); break;
    case 'close': ui.modal = null; render(); break;
    case 'toggleBranch': ui.brOpen = !ui.brOpen; renderNav(); break;
    case 'setBranch': if (S.role === 'admin') { S.viewBranch = id; Object.assign(ui, { brOpen: false, ai: null, msel: {}, csel: {}, profile: null, rosterId: null, attId: null, drawer: null, modal: null, done: null, ob: freshOb() }); save(); closeNav(); render(); } break;
    case 'toggleNotif': ui.notifOpen = !ui.notifOpen; ui.notifShown = 5; ui.profileOpen = false; renderTop(); break;
    case 'toggleProfile': ui.sub = null; ui.profileOpen = !ui.profileOpen; ui.notifOpen = false; renderTop(); if (ui.profileOpen) { const mi = $('.menu .menu-item'); if (mi) mi.focus(); } break;
    case 'settings': ui.profileOpen = false; ui.sub = null; ui.settingsPage = true; ui.profile = null; ui.rosterId = null; ui.attId = null; ui.modal = null; ui.drawer = null; closeNav(); render(); window.scrollTo(0, 0); break;
    case 'stab': ui.stab = id; ui.bkAsk = ''; render(); break;
    case 'hrDay': { const r = el.closest('.hr-row'); if (r) { r.classList.toggle('closed', !el.checked); const l = r.querySelector('.sw-t'); if (l) l.textContent = el.checked ? 'Open' : 'Closed'; } break; }
    case 'zFollow': { const z = el.closest('.zn'); if (z) z.classList.toggle('follow', el.checked); break; }
    case 'hrReset': { if (!can('club.manage')) return; S.hours = defaultHours(); S.hours.zones = {}; FAC.forEach(f => { S.hours.zones[f.k] = { follow: true, open: '06:00', close: '21:00', days: [0, 1, 2, 3, 4, 5, 6] }; }); audit('Settings', 'Club hours reset', 'Default opening hours restored'); toast('Hours reset to defaults.', 'info'); render(); break; }
    case 'bkNow': { if (!can('club.manage')) return toast(RBAC.needAction('club.manage'), 'err'); const r = makeBackup('manual'); if (!r) return toast('Not enough browser storage for a backup. Delete an old one or download it first.', 'err'); audit('Settings', 'Backup created', r.id + ' \u00b7 ' + bkKb(r.size) + ' \u00b7 ' + r.members + ' members'); toast('Backup ' + r.id + ' created.', 'info'); render(); break; }
    case 'bkDl': { if (!can('club.manage')) return; const h = S.backup.history.find(x => x.id === id), j = h && localStorage.getItem(BK_PREFIX + id); if (!j) return toast('That backup is no longer stored in this browser.', 'err'); downloadBlob(new Blob([j], { type: 'application/json' }), 'riverside-mms-' + id + '-' + h.date + '.json'); toast('Backup downloaded.', 'info'); break; }
    case 'bkDel': { if (!can('club.manage')) return; const key = 'bkDel' + id; if (ui.bkAsk !== key) { ui.bkAsk = key; render(); break; } ui.bkAsk = ''; S.backup.history = S.backup.history.filter(x => x.id !== id); try { localStorage.removeItem(BK_PREFIX + id); } catch (e) { /* ignore */ } audit('Settings', 'Backup deleted', id); toast('Backup deleted.', 'info'); render(); break; }
    case 'bkRestore': { if (!can('club.manage')) return; const key = 'bkRestore' + id; if (ui.bkAsk !== key) { ui.bkAsk = key; render(); break; } ui.bkAsk = ''; const j = localStorage.getItem(BK_PREFIX + id); if (!j) return toast('That backup is no longer stored in this browser.', 'err'); let snap; try { snap = JSON.parse(j); } catch (e) { return toast('That backup is damaged.', 'err'); } const keep = { backup: S.backup, role: S.role, me: S.me }; S = Object.assign(snap, keep); S.hours = S.hours || defaultHours(); audit('Settings', 'Backup restored', id); save(); ui.kiosk = null; ui.modal = null; ui.drawer = null; ui.profile = null; ui.msel = {}; toast('Restored ' + id + '.', 'info'); render(); break; }
    case 'nfTog': { prefs.notify = prefs.notify || { toast: true, off: {} }; prefs.notify.off = prefs.notify.off || {}; if (id === '*') prefs.notify.toast = el.checked; else { if (el.checked) delete prefs.notify.off[id]; else prefs.notify.off[id] = true; } savePrefs(); if (id === '*') render(); break; }
    case 'sideTog': prefs.collapsed = el.checked; savePrefs(); applyCollapsed(); renderTop(); break;
    case 'settingsBack': ui.settingsPage = false; render(); window.scrollTo(0, 0); break;
    case 'subToggle': ui.sub = ui.sub === id ? null : id; renderTop(); { const f = $(ui.sub ? '.submenu .menu-item[aria-checked="true"], .submenu .menu-item' : '.menu-sub-wrap .menu-item[aria-expanded]'); if (f) f.focus(); } break;
    case 'setLang': prefs.lang = id; ui.sub = null; savePrefs(); applyTheme(); render(); break;
    case 'setAccent': prefs.accent = id; savePrefs(); applyTheme(); render(); break;
    case 'stTheme': prefs.theme = id; savePrefs(); applyTheme(); render(); break;
    case 'setTheme': prefs.theme = id; ui.sub = null; savePrefs(); applyTheme(); renderTop(); break;
    case 'obPhotoDel': ui.ob.photo = null; render(); break;
    case 'photoDel': delete prefs.photos[S.role]; savePrefs(); render(); break;
    case 'renewToggle': ui.renewOpen = !ui.renewOpen; ui.renewQ = ''; ui.renewIdx = 0; ui.renewFocus = ui.renewOpen; render(); if (!ui.renewOpen) { const b = $('.cbx-btn'); if (b) b.focus(); } break;
    case 'renewPick': { const m = member(id); if (!m) break; const ob = ui.ob; ob.member = id; ob.plan = m.tier; ob.term = m.term; ob.deps = ob.deps.slice(0, tier(ob.plan).maxDeps); ui.obErr = []; ui.renewOpen = false; render(); const b = $('.cbx-btn'); if (b) b.focus(); break; }
    case 'quickBook': if (can('booking.create')) { ui.qb = { q: '', mid: id && member(id) ? id : '' }; openModal('quick'); const q = $('#qbq'); if (q) q.focus(); } break;
    case 'qbPick': ui.qb.mid = id; render(); break;
    case 'qbType': ui.qb.type = id; render(); break;
    case 'qbChange': ui.qb.mid = ''; ui.qb.q = ''; render(); { const q = $('#qbq'); if (q) q.focus(); } break;
    case 'qbBook': case 'qbConfirm': {
      if (!can('booking.create')) return; const x = session(id), m = ui.qb && member(ui.qb.mid); if (!x || !m) break;
      const r = qbReason(x, m); if (r) { if (ui.qb.ask) qbBack(); return toast(`${m.name}: ${r.toLowerCase()} for ${x.title}.`, 'err'); }
      if (a === 'qbBook') { ui.qb.ask = x.id; ui.qb.top = ($('#qbSess') || {}).scrollTop || 0; render(); const c = $('#modalRoot [data-act=qbConfirm]'); if (c) c.focus(); break; }
      x.booked.push(m.id); ui.qb.count = (ui.qb.count || 0) + 1; toast(`${m.name} booked into ${x.title} (${x.booked.length}/${x.cap}).`); qbBack(); break;
    }
    case 'qbBack': qbBack(); break;
    case 'cardSide': ui.cardSide = id; render(); break;
    case 'printInv': printInvoice(); break;
    case 'printCards': printArea('cardsArea'); break;
    case 'logoutAsk': ui.profileOpen = false; ui.sub = null; openModal('logout'); break;
    case 'logout': S.me = ''; save(); ui.drawer = null; ui.signedOut = true; ui.sub = null; ui.profileOpen = ui.notifOpen = false; ui.modal = null; closeNav(); render(); break;
    case 'qlogin': { const u = S.users.find(x => x.id === id); if (u && u.status === 'ACTIVE') signInAs(u); break; }
    case 'readAll': visibleNotifs().forEach(n => { n.read = true; }); save(); renderBell(); break;
    case 'notifMore': { const l = $('.notif-list'), top = l ? l.scrollTop : 0; ui.notifShown = (ui.notifShown || 5) + 5; renderBell(); const l2 = $('.notif-list'); if (l2) l2.scrollTop = top; break; }
    case 'readOne': { const n = S.notifs.find(x => x.id === id); if (n) n.read = true; save(); renderBell(); break; }
    case 'liveTog': ui.live = el.checked; toast(ui.live ? 'Live demo feed on.' : 'Live demo feed off.', 'info'); break;
    case 'reset': openModal('resetAsk', ''); break;
    case 'resetGo': { localStorage.removeItem(STORAGE_KEY); const role = S.role, me = S.me; S = seedState(); seedClassLogs(); RBAC.apply(RBAC.DEFAULTS); ui.perm = null; S.role = role; S.me = me; fixUsers(); ui.kiosk = null; ui.modal = null; ui.ob = freshOb(); ui.done = null; render(); toast('Demo data reset.', 'info'); } break;
    case 'member': openModal('member', id); break;
    case 'memManage': if (member(id)) { ui.modal = null; ui.drawer = { type: 'manage', id: main(member(id)).id === id ? id : id }; ui.mgTab = 'ov'; ui.mgPanel = null; render(); } break;
    case 'mgTab': ui.mgTab = id; ui.mgPanel = null; ui.mgConfirm = ''; render(); break;
    case 'mgPanel': ui.mgPanel = ui.mgPanel === id ? null : id; render(); break;
    case 'mgReinstate': { if (!can('member.override')) return toast(RBAC.needAction('member.override'), 'err'); const m = member(ui.drawer && ui.drawer.id); if (!m) return; const e = main(m); e.suspended = false; e.suspendReason = ''; notify('alert', 'Account reinstated', `${e.name} (${e.id}) is active again`); render(); break; }
    case 'mgRefund': case 'mgVoid': { const pk = a === 'mgRefund' ? 'receipt.refund' : 'receipts.all'; if (!can(pk)) return toast(RBAC.needAction(pk), 'err'); const r = S.receipts.find(x => x.id === id); if (!r || (r.status && r.status !== 'PAID')) return; const key = a + id; if (ui.mgConfirm !== key) { ui.mgConfirm = key; render(); return; } ui.mgConfirm = ''; const note = rollbackMembership(r); r.status = a === 'mgRefund' ? 'REFUNDED' : 'VOID'; const mm = member(r.memberId); notify('payment', a === 'mgRefund' ? 'Payment refunded' : 'Invoice voided', `${r.id} \u00b7 ${mm ? mm.name : r.memberId} \u00b7 ${money(r.total)}${note ? ' \u00b7 ' + note : ''}`, r.branch, r.memberId); render(); break; }
    case 'memProfile': if (member(id)) { ui.drawer = null; ui.modal = null; ui.tab = 'members'; ui.profile = id; ui.pfTab = 'profile'; ui.pfAct = 'all'; ui.pfq = ''; ui.pfmq = ''; ui.pfbq = ''; ui.pfbs = 'all'; pgReset('pfbk'); ui.pfiq = ''; ui.pfis = 'all'; pgReset('pfinv'); pgReset('pfact'); render(); window.scrollTo(0, 0); } break;
    case 'mgFull': { const i = ui.drawer && ui.drawer.id; ui.drawer = null; if (member(i)) { ui.tab = 'members'; ui.profile = i; ui.modal = null; render(); window.scrollTo(0, 0); } else render(); break; }
    case 'pfTab': { const bar = document.querySelector('.pv-tabs'), top0 = bar ? bar.getBoundingClientRect().top : 0; ui.pfTab = id; render(); const nb = document.querySelector('.pv-tabs'); if (nb) window.scrollBy(0, nb.getBoundingClientRect().top - top0); break; }
    case 'pfmClear': ui.pfmq = ''; render(); { const i = document.querySelector('#pfmq'); if (i) i.focus(); } break;
    case 'pfEdit': if (!can('member.edit') || !ui.profile) break; ui.drawer = null; ui.em = null; ui.modal = { type: 'memEdit', id: ui.profile }; render(); break;
    case 'emPhotoDel': emCapture(); if (ui.em) ui.em.photo = null; render(); break;
    case 'pfActCsv': { const m = member(id); if (!m) break; const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"', rows = [['When', 'Type', 'Event', 'Detail']].concat(pfEvents(m, pfStats(m)).map(e => [e.t, e.k, e.h, e.s])); downloadBlob(new Blob([rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv' }), 'activity-' + m.id + '.csv'); toast('Activity downloaded.'); break; }
    case 'pfBack': ui.profile = null; render(); window.scrollTo(0, 0); break;
    case 'receipt': openModal('receipt', id); break;
    case 'cwk': ui.cpage = 1; ui.cwk = +id === 0 ? mondayOf(TODAY) : addDays(cwk(), 7 * +id); render(); break;
    case 'cSel': { const sel = csel(); sel[id] = !sel[id]; if (!sel[id]) delete sel[id]; $('#cbody').innerHTML = classBody(); csSync(); const e = document.querySelector('#cbody td[data-id="' + id + '"] input'); if (e) e.focus(); break; }
    case 'cSelAll': { const sel = csel(), per = ui.cper || 10, pg = classList().slice((ui.cpage - 1) * per, (ui.cpage - 1) * per + per), all = pg.length && pg.every(x => sel[x.id]); pg.forEach(x => { if (all) delete sel[x.id]; else sel[x.id] = true; }); $('#cbody').innerHTML = classBody(); csSync(); break; }
    case 'cSelCancelAsk': { if (!can('class.manage')) return toast(RBAC.needAction('class.manage'), 'err'); if (!cselLive().length) return toast('The selected classes are already cancelled or completed.', 'err'); ui.cancelReason = ''; ui.cancelCode = CANCEL_REASONS[0]; ui.modal = { type: 'cancelClasses', id: '' }; render(); break; }
    case 'cancelBulkGo': { if (!can('class.manage')) return; const L = cselLive(); if (!L.length) { ui.modal = null; render(); return; } const code = CANCEL_REASONS.includes(ui.cancelCode) ? ui.cancelCode : CANCEL_REASONS[0], note = (ui.cancelReason || '').trim(); if (code === 'Other' && !note) return toast('Please describe the reason for cancelling.', 'err'); const why = code === 'Other' ? note : code + (note ? ' \u2014 ' + note : ''); L.forEach(x => doCancel(x, code, why)); ui.csel = {}; toast(L.length + ' class' + (L.length === 1 ? '' : 'es') + ' cancelled.', 'info'); ui.modal = null; render(); break; }
    case 'cSelClear': ui.csel = {}; $('#cbody').innerHTML = classBody(); break;
    case 'cchip': ui.cchip = id; ui.cpage = 1; render(); break;
    case 'pview': ui.pview = id; render(); break;
    case 'plShow': ui.plPage = id; ui.modal = null; ui.drawer = null; render(); window.scrollTo(0, 0); break;
    case 'plBack': ui.plPage = null; render(); window.scrollTo(0, 0); break;
    case 'plSel': { const sel = plsel(); sel[id] = !sel[id]; if (!sel[id]) delete sel[id]; pgRefresh('plans'); break; }
    case 'plSelAll': { const sel = plsel(), pg = pgSlice('plans', planList()).list, all = pg.length && pg.every(t => sel[t.name]); pg.forEach(t => { if (all) delete sel[t.name]; else sel[t.name] = true; }); pgRefresh('plans'); break; }
    case 'plSelDelAsk': { if (!can('plan.manage')) return toast(RBAC.needAction('plan.manage'), 'err'); if (!plDeletable().length) return toast('None of the selected plans can be deleted.', 'err'); openModal('delPlans'); break; }
    case 'plansDel': { if (!can('plan.manage')) return; const list = plDeletable(); if (!list.length) return; const names = new Set(list.map(t => t.name)); S.tiers = S.tiers.filter(t => !names.has(t.name)); ui.plsel = {}; ui.modal = null; notify('plan', list.length + ' plans deleted', list.map(t => t.name).join(', ')); toast(list.length + ' plan' + (list.length === 1 ? '' : 's') + ' deleted.'); render(); break; }
    case 'cview': ui.cview = id; ui.cpage = 1; ui.cmenu = false; render(); break;
    case 'cMenu': ui.cmenu = !ui.cmenu; $('#cbody').innerHTML = classBody(); break;
    case 'cPer': ui.cper = +id; ui.cpage = 1; ui.cmenu = false; $('#cbody').innerHTML = classBody(); break;
    case 'cPg': { const per = ui.cper || 10, count = Math.max(1, Math.ceil(classList().length / per)); ui.cpage = id === 'first' ? 1 : id === 'prev' ? Math.max(1, (ui.cpage || 1) - 1) : id === 'next' ? Math.min(count, (ui.cpage || 1) + 1) : count; $('#cbody').innerHTML = classBody(); const t = $('#cbody'); if (t && t.scrollIntoView) t.scrollIntoView({ block: 'nearest' }); break; }
    case 'classEdit': { if (!can('class.manage')) return; const x = session(id); if (!x) return; const st = sStatus(x)[0]; if (st === 'CANCELLED_BY_CLUB' || st === 'COMPLETED') return toast('Only upcoming or in-progress classes can be edited.', 'info'); const bid = roomBranch(x.loc) || primaryBranch().id; ui.modal = null; ui.cf = { editId: x.id, branch: bid, title: x.title, type: x.type, coach: x.coach, date: x.date, endDate: x.date, start: x.time, end: sEnd(x), room: x.loc, cap: String(x.cap), recur: false, days: [1, 3, 5], weeks: '4', plans: (x.plans && x.plans.length ? x.plans : S.tiers.filter(t => tierAt(t, bid)).map(t => t.name)).slice() }; ui.drawer = { type: 'class' }; ui.dfocus = true; render(); break; }
    case 'shiftXls': { if (!RBAC.tabAllowed(S.role, 'shift')) return; const name = 'shift-report_' + [...new Set(periodRange())].join('_') + '.xlsx'; downloadBlob(xlsxBook(shiftSheets()), name); audit('Payments', 'Report exported', 'Shift report to Excel \u00b7 ' + name); toast('Excel report downloaded: ' + name, 'ok'); break; }
    case 'roseSel': ui.roseSel = id || null; render(); break;
    case 'repXls': { const inc = id === 'income'; if (inc ? !RBAC.tabAllowed(S.role, 'receipts') : !RBAC.tabAllowed(S.role, 'memreport')) return; const [a, b] = periodRange(), name = inc ? 'income-report_' + (can('receipts.all') ? a + '_to_' + b : TODAY) + '.xlsx' : 'member-report_' + TODAY + '.xlsx'; downloadBlob(xlsxBook(inc ? incomeSheets() : memReportSheets()), name); audit(inc ? 'Payments' : 'Members', 'Report exported', (inc ? 'Income' : 'Member') + ' report to Excel \u00b7 ' + name); toast('Excel report downloaded: ' + name, 'ok'); break; }
    case 'classNew': if (can('class.manage')) { ui.modal = null; ui.cf = applyClassSample(blankClass()); ui.drawer = { type: 'class' }; ui.dfocus = true; render(); } break;
    case 'cfType': ui.cf.type = id; if (id === 'Court') { const ok = S.tiers.filter(t => t.courts).map(t => t.name); ui.cf.plans = ui.cf.plans.filter(p => ok.includes(p)); if (!ui.cf.plans.length) ui.cf.plans = ok; ui.cf.cap = '4'; } rerenderDrawer(); break;
    case 'cfPlan': { const p = ui.cf.plans, i = p.indexOf(id); if (i >= 0) p.splice(i, 1); else p.push(id); rerenderDrawer(); break; }
    case 'cfDay': { const d = ui.cf.days, i = d.indexOf(+id); if (i >= 0) d.splice(i, 1); else d.push(+id); rerenderDrawer(); break; }
    case 'cfRecur': ui.cf.recur = !ui.cf.recur; ui.cf.endDate = ui.cf.recur ? addDays(ui.cf.date, 27) : ui.cf.date; rerenderDrawer(); break;
    case 'subAsk': if (can('class.manage')) { ui.subCoach = ''; ui.subQ = ''; ui.subAvail = false; ui.modal = { type: 'sub', id }; render(); } break;
    case 'subPick': ui.subCoach = id; render(); break;
    case 'bkPick': { const s = ui.modal && ui.modal.type === 'book' ? session(ui.modal.id) : null; if (!s) break; const sel = ui.bkSel || (ui.bkSel = []), i = sel.indexOf(id); if (i >= 0) sel.splice(i, 1); else if (sel.length < bkLeft(s)) sel.push(id); else toast(`Only ${bkLeft(s)} spot(s) left in ${s.title}.`, 'err'); const L = $('#bkList'), y = L ? L.scrollTop : 0; if (L) { L.innerHTML = bkRows(s); L.scrollTop = y; } if ($('#bkFoot')) $('#bkFoot').innerHTML = bkFoot(s); const e = document.querySelector('.modal [data-err]'); if (e) e.textContent = ''; break; }
    case 'subGo': { if (!can('class.manage')) return; const s = session(id), nc = ui.subCoach; if (!s || !nc) return; const old = s.coach; if (!s.subFor) s.subFor = old; s.coach = nc; audit('Classes', 'Coach substituted', s.title + ' \u00b7 ' + show(s.date) + ' ' + s.time + ' \u00b7 ' + old + ' to ' + nc, null, ['-coach: ' + old, '+coach: ' + nc]); S.notifs.unshift({ id: 'N' + (S.seq.notif++), type: 'class', title: 'Substitute coach assigned', body: s.title + ' \u00b7 ' + show(s.date) + ' ' + s.time + '\u2013' + sEnd(s) + ' \u00b7 ' + s.loc + ' \u00b7 Coach ' + nc + ' \u00b7 Replaces ' + old, branch: roomBranch(s.loc), mid: '', coach: nc, from: old, t: new Date().toISOString(), read: false }); S.notifs = S.notifs.slice(0, 60); toast(nc + ' now teaches ' + s.title + '.'); ui.modal = null; render(); break; }
    case 'cancelAsk': if (can('class.manage')) { ui.cancelReason = ''; ui.cancelCode = CANCEL_REASONS[0]; ui.modal = { type: 'cancelClass', id }; render(); } break;
    case 'cancelGo': { if (!can('class.manage')) return; const s = session(id); if (!s) return; const code = CANCEL_REASONS.includes(ui.cancelCode) ? ui.cancelCode : CANCEL_REASONS[0], note = (ui.cancelReason || '').trim(); if (code === 'Other' && !note) return toast('Please describe the reason for cancelling.', 'err'); const why = code === 'Other' ? note : code + (note ? ' \u2014 ' + note : ''); doCancel(s, code, why); toast(s.title + ' cancelled.', 'info'); ui.modal = null; render(); break; }
    case 'book': { const s = session(id); if (s.cancelled) return toast(`${s.title} is cancelled.`, 'err'); if (s.booked.length >= s.cap) return toast(`${s.title} is full (${s.cap}/${s.cap}).`, 'err'); if (can('booking.create')) { ui.bkSel = []; ui.bkQ = ''; openModal('book', id); } break; }
    case 'roster': if (can('roster.view')) { ui.modal = null; ui.attId = null; ui.rosterId = id; ui.rq = ''; ui.rsort = null; ui.rkEdit = null; pgReset('roster'); pgState('roster').menu = false; if (RBAC.tabAllowed(S.role, 'bookings')) ui.tab = 'bookings'; render(); window.scrollTo(0, 0); } break;
    case 'attList': if (can('roster.view')) { ui.modal = null; ui.rosterId = null; ui.attId = id; ui.atq = ''; if (RBAC.tabAllowed(S.role, 'bookings')) ui.tab = 'bookings'; render(); window.scrollTo(0, 0); } break;
    case 'attendCell': { if (!can('attendance.mark')) return toast(RBAC.needAction('attendance.mark'), 'err'); const [sid, mid] = id.split('|'), x = session(sid); if (!x || x.cancelled || x.date > TODAY || !x.booked.includes(mid)) return; const v = x.att[mid]; if (!v) x.att[mid] = 'present'; else if (v === 'present') x.att[mid] = 'noshow'; else delete x.att[mid]; save(); attRefresh(); break; }
    case 'rosterBack': ui.rosterId = null; ui.attId = null; render(); window.scrollTo(0, 0); break;
    case 'ptab': ui.ptab = id; ui.plPage = null; render(); break;
    case 'mtab': if (id === 'requests' && !can('freeze.approve')) break; ui.mtab = id; render(); break;
    
    case 'memSample': if (can('member.import')) memSampleXlsx(); break;
    case 'memSel': { const sel = memSel(); sel[id] = !sel[id]; if (!sel[id]) delete sel[id]; memRefresh(); break; }
    case 'memSelAll': { const sel = memSel(), pg = pgSlice('members', memList()).list, all = pg.length && pg.every(m => sel[m.id]); pg.forEach(m => { if (all) delete sel[m.id]; else sel[m.id] = true; }); memRefresh(); break; }
    case 'rsort': { const cur = ui.rsort || { k: 'n', dir: 1 }; ui.rsort = { k: id, dir: cur.k === id ? -cur.dir : 1 }; pgReset('roster'); rosRefresh(); break; }
    case 'rkEdit': { if (!can('attendance.mark')) return; ui.rkEdit = id; rosRefresh(); const inp = $('#rkIn'); if (inp) { inp.focus(); inp.select(); } break; }
    case 'msort': { const cur = ui.msort || { k: 'new', dir: -1 }; ui.msort = { k: id, dir: cur.k === id ? -cur.dir : 1 }; pgReset('members'); memRefresh(); break; }
    case 'memDelSelAsk': if (!can('member.delete')) return toast(RBAC.needAction('member.delete'), 'err'); if (memSelN()) openModal('delMembers', ''); break;
    case 'memDelSel': { if (!can('member.delete')) return; const sel = memSel(), ids = S.members.filter(x => sel[x.id]).map(x => x.id); if (!ids.length) { ui.modal = null; render(); return; } const gone = [...new Set(ids.concat(...ids.map(i => deps(i).map(k => k.id))))], names = S.members.filter(x => ids.includes(x.id)).map(x => x.name); S.members = S.members.filter(x => !gone.includes(x.id)); S.freezes = S.freezes.filter(f => !gone.includes(f.memberId)); S.sessions.forEach(x => { x.booked = x.booked.filter(b => !gone.includes(b)); gone.forEach(g => delete x.att[g]); }); purgeMembers(gone); ui.msel = {}; audit('Members', ids.length + ' members deleted', names.slice(0, 4).join(', ') + (names.length > 4 ? ' +' + (names.length - 4) : '') + (gone.length > ids.length ? ' \u00b7 +' + (gone.length - ids.length) + ' dependents' : ''), null, ids.map(i => '-member: ' + i)); toast(ids.length + ' member' + (ids.length === 1 ? '' : 's') + ' deleted.', 'info'); ui.modal = null; render(); break; }
    case 'per': ui.rng = id; if (id === 'custom' && !ui.pfrom) { ui.pfrom = addDays(TODAY, -6); ui.pto = TODAY; } pgReset('shift'); render(); break;
    case 'utab': ui.utab = id; render(); break;
    case 'lgDel': { const box = el.closest('[data-lg]'); if (box) lgSet(box, ''); break; }
    case 'uview': ui.uview = id; render(); break;
    case 'uSel': { const sel = usel(); sel[id] = !sel[id]; if (!sel[id]) delete sel[id]; $('#ubody').innerHTML = usersBody(); usSync(); const e = document.querySelector('#ubody [data-act="uSel"][data-id="' + id + '"] , #ubody input[data-act="uSel"][data-id="' + id + '"]'); if (e && e.focus) e.focus(); break; }
    case 'uTog': {
      if (!can('user.manage')) return toast(RBAC.needAction('user.manage'), 'err'); const u = S.users.find(x => x.id === id); if (!u) return;
      if (userSelf(u)) return toast('You cannot disable your own account.', 'err');
      if (u.status === 'ACTIVE') { if (u.role === 'admin' && adminsActive().length <= 1) return toast('At least one active Admin must remain.', 'err'); u.status = 'DISABLED'; } else u.status = 'ACTIVE';
      audit('Access', u.status === 'ACTIVE' ? 'User activated' : 'User disabled', u.name); notify('user', u.status === 'ACTIVE' ? 'User activated' : 'User disabled', u.name + ' (' + RBAC.ROLES[u.role].label + ')'); toast(u.name + (u.status === 'ACTIVE' ? ' activated.' : ' disabled.'), 'info'); render(); break;
    }
    case 'pSel': { const sel = psel(); sel[id] = !sel[id]; if (!sel[id]) delete sel[id]; $('#pbody').innerHTML = promoBody(); document.querySelectorAll('#pbody input[data-ind]').forEach(i => { i.indeterminate = i.dataset.ind === '1'; }); const e = document.querySelector('#pbody input[data-act="pSel"][data-id="' + id + '"]'); if (e) e.focus(); break; }
    case 'pSelAll': { const sel = psel(), pg = pgSlice('promos', promoList()).list, all = pg.length && pg.every(p => sel[pkey(p)]); pg.forEach(p => { if (all) delete sel[pkey(p)]; else sel[pkey(p)] = true; }); $('#pbody').innerHTML = promoBody(); document.querySelectorAll('#pbody input[data-ind]').forEach(i => { i.indeterminate = i.dataset.ind === '1'; }); break; }
    case 'pSelDelAsk': { if (!can('promo.manage')) return toast(RBAC.needAction('promo.manage'), 'err'); if (!pselItems().length) return; openModal('delPromos'); break; }
    case 'promosDel': {
      if (!can('promo.manage')) return; const items = pselItems(); if (!items.length) return;
      const codes = new Set(items.filter(p => !p.__d).map(p => p.id)), discs = new Set(items.filter(p => p.__d).map(p => p.id));
      S.promos = S.promos.filter(x => !codes.has(x.id)); S.settings.extDiscounts = S.settings.extDiscounts.filter(x => !discs.has(x.id)); if (ui.ob && discs.has(ui.ob.disc)) ui.ob.disc = 'none';
      ui.psel = {}; ui.modal = null; notify('promo', items.length + ' promotions deleted', items.map(p => p.name).join(', ')); toast(items.length + ' promotion' + (items.length === 1 ? '' : 's') + ' deleted.', 'info'); render(); break;
    }
    case 'uSelAll': { const sel = usel(), pg = pgSlice('users', userList()).list, all = pg.length && pg.every(u => sel[u.id]); pg.forEach(u => { if (all) delete sel[u.id]; else sel[u.id] = true; }); $('#ubody').innerHTML = usersBody(); usSync(); break; }
    case 'uSelDelAsk': { if (!can('user.manage')) return toast(RBAC.needAction('user.manage'), 'err'); if (!uDeletable().length) return toast('None of the selected users can be deleted.', 'err'); openModal('delUsers'); break; }
    case 'usersDel': {
      if (!can('user.manage')) return; const list = uDeletable(); if (!list.length) return;
      const ids = new Set(list.map(u => u.id)); S.users = S.users.filter(x => !ids.has(x.id)); ui.usel = {}; ui.modal = null; ui.drawer = null;
      notify('user', list.length + ' users deleted', list.map(u => u.name).join(', ')); toast(list.length + ' user' + (list.length === 1 ? '' : 's') + ' deleted.'); render(); break;
    }
    case 'shSort': { const cur = shiftSort(); ui.shSort = { k: id, dir: cur.k === id ? -cur.dir : (id === 'at' || id === 'total' ? -1 : 1) }; pgReset('shift'); pgRefresh('shift'); break; }
    case 'asort': { const cur = ui.asort || { k: 'at', dir: -1 }; ui.asort = { k: id, dir: cur.k === id ? -cur.dir : (id === 'at' ? -1 : 1) }; pgReset('audit'); pgRefresh('audit'); break; }
    case 'pgMenu': { const k = el.dataset.k, st = pgState(k); st.menu = !st.menu; pgRefresh(k); break; }
    case 'pgPer': { const k = el.dataset.k, st = pgState(k); st.per = +id; st.page = 1; st.menu = false; pgRefresh(k); break; }
    case 'pgGo': { const k = el.dataset.k, p = pgSlice(k, pgList(k)), st = p.st; st.page = id === 'first' ? 1 : id === 'prev' ? Math.max(1, st.page - 1) : id === 'next' ? Math.min(p.count, st.page + 1) : p.count; pgRefresh(k); break; }
    case 'auditCsv': { const q = v => '"' + String(v).replace(/"/g, '""') + '"', rows = [['When', 'Actor', 'Role', 'Category', 'Action', 'Details'], ...auditList().map(e => [e.at, e.actor, e.role, e.cat, e.title, e.body])];
      try { const url = URL.createObjectURL(new Blob([rows.map(r => r.map(q).join(',')).join('\n')], { type: 'text/csv' })), a2 = document.createElement('a'); a2.href = url; a2.download = 'audit-log.csv'; document.body.appendChild(a2); a2.click(); a2.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); toast('Exported ' + (rows.length - 1) + ' events.'); } catch (e) { toast('Export is not available in this browser.', 'err'); } break; }
    case 'pt': { if (!can('user.manage')) return toast(RBAC.needAction('user.manage'), 'err'); const [role, key] = id.split('|'), [kind, pid] = key.split(':'), d = permDraft(); if (!d[role]) return;
      if (kind === 'tab' && RBAC.LOCKED_TABS.includes(pid)) return; const list = kind === 'tab' ? d[role].tabs : d[role].actions, i = list.indexOf(pid); if (i >= 0) list.splice(i, 1); else list.push(pid); render(); { const kb = document.querySelector('input[data-act="pt"][data-id="' + id + '"]'); if (kb && ev.detail === 0) kb.focus(); } break; }
    case 'permSave': { if (!can('user.manage') || !permDirty()) return; const before = RBAC.snapshot(), d = ui.perm; RBAC.apply(d); S.perms = RBAC.snapshot();
      let n = 0; RBAC.EDITABLE.forEach(r => { const a = new Set([...before[r].tabs.map(x => 't' + x), ...before[r].actions]), b = new Set([...S.perms[r].tabs.map(x => 't' + x), ...S.perms[r].actions]); n += [...a].filter(x => !b.has(x)).length + [...b].filter(x => !a.has(x)).length; });
      notify('user', 'Permissions updated', n + ' change' + (n === 1 ? '' : 's') + ' applied to Front Desk / Coach'); ui.perm = null; toast('Permissions saved and applied.'); render(); break; }
    case 'permDiscard': ui.perm = null; render(); break;
    case 'permDefaults': if (can('user.manage')) { ui.perm = RBAC.clone(RBAC.DEFAULTS); render(); } break;
    case 'brRoomAdd': { const box = $('#brRooms'); if (box) { box.insertAdjacentHTML('beforeend', brRoomRow()); const r = box.lastElementChild.querySelector('.rr-nm'); if (r) r.focus(); } break; }
    case 'brRoomDel': { const r = el.closest('[data-rrow]'); if (r) r.remove(); break; }
    case 'bSel': { const sel = bsel(); sel[id] = !sel[id]; if (!sel[id]) delete sel[id]; pgRefresh('branches'); const e = document.querySelector('#bbody input[data-act="bSel"][data-id="' + id + '"]'); if (e && e.focus) e.focus(); break; }
    case 'bSelAll': { const sel = bsel(), pg = pgSlice('branches', branchList()).list, all = pg.length && pg.every(b => sel[b.id]); pg.forEach(b => { if (all) delete sel[b.id]; else sel[b.id] = true; }); pgRefresh('branches'); break; }
    case 'bSelDelAsk': { if (!can('club.manage')) return toast(RBAC.needAction('club.manage'), 'err'); if (!bDeletable().length) return toast('None of the selected branches can be deleted. The primary branch, and branches still in use, are protected.', 'err'); openModal('delBranches'); break; }
    case 'branchesDel': { if (!can('club.manage')) return; const list = bDeletable(); if (!list.length) return; const ids = new Set(list.map(b => b.id)); S.branches = S.branches.filter(x => !ids.has(x.id)); ui.bsel = {}; notify('user', list.length + ' branches deleted', list.map(b => b.name).join(', ')); toast(list.length + ' branch' + (list.length === 1 ? '' : 'es') + ' deleted.'); ui.modal = null; render(); break; }
    case 'rSel': { const sel = rsel(); sel[id] = !sel[id]; if (!sel[id]) delete sel[id]; pgRefresh('rooms'); const e = document.querySelector('#rmbody input[data-act="rSel"][data-id="' + id + '"]'); if (e && e.focus) e.focus(); break; }
    case 'rSelAll': { const sel = rsel(), pg = pgSlice('rooms', roomList()).list, all = pg.length && pg.every(r => sel[r.id]); pg.forEach(r => { if (all) delete sel[r.id]; else sel[r.id] = true; }); pgRefresh('rooms'); break; }
    case 'rSelDelAsk': { if (!can('club.manage')) return toast(RBAC.needAction('club.manage'), 'err'); if (!rDeletable().length) return toast('None of the selected rooms can be deleted. Rooms with class sessions are protected.', 'err'); openModal('delRooms'); break; }
    case 'roomsDel': { if (!can('club.manage')) return; const b = S.branches.find(x => x.id === ui.brPage), list = rDeletable(); if (!b || !list.length) return; const ids = new Set(list.map(r => r.id)); b.rooms = b.rooms.filter(r => !ids.has(r.id)); ui.rsel = {}; audit('Club', 'Rooms deleted', list.length + ' room' + (list.length === 1 ? '' : 's') + ' \u00b7 ' + b.name); toast(list.length + ' room' + (list.length === 1 ? '' : 's') + ' deleted.'); ui.modal = null; render(); break; }
    case 'brTog': ui.brCol = Object.assign({}, ui.brCol, { [id]: !(ui.brCol || {})[id] }); render(); break;
    case 'brNew': if (can('club.manage')) { ui.modal = null; ui.drawer = { type: 'branch', id: '' }; ui.dfocus = true; render(); } break;
    case 'brRooms': ui.modal = null; ui.drawer = null; ui.brPage = id; ui.rmq = ''; ui.rmst = 'all'; ui.rsel = {}; pgReset('rooms'); render(); window.scrollTo(0, 0); break;
    case 'brBack': ui.brPage = null; render(); window.scrollTo(0, 0); break;
    case 'brEdit': if (can('club.manage')) { ui.modal = null; ui.drawer = { type: 'branch', id }; ui.dfocus = true; render(); } break;
    case 'brDelAsk': { const b = S.branches.find(x => x.id === id); if (!can('club.manage')) return toast(RBAC.needAction('club.manage'), 'err'); if (!b || b.primary || S.branches.length <= 1) return toast(b && b.primary ? 'The primary branch can\u2019t be deleted. Set another branch as primary first.' : 'At least one branch is required.', 'err'); { const u = branchUse(id); if (u) return toast(u, 'err'); } openModal('delClub', 'b:' + id); break; }
    case 'brPrimary': { if (!can('club.manage')) return toast(RBAC.needAction('club.manage'), 'err'); const b = S.branches.find(x => x.id === id); if (!b || b.primary) return; setPrimary(b); toast(b.name + ' is now the primary branch.'); render(); break; }
    case 'brDel': { if (!can('club.manage')) return; const b = S.branches.find(x => x.id === id); if (!b || b.primary) { ui.modal = null; render(); return; } { const u = branchUse(id); if (u) { ui.modal = null; render(); return toast(u, 'err'); } } S.branches = S.branches.filter(x => x.id !== id); notify('user', 'Branch deleted', b.name); ui.modal = null; render(); break; }
    case 'rmNew': if (can('club.manage')) { ui.modal = null; ui.drawer = { type: 'room', id: (id || '') + '|' }; ui.dfocus = true; render(); } break;
    case 'rmEdit': if (can('club.manage')) { ui.modal = null; ui.drawer = { type: 'room', id }; ui.dfocus = true; render(); } break;
    case 'rmDelAsk': if (!can('club.manage')) { toast(RBAC.needAction('club.manage'), 'err'); break; } { const [bq, rq] = id.split('|'), rm = ((S.branches.find(x => x.id === bq) || { rooms: [] }).rooms.find(x => x.id === rq)) || null, u = rm ? roomUse(rm.name) : ''; if (u) { toast(u, 'err'); break; } } openModal('delClub', 'r:' + id); break;
    case 'rmDel': { if (!can('club.manage')) return; const [bid, rid] = id.split('|'), b = S.branches.find(x => x.id === bid); if (b) { const r = b.rooms.find(x => x.id === rid); { const u = r ? roomUse(r.name) : ''; if (u) { ui.modal = null; render(); return toast(u, 'err'); } } b.rooms = b.rooms.filter(x => x.id !== rid); if (r) notify('user', 'Room deleted', r.name + ' \u00b7 ' + b.name); } ui.modal = null; render(); break; }
    case 'bnone': break;
    case 'brOpenTog': { if (!can('club.manage')) return; const b = S.branches.find(x => x.id === id); if (!b) break; b.open = !b.open; audit('Club', b.open ? 'Branch opened' : 'Branch closed', b.name, null, ['-open: ' + !b.open, '+open: ' + b.open]); toast(b.name + (b.open ? ' is now open.' : ' is now closed.')); render(); break; }
    case 'rmTog': { if (!can('club.manage')) return; const [bid, rid] = id.split('|'), r = (S.branches.find(x => x.id === bid) || { rooms: [] }).rooms.find(x => x.id === rid); if (r) { r.state = r.state === 'maintenance' ? 'active' : 'maintenance'; audit('Club', r.state === 'maintenance' ? 'Room set to Maintenance' : 'Room set to Active', r.name, null, ['-state: ' + (r.state === 'maintenance' ? 'active' : 'maintenance'), '+state: ' + r.state]); toast(r.name + ' set to ' + (r.state === 'maintenance' ? 'Maintenance.' : 'Active.')); render(); } break; }
    case 'planTog': { if (!can('plan.manage')) return; const t = tier(id); if (!t) break; if (planOn(t) && S.tiers.filter(planOn).length <= 1) { toast('At least one plan must stay active.', 'err'); render(); break; } t.active = !planOn(t); audit('Plans & promos', t.active ? 'Plan turned on' : 'Plan turned off', t.name, null, ['-active: ' + !t.active, '+active: ' + t.active]); toast(t.name + (t.active ? ' is active \u2014 available at checkout.' : ' is inactive \u2014 hidden from checkout.'), 'info'); render(); break; }
    case 'plActive': { const l = $('#plActLbl'); if (l) l.textContent = el.checked ? 'Active' : 'Inactive'; break; }
    case 'planNew': if (can('plan.manage')) { ui.modal = null; ui.drawer = { type: 'plan', id: '' }; ui.dfocus = true; render(); } break;
    case 'planEdit': if (can('plan.manage')) { ui.modal = null; ui.drawer = { type: 'plan', id }; ui.dfocus = true; render(); } break;
    case 'planDelAsk': { if (!can('plan.manage')) return toast(RBAC.needAction('plan.manage'), 'err'); if (planUse(id) || planPromos(id) || S.tiers.length <= 1) return toast('This plan is in use and cannot be deleted.', 'err'); openModal('delPlan', id); break; }
    case 'planDel': { if (!can('plan.manage')) return; const t = tier(id); if (!t || planUse(id) || planPromos(id) || S.tiers.length <= 1) { ui.modal = null; render(); return toast('This plan is in use and cannot be deleted.', 'err'); }
      S.tiers = S.tiers.filter(x => x.name !== id); notify('plan', 'Plan deleted', id); ui.modal = null; render(); break; }
    case 'newKind': {
      if (!can('promo.manage')) return;
      const box = el.closest('aside'), f = box.querySelector('form[data-form=promo]');
      el.closest('[data-seg]').querySelectorAll('button').forEach(x => { const on = x === el; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      f.dataset.kind = id;
      if (id !== 'code') f.querySelectorAll('.seg2.unit button').forEach(x => { const on = x.dataset.id === id; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      f.elements.type.value = id === 'code' ? (f.querySelector('.seg2.unit button.on') || { dataset: { id: 'percent' } }).dataset.id : id;
      f.querySelector('#prValLbl').textContent = f.elements.type.value === 'percent' ? 'Discount (%)' : 'Discount ($)';
      box.querySelector('h2').textContent = 'New Promotion';
      break; }
    case 'prType': case 'prTerm': { const g = el.closest('[data-seg]'), nm = g.dataset.seg; g.querySelectorAll('button').forEach(b => { const on = b === el; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); g.parentElement.querySelector('input[name=' + nm + ']').value = id;
      if (a === 'prType') { const fm = el.closest('form'); if (fm.dataset.kind && fm.dataset.kind !== 'code') { fm.dataset.kind = id; fm.closest('aside').querySelectorAll('[data-seg=kind] button').forEach(x => { const on = x.dataset.id === id; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); } const l = fm.querySelector('#prValLbl'); if (l) l.textContent = id === 'percent' ? 'Discount (%)' : 'Discount ($)'; } break; }
    case 'prPlan': { const box = el.closest('.chips'), set = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-checked', on); b.innerHTML = (on ? ico('tick') : '') + esc(b.dataset.id === '__all' ? 'All plans' : b.dataset.id); };
      const all = box.querySelector('[data-id="__all"]'), plans = [...box.querySelectorAll('.chipx:not(.all)')];
      if (id === '__all') { plans.forEach(b => set(b, false)); set(all, true); }
      else { set(el, !el.classList.contains('on')); set(all, !plans.some(b => b.classList.contains('on'))); } break; }
    case 'prScope': { const g = el.closest('[data-seg]'), fm = el.closest('form'); g.querySelectorAll('button').forEach(b => { const on = b === el; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); fm.dataset.scope = id; fm.elements.scope.value = id; break; }
    case 'catNew': {
      if (!can('promo.manage')) return toast(RBAC.needAction('promo.manage'), 'err');
      $('#modalRoot').innerHTML = `<div class="scrim" data-act="catClose"></div><form class="modal cat-modal" data-form="newcat" role="dialog" aria-modal="true" aria-label="New category" autocomplete="off"><div class="modal-head"><div><h2>New category</h2><p class="muted sm">Group checkout discounts, for example Staff / employee.</p></div><button type="button" class="icon-btn" data-act="catClose" aria-label="Close">${ico('x')}</button></div><div class="modal-body"><label>Category name *<input type="text" name="name" maxlength="30" placeholder="e.g. Staff / employee" autocomplete="off"></label><p class="err" data-err></p></div><div class="ad-foot"><button type="button" class="btn" data-act="catClose">Cancel</button><button type="submit" class="btn primary">${ico('plus')}Create category</button></div></form>`;
      const i = $('#modalRoot .cat-modal input[name=name]'); if (i) i.focus(); break;
    }
    case 'catClose': $('#modalRoot').innerHTML = ''; break;
    case 'entLbl': { const row = el.closest('.ent-row'); row.classList.add('open'); const n = row.querySelector('.ent-note'); if (n) n.focus(); break; }
    case 'entNew': { if (!can('plan.manage')) return toast(RBAC.needAction('plan.manage'), 'err'); const row = el.closest('form').querySelector('.ent-add'); row.hidden = !row.hidden; if (!row.hidden) row.querySelector('input').focus(); break; }
    case 'entAdd': { if (!can('plan.manage')) return; const fm = el.closest('form'), inp = fm.querySelector('#entName'), name = inp.value.trim().replace(/\s+/g, ' ');
      const box0 = fm.querySelector('.ent-rows'), isNewPlan = !!(box0 && box0.dataset.new), pick = fm.querySelector('#entPick'), pk = pick ? pick.value : '';
      if (isNewPlan && !name && pk) { const pf = FAC.find(x => x.k === pk); if (!pf) return; if (box0.querySelector('.ent-row[data-fac="' + pk + '"]')) return err(fm, pf.n + ' is already added.'); const tm = document.createElement('div'); tm.innerHTML = entRow({ ent: { [pk]: { mode: 'none' } } }, pf, true); box0.appendChild(tm.firstElementChild); const po = pick.querySelector('option[value="' + pk + '"]'); if (po) po.disabled = true; pick.value = ''; err(fm, ''); break; }
      if (!name) return err(fm, isNewPlan ? 'Choose an entitlement or type a new name.' : 'Enter an entitlement name.');
      { const ce = catCheck(name); if (ce) return err(fm, ce); }
      S.seq.fac = (S.seq.fac || 0) + 1; const f = { k: 'x' + S.seq.fac, n: name, label: name, door: name, how: 'Custom entitlement check', custom: true };
      FAC.push(f); DOORS.push(f.door); FACILITIES.push(f.n); S.settings.customFac = S.settings.customFac || []; S.settings.customFac.push(f);
      S.hours.zones[f.k] = { follow: true, open: '06:00', close: '21:00', days: [0, 1, 2, 3, 4, 5, 6] };
      const box = fm.querySelector('.ent-rows'), tmp = document.createElement('div'); tmp.innerHTML = entRow({ ent: { [f.k]: { mode: 'none' } } }, f, isNewPlan); box.appendChild(tmp.firstElementChild); if (isNewPlan) { if (pick) { const o = document.createElement('option'); o.value = f.k; o.textContent = f.n; o.disabled = true; pick.appendChild(o); } }
      inp.value = ''; fm.querySelector('.ent-add').hidden = true; err(fm, ''); audit('Plans & promos', 'Access entitlement added', name); save(); toast('Entitlement added: ' + name, 'ok'); break; }
    case 'entCatEdit': { if (!can('plan.manage')) return; ui.entEdit = id; ui.entAsk = ''; render(); break; }
    case 'entCatCancel': ui.entEdit = ''; render(); break;
    case 'entCatDel': { if (!can('plan.manage')) return; const f = FAC.find(x => x.k === id && x.custom); if (!f) return; if (catUses(id).length) return toast(f.n + ' is still used by a plan.', 'err'); const key = 'del' + id; if (ui.entAsk !== key) { ui.entAsk = key; render(); break; } ui.entAsk = '';
      FAC.splice(FAC.indexOf(f), 1); const di = DOORS.indexOf(f.door); if (di >= 0) DOORS.splice(di, 1); const fi = FACILITIES.indexOf(f.n); if (fi >= 0) FACILITIES.splice(fi, 1);
      S.settings.customFac = (S.settings.customFac || []).filter(x => x.k !== id); delete S.hours.zones[id]; S.tiers.forEach(t => { if (t.ent) delete t.ent[id]; }); S.members.forEach(m => { if (m.access) m.access = m.access.filter(x => x !== f.n); });
      audit('Plans & promos', 'Access entitlement removed', f.n, null, ['-entitlement: ' + f.n]); save(); toast('Entitlement removed: ' + f.n, 'info'); render(); break; }
    case 'entRowAdd': { const box = $('#entRows'); if (box) { box.insertAdjacentHTML('beforeend', entNewRow()); entSyncPicks(box.closest('form')); const r = box.lastElementChild.querySelector('.er-pick'); if (r) r.focus(); } break; }
    case 'entRowDel': { const r = el.closest('[data-erow]'); if (r) { const fm = r.closest('form'); r.remove(); if (fm) entSyncPicks(fm); } break; }
    case 'entDel': { if (!can('plan.manage')) return; const f = FAC.find(x => x.k === id && x.custom); if (!f) return; const fm = el.closest('form'), cur = fm.dataset.id;
      const use = S.tiers.find(t => t.name !== cur && t.ent && t.ent[id] && t.ent[id].mode !== 'none');
      if (use) return toast(f.n + ' is still used by the ' + use.name + ' plan. Set it to Not included there first.', 'err');
      FAC.splice(FAC.indexOf(f), 1); DOORS.splice(DOORS.indexOf(f.door), 1); const fi = FACILITIES.indexOf(f.n); if (fi >= 0) FACILITIES.splice(fi, 1);
      S.settings.customFac = (S.settings.customFac || []).filter(x => x.k !== id); delete S.hours.zones[id]; S.tiers.forEach(t => { if (t.ent) delete t.ent[id]; });
      const row = fm.querySelector('.ent-row[data-fac="' + id + '"]'); if (row) row.remove(); audit('Plans & promos', 'Access entitlement removed', f.n); save(); toast('Entitlement removed: ' + f.n, 'info'); break; }
    case 'discNew': if (can('promo.manage')) { ui.modal = null; ui.drawer = { type: 'disc', id: '' }; ui.dfocus = true; render(); } break;
    case 'discEdit': if (can('promo.manage')) { ui.modal = null; ui.drawer = { type: 'disc', id }; ui.dfocus = true; render(); } break;
    case 'discDelAsk': if (can('promo.manage')) openModal('delDisc', id); else toast(RBAC.needAction('promo.manage'), 'err'); break;
    case 'discDel': { if (!can('promo.manage')) return; const d = S.settings.extDiscounts.find(x => x.id === id); if (d) { S.settings.extDiscounts = S.settings.extDiscounts.filter(x => x.id !== id); if (ui.ob && ui.ob.disc === id) ui.ob.disc = 'none'; notify('promo', 'Checkout discount removed: ' + d.name, extLabelOf(d)); ui.modal = null; render(); toast('Checkout discount removed.', 'ok'); } break; }
    case 'promoDelAsk': if (can('promo.manage')) openModal('delPromo', id); else toast(RBAC.needAction('promo.manage'), 'err'); break;
    case 'promoDel': { if (!can('promo.manage')) return; const p = S.promos.find(x => x.id === id); if (p) { S.promos = S.promos.filter(x => x.id !== id); notify('promo', 'Promo deleted: ' + p.code, p.name); toast(p.code + ' deleted.', 'info'); } ui.modal = null; render(); break; }
    case 'promoNew': if (can('promo.manage')) { ui.modal = null; ui.drawer = { type: 'promo', id: '' }; ui.dfocus = true; render(); } break;
    case 'promoDup': { if (!can('promo.manage')) return; const p = S.promos.find(x => x.id === id); if (!p) return; let n = 2, code; do { code = p.code.replace(/-\d+$/, '') + '-' + n++; } while (S.promos.some(x => x.code === code)); const len = Math.max(0, nDays(p.start, p.end) - 1), np = Object.assign({}, p, { id: 'PR-' + (S.seq.promo++), code, used: 0, active: false, start: TODAY, end: addDays(TODAY, len), plans: (p.plans || []).slice() }); S.promos.push(np); audit('Plans & promos', 'Promo duplicated', code, null, ['+from: ' + p.code]); toast(code + ' created as a paused copy. Review the dates and turn it on.', 'success'); ui.modal = null; ui.drawer = { type: 'promo', id: np.id }; ui.dfocus = true; render(); break; }
    case 'discDup': { if (!can('promo.manage')) return; const d = S.settings.extDiscounts.find(x => x.id === id); if (!d) return; const nid = 'x' + Date.now().toString(36), len = d.start && d.end ? Math.max(0, nDays(d.start, d.end) - 1) : 0, nd = Object.assign({}, d, { id: nid, name: d.name + ' (copy)', active: false, plans: (d.plans || []).slice() }); if (d.start && d.end) { nd.start = TODAY; nd.end = addDays(TODAY, len); } nd.label = extLabelOf(nd); S.settings.extDiscounts.splice(S.settings.extDiscounts.findIndex(x => x.id === 'custom'), 0, nd); audit('Plans & promos', 'Checkout discount duplicated', nd.name, null, ['+from: ' + d.name]); toast(nd.name + ' created as a paused copy. Review it and turn it on.', 'success'); ui.modal = null; ui.drawer = { type: 'disc', id: nid }; ui.dfocus = true; render(); break; }
    case 'promoEdit': if (can('promo.manage')) { ui.modal = null; ui.drawer = { type: 'promo', id }; ui.dfocus = true; render(); } break;
    case 'discTog': { if (!can('promo.manage')) return; const d = S.settings.extDiscounts.find(x => x.id === id); if (!d) return; d.active = d.active === false; if (d.active) { notify('promo', 'Checkout discount live: ' + d.name, d.label); } else { audit('Plans & promos', 'Checkout discount turned off', d.name, null, ['-active: true', '+active: false']); toast(d.name + ' turned off.', 'info'); } render(); break; }
    case 'promoTog': { if (!can('promo.manage')) return; const p = S.promos.find(x => x.id === id); p.active = !p.active; if (p.active) notify('promo', `Promo live: ${p.code}`, `${planLabel(p)} ${promoText(p)} until ${show(p.end)}`); else { audit('Plans & promos', 'Promo turned off', p.code, null, ['-active: true', '+active: false']); toast(`${p.code} turned off.`, 'info'); } render(); break; }
    case 'obNew': if (can('onboard.create')) { ui.ob = freshOb(); ui.done = null; ui.obErr = []; ui.tab = 'onboarding'; ui.modal = null; render(); } break;
    case 'renew': if (can('onboard.create')) { const m = member(id); ui.ob = freshOb({ mode: 'renew', member: main(m).id, plan: main(m).tier, term: main(m).term, branch: memBranch(m) }); ui.done = null; ui.obErr = []; ui.tab = 'onboarding'; ui.modal = null; render(); } break;
    case 'depAdd': { const t = tier(ui.ob.plan); if (ui.ob.deps.length < t.maxDeps) { ui.ob.deps.push({ nm: '', rel: 'Child', dob: '', phone: '', photo: null, entry: null }); render(); } break; }
    case 'depPhotoDel': if (ui.ob.deps[+id]) { ui.ob.deps[+id].photo = null; render(); } break;
    case 'depDel': ui.ob.deps.splice(+id, 1); render(); break;
    case 'checkout': completeCheckout(); break;
    case 'tap': if (can('card.tap')) { tapCard(id); render(); } break;
    case 'attend': {
      if (!can('attendance.mark')) return toast(RBAC.needAction('attendance.mark'), 'err');
      const [sid, mid, v] = id.split('|'), s = session(sid); s.att[mid] = v;
      toast(`${member(mid).name}: ${v === 'present' ? 'present' : 'no-show'}.`, v === 'present' ? 'ok' : 'info'); render(); break;
    }
    case 'unbook': { const [sid, mid] = id.split('|'), s = session(sid); s.booked = s.booked.filter(x => x !== mid); delete s.att[mid]; toast('Booking removed.', 'info'); render(); break; }
    case 'removeDep': {
      if (!can('member.edit')) return;
      const d = member(id), h = main(d);
      Object.assign(d, { tier: h.tier, term: h.term, expiry: h.expiry, frozen: h.frozen, frozenUntil: h.frozenUntil, parentId: null, rel: null });
      toast(`${d.name} unlinked from ${h.name}'s family plan.`); if (ui.profile) ui.profile = h.id; else ui.modal = { type: 'member', id: h.id }; render(); break;
    }
    case 'fzApprove': case 'fzReject': {
      if (!can('freeze.approve')) return toast(RBAC.needAction('freeze.approve'), 'err');
      const f = S.freezes.find(x => x.id === id), m = member(f.memberId), yes = a === 'fzApprove';
      f.status = yes ? 'APPROVED' : 'REJECTED'; f[yes ? 'approvedBy' : 'rejectedBy'] = RBAC.ROLES[S.role].user; f[yes ? 'approvedAt' : 'rejectedAt'] = new Date().toISOString();
      if (yes) { m.frozen = true; m.frozenUntil = addDays(f.start, f.days); m.expiry = addDays(m.expiry, f.days); }
      notify('freeze', `Freeze ${yes ? 'approved' : 'rejected'}`, `${f.id} · ${m.name}${yes ? ' is now FROZEN' : ''}`); render(); break;
    }
    case 'unfreeze': { if (!can('freeze.approve')) return; const m = member(id); m.frozen = false; m.frozenUntil = null; toast(`${m.name} is ACTIVE again.`); render(); break; }
  }
});
['dragenter', 'dragover'].forEach(n => document.addEventListener(n, ev => { const u = ev.target.closest && ev.target.closest('.upl'); if (u) { ev.preventDefault(); u.classList.add('drag'); } }));
['dragleave', 'dragend'].forEach(n => document.addEventListener(n, ev => { const u = ev.target.closest && ev.target.closest('.upl'); if (u && !u.contains(ev.relatedTarget)) u.classList.remove('drag'); }));
document.addEventListener('drop', ev => { const u = ev.target.closest && ev.target.closest('.upl'); if (!u) return; ev.preventDefault(); u.classList.remove('drag'); const f = ev.dataTransfer.files[0]; if (u.hasAttribute('data-lg')) { if (!u.querySelector('.lg-file:disabled')) readPhoto(f, 192, d => lgSet(u, d)); } else if (u.dataset.upl === 'photoIn') setObPhoto(f); else setProfPhoto(f); });
document.addEventListener('focusout', ev => { const t = ev.target; if (t.dataset && t.dataset.remark && ui.rkEdit === t.dataset.remark) { const [sid, mid] = t.dataset.remark.split('|'); if (!t.dataset.cancel) saveRemark(sid, mid, t.value); ui.rkEdit = null; rosRefresh(); } });
document.addEventListener('keydown', ev => {
  const rt = ev.target; if (rt.dataset && rt.dataset.remark) { if (ev.key === 'Enter') { ev.preventDefault(); rt.blur(); } else if (ev.key === 'Escape') { rt.dataset.cancel = '1'; rt.blur(); } return; }
  if (ui.renewOpen && ev.target.id === 'renewQ' && ['ArrowDown', 'ArrowUp', 'Enter'].includes(ev.key)) {
    ev.preventDefault(); const n = renewMatches().length;
    if (ev.key === 'Enter') { const o = $('#renewList .cbx-opt.act'); if (o) o.click(); return; }
    ui.renewIdx = n ? (Math.min(ui.renewIdx || 0, n - 1) + (ev.key === 'ArrowDown' ? 1 : -1) + n) % n : 0;
    $('#renewList').innerHTML = renewOptions(); const a = $('#renewList .cbx-opt.act'); if (a) a.scrollIntoView({ block: 'nearest' }); return;
  }
  if (ev.key !== 'Escape') return;
  if ($('#modalRoot .cat-modal')) { $('#modalRoot').innerHTML = ''; return; }
  if (ui.renewOpen) { ui.renewOpen = false; render(); const b = $('.cbx-btn'); if (b) b.focus(); return; }
  if (ui.sub) { ui.sub = null; renderTop(); const f = $('.menu-sub-wrap .menu-item'); if (f) f.focus(); return; }
  if (ui.profileOpen) { ui.profileOpen = false; renderTop(); const ab = $('.avatar-btn'); if (ab) ab.focus(); return; }
  if (ui.brOpen) { ui.brOpen = false; renderNav(); return; }
  if (ui.notifOpen) { ui.notifOpen = false; renderBell(); return; }
  if (ui.modal && ui.modal.type === 'quick' && ui.qb && ui.qb.ask) { qbBack(); return; }
  if (ui.modal) { ui.modal = null; render(); return; }
  if (ui.drawer) { ui.drawer = null; render(); }
});

document.addEventListener('submit', ev => {
  const f = ev.target.closest('form[data-form]'); if (!f) return;
  ev.preventDefault();
  if (f.dataset.form === 'assist') { aiSend($('#aiq').value); return; }
  const k = (f.dataset.form === 'promo' && f.dataset.kind && f.dataset.kind !== 'code') ? 'disc' : f.dataset.form, E = f.elements;
  if (k === 'stEntAdd') {
    if (!can('plan.manage')) return;
    const r = catAdd(E.nm.value, E.how.value, E.door.value); if (r.err) return err(f, r.err);
    toast(r.f.n + ' added to the catalog.'); render(); return;
  }
  if (k === 'stEntEdit') {
    if (!can('plan.manage')) return;
    const fc = FAC.find(x => x.k === f.dataset.id && x.custom); if (!fc) return;
    const nm = E.nm.value.trim().replace(/\s+/g, ' '), door = E.door.value.trim().replace(/\s+/g, ' ') || nm, how = E.how.value.trim() || fc.how;
    const ce = catCheck(nm, door, fc.k); if (ce) return err(f, ce);
    const old = { n: fc.n, door: fc.door, how: fc.how }, diff = [];
    if (door !== old.door) { const di = DOORS.indexOf(old.door); if (di >= 0) DOORS[di] = door; S.visits.forEach(v => { if (v.door === old.door) v.door = door; }); (S.overrides || []).forEach(o => { if (o.door === old.door) o.door = door; }); if (ui.door === old.door) ui.door = door; diff.push('-door: ' + old.door, '+door: ' + door); }
    if (nm !== old.n) { const fi = FACILITIES.indexOf(old.n); if (fi >= 0) FACILITIES[fi] = nm; S.members.forEach(m => { if (m.access) m.access = m.access.map(x => x === old.n ? nm : x); }); diff.unshift('-name: ' + old.n, '+name: ' + nm); }
    if (how !== old.how) diff.push('-check: ' + old.how, '+check: ' + how);
    fc.n = nm; fc.label = nm; fc.door = door; fc.how = how; ui.entEdit = '';
    if (diff.length) audit('Plans & promos', 'Access entitlement updated', nm + ' \u00b7 door: ' + door, null, diff);
    toast(nm + ' saved.'); render(); return;
  }
  if (k === 'clubSet') {
    if (!can('club.manage')) return;
    const sid = f.dataset.scope || '', b = sid ? S.branches.find(x => x.id === sid) : null;
    if (sid && !b) return err(f, 'That branch no longer exists.');
    const nm = E.nm.value.trim(), ad = E.address.value.trim();
    if (!nm) return err(f, (b ? 'Branch' : 'Club') + ' name is required.');
    if (b) {
      if (S.branches.some(x => x.name.toLowerCase() === nm.toLowerCase() && x.id !== b.id)) return err(f, 'A branch with that name already exists.');
      if (!ad) return err(f, 'Address is required.');
      const bem = E.email.value.trim();
      if (bem && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bem)) return err(f, 'Enter a valid email address.');
      if (!(E.wd0.value && E.wd1.value && E.we0.value && E.we1.value)) return err(f, 'Enter opening and closing times.');
      if (E.wd1.value <= E.wd0.value || E.we1.value <= E.we0.value) return err(f, 'Closing time must be after opening time.');
      Object.assign(b, { name: nm, address: ad, phone: E.phone.value.trim(), email: bem, logo: E.logo.value, tz: E.tz.value, wd: [E.wd0.value, E.wd1.value], we: [E.we0.value, E.we1.value] });
      audit('Club', 'Branch settings updated', nm + ' \u00b7 ' + b.id); toast(nm + ' saved.'); render(); return;
    }
    const em = E.email.value.trim();
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return err(f, 'Enter a valid email address.');
    const g = []; for (let i = 0; i < 7; i++) { const o = E['go' + i].value, c = E['gc' + i].value, open = E['gon' + i].checked; if (open && !(o && c && o < c)) return err(f, HDAYS_L[i] + ': closing time must be after opening time.'); g.push({ open: o || '05:30', close: c || '22:00', closed: !open }); }
    const zones = S.hours.zones;
    const was = JSON.stringify(S.hours); S.hours = { enforce: E.enforce.checked, global: g, zones };
    Object.assign(S.club, { name: nm, address: ad, city: E.city.value.trim(), phone: E.phone.value.trim(), email: em, logo: E.logo.value, tz: E.tz.value });
    audit('Club', 'Club settings updated', nm);
    if (was !== JSON.stringify(S.hours)) audit('Settings', 'Club hours updated', 'Opening hours' + (S.hours.enforce ? ' \u00b7 enforced at gates' : ''), null, ['-hours: previous', '+hours: updated']);
    toast('Club settings saved.'); render(); return;
  }
  if (k === 'stBackup') {
    if (!can('club.manage')) return;
    const b = S.backup, was = [b.enabled, b.time, b.keep].join('/'); b.enabled = E.enabled.checked; b.time = E.time.value || '02:00'; b.keep = +E.keep.value || 7; bkPrune();
    audit('Settings', 'Backup settings updated', (b.enabled ? 'Daily at ' + b.time : 'Daily backup off') + ' \u00b7 keep ' + b.keep + ' days', null, was !== [b.enabled, b.time, b.keep].join('/') ? ['-backup: ' + was, '+backup: ' + [b.enabled, b.time, b.keep].join('/')] : undefined);
    runDailyBackup(); toast('Backup settings saved.'); render(); return;
  }
  if (k === 'stProfile') {
    const u = myUser(); if (!u) return; const em = E.email.value.trim(), ph = E.phone.value.trim();
    if (em && !/^\S+@\S+\.\S+$/.test(em)) return err(f, 'Enter a valid email address.');
    if (ph && !/^[0-9 +()-]{6,20}$/.test(ph)) return err(f, 'Enter a valid phone number.');
    const was = [u.email || '', u.phone || '']; u.email = em; u.phone = ph;
    audit('Access', 'Profile updated', u.name + ' \u00b7 contact details', null, was[0] !== em || was[1] !== ph ? ['-contact: ' + was.join(' / '), '+contact: ' + em + ' / ' + ph] : undefined);
    toast('Profile saved.'); render(); return;
  }
  if (k === 'stPass') {
    const u = myUser(); if (!u) return; const cur = E.cur.value, nw = E.nw.value, cf = E.cf.value;
    if (!cur || !nw || !cf) return err(f, 'Fill in all three password fields.');
    if (!pwOk(u, cur)) return err(f, 'Current password is incorrect.');
    if (nw.length < 8) return err(f, 'New password must be at least 8 characters.');
    if (nw === cur) return err(f, 'New password must be different from the current one.');
    if (nw !== cf) return err(f, 'The new passwords do not match.');
    setPw(u, nw); audit('Access', 'Password changed', u.name); f.reset(); err(f, ''); toast('Password updated.'); render(); return;
  }
  if (k === 'login') {
    const un = E.username.value.trim().toLowerCase(), pw = E.password.value;
    if (!un || !pw) return err(f, 'Enter your username and password.');
    const u = S.users.find(x => x.uid === un || (x.email || '').toLowerCase() === un);
    if (!u || !pwOk(u, pw)) return err(f, 'Incorrect username or password.');
    if (u.status !== 'ACTIVE') return err(f, 'This account is disabled. Please contact an Admin.');
    prefs.rememberUser = E.remember.checked ? u.uid : ''; savePrefs(); signInAs(u); return;
  }
  if (k === 'user') {
    if (!can('user.manage')) return;
    const u = f.dataset.id ? S.users.find(x => x.id === f.dataset.id) : null, nm = E.nm.value.trim(), uid = E.uid.value.trim().toLowerCase(), em = E.email.value.trim().toLowerCase(), ph = E.phone.value.trim();
    const chk = f.querySelector('input[name=role]:checked'), role = u && userSelf(u) ? u.role : (chk ? chk.value : '');
    const status = u ? u.status : 'ACTIVE';
    const p1 = E.pw ? E.pw.value : '', p2 = E.pw2 ? E.pw2.value : '';
    if (!nm) return err(f, 'Full name is required.');
    if (!/^[a-z0-9][a-z0-9._-]{2,23}$/.test(uid)) return err(f, 'User ID must be 3\u201324 characters: letters, numbers, dot, dash or underscore.');
    if (S.users.some(x => x.uid === uid && (!u || x.id !== u.id))) return err(f, 'That User ID is already taken.');
    if (!em && !ph) return err(f, 'Enter an email address or a phone number.');
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return err(f, 'Enter a valid email address.');
    if (ph && !/^\+?[0-9 ()-]{8,16}$/.test(ph)) return err(f, 'Enter a valid phone number (8\u201316 digits).');
    if (em && S.users.some(x => (x.email || '').toLowerCase() === em && (!u || x.id !== u.id))) return err(f, 'That email is already in use.');
    if (ph && S.users.some(x => x.phone === ph && (!u || x.id !== u.id))) return err(f, 'That phone number is already in use.');
    if (!u || p1 || p2) {
      if (p1.length < 8) return err(f, 'Password must be at least 8 characters.');
      if (!/[A-Za-z]/.test(p1) || !/[0-9]/.test(p1)) return err(f, 'Password needs at least one letter and one number.');
      if (p1 !== p2) return err(f, 'Passwords do not match.');
    }
    if (!role) return err(f, 'Choose a role.');
    if (u && u.role === 'admin' && (role !== 'admin' || status !== 'ACTIVE') && u.status === 'ACTIVE' && adminsActive().length <= 1) return err(f, 'At least one active Admin must remain.');
    const bsel = E.branch ? E.branch.value : '';
    if (bsel && !S.branches.some(b => b.id === bsel)) return err(f, 'Choose a valid branch.');
    const data = { name: nm, uid, email: em || '\u2014', phone: ph || '\u2014', role, status, branch: bsel };
    if (u) { Object.assign(u, data); if (p1) { u.pwSet = TODAY; setPw(u, p1); } notify('user', 'User updated', nm + ' \u00b7 ' + RBAC.ROLES[role].label + (p1 ? ' \u00b7 password changed' : '')); }
    else { const nu = Object.assign({ id: 'U-' + (S.seq.user++), created: TODAY, pwSet: TODAY }, data); setPw(nu, p1); S.users.unshift(nu); notify('user', 'User created', nm + ' \u00b7 ' + RBAC.ROLES[role].label); }
    ui.drawer = null; render(); return;
  }
  if (k === 'tap') { if (!can('card.tap')) return; tapCard(E.code.value); render(); return; }
  if (k === 'edit') { if (!can('member.edit')) return; const m = member(f.dataset.id); if (E.first) E.nm.value = (E.first.value + ' ' + (E.last ? E.last.value : '')).replace(/\s+/g, ' ').trim(); if (!E.nm.value.trim()) return err(f, 'Name is required.'); const ct = parseContact(E.contact.value); if (!ct) return err(f, 'Enter a valid email or Telegram username (@username).'); const idn = E.idNo.value.trim(); if (idn && !ID_RE.test(idn)) return err(f, 'ID number should be 4\u201320 letters, digits, spaces or dashes.'); const oldPh = m.phone; m.name = E.nm.value.trim(); m.phone = E.phone.value.trim(); m.email = ct.email; m.telegram = ct.telegram; m.idNo = idn; if (ui.em && ui.em.id === m.id && ui.em.photo !== undefined) m.photo = ui.em.photo || null; audit('Members', 'Member updated', m.name + ' \u00b7 ' + m.id, null, oldPh !== m.phone ? ['-phone: ' + oldPh, '+phone: ' + m.phone] : undefined); toast('Member updated.'); if (ui.modal && ui.modal.type === 'memEdit') { ui.modal = null; ui.em = null; } render(); return; }
  if (k === 'addDep') {
    if (!can('member.edit')) return;
    const h = member(f.dataset.id), t = tier(h.tier), nm = E.nm.value.trim();
    if (deps(h.id).length >= t.maxDeps) return err(f, `${t.name} allows ${t.maxDeps} dependents.`);
    if (!nm) return err(f, 'Enter the dependent\u2019s name.');
    const d = { id: 'M-' + (S.seq.member++), name: nm, phone: '—', tier: h.tier, term: h.term, card: 'RSC-' + (S.seq.card++), expiry: h.expiry, frozen: false, frozenUntil: null, joined: TODAY, parentId: h.id, rel: E.rel.value, photo: null, inside: false, lastIn: null };
    S.members.push(d); toast(`${nm} added (${deps(h.id).length}/${t.maxDeps}) — card ${d.card} issued.`); render(); return;
  }
  if (k === 'extend' || k === 'suspend') {
    if (!can('member.override')) return err(f, RBAC.needAction('member.override'));
    const m = member(f.dataset.id), e = main(m), reason = E.reason.value.trim();
    if (k === 'extend') { const d = E.date.value; if (!d) return err(f, 'Choose the new expiry date.'); if (!reason) return err(f, 'Please add a reason.'); const old = e.expiry; e.expiry = d; deps(e.id).forEach(x => { x.expiry = d; }); ui.mgPanel = null; notify('alert', 'Expiry date changed', `${e.name} (${e.id}): ${show(old)} \u2192 ${show(d)} \u00b7 ${reason}`); }
    else { if (!reason) return err(f, 'Please add a reason.'); e.suspended = true; e.suspendReason = reason; e.inside = false; ui.mgPanel = null; notify('alert', 'Account suspended', `${e.name} (${e.id}) \u00b7 ${reason}`); }
    render(); return;
  }
  if (k === 'freeze') {
    const m = member(f.dataset.id), t = tier(m.tier), days = +E.days.value, start = E.start.value, reason = E.reason.value.trim();
    if (!can('freeze.request') && !can('freeze.approve')) return;
    if (!(days >= 1)) return err(f, 'Enter the number of days.');
    if (days > t.freezeMax) { S.visits.push({ id: 'V' + (S.seq.visit++), memberId: m.id, type: 'DENIED', t: new Date().toISOString(), door: 'Freeze request', reason: 'QUOTA_EXCEEDED', note: days + ' of ' + t.freezeMax + ' days' }); return err(f, `${t.name} allows at most ${t.freezeMax} days (${days} requested).`); }
    if (!start || start < TODAY) return err(f, 'Start date cannot be in the past.');
    if (!reason) return err(f, 'Please add a reason.');
    if (can('freeze.approve')) { m.frozen = true; m.frozenUntil = addDays(start, days); m.expiry = addDays(m.expiry, days); notify('freeze', 'Member frozen', `${m.name} until ${show(m.frozenUntil)}`); render(); return; }
    if (S.freezes.some(x => x.memberId === m.id && x.status === 'PENDING')) return err(f, 'A request is already pending for this member.');
    const q = { id: 'FR-' + (S.seq.freeze++), memberId: m.id, days, start, reason, by: RBAC.ROLES[S.role].user, status: 'PENDING', at: new Date().toISOString() };
    S.freezes.push(q); notify('freeze', 'Freeze requested', `${q.id} · ${m.name} · ${days} days — awaiting Admin`, memBranch(m), m.id); ui.modal = null; render(); return;
  }
  if (k === 'book') {
    if (!can('booking.create')) return;
    const s = session(f.dataset.id), ms = (ui.bkSel || []).map(member).filter(Boolean);
    if (!ms.length) return err(f, 'Select at least one member.');
    if (s.cancelled) return err(f, 'This session is cancelled.');
    if (ms.length > bkLeft(s)) return err(f, `Only ${bkLeft(s)} spot(s) left (${s.booked.length}/${s.cap}). Booking blocked.`);
    for (const m of ms) { const why = bkWhy(s, m); if (why) return err(f, `${m.name}: ${why} for ${s.title}.`); }
    ms.forEach(m => { if (!s.booked.includes(m.id)) s.booked.push(m.id); });
    toast(ms.length === 1 ? `${ms[0].name} booked into ${s.title} (${s.booked.length}/${s.cap}).` : `${ms.length} members booked into ${s.title} (${s.booked.length}/${s.cap}).`); ui.bkSel = []; ui.modal = null; render(); return;
  }
  if (k === 'class') {
    if (!can('class.manage')) return;
    const c = ui.cf, occ = classOcc(c);
    if (!c.title.trim()) return err(f, 'Enter a class name.');
    if (!classBranches().some(b => b.id === c.branch)) return err(f, 'Choose a valid branch.');
    if (!c.coach || !branchCoaches(c.branch).includes(c.coach)) return err(f, 'Pick an active coach for ' + branchName(c.branch) + '.');
    if (!classRooms(c.branch).includes(c.room)) return err(f, 'Pick a room in ' + branchName(c.branch) + '.');
    if (!c.date) return err(f, 'Pick a date.');
    if (!(toMin(c.end) > toMin(c.start))) return err(f, 'End time must be after the start time.');
    if (!(+c.cap > 0)) return err(f, 'Enter a capacity of at least 1.');
    if (roomMax(c.room) && +c.cap > roomMax(c.room)) return err(f, c.room + ' holds up to ' + roomMax(c.room) + ' people. Lower the capacity or pick another room.');
    if (c.recur && c.endDate < c.date) return err(f, 'End date must be on or after the start date.');
    if (c.recur && occ.length > 120) return err(f, 'That range creates too many sessions. Shorten it.');
    if (!c.plans.length) return err(f, 'Pick at least one eligible plan.');
    if (c.recur && !c.days.length) return err(f, 'Pick the days to repeat on.');
    if (!occ.length) return err(f, 'No dates match the repeat days.');
    if (classConf(c, occ, c.editId).length) return err(f, 'Resolve the scheduling conflict first.');
    if (c.editId) {
      const x = session(c.editId); if (!x) return err(f, 'This class no longer exists.');
      if (+c.cap < x.booked.length) return err(f, x.booked.length + ' member' + (x.booked.length === 1 ? ' is' : 's are') + ' booked, so capacity can\u2019t be lower than that.');
      const mins = toMin(c.end) - toMin(c.start), title = c.title.trim(), old = { title: x.title, coach: x.coach, date: x.date, time: x.time, minutes: x.minutes || 60, loc: x.loc, cap: x.cap }, ch = [];
      if (title !== old.title) ch.push('name'); if (c.coach !== old.coach) ch.push('coach'); if (c.date !== old.date || c.start !== old.time || mins !== old.minutes) ch.push('date/time'); if (c.room !== old.loc) ch.push('room'); if (+c.cap !== old.cap) ch.push('capacity');
      const basePlans = x.plans && x.plans.length ? x.plans : S.tiers.filter(t => tierAt(t, c.branch)).map(t => t.name), planCh = JSON.stringify(basePlans.slice().sort()) !== JSON.stringify(c.plans.slice().sort());
      if (!ch.length && !planCh) { ui.drawer = null; ui.cf = null; render(); toast('No changes to save.', 'info'); return; }
      x.title = title; x.type = /court/i.test(c.room) ? 'Court' : 'Class'; x.date = c.date; x.time = c.start; x.minutes = mins; x.loc = c.room; x.cap = +c.cap; x.plans = c.plans.slice();
      if (c.coach !== old.coach) { x.coach = c.coach; if (x.subFor === c.coach) delete x.subFor; }
      if (planCh) ch.push('eligible plans');
      const diff = []; if (title !== old.title) diff.push('-name: ' + old.title, '+name: ' + title); if (c.coach !== old.coach) diff.push('-coach: ' + old.coach, '+coach: ' + c.coach);
      if (ch.includes('date/time')) diff.push('-when: ' + old.date + ' ' + old.time + '+' + old.minutes + 'm', '+when: ' + x.date + ' ' + x.time + '+' + mins + 'm'); if (c.room !== old.loc) diff.push('-room: ' + old.loc, '+room: ' + c.room); if (+c.cap !== old.cap) diff.push('-capacity: ' + old.cap, '+capacity: ' + c.cap);
      audit('Classes', 'Class updated', title + ' \u00b7 ' + show(x.date) + ' ' + x.time + ' \u00b7 ' + ch.join(', ') + ' changed', null, diff);
      S.notifs.unshift({ id: 'N' + (S.seq.notif++), type: 'class', title: 'Class updated', body: title + ' \u00b7 ' + show(x.date) + ' ' + x.time + '\u2013' + sEnd(x) + ' \u00b7 ' + x.loc + ' \u00b7 Coach ' + x.coach + ' \u00b7 Changed: ' + ch.join(', '), branch: roomBranch(x.loc), mid: '', coach: x.coach, from: c.coach !== old.coach ? old.coach : undefined, t: new Date().toISOString(), read: false }); S.notifs = S.notifs.slice(0, 60);
      toast(title + ' updated.'); ui.cwk = mondayOf(x.date); ui.drawer = null; ui.cf = null; render(); return;
    }
    const mins = toMin(c.end) - toMin(c.start), title = c.title.trim(); c.type = /court/i.test(c.room) ? 'Court' : 'Class';
    const srId = occ.length > 1 ? 'SR-' + S.seq.session : ''; occ.forEach(d => S.sessions.push({ id: 'S' + (S.seq.session++), series: srId || undefined, title, type: c.type, time: c.start, loc: c.room, coach: c.coach, cap: +c.cap, booked: [], att: {}, date: d, minutes: mins, cancelled: false, waitlist: 0, plans: c.plans.slice() }));
    audit('Classes', 'Class created', title + ' \u00b7 ' + c.coach + ' \u00b7 ' + show(occ[0]) + ' ' + c.start + '\u2013' + c.end + ' \u00b7 ' + c.room + (occ.length > 1 ? ' \u00b7 ' + occ.length + ' sessions' : ''));
    S.notifs.unshift({ id: 'N' + (S.seq.notif++), type: 'class', title: 'New class scheduled', body: title + ' \u00b7 ' + show(occ[0]) + ' ' + c.start + '\u2013' + c.end + ' \u00b7 ' + c.room + ' \u00b7 Coach ' + c.coach + ' \u00b7 ' + c.cap + ' spots, open for member bookings' + (occ.length > 1 ? ' \u00b7 ' + occ.length + ' sessions' : ''), branch: c.branch || roomBranch(c.room), mid: '', coach: c.coach, t: new Date().toISOString(), read: false }); S.notifs = S.notifs.slice(0, 60);
    toast(title + ' created' + (occ.length > 1 ? ' (' + occ.length + ' sessions).' : '.'));
    ui.cwk = mondayOf(occ[0]); ui.cstatus = ''; ui.cchip = 'all'; ui.cq = ''; ui.cpage = 1; ui.drawer = null; ui.cf = null; render(); return;
  }
  if (k === 'override') {
    if (!can('access.override')) return; const kk = ui.kiosk; if (!kk || kk.res !== 'DENIED') return;
    const m = kk.m, why = E.why.value, note = E.note.value.trim(); if (!note) return err(f, 'Add a short note for the audit trail.');
    const now = new Date().toISOString(), r = RBAC.ROLES[S.role];
    S.overrides.unshift({ id: 'O' + (S.seq.override++), at: now, memberId: m.id, door: kk.door, denied: kk.st, staff: r.user, role: S.role, why, note });
    S.visits.push({ id: 'V' + (S.seq.visit++), memberId: m.id, type: 'IN', t: now, door: kk.door, ovr: true, note: 'Override: ' + why }); classIn(m, now);
    if (kk.door === 'Main entrance') { m.inside = true; m.lastIn = now; }
    audit('Access', 'Access override', m.name + ' \u00b7 ' + kk.door + ' \u00b7 ' + REASON[kk.st] + ' \u00b7 ' + why, null, ['-decision: DENIED (' + kk.st + ')', '+decision: ADMITTED by ' + r.user]);
    toast(m.name + ' admitted by staff override.', 'info'); ui.kiosk = { res: 'IN', m, t: now, door: kk.door, ovr: true }; render(); return;
  }
  if (k === 'addAcc') {
    if (!can('member.edit')) return; const m = member(f.dataset.id), fac = E.fac.value; if (!m || !fac) return;
    m.access = [...new Set([...(m.access || []), fac])]; audit('Members', 'Access added', m.name + ' \u00b7 ' + m.id + ' \u00b7 ' + fac, null, ['+access: ' + fac]); toast(fac + ' access added for ' + m.name + '.'); render(); return;
  }
  if (k === 'branch') {
    if (!can('club.manage')) return;
    const b = f.dataset.id ? S.branches.find(x => x.id === f.dataset.id) : null, nm = E.nm.value.trim(), ad = E.address.value.trim();
    if (!nm) return err(f, 'Branch name is required.');
    if (S.branches.some(x => x.name.toLowerCase() === nm.toLowerCase() && (!b || x.id !== b.id))) return err(f, 'A branch with that name already exists.');
    if (!ad) return err(f, 'City / address is required.');
    const em = E.email.value.trim();
    if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return err(f, 'Enter a valid email address.');
    if (!(E.wd0.value && E.wd1.value && E.we0.value && E.we1.value)) return err(f, 'Enter opening and closing times.');
    if (E.wd1.value <= E.wd0.value || E.we1.value <= E.we0.value) return err(f, 'Closing time must be after opening time.');
    const newRooms = [];
    if (!b) {
      for (const row of f.querySelectorAll('[data-rrow]')) {
        const rn = row.querySelector('.rr-nm').value.trim(), rx = row.querySelector('.rr-mx').value.trim();
        if (!rn && !rx) continue;
        if (!rn) return err(f, 'Enter a name for each room, or remove the empty row.');
        if (newRooms.some(x => x.name.toLowerCase() === rn.toLowerCase())) return err(f, 'Two rooms are named "' + rn + '". Room names must be different.');
        if (rx && !(/^\d+$/.test(rx) && +rx >= 1)) return err(f, 'Capacity for "' + rn + '" must be a whole number of at least 1, or empty for unlimited.');
        newRooms.push({ name: rn, type: row.querySelector('.rr-ty').value, max: rx ? +rx : null });
      }
    }
    const data = { name: nm, address: ad, phone: E.phone.value.trim(), email: em, logo: E.logo ? E.logo.value : (b ? b.logo || '' : ''), tz: E.tz ? E.tz.value : (b ? b.tz || '' : ''), wd: [E.wd0.value, E.wd1.value], we: [E.we0.value, E.we1.value], khqr: E.khqr ? E.khqr.value.trim() : (b ? b.khqr || '' : ''), open: E.open ? E.open.checked : (b ? b.open : true) };
    const wantPrimary = !!(E.primary && E.primary.checked && !(b && b.primary));
    if (b) { Object.assign(b, data); audit('Club', 'Branch details updated', nm); if (wantPrimary) setPrimary(b); toast(nm + (wantPrimary ? ' saved and set as primary.' : ' saved.')); } else { const nb = Object.assign({ id: 'B-' + (S.seq.branch++), primary: false, rooms: [] }, data); newRooms.forEach(r => nb.rooms.push({ id: 'R-' + (S.seq.room++), name: r.name, type: r.type, max: r.max, state: 'active', created: TODAY })); S.branches.push(nb); if (newRooms.length) audit('Club', 'Rooms added', newRooms.length + ' room' + (newRooms.length === 1 ? '' : 's') + ' \u00b7 ' + nm); notify('user', 'Branch added', nm); if (wantPrimary) setPrimary(nb); toast(nm + (wantPrimary ? ' added as the primary branch.' : ' added.')); }
    ui.modal = null; ui.drawer = null; render(); return;
  }
  if (k === 'room') {
    if (!can('club.manage')) return;
    const [bid0, rid] = f.dataset.id.split('|'), bid = bid0 || (E.branch ? E.branch.value : ''), b = S.branches.find(x => x.id === bid), r = rid ? b.rooms.find(x => x.id === rid) : null, nm = E.nm.value.trim(), unl = !!(E.unl && E.unl.checked), mx = unl ? null : +E.max.value;
    if (!nm) return err(f, 'Room name is required.');
    if (b.rooms.some(x => x.name.toLowerCase() === nm.toLowerCase() && (!r || x.id !== r.id))) return err(f, 'That room already exists in this branch.');
    if (!unl && !(Number.isInteger(mx) && mx >= 1)) return err(f, 'Max capacity must be a whole number of at least 1, or turn on Unlimited.');
    if (r) Object.assign(r, { name: nm, type: E.type.value, max: mx }); else b.rooms.push({ id: 'R-' + (S.seq.room++), name: nm, type: E.type.value, max: mx, state: 'active', created: TODAY });
    audit('Club', r ? 'Room updated' : 'Room added', nm + ' \u00b7 ' + b.name); toast(nm + (r ? ' saved.' : ' added.')); ui.modal = null; ui.drawer = null; render(); return;
  }
  if (k === 'plan') {
    if (!can('plan.manage')) return;
    const isNew = !f.dataset.id, t = isNew ? null : tier(f.dataset.id), cyc = E.billingCycle ? E.billingCycle.value : ((t && t.billingCycle) || 'BOTH'), nm = E.nm.value.trim();
    let mo = +E.monthly.value, yr = +E.yearly.value;
    if (cyc === 'MONTHLY') yr = round2(mo * 12); else if (cyc === 'YEARLY') mo = round2(yr / 12);
    if (isNew) {
      if (nm.length < 2) return err(f, 'Plan name must be at least 2 characters.');
      if (S.tiers.some(x => x.name.toLowerCase() === nm.toLowerCase())) return err(f, 'A plan with that name already exists.');
    }
    if (!(mo > 0 && yr > 0)) return err(f, 'Prices must be greater than zero.');
    if (yr > mo * 12 + 0.1) return err(f, 'Yearly price should not exceed 12\u00d7 monthly.');
    if (!(+E.freezeMax.value >= 1)) return err(f, 'Max freeze must be at least 1 day.');
    const fam = E.isFamily.checked, seats = fam ? Math.floor(+E.maxDeps.value) : 0, jf = +E.joiningFee.value, dd = Math.floor(+E.durationDays.value);
    if (!(jf >= 0)) return err(f, 'Joining fee cannot be negative.');
    if (!(dd >= 1)) return err(f, 'Duration must be at least 1 day.');
    if (fam && !(seats >= 1)) return err(f, 'Enter how many family seats the plan allows.');
    if (!isNew && seats < S.members.filter(x => x.parentId && x.tier === t.name).reduce((mx, x, _, a) => Math.max(mx, a.filter(y => y.parentId === x.parentId && y.tier === t.name).length), 0)) return err(f, 'A family on this plan already has more members than that. Remove them first or allow more seats.');
    const ent = {}; for (const fc of FAC) { if (!E['mode_' + fc.k]) { ent[fc.k] = { mode: 'none' }; continue; } const mode = E['mode_' + fc.k].value, lim = Math.floor(+E['lim_' + fc.k].value), note = E['note_' + fc.k].value.trim(); if (mode === 'limited' && !(lim >= 1)) return err(f, `Enter a limit for ${fc.n}.`); ent[fc.k] = Object.assign({ mode }, mode === 'limited' ? { limit: lim, per: E['per_' + fc.k].value } : {}, note ? { note } : {}); }
    const pb = E.branch ? E.branch.value : ''; if (pb && !S.branches.some(b => b.id === pb)) return err(f, 'Choose a valid branch.');
    if (pb && !isNew) { const other = S.members.filter(x => !x.parentId && x.tier === t.name && (x.branch || primaryBranch().id) !== pb).length; if (other) return err(f, other + ' member' + (other === 1 ? '' : 's') + ' in other branches still use this plan. Move them first or keep it available at all branches.'); }
    const erows = f.querySelector('#entRows') ? [...f.querySelectorAll('#entRows [data-erow]')] : null;
    if (erows) {
      const seen = new Set(), picked = [];
      for (const r of erows) {
        const pk = r.querySelector('.er-pick').value; if (!pk) continue;
        let key = pk, label;
        if (pk === '__new') { const nm2 = r.querySelector('.er-nm').value.trim().replace(/\s+/g, ' '); if (!nm2) return err(f, 'Type a name for the new entitlement, or pick one from the list.'); const ce = catCheck(nm2); if (ce) return err(f, ce); key = 'new:' + nm2.toLowerCase(); label = nm2; } else label = (FAC.find(x => x.k === pk) || {}).n || pk;
        if (seen.has(key)) return err(f, label + ' is added twice.'); seen.add(key);
        const mode = r.querySelector('.er-mode').value, lim = Math.floor(+r.querySelector('.er-n').value);
        if (mode === 'limited' && !(lim >= 1)) return err(f, 'Enter a limit for ' + label + '.');
        picked.push([pk, label, Object.assign({ mode }, mode === 'limited' ? { limit: lim, per: r.querySelector('.er-per').value } : {}, mode === 'none' ? { listed: true } : {})]);
      }
      picked.forEach(([pk, label, spec]) => { const fc = pk === '__new' ? catAdd(label).f : FAC.find(x => x.k === pk); if (fc) ent[fc.k] = spec; });
    }
    const actOn = E.active ? E.active.checked : (isNew ? true : planOn(t));
    if (!actOn && S.tiers.filter(x => planOn(x) && x !== t).length < 1) return err(f, 'At least one plan must stay active.');
    const data = { description: E.description ? E.description.value.trim() : ((t && t.description) || ''), classBooking: E.classBooking ? E.classBooking.checked : (isNew ? true : planBooks(t)), active: actOn, branch: pb, billingCycle: cyc, monthly: mo, yearly: yr, freezeMax: +E.freezeMax.value, joiningFee: jf, durationDays: dd, isFamily: fam, maxDeps: seats, ent, courts: !['none', 'addon'].includes(ent.courts.mode) };
    if (isNew) { const nt = Object.assign({ name: nm, created: TODAY }, data); S.tiers.push(nt); const given = FAC.filter(x => entOf(nt, x.k).mode !== 'none'); audit('Plans & promos', 'Plan created', nm + ' \u00b7 ' + money(mo) + ' / month' + ' \u00b7 ' + given.length + ' entitlement' + (given.length === 1 ? '' : 's'), null, ['+plan: ' + nm].concat(given.map(x => '+access ' + x.n + ': ' + entTxt(entOf(nt, x.k))))); notify('plan', 'Plan created', nm + ' \u00b7 ' + money(mo) + '/mo'); toast(nm + ' plan created.'); }
    else { const before = planSnap(t); Object.assign(t, data); const df = planDiff(before, planSnap(t)); audit('Plans & promos', 'Plan updated', t.name + ' \u00b7 ' + money(mo) + ' / month' + (df.n ? ' \u00b7 ' + df.n + ' access change' + (df.n === 1 ? '' : 's') : ''), null, df.L.length ? df.L : undefined); toast(t.name + ' plan saved.'); }
    ui.modal = null; ui.drawer = null; render(); return;
  }
  if (k === 'deskcap') {
    if (!can('promo.manage')) return;
    const v = +E.cap.value; if (E.cap.value.trim() === '' || !(v >= 0 && v <= 100)) return err(f, 'Enter a percentage from 0 to 100.');
    if (v !== S.settings.deskDiscountCapPct) { notify('promo', 'Front Desk discount cap changed', `${S.settings.deskDiscountCapPct}% \u2192 ${v}% of the plan price`); S.settings.deskDiscountCapPct = v; }
    render(); toast('Front Desk cap saved: ' + v + '%.', 'ok'); return;
  }
  if (k === 'disc') {
    if (!can('promo.manage')) return;
    const ext = E.scope.value === 'external', name = E.name.value.trim(), v = +E.value.value, type = E.type.value, cat = ext ? E.cat.value : 'other', method = ext && cat === 'bank' ? E.method.value : 'any', term = ext ? 'any' : E.term.value, start = E.start.value, end = E.end.value, plans = ext ? [] : [...f.querySelectorAll('#prChips .chipx.on:not(.all)')].map(b => b.dataset.id);
    if (!name) return err(f, 'Name is required.');
    if (ext && !cat) return err(f, 'Choose a category.');
    if (!(v > 0)) return err(f, 'Discount value must be greater than zero.');
    if (type === 'percent' && v > 100) return err(f, 'Percent cannot exceed 100.');
    if ((start || end) && (!start || !end || end < start)) return err(f, 'End date must be on or after the start date.');
    if (S.settings.extDiscounts.some(x => x.name && x.name.toLowerCase() === name.toLowerCase() && x.id !== f.dataset.id)) return err(f, 'A checkout discount with that name already exists.');
    let d = f.dataset.id && S.settings.extDiscounts.find(x => x.id === f.dataset.id);
    if (d) Object.assign(d, { name, type, value: v, cat, method, term, plans, start, end });
    else { S.seq.disc = S.seq.disc || 1; d = { id: 'XD-' + (S.seq.disc++), name, type, value: v, cat, method, term, plans, start, end }; const i = S.settings.extDiscounts.findIndex(x => x.id === 'custom'); S.settings.extDiscounts.splice(i < 0 ? S.settings.extDiscounts.length : i, 0, d); }
    d.label = extLabelOf(d);
    notify('promo', f.dataset.id ? 'Checkout discount updated: ' + name : 'Checkout discount added: ' + name, d.label);
    ui.modal = null; ui.drawer = null; render(); return;
  }
  if (k === 'newcat') {
    if (!can('promo.manage')) return;
    const name = E.name.value.trim().replace(/\s+/g, ' ');
    if (!name) return err(f, 'Enter a category name.');
    if (catList().some(c => c[1].toLowerCase() === name.toLowerCase())) return err(f, 'That category already exists.');
    S.settings.discCats = S.settings.discCats || []; S.seq.cat = (S.seq.cat || 0) + 1;
    const c = { id: 'cat-' + S.seq.cat, name }; S.settings.discCats.push(c);
    const sel = document.querySelector('#drawerRoot select[name=cat]');
    if (sel) { const o = document.createElement('option'); o.value = c.id; o.textContent = c.name; sel.insertBefore(o, sel.querySelector('option[value=other]')); sel.value = c.id; sel.dispatchEvent(new Event('change', { bubbles: true })); }
    $('#modalRoot').innerHTML = ''; audit('Plans & promos', 'Checkout discount category added: ' + name); save(); toast('Category added: ' + name, 'ok'); if (sel) sel.focus(); return;
  }
  if (k === 'promo') {
    if (!can('promo.manage')) return;
    const v = +E.value.value, code = E.code.value.trim().toUpperCase(), name = E.name.value.trim();
    if (!name || !code) return err(f, 'Name and code are required.');
    if (!(v > 0)) return err(f, 'Discount value must be greater than zero.');
    if (E.type.value === 'percent' && v > 100) return err(f, 'Percent cannot exceed 100.');
    if (!E.start.value || !E.end.value) return err(f, 'Choose a start date and an end date.');
    if (E.end.value < E.start.value) return err(f, 'End date must be on or after the start date.');
    if (S.promos.some(p => p.code === code && p.id !== f.dataset.id)) return err(f, 'That promo code already exists.');
    const lim = E.limit.value.trim() === '' ? null : +E.limit.value;
    if (lim != null && !(Number.isInteger(lim) && lim >= 1)) return err(f, 'Usage limit must be a whole number of at least 1.');
    const plans = [...f.querySelectorAll('#prChips .chipx.on:not(.all)')].map(b => b.dataset.id);
    const data = { name, code, plans, term: E.term.value, type: E.type.value, value: v, start: E.start.value, end: E.end.value, limit: lim };
    if (f.dataset.id) Object.assign(S.promos.find(p => p.id === f.dataset.id), data);
    else S.promos.push(Object.assign({ id: 'PR-' + (S.seq.promo++), used: 0, active: true }, data));
    notify('promo', f.dataset.id ? `Promo updated: ${code}` : `Promo live: ${code}`, `${planLabel(data)} ${promoText(data)} until ${show(data.end)}`);
    ui.modal = null; ui.drawer = null; render();
  }
});

/* onboarding inputs: text fields update state + summary only (no re-render, keeps focus) */
const LIVE_FIELDS = new Set(['name', 'phone', 'contact', 'idNo', 'custom', 'reason', 'tendered']);
function obInput(ev) {
  const t = ev.target, ob = ui.ob;
  if (t.dataset.dep) { const [i, key] = t.dataset.dep.split(':'); ob.deps[+i][key] = t.type === 'checkbox' ? t.checked : t.value; const s = $('#obSummary'); if (s) s.innerHTML = summaryHtml(); return true; }
  const f = t.dataset.ob; if (!f) return false;
  ob[f] = t.value;
  if (LIVE_FIELDS.has(f)) { ui.obErr = []; const s = $('#obSummary'); if (s) s.innerHTML = summaryHtml(); return ev.type === 'input'; }
  return false;
}
document.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'bkq') ev.preventDefault(); if (ev.key === 'Enter' && ev.target.id === 'entName') { ev.preventDefault(); const b = ev.target.parentElement.querySelector('[data-act=entAdd]'); if (b) b.click(); return; } if (ev.key === 'Enter' && ev.target.id === 'catName') { ev.preventDefault(); const b = ev.target.parentElement.querySelector('[data-act=catAdd]'); if (b) b.click(); } });
document.addEventListener('input', ev => {
  if (ev.target.id === 'bkq') { ui.bkQ = ev.target.value; const s = ui.modal && ui.modal.type === 'book' ? session(ui.modal.id) : null; if (s && $('#bkList')) $('#bkList').innerHTML = bkRows(s); return; }
  if (ev.target.id === 'sbq') { ui.subQ = ev.target.value; const s = ui.modal && ui.modal.type === 'sub' ? session(ui.modal.id) : null; if (s && $('#sbList')) $('#sbList').innerHTML = subRows(s); return; }
  if (ev.target.id === 'qbs') { ui.qb.sq = ev.target.value; const m = member(ui.qb.mid); if (m) $('#qbSess').innerHTML = qbSessions(m); return; }
  if (ev.target.id === 'qbq') { ui.qb.q = ev.target.value; $('#qbList').innerHTML = qbMembers(); return; }
  if (ev.target.id === 'renewQ') { ui.renewQ = ev.target.value; ui.renewIdx = 0; $('#renewList').innerHTML = renewOptions(); return; }
  if (ev.target.id === 'aq') { ui.aq = ev.target.value; pgReset('audit'); pgRefresh('audit'); return; }
  if (ev.target.id === 'rmq') { ui.rmq = ev.target.value; pgReset('rooms'); pgRefresh('rooms'); return; }
  if (ev.target.id === 'bq') { ui.bq = ev.target.value; pgReset('branches'); pgRefresh('branches'); return; }
  if (ev.target.id === 'fpq') { ui.fpq = ev.target.value; pgReset('fzpend'); pgRefresh('fzpend'); return; }
  if (ev.target.id === 'fq') { ui.fq = ev.target.value; pgReset('freeze'); pgRefresh('freeze'); return; }
  if (ev.target.id === 'pfmq') { ui.pfmq = ev.target.value; { const x = document.querySelector('.fm-x'); if (x) x.hidden = !ev.target.value; } const mm = member(ui.profile), b = $('#pfamBody'); if (mm && b) b.innerHTML = pfFamBody(mm); return; }
  if (ev.target.id === 'pfiq') { ui.pfiq = ev.target.value; pgReset('pfinv'); pgRefresh('pfinv'); return; }
  if (ev.target.id === 'pfbq') { ui.pfbq = ev.target.value; pgReset('pfbk'); pgRefresh('pfbk'); return; }
  if (ev.target.id === 'pfq') { ui.pfq = ev.target.value; pgReset('pfact'); pgRefresh('pfact'); return; }
  if (ev.target.id === 'xq') { ui.xq = ev.target.value; pgReset('access'); pgRefresh('access'); return; }
  if (ev.target.id === 'cq') { ui.cq = ev.target.value; ui.cpage = 1; $('#cbody').innerHTML = classBody(); const cc = $('#cchips'); if (cc) cc.innerHTML = chipsHtml(); return; }
  if (ev.target.id === 'cancelReason') { ui.cancelReason = ev.target.value; return; }
  if (ev.target.dataset.cf && ui.cf) { ui.cf[ev.target.dataset.cf] = ev.target.value; return; }
  if (ev.target.id === 'pq') { ui.pq = ev.target.value; pgReset('promos'); pgRefresh('promos'); return; }
  if (ev.target.id === 'plq') { ui.plq = ev.target.value; pgReset('plans'); pgRefresh('plans'); return; }
  if (ev.target.id === 'shq') { ui.shq = ev.target.value; pgReset('shift'); pgRefresh('shift'); return; }
  if (ev.target.id === 'uq') { ui.uq = ev.target.value; pgReset('users'); pgRefresh('users'); return; }
  if (ev.target.id === 'atq') { ui.atq = ev.target.value; attRefresh(); return; }
  if (ev.target.id === 'rq') { ui.rq = ev.target.value; pgReset('roster'); rosRefresh(); return; }
  if (ev.target.id === 'mq') { ui.q = ev.target.value; pgReset('members'); memRefresh(); return; }
  obInput(ev);
  { const pf = ev.target.closest && ev.target.closest('form[data-form="plan"]'); if (pf) plSumRefresh(pf); }
  if (ev.target.name === 'days' && ev.target.closest('form[data-calc="freeze"]')) ev.target.dispatchEvent(new Event('change', { bubbles: true }));
});
document.addEventListener('change', ev => {
  const t = ev.target;
  if (t.name === 'billingCycle') { const fm = t.closest('form'), m = fm.querySelector('input[name=monthly]'), y = fm.querySelector('input[name=yearly]'); if (m) m.disabled = t.value === 'YEARLY'; if (y) y.disabled = t.value === 'MONTHLY'; plSumRefresh(fm); return; }
  if (t.name === 'isFamily') { const fi = t.closest('form').querySelector('input[name=maxDeps]'); if (fi) { fi.disabled = !t.checked; if (t.checked && !(+fi.value >= 1)) fi.value = 2; if (!t.checked) fi.value = ''; } return; }
  if (t.name === 'unl' && t.closest('form[data-form=room]')) { const mi = t.closest('form').querySelector('input[name=max]'); mi.disabled = t.checked; if (t.checked) mi.value = ''; return; }
  if (t.id === 'roleSel') { setRole(t.value); return; }
  if (t.id === 'pfis') { ui.pfis = t.value; pgReset('pfinv'); pgRefresh('pfinv'); return; }
  if (t.id === 'pfbs') { ui.pfbs = t.value; pgReset('pfbk'); pgRefresh('pfbk'); return; }
  if (t.id === 'pfaf') { ui.pfAct = t.value; pgReset('pfact'); pgRefresh('pfact'); return; }
  if (t.id === 'pfrom' || t.id === 'pto') { if (t.value) { ui[t.id] = t.value; pgReset('shift'); render(); } return; }
  if (t.id === 'xev' || t.id === 'xrs') { ui[t.id] = t.value; pgReset('access'); pgRefresh('access'); return; }
  if (t.name && t.name.startsWith('mode_') && t.closest('.ent-row')) { const row = t.closest('.ent-row'), on = t.value === 'limited', li = row.querySelector('input[type=number]'); li.disabled = !on; row.classList.toggle('lm', on); row.classList.toggle('no', t.value === 'none'); row.querySelector('select[name^=per_]').disabled = !on; if (on && !li.value) li.value = 2; return; }
  if (t.id === 'cancelCode') { ui.cancelCode = t.value; return; }
  if (t.classList && t.classList.contains('er-pick')) { const r = t.closest('[data-erow]'), nm = r.querySelector('.er-nm'), isNew = t.value === '__new'; nm.hidden = !isNew; if (isNew) nm.focus(); entSyncPicks(t.closest('form')); return; }
  if (t.classList && t.classList.contains('er-mode')) { const r = t.closest('[data-erow]'), lm = t.value === 'limited'; r.querySelector('.er-n').disabled = !lm; r.querySelector('.er-per').disabled = !lm; if (lm) r.querySelector('.er-n').focus(); return; }
  if (t.id === 'ccoach' || t.id === 'cstatus' || t.id === 'ctype') { ui[t.id] = t.value; ui.cpage = 1; $('#cbody').innerHTML = classBody(); const cc = $('#cchips'); if (cc) cc.innerHTML = chipsHtml(); return; }
  if (t.dataset.cf && ui.cf) { const k = t.dataset.cf, prev = ui.cf[k]; ui.cf[k] = t.value; if (k === 'date') { const span = ui.cf.endDate && prev ? Math.max(0, Math.round((new Date(ui.cf.endDate + 'T00:00:00') - new Date(prev + 'T00:00:00')) / 864e5)) : 0; ui.cf.endDate = addDays(t.value, span); if (!ui.cf.recur) ui.cf.endDate = t.value; }
    if (k === 'endDate') { if (!t.value || t.value < ui.cf.date) ui.cf.endDate = ui.cf.date; if (ui.cf.endDate > ui.cf.date && !ui.cf.recur) { ui.cf.recur = true; ui.cf.days = [new Date(ui.cf.date + 'T00:00:00').getDay()]; } else if (ui.cf.endDate === ui.cf.date) ui.cf.recur = false; rerenderDrawer(); return; } if (k === 'branch') { const rs = classRooms(t.value), cs = branchCoaches(t.value); ui.cf.room = rs[0] || ''; if (!cs.includes(ui.cf.coach)) ui.cf.coach = cs[0] || ''; ui.cf.plans = ui.cf.plans.filter(p => { const tt = tier(p); return tt && tierAt(tt, t.value); }); if (!ui.cf.plans.length) ui.cf.plans = S.tiers.filter(tt => tierAt(tt, t.value)).map(tt => tt.name); rerenderDrawer(); return; }
    if (['coach', 'room', 'date', 'endDate', 'start', 'end', 'cap'].includes(k)) rerenderDrawer(); return; }
  if (t.id === 'csScope') { ui.csScope = t.value; render(); return; }
  if (t.id === 'rmst') { ui.rmst = t.value; pgReset('rooms'); pgRefresh('rooms'); return; }
  if (t.id === 'bst') { ui.bst = t.value; pgReset('branches'); pgRefresh('branches'); return; }
  if (t.id === 'brm') { ui.brm = t.value; pgReset('branches'); pgRefresh('branches'); return; }
  if (t.id === 'acat' || t.id === 'arole') { ui[t.id] = t.value; pgReset('audit'); pgRefresh('audit'); return; }
  if (t.name === 'cat' && t.closest && t.closest('#catRow')) { t.closest('#catRow').classList.toggle('no-pm', t.value !== 'bank'); const h = $('#catHint'); if (h) h.textContent = catDesc(t.value); return; }
  if (t.id === 'ptype') { ui.ptype = t.value; pgReset('promos'); pgRefresh('promos'); return; }
  if (t.id === 'pstatus') { ui.pstatus = t.value; pgReset('promos'); pgRefresh('promos'); return; }
  if (t.id === 'plfac') { ui.plfac = t.value; pgReset('plans'); render(); return; }
  if (t.id === 'plsort') { ui.plsort = t.value; pgReset('plans'); render(); return; }
  if (t.id === 'plstatus') { ui.plstatus = t.value; pgReset('plans'); pgRefresh('plans'); return; }
  if (t.id === 'ustatus') { ui.ustatus = t.value; pgReset('users'); pgRefresh('users'); return; }
  if (t.id === 'shmethod' || t.id === 'shstatus') { ui[t.id === 'shmethod' ? 'shMethod' : 'shStatus'] = t.value; pgReset('shift'); pgRefresh('shift'); return; }
  if (t.id === 'urole') { ui.urole = t.value; pgReset('users'); pgRefresh('users'); return; }
  if (t.dataset.accentCustom !== undefined) { prefs.customAccent = t.value; prefs.accent = 'custom'; savePrefs(); applyTheme(); render(); return; }
  if (t.dataset.pref) { prefs[t.dataset.pref] = t.value; savePrefs(); applyTheme(); render(); return; }
  if (t.id === 'sbAvail') { ui.subAvail = t.checked; render(); return; }
  if (t.id === 'qbAvail') { ui.qb.avail = t.checked; render(); return; }
  if (t.classList && t.classList.contains('lg-file')) { const box = t.closest('[data-lg]'), fl = t.files[0]; t.value = ''; readPhoto(fl, 192, d => lgSet(box, d)); return; }
  if (t.id === 'emPhoto') { emCapture(); const fl = t.files[0]; t.value = ''; readPhoto(fl, 160, d => { if (ui.em) { ui.em.photo = d; render(); } }); return; }
  if (t.id === 'profPhoto') { setProfPhoto(t.files[0]); return; }
  if (t.id === 'memImp') { const f = t.files[0]; t.value = ''; if (can('member.import')) memImportFile(f); return; }
  if (t.id === 'photoIn') { setObPhoto(t.files[0]); return; }
  if (t.dataset.dph !== undefined) { const i = +t.dataset.dph; readPhoto(t.files[0], 128, d => { if (ui.ob.deps[i]) { ui.ob.deps[i].photo = d; render(); } }); return; }
  if (t.dataset.dep) { const key = t.dataset.dep.split(':')[1]; if (['rel', 'dob', 'entry'].includes(key)) { ui.obErr = []; render(); } return; }
  if (t.dataset.ob) {
    if (LIVE_FIELDS.has(t.dataset.ob)) return;
    const f = t.dataset.ob, ob = ui.ob; ob[f] = t.value; ui.obErr = [];
    if (f === 'branch') { const av = S.tiers.filter(x => tierAt(x, ob.branch) && planOn(x)); if (av.length && !av.some(x => x.name === ob.plan)) ob.plan = av[0].name; }
    if (f === 'plan' || f === 'term' || f === 'mode' || f === 'branch') {
      const tt = tier(ob.plan); ob.deps = ob.deps.slice(0, tt.maxDeps);
      if (ob.promo && !applicablePromos(ob.plan, ob.term).some(p => p.id === ob.promo)) ob.promo = '';
      if (f === 'mode') { ob.member = ''; ui.renewOpen = false; }
    }
    if (f === 'member' && t.value) { const m = member(t.value); ob.plan = m.tier; ob.term = m.term; ob.branch = memBranch(m); }
    render(); return;
  }
  const f = t.closest('form[data-calc="freeze"]');
  if (f) { const m = member(f.dataset.id), tt = tier(m.tier), d = +f.elements.days.value; $('#frzHint').textContent = d > tt.freezeMax ? `${d} days exceeds the ${tt.name} limit of ${tt.freezeMax} days.` : `${d} days — within the ${tt.name} limit of ${tt.freezeMax} days.`; }
});

/* live demo feed: a random ACTIVE member taps their card every ~28s */
setInterval(() => { if (runDailyBackup() && ui.settingsPage && ui.stab === 'backup') render(); }, 60000);
setInterval(() => {
  if (!ui.live || document.hidden) return;
  const pool = MEMS().filter(m => m.card && status(m) === 'ACTIVE'); if (!pool.length) return;
  tapCard(pool[Math.floor(Math.random() * pool.length)].card);
  if (!ui.modal && (ui.tab === 'card' || ui.tab === 'dashboard')) render(); else { renderBell(); save(); }
}, 28000);

/* A class flips to IN PROGRESS when its start time arrives (and to COMPLETED at its end), without a reload */
const classSig = () => S.sessions.map(x => sStatus(x)[0].slice(0, 2)).join('');
let lastClassSig = classSig();
setInterval(() => {
  const sig = classSig(); if (sig === lastClassSig) return;
  const a = document.activeElement, editing = a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName);
  if (ui.modal || ui.drawer || editing) return;   // wait until the user is done; the next tick tries again
  lastClassSig = sig; render();
}, 15000);

/* donut hover: the centre shows the slice name and value in the accent colour, like the value tip on a hovered bar */
const dnHover = (ev, on) => { const t = ev.target.closest && ev.target.closest('.dn-sm .dn-seg, .dn-sm .dn-lg li'); if (!t) return; const dn = t.closest('.dn'), c = dn && dn.querySelector('.dn-c'); if (!c) return; const b = c.querySelector('b'), sp = c.querySelector('span'); if (on) { if (c.dataset.b == null) { c.dataset.b = b.textContent; c.dataset.s = sp.textContent; } b.textContent = t.dataset.v; sp.textContent = t.dataset.n; c.classList.add('hov'); dn.dataset.hv = t.classList.contains('dn-seg') ? [...t.classList].find(x => /^s\d+$/.test(x)) : [...t.classList].find(x => /^s\d+$/.test(x)); } else if (c.dataset.b != null) { b.textContent = c.dataset.b; sp.textContent = c.dataset.s; delete c.dataset.b; delete c.dataset.s; c.classList.remove('hov'); delete dn.dataset.hv; } };
document.addEventListener('mouseover', ev => dnHover(ev, true));
document.addEventListener('mouseout', ev => dnHover(ev, false));
render();
})();
