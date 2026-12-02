# Registro de actividades de tratamiento (borrador interno)

**Borrador**, no publicado. Sigue los apartados del art. 30.1 RGPD. Revisión: 02-12-2026, sobre el código de la rama `tarea/legal-2`.

Regla de este documento: **solo se apunta lo que hace el código** (con el archivo donde se ve). Lo que el código no permite saber (contratos, plazos de terceros, cómo se borra a mano, etc.) va marcado **[PENDIENTE]**, aunque la política publicada en `/privacidad` lo afirme: en ese caso se cita la política, pero sigue pendiente de comprobar.

## Datos comunes

- **Responsable:** el titular de la web que figura en `/privacidad` (`OWNER_NAME` en `src/pages/PrivacidadPage.jsx`), particular, sin actividad económica según esa página. Contacto: el correo de esa misma página.
- **Delegado de protección de datos:** [PENDIENTE] (el código no dice nada; decidir si hace falta y apuntarlo).
- **Correo donde llegan los formularios:** el buzón configurado en la cuenta de Web3Forms. El código solo tiene la clave pública (`VITE_WEB3FORMS_KEY`); el buzón destino no se ve. [PENDIENTE] confirmar el buzón y su proveedor (la política dice Gmail).
- **Medidas técnicas que sí se ven en el código** (`vercel.json`): HTTPS, CSP aplicada (no solo de informe) cuyo `connect-src` permite `'self'`, `api.web3forms.com`, `nominatim.openstreetmap.org`, `vercel.live` y `wss://ws-us3.pusher.com` (estos dos últimos son de la barra de comentarios de las previews de Vercel; el código de la web solo llama a los tres primeros); `Referrer-Policy: strict-origin` (a otros sitios solo se manda el dominio, no la ruta ni los parámetros); `Permissions-Policy` sin cámara, micrófono, geolocalización ni pago. No hay cookies propias ni servidor propio (web estática).
- **Medidas organizativas:** [PENDIENTE] (acceso al buzón y a los paneles de Vercel y Web3Forms, doble factor, quién tiene acceso).

---

## 1. Analítica de uso: Vercel Web Analytics

- **Código:** `src/App.jsx` (`<Analytics beforeSend={redactAnalyticsEvent} />`), `src/lib/analyticsPrivacy.js`, paquete `@vercel/analytics` 2.0.1. El script se carga desde el propio dominio (`/_vercel/insights/script.js`).
- **Finalidad:** medir de forma agregada qué páginas se visitan.
- **Interesados:** visitantes de la web.
- **Datos que manda el código:** la URL de cada página vista **sin parámetros ni fragmento** (`beforeSend` quita `?…` y `#…`; test en `tests/analytics-privacy.test.mjs`). No hay eventos personalizados (`track()` no se usa en ningún sitio).
- **Datos que añade Vercel por su cuenta** (IP, navegador, país, procedencia, identificador de visita): no se ven en el código. [PENDIENTE] contrastar con la documentación de Vercel; la política dice que el identificador se descarta a las 24 horas y que no usa cookies.
- **Base legal:** la que declara la política: interés legítimo (art. 6.1.f RGPD). [PENDIENTE] hacer y guardar la ponderación del interés legítimo.
- **Destinatarios / encargado:** Vercel Inc. (EE. UU.). [PENDIENTE] confirmar que el DPA de Vercel está aceptado para esta cuenta.
- **Transferencias internacionales:** EE. UU.; la política invoca el Data Privacy Framework. [PENDIENTE] comprobar que Vercel sigue certificada.
- **Plazo de conservación:** depende del plan de Vercel, que el código no indica. [PENDIENTE] confirmar el plan y su periodo (la política dice 1 mes en el gratuito y 12 en los de pago).

## 2. Rendimiento: Vercel Speed Insights

- **Código:** `src/App.jsx` (`<SpeedInsights beforeSend={redactAnalyticsEvent} />`), paquete `@vercel/speed-insights` 2.1.0, script en `/_vercel/speed-insights/script.js`.
- **Finalidad:** saber si la web carga rápido (métricas de velocidad), en conjunto.
- **Interesados:** visitantes.
- **Datos que manda el código:** métricas de carga del navegador y la URL sin parámetros ni fragmento (mismo `beforeSend`).
- **Datos que añade Vercel:** [PENDIENTE], como en el punto 1.
- **Base legal, destinatarios, transferencias y plazo:** igual que el punto 1, con los mismos [PENDIENTE].

## 3. Formulario de feedback «¿Qué te falta?» (Web3Forms)

