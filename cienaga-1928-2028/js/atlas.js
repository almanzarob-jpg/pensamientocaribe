/* Atlas: cuatro escalas, diez capas y cinco estados de evidencia.
   Los datos vienen de data/atlas.json. La forma del signo dice el estado; el color solo lo refuerza. */
'use strict';
const ORDE=['doc','aprox','hip','pend','sin'];
const TRAZO={doc:'',aprox:'11 6',hip:'2 7',pend:'9 5 2 5'};
const signo=(e,x=0,y=0,r=7.5,sel=false)=>{const b=sel?'#fff':'#f3e8d2';
 if(e==='doc')return `<circle cx="${x}" cy="${y}" r="${r}" fill="#e98670" stroke="${b}" stroke-width="2.2"/>`;
 if(e==='aprox')return `<circle cx="${x}" cy="${y}" r="${r+4}" fill="none" stroke="#e98670" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${x}" cy="${y}" r="${r-3}" fill="#e98670"/>`;
 if(e==='hip')return `<path d="M${x} ${y-r-2}l${r+2} ${r+2}l${-r-2} ${r+2}l${-r-2} ${-r-2}z" fill="#0d2a35" stroke="#e8d5a8" stroke-width="2.4"/>`;
 return `<circle cx="${x}" cy="${y}" r="${r}" fill="#0d2a35" stroke="#a8cbd4" stroke-width="2.4"/><path d="M${x-3} ${y}h6" stroke="#a8cbd4" stroke-width="2.4"/>`};
