(function () {
  var hdr = document.getElementById('hdr'), totop = document.getElementById('totop');
  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    hdr.classList.toggle('scrolled', y > 40);
    totop.classList.toggle('show', y > 700);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var drawer = document.getElementById('drawer'), burger = document.getElementById('burger');
  function setDrawer(open) {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setDrawer(true); });
  drawer.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) setDrawer(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });
  addEventListener('resize', function () { if (innerWidth > 1199) setDrawer(false); });

  // split headings into words for the fade-in
  document.querySelectorAll('[data-split]').forEach(function (el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = part; frag.appendChild(s);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) walk(n);
      });
    })(el);
  });

  function count(el) {
    var to = +el.dataset.count, t0 = null;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    el.textContent = '0'; requestAnimationFrame(step);
  }

  var targets = document.querySelectorAll('.reveal, [data-split], [data-count]');
  if (!('IntersectionObserver' in window)) { targets.forEach(function (el) { el.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      if (en.target.hasAttribute('data-count')) count(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: 0 });
  targets.forEach(function (el) { io.observe(el); });
})();

// Join page: turn the form into a ready-written GitHub registration
(function () {
  var form = document.getElementById('register'), go = document.getElementById('reg-submit'), hint = document.getElementById('reg-hint');
  if (!form || !go) return;
  var base = 'https://github.com/4arhan/Mumin-ventures/issues/new';
  function val(id) { return document.getElementById(id).value.trim(); }
  function build() {
    var mosque = val('reg-mosque'), city = val('reg-city'), country = val('reg-country'), role = val('reg-role');
    var picks = Array.prototype.map.call(form.querySelectorAll('input[type=checkbox]:checked'), function (c) { return '- ' + c.value; });
    var body = ['**Mosque:** ' + mosque, '**City or suburb:** ' + city, '**Country:** ' + country];
    if (role) body.push('**Role of the person registering:** ' + role);
    body.push('', '**Programs of interest**', picks.length ? picks.join('\n') : '- Not sure yet');
    go.href = base + '?title=' + encodeURIComponent('Mosque: ' + mosque + ', ' + city + ', ' + country) + '&body=' + encodeURIComponent(body.join('\n'));
    return mosque && city && country;
  }
  function check(e) {
    var missing = ['reg-mosque', 'reg-city', 'reg-country'].filter(function (id) { return !val(id); });
    ['reg-mosque', 'reg-city', 'reg-country'].forEach(function (id) { document.getElementById(id).removeAttribute('aria-invalid'); });
    if (!missing.length) { build(); hint.textContent = 'Opening GitHub. Review the registration there and press Submit.'; hint.style.color = ''; return true; }
    if (e) e.preventDefault();
    missing.forEach(function (id) { document.getElementById(id).setAttribute('aria-invalid', 'true'); });
    hint.textContent = 'Please add the mosque name, city and country first.'; hint.style.color = '#a8380f';
    document.getElementById(missing[0]).focus();
    return false;
  }
  form.addEventListener('input', build);
  form.addEventListener('change', build);
  go.addEventListener('click', check);
  form.addEventListener('submit', function (e) { e.preventDefault(); if (check()) go.click(); });
  build();
})();
