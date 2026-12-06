# Guía de Grand Theft Stories

Manual público en español para jugadores y staff de FiveM. La guía incluye un índice de sistemas, controles por contexto, protocolos de prueba y plantillas Markdown que se pueden copiar en Discord. Las fichas se pueden enlazar directamente y consultar desde el móvil.

## Comprobar y compilar

Con Node.js 22 o posterior, ejecuta `npm run check` para comprobar los datos y `npm run build` para generar la web en `dist/`. El proyecto se compila sin dependencias de terceros. Sirve esa carpeta con un servidor HTTP estático para probar el resultado.

Vercel toma la configuración de `vercel.json`. La navegación por fragmentos permite abrir una ficha directamente y conservar los filtros al volver al listado. La guía y el vídeo de ejemplo se sirven desde el propio sitio.

## Actualizar el catálogo

El inventario público del 6 de diciembre de 2026 contiene 98 recursos del perfil (97 el 3 de diciembre y `rp_hunting` desde el 6). Las fichas de `data/` describen tanto los sistemas jugables como los recursos de soporte. Un sistema puede depender de varios recursos y un recurso puede sostener varios recorridos.

Al actualizar la guía, compara el perfil activo y los manifiestos con las configuraciones y las acciones que se cargan en el cliente. Comprueba los controles reemplazados por el radial y los valores que sobreescribe el perfil. Una observación en FiveM documenta el paso concreto, la fecha o la revisión y las limitaciones de esa prueba. Para una prueba pendiente, deja sin rellenar el campo opcional `evidence`.

## Pruebas e ítems

`data/pruebas.json` alimenta las páginas «Cómo probar cada sistema» (`#/pruebas`) y «Ítems de prueba» (`#/objetos`). Cada prueba lleva requisitos, ítems con su nombre interno, pasos, resultado esperado, qué revisar si falla y los puntos sin verificar. Los nombres de ítems y comandos salen del código del servidor del 5 de diciembre de 2026; un ítem con `verified: false` no se ha confirmado. La tabla de ítems y los comandos `/daritem` se generan a partir de esas pruebas. `npm run check` valida el formato, los recursos y que no haya datos privados.

## Discord

Cada plantilla conserva el Markdown al copiarse. El reporte de fallo pide vídeo accesible, minuto y segundo, contexto, frecuencia e impacto. El vídeo de la ventanilla es una simulación didáctica con el incidente en 00:08. Un reporte real requiere la grabación del fallo que comunica el jugador.

Las tipografías locales se distribuyen con las licencias incluidas en `assets/`. La ilustración de la portada se creó para esta guía.
