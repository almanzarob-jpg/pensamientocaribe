/* Valida data/*.json contra esquemas/*.schema.json con Ajv. Uso: npm run esquemas */
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';import Ajv from 'ajv/dist/2020.js';
const raiz=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),lee=(...p)=>JSON.parse(fs.readFileSync(path.join(raiz,...p),'utf8'));
const ajv=new Ajv({allErrors:true,strict:true,strictTypes:false,strictTuples:false,strictRequired:false});let mal=0,n=0;
for(const a of fs.readdirSync(path.join(raiz,'data')).filter(x=>x.endsWith('.json'))){const k=a.replace('.json',''),e=`${k}.schema.json`;if(!fs.existsSync(path.join(raiz,'esquemas',e))){console.error(`${a} no tiene esquema`);mal++;continue}
 const v=ajv.compile(lee('esquemas',e));n++;if(!v(lee('data',a))){mal+=v.errors.length;for(const x of v.errors.slice(0,20))console.error(`${a}${x.instancePath} ${x.message} ${JSON.stringify(x.params)}`)}}
for(const e of fs.readdirSync(path.join(raiz,'esquemas')))try{ajv.getSchema(lee('esquemas',e).$id)||ajv.compile(lee('esquemas',e))}catch(x){console.error(e,x.message);mal++}
if(mal){console.error(`${mal} errores de esquema.`);process.exitCode=1}else console.log(`${n} archivos de datos cumplen su esquema. ${fs.readdirSync(path.join(raiz,'esquemas')).length} esquemas compilan.`);
