# Manual de incorporación de fuentes

Complementa el [protocolo de fuentes](protocolo-fuentes.md), que dice cómo se lee. Este documento dice dónde se escribe.

## Antes de abrir un archivo

Pregunta si la fuente puede estar en un sitio público. Una entrevista sin consentimiento, un documento inédito, una fotografía de familia o la ubicación de un lugar que una comunidad pidió no mostrar se quedan fuera del repositorio. Ocultarlos en la interfaz no basta, porque cualquiera puede leer los archivos del sitio.

## Cinco pasos

1. **La obra**, en `data/biblioteca.json`. Toma el siguiente número F libre. Los números no se reutilizan.
2. **De dónde viene**, en `data/procedencias.json`: archivo, fondo, serie, signatura, folio, enlace permanente, fecha de consulta y condición de circulación. Lo que no sepas va como `null`. La ficha pública dirá que falta.
3. **Qué sostiene**, en `data/evidencias.json`. Un registro por afirmación, con las fuentes que la apoyan y el localizador exacto.
4. **Cuándo**, en `data/tiempos.json`, si la fuente fecha algo. Puede ser un día, un intervalo, una aproximación o una fecha discutida.
5. **Con quién se relaciona**, en `data/red.json`, solo si un pasaje afirma la relación.

Cierra con `npm run comprobar`. El [diccionario de datos](diccionario-de-datos.md) explica cada campo.

## Cuatro preguntas que no se contestan juntas

- ¿Cómo se consultó? Original, copia digital, transcripción, referencia, cita indirecta o pendiente.
- ¿Qué tan preciso es el lugar?
- ¿En qué estado está la afirmación?
- ¿Se puede reproducir?

Un documento visto en su original puede mentir. Un lugar con coordenada exacta puede acompañar una hipótesis.

## Marcar algo como revisado

El campo `revision` pasa a `revisado` cuando una persona leyó la fuente y comparó el pasaje. Lleva su nombre y la fecha. Cada cambio añade una línea a `historial` con el valor anterior y el motivo. Una prueba automática no revisa nada.

## Agregar un mapa histórico

1. Comprueba los derechos y guarda la imagen en `img/`.
2. Anota al menos seis puntos reconocibles en el mapa y en la actualidad. Reserva otros para medir el error.
3. `herramientas/georreferenciar.py` muestra cómo se hizo con el mapa de 1924. Calcula la deformación, la imagen ajustada y el error de prueba.
4. Registra el mapa en `mapas`, dentro de `data/tiempos.json`, con método, error y advertencia.

Sin puntos de control no hay superposición. Un mapa que no se puede ubicar se mira en Arqueología de la mirada.

## Corregir y retirar

Una corrección conserva el valor anterior en `historial`. Una afirmación descartada pasa a `refutada` y sigue visible, porque el error también tiene historia. Si una persona o una comunidad pide retirar material, se quita del repositorio. Borrar el archivo no lo borra del historial de Git: en ese caso hay que limpiar el historial, y conviene pedir ayuda técnica antes de hacerlo.

## Lista reservada

`npm run privados` busca correos, teléfonos, claves y documentos que no deben publicarse. Puedes crear en la carpeta un archivo `privados.local.txt`, con una palabra o frase por línea. Git lo ignora y la herramienta buscará esas palabras en todo el sitio.
