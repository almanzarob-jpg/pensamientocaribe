/* Cine de orilla · capa de la filmoteca crítica (medios/cine-caribe.html y -en.html).
   Ancla cada película en la orilla que filma, separada del país de producción, y monta
   tres vistas sobre el catálogo: el mar de orillas, los contraplanos y las mareas.
   Los lugares son los del atlas «Con el agua de por medio»; los contraplanos y los
   títulos de obras del atlas se generan desde medios/data/ con scripts/generar-filmoteca.py.
   No modifica el catálogo: lo lee cuando la página llama a ORILLA.montar(CATALOGO). */
(function(){
'use strict';
const LUG = {"cuba": [22.4, -79.9, "Cuba"], "jamaica": [18.1, -77.3, "Jamaica"], "haiti": [19, -72.3, "Haití"], "curazao": [12.2, -69, "Curaçao"], "puertorico": [18.2, -66.5, "Puerto Rico"], "martinica": [14.6, -61, "Martinica"], "guadalupe": [16.2, -61.5, "Guadalupe"], "barbados": [13.1, -59.6, "Barbados"], "suriname": [4.9, -56, "Suriname"], "guyana": [5.8, -58.9, "Guyana"], "cartagena": [10.4, -75.5, "Cartagena"], "santamarta": [11.2, -74.2, "Santa Marta"], "palenque": [10.1, -75.2, "Palenque"], "nola": [29.95, -90.1, "Nueva Orleans"], "veracruz": [19.2, -96.1, "Veracruz"], "trinidad": [10.6, -61.2, "Trinidad"], "dominica": [15.4, -61.4, "Dominica"], "stjohn": [18.3, -64.7, "St. John"], "dominicana": [18.7, -70.2, "Rep. Dominicana"], "belize": [17.2, -88.5, "Belice"], "nevis": [17.15, -62.58, "Nevis"], "costachica": [16.5, -98.4, "Costa Chica"], "barranquilla": [10.96, -74.8, "Barranquilla"], "guajira": [11.5, -72.9, "La Guajira"], "sanandres": [12.58, -81.7, "San Andrés"], "antigua": [17.1, -61.8, "Antigua"], "bluefields": [12.01, -83.76, "Bluefields"], "panama": [9.36, -79.9, "Panamá"], "costarica": [9.99, -83.03, "Limón"], "granada": [12.12, -61.68, "Granada"], "honduras": [15.78, -87.46, "Tela · costa norte de Honduras"], "barlovento": [10.33, -66.05, "Barlovento · costa de Miranda"], "araya": [10.6, -64.2, "Araya"], "caracas": [10.5, -66.92, "Caracas"], "valledupar": [10.46, -73.25, "Valledupar"]};
const CP = [{"a": "cpc-019", "b": "cpc-022", "t": {"es": "Irse o quedarse sonando", "en": "Leaving, or staying to make it sound"}, "p": {"es": "Marímbula sale de Palenque a buscar África y Senegal le niega la entrada; Chi ma nkongo se queda y oye lo africano en el tambor de Batata. ¿Dónde vive la memoria del cimarronaje: en el regreso al origen o en lo que se hizo aquí con el despojo?", "en": "Marímbula leaves Palenque in search of Africa and Senegal refuses it entry; Chi ma nkongo stays and hears Africa in Batata's drum. Where does the memory of marronage live: in the return to an origin, or in what was made here out of dispossession?"}}, {"a": "cpc-053", "b": "cpc-009", "t": {"es": "La plantación después de la plantación", "en": "The plantation after the plantation"}, "p": {"es": "Un ingenio habanero de 1790 y un cañaveral martiniqués de los años treinta, ochenta años después de la abolición. ¿Qué cambia y qué permanece cuando el látigo se vuelve salario?", "en": "A Havana sugar mill in the 1790s and a Martinican cane field in the 1930s, eighty years after abolition. What changes, and what remains, when the whip becomes a wage?"}}, {"a": "cpc-054", "b": "cpc-006", "t": {"es": "Romper el relato desde adentro", "en": "Breaking the story from within"}, "p": {"es": "Giral desmonta la novela abolicionista; Sara Gómez desarma el relato de la revolución. Las dos mezclan ficción y documento. ¿Qué puede decir esa mezcla sobre la negrura que la ficción sola o el documental solo callan?", "en": "Giral takes apart the abolitionist novel; Sara Gómez takes apart the story of the revolution. Both mix fiction and document. What can that mixture say about Blackness that fiction alone or documentary alone leaves unsaid?"}}, {"a": "cpc-055", "b": "cpc-011", "t": {"es": "Sal y barro", "en": "Salt and clay"}, "p": {"es": "Las salineras de Araya y los chircaleros de Bogotá: dos oficios de la materia filmados con trece años de distancia. ¿Es la misma figura de Juan Albañil, el que sostiene lo que no habita, en la orilla y en la cordillera?", "en": "The salt workers of Araya and the brickmakers of Bogotá: two trades of matter filmed thirteen years apart. Is it the same figure of Juan Albañil, the one who holds up what he does not inhabit, on the shore and in the mountains?"}}, {"a": "cpc-020", "b": "cpc-059", "t": {"es": "Volver a la isla, en otra lengua", "en": "Coming home to the island, in another language"}, "p": {"es": "Providencia en criollo raizal y Paramaribo en sranan y sarnami: dos regresos a casa donde la lengua del Estado no es la de la familia. ¿Qué hace el cine cuando filma en la lengua que la nación no oficializa?", "en": "Providencia in Raizal Creole and Paramaribo in Sranan and Sarnami: two homecomings where the language of the state is not the language of the family. What does cinema do when it films in the language the nation does not make official?"}}, {"a": "cpc-058", "b": "cpc-021", "t": {"es": "¿Quién decide sobre el cuerpo?", "en": "Who decides over the body?"}, "p": {"es": "La esterilización dictada por la política poblacional colonial en Puerto Rico y el encierro ritual de una niña wayúu en La Guajira. Ponerlas juntas incomoda a propósito: ¿con qué criterio distinguimos la imposición estatal del rito propio sin repetir la mirada del colonizador?", "en": "Sterilization dictated by colonial population policy in Puerto Rico and the ritual seclusion of a Wayuu girl in La Guajira. Placing them together is deliberately uncomfortable: by what criterion do we tell state imposition from one's own rite without repeating the colonizer's gaze?"}}, {"a": "cpc-060", "b": "cpc-018", "t": {"es": "El extranjero interno", "en": "The internal foreigner"}, "p": {"es": "Un haitiano en Santo Domingo y un afrocolombiano del Pacífico en Bogotá. ¿Funciona la ciudad como dispositivo de blanquitud incluso cuando sus habitantes no son blancos?", "en": "A Haitian in Santo Domingo and an Afro-Colombian from the Pacific in Bogotá. Does the city work as an apparatus of whiteness even when its inhabitants are not white?"}}, {"a": "cpc-056", "b": "cpc-057", "t": {"es": "El forajido como relato nacional", "en": "The outlaw as national story"}, "p": {"es": "Kingston 1972 y Puerto España 1974, una década después de las dos independencias: ambos largos eligen como héroe a un fuera de la ley, uno afrojamaiquino, otro indotrinitense. ¿Por qué la independencia se narró desde el margen y no desde el palacio?", "en": "Kingston 1972 and Port of Spain 1974, a decade after the two independences: both features choose an outlaw as hero, one Afro-Jamaican, the other Indo-Trinidadian. Why was independence told from the margins and not from the palace?"}}, {"a": "cpc-061", "b": "cpc-062", "t": {"es": "Cuando llega el gringo", "en": "When the gringo arrives"}, "p": {"es": "En 1954 el Grupo de Barranquilla se ríe del agente que busca langostas radiactivas; en 2018 la bonanza marimbera deshace a una familia wayúu. ¿Qué pasó entre la ironía y la tragedia en la relación de la costa con el comprador que viene de fuera?", "en": "In 1954 the Barranquilla Group laughs at the agent hunting radioactive lobsters; in 2018 the marijuana bonanza undoes a Wayuu family. What happened between irony and tragedy in the coast's relation to the buyer who comes from outside?"}}, {"a": "cpc-027", "b": "cpc-023", "t": {"es": "La Habana, de fuera y de dentro", "en": "Havana, from outside and from within"}, "p": {"es": "En 1964 una cámara soviética hace hablar a la isla en primera persona; cuatro años después Gutiérrez Alea pone la voz en un burgués que se queda y desconfía. ¿Cuál de las dos miradas es más extranjera?", "en": "In 1964 a Soviet camera makes the island speak in the first person; four years later Gutiérrez Alea gives the voice to a bourgeois who stays and distrusts. Which of the two gazes is more foreign?"}}, {"a": "cpc-034", "b": "cpc-030", "t": {"es": "La ayuda que endeuda", "en": "Aid that indebts"}, "p": {"es": "El FMI en Jamaica y la reconstrucción de Haití después de 2010. ¿Qué tienen en común el préstamo y la donación cuando ambos deciden desde fuera qué necesita una isla?", "en": "The IMF in Jamaica and the rebuilding of Haiti after 2010. What do the loan and the donation share when both decide from outside what an island needs?"}}, {"a": "cpc-041", "b": "cpc-043", "t": {"es": "Juzgar la rebelión", "en": "Judging the rebellion"}, "p": {"es": "Curaçao en 1795 y Guadalupe en 1802: dos alzamientos contra el orden esclavista, uno narrado como épica y otro como proceso judicial. ¿Quién tiene derecho a juzgar una revuelta, y con qué ley?", "en": "Curaçao in 1795 and Guadeloupe in 1802: two uprisings against the slave order, one told as epic and the other as a trial. Who has the right to judge a revolt, and under what law?"}}, {"a": "cpc-037", "b": "cpc-004", "t": {"es": "Londres, segunda orilla", "en": "London, a second shore"}, "p": {"es": "La primera ficción de un director negro en Gran Bretaña y el ensayo del Black Audio Film Collective, con diez años de distancia. ¿Cambia la diáspora cuando deja de pedir permiso para narrarse y empieza a montar su propio archivo?", "en": "The first fiction feature by a Black director in Britain and the essay film of the Black Audio Film Collective, ten years apart. Does the diaspora change when it stops asking permission to tell itself and starts assembling its own archive?"}}, {"a": "cpc-013", "b": "cpc-005", "t": {"es": "El derecho a la opacidad", "en": "The right to opacity"}, "p": {"es": "La cámara de Maya Deren entra a la posesión vodú; Glissant defiende el derecho a no ser transparente. ¿Hasta dónde puede mirar el cine etnográfico sin convertir la ceremonia en espectáculo?", "en": "Maya Deren's camera enters Vodou possession; Glissant defends the right not to be transparent. How far can ethnographic cinema look without turning the ceremony into spectacle?"}}];
const OBRAS_ATLAS = {"andersonblackindigenous": "Mark Anderson, Black and Indigenous: Garifuna Activism and Consumer Culture in Honduras", "bahadurcoolie": "Gaiutra Bahadur, Coolie Woman: The Odyssey of Indenture", "benitez": "Antonio Benítez Rojo, La isla que se repite: el Caribe y la perspectiva posmoderna", "cesaire": "Aimé Césaire, Discurso sobre el colonialismo", "cesairedogs": "Aimé Césaire (Alex Gil, ed. y trad.), Et les chiens se taisaient (…And the Dogs Were Silent)", "cesairetoussaint": "Aimé Césaire, Toussaint Louverture: la Révolution française et le problème colonial", "conniffcanal": "Michael L. Conniff, Black Labor on a White Canal: Panama, 1904-1981", "coopersoundclash": "Carolyn Cooper, Sound Clash: Jamaican Dancehall Culture at Large", "corinealdipanama": "Kaysha Corinealdi, Panama in Black: Afro-Caribbean World Making in the Twentieth Century", "cosgrovegarifuna": "Cosgrove, Idiáquez, Bent & Gorvetzian, Surviving the Americas: Garifuna Persistence from Nicaragua to New York City", "escalante": "Aquiles Escalante, El Palenque de San Basilio", "fanon": "Frantz Fanon, Piel negra, máscaras blancas", "fanoncondenados": "Frantz Fanon, Los condenados de la tierra", "floresvillalobos": "Joan Flores-Villalobos, The Silver Women: How Black Women's Labor Made the Panama Canal", "friedemanncrossmangombe": "Nina S. de Friedemann y Richard Cross, Ma Ngombe: guerreros y ganaderos en Palenque", "friedemannlengua": "Carlos Patiño Rosselli & Nina S. de Friedemann, Lengua y sociedad en el Palenque de San Basilio", "glissant": "Édouard Glissant, Poétique de la Relation", "glissantdiscours": "Édouard Glissant, Le Discours antillais", "grenaderevolution": "Wendy C. Grenade (ed.), The Grenada Revolution: Reflections and Lessons", "hallidentidaddiaspora": "Stuart Hall, Identidad cultural y diáspora (Cultural Identity and Diaspora)", "hallsingarantias": "Stuart Hall (Eduardo Restrepo, Catherine Walsh y Víctor Vich, eds.), Sin garantías: trayectorias y problemáticas en estudios culturales", "halltriangulo": "Stuart Hall (Kobena Mercer, ed.), El triángulo funesto: raza, etnia, nación", "kalefragments": "Madhavi Kale, Fragments of Empire: Capital, Slavery, and Indian Indentured Labor in the British Caribbean", "kincaidsmallplace": "Jamaica Kincaid, A Small Place", "kloostercuracao": "Wim Klooster y Gert Oostindie (eds.), Curaçao in the Age of Revolutions, 1795-1800", "lammingpleasures": "George Lamming, Los placeres del exilio (The Pleasures of Exile)", "morenofraginals": "Manuel Moreno Fraginals, El ingenio: complejo económico social cubano del azúcar", "niaahdancehall": "Sonjah Stanley Niaah, DanceHall: From Slave Ship to Ghetto", "ortiz": "Fernando Ortiz, Contrapunteo cubano del tabaco y el azúcar", "parsonssanandres": "James J. Parsons, San Andrés y Providencia: una geografía histórica de las islas colombianas del mar Caribe", "pricemars": "Jean Price-Mars, Ainsi parla l'oncle", "rodneygroundings": "Walter Rodney, The Groundings with My Brothers", "rupertcreolization": "Linda M. Rupert, Creolization and Contraband: Curaçao in the Early Modern Atlantic World", "trouillothaitistate": "Michel-Rolph Trouillot, Haiti: State Against Nation. The Origins and Legacy of Duvalierism", "trouillotsilencing": "Michel-Rolph Trouillot, Silenciando el pasado: el poder y la producción de la Historia", "wademusica": "Peter Wade, Música, raza y nación: música tropical en Colombia"};
const EN = (document.documentElement.lang||'es').slice(0,2)==='en';
const T = EN ? {
  circ:{orillas:'Caribbean shores',diaspora:'Caribbean diaspora',contracampo:'Reverse shot'},
  orilla:'Filmed shore', fuera:'Out of frame →', toca:'Tap a lit shore', sinPeli:'Shores without a film',
  sinUna:' · no film yet', contra:'Reverse shot', enContra:'In reverse shot with', puente:'Bridge to the atlas',
  dato:'About the data', marea:(a,b,c,d)=>`${a} of the ${b} films shot on Caribbean shores are earlier than 1980, and ${c} of them are later than 2000. Hover over a dot to see the film; click to open its record.`,
  lugar:{haiti:'Haiti',dominicana:'Dominican Rep.',martinica:'Martinique',guadalupe:'Guadeloupe',sanandres:'San Andrés and Providencia',
    granada:'Grenada',panama:'Panama',suriname:'Suriname',nola:'New Orleans',guajira:'La Guajira',costarica:'Limón',belize:'Belize',
    curazao:'Curaçao',puertorico:'Puerto Rico',honduras:'Tela'},
  fueraN:{'Londres':'London','Nueva York':'New York','Estados Unidos':'United States','África colonial':'Colonial Africa','Argelia':'Algeria',
    'Bogotá':'Bogotá','Cauca':'Cauca','Congo':'Congo','Vietnam':'Vietnam','Ghana · plantación':'Ghana · plantation','Birmingham':'Birmingham'}
} : {
  circ:{orillas:'Orillas del Caribe',diaspora:'Diáspora caribeña',contracampo:'Contracampo'},
  orilla:'Orilla filmada', fuera:'Fuera de cuadro →', toca:'Toca una orilla encendida', sinPeli:'Orillas sin película',
  sinUna:' · sin película', contra:'Contraplano', enContra:'En contraplano con', puente:'Puente al atlas',
  dato:'Sobre los datos', marea:(a,b,c,d)=>`${a} de las ${b} películas filmadas en orillas del Caribe son anteriores a 1980, y ${c} son posteriores a 2000. Pasa el cursor sobre un punto para ver la película; haz clic para abrir su ficha.`,
  lugar:{}, fueraN:{}
};
const ATLAS_URL = '../proyectos/con-el-agua-de-por-medio.html#';
const NS = 'http://www.w3.org/2000/svg';
const esc = s => String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tx = v => (v && typeof v==='object') ? (EN ? v.en : v.es) : v;
let O = [], byId = {};

function nombreLugar(k){ if(LUG[k]) return T.lugar[k] || LUG[k][2]; return T.fueraN[k] || k; }
function orillaDe(x){ return x && x.orilla ? nombreLugar(x.orilla) : ''; }
const dirs = x => (x.director||[]).join(', ');
function abrir(id){ if(typeof window.abrirFicha==='function') window.abrirFicha(id); }

/* ── planos generados: horizonte de mar determinado por el id de la obra. No son fotogramas. ── */
function semilla(str){let h=2166136261;for(const c of str)h=Math.imul(h^c.charCodeAt(0),16777619);
  return ()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return (h>>>0)/4294967296;};}
const PAL={orillas:{a:'#3a2a0c',b:'#0a0907',sol:'#c9a24d',mar:'#06141a',ola:'74,157,176'},
  diaspora:{a:'#13261a',b:'#060906',sol:'#8fc07f',mar:'#08130f',ola:'63,138,53'},
  contracampo:{a:'#1c1b17',b:'#080807',sol:'#d8d0bd',mar:'#0b0c0b',ola:'185,176,159'}};
const LUZ={noche:{a:'#0c1b22',b:'#03070a',sol:'#f2ead8',mar:'#04101a'},alba:{a:'#4a2a12',b:'#140f0a',sol:'#f07a16',mar:'#0a1418'}};
function plano(id,circ,w,h){w=w||320;h=h||200;const r=semilla(id);let p=Object.assign({},PAL[circ]||PAL.orillas);const g='p'+id.replace(/\W/g,'')+w;
  const m=r(); if(m<.3)Object.assign(p,LUZ.noche,{ola:'188,220,236'}); else if(m<.5&&circ==='orillas')Object.assign(p,LUZ.alba);
  const hz=h*(0.36+r()*0.14), sr=h*(0.05+r()*0.09), sx=w*(0.18+r()*0.64), sy=hz-sr*(r()*1.5-0.35);
  let olas='';const n=6+Math.floor(r()*5);
  for(let i=0;i<n;i++){const t=(i+1)/(n+1), y=hz+(h-hz)*Math.pow(t,1.35), amp=0.6+t*3.2, L=14+t*46+r()*10;
    let d=`M${-L*2} ${y.toFixed(1)}`;for(let X=-L*2;X<=w+L*2;X+=L)d+=` q${(L/4).toFixed(1)} ${(-amp).toFixed(1)} ${(L/2).toFixed(1)} 0 t${(L/2).toFixed(1)} 0`;
    olas+=`<path d="${d}" stroke="rgba(${p.ola},${(0.42-t*0.3).toFixed(2)})" stroke-width="${(0.6+t*1.1).toFixed(2)}" fill="none"/>`;}
  let refl='';for(let i=0;i<11;i++){const y=hz+3+i*((h-hz)/12)*(1+i*0.05), ww=sr*(1.7-i*0.07)*(0.5+r()*0.7);
    refl+=`<rect x="${(sx-ww/2).toFixed(1)}" y="${y.toFixed(1)}" width="${ww.toFixed(1)}" height="${(1+i*0.15).toFixed(1)}" fill="${p.sol}" opacity="${Math.max(.04,0.5-i*0.042).toFixed(2)}"/>`;}
  const nubes=Array.from({length:3},()=>{const y=hz*(0.2+r()*0.55),x=r()*w,l=w*(0.15+r()*0.3);return `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${l.toFixed(0)}" height="1" fill="${p.sol}" opacity=".18"/>`;}).join('');
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>
  <linearGradient id="${g}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.b}"/><stop offset="1" stop-color="${p.a}"/></linearGradient>
  <radialGradient id="${g}h"><stop offset="0" stop-color="${p.sol}" stop-opacity=".5"/><stop offset="1" stop-color="${p.sol}" stop-opacity="0"/></radialGradient>
  <radialGradient id="${g}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient></defs>
  <rect width="${w}" height="${hz.toFixed(1)}" fill="url(#${g}c)"/>${nubes}
  <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${(sr*3.6).toFixed(1)}" fill="url(#${g}h)"/>
  <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${sr.toFixed(1)}" fill="${p.sol}"/>
  <rect y="${hz.toFixed(1)}" width="${w}" height="${(h-hz).toFixed(1)}" fill="${p.mar}"/>
  <line x1="0" x2="${w}" y1="${hz.toFixed(1)}" y2="${hz.toFixed(1)}" stroke="${p.sol}" stroke-opacity=".4" stroke-width=".8"/>
  <g class="olas">${olas}</g>${refl}<rect width="${w}" height="${h}" fill="url(#${g}v)"/></svg>`;}

/* ── mar de orillas ── */
const W=1000,H=620, LON0=-99, LON1=-53, LAT0=3, LAT1=30;
const px=lon=>((lon-LON0)/(LON1-LON0))*(W-140)+10, py=lat=>H-((lat-LAT0)/(LAT1-LAT0))*(H-30)-15;
const LABEL_IZQ=new Set(['cartagena','palenque','barranquilla','sanandres','veracruz','costarica','bluefields','panama','belize','honduras','nola','valledupar','caracas']);
const OFF={barranquilla:[-9,-1,'end'],palenque:[-9,12,'end'],santamarta:[-4,-11,'end'],guajira:[9,-2,'start'],valledupar:[6,-7,'start'],
  araya:[0,-12,'middle'],caracas:[0,17,'middle'],panama:[-9,15,'end'],honduras:[9,4,'start'],trinidad:[9,12,'start'],martinica:[10,4,'start'],haiti:[0,-13,'middle'],dominicana:[0,19,'middle'],
  puertorico:[9,4,'start'],jamaica:[-10,4,'end'],sanandres:[-10,4,'end'],suriname:[-10,4,'end'],cuba:[0,-16,'middle'],granada:[9,4,'start'],
  curazao:[0,-11,'middle'],guadalupe:[9,4,'start'],guyana:[-10,4,'end']};
let porLugar={}, porFuera={}, pts={}, gArcos=null;
function mar(){
  const svg=document.getElementById('orMapa'); if(!svg) return;
  svg.innerHTML='';
  const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e;};
  [10,15,20,25].forEach(l=>{el('line',{x1:0,x2:W-132,y1:py(l),y2:py(l),class:'paralelo'});
    const t=el('text',{x:14,y:py(l)-5,class:'paralelo-t'});t.textContent=l+'° N';});
  for(let i=0;i<26;i++){const y=20+i*23, L=60+(i%5)*14; let d=`M-60 ${y}`; for(let X=-60;X<W;X+=L)d+=` q${L/4} -2 ${L/2} 0 t${L/2} 0`;
    el('path',{d,class:'ola-fondo'});}
  gArcos=el('g',{});
  porLugar={}; porFuera={}; pts={};
  O.forEach(x=>{ if(!x.orilla) return; if(x.circulo==='orillas'&&LUG[x.orilla])(porLugar[x.orilla]=porLugar[x.orilla]||[]).push(x);
    else (porFuera[x.orilla]=porFuera[x.orilla]||[]).push(x); });
  Object.entries(LUG).forEach(([k,v])=>{
    const n=(porLugar[k]||[]).length, x=px(v[1]), y=py(v[0]); pts[k]=[x,y];
    const g=el('g',{class:'punto'+(n?'':' vacia'),'data-l':k});
    if(n){g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',nombreLugar(k)+' · '+n);
      el('circle',{cx:x,cy:y,r:10+n*5,class:'halo'},g);const o=el('circle',{cx:x,cy:y,r:10+n*5,class:'onda'},g);o.style.animationDelay=(Math.abs(v[1])%4.5).toFixed(2)+'s';}
    el('circle',{cx:x,cy:y,r:n?3.5+n*1.1:3,class:'nuc'},g);
    if(n){const o=OFF[k]||(LABEL_IZQ.has(k)?[-9,4,'end']:[9,4,'start']);
      const t=el('text',{x:x+o[0],y:y+o[1],'text-anchor':o[2]},g); t.textContent=nombreLugar(k)+' · '+n;}
    const tt=el('title',{},g); tt.textContent=nombreLugar(k)+(n?'':T.sinUna);
    if(n){g.addEventListener('click',()=>verLugar(k));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();verLugar(k);}});}
  });
  const fuera=document.getElementById('orFuera');
  fuera.innerHTML='<div class="mono">'+T.fuera+'</div>'+Object.entries(porFuera).sort((a,b)=>b[1].length-a[1].length)
    .map(([k,v])=>`<button type="button" data-f="${esc(k)}" class="${v[0].circulo}">${esc(nombreLugar(k))} <b>${v.length}</b></button>`).join('');
  panelInicial();
}
function lista(arr){return '<ul>'+arr.slice().sort((a,b)=>a.anio-b.anio).map(x=>`<li><button type="button" data-o="${x.id}"><span class="t">${esc(x.titulo)}</span><span class="m">${esc(dirs(x))} · ${x.anio}</span></button></li>`).join('')+'</ul>';}
function marcar(k){document.querySelectorAll('#orMapa .punto').forEach(p=>p.classList.toggle('on',p.dataset.l===k));
  document.querySelectorAll('#orFuera button').forEach(b=>b.classList.toggle('on',b.dataset.f===k));}
function arcosDe(ids){ if(!gArcos) return; gArcos.innerHTML='';
  CP.forEach(c=>{const a=byId[c.a],b=byId[c.b]; if(!a||!b||(!ids.includes(c.a)&&!ids.includes(c.b)))return;
    const pa=pts[a.orilla],pb=pts[b.orilla]; if(!pa||!pb||a.orilla===b.orilla)return;
    const mx=(pa[0]+pb[0])/2, my=Math.min(pa[1],pb[1])-60;
    const p=document.createElementNS(NS,'path');p.setAttribute('d',`M${pa[0]},${pa[1]} Q${mx},${my} ${pb[0]},${pb[1]}`);p.setAttribute('class','arco');
    gArcos.appendChild(p); requestAnimationFrame(()=>p.classList.add('on'));});}
function verLugar(k){marcar(k);const arr=porLugar[k]||[];
  document.getElementById('orPanel').innerHTML=`<p class="mono">${T.orilla}</p><h3>${esc(nombreLugar(k))}</h3>`+lista(arr);
  arcosDe(arr.map(x=>x.id));}
function verFuera(k){marcar(k);const arr=porFuera[k]||[];
  document.getElementById('orPanel').innerHTML=`<p class="mono">${esc(T.circ[arr[0].circulo])}</p><h3>${esc(nombreLugar(k))}</h3>`+lista(arr); if(gArcos) gArcos.innerHTML='';}
function panelInicial(){const vac=Object.keys(LUG).filter(k=>!(porLugar[k]||[]).length);
  document.getElementById('orPanel').innerHTML=`<p class="mono">${T.toca}</p><h3>${T.sinPeli}</h3>
  <p class="vacio">${vac.map(k=>esc(nombreLugar(k))).join(', ')}.</p>`;}

/* ── contraplanos ── */
function contraplanos(){
  const host=document.getElementById('orContras'); if(!host) return;
  host.innerHTML=CP.map((c,i)=>{const a=byId[c.a],b=byId[c.b]; if(!a||!b) return '';
    const lado=(x,cl)=>`<button type="button" class="lado ${cl}" data-o="${x.id}"><div class="mini">${plano(x.id,x.circulo,420,180)}</div><span class="y">${x.anio}</span><h3>${esc(x.titulo)}</h3><span class="m">${esc(dirs(x))} · ${esc(orillaDe(x))}</span></button>`;
    return `<article class="contra" id="contraplano-${String(i+1).padStart(2,'0')}">${lado(a,'a')}<div class="corte"><span>${T.contra} ${String(i+1).padStart(2,'0')}</span></div>${lado(b,'b')}
    <div class="preg"><h4>${esc(tx(c.t))}</h4><p>${esc(tx(c.p))}</p></div></article>`;}).join('');
}

/* ── mareas ── */
function mareas(){
  const s=document.getElementById('orTl'); if(!s) return; s.innerHTML='';
  const Y0=1950, Y1=2026, X=y=>40+(y-Y0)/(Y1-Y0)*920, MID=125;
  const e=(t,a)=>{const n=document.createElementNS(NS,t);for(const k in a)n.setAttribute(k,a[k]);s.appendChild(n);return n;};
  const defs=e('defs',{});defs.innerHTML='<linearGradient id="orMareaA" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c9a24d" stop-opacity=".35"/><stop offset="1" stop-color="#c9a24d" stop-opacity="0"/></linearGradient><linearGradient id="orMareaB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a9db0" stop-opacity=".28"/><stop offset="1" stop-color="#4a9db0" stop-opacity="0"/></linearGradient>';
  const bins=[];for(let y=1950;y<=2025;y+=5)bins.push(y);
  const curva=(sel,dir)=>{const p=bins.map(b=>[X(b+2.5),MID-dir*O.filter(sel).filter(x=>x.anio>=b&&x.anio<b+5).length*13]);
    let d=`M${X(1950)} ${MID} L${p[0][0]} ${p[0][1]}`;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],mx=(a[0]+b[0])/2;d+=` C${mx} ${a[1]} ${mx} ${b[1]} ${b[0]} ${b[1]}`;}
    return d+` L${X(2026)} ${MID} Z`;};
  e('path',{d:curva(x=>x.circulo==='orillas',1),class:'area-a'});
  e('path',{d:curva(x=>x.circulo!=='orillas',-1),class:'area-b'});
  e('line',{x1:30,x2:970,y1:MID,y2:MID,class:'eje'});
  for(let d=1950;d<=2020;d+=10){e('line',{x1:X(d),x2:X(d),y1:MID-4,y2:MID+4,class:'eje'});const t=e('text',{x:X(d),y:MID+22,'text-anchor':'middle',class:'dec'});t.textContent=d;}
  const pila={};
  O.filter(x=>x.circulo).slice().sort((a,b)=>a.anio-b.anio).forEach(x=>{const arriba=x.circulo==='orillas';const k=(arriba?'a':'b')+Math.round(x.anio/3);
    pila[k]=(pila[k]||0)+1;const dy=(pila[k]-1)*13+16;const cy=arriba?MID-dy:MID+dy+20;
    const g=e('g',{class:'film',tabindex:0,role:'button','aria-label':`${x.titulo} (${x.anio})`});
    const c=document.createElementNS(NS,'circle');c.setAttribute('cx',X(x.anio));c.setAttribute('cy',cy);c.setAttribute('r',5.5);
    c.setAttribute('fill',x.circulo==='contracampo'?'none':(arriba?'#c9a24d':'#3f8a35'));
    c.setAttribute('stroke',x.circulo==='contracampo'?'#b9b09f':'none');
    g.appendChild(c);const tt=document.createElementNS(NS,'title');tt.textContent=`${x.titulo} (${x.anio}) · ${orillaDe(x)}`;g.appendChild(tt);
    g.addEventListener('click',()=>abrir(x.id));g.addEventListener('keydown',ev=>{if(ev.key==='Enter'){abrir(x.id);}});});
  const or=O.filter(x=>x.circulo==='orillas');
  const nota=document.getElementById('orNotaMarea');
  if(nota) nota.textContent=T.marea(or.filter(x=>x.anio<1980).length, or.length, or.filter(x=>x.anio>2000).length);
}

/* ── piezas para la ficha y la tarjeta del catálogo ── */
function fichaExtra(x){
  if(!x) return '';
  let h='';
  if(x.orilla) h+=`<p class="or-orilla"><span class="or-dot ${esc(x.circulo)}"></span>${esc(T.circ[x.circulo]||'')} · <b>${esc(orillaDe(x))}</b></p>`;
  const cps=CP.map((c,i)=>[c,i]).filter(([c])=>c.a===x.id||c.b===x.id);
  if(cps.length) h+=`<div class="or-caja"><b>${T.enContra}</b>`+cps.map(([c,i])=>{const o=byId[c.a===x.id?c.b:c.a]; return o?`<button type="button" class="or-enl" data-or-abrir="${o.id}">${esc(o.titulo)} (${o.anio}) · <i>${esc(tx(c.t))}</i></button>`:'';}).join('')+'</div>';
  const pu=(x.puentes_atlas||[]).filter(p=>OBRAS_ATLAS[p]);
  if(pu.length) h+=`<div class="or-caja"><b>${T.puente}</b>`+pu.map(p=>`<a href="${ATLAS_URL+encodeURIComponent(p)}">${esc(OBRAS_ATLAS[p])} &nearr;</a>`).join('')+'</div>';
  if(x.nota_dato) h+=`<div class="or-caja or-dato"><b>${T.dato}</b><p>${esc(x.nota_dato)}</p></div>`;
  return h;
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-or-abrir]'); if(a){ e.preventDefault(); abrir(a.dataset.orAbrir); return; }
  const o=e.target.closest('#orPanel [data-o], #orContras [data-o]'); if(o){ abrir(o.dataset.o); return; }
  const f=e.target.closest('#orFuera [data-f]'); if(f){ verFuera(f.dataset.f); }
});

function montar(catalogo){
  O = Array.isArray(catalogo) ? catalogo : []; byId = Object.fromEntries(O.map(x=>[x.id,x]));
  try{ mar(); contraplanos(); mareas(); }catch(err){ if(window.console) console.warn('Cine de orilla:', err); }
}
window.ORILLA = { montar, fichaExtra, orillaDe, circulos:T.circ,
  stats:()=>({caribe:O.filter(x=>x.circulo==='orillas').length, orillas:new Set(O.filter(x=>x.circulo==='orillas'&&LUG[x.orilla]).map(x=>x.orilla)).size, contraplanos:CP.length}) };
})();
