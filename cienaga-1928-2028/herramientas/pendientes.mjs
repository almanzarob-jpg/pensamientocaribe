/* Escribe docs/pendientes-documentales.md a partir de los datos. Con --comprobar avisa si quedó atrás. */
import fs from'node:fs';const d=n=>JSON.parse(fs.readFileSync(new URL(`../data/${n}.json`,import.meta.url))),B=d('biblioteca'),T=d('tiempos'),R=d('red'),V=d('versiones'),E=d('evidencias'),P=d('procedencias'),A=d('atlas');
const lug=Object.fromEntries(A.lugares.map(l=>[l.id,l.n])),ob=Object.fromEntries(B.obras.map(o=>[o.id,o])),n=(k,v)=>E.registros.filter(r=>r[k]===v).length,prim=P.procedencias.filter(p=>ob[p.fuente]?.clase==='prim');
const m=`# Pendientes documentales

Este documento sale de los datos con \`node herramientas/pendientes.mjs\`. Cambia solo cuando cambian ellos.

## Lo que nadie ha revisado

${E.registros.filter(r=>r.revision.estado==='sin-revisar').length} de ${E.registros.length} registros de evidencia siguen sin revisión humana. El paso de la versión 3.1 al modelo nuevo los clasificó por lo que ya decían sus fichas y no subió a ninguno de categoría. Revisarlos es una lectura, fuente por fuente.

De las ${prim.length} fuentes primarias, ${prim.filter(p=>p.signatura).length} tienen signatura de archivo anotada y ${prim.filter(p=>!p.folio).length} no tienen folio.

## Fuentes sin identificar

${B.obras.filter(o=>o.ver==='pend').map(o=>`- **${o.id}** ${o.titulo}. ${o.limitaciones||o.nota||''}`).join('\n')}

## Mapas que hacen falta

${T.faltan.map(f=>`- ${f.que}. ${f.para}`).join('\n')}

El mapa de vapores de 1924 ya está superpuesto. Su error medido en diez puntos de prueba es de ${String(T.mapas[0].error_prueba_km).replace('.',',')} kilómetros de media.

## Lugares sin punto en el mapa

${E.lugares.filter(l=>l.precision==='desconocida').map(l=>`- **${l.lugar}** ${lug[l.lugar]}. ${l.metodo}`).join('\n')}

## Registros sin fecha

${T.sin_fecha.map(s=>`- **${s.ref}** ${s.por}`).join('\n')}

## Horizonte antillano: dónde buscar

${R.buscar.map(x=>`- ${x}`).join('\n')}

## Qué falta en cada asunto en disputa

${V.temas.map(t=>`- **${t.t}.** ${t.vacio}`).join('\n')}

## Afirmaciones que siguen abiertas

Hay ${n('estatuto','controvertida')} registros controvertidos, ${n('estatuto','hipotetica')} hipótesis, ${n('estatuto','inferida')} inferencias y ${n('estatuto','pendiente')} sin evidencia suficiente. Se pueden filtrar y descargar en la página Estado de la evidencia.
`;const f=new URL('../docs/pendientes-documentales.md',import.meta.url);if(process.argv.includes('--comprobar')){if(!fs.existsSync(f)||fs.readFileSync(f,'utf8')!==m){console.error('docs/pendientes-documentales.md quedó atrás. Ejecuta node herramientas/pendientes.mjs');process.exit(1)}console.log('Los pendientes corresponden a los datos.')}else{fs.writeFileSync(f,m);console.log('docs/pendientes-documentales.md')}
