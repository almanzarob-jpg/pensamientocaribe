# Informe de accesibilidad y rendimiento

Medido el 1 de enero de 2027 en Chromium, con la versión 4.0.0 en desarrollo.

## Accesibilidad

Se revisaron 29 pantallas con axe-core 4.14.1, a 1280 y a 390 píxeles de ancho, con las reglas WCAG 2.0, 2.1 y 2.2 de niveles A y AA. Quedaron en cero fallas detectables. En el camino se corrigieron estas:

- Los botones del cruce de temas, de las cifras y de «1:1» tenían un nombre hablado distinto del texto visible. Dos venían de la versión 3.1.
- En las cronologías, las marcas alejadas de la selección perdían contraste.

También se probó con teclado que el foco entra y sale de la imagen, la red, las cronologías y la propuesta.

| Función | Otra manera de hacerlo |
|---|---|
| Marcar una región con el ratón | Porcentajes escritos en cuatro casillas |
| Red de relaciones | Mapa y listado con los mismos datos |
| Superposición del mapa de 1924 | Control de transparencia, texto y fichas |
| Onda sonora | Minutos escritos y lista de fragmentos |
| Color de cada estado | Forma propia y palabra |

Una herramienta automática encuentra solo una parte de las barreras. Falta una prueba con lector de pantalla y, sobre todo, con personas que lo usen.

## Rendimiento

Red lenta simulada: 1,6 megabits por segundo, 150 milisegundos de espera y un procesador cuatro veces más lento que el del equipo de prueba.

| Espacio | Código, KB | Datos y estilo, KB | Imagen, KB | Listo en |
|---|---|---|---|---|
| Portada de la 3.1.0 | 104 | 98 | 232 | 5,3 s |
| Portada | 114 | 112 | 232 | 5,5 s |
| Atlas | 114 | 115 | 593 | 5,5 s |
| Biblioteca | 114 | 112 | 575 | 5,5 s |
| Estado de la evidencia | 117 | 112 | 343 | 7,1 s |
| Contradicciones y silencios | 117 | 114 | 593 | 7,1 s |
| Cronologías entrelazadas | 118 | 115 | 532 | 7,2 s |
| Buscar | 124 | 113 | 575 | 7,2 s |
| Proponer una fuente | 131 | 112 | 535 | 7,6 s |
| La memoria que suena | 144 | 114 | 575 | 7,7 s |
| Red de relaciones | 259 | 121 | 504 | 10,3 s |
| Arqueología de la mirada | 419 | 115 | 592 | 14,1 s |

Código y datos van comprimidos, como los entrega GitHub Pages. Las imágenes incluyen las que se cargan al entrar directamente. La portada pesa 24 KB más que antes y su primer contenido grande aparece en 1,7 segundos.

Arqueología de la mirada es el espacio pesado. Annotorious dibuja con aceleración gráfica y esa pieza sola pesa 209 KB. Se descarga una vez y queda en el navegador. En clase conviene abrirla antes de empezar.

Para repetir la medición: `npm run servidor` y, en otra ventana, `node herramientas/peso.mjs`.

## Motor de Safari

Se recorrieron 21 pantallas en WebKitGTK 2.52, el motor que usa Safari, sin errores ni desbordes. También se marcó y se recuperó una nota sobre una imagen, se abrió un audio y se superpuso el mapa de 1924. No es Safari en un equipo de Apple, así que falta abrirlo allí.

## Lo que no se probó

Firefox, teléfonos físicos, lector de pantalla y una red móvil real.