- **Código:** `src/components/FeedbackWidget.jsx` (POST a `https://api.web3forms.com/submit`).
- **Finalidad:** leer sugerencias y, si dejan email, responder.
- **Interesados:** visitantes que escriben.
- **Datos que manda el código:** `message` (texto libre), `email` (solo si lo escriben), `pagina` (ruta **con** parámetros) y `url` (dirección completa, `window.location.href`, también con parámetros y fragmento). El asunto lleva la ruta con parámetros. Ojo: los parámetros pueden llevar la universidad, el grado, los destinos del comparador o las respuestas de City Match; la política lo cubre al decir «su dirección completa». Lo que registre Web3Forms además (IP, fecha) no se ve en el código: [PENDIENTE] contrastar con su DPA.
- **Sin clave configurada:** en vez de enviar, abre `mailto:` con el texto; entonces lo envía el proveedor de correo del usuario.
- **Base legal:** la que declara la política: consentimiento (art. 6.1.a), al enviar.
- **Destinatarios / encargado:** Web3Forms (Web3Creative, India) y el buzón de destino. Subencargados según la política (AWS, Cloudflare, Hetzner, CleanTalk, Akismet): [PENDIENTE] contrastar con el DPA vigente de Web3Forms y confirmar que está aceptado.
- **Transferencias internacionales:** India (Web3Forms) y EE. UU. (antispam y, si es Gmail, Google). La política invoca cláusulas tipo y DPF. [PENDIENTE] comprobarlo en los contratos.
- **Plazo de conservación:** la política dice 12 meses en nuestro correo y hasta 3 años en Web3Forms. Nada de eso lo hace el código. [PENDIENTE] cómo y cuándo se borra el correo (procedimiento) y confirmar los 3 años en el DPA.

## 4. Formulario «Comparte tu experiencia» (Web3Forms)

- **Código:** `src/components/experiences/ShareExperienceModal.jsx`; las experiencias aprobadas se publican a mano en `src/data/cityExperiences.js`.
- **Finalidad:** revisar la experiencia y, si se aprueba, publicarla en la ficha de la ciudad y en la portada.
- **Interesados:** estudiantes que la envían.
- **Datos que manda el código:** `ciudad`, `curso`, `universidad_origen`, `universidad_destino` (o «no indicada»), `nombre_o_alias`, `publicar_sin_nombre`, `valoracion`, `experiencia`, `email` (solo si lo escriben), `consentimiento_publicacion` (texto de la casilla + fecha y hora ISO) y `para_publicar` (bloque listo para pegar, **sin email** y sin el nombre si piden salir sin nombre).
- **Datos publicados:** nombre o alias (o «Anónimo»), universidades, curso, valoración y texto. Nunca el email.
- **Sin clave configurada:** `mailto:` como en el punto 3.
- **Base legal:** la que declara la política: consentimiento (art. 6.1.a), con casilla.
- **Destinatarios:** Web3Forms y el buzón (como el punto 3); lo publicado, cualquier visitante.
- **Transferencias:** como el punto 3.
- **Plazo de conservación:** la política dice: publicada, mientras siga publicada o hasta que se retire el consentimiento; no publicada, se borra del correo en un mes; el email, como máximo a los 12 meses; Web3Forms, hasta 3 años. [PENDIENTE] procedimiento de borrado manual y confirmación del plazo de Web3Forms.

## 5. Asistente del Learning Agreement (Web3Forms)

- **Código:** `src/pages/LearningAgreementPage.jsx` (`sendRequest`).
- **Finalidad:** preparar una propuesta orientativa de equivalencias y enviarla por email.
- **Interesados:** estudiantes que la piden.
- **Datos que manda el código:** `nombre`, `email` (obligatorio), `universidad_origen`, `grado`, `ciudad_destino`, `universidad_destino`, `asignaturas`, `creditos_ects`, `idioma`. El asunto lleva el nombre y el destino.
- **Si el envío falla o no hay clave:** `mailto:` con el mismo contenido, o copiarlo para mandarlo desde su correo.
- **Base legal:** la que declara la política: ejecución de la solicitud del interesado (art. 6.1.b).
- **Destinatarios y transferencias:** como el punto 3; con el `mailto:`, también el proveedor de correo del usuario.
- **Plazo de conservación:** la política dice 6 meses después de contestar en nuestro correo y hasta 3 años en Web3Forms. [PENDIENTE] procedimiento de borrado y confirmación del plazo de Web3Forms.

## 6. Almacenamiento en el navegador (localStorage y sessionStorage)

