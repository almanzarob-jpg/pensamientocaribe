/* ════════════════════════════════════════════════
   CON EL VAIVÉN DE LAS CORRIENTES · EL TRAZO
   ────────────────────────────────────────────────
   El mapa se vacía y las rutas se dibujan de puerto a puerto, por año de
   partida, hasta completarlo. No añade datos: lee las rutas que ya publicó
   js/mapa-afrodiasporico.js en window.VaivenMapa. La travesía guiada cuenta
   las rutas una por una; el trazo muestra cómo se acumulan.

   Anime.js (MIT) lleva una sola línea de tiempo que se puede pausar, adelantar
   y devolver: todo lo que se ve depende del instante, nunca del camino por el
   que se llegó a él. La línea crece por sus puntos y no con dasharray, porque
   en este mapa el tipo de trazo dice qué tan documentada está la ruta.

   Si este archivo no carga, el mapa queda como estaba.
   ════════════════════════════════════════════════ */
import { createTimeline } from 'animejs/timeline';

const PASO = 1350, PASO_MISMO_ANO = 850, VUELTA = 1000, COLA = 2200;
const reducir = matchMedia('(prefers-reduced-motion: reduce)');

let listo = false;
function arrancar() { if (window.VaivenMapa && !listo) { listo = true; montar(window.VaivenMapa); } }
document.addEventListener('vaiven:mapa', arrancar);
arrancar();

