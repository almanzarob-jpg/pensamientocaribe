# Diagnóstico de la versión 3.1.0

Hecho el 1 de enero de 2027 sobre una rama aparte, antes de escribir código nuevo.

## Lo que se conserva

Las diez secciones, las direcciones, los identificadores y las 99 obras siguen igual. También la travesía, el cruce de temas, los recorridos, la libreta, las misiones, el modo clase y los datos que cada persona tiene guardados en su navegador. El sitio sigue siendo HTML, CSS y JavaScript sin compilación, porque así lo puede mantener una sola persona y abrirse en un teléfono con mala señal.

## Lo que limitaba la investigación

| Problema | Consecuencia | Respuesta |
|---|---|---|
| Una sola etiqueta decía a la vez quién leyó la fuente, qué tan segura es la afirmación y dónde queda el lugar | Un punto exacto en el mapa parecía volver cierta la afirmación | Cuatro preguntas separadas, con vocabulario propio |
| No se sabía si un humano había revisado cada registro | La lectura asistida podía pasar por cotejo | Cada registro dice si alguien lo revisó. Hoy ninguno lo está |
| El atlas filtraba por época sin distinguir la fecha del hecho de la fecha del documento | Una crónica de 2014 se leía como testimonio de 1928 | Fecha del acontecimiento, del documento y de la interpretación |
| El mapa de vapores de 1924 era una ilustración | No se podía comparar con la costa | Superposición georreferenciada, con su error a la vista |
| La red mostraba temas que comparten fuentes, sin decir qué relación hay | El cruce se podía leer como prueba | 45 relaciones, cada una con fuente, autor de la afirmación y lo que falta |
| Las imágenes se miraban completas y una sola vez | No había manera de discutir un detalle | Acercamiento, regiones anotadas y comparación |
| El audio solo enlazaba | No se podía citar un segundo | Fragmentos, repetición y transcripción sincronizada |
| Buscar «Cortez Bargas» no encontraba a Cortés Vargas | Las grafías de archivo quedaban fuera | Variantes, parecidos y aviso sobre el tipo de coincidencia |
| El validador era casero | Un campo mal escrito podía pasar | Esquemas públicos y Ajv |
| No había pruebas automáticas | Cada cambio se comprobaba a mano | Pruebas en dos tamaños de pantalla |

## Riesgos encontrados

- El sitio es público y estático. Nada de lo que se ponga en la carpeta queda oculto, aunque la interfaz no lo muestre. Por eso lo reservado no entra al repositorio.
- No hay servidor ni cuentas. Un flujo de aprobación dentro de la página sería un decorado. Las propuestas viajan como archivo entre estudiante y docente.
- Ninguna fuente primaria se ha cotejado en su original. Más código no corrige eso.
