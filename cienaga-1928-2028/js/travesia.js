/* Travesía: trece escenas sobre un mapa que se mueve con el desplazamiento.
   Los textos, la cámara y los trazos viven en data/travesia.json. El dibujo es decorativo: todo lo que muestra está escrito en cada escena. */
'use strict';
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function vTravesia(){const T=D.travesia;return `<section class="tv" id="tv" aria-label="Travesía"><div class="tvm"><canvas id="tvC" aria-hidden="true"></canvas><p class="tva" id="tvA" aria-hidden="true"></p><div class="tvn"><button class="bt" data-tv="-1" aria-label="Escena anterior">Anterior</button><span id="tvN">1 de ${T.length}</span><button class="bt" data-tv="1" aria-label="Escena siguiente">Siguiente</button></div></div>
<div class="tvs">${T.map((e,i)=>`<article class="tve ${e.noche?'noche':''} ${e.fin?'fin':''}" id="tv-${i+1}" tabindex="-1"><div class="tvt">${e.a?`<p class="tvf">${esc(e.a)}</p>`:''}<h2>${esc(e.t)}</h2>${e.nums?`<ol class="tvq">${e.nums.map(([n,f])=>`<li><b>${esc(n)}</b>${esc(f)}</li>`).join('')}</ol>`:''}${e.img?`<img src="img/${e.img}.webp" alt="${esc(D.imagenes[e.img].alt)}" width="${D.imagenes[e.img].w}" height="${D.imagenes[e.img].h}" loading="lazy"><p class="s">Fotografía de 1928, autoría desconocida. ${esc(D.imagenes[e.img].der)}. ${F([D.imagenes[e.img].f])}</p>`:''}${e.p.map(p=>`<p>${esc(p)}</p>`).join('')}${e.n?`<p class="tvo">${esc(e.n)}</p>`:''}${e.f.length?`<p class="tvx">${F(e.f)}</p>`:''}${e.ir[0]?`<p><a href="${e.ir[0]}">${esc(e.ir[1])}</a></p>`:''}${e.fin?`<div class="fila"><a class="bt p" href="#recorridos">Seguir un recorrido</a><a class="bt" href="#red">Bajar el agua</a><a class="bt" href="#taller-proponer">Proponer una fuente</a></div>`:''}</div></article>`).join('')}</div></section>`}
/* Motor: una sola proyección y una cámara [longitud, latitud, ancho en grados] */
function travesia(cv,ini){
 const T=D.travesia,cx=cv.getContext('2d'),EL=$$('.tve'),CO=Math.cos(12*Math.PI/180),caja=[-78,-70.5,7.6,12.46],cajz=[-76,-72.8,9.6,12.2];
 let w=0,h=0,dp=1,raf=0,ult='',viva=true;
 /* Los bordes del recorte se alargan fuera de cuadro para que no parezcan costa */
 const trazo=(L,b=.06)=>{const A=L.flat(),x=A.map(c=>c[0]),y=A.map(c=>c[1]),x0=Math.min(...x),x1=Math.max(...x),y0=Math.min(...y),y1=Math.max(...y),p=new Path2D,z=(v,a,c)=>v<=a+.002?v-b:v>=c-.002?v+b:v;for(const q of L){q.forEach((c,i)=>p[i?'lineTo':'moveTo'](z(c[0],x0,x1)*CO,-z(c[1],y0,b>1?y1:99)));p.closePath()}return p};
 const enCaja=q=>q.every(c=>c[0]>=caja[0]&&c[0]<=caja[1]&&c[1]>=caja[2]&&c[1]<=caja[3]);
 const CAR=trazo(GEO.carib.filter(q=>!enCaja(q)),40),COS=trazo(GEO.costa),ZON=trazo(GEO.zona.map(q=>q.filter(c=>c[1]<12.19))),RIO=(()=>{const p=new Path2D;GEO.rio.forEach(q=>q.forEach((c,i)=>p[i?'lineTo':'moveTo'](c[0]*CO,-c[1])));return p})();
 const cua=(p,q,m=0)=>p.rect((q[0]-m)*CO,-q[3]-m,(q[1]-q[0]+2*m)*CO,q[3]-q[2]+2*m),rec=(q,hu,m)=>{const p=new Path2D;q?cua(p,q,m):p.rect(-200,-90,400,180);if(hu)cua(p,hu);return p};
 const CC=[CAR,rec(null,caja),1],CO1=[COS,rec(caja,cajz,.012),1],CO2=[COS,rec(caja,null,.012),1],CZ=[ZON,rec(cajz,null,.012),1];
 /* Solo se dibujan los niveles de detalle que caen en el cuadro */
 const toca=(q,v)=>v[0]<q[1]&&v[1]>q[0]&&v[2]<q[3]&&v[3]>q[2],cabe=(q,v)=>v[0]>q[0]&&v[1]<q[1]&&v[2]>q[2]&&v[3]<q[3];
 const raya=(()=>{const c=document.createElement('canvas');c.width=c.height=9;const x=c.getContext('2d');x.strokeStyle='#8a7644';x.lineWidth=1.1;for(const d of[-9,0,9]){x.beginPath();x.moveTo(d,9);x.lineTo(d+9,0);x.stroke()}return c})();
 /* Avance de la vía: distancia acumulada y punto más cercano a cada estación */
 const via=GEO.via,ac=[0];for(let i=1;i<via.length;i++)ac.push(ac[i-1]+Math.hypot((via[i][0]-via[i-1][0])*CO,via[i][1]-via[i-1][1]));
 const en=id=>{const l=R.lug(id);let m=9,k=0;via.forEach((p,i)=>{const d=Math.hypot(p[0]-l.lon,p[1]-l.lat);if(d<m){m=d;k=i}});return ac[k]};
 const HITO=[[1887,en('L01')],[1892,en('L12')],[1894,en('L04')],[1906,ac.at(-1)]];
 const sua=t=>t<0?0:t>1?1:t*t*(3-2*t),mez=(a,b,t)=>a+(b-a)*t;
 const camara=(a,b,t)=>{if(t<=0)return a;if(t>=1)return b;const la=Math.log(a[2]),lb=Math.log(b[2]),W=Math.exp(mez(la,lb,t)),u=Math.abs(la-lb)<.25?t:(W-a[2])/(b[2]-a[2]);return[mez(a[0],b[0],u),mez(a[1],b[1],u),W]};
 function mide(){const r=cv.getBoundingClientRect();w=r.width;h=r.height;dp=Math.min(window.devicePixelRatio||1,w<700?1.75:1.5);cv.width=w*dp;cv.height=h*dp;ult='';pide()}
 /* Escena actual (con decimales) según qué texto cruza el centro de la ventana */
 function lugar(){const m=innerHeight*.5;let i=0,f=0;for(let k=0;k<EL.length;k++){const r=EL[k].getBoundingClientRect();if(r.top<=m){i=k;f=(m-r.top)/r.height}}return[i,Math.max(0,Math.min(1,f))]}
 function pinta(){raf=0;if(!viva)return;const[i,f]=lugar(),K=i+'|'+f.toFixed(4)+'|'+w+'|'+h;if(K===ult)return;ult=K;const e=T[i],sg=T[i+1],lla=quieto();
  const t=lla?(f>.9?1:0):sua((f-.72)/.28),ini=lla?1:sua(f/.42);/* llegada de los trazos */
  const c=sg?camara(e.cam,sg.cam,t*.5+0):e.cam,pv=i?camara(T[i-1].cam,e.cam,.5+.5*(lla?1:sua(f/.28))):e.cam,cam=f<.5?pv:c;
  const mov=w<900,ax=mov?w*.5:w*.68,ay=mov?h*.27:h*.5,an=mov?w*.94:Math.min(w*.58,h*1.15),k=an/(cam[2]*CO);
  const X=(lo,la)=>[ax+(lo-cam[0])*CO*k,ay-(la-cam[1])*k];
  const osc=e.noche?(f<.5?ini:1-t*.75):sg?.noche?t*.55:T[i-1]?.noche?(1-sua(f/.3))*.4:0;
  const g=cx;g.setTransform(dp,0,0,dp,0,0);g.fillStyle='#0b212b';g.fillRect(0,0,w,h);
  if(osc<.97){fondo(cam,ax,ay,k,(i+f)*1.7%1,mov);g.setTransform(1,0,0,1,0,0);g.drawImage(FO,0,0);
   g.setTransform(dp,0,0,dp,0,0);if(cam[2]>8&&!mov){const G=g.createLinearGradient(w*.04,0,w*.3,0);G.addColorStop(0,'#0b212b');G.addColorStop(1,'rgba(11,33,43,0)');g.fillStyle=G;g.fillRect(0,0,w*.3,h)}
   /* Ferrocarril: se dibuja año por año en su escena y luego queda puesto */
   let an_=e.a;const vv=e.via||0,al=vv?1:0;if(al&&e.via){const q=e.via===1?(lla?1:Math.max(0,Math.min(1,(f-.14)/.5))):1;let L=ac.at(-1);if(e.via===1){const Y=1887+q*19;let a=HITO[0],b=HITO[0];for(let j=0;j<HITO.length;j++)if(HITO[j][0]<=Y){a=HITO[j];b=HITO[j+1]||HITO[j]}L=mez(a[1],b[1],b[0]>a[0]?(Y-a[0])/(b[0]-a[0]):0);an_=String(Math.round(Y))}
     riel(X,L)}
   for(const[a,b,s]of e.r||[]){const A=R.lug(a),B=R.lug(b),p=X(A.lon,A.lat),q=X(B.lon,B.lat);ruta(p,q,s,ini,s==='hip')}
   const anio=e.via===1?+an_:9999,cajas=[],vis=(e.l||[]).filter(l=>!l[2]||l[2]<=anio).map(l=>({l:R.lug(l[0]),s:l[1],p:X(R.lug(l[0]).lon,R.lug(l[0]).lat)}));
   if(e_(e.via===1?an_:e.a)){const z=mov?160:Math.min(380,w*.24);cajas.push([w-z,0,w,mov?84:150])}vis.forEach(v=>cajas.push([v.p[0]-10,v.p[1]-10,v.p[0]+10,v.p[1]+10]));g.globalAlpha=e.via===1?1:Math.min(1,ini*1.4);
   for(const v of vis){marca(v.p,v.s);rotulo(v.l.n.replace(/ de Santa Marta/,''),v.p,cajas,mov)}g.globalAlpha=1;
   ano(e.via===1?an_:e.a)}else ano('');
  if(osc>0){g.setTransform(dp,0,0,dp,0,0);g.fillStyle=`rgba(6,8,9,${osc})`;g.fillRect(0,0,w,h)}
  $('#tvN').textContent=`${i+1} de ${T.length}`;$('.tvm').classList.toggle('osc',osc>.6)}
 const FO=document.createElement('canvas'),fx=FO.getContext('2d',{alpha:false});let fk='';
 /* El fondo se dibuja aparte y solo se rehace si cambian la cámara o la marea. A escala del Gran Caribe la marea queda quieta. */
 function fondo(cam,ax,ay,k,mar,mov){const an=cam[2]>5,lla=quieto()||an,ky=[...cam,ax,ay,k,lla?0:mar.toFixed(3),w,h,dp].join();if(ky===fk)return;fk=ky;if(FO.width!==cv.width||FO.height!==cv.height){FO.width=cv.width;FO.height=cv.height}const g=fx;g.setTransform(dp,0,0,dp,0,0);g.fillStyle='#0b212b';g.fillRect(0,0,w,h);
  const vi=[cam[0]-ax/k/CO,cam[0]+(w-ax)/k/CO,cam[1]-(h-ay)/k,cam[1]+ay/k],NIV=cam[2]>5?[CC,CO2]:cabe(cajz,vi)?[CZ]:cabe(caja,vi)?(toca(cajz,vi)?[CO1,CZ]:[CO2]):[CC,CO1,CZ];const m=()=>g.setTransform(dp*k,0,0,dp*k,dp*(ax-cam[0]*CO*k),dp*(ay+cam[1]*k));
   const dos=q=>{for(const[P,C]of NIV){g.save();m();g.clip(C,'evenodd');q(P);g.restore()}};
   /* Líneas de agua, como en las cartas náuticas: suben y bajan con el desplazamiento */
   const N=mov?7:9,paso=mov?11:14,fase=lla?0:mar;g.lineJoin=an?'bevel':'round';
   dos(P=>{for(let n=N;n>=0;n--){const d=(n+fase)*paso*(1+n*.045);g.strokeStyle=`rgba(125,170,182,${(.62*(1-(n+fase)/(N+1))).toFixed(3)})`;g.lineWidth=2*d/k;g.stroke(P);g.strokeStyle='#0b212b';g.lineWidth=2*Math.max(0,d-1.25)/k;g.stroke(P)}});
   dos(P=>{g.strokeStyle='#d9b56f';g.lineWidth=2.6/k;g.stroke(P);g.fillStyle='#23241b';g.fill(P,'nonzero');g.strokeStyle='#23241b';g.lineWidth=.8/k;if(P!==CAR)g.stroke(P)});
   g.save();g.setTransform(dp,0,0,dp,0,0);const pt=g.createPattern(raya,'repeat');pt.setTransform(new DOMMatrix().translate((ax-cam[0]*CO*k)%9,(ay+cam[1]*k)%9));
   for(const[P,C]of NIV){g.save();m();g.clip(C,'evenodd');g.clip(P);g.setTransform(dp,0,0,dp,0,0);g.fillStyle=pt;g.globalAlpha=.75;g.fillRect(0,0,w,h);g.restore()}g.restore();
   if(cam[2]<6){g.save();m();g.strokeStyle='#a8cbd4';g.lineWidth=2/k;g.stroke(RIO);g.restore()}
 }
 const ano=t=>{const a=$('#tvA'),x=e_(t);if(a.textContent!==x)a.textContent=x},e_=t=>/^\d{4}$/.test(t||'')?t:'';
 function riel(X,L){const g=cx,P=[];for(let i=0;i<via.length;i++){if(ac[i]<=L)P.push(X(...via[i]));else{const u=(L-ac[i-1])/(ac[i]-ac[i-1]);P.push(X(mez(via[i-1][0],via[i][0],u),mez(via[i-1][1],via[i][1],u)));break}}
  const l=()=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p))};g.lineJoin='round';g.lineCap='butt';l();g.strokeStyle='#12130f';g.lineWidth=12;g.stroke();g.setLineDash([2.4,7]);l();g.strokeStyle='#e98670';g.lineWidth=11;g.stroke();g.setLineDash([]);l();g.strokeStyle='#e98670';g.lineWidth=2.6;g.stroke();
  const z=P.at(-1);if(L<ac.at(-1)-1e-6){g.fillStyle='#fff3da';g.beginPath();g.arc(z[0],z[1],6,0,7);g.fill()}}
 function ruta(a,b,s,q,inv){const g=cx,f=inv?-.2:.16,dx=b[0]-a[0],dy=b[1]-a[1],m=[(a[0]+b[0])/2-dy*f,(a[1]+b[1])/2+dx*f],n=50;g.beginPath();for(let i=0;i<=n*q;i++){const t=i/n,u=1-t;g[i?'lineTo':'moveTo'](u*u*a[0]+2*u*t*m[0]+t*t*b[0],u*u*a[1]+2*u*t*m[1]+t*t*b[1])}g.lineCap='round';g.strokeStyle='#0b212b';g.lineWidth=8;g.stroke();g.setLineDash(s==='hip'?[2,9]:[]);g.strokeStyle=s==='hip'?'#f0dcae':'#e98670';g.lineWidth=s==='hip'?4:3.2;g.stroke();g.setLineDash([])}
 function marca([x,y],s){const g=cx;g.lineWidth=2.4;g.beginPath();if(s==='hip'){g.moveTo(x,y-11);g.lineTo(x+11,y);g.lineTo(x,y+11);g.lineTo(x-11,y);g.closePath();g.fillStyle='#0d2a35';g.strokeStyle='#e8d5a8'}else if(s==='pend'){g.arc(x,y,8,0,7);g.fillStyle='#0d2a35';g.strokeStyle='#a8cbd4'}else if(s==='aprox'){g.setLineDash([4,3]);g.arc(x,y,11,0,7);g.strokeStyle='#e98670';g.stroke();g.setLineDash([]);g.beginPath();g.arc(x,y,4.5,0,7);g.fillStyle='#e98670'}else{g.arc(x,y,8,0,7);g.fillStyle='#e98670';g.strokeStyle='#f3e8d2'}g.fill();g.stroke();if(s==='pend'){g.beginPath();g.moveTo(x-3,y);g.lineTo(x+3,y);g.stroke()}}
 function rotulo(t,[x,y],C,mov){const g=cx,z=mov?17:21;g.font=`500 ${z}px Newsreader,Georgia,serif`;const a=g.measureText(t).width;for(const[q,tx,ty]of[[[x+16,y-z*.6,x+18+a,y+z*.6],x+16,y+z*.33],[[x-18-a,y-z*.6,x-14,y+z*.6],x-16-a,y+z*.33],[[x-a/2,y+13,x+a/2,y+13+z*1.2],x-a/2,y+13+z*.85],[[x-a/2,y-15-z*1.1,x+a/2,y-13],x-a/2,y-17]])if(q[0]>4&&q[2]<w-4&&C.every(c=>q[2]<c[0]||q[0]>c[2]||q[3]<c[1]||q[1]>c[3])){C.push(q);g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#0b212b';g.strokeText(t,tx,ty);g.fillStyle='#f3e8d2';g.fillText(t,tx,ty);return}}
 const pide=()=>{if(!raf&&viva)raf=requestAnimationFrame(pinta)};
 const va=n=>{const e=EL[Math.max(0,Math.min(T.length-1,n))];const r=e.getBoundingClientRect();window.scrollTo({top:scrollY+r.top+r.height*.5-innerHeight*.5,behavior:quieto()?'instant':'smooth'})};
 const cl=e=>{const b=e.target.closest('[data-tv]');if(b)va(lugar()[0]+ +b.dataset.tv)};
 const te=e=>{if($('#dlg').open||!$('#indice').hidden||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.altKey||e.metaKey||e.ctrlKey)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();va(lugar()[0]+(e.key==='ArrowRight'?1:-1))}};
 addEventListener('scroll',pide,{passive:true});document.addEventListener('keydown',te);$('#tv').addEventListener('click',cl);const ro=new ResizeObserver(mide);ro.observe(cv);mide();document.fonts?.ready.then(()=>{ult='';pide()});
 if(ini)requestAnimationFrame(()=>{const r=EL[ini-1]?.getBoundingClientRect();if(r)scrollTo({top:scrollY+r.top+r.height*.5-innerHeight*.5,behavior:'instant'})});
 return{fin(){viva=false;removeEventListener('scroll',pide);document.removeEventListener('keydown',te);ro.disconnect()}}}
