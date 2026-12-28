/* ============================================================
   data.js — seeded demo state (dates are relative to "today").
   ~2,300 members in production; 22 sample records here.
   ============================================================ */
const STORAGE_KEY = 'riverside-mms-v2';
const SAMPLE_V = 7;   // bump to reload the sample data (now seeded per branch) once in every browser

const fmtISO = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const TODAY = fmtISO(new Date());
const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return fmtISO(d); };
const atTime = (isoDate, hhmm) => new Date(isoDate + 'T' + hhmm + ':00').toISOString();

/* Previous months' income (USD) and the last 14 days of visits */
const BASE_INCOME = [9800, 10450, 11200, 12600, 13900, 5400];
const BASE_VISITS = [212, 198, 175, 230, 241, 188, 164, 219, 205, 226, 238, 193, 171, 224];
const BASE_VISITS_TODAY = 96;

function seedState() {
  const tiers = [
    { name: 'Silver',      created: addDays(TODAY, -380), monthly: 35, yearly: 350, joiningFee: 10, durationDays: 30, isFamily: false, freezeMax: 14, maxDeps: 0, courts: false, perks: ['Gym floor & locker rooms', 'Group classes', 'Individual membership'] },
    { name: 'Gold Family', created: addDays(TODAY, -350), monthly: 55, yearly: 550, joiningFee: 15, durationDays: 30, isFamily: true, freezeMax: 30, maxDeps: 3, courts: true,  perks: ['Everything in Silver', 'Swimming pool', 'Tennis court booking', 'Up to 3 dependents'] },
    { name: 'Platinum',    created: addDays(TODAY, -300), monthly: 85, yearly: 850, joiningFee: 20, durationDays: 30, isFamily: true, freezeMax: 60, maxDeps: 4, courts: true,  perks: ['Everything in Gold', 'Priority court slots', 'Guest passes', 'Up to 4 dependents'] }
  ];
  const ENT = {
    'Silver': { free: { mode: 'included' }, machines: { mode: 'addon' }, sauna: { mode: 'none' }, pool: { mode: 'none' }, courts: { mode: 'limited', limit: 2, per: 'month', note: 'Quota' }, recovery: { mode: 'none' } },
    'Gold Family': { free: { mode: 'included' }, machines: { mode: 'included' }, sauna: { mode: 'limited', limit: 2, per: 'week', note: 'Limited' }, pool: { mode: 'included' }, courts: { mode: 'priority', note: 'Priority booking' }, recovery: { mode: 'optional' } },
    'Platinum': { free: { mode: 'included' }, machines: { mode: 'included' }, sauna: { mode: 'unlimited', note: '(Unlimited / តាមម៉ោង)' }, pool: { mode: 'included' }, courts: { mode: 'priority', note: 'Unlimited / Priority' }, recovery: { mode: 'included' } }
  };
  tiers.forEach(t => { t.ent = ENT[t.name]; });
  const settings = {
    cardFee: 3,                 // Club Access Card issue fee, per card
    deskDiscountCapPct: 20,     // Front Desk may not discount more than this % without Admin override
    extDiscounts: [
      { id: 'none',      label: 'No external discount', type: 'none',    value: 0 },
      { id: 'student',   label: 'Student (10%)',        type: 'percent', value: 10 },
      { id: 'corporate', label: 'Corporate partner (10%)', type: 'percent', value: 10 },
      { id: 'referral',  label: 'Member referral ($10)', type: 'amount', value: 10 },
      { id: 'custom',    label: 'Custom amount…',       type: 'custom',  value: 0 }
    ]
  };
  const promos = [
    { id: 'PR-1', code: 'WELCOME10', name: 'Welcome offer — 10% off', plans: [], term: 'any', type: 'percent', value: 10, start: addDays(TODAY, -10), end: addDays(TODAY, 50), active: true, used: 12, limit: 50 },
    { id: 'PR-2', code: 'STAFF5', name: 'Staff referral — $5 off', plans: [], term: 'any', type: 'amount', value: 5, start: addDays(TODAY, -30), end: addDays(TODAY, 60), active: true, used: 3, limit: null },
    { id: 'PR-3', code: 'NY2027-GOLD', name: 'New Year — Gold & Platinum', plans: ['Gold Family', 'Platinum'], term: 'any', type: 'percent', value: 15, start: addDays(TODAY, -20), end: addDays(TODAY, 10), active: true, used: 30, limit: 30 },
    { id: 'PR-5', code: 'SUMMER27', name: 'Summer kick-off — 20% off', plans: [], term: 'any', type: 'percent', value: 20, start: addDays(TODAY, 15), end: addDays(TODAY, 75), active: true, used: 0, limit: 100 },
    { id: 'PR-6', code: 'FLASH5', name: 'Flash sale — $5 off', plans: [], term: 'any', type: 'amount', value: 5, start: addDays(TODAY, -45), end: addDays(TODAY, -15), active: true, used: 22, limit: 60 },
    { id: 'PR-4', code: 'KHMERNY', name: 'Khmer New Year — all plans', plans: [], term: 'any', type: 'percent', value: 10, start: addDays(TODAY, -30), end: addDays(TODAY, 30), active: false, used: 18, limit: 40 }
  ];

  const P = ['012', '015', '017', '069', '077', '085', '092', '096'];
  let i = 0;
  const mk = (name, tier, term, off, x = {}) => {
    const k = i++;
    return Object.assign({
      id: 'M-' + (1001 + k), name, tier, term, card: 'RSC-' + (480101 + k),
      phone: `${P[k % 8]} ${100 + (k * 137) % 900} ${100 + (k * 211) % 900}`,
      expiry: addDays(TODAY, off), frozen: false, frozenUntil: null, joined: addDays(TODAY, -(200 + k * 29)),
      parentId: null, rel: null, photo: null, inside: false, lastIn: null, branch: 'B-1'
    }, x);
  };
  const ago = min => new Date(Date.now() - min * 60000).toISOString();
  const G = 'Gold Family';
  const members = [
    mk('Sokha Chan', G, 'Yearly', 210, { inside: true, lastIn: ago(52) }), mk('Dara Vong', 'Silver', 'Monthly', 12),
    mk('Srey Pich', 'Platinum', 'Yearly', 320, { inside: true, lastIn: ago(95) }), mk('Vanna Heng', 'Silver', 'Monthly', -9),
    mk('Rithy Meas', G, 'Monthly', 18), mk('Chantha Lim', 'Platinum', 'Monthly', 5),
    mk('Bopha Keo', 'Silver', 'Yearly', 140), mk('Sopheak Ly', G, 'Yearly', -22),
    mk('Kunthea Sam', G, 'Monthly', 25, { frozen: true, frozenUntil: addDays(TODAY, 14) }),
    mk('Vibol Tep', 'Silver', 'Monthly', 3), mk('Malis Chhun', 'Platinum', 'Yearly', 260, { inside: true, lastIn: ago(20) }),
    mk('Narith Oum', G, 'Monthly', 9), mk('Sophea Kang', 'Silver', 'Monthly', -2),
    mk('Piseth Mao', G, 'Yearly', 90), mk('Emma Wilson', 'Platinum', 'Yearly', 180, { inside: true, lastIn: ago(33) }),
    mk('Thida Pen', 'Silver', 'Yearly', 200, { frozen: true, frozenUntil: addDays(TODAY, 20) }),
    // dependents inherit plan / expiry / frozen state from the main member
    mk('Rina Chan', G, 'Yearly', 0, { parentId: 'M-1001', rel: 'Spouse' }),
    mk('Visal Chan', G, 'Yearly', 0, { parentId: 'M-1001', rel: 'Child' }),
    mk('Dalin Pich', 'Platinum', 'Yearly', 0, { parentId: 'M-1003', rel: 'Spouse' }),
    mk('Sovann Pich', 'Platinum', 'Yearly', 0, { parentId: 'M-1003', rel: 'Child' }),
    mk('Mealea Pich', 'Platinum', 'Yearly', 0, { parentId: 'M-1003', rel: 'Child' }),
    mk('Mony Meas', G, 'Monthly', 0, { parentId: 'M-1005', rel: 'Child' }),
    // ---- Branch Club - Battambang (B-2) sample members: M-1023 .. M-1030
    mk('Chenda Ouk', 'Silver', 'Monthly', 20, { branch: 'B-2' }), mk('Rotha Nget', G, 'Yearly', 240, { branch: 'B-2', inside: true, lastIn: ago(25) }),
    mk('Sreyneang Mom', 'Platinum', 'Yearly', 300, { branch: 'B-2' }), mk('Visoth Pen', 'Silver', 'Monthly', -5, { branch: 'B-2' }),
    mk('Kosal Heng', G, 'Monthly', 11, { branch: 'B-2' }), mk('Bopha Sim', 'Silver', 'Yearly', 150, { branch: 'B-2', inside: true, lastIn: ago(40) }),
    mk('Pheakdey Lor', G, 'Monthly', 7, { branch: 'B-2', frozen: true, frozenUntil: addDays(TODAY, 10) }),
    mk('Sokly Nget', G, 'Yearly', 0, { branch: 'B-2', parentId: 'M-1024', rel: 'Child' })
  ];

  /* itemised receipts */
  const rc = (n, mid, daysAgo, time, method, o = {}) => {
    const m = members.find(x => x.id === mid), t = tiers.find(x => x.name === m.tier);
    const base = m.term === 'Yearly' ? t.yearly : t.monthly, promo = o.promo || 0, ext = o.ext || 0, fee = o.fee || 0;
    const day = addDays(TODAY, -daysAgo);
    return { id: 'R-' + (7000 + n), memberId: mid, tier: m.tier, term: m.term, base, promoCode: o.code || null, promo, extLabel: o.extLabel || null, ext, cardFee: fee,
             total: Math.max(0, base - promo - ext) + fee, method, by: o.by || 'Bunna Seng', branch: m.branch, at: atTime(day, time), date: day, kind: o.kind || 'Renewal' };
  };
  const receipts = [
    rc(1, 'M-1005', 12, '10:20', 'KHQR'), rc(2, 'M-1006', 10, '14:05', 'Card'), rc(3, 'M-1002', 9, '09:40', 'Cash'),
    rc(4, 'M-1012', 8, '16:15', 'KHQR'), rc(5, 'M-1003', 7, '11:30', 'Card', { code: 'NY2027-GOLD', promo: 50 }),
    rc(6, 'M-1010', 5, '08:55', 'Cash', { code: 'STAFF5', promo: 5 }), rc(7, 'M-1014', 3, '13:10', 'KHQR', { extLabel: 'Corporate partner (10%)', ext: 55 }),
    rc(8, 'M-1002', 0, '08:10', 'Cash'), rc(9, 'M-1006', 0, '09:25', 'KHQR'), rc(10, 'M-1015', 0, '10:05', 'Card', { code: 'NY2027-GOLD', promo: 50, fee: 3, kind: 'New member' }),
    // Battambang
    rc(11, 'M-1023', 11, '09:10', 'Cash', { by: 'Dany Keo' }), rc(12, 'M-1024', 6, '15:20', 'KHQR', { by: 'Dany Keo', fee: 3, kind: 'New member' }),
    rc(13, 'M-1027', 4, '10:45', 'Card', { by: 'Dany Keo' }), rc(14, 'M-1025', 0, '08:35', 'KHQR', { by: 'Dany Keo', code: 'WELCOME10', promo: 85 }),
    rc(15, 'M-1028', 0, '11:00', 'Cash', { by: 'Dany Keo', fee: 3, kind: 'New member' })
  ];

  /* sample days inside the current Mon-Sun week (never past Sunday) so the coach filters always have data */
  const SUN = addDays(TODAY, 6 - ((new Date(TODAY + 'T00:00:00').getDay() + 6) % 7)), wkDay = n => { const x = addDays(TODAY, n); return x > SUN ? SUN : x; };
  const sess = (id, title, type, time, loc, coach, cap, booked, date = TODAY, minutes = 60, extra = {}) => Object.assign({ id, title, type, time, loc, coach, cap, booked, att: {}, date, minutes, cancelled: false, waitlist: 0 }, extra);
  const sessions = [
    sess('S1', 'Morning Yoga', 'Class', '06:30', 'Studio A', 'Sokun Pheng', 15, ['M-1001', 'M-1003', 'M-1005', 'M-1007', 'M-1011', 'M-1012', 'M-1014', 'M-1015', 'M-1002', 'M-1006', 'M-1010', 'M-1017', 'M-1019']),
    sess('S2', 'HIIT Circuit', 'Class', '07:30', 'Gym floor', 'Maly Sorn', 8, ['M-1001', 'M-1003', 'M-1005', 'M-1006', 'M-1011', 'M-1012', 'M-1014', 'M-1015']),
    sess('S3', 'Tennis — Court 1', 'Court', '08:00', 'Tennis court 1', 'Sokun Pheng', 4, ['M-1003', 'M-1011']),
    sess('S4', 'Tennis — Court 2', 'Court', '09:00', 'Tennis court 2', 'Sokun Pheng', 4, ['M-1005', 'M-1014', 'M-1015', 'M-1006']),
    sess('S5', 'Aqua Aerobics', 'Class', '09:30', 'Swimming pool', 'Maly Sorn', 20, ['M-1001', 'M-1005', 'M-1011', 'M-1014']),
    sess('S6', 'Spin Class', 'Class', '17:30', 'Studio B', 'Maly Sorn', 10, ['M-1001', 'M-1002', 'M-1003', 'M-1006', 'M-1010', 'M-1012', 'M-1015']),
    sess('S7', 'Tennis — Court 2', 'Court', '20:00', 'Tennis court 2', 'Sokun Pheng', 4, ['M-1003', 'M-1011', 'M-1014', 'M-1015'], TODAY, 60, { waitlist: 2 }),   // full + 2 members waiting = the "Request" sample
    sess('S8', 'Morning Yoga', 'Class', '06:30', 'Studio A', 'Sokun Pheng', 15, ['M-1001', 'M-1005', 'M-1011'], addDays(TODAY, -2)),
    sess('S9', 'HIIT Circuit', 'Class', '07:30', 'Gym floor', 'Maly Sorn', 8, ['M-1001', 'M-1002'], addDays(TODAY, -1), 45),
    sess('S10', 'Aqua Aerobics', 'Class', '09:30', 'Swimming pool', 'Maly Sorn', 20, ['M-1005', 'M-1014', 'M-1015'], addDays(TODAY, 1)),
    sess('S11', 'Pilates', 'Class', '18:00', 'Studio A', 'Sokun Pheng', 15, ['M-1003'], addDays(TODAY, 1), 55, { cancelled: true, cancelReason: 'Coach unavailable' }),
    sess('S12', 'Spin Class', 'Class', '17:30', 'Studio B', 'Maly Sorn', 10, ['M-1001', 'M-1002', 'M-1003', 'M-1006', 'M-1010', 'M-1012', 'M-1015', 'M-1014', 'M-1011', 'M-1007'], addDays(TODAY, 2), 45, { waitlist: 3, subFor: 'Vichet Tan' }),
    sess('S13', 'Tennis — Court 1', 'Court', '08:00', 'Tennis court 1', 'Sokun Pheng', 4, ['M-1003', 'M-1011', 'M-1005', 'M-1014'], addDays(TODAY, 3), 90),
    sess('S14', 'Zumba', 'Class', '10:00', 'Studio A', 'Maly Sorn', 25, ['M-1006', 'M-1012'], addDays(TODAY, 4)),
    sess('S15', 'Morning Yoga', 'Class', '06:30', 'Studio A', 'Sokun Pheng', 15, [], addDays(TODAY, 5)),
    // Battambang (rooms: Gym = unlimited, Steam room = 10)
    sess('S16', 'Morning Strength', 'Class', '06:30', 'Gym', 'Vichet Tan', 20, ['M-1023', 'M-1024', 'M-1025', 'M-1027', 'M-1028']),
    sess('S17', 'Evening Boot Camp', 'Class', '17:30', 'Gym', 'Vichet Tan', 25, ['M-1024', 'M-1025', 'M-1027']),
    sess('S18', 'Private Steam Session', 'Class', '18:30', 'Steam room', 'Vichet Tan', 2, ['M-1025', 'M-1030'], TODAY, 45, { waitlist: 1 }),
    sess('S19', 'Morning Strength', 'Class', '06:30', 'Gym', 'Vichet Tan', 20, ['M-1023', 'M-1024', 'M-1028'], addDays(TODAY, -1)),
    sess('S20', 'Evening Boot Camp', 'Class', '17:30', 'Gym', 'Vichet Tan', 25, ['M-1025'], addDays(TODAY, 2)),
    // Samples for the coach "Request" and "Cancelled" filters (today, so they always fall in the current week)
    sess('S21', 'Evening Pilates', 'Class', '19:00', 'Studio A', 'Sokun Pheng', 15, ['M-1003', 'M-1011'], TODAY, 55, { cancelled: true, cancelReason: 'Low attendance' }),
    sess('S22', 'Sunset Stretch', 'Class', '18:00', 'Gym', 'Vichet Tan', 20, ['M-1023'], TODAY, 60, { cancelled: true, cancelReason: 'Coach unavailable' }),
    // more \"Request\" samples (full session + members waiting for a spot)
    sess('S23', 'Private Pilates', 'Class', '10:00', 'Studio A', 'Sokun Pheng', 3, ['M-1003', 'M-1006', 'M-1011'], wkDay(1), 55, { waitlist: 3 }),
    sess('S24', 'Tennis \u2014 Court 1', 'Court', '16:00', 'Tennis court 1', 'Sokun Pheng', 4, ['M-1005', 'M-1014', 'M-1015', 'M-1002'], wkDay(2), 90, { waitlist: 1 }),
    sess('S27', 'Small-group Power Hour', 'Class', '17:00', 'Gym', 'Vichet Tan', 4, ['M-1024', 'M-1025', 'M-1027', 'M-1028'], wkDay(1), 60, { waitlist: 2 }),
    // more \"Cancelled\" samples
    sess('S25', 'Morning Yoga', 'Class', '06:30', 'Studio A', 'Sokun Pheng', 15, ['M-1001', 'M-1005'], wkDay(2), 60, { cancelled: true, cancelReason: 'Public holiday' }),
    sess('S26', 'Tennis \u2014 Court 2', 'Court', '09:00', 'Tennis court 2', 'Sokun Pheng', 4, ['M-1014', 'M-1015'], wkDay(3), 60, { cancelled: true, cancelReason: 'Court resurfacing' }),
    sess('S28', 'Evening Boot Camp', 'Class', '17:30', 'Gym', 'Vichet Tan', 25, ['M-1024', 'M-1028'], wkDay(2), 60, { cancelled: true, cancelReason: 'Low attendance' }),
    sess('S29', 'Steam Recovery', 'Class', '19:00', 'Steam room', 'Vichet Tan', 10, ['M-1025'], wkDay(3), 45, { cancelled: true, cancelReason: 'Steam room maintenance' }),
    // a busy day: many sessions on the same date (today) for each coach
    sess('S30', 'Lap Swim Coaching', 'Class', '07:00', 'Swimming pool', 'Sokun Pheng', 12, ['M-1002', 'M-1006', 'M-1011'], TODAY, 60),
    sess('S31', 'Beginner Tennis', 'Court', '10:30', 'Tennis court 1', 'Sokun Pheng', 4, ['M-1007', 'M-1010', 'M-1013'], TODAY, 60),
    sess('S32', 'Mobility Flow', 'Class', '12:00', 'Studio A', 'Sokun Pheng', 15, ['M-1001', 'M-1003', 'M-1005', 'M-1012', 'M-1014', 'M-1015'], TODAY, 45),
    sess('S33', 'Strength Basics', 'Class', '14:00', 'Gym floor', 'Sokun Pheng', 10, ['M-1006', 'M-1011', 'M-1015', 'M-1016'], TODAY, 60),
    sess('S34', 'Junior Tennis Clinic', 'Court', '16:00', 'Tennis court 2', 'Sokun Pheng', 4, ['M-1019', 'M-1021'], TODAY, 60),
    sess('S35', 'Evening Barre', 'Class', '17:30', 'Studio A', 'Sokun Pheng', 15, ['M-1001', 'M-1003', 'M-1005', 'M-1006', 'M-1010', 'M-1012', 'M-1014', 'M-1015'], TODAY, 60),
    sess('S36', 'Early Bird Cardio', 'Class', '06:00', 'Gym', 'Vichet Tan', 20, ['M-1023', 'M-1026', 'M-1027', 'M-1029'], TODAY, 45),
    sess('S37', 'Lunch Express HIIT', 'Class', '12:15', 'Gym', 'Vichet Tan', 25, ['M-1024', 'M-1025', 'M-1027', 'M-1028', 'M-1029', 'M-1023'], TODAY, 30),
    sess('S38', 'Core & Abs', 'Class', '15:00', 'Gym', 'Vichet Tan', 20, ['M-1025', 'M-1028', 'M-1024'], TODAY, 45),
    sess('S39', 'Steam Detox', 'Class', '16:30', 'Steam room', 'Vichet Tan', 10, ['M-1024', 'M-1030'], TODAY, 45),
    sess('S40', 'Night Stretch', 'Class', '19:30', 'Gym', 'Vichet Tan', 20, ['M-1023'], TODAY, 45)
  ];

  sessions.forEach(x => { if (x.cancelled) { x.voided = x.booked.slice(); x.booked = []; x.waitlist = 0; x.att = {}; } });
  const freezes = [
    { id: 'FR-100', memberId: 'M-1009', days: 14, start: addDays(TODAY, -5), reason: 'Family travel to Siem Reap', by: 'Bunna Seng', status: 'APPROVED', approvedBy: 'Sreymom Ek', approvedAt: ago(7200), at: ago(7500) },
    { id: 'FR-101', memberId: 'M-1005', days: 14, start: addDays(TODAY, 2), reason: 'Business trip to Siem Reap', by: 'Bunna Seng', status: 'PENDING', at: ago(180) },
    { id: 'FR-102', memberId: 'M-1012', days: 21, start: addDays(TODAY, 1), reason: 'Knee injury — rest advised', by: 'Bunna Seng', status: 'PENDING', at: ago(360) },
    { id: 'FR-103', memberId: 'M-1027', days: 10, start: addDays(TODAY, 3), reason: 'Work trip to Phnom Penh', by: 'Dany Keo', status: 'PENDING', at: ago(90) }
  ];

  const M_ = 'Main entrance', W_ = 'Free-weights zone', X_ = 'Machine zone', S_ = 'Steam / Sauna', P_ = 'Swimming pool', T_ = 'Tennis courts', R_ = 'Recovery lounge';
  const H = (id, min, memberId, door, type, reason, extra = {}) => Object.assign({ id: 'VH' + id, memberId, type, t: ago(min), door }, reason ? { reason, note: reason } : {}, extra);
  const D1 = 1440;
  const hist = [
    H(1, D1 * 1 + 40, 'M-1002', P_, 'DENIED', 'TIER_RESTRICTED'), H(2, D1 * 1 + 30, 'M-1002', P_, 'IN', null, { ovr: true, note: 'Override: Guest day pass issued' }),
    H(3, D1 * 2 + 300, 'M-1007', P_, 'DENIED', 'TIER_RESTRICTED'), H(4, D1 * 5 + 120, 'M-1007', P_, 'DENIED', 'TIER_RESTRICTED'), H(5, D1 * 5 + 110, 'M-1007', P_, 'IN', null, { ovr: true, note: 'Override: Sales trial of Gold facilities' }),
    H(6, D1 * 3 + 200, 'M-1002', X_, 'DENIED', 'TIER_RESTRICTED'), H(7, D1 * 6 + 90, 'M-1002', X_, 'DENIED', 'TIER_RESTRICTED'),
    H(8, D1 * 4 + 150, 'M-1010', S_, 'DENIED', 'TIER_RESTRICTED'), H(9, D1 * 9 + 60, 'M-1010', R_, 'DENIED', 'TIER_RESTRICTED'), H(10, D1 * 7 + 400, 'M-1013', S_, 'DENIED', 'TIER_RESTRICTED'),
    H(11, D1 * 1 + 500, 'M-1013', M_, 'DENIED', 'EXPIRED'), H(12, D1 * 2 + 80, 'M-1004', M_, 'DENIED', 'EXPIRED'), H(13, D1 * 8 + 30, 'M-1004', M_, 'DENIED', 'EXPIRED'),
    H(14, D1 * 3 + 60, 'M-1008', M_, 'DENIED', 'EXPIRED'), H(15, D1 * 3 + 50, 'M-1008', M_, 'IN', null, { ovr: true, note: 'Override: Renewal payment in progress' }),
    H(16, D1 * 2 + 600, 'M-1009', M_, 'DENIED', 'FROZEN'), H(17, D1 * 4 + 700, 'M-1016', M_, 'DENIED', 'FROZEN'),
    H(18, D1 * 1 + 200, 'M-1007', T_, 'DENIED', 'QUOTA_EXCEEDED'), H(19, D1 * 7 + 220, 'M-1002', T_, 'DENIED', 'QUOTA_EXCEEDED'),
    H(20, D1 * 2 + 360, 'M-1012', S_, 'DENIED', 'QUOTA_EXCEEDED'), H(21, D1 * 2 + 350, 'M-1012', S_, 'IN', null, { ovr: true, note: 'Override: Manager approved an extra session' }), H(22, D1 * 6 + 260, 'M-1014', S_, 'DENIED', 'QUOTA_EXCEEDED'), H(23, D1 * 2 + 420, 'M-1005', S_, 'DENIED', 'QUOTA_EXCEEDED'),
    H(24, D1 * 1 + 700, 'M-1005', P_, 'IN'), H(25, D1 * 1 + 650, 'M-1005', M_, 'IN'), H(26, D1 * 1 + 560, 'M-1005', M_, 'OUT', null, { note: '1h 30m' }),
    H(27, D1 * 2 + 700, 'M-1006', T_, 'IN'), H(28, D1 * 3 + 500, 'M-1006', W_, 'IN'), H(29, D1 * 3 + 300, 'M-1015', S_, 'IN'), H(30, D1 * 3 + 265, 'M-1015', S_, 'OUT', null, { note: '35m' }),
    H(31, D1 * 4 + 300, 'M-1011', P_, 'IN'), H(32, D1 * 4 + 280, 'M-1015', X_, 'IN'), H(33, D1 * 5 + 620, 'M-1001', W_, 'IN'), H(34, D1 * 5 + 560, 'M-1014', X_, 'IN'), H(35, D1 * 6 + 700, 'M-1011', R_, 'IN'), H(36, D1 * 8 + 200, 'M-1003', T_, 'IN')
  ];
  const overrides = [
    { id: 'O1', at: ago(D1 * 1 + 30), memberId: 'M-1002', door: P_, denied: 'TIER_RESTRICTED', staff: 'Bunna Seng', role: 'desk', why: 'Guest day pass', note: 'Day pass issued at desk, receipt R-7009.' },
    { id: 'O2', at: ago(D1 * 2 + 350), memberId: 'M-1012', door: S_, denied: 'QUOTA_EXCEEDED', staff: 'Sreymom Ek', role: 'admin', why: 'Manager approval', note: 'Extra sauna session approved after a long training day.' },
    { id: 'O3', at: ago(D1 * 3 + 50), memberId: 'M-1008', door: M_, denied: 'EXPIRED', staff: 'Bunna Seng', role: 'desk', why: 'Payment in progress', note: 'Member is renewing; KHQR payment pending.' },
    { id: 'O4', at: ago(D1 * 5 + 110), memberId: 'M-1007', door: P_, denied: 'TIER_RESTRICTED', staff: 'Bunna Seng', role: 'desk', why: 'Sales trial', note: 'Upgrade conversation; one-off pool trial.' }
  ];
  const visits0 = [
    { id: 'V1', memberId: 'M-1011', type: 'IN', t: ago(20) }, { id: 'V2', memberId: 'M-1015', type: 'IN', t: ago(33) },
    { id: 'V3', memberId: 'M-1001', type: 'IN', t: ago(52) }, { id: 'V4', memberId: 'M-1004', type: 'DENIED', t: ago(61), note: 'EXPIRED' },
    { id: 'V5', memberId: 'M-1003', type: 'IN', t: ago(95) }, { id: 'V6', memberId: 'M-1014', type: 'OUT', t: ago(120), note: '1h 05m' },
    { id: 'V7', memberId: 'M-1028', type: 'IN', t: ago(40) }, { id: 'V8', memberId: 'M-1024', type: 'IN', t: ago(25) },
    { id: 'V9', memberId: 'M-1026', type: 'DENIED', t: ago(70), note: 'EXPIRED' }, { id: 'V10', memberId: 'M-1025', type: 'OUT', t: ago(150), note: '1h 20m' }
  ];
  const visits = [...hist, ...visits0].sort((a, b) => a.t.localeCompare(b.t));

  const notifs = [
    { id: 'N1', type: 'promo', title: 'Promo live: NY2027-GOLD', body: 'Gold Family & Platinum −15% until ' + addDays(TODAY, 20), branch: '', mid: '', t: ago(300), read: false },
    { id: 'N2', type: 'payment', title: 'Payment received', body: 'R-7010 · Emma Wilson · $803 via Card', branch: 'B-1', mid: 'M-1015', t: ago(48), read: false },
    { id: 'N3', type: 'alert', title: 'Entry denied', body: 'Vanna Heng — membership EXPIRED', branch: 'B-1', mid: 'M-1004', t: ago(61), read: false },
    { id: 'N4', type: 'checkin', title: 'Checked in', body: 'Sokha Chan tapped card at the gate', branch: 'B-1', mid: 'M-1001', t: ago(52), read: true },
    { id: 'N5', type: 'freeze', title: 'Freeze requested', body: 'FR-101 · Rithy Meas · 14 days — awaiting Admin', branch: 'B-1', mid: 'M-1005', t: ago(180), read: false },
    { id: 'N6', type: 'freeze', title: 'Freeze requested', body: 'FR-102 · Narith Oum · 21 days — awaiting Admin', branch: 'B-1', mid: 'M-1012', t: ago(360), read: false },
    { id: 'N7', type: 'payment', title: 'Payment received', body: 'R-7015 · Bopha Sim · $353 via Cash', branch: 'B-2', mid: 'M-1028', t: ago(30), read: false },
    { id: 'N8', type: 'checkin', title: 'Checked in', body: 'Bopha Sim · Main entrance', branch: 'B-2', mid: 'M-1028', t: ago(40), read: false },
    { id: 'N9', type: 'alert', title: 'Entry denied', body: 'Visoth Pen — membership EXPIRED', branch: 'B-2', mid: 'M-1026', t: ago(70), read: false },
    { id: 'N11', type: 'class', title: 'Class cancelled', body: 'Evening Pilates \u00b7 ' + TODAY + ' 19:00 \u00b7 Coach Sokun Pheng \u00b7 Low attendance \u00b7 2 bookings cancelled', branch: 'B-1', mid: '', coach: 'Sokun Pheng', t: ago(25), read: false },
    { id: 'N12', type: 'class', title: 'Class cancelled', body: 'Sunset Stretch \u00b7 ' + TODAY + ' 18:00 \u00b7 Coach Vichet Tan \u00b7 Coach unavailable \u00b7 1 booking cancelled', branch: 'B-2', mid: '', coach: 'Vichet Tan', t: ago(35), read: false },
    { id: 'N10', type: 'freeze', title: 'Freeze requested', body: 'FR-103 · Kosal Heng · 10 days — awaiting Admin', branch: 'B-2', mid: 'M-1027', t: ago(90), read: false }
  ];

  const users = [
    { id: 'U-1', branch: '', uid: 'sreymom.ek', name: 'Sreymom Ek', email: 'sreymom.ek@riverside.club', phone: '012 440 118', role: 'admin', status: 'ACTIVE', created: addDays(TODAY, -420) },
    { id: 'U-2', branch: 'B-1', uid: 'bunna.seng', name: 'Bunna Seng', email: 'bunna.seng@riverside.club', phone: '015 220 903', role: 'desk', status: 'ACTIVE', created: addDays(TODAY, -310) },
    { id: 'U-3', branch: 'B-1', uid: 'sokun.pheng', name: 'Sokun Pheng', email: 'sokun.pheng@riverside.club', phone: '017 561 274', role: 'coach', status: 'ACTIVE', created: addDays(TODAY, -290) },
    { id: 'U-4', branch: 'B-2', uid: 'vichet.tan', name: 'Vichet Tan', email: 'vichet.tan@riverside.club', phone: '069 118 342', role: 'coach', status: 'ACTIVE', created: addDays(TODAY, -240) },
    { id: 'U-5', branch: 'B-1', uid: 'maly.sorn', name: 'Maly Sorn', email: 'maly.sorn@riverside.club', phone: '077 905 611', role: 'coach', status: 'ACTIVE', created: addDays(TODAY, -180) },
    { id: 'U-6', branch: 'B-2', uid: 'dany.keo', name: 'Dany Keo', email: 'dany.keo@riverside.club', phone: '085 336 720', role: 'desk', status: 'ACTIVE', created: addDays(TODAY, -95) },
    { id: 'U-7', branch: 'B-1', uid: 'rattana.chea', name: 'Rattana Chea', email: 'rattana.chea@riverside.club', phone: '092 774 058', role: 'desk', status: 'DISABLED', created: addDays(TODAY, -60) },
    { id: 'U-8', branch: '', uid: 'piseth.long', name: 'Piseth Long', email: 'piseth.long@riverside.club', phone: '096 640 215', role: 'admin', status: 'ACTIVE', created: addDays(TODAY, -30) }
  ];
  const club = { name: 'Riverside Sports Club', tagline: 'Gym · Pool · Tennis', city: 'Phnom Penh, Cambodia', phone: '023 900 100', email: 'hello@riverside.club', members: 2300, staff: 25 };
  const branches = [
    { id: 'B-1', name: 'Main Club - Phnom Penh', address: '#45, Street 315, Tuek Thla, Sen Sok, Phnom Penh', phone: '023 900 100', open: true, primary: true, wd: ['06:00', '21:00'], we: ['07:00', '20:00'], khqr: 'KHQR-0051234',
      rooms: [
        { id: 'R-1', name: 'Gym floor', type: 'Gym', max: 80, state: 'active', created: addDays(TODAY, -380) }, { id: 'R-2', name: 'Swimming pool', type: 'Pool', max: 40, state: 'active', created: addDays(TODAY, -380) },
        { id: 'R-3', name: 'Tennis court 1', type: 'Court', max: 4, state: 'active', created: addDays(TODAY, -350) }, { id: 'R-4', name: 'Tennis court 2', type: 'Court', max: 4, state: 'active', created: addDays(TODAY, -350) },
        { id: 'R-5', name: 'Studio A', type: 'Studio', max: 25, state: 'active', created: addDays(TODAY, -300) }, { id: 'R-6', name: 'Studio B', type: 'Studio', max: 20, state: 'maintenance', created: addDays(TODAY, -300) }
      ] },
    { id: 'B-2', name: 'Branch Club - Battambang', address: 'National Road 5, Svay Pao, Battambang', phone: '053 730 200', open: true, primary: false, wd: ['06:00', '20:00'], we: ['07:00', '19:00'], khqr: 'KHQR-0057788',
      rooms: [
        { id: 'R-7', name: 'Gym', type: 'Gym', max: null, state: 'active', created: addDays(TODAY, -200) }, { id: 'R-8', name: 'Steam room', type: 'Other', max: 10, state: 'active', created: addDays(TODAY, -200) }
      ] },
    { id: 'B-3', name: 'Branch Club - Siem Reap', address: 'Sivutha Boulevard, Svay Dangkum, Siem Reap', phone: '063 964 300', open: false, primary: false, wd: ['07:00', '20:00'], we: ['08:00', '18:00'], khqr: '',
      rooms: [] }
  ];
  const A = (id, m, actor, role, cat, title, body, diff) => ({ id: 'A' + id, at: ago(m), actor, role, cat, title, body, diff });
  const audit = [
    A(14, 20, 'Bunna Seng', 'desk', 'Payments', 'Payment recorded', 'R-7010 · Vanna Heng · Silver monthly · $38 · KHQR'),
    A(13, 55, 'Sreymom Ek', 'admin', 'Plans & promos', 'Promo created', 'WELCOME10 · 10% off · all plans'),
    A(12, 95, 'Sokun Pheng', 'coach', 'Check-in', 'Attendance marked', 'Morning Yoga · Dalin Pich · present'),
    A(11, 180, 'Sreymom Ek', 'admin', 'Members', 'Freeze approved', 'F-101 · Rithy Meas · 14 days'),
    A(10, 260, 'Bunna Seng', 'desk', 'Members', 'Freeze requested', 'F-102 · Vibol Tep · 7 days · travel'),
    A(9, 420, 'Sreymom Ek', 'admin', 'Access', 'User created', 'Dany Keo · Front Desk'),
    A(8, 900, 'Bunna Seng', 'desk', 'Payments', 'Member onboarded', 'Emma Wilson · Platinum yearly · $850 · Card'),
    A(7, 1500, 'Sreymom Ek', 'admin', 'Plans & promos', 'Plan updated', 'Gold Family · $55 / month', ["-price: $50 / month","+price: $55 / month"]),
    A(6, 1700, 'Sreymom Ek', 'admin', 'Club', 'Room set to Maintenance', 'Studio B · Main Club - Phnom Penh', ["-state: active","+state: maintenance"]),
    A(5, 2900, 'Sreymom Ek', 'admin', 'Access', 'Permissions updated', '2 changes applied to Front Desk / Coach', ["-coach.card: off","+coach.card: on"]),
    A(4, 3100, 'Piseth Long', 'admin', 'Plans & promos', 'Promo turned off', 'KHMERNY', ["-active: true","+active: false"]),
    A(3, 4300, 'Bunna Seng', 'desk', 'Members', 'Member updated', 'Chantha Lim · phone number changed', ["-phone: 012 345 678","+phone: 012 345 699"]),
    A(2, 5600, 'Sreymom Ek', 'admin', 'Club', 'Branch details updated', 'Main Club - Phnom Penh · operating hours'),
    A(1, 7000, 'Sreymom Ek', 'admin', 'Access', 'User disabled', 'Rattana Chea · Front Desk')
  ];
  return { role: 'desk', sampleV: SAMPLE_V, accessSeedV: 2, overrides, users, club, audit, branches, tiers, settings, promos, members, receipts, sessions, freezes, visits, notifs,
           seq: { override: 5, session: 41, audit: 100, branch: 4, room: 9, user: 9, member: 1031, card: 480131, receipt: 7016, freeze: 104, promo: 7, notif: 13, visit: 11 } };
}
