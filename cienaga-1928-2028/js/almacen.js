/* Almacén. Con base de datos del artefacto: datos compartidos y permisos aplicados en el servidor.
   Sin ella: copia local de demostración, siempre rotulada como tal. */
'use strict';
const S={modo:'cargando',yo:null,admin:false,dueno:false,db:null,_m:null,
 async inicia(){
  let db=null,us=null;
  if(window.claude?.use){const lim=new Promise(r=>setTimeout(()=>r(null),12000));try{[db,us]=await Promise.all([Promise.race([claude.use('db'),lim]),Promise.race([claude.use('user'),lim])])}catch{}}
  const id=us?await us.id().catch(()=>null):null;
  if(db&&id){this.db=db;this.yo=id;this.modo='db';this.dueno=(await us.isOwner())??false;this.admin=this.dueno||((await us.canEdit())??false)}
  else if(db&&us){this.db=db;this.modo='lectura'}
  else{this.modo='local';this.yo='local';try{this._m=JSON.parse(localStorage.getItem('cienaga-lab-v1')||'{}')}catch{this._m={}}this.admin=false}
  return this.modo},
 _g(){try{localStorage.setItem('cienaga-lab-v1',JSON.stringify(this._m))}catch{avisa('Este navegador no permitió guardar. Exporta tus registros antes de cerrar.')}},
 async lista(p){if(this.db){const s=await this.db.collection(p).get();return s.docs.map(d=>({...d.data(),_id:d.id}))}const n=p.split('/').length+1;return Object.entries(this._m||{}).filter(([k])=>k.startsWith(p+'/')&&k.split('/').length===n).map(([k,v])=>({...structuredClone(v),_id:k.split('/').at(-1)}))},
 async lee(p){if(this.db){const s=await this.db.doc(p).get();return s.exists?{...s.data(),_id:s.id}:null}const v=this._m?.[p];return v?{...structuredClone(v),_id:p.split('/').at(-1)}:null},
 async pon(p,d){const c=JSON.parse(JSON.stringify(d));delete c._id;if(this.db)return this.db.doc(p).set(c);this._m[p]=c;this._g()},
 async quita(p){if(this.db)return this.db.doc(p).delete();delete this._m[p];this._g()},
 async log(que,ref){if(!this.admin)return;try{await this.pon('historial/'+uid(),{que,ref,quien:this.yo,cuando:new Date().toISOString()})}catch{}}};
/* Capas editables que se superponen al registro base sin alterar identificadores */
const CAMPOS_OBRA=['tipo','autor','titulo','anio','fecha','en','ed','ciudad','edicion','ids','pags','idioma','inst','sig','url','copia','acceso','der','disp','rev','problema','argumento','periodo','aportes','contra','pasajes','negros','antillas','vacios','preguntas','nota','temas'];
let PUBL=[],listo;const LISTO=new Promise(r=>listo=r);
async function superpone(){
 const seg=async p=>{try{return await S.lista(p)}catch{return[]}};
 const[ob,mi,pu]=await Promise.all([seg('obras'),seg('misiones'),seg('publicadas')]);
 for(const o of ob){const b=R.obra(o._id),x={...o,id:o._id};delete x._id;if(!Array.isArray(x.temas))x.temas=x.temas?String(x.temas).split(/;\s*/):[];if(!DISP[x.disp])x.disp='ident';if(!REV[x.rev])x.rev='sin';if(b)Object.assign(b,x);else D.obras.push(x)}
 for(const m of mi){const b=R.mis(m._id),x={...m,id:m._id};delete x._id;if(!Array.isArray(x.obj))x.obj=[];if(b)Object.assign(b,x);else D.misiones.push(x)}
 D.obras.sort((a,b)=>a.id.localeCompare(b.id,'es',{numeric:true}));D.misiones.sort((a,b)=>a.id.localeCompare(b.id,'es',{numeric:true}));PUBL=pu.sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)))}