El almacenamiento en sí es local: el código no envía estas claves a ningún servidor. Pero algunos valores guardados sí salen cuando el usuario usa una función: el borrador del asistente, al enviarlo (punto 5); la ciudad de origen de la beca, a Nominatim al calcular la distancia; y los parámetros que se recuperan de la sesión y vuelven a la URL (comparador, City Match, región del listado), dentro de la URL completa que manda el feedback (punto 3). Se apunta aquí para tener el inventario; no requiere base legal del RGPD en el sentido de un tratamiento por nuestra parte, y la política lo trata como almacenamiento necesario para funciones que pide el usuario (art. 22.2 LSSI). [PENDIENTE] confirmar ese encaje con asesoría.

**localStorage** (dura hasta que el usuario borra los datos del sitio):

| Clave | Qué guarda | Código | Cuándo se borra |
|---|---|---|---|
| `tmate-theme` | tema claro u oscuro, si el usuario lo elige | `src/hooks/useTheme.js` | nunca por código |
| `tmate-hero-video-paused` | `"1"` si se pausó el vídeo de la portada | `src/pages/HomePage.jsx` | al volver a reproducir |
| `tmate_la_checklist` | casillas marcadas del checklist del Learning Agreement | `src/pages/LearningAgreementPage.jsx` | nunca por código |
| `tmate_la_wizard_draft` | borrador del asistente, **con nombre y email** si se escribieron, y el resto de campos del punto 5 | `src/pages/LearningAgreementPage.jsx` | al enviar con éxito o al abrir el `mailto:` sin clave; si el envío falla, se queda |
| `mabroad:universidad` | universidad, grado y campus de «Mi universidad» (también si llega por `?uni=…&grado=…`) | `src/hooks/useUniversity.jsx` | al pulsar «Quitar» |

**sessionStorage** (dura lo que la pestaña):

| Clave | Qué guarda | Código |
|---|---|---|
| `mabroad:sesion:url:comparar` | parámetros `cities`, `orden`, `programa` del comparador | `src/pages/ComparePage.jsx` |
| `mabroad:sesion:url:city-match` | respuestas (`r`) e imprescindibles (`imp`) de City Match | `src/pages/CityMatchPage.jsx` |
| `mabroad:sesion:url:home` | región del listado (`region`) | `src/pages/HomePage.jsx` |
| `mabroad:sesion:mapa:pais`, `mabroad:sesion:mapa:filtro` | país y filtro del mapa | `src/components/WorldMap.jsx` |
| `mabroad:sesion:beca:origen`, `mabroad:sesion:beca:destino` | ciudad de origen (texto libre) y destino de la calculadora | `src/pages/BecaErasmusPage.jsx` |
| `mabroad:sesion:vistos` | últimas 8 fichas vistas | `src/hooks/useSessionMemory.js` |
| `mabroad:invitacion-universidad` | `"1"` si se cerró la invitación de «Mi universidad» | `src/hooks/useUniversity.jsx` |
| `tmate:scroll-positions` | posición de scroll por entrada del historial | `src/components/ScrollRestoration.jsx` |

**Código sin uso:** `src/lib/cities.js` define `tmate:favorites` (localStorage) y `tmate:compare` (sessionStorage), y `src/hooks/useFavorites.js` los envuelve, pero ningún componente los llama: hoy no se guarda nada con esas claves. Si se activan, hay que añadirlos aquí y en `/privacidad`.

---

## Otros flujos que se ven en el código (fuera del alcance pedido)

- **Nominatim (OpenStreetMap Foundation, Reino Unido):** `geocodeCity()` en `src/lib/cityCoords.js` manda la ciudad de origen que escribe el usuario, solo al pulsar «Calcular distancia» en `/beca-erasmus`. Lo recibe directamente desde el navegador (con su IP). Recogido en `/privacidad`.
- **Alojamiento (Vercel):** registros de servidor de cada petición. No se ven en el código. [PENDIENTE] plazo de conservación de Vercel.
- **Fotos de Wikimedia Commons y Unsplash:** el navegador las pide a esos servidores (ven la IP). No hay envío de otros datos.

## Pendientes, en resumen

1. Contratos: DPA de Vercel y de Web3Forms aceptados, subencargados y garantías de transferencia vigentes.
2. Plazos de terceros: Vercel (analítica y registros) y Web3Forms (3 años según la política).
3. Procedimiento de borrado manual del buzón (12 meses / 1 mes / 6 meses según el formulario).
4. Buzón de destino de Web3Forms y su proveedor.
5. Ponderación del interés legítimo de la analítica.
6. Medidas organizativas (accesos, doble factor) y si hace falta DPD.
7. Encaje del almacenamiento local en el art. 22.2 LSSI, con asesoría.
