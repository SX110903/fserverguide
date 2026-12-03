# Guía de Grand Theft Stories

Manual público en español para jugadores y staff de FiveM. La guía incluye un índice de sistemas, controles por contexto, protocolos de prueba y plantillas Markdown que se pueden copiar en Discord. Las fichas se pueden enlazar directamente y consultar desde el móvil.

## Comprobar y compilar

Con Node.js 22 o posterior, ejecuta `npm run check` para comprobar los datos y `npm run build` para generar la web en `dist/`. El proyecto se compila sin dependencias de terceros. Sirve esa carpeta con un servidor HTTP estático para probar el resultado.

Vercel toma la configuración de `vercel.json`. La navegación por fragmentos permite abrir una ficha directamente y conservar los filtros al volver al listado. La guía y el vídeo de ejemplo se sirven desde el propio sitio.

## Actualizar el catálogo

El inventario público del 3 de diciembre de 2026 contiene 97 recursos del perfil. Las fichas de `data/` describen tanto los sistemas jugables como los recursos de soporte. Un sistema puede depender de varios recursos y un recurso puede sostener varios recorridos.

Al actualizar la guía, compara el perfil activo y los manifiestos con las configuraciones y las acciones que se cargan en el cliente. Comprueba los controles reemplazados por el radial y los valores que sobreescribe el perfil. Una observación en FiveM documenta el paso concreto, la fecha o la revisión y las limitaciones de esa prueba. Para una prueba pendiente, deja sin rellenar el campo opcional `evidence`.

## Discord

Cada plantilla conserva el Markdown al copiarse. El reporte de fallo pide vídeo accesible, minuto y segundo, contexto, frecuencia e impacto. El vídeo de la ventanilla es una simulación didáctica con el incidente en 00:08. Un reporte real requiere la grabación del fallo que comunica el jugador.

Las tipografías locales se distribuyen con las licencias incluidas en `assets/`. La ilustración de la portada se creó para esta guía.
