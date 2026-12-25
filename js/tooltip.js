/* Themed tooltips.
   Replaces the browser's plain title="" bubbles with one styled tooltip that follows the light / dark theme and accent.
   Sources, in order: data-tt (set from title="" the first time the element is hovered), data-tip, an SVG <title> child. */
(function () {
  'use strict';
  if (!window.matchMedia || !matchMedia('(hover: hover)').matches) return;   // touch screens keep their native behaviour

  var tip = null, cur = null, timer = null, watch = null, shown = false;
  var pt = null;   // mouse position; null when the tooltip was opened from the keyboard

  function ensure() {
    if (tip) return tip;
    tip = document.createElement('div');
    tip.id = 'tt'; tip.className = 'tt'; tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);
    return tip;
  }

  /* find the element a tooltip belongs to, moving the text out of title="" so the browser does not draw its own */
  function owner(node) {
    for (var n = node; n && n !== document.body && n.nodeType === 1; n = n.parentNode) {
      if (n.hasAttribute('data-notip')) return null;
      if (n.hasAttribute('title')) {
        var t = n.getAttribute('title');
        n.removeAttribute('title');
        if (t && t.trim()) {
          n.setAttribute('data-tt', t.trim());
          if (!n.hasAttribute('aria-label') && !n.textContent.trim()) n.setAttribute('aria-label', t.trim());
        }
      }
      if (n.hasAttribute('data-tt') || n.hasAttribute('data-tip')) return n;
      if (n instanceof SVGElement) {
        var c = n.firstElementChild;
        if (c && c.localName === 'title') { n.setAttribute('data-tt', c.textContent.trim()); c.parentNode.removeChild(c); return n; }
      }
    }
    return null;
  }

  function textOf(el) { return (el.getAttribute('data-tt') || el.getAttribute('data-tip') || '').trim(); }

  /* by the mouse pointer when hovering, else centred on the element (keyboard focus) */
  function place() {
    if (!cur || !tip) return;
    tip.style.left = '0px'; tip.style.top = '0px';
    var r = pt ? { left: pt.x, width: 0, top: pt.y, bottom: pt.y } : cur.getBoundingClientRect();
    var tw = tip.offsetWidth, th = tip.offsetHeight, vw = window.innerWidth, gap = pt ? 12 : 8;
    var below = r.top - th - gap < 6, top = below ? r.bottom + (pt ? 20 : gap) : r.top - th - gap;   // below the pointer needs room for the cursor itself
    var left = Math.max(8, Math.min(vw - tw - 8, r.left + r.width / 2 - tw / 2));
    tip.classList.toggle('below', below);
    tip.style.top = Math.round(top) + 'px'; tip.style.left = Math.round(left) + 'px';
    tip.style.setProperty('--ax', Math.round(Math.max(10, Math.min(tw - 10, r.left + r.width / 2 - left))) + 'px');
  }

  function show(el) {
    var txt = textOf(el); if (!txt) return;
    ensure(); cur = el;
    tip.textContent = txt;
    tip.classList.add('on');
    place();
    shown = true;
    el.setAttribute('aria-describedby', 'tt');
    clearInterval(watch);
    watch = setInterval(function () { if (!cur || !document.documentElement.contains(cur)) hide(); }, 400);
  }

  function hide() {
    clearTimeout(timer); clearInterval(watch);
    if (cur) cur.removeAttribute('aria-describedby');
    if (tip) tip.classList.remove('on');
    cur = null; shown = false;
  }

  document.addEventListener('mousemove', function (e) {
    pt = { x: e.clientX, y: e.clientY };
    if (shown) place();
  });
  document.addEventListener('mouseover', function (e) {
    pt = { x: e.clientX, y: e.clientY };
    var el = owner(e.target);
    if (el === cur) return;
    if (!el) { if (cur) hide(); return; }
    clearTimeout(timer);
    if (shown) { show(el); return; }                       // moving between neighbours: no delay
    cur = el; timer = setTimeout(function () { if (cur === el) show(el); }, 320);
  });
  document.addEventListener('mouseout', function (e) {
    if (cur && !(e.relatedTarget && cur.contains(e.relatedTarget))) hide();
  });
  document.addEventListener('focusin', function (e) {
    var el = owner(e.target);
    if (el && e.target.matches && e.target.matches(':focus-visible')) { clearTimeout(timer); pt = null; show(el); }
  });
  document.addEventListener('focusout', hide);
  document.addEventListener('mousedown', hide, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); }, true);
  window.addEventListener('scroll', hide, true);
  window.addEventListener('resize', hide);
})();
