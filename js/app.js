/* Natybos · interaction. Everything here is an enhancement: without it the page
   still reads, the links work and every FAQ answer is visible. */

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveals ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  items.forEach(function (el) {
    var d = el.getAttribute('data-d');
    if (d) el.style.setProperty('--d', d);
  });
  var showAll = function () { items.forEach(function (el) { el.classList.add('in'); }); };

  if (!('IntersectionObserver' in window) || reduce) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    items.forEach(function (el) { io.observe(el); });
    window.setTimeout(showAll, 3000);
  }

  /* ---------- FAQ ---------- */
  var questions = Array.prototype.slice.call(document.querySelectorAll('.q'));
  if (questions.length) {
    var open = function (btn) {
      questions.forEach(function (q) {
        var on = q === btn;
        q.classList.toggle('is-open', on);
        q.setAttribute('aria-expanded', on ? 'true' : 'false');
        var panel = document.getElementById(q.getAttribute('data-a'));
        if (panel) panel.classList.toggle('is-open', on);
      });
    };
    questions.forEach(function (q) {
      q.addEventListener('click', function () {
        if (q.classList.contains('is-open')) return;
        open(q);
      });
    });
  }

  /* ---------- booking calculator ---------- */
  var form = document.getElementById('calc');
  if (form) {
    var EN = (document.documentElement.lang || '').slice(0, 2).toLowerCase() === 'en';
    var PRICES = {
      camping:   { label: 'Camping',               unit: 9000,   kind: 'person' },
      cabana2:   { label: 'Cabaña para 2',         unit: 65000,  kind: 'night', capacity: 2 },
      cabana4:   { label: 'Cabaña para 4',         unit: 85000,  kind: 'night', capacity: 4 },
      picnic6:   { label: 'Picnic, mesa hasta 6',  unit: 12000,  kind: 'day',   capacity: 6 },
      picnic12:  { label: 'Picnic, mesa hasta 12', unit: 22000,  kind: 'day',   capacity: 12 },
      quincho20: { label: 'Quincho privado',       unit: 120000, kind: 'day',   capacity: 20 },
      quincho60: { label: 'Quincho institucional', unit: 250000, kind: 'day',   capacity: 60 }
    };
    if (EN) {
      PRICES.camping.label = 'Camping';
      PRICES.cabana2.label = 'Cabin for 2';
      PRICES.cabana4.label = 'Cabin for 4';
      PRICES.picnic6.label = 'Picnic, table up to 6';
      PRICES.picnic12.label = 'Picnic, table up to 12';
      PRICES.quincho20.label = 'Private quincho';
      PRICES.quincho60.label = 'Group quincho';
    }

    var tipo = document.getElementById('f-tipo');
    var personas = document.getElementById('f-personas');
    var noches = document.getElementById('f-noches');
    var fecha = document.getElementById('f-fecha');
    var lNoches = document.getElementById('l-noches');
    var totalNum = document.getElementById('total-num');
    var totalDetail = document.getElementById('total-detail');
    var waLink = document.getElementById('wa-link');

    var clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });

    var toInt = function (el, min, max) {
      var v = parseInt(el.value, 10);
      if (isNaN(v)) v = min;
      return Math.min(max, Math.max(min, v));
    };

    var fechaTexto = function () {
      if (!fecha || !fecha.value) return EN ? 'to be arranged' : 'a coordinar';
      var p = fecha.value.split('-');
      var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      if (isNaN(d.getTime())) return EN ? 'to be arranged' : 'a coordinar';
      return d.toLocaleDateString(EN ? 'en-US' : 'es-CL', { day: 'numeric', month: 'long', year: 'numeric' });
    };

    function compute() {
      var p = PRICES[tipo.value] || PRICES.camping;
      var nPeople = toInt(personas, 1, 80);
      var nUnits = toInt(noches, 1, 14);
      var total, detail;

      if (p.kind === 'person') {
        total = p.unit * nPeople * nUnits;
        detail = EN
          ? p.label + ' · ' + nPeople + (nPeople === 1 ? ' person × ' : ' people × ') +
            nUnits + (nUnits === 1 ? ' night' : ' nights') + ' · ' + clp.format(p.unit) + ' each'
          : p.label + ' · ' + nPeople + (nPeople === 1 ? ' persona × ' : ' personas × ') +
            nUnits + (nUnits === 1 ? ' noche' : ' noches') + ' · ' + clp.format(p.unit) + ' c/u';
      } else {
        total = p.unit * nUnits;
        detail = EN
          ? p.label + ' · ' + nUnits + (p.kind === 'day'
            ? (nUnits === 1 ? ' day' : ' days')
            : (nUnits === 1 ? ' night' : ' nights')) + ' · ' + clp.format(p.unit) + ' per unit'
          : p.label + ' · ' + nUnits + (p.kind === 'day'
            ? (nUnits === 1 ? ' día' : ' días')
            : (nUnits === 1 ? ' noche' : ' noches')) + ' · ' + clp.format(p.unit) + ' por unidad';
      }

      totalNum.textContent = clp.format(total);
      totalDetail.textContent = detail;

      if (p.capacity && nPeople > p.capacity) {
        totalDetail.textContent = detail + (EN
          ? ' · for ' + nPeople + ' people you need more than one unit'
          : ' · para ' + nPeople + ' personas necesitas más de una unidad');
      }
      if (lNoches) lNoches.textContent = p.kind === 'day' ? (EN ? 'Days' : 'Días') : (EN ? 'Nights' : 'Noches');

      var msg = EN
        ? 'Hi, I would like to book at Natybos.' +
          '\n\nWhat: ' + p.label +
          '\nPeople: ' + nPeople +
          '\n' + (p.kind === 'day' ? 'Days' : 'Nights') + ': ' + nUnits +
          '\nArrival: ' + fechaTexto() +
          '\nEstimated total: ' + clp.format(total) +
          '\n\nIs there availability?'
        : 'Hola, quiero reservar en Natybos.' +
          '\n\nQué: ' + p.label +
          '\nPersonas: ' + nPeople +
          '\n' + (p.kind === 'day' ? 'Días' : 'Noches') + ': ' + nUnits +
          '\nLlegada: ' + fechaTexto() +
          '\nTotal estimado: ' + clp.format(total) +
          '\n\n¿Hay disponibilidad?';

      waLink.href = 'https://wa.me/56988290452?text=' + encodeURIComponent(msg);
      waLink.setAttribute('aria-label', (EN ? 'Send via WhatsApp: ' : 'Enviar por WhatsApp: ') + p.label + ', ' + nPeople +
        (EN ? ' people, estimated total ' : ' personas, total estimado ') + clp.format(total));
    }

    form.addEventListener('input', compute);
    form.addEventListener('change', compute);
    compute();

    if (fecha && fecha.type !== 'date') { fecha.type = 'text'; fecha.placeholder = EN ? 'dd-mm-yyyy' : 'dd-mm-aaaa'; }
  }
})();