/* Franja de la portada: el mismo mapa, quieto, con la red de 1924 */
function portadaMapa(cv){if(!cv)return{fin(){}};const g=cv.getContext('2d'),CO=Math.cos(12*Math.PI/180);const pin=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5),w=r.width,h=r.height,mv=w<760;cv.width=w*d;cv.height=h*d;g.setTransform(d,0,0,d,0,0);const c=mv?[-75.6,14.6,13]:[-74.5,14.6,25],k=w/(c[2]*CO),ax=mv?w*.5:w*.66,ay=mv?h*.34:h*.5,X=p=>[ax+(p[0]-c[0])*CO*k,ay-(p[1]-c[1])*k];g.fillStyle='#0b212b';g.fillRect(0,0,w,h);const P=new Path2D;const lm=Math.min(...GEO.carib.flat().map(p=>p[1])),lo=Math.min(...GEO.carib.flat().map(p=>p[0])),lx=Math.max(...GEO.carib.flat().map(p=>p[0]));for(const q of GEO.carib){q.forEach((p,i)=>P[i?'lineTo':'moveTo'](...X([p[0]<=lo+.002?p[0]-40:p[0]>=lx-.002?p[0]+40:p[0],p[1]<=lm+.002?p[1]-40:p[1]])));P.closePath()}g.lineJoin='round';for(let n=13;n>=0;n--){const l=(n+.6)*12;g.strokeStyle=`rgba(125,170,182,${.6*(1-n/14)})`;g.lineWidth=2*l;g.stroke(P);g.strokeStyle='#0b212b';g.lineWidth=2*l-2.5;g.stroke(P)}g.strokeStyle='#d9b56f';g.lineWidth=2.4;g.stroke(P);g.fillStyle='#23241b';g.fill(P);g.save();g.clip(P);g.strokeStyle='#8a7644';g.lineWidth=.9;g.globalAlpha=.8;g.beginPath();for(let x=-h;x<w+h;x+=9){g.moveTo(x,h);g.lineTo(x+h,0)}g.stroke();g.restore();
 for(const[a,b]of D.travesia[0].r){const p=X([R.lug(a).lon,R.lug(a).lat]),q=X([R.lug(b).lon,R.lug(b).lat]),m=[(p[0]+q[0])/2-(q[1]-p[1])*.16,(p[1]+q[1])/2+(q[0]-p[0])*.16];g.beginPath();g.moveTo(...p);g.quadraticCurveTo(...m,...q);g.strokeStyle='#0b212b';g.lineWidth=8;g.stroke();g.strokeStyle='#e98670';g.lineWidth=3.2;g.stroke()}for(const[i]of D.travesia[0].l){const p=X([R.lug(i).lon,R.lug(i).lat]);g.beginPath();g.arc(...p,6.5,0,7);g.fillStyle='#e98670';g.fill();g.strokeStyle='#f3e8d2';g.lineWidth=2;g.stroke()}};const ro=new ResizeObserver(pin);ro.observe(cv);return{fin(){ro.disconnect()}}}
