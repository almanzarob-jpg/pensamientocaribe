/* Lee los datos (data/*.json), arma el registro D y abre la primera vista. */
'use strict';
(async()=>{
 const lee=async n=>{const r=await fetch(`data/${n}.json?v=6`);if(!r.ok)throw Error(n+' '+r.status);return r.json()};
 try{const[b,r,a,recorridos,aula,secciones,imagenes,travesia]=await Promise.all(['biblioteca','registro','atlas','recorridos','aula','secciones','imagenes','travesia'].map(lee));
  window.D={...r,obras:b.obras,clases:b.clases,epocas:b.epocas,verif:b.verificacion,...a,recorridos,aula,secciones,imagenes,travesia};
 }catch(x){console.error(x);const l=location.protocol==='file:';$('#vista').innerHTML=`<section class="sec papel"><div class="in"><h2>No se pudieron abrir los datos</h2><p class="gr" style="margin-top:20px">${l?'Este archivo se abrió directamente desde el disco y el navegador no permite leer los datos así. Usa el lanzador ABRIR-CIENAGA-AULA o un servidor local.':'Revisa la conexión y vuelve a cargar la página.'}</p><p><button class="bt p" id="bRe">Volver a cargar</button></p></div></section>`;$('#bRe').onclick=()=>location.reload();document.body.classList.add('lista');return}
 arranca();document.body.classList.add('lista')})();