/* ---------- fichas de actividades: abrir y cerrar el modal ---------- */
(function () {
  'use strict';
  var openers = document.querySelectorAll('.act-open');
  if (!openers.length) return;
  var close = function (d) { if (d.close) d.close(); else d.removeAttribute('open'); };

  openers.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var d = document.getElementById('act-' + btn.getAttribute('data-act'));
      if (!d) return;
      e.preventDefault();
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    });
  });

  document.querySelectorAll('.act-modal').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d) close(d); });
    var c = d.querySelector('.act-close');
    if (c) c.addEventListener('click', function () { close(d); });
  });
})();

/* ---------- galería sin fin: arrastrar con el mouse o el dedo ---------- */
(function () {
  'use strict';
  var gallery = document.querySelector('.loop-gallery');
  if (!gallery) return;
  var drag = gallery.querySelector('.loop-drag');
  var track = gallery.querySelector('.loop-track');
  if (!drag || !track) return;

  var offset = 0, startX = 0, base = 0, dragging = false;

  function apply() { drag.style.transform = 'translate3d(' + offset.toFixed(1) + 'px,0,0)'; }

  gallery.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true;
    startX = e.clientX;
    base = offset;
    gallery.classList.add('is-dragging');
    if (gallery.setPointerCapture) {
      try { gallery.setPointerCapture(e.pointerId); } catch (err) { /* eventos sintéticos */ }
    }
  });

  gallery.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    offset = base + (e.clientX - startX);
    apply();
    e.preventDefault();
  });

  function end(e) {
    if (!dragging) return;
    dragging = false;
    gallery.classList.remove('is-dragging');
    if (e && e.pointerId !== undefined && gallery.releasePointerCapture) {
      try { gallery.releasePointerCapture(e.pointerId); } catch (err) {}
    }
  }
  gallery.addEventListener('pointerup', end);
  gallery.addEventListener('pointercancel', end);
  gallery.addEventListener('pointerleave', end);
  gallery.addEventListener('dragstart', function (e) { e.preventDefault(); });
})();

