"""Compone las imágenes de relieve de los mapas. Uso, en la carpeta con los datos de datos-relieve.py:
python3 relieve.py car cos zon cie   (numpy, scipy, Pillow, rasterio). Deja PNG; después se pasan a WebP."""
import numpy as np,json,sys,math,rasterio
from scipy import ndimage as nd
from PIL import Image,ImageDraw
CO=math.cos(math.radians(12))
def lerp(v,pts):
    x=[p[0] for p in pts];return np.stack([np.interp(v,x,[int(p[1][i:i+2],16) for p in pts]) for i in(1,3,5)],-1).astype('f4')
TIE=[(0,'#30362a'),(60,'#393b2b'),(300,'#48442f'),(900,'#5f5237'),(2000,'#85704c'),(3300,'#b09a70'),(4300,'#d9c9a3'),(5200,'#fbf3de')]
MAR=[(-7000,'#06141b'),(-4200,'#09202a'),(-2500,'#0c2833'),(-900,'#0f303c'),(-200,'#143c48'),(-40,'#194854'),(0,'#1f545e')]
def merc(npz,lon,lat):
    d=np.load(npz);z=int(d['z']);n=2**z*256;a=d['a'];x=(lon+180)/360*n-d['x0']*256-.5;y=(1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n-d['y0']*256-.5
    Y,X=np.meshgrid(y,x,indexing='ij');return nd.map_coordinates(a,[Y,X],order=1,mode='nearest')
def cop(pref,lon,lat,kind):
    """mosaico Copernicus remuestreado por bloques"""
    O=np.zeros((len(lat),len(lon)),'f4') if kind=='dem' else np.ones((len(lat),len(lon)),'f4')
    for la in range(int(math.floor(lat.min())),int(math.floor(lat.max()))+1):
        for lo in range(int(math.floor(lon.min())),int(math.floor(lon.max()))+1):
            f=(f'Copernicus_DSM_COG_10_N{la:02d}_00_W{-lo:03d}_00_DEM.tif' if kind=='dem' else f'wbm_{la:02d}_{-lo:03d}.tif')
            try:a=rasterio.open(f).read(1)
            except Exception:continue
            J=np.where((lat>=la)&(lat<la+1))[0];I=np.where((lon>=lo)&(lon<lo+1))[0]
            if not len(I) or not len(J):continue
            y=(la+1-lat[J])*3600-.5;x=(lon[I]-lo)*3600-.5;Y,X=np.meshgrid(y,x,indexing='ij')
            O[np.ix_(J,I)]=nd.map_coordinates(a.astype('f4'),[Y,X],order=1 if kind=='dem' else 0,mode='nearest')
    return O
def poli(G,lon0,lat1,sx,sy,W,H,ss=1):
    im=Image.new('L',(W*ss,H*ss));d=ImageDraw.Draw(im)
    for q in G:d.polygon([((x-lon0)*sx*ss,(lat1-y)*sy*ss) for x,y in q],fill=255)
    return np.asarray(im.resize((W,H),Image.BOX),'f4')/255
def sombra(e,mx,my,zf,az=315,alt=42):
    gy,gx=np.gradient(e);gx=gx/mx*zf;gy=-gy/my*zf
    n=np.sqrt(1+gx*gx+gy*gy);a=math.radians(az);h=math.radians(alt);lx,ly,lz=math.sin(a)*math.cos(h),math.cos(a)*math.cos(h),math.sin(h)
    return np.clip((-gx*lx-gy*ly+lz)/n,0,1)/lz
def pinta(nombre,lo0,lo1,la0,la1,ppd,zf,modo):
    ss=1.0;sy=ppd;sx=ppd*CO;W=round((lo1-lo0)*sx);H=round((la1-la0)*sy);lon=lo0+(np.arange(W)+.5)/sx;lat=la1-(np.arange(H)+.5)/sy
    my=111320/ppd;mx=my*0+111320*math.cos(math.radians((la0+la1)/2))/sx;u=ppd
    if modo=='car':
        e=merc('car.npz',lon,lat);bat=e
        out=json.load(open('geo_ne.json'));tie=poli(out,lo0,la1,sx,sy,W,H,4)
    else:
        bat=merc('cos9.npz' if modo=='cos' else 'cos.npz',lon,lat);e=bat if modo=='cos' else cop('',lon,lat,'dem');w=cop('',lon,lat,'wbm')
        if modo=='cos':  # mascara a resolucion nativa, promediada
            f=4;lo2=lo0+(np.arange(W*f)+.5)/sx/f;la2=la1-(np.arange(H*f)+.5)/sy/f;w=cop('',lo2,la2,'wbm')>0;agua=w.reshape(H,f,W,f).mean((1,3)).astype('f4')
        else:agua=nd.gaussian_filter((w>0).astype('f4'),.7)
        tie=1-agua
    et=np.where(tie>.5,np.maximum(e,0),0)
    llano=np.clip((et-40)/160,0,1);sg={'car':.6,'cos':1.2,'zon':2.2,'cie':4.5}[modo];su=nd.gaussian_filter(et,sg);et=et*llano+su*(1-llano)
    if modo=='cie':et=nd.gaussian_filter(et,.9)
    S=.55*sombra(et,mx,my,zf)+.2*sombra(et,mx,my,zf,275,35)+.15*sombra(et,mx,my,zf,355,35)+.1*sombra(et,mx,my,zf,225,55)
    # textura: crestas y valles a varias escalas
    T=0
    for s,wt in((2,.5),(6,.35),(18,.25)):
        d=et-nd.gaussian_filter(et,s*u/{'car':60,'cos':330,'zon':1300,'cie':2500}[modo]);T=T+wt*np.tanh(d/(d.std()*2.2+1e-3))
    C=lerp(et,TIE);L=S*(1+.20*T)
    L=np.clip(L,0,1.75)
    osc=np.array([10,20,26],'f4');luz=np.array([255,240,208],'f4')
    k=np.clip(1-L,0,1)[...,None]**1.05;C=C*(1-k*.92)+osc*k*.92;k=np.clip(L-1,0,.8)[...,None];C=C+(luz-C)*k*.62
    # mar
    b=np.minimum(nd.gaussian_filter(np.minimum(bat,-1),{'car':.8,'cos':6,'zon':26,'cie':50}[modo]),-1);M=lerp(b,MAR)
    Sb=sombra(b,mx,my,{'car':5,'cos':2.2,'zon':1.5,'cie':1.5}[modo]);M=M*(.70+.30*np.clip(Sb,0,1.7))[...,None]
    T2=tie>=.5;lab,n=nd.label(T2);ar=np.bincount(lab.ravel());mi={'car':26,'cos':40,'zon':500,'cie':1500}[modo];dist=nd.distance_transform_edt(~((ar[lab]>mi)&T2))
    lw,n=nd.label(~T2);aw=np.bincount(lw.ravel());chico=(aw[lw]<{'car':30,'cos':900,'zon':26000,'cie':90000}[modo])&~T2;peq=nd.gaussian_filter(nd.maximum_filter(chico,5).astype('f4'),1)
    lag=tie<.5
    # lineas de agua finas, como en una carta grabada
    p={'car':5.5,'cos':8,'zon':9,'cie':10}[modo]
    for i in range(1,6):
        r=p*i*(1+.13*i);li=np.exp(-((dist-r)/.85)**2)*(.26*(1-i/6.2));M=M+(np.array([150,196,202],'f4')-M)*li[...,None]
    M=M+(np.array([58,120,126],'f4')-M)*(np.exp(-dist/(p*1.6))*.38)[...,None]
    a=tie[...,None];R=C*a+M*(1-a)
    # filo de costa
    gr=np.clip(1-np.abs(tie-.5)*2,0,1)
    if modo=='car':gr=np.clip(gr*1.1,0,1)
    R=R+(np.array([226,196,138],'f4')-R)*(gr*.66*(1-.8*np.clip(peq,0,1)))[...,None]
    if modo!='car':
        f=3;im=Image.new('L',(W*f,H*f));d=ImageDraw.Draw(im)
        for q in json.load(open('rios.json')):
            an={'cos':(.9,0),'zon':(1.5,.7),'cie':(2.4,1.1)}[modo][0 if q['p'] else 1]
            if an:
                P=[((x-lo0)*sx*f,(la1-y)*sy*f) for x,y in q['g']];d.line(P,fill=255 if q['p'] else 150,width=max(1,round(an*f)),joint='curve')
        r=np.asarray(im.resize((W,H),Image.BOX),'f4')/255*tie;R=R*(1-nd.gaussian_filter(r,1.6)[...,None]*.35);R=R+(np.array([150,200,208],'f4')-R)*(r*.9)[...,None]
    rng=np.random.default_rng(7);g=nd.gaussian_filter(rng.normal(0,1,(H,W)),.7);g/=g.std();R=R*(1+.016*g[...,None])
    R=np.clip(R,0,255)
    fe={'car':190,'cos':210,'zon':230,'cie':230}[modo];yy=np.minimum(np.arange(H),np.arange(H)[::-1])[:,None];xx=np.minimum(np.arange(W),np.arange(W)[::-1])[None,:];al=np.clip(yy/fe,0,1)*np.clip(xx/fe,0,1);al=al*al*(3-2*al)
    im=Image.fromarray(np.dstack([R,al*255]).astype('u1'),'RGBA');im.save(f'{nombre}.png');print(nombre,W,H,flush=True);return im
NIV={'car':('m-caribe',-100,-56,-4,28,60,9),'cos':('m-costa',-78.9,-70.6,6.6,13.0,330,3.2),'zon':('m-zona',-75.25,-73.45,10.2,11.5,1300,1.7),'cie':('m-cienaga',-74.85,-73.9,10.42,11.2,2500,1.5)}
if __name__=='__main__':
    for m in sys.argv[1:]:
        n,*b,ppd,zf=NIV[m];pinta(n,*b,ppd,zf,m)
