/* Utilidades compartidas: escape, trazabilidad, búsqueda, exportación bibliográfica. */
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DISP={pend:'Referencia pendiente de identificación',ident:'Obra identificada',fisico:'Ejemplar físico localizado',digital:'Ejemplar digital localizado',presencial:'Consulta presencial necesaria',restr:'Acceso restringido',parcial:'Digitalización parcial',completa:'Digitalización completa disponible con autorización'};
const REV={sin:'Sin consultar',lectura:'En lectura',ficha:'Ficha en elaboración',pend:'Pendiente de revisión',corr:'Requiere correcciones',cotej:'Pasajes cotejados',aprob:'Aprobada para consulta pública'};
const DOCUM=['Periódico','Telegrama','Documento oficial','Correspondencia','Fondo de archivo','Fotografía','Informe','Entrevista autorizada','Mapa','Fuente audiovisual','Grabación sonora','Décima','Canción','Radioteatro','Pódcast'];
const LIT=['Obra literaria'];
const R={obra:i=>D.obras.find(o=>o.id===i),per:i=>D.personas.find(o=>o.id===i),lug:i=>D.lugares.find(o=>o.id===i),afi:i=>D.afirm.find(o=>o.id===i),cif:i=>D.cifras.find(o=>o.id===i),mis:i=>D.misiones.find(o=>o.id===i),org:i=>D.orgs.find(o=>o.id===i)};
const https=u=>/^https:\/\//.test(u||'')?u:'';
const F=ids=>(ids||[]).map(i=>`<a class="fx" href="#obra-${esc(i.toLowerCase())}" title="${esc(R.obra(i)?.autor+'. '+R.obra(i)?.titulo)}">${esc(i)}</a>`).join(' ');
const TZ=id=>`<button class="tz" data-traza="${esc(id)}" aria-label="Ver la evidencia de la afirmación ${esc(id)}">${esc(id)}</button>`;
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const cuenta=(a,f)=>a.reduce((m,x)=>{for(const k of [].concat(f(x)))m[k]=(m[k]||0)+1;return m},{});
const hoy=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
let _av;const avisa=t=>{$('#aviso').textContent=t;clearTimeout(_av);_av=setTimeout(()=>$('#aviso').textContent='',4600)};
const cita=o=>[o.autor,`(${o.anio})`,o.titulo+(o.en?'. '+(/^F\d/.test(o.en)?'En '+o.en:o.en):''),[o.ciudad,o.ed].filter(Boolean).join(': ')].filter(Boolean).join('. ').replace(/\.\. /g,'. ')+'.';
/* Diálogo */
function abre(html,claro='marfil'){const d=$('#dlg');d.innerHTML=`<button class="bt x" data-cierra>Cerrar</button><div class="dc">${html}</div>`;if(!d.open)d.showModal();d.scrollTop=0;poneEv(d)}
function traza(id){const a=R.afi(id);if(!a)return;abre(`<p class="m">${esc(a.id)}</p><h3 id="dlgT">${esc(a.txt)}</h3><p style="margin-top:20px"><span class="est ${/prim|trans/.test(a.tipo)?'ok':/ind|test|int/.test(a.tipo)?'med':''}">${esc(D.tipos[a.tipo])}</span></p>${a.f.length?`<h4 style="margin-top:22px">Evidencia que la sustenta</h4><ul class="lis">${a.f.map(i=>{const o=R.obra(i);return `<li><p style="margin:0">${F([i])} ${esc(cita(o))}</p><p class="s" style="margin:4px 0 0">${esc(REV[o.rev])}. ${esc(o.nota||'')}</p></li>`}).join('')}</ul>`:'<p>No tiene todavía una fuente identificada. </p>'}<div data-ev="V-${esc(id)}"></div>`)}
/* Exportación */
const RT={'Libro':'BOOK','Memoria':'BOOK','Obra literaria':'BOOK','Capítulo de libro':'CHAP','Artículo científico':'JOUR','Artículo de divulgación':'MGZN','Reseña':'JOUR','Periódico':'NEWS','Entrevista autorizada':'NEWS','Fotografía':'ART','Mapa':'MAP','Ponencia':'CPAPER','Tesis':'THES','Documento de trabajo':'RPRT','Informe':'RPRT','Canción':'SOUND','Grabación sonora':'SOUND','Décima':'SOUND','Radioteatro':'SOUND','Pódcast':'SOUND','Fuente audiovisual':'VIDEO','Página de proyecto':'ELEC'};
const BT={BOOK:'book',CHAP:'incollection',JOUR:'article',MGZN:'article',NEWS:'article',THES:'phdthesis',RPRT:'techreport',CPAPER:'inproceedings'};
const auts=o=>String(o.autor||'').replace(/\s*\((eds?\.|atribuida)\)/g,'').split(/;\s*/).filter(Boolean);
const doi=o=>(o.ids||'').match(/10\.\d{4,}\/[^\s·]+/)?.[0],isbn=o=>(o.ids||'').match(/ISBN\s*([\dX-]+)/)?.[1];
const pagi=o=>(o.en||'').match(/(?:pp\.\s*|,\s)(\d+)-(\d+)/);
const EXP={
 ris:L=>L.map(o=>{const y=/\d{4}/.exec(o.anio)?.[0],p=pagi(o),r=[['TY',RT[o.tipo]||'GEN'],...auts(o).map(a=>['AU',a]),['TI',o.titulo],y&&['PY',y],o.fecha&&['DA',o.fecha.replace(/-/g,'/')],o.en&&['T2',o.en],o.ed&&['PB',o.ed],o.ciudad&&['CY',o.ciudad],p&&['SP',p[1]],p&&['EP',p[2]],doi(o)&&['DO',doi(o)],isbn(o)&&['SN',isbn(o)],o.url&&['UR',o.url],o.idioma&&['LA',o.idioma],o.sig&&['CN',o.sig],...(o.temas||[]).map(t=>['KW',t]),['N1',`${o.id}. ${DISP[o.disp]}. ${REV[o.rev]}. ${o.nota||''}`],['ID',o.id]].filter(Boolean);return r.map(([k,v])=>`${k}  - ${String(v).replace(/\s*\n\s*/g,' ')}`).join('\r\n')+'\r\nER  - '}).join('\r\n\r\n')+'\r\n',
 bib:L=>L.map(o=>{const t=BT[RT[o.tipo]]||'misc',b=s=>String(s).replace(/[{}]/g,''),y=/\d{4}/.exec(o.anio)?.[0],p=pagi(o),f=[['author',auts(o).map(a=>/,/.test(a)?a:`{${a}}`).join(' and ')],['title',`{${b(o.titulo)}}`],y&&['year',y],o.en&&[t==='article'?'journal':t==='incollection'?'booktitle':'note',b(o.en)],o.ed&&[t==='techreport'?'institution':'publisher',b(o.ed)],o.ciudad&&['address',b(o.ciudad)],p&&['pages',`${p[1]}--${p[2]}`],doi(o)&&['doi',doi(o)],isbn(o)&&['isbn',isbn(o)],o.url&&['url',o.url],['keywords',(o.temas||[]).join(', ')],['annote',b(`${o.id}. ${DISP[o.disp]}. ${REV[o.rev]}.`)]].filter(x=>x&&x[1]);return `@${t}{${o.id},\n${f.map(([k,v])=>`  ${k} = {${v}}`).join(',\n')}\n}`}).join('\n\n')+'\n',
 csv:L=>{const c=['id','tipo','autor','titulo','anio','fecha','en','ed','ciudad','edicion','ids','pags','idioma','inst','sig','url','acceso','der','disp','rev','clase','formato','temas','ver','contexto','sujetos','ausentes','alcance','limitaciones','pregunta','actividad','nota'],q=v=>`"${String(Array.isArray(v)?v.join('; '):v??'').replace(/"/g,'""')}"`;return '\ufeff'+[c.join(','),...L.map(o=>c.map(k=>q(k==='disp'?DISP[o.disp]:k==='rev'?REV[o.rev]:k==='clase'?D.clases[o.clase]:k==='ver'?D.verif[o.ver]:o[k])).join(','))].join('\r\n')},
 json:L=>JSON.stringify(L,null,1),
 md:L=>L.map(o=>`# ${o.titulo}\n\n${cita(o)}${o.url?' '+o.url:''}\n\n${[['Tipo de fuente',D.clases[o.clase]],['Descripción',o.nota||o.argumento||o.problema],['Contexto de producción',o.contexto],['Periodo representado',o.periodo||o.epocas.map(e=>D.epocas[e]).join('; ')],['Lugares',lugDe(o).map(i=>R.lug(i)?.n).join(', ')],['Sujetos representados',o.sujetos],['Voces ausentes',o.ausentes],['Alcance de la evidencia',o.alcance],['Limitaciones',o.limitaciones],['Relaciones con otras fuentes',(o.relacionadas||[]).map(r=>`${r.id}, ${R.obra(r.id)?.titulo}. ${r.por}`).join('\n- ')],['Pregunta de investigación',o.pregunta],['Actividad',o.actividad],['Acceso',[o.inst,o.acceso].filter(Boolean).join('. ')],['Derechos y reproducción',o.der],['Estado de verificación',D.verif[o.ver]+(o.vern?'. '+o.vern:'')]].filter(x=>x[1]).map(([k,v])=>`## ${k}\n\n${/\n- /.test(v)?'- '+v:v}`).join('\n\n')}\n\nFicha ${o.id}, Ciénaga 1928-2028, versión ${D.version}.\n`).join('\n---\n\n')};
async function guarda(nombre,txt){
 try{const d=await Promise.race([window.claude?.use?.('downloads')??null,new Promise(r=>setTimeout(()=>r(null),3000))]);
  if(d){await d.save({filename:nombre,data:txt});avisa('Archivo entregado: '+nombre);return}
  if(!window.claude){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));a.download=nombre;a.click();avisa('Archivo descargado: '+nombre);return}
 }catch(e){if(/declin|cancel|denied/i.test(e?.code||e?.message||'')){avisa('Descarga cancelada.');return}}
 abre(`<h3 id="dlgT">${esc(nombre)}</h3><p style="margin-top:14px">Esta vista no permite descargar. Copia el contenido y guárdalo con ese nombre.</p><p><button class="bt" data-copia>Copiar</button></p><textarea id="txCopia" style="min-height:46vh" class="m" readonly aria-label="Contenido del archivo">${esc(txt)}</textarea>`)}