/* ================================================================
   Movimiento de fotos con el scroll. Corre en todos los equipos;
   solo se apaga con "reducir movimiento".
   ================================================================ */
(function () {
  'use strict';
  var forced = document.documentElement.classList.contains('force-motion');
  var reduce = !forced && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var movers = [];
  function collect(sel, scale, range) {
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      var img = els[i];
      var host = img.closest('figure') || img.parentElement;
      movers.push({ img: img, host: host, scale: scale, range: range });
    }
  }
  collect('.hero-photo img', 1.18, 80);
  collect('.card-img img', 1.08, 28);
  collect('.photo-frame img', 1.10, 36);
  collect('.act-img img', 1.08, 30);
  collect('.quote-bg img', 1.30, 96);
  collect('.closing-bg img', 1.26, 80);
  if (!movers.length) return;

  var ticking = false;
  function paint() {
    var vh = window.innerHeight;
    for (var i = 0; i < movers.length; i++) {
      var m = movers[i];
      var r = m.host.getBoundingClientRect();
      if (r.bottom < -240 || r.top > vh + 240) continue;
      var p = (vh - r.top) / (vh + r.height);
      if (p < 0) p = 0; else if (p > 1) p = 1;
      var y = (p - 0.5) * m.range;
      m.img.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + m.scale + ')';
    }
    ticking = false;
  }
  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(paint); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  paint();
})();

/* ================================================================
   Decoración con puntero: cursor hoja, inclinación, botones
   magnéticos. Solo con mouse y sin "reducir movimiento".
   ================================================================ */
