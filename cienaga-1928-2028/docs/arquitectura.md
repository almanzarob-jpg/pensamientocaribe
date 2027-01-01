# Arquitectura del sitio

Versión 4.0.0 en desarrollo. Las secciones y los datos de la 3.1 siguen igual. Lo nuevo se suma en módulos que se pueden apagar.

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

## Módulos de la versión 4

Cada uno tiene su archivo, sus datos y su dirección. Se descarga al abrirlo. `modulos.js` lleva la lista y el interruptor `APAGADOS`.

| Dirección | Archivo | Datos | Biblioteca |
|---|---|---|---|
| `#evidencia` | `evidencia-vista.js` | `evidencias`, `procedencias` | |
| `#mirada` | `mirada.js` | `talleres` | OpenSeadragon, Annotorious |
| `#relaciones` | `relaciones.js` | `red`, `tiempos` | Cytoscape |
| `#tiempos` | `tiempos.js` | `tiempos` | |
| `#escucha` | `escucha.js` | `talleres` | wavesurfer |
| `#versiones` | `versiones.js` | `versiones` | |
| `#propuesta` | `propuesta.js`, `valida-propuesta.js` | | Ajv, ya compilado |
| `#buscar` | `buscar.js` | `vocabulario` | MiniSearch |
| `#etica` | `evidencia.js` | | |

La consulta queda en la dirección: `#relaciones?vista=lista&est=hipotetica` o `#tiempos?marca=E07` se pueden enviar a otra persona.

Los esquemas de `esquemas/` describen cada archivo de datos. `npm run comprobar` valida, cruza referencias, regenera la documentación derivada y busca material privado. `npm run pruebas` abre el sitio en dos tamaños.

## Decisiones de la versión 4

**Separar las preguntas.** Una coordenada exacta puede acompañar una hipótesis y un original puede mentir. Con una sola etiqueta eso no se podía decir.

**La red tiene menos líneas de las que podría.** Dos personas citadas en el mismo libro no quedan unidas. Solo hay relación si un pasaje la afirma. No hay medidas de centralidad ni grupos calculados, porque medirían qué se ha leído en esta biblioteca y parecerían medir la historia.

**El horizonte antillano va aparte.** Aparece con línea de hipótesis y con la lista de documentos que harían falta. Una ruta de la compañía no prueba que alguien viajó.

**El mapa de 1924 muestra su error.** La cifra está junto al control de transparencia. Ocultarla haría pasar un folleto comercial por una medición.

**Mirar no clasifica.** La anotación de imágenes no reconoce rostros ni sugiere identidades. Las seis casillas separan lo visto de lo supuesto.

**Faltar aquí no es faltar en la historia.** El buscador y el registro de silencios lo dicen cuando no hay resultados. Afirmar que algo fue destruido exige una prueba.

**No hay usuarios.** Un sitio estático no puede guardar secretos ni comprobar quién aprueba. Las propuestas viajan en un archivo y la página lo explica.

## Decisiones de la versión 3

La travesía cuenta el territorio con el desplazamiento. En la noche del 5 al 6 de diciembre el mapa se apaga: falta un plano de la plaza y dibujar algo sería inventarlo. El trazado del tren es el actual y la escena lo dice.

La red sumergida calcula los cruces con los datos del atlas y no añade ninguna relación. Un cruce vacío es un hueco del archivo. Las personas que muestra son las que nombran las fuentes compartidas.

El agua ordena los recorridos y el atlas: el primero empieza en la red de pesca y la escala mayor se dibuja desde el mar. Las relaciones entre puertos se muestran como conexiones de un archipiélago, siempre con su grado de prueba. La imagen de la unidad submarina, de Kamau Brathwaite, aparece como categoría del curso y no como evidencia.

Las imágenes históricas llevan marco claro y pie con fuente. Las ilustraciones de 2026 van a sangre y lo dicen. No se mezclan.

La forma del signo, y no solo el color, indica el estado de la evidencia. Todo lo que muestra el mapa está también en una lista.