/* Los periodos se pueden cruzar: 1928 pertenece a dos. Lo que no tiene fecha no se inventa una */
let TIEMPO=null;
const enPer=(a,S)=>{if(!S.per?.size||!TIEMPO)return true;if(!a)return!!S.sinf;return TIEMPO.periodos.some(p=>S.per.has(p.k)&&a[0]<=p.hasta&&a[1]>=p.desde)};
const presVis=(l,S)=>l.pres.filter(p=>S.capas.has(p.c)&&S.est.has(p.e)&&enPer(TIEMPO?.presencias[l.id+'-'+p.c],S));
const mejor=P=>ORDE.find(e=>P.some(p=>p.e===e));
function atlas(svg,op,ini={},cambia=()=>{}){
 const S={esc:ini.escala||'zona',capas:new Set(ini.capa?[ini.capa]:D.capas.map(c=>c.k)),est:new Set(Object.keys(D.estados)),per:new Set(),sinf:false,hist:false,op:.75,cor:1,marg:true,k:1,x:0,y:0};let P,Z=1;
 const E=()=>D.escalas.find(e=>e.k===S.esc),W=()=>svg.clientWidth||800,H=()=>svg.clientHeight||560;
 const dentro=l=>{const[a,b,c,d]=E().b;return l.lat!=null&&l.lon>=a&&l.lon<=b&&l.lat>=c&&l.lat<=d};
 const pa=q=>q.map(p=>P(p[0],p[1]).map(n=>n.toFixed(1)).join(',')).join('L');
 const cierra=T=>T.map(q=>'M'+pa(q)+'Z').join('');
 const dib=()=>{const w=W(),h=H(),e=E(),[l,r,b,t]=e.b,co=Math.cos((b+t)/2*Math.PI/180);Z=Math.min(w/((r-l)*co),h/(t-b));const ox=(w-(r-l)*co*Z)/2,oy=(h-(t-b)*Z)/2;P=(lo,la)=>[ox+(lo-l)*co*Z,oy+(t-la)*Z];
  const T=e.base==='carib'?GEO.carib:e.base==='costa'?GEO.costa:GEO.zona,tierra=cierra(T);
  svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
  svg.innerHTML=`<defs><pattern id="ola" width="26" height="9" patternUnits="userSpaceOnUse"><path d="M0 5q6.5-5 13 0t13 0" fill="none" stroke="#2b5563" stroke-width="1"/></pattern><pattern id="tie" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(58)"><path d="M0 4h8" stroke="#8a7644" stroke-width=".9"/></pattern></defs><rect x="${-w*4}" y="${-h*4}" width="${w*9}" height="${h*9}" fill="url(#ola)"/><g id="gz"><path d="${tierra}" fill="#2a2a1e"/><path d="${tierra}" fill="url(#tie)" stroke="#c39a53" stroke-width="1.2" vector-effect="non-scaling-stroke"/><g id="gh"></g>${e.base==='costa'?`<path d="${cierra(GEO.magdalena)}" fill="#e8d5a8" fill-opacity=".16" stroke="#e8d5a8" stroke-width="2" vector-effect="non-scaling-stroke"/>`:''}${e.base!=='carib'?GEO.rio.map(q=>`<path d="M${pa(q)}" fill="none" stroke="#a8cbd4" stroke-width="2" vector-effect="non-scaling-stroke"/>`).join(''):''}</g><g id="gm"></g><g id="gr"></g><g id="gp"></g>`;antiguo();ptos()};
 /* Mapa antiguo, ya ajustado a esta proyección por herramientas/georreferenciar.py */
 const mapaDe=()=>TIEMPO?.mapas.find(m=>m.escalas.includes(S.esc));
 const antiguo=()=>{const g=$('#gh',svg),m=S.hist&&mapaDe();if(!m){g.innerHTML='';return}const[a,b]=P(m.caja[0],m.caja[3]),[c,d]=P(m.caja[1],m.caja[2]),tr=$('#gz path',svg).getAttribute('d');g.innerHTML=`<defs><clipPath id="cor"><rect x="${a}" y="${b}" width="${(c-a)*S.cor}" height="${d-b}"/></clipPath></defs><g clip-path="url(#cor)"><image href="img/${m.img}.webp" x="${a}" y="${b}" width="${c-a}" height="${d-b}" preserveAspectRatio="none" opacity="${S.op}"/><path d="${tr}" fill="none" stroke="#123c46" stroke-width="1.6" vector-effect="non-scaling-stroke"/></g>${S.cor<1?`<path d="M${a+(c-a)*S.cor} ${b}V${d}" stroke="#f3e8d2" stroke-width="2" vector-effect="non-scaling-stroke"/>`:''}`};
 const ptos=()=>{const T=p=>[p[0]*S.k+S.x,p[1]*S.k+S.y],w=W(),h=H();svg.style.touchAction=S.k>1?'none':'pan-y';$('#gz',svg).setAttribute('transform',`translate(${S.x} ${S.y}) scale(${S.k})`);
  const pt=i=>{const l=R.lug(i);return l&&l.lat!=null?T(P(l.lon,l.lat)):null};
  const vis=D.lugares.filter(l=>dentro(l)&&presVis(l,S).length);
  $('#gm',svg).innerHTML=S.marg&&Ev.lug?vis.map(l=>{const r=(Ev.lug[l.id]?.radio_km||0)/111.32*Z*S.k,[x,y]=pt(l.id);return r>13?`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="#e8d5a8" fill-opacity=".07" stroke="#e8d5a8" stroke-opacity=".6" stroke-dasharray="3 5"/>`:''}).join(''):'';
  const RR=D.relaciones.filter(r=>S.capas.has(r.c)&&S.est.has(r.e)&&enPer(TIEMPO?.relaciones[r.id],S)&&R.lug(r.de).lat!=null&&R.lug(r.a).lat!=null&&(dentro(R.lug(r.de))||dentro(R.lug(r.a)))&&!(S.esc==='caribe'&&dentroZona(r)));
  $('#gr',svg).innerHTML=RR.map(r=>{let d;if(r.via)d='M'+GEO.via.map(p=>T(P(p[0],p[1])).map(n=>n.toFixed(1)).join(',')).join('L');else{const a=pt(r.de),b=pt(r.a),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],f=r.c==='antillas'?(r.e==='pend'?.16:-.2):.14;d=`M${a.map(n=>n.toFixed(1))}Q${(mx-dy*f).toFixed(1)},${(my+dx*f).toFixed(1)} ${b.map(n=>n.toFixed(1))}`}
   const cl=r.e==='doc'||r.e==='aprox'?'#e98670':r.e==='hip'?'#e8d5a8':'#a8cbd4';
   return `<g role="button" tabindex="0" data-rela="${r.id}" aria-label="${esc(`Relación: ${R.lug(r.de).n} y ${R.lug(r.a).n}. ${D.estados[r.e].n}. Abrir`)}"><path d="${d}" fill="none" stroke="transparent" stroke-width="20"/><path class="ln" d="${d}" fill="none" stroke="${cl}" stroke-width="${r.e==='hip'?3.2:2.6}" stroke-linecap="round" stroke-dasharray="${TRAZO[r.e]||''}"/></g>`}).join('');
  /* Etiquetas sin choques: gana el lugar con más temas documentados */
  const cajas=[],libre=c=>cajas.every(q=>c[2]<q[0]||c[0]>q[2]||c[3]<q[1]||c[1]>q[3]);
  const rot=S.esc==='caribe'?[['mar Caribe',-71.2,14.9,26]]:S.esc==='costa'?[['mar Caribe',-75.6,11.9,24],['río Magdalena',-74.65,9.5,15]]:S.esc==='zona'?[['mar Caribe',-74.6,11.25,24],['Ciénaga Grande',-74.52,10.84,16],['río Magdalena',-74.7,10.6,15]]:[['mar Caribe',-74.34,11.08,24],['Ciénaga Grande',-74.38,10.92,18]];
  vis.forEach(l=>{const[x,y]=pt(l.id);cajas.push([x-9,y-9,x+9,y+9])});
  const et=[...vis].sort((a,b)=>presVis(b,S).length-presVis(a,S).length||a.id.localeCompare(b.id)).map(l=>{const[x,y]=pt(l.id),an=l.n.length*8+6;for(const[c,ax,ty,q]of[[[x+13,y-9,x+13+an,y+10],x+15,y+5,'start'],[[x-13-an,y-9,x-13,y+10],x-15,y+5,'end'],[[x-an/2,y+12,x+an/2,y+30],x,y+26,'middle'],[[x-an/2,y-30,x+an/2,y-12],x,y-16,'middle']])if(c[0]>2&&c[2]<w-2&&libre(c)){cajas.push(c);return[l.id,`<text x="${ax}" y="${ty}" text-anchor="${q}">${esc(l.n)}</text>`]}return[l.id,'']}),TX=Object.fromEntries(et);
  $('#gp',svg).innerHTML=rot.map(([n,a,b,t])=>{const p=T(P(a,b)),an=n.length*t*.45;return p[0]-an/2>0&&libre([p[0]-an/2,p[1]-t,p[0]+an/2,p[1]+4])?`<text x="${p[0]}" y="${p[1]}" text-anchor="middle" style="font:italic 400 ${t}px var(--txt);fill:#a8cbd4;stroke:none" aria-hidden="true">${n}</text>`:''}).join('')+vis.map(l=>{const[x,y]=pt(l.id),m=mejor(presVis(l,S));return `<g role="button" tabindex="0" data-lug="${l.id}" aria-label="${esc(`${l.n}. ${D.estados[m].n}. Abrir ficha`)}"><circle cx="${x}" cy="${y}" r="20" fill="transparent"/>${signo(m,x,y)}${TX[l.id]}</g>`}).join('');
  cambia(S,vis,RR)};
 const dentroZona=r=>{const z=D.escalas.find(e=>e.k==='zona').b,i=l=>l.lon>=z[0]&&l.lon<=z[1]&&l.lat>=z[2]&&l.lat<=z[3];return i(R.lug(r.de))&&i(R.lug(r.a))};
 const zoom=(f,cx=W()/2,cy=H()/2)=>{const k=Math.max(1,Math.min(9,S.k*f)),q=k/S.k;S.x=cx-(cx-S.x)*q;S.y=cy-(cy-S.y)*q;S.k=k;if(k===1)S.x=S.y=0;ptos()};
 const pt=new Map();let ar=null,mov=0;
 svg.onpointerdown=e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);ar={x:e.clientX,y:e.clientY};mov=0};
 svg.onpointermove=e=>{if(!pt.has(e.pointerId))return;const an=[...pt.values()].map(p=>[...p]);pt.set(e.pointerId,[e.clientX,e.clientY]);
  if(pt.size===2){const n=[...pt.values()],d=q=>Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]),r=svg.getBoundingClientRect();mov=99;zoom(d(n)/(d(an)||1),(n[0][0]+n[1][0])/2-r.left,(n[0][1]+n[1][1])/2-r.top)}
  else if(ar){mov+=Math.abs(e.clientX-ar.x)+Math.abs(e.clientY-ar.y);if(mov>5){if(!svg.hasPointerCapture(e.pointerId))svg.setPointerCapture(e.pointerId);S.x+=e.clientX-ar.x;S.y+=e.clientY-ar.y;ptos()}ar.x=e.clientX;ar.y=e.clientY}};
 svg.onpointerup=svg.onpointercancel=e=>{pt.delete(e.pointerId);if(!pt.size)ar=null};
 const abrir=e=>{const g=e.target.closest('[data-lug],[data-rela]');if(g)op(g.dataset.lug||null,g.dataset.rela||null)};
 svg.onclick=e=>{if(mov<=5)abrir(e)};
 svg.onkeydown=e=>{const d={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(d){S.x+=d[0];S.y+=d[1];ptos();e.preventDefault()}else if(e.key==='+')zoom(1.4);else if(e.key==='-')zoom(1/1.4);else if((e.key==='Enter'||e.key===' ')&&e.target!==svg){e.preventDefault();abrir(e)}};
 dib();const ro=new ResizeObserver(()=>dib());ro.observe(svg);
 return{S,zoom,ptos,antiguo,mapaDe,escala(k){S.esc=k;S.k=1;S.x=S.y=0;dib()},ini(){S.k=1;S.x=S.y=0;ptos()},fin(){ro.disconnect()}}}
