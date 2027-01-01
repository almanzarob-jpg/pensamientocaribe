/* Travesía: trece escenas sobre un mapa que se mueve con el desplazamiento.
   Los textos, la cámara y los trazos viven en data/travesia.json. El dibujo es decorativo: todo lo que muestra está escrito en cada escena. */
'use strict';
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function vTravesia(){const T=D.travesia;return `<section class="tv" id="tv" aria-label="Travesía"><div class="tvm"><canvas id="tvC" aria-hidden="true"></canvas><p class="tva" id="tvA" aria-hidden="true"></p><div class="tvn"><button class="bt" data-tv="-1" aria-label="Escena anterior">Anterior</button><span id="tvN">1 de ${T.length}</span><button class="bt" data-tv="1" aria-label="Escena siguiente">Siguiente</button></div></div>
<div class="tvs">${T.map((e,i)=>`<article class="tve ${e.noche?'noche':''} ${e.fin?'fin':''}" id="tv-${i+1}" tabindex="-1"><div class="tvt">${e.a?`<p class="tvf">${esc(e.a)}</p>`:''}<h2>${esc(e.t)}</h2>${e.nums?`<ol class="tvq">${e.nums.map(([n,f])=>`<li><b>${esc(n)}</b>${esc(f)}</li>`).join('')}</ol>`:''}${e.img?`<img src="img/${e.img}.webp" alt="${esc(D.imagenes[e.img].alt)}" width="${D.imagenes[e.img].w}" height="${D.imagenes[e.img].h}" loading="lazy"><p class="s">Fotografía de 1928, autoría desconocida. ${esc(D.imagenes[e.img].der)}. ${F([D.imagenes[e.img].f])}</p>`:''}${e.p.map(p=>`<p>${esc(p)}</p>`).join('')}${e.n?`<p class="tvo">${esc(e.n)}</p>`:''}${e.f.length?`<p class="tvx">${F(e.f)}</p>`:''}${e.ir[0]?`<p><a href="${e.ir[0]}">${esc(e.ir[1])}</a></p>`:''}${e.fin?`<div class="fila"><a class="bt p" href="#recorridos">Seguir un recorrido</a><a class="bt" href="#red">Bajar el agua</a><a class="bt" href="#taller-proponer">Proponer una fuente</a></div>`:''}</div></article>`).join('')}</div></section><p class="tvc s">${CREDITO_MAPA}</p>`}
/* Motor: una sola proyección y una cámara [longitud, latitud, ancho en grados] */
/* Nombres de la geografía. k: píxeles por grado entre los que se leen; g: giro en grados */
const TOPO=[{n:'mar Caribe',lo:-71.7,la:15.3,k:[24,75],z:27,c:'a'},{n:'océano Pacífico',lo:-83.2,la:6.4,k:[24,75],z:17,c:'a'},
 {n:'mar Caribe',lo:-75.25,la:11.35,k:[300,640],z:25,c:'a'},{n:'mar Caribe',lo:-74.43,la:11.16,k:[700,1900],z:24,c:'a'},{n:'mar Caribe',lo:-74.36,la:11.05,k:[1900,9999],z:24,c:'a'},
 {n:'Sierra Nevada|de Santa Marta',lo:-73.78,la:10.99,k:[330,1500],z:19,c:'t'},
 {n:'Ciénaga Grande|de Santa Marta',lo:-74.43,la:10.86,k:[620,9999],z:17,c:'a',id:'L20'},{n:'río Magdalena',lo:-74.775,la:10.72,k:[400,9999],z:16,c:'a',g:-86},
 {n:'río Frío',lo:-74.075,la:10.932,k:[880,9999],z:15,c:'a',g:-14},{n:'río Sevilla',lo:-74.045,la:10.812,k:[880,9999],z:15,c:'a',g:-40},{n:'río Tucurinca',lo:-74.05,la:10.672,k:[880,9999],z:15,c:'a',g:-22},{n:'río Aracataca',lo:-74.07,la:10.603,k:[880,9999],z:15,c:'a',g:-12},{n:'río Fundación',lo:-74.33,la:10.655,k:[880,9999],z:15,c:'a',g:28}];
