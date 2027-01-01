/* Convierte los esquemas de la propuesta en js/valida-propuesta.js, para que el navegador valide sin cargar Ajv. Uso: npm run validador */
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';import Ajv from 'ajv/dist/2020.js';import standalone from 'ajv/dist/standalone/index.js';import{build}from'esbuild';
const raiz=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),lee=n=>JSON.parse(fs.readFileSync(path.join(raiz,'esquemas',n+'.schema.json'),'utf8'));
const S=['propuesta','propuesta-borrador'].map(lee),ajv=new Ajv({allErrors:true,schemas:S,code:{source:true,esm:true}});
const cod=standalone(ajv,{completa:S[0].$id,borrador:S[1].$id});
const r=await build({stdin:{contents:cod,resolveDir:path.join(raiz,'herramientas')},bundle:true,minify:true,write:false,format:'iife',globalName:'ValidaPropuesta',target:'es2020'});
const sal='/* Generado por herramientas/compilar-validador.mjs con Ajv (MIT). No editar a mano. */\n'+r.outputFiles[0].text,f=path.join(raiz,'js/valida-propuesta.js');
if(process.argv.includes('--comprobar')){if(fs.readFileSync(f,'utf8')!==sal){console.error('js/valida-propuesta.js no corresponde a los esquemas. Corre npm run validador.');process.exitCode=1}else console.log('El validador del navegador corresponde a los esquemas.')}else{fs.writeFileSync(f,sal);console.log('js/valida-propuesta.js',sal.length,'bytes')}