/* Lista equivalente al mapa: los mismos lugares y relaciones, en texto */
function listaAtlas(S,vis,RR){const L=ORDE.map(e=>{
  const si=(x,p)=>S.capas.has(p.c)&&p.e===e&&enPer(TIEMPO?.presencias[x.id+'-'+p.c],S),l=D.lugares.filter(x=>(e==='sin'||vis.includes(x))&&x.pres.some(p=>si(x,p))&&S.est.has(e)),r=RR.filter(x=>x.e===e);
  if(!l.length&&!r.length)return'';
  return `<details class="evi" ${window.innerWidth<861&&e==="doc"&&l.length>8?"":"open"}><summary><h3><svg viewBox="-14 -14 28 28" width="28" height="28" aria-hidden="true">${e==='sin'?'<path d="M-9 -9L9 9M9 -9L-9 9" stroke="var(--tinta)" stroke-width="2"/>':signo(e)}</svg>${esc(D.estados[e].n)} <span class="s">${l.length+r.length}</span></h3></summary><ul class="lis">${l.map(x=>x.pres.filter(p=>si(x,p)).map(p=>`<li><a href="#lugar-${x.id.toLowerCase()}"><b>${esc(x.n)}</b></a> ${esc(p.t)} ${F(p.f)} <span class="s">${esc(D.capas.find(c=>c.k===p.c).n)}${TIEMPO?'. '+(aniosTxt(TIEMPO.presencias[x.id+'-'+p.c])||'Sin fecha'):''}</span></li>`).join('')).join('')}${r.map(x=>`<li><button class="tl" data-rela="${x.id}"><b>${esc(R.lug(x.de).n)} y ${esc(R.lug(x.a).n)}</b></button> ${esc(x.t)} ${F(x.f)} <span class="s">Relación</span></li>`).join('')}</ul></details>`}).join('');
 return L||'<p class="gr">Con estas capas y estos estados no hay nada en esta escala. Activa otra capa o cambia de escala.</p>'}