/* Importación de RIS, CSV y JSON */
function leeCSV(t){const f=[];let r=[],c='',q=false;t=t.replace(/^\ufeff/,'');for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===','){r.push(c);c=''}else if(x==='\n'||x==='\r'){if(x==='\r'&&t[i+1]==='\n')i++;r.push(c);c='';if(r.some(Boolean))f.push(r);r=[]}else c+=x}r.push(c);if(r.some(Boolean))f.push(r);const h=f.shift()||[];return f.map(l=>Object.fromEntries(h.map((k,i)=>[k.trim(),l[i]||''])))}
function leeRIS(t){const inv=Object.fromEntries(Object.entries(RT).reverse().map(([a,b])=>[b,a])),o=[];let c=null;for(const l of t.split(/\r?\n/)){const m=/^([A-Z][A-Z0-9])  - ?(.*)$/.exec(l);if(!m)continue;const[,k,v]=m;if(k==='TY')c={tipo:inv[v.trim()]||'Libro',autor:[],temas:[]};else if(!c)continue;else if(k==='ER'){o.push({...c,autor:c.autor.join('; ')});c=null}else if(/^A[U1]$/.test(k))c.autor.push(v);else if(k==='KW')c.temas.push(v);else{const d={TI:'titulo',T1:'titulo',PY:'anio',Y1:'anio',T2:'en',JO:'en',PB:'ed',CY:'ciudad',UR:'url',LA:'idioma',CN:'sig',N1:'nota'}[k];if(d&&!c[d])c[d]=v;if(k==='DO')c.ids=((c.ids?c.ids+' · ':'')+'DOI '+v);if(k==='SN')c.ids=((c.ids?c.ids+' · ':'')+'ISBN '+v)}}return o}
function leeBiblio(nombre,t){if(/\.ris$/i.test(nombre)||/^TY  - /m.test(t))return leeRIS(t);if(/^\s*[\[{]/.test(t)){const j=JSON.parse(t);return Array.isArray(j)?j:j.obras||[]}return leeCSV(t)}
/* Buscador global */
function busca(q){const n=norm(q).trim();if(n.length<2)return[];const T=n.split(/\s+/),ok=s=>{const x=norm(s);return T.every(t=>x.includes(t))},r=[];
 for(const o of D.obras)if(ok([o.id,o.autor,o.titulo,o.anio,o.en,o.ed,o.nota,o.argumento,o.sujetos,D.clases[o.clase],o.problema,o.antillas,o.negros,(o.temas||[]).join(' '),o.tipo].join(' ')))r.push(['Obras y documentos',`${o.autor}, ${o.anio}. ${o.titulo}`,'#obra-'+o.id.toLowerCase(),o.id]);
 for(const p of D.personas)if(ok([p.n,p.oc,p.part,p.var].join(' ')))r.push(['Personas',`${p.n}. ${p.oc}`,'#persona-'+p.id.toLowerCase(),p.id]);
 for(const p of D.orgs)if(ok(p.n+' '+p.t))r.push(['Organizaciones',p.n,'#personas',p.id]);
 for(const l of D.lugares)if(ok(l.n+' '+l.txt+' '+l.pres.map(p=>p.t).join(' ')))r.push(['Lugares',l.n,'#lugar-'+l.id.toLowerCase(),l.id]);
 for(const e of D.eventos)if(ok(e.f+' '+e.txt+' '+e.per))r.push(['Acontecimientos',`${e.f}. ${e.txt}`,'#cronologia',e.id]);
 for(const a of D.afirm)if(ok(a.txt))r.push(['Afirmaciones',a.txt,'traza:'+a.id,a.id]);
 for(const c of D.cifras)if(ok(c.t+' '+c.quien+' '+c.nota))r.push(['Cifras',`${c.t}, ${c.quien}`,'#cifra-'+c.id.toLowerCase(),c.id]);
 for(const m of D.misiones)if(ok(m.t+' '+m.por+' '+m.obj.join(' ')))r.push(['Misiones',`${m.id}. ${m.t}`,'#recuperar',m.id]);
 for(const c of D.contra)if(ok([c.t,c.q,c.v.flat().join(' ')].join(' ')))r.push(['Controversias',`${c.t}. ${c.q}`,'#controversia-'+c.id.toLowerCase(),c.id]);
 for(const s of D.aula.semanas)if(ok(['semana '+s.n,s.t,s.q,s.c,s.ct,s.prod].join(' ')))r.push(['Semanas del curso',`${s.n}. ${s.t}`,'#semana-'+s.n,'S'+s.n]);
 for(const x of D.recorridos)if(ok([x.t,x.q,x.intro,...x.est.map(e=>e.t+' '+e.p)].join(' ')))r.push(['Recorridos',x.t,'#recorrido-'+x.id,x.id]);
 for(const[k,p]of Object.entries({geografias:D.secciones.geografias,cotidiana:D.secciones.cotidiana}))for(const b of p.b)if(ok(b.t+' '+b.p))r.push(['Textos',b.t,'#'+k,k+b.t]);
 return r}
