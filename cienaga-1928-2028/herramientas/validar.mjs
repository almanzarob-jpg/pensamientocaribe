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
console.log(`${B.obras.length} obras, ${A.lugares.length} lugares, ${R.personas.length} personas, ${R.eventos.length} acontecimientos, ${R.afirm.length} afirmaciones, ${R.contra.length} controversias, ${Q.length} recorridos, ${T.length} escenas, ${U.semanas.length} semanas.`);
if(E.length){console.error(E.join('\n'));process.exitCode=1}else console.log('Sin errores de integridad.');
if(process.argv.includes('--enlaces')){for(const o of B.obras.filter(o=>o.url)){let s;try{s=(await fetch(o.url,{method:'GET',redirect:'follow',signal:AbortSignal.timeout(20000)})).status}catch(e){s='sin respuesta'}if(s!==200)console.log(o.id,s,o.url)}}
