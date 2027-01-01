# Procedimiento de recuperación

La versión pública sigue siendo la 3.1.0. Nada de la versión 4 está publicado.

## Apagar un espacio

En `js/modulos.js`, escribe su clave en la lista:

    const APAGADOS=['escucha'];

Las claves son `evidencia`, `mirada`, `relaciones`, `tiempos`, `escucha`, `versiones`, `propuesta` y `buscar`. El espacio sale del índice, de las rutas y de los enlaces. Sus datos y las notas de quien lo usó se conservan. Una prueba automática apaga los ocho a la vez y comprueba que el resto funciona.

## Volver a la 3.1.0

- **Con Git.** El trabajo nuevo está en la rama `cienaga/aula-atlas-4`. La rama principal no cambió: basta con no unirlas. Si ya se hubieran unido, se revierte ese cambio con `git revert`, que no borra historia.
- **Con una copia.** `cienaga-aula-3.1.0.zip` contiene la carpeta completa de la versión publicada.

## Datos de las personas

La versión 4 no modifica lo que guardó la 3.1. Usa cuatro casilleros nuevos del navegador: `cienaga-mirada-v1`, `cienaga-escucha-v1`, `cienaga-silencios-v1` y `cienaga-propuestas-v1`. Al volver atrás quedan guardados sin estorbar.

## Si algo falla después de publicar

1. Apaga el espacio que falla y publica ese único cambio.
2. Si falla el sitio entero, revierte la unión.
3. Sube el número de `?v=` para que los navegadores no usen archivos viejos.
