# Portfolio de Julen Vallecillos

Primera propuesta de diseño en español, preparada para un alojamiento estático como GitHub Pages. No requiere instalación ni compilación. Esta es una nueva base independiente: no se ha modificado el repositorio ni la web actual.

## Estructura

1. Presentación: nombre, enfoque profesional y acceso a herramientas.
2. Especialidades: arte 3D, videojuegos, diseño digital y docencia creativa.
3. Herramientas: tarjetas con logos de marca, descripción, nivel textual y escala de tres segmentos. Filtros por área.
4. Contacto: ficha personal, contacto principal y perfiles profesionales.
5. Mi red: solo personas; inicialmente Ángel Robles, tomado de los enlaces de la web actual.

No se han añadido proyectos: esta primera fase sigue el alcance solicitado. Los logos se guardan localmente en `assets/icons/`; las fuentes de cada archivo están documentadas en `assets/icons/sources.json`. Se reutilizan logos de la web original y distribuciones de Devicon, Simple Icons y Lobe Icons.

## Personalizar antes de publicar

En `config.js`:

- **24 herramientas. Unreal Engine: bajo. Photoshop, Photopea, Android Studio y Streamlabs: medio. Las demás: alto.** Cambiar `level` a `low`, `medium` o `high`.
- El correo inicial es `yunyulen@gmail.com`; puedes cambiarlo en `email`. Con correo vacío, la ficha enlaza a LinkedIn. Con correo válido, el botón abre el cliente de correo con `mailto:`; no existe un formulario ni un servidor que envíe mensajes.
- Editar `contacts` para añadir o quitar personas. Usar enlaces HTTPS.
- Editar `tools` para cambiar nombres, descripciones o categorías: `3d`, `design`, `dev`.

En `index.html` se editan las especialidades, la presentación, los enlaces sociales, el título y la descripción. En `styles.css` se editan colores, tipografía y disposición. `script.js` gestiona filtros y tarjetas; `stars.js` dibuja y anima el fondo de estrellas.

La paleta distingue bajo (naranja), medio (ámbar) y alto (verde), siempre acompañados de texto. No se han inventado cifras de experiencia, disponibilidad ni resultados.

## Ver el diseño

Abrir `index.html` en el navegador. Los archivos funcionan en local y no dependen de servicios externos para cargar el diseño. Los enlaces externos y el contacto necesitan conexión y, para correo, un cliente de correo configurado.

## Subir a GitHub Pages

Si quieres sustituir la web por esta versión estática:

1. Guarda una copia de tu proyecto actual.
2. Copia `index.html`, `styles.css`, `config.js`, `script.js`, `stars.js` y la carpeta `assets` a la carpeta que publica GitHub Pages, manteniéndolos juntos. En un proyecto React/Vite existente, no basta con añadirlos a `src`: puedes convertir el repositorio a esta versión estática o adaptar las secciones a sus componentes.
3. En el repositorio, configura **Settings > Pages > Deploy from a branch** y selecciona la rama y carpeta que contienen los archivos; si usas una acción de compilación existente, ajusta ese flujo a la entrega estática.
4. Mantén el dominio personalizado y cualquier archivo `CNAME` existente. Si la rama publicada usa `CNAME`, su contenido debe ser `www.julenvallecillos.com`. No se incluyen cambios automáticos de DNS ni del dominio.
5. Comprueba niveles, contacto y enlaces antes de publicar.

Todas las rutas de archivos son relativas para funcionar tanto en un dominio propio como en una subcarpeta de GitHub Pages. La navegación usa anclas, sin necesidad de configurar rutas de una SPA.

## Accesibilidad y diseño adaptable

Navegación por teclado, foco visible, enlace para saltar al contenido, filtros con estado anunciado y respeto a la preferencia de movimiento reducido. Las tarjetas cambian de cuatro columnas en escritorio a dos en móvil y una en pantallas estrechas. Se usan fuentes del sistema y los niveles combinan texto, color y segmentos.


## Fondo espacial

Fondo azul noche con estrellas en movimiento suave, brillo gradual y estrellas fugaces ocasionales. La animación se pausa al ocultar la pestaña y se desactiva si el visitante prefiere movimiento reducido. Las estrellas son decorativas y no bloquean enlaces ni controles.




## Reseñas privadas (Vercel + GitHub)

Esta versión sustituye el almacenamiento local del navegador por una API de Vercel. Las reseñas se guardan en `data/reviews.json` dentro del repositorio de GitHub. Solo las reseñas con `status: "approved"` se muestran en el portfolio; las nuevas llegan como `pending`.

### Configuración necesaria en Vercel

En **Project > Settings > Environment Variables**, añade estas variables para Production (y Preview si también vas a probar allí):

- `GITHUB_TOKEN`: token de GitHub con acceso únicamente al repositorio y permiso **Contents: Read and write**.
- `GITHUB_OWNER`: usuario u organización propietaria del repositorio.
- `GITHUB_REPO`: nombre exacto del repositorio.
- `REVIEW_INVITE_TOKEN`: el secreto que usarás en el enlace privado. Genera uno largo y aleatorio y guarda exactamente el mismo valor en esta variable.

Después de guardar las variables, haz un nuevo Redeploy.

### Enlace privado

El enlace tendrá este formato:

`https://www.julenvallecillos.com/?invitar=TU_SECRETO`

Sustituye `TU_SECRETO` por el mismo valor configurado en `REVIEW_INVITE_TOKEN`. Comparte ese enlace solo con tus alumnos. El enlace es permanente mientras no cambies el secreto.

### Aprobar reseñas

1. Abre el repositorio en GitHub y entra en `data/reviews.json`.
2. Pulsa el lápiz para editarlo.
3. Busca la reseña recibida y cambia `"status": "pending"` por `"status": "approved"`.
4. Guarda el cambio con **Commit changes**. Vercel actualizará la web y la reseña aparecerá públicamente.

Para rechazar una reseña, elimínala del archivo o déjala como `pending`. No publiques el correo de los alumnos: este formulario no solicita correo.

### Importante

El enlace privado es una barrera de acceso compartida, no una verificación de identidad. Cualquiera que reciba o reenvíe el enlace podría enviar una reseña. La etiqueta de alumno invitado no debe interpretarse como una comprobación independiente de que esa persona asistió al curso. La aprobación manual permite revisar el contenido, pero tampoco prueba por sí sola la identidad.
