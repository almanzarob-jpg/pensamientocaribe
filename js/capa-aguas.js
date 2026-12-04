/* ==========================================================================
   Aguas sin sondear · capa de lectura sobre «Con el agua de por medio»
   4-dic-2026 · aprobada sobre el prototipo Pagina/prototipo-atlas-aguas-sin-sondear/

   Una carta náutica anota la profundidad de cada paso. Esta capa anota cuántas
   relaciones del atlas cruzan entre dos orillas. Las orillas con al menos N
   obras que no comparten ninguna relación quedan en coral discontinuo: aguas
   sin sondear. No es un vacío del Caribe, es un estrecho que el archivo todavía
   no ha navegado.

   No trae datos propios: la matriz orilla por orilla se calcula aquí desde
   ATLAS.obras y ATLAS.relaciones, de modo que la capa se actualiza sola con
   cada versión del corpus. La orilla de una obra es su lugar de anclaje (l).
   Se engancha como Antirracismo: envuelve render, switchView, applyLang y
   renderChips, se registra en PANELES_LATERALES y pinta dentro de #vp.
   ========================================================================== */
(function(){
  if(typeof ATLAS==='undefined' || typeof render!=='function' || typeof px!=='function') return;
  const NS='http://www.w3.org/2000/svg';
  const mk=(n,at={})=>{ const e=document.createElementNS(NS,n); for(const k in at) e.setAttribute(k,at[k]); return e; };
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const angosto=()=>window.matchMedia && window.matchMedia('(max-width:780px)').matches;

  /* ---------------- idioma propio, sin tocar el I18N del atlas ---------------- */
  const AI={
    es:{ btn:'Aguas sin sondear', btnTitle:'Abrir la capa de aguas sin sondear',
         titulo:'Aguas sin sondear',
         resumen:(p,z)=>p+' pares de orillas · '+z+(z===1?' sin sondear':' sin sondear'),
         como:'Cómo se lee esta capa',
         comoP:'Cada travesía entre dos orillas lleva el número de relaciones del atlas que la cruzan, como las sondas de una carta náutica. Donde dos orillas con obra suficiente no comparten ninguna relación, el agua queda sin sondear, en coral discontinuo. La orilla de una obra es su lugar de anclaje en el mapa, que el atlas declara anclaje visual y no delimitación del territorio estudiado. Solo cuentan las relaciones entre orillas distintas. Las obras que el atlas deja mar adentro, sin orilla, tampoco cuentan: piensan la región entera y no cruzan de una orilla a otra.',
         umbral:'Orillas con al menos {n} obras', orilla:'Ver una orilla', todo:'Todo el mar',
         cerrar:'Cerrar panel', cerrarT:'Cierra el panel y deja la capa encendida',
         desactivar:'Desactivar capa', desactivarT:'Retira las sondas del mapa y restablece la vista del atlas',
         silTit:'Estrechos sin sondear', silNota:'Ordenados por el tamaño de las dos orillas: arriba, los silencios más inesperados.',
         ninguno:'Con este umbral no queda ningún estrecho sin sondear.',
         obras:'obras', internas:'relaciones internas', desde:'Sin sondear desde aquí', hondas:'Aguas más hondas',
         someras:'Aguas someras (1 o 2)', bajo:'Por debajo del umbral de {n} obras', sinObra:'Lugar del mapa sin ninguna obra',
         verOrilla:'Ver la orilla en el mapa',
         anuncio:'{p} pares de orillas comparables, {z} sin sondear.', anuncioO:'{o}: {z} estrechos sin sondear.' },
    en:{ btn:'Unsounded waters', btnTitle:'Open the unsounded waters layer',
         titulo:'Unsounded waters',
         resumen:(p,z)=>p+' pairs of shores · '+z+' unsounded',
         como:'How to read this layer',
         comoP:'Each passage between two shores carries the number of atlas relations that cross it, like the soundings of a nautical chart. Where two shores with enough works share no relation at all, the water is left unsounded, in dashed coral. A work’s shore is its anchor place on the map, which the atlas declares a visual anchor and not a boundary of the territory studied. Only relations between different shores are counted. Works the atlas leaves in the inner sea, without a shore, are not counted either: they think the region as a whole and do not cross from one shore to another.',
         umbral:'Shores with at least {n} works', orilla:'Show one shore', todo:'The whole sea',
         cerrar:'Close panel', cerrarT:'Closes the panel and leaves the layer on',
         desactivar:'Turn off layer', desactivarT:'Removes the soundings and restores the atlas view',
         silTit:'Unsounded straits', silNota:'Ranked by the size of both shores: the most unexpected silences come first.',
         ninguno:'At this threshold no strait is left unsounded.',
         obras:'works', internas:'internal relations', desde:'Unsounded from here', hondas:'Deepest waters',
         someras:'Shallow waters (1 or 2)', bajo:'Below the {n}-work threshold', sinObra:'Place on the map with no works',
         verOrilla:'Show the shore on the map',
         anuncio:'{p} comparable pairs of shores, {z} unsounded.', anuncioO:'{o}: {z} unsounded straits.' }
  };
  const lg=()=> (typeof LANG!=='undefined' && LANG==='en') ? 'en' : 'es';
  const at=k=> AI[lg()][k]!==undefined ? AI[lg()][k] : AI.es[k];
  const NOMBRE_EN={haiti:'Haiti',martinica:'Martinique',guadalupe:'Guadeloupe',dominicana:'Dominican Rep.',nola:'New Orleans',belize:'Belize',panama:'Panama',granada:'Grenada'};
  const nom=k=> (lg()==='en' && NOMBRE_EN[k]) ? NOMBRE_EN[k] : ((L[k]&&L[k][2])||k);
  const corto=k=> nom(k).split(' · ')[0];

  /* ---------------- la matriz, desde el corpus ---------------- */
  /* Se recalcula cada vez que se pinta, con el lugar que cada obra tiene en ese
     momento en el mapa. Desde el 1-dic-2026 las 62 obras sin orilla quedan en el
     lugar de interfaz «mar» (js/sin-orilla.js): piensan la región entera y no
     estudian una orilla, así que no cuentan como orilla ni como travesía. */
  const MAR='mar';
  let LUG={}, OBRAS={}, INT={}, PAR=new Map(), lugares=[], ENMAR=0;
  const clave=(a,b)=> a<b ? a+'|'+b : b+'|'+a;
  function calcular(){
    LUG={}; OBRAS={}; INT={}; PAR=new Map(); ENMAR=0;
    lugares=Object.keys(L).filter(k=>k!==MAR);
    lugares.forEach(k=>{ OBRAS[k]=0; });
    N.forEach(o=>{ LUG[o.id]=o.l; if(o.l===MAR) ENMAR++; else if(o.l in OBRAS) OBRAS[o.l]++; });
    (ATLAS.relaciones||[]).forEach(r=>{
      const a=LUG[r.a], b=LUG[r.b]; if(!a||!b||a===MAR||b===MAR) return;
      if(a===b){ INT[a]=(INT[a]||0)+1; return; }
      const k=clave(a,b); PAR.set(k,(PAR.get(k)||0)+1);
    });
  }
  calcular();
  const prof=(a,b)=> PAR.get(clave(a,b))||0;

  const AS={ activa:false, n:9, sel:null };
  try{ const g=parseInt(localStorage.getItem('atlas-aguas-umbral'),10); if(g>=2 && g<=40) AS.n=g; }catch(e){}
  window.AS_ESTADO=AS;

  const elegibles=()=> lugares.filter(k=>OBRAS[k]>=AS.n);
  function silencios(){
    const e=elegibles(), z=[];
    for(let i=0;i<e.length;i++) for(let j=i+1;j<e.length;j++) if(!prof(e[i],e[j])) z.push([e[i],e[j],OBRAS[e[i]]*OBRAS[e[j]]]);
    return z.sort((x,y)=>y[2]-x[2]);
  }

  /* ---------------- botón del encabezado y panel ---------------- */
  const controls=document.querySelector('header .controls');
  const ref=document.getElementById('antirracismoBtn')||document.getElementById('caribesBtn')||document.getElementById('recorridosBtn');
  const grpRef=ref ? ref.closest('.grp') : null;
  const grp=document.createElement('div'); grp.className='grp familia';
  grp.innerHTML='<div class="seg base"><button id="aguasBtn" type="button" aria-expanded="false" aria-controls="panelAguas"></button></div>';
  if(grpRef && grpRef.parentNode===controls) controls.insertBefore(grp, grpRef.nextSibling); else if(controls) controls.appendChild(grp);
  const btn=document.getElementById('aguasBtn');

  const main=document.getElementById('main-content');
  const panel=document.createElement('aside');
  panel.id='panelAguas'; panel.className='panelLateral as-panel'; panel.hidden=true;
  panel.innerHTML='<div class="as-cab" id="asCab"></div><div class="as-cuerpo" id="asCuerpo"></div>';
  main.appendChild(panel);
  const anuncio=document.createElement('div');
  anuncio.className='visually-hidden'; anuncio.setAttribute('role','status'); anuncio.setAttribute('aria-live','polite');
  main.appendChild(anuncio);

  if(typeof PANELES_LATERALES!=='undefined') PANELES_LATERALES.push(['panelAguas','aguasBtn']);
  btn.addEventListener('click',()=>{ if(panel.hidden){ activar(); abrir_(); } else cerrarPanel(); });
  panel.addEventListener('keydown',ev=>{ if(ev.key==='Escape'){ ev.stopPropagation(); if(AS.sel){ elegir(null); } else cerrarPanel(); } });

  function abrir_(){ abrirPanelLateral('panelAguas','aguasBtn'); requestAnimationFrame(()=>encuadrar(true)); }
  function cerrarPanel(){ cerrarPanelLateral('panelAguas','aguasBtn'); encuadrar(false); }
  function activar(){
    /* Antirracismo y Aguas pintan sobre las mismas orillas: una a la vez. */
    if(window.AR_ESTADO && AR_ESTADO.activa && window.AR_API) AR_API.desactivar();
    AS.activa=true;
    if(state.view!=='corriente' && typeof setView==='function') setView('corriente'); else render();
    pintarTodo(); marcarHash(); anunciar(); refrescarChips();
  }
  function desactivar(){
    AS.activa=false; AS.sel=null;
    borrar(); atenuar(); marcarHash(); encuadrar(false);
    cerrarPanelLateral('panelAguas','aguasBtn');
    anuncio.textContent=''; refrescarChips();
  }
  function anunciar(){
    const e=elegibles().length, z=silencios();
    if(AS.sel) anuncio.textContent=at('anuncioO').replace('{o}',nom(AS.sel)).replace('{z}',z.filter(p=>p[0]===AS.sel||p[1]===AS.sel).length);
    else anuncio.textContent=at('anuncio').replace('{p}',e*(e-1)/2).replace('{z}',z.length);
  }

  /* El panel tapa la banda derecha del lienzo en escritorio y la mitad de abajo en
     teléfono, justo donde están las Antillas Menores, Trinidad y las Guayanas. Al
     abrirlo, el mapa se encuadra para que todas las orillas en juego queden en el
     área libre; al cerrarlo o desactivar la capa vuelve al encuadre del visitante. */
  let vpOrigen=null, encT=0;
  function encuadrar(abrir){
    if(typeof vpt==='undefined' || typeof zcMotor==='undefined' || typeof animarVP!=='function') return;
    if(!abrir){ if(vpOrigen){ const o=vpOrigen; vpOrigen=null; animarVP(o,420); clearTimeout(encT); encT=setTimeout(dibujar,460); } return; }
    if(!AS.activa || !capaG || state.view!=='corriente') return;
    const st=document.getElementById('stage'); if(!st) return;
    const r=st.getBoundingClientRect(); if(!r.width || !r.height) return;
    const M=angosto()?12:26, A={l:r.left+M, t:r.top+M, r:r.right-M, b:r.bottom-M};
    if(!panel.hidden){
      const pr=panel.getBoundingClientRect();
      if(pr.width){ if(angosto() || pr.left<=4) A.b=Math.min(A.b, pr.top-M); else A.r=Math.min(A.r, pr.left-M); }
    }
    if(A.r-A.l<60 || A.b-A.t<50) return;
    let ks;
    if(AS.sel){ ks=new Set([AS.sel]); lugares.forEach(j=>{ if(j!==AS.sel && (prof(AS.sel,j) || (OBRAS[j]>=AS.n && OBRAS[AS.sel]>=AS.n))) ks.add(j); }); }
    else ks=new Set(elegibles());
    const pts=[];
    capaG.querySelectorAll('.as-orilla').forEach(g=>{ if(!ks.has(g.dataset.k)) return;
      const c=g.querySelector('circle'); if(!c) return; const b=c.getBoundingClientRect(); pts.push([b.left+b.width/2, b.top+b.height/2]); });
    if(pts.length<2) return;
    if(!vpOrigen) vpOrigen={k:vpt.k, tx:vpt.tx, ty:vpt.ty};
    const xs=pts.map(q=>q[0]), ys=pts.map(q=>q[1]);
    const x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
    const f=Math.min(1.8, (A.r-A.l)/Math.max(1,x1-x0+70), (A.b-A.t)/Math.max(1,y1-y0+60));
    const bcx=(x0+x1)/2, bcy=(y0+y1)/2;
    const origen={k:vpt.k, tx:vpt.tx, ty:vpt.ty};
    zcMotor.aplicar(vpt.k*f, bcx, bcy);
    zcMotor.panear((A.l+A.r)/2-bcx, (A.t+A.b)/2-bcy);
    const destino={k:vpt.k, tx:vpt.tx, ty:vpt.ty};
    Object.assign(vpt, origen); applyVP();
    animarVP(destino, 460);
    clearTimeout(encT); encT=setTimeout(dibujar, 500);
  }

  /* ---------------- panel ---------------- */
  function pintarCabecera(){
    const e=elegibles(), z=silencios();
    const ops=lugares.slice().sort((a,b)=>OBRAS[b]-OBRAS[a]||corto(a).localeCompare(corto(b)));
    document.getElementById('asCab').innerHTML=
      '<h2 class="as-tit">'+esc(at('titulo'))+'</h2>'
      +'<p class="as-resumen">'+esc(at('resumen')(e.length*(e.length-1)/2,z.length))+'</p>'
      +'<div class="as-acciones">'
        +'<button type="button" class="as-accion" id="asCerrar" title="'+esc(at('cerrarT'))+'">'+esc(at('cerrar'))+'</button>'
        +'<button type="button" class="as-accion as-accion-off" id="asOff" title="'+esc(at('desactivarT'))+'">'+esc(at('desactivar'))+'</button>'
      +'</div>'
      +'<details class="as-como"><summary>'+esc(at('como'))+'</summary><p>'+esc(at('comoP'))+'</p></details>'
      +'<label class="as-lbl" for="asUmbral">'+esc(at('umbral').replace('{n}',AS.n))+'</label>'
      +'<input id="asUmbral" class="as-umbral" type="range" min="3" max="30" step="1" value="'+AS.n+'">'
      +'<label class="as-lbl" for="asOrilla">'+esc(at('orilla'))+'</label>'
      +'<select id="asOrilla" class="as-sel"><option value="">'+esc(at('todo'))+'</option>'
        +ops.map(k=>'<option value="'+esc(k)+'"'+(AS.sel===k?' selected':'')+'>'+esc(nom(k))+' ('+OBRAS[k]+')</option>').join('')
      +'</select>';
    document.getElementById('asCerrar').addEventListener('click',cerrarPanel);
    document.getElementById('asOff').addEventListener('click',desactivar);
    const u=document.getElementById('asUmbral');
    u.addEventListener('input',()=>{
      AS.n=parseInt(u.value,10); try{ localStorage.setItem('atlas-aguas-umbral',AS.n); }catch(e){}
      document.querySelector('label[for="asUmbral"]').textContent=at('umbral').replace('{n}',AS.n);
      const e2=elegibles(), z2=silencios();
      document.querySelector('#asCab .as-resumen').textContent=at('resumen')(e2.length*(e2.length-1)/2,z2.length);
      pintarLista(); dibujar(); anunciar();
    });
    document.getElementById('asOrilla').addEventListener('change',ev=>elegir(ev.target.value||null));
  }
  const fila=(a,b,cls,k)=>'<li class="'+(cls||'')+'">'+(k?'<button type="button" class="as-ir" data-k="'+esc(k)+'">'+a+'</button>':'<span>'+a+'</span>')+'<b>'+b+'</b></li>';
  function pintarLista(){
    const c=document.getElementById('asCuerpo'); let h='';
    if(!AS.sel){
      const z=silencios();
      h='<h3>'+esc(at('silTit'))+'</h3><p class="as-nota">'+esc(at('silNota'))+'</p>';
      h+= z.length ? '<ul class="as-lista">'+z.map(([a,b])=>'<li class="z"><span><button type="button" class="as-ir" data-k="'+esc(a)+'">'+esc(corto(a))+'</button> · <button type="button" class="as-ir" data-k="'+esc(b)+'">'+esc(corto(b))+'</button></span><b>0</b></li>').join('')+'</ul>'
                   : '<p class="as-nota">'+esc(at('ninguno'))+'</p>';
    }else{
      const k=AS.sel;
      h='<h3 class="as-orilla">'+esc(nom(k))+'</h3><p class="as-nota">'+(OBRAS[k] ? OBRAS[k]+' '+esc(at('obras'))+' · '+(INT[k]||0)+' '+esc(at('internas')) : esc(at('sinObra')))+'</p>';
      const otros=lugares.filter(j=>j!==k).map(j=>[j,prof(k,j)]);
      if(OBRAS[k]>=AS.n){
        const zs=otros.filter(r=>!r[1] && OBRAS[r[0]]>=AS.n);
        h+='<h4>'+esc(at('desde'))+'</h4>'+(zs.length?'<ul class="as-lista">'+zs.map(r=>fila(esc(corto(r[0])),'0','z',r[0])).join('')+'</ul>':'<p class="as-nota">—</p>');
      }else h+='<p class="as-nota">'+esc(at('bajo').replace('{n}',AS.n))+'</p>';
      const hondas=otros.filter(r=>r[1]).sort((a,b)=>b[1]-a[1]);
      h+='<h4>'+esc(at('hondas'))+'</h4><ul class="as-lista">'+(hondas.slice(0,6).map(r=>fila(esc(corto(r[0])),r[1],'',r[0])).join('')||'<li><span>—</span></li>')+'</ul>';
      const som=hondas.filter(r=>r[1]<=2 && OBRAS[r[0]]>=AS.n);
      if(som.length) h+='<h4>'+esc(at('someras'))+'</h4><ul class="as-lista">'+som.map(r=>fila(esc(corto(r[0])),r[1],'',r[0])).join('')+'</ul>';
    }
    c.innerHTML=h;
    c.querySelectorAll('.as-ir').forEach(b=>b.addEventListener('click',()=>elegir(b.dataset.k)));
  }
  function pintarTodo(){ calcular(); pintarCabecera(); pintarLista(); dibujar(); atenuar(); }
  function elegir(k){
    AS.sel = (k && k===AS.sel) ? null : (k||null);
    const s=document.getElementById('asOrilla'); if(s) s.value=AS.sel||'';
    pintarLista(); dibujar(); marcarHash(); anunciar();
    if(!panel.hidden) encuadrar(true);
  }

  /* ---------------- sondas sobre el mapa ---------------- */
  let capaG=null;
  function borrar(){ if(capaG && capaG.parentNode) capaG.parentNode.removeChild(capaG); capaG=null; }
  function pos(k){
    if(typeof FUGAS!=='undefined' && FUGAS[k]) return {x:FUGAS[k].x, y:FUGAS[k].y};
    const v=L[k]; return v ? {x:px(v[1]), y:py(v[0])} : null;
  }
  function curva(a,b){
    const pa=pos(a), pb=pos(b); if(!pa||!pb) return null;
    const dx=pb.x-pa.x, dy=pb.y-pa.y, c=.14;
    const cx=(pa.x+pb.x)/2-dy*c, cy=(pa.y+pb.y)/2+dx*c;
    return { d:'M'+pa.x.toFixed(1)+','+pa.y.toFixed(1)+' Q'+cx.toFixed(1)+','+cy.toFixed(1)+' '+pb.x.toFixed(1)+','+pb.y.toFixed(1),
             mx:(pa.x+2*cx+pb.x)/4, my:(pa.y+2*cy+pb.y)/4 };
  }
  function atenuar(){
    const s=document.getElementById('stage');
    if(s) s.classList.toggle('as-activa', !!AS.activa && state.view==='corriente');
  }
  function dibujar(){
    borrar(); calcular();
    if(!AS.activa || state.view!=='corriente' || typeof vp==='undefined' || !vp) return;
    const inv=1/Math.max((typeof vpt!=='undefined'?vpt.k:1),0.0001), sel=AS.sel;
    const el_=new Set(elegibles());
    capaG=mk('g',{class:'as-capa'});
    const rutas=mk('g',{class:'as-rutas','aria-hidden':'true'}), mudas=mk('g',{class:'as-mudas','aria-hidden':'true'}), sondas=mk('g',{class:'as-sondas','aria-hidden':'true'});
    PAR.forEach((n,k)=>{
      const [a,b]=k.split('|'); if(sel && a!==sel && b!==sel) return;
      const c=curva(a,b); if(!c) return;
      rutas.appendChild(mk('path',{d:c.d, class:'as-ruta'+(sel?' viva':''), 'stroke-width':Math.min(7,.6+Math.sqrt(n)*.75).toFixed(2)}));
      if(sel){ const t=mk('text',{x:c.mx.toFixed(1), y:c.my.toFixed(1), class:'as-sonda'}); t.style.fontSize=(15*inv).toFixed(2)+'px'; t.textContent=n; sondas.appendChild(t); }
    });
    silencios().forEach(([a,b])=>{
      if(sel && a!==sel && b!==sel) return;
      const c=curva(a,b); if(!c) return;
      mudas.appendChild(mk('path',{d:c.d, class:'as-muda'}));
      const t=mk('text',{x:c.mx.toFixed(1), y:(c.my+5*inv).toFixed(1), class:'as-sonda as-cero'}); t.style.fontSize=(15*inv).toFixed(2)+'px'; t.textContent='0'; sondas.appendChild(t);
    });
    capaG.appendChild(rutas); capaG.appendChild(mudas);
    const orillas=mk('g',{class:'as-orillas'});
    lugares.forEach(k=>{
      const p=pos(k); if(!p) return;
      const n=OBRAS[k];
      const g=mk('g',{class:'as-orilla'+(el_.has(k)?' eleg':'')+(sel===k?' viva':'')+(n?'':' vacia'),'data-k':k,tabindex:'0',role:'button'});
      g.setAttribute('aria-label', nom(k)+', '+n+' '+at('obras'));
      if(n){ g.appendChild(mk('circle',{cx:p.x.toFixed(1), cy:p.y.toFixed(1), r:(Math.max(3,Math.min(13,2+Math.sqrt(n)*1.1))*inv).toFixed(2), class:'as-pt'})); }
      else{ g.appendChild(mk('circle',{cx:p.x.toFixed(1), cy:p.y.toFixed(1), r:(5*inv).toFixed(2), class:'as-pt-vacio'})); }
      if(sel===k){ const t=mk('text',{x:(p.x+9*inv).toFixed(1), y:(p.y-9*inv).toFixed(1), class:'as-rot'}); t.style.fontSize=(13*inv).toFixed(2)+'px'; t.textContent=corto(k); g.appendChild(t); }
      const act=()=>{ if(panel.hidden) abrir_(); elegir(k); };
      g.addEventListener('click',ev=>{ ev.stopPropagation(); act(); });
      g.addEventListener('keydown',ev=>{ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); act(); } });
      orillas.appendChild(g);
    });
    capaG.appendChild(orillas); capaG.appendChild(sondas);
    vp.appendChild(capaG);
  }

  /* ---------------- enlace profundo: #aguas y #aguas=<orilla> ---------------- */
  function marcarHash(){
    try{
      if(!AS.activa){ if(/^#aguas/.test(location.hash)) history.replaceState(null,'',location.pathname+location.search); return; }
      history.replaceState(null,'','#aguas'+(AS.sel?'='+AS.sel:''));
    }catch(e){}
  }
  function leerHash(){
    const m=/^#aguas(?:=(.+))?$/.exec(location.hash); if(!m) return;
    const umbral=document.getElementById('umbral'); if(umbral) umbral.classList.add('gone');
    AS.activa=true; AS.sel = m[1] && L[decodeURIComponent(m[1])] ? decodeURIComponent(m[1]) : null;
    if(state.view!=='corriente' && typeof setView==='function') setView('corriente');
    pintarTodo(); abrir_(); anunciar(); refrescarChips();
  }

  /* ---------------- enganche con el atlas ---------------- */
  const _render=render; window.render=function(){ _render.apply(this,arguments); dibujar(); atenuar(); };
  if(typeof switchView==='function'){ const _sv=switchView; window.switchView=function(){
    _sv.apply(this,arguments); vpOrigen=null; dibujar(); atenuar();
    if(AS.activa && !panel.hidden && state.view==='corriente') requestAnimationFrame(()=>encuadrar(true));
  }; }
  /* si el visitante enciende Antirracismo con esta capa puesta, esta se retira */
  const stageEl=document.getElementById('stage');
  if(stageEl && window.MutationObserver){
    new MutationObserver(()=>{ if(AS.activa && stageEl.classList.contains('ar-activa')) desactivar(); })
      .observe(stageEl,{attributes:true,attributeFilter:['class']});
  }
  if(typeof applyLang==='function'){ const _al=applyLang; window.applyLang=function(){ _al.apply(this,arguments); rotular(); if(AS.activa){ pintarTodo(); } }; }
  function refrescarChips(){ if(typeof renderChips==='function') renderChips(); }
  if(typeof renderChips==='function'){
    const _rc=renderChips;
    renderChips=function(){
      _rc();
      if(!AS.activa) return;
      const box=document.getElementById('chipsActivos'); if(!box) return;
      const txt=(lg()==='en'?'Layer: ':'Capa: ')+at('btn');
      const b=document.createElement('button'); b.type='button'; b.className='chip as-chip';
      b.setAttribute('aria-label', (typeof t==='function' && t('chipQuitarAria')) ? t('chipQuitarAria').replace('{label}',txt) : txt);
      b.innerHTML=esc(txt)+' <span aria-hidden="true">×</span>';
      b.onclick=desactivar;
      box.appendChild(b);
      if(typeof FILTROS_ACTIVOS!=='undefined') FILTROS_ACTIVOS.push({txt, reset:desactivar});
      const lgp=document.getElementById('limpiarGrp'); if(lgp) lgp.hidden=false;
    };
  }
  window.AS_API={ activar, desactivar };
  function rotular(){ btn.textContent=at('btn'); btn.title=at('btnTitle'); btn.setAttribute('aria-label',at('btnTitle')); }
  rotular();
  window.addEventListener('hashchange',leerHash);
  window.addEventListener('resize',()=>{ if(AS.activa && !panel.hidden) encuadrar(true); });
  leerHash();
})();
