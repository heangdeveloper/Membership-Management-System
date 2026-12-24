/* ============================================================
   permissions.js — single source of truth for RBAC.
   Navigation, buttons, notifications and the live matrix tab all
   read from here. (In production, enforce the same rules server-side.)
   ============================================================ */
const RBAC = (() => {
  const TABS = [
    { id: 'dashboard', group: 'Overview', label: 'Dashboard',              icon: 'home' },
    { id: 'onboarding', group: 'Front desk', label: 'Onboarding & checkout',  icon: 'userplus' },
    { id: 'members', group: 'Manage', label: 'Members',                icon: 'users' },
    { id: 'bookings', group: 'Manage', label: 'Classes',               icon: 'cal' },
    { id: 'club', group: 'Manage', label: 'Club Branches & Rooms',  icon: 'pin' },
    { id: 'users', group: 'Manage', label: 'User & access',          icon: 'shield' },
    { id: 'plans', group: 'Manage', label: 'Plans & promos',         icon: 'tag' },
    { id: 'shift', group: 'Report', label: 'Shift report',           icon: 'clock' },
    { id: 'receipts', group: 'Report', label: 'Income',                 icon: 'receipt' },
    { id: 'memreport', group: 'Report', label: 'Member',               icon: 'users' }
  ];

  const ACTIONS = [
    { id: 'onboard.create',   label: 'Onboard members & take checkout payment (KHQR / Cash / Card)' },
    { id: 'discount.apply',   label: 'Apply external / checkout discount (capped)' },
    { id: 'discount.override',label: 'Override discount cap' },
    { id: 'member.edit',      label: 'Edit members & family links' },
    { id: 'member.delete',    label: 'Delete members' },
    { id: 'member.import',    label: 'Import members from Excel' },
    { id: 'receipt.refund',   label: 'Refund a customer payment' },
    { id: 'member.override',  label: 'Override member status (extend expiry, suspend / reinstate)' },
    { id: 'card.tap',         label: 'Self-service card check-in / out' },
    { id: 'card.monitor',     label: 'View live card monitor & INSIDE roster' },
    { id: 'access.override',  label: 'Staff override of denied card entries' },
    { id: 'freeze.request',   label: 'Submit freeze requests' },
    { id: 'freeze.approve',   label: 'Approve / reject freezes' },
    { id: 'user.manage',      label: 'Manage staff users (list, create, edit, delete)' },
    { id: 'club.manage',      label: 'Manage club, branches & rooms' },
    { id: 'plan.manage',      label: 'Manage plans & pricing' },
    { id: 'promo.manage',     label: 'Create / edit plan-specific promos' },
    { id: 'receipts.shift',   label: 'View daily shift receipts' },
    { id: 'receipts.all',     label: 'View all receipts & executive income' },
    { id: 'class.manage',     label: 'Create, cancel & substitute classes' },
    { id: 'booking.create',   label: 'Book members into classes / courts' },
    { id: 'roster.view',      label: 'View rosters & capacity' },
    { id: 'attendance.mark',  label: 'Mark attendance / no-show' }
  ];

  const ROLES = {
    admin: {
      label: 'Admin', user: 'Sreymom Ek',
      blurb: 'Full access: plans & promos, users & permissions, all receipts and income, approvals.',
      notify: ['freeze'],            // Admin: freeze requests only (see notifVisible in app.js)
      tabs: ['dashboard', 'onboarding', 'members', 'bookings', 'club', 'users', 'plans', 'receipts', 'memreport'],
      actions: ['onboard.create', 'discount.apply', 'discount.override', 'member.edit', 'member.delete', 'member.import', 'receipt.refund', 'card.tap', 'card.monitor',
                'freeze.approve', 'member.override', 'access.override', 'user.manage', 'club.manage', 'plan.manage', 'promo.manage', 'receipts.shift', 'receipts.all',
                'class.manage', 'booking.create', 'roster.view', 'attendance.mark']
    },
    desk: {
      label: 'Front Desk', user: 'Bunna Seng',
      blurb: 'Dashboard, Member onboarding & checkout and their own Shift report. No Members list, billing setup, promos or other pages.',
      notify: ['payment', 'promo', 'checkin', 'checkout', 'alert', 'freeze', 'class'],
      tabs: ['dashboard', 'onboarding', 'shift'],
      actions: ['onboard.create', 'discount.apply', 'booking.create', 'member.edit', 'receipt.refund', 'receipts.shift']
    },
    coach: {
      label: 'Coach', user: 'Sokun Pheng',
      blurb: 'Card check-in / out roster and class bookings. No onboarding, billing or promos.',
      notify: ['checkin', 'checkout', 'class'],   // Coach: check-in / out of own trained members (see notifVisible in app.js)
      tabs: ['dashboard', 'bookings'],
      actions: ['card.tap', 'card.monitor', 'roster.view', 'attendance.mark']
    }
  };

  const tabAllowed = (role, tab) => ROLES[role].tabs.includes(tab);
  const can = (role, action) => ROLES[role].actions.includes(action);
  const rolesWith = (list, key) => Object.keys(ROLES).filter(r => ROLES[r][list].includes(key));
  const needTab = tab => 'Requires ' + rolesWith('tabs', tab).map(r => ROLES[r].label).join(' or ');
  const needAction = a => 'Requires ' + rolesWith('actions', a).map(r => ROLES[r].label).join(' or ');
  const firstTab = role => ROLES[role].tabs[0];
  const sees = (role, notifType) => ROLES[role].notify.includes(notifType);

  /* ---- editable permission matrix (Admin is always full access) ---- */
  const GROUPS = ['Page access', 'Front desk', 'Manage', 'Report'];
  const INFO = {
    'onboard.create': ['Onboarding & checkout', 'Register members and take KHQR / Cash / Card payment', 'Front desk'],
    'discount.apply': ['Apply checkout discount', 'External / checkout discount, capped by the club limit', 'Front desk'],
    'discount.override': ['Override discount cap', 'Go above the discount cap at checkout', 'Front desk'],
    'card.tap': ['Card check-in / out', 'Use the self-service card gate screen', 'Front desk'],
    'access.override': ['Staff access override', 'Admit a member after a denied tap, with a logged reason', 'Front desk'],
    'card.monitor': ['Live card monitor', 'See the INSIDE roster and live activity log', 'Front desk'],
    'member.edit': ['Edit members & family', 'View and edit a member profile, dependents and plan details', 'Manage'],
    'member.delete': ['Delete members', 'Permanently remove a member, single or in bulk', 'Manage'],
    'member.import': ['Import members', 'Bulk-import members from an Excel file and download the sample', 'Manage'],
    'receipt.refund': ['Refund payments', 'Refund a customer invoice when needed (voiding stays Admin-only)', 'Report'],
    'member.override': ['Override member status', 'Extend or modify expiry date, suspend or reinstate an account', 'Manage'],
    'freeze.request': ['Submit freeze requests', 'Request a freeze on behalf of a member', 'Manage'],
    'freeze.approve': ['Approve / reject freezes', 'Decide pending freeze requests', 'Manage'],
    'class.manage': ['Manage classes', 'Create classes, substitute coaches and cancel sessions', 'Manage'],
    'booking.create': ['Book classes & courts', 'Book members, with capacity guard', 'Manage'],
    'roster.view': ['View rosters', 'See class and court rosters and capacity', 'Manage'],
    'attendance.mark': ['Mark attendance', 'Mark Present or No-show', 'Manage'],
    'receipts.shift': ['Daily shift receipts', 'See today\u2019s receipts and shift cash', 'Report'],
    'receipts.all': ['All receipts & income', 'Executive income and the full receipts history', 'Report'],
    'user.manage': ['Manage users & roles', 'Create, edit and delete staff; edit this matrix', 'Manage'],
    'club.manage': ['Manage club & branches', 'Edit club details, branches and rooms', 'Manage'],
    'plan.manage': ['Manage plans & pricing', 'Create, edit and delete membership plans', 'Manage'],
    'promo.manage': ['Manage promos', 'Create and edit plan-specific promos', 'Manage']
  };
  const PERMS = [
    ...TABS.map(t => ({ kind: 'tab', id: t.id, group: 'Page access', name: t.label, desc: 'Show this page in the sidebar and allow opening it' })),
    ...ACTIONS.map(a => ({ kind: 'action', id: a.id, group: (INFO[a.id] || [])[2] || 'Manage', name: (INFO[a.id] || [a.label])[0], desc: (INFO[a.id] || [0, a.label])[1] }))
  ];
  const LOCKED_TABS = [];                      // no page is forced on; apply() keeps at least one page per role
  const EDITABLE = ['desk', 'coach'];
  const clone = o => JSON.parse(JSON.stringify(o));
  const snapshot = () => Object.fromEntries(EDITABLE.map(r => [r, { tabs: ROLES[r].tabs.slice(), actions: ROLES[r].actions.slice() }]));
  const DEFAULTS = clone(snapshot());
  const apply = pm => EDITABLE.forEach(r => { if (!pm || !pm[r]) return;
    ROLES[r].tabs = TABS.map(t => t.id).filter(id => LOCKED_TABS.includes(id) || pm[r].tabs.includes(id));
    if (!ROLES[r].tabs.length) ROLES[r].tabs = DEFAULTS[r].tabs.slice();   // a role always keeps a landing page
    ROLES[r].actions = ACTIONS.map(a => a.id).filter(id => pm[r].actions.includes(id)); });

  return { TABS, ACTIONS, ROLES, tabAllowed, can, needTab, needAction, firstTab, sees, GROUPS, PERMS, LOCKED_TABS, EDITABLE, DEFAULTS, snapshot, apply, clone };
})();