function montar(M) {
  const { map, epocas } = M, EN = M.idioma === 'en', caja = map.getContainer();
  const t = (es, en) => (EN ? en : es);
  const tx = (o, k) => (EN && o[k + '_en']) || o[k];
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const ano = (r) => { const m = String(r.anos).match(/\d{4}/); return m ? +m[0] : null; };
  const angosto = () => innerWidth <= 960;
  const filtros = document.querySelector('.caribe-mapa-filters'), lienzo = document.querySelector('.atlantico-layout');
  if (!filtros || !lienzo) return;

  /* ── Las rutas en orden de partida; las que no tienen fecha cierran ── */
  const orden = M.arcos.map((a, i) => ({ a, i, r: a.rutaData, y: ano(a.rutaData) }))
    .sort((x, z) => (x.y ?? 9999) - (z.y ?? 9999) || x.i - z.i);
  const N = orden.length, puertos = {}, luces = L.layerGroup(), nombres = L.layerGroup();
  map.eachLayer((c) => {
    if (c instanceof L.CircleMarker && /caribe-marker/.test(c.options.className || '')) {
      const n = M.nodos.find((m) => c.getLatLng().equals([m.lat, m.lng]));
      if (n) puertos[n.nombre] = { m: c, base: { fillOpacity: c.options.fillOpacity, opacity: c.options.opacity }, desde: Infinity, vivo: true };
    }
  });
  const marcas = [...document.querySelectorAll('#atlantico-tiempo-svg .att-g')];
  M.arcos.filter((a) => ano(a.rutaData) !== null).forEach((a, k) => { orden.find((o) => o.a === a).marca = marcas[k]; });

  let fin = 600;
  orden.forEach((o, k) => {
    const p = o.a.puntos, largo = Math.hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]);
    o.dur = Math.round(700 + Math.min(largo / 80, 1) * 900);
    if (k) fin += o.y !== null && o.y === orden[k - 1].y ? PASO_MISMO_ANO : PASO;
    o.ini = fin; o.e = { ida: 0, vuelta: 0 }; o.visto = -1; o.modo = '';
    [[o.r.de, o.ini], [o.r.a, o.ini + o.dur]].forEach(([n, q]) => { if (puertos[n]) puertos[n].desde = Math.min(puertos[n].desde, q); });
  });
  const letras = (n) => (EN ? 'Zero One Two Three Four Five Six Seven Eight Nine' : 'Cero Una Dos Tres Cuatro Cinco Seis Siete Ocho Nueve').split(' ')[n] || n;
  const salen = new Set(orden.map((o) => o.r.de)), llegan = new Set(orden.map((o) => o.r.a));
  const relevos = [...salen].filter((n) => llegan.has(n)).length, total = new Set([...salen, ...llegan]).size;
  const primero = orden[0].y, ultimo = Math.max(...orden.map((o) => o.y || 0)), sinFecha = orden.filter((o) => o.y === null).length;

  /* ── Botón, rótulo sobre el mapa y controles ── */
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'filter-btn filter-btn--travesia trazo-abrir';
  btn.setAttribute('aria-pressed', 'false');
  btn.title = t('El mapa se vacía y las rutas se dibujan de puerto a puerto, por año', 'The map empties and the routes are drawn port to port, by year');
  btn.innerHTML = '&#8766; ' + t('Ver trazarse las rutas', 'Watch the routes being drawn');
  const vista = filtros.querySelector('[data-view]');
  filtros.insertBefore(btn, vista);

  const rotulo = document.createElement('div');
  rotulo.className = 'trazo-rotulo'; rotulo.hidden = true;
  rotulo.innerHTML = '<b></b><strong></strong><span></span>';
  caja.appendChild(rotulo);
  const [elAno, elTitulo, elPuertos] = rotulo.children;

  const barra = document.createElement('div');
  barra.className = 'trazo-barra'; barra.hidden = true;
  barra.setAttribute('role', 'group'); barra.setAttribute('aria-label', t('Controles del trazo', 'Drawing controls'));
  barra.innerHTML = '<button type="button" class="trazo-btn trazo-btn--ir"></button>' +
    '<input type="range" class="trazo-riel" min="0" max="' + N + '" step="1" value="0" aria-label="' + t('Rutas dibujadas', 'Routes drawn') + '">' +
    '<output class="trazo-cuenta"></output>' +
    '<button type="button" class="trazo-btn" data-t="ficha">' + t('Abrir esta ruta', 'Open this route') + '</button>' +
    '<button type="button" class="trazo-btn trazo-btn--salir" data-t="salir">' + t('Salir', 'Exit') + '</button>';
  lienzo.insertAdjacentElement('afterend', barra);
  const ir = barra.querySelector('.trazo-btn--ir'), riel = barra.querySelector('.trazo-riel'), cuenta = barra.querySelector('.trazo-cuenta');
  const btnFicha = barra.querySelector('[data-t="ficha"]');

  /* ── La línea de tiempo ── */
  let tl = null, activo = false, actual = -2, ficha = false, zoomMin = map.getMinZoom();
  const limites = map.options.maxBounds;
  let salida = 0, tope = N;   /* con el riel quieto en n, la ruta n+1 no asoma aunque comparta año */
  function construir() {
    tl = createTimeline({ autoplay: false, onUpdate: pintar, onComplete: terminar });
    orden.forEach((o) => {
      tl.add(o.e, { ida: [0, 1], duration: o.dur, ease: 'inOut(1.7)' }, o.ini);
      tl.add(o.e, { vuelta: [0, 1], duration: VUELTA, ease: 'inOut(1.7)' }, o.ini + o.dur);
    });
    tl.add({ duration: COLA }, '>');
  }
  function hasta(pts, p) {
    const x = p * (pts.length - 1), i = Math.min(Math.floor(x), pts.length - 2), f = x - i;
    return { i, punta: [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f] };
  }

  function pintar() {
    if (!activo) return;
    const q = tl.currentTime, acabado = q >= tl.duration, quieto = reducir.matches;
    let k = -1;
    orden.forEach((o, n) => {
      const fuera = q < o.ini || n >= tope;
      if (!fuera) k = n;
      const ida = fuera ? 0 : q >= o.ini + o.dur ? 1 : o.e.ida;
      if (ida !== o.visto) {
        if (ida === 0) { map.removeLayer(o.a); map.removeLayer(o.a.franja); }
        else {
          const c = hasta(o.a.puntos, ida), pts = ida === 1 ? o.a.puntos : o.a.puntos.slice(0, c.i + 1).concat([c.punta]);
          o.a.setLatLngs(pts); o.a.franja.setLatLngs(pts);
          if (!map.hasLayer(o.a)) { o.a.franja.addTo(map).bringToBack(); o.a.addTo(map).bringToBack(); }
        }
        o.visto = ida;
      }
      const enCamino = !quieto && ida > 0 && q < o.ini + o.dur + VUELTA;
      if (enCamino) {
        const v = q < o.ini + o.dur ? 0 : o.e.vuelta, punta = hasta(o.a.puntos, v > 0 ? 1 - v : ida).punta, color = epocas[o.r.epoca].color;
        if (!o.luz) {
          o.onda = L.circleMarker(o.a.puntos.at(-1), { radius: 6, color, weight: 2, fill: false, interactive: false }).addTo(luces);
          o.luz = L.circleMarker(punta, { radius: 5, color: '#F2EAD8', weight: 1.5, fillColor: color, fillOpacity: 1, interactive: false, className: 'atlantico-navio' }).addTo(luces);
        }
        o.luz.setLatLng(punta); o.luz.setStyle({ opacity: 1 - v * v, fillOpacity: 1 - v * v });
        o.onda.setRadius(6 + 18 * v); o.onda.setStyle({ opacity: v > 0 ? 0.9 * (1 - v) : 0 });
      } else if (o.luz) { luces.removeLayer(o.luz); luces.removeLayer(o.onda); o.luz = o.onda = null; }
    });
    orden.forEach((o, n) => {
      const modo = acabado ? 'reposo' : n === k || o.luz ? 'viva' : 'brasa';
      if (o.visto > 0 && modo !== o.modo) {
        o.a.setStyle(modo === 'viva' ? { opacity: 0.98, weight: 3.4 } : modo === 'brasa' ? { opacity: 0.5, weight: 1.7 } : { opacity: 0.65, weight: 2 });
        o.modo = modo;
      }
      if (o.marca) o.marca.classList.toggle('trazo-espera', n > k);
    });
    Object.values(puertos).forEach((p) => {
      const vivo = q >= p.desde;
      if (vivo !== p.vivo) { p.vivo = vivo; p.m.setStyle(vivo ? p.base : { fillOpacity: 0.1, opacity: 0.25 }); }
    });
    if (k !== actual) { actual = k; anunciar(k); }
    boton();
  }
  function forzar() { orden.forEach((o) => { o.modo = ''; }); pintar(); }

  function anunciar(k) {
    riel.value = k + 1; riel.style.setProperty('--van', ((k + 1) / N * 100) + '%'); cuenta.textContent = (k + 1) + ' / ' + N;
    nombres.clearLayers(); btnFicha.disabled = k < 0;
    marcas.forEach((g) => g.classList.remove('on'));
    epocasPanel(k);
    if (k < 0) { rotulo.hidden = true; riel.setAttribute('aria-valuetext', t('Mapa vacío', 'Empty map')); return; }
    const o = orden[k], r = o.r, de = r.de_rotulo ? tx(r, 'de_rotulo') : M.nombreDisp(r.de), a = r.a_rotulo ? tx(r, 'a_rotulo') : M.nombreDisp(r.a);
    rotulo.hidden = false; rotulo.style.setProperty('--tono', epocas[r.epoca].color);
    elAno.textContent = o.y ?? t('Sin fecha', 'Undated'); elAno.classList.toggle('sin', o.y === null);
    elTitulo.innerHTML = tx(r, 'titulo');
    elPuertos.textContent = de + ' ↔ ' + a + ' · ' + tx(r, 'anos');
    riel.setAttribute('aria-valuetext', (k + 1) + ' ' + t('de', 'of') + ' ' + N + ': ' + elTitulo.textContent + ', ' + tx(r, 'anos'));
    if (o.marca) o.marca.classList.add('on');
    const pa = map.latLngToContainerPoint(o.a.puntos[0]), pb = map.latLngToContainerPoint(o.a.puntos.at(-1)), ancho = map.getSize().x;
    const juntos = pa.distanceTo(pb) < 90;
    [[r.de, pa, pb], [r.a, pb, pa]].forEach(([n, p, otro]) => {
      let dir = juntos ? (p.y < otro.y || (p.y === otro.y && p.x < otro.x) ? 'top' : 'bottom') : p.x < otro.x ? 'left' : 'right';
      if (p.x < 60) dir = 'right'; else if (ancho - p.x < 70) dir = 'left'; else if ((dir === 'left' && p.x < 110) || (dir === 'right' && ancho - p.x < 130)) dir = 'top';
      L.tooltip({ permanent: true, direction: dir, className: 'vaiven-rotulo', offset: { left: [-9, 0], right: [9, 0], top: [0, -8], bottom: [0, 8] }[dir] })
        .setLatLng(map.containerPointToLatLng(p)).setContent(esc(M.nombreDisp(n))).addTo(nombres);
    });
  }

  /* ── Panel: qué se está viendo. En pantallas angostas taparía el mapa y no se abre. ── */
  function epocasPanel(k) {
    M.panel?.querySelectorAll('[data-trazo-ep]').forEach((li) => {
      const e = li.getAttribute('data-trazo-ep'), suyas = orden.filter((o) => String(o.r.epoca) === e), van = orden.slice(0, k + 1).filter((o) => String(o.r.epoca) === e).length;
      li.querySelector('i').style.transform = 'scaleX(' + van / suyas.length + ')'; li.querySelector('small').textContent = van + ' / ' + suyas.length;
    });
  }
  function panel(final) {
    ficha = false;
    if (angosto()) { M.panel.classList.remove('is-open'); return; }
    const barras = '<ul class="trazo-epocas">' + Object.keys(epocas).map((e) => '<li data-trazo-ep="' + e + '" style="--tono:' + epocas[e].color + '"><span>' + esc(tx(epocas[e], 'nombre')) + '</span><small></small><u><i></i></u></li>').join('') + '</ul>';
    M.mostrarPanel(M.panelCabecera('#F07A16', t('El trazo de las rutas', 'The drawing of the routes')) + (final
      ? '<h3 class="atlantico-panel-title trazo-cifra">' + t(relevos + ' puertos reciben y también envían', relevos + ' ports receive and also send') + '</h3>' +
        '<p class="atlantico-panel-desc">' + t(
          'De los ' + total + ' puertos del mapa, ' + relevos + ' son llegada de unas rutas y salida de otras. A Kinshasa llegan los discos de son desde 1932; de Kinshasa salen, desde 1970, los discos que Cartagena oyó como champeta africana. Montes Pizarro lo llama más ramas que raíces.',
          'Of the ' + total + ' ports on the map, ' + relevos + ' are where some routes arrive and others depart. Son records reach Kinshasa from 1932 on; from 1970 on, Kinshasa sends out the records that Cartagena heard as African champeta. Montes Pizarro calls it more branches than roots.') + '</p>' + barras +
        '<p class="vaiven-nota">' + t('Pulsa cualquier línea para leer su historia, su fuente y su canción.', 'Select any line to read its story, its source, and its song.') + '</p>'
      : '<h3 class="atlantico-panel-title">' + t('El mapa se dibuja viaje a viaje', 'The map is drawn voyage by voyage') + '</h3>' +
        '<p class="atlantico-panel-desc">' + t(
          'Las rutas entran por su año de partida, de ' + primero + ' a ' + ultimo + ', y cada puerto se enciende cuando lo toca la primera. La línea va de un puerto a otro y una luz la recorre de vuelta, porque aquí las rutas se leen en los dos sentidos.',
          'Routes enter by their year of departure, from ' + primero + ' to ' + ultimo + ', and each port lights up when the first one touches it. The line runs from one port to another and a light travels back along it, because here routes are read in both directions.') + '</p>' + barras +
        '<p class="vaiven-nota">' + t(
          'El ritmo es parejo para que alcances a leer. La distancia real entre fechas está en la franja de tiempo, debajo del mapa. ' + letras(sinFecha) + ' rutas no tienen fecha establecida y entran al final.',
          'The pace is even so you have time to read. The real distance between dates is in the time strip below the map. ' + letras(sinFecha) + ' routes have no established date and come in last.') + '</p>'));
    epocasPanel(actual);
  }

  /* ── Mandos ── */
  const enMarcha = () => !!tl && !tl.paused && tl.currentTime < tl.duration;
  function boton() {
    const fin = tl.currentTime >= tl.duration || (reducir.matches && actual === N - 1);
    const txt = fin ? '&#8635; ' + t('Repetir', 'Replay') : reducir.matches ? t('Ruta siguiente', 'Next route') + ' &rarr;' : enMarcha() ? '&#10074;&#10074; ' + t('Pausar', 'Pause') : '&#9656; ' + t('Seguir', 'Resume');
    if (ir.dataset.txt !== txt) { ir.dataset.txt = txt; ir.innerHTML = txt; }
  }
  function pausar() { if (enMarcha()) tl.pause(); boton(); }
  function irA(n) {   /* n rutas dibujadas */
    const o = orden[n - 1];
    tl.pause(); tope = n; tl.seek(o ? o.ini + o.dur : 0, true); pintar();
  }
  function terminar() { if (activo) { forzar(); panel(true); cerrar(); boton(); } }
  function cerrar() {   /* completo: el rótulo deja de hablar de la última ruta y habla del conjunto */
    nombres.clearLayers(); marcas.forEach((g) => g.classList.remove('on'));
    rotulo.style.setProperty('--tono', 'var(--c-cream)'); elAno.classList.remove('sin');
    elAno.textContent = N + ' ' + t('rutas', 'routes');
    elTitulo.textContent = t(relevos + ' puertos reciben y también envían', relevos + ' ports receive and also send');
    elPuertos.textContent = t('De ' + total + ' puertos en total', 'Of ' + total + ' ports in all') + ' · ' + primero + '–' + ultimo; btnFicha.disabled = true;
  }
  ir.addEventListener('click', () => {
    if (enMarcha()) { pausar(); return; }
    const volver = ficha || tl.currentTime >= tl.duration || (reducir.matches && actual === N - 1);
    if (reducir.matches) {
      if (actual === N - 1) actual = -2;
      irA(actual < 0 ? 1 : actual + 2);
      if (actual === N - 1) { tl.seek(tl.duration, true); pintar(); panel(true); cerrar(); } else if (volver) panel(false);
    } else {
      if (tl.currentTime >= tl.duration) { tl.seek(0, true); actual = -2; }
      else if (tope < N && tl.currentTime > orden[tope].ini) tl.seek(orden[tope].ini, true);
      tope = N;
      if (volver) panel(false);
      tl.play();
    }
    forzar();
  });
  riel.addEventListener('input', () => { const final = tl.currentTime >= tl.duration; if (final) actual = -2; irA(+riel.value); if (ficha || final) panel(false); forzar(); });
  btnFicha.addEventListener('click', () => { if (actual >= 0) { const a = orden[actual].a; a.fire('click'); a.closeTooltip(); } });
  barra.querySelector('[data-t="salir"]').addEventListener('click', () => { salir(true); btn.focus({ preventScroll: true }); });
  btn.addEventListener('click', () => { if (activo) salir(true); else entrar(); });

  function encuadrar() {
    const b = L.latLngBounds(M.nodos.map((n) => [n.lat, n.lng])), chico = map.getSize().x < 560;
    map.setMinZoom(Math.min(zoomMin, 1)); map.setMaxBounds(null);   /* para que quepan los treinta y tres puertos */
    map.flyToBounds(b, { paddingTopLeft: chico ? [14, 30] : [70, 50], paddingBottomRight: chico ? [14, 90] : [90, 60], duration: 0.9 });
  }
  function entrar() {
    M.aplicarEpoca('all'); M.detenerNavio(); M.restaurarArcos();
    if (!tl) construir();
    activo = true; actual = -2; caja.classList.add('en-trazo'); btn.classList.add('is-active'); btn.setAttribute('aria-pressed', 'true');
    barra.hidden = false; luces.addTo(map); nombres.addTo(map);
    orden.forEach((o) => { o.visto = -1; o.modo = ''; o.a.options.smoothFactor = 0; });
    tope = N; tl.pause(); tl.seek(0, true); pintar(); panel(false);
    encuadrar();
    barra.scrollIntoView({ block: 'nearest', behavior: reducir.matches ? 'auto' : 'smooth' });
    ir.focus({ preventScroll: true });
    if (reducir.matches) irA(1); else tl.play();
    boton();
  }
  function salir(vistaInicial) {
    if (!activo) return;
    activo = false; tl.pause();
    luces.clearLayers().remove(); nombres.clearLayers().remove();
    orden.forEach((o) => { o.luz = o.onda = null; map.removeLayer(o.a); map.removeLayer(o.a.franja); o.a.options.smoothFactor = 1; o.a.setLatLngs(o.a.puntos); o.a.franja.setLatLngs(o.a.puntos); });
    M.arcos.forEach((a) => { a.addTo(map); a.franja.addTo(map); });
    Object.values(puertos).forEach((p) => { p.vivo = true; p.m.setStyle(p.base); });
    marcas.forEach((g) => g.classList.remove('trazo-espera', 'on'));
    caja.classList.remove('en-trazo'); btn.classList.remove('is-active'); btn.setAttribute('aria-pressed', 'false');
    barra.hidden = true; rotulo.hidden = true;
    M.restaurarArcos(); M.panelIntro(); M.panel.classList.remove('is-open');
    /* los límites vuelven cuando termina el vuelo: ponerlos antes lo cortaría */
    const mia = ++salida, devolver = () => { if (!activo && mia === salida) { map.setMinZoom(zoomMin); map.setMaxBounds(limites); } };
    if (!vistaInicial) { setTimeout(devolver, 2500); return; }
    map.flyTo([16, -32], 3, { duration: 0.9 });
    if (reducir.matches) devolver(); else map.once('moveend', () => setTimeout(devolver, 0));
  }

  /* ── Convivencia con las demás lecturas ── */
  const abrioFicha = () => { if (activo) { pausar(); ficha = true; } };
  M.arcos.forEach((a) => { a.on('click', abrioFicha); a.franja.on('click', abrioFicha); });
  Object.values(puertos).forEach((p) => p.m.on('click', abrioFicha));
  const otra = (e) => {
    if (!activo) return;
    const b = e.target.closest?.('.caribe-mapa-filters .filter-btn, .legend-swatch, .att-hit');
    if (b && b !== btn && !b.hasAttribute('data-view') && b.getAttribute('data-vv') !== 'mar') salir(false);
  };
  document.addEventListener('click', otra, true);
  document.addEventListener('keydown', (e) => {
    if (!activo) return;
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.att-hit')) otra(e);
    else if (e.key === 'Escape') { if (ficha) { panel(tl.currentTime >= tl.duration); forzar(); } else salir(true); }
  }, true);
  M.panel.addEventListener('click', (e) => {
    if (!activo || !e.target.closest('.atlantico-panel-close')) return;
    if (ficha) { panel(tl.currentTime >= tl.duration); forzar(); } else salir(true);
  });
  map.on('moveend resize', () => { if (activo && actual >= 0 && tl.currentTime < tl.duration) anunciar(actual); });
  new IntersectionObserver((v) => { if (activo && !v[0].isIntersecting) pausar(); }).observe(caja);
}
