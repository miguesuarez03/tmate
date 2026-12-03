# Registro de actividades de tratamiento (borrador interno)

**Borrador**, no publicado. Sigue los apartados del art. 30.1 RGPD. Revisión: 02-12-2026, sobre el código de la rama `tarea/legal-2`; decisiones de Miguel incorporadas el 02-12-2026 (rama `tarea/legal-2b`), marcadas como **Decidido**. Comprobaciones en fuentes oficiales del 03-12-2026 (rama `tarea/legal-3`), marcadas como **Comprobado**, con su enlace.

Regla de este documento: **solo se apunta lo que hace el código** (con el archivo donde se ve). Lo que el código no permite saber va marcado **[PENDIENTE]**, aunque la política publicada en `/privacidad` lo afirme, salvo que Miguel lo haya decidido (**Decidido**, con el enlace a la fuente oficial cuando la hay).

## Datos comunes

- **Responsable:** el titular de la web que figura en `/privacidad` (`OWNER_NAME` en `src/pages/PrivacidadPage.jsx`), particular, sin actividad económica según esa página. Contacto: el correo de esa misma página.
- **Delegado de protección de datos:** **Decidido:** no es obligatorio: MAbroad no es autoridad pública, no observa a personas de forma habitual, sistemática y a gran escala ni trata categorías especiales a gran escala (art. 37.1 RGPD), y no es ninguna de las entidades que enumera el art. 34.1 LOPDGDD.
- **Correo donde llegan los formularios:** **Decidido:** `hola.mabroad@gmail.com` (Gmail, Google). En el código solo está la clave pública de Web3Forms (`VITE_WEB3FORMS_KEY`); el buzón se configura en la cuenta de Web3Forms.
- **Derecho de supresión:** **Decidido:** lo atiende Miguel a mano, borrando el correo del buzón, en un plazo máximo de un mes desde la petición. La copia que guarda Web3Forms no se borra al borrar el correo: Su [DPA](https://web3forms.com/dpa) prevé ayudar a atender los derechos (apdo. 6), el borrado automático a los tres años y la devolución o eliminación al terminar el contrato, en 90 días y con salvedades para copias de seguridad (apdo. 8). **Comprobado (03-12-2026):** Web3Forms no documenta ningún botón ni API para borrar un envío concreto: su [API de envíos](https://docs.web3forms.com/getting-started/submissions-api) solo permite leer y crear, y su [política de privacidad](https://web3forms.com/privacy) dice que los envíos se borran a los tres años «unless a shorter period applies to your plan or you delete it earlier», sin explicar cómo. Lo que sí documenta es un plazo de conservación por formulario (7 días, 30 días, 3 meses, 1 año o 3 años, en «Form Settings → Advanced Options»; [novedades del 12-07-2026](https://web3forms.userjot.com/updates) y [precios](https://web3forms.com/pricing)). Para una petición de supresión concreta, el canal es el soporte (`support@web3forms.com`, el contacto de su [DPA](https://web3forms.com/dpa) y sus [condiciones](https://web3forms.com/terms), apdo. 26), pidiendo que actúen según el apdo. 6 del DPA. [PENDIENTE] confirmar en el panel si hay botón de borrar (no se ve sin entrar en la cuenta). **Decidido (03-12-2026):** plazo de conservación en Web3Forms de 30 días (todo llega al buzón); con eso la copia de Web3Forms desaparece sola en un mes, el mismo plazo máximo que nos damos para atender una supresión. Lo configura Miguel en el panel; `/privacidad` y este registro ya lo dicen.
- **Medidas técnicas que sí se ven en el código** (`vercel.json`): HTTPS, CSP aplicada (no solo de informe) cuyo `connect-src` permite `'self'`, `api.web3forms.com`, `nominatim.openstreetmap.org`, `vercel.live` y `wss://ws-us3.pusher.com` (estos dos últimos son de la barra de comentarios de las previews de Vercel; el código de la web solo llama a los tres primeros); `Referrer-Policy: strict-origin` (a otros sitios solo se manda el dominio, no la ruta ni los parámetros); `Permissions-Policy` sin cámara, micrófono, geolocalización ni pago. No hay cookies propias ni servidor propio (web estática).
- **Medidas organizativas:** **Decidido:** solo Miguel tiene acceso a las cuentas de Vercel, Web3Forms y `hola.mabroad@gmail.com`. [PENDIENTE] apuntar si las tres tienen doble factor.

---

## 1. Analítica de uso: Vercel Web Analytics

- **Código:** `src/App.jsx` (`<Analytics beforeSend={redactAnalyticsEvent} />`), `src/lib/analyticsPrivacy.js`, paquete `@vercel/analytics` 2.0.1. El script se carga desde el propio dominio (`/_vercel/insights/script.js`).
- **Finalidad:** medir de forma agregada qué páginas se visitan.
- **Interesados:** visitantes de la web.
- **Datos que manda el código:** la URL de cada página vista **sin parámetros ni fragmento** (`beforeSend` quita `?…` y `#…`; test en `tests/analytics-privacy.test.mjs`). No hay eventos personalizados (`track()` no se usa en ningún sitio).
- **Datos que añade Vercel por su cuenta:** no se ven en el código. **Comprobado** en su [documentación de privacidad de Web Analytics](https://vercel.com/docs/analytics/privacy-policy): con cada dato puede guardar fecha y hora, URL, ruta dinámica, procedencia (referrer), parámetros de la URL filtrados (aquí no llega ninguno: los quita `beforeSend`), geolocalización (país, región y ciudad), sistema operativo y versión, navegador y versión, tipo de dispositivo y versión del script. No usa cookies: identifica al visitante con un hash calculado a partir de la petición, que se descarta a las 24 horas ([misma página](https://vercel.com/docs/analytics/privacy-policy) y [«How visitors are determined»](https://vercel.com/docs/analytics)). La IP la recibe Vercel con la petición, pero dice que los datos no quedan ligados a ninguna IP. Coincide con lo que dice `/privacidad` (que resume la ubicación como «el país o la zona aproximada»).
- **Base legal:** interés legítimo (art. 6.1.f RGPD). **Ponderación (decidida por Miguel):**
  - *Interés:* saber, en conjunto, qué páginas se usan y si la web carga rápido, para mejorarla. Es un interés real y concreto del responsable.
  - *Necesidad:* es la forma menos intrusiva de medirlo: estadística agregada, sin cookies ni identificadores persistentes. Vercel calcula un identificador a partir de la petición que, según la política, se descarta a las 24 horas; el código quita además los parámetros de la URL (`beforeSend`) y no manda eventos propios.
  - *Impacto en el usuario:* mínimo. No se guarda nada en su dispositivo, nadie de MAbroad ve su IP ni puede saber quién es, no se cruza con otros datos ni se usa para publicidad o perfiles, y un visitante de una web espera este tipo de medición. Puede oponerse bloqueando el script (lo explica `/privacidad`).
  - *Conclusión:* el interés de MAbroad no queda por debajo de los derechos del usuario; el interés legítimo vale como base.
- **Destinatarios / encargado:** Vercel Inc. (EE. UU.). **Decidido:** encargado del tratamiento con su DPA estándar ([vercel.com/legal/dpa](https://vercel.com/legal/dpa), versión del 17-03-2026), que sus [condiciones de servicio](https://vercel.com/legal/terms) (apdo. 11.1) incorporan por referencia.
  - **⚠ A revisar:** el propio DPA dice en su apdo. 1 que se aplica a Vercel como encargado «for Customers who are on Enterprise and Pro plans», y el proyecto está en el plan Hobby (que las condiciones reservan además a uso personal no comercial). Es decir, con Hobby el DPA podría no cubrir esta cuenta. Opciones: pasar a Pro, o pedir confirmación a privacy@vercel.com.
- **Transferencias internacionales:** EE. UU. El DPA prevé las cláusulas contractuales tipo de 2021 (Decisión (UE) 2021/914, Anexo 3 del DPA); la política invoca además el Data Privacy Framework. **Comprobado (03-12-2026):** Vercel Inc. figura en la [lista oficial del DPF](https://www.dataprivacyframework.gov/participant/6847) con el EU-U.S. DPF **activo** (datos de RR. HH. y no RR. HH.), próxima recertificación el 29-04-2027. Hay que volver a mirarlo después de esa fecha. Si en algún momento deja de figurar, la garantía que queda son las cláusulas contractuales tipo del DPA (con la duda del plan Hobby de arriba).
- **Plazo de conservación:** **Decidido:** el del plan Hobby. Según la [documentación de Vercel](https://vercel.com/docs/analytics/limits-and-pricing), la «reporting window» de Hobby es de 1 mes: es lo que Vercel garantiza guardar y mostrar, aunque avisa de que puede guardarlo más tiempo (para no perder datos si se cambia de plan). No publica un plazo máximo.

## 2. Rendimiento: Vercel Speed Insights

- **Código:** `src/App.jsx` (`<SpeedInsights beforeSend={redactAnalyticsEvent} />`), paquete `@vercel/speed-insights` 2.1.0, script en `/_vercel/speed-insights/script.js`.
- **Finalidad:** saber si la web carga rápido (métricas de velocidad), en conjunto.
- **Interesados:** visitantes.
- **Datos que manda el código:** métricas de carga del navegador y la URL sin parámetros ni fragmento (mismo `beforeSend`).
- **Datos que añade Vercel:** **Comprobado** en su [documentación de privacidad de Speed Insights](https://vercel.com/docs/speed-insights/privacy-policy): con cada dato guarda la ruta, la URL, el tipo de conexión (4g, 3g…), el navegador, el tipo de dispositivo, el sistema operativo, el país, la métrica de velocidad y el elemento de la página al que se atribuye (un selector CSS), la versión del paquete y la hora de recepción. Dice que no lo liga a ningún visitante ni IP y que no permite reconstruir una sesión. `/privacidad` añade ahora el tipo de conexión, que no mencionaba.
- **Base legal, destinatarios y transferencias:** igual que el punto 1 (misma ponderación, mismo DPA y mismo aviso sobre el plan Hobby).
- **Plazo de conservación:** **Decidido:** el del plan Hobby. La [documentación de Speed Insights](https://vercel.com/docs/speed-insights/limits-and-pricing) no da un plazo de conservación: en el nivel gratuito solo dice que el panel muestra los últimos 24 horas y 7 días, y que el límite de eventos se cuenta sobre los últimos 30 días.

## 3. Formulario de feedback «¿Qué te falta?» (Web3Forms)

- **Código:** `src/components/FeedbackWidget.jsx` (POST a `https://api.web3forms.com/submit`).
- **Finalidad:** leer sugerencias y, si dejan email, responder.
- **Interesados:** visitantes que escriben.
- **Datos que manda el código:** `message` (texto libre), `email` (solo si lo escriben), `pagina` (ruta **con** parámetros) y `url` (dirección completa, `window.location.href`, también con parámetros y fragmento). El asunto lleva la ruta con parámetros. Ojo: los parámetros pueden llevar la universidad, el grado, los destinos del comparador o las respuestas de City Match; la política lo cubre al decir «su dirección completa». Lo que registra Web3Forms además no se ve en el código; su DPA (anexo 1) menciona metadatos técnicos como la IP, la fecha y hora y la procedencia.
- **Sin clave configurada:** en vez de enviar, abre `mailto:` con el texto; entonces lo envía el proveedor de correo del usuario.
- **Base legal:** la que declara la política: consentimiento (art. 6.1.a), al enviar.
- **Destinatarios / encargado:** Web3Forms (Web3Creative, India) y el buzón `hola.mabroad@gmail.com`. **Decidido:** Web3Forms es encargado del tratamiento con su [DPA](https://web3forms.com/dpa) (versión 1.0, 13-07-2026), que forma parte de sus [condiciones](https://web3forms.com/terms) y se acepta al usar el servicio. Sus subencargados están en el anexo 3 del DPA. **Comprobado (03-12-2026)** contra el [anexo 3](https://web3forms.com/dpa): Amazon Web Services (regiones según su configuración), Cloudflare (red global), Hetzner (UE: Alemania y Finlandia), CleanTalk (EE. UU./global, recibe IP y email), Automattic/Akismet (EE. UU./global, recibe IP y email), SparrowDesk (solo datos de quien escribe a su soporte) y Microsoft Clarity (EE. UU./global: analítica y grabación de sesiones de su propio panel, que «puede captar datos de pantalla», es decir, lo que se vea de los envíos en el panel). La política tenía AWS, Cloudflare, Hetzner, CleanTalk y Akismet, y además ubicaba los tres primeros en la UE, cuando solo Hetzner lo está. `/privacidad` corregida: ubicación de cada uno y Microsoft Clarity añadido. SparrowDesk no se añade: no trata datos de nuestros usuarios salvo que nosotros escribamos a soporte.
- **Transferencias internacionales:** India (Web3Forms), con las cláusulas contractuales tipo que su DPA incorpora (apdo. 10); EE. UU. (antispam, Microsoft Clarity y Google, por Gmail). **Comprobado (03-12-2026):** Google LLC figura en la [lista oficial del DPF](https://www.dataprivacyframework.gov/participant/5780) con el EU-U.S. DPF **activo** (RR. HH. y no RR. HH.), próxima recertificación el 13-09-2027. A CleanTalk, Akismet y Clarity los contrata Web3Creative, así que su garantía es la de su DPA (subencargados con obligaciones equivalentes, apdo. 5), no el DPF.
- **Plazo de conservación:** **Decidido:** 12 meses en el buzón y luego se borran (a mano; el código no lo hace). Web3Forms: **Decidido (03-12-2026):** 30 días, con el plazo de conservación por formulario de su panel (lo configura Miguel; hasta entonces, tres años, el borrado automático de su DPA, apdo. 8).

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
- **Plazo de conservación:** **Decidido:** 12 meses en el buzón y luego se borran; Web3Forms, 30 días (como el punto 3). Lo publicado, mientras siga publicado o hasta que se retire el consentimiento. `/privacidad` alineada el 02-12-2026 (antes decía un mes para las no publicadas).

## 5. Asistente del Learning Agreement (Web3Forms)

- **Código:** `src/pages/LearningAgreementPage.jsx` (`sendRequest`).
- **Finalidad:** preparar una propuesta orientativa de equivalencias y enviarla por email.
- **Interesados:** estudiantes que la piden.
- **Datos que manda el código:** `nombre`, `email` (obligatorio), `universidad_origen`, `grado`, `ciudad_destino`, `universidad_destino`, `asignaturas`, `creditos_ects`, `idioma`. El asunto lleva el nombre y el destino.
- **Si el envío falla o no hay clave:** `mailto:` con el mismo contenido, o copiarlo para mandarlo desde su correo.
- **Base legal:** la que declara la política: ejecución de la solicitud del interesado (art. 6.1.b).
- **Destinatarios y transferencias:** como el punto 3; con el `mailto:`, también el proveedor de correo del usuario.
- **Plazo de conservación:** **Decidido:** 12 meses en el buzón y luego se borran; Web3Forms, 30 días (como el punto 3). `/privacidad` alineada el 02-12-2026 (antes decía 6 meses después de contestar).

## 6. Almacenamiento en el navegador (localStorage y sessionStorage)

El almacenamiento en sí es local: el código no envía estas claves a ningún servidor. Pero algunos valores guardados sí salen cuando el usuario usa una función: el borrador del asistente, al enviarlo (punto 5); la ciudad de origen de la beca, a Nominatim al calcular la distancia; y los parámetros que se recuperan de la sesión y vuelven a la URL (comparador, City Match, región del listado), dentro de la URL completa que manda el feedback (punto 3). Se apunta aquí para tener el inventario; no requiere base legal del RGPD en el sentido de un tratamiento por nuestra parte, y la política lo trata como almacenamiento necesario para funciones que pide el usuario (art. 22.2 LSSI).

**Encaje en el art. 22.2 LSSI, clave por clave (comprobado el 03-12-2026; no es asesoría jurídica).** Criterios de la [Guía sobre el uso de las cookies de la AEPD](https://www.aepd.es/guias/guia-cookies.pdf), que aplica el art. 22.2 a cualquier almacenamiento en el dispositivo, no solo a las cookies:
- Exentas las que sirven para «prestar un servicio expresamente solicitado por el usuario»; la guía recoge la lista del [Dictamen 4/2012 del GT29](https://ec.europa.eu/justice/article-29/documentation/opinion-recommendation/files/2012/wp194_en.pdf): entrada del usuario (formularios de varias páginas, cesta), personalización de la interfaz, sesión de reproductor, etc.
- Las de personalización son técnicas y exentas cuando **el propio usuario elige** (idioma, moneda); si es **el editor** quien personaliza a partir de lo que observa del usuario, hay que informar y ofrecer aceptar o rechazar ([nota de la AEPD del 11-07-2023](https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/aepd-actualiza-guia-cookies-para-adaptarla-a-nuevas-directrices-cepd)).
- La duración tiene que corresponder a la finalidad: el GT29 trata las de entrada del usuario como de sesión (o de pocas horas).

| Clave | Encaje |
|---|---|
| `tmate-theme` | Exenta: preferencia que elige el usuario. |
| `tmate-hero-video-paused` | Exenta: el usuario pausa el vídeo y se respeta su elección. |
| `tmate_la_checklist` | Exenta: es el propio checklist que el usuario va marcando; sin guardarlo, la función no sirve. |
| `tmate_la_wizard_draft` | «Entrada del usuario» (formulario de 5 pasos). **Decidido (03-12-2026):** caduca a los 7 días del último cambio (`useStoredState` con `maxAgeMs`; test en `tests/stored-state.test.mjs`). Antes era persistente sin caducidad. |
| `mabroad:universidad` | Exenta: preferencia que elige el usuario en el selector. **Decidido (03-12-2026):** lo que llega por enlace `?uni=…` ya no se guarda aquí (ver la fila siguiente). |
| `mabroad:sesion:universidad-enlace` | Exenta: la universidad de un enlace compartido, solo para esa visita (sessionStorage). Si el usuario la elige o la cambia en el selector, pasa a `mabroad:universidad` y esta se borra. |
| `mabroad:sesion:url:*`, `mabroad:sesion:mapa:*`, `mabroad:sesion:beca:*` | Exentas: lo que el usuario ha elegido o escrito, solo durante la sesión. |
| ~~`mabroad:sesion:vistos`~~ | **Decidido (03-12-2026): eliminada**, con la sugerencia «Vistos hace poco» del comparador (era personalización decidida por la web). Las que queden en pestañas abiertas desaparecen al cerrarlas. |
| `mabroad:invitacion-universidad` | Exenta: recuerda que el usuario cerró el aviso (como la cookie que guarda la elección del banner). |
| `tmate:scroll-positions` | Exenta: técnica, para volver atrás al mismo punto de la página. |

**Decisiones de Miguel (03-12-2026), aplicadas en `tarea/legal-3`** a partir de estas propuestas:
1. `tmate_la_wizard_draft`: pasarlo a sessionStorage (se pierde al cerrar la pestaña) o darle caducidad corta (p. ej. 24 horas) y borrarlo también cuando el envío falla y el usuario lo manda por correo. Con eso encaja mucho mejor en «entrada del usuario», aunque la duración corta por sí sola no garantiza la exención: tiene que justificarse por la función.
2. `mabroad:sesion:vistos`: o quitar la sugerencia de fichas vistas del comparador, o guardar las vistas solo si el usuario lo activa (p. ej. un «Recordar las fichas que veo»). La opción mínima es quitarla.
3. `mabroad:universidad` desde enlace: preguntar «¿Guardar esta universidad?» antes de guardarla.
Aplicado así: borrador con caducidad de 7 días; «Vistos hace poco» quitado; universidad de un enlace solo para la sesión. Con eso, todo el almacenamiento encaja razonablemente en la exención y `/privacidad` lo explica así (solo lo necesario para funciones o preferencias del usuario, y el tiempo necesario). Asesoría solo si se quiere seguridad jurídica.

**localStorage** (dura hasta que el usuario borra los datos del sitio):

| Clave | Qué guarda | Código | Cuándo se borra |
|---|---|---|---|
| `tmate-theme` | tema claro u oscuro, si el usuario lo elige | `src/hooks/useTheme.js` | nunca por código |
| `tmate-hero-video-paused` | `"1"` si se pausó el vídeo de la portada | `src/pages/HomePage.jsx` | al volver a reproducir |
| `tmate_la_checklist` | casillas marcadas del checklist del Learning Agreement | `src/pages/LearningAgreementPage.jsx` | nunca por código |
| `tmate_la_wizard_draft` | borrador del asistente, **con nombre y email** si se escribieron, y el resto de campos del punto 5 | `src/pages/LearningAgreementPage.jsx` | al enviar con éxito o al abrir el `mailto:` sin clave; si no, al volver pasados 7 días desde el último cambio |
| `mabroad:universidad` | universidad, grado y campus que el usuario elige en «Mi universidad» | `src/hooks/useUniversity.jsx` | al pulsar «Quitar» |

**sessionStorage** (dura lo que la pestaña):

| Clave | Qué guarda | Código |
|---|---|---|
| `mabroad:sesion:url:comparar` | parámetros `cities`, `orden`, `programa` del comparador | `src/pages/ComparePage.jsx` |
| `mabroad:sesion:url:city-match` | respuestas (`r`) e imprescindibles (`imp`) de City Match | `src/pages/CityMatchPage.jsx` |
| `mabroad:sesion:url:home` | región del listado (`region`) | `src/pages/HomePage.jsx` |
| `mabroad:sesion:mapa:pais`, `mabroad:sesion:mapa:filtro` | país y filtro del mapa | `src/components/WorldMap.jsx` |
| `mabroad:sesion:beca:origen`, `mabroad:sesion:beca:destino` | ciudad de origen (texto libre) y destino de la calculadora | `src/pages/BecaErasmusPage.jsx` |
| `mabroad:sesion:universidad-enlace` | universidad, grado y campus de un enlace `?uni=…&grado=…` | `src/hooks/useUniversity.jsx` |
| `mabroad:invitacion-universidad` | `"1"` si se cerró la invitación de «Mi universidad» | `src/hooks/useUniversity.jsx` |
| `tmate:scroll-positions` | posición de scroll por entrada del historial | `src/components/ScrollRestoration.jsx` |

**Código sin uso:** `src/lib/cities.js` define `tmate:favorites` (localStorage) y `tmate:compare` (sessionStorage), y `src/hooks/useFavorites.js` los envuelve, pero ningún componente los llama: hoy no se guarda nada con esas claves. Si se activan, hay que añadirlos aquí y en `/privacidad`.

---

## Otros flujos que se ven en el código (fuera del alcance pedido)

- **Nominatim (OpenStreetMap Foundation, Reino Unido):** `geocodeCity()` en `src/lib/cityCoords.js` manda la ciudad de origen que escribe el usuario, solo al pulsar «Calcular distancia» en `/beca-erasmus`. Lo recibe directamente desde el navegador (con su IP). Recogido en `/privacidad`.
- **Alojamiento (Vercel):** registros de servidor de cada petición. No se ven en el código. **Comprobado (03-12-2026):** los registros que ve el proyecto (Runtime Logs) se guardan **1 hora en Hobby** ([documentación](https://vercel.com/docs/logs/runtime#limits)), y solo recogen funciones, middleware y peticiones estáticas servidas desde caché; esta web no tiene funciones (no hay carpeta `api/`). Lo que guarda Vercel por su cuenta como responsable (IP, ciudad y país derivados de la IP, archivos de registro) se rige por su [aviso de privacidad](https://vercel.com/legal/privacy-policy), que no da un plazo: dice que lo guarda «el mínimo necesario» y luego lo borra o anonimiza. [PENDIENTE] ese plazo interno: Vercel no lo publica; solo se sabría preguntando a privacy@vercel.com.
- **Fotos de Wikimedia Commons y Unsplash:** el navegador las pide a esos servidores (ven la IP). No hay envío de otros datos.

## Pendientes, en resumen

1. **Vercel en plan Hobby:** su DPA dice que se aplica a los planes Pro y Enterprise (ver punto 1). Pasar a Pro o pedir confirmación a privacy@vercel.com.
2. ~~DPF de Vercel y Google~~: **comprobado** el 03-12-2026, los dos activos (recertificación: Vercel 29-04-2027, Google 13-09-2027). Volver a mirarlo después de esas fechas.
3. ~~Subencargados de Web3Forms~~: **comprobado**; `/privacidad` corregida (ubicaciones y Microsoft Clarity).
4. Supresión de un envío concreto en Web3Forms: no hay botón ni API documentados; se pide por soporte. Falta mirar el panel. Con el plazo de 30 días (decidido el 03-12-2026) la copia se borra sola en un mes.
5. Doble factor en Vercel, Web3Forms y el buzón (lo tiene que mirar Miguel en cada cuenta).
6. Registros de Vercel: lo que ve el proyecto, 1 hora en Hobby (**comprobado**); el plazo interno de Vercel no se publica.
7. ~~Almacenamiento local~~: analizado clave por clave (punto 6) y **resuelto** con las decisiones de Miguel del 03-12-2026.
8. ~~Datos que añade Vercel en Analytics y Speed Insights~~: **comprobado** con su documentación (puntos 1 y 2).
9. **Miguel:** poner a 30 días el plazo de conservación del formulario en el panel de Web3Forms (`/privacidad` ya lo dice).
