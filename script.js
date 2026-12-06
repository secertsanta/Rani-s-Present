/* Rani's Little Universe — behaviour
   Sections: loader · starfield · nav · reveal · to-top · playlist · magazine · scrapbook */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Loader / entrance ---------- */
  var loader = $('#loader');
  document.body.classList.add('is-loading');
  function enter() {
    if (document.body.classList.contains('ready')) return;
    loader.classList.add('done');
    document.body.classList.remove('is-loading');
    document.body.classList.add('ready');
  }
  window.addEventListener('load', function () { setTimeout(enter, reduceMotion ? 0 : 900); });
  setTimeout(enter, 3500); // safety net if a resource is slow

  /* ---------- Animated starfield ---------- */
  var canvas = $('#starfield');
  var ctx = canvas.getContext('2d');
  var stars = [], shooting = null, W = 0, H = 0, dpr = 1;
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.round(Math.min(160, (W * H) / 9000));
    stars = [];
    for (var i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.3 + .3, a: Math.random() * .6 + .25,
        s: Math.random() * .02 + .005, p: Math.random() * Math.PI * 2,
        v: Math.random() * .08 + .01
      });
    }
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      s.p += s.s;
      var alpha = s.a * (.55 + .45 * Math.sin(s.p));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = i % 7 === 0 ? '#A3CEF1' : '#EAF4F4';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      if (!reduceMotion) { s.y -= s.v; if (s.y < -2) { s.y = H + 2; s.x = Math.random() * W; } }
    }
    if (!reduceMotion) {
      if (!shooting && Math.random() < .0025) {
        shooting = { x: Math.random() * W * .8 + W * .1, y: Math.random() * H * .35, l: 0 };
      }
      if (shooting) {
        shooting.l += 9; shooting.x += 7; shooting.y += 3.2;
        var g = ctx.createLinearGradient(shooting.x, shooting.y, shooting.x - 90, shooting.y - 40);
        g.addColorStop(0, 'rgba(234,244,244,.9)'); g.addColorStop(1, 'rgba(234,244,244,0)');
        ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(shooting.x, shooting.y); ctx.lineTo(shooting.x - 90, shooting.y - 40); ctx.stroke();
        if (shooting.l > 260) shooting = null;
      }
      requestAnimationFrame(frame);
    }
  }
  resize(); frame();
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { resize(); if (reduceMotion) frame(); }, 150); });

  /* ---------- Navigation ---------- */
  var header = $('#siteHeader'), nav = $('#siteNav'), toggle = $('#navToggle');
  function setNav(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setNav(!nav.classList.contains('open')); });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });

  var navLinks = $$('a', nav);
  var sections = navLinks.map(function (a) { return $(a.getAttribute('href')); });
  var toTop = $('#toTop');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 40);
    toTop.classList.toggle('show', window.scrollY > window.innerHeight * .8);
    var y = window.scrollY + window.innerHeight * .35, current = -1;
    sections.forEach(function (sec, i) { if (sec && sec.offsetTop <= y) current = i; });
    navLinks.forEach(function (a, i) {
      var on = i === current;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); });

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- Spotify embed (loaded only on request) ---------- */
  var playBtn = $('#loadPlayer'), box = $('#playerBox');
  playBtn.addEventListener('click', function () {
    if (box.classList.contains('has-player')) {
      box.innerHTML = '<p class="hand">press “Play it here” to bring the playlist onto this page</p><p class="fine">The built-in player needs an internet connection. The Spotify button always works.</p>';
      box.classList.remove('has-player');
      playBtn.textContent = 'Play it here'; playBtn.setAttribute('aria-expanded', 'false');
      return;
    }
    var f = document.createElement('iframe');
    f.src = 'https://open.spotify.com/embed/playlist/0wSOXW6uqE3fPtXn4Y7bPf?utm_source=generator&theme=0';
    f.title = 'Spotify playlist: Somewhere Between the Stars & the Sea';
    f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    f.loading = 'lazy';
    box.innerHTML = ''; box.appendChild(f); box.classList.add('has-player');
    playBtn.textContent = 'Hide player'; playBtn.setAttribute('aria-expanded', 'true');
  });

  /* ---------- Modal helper (focus trap, Esc, restore focus) ---------- */
  var lastFocus = null;
  var modal = $('#magModal');
  function focusables() { return $$('a[href], button:not([disabled]), [tabindex="0"]', modal); }
  function openMag() {
    lastFocus = document.activeElement;
    modal.hidden = false; document.body.style.overflow = 'hidden';
    $('#magBody').scrollTop = 0;
    $('#closeMag').focus();
  }
  function closeMag() {
    modal.hidden = true; document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  $('#openMag').addEventListener('click', openMag);
  $('#openMag2').addEventListener('click', openMag);
  $('#closeMag').addEventListener('click', closeMag);
  modal.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMag(); return; }
    if (e.key !== 'Tab') return;
    var f = focusables(); if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Scrapbook ---------- */
  var book = $('#book'), pages = $$('.page', book);
  var prev = $('#prevPage'), next = $('#nextPage'), count = $('#pageCount'), ptitle = $('#pageTitle'), dots = $('#dots');
  var titles = [
    "Rani's Little Universe",
    'Small Things, Big Joy',
    'The Stars & The Ocean',
    'The Magic of Winter',
    "Now Showing: Rani's Favourites",
    'A Little Something to Remember'
  ];
  var cur = 0;
  pages.forEach(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', 'Page ' + (i + 1) + ': ' + titles[i]);
    b.addEventListener('click', function () { go(i); });
    dots.appendChild(b);
  });
  var dotBtns = $$('button', dots);
  function go(i) {
    cur = Math.max(0, Math.min(pages.length - 1, i));
    pages.forEach(function (p, n) {
      p.classList.toggle('is-current', n === cur);
      p.classList.toggle('is-past', n < cur);
      p.setAttribute('aria-hidden', String(n !== cur));
    });
    dotBtns.forEach(function (b, n) { b.setAttribute('aria-selected', String(n === cur)); });
    count.textContent = 'Page ' + (cur + 1) + ' of ' + pages.length;
    ptitle.textContent = titles[cur];
    prev.disabled = cur === 0; next.disabled = cur === pages.length - 1;
    var nx = pages[cur + 1]; if (nx) { var im = $('img', nx); im.loading = 'eager'; }
  }
  prev.addEventListener('click', function () { go(cur - 1); });
  next.addEventListener('click', function () { go(cur + 1); });
  book.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'Escape' && book.classList.contains('is-full')) toggleFull();
  });
  // swipe
  var sx = null;
  book.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  book.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1));
    sx = null;
  }, { passive: true });
  // fullscreen (CSS overlay — works on every device)
  var fsBtn = $('#fullscreenBook');
  function toggleFull() {
    var on = book.classList.toggle('is-full');
    document.body.style.overflow = on ? 'hidden' : '';
    fsBtn.textContent = on ? '✕ Exit full screen' : '⤢ Full screen';
    if (on) { var x = document.createElement('button'); x.id = 'exitFs'; x.type = 'button'; x.className = 'btn btn-sm'; x.textContent = '✕ Close'; x.style.cssText = 'position:absolute;top:1rem;right:1rem;z-index:5'; x.addEventListener('click', toggleFull); book.appendChild(x); book.focus(); }
    else { var e = $('#exitFs'); if (e) e.remove(); fsBtn.focus(); }
  }
  fsBtn.addEventListener('click', toggleFull);
  go(0);
})();
