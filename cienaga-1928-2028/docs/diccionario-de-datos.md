# Diccionario de datos

Sale de los esquemas con `npm run diccionario`. Si un campo cambia, se cambia el esquema y se vuelve a generar. Un corchete indica una lista y un asterisco indica una clave que varía.

## Vocabulario de la evidencia

La dimensión D, procedencia y trazabilidad, no es un valor sino los campos de `procedencias`.

### A. Verificación de la fuente

- `original`. **Original consultado.** Alguien del equipo tuvo el documento delante.
- `digital`. **Reproducción digital consultada.** Se leyó una copia digital de la fuente citada.
- `transcripcion`. **Transcripción consultada.** Se leyó el texto copiado por otra persona.
- `referencia`. **Referencia bibliográfica.** Se comprobó el registro del catálogo o del repositorio. El contenido falta por leer.
- `indirecta`. **Cita indirecta.** Lo dice otra obra. El documento de donde sale no se ha visto.
- `pendiente`. **Pendiente de consulta.** Hay una pista concreta que nadie ha seguido todavía.

### B. Precisión del lugar

- `verificada`. **Coordenada verificada.** El punto se comparó con un plano, una visita o un registro de la época.
- `aproximada`. **Localización aproximada.** El lugar es conocido. El punto marca la localidad actual o el centro de un área.
- `inferida`. **Localización inferida.** El punto representa algo mayor, como una isla representada por su capital.
- `desconocida`. **Localización desconocida.** No hay punto comprobable. Aparece solo en la lista.
- `reservada`. **Localización reservada.** Una comunidad pidió no mostrarla. La coordenada no se guarda aquí.
- `no-aplica`. **Sin dimensión geográfica.** La afirmación no depende de un punto.

### C. Estado de la afirmación

- `documentada`. **Documentada.** Una fuente identificada la sostiene. Eso no la vuelve cierta: una fuente puede mentir o equivocarse.
- `inferida`. **Inferida.** Es una lectura de quien investiga a partir de varias fuentes.
- `hipotetica`. **Hipotética.** Es una pregunta de trabajo. Ninguna fuente reunida la prueba.
- `controvertida`. **Controvertida.** Hay fuentes que dicen cosas incompatibles.
- `refutada`. **Refutada.** Un documento posterior o mejor la descarta. Se conserva para contar el error.
- `pendiente`. **Pendiente de investigación.** Lo reunido no alcanza para decidir.
- `representacion`. **Representación literaria.** Pertenece a una obra de ficción. Se estudia como memoria y no como dato.

### E. Condición de circulación

- `dominio-publico`. **Dominio público.** Se puede reproducir con crédito.
- `licencia-abierta`. **Licencia abierta.** Se puede reproducir según su licencia.
- `reproduccion-autorizada`. **Reproducción autorizada.** Hay permiso o la ley permite reproducirla.
- `restringida`. **Consulta restringida.** Se consulta en su sede o con suscripción.
- `autorizacion-pendiente`. **Autorización pendiente.** Se cita y se enlaza. No se reproduce.
- `reserva-comunitaria`. **Reserva comunitaria.** Solo circula con acuerdo de la comunidad.

## anotacion

Anotaciones de imagen, según Web Annotation del W3C.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `@context` | texto | sí | Siempre: http://www.w3.org/ns/anno.jsonld |
| `type` | texto | sí | Siempre: AnnotationPage |
| `items` | lista | sí |  |
| `items[].id` | texto | sí |  |
| `items[].type` | texto | sí | Siempre: Annotation |
| `items[].created` | texto | sí |  |
| `items[].body` | lista | sí |  |
| `items[].body[].type` | texto | sí | Valores: TextualBody, SpecificResource |
| `items[].body[].cienaga:campo` | texto | no | Valores: observo, interpreto, evidencia, fuera, desconozco, buscar, trans |
| `items[].target` | objeto | sí |  |
| `items[].target.source` | texto | sí |  |
| `items[].target.selector` | objeto | no |  |
| `items[].target.selector.type` | texto | sí | Valores: FragmentSelector, SvgSelector |
| `items[].target.selector.value` | texto | sí |  |
| `items[].target.cienaga:imagen` | objeto | sí |  |
| `items[].target.cienaga:imagen.tipo` | texto | sí | Valores: historico, reconstruccion, ilustracion, tuya, iiif |

## atlas

