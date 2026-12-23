/* Visualizaciones propias en SVG: cubiertas, cifras, genealogía, atlas. */
'use strict';
const miles=n=>n>=1000?String(n).replace(/\B(?=(\d{3})+$)/g,'.'):String(n);
/* Cubiertas tipográficas de la plataforma: no reproducen ninguna edición */
const PAL={'Memoria':['#a8412f','#fff3dd','#10110f'],'Periódico':['#e8d5a8','#10110f','#10110f'],'Telegrama':['#e98670','#10110f','#0b212b'],'Documento oficial':['#e98670','#10110f','#0b212b'],'Correspondencia':['#e98670','#10110f','#0b212b'],'Obra literaria':['#365544','#f7ecd4','#c39a53'],'Artículo científico':['#a8cbd4','#0b212b','#123c46'],'Artículo de divulgación':['#a8cbd4','#0b212b','#123c46'],'Fondo de archivo':['#10110f','#f3e8d2','#c39a53'],'Fotografía':['#10110f','#f3e8d2','#a8cbd4'],'Capítulo de libro':['#c39a53','#10110f','#10110f']};
const PLIB=[['#123c46','#f3e8d2','#e98670'],['#0b212b','#f3e8d2','#c39a53'],['#8f3626','#fff3dd','#e8d5a8'],['#e8d5a8','#10110f','#963824'],['#365544','#f7ecd4','#e8d5a8'],['#a8cbd4','#0b212b','#123c46'],['#c39a53','#10110f','#10110f']];
const semi=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))%9973,7),paleta=o=>PAL[o.tipo]||PLIB[semi(o.titulo+o.id)%7];
/* Viñeta de la cubierta según el tema de la obra */
function vineta(o,c){const t=o.temas||[],h=semi(o.id+o.titulo),R=n=>Array.from({length:n},(_,i)=>i),S=(d,w=2.4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
 if(o.tipo==='Periódico')return S(R(4).map(k=>R(13).map(i=>`M${12+k*46} ${150+i*10}h${(i*7+k*5+h)%9===0?20:38}`).join('')).join(''),4)+`<path d="M12 118h30v18h-30zM48 118h52v18h-52zM106 118h22v18h-22zM134 118h54v18h-54z" fill="${c}"/>`;
 if(/Telegrama|Documento oficial|Correspondencia/.test(o.tipo))return S(R(8).map(i=>{let x=12,d='';for(let k=0;x<184;k++){const w=(h*(k+3)+i*17)%3?18:4;d+=`M${x} ${134+i*15}h${w}`;x+=w+9}return d}).join(''),5)+`<circle cx="148" cy="226" r="33" fill="none" stroke="${c}" stroke-width="3"/><circle cx="148" cy="226" r="24" fill="none" stroke="${c}" stroke-width="1.5"/>`;
 if(t.includes('monumento'))return S(R(25).map(i=>{const a=Math.PI*(1+i/24);return `M${100+44*Math.cos(a)} ${200+44*Math.sin(a)}L${100+(78+i%2*14)*Math.cos(a)} ${200+(78+i%2*14)*Math.sin(a)}`}).join(''),2.2)+`<path d="M74 200h52v64h16v36H58v-36h16z" fill="${c}"/>`;
 if(t.includes('antillas'))return S(R(12).map(i=>`M-10 ${196+i*9}q12.5 ${-7-i*.3} 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0`).join(''),2+h%3*.5)+`<circle cx="${60+h%80}" cy="164" r="25" fill="${c}"/>`;
 if(t.includes('fotografía'))return `<ellipse cx="100" cy="206" rx="56" ry="72" fill="none" stroke="${c}" stroke-width="7"/><clipPath id="v${o.id}"><ellipse cx="100" cy="206" rx="44" ry="60"/></clipPath><g clip-path="url(#v${o.id})">${S(R(15).map(i=>`M50 ${148+i*9}h100`).join(''),2.6)}</g>`;
 if(o.tipo==='Obra literaria')return S(R(12).map(i=>{const r=10+i*13;return `M${100-r} 226a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`}).join(''),2.8);
 if(t.includes('mujeres y familias')||t.includes('memoria'))return S(R(14).map(i=>`M${-10} ${150+i*12}C60 ${120+i*12+(h%30)} 120 ${190+i*9-(h%24)} 210 ${146+i*12}`).join(''),2.6);
 if(t.includes('huelga')||t.includes('testimonio'))return R(4).map(f=>R(4+f%2).map(i=>{const x=30+i*48-(f%2)*24,y=172+f*34;return `<path d="M${x-19} ${y}q19 9 38 0q-6-4-11-4l-3-14q-5-4-10 0l-3 14q-6 0-11 4z" fill="${(i*3+f+h)%5?c:'none'}" stroke="${c}" stroke-width="1.6"/>`}).join('')).join('');
 if(t.some(x=>/empresa|trabajo|tierra/.test(x)))return S(R(17).map(i=>`M100 168L${-190+i*36} 300`).join(''),2.4)+S('M0 168h200',3)+(h%2?`<path d="M72 168a28 28 0 0 1 56 0z" fill="${c}"/>`:'');
 if(t.includes('cifras')||t.includes('debate político'))return S(R(5).map(f=>R(8).map(i=>`M${16+i*22} ${148+f*31}v21`).join('')+`M10 ${166+f*31}`).join(''),3)+S(R(5).map(f=>`M12 ${168+f*31}L${98} ${149+f*31}`).join(''),2);
 return S(R(16).map(i=>`M0 ${142+i*10}l${40+h%20} ${-22+(h+i)%7}l50 26l${40} -18l80 16`).join(''),2.2)}
function cubierta(o){const p=paleta(o);return `<span class="cub" style="--c1:${p[0]};--c2:${p[1]};--c3:${p[2]}"><svg viewBox="0 0 200 300" aria-hidden="true">${vineta(o,p[2])}</svg><b>${esc(o.titulo)}</b><i>${esc(o.id)}, ${esc(o.anio)}</i></span>`}
/* Un trazo por persona contada, siempre a la misma escala */
function trazos(el){if(!el)return;const W=el.clientWidth,ch=W<760,lw=ch?W:W-300,p=4,gd=3,al=ch?10:14,fi=ch?14:20,dz=Math.max(3,Math.floor((lw+gd)/(p*10+gd))),pf=dz*10;
 const cam=(a,b,c)=>{let d='';for(let i=a;i<b;i++){const k=i%pf,x=(k*p+Math.floor(k/10)*gd+1).toFixed(1),y=Math.floor(i/pf)*fi+1+((i*7919)%5)*.45,h=al-((i*31)%4)*.6;d+=c.al==='conjunto'?`M${+x} ${y+h}l3.4 ${-h}`:c.ok?`M${x} ${y}v${h}`:`M${x} ${y}v${h*.34}m0 ${h*.3}v${h*.36}`}return d};
 el.innerHTML=Object.keys(D.alcances).filter(k=>k!=='literaria').map(k=>{const L=D.cifras.filter(c=>c.al===k).sort((a,b)=>a.v-b.v);return L.length?`<h3 class="th">${esc(D.alcances[k])}</h3>${L.map(c=>{const n=c.w||c.v,f=Math.ceil(n/pf),H=f*fi,u=n%pf||pf,fx=u*p+Math.floor((u-1)/10)*gd+8;return `<a class="tz1" href="#cifra-${c.id.toLowerCase()}"><span><b>${esc(c.t)}</b>${esc(c.quien)}</span><svg viewBox="0 0 ${lw} ${H+(c.mas?fi:0)}" width="${lw}" height="${H+(c.mas?fi:0)}" aria-hidden="true"><path d="${cam(0,c.v,c)}" stroke="var(--tinta)" stroke-width="1.7" fill="none"/>${c.w?`<path d="${cam(c.v,c.w,c)}" stroke="var(--tinta)" stroke-width="1.7" fill="none" opacity=".42"/>`:''}${c.mas?`<text x="0" y="${H+15}" class="ym">y no dice cuántas más</text>`:''}</svg></a>`}).join('')}`:''}).join('')}
/* Regla del tiempo: un siglo arriba, trece meses abajo */
function regla(el){if(!el)return;const W=el.clientWidth,ch=W<700,ME={ene:0,feb:1,mar:2,abr:3,may:4,jun:5,jul:6,ago:7,sep:8,oct:9,nov:10,dic:11};
 const E=D.eventos.map(e=>{const y=+/(\d{4})/.exec(e.f)[1],m=/(\d+)?(?:-\d+)? ?(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic)/.exec(e.f);const z=[...e.f.matchAll(/\d{4}/g)].at(-1)[0];return{e,y,z:+z,t:y+(m?(ME[m[2]]+(+(m[1]||15))/31)/12:0)}}),X=t=>8+(t-1896)/(2030-1896)*(W-16),a=1928.74,b=1929.95,Z=t=>8+(t-a)/(b-a)*(W-16);
 let u=-99;const lab=E.map(({e,t,y})=>{const x=X(t);if(x-u<(ch?46:44)||(y===1929))return '';u=x;return `<text x="${x}" y="24" text-anchor="${x<30?'start':x>W-30?'end':'middle'}">${y}</text>`}).join('');
 const hu=[];for(let i=1;i<E.length;i++)if(E[i].t-E[i-1].t>15)hu.push([E[i-1].t,E[i].t,E[i-1].z+1,E[i].y-1]);
 const mes=ch?['1928.83 nov','1929 ene','1929.5 jul','1929.83 nov']:['1928.83 nov 1928','1928.92 dic','1929 ene 1929','1929.17 mar','1929.33 may','1929.5 jul','1929.67 sep','1929.83 nov'];
 el.innerHTML=`<svg class="graf regla" viewBox="0 0 ${W} 330" height="330" role="img" aria-label="Acontecimientos registrados de 1899 a 2028, con la ampliación de octubre de 1928 a noviembre de 1929. La lista que sigue contiene los mismos datos.">
 <path d="M${X(a)} 104L8 206H${W-8}L${X(b)} 104z" fill="var(--papel)"/>${Array.from({length:135},(_,i)=>`<path d="M${X(1896+i)} 104v${i%10===4?-14:-6}" stroke="var(--linea)" stroke-width="1.4"/>`).join('')}<path d="M8 104H${W-8}" stroke="var(--tinta)" stroke-width="2"/>${lab}${E.map(({t})=>`<path d="M${X(t)} 104V38" stroke="var(--acento)" stroke-width="3"/>`).join('')}
 ${hu.map(([p,q,u,v])=>{const w=X(q)-X(p);return w>205?`<text x="${(X(p)+X(q))/2}" y="${76}" text-anchor="middle" class="hu">${u} a ${v}: ningún registro</text>`:''}).join('')}
 <path d="M8 274H${W-8}" stroke="var(--tinta)" stroke-width="2"/>${E.filter(x=>x.t>a&&x.t<b).map(({t,e})=>`<path d="M${Z(t)} 274V${e.id==='E07'?206:232}" stroke="var(--acento)" stroke-width="${e.id==='E07'?7:4}"/>`).join('')}<text x="${Z(1928.93)+16}" y="226" class="fu">5-6 dic</text>${mes.map(m=>{const[t,...n]=m.split(' ');return `<path d="M${Z(+t)} 274v9" stroke="var(--tinta)" stroke-width="2"/><text x="${Z(+t)}" y="302" text-anchor="${Z(+t)<40?'start':Z(+t)>W-50?'end':'middle'}">${n.join(' ')}</text>`}).join('')}</svg>`}
/* Puntos e intervalos */
function grafCifras(el,L,lin){
 const W=el.clientWidth||900,ch=W<680,x0=ch?6:Math.min(330,W*.34),x1=W-(ch?46:70),mx=lin?5200:6500,mn=5;
 const X=v=>x0+(x1-x0)*(lin?v/mx:Math.log(v/mn)/Math.log(mx/mn)),tk=lin?(ch?[0,2500,5000]:[0,1000,2000,3000,4000,5000]):[10,100,1000,5000];
 let y=34,h='';const gr=Object.keys(D.alcances).filter(k=>k!=='literaria');
 for(const g of gr){const f=L.filter(c=>c.al===g);if(!f.length)continue;h+=`<text x="0" y="${y+22}" style="font:400 24px var(--tit)">${esc(D.alcances[g])}</text>`;y+=38;
  for(const c of f){const H=ch?66:50,cy=y+(ch?46:25),a=X(c.v),b=X(c.w||c.v),der=b<x1-(ch?95:150);
   h+=`<g role="button" tabindex="0" data-cifra="${c.id}" aria-label="${esc(`${c.t}. ${c.quien}. ${c.cuando}. ${c.ok?'Fuente trazada':'Por cotejar'}. Abrir ficha`)}"><rect class="fd" x="-6" y="${y}" width="${W+12}" height="${H}" fill="transparent"/>
   <text x="0" y="${y+(ch?16:20)}" style="font-weight:600">${esc(c.quien.length>43&&ch?c.quien.slice(0,41)+'…':c.quien)}</text>${ch?'':`<text x="0" y="${y+39}" class="me">${esc(c.cuando.length>38?c.cuando.slice(0,36)+'…':c.cuando)}</text>`}
   <line x1="${x0}" x2="${x1}" y1="${cy}" y2="${cy}" stroke="var(--linea)"/>`;
   if(c.mas)h+=`<path d="M${a+8} ${cy}H${Math.min(a+56,x1)}m-9 -6l9 6l-9 6" fill="none" stroke="var(--acento)" stroke-width="2.5"/>`;
   if(c.w)h+=`<rect x="${a-7}" y="${cy-7}" width="${b-a+14}" height="14" rx="7" fill="var(--acento)"/>`;
   else if(c.al==='conjunto')h+=`<rect x="${a-7}" y="${cy-7}" width="14" height="14" transform="rotate(45 ${a} ${cy})" fill="${c.ok?'var(--acento)':'var(--fondo)'}" stroke="var(--acento)" stroke-width="2.5"/>`;
   else h+=`<circle cx="${a}" cy="${cy}" r="8" fill="${c.ok?'var(--acento)':'var(--fondo)'}" stroke="var(--acento)" stroke-width="2.5"/>`;
   h+=`<text class="va" x="${c.mas?a-16:der?b+17:a-17}" y="${cy+8}" text-anchor="${c.mas||!der?'end':'start'}" style="paint-order:stroke;stroke:var(--fondo);stroke-width:7px">${esc(c.t)}</text></g>`;y+=H}
  y+=22}
 const ax=tk.map(v=>`<line x1="${X(v||(lin?0:mn))}" x2="${X(v||(lin?0:mn))}" y1="24" y2="${y-14}" stroke="var(--linea)" stroke-dasharray="2 6"/><text class="me" x="${X(v||(lin?0:mn))}" y="14" text-anchor="middle">${miles(v)}</text>`).join('');
 el.innerHTML=`<svg class="graf" viewBox="0 0 ${W} ${y}" height="${y}" role="group" aria-label="Cifras de muertos por alcance, en escala ${lin?'lineal':'logarítmica'}">${ax}${h}</svg>`}
/* Grafo de transmisión */
const COL={persona:0,institucion:1,documento:2,medio:2,autor:3,inv:4},CN=['Quién afirma','Quién recoge','Dónde queda','Quién transmite','Quién investiga'];
function grafo(el,sel){
 const N=new Map(),A=[],nd=(k,n,ref)=>{let c=COL[k];if(/Paul Wolf|Wikipedia/.test(n))c=3;const id=c+'|'+n;if(!N.has(id))N.set(id,{id,c,n,ref,u:new Set(),inn:new Set()});return N.get(id)};
 for(const c of D.cifras){let pv=null;for(const[k,n,ref]of c.cad){const x=nd(k,n,ref);x.u.add(c.id);if(pv){A.push([pv.id,x.id,c.id,0]);x.inn.add(pv.id)}pv=x}
  for(const i of c.inv){const o=R.obra(i),x=nd('inv',`${o.id} ${o.autor.split(',')[0].split(';')[0]}, ${o.anio}`,i);x.u.add(c.id);if(pv)A.push([pv.id,x.id,c.id,0])}
  for(const i of c.pos){const o=R.obra(i),x=nd('inv',`${o.id} ${o.autor.split(',')[0]}, ${o.anio}`,i);x.u.add(c.id);if(pv)A.push([pv.id,x.id,c.id,1])}}
 const W=1240,cw=W/5,G=[0,1,2,3,4].map(c=>[...N.values()].filter(n=>n.c===c)),H=Math.max(...G.map(g=>g.length))*58+70;
 for(const g of G){const st=(H-60)/g.length;g.forEach((n,i)=>{n.x=n.c*cw+8;n.y=56+st*(i+.5)})}
 const on=n=>!sel||n.u.has(sel),cor=s=>{const p=s.split(' '),l=[''];for(const w of p){if((l.at(-1)+' '+w).length>25&&l.length<2)l.push(w);else l[l.length-1]=(l.at(-1)+' '+w).trim()}if(l[1]?.length>27)l[1]=l[1].slice(0,26)+'…';return l};
 el.innerHTML=`<svg class="graf" style="min-width:1080px" viewBox="0 0 ${W} ${H}" role="img" aria-label="Red de transmisión de las cifras, de quien afirma a quien investiga. La tabla de cifras contiene los mismos datos.">${CN.map((t,i)=>`<text x="${i*cw+8}" y="22" style="font:400 22px var(--tit)">${t}</text>`).join('')}
 ${A.map(([a,b,c,p])=>{const x=N.get(a),y=N.get(b),o=!sel||c===sel;return `<path d="M${x.x+190} ${x.y}C${x.x+225} ${x.y} ${y.x-40} ${y.y} ${y.x-6} ${y.y}" fill="none" stroke="${o?'var(--acento)':'var(--linea)'}" stroke-width="${o&&sel?3.5:1.5}" ${p?'stroke-dasharray="4 5"':''} opacity="${o?.95:.6}"/>`}).join('')}
 ${[...N.values()].map(n=>{const l=cor(n.n);return `<g opacity="${on(n)?1:.42}"><rect x="${n.x-6}" y="${n.y-22}" width="198" height="44" fill="${n.u.size>1&&n.c>1?'var(--campo)':'var(--fondo)'}" stroke="${n.u.size>1?'var(--tinta)':'var(--linea)'}"/>${l.map((t,i)=>`<text x="${n.x+2}" y="${n.y+(l.length>1?-3+i*17:5)}" style="font-size:14.5px">${esc(t)}</text>`).join('')}</g>`}).join('')}</svg>`}
/* Atlas */
function atlas(svg,op){
 const V={zona:{b:[-75.15,-73.75,10.42,11.42],t:GEO.zona,f:l=>l.lat&&l.id[0]==='L'&&l.id!=='L08'},caribe:{b:[-86,-60,7,24.5],t:GEO.carib,f:l=>l.lat&&(l.id[0]==='K'||/L01|L03|L08/.test(l.id))}};
 const S={esc:'zona',capas:new Set(D.capas.map(c=>c[0])),k:1,x:0,y:0,sel:null};let P;
 const dib=()=>{const W=svg.clientWidth||800,H=svg.clientHeight||560,v=V[S.esc],[l,r,b,t]=v.b,co=Math.cos((b+t)/2*Math.PI/180),z=Math.min(W/((r-l)*co),H/(t-b)),ox=(W-(r-l)*co*z)/2,oy=(H-(t-b)*z)/2;P=(lo,la)=>[ox+(lo-l)*co*z,oy+(t-la)*z];
  const pa=q=>q.map(p=>P(p[0],p[1]).map(n=>n.toFixed(1)).join(',')).join('L');
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=`<defs><pattern id="ola" width="26" height="9" patternUnits="userSpaceOnUse"><path d="M0 5q6.5-5 13 0t13 0" fill="none" stroke="#2b5563" stroke-width="1"/></pattern><pattern id="tie" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(58)"><path d="M0 4h8" stroke="#8a7644" stroke-width=".9"/></pattern></defs><rect x="${-W*4}" y="${-H*4}" width="${W*9}" height="${H*9}" fill="url(#ola)"/><g id="gz"><path d="${v.t.map(q=>'M'+pa(q)+'Z').join('')}" fill="#2a2a1e"/><path d="${v.t.map(q=>'M'+pa(q)+'Z').join('')}" fill="url(#tie)" stroke="#c39a53" stroke-width="1.3" vector-effect="non-scaling-stroke"/>${S.esc==='zona'?GEO.rio.map(q=>`<path d="M${pa(q)}" fill="none" stroke="#a8cbd4" stroke-width="2.2" vector-effect="non-scaling-stroke"/>`).join(''):''}</g><g id="gp"></g>`;ptos()};
 const ptos=()=>{const v=V[S.esc],T=(p)=>[p[0]*S.k+S.x,p[1]*S.k+S.y];$('#gz',svg).setAttribute('transform',`translate(${S.x} ${S.y}) scale(${S.k})`);
  const rot=S.esc==='zona'?[['mar Caribe',-74.72,11.3],['Ciénaga Grande',-74.53,10.86],['río Magdalena',-74.93,10.62]]:[['mar Caribe',-75.5,14.6]];
  $('#gp',svg).innerHTML=rot.map(([n,a,b])=>{const p=T(P(a,b));return `<text x="${p[0]}" y="${p[1]}" text-anchor="middle" style="font:italic 400 ${n==='mar Caribe'?27:16}px var(--txt);fill:#a8cbd4;stroke:none">${n}</text>`}).join('')+D.lugares.filter(l=>v.f(l)&&l.capas.some(c=>S.capas.has(c))).map(l=>{const p=T(P(l.lon,l.lat)),s=S.sel===l.id,iz=/L03|L07|K06/.test(l.id)?p[0]>118:p[0]>svg.clientWidth-118,doc=l.f.length;return `<g role="button" tabindex="0" data-lug="${l.id}" aria-label="${esc(l.n)}. Abrir ficha" style="cursor:pointer"><circle cx="${p[0]}" cy="${p[1]}" r="22" fill="transparent"/><circle cx="${p[0]}" cy="${p[1]}" r="${s?11:7.5}" fill="${doc?'#e98670':'#0d2a35'}" stroke="${s?'#fff':'#f3e8d2'}" stroke-width="2.4"/><text x="${p[0]+(iz?-14:14)}" y="${p[1]+5}" ${iz?'text-anchor="end"':''}>${esc(l.n)}</text></g>`}).join('')};
 const zoom=(f,cx=svg.clientWidth/2,cy=svg.clientHeight/2)=>{const k=Math.max(1,Math.min(9,S.k*f)),q=k/S.k;S.x=cx-(cx-S.x)*q;S.y=cy-(cy-S.y)*q;S.k=k;if(k===1)S.x=S.y=0;ptos()};
 let ar=null;const pt=new Map();
 svg.onpointerdown=e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);ar={x:e.clientX,y:e.clientY,m:0};if(!e.target.closest('[data-lug]'))svg.setPointerCapture(e.pointerId)};
 svg.onpointermove=e=>{if(!pt.has(e.pointerId))return;const an=[...pt.values()].map(p=>[...p]);pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===2){const n=[...pt.values()],d=q=>Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]),r=svg.getBoundingClientRect();zoom(d(n)/d(an),(n[0][0]+n[1][0])/2-r.left,(n[0][1]+n[1][1])/2-r.top)}else if(ar){S.x+=e.clientX-ar.x;S.y+=e.clientY-ar.y;ar.m+=Math.abs(e.clientX-ar.x)+Math.abs(e.clientY-ar.y);ar.x=e.clientX;ar.y=e.clientY;ptos()}};
 svg.onpointerup=svg.onpointercancel=e=>{pt.delete(e.pointerId);if(!pt.size)ar=null};
 svg.onkeydown=e=>{const d={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(d){S.x+=d[0];S.y+=d[1];ptos();e.preventDefault()}else if(e.key==='+')zoom(1.4);else if(e.key==='-')zoom(1/1.4)};
 svg.addEventListener('click',e=>{const g=e.target.closest('[data-lug]');if(g)op(g.dataset.lug)});svg.addEventListener('keyup',e=>{if(e.key==='Enter'){const g=e.target.closest('[data-lug]');if(g)op(g.dataset.lug)}});
 dib();const ro=new ResizeObserver(()=>dib());ro.observe(svg);
 return{S,zoom,ptos,escala(e){S.esc=e;S.k=1;S.x=S.y=0;dib()},ini(){S.k=1;S.x=S.y=0;ptos()},fin(){ro.disconnect()}}}
