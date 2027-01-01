/* Efemérides: pieza del día, búsqueda, filtros y visor.
   Sin JavaScript la página sigue mostrando todas las tarjetas,
   y cada una enlaza a la imagen de su pieza. */
(function () {
  var M = window.EfMov;  // movimiento: opcional, ver efemerides-movimiento.js
  var cifra = function (el, n) { if (M) M.cifra(el, n); else el.textContent = n; };
  var $ = function (id) { return document.getElementById(id); };
  var fichas = [].slice.call(document.querySelectorAll('.ef')).map(function (li) {
    var a = li.querySelector('a'), r = li.querySelector('.ef-resena');
    var t = function (s) { return li.querySelector(s).textContent; };
    var f = { li: li, a: a, slug: a.id, dia: +t('.ef-dia'), mesTxt: t('.ef-mes'), mes: +li.dataset.dia.split('-')[0],
      nombre: t('strong'), que: t('.ef-que'), resena: t('.ef-breve'), alt: r.dataset.alt, w: r.dataset.ancho, h: r.dataset.alto,
      tipo: li.dataset.tipo, region: li.dataset.region, campo: li.dataset.campo };
    f.fecha = f.dia + ' de ' + f.mesTxt;
    f.idx = llano([f.nombre, f.fecha, f.que, f.resena, f.region, f.campo].join(' '));
    return f;
  });
  if (!fichas.length) return;
  function llano(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }

  /* ── La pieza de hoy, o la próxima, en la portada ── */
  (function () {
    var h = new Date(), m = h.getMonth() + 1, d = h.getDate();
    var f = fichas.find(function (x) { return x.mes > m || (x.mes === m && x.dia >= d); }) || fichas[0];
    var hoy = f.mes === m && f.dia === d, b = $('hoy-abrir'), o = $('hoy-otras');
    $('hoy-img').src = f.a.querySelector('img').getAttribute('src');
    if (M) M.hoja($('hoy-dia'), f.dia, new Date(2024, f.mes - 1, 0).getDate()); else $('hoy-dia').textContent = f.dia; $('hoy-mes').textContent = f.mesTxt;
    $('hoy-que').textContent = (hoy ? 'Hoy. ' : 'La próxima fecha. ') + f.que;
    $('hoy-nombre').textContent = f.nombre; $('hoy-resena').textContent = f.resena;
    b.href = '#' + f.slug; b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); abrir(f, b); };
    fichas.filter(function (x) { return x !== f && x.dia === f.dia && x.mes === f.mes; }).forEach(function (x, i) {
      var a = document.createElement('a'); a.href = '#' + x.slug; a.textContent = x.nombre;
      a.onclick = function (e) { e.preventDefault(); e.stopPropagation(); abrir(x, a); };
      o.append(i ? ', ' : 'El mismo día: ', a);
    });
    var c = $('portada'); c.classList.add(f.tipo); c.style.setProperty('--d', f.li.style.getPropertyValue('--d')); $('hoy').hidden = false;
  })();

  /* ── Búsqueda y filtros ── */
  var visibles = fichas, buscar = $('efs-buscar'), region = $('efs-region'), campo = $('efs-campo');
  var tipos = [].slice.call(document.querySelectorAll('.efs-tipos button'));
  var enlaces = [].slice.call(document.querySelectorAll('.efs-meses a')), meses = [].slice.call(document.querySelectorAll('.mes'));
  var vistas = [].slice.call(document.querySelectorAll('.efs-vista button')), vista = 'muro';
  $('efs-filtros').hidden = $('efs-ir').hidden = false;
  $('efs-ir').addEventListener('click', function () { $('efs-filtros').scrollIntoView({ block: 'center' }); buscar.focus({ preventScroll: true }); });
  var lis = fichas.map(function (f) { return f.li; });
  function filtrar() {
    var previas = M && vista === 'muro' && M.antes(lis);
    var q = llano(buscar.value.trim()).split(/\s+/).filter(Boolean);
    var t = tipos.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b.dataset.t; });
    var n = {}, porTipo = {};
    visibles = fichas.filter(function (f) {
      var base = (!region.value || f.region === region.value) &&
        (!campo.value || f.campo === campo.value) && q.every(function (p) { return f.idx.indexOf(p) > -1; });
      if (base) porTipo[f.tipo] = (porTipo[f.tipo] || 0) + 1;
      var si = base && (!t.length || t.indexOf(f.tipo) > -1);
      f.li.hidden = !si; if (si) n[f.mes] = (n[f.mes] || 0) + 1; return si;
    });
    meses.forEach(function (s) { var k = n[s.dataset.mes] || 0; s.hidden = !k; s.querySelector('.mes-rotulo p').textContent = k + (k === 1 ? ' pieza' : ' piezas'); });
    enlaces.forEach(function (a, i) { var k = n[i + 1] || 0; cifra(a.querySelector('small'), k); if (k) { a.removeAttribute('aria-disabled'); a.removeAttribute('tabindex'); } else { a.setAttribute('aria-disabled', 'true'); a.tabIndex = -1; } });
    tipos.forEach(function (b) { cifra(b.querySelector('small'), porTipo[b.dataset.t] || 0); });
    if (vista === 'anio') dibujarAnio();
    var filtra = q.length || t.length || region.value || campo.value;
    $('efs-cuenta').textContent = filtra && visibles.length ? visibles.length + (visibles.length === 1 ? ' pieza encontrada' : ' piezas encontradas') : '';
    $('efs-nada').hidden = !!visibles.length;
    if (previas) M.despues(previas, lis);
  }
  buscar.addEventListener('input', filtrar); region.addEventListener('change', filtrar); campo.addEventListener('change', filtrar);
  $('efs-filtros').addEventListener('submit', function (e) { e.preventDefault(); buscar.blur(); });
  tipos.forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); filtrar(); }); });
  $('efs-limpiar').addEventListener('click', function () {
    buscar.value = region.value = campo.value = ''; tipos.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); filtrar(); buscar.focus();
  });

  /* ── Año completo: doce meses, un cuadro por día ── */
  var DIAS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function dibujarAnio() {
    var c = $('anio'), con = {}; c.textContent = '';
    visibles.forEach(function (f) { var k = f.mes + '-' + f.dia; (con[k] = con[k] || []).push(f); });
    DIAS.forEach(function (tot, i) {
      var s = document.createElement('section'), h = document.createElement('h2'), g = document.createElement('div');
      h.textContent = enlaces[i].querySelector('.largo').textContent; h.id = 'anio-' + (i + 1); g.className = 'dias'; s.append(h, g);
      for (var d = 1; d <= tot; d++) {
        var L = con[(i + 1) + '-' + d], e = document.createElement(L ? 'button' : 'span'); e.textContent = d;
        if (L) {
          e.type = 'button'; e.className = L[0].tipo; e.setAttribute('aria-label', L[0].fecha + ': ' + L.map(function (f) { return f.nombre; }).join(', '));
          if (L.length > 1) { var k = document.createElement('i'); k.textContent = L.length; e.append(k); }
          e.fichas = L;
        }
        g.append(e);
      }
      c.append(s);
    });
    var p = document.createElement('p'); p.className = 'anio-nota';
    p.textContent = Object.keys(con).length + ' días del año con pieza. El número pequeño indica cuántas se reúnen en una misma fecha.'; c.append(p);
  }
  $('anio').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { asomo.hidden = true; abrir(b.fichas[0], b); } });
  var asomo = document.createElement('div'); asomo.className = 'asomo'; asomo.hidden = true; asomo.setAttribute('aria-hidden', 'true'); $('main-content').append(asomo);
  function asomar(e) {
    var b = e.target.closest('button'); if (!b) { asomo.hidden = true; return; }
    asomo.textContent = '';
    b.fichas.slice(0, 3).forEach(function (f) {
      var d = document.createElement('div'), im = new Image(), s = document.createElement('span'); d.className = f.tipo;
      im.src = f.a.querySelector('img').src; im.alt = ''; s.textContent = f.nombre; d.append(im, s); asomo.append(d);
    });
    asomo.hidden = false; var r = b.getBoundingClientRect(), w = asomo.offsetWidth, h = asomo.offsetHeight;
    asomo.style.left = Math.max(12, Math.min(document.documentElement.clientWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px';
    asomo.style.top = (r.top - h - 10 > 90 ? r.top - h - 10 : r.bottom + 10) + 'px';
  }
  $('anio').addEventListener('mouseover', asomar); $('anio').addEventListener('focusin', asomar);
  ['mouseleave', 'focusout'].forEach(function (n) { $('anio').addEventListener(n, function () { asomo.hidden = true; }); });
  addEventListener('scroll', function () { asomo.hidden = true; }, { passive: true });
  function ver(n) {
    vista = n; vistas.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === n); });
    $('efemerides').hidden = n === 'anio'; $('anio').hidden = n !== 'anio'; if (n === 'anio') { dibujarAnio(); if (M) M.anio($('anio')); } marcar();
  }
  vistas.forEach(function (b) { b.addEventListener('click', function () { ver(b.dataset.v); }); });

  /* ── Mes en pantalla ──
     interactions.js ya atiende los enlaces internos, pero solo descuenta la
     barra del sitio; aquí hay que descontar también la de meses y filtros. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.efs-meses a'); if (!a) return;
    e.preventDefault(); e.stopPropagation();
    var i = [].indexOf.call(a.parentNode.children, a), r = vista === 'anio' ? $('anio-' + (i + 1)) : $(a.getAttribute('href').slice(1)).closest('.mes-rotulo');
    pedido = i + 1;
    var alto = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height-compacta')) || 76;
    var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: r.getBoundingClientRect().top + scrollY - alto - document.querySelector('.efs-meses-caja').offsetHeight - 18, behavior: quieto ? 'auto' : 'smooth' });
  }, true);
  var espera = 0, pedido = 0;
  function marcar() {
    espera = 0; var act = 0, y = innerHeight * .4;
    meses.forEach(function (s) {
      if (s.hidden) return; var m = +s.dataset.mes, arriba = (vista === 'anio' ? $('anio-' + m) : s.querySelector('.mes-rotulo')).getBoundingClientRect().top;
      if (arriba < y && !(act === pedido && act)) act = m;
    });
    enlaces.forEach(function (a, i) {
      if (i + 1 === act) { if (!a.hasAttribute('aria-current')) { a.setAttribute('aria-current', 'true'); var n = a.parentNode; n.scrollLeft = a.offsetLeft - n.offsetLeft - n.clientWidth / 2 + a.offsetWidth / 2; } }
      else a.removeAttribute('aria-current');
    });
  }
  ['wheel', 'touchmove', 'keydown'].forEach(function (e) { addEventListener(e, function () { pedido = 0; }, { passive: true }); });
  addEventListener('scroll', function () { if (!espera) espera = requestAnimationFrame(marcar); }, { passive: true });

  /* ── Visor ── */
  var v = $('visor'), actual = null, origen = null, textos = null, creditos = {};
  [].forEach.call(document.querySelectorAll('.efemerides-creditos li'), function (li) {
    creditos[li.dataset.ef] = li;
  });
  function cargar() {
    return textos || (textos = fetch('textos.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { textos = null; return {}; }));
  }
  function mostrar(f) {
    actual = f;
    var img = $('visor-img'); img.removeAttribute('src'); img.width = f.w; img.height = f.h; img.alt = f.alt;
    // El retrato de la tarjeta ocupa el sitio mientras llega la pieza
    img.style.background = 'url("' + f.a.querySelector('img').src + '") 50% 18%/cover'; img.onload = function () { img.style.background = img.style.width = img.style.height = ''; }; img.src = f.a.href;
    $('visor-pieza').href = f.a.href;
    $('visor-fecha').className = 'visor-fecha ' + f.tipo; $('visor-fecha').textContent = f.fecha + '. ' + f.que;
    $('visor-nombre').textContent = f.nombre;
    $('visor-frase').textContent = ''; $('visor-glosa').textContent = f.resena;
    $('visor-datos').textContent = f.campo + ' · ' + f.region;
    var c = $('visor-cred'); c.textContent = '';
    if (creditos[f.slug]) { c.append('Imagen: '); [].slice.call(creditos[f.slug].childNodes).forEach(function (n, i) { var k = n.cloneNode(true); if (!i) k.textContent = k.textContent.replace(/^[^:]*:\s*/, ''); c.append(k); }); }
    var l = visibles.indexOf(f) > -1 ? visibles : fichas, i = l.indexOf(f);
    $('visor-pos').textContent = (i + 1) + ' de ' + l.length;
    $('visor-ant').disabled = $('visor-sig').disabled = l.length < 2;
    $('visor-copiar').textContent = 'Copiar enlace';
    v.className = 'visor ' + f.tipo;
    var raro = f.region === 'Otros lugares', cerca = fichas.filter(function (x) { return x !== f && x.nombre !== f.nombre && (raro ? x.campo === f.campo : x.region === f.region); });
    cerca = cerca.filter(function (x) { return x.campo === f.campo; }).concat(cerca.filter(function (x) { return x.campo !== f.campo; })).slice(0, 4);
    $('visor-rel').hidden = !cerca.length; $('visor-rel-t').textContent = raro ? 'Del mismo campo: ' + f.campo.toLowerCase() : 'Del mismo territorio: ' + f.region;
    var ul = $('visor-rel-l'); ul.textContent = '';
    cerca.forEach(function (x) {
      var li = document.createElement('li'), a = document.createElement('a'), im = new Image(), s = document.createElement('span');
      a.href = '#' + x.slug; a.className = x.tipo; im.src = x.a.querySelector('img').src; im.alt = ''; s.textContent = x.nombre; a.append(im, s); li.append(a); ul.append(li);
      a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); try { history.replaceState(history.state, '', '#' + x.slug); } catch (_) {} mostrar(x); $('visor-txt').focus(); });
    });
    $('visor-txt').scrollTop = 0; v.querySelector('.visor-caja').scrollTop = 0;
    cargar().then(function (T) {
      var t = T[f.slug]; if (!t || actual !== f) return;
      $('visor-frase').textContent = t.c ? (t.q ? '«' + t.c + '»' : t.c) : '';
      $('visor-glosa').textContent = t.g;
    });
  }
  function historia(modo, f) { try { history[modo]({ ef: 1 }, '', '#' + f.slug); } catch (e) {} }
  function abrir(f, desde) { origen = desde || f.a; historia('pushState', f); mostrar(f); if (!v.open) { v.showModal(); document.documentElement.style.overflow = 'hidden'; if (M) M.abrir(v, origen); } }
  function cerrarYa() { if (!v.open) return; if (M) M.cerrar(v, origen, function () { v.close(); }); else v.close(); }
  function paso(n) {
    var l = visibles.indexOf(actual) > -1 ? visibles : fichas, f = l[(l.indexOf(actual) + n + l.length) % l.length];
    try { history.replaceState(history.state, '', '#' + f.slug); } catch (e) {} mostrar(f); if (origen && origen.closest('.ef')) origen = f.a; if (M) M.paso(v, n);
  }
  function cerrar() {
    if (history.state && history.state.ef) history.back();
    else { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} cerrarYa(); }
  }
  function porHash() { var s = decodeURIComponent(location.hash.slice(1)); return fichas.find(function (f) { return f.slug === s; }); }
  addEventListener('popstate', function () {
    var f = porHash();
    if (f) { mostrar(f); if (!v.open) { origen = f.a; v.showModal(); document.documentElement.style.overflow = 'hidden'; } } else cerrarYa();
  });
  v.addEventListener('close', function () { document.documentElement.style.overflow = ''; if (origen) origen.focus(); });
  v.addEventListener('cancel', function (e) { e.preventDefault(); cerrar(); });
  $('efemerides').addEventListener('click', function (e) {
    var a = e.target.closest('.ef a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); abrir(fichas.find(function (f) { return f.a === a; }));
  });
  $('visor-cerrar').addEventListener('click', cerrar);
  $('visor-ant').addEventListener('click', function () { paso(-1); });
  $('visor-sig').addEventListener('click', function () { paso(1); });
  v.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') paso(-1); if (e.key === 'ArrowRight') paso(1); });
  var x0 = null, y0 = 0;
  v.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  v.addEventListener('touchend', function (e) {
    if (x0 === null) return; var t = e.changedTouches[0], dx = t.clientX - x0; x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(t.clientY - y0)) paso(dx < 0 ? 1 : -1);
  });
  $('visor-copiar').addEventListener('click', function () {
    var b = this, u = location.href.split('#')[0] + '#' + actual.slug;
    var mal = function () { b.textContent = 'No se pudo copiar'; };
    if (!navigator.clipboard) return mal();
    navigator.clipboard.writeText(u).then(function () { b.textContent = 'Enlace copiado'; }, mal);
  });
  var ini = porHash(); if (ini) { document.documentElement.style.scrollBehavior = 'auto'; ini.a.scrollIntoView({ block: 'center' }); origen = ini.a; mostrar(ini); v.showModal(); document.documentElement.style.overflow = 'hidden'; }
  filtrar(); marcar();
})();
