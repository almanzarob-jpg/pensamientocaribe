/* Revisa la integridad de los datos. Uso: node herramientas/validar.mjs   (con --enlaces comprueba también las direcciones web) */
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';
const raiz=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const lee=n=>JSON.parse(fs.readFileSync(path.join(raiz,'data',n+'.json'),'utf8'));
const B=lee('biblioteca'),R=lee('registro'),A=lee('atlas'),Q=lee('recorridos'),U=lee('aula'),S=lee('secciones'),I=lee('imagenes'),T=lee('travesia');
const E=[],mal=(...x)=>E.push(x.join(' '));
const ids=L=>new Set(L.map(x=>x.id));
const F=ids(B.obras),L=ids(A.lugares),P=ids(R.personas),C=ids(R.cifras),X=ids(R.contra),M=ids(R.misiones),O=ids(R.orgs),W=new Set(U.semanas.map(s=>'semana-'+s.n));
const en=(set,arr,donde)=>(arr||[]).forEach(i=>set.has(i)||mal(donde,'apunta a',i,'que no existe'));
for(const [n,l]of Object.entries({obras:B.obras,lugares:A.lugares,personas:R.personas,cifras:R.cifras,eventos:R.eventos,afirm:R.afirm,contra:R.contra,relaciones:A.relaciones}))if(new Set(l.map(x=>x.id)).size!==l.length)mal('Identificadores repetidos en',n);
const CAMPOS=['tipo','autor','titulo','anio','clase','formato','epocas','contexto','sujetos','ausentes','alcance','limitaciones','pregunta','actividad','ver','disp','rev','der','temas'];
const ABS={prim:1,hist:1,fic:1,rep:1,div:1};
for(const o of B.obras){CAMPOS.forEach(k=>(o[k]===undefined||o[k]===''||(Array.isArray(o[k])&&!o[k].length))&&mal(o.id,'sin',k));if(!ABS[o.clase])mal(o.id,'clase',o.clase);o.epocas.forEach(e=>B.epocas[e]||mal(o.id,'época',e));if(!B.verificacion[o.ver])mal(o.id,'verificación',o.ver);if(o.url&&!/^https:\/\//.test(o.url))mal(o.id,'enlace inseguro');en(L,o.lugares,o.id);en(P,o.personas,o.id);en(F,o.usa,o.id);en(F,o.relacionadas.map(r=>r.id),o.id)}
for(const e of R.eventos){en(F,e.src,e.id);en(L,e.l,e.id);en(P,e.p,e.id);if(!R.periodos.includes(e.per))mal(e.id,'periodo',e.per)}
for(const a of R.afirm){en(F,a.f,a.id);if(!R.tipos[a.tipo])mal(a.id,'tipo')}
for(const p of R.personas){en(F,p.f,p.id);en(O,p.org,p.id)}
for(const c of R.contra){en(F,c.f,c.id);en(L,c.l,c.id);en(P,c.p,c.id);en(C,c.c,c.id);if(c.m)en(M,[c.m],c.id);c.v.forEach(v=>v[2]&&en(F,[].concat(v[2]),c.id))}
const K=new Set(A.capas.map(c=>c.k));
for(const l of A.lugares){en(F,l.f,l.id);for(const p of l.pres){en(F,p.f,l.id);if(!K.has(p.c))mal(l.id,'capa',p.c);if(!A.estados[p.e])mal(l.id,'estado',p.e);if(p.e==='doc'&&!p.f.length)mal(l.id,p.c,'documentado sin fuente');if(p.e==='doc'&&p.f.some(f=>B.obras.find(o=>o.id===f)?.ver==='cita')&&p.f.every(f=>B.obras.find(o=>o.id===f)?.ver==='cita'))mal(l.id,p.c,'documentado solo con fuentes no consultadas',p.f.join());}if(l.lat&&!l.base)mal(l.id,'coordenada sin origen')}
for(const r of A.relaciones){en(F,r.f,r.id);en(L,[r.de,r.a],r.id);if(!K.has(r.c)||!A.estados[r.e])mal(r.id,'capa o estado')}
for(const c of A.capas)en(F,c.f,'capa '+c.k);
for(const r of Q){en(X,r.contra,r.id);en(W,r.sem,r.id);r.est.forEach(e=>{en(F,e.f,r.id);en(L,e.l,r.id)})}
if(U.semanas.length!==17)mal('Semanas:',U.semanas.length);if(U.evaluacion.partes.reduce((s,p)=>s+p[2],0)!==500)mal('La evaluación no suma 500');if(U.evaluacion.rubrica.reduce((s,p)=>s+p[1],0)!==50)mal('La rúbrica no suma 50');
for(const s of U.semanas){en(F,[s.lec.f,...s.comp],'semana '+s.n);en(X,s.x,'semana '+s.n);if(s.h.length!==4)mal('semana',s.n,'no tiene cuatro horas');en(new Set(Q.map(r=>r.id)),[s.rec],'semana '+s.n)}
for(const [k,s]of Object.entries(S)){s.b.forEach(b=>{en(F,b.f,k);en(L,b.l,k)});en(F,s.piezas,k)}
for(const [k,i]of Object.entries(I)){en(F,[i.f],k);if(!fs.existsSync(path.join(raiz,'img',k+'.webp')))mal('Falta img/'+k+'.webp')}
for(const f of fs.readdirSync(path.join(raiz,'js')))for(const m of fs.readFileSync(path.join(raiz,'js',f),'utf8').matchAll(/['"\[]([FLPA]\d\d)['"]/g)){const s={F,L,P,A:ids(R.afirm)}[m[1][0]];if(!s.has(m[1]))mal(f,'menciona',m[1])}
for(const e of T){en(F,e.f,'travesía '+e.k);en(L,e.l.map(x=>x[0]),'travesía '+e.k);en(L,e.r.flatMap(x=>x.slice(0,2)),'travesía '+e.k);if(e.img&&!I[e.img])mal('travesía',e.k,'imagen',e.img)}
/* ---------- Versión 4: evidencias, procedencias, tiempos, red, versiones, vocabulario y talleres ---------- */
const V=lee('evidencias'),Pr=lee('procedencias'),Ti=lee('tiempos'),Re=lee('red'),Ve=lee('versiones'),Vo=lee('vocabulario'),Ta=lee('talleres');
const AF=ids(R.afirm),EV=ids(R.eventos),RE=ids(A.relaciones),G=ids(Re.actores),todo=new Set([...F,...L,...P,...O,...EV,...AF,...G]);
const rep=(l,d,k='id')=>{const v=new Set;for(const x of l)v.has(x[k])?mal(d,'repite',x[k]):v.add(x[k])};
rep(V.registros,'evidencias');rep(V.lugares,'evidencias, lugares','lugar');rep(Pr.procedencias,'procedencias','fuente');rep(Re.relaciones,'red');rep(Re.actores,'red, actores');rep(Ti.marcas,'tiempos');
/* Cada afirmación, cifra, acontecimiento, relación y presencia tiene un solo registro de evidencia, y ninguno sobra */
const espera=new Set([...R.afirm,...R.cifras,...R.eventos,...A.relaciones].map(x=>'V-'+x.id).concat(A.lugares.flatMap(l=>l.pres.map(p=>`V-${l.id}-${p.c}`)))),hay=new Set(V.registros.map(x=>x.id));
for(const i of espera)hay.has(i)||mal('falta el registro de evidencia',i);for(const i of hay)espera.has(i)||mal('registro de evidencia sin objeto',i);
for(const r of V.registros){en(F,r.sostiene.map(s=>s.fuente),r.id);en(X,r.contradice,r.id);
 for(const d of ['estatuto','precision'])V.vocabulario[d][r[d]]||mal(r.id,d,r[d]);
 if(r.revision.estado==='revisada'&&!r.historial.length)mal(r.id,'revisada sin historial');
 /* Ninguna herramienta puede subir el grado: lo que no revisó una persona no puede decir que vio un original */
 if(r.revision.estado==='sin-revisar'&&r.sostiene.some(s=>s.verificacion==='original'))mal(r.id,'dice original consultado sin revisión humana');
 if(r.estatuto==='refutada'&&!r.sostiene.length)mal(r.id,'refutada sin fuente')}
for(const a of R.afirm){const r=V.registros.find(x=>x.id==='V-'+a.id),q=s=>[...s].sort().join();if(r&&q(a.f)!==q(r.sostiene.map(s=>s.fuente)))mal(a.id,'tiene fuentes distintas en registro y evidencias')}
en(L,V.lugares.map(x=>x.lugar),'evidencias');for(const l of A.lugares){const u=V.lugares.find(x=>x.lugar===l.id);if(!u)mal(l.id,'sin precisión');else{if(u.precision==='reservada'&&l.lat!=null)mal(l.id,'RESERVADO y con coordenada pública');if(u.precision==='desconocida'&&l.lat!=null)mal(l.id,'desconocido y con coordenada');if(/verificada|aproximada/.test(u.precision)&&l.lat==null)mal(l.id,'precisión',u.precision,'sin coordenada')}}
en(F,Pr.procedencias.map(x=>x.fuente),'procedencias');for(const i of F)Pr.procedencias.some(x=>x.fuente===i)||mal(i,'sin procedencia');for(const p of Pr.procedencias)V.vocabulario.circulacion[p.circulacion]||mal(p.fuente,'circulación',p.circulacion);
const CA=new Set(Ti.carriles.map(c=>c.k)),fe=/^\d{4}(-\d{2}(-\d{2})?)?$/;for(const m of Ti.marcas){en(todo,[m.id],'tiempos');en(CA,m.carriles,m.id);if(!fe.test(m.desde)||!fe.test(m.hasta)||m.desde>m.hasta)mal(m.id,'fechas',m.desde,m.hasta);if(m.disputa)en(X,[m.disputa],m.id);if(m.prec==='disputada'&&!(m.alternativas?.length>1))mal(m.id,'en disputa sin alternativas')}
for(const e of R.eventos)Ti.marcas.some(m=>m.id===e.id)||(e.src.length&&e.src.every(f=>Ti.marcas.some(m=>m.id===f)))||mal(e.id,'no está en ningún carril');
en(todo,Ti.sin_fecha.map(x=>x.ref),'tiempos, sin fecha');for(const k of Object.keys(Ti.presencias))hay.has('V-'+k)||mal('presencia fechada que no existe',k);en(RE,Object.keys(Ti.relaciones),'tiempos, relaciones');for(const[k,a]of Object.entries({...Ti.presencias,...Ti.relaciones}))if(a[0]>a[1])mal(k,'años invertidos');
for(const m of Ti.mapas){en(F,[m.f],m.id);for(const x of ['img/'+m.img+'.webp',m.georef])fs.existsSync(path.join(raiz,x))||mal('falta',x);if(!(m.error_prueba_km>=0))mal(m.id,'sin error de comprobación');const g=JSON.parse(fs.readFileSync(path.join(raiz,m.georef),'utf8'));if(g.motivation!=='georeferencing'||g.body.features.length<6)mal(m.id,'georreferenciación incompleta')}
for(const a of Re.actores){en(F,a.f,a.id);if(a.lugar)en(L,[a.lugar],a.id);Re.tipos[a.tipo]||mal(a.id,'tipo',a.tipo)}en(O,Object.keys(Re.clases_org),'red');en(L,Re.puertos,'red');en(L,Re.horizonte.map(h=>h.lugar).filter(Boolean),'horizonte');
for(const r of Re.relaciones){en(todo,[r.de,r.a],r.id);en(F,r.fuentes.map(x=>x.fuente),r.id);en(X,r.contradice,r.id);if(r.de===r.a)mal(r.id,'une un nodo consigo mismo');if(!r.falta||!r.quien||!r.evidencia)mal(r.id,'ficha incompleta');if(r.tipo==='itinerario'&&r.estatuto==='documentada'&&r.fuentes.every(x=>x.verificacion!=='original'))mal(r.id,'itinerario documentado sin original')}
for(const t of Ve.temas){en(X,t.contra,t.k);en(AF,t.afirm,t.k);t.vacio||mal(t.k,'sin vacío')}en(F,[Ve.trouillot.fuente],'versiones');en(AF,Ve.trouillot.momentos.map(m=>m.ref),'versiones');
for(const e of Vo.entradas){en(todo,e.ref,'vocabulario '+e.formas[0]);en(F,e.f,'vocabulario '+e.formas[0]);if(/categoría/.test(e.tipo)&&(!e.contexto||!e.f.length))mal('vocabulario',e.formas[0],'sin contexto o sin fuente')}
for(const i of Ta.mirada.imagenes)fs.existsSync(path.join(raiz,'img',i.id+'.webp'))||mal('falta la imagen',i.id);en(F,Ta.escucha.piezas,'escucha');
/* Enlaces internos escritos en el código y en los documentos */
const rutas=new Set(fs.readFileSync(path.join(raiz,'js/vistas.js'),'utf8').match(/const MENU=[\s\S]*?;|\['[a-z]+','[^']+'/g).map(x=>/\['([a-z]+)'/.exec(x)?.[1]).filter(Boolean).concat('inicio','recorridos'));
const herr=new Set([...fs.readFileSync(path.join(raiz,'js/libreta.js'),'utf8').matchAll(/k:'([a-z]+)'/g)].map(m=>m[1])),tipoD={obra:F,persona:P,lugar:L,cifra:C,controversia:X};
for(const f of fs.readdirSync(path.join(raiz,'js')).filter(x=>x!=='valida-propuesta.js'))for(const m of fs.readFileSync(path.join(raiz,'js',f),'utf8').matchAll(/href="#([a-z]+)(?:-([a-z0-9]+))?(?=[?"])/g)){if(rutas.has(m[1]))continue;if(tipoD[m[1]]){if(m[2]&&!tipoD[m[1]].has(m[2].toUpperCase()))mal(f,'enlaza a',m[0]);continue}if(m[1]==='taller'){if(m[2]&&!herr.has(m[2]))mal(f,'enlaza a la herramienta',m[2]);continue}if(!['contenido','recorrido','semana','clase','travesia'].includes(m[1]))mal(f,'enlaza a',m[0])}
for(const f of fs.readdirSync(path.join(raiz,'docs')).filter(x=>x.endsWith('.md')))for(const m of fs.readFileSync(path.join(raiz,'docs',f),'utf8').matchAll(/\]\((?!https?:|#)([^)#?]+)/g))fs.existsSync(path.join(raiz,'docs',m[1]))||mal(f,'enlaza a',m[1]);
console.log(`${V.registros.length} registros de evidencia, ${Pr.procedencias.length} procedencias, ${Ti.marcas.length} fechas, ${Re.relaciones.length} relaciones de red, ${Vo.entradas.length} entradas de vocabulario.`);
console.log(`${B.obras.length} obras, ${A.lugares.length} lugares, ${R.personas.length} personas, ${R.eventos.length} acontecimientos, ${R.afirm.length} afirmaciones, ${R.contra.length} controversias, ${Q.length} recorridos, ${T.length} escenas, ${U.semanas.length} semanas.`);
if(E.length){console.error(E.join('\n'));process.exitCode=1}else console.log('Sin errores de integridad.');
if(process.argv.includes('--enlaces')){for(const o of B.obras.filter(o=>o.url)){let s;try{s=(await fetch(o.url,{method:'GET',redirect:'follow',signal:AbortSignal.timeout(20000)})).status}catch(e){s='sin respuesta'}if(s!==200)console.log(o.id,s,o.url)}}
