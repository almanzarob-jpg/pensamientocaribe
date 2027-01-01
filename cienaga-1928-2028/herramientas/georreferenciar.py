"""Ubica el mapa de vapores de 1924 sobre coordenadas actuales.
Puntos de control: cruces de la retícula impresa en el propio mapa. Puntos de prueba: cabos y puertos que no entran en el cálculo.
Uso: python3 herramientas/georreferenciar.py ruta/al/original.png   (necesita numpy y Pillow)"""
import json,math,sys,pathlib
import numpy as np
from PIL import Image
RAIZ=pathlib.Path(__file__).resolve().parent.parent
CAJA=(-87.5,-58.5,7.2,24.2)   # oeste, este, sur, norte
CONTROL=[(491.5,703,-90,20),(619.5,703,-80,20),(744,700.5,-70,20),(873,693.5,-60,20),(487,840.5,-90,10),(620.5,840,-80,10),(750.5,837,-70,10),(883,834.5,-60,10),(619.3,656.3,-80,23.44),(494.5,655,-90,23.44)]
PRUEBA=[('Cabo Gracias a Dios',575.5,773,-83.15,15.0),('Kingston',656,734,-76.79,17.97),('Punta Gallinas',733,807,-71.67,12.46),('Cabo Catoche',529,686,-87.05,21.6),('La Habana',587,663,-82.37,23.13),('Cartagena',673.5,832,-75.55,10.4),('Santa Marta',695.5,822,-74.21,11.25),('Bridgetown',883.5,789,-59.62,13.1),('Curazao',761.5,807,-69.0,12.2),('Colón',620,841.5,-79.9,9.36)]
def base(lo,la):
    x=(np.asarray(lo,float)+75)/15;y=(np.asarray(la,float)-15)/10
    return np.stack([np.ones_like(x),x,y,x*y,x*x,y*y],-1)
G=np.array(CONTROL,float);M=base(G[:,2],G[:,3])
cx=np.linalg.lstsq(M,G[:,0],rcond=None)[0];cy=np.linalg.lstsq(M,G[:,1],rcond=None)[0]
def px(lo,la):b=base(lo,la);return b@cx,b@cy
KM=111.2/((px(-75,16)[1]-px(-75,15)[1])*-1)   # km por píxel, medido de norte a sur
def err(x,y,lo,la):a,b=px(lo,la);return float(math.hypot(a-x,b-y)*KM)
ctrl=[err(*c) for c in CONTROL];pru=[(n,round(err(x,y,lo,la),1)) for n,x,y,lo,la in PRUEBA]
rms=lambda v:round(math.sqrt(sum(e*e for e in v)/len(v)),1)
print('km por píxel',round(KM,2),'control',rms(ctrl),'prueba',rms([e for _,e in pru]),pru)
if len(sys.argv)>1:
    im=np.asarray(Image.open(sys.argv[1]).convert('RGB'),float);W=1800
    co=math.cos(math.radians((CAJA[2]+CAJA[3])/2));H=round(W*(CAJA[3]-CAJA[2])/((CAJA[1]-CAJA[0])*co))
    lo,la=np.meshgrid(np.linspace(CAJA[0],CAJA[1],W),np.linspace(CAJA[3],CAJA[2],H));X,Y=px(lo,la)
    x0=np.clip(np.floor(X).astype(int),0,im.shape[1]-2);y0=np.clip(np.floor(Y).astype(int),0,im.shape[0]-2);fx=(X-x0)[...,None].clip(0,1);fy=(Y-y0)[...,None].clip(0,1)
    o=(im[y0,x0]*(1-fx)+im[y0,x0+1]*fx)*(1-fy)+(im[y0+1,x0]*(1-fx)+im[y0+1,x0+1]*fx)*fy
    Image.fromarray(o.astype('uint8')).save(RAIZ/'img/g-vapores-1924.webp',quality=80,method=6)
    an={'@context':['http://iiif.io/api/extension/georef/1/context.json','http://iiif.io/api/presentation/3/context.json'],'type':'Annotation','motivation':'georeferencing',
     'target':{'type':'SpecificResource','source':{'id':'https://upload.wikimedia.org/wikipedia/commons/0/01/Map_of_United_Fruit_Company_Steam_Ship_Routes.png','type':'Image','width':1376,'height':1900},'selector':{'type':'SvgSelector','value':'<svg width="1376" height="1900"><polygon points="490,640 895,640 895,880 490,880" /></svg>'}},
     'body':{'type':'FeatureCollection','transformation':{'type':'polynomial','options':{'order':2}},'features':[{'type':'Feature','properties':{'resourceCoords':[x,y]},'geometry':{'type':'Point','coordinates':[a,b]}} for x,y,a,b in CONTROL]}}
    f=RAIZ/'data/mapas';f.mkdir(exist_ok=True);(f/'vapores-1924.georef.json').write_text(json.dumps(an,ensure_ascii=False,indent=1)+'\n')
    print(W,H,json.dumps({'caja':CAJA,'error_control_km':rms(ctrl),'error_prueba_km':rms([e for _,e in pru]),'pruebas':pru},ensure_ascii=False))