function travesia(cv,ini){
 const T=D.travesia,cx=cv.getContext('2d'),EL=$$('.tve'),CO=Math.cos(12*Math.PI/180);
 let w=0,h=0,dp=1,raf=0,ult='',viva=true;
 /* Avance de la vía: distancia acumulada y punto más cercano a cada estación */
 const via=GEO.via,ac=[0];for(let i=1;i<via.length;i++)ac.push(ac[i-1]+Math.hypot((via[i][0]-via[i-1][0])*CO,via[i][1]-via[i-1][1]));
 const en=id=>{const l=R.lug(id);let m=9,k=0;via.forEach((p,i)=>{const d=Math.hypot(p[0]-l.lon,p[1]-l.lat);if(d<m){m=d;k=i}});return ac[k]};
 const HITO=[[1887,en('L01')],[1892,en('L12')],[1894,en('L04')],[1906,ac.at(-1)]];
 const sua=t=>t<0?0:t>1?1:t*t*(3-2*t),mez=(a,b,t)=>a+(b-a)*t;
 const camara=(a,b,t)=>{if(t<=0)return a;if(t>=1)return b;const la=Math.log(a[2]),lb=Math.log(b[2]),W=Math.exp(mez(la,lb,t)),u=Math.abs(la-lb)<.25?t:(W-a[2])/(b[2]-a[2]);return[mez(a[0],b[0],u),mez(a[1],b[1],u),W]};
 const otra=()=>{ult='';pide()};
 /* Las otras escalas se piden en orden cuando ya se ve la primera, para que no lleguen a mitad del viaje */
 const cola=()=>{if(viva&&!navigator.connection?.saveData){const q=w*dp<1000,r=RELIEVE.find(r=>!_rel[r.n+(q?'-m':'')]?.ok);if(r&&!_rel[r.n+(q?'-m':'')])pideRelieve(r.n,q,()=>{otra();cola()})}};setTimeout(cola,1200);
 function mide(){const r=cv.getBoundingClientRect();w=r.width;h=r.height;dp=Math.min(window.devicePixelRatio||1,2);cv.width=w*dp;cv.height=h*dp;otra()}
 /* Escena actual (con decimales) según qué texto cruza el centro de la ventana */
 function lugar(){const m=innerHeight*.5;let i=0,f=0;for(let k=0;k<EL.length;k++){const r=EL[k].getBoundingClientRect();if(r.top<=m){i=k;f=(m-r.top)/r.height}}return[i,Math.max(0,Math.min(1,f))]}
 function pinta(){raf=0;if(!viva)return;const[i,f]=lugar(),K=i+'|'+f.toFixed(4)+'|'+w+'|'+h;if(K===ult)return;ult=K;const e=T[i],sg=T[i+1],lla=quieto();
  const t=lla?(f>.9?1:0):sua((f-.72)/.28),ini=lla?1:sua(f/.42);/* llegada de los trazos */
  const c=sg?camara(e.cam,sg.cam,t*.5+0):e.cam,pv=i?camara(T[i-1].cam,e.cam,.5+.5*(lla?1:sua(f/.28))):e.cam,cam=f<.5?pv:c;
  const mov=w<900,ax=mov?w*.5:w*.68,ay=mov?h*.27:h*.5,an=mov?w*.94:Math.min(w*.58,h*1.15),k=an/(cam[2]*CO);
  const X=(lo,la)=>[ax+(lo-cam[0])*CO*k,ay-(la-cam[1])*k];
  const osc=e.noche?(f<.5?ini:1-t*.75):sg?.noche?t*.55:T[i-1]?.noche?(1-sua(f/.3))*.4:0;
  const g=cx;g.setTransform(dp,0,0,dp,0,0);g.imageSmoothingQuality='high';g.fillStyle='#091c25';g.fillRect(0,0,w,h);
  if(osc<.97){pintaRelieve(g,X,k,w,h,w*dp<1000,otra);
   if(!mov){const G=g.createLinearGradient(0,0,w*.46,0);G.addColorStop(0,'rgba(6,18,24,.78)');G.addColorStop(1,'rgba(6,18,24,0)');g.fillStyle=G;g.fillRect(0,0,w*.46,h)}
   {const G=g.createLinearGradient(0,0,0,h*.3);G.addColorStop(0,'rgba(6,18,24,.6)');G.addColorStop(1,'rgba(6,18,24,0)');g.fillStyle=G;g.fillRect(0,0,w,h*.3)}
   /* Ferrocarril: se dibuja año por año en su escena y luego queda puesto */
   let an_=e.a;if(e.via){const q=e.via===1?(lla?1:Math.max(0,Math.min(1,(f-.14)/.5))):1;let L=ac.at(-1);if(e.via===1){const Y=1887+q*19;let a=HITO[0],b=HITO[0];for(let j=0;j<HITO.length;j++)if(HITO[j][0]<=Y){a=HITO[j];b=HITO[j+1]||HITO[j]}L=mez(a[1],b[1],b[0]>a[0]?(Y-a[0])/(b[0]-a[0]):0);an_=String(Math.round(Y))}
     riel(X,L)}
   for(const[a,b,s,cu]of e.r||[]){const A=R.lug(a),B=R.lug(b);ruta(X(A.lon,A.lat),X(B.lon,B.lat),s,ini,cu??.16)}
   const anio=e.via===1?+an_:9999,cajas=[],vis=(e.l||[]).filter(l=>!l[2]||l[2]<=anio).map(l=>({l:R.lug(l[0]),s:l[1],p:X(R.lug(l[0]).lon,R.lug(l[0]).lat)}));
   if(!mov){const q=EL[i].querySelector('.tvt').getBoundingClientRect(),z=cv.getBoundingClientRect();cajas.push([q.left-z.left,q.top-z.top,q.right-z.left,q.bottom-z.top])}
   if(e_(e.via===1?an_:e.a)){const z=mov?150:Math.min(300,w*.2);cajas.push([w-z,0,w,mov?76:130])}cajas.push(mov?[0,h-62,w,h]:[w-340,h-84,w,h],mov?[8,0,120,40]:[w-210,h-130,w,h-84]);vis.forEach(v=>cajas.push([v.p[0]-10,v.p[1]-10,v.p[0]+10,v.p[1]+10]));g.globalAlpha=e.via===1?1:Math.min(1,ini*1.4);
   for(const v of vis){marca(v.p,v.s);rotulo(v.l.n.replace(/ de Santa Marta/,''),v.p,cajas,mov)}
   g.globalAlpha=1;toponimos(X,k,cajas,mov,new Set(vis.map(v=>v.l.id)));escala(k,mov);
   ano(e.via===1?an_:e.a)}else ano('');
  if(osc>0){g.fillStyle=`rgba(6,8,9,${osc})`;g.fillRect(0,0,w,h)}
  $('#tvN').textContent=`${i+1} de ${T.length}`;$('.tvm').classList.toggle('osc',osc>.6)}
 const ano=t=>{const a=$('#tvA'),x=e_(t);if(a.textContent!==x)a.textContent=x},e_=t=>/^\d{4}$/.test(t||'')?t:'';
 const libre=(q,C)=>C.every(c=>q[2]<c[0]||q[0]>c[2]||q[3]<c[1]||q[1]>c[3]);
 /* Agua y sierra van en cursiva y detrás de los pueblos. Aparecen y se van con la escala */
 function toponimos(X,k,C,mov,ya){const g=cx,A=g.globalAlpha;for(const t of TOPO){if(ya.has(t.id))continue;const a=Math.min((k-t.k[0])/(t.k[0]*.06),(t.k[1]-k)/(t.k[1]*.05),1);if(a<=0)continue;const z=mov?Math.max(13,t.z*.78):t.z,[x,y]=X(t.lo,t.la),L=t.n.split('|');g.font=`italic 400 ${z}px Newsreader,Georgia,serif`;const an=Math.max(...L.map(n=>g.measureText(n).width)),al=z*1.05*L.length,r=(t.g||0)*Math.PI/180,bw=Math.abs(an*Math.cos(r))+Math.abs(al*Math.sin(r)),bh=Math.abs(an*Math.sin(r))+Math.abs(al*Math.cos(r)),q=[x-bw/2,y-bh/2,x+bw/2,y+bh/2];if(q[0]<6||q[2]>w-6||q[1]<4||q[3]>h-4||!libre(q,C))continue;C.push(q);g.save();g.globalAlpha=A*a;g.translate(x,y);g.rotate(r);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';L.forEach((n,i)=>{const yy=(i-(L.length-1)/2)*z*1.05-(r&&t.k[0]>800?z*.72:0);g.lineWidth=3.5;g.strokeStyle=t.c==='a'?'rgba(7,24,31,.78)':'rgba(20,18,12,.72)';g.strokeText(n,0,yy);g.fillStyle=t.c==='a'?'#b9dbe2':'#f6e9cb';g.fillText(n,0,yy)});g.restore()}}
 function escala(k,mov){const g=cx,px=k/111.2;let km=1;for(const n of[1,2,5,10,20,50,100,200,500])if(n*px<=(mov?90:130))km=n;const l=km*px,x=mov?16:w-Math.max(w*.03,16)-l,y=mov?30:h-98;g.save();g.lineWidth=4;g.strokeStyle='rgba(7,26,34,.55)';const p=()=>{g.beginPath();g.moveTo(x,y-5);g.lineTo(x,y);g.lineTo(x+l,y);g.lineTo(x+l,y-5);g.stroke()};p();g.lineWidth=1.5;g.strokeStyle='#f3e8d2';p();g.font='400 15px Newsreader,Georgia,serif';g.textAlign=mov?'left':'right';g.lineWidth=4;g.strokeStyle='rgba(7,26,34,.55)';g.lineJoin='round';const t=km+' km',tx=mov?x:x+l;g.strokeText(t,tx,y-10);g.fillStyle='#f3e8d2';g.fillText(t,tx,y-10);g.restore()}
 function riel(X,L){const g=cx,P=[];for(let i=0;i<via.length;i++){if(ac[i]<=L)P.push(X(...via[i]));else{const u=(L-ac[i-1])/(ac[i]-ac[i-1]);P.push(X(mez(via[i-1][0],via[i][0],u),mez(via[i-1][1],via[i][1],u)));break}}
  /* Las curvas del trazado actual se suavizan al dibujar; los puntos no cambian */
  const l=()=>{g.beginPath();g.moveTo(...P[0]);for(let i=1;i<P.length-1;i++)g.quadraticCurveTo(...P[i],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);g.lineTo(...P.at(-1))};g.lineJoin='round';g.lineCap='butt';l();g.strokeStyle='rgba(8,10,8,.55)';g.lineWidth=9;g.stroke();g.setLineDash([1.6,6]);l();g.strokeStyle='#f0937d';g.lineWidth=7;g.stroke();g.setLineDash([]);l();g.strokeStyle='#f0937d';g.lineWidth=1.9;g.stroke();
  const z=P.at(-1);if(L<ac.at(-1)-1e-6){const G=g.createRadialGradient(...z,0,...z,26);G.addColorStop(0,'rgba(255,236,200,.75)');G.addColorStop(1,'rgba(255,220,170,0)');g.fillStyle=G;g.fillRect(z[0]-26,z[1]-26,52,52);g.fillStyle='#fff3da';g.beginPath();g.arc(z[0],z[1],4.5,0,7);g.fill()}}
 function ruta(a,b,s,q,f){const g=cx,hip=s==='hip',dx=b[0]-a[0],dy=b[1]-a[1],m=[(a[0]+b[0])/2-dy*f,(a[1]+b[1])/2+dx*f],n=60;if(q<=0)return;g.beginPath();for(let i=0;i<=n*q;i++){const t=i/n,u=1-t;g[i?'lineTo':'moveTo'](u*u*a[0]+2*u*t*m[0]+t*t*b[0],u*u*a[1]+2*u*t*m[1]+t*t*b[1])}g.lineCap='round';g.strokeStyle='rgba(5,18,24,.5)';g.lineWidth=7;g.stroke();g.setLineDash(hip?[1,8]:[]);g.strokeStyle=hip?'#f4e2b8':'#f0937d';g.lineWidth=hip?3.4:2.5;g.stroke();g.setLineDash([])}
 function marca([x,y],s){const g=cx;g.save();g.shadowColor='rgba(4,14,18,.8)';g.shadowBlur=10*dp;g.lineWidth=2;g.beginPath();if(s==='hip'){g.moveTo(x,y-9);g.lineTo(x+9,y);g.lineTo(x,y+9);g.lineTo(x-9,y);g.closePath();g.fillStyle='#0d2a35';g.strokeStyle='#e8d5a8'}else if(s==='pend'){g.arc(x,y,7,0,7);g.fillStyle='#0d2a35';g.strokeStyle='#a8cbd4'}else if(s==='aprox'){g.setLineDash([4,3]);g.arc(x,y,11,0,7);g.strokeStyle='#f0937d';g.stroke();g.setLineDash([]);g.beginPath();g.arc(x,y,4,0,7);g.fillStyle='#f0937d'}else{g.arc(x,y,6.2,0,7);g.fillStyle='#e9806a';g.strokeStyle='#fbf0da'}g.fill();g.shadowBlur=0;g.stroke();if(s==='pend'){g.beginPath();g.moveTo(x-3,y);g.lineTo(x+3,y);g.stroke()}g.restore()}
 function rotulo(t,[x,y],C,mov){const g=cx,z=mov?17:20;g.font=`500 ${z}px Newsreader,Georgia,serif`;const a=g.measureText(t).width;for(const[q,tx,ty]of[[[x+14,y-z*.6,x+16+a,y+z*.6],x+14,y+z*.33],[[x-16-a,y-z*.6,x-12,y+z*.6],x-14-a,y+z*.33],[[x-a/2,y+11,x+a/2,y+11+z*1.2],x-a/2,y+11+z*.85],[[x-a/2,y-13-z*1.1,x+a/2,y-11],x-a/2,y-15]])if(q[0]>4&&q[2]<w-4&&libre(q,C)){C.push(q);g.lineJoin='round';g.lineWidth=4.5;g.strokeStyle='rgba(8,20,25,.72)';g.strokeText(t,tx,ty);g.fillStyle='#fbf1de';g.fillText(t,tx,ty);return}}
 const pide=()=>{if(!raf&&viva)raf=requestAnimationFrame(pinta)};
 const va=n=>{const e=EL[Math.max(0,Math.min(T.length-1,n))];const r=e.getBoundingClientRect();window.scrollTo({top:scrollY+r.top+r.height*.5-innerHeight*.5,behavior:quieto()?'instant':'smooth'})};
 const cl=e=>{const b=e.target.closest('[data-tv]');if(b)va(lugar()[0]+ +b.dataset.tv)};
 const te=e=>{if($('#dlg').open||!$('#indice').hidden||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.altKey||e.metaKey||e.ctrlKey)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();va(lugar()[0]+(e.key==='ArrowRight'?1:-1))}};
 addEventListener('scroll',pide,{passive:true});document.addEventListener('keydown',te);$('#tv').addEventListener('click',cl);const ro=new ResizeObserver(mide);ro.observe(cv);mide();document.fonts?.ready.then(()=>{ult='';pide()});
 if(ini)requestAnimationFrame(()=>{const r=EL[ini-1]?.getBoundingClientRect();if(r)scrollTo({top:scrollY+r.top+r.height*.5-innerHeight*.5,behavior:'instant'})});
 return{fin(){viva=false;removeEventListener('scroll',pide);document.removeEventListener('keydown',te);ro.disconnect()}}}
/* Franja de la portada: el mismo mapa, quieto, con la red de 1924. La imagen se pide cuando la franja se acerca */
function portadaMapa(cv){if(!cv)return{fin(){}};const g=cv.getContext('2d'),CO=Math.cos(12*Math.PI/180);let cerca=false,viva=true;
 const pin=()=>{if(!viva)return;const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=r.width,h=r.height,mv=w<760;if(!w)return;cv.width=w*d;cv.height=h*d;g.setTransform(d,0,0,d,0,0);g.imageSmoothingQuality='high';const c=mv?[-76.2,14.6,15]:[-76.5,14.6,26],k=w/(c[2]*CO),ax=mv?w*.5:w*.62,ay=mv?h*.3:h*.5,X=(lo,la)=>[ax+(lo-c[0])*CO*k,ay-(la-c[1])*k];g.fillStyle='#091c25';g.fillRect(0,0,w,h);if(cerca)pintaRelieve(g,X,k,w,h,w*d<1000,pin);
  for(const[a,b,,f=.16]of D.travesia[0].r){const p=X(R.lug(a).lon,R.lug(a).lat),q=X(R.lug(b).lon,R.lug(b).lat),m=[(p[0]+q[0])/2-(q[1]-p[1])*f,(p[1]+q[1])/2+(q[0]-p[0])*f];g.beginPath();g.moveTo(...p);g.quadraticCurveTo(...m,...q);g.strokeStyle='rgba(5,18,24,.5)';g.lineWidth=7;g.stroke();g.strokeStyle='#f0937d';g.lineWidth=2.5;g.stroke()}for(const[i]of D.travesia[0].l){const p=X(R.lug(i).lon,R.lug(i).lat);g.beginPath();g.arc(...p,5.6,0,7);g.fillStyle='#e9806a';g.fill();g.strokeStyle='#fbf0da';g.lineWidth=1.8;g.stroke()}};
 const ro=new ResizeObserver(pin);ro.observe(cv);const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){cerca=true;io.disconnect();pin()}},{rootMargin:'600px'});io.observe(cv);return{fin(){viva=false;ro.disconnect();io.disconnect()}}}
