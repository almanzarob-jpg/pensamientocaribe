/* Carga bajo demanda. Cada módulo trae su código, sus datos y su biblioteca solo cuando alguien lo abre. */
'use strict';
const VS='?v=5';
const Datos={_:{},de(n){return this._[n]??=fetch(`data/${n}.json${VS}`).then(r=>{if(!r.ok)throw Error(n+' '+r.status);return r.json()}).catch(e=>{delete this._[n];throw e})}};
const Guion={_:{},de(u){return this._[u]??=new Promise((si,no)=>{const s=document.createElement('script');s.src=u+VS;s.onload=si;s.onerror=()=>{delete this._[u];s.remove();no(Error(u))};document.head.append(s)})},
 css(u){if(!$(`link[data-m="${u}"]`)){const l=document.createElement('link');l.rel='stylesheet';l.href=u+VS;l.dataset.m=u;$('link[href*="estilo.css"]').before(l)}}};
/* lib: se abren antes que el módulo, así nada queda a medio cargar si la persona cambia de página */
const MODS={evidencia:{js:['js/evidencia-vista.js']},
 mirada:{js:['js/mirada.js'],datos:['talleres'],lib:['vendor/openseadragon.min.js','vendor/annotorious-openseadragon.js']},
 relaciones:{js:['js/relaciones.js'],datos:['red','tiempos'],lib:['vendor/cytoscape.min.js']},
 tiempos:{js:['js/tiempos.js'],datos:['tiempos']},
 escucha:{js:['js/escucha.js'],datos:['talleres'],lib:['vendor/wavesurfer.min.js','vendor/wavesurfer-regions.min.js']},
 versiones:{js:['js/versiones.js'],datos:['versiones']},
 propuesta:{js:['js/valida-propuesta.js','js/propuesta.js']},
 buscar:{js:['js/buscar.js'],datos:['vocabulario'],lib:['vendor/minisearch.min.js']}};
/* Para retirar un espacio sin borrar su código, escribe aquí su clave: const APAGADOS=['escucha'] */
const APAGADOS=[];
if(APAGADOS.length)document.head.append(Object.assign(document.createElement('style'),{textContent:APAGADOS.map(k=>`a[href="#${k}"],a[href^="#${k}?"]`).join()+'{display:none!important}'}));
const Mod={};
/* Devuelve un objeto con fin(), igual que los demás espacios */
function abreMod(k,q){let vivo=true,m=null;const el=$('#mod');
 (async()=>{try{const d=MODS[k];await Promise.all([Ev.listo(),(d.lib||[]).reduce((p,u)=>p.then(()=>Guion.de(u)),Promise.resolve()),...d.js.map(u=>Guion.de(u)),...(d.datos||[]).map(n=>Datos.de(n))]);const D2=Object.fromEntries(await Promise.all((d.datos||[]).map(async n=>[n,await Datos.de(n)])));if(!vivo)return;m=await Mod[k](el,q,D2,()=>vivo);if(!vivo)m?.fin?.();else el.dataset.listo=1}
 catch(e){if(!vivo)return;console.error(e);if(vivo){el.innerHTML=sec('papel',`<h3>Este espacio no cargó</h3><p style="margin-top:14px">Revisa la conexión. El resto del archivo sigue funcionando.</p><p><button class="bt p" id="mRe">Intentar otra vez</button></p>`);$('#mRe').onclick=()=>ruta()}}})();
 return{fin(){vivo=false;m?.fin?.()}}}
const vMod=(k,t,p,miga)=>`${cabeza(k,t,p,miga)}<div id="mod" aria-live="off">${sec('',`<p class="gr" role="status">Abriendo…</p>`)}</div>`;
/* Guarda notas en este navegador. Una clave por espacio, con versión, sin tocar las claves de la 3.1 */
const Caja=(k,vacio)=>({_c:null,lee(){if(!this._c){try{this._c=JSON.parse(localStorage.getItem(k))}catch{}if(!this._c||typeof this._c!=='object')this._c=structuredClone(vacio)}return this._c},pon(){try{localStorage.setItem(k,JSON.stringify(this._c));return true}catch{avisa('Este navegador no permitió guardar. Exporta tu trabajo antes de cerrar.');return false}}});
const abreArchivo=f=>new Promise((si,no)=>{if(f.size>8e6)return no(Error('grande'));const r=new FileReader();r.onload=()=>si(r.result);r.onerror=no;r.readAsText(f)});
/* Pestañas de la misma sección: red de temas y red de relaciones */
const pest=(L,act)=>`<nav class="pest" aria-label="Vistas">${L.map(([h,n])=>`<a href="#${h}" ${h===act?'aria-current="page"':''}>${esc(n)}</a>`).join('')}</nav>`;
/* Relacionar una nota con el registro: una sola caja que entiende personas, lugares, acontecimientos y fuentes */
const REGIS=()=>REGIS._??=[...D.obras.map(o=>[o.id,`${o.autor.split(';')[0]}. ${o.titulo}`,'#obra-'+o.id.toLowerCase()]),...D.personas.map(p=>[p.id,p.n,'#persona-'+p.id.toLowerCase()]),...D.lugares.map(l=>[l.id,l.n,'#lugar-'+l.id.toLowerCase()]),...D.eventos.map(e=>[e.id,`${e.f}. ${e.txt}`,'#tiempos?marca='+e.id])];
const regi=i=>REGIS().find(r=>r[0]===i);
const chips=(L,quita)=>L.length?`<ul class="chips">${L.map(i=>{const r=regi(i);return r?`<li><a href="${r[2]}">${esc(i)} ${esc(r[1].length>60?r[1].slice(0,58)+'…':r[1])}</a>${quita?`<button type="button" data-qx="${i}" aria-label="Quitar ${esc(i)}">×</button>`:''}</li>`:''}).join('')}</ul>`:'';
function enlazador(el,L,cambia=()=>{}){const id='dl'+uid();el.innerHTML=`<label>Relacionar con una persona, un lugar, un acontecimiento o una fuente<input type="text" list="${id}" autocomplete="off" placeholder="Escribe un nombre o un código"></label><datalist id="${id}">${REGIS().map(r=>`<option value="${esc(r[0]+' · '+r[1].slice(0,90))}">`).join('')}</datalist><div class="chz"></div>`;const inp=$('input',el),z=$('.chz',el),p=()=>{z.innerHTML=chips(L,true)},mete=()=>{const i=/^([A-Z]\d+)\b/.exec(inp.value.trim())?.[1];if(i&&regi(i)){if(!L.includes(i))L.push(i);inp.value='';p();cambia();return true}};
 inp.oninput=()=>{if(inp.value.includes(' · '))mete()};inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();mete()||avisa('Escoge una opción de la lista.')}};z.onclick=e=>{const b=e.target.closest('[data-qx]');if(b){L.splice(L.indexOf(b.dataset.qx),1);p();cambia();inp.focus()}};p();return{pon(n){L=n;p()}}}
