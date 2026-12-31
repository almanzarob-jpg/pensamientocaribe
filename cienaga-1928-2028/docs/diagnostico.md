# Diagnóstico de la versión 2.3.1

Hecho el 31 de diciembre de 2026 sobre una copia. Se revisó el código completo y se abrieron las 13 páginas en Chromium, a 1366 y a 390 píxeles de ancho.

## Lo que valía la pena conservar

- El registro distingue ocho grados de afirmación y cada frase abre su evidencia.
- Las cifras se agrupan por lo que miden y no se promedian.
- La red de transmisión enseña que dos artículos pueden depender del mismo diario.
- Las ilustraciones se declaran contemporáneas y dicen qué inventan.
- El laboratorio tiene cuaderno, lectura entre pares, bitácora y revisión docente.
- No había errores de JavaScript, desbordes laterales ni campos sin etiqueta.

## Lo que limitaba el proyecto

| Problema | Qué se hizo |
|---|---|
| El sitio giraba alrededor de la matanza. La vida cotidiana, la música y el trabajo doméstico no tenían lugar | Tres secciones nuevas, cuatro recorridos y una pregunta transversal en la portada |
| Trece páginas al mismo nivel | Diez secciones con navegación interna |
| Atlas con dos escalas y siete capas generales. Un punto lleno o vacío era toda la evidencia | Cuatro escalas, diez capas y cinco estados con forma propia |
| Orihueca, Guacamayal, Tucurinca y Riofrío estaban sin coordenada. Guamachito y Tasajera no aparecían | Siete lugares de la zona ubicados con GeoNames. Suto Gende y otros siguen sin punto, y se dice |
| La biblioteca no filtraba por autoría, periodo, lugar ni formato | Diez filtros que quedan en la dirección y se pueden compartir |
| 48 fichas sin separar fuente primaria, investigación y ficción | 99 fichas con tipo, voces ausentes, alcance y límites |
| No había canciones, radio, cine ni televisión | 16 fichas sonoras y audiovisuales |
| Tras una contradicción solo quedaba una pregunta | 15 controversias con versiones, fuentes, lugares y personas |
| No existía el curso | Aula de 17 semanas, evaluación de 500 puntos y rúbricas |
| La rúbrica del laboratorio suma 100 puntos | Se conserva para las misiones y remite a la del curso |
| Fichas y textos mezclados con el código | Siete archivos JSON y un validador |
| En pantallas de menos de 900 píxeles desaparecían los enlaces del encabezado | El índice se rehízo como lista completa y cada página lleva navegación de sección |
| El mapa atrapaba el dedo al bajar por la página en el teléfono | El gesto vertical ya desplaza la página cuando el mapa no está ampliado |
| Una dirección mal escrita llevaba a la portada sin aviso | Página propia con buscador |

## Inconsistencias documentales encontradas

- F15 figuraba sin consultar. Se localizó y se leyó. El dato de 1908 sobre los trabajadores jamaiquinos está en la página 237.
- F16 atribuye miles de antillanos importados en 1928. F15 sostiene que no hubo introducción masiva. Queda como controversia 06.
- F37 tiene páginas distintas en el editor y en el índice del libro.
- F38 estaba sin editorial. Los catálogos dan Ediciones Mito, Bogotá, 1962.
- Los archivos de Wikimedia Commons sobre el retrato de los cinco dirigentes no coinciden en lo que les ocurrió a algunos ni en la fecha. Queda como controversia 09.
- La dirección de La langosta azul se atribuye de dos maneras. Queda como controversia 13.
- El radioteatro de La casa grande tiene dos fechas en la misma institución. Queda como controversia 08.

## Lo que sigue pendiente

- Ninguna fuente primaria se ha cotejado en su original.
- 28 obras se conocen por cita y 4 no se han identificado del todo.
- El trazado del ferrocarril es el actual. Hace falta un plano de época.
- No hay todavía una fuente sobre las mujeres de la zona en 1928.

## Lo que se corrigió después, en la 3.1.0

- La portada apilaba nueve bloques parecidos y no decía por dónde empezar. Ahora abre con la travesía y es más corta.
- El atlas exigía saber qué buscar. La travesía da un primer camino, en orden, con las mismas fuentes.
- Los vínculos entre temas existían en los datos y no se veían. La red sumergida los muestra, junto con los cuatro pares que no comparten nada.
- Las semanas servían para leer y no para proyectar. El modo clase resuelve eso.
