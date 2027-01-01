"""Descarga los datos abiertos del relieve en la carpeta de trabajo. Uso: python3 datos-relieve.py   (numpy, Pillow, pyarrow, fsspec, aiohttp, shapely)
Además pide las teselas de Copernicus DEM GLO-30 (elevación y máscara de agua, WBM) que usa relieve.py."""
import pyarrow.parquet as pq,fsspec,re,urllib.request,concurrent.futures as cf,json,sys
from shapely import wkb
from shapely.geometry import mapping
B='https://overturemaps-us-west-2.s3.amazonaws.com/';R='release/2026-12-16.0/'
bx=(-75.3,10.2,-73.3,11.5)
def keys(p):return [B+k for k in re.findall(r'<Key>(.*?\.parquet)</Key>',urllib.request.urlopen(B+'?list-type=2&prefix='+p,timeout=30).read().decode())]
def hit(u):
    f=fsspec.open(u,block_size=2**20).open();P=pq.ParquetFile(f);m=P.metadata;out=[]
    idx={m.schema.column(i).path:i for i in range(m.num_columns)}
    for g in range(m.num_row_groups):
        rg=m.row_group(g);s=lambda c,a:getattr(rg.column(idx[c]).statistics,a)
        if s('bbox.xmin','min')<=bx[2] and s('bbox.xmax','max')>=bx[0] and s('bbox.ymin','min')<=bx[3] and s('bbox.ymax','max')>=bx[1]:out.append(g)
    return u,out,P
def main(theme,out,filt):
    K=keys(R+theme);F=[]
    with cf.ThreadPoolExecutor(16) as ex:H=[h for h in ex.map(hit,K) if h[1]]
    print(theme,len(K),[(h[0][-60:-40],h[1]) for h in H],flush=True)
    def rd(h):
        r=[]
        for g in h[1]:
            t=h[2].read_row_group(g,columns=[c for c in ['names','subtype','class','geometry','bbox','is_intermittent'] if c in h[2].schema_arrow.names]).to_pylist()
            for x in t:
                b=x['bbox']
                if b['xmin']<=bx[2] and b['xmax']>=bx[0] and b['ymin']<=bx[3] and b['ymax']>=bx[1] and filt(x):
                    r.append({'n':(x['names'] or {}).get('primary'),'s':x['subtype'],'c':x.get('class'),'g':mapping(wkb.loads(x['geometry']))})
        return r
    with cf.ThreadPoolExecutor(6) as ex:
        for r in ex.map(rd,H):F+=r
    json.dump(F,open(out,'w'));from collections import Counter;print(len(F),Counter((f['s'],f['c'],f['g']['type']) for f in F).most_common(20))
if __name__=='__main__':main('theme=base/type=water/','agua.json',lambda x:True)

import numpy as np,concurrent.futures as cf,io,math,urllib.request
from PIL import Image
def tile(z,x,y):
    for _ in range(4):
        try:return np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',timeout=30).read())).convert('RGB')).astype('f4')
        except Exception as e:er=e
    raise er
def baja(z,lo0,lo1,la0,la1,f):
    n=2**z;X=lambda lo:(lo+180)/360*n;Y=lambda la:(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n
    x0,x1,y0,y1=int(X(lo0)),int(X(lo1)),int(Y(la1)),int(Y(la0));A=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256),'f4')
    def g(t):
        x,y=t;a=tile(z,x,y);A[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    L=[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)];print(f,len(L),A.shape)
    with cf.ThreadPoolExecutor(24) as ex:list(ex.map(g,L))
    np.savez(f,a=A,z=z,x0=x0,y0=y0);print(f,A.min(),A.max())
baja(7,-102,-54,-6,30,'car.npz');baja(10,-78.2,-71.6,8.6,12.9,'cos.npz');baja(9,-79.4,-70.1,6.1,13.5,'cos9.npz')

import json,urllib.request
from shapely.geometry import shape,box
B='https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/';C=box(-101,-5,-55,29);P=[]
def add(f):
    for x in json.load(urllib.request.urlopen(B+f))['features']:
        g=shape(x['geometry'])
        if g.intersects(C):
            g=g.buffer(0).intersection(C)
            for q in getattr(g,'geoms',[g]):
                if q.geom_type=='Polygon':P.append([list(c) for c in q.exterior.coords])
add('ne_10m_land.geojson');add('ne_10m_minor_islands.geojson');json.dump(P,open('geo_ne.json','w'));print(len(P))
F=json.load(open('agua.json'));R=[]
pr={'Río Frio','Río Sevilla','Río Tucurinca','Río Aracataca','Río Fundación','Río Córdoba','Río Toribio','Río Gaira','Río Manzanares','Río Piedras','Río Guachaca','Río Buritaca','Río Don Diego','Río Palomino','Río Magdalena','Río Guatapurí','Quebrada de Aguja','Canal del Dique'}
for f in F:
    if f['g']['type']=='LineString' and f['s'] in('river','stream') and (f['s']=='river' or f['n']):R.append({'n':f['n'],'p':f['n'] in pr,'g':f['g']['coordinates']})
json.dump(R,open('rios.json','w'));print(len(R))

import os
def copernicus():
    C='https://copernicus-dem-30m.s3.amazonaws.com/'
    def una(u,f):
        try:urllib.request.urlretrieve(C+u,f)
        except Exception:os.path.exists(f) and os.remove(f)   # las casillas de mar abierto no existen
    J=[]
    for la in range(6,14):
        for lo in range(70,80):
            n=f'Copernicus_DSM_COG_10_N{la:02d}_00_W{lo:03d}_00';J.append((f'{n}_DEM/AUXFILES/{n}_WBM.tif',f'wbm_{la:02d}_{lo:03d}.tif'))
            if la in(10,11) and lo in(74,75,76):J.append((f'{n}_DEM/{n}_DEM.tif',n+'_DEM.tif'))
    with cf.ThreadPoolExecutor(8) as ex:list(ex.map(lambda j:una(*j),J))
copernicus()