const leyAtlas=()=>Object.entries(D.estados).map(([k,e])=>`<label><input type="checkbox" data-estado="${k}" checked><svg viewBox="0 0 54 24" aria-hidden="true" width="54" height="24">${k==='sin'?'<path d="M7 5l12 14M19 5L7 19" stroke="#a8cbd4" stroke-width="2"/>':signo(k,13,12,6.5)+`<path d="M29 12h25" stroke="${k==='hip'?'#e8d5a8':k==='pend'?'#a8cbd4':'#e98670'}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="${TRAZO[k]||''}"/>`}</svg>${esc(e.n)}</label>`).join('');

/* Controles de tiempo y de cartografía histórica. Se activan cuando llegan los datos */
async function atlasTiempo(at,q={}){try{[TIEMPO]=await Promise.all([Datos.de('tiempos'),Ev.listo()])}catch{$('#aPer').innerHTML='<p class="s">No se pudieron abrir los periodos.</p>';return}
 if(!$('#aPer'))return;const S=at.S,T=TIEMPO;(q.periodo||'').split(',').forEach(k=>T.periodos.some(p=>p.k===k)&&S.per.add(k));S.sinf=q.sinfecha==='1';
 const sinF=()=>D.lugares.reduce((n,l)=>n+l.pres.filter(p=>!T.presencias[l.id+'-'+p.c]).length,0)+D.relaciones.filter(r=>!T.relaciones[r.id]).length;
 $('#aPer').innerHTML=`<div class="fila" role="group" aria-label="Periodos">${T.periodos.map(p=>`<button class="bt pr" data-ap="${p.k}"><b>${p.desde}-${p.hasta}</b>${esc(p.n)}</button>`).join('')}</div><p class="gr" id="aPq" style="margin:14px 0 0" role="status"></p><label id="aSf" style="margin:8px 0 4px"><input type="checkbox" ${S.sinf?'checked':''}>Mostrar también los ${sinF()} datos sin fecha</label>`;
 const pin=()=>{$$('[data-ap]').forEach(b=>b.setAttribute('aria-pressed',S.per.has(b.dataset.ap)));const P=T.periodos.filter(p=>S.per.has(p.k));$('#aPq').textContent=P.length?P.map(p=>p.q).join(' '):'Todos los periodos juntos. Escoge uno, o varios si quieres compararlos.';$('#aSf').hidden=!P.length;at.ptos()};
 $('#aPer').onclick=e=>{const b=e.target.closest('[data-ap]');if(b){S.per[S.per.has(b.dataset.ap)?'delete':'add'](b.dataset.ap);pin()}};$('#aSf input').onchange=e=>{S.sinf=e.target.checked;pin()};
 const m=T.mapas[0];$('#dHis').innerHTML=`<summary>Mapa de 1924</summary><label><input type="checkbox" id="hV">Ponerlo encima</label><div id="hC" hidden><label>Transparencia<input type="range" id="hO" min="10" max="100" value="75"></label><label>Correr el mapa antiguo<input type="range" id="hR" min="0" max="100" value="100"></label></div><p class="s" id="hN">Vapores de la United Fruit. Cubre la escala del Gran Caribe.</p>`;
 $('#dHis').oninput=e=>{const t=e.target;if(t.id==='hV'){S.hist=t.checked;$('#hC').hidden=!t.checked;if(t.checked&&!at.mapaDe()){$(`[data-ae="${m.escalas[0]}"]`).click()}}if(t.id==='hO')S.op=t.value/100;if(t.id==='hR')S.cor=t.value/100;at.antiguo()};
 $('#aMg').onchange=e=>{S.marg=e.target.checked;at.ptos()};
 $('#aHis').innerHTML=`<div class="dos"><div><h3>${esc(m.t)}</h3><p style="margin-top:14px">${esc(m.metodo)}</p><p>En los puntos de control el error medio es de ${String(m.error_control_km).replace('.',',')} kilómetros. En los de comprobación, de ${String(m.error_prueba_km).replace('.',',')}.</p><p>${esc(m.advertencia)} ${F([m.f])}</p><p class="fila"><a class="bt" href="#mirada?img=h-mapa-completo">Leer el mapa de cerca</a><a class="bt" href="${m.georef}" download>Puntos de control (.json)</a></p></div><div><h3>Cartografía que falta</h3><p style="margin-top:14px">El atlas puede recibir más mapas. No dibuja ninguna finca, canal o límite sin un plano que lo muestre.</p><ul class="lis">${T.faltan.map(f=>`<li><b>${esc(f.que)}</b><br><span class="s">${esc(f.para)}</span></li>`).join('')}</ul></div></div>`;
 pin()}
function geojson(S,vis,RR){const pr=(a)=>a?{desde:a[0],hasta:a[1]}:{desde:null,hasta:null};return{type:'FeatureCollection',name:'Ciénaga 1928-2028',version:D.version,nota:'Las coordenadas son las del lugar actual. Las líneas de las relaciones unen dos puntos y no describen un recorrido.',filtros:{escala:S.esc,capas:[...S.capas],evidencia:[...S.est],periodos:[...S.per]},features:[...vis.map(l=>({type:'Feature',id:l.id,geometry:{type:'Point',coordinates:[l.lon,l.lat]},properties:{nombre:l.n,precision:Ev.lug?.[l.id].precision,metodo:Ev.lug?.[l.id].metodo,margen_km:Ev.lug?.[l.id].radio_km,datos:presVis(l,S).map(p=>({capa:p.c,estado:p.e,texto:p.t,fuentes:p.f,...pr(TIEMPO?.presencias[l.id+'-'+p.c])}))}})),...RR.map(r=>{const a=R.lug(r.de),b=R.lug(r.a);return{type:'Feature',id:r.id,geometry:{type:'LineString',coordinates:[[a.lon,a.lat],[b.lon,b.lat]]},properties:{relacion:`${a.n} y ${b.n}`,capa:r.c,estado:r.e,texto:r.t,fuentes:r.f,...pr(TIEMPO?.relaciones[r.id])}}})]}}
