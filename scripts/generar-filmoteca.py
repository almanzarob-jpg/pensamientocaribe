"""Regenera, desde medios/data/catalogo.json y medios/data/contraplanos.json, todo lo que
las páginas de la filmoteca repiten: la copia incrustada del catálogo (CATALOGO_FALLBACK),
los datos estructurados JSON-LD, el número de obras en las metaetiquetas y los datos
de la capa «Cine de orilla» (medios/cine-orilla.js).

Uso desde la raíz del repositorio:  python3 scripts/generar-filmoteca.py
"""
import json, re, os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M=os.path.join(R,'medios')
cat=json.load(open(os.path.join(M,'data/catalogo.json')))
CP=json.load(open(os.path.join(M,'data/contraplanos.json')))
ATL=json.load(open(os.path.join(R,'data/agua-de-por-medio/datos-atlas.json')))
EXTRA=json.load(open(os.path.join(M,'data/orillas-extra.json')))

ids=[x['id'] for x in cat]; assert len(ids)==len(set(ids)), 'ids repetidos'
for c in CP: assert c['a'] in ids and c['b'] in ids, c

# lugares: los del atlas, más las orillas que la filmoteca suma
L={k:[v[0],v[1],v[2]] for k,v in ATL['lugares'].items() if v[0] is not None and 0<v[0]<32 and -100<v[1]<-50}
L.update(EXTRA)
for x in cat:
    if x.get('circulo')=='orillas': assert x['orilla'] in L, (x['id'],x['orilla'])
obras={o['id']:o['a']+', '+o['t'] for o in ATL['obras']}
need={p for x in cat for p in x.get('puentes_atlas',[])}
falta=need-set(obras); assert not falta, ('puentes sin obra en el atlas',falta)
A={p:obras[p] for p in sorted(need)}

js=os.path.join(M,'cine-orilla.js'); s=open(js).read()
def put(s,name,val):
    pat=re.compile(r'(const '+name+r' = ).*?(;\n)',re.S)
    assert pat.search(s), name
    return pat.sub(lambda m:m.group(1)+json.dumps(val,ensure_ascii=False)+m.group(2),s,count=1)
s=put(s,'LUG',L); s=put(s,'CP',CP); s=put(s,'OBRAS_ATLAS',A); open(js,'w').write(s)

GEN={'documental':'Documentary','cine_narrativo':'Fiction','cine_ensayo':'Essay film','etnografia_visual':'Visual ethnography','cortometraje':'Short','archivo':'Archival'}
def ld(x,pos):
    e={"@type":"Movie","position":pos,"name":x['titulo'],"url":"https://pensamientocaribe.org/medios/cine-caribe.html#"+x['id'],"identifier":x['id'],
       "director":[{"@type":"Person","name":d} for d in x['director']]}
    pa=[p for p in x['pais'] if p!='Por verificar']
    if pa: e["countryOfOrigin"]=[{"@type":"Country","name":p} for p in pa]
    if x.get('idioma_original') and x['idioma_original']!='Por verificar': e["inLanguage"]=x['idioma_original']
    e["genre"]=[GEN.get(g,g) for g in x['genero']]; e["abstract"]=x['nota_academica']; e["keywords"]=", ".join(x['categorias_cpc'])
    if x.get('titulo_original') and x['titulo_original']!=x['titulo']: e["alternateName"]=x['titulo_original']
    e["datePublished"]=str(x['anio'])
    if x.get('duracion_min'): e["duration"]=f"PT{x['duracion_min']}M"
    return e
U_ES='cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split()
D_ES={3:'treinta',4:'cuarenta',5:'cincuenta',6:'sesenta',7:'setenta',8:'ochenta',9:'noventa'}
U_EN='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
D_EN={2:'twenty',3:'thirty',4:'forty',5:'fifty',6:'sixty',7:'seventy',8:'eighty',9:'ninety'}
def es(n): return U_ES[n] if n<30 else D_ES[n//10]+('' if n%10==0 else ' y '+U_ES[n%10])
def en(n): return U_EN[n] if n<20 else D_EN[n//10]+('' if n%10==0 else '-'+U_EN[n%10])
n=len(cat)
for f,lang in (('cine-caribe.html','es'),('cine-caribe-en.html','en')):
    p=os.path.join(M,f); s=open(p).read()
    m=re.search(r'(<script type="application/ld\+json">)(.*?)(</script>)',s,re.S)
    J=json.loads(m.group(2)); J['mainEntity']['itemListElement']=[ld(x,i+1) for i,x in enumerate(cat)]; J['mainEntity']['numberOfItems']=n
    s=s[:m.start(2)]+json.dumps(J,ensure_ascii=False,separators=(',',':'))+s[m.end(2):]
    i=s.index('const CATALOGO_FALLBACK = ['); j=s.index('];\n',i)+2
    s=s[:i]+'const CATALOGO_FALLBACK = '+json.dumps(cat,ensure_ascii=False)+';'+s[j:]
    if lang=='es': s=re.sub(r'content="[A-ZÁÉÍÓÚ][a-záéíóú ]+ obras catalogadas',lambda _:'content="'+es(n).capitalize()+' obras catalogadas',s)
    else: s=re.sub(r'content="[A-Z][a-z\- ]+ works cataloged',lambda _:'content="'+en(n).capitalize()+' works cataloged',s)
    open(p,'w').write(s)
print(f'Filmoteca: {n} obras, {len(CP)} contraplanos, {len(L)} lugares, {len(A)} puentes al atlas; páginas al día.')