(function () {
  'use strict';

  var forced = document.documentElement.classList.contains('force-motion');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduce = !forced && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduce) return;

  /* ---------- cursor hoja ---------- */
  var cur = document.createElement('div');
  cur.className = 'cursor';
  cur.setAttribute('aria-hidden', 'true');
  var base = document.documentElement.getAttribute('data-base') || '';
  cur.innerHTML = '<span class="cursor-inner"><img src="' + base + 'assets/img/logo-mark.png" width="18" height="18" alt=""></span>';
  document.body.appendChild(cur);

  var tx = -100, ty = -100, x = -100, y = -100;
  var scale = 1, targetScale = 1;
  var rot = 0, targetRot = 0;
  var seen = false;

  window.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    if (!seen) { seen = true; x = tx = e.clientX; y = ty = e.clientY; cur.classList.add('is-on'); }
    tx = e.clientX; ty = e.clientY;
  }, { passive: true });

  document.addEventListener('pointerdown', function () { cur.classList.add('is-down'); });
  document.addEventListener('pointerup', function () { cur.classList.remove('is-down'); });
  document.addEventListener('mouseleave', function () { cur.classList.remove('is-on'); seen = false; });
  document.addEventListener('mouseenter', function () { if (seen) cur.classList.add('is-on'); });

  var hoverables = 'a, button, .q, .card, select, input, label, summary';
  document.addEventListener('pointerover', function (e) {
    if (e.target.closest && e.target.closest(hoverables)) {
      cur.classList.add('is-active');
      targetScale = 1.55;
      targetRot = -18;
    }
  });
  document.addEventListener('pointerout', function (e) {
    if (e.target.closest && e.target.closest(hoverables)) {
      cur.classList.remove('is-active');
      targetScale = 1;
      targetRot = 0;
    }
  });

  /* ---------- una sola animación para todo ---------- */
  var running = true;
  function frame() {
    x += (tx - x) * 0.20;
    y += (ty - y) * 0.20;
    scale += (targetScale - scale) * 0.16;
    rot += (targetRot - rot) * 0.12;
    var vx = tx - x;
    var tilt = Math.max(-16, Math.min(16, vx * 0.35)) + rot;
    cur.style.setProperty('--x', x.toFixed(1) + 'px');
    cur.style.setProperty('--y', y.toFixed(1) + 'px');
    cur.style.setProperty('--s', scale.toFixed(3));
    cur.style.setProperty('--r', tilt.toFixed(1) + 'deg');
    if (running) window.requestAnimationFrame(frame);
  }
  window.requestAnimationFrame(frame);

  /* ---------- inclinación de las tarjetas ---------- */
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  cards.forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'perspective(900px) rotateX(' + (-py * 5).toFixed(2) +
        'deg) rotateY(' + (px * 6).toFixed(2) + 'deg) translateY(-5px)';
    });
    card.addEventListener('pointerleave', function () {
      card.style.transform = '';
    });
  });

  /* ---------- botones magnéticos ---------- */
  var magnets = Array.prototype.slice.call(document.querySelectorAll('.btn, .btn-bar, .nav-cta'));
  magnets.forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = b.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      b.style.transform = 'translate3d(' + (dx * 5).toFixed(1) + 'px,' + (dy * 4).toFixed(1) + 'px,0)';
    });
    b.addEventListener('pointerleave', function () {
      b.style.transform = '';
    });
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { running = false; }
    else if (!running) { running = true; window.requestAnimationFrame(frame); }
  });
})();


/* ================================================================
   Simulación vectorial del viaje: Punta Arenas → Natybos
   ================================================================ */
