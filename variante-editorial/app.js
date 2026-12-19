/* Natybos — interaction layer
   Everything here is an enhancement: the page reads and the links work without it. */

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- nav ---------- */
  var nav = document.querySelector('.nav');
  function navState() {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  navState();

  /* ---------- reveals ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  items.forEach(function (el) {
    var d = el.getAttribute('data-d');
    if (d) el.style.setProperty('--d', d);
  });

  function showAll() {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  if (!('IntersectionObserver' in window) || reduce) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
    /* safety: never leave content hidden */
    window.setTimeout(showAll, 3000);
  }

  /* ---------- gallery scroll scene ---------- */
  var gallery = document.querySelector('.gallery');
  if (gallery && !reduce) {
    var ticking = false;
    var setP = function () {
      var r = gallery.getBoundingClientRect();
      var span = r.height - window.innerHeight;
      var p = span > 0 ? (-r.top) / span : 1;
      p = Math.min(1, Math.max(0, p));
      gallery.style.setProperty('--p', p.toFixed(3));
      ticking = false;
    };
    var onScroll = function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(setP);
      }
      navState();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', setP);
    setP();
  } else {
    window.addEventListener('scroll', navState, { passive: true });
  }

  /* ---------- steps row ---------- */
  var row = document.getElementById('steps-row');
  var fill = document.getElementById('steps-fill');
  if (row && fill) {
    var steps = document.querySelector('.steps');
    var updateBar = function () {
      var max = row.scrollWidth - row.clientWidth;
      var p = max > 0 ? (row.scrollLeft + row.clientWidth) / row.scrollWidth : 1;
      fill.style.width = (p * 100).toFixed(1) + '%';
      if (steps) steps.classList.toggle('no-drag', max <= 4);
    };
    row.addEventListener('scroll', updateBar, { passive: true });
    updateBar();

    document.querySelectorAll('.sbtn').forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = parseInt(b.getAttribute('data-dir'), 10) || 1;
        var step = row.querySelector('.step');
        var w = step ? step.getBoundingClientRect().width + 32 : 320;
        row.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' });
      });
    });
  }

  /* ---------- booking calculator ---------- */
  var form = document.getElementById('calc');
  if (form) {
    var PRICES = {
      camping:  { label: 'Camping',              unit: 9000,   kind: 'person', unitLabel: 'por persona y noche', capacity: 0 },
      cabana2:  { label: 'Cabaña para 2',        unit: 65000,  kind: 'night',  unitLabel: 'por noche',          capacity: 2 },
      cabana4:  { label: 'Cabaña para 4',        unit: 85000,  kind: 'night',  unitLabel: 'por noche',          capacity: 4 },
      picnic6:  { label: 'Picnic, mesa hasta 6', unit: 12000,  kind: 'day',    unitLabel: 'por día',            capacity: 6 },
      picnic12: { label: 'Picnic, mesa hasta 12',unit: 22000,  kind: 'day',    unitLabel: 'por día',            capacity: 12 },
      quincho20:{ label: 'Quincho privado',      unit: 120000, kind: 'day',    unitLabel: 'por jornada',        capacity: 20 },
      quincho60:{ label: 'Quincho institucional',unit: 250000, kind: 'day',    unitLabel: 'por jornada',        capacity: 60 }
    };

    var tipo = document.getElementById('f-tipo');
    var personas = document.getElementById('f-personas');
    var noches = document.getElementById('f-noches');
    var fecha = document.getElementById('f-fecha');
    var lNoches = document.getElementById('l-noches');
    var totalNum = document.getElementById('total-num');
    var totalDetail = document.getElementById('total-detail');
    var waLink = document.getElementById('wa-link');
    var fallback = document.getElementById('fallback');

    var clp = new Intl.NumberFormat('es-CL', {
      style: 'currency', currency: 'CLP', maximumFractionDigits: 0
    });

    var toInt = function (el, min, max) {
      var v = parseInt(el.value, 10);
      if (isNaN(v)) v = min;
      v = Math.min(max, Math.max(min, v));
      return v;
    };

    var fechaTexto = function () {
      if (!fecha.value) return 'a coordinar';
      var p = fecha.value.split('-');
      var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      if (isNaN(d.getTime())) return 'a coordinar';
      return d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });
    };

    function compute() {
      var key = tipo.value;
      var p = PRICES[key] || PRICES.camping;
      var nPeople = toInt(personas, 1, 80);
      var nUnits = toInt(noches, 1, 14);
      var total, detail;

      if (p.kind === 'person') {
        total = p.unit * nPeople * nUnits;
        detail = p.label + ' · ' + nPeople + (nPeople === 1 ? ' persona × ' : ' personas × ') +
          nUnits + (nUnits === 1 ? ' noche' : ' noches') + ' · ' + clp.format(p.unit) + ' c/u';
      } else {
        total = p.unit * nUnits;
        detail = p.label + ' · ' + nUnits + (p.kind === 'day'
          ? (nUnits === 1 ? ' día' : ' días')
          : (nUnits === 1 ? ' noche' : ' noches')) +
          ' · ' + clp.format(p.unit) + ' ' + p.unitLabel;
      }

      totalNum.textContent = clp.format(total);
      totalDetail.textContent = detail;
      if (lNoches) lNoches.textContent = p.kind === 'day' ? 'Días' : 'Noches';

      if (p.capacity && nPeople > p.capacity) {
        totalDetail.textContent = detail + ' · ojo: para ' + nPeople +
          ' personas necesitas más de una unidad';
      }

      var msg = 'Hola, quiero reservar en Natybos.' +
        '\n\nQué: ' + p.label +
        '\nPersonas: ' + nPeople +
        '\n' + (p.kind === 'day' ? 'Días' : 'Noches') + ': ' + nUnits +
        '\nLlegada: ' + fechaTexto() +
        '\nTotal estimado: ' + clp.format(total) +
        '\n\n¿Hay disponibilidad?';

      waLink.href = 'https://wa.me/56988290452?text=' + encodeURIComponent(msg);
      waLink.setAttribute('aria-label', 'Enviar por WhatsApp: ' + p.label + ', ' + nPeople +
        ' personas, total estimado ' + clp.format(total));

      if (fallback) {
        fallback.textContent = 'Sin JavaScript puedes escribirnos directo al +56 9 8829 0452. ' +
          'Referencia: ' + detail + ', total ' + clp.format(total) + '.';
      }
    }

    form.addEventListener('input', compute);
    form.addEventListener('change', compute);
    compute();

    /* date inputs without native support fall back to a plain text field */
    if (fecha && fecha.type !== 'date') {
      fecha.type = 'text';
      fecha.placeholder = 'dd-mm-aaaa';
    }
  }

  /* ---------- year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
