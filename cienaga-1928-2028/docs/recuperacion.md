# Procedimiento de recuperación

La versión pública sigue siendo la 3.1.0. Nada de la versión 4 está publicado.

## Apagar un espacio

En `js/modulos.js`, escribe su clave en la lista:

    const APAGADOS=['escucha'];

Las claves son `evidencia`, `mirada`, `relaciones`, `tiempos`, `escucha`, `versiones`, `propuesta` y `buscar`. El espacio sale del índice, de las rutas y de los enlaces. Sus datos y las notas de quien lo usó se conservan. Una prueba automática apaga los ocho a la vez y comprueba que el resto funciona.

## Volver a la 3.1.0

- **Con Git.** La versión 4 entró a la rama principal en una sola unión. Para deshacerla se busca su número con `git log --merges --oneline -- cienaga-1928-2028` y se usa `git revert -m 1 NÚMERO`. Eso no borra historia.
- **Con una copia.** `cienaga-aula-3.1.0.zip` contiene la carpeta completa de la versión publicada.

## Datos de las personas

La versión 4 no modifica lo que guardó la 3.1. Usa cuatro casilleros nuevos del navegador: `cienaga-mirada-v1`, `cienaga-escucha-v1`, `cienaga-silencios-v1` y `cienaga-propuestas-v1`. Al volver atrás quedan guardados sin estorbar.

## Si algo falla después de publicar

1. Apaga el espacio que falla y publica ese único cambio.
2. Si falla el sitio entero, revierte la unión.
3. Sube el número de `?v=` para que los navegadores no usen archivos viejos.