(function () {
  var map = document.getElementById('route-map');
  if (!map) return;

  var path = document.getElementById('route-path');
  var draw = document.getElementById('route-draw');
  var trav = document.getElementById('route-traveler');
  var kmEl = document.getElementById('rr-km');
  var timeEl = document.getElementById('rr-time');
  var stageEl = document.getElementById('rr-stage');
  var btn = document.getElementById('route-btn');
  var wps = Array.prototype.slice.call(map.querySelectorAll('.wp[data-p]'));
  if (!path || !draw || !trav) return;

  var L = path.getTotalLength();
  var DUR = 9000;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var running = false, played = false;

  draw.style.strokeDasharray = L;
  draw.style.strokeDashoffset = L;

  /* marcas cada 10 km, perpendiculares a la ruta */
  var NS = 'http://www.w3.org/2000/svg';
  var road = document.getElementById('route-path');
  for (var km = 10; km <= 50; km += 10) {
    var d = (km / 58.5) * L;
    var a = road.getPointAtLength(Math.max(0, d - 2));
    var b = road.getPointAtLength(Math.min(L, d + 2));
    var ang = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2;
    var c = road.getPointAtLength(d);
    var tick = document.createElementNS(NS, 'line');
    tick.setAttribute('x1', c.x - Math.cos(ang) * 26);
    tick.setAttribute('y1', c.y - Math.sin(ang) * 26);
    tick.setAttribute('x2', c.x + Math.cos(ang) * 26);
    tick.setAttribute('y2', c.y + Math.sin(ang) * 26);
    tick.setAttribute('stroke', '#B9AA84');
    tick.setAttribute('stroke-width', '4');
    tick.setAttribute('stroke-linecap', 'round');
    road.parentNode.insertBefore(tick, trav);
  }

  var EN = (document.documentElement.lang || '').slice(0, 2).toLowerCase() === 'en';
  var stages = EN ? [
    [0.00, 'You leave Punta Arenas on Route 9 south.'],
    [0.18, 'The city falls behind: pampa, estancia and wind.'],
    [0.45, 'You pass the viewpoint; the strait appears on the right.'],
    [0.72, 'The road narrows and the gravel begins.'],
    [0.94, 'You made it: km 58.5, Natybos.']
  ] : [
    [0.00, 'Sales de Punta Arenas por la Ruta 9 sur.'],
    [0.18, 'La ciudad queda atrás: pampa, estancia y viento.'],
    [0.45, 'Pasas el mirador; el estrecho aparece a la derecha.'],
    [0.72, 'La ruta se angosta y empieza el ripio.'],
    [0.94, 'Llegaste: km 58,5, Natybos.']
  ];

  function fmtKm(p) {
    if (p < 0.002) return '0 km';
    return (58.5 * p).toFixed(1).replace('.', ',') + ' km';
  }

  var stage = map.parentNode;
  var vbW = 4013.3;

  function panTo(px) {
    if (!stage || stage.scrollWidth <= stage.clientWidth + 4) return;
    var mapW = map.getBoundingClientRect().width;
    var target = (px / vbW) * mapW - stage.clientWidth / 2;
    var max = stage.scrollWidth - stage.clientWidth;
    stage.scrollLeft = Math.max(0, Math.min(max, target));
  }

  function render(p) {
    p = Math.min(1, Math.max(0, p));
    var pt = path.getPointAtLength(L * p);
    panTo(pt.x);
    trav.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');
    draw.style.strokeDashoffset = (L * (1 - p)).toFixed(1);
    kmEl.textContent = fmtKm(p);
    timeEl.textContent = Math.round(70 * p) + ' min';
    var txt = stages[0][1];
    for (var i = 0; i < stages.length; i++) { if (p >= stages[i][0]) txt = stages[i][1]; }
    stageEl.textContent = txt;
    wps.forEach(function (w) {
      w.classList.toggle('is-passed', p >= parseFloat(w.getAttribute('data-p')) - 0.001);
    });
  }

  var LOOP_PAUSE = 1800;
  var loopTimer = null;
  var inView = true;

  function play() {
    if (running) return;
    running = true;
    played = true;
    trav.classList.add('is-live');
    var t0 = performance.now();
    function step(now) {
      var t = Math.min(1, (now - t0) / DUR);
      var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      render(e);
      if (t < 1) {
        if (running) window.requestAnimationFrame(step);
        return;
      }
      if (!running) return;
      /* al llegar, espera un momento y vuelve a empezar (bucle) */
      loopTimer = window.setTimeout(function () {
        loopTimer = null;
        running = false;
        if (inView && !reduce) { render(0); play(); }
      }, LOOP_PAUSE);
    }
    window.requestAnimationFrame(step);
  }

  if (btn) {
    btn.addEventListener('click', function () {
      running = false;
      if (loopTimer) { window.clearTimeout(loopTimer); loopTimer = null; }
      render(0);
      window.setTimeout(play, 60);
    });
  }

  render(0);

  if (reduce) {
    trav.classList.add('is-live');
    render(1);
    if (btn) btn.style.display = 'none';
    played = true;
  } else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        inView = e.isIntersecting;
        if (inView && !running) play();
      });
    }, { threshold: 0.3 });
    io.observe(map);
  } else {
    inView = true;
    play();
  }
})();
