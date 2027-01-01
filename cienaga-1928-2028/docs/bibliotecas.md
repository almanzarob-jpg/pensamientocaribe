# Bibliotecas: qué se usó y qué se dejó

Versiones y licencias consultadas en el registro de npm el 1 de enero de 2027. Los archivos están copiados en `vendor/`, con sus licencias. El sitio no los pide a otro servidor.

## Incorporadas

| Biblioteca | Licencia | Peso comprimido | Para qué | Cuándo se descarga |
|---|---|---|---|---|
| OpenSeadragon 6.1.1 | BSD-3 | 85 KB | Acercar una imagen y leer IIIF | Al abrir Arqueología de la mirada |
| Annotorious 3.10.1 | BSD-3 | 209 KB | Dibujar rectángulos y contornos, con el formato Web Annotation | Igual |
| Cytoscape 3.35.1 | MIT | 136 KB | Dibujar la red y calcular vecinos | Al abrir Relaciones |
| wavesurfer 8.1.7 | BSD-3 | 24 KB | Onda sonora y regiones | Al abrir La memoria que suena |
| MiniSearch 7.3.0 | MIT | 6 KB | Búsqueda con prefijos y parecidos | Al abrir Buscar |

Ajv, esbuild, Playwright y axe-core trabajan en el computador de quien desarrolla. Lo único que llega al navegador es un validador ya compilado de la propuesta, de 10 KB.

Ninguna se descarga en la portada.

## Imágenes de relieve

Cuatro imágenes propias en `img/m-*.webp`, con una versión menor para el teléfono. El navegador pide solo las que caben en la vista. Se componen con `herramientas/datos-relieve.py` y `herramientas/relieve.py`, a partir de datos abiertos consultados el 1 de enero de 2027.

| Dato | Uso | Licencia |
|---|---|---|
| Copernicus DEM GLO-30 y su máscara de agua | Relieve, costa y ciénagas de la zona | Libre con atribución |
| Terrain Tiles, en AWS | Relieve lejano y fondo del mar | Abierta, con atribución a USGS, NASA y NOAA |
| OpenStreetMap, por Overture Maps | Ríos | ODbL |
| Natural Earth | Costas del Gran Caribe | Dominio público |

Todo describe el territorio actual. Los canales, los ríos y las ciénagas de 1928 necesitan planos de la época.

## Consideradas y descartadas

| Biblioteca | Por qué no |
|---|---|
| Leaflet, MapLibre | El atlas ya es un dibujo propio con cuatro escalas, lista equivalente y signos de evidencia. Un mapa de teselas pediría imágenes a un tercero en cada visita y traería límites actuales sobre una pregunta histórica |
| Turf | Lo que hace falta de geometría cabe en pocas líneas |
| Allmaps | Su visor necesita un servicio IIIF para cada mapa. Se adoptó su formato abierto, la anotación de georreferencia, para poder usarlo más adelante |
| TimelineJS3 | Muestra un acontecimiento a la vez. Aquí importa ver varios hilos al mismo tiempo, con fechas aproximadas o en disputa |
| Fuse | MiniSearch pesa parecido y distingue la coincidencia exacta de la aproximada |

## Lo que no se comprobó

No se revisó el historial de incidencias de cada proyecto en GitHub. Antes de publicar conviene mirar si alguno anunció su cierre.

## Actualizar una biblioteca

Cambia el archivo de `vendor/`, el número en esta tabla y el `?v=` de `index.html`, `js/carga.js` y `js/modulos.js`. Después ejecuta las pruebas.
