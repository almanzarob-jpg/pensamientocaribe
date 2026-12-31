# Arquitectura del sitio

## Secciones

| Letra | Sección | Direcciones |
|---|---|---|
| A | La masacre y sus antecedentes | `#masacre` `#cifras` `#cronologia` `#personas` `#controversias` |
| B | Atlas histórico del Caribe bananero | `#atlas` `#atlas-antillas-caribe` `#travesia` `#travesia-4` `#red` |
| C | Geografías negras y movilidades antillanas | `#geografias` `#vidas` |
| D | Vida cotidiana y mundos populares | `#cotidiana` |
| E | Literatura, cine y memoria | `#memorias` |
| F | Archivo sonoro | `#sonoro` |
| G | Biblioteca crítica | `#biblioteca` `#archivo` |
| H | Laboratorio de investigación | `#laboratorio` `#libreta` `#dibujo` `#misiones` `#taller-comparar` |
| I | Aula de Construcción de Identidad Regional | `#aula` `#semana-8` `#clase-8` `#evaluacion` |
| J | Metodología, créditos y fuentes pendientes | `#metodologia` `#recuperar` |

Los recorridos atraviesan las diez secciones: `#recorrido-agua`, `#recorrido-tierra`, `#recorrido-casa` y `#recorrido-plaza`.

Cada registro tiene dirección propia: `#obra-f15`, `#lugar-l11`, `#persona-p07`, `#cifra-c07`, `#controversia-x06`. Las direcciones de la versión anterior siguen abriendo lo mismo.

## Datos

| Archivo | Qué guarda |
|---|---|
| `biblioteca.json` | 99 obras con ficha crítica y fuentes relacionadas, cada relación con su motivo |
| `registro.json` | Cifras, afirmaciones, acontecimientos, personas, organizaciones, misiones y controversias |
| `atlas.json` | Lugares, capas, escalas, estados de evidencia y relaciones |
| `recorridos.json` | Cuatro recorridos de cinco estaciones |
| `aula.json` | Curso, unidades, semanas, evaluación y rúbricas |
| `secciones.json` | Textos de las secciones C, D y F |
| `travesia.json` | Trece escenas: texto, fuentes, encuadre del mapa, lugares y líneas |
| `imagenes.json` | Pie, texto alternativo, derechos y fuente de las imágenes históricas |

Un lugar no tiene un solo grado de certeza. Cada presencia en una capa lleva el suyo: Tucurinca está documentada en la capa de consejos comunitarios y es hipótesis en la de migraciones antillanas.

## Código

| Archivo | Función |
|---|---|
| `carga.js` | Lee los JSON y arranca el sitio. Si falla, lo explica |
| `nucleo.js` | Identificadores, búsqueda sin tildes, exportación |
| `visual.js` | Cubiertas, cifras, red de transmisión, línea de tiempo |
| `atlas.js` | Mapa, leyenda y lista equivalente |
| `travesia.js` | Mapa en movimiento de la travesía y franja de la portada |
| `red.js` | Cruce de dos temas del atlas |
| `clase.js` | Láminas para proyectar |
| `vistas.js` | Páginas, rutas y fichas |
| `aula.js` | Curso, recorridos, secciones y controversias |
| `libreta.js` | Once herramientas, libreta y dibujo |
| `laboratorio.js`, `almacen.js` | Misiones en equipo, sin cambios de fondo |

## Decisiones

La travesía cuenta el territorio con el desplazamiento. En la noche del 5 al 6 de diciembre el mapa se apaga: falta un plano de la plaza y dibujar algo sería inventarlo. El trazado del tren es el actual y la escena lo dice.

La red sumergida calcula los cruces con los datos del atlas y no añade ninguna relación. Un cruce vacío es un hueco del archivo. Las personas que muestra son las que nombran las fuentes compartidas.

El agua ordena los recorridos y el atlas: el primero empieza en la red de pesca y la escala mayor se dibuja desde el mar. Las relaciones entre puertos se muestran como conexiones de un archipiélago, siempre con su grado de prueba. La imagen de la unidad submarina, de Kamau Brathwaite, aparece como categoría del curso y no como evidencia.

Las imágenes históricas llevan marco claro y pie con fuente. Las ilustraciones de 2026 van a sangre y lo dicen. No se mezclan.

La forma del signo, y no solo el color, indica el estado de la evidencia. Todo lo que muestra el mapa está también en una lista.
