# Ciénaga, 1928-2028. Archivo crítico y aula-atlas

Versión de prueba 3.1.0, 31 de diciembre de 2026. Ninguna fuente primaria se ha cotejado aún en su original.

Sitio estático en HTML, CSS y JavaScript. No tiene dependencias ni paso de compilación. Funciona en GitHub Pages dentro de `pensamientocaribe.org/cienaga-1928-2028/`.

## Verlo en tu computador

Los datos se leen con `fetch`, así que no basta con abrir `index.html` con doble clic.

- `python3 -m http.server 8797` desde esta carpeta y luego `http://localhost:8797`.

## Dónde está cada cosa

| Carpeta | Contenido |
|---|---|
| `data/` | Todo el contenido, en JSON |
| `js/` | Vistas y herramientas. No contienen fichas |
| `css/estilo.css` | Hoja única. Lo nuevo empieza en «Versión 3» |
| `img/` | Ilustraciones de 2026 y, con prefijo `h-`, imágenes históricas |
| `docs/` | Diagnóstico, arquitectura, informe de fuentes, guías |
| `herramientas/validar.mjs` | Revisa identificadores, relaciones y puntajes |

## Cambiar contenido

1. Edita el JSON que corresponda. Los identificadores (`F01`, `L04`, `X06`) no se cambian ni se reutilizan.
2. Ejecuta `node herramientas/validar.mjs`. Debe decir «Sin errores de integridad».
3. Si cambiaste JSON o JS y ya está publicado, sube el número de `?v=4` en `index.html` y en `js/carga.js`.

## Dar clase con el sitio

Cada semana tiene el botón «Dar esta clase». Abre láminas para proyectar: pregunta, concepto, imagen, lectura, mapa, debate y las cuatro horas con reloj. Se avanza con las flechas del teclado o con un control de presentaciones. La dirección `#clase-8-7` lleva a la lámina 7 de la semana 8. Los textos salen de `data/aula.json`.

## Privacidad

La libreta, los dibujos y los borradores se guardan en el navegador de cada persona. El sitio no tiene analítica y no envía datos. La única petición externa es la tipografía, que se sirve desde Google Fonts.
