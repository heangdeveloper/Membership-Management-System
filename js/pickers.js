/* Custom dropdowns: replaces the browser's native <select> list and <input type="date"> calendar
   with styled popovers. The native controls stay in the DOM (value, events, validation all unchanged),
   so every form in the app keeps working and survives re-renders. Opt out with data-native. */
(function () {
  'use strict';
  var pop = null, ctx = null, openedAt = 0, lastClosed = { el: null, at: 0 };
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOW = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  var CHEV = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  var TICK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function arrow(d) { return '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var L = arrow('M15 18l-6-6 6-6'), R = arrow('M9 18l6-6-6-6'), LL = arrow('M18 17l-5-5 5-5M11 17l-5-5 5-5'), RR = arrow('M6 17l5-5-5-5M13 17l5-5-5-5');

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function addDays(d, n) { var x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); return x; }
  function reveal(el) { if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); }
  function tr(s) { return s; } /* the global I18N observer translates text added to the page */

  function close(refocus) {
    if (!pop) return;
    var el = ctx && ctx.el;
    if (ctx && ctx.kind === 'time' && ctx.dirty && !ctx.cancel) commitTime();
    lastClosed = { el: el, at: Date.now() };
    pop.remove(); pop = null; ctx = null;
    if (refocus && el && document.contains(el)) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
  }

  function place(anchor, width) {
    var r = anchor.getBoundingClientRect(), vw = window.innerWidth, vh = window.innerHeight;
    pop.style.minWidth = Math.max(width || 0, r.width) + 'px';
    pop.style.left = '0px'; pop.style.top = '0px';
    var pr = pop.getBoundingClientRect(), gap = 4;
    var left = Math.min(Math.max(8, r.left), Math.max(8, vw - pr.width - 8));
    var below = vh - r.bottom - gap - 8, above = r.top - gap - 8;
    var top;
    if (pr.height <= below || below >= above) { top = r.bottom + gap; pop.style.maxHeight = Math.max(120, below) + 'px'; }
    else { var h = Math.min(pr.height, above); top = r.top - gap - h; pop.style.maxHeight = Math.max(120, above) + 'px'; }
    pop.style.left = left + 'px'; pop.style.top = Math.max(8, top) + 'px';
  }

  function mount(html, cls) {
    close();
    pop = document.createElement('div');
    pop.className = 'pk-pop ' + cls; openedAt = Date.now();
    pop.innerHTML = html;
    document.body.appendChild(pop);
    pop.addEventListener('mousedown', function (e) { e.preventDefault(); e.stopPropagation(); });
    pop.addEventListener('click', function (e) { e.stopPropagation(); });
    return pop;
  }

  /* ---------- select ---------- */
  /* option icons: <option data-ico="..">, <select data-ico="..">, or a match on the label / field name */
  var NAME_ICO = { branch: 'pin', loc: 'pin', room: 'pin', coach: 'users', member: 'users', rel: 'users', keep: 'users', term: 'cal', method: 'card', cat: 'tag', promo: 'tag', disc: 'tag', plan: 'card', type: 'list', fac: 'star', role: 'shield', status: 'info', per: 'clock', why: 'info' };
  var WORD_ICO = [[/^cash\b/, 'cash'], [/khqr/, 'qrcode'], [/bank/, 'bank'], [/^card\b|credit/, 'card'], [/^not included|^none\b|inactive|cancel|denied|expired|^no (promo|external)/, 'x'], [/^active\b|^included\b|^paid\b/, 'check'], [/^(add-on|optional)|^custom/, 'plus'], [/^unlimited|^priority|^platinum|^gold/, 'star'], [/limited|quota|scheduled|in progress|pending|per (week|month)/, 'clock'], [/completed|done/, 'tick'], [/month|year|annual|week|billing|daily|\bday\b/, 'cal'], [/admin/, 'shield'], [/front desk|desk/, 'userplus'], [/coach|trainer/, 'users'], [/^class/, 'cal'], [/court|tennis/, 'star'], [/^(all|any) /, 'list']];
  function iconFor(sel, o) {
    var fn = window.APP_ICON; if (!fn || sel.hasAttribute('data-noico')) return '';
    var n = o.ico || sel.getAttribute('data-ico');
    if (!n) { var lb = String(o.label || '').trim().toLowerCase(); for (var i = 0; i < WORD_ICO.length; i++) if (WORD_ICO[i][0].test(lb)) { n = WORD_ICO[i][1]; break; } }
    if (!n) { var nm = String(sel.name || sel.getAttribute('data-cf') || sel.getAttribute('data-ob') || sel.id || '').toLowerCase().replace(/^(mode|per|lim|note)_.*/, 'mode'); n = NAME_ICO[nm] || null; }
    if (!n) { var f = sel.options[0] ? sel.options[0].textContent.trim().toLowerCase() : '', m = /^(all|any) (.+)/.exec(f); if (m) n = /coach|user|staff|member/.test(m[2]) ? 'users' : /status/.test(m[2]) ? 'info' : /branch|room|studio|location/.test(m[2]) ? 'pin' : /plan|tier|method|payment/.test(m[2]) ? 'card' : 'list'; }
    return n ? '<span class="pk-ic" aria-hidden="true">' + fn(n) + '</span>' : '';
  }
  function openSelect(sel) {
    var items = [];
    function walk(node, group) {
      Array.prototype.forEach.call(node.children, function (c) {
        if (c.tagName === 'OPTGROUP') { items.push({ group: c.label }); walk(c, c.label); }
        else if (c.tagName === 'OPTION') items.push({ value: c.value, label: c.textContent, disabled: c.disabled, selected: c.selected, hidden: c.hidden, ico: c.getAttribute('data-ico') });
      });
    }
    walk(sel);
    var sel_i = items.findIndex(function (x) { return x.selected; });
    var html = items.map(function (x, i) {
      if (x.group != null) return '<div class="pk-grp">' + esc(x.group) + '</div>';
      if (x.hidden) return '';
      return '<button type="button" role="option" class="pk-opt' + (x.selected ? ' on' : '') + '" data-i="' + i + '" aria-selected="' + !!x.selected + '"' + (x.disabled ? ' disabled' : '') + '><span class="pk-l">' + iconFor(sel, x) + '<span>' + esc(tr(x.label) || '\u00a0') + '</span></span>' + (x.selected ? TICK : '') + '</button>';
    }).join('');
    var addAct = sel.getAttribute('data-add'), addLbl = sel.getAttribute('data-add-label') || 'New';
    mount('<div class="pk-list" role="listbox">' + html + '</div>' + (addAct ? '<div class="pk-add"><button type="button" class="pk-addbtn" data-pk-add="' + esc(addAct) + '">' + (window.APP_ICON ? '<span class="pk-ic" aria-hidden="true">' + window.APP_ICON('plus') + '</span>' : '') + '<span>' + esc(tr(addLbl)) + '</span></button></div>' : ''), 'pk-sel');
    ctx = { kind: 'select', el: sel, items: items, active: sel_i };
    sel.setAttribute('aria-expanded', 'true');
    place(sel, sel.getBoundingClientRect().width);
    var on = pop.querySelector('.pk-opt.on') || pop.querySelector('.pk-opt:not([disabled])');
    if (on) { setActive(on); reveal(on); }
    pop.addEventListener('click', function (e) {
      var ad = e.target.closest('.pk-addbtn');
      if (ad) { var act = ad.getAttribute('data-pk-add'); close(false); var t = document.createElement('button'); t.type = 'button'; t.setAttribute('data-act', act); t.hidden = true; document.body.appendChild(t); t.click(); t.remove(); return; }
      var b = e.target.closest('.pk-opt'); if (!b || b.disabled) return;
      chooseOption(+b.dataset.i);
    });
    pop.addEventListener('mousemove', function (e) { var b = e.target.closest('.pk-opt'); if (b && !b.disabled) setActive(b); });
  }
  function setActive(btn) {
    if (!pop) return;
    var cur = pop.querySelector('.pk-opt.act'); if (cur) cur.classList.remove('act');
    btn.classList.add('act'); if (ctx) ctx.active = +btn.dataset.i;
  }
  function chooseOption(i) {
    var sel = ctx && ctx.el, it = ctx && ctx.items[i]; if (!sel || !it || it.disabled) return;
    var changed = sel.value !== it.value;
    sel.value = it.value;
    close(true);
    if (changed) { sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); }
  }
  function moveActive(dir) {
    var opts = Array.prototype.slice.call(pop.querySelectorAll('.pk-opt:not([disabled])')); if (!opts.length) return;
    var cur = pop.querySelector('.pk-opt.act'), i = opts.indexOf(cur);
    i = i < 0 ? (dir > 0 ? 0 : opts.length - 1) : Math.min(opts.length - 1, Math.max(0, i + dir));
    setActive(opts[i]); reveal(opts[i]);
  }

  /* ---------- date ---------- */
  function openDate(inp) {
    var cur = parse(inp.value), today = new Date(); today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    ctx = { kind: 'date', el: inp, view: cur ? new Date(cur.getFullYear(), cur.getMonth(), 1) : new Date(today.getFullYear(), today.getMonth(), 1), focus: cur || today, min: parse(inp.min), max: parse(inp.max), today: today, mode: 'day', ys: 0 };
    mount('', 'pk-date');
    paintDate(false);
    place(inp, 288);
    pop.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pk]'); if (!b) return;
      var a = b.dataset.pk;
      if (a === 'day') { if (!b.disabled) pickDay(parse(b.dataset.d)); }
      else if (a === 'prev') shiftMonth(-1); else if (a === 'next') shiftMonth(1);
      else if (a === 'vmonth') { ctx.mode = ctx.mode === 'month' ? 'day' : 'month'; paintDate(false); }
      else if (a === 'vyear') { ctx.mode = ctx.mode === 'year' ? 'day' : 'year'; ctx.ys = ctx.view.getFullYear() - 5; paintDate(false); }
      else if (a === 'vback') { ctx.mode = 'day'; paintDate(false); }
      else if (a === 'setm') { ctx.view = new Date(ctx.view.getFullYear(), +b.dataset.v, 1); ctx.focus = new Date(ctx.view.getFullYear(), ctx.view.getMonth(), Math.min(ctx.focus.getDate(), 28)); ctx.mode = 'day'; paintDate(false); }
      else if (a === 'sety') { ctx.view = new Date(+b.dataset.v, ctx.view.getMonth(), 1); ctx.focus = new Date(+b.dataset.v, ctx.view.getMonth(), Math.min(ctx.focus.getDate(), 28)); ctx.mode = 'month'; paintDate(false); }
      else if (a === 'pyear') shiftMonth(-12); else if (a === 'nyear') shiftMonth(12);
      else if (a === 'today') { var t = ctx.today; if (ok(t)) pickDay(t); else { ctx.view = new Date(t.getFullYear(), t.getMonth(), 1); paintDate(false); } }
      else if (a === 'clear') { var el = ctx.el; el.value = ''; close(true); fire(el); }
    });
  }
  function ok(d) { return !(ctx.min && d < ctx.min) && !(ctx.max && d > ctx.max); }
  function shiftMonth(n) { if (ctx.mode === 'year') { ctx.ys += n * 12; paintDate(false); return; } if (ctx.mode === 'month') n *= 12; ctx.view = new Date(ctx.view.getFullYear(), ctx.view.getMonth() + n, 1); paintDate(false); }
  function pickDay(d) { var el = ctx.el, v = iso(d), changed = el.value !== v; el.value = v; close(true); if (changed) fire(el); }
  function fire(el) { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
  function paintDate(focusDay) {
    if (ctx.mode && ctx.mode !== 'day') return paintMY();
    var v = ctx.view, y = v.getFullYear(), m = v.getMonth(), sel = parse(ctx.el.value);
    var first = new Date(y, m, 1), off = (first.getDay() + 6) % 7, start = addDays(first, -off), cells = '';
    for (var i = 0; i < 42; i++) {
      var d = addDays(start, i), out = d.getMonth() !== m, dis = !ok(d), isSel = sel && iso(sel) === iso(d), isTod = iso(d) === iso(ctx.today), isFoc = iso(d) === iso(ctx.focus);
      cells += '<button type="button" data-pk="day" data-d="' + iso(d) + '" class="pk-d' + (out ? ' out' : '') + (isSel ? ' on' : '') + (isTod ? ' today' : '') + '" tabindex="' + (isFoc ? 0 : -1) + '"' + (dis ? ' disabled' : '') + ' aria-label="' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() + '"' + (isSel ? ' aria-pressed="true"' : '') + '>' + d.getDate() + '</button>';
    }
    pop.innerHTML = '<div class="pk-head"><button type="button" class="pk-nav" data-pk="prev" aria-label="Previous month">' + L + '</button><div class="pk-title" aria-live="polite"><button type="button" class="pk-ty" data-pk="vmonth" aria-label="Choose month and year">' + esc(tr(MONTHS[m])) + ' ' + y + '</button></div><button type="button" class="pk-nav" data-pk="next" aria-label="Next month">' + R + '</button></div>' +
      '<div class="pk-dow">' + DOW.map(function (d) { return '<span>' + tr(d) + '</span>'; }).join('') + '</div><div class="pk-grid" role="grid">' + cells + '</div>' +
      '<div class="pk-tfoot pk-dfoot">' + (ctx.el.required ? '<span></span>' : '<button type="button" class="pk-tclear" data-pk="clear">' + tr('Clear') + '</button>') + '<button type="button" class="pk-tok" data-pk="today">' + tr('Today') + '</button></div>';
    if (focusDay) { var f = pop.querySelector('.pk-d[tabindex="0"]'); if (f) f.focus(); }
  }

  /* month / year quick pick: the title of the calendar switches to a month grid or a year grid */
  function paintMY() {
    var v = ctx.view, y = v.getFullYear(), m = v.getMonth(), cells = '', i, body, title, sel = parse(ctx.el.value);
    if (ctx.mode === 'month') {
      for (i = 0; i < 12; i++) {
        var f = new Date(y, i, 1), l = new Date(y, i + 1, 0), dis = (ctx.min && l < ctx.min) || (ctx.max && f > ctx.max);
        cells += '<button type="button" class="pk-my' + (i === m ? ' on' : '') + (y === ctx.today.getFullYear() && i === ctx.today.getMonth() ? ' today' : '') + '" data-pk="setm" data-v="' + i + '"' + (dis ? ' disabled' : '') + '>' + esc(tr(MONTHS[i]).slice(0, 3)) + '</button>';
      }
      title = '<button type="button" class="pk-ty" data-pk="vyear">' + y + '</button>';
    } else {
      for (i = 0; i < 12; i++) {
        var yy = ctx.ys + i, dis2 = (ctx.min && yy < ctx.min.getFullYear()) || (ctx.max && yy > ctx.max.getFullYear());
        cells += '<button type="button" class="pk-my' + (yy === y ? ' on' : '') + (yy === ctx.today.getFullYear() ? ' today' : '') + '" data-pk="sety" data-v="' + yy + '"' + (dis2 ? ' disabled' : '') + '>' + yy + '</button>';
      }
      title = '<span class="pk-ty static">' + ctx.ys + ' \u2013 ' + (ctx.ys + 11) + '</span>';
    }
    pop.innerHTML = '<div class="pk-head"><button type="button" class="pk-nav" data-pk="prev" aria-label="Previous">' + L + '</button><div class="pk-title">' + title + '</div><button type="button" class="pk-nav" data-pk="next" aria-label="Next">' + R + '</button></div>' +
      '<div class="pk-mygrid">' + cells + '</div>' +
      '<div class="pk-tfoot pk-dfoot"><span></span><button type="button" class="pk-tok" data-pk="vback">' + tr('Back to days') + '</button></div>';
  }
  function dateKey(e) {
    if (ctx.mode && ctx.mode !== 'day') return false;
    var f = ctx.focus, n = null;
    if (e.key === 'ArrowLeft') n = addDays(f, -1); else if (e.key === 'ArrowRight') n = addDays(f, 1);
    else if (e.key === 'ArrowUp') n = addDays(f, -7); else if (e.key === 'ArrowDown') n = addDays(f, 7);
    else if (e.key === 'PageUp') n = new Date(f.getFullYear(), f.getMonth() - (e.shiftKey ? 12 : 1), f.getDate());
    else if (e.key === 'PageDown') n = new Date(f.getFullYear(), f.getMonth() + (e.shiftKey ? 12 : 1), f.getDate());
    else if (e.key === 'Home') n = addDays(f, -((f.getDay() + 6) % 7)); else if (e.key === 'End') n = addDays(f, 6 - ((f.getDay() + 6) % 7));
    else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.classList.contains('pk-d')) { e.preventDefault(); e.stopPropagation(); if (ok(f)) pickDay(f); return true; }
    if (!n) return false;
    e.preventDefault(); e.stopPropagation();
    ctx.focus = n; ctx.view = new Date(n.getFullYear(), n.getMonth(), 1); paintDate(true);
    return true;
  }

  /* ---------- time ---------- */
  function openTime(inp) {
    var m = /^(\d{1,2}):(\d{2})/.exec(inp.value || ''), h24 = m ? +m[1] : 9, mi = m ? +m[2] : 0;
    var stepMin = Math.max(1, Math.round((+inp.step || 300) / 60)); if (stepMin < 5) stepMin = 5;
    ctx = { kind: 'time', el: inp, h: h24 % 12 || 12, m: mi, ap: h24 >= 12 ? 'PM' : 'AM', step: stepMin, dirty: false, had: !!m };
    mount('', 'pk-time'); paintTime(true); place(inp, 220);
    pop.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pt]'); if (!b) return;
      var a = b.dataset.pt;
      if (a === 'h') ctx.h = +b.dataset.v; else if (a === 'm') ctx.m = +b.dataset.v; else if (a === 'ap') ctx.ap = b.dataset.v;
      else if (a === 'ok') { ctx.dirty = true; close(true); return; }
      else if (a === 'clear') { ctx.cancel = true; var el = ctx.el; el.value = ''; close(true); fire(el); return; }
      ctx.dirty = true; paintTime(false);
    });
  }
  function timeVal() { return pad((ctx.h % 12) + (ctx.ap === 'PM' ? 12 : 0)) + ':' + pad(ctx.m); }
  function commitTime() { var el = ctx.el, v = timeVal(), changed = el.value !== v; el.value = v; if (changed) fire(el); }
  function paintTime(first) {
    var hs = '', ms = '', i, old = first ? [] : Array.prototype.map.call(pop.querySelectorAll('.pk-tcol'), function (c) { return c.scrollTop; });
    for (i = 1; i <= 12; i++) hs += '<button type="button" role="option" class="pk-t' + (ctx.h === i ? ' on' : '') + '" data-pt="h" data-v="' + i + '" aria-selected="' + (ctx.h === i) + '">' + pad(i) + '</button>';
    for (i = 0; i < 60; i++) ms += '<button type="button" role="option" class="pk-t' + (ctx.m === i ? ' on' : '') + '" data-pt="m" data-v="' + i + '" aria-selected="' + (ctx.m === i) + '">' + pad(i) + '</button>';
    var seg = ['AM', 'PM'].map(function (v) { return '<button type="button" class="' + (ctx.ap === v ? 'on' : '') + '" data-pt="ap" data-v="' + v + '" aria-pressed="' + (ctx.ap === v) + '">' + v + '</button>'; }).join('');
    pop.innerHTML = '<div class="pk-thead"><span class="pk-tdisp" aria-live="polite">' + pad(ctx.h) + '<i>:</i>' + pad(ctx.m) + '</span><div class="pk-seg" role="group" aria-label="AM or PM">' + seg + '</div></div>' +
      '<div class="pk-tlab"><span>' + tr('Hour') + '</span><span>' + tr('Minute') + '</span></div>' +
      '<div class="pk-tcols"><div class="pk-tcol" role="listbox" aria-label="Hour">' + hs + '</div><div class="pk-tcol" role="listbox" aria-label="Minute">' + ms + '</div></div>' +
      '<div class="pk-tfoot">' + (ctx.el.required ? '<span></span>' : '<button type="button" class="pk-tclear" data-pt="clear">' + tr('Clear') + '</button>') + '<button type="button" class="pk-tok" data-pt="ok">' + tr('Done') + '</button></div>';
    Array.prototype.forEach.call(pop.querySelectorAll('.pk-tcol'), function (c, n) {
      if (!first && old[n] != null) { c.scrollTop = old[n]; return; }
      var o = c.querySelector('.on'); if (o) c.scrollTop = o.offsetTop - c.clientHeight / 2 + o.offsetHeight / 2;
    });
  }

  /* ---------- wiring ---------- */
  function isSel(t) { return t && t.tagName === 'SELECT' && !t.multiple && !t.disabled && !t.hasAttribute('data-native') && !(t.size > 1); }
  function isTime(t) { return t && t.tagName === 'INPUT' && t.type === 'time' && !t.disabled && !t.readOnly && !t.hasAttribute('data-native'); }
  function isDate(t) { return t && t.tagName === 'INPUT' && t.type === 'date' && !t.disabled && !t.readOnly && !t.hasAttribute('data-native'); }

  document.addEventListener('mousedown', function (e) {
    var t = e.target;
    if (pop && !pop.contains(t)) { var same = ctx && ctx.el === t; close(false); if (same) { e.preventDefault(); return; } }
    var s = t.closest ? t.closest('select') : null, d = isDate(t) ? t : null, tm = isTime(t) ? t : null;
    if (isSel(s)) { e.preventDefault(); try { s.focus({ preventScroll: true }); } catch (x) { s.focus(); } openSelect(s); }
    else if (d) { e.preventDefault(); try { d.focus({ preventScroll: true }); } catch (x) { d.focus(); } openDate(d); }
    else if (tm) { e.preventDefault(); try { tm.focus({ preventScroll: true }); } catch (x) { tm.focus(); } openTime(tm); }
  }, true);

  /* clicking a <label> that wraps a select would make the browser open its own list: open ours instead (or just close it) */
  document.addEventListener('click', function (e) {
    var t = e.target, lb = t && t.closest ? t.closest('label') : null;
    if (!lb || (t.closest && t.closest('select'))) return;
    var c = lb.control;
    if (!c || c.tagName !== 'SELECT') return;
    e.preventDefault();
    if (!isSel(c)) return;
    if (lastClosed.el === c && Date.now() - lastClosed.at < 300) return;
    try { c.focus({ preventScroll: true }); } catch (x) { c.focus(); }
    openSelect(c);
  }, true);
  document.addEventListener('keydown', function (e) {
    if (pop && ctx) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); ctx.cancel = true; close(true); return; }
      if (ctx.kind === 'time' && e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); ctx.dirty = true; close(true); return; }
      if (e.key === 'Tab') { close(false); return; }
      if (ctx.kind === 'select') {
        if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
        else if (e.key === 'Home') { e.preventDefault(); moveActive(-9999); }
        else if (e.key === 'End') { e.preventDefault(); moveActive(9999); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (ctx.active >= 0) chooseOption(ctx.active); }
        else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
          var ch = e.key.toLowerCase(), opts = Array.prototype.slice.call(pop.querySelectorAll('.pk-opt:not([disabled])'));
          var hit = opts.filter(function (o) { return o.textContent.trim().toLowerCase().indexOf(ch) === 0; });
          if (hit.length) { var cur = pop.querySelector('.pk-opt.act'), at = hit.indexOf(cur); var nx = hit[(at + 1) % hit.length]; setActive(nx); reveal(nx); }
        } else return;
        e.stopPropagation(); return;
      }
      if (ctx.kind === 'date') {
        if (!pop.contains(document.activeElement)) { var f = pop.querySelector('.pk-d[tabindex="0"]'); if (f && /^(Arrow|Page|Home|End)/.test(e.key)) { f.focus(); } }
        if (dateKey(e)) return;
      }
      return;
    }
    var t = e.target;
    if (isSel(t) && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') && !e.altKey) { e.preventDefault(); openSelect(t); }
    else if (isTime(t) && (e.key === 'Enter' || (e.key === 'ArrowDown' && e.altKey))) { e.preventDefault(); openTime(t); }
    else if (isDate(t) && (e.key === 'Enter' || (e.key === 'ArrowDown' && e.altKey))) { e.preventDefault(); openDate(t); }
  }, true);

  /* date fields show their value in the app language (the browser's own date text ignores it): the native text is hidden and a formatted label sits on top */
  function fmtDate(v) {
    var d = parse(v); if (!d) return '';
    var s = pad(d.getDate()) + ' ' + MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear();
    return (document.documentElement.lang === 'km' && window.I18N && window.I18N.t) ? window.I18N.t(s) : s;
  }
  function placeholderDate() { var s = 'Select date'; return (document.documentElement.lang === 'km' && window.I18N && window.I18N.t) ? window.I18N.t(s) : s; }
  function paintLabel(inp) {
    var l = inp.parentNode && inp.parentNode.classList.contains('dt-wrap') ? inp.parentNode.querySelector('.dt-txt') : null; if (!l) return;
    var t = fmtDate(inp.value); l.textContent = t || placeholderDate(); l.classList.toggle('is-empty', !t);
  }
  function decorateDates(root) {
    (root || document).querySelectorAll('input[type="date"]:not([data-native]):not([data-dt])').forEach(function (inp) {
      inp.setAttribute('data-dt', '1');
      var w = document.createElement('span'); w.className = 'dt-wrap';
      inp.parentNode.insertBefore(w, inp); w.appendChild(inp);
      var ic = document.createElement('span'); ic.className = 'dt-ic'; ic.setAttribute('aria-hidden', 'true'); ic.innerHTML = window.APP_ICON ? window.APP_ICON('cal') : ''; w.appendChild(ic);
      var l = document.createElement('span'); l.className = 'dt-txt'; l.setAttribute('aria-hidden', 'true'); w.appendChild(l);
      paintLabel(inp);
    });
  }
  ['input', 'change'].forEach(function (n) { document.addEventListener(n, function (e) { if (e.target && e.target.type === 'date') paintLabel(e.target); }, true); });
  new MutationObserver(function (muts) {
    var go = false;
    muts.forEach(function (m) { if (m.addedNodes.length) go = true; });
    if (go) decorateDates(document);
  }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== 'loading') decorateDates(document); else document.addEventListener('DOMContentLoaded', function () { decorateDates(document); });
  window.addEventListener('resize', function () { close(false); });
  /* a scroll that only follows from opening (focus / reveal) must not close the popup; a real scroll of the page, drawer or modal behind it still does */
  window.addEventListener('scroll', function (e) {
    if (!pop || pop.contains(e.target) || Date.now() - openedAt < 350) return;
    var t = e.target, el = ctx && ctx.el;
    if (t === document || t === document.documentElement || t === document.body || (t.contains && el && t.contains(el))) close(false);
  }, true);
  window.Pickers = { close: close, sync: function () { document.querySelectorAll('input[data-dt]').forEach(paintLabel); } };
})();
