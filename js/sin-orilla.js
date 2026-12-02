/* Obras sin orilla · integrado el 1-dic-2026 desde Pagina/prototipo-atlas-sin-orilla/ (variante B, mar Caribe).
   Las obras que el atlas ancla en una isla por la biografía del autor, la sede de una
   universidad o por convención, y cuyo propio fundamento dice que su objeto es la
   región entera, otra geografía o la teoría, dejan la isla y quedan en el agua: un
   archipiélago flotante en el mar Caribe. La posición de cada una dentro de esa agua
   no es arbitraria: se inclina hacia las orillas de las obras con las que conversa.
   Rob aprobó la lista de 62 y que «Mar adentro» exista solo en la interfaz, no en el corpus.
   No toca los datos: solo la posición de reposo en la vista Corriente, la ficha y la clave. */
(function(){
  if(!window.SIN_ORILLA || typeof computeBase!=='function' || typeof render!=='function') return;
  const SIN=window.SIN_ORILLA.sin;
  const IDS=new Set(Object.keys(SIN));
  /* El agua: el centro del mar Caribe, entre la costa colombiana y Jamaica-La Española.
     Es la unidad submarina de Brathwaite y el sitio por donde cruzan casi todas las
     corrientes del atlas. Para que quepa, las islas que dan a esta agua abren su espiral
     hacia afuera (ver abrirIslas). */
  const SEA={lat:14.75, lng:-74.6, rlat:2.05, rlng:6.1};
  /* Las obras sin orilla pasan a un lugar propio, «mar», mientras la variante B está
     activa. Así todo lo que el atlas cuenta por lugar (prioridad de rótulos, rótulos que
     se encienden con un foco, la capa «¿Qué Caribe?», la tabla, el buscador) deja de
     contarlas en la isla de la que salieron, sin tocar una línea de esas funciones.
     Al volver a A se devuelve cada obra a su lugar. */
  const LUGAR_MAR='mar';
  function ponerMar(on){
    if(on){ L[LUGAR_MAR]=[SEA.lat, SEA.lng, (typeof LANG!=='undefined'&&LANG==='en')?'Inner sea':'Mar adentro', 'mar', ''];
      N.forEach(n=>{ if(IDS.has(n.id)){ if(n._lOrig==null) n._lOrig=n.l; n.l=LUGAR_MAR; } }); }
    else { N.forEach(n=>{ if(n._lOrig!=null){ n.l=n._lOrig; n._lOrig=null; } }); delete L[LUGAR_MAR]; }
  }
  const T={
    es:{ sw:'Obras', a:'A · Actual', b:'B · Sin orilla', mar:'mar adentro · obras sin orilla',
         tit:'Sin orilla', ficha:'En el mapa queda en el agua: la obra piensa la región sin estudiar un lugar. Su anclaje anterior en ',
         ficha2:' era visual, y el atlas lo justificaba así: ',
         clv:'En el agua', clvV:'sin orilla',
         pie:' Obras que piensan la región sin estudiar un lugar. El atlas las deja en el agua, inclinadas hacia las orillas con las que conversan.',
         aria:' · sin orilla', anc:'Anclaje en el mapa: mar adentro' },
    en:{ sw:'Works', a:'A · Current', b:'B · Without a shore', mar:'inner sea · works without a shore',
         tit:'Without a shore', ficha:'On the map it stays in the water: the work thinks the region without studying a place. Its former anchor in ',
         ficha2:' was visual, and the atlas justified it thus: ',
         clv:'In the water', clvV:'without a shore',
         pie:' Works that think the region without studying a place. The atlas leaves them in the water, leaning towards the shores they talk with.',
         aria:' · without a shore', anc:'Map anchor: inner sea' }
  };
  const tt=k=>((typeof LANG!=='undefined' && T[LANG])||T.es)[k];
  const modo='b';
  const activo=()=>modo==='b' && state.view==='corriente';
  let MAR=null;

  function reubicar(){
    const resto={}, flot=[];
    N.forEach(n=>{ if(IDS.has(n.id)) flot.push(n); else (resto[n.l]=resto[n.l]||[]).push(n); });
    /* Las islas se recomponen sin las obras que se fueron al agua: la espiral de cada
       lugar se cierra, y el lugar cuenta solo lo que se estudió en él */
    const cx=px(SEA.lng), cy=py(SEA.lat), RX=px(SEA.lng+SEA.rlng)-cx, RY=py(SEA.lat-SEA.rlat)-cy;
    /* abrirIslas: un lugar que da al agua dibuja media espiral, la que mira hacia
       afuera, con el radio corregido para conservar la densidad. Los demás lugares
       siguen con la espiral entera de siempre. */
    Object.values(resto).forEach(arr=>{
      const k=arr[0].l, g=L[k]; let bx=px(g[1]), by=py(g[0]);
      if(FUGAS[k]){ bx=FUGAS[k].x; by=FUGAS[k].y; }
      let ox=(bx-cx)/RX, oy=(by-cy)/RY; const dn=Math.hypot(ox,oy);
      const abre = dn<3.2 && arr.length>1;
      let ux=bx-cx, uy=by-cy; const ul=Math.hypot(ux,uy)||1; ux/=ul; uy/=ul;
      arr.forEach((n,i)=>{
        const rr=arr.length<=1?0:10.5*Math.sqrt((abre?2:1)*(i+0.5)), ang=i*GOLD;
        let vx=Math.cos(ang)*rr, vy=Math.sin(ang)*rr;
        if(abre){ const dot=vx*ux+vy*uy; if(dot<0){ vx-=2*dot*ux; vy-=2*dot*uy; } }
        n._bx=bx+vx; n._by=by+vy; });
    });
    MAR={cx,cy,RX,RY};
    /* Cada obra se inclina hacia el centro de sus interlocutores que sí tienen orilla.
       El agua se llena entera con una espiral (la misma de las islas) y cada obra toma
       el punto libre más cercano a donde la empujan sus conversaciones; las de empuje
       más fuerte eligen primero. Así el orden dice algo y nadie se amontona en el borde. */
    const des=flot.map(n=>{
      const nb=(ADJ[n.id]||[]).map(byId).filter(m=>m && !IDS.has(m.id));
      let tx,ty;
      if(nb.length){ tx=nb.reduce((s,m)=>s+m._bx,0)/nb.length; ty=nb.reduce((s,m)=>s+m._by,0)/nb.length; }
      else { const g=L[n._lOrig||n.l]; tx=px(g[1]); ty=py(g[0]); }
      let ux=(tx-cx)/RX, uy=(ty-cy)/RY; const m=Math.hypot(ux,uy)||1;
      const k=Math.min(0.95, m*0.5)/m;
      return {n, ux:ux*k, uy:uy*k, fuerza:m};
    }).sort((p,q)=>q.fuerza-p.fuerza);
    const P=flot.map((_,i)=>{ const r=0.97*Math.sqrt((i+0.5)/flot.length), a=i*GOLD; return {x:Math.cos(a)*r, y:Math.sin(a)*r, libre:true}; });
    des.forEach(d=>{
      let mejor=null, dm=Infinity;
      P.forEach(p=>{ if(!p.libre) return; const dd=(p.x-d.ux)**2+(p.y-d.uy)**2; if(dd<dm){ dm=dd; mejor=p; } });
      mejor.libre=false; d.n._bx=cx+mejor.x*RX; d.n._by=cy+mejor.y*RY;
    });
    /* Ninguna isla se pisa: si un punto del agua cae sobre una obra con orilla, se aparta */
    const fijos=N.filter(n=>!IDS.has(n.id)), MINF=12.5;
    const MIN=11;
    for(let it=0; it<40; it++) flot.forEach((a,i)=>{
      for(const f of fijos){ let dx=a._bx-f._bx, dy=a._by-f._by, d=Math.hypot(dx,dy);
        if(d<MINF){ if(d<0.01){ dx=0; dy=-1; d=1; } const p=MINF-d; a._bx+=dx/d*p; a._by+=dy/d*p; } }
      for(let j=i+1;j<flot.length;j++){ const b=flot[j]; let dx=b._bx-a._bx, dy=b._by-a._by, d=Math.hypot(dx,dy);
        if(d<MIN){ if(d<0.01){ dx=1; dy=0; d=1; } const p=(MIN-d)/2; a._bx-=dx/d*p; a._by-=dy/d*p; b._bx+=dx/d*p; b._by+=dy/d*p; } }
      /* y nadie sale del agua */
      const ux=(a._bx-cx)/RX, uy=(a._by-cy)/RY, m=Math.hypot(ux,uy), lim=1.3;
      if(m>lim){ a._bx=cx+ux/m*lim*RX; a._by=cy+uy/m*lim*RY; }
    });
  }
  const _cb=computeBase;
  computeBase=function(){ ponerMar(modo==='b'); _cb.apply(this,arguments); MAR=null; if(activo()) reubicar(); };

  function decorar(){
    const vpEl=document.getElementById('vp');
    if(!activo() || !MAR || !vpEl) return;
    const NS='http://www.w3.org/2000/svg', mk=(t,a)=>{ const e=document.createElementNS(NS,t); for(const k in a) e.setAttribute(k,a[k]); return e; };
    let defs=svg.querySelector('defs#soDefs');
    if(!defs){ defs=mk('defs',{id:'soDefs'});
      defs.innerHTML='<radialGradient id="soHondo"><stop offset="0" stop-color="#bcdcec" stop-opacity=".10"/><stop offset=".7" stop-color="#bcdcec" stop-opacity=".035"/><stop offset="1" stop-color="#bcdcec" stop-opacity="0"/></radialGradient>';
      svg.insertBefore(defs, svg.firstChild); }
    const fondo=mk('ellipse',{class:'so-hondo', cx:MAR.cx, cy:MAR.cy, rx:MAR.RX*1.3, ry:MAR.RY*1.45, fill:'url(#soHondo)'});
    const rot=mk('text',{class:'so-mar', x:MAR.cx, y:MAR.cy+MAR.RY*1.3+14, 'text-anchor':'middle'}); rot.textContent=tt('mar');
    const ancla=vpEl.querySelector('g.trama')||vpEl.firstChild;
    vpEl.insertBefore(fondo, ancla); vpEl.insertBefore(rot, ancla);
    VNODES.forEach(n=>{ if(!IDS.has(n.id) || !n._g || n._g.querySelector('.so-anillo')) return;
      const r=(n._c && n._c._r) || (typeof radioDe==='function'?radioDe(n):5);
      n._g.classList.add('sin-orilla');
      n._g.insertBefore(mk('circle',{class:'so-anillo', r:(r+6.5).toFixed(1)}), n._c||null);
      const al=n._g.getAttribute('aria-label')||''; if(al.indexOf(tt('aria'))<0) n._g.setAttribute('aria-label', al+tt('aria'));
    });
  }
  function clave(){
    let caja=document.getElementById('clvSO');
    if(!activo()){ if(caja) caja.hidden=true; return; }
    const dic=document.getElementById('clvDic'); if(!dic) return;
    if(!caja){ caja=document.createElement('div'); caja.id='clvSO'; caja.className='clv-agua clv-dic';
      caja.setAttribute('role','group'); dic.insertAdjacentElement('afterend', caja); }
    caja.hidden=false;
    caja.innerHTML='<div class="ag-i"><svg class="ag-m" viewBox="0 0 40 8" aria-hidden="true"><circle class="so-m-dsc" cx="20" cy="4" r="1.7"/><circle class="so-m-anl" cx="20" cy="4" r="3.5"/></svg>'+
      '<span><b>'+tt('clv')+'</b> '+tt('clvV')+'</span></div><p class="clv-pie" style="margin:.35rem 0 0; font-size:.72rem; opacity:.75; line-height:1.4">'+tt('pie')+'</p>';
  }
  const _r=render;
  render=function(){ const out=_r.apply(this,arguments); try{ decorar(); clave(); }catch(e){ console.warn('[sin orilla]',e); } return out; };

  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function ficha(id){
    const p=document.getElementById('panel'); if(!p) return;
    const prev=p.querySelector('.so-ficha'); if(prev) prev.remove();
    if(modo!=='b' || !SIN[id]) return;
    const lug=p.querySelector('.lugar'); if(!lug) return;
    /* la línea del lugar deja de nombrar la isla: lo que ahora es visual queda dicho abajo */
    lug.textContent=tt('anc');
    const d=document.createElement('div'); d.className='so-ficha';
    d.innerHTML='<b>'+tt('tit')+'.</b> '+tt('ficha')+esc(SIN[id].lugar)+tt('ficha2')+'<q>'+esc(SIN[id].fundamento)+'</q>';
    lug.insertAdjacentElement('afterend', d);
  }
  const _op=openPanel;
  openPanel=function(id){ const out=_op.apply(this,arguments); try{ ficha(id); }catch(e){ console.warn('[sin orilla]',e); } return out; };

  /* El atlas ya se dibujó una vez antes de que llegara este módulo: se redibuja con las
     obras en el agua y, si la página abrió con el enlace de una ficha, se completa. */
  ponerMar(true);
  render();
  if(state.active) ficha(state.active);

})();