Escalas, capas, lugares y relaciones del mapa.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `estados` | objeto | sí |  |
| `estados.*.n` | texto | sí | Nombre visible |
| `estados.*.d` | texto | sí | Definición |
| `capas` | lista | sí |  |
| `capas[].k` | texto | sí | Clave corta |
| `capas[].n` | texto | sí | Nombre visible |
| `capas[].q` | texto | sí | Pregunta |
| `capas[].t` | texto | sí | Título o texto visible |
| `capas[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `escalas` | lista | sí |  |
| `escalas[].k` | texto | sí | Clave corta |
| `escalas[].n` | texto | sí | Nombre visible |
| `escalas[].b` | lista | sí |  |
| `escalas[].base` | texto | sí | Origen de la coordenada o de la base cartográfica |
| `lugares` | lista | sí | Lugares relacionados |
| `lugares[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `lugares[].n` | texto | sí | Nombre visible |
| `lugares[].lat` | número o vacío | sí | Latitud del lugar actual. Vacía si no es comprobable |
| `lugares[].lon` | número o vacío | sí | Longitud del lugar actual |
| `lugares[].ex` | texto | sí |  |
| `lugares[].base` | texto | sí | Origen de la coordenada o de la base cartográfica |
| `lugares[].txt` | texto | sí | Texto |
| `lugares[].pres` | lista | sí | Presencias del lugar en cada capa |
| `lugares[].pres[].c` | texto | sí | Clave de la capa |
| `lugares[].pres[].e` | texto | sí | Estado de evidencia en el atlas |
| `lugares[].pres[].t` | texto | sí | Título o texto visible |
| `lugares[].pres[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `lugares[].capas` | lista | sí |  |
| `lugares[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `relaciones` | lista | sí |  |
| `relaciones[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `relaciones[].c` | texto | sí | Clave de la capa |
| `relaciones[].e` | texto | sí | Estado de evidencia en el atlas |
| `relaciones[].de` | texto | sí | Extremo inicial |
| `relaciones[].a` | texto | sí | Extremo final |
| `relaciones[].via` | entero | no |  |
| `relaciones[].t` | texto | sí | Título o texto visible |
| `relaciones[].f` | lista | sí | Fuentes que lo sostienen, por identificador |

## aula

Curso de diecisiete semanas.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `curso` | objeto | sí |  |
| `curso.nombre` | texto | sí |  |
| `curso.programa` | texto | sí |  |
| `curso.docente` | texto | sí |  |
| `curso.creditos` | entero | sí |  |
| `curso.semanas` | entero | sí |  |
| `curso.presencial` | entero | sí |  |
| `curso.independiente` | entero | sí |  |
| `curso.pregunta` | texto | sí | Pregunta de investigación |
| `curso.inicial` | texto | sí |  |
| `curso.final` | texto | sí |  |
| `unidades` | lista | sí |  |
| `unidades[].n` | texto | sí | Nombre visible |
| `unidades[].t` | texto | sí | Título o texto visible |
| `unidades[].p` | texto | sí | Personas o párrafos, según el archivo |
| `semanas` | lista | sí |  |
| `semanas[].n` | entero | sí | Nombre visible |
| `semanas[].u` | entero | sí |  |
| `semanas[].t` | texto | sí | Título o texto visible |
| `semanas[].q` | texto | sí | Pregunta |
| `semanas[].c` | texto | sí | Clave de la capa |
| `semanas[].ct` | texto | sí |  |
| `semanas[].lec` | objeto | sí |  |
| `semanas[].lec.f` | texto | sí | Fuentes que lo sostienen, por identificador |
| `semanas[].lec.t` | texto | sí | Título o texto visible |
| `semanas[].comp` | lista | sí |  |
| `semanas[].prep` | texto | sí |  |
| `semanas[].h` | lista | sí | Alto en píxeles, u horas de la semana en el aula |
| `semanas[].ej` | texto | sí |  |
| `semanas[].reg` | texto | sí |  |
| `semanas[].atl` | texto | sí |  |
| `semanas[].bib` | texto | sí |  |
| `semanas[].herr` | texto | sí |  |
| `semanas[].prod` | texto | sí |  |
| `semanas[].acc` | texto | sí |  |
| `semanas[].rec` | texto | sí |  |
| `semanas[].x` | lista | sí |  |
| `semanas[].ev` | texto | sí |  |
| `evaluacion` | objeto | sí |  |
| `evaluacion.total` | entero | sí |  |
| `evaluacion.partes` | lista | sí |  |
| `evaluacion.parcial` | objeto | sí |  |
| `evaluacion.parcial.pregunta` | texto | sí | Pregunta de investigación |
| `evaluacion.parcial.texto` | texto | sí |  |
| `evaluacion.parcial.pide` | lista | sí |  |
| `evaluacion.rubrica` | lista | sí |  |
| `evaluacion.talleres` | lista | sí |  |
| `evaluacion.otras` | lista | sí |  |
| `evaluacion.notaotras` | texto | sí |  |
| `libreta` | texto | sí |  |

## biblioteca

Fuentes de la biblioteca y su ficha crítica.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `version` | texto | sí | Versión del conjunto de datos |
| `fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `total` | entero | sí |  |
| `clases` | objeto | sí |  |
| `epocas` | objeto | sí | Periodos que representa |
| `verificacion` | objeto | sí | Qué documento se consultó |
| `verificacion.texto` | texto | sí |  |
| `verificacion.pagina` | texto | sí |  |
| `verificacion.cita` | texto | sí |  |
| `verificacion.pend` | texto | sí |  |
| `obras` | lista | sí |  |
| `obras[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `obras[].tipo` | texto | sí | Tipo, según el vocabulario del archivo |
| `obras[].autor` | texto | sí | Autoría tal como aparece en la fuente |
| `obras[].titulo` | texto | sí | Título |
| `obras[].anio` | entero o texto | sí | Año o rango de publicación |
| `obras[].disp` | texto | sí | Disponibilidad del ejemplar |
| `obras[].rev` | texto | sí | Estado de la revisión editorial |
| `obras[].en` | texto | no | Obra o publicación que lo contiene |
| `obras[].ciudad` | texto | no | Ciudad de publicación |
| `obras[].ids` | texto | no | ISBN, DOI u otro identificador |
| `obras[].url` | texto | no | Dirección web, siempre https |
| `obras[].acceso` | texto | no | Condiciones de acceso |
| `obras[].der` | texto | sí | Derechos y reproducción |
| `obras[].problema` | texto | no | Problema que plantea la fuente |
| `obras[].periodo` | texto | no | Años en que ocurre. Vacío si no se conocen |
| `obras[].lugares` | lista | no | Lugares relacionados |
| `obras[].personas` | lista | no | Personas relacionadas |
| `obras[].usa` | lista | no | Fuentes que esta fuente utiliza |
| `obras[].aportes` | texto | no | Qué aporta al archivo |
| `obras[].contra` | texto | no | Contradicciones o controversias relacionadas |
| `obras[].pasajes` | texto | no | Pasajes y páginas anotados |
| `obras[].negros` | texto | no | Qué dice sobre trabajadores negros |
| `obras[].antillas` | texto | no | Qué dice sobre migraciones antillanas |
| `obras[].vacios` | texto | no | Qué no responde |
| `obras[].preguntas` | texto | no | Preguntas abiertas |
| `obras[].temas` | lista | sí | Temas asignados |
| `obras[].nota` | texto | no | Nota del equipo |
| `obras[].inc` | texto | sí | Fecha de incorporación |
| `obras[].resp` | texto | sí | Responsable de la ficha |
| `obras[].idioma` | texto | sí | Idioma |
| `obras[].clase` | texto | sí | Clase de fuente: prim, hist, fic, rep o div. Valores: prim, hist, fic, rep, div |
| `obras[].formato` | texto | sí | Formato del material |
| `obras[].epocas` | lista | sí | Periodos que representa |
| `obras[].contexto` | texto | sí | Contexto de producción |
| `obras[].sujetos` | texto | sí | Sujetos representados |
| `obras[].ausentes` | texto | sí | Voces ausentes |
| `obras[].alcance` | texto | sí | Lo que permite sostener |
| `obras[].limitaciones` | texto | sí | Lo que no permite sostener |
| `obras[].pregunta` | texto | sí | Pregunta de investigación |
| `obras[].actividad` | texto | sí | Actividad propuesta |
| `obras[].ver` | texto | sí | Hasta dónde llegó la consulta |
| `obras[].relacionadas` | lista | sí | Otras fuentes relacionadas y por qué |
| `obras[].relacionadas[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `obras[].relacionadas[].por` | texto | sí | Razón o responsable |
| `obras[].fecha` | texto | no | Fecha, en formato AAAA-MM-DD cuando es completa |
| `obras[].pags` | texto | no |  |
| `obras[].via` | lista | no |  |
| `obras[].inst` | texto | no |  |
| `obras[].sig` | texto | no |  |
| `obras[].ed` | texto | no | Editorial |
| `obras[].edicion` | texto | no |  |
| `obras[].copia` | texto | no |  |
| `obras[].cambio` | texto | no |  |
| `obras[].vern` | texto | no | Nota sobre la verificación |
| `obras[].argumento` | texto | no | Argumento de la fuente |
| `obras[].img` | texto | no |  |

## evidencias

Estado de cada afirmación en cinco dimensiones.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `version` | texto | sí | Versión del conjunto de datos |
| `fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `migracion` | objeto | sí |  |
| `migracion.fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `migracion.desde` | texto | sí | Comienzo |
| `migracion.por` | texto | sí | Razón o responsable |
| `migracion.regla` | texto | sí |  |
| `vocabulario` | objeto | sí |  |
| `vocabulario.*.*.n` | texto | sí | Nombre visible |
| `vocabulario.*.*.d` | texto | sí | Definición |
| `lugares` | lista | sí | Lugares relacionados |
| `lugares[].lugar` | texto | sí | Lugar |
| `lugares[].precision` | texto | sí | Qué tan preciso es el lugar. Valores: verificada, aproximada, inferida, desconocida, reservada, no-aplica |
| `lugares[].metodo` | texto | sí | Cómo se obtuvo |
| `lugares[].radio_km` | entero o vacío | sí | Margen alrededor del punto, en kilómetros |
| `registros` | lista | sí |  |
| `registros[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `registros[].sobre` | objeto | sí | Registro al que se refiere |
| `registros[].sobre.tipo` | texto | sí | Tipo, según el vocabulario del archivo. Valores: afirmacion, cifra, acontecimiento, presencia, relacion |
| `registros[].sobre.id` | texto | sí | Identificador permanente. No se reutiliza. |
| `registros[].sobre.capa` | texto | no |  |
| `registros[].estatuto` | texto | sí | Qué tan firme es la afirmación. Valores: documentada, inferida, hipotetica, controvertida, refutada, pendiente, representacion |
| `registros[].precision` | texto | sí | Qué tan preciso es el lugar. Valores: verificada, aproximada, inferida, desconocida, reservada, no-aplica |
| `registros[].sostiene` | lista | sí | Fuentes que la sostienen y cómo se consultaron |
| `registros[].sostiene[].fuente` | texto | sí | Identificador de la fuente |
| `registros[].sostiene[].verificacion` | texto | sí | Qué documento se consultó. Valores: original, digital, transcripcion, referencia, indirecta, pendiente |
| `registros[].sostiene[].localizador` | texto o vacío | sí | Página, folio o minuto |
| `registros[].contradice` | lista | sí | Controversias en las que participa |
| `registros[].heredado` | texto | sí | Etiqueta que tenía en la versión 3.1 |
| `registros[].revision` | objeto | sí | Revisión hecha por una persona |
| `registros[].revision.estado` | texto | sí | Estado. Valores: sin-revisar, revisada, en-disputa |
| `registros[].revision.por` | texto o vacío | sí | Quién la revisó |
| `registros[].revision.fecha` | texto o vacío | sí | Fecha de la revisión |
| `registros[].historial` | lista | sí | Cambios con fecha, responsable y razón |
| `registros[].historial[].fecha` | texto | sí |  |
| `registros[].historial[].por` | texto | sí |  |
| `registros[].historial[].cambio` | texto | sí |  |

## imagenes

Imágenes históricas.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `*.w` | entero | sí | Ancho en píxeles |
| `*.h` | entero | sí | Alto en píxeles, u horas de la semana en el aula |
| `*.t` | texto | sí | Título o texto visible |
| `*.alt` | texto | sí | Descripción de la imagen |
| `*.pie` | texto | sí | Pie de la imagen |
| `*.der` | texto | sí | Derechos y reproducción |
| `*.f` | texto | sí | Fuentes que lo sostienen, por identificador |

## procedencias

Procedencia y circulación de cada fuente.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `version` | texto | sí | Versión del conjunto de datos |
| `fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `procedencias` | lista | sí |  |
| `procedencias[].fuente` | texto | sí | Identificador de la fuente |
| `procedencias[].autor_institucion` | texto | sí | Autoría o institución productora |
| `procedencias[].fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `procedencias[].archivo` | texto o vacío | sí | Archivo que conserva el documento |
| `procedencias[].fondo` | texto o vacío | sí | Fondo |
| `procedencias[].seccion` | texto o vacío | sí | Sección |
| `procedencias[].serie` | texto o vacío | sí | Serie |
| `procedencias[].signatura` | texto o vacío | sí | Signatura |
| `procedencias[].folio` | texto o vacío | sí | Folio o página |
| `procedencias[].url_permanente` | texto o vacío | sí | Enlace permanente |
| `procedencias[].fecha_consulta` | texto o vacío | sí | Fecha en que se consultó |
| `procedencias[].responsable` | texto | sí | Quién registró el dato |
| `procedencias[].circulacion` | texto | sí | Condición de circulación. Valores: dominio-publico, licencia-abierta, reproduccion-autorizada, restringida, autorizacion-pendiente, reserva-comunitaria |
| `procedencias[].derechos` | texto | sí | Derechos |
| `procedencias[].revision` | objeto | sí | Revisión hecha por una persona |
| `procedencias[].revision.estado` | texto | sí | Estado |
| `procedencias[].revision.por` | vacío | sí | Razón o responsable |
| `procedencias[].revision.fecha` | vacío | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `procedencias[].historial` | lista | sí | Cambios con fecha, responsable y razón |

## propuesta-borrador

Propuesta en borrador. La misma estructura, con campos que pueden estar vacíos. Sirve para leer un archivo importado sin aceptar datos extraños.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `tipo` | texto | sí | Siempre: cienaga-propuesta |
| `version` | texto | sí | Siempre: 1 |
| `id` | texto | sí |  |
| `curso` | texto | sí | Valores: identidad-regional, epistemologias, estudios-afrocolombianos |
| `estado` | texto | sí | Valores: borrador, validada, sustentada, en-revision, con-ajustes, aprobada, incorporada |
| `datos` | objeto | sí |  |
| `datos.identificacion` | objeto | sí | Identificación bibliográfica |
| `datos.identificacion.titulo` | texto | sí | Título |
| `datos.identificacion.autor` | texto | sí | Autoría, o «desconocida» |
| `datos.identificacion.anio` | texto | sí | Año o «sin fecha» |
| `datos.identificacion.tipo` | texto | sí | Tipo de documento |
| `datos.identificacion.enlace` | texto | sí | Enlace permanente, si existe |
| `datos.procedencia` | texto | sí | Archivo, fondo, colección o persona que lo conserva |
| `datos.descripcion` | texto | sí | Qué es y qué se ve, se lee o se oye |
| `datos.fragmento` | texto | sí | Fragmento relevante, copiado como está |
| `datos.localizador` | texto | sí | Página, folio o minuto |
| `datos.contexto` | texto | sí | Quién lo hizo, cuándo, para qué y con qué medios |
| `datos.pregunta` | texto | sí | Pregunta de investigación |
| `datos.argumento` | texto | sí | Por qué debería entrar al archivo |
| `datos.relaciones` | objeto | sí | Relaciones con otras fuentes del archivo |
| `datos.relaciones.ids` | lista | sí |  |
| `datos.relaciones.texto` | texto | sí | Qué confirma, discute o cambia |
| `datos.ubicacion` | texto | sí | Dónde ocurre, con la precisión que dé la fuente |
| `datos.contradicciones` | texto | sí | Con qué choca, dentro o fuera del archivo |
| `datos.silencios` | texto | sí | Quién o qué no aparece |
| `datos.limitaciones` | texto | sí | Qué no permite sostener |
| `datos.derechos` | texto | sí | De quién son los derechos y qué condiciones éticas tiene |
| `datos.autoria` | texto | sí | Nombre, iniciales o grupo, como quieran figurar |
| `sustentacion` | texto | sí | Defensa de la propuesta ante el grupo |
| `revisiones` | lista | sí |  |
| `revisiones[].fecha` | texto | sí |  |
| `revisiones[].quien` | texto | sí |  |
| `revisiones[].decision` | texto | sí | Valores: ajustes, aprobada, incorporada |
| `revisiones[].comentario` | texto | sí |  |
| `revisiones[].registro` | texto | no | Identificador que recibió al incorporarse |
| `historial` | lista | sí |  |
| `historial[].estado` | texto | sí | Valores: borrador, validada, sustentada, en-revision, con-ajustes, aprobada, incorporada |
| `historial[].fecha` | texto | sí |  |
| `historial[].nota` | texto | sí |  |
| `versiones` | lista | sí | Copia de la propuesta cada vez que se envió |
| `versiones[].n` | entero | sí |  |
| `versiones[].fecha` | texto | sí |  |
| `versiones[].datos` | objeto | sí |  |

## propuesta

Propuesta de una fuente, lista para revisión. Quince campos completos. Es la validación formal: no juzga si la propuesta es buena.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `tipo` | texto | sí | Siempre: cienaga-propuesta |
| `version` | texto | sí | Siempre: 1 |
| `id` | texto | sí |  |
| `curso` | texto | sí | Valores: identidad-regional, epistemologias, estudios-afrocolombianos |
| `estado` | texto | sí | Valores: borrador, validada, sustentada, en-revision, con-ajustes, aprobada, incorporada |
| `datos` | objeto | sí |  |
| `datos.identificacion` | objeto | sí | Identificación bibliográfica |
| `datos.identificacion.titulo` | texto | sí | Título |
| `datos.identificacion.autor` | texto | sí | Autoría, o «desconocida» |
| `datos.identificacion.anio` | texto | sí | Año o «sin fecha» |
| `datos.identificacion.tipo` | texto | sí | Tipo de documento |
| `datos.identificacion.enlace` | texto | sí | Enlace permanente, si existe |
| `datos.procedencia` | texto | sí | Archivo, fondo, colección o persona que lo conserva |
| `datos.descripcion` | texto | sí | Qué es y qué se ve, se lee o se oye |
| `datos.fragmento` | texto | sí | Fragmento relevante, copiado como está |
| `datos.localizador` | texto | sí | Página, folio o minuto |
| `datos.contexto` | texto | sí | Quién lo hizo, cuándo, para qué y con qué medios |
| `datos.pregunta` | texto | sí | Pregunta de investigación |
| `datos.argumento` | texto | sí | Por qué debería entrar al archivo |
| `datos.relaciones` | objeto | sí | Relaciones con otras fuentes del archivo |
| `datos.relaciones.ids` | lista | sí |  |
| `datos.relaciones.texto` | texto | sí | Qué confirma, discute o cambia |
| `datos.ubicacion` | texto | sí | Dónde ocurre, con la precisión que dé la fuente |
| `datos.contradicciones` | texto | sí | Con qué choca, dentro o fuera del archivo |
| `datos.silencios` | texto | sí | Quién o qué no aparece |
| `datos.limitaciones` | texto | sí | Qué no permite sostener |
| `datos.derechos` | texto | sí | De quién son los derechos y qué condiciones éticas tiene |
| `datos.autoria` | texto | sí | Nombre, iniciales o grupo, como quieran figurar |
| `sustentacion` | texto | sí | Defensa de la propuesta ante el grupo |
| `revisiones` | lista | sí |  |
| `revisiones[].fecha` | texto | sí |  |
| `revisiones[].quien` | texto | sí |  |
| `revisiones[].decision` | texto | sí | Valores: ajustes, aprobada, incorporada |
| `revisiones[].comentario` | texto | sí |  |
| `revisiones[].registro` | texto | no | Identificador que recibió al incorporarse |
| `historial` | lista | sí |  |
| `historial[].estado` | texto | sí | Valores: borrador, validada, sustentada, en-revision, con-ajustes, aprobada, incorporada |
| `historial[].fecha` | texto | sí |  |
| `historial[].nota` | texto | sí |  |
| `versiones` | lista | sí | Copia de la propuesta cada vez que se envió |
| `versiones[].n` | entero | sí |  |
| `versiones[].fecha` | texto | sí |  |
| `versiones[].datos` | objeto | sí |  |

## recorridos

Recorridos guiados.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `[].t` | texto | sí | Título o texto visible |
| `[].q` | texto | sí | Pregunta |
| `[].intro` | texto | sí |  |
| `[].img` | texto | sí |  |
| `[].est` | lista | sí |  |
| `[].est[].t` | texto | sí | Título o texto visible |
| `[].est[].p` | texto | sí | Personas o párrafos, según el archivo |
| `[].est[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `[].est[].l` | lista | sí | Lugares |
| `[].est[].o` | texto | sí |  |
| `[].contra` | lista | sí | Contradicciones o controversias relacionadas |
| `[].acts` | lista | sí |  |
| `[].pend` | texto | sí |  |
| `[].sem` | lista | sí |  |

## red

Relaciones entre personas, lugares y documentos.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `version` | texto | sí | Versión del conjunto de datos |
| `fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `tipos` | objeto | sí |  |
| `clases_org` | objeto | sí |  |
| `puertos` | lista | sí |  |
| `actores` | lista | sí |  |
| `actores[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `actores[].tipo` | texto | sí | Tipo, según el vocabulario del archivo |
| `actores[].n` | texto | sí | Nombre visible |
| `actores[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `actores[].lugar` | texto o vacío | sí | Lugar |
| `actores[].t` | texto | sí | Título o texto visible |
| `relaciones` | lista | sí |  |
| `relaciones[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `relaciones[].de` | texto | sí | Extremo inicial |
| `relaciones[].a` | texto | sí | Extremo final |
| `relaciones[].tipo` | texto | sí | Tipo, según el vocabulario del archivo |
| `relaciones[].periodo` | lista o vacío | sí | Años en que ocurre. Vacío si no se conocen |
| `relaciones[].estatuto` | texto | sí | Qué tan firme es la afirmación. Valores: documentada, inferida, hipotetica, controvertida, refutada, pendiente, representacion |
| `relaciones[].fuentes` | lista | sí |  |
| `relaciones[].fuentes[].fuente` | texto | sí | Identificador de la fuente |
| `relaciones[].fuentes[].verificacion` | texto | sí | Qué documento se consultó. Valores: original, digital, transcripcion, referencia, indirecta, pendiente |
| `relaciones[].fuentes[].localizador` | vacío | sí | Página, folio o minuto |
| `relaciones[].afirma` | texto | sí | Qué se afirma |
| `relaciones[].quien` | texto | sí | Quién lo afirma |
| `relaciones[].evidencia` | texto | sí | Con qué evidencia |
| `relaciones[].contradice` | lista | sí | Controversias en las que participa |
| `relaciones[].falta` | texto | sí | Qué falta comprobar |
| `horizonte` | lista | sí |  |
| `horizonte[].n` | texto | sí | Nombre visible |
| `horizonte[].lugar` | texto o vacío | sí | Lugar |
| `horizonte[].hay` | texto | sí |  |
| `buscar` | lista | sí |  |
| `cautelas` | lista | sí |  |

## registro

Personas, organizaciones, cifras, afirmaciones, acontecimientos, controversias y misiones.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `version` | texto | sí | Versión del conjunto de datos |
| `fechaVersion` | texto | sí | Fecha de la versión, para mostrarla |
| `fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `alcances` | objeto | sí |  |
| `cifras` | lista | sí |  |
| `cifras[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `cifras[].v` | entero | sí | Valor o versiones, según el archivo |
| `cifras[].w` | vacío o entero | sí | Ancho en píxeles |
| `cifras[].t` | texto | sí | Título o texto visible |
| `cifras[].quien` | texto | sí | Quién lo afirma |
| `cifras[].cuando` | texto | sí |  |
| `cifras[].fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `cifras[].inst` | texto | sí |  |
| `cifras[].al` | texto | sí |  |
| `cifras[].ok` | sí o no | sí |  |
| `cifras[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `cifras[].nota` | texto | sí | Nota del equipo |
| `cifras[].cad` | lista | sí |  |
| `cifras[].inv` | lista | sí |  |
| `cifras[].her` | entero o vacío | sí |  |
| `cifras[].mas` | sí o no | sí |  |
| `cifras[].pos` | lista | sí |  |
| `tipos` | objeto | sí |  |
| `periodos` | lista | sí |  |
| `noche` | lista | sí |  |
| `noche[].h` | texto | sí | Alto en píxeles, u horas de la semana en el aula |
| `noche[].m` | entero | sí |  |
| `noche[].d` | entero | sí | Definición |
| `noche[].txt` | texto | sí | Texto |
| `noche[].con` | texto | sí |  |
| `noche[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `orgs` | lista | sí |  |
| `orgs[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `orgs[].n` | texto | sí | Nombre visible |
| `orgs[].t` | texto | sí | Título o texto visible |
| `misiones` | lista | sí |  |
| `misiones[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `misiones[].t` | texto | sí | Título o texto visible |
| `misiones[].obra` | texto | sí |  |
| `misiones[].pri` | entero | sí |  |
| `misiones[].por` | texto | sí | Razón o responsable |
| `misiones[].obj` | lista | sí | Objetivos |
| `misiones[].pista` | texto | sí | Dónde empezar a buscar |
| `misiones[].tema` | texto | sí |  |
| `misiones[].estado` | texto | sí | Estado |
| `afirm` | lista | sí | Afirmaciones relacionadas |
| `afirm[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `afirm[].tipo` | texto | sí | Tipo, según el vocabulario del archivo |
| `afirm[].txt` | texto | sí | Texto |
| `afirm[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `eventos` | lista | sí |  |
| `eventos[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `eventos[].f` | texto | sí | Fuentes que lo sostienen, por identificador |
| `eventos[].per` | texto | sí | Periodo |
| `eventos[].txt` | texto | sí | Texto |
| `eventos[].src` | lista | sí | Fuentes |
| `eventos[].tipo` | texto | sí | Tipo, según el vocabulario del archivo |
| `eventos[].p` | lista | sí | Personas o párrafos, según el archivo |
| `eventos[].l` | lista | sí | Lugares |
| `personas` | lista | sí | Personas relacionadas |
| `personas[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `personas[].n` | texto | sí | Nombre visible |
| `personas[].rol` | texto | sí | Papel en el archivo |
| `personas[].oc` | texto | sí | Ocupación o cargo |
| `personas[].part` | texto | sí | Participación |
| `personas[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `personas[].cert` | texto | sí | Certeza de la identificación |
| `personas[].var` | texto | sí | Variantes y contradicciones |
| `personas[].org` | lista | sí | Organizaciones |
| `personas[].proc` | texto | sí | Procedencia documentada |
| `contra` | lista | sí | Contradicciones o controversias relacionadas |
| `contra[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `contra[].t` | texto | sí | Título o texto visible |
| `contra[].q` | texto | sí | Pregunta |
| `contra[].v` | lista | sí | Valor o versiones, según el archivo |
| `contra[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `contra[].l` | lista | sí | Lugares |
| `contra[].p` | lista | sí | Personas o párrafos, según el archivo |
| `contra[].c` | lista | sí | Clave de la capa |
| `contra[].m` | texto | sí |  |

## secciones

Textos de las secciones temáticas.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `*.t` | texto | sí | Título o texto visible |
| `*.i` | texto | sí |  |
| `*.intro` | lista | sí |  |
| `*.b` | lista | sí |  |
| `*.b[].t` | texto | sí | Título o texto visible |
| `*.b[].p` | texto | sí | Personas o párrafos, según el archivo |
| `*.b[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `*.b[].l` | lista | sí | Lugares |
| `*.b[].x` | texto | sí |  |
| `*.tabla` | objeto | no |  |
| `*.tabla.t` | texto | sí | Título o texto visible |
| `*.tabla.p` | texto | sí | Personas o párrafos, según el archivo |
| `*.tabla.f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `*.piezas` | lista | no |  |
| `*.guia` | lista | no |  |

## talleres

Preguntas de los talleres de imagen y de escucha.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `version` | texto | sí | Versión del conjunto de datos |
| `fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `mirada` | objeto | sí |  |
| `mirada.preguntas` | lista | sí | Preguntas abiertas |
| `mirada.preguntas[].k` | texto | sí | Clave corta |
| `mirada.preguntas[].n` | texto | sí | Nombre visible |
| `mirada.preguntas[].a` | texto | sí | Extremo final |
| `mirada.ejes` | lista | sí |  |
| `mirada.ejes[].n` | texto | sí | Nombre visible |
| `mirada.ejes[].q` | texto | sí | Pregunta |
| `mirada.regla` | texto | sí |  |
| `mirada.imagenes` | lista | sí |  |
| `mirada.imagenes[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `mirada.imagenes[].tipo` | texto | sí | Tipo, según el vocabulario del archivo |
| `mirada.imagenes[].t` | texto | no | Título o texto visible |
| `mirada.imagenes[].de` | texto | no | Extremo inicial |
| `mirada.imagenes[].pie` | texto | no | Pie de la imagen |
| `escucha` | objeto | sí |  |
| `escucha.ejercicios` | lista | sí |  |
| `escucha.ejercicios[].n` | texto | sí | Nombre visible |
| `escucha.ejercicios[].q` | texto | sí | Pregunta |
| `escucha.piezas` | lista | sí |  |

## tiempos

Periodos, carriles, fechas y mapas históricos.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `version` | texto | sí | Versión del conjunto de datos |
| `fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `periodos` | lista | sí |  |
| `periodos[].k` | texto | sí | Clave corta |
| `periodos[].desde` | entero | sí | Comienzo |
| `periodos[].hasta` | entero | sí | Final |
| `periodos[].n` | texto | sí | Nombre visible |
| `periodos[].q` | texto | sí | Pregunta |
| `carriles` | lista | sí | Hilos a los que pertenece |
| `carriles[].k` | texto | sí | Clave corta |
| `carriles[].n` | texto | sí | Nombre visible |
| `carriles[].q` | texto | sí | Pregunta |
| `marcas` | lista | sí |  |
| `marcas[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `marcas[].desde` | texto | sí | Comienzo |
| `marcas[].hasta` | texto | sí | Final |
| `marcas[].prec` | texto | sí | Precisión de la fecha. Valores: dia, mes, anio, aprox, intervalo, disputada |
| `marcas[].carriles` | lista | sí | Hilos a los que pertenece |
| `marcas[].nota` | texto | no | Nota del equipo |
| `marcas[].disputa` | texto | no | Controversia sobre la fecha |
| `marcas[].alternativas` | lista | no | Otras fechas propuestas |
| `sin_fecha` | lista | sí |  |
| `sin_fecha[].ref` | texto | sí | Registro al que remite |
| `sin_fecha[].carril` | texto | sí |  |
| `sin_fecha[].por` | texto | sí | Razón o responsable |
| `presencias` | objeto | sí |  |
| `relaciones` | objeto | sí |  |
| `mapas` | lista | sí |  |
| `mapas[].id` | texto | sí | Identificador permanente. No se reutiliza. |
| `mapas[].t` | texto | sí | Título o texto visible |
| `mapas[].f` | texto | sí | Fuentes que lo sostienen, por identificador |
| `mapas[].img` | texto | sí |  |
| `mapas[].anio` | entero | sí | Año o rango de publicación |
| `mapas[].caja` | lista | sí | Oeste, este, sur y norte, en grados |
| `mapas[].escalas` | lista | sí |  |
| `mapas[].georef` | texto | sí | Archivo con los puntos de control |
| `mapas[].metodo` | texto | sí | Cómo se obtuvo |
| `mapas[].error_control_km` | número | sí | Error medio en los puntos de control |
| `mapas[].error_prueba_km` | número | sí | Error medio en puntos que no entraron al cálculo |
| `mapas[].advertencia` | texto | sí | Lo que no debe leerse en el mapa |
| `faltan` | lista | sí |  |
| `faltan[].escala` | texto | sí |  |
| `faltan[].que` | texto | sí |  |
| `faltan[].para` | texto | sí |  |

## travesia

Escenas de la travesía.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `[].k` | texto | sí | Clave corta |
| `[].a` | texto | sí | Extremo final |
| `[].t` | texto | sí | Título o texto visible |
| `[].cam` | lista | sí |  |
| `[].p` | lista | sí | Personas o párrafos, según el archivo |
| `[].n` | texto | sí | Nombre visible |
| `[].r` | lista | sí | Trazos: lugar, lugar, estado y, si hace falta, curvatura del dibujo |
| `[].l` | lista | sí | Lugares |
| `[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `[].ir` | lista | sí |  |
| `[].via` | entero | no |  |
| `[].noche` | entero | no |  |
| `[].nums` | lista | no |  |
| `[].img` | texto | no |  |
| `[].fin` | entero | no |  |

## versiones

Asuntos en disputa y momentos del silencio.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `version` | texto | sí | Versión del conjunto de datos |
| `fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `temas` | lista | sí | Temas asignados |
| `temas[].k` | texto | sí | Clave corta |
| `temas[].t` | texto | sí | Título o texto visible |
| `temas[].q` | texto | sí | Pregunta |
| `temas[].contra` | lista | sí | Contradicciones o controversias relacionadas |
| `temas[].afirm` | lista | sí | Afirmaciones relacionadas |
| `temas[].vacio` | texto | sí | Qué falta en el archivo sobre este asunto |
| `trouillot` | objeto | sí |  |
| `trouillot.fuente` | texto | sí | Identificador de la fuente |
| `trouillot.cita` | texto | sí |  |
| `trouillot.verificada` | texto | sí |  |
| `trouillot.url` | texto | sí | Dirección web, siempre https |
| `trouillot.momentos` | lista | sí |  |
| `trouillot.momentos[].k` | texto | sí | Clave corta |
| `trouillot.momentos[].n` | texto | sí | Nombre visible |
| `trouillot.momentos[].d` | texto | sí | Definición |
| `trouillot.momentos[].ej` | texto | sí |  |
| `trouillot.momentos[].ref` | texto | sí | Registro al que remite |
| `registro` | objeto | sí |  |

## vocabulario

Variantes de nombres y categorías de las fuentes.

| Campo | Tipo | Obligatorio | Qué es |
|---|---|---|---|
| `version` | texto | sí | Versión del conjunto de datos |
| `fecha` | texto | sí | Fecha, en formato AAAA-MM-DD cuando es completa |
| `entradas` | lista | sí |  |
| `entradas[].formas` | lista | sí | Formas que aparecen en los documentos |
| `entradas[].ref` | lista | sí | Registro al que remite |
| `entradas[].tipo` | texto | sí | Tipo, según el vocabulario del archivo |
| `entradas[].contexto` | texto | sí | Contexto de producción |
| `entradas[].f` | lista | sí | Fuentes que lo sostienen, por identificador |
| `idiomas` | objeto | sí |  |
