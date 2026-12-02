# Registro de actividades de tratamiento (borrador interno)

**Borrador**, no publicado. Sigue los apartados del art. 30.1 RGPD. Revisión: 02-12-2026, sobre el código de la rama `tarea/legal-2`; decisiones de Miguel incorporadas el 02-12-2026 (rama `tarea/legal-2b`), marcadas como **Decidido**.

Regla de este documento: **solo se apunta lo que hace el código** (con el archivo donde se ve). Lo que el código no permite saber va marcado **[PENDIENTE]**, aunque la política publicada en `/privacidad` lo afirme, salvo que Miguel lo haya decidido (**Decidido**, con el enlace a la fuente oficial cuando la hay).

## Datos comunes

- **Responsable:** el titular de la web que figura en `/privacidad` (`OWNER_NAME` en `src/pages/PrivacidadPage.jsx`), particular, sin actividad económica según esa página. Contacto: el correo de esa misma página.
- **Delegado de protección de datos:** **Decidido:** no es obligatorio: MAbroad no es autoridad pública, no observa a personas de forma habitual, sistemática y a gran escala ni trata categorías especiales a gran escala (art. 37.1 RGPD), y no es ninguna de las entidades que enumera el art. 34.1 LOPDGDD.
- **Correo donde llegan los formularios:** **Decidido:** `hola.mabroad@gmail.com` (Gmail, Google). En el código solo está la clave pública de Web3Forms (`VITE_WEB3FORMS_KEY`); el buzón se configura en la cuenta de Web3Forms.
- **Derecho de supresión:** **Decidido:** lo atiende Miguel a mano, borrando el correo del buzón, en un plazo máximo de un mes desde la petición. La copia que guarda Web3Forms no se borra al borrar el correo: Su [DPA](https://web3forms.com/dpa) prevé ayudar a atender los derechos (apdo. 6), el borrado automático a los tres años y la devolución o eliminación al terminar el contrato, en 90 días y con salvedades para copias de seguridad (apdo. 8). [PENDIENTE] confirmar cómo pedir la supresión de un envío concreto (desde su panel o por soporte).
- **Medidas técnicas que sí se ven en el código** (`vercel.json`): HTTPS, CSP aplicada (no solo de informe) cuyo `connect-src` permite `'self'`, `api.web3forms.com`, `nominatim.openstreetmap.org`, `vercel.live` y `wss://ws-us3.pusher.com` (estos dos últimos son de la barra de comentarios de las previews de Vercel; el código de la web solo llama a los tres primeros); `Referrer-Policy: strict-origin` (a otros sitios solo se manda el dominio, no la ruta ni los parámetros); `Permissions-Policy` sin cámara, micrófono, geolocalización ni pago. No hay cookies propias ni servidor propio (web estática).
- **Medidas organizativas:** **Decidido:** solo Miguel tiene acceso a las cuentas de Vercel, Web3Forms y `hola.mabroad@gmail.com`. [PENDIENTE] apuntar si las tres tienen doble factor.

---

## 1. Analítica de uso: Vercel Web Analytics

- **Código:** `src/App.jsx` (`<Analytics beforeSend={redactAnalyticsEvent} />`), `src/lib/analyticsPrivacy.js`, paquete `@vercel/analytics` 2.0.1. El script se carga desde el propio dominio (`/_vercel/insights/script.js`).
- **Finalidad:** medir de forma agregada qué páginas se visitan.
- **Interesados:** visitantes de la web.
- **Datos que manda el código:** la URL de cada página vista **sin parámetros ni fragmento** (`beforeSend` quita `?…` y `#…`; test en `tests/analytics-privacy.test.mjs`). No hay eventos personalizados (`track()` no se usa en ningún sitio).
- **Datos que añade Vercel por su cuenta** (IP, navegador, país, procedencia, identificador de visita): no se ven en el código. [PENDIENTE] contrastar con la documentación de Vercel; la política dice que el identificador se descarta a las 24 horas y que no usa cookies.
- **Base legal:** interés legítimo (art. 6.1.f RGPD). **Ponderación (decidida por Miguel):**
  - *Interés:* saber, en conjunto, qué páginas se usan y si la web carga rápido, para mejorarla. Es un interés real y concreto del responsable.
  - *Necesidad:* es la forma menos intrusiva de medirlo: estadística agregada, sin cookies ni identificadores persistentes. Vercel calcula un identificador a partir de la petición que, según la política, se descarta a las 24 horas; el código quita además los parámetros de la URL (`beforeSend`) y no manda eventos propios.
  - *Impacto en el usuario:* mínimo. No se guarda nada en su dispositivo, nadie de MAbroad ve su IP ni puede saber quién es, no se cruza con otros datos ni se usa para publicidad o perfiles, y un visitante de una web espera este tipo de medición. Puede oponerse bloqueando el script (lo explica `/privacidad`).
  - *Conclusión:* el interés de MAbroad no queda por debajo de los derechos del usuario; el interés legítimo vale como base.
- **Destinatarios / encargado:** Vercel Inc. (EE. UU.). **Decidido:** encargado del tratamiento con su DPA estándar ([vercel.com/legal/dpa](https://vercel.com/legal/dpa), versión del 17-03-2026), que sus [condiciones de servicio](https://vercel.com/legal/terms) (apdo. 11.1) incorporan por referencia.
  - **⚠ A revisar:** el propio DPA dice en su apdo. 1 que se aplica a Vercel como encargado «for Customers who are on Enterprise and Pro plans», y el proyecto está en el plan Hobby (que las condiciones reservan además a uso personal no comercial). Es decir, con Hobby el DPA podría no cubrir esta cuenta. Opciones: pasar a Pro, o pedir confirmación a privacy@vercel.com.
- **Transferencias internacionales:** EE. UU. El DPA prevé las cláusulas contractuales tipo de 2021 (Decisión (UE) 2021/914, Anexo 3 del DPA); la política invoca además el Data Privacy Framework. [PENDIENTE] comprobar que Vercel sigue certificada en el DPF.
- **Plazo de conservación:** **Decidido:** el del plan Hobby. Según la [documentación de Vercel](https://vercel.com/docs/analytics/limits-and-pricing), la «reporting window» de Hobby es de 1 mes: es lo que Vercel garantiza guardar y mostrar, aunque avisa de que puede guardarlo más tiempo (para no perder datos si se cambia de plan). No publica un plazo máximo.

## 2. Rendimiento: Vercel Speed Insights

- **Código:** `src/App.jsx` (`<SpeedInsights beforeSend={redactAnalyticsEvent} />`), paquete `@vercel/speed-insights` 2.1.0, script en `/_vercel/speed-insights/script.js`.
- **Finalidad:** saber si la web carga rápido (métricas de velocidad), en conjunto.
- **Interesados:** visitantes.
- **Datos que manda el código:** métricas de carga del navegador y la URL sin parámetros ni fragmento (mismo `beforeSend`).
- **Datos que añade Vercel:** [PENDIENTE], como en el punto 1.
- **Base legal, destinatarios y transferencias:** igual que el punto 1 (misma ponderación, mismo DPA y mismo aviso sobre el plan Hobby).
- **Plazo de conservación:** **Decidido:** el del plan Hobby. La [documentación de Speed Insights](https://vercel.com/docs/speed-insights/limits-and-pricing) no da un plazo de conservación: en el nivel gratuito solo dice que el panel muestra los últimos 24 horas y 7 días, y que el límite de eventos se cuenta sobre los últimos 30 días.

## 3. Formulario de feedback «¿Qué te falta?» (Web3Forms)

- **Código:** `src/components/FeedbackWidget.jsx` (POST a `https://api.web3forms.com/submit`).
- **Finalidad:** leer sugerencias y, si dejan email, responder.
- **Interesados:** visitantes que escriben.
- **Datos que manda el código:** `message` (texto libre), `email` (solo si lo escriben), `pagina` (ruta **con** parámetros) y `url` (dirección completa, `window.location.href`, también con parámetros y fragmento). El asunto lleva la ruta con parámetros. Ojo: los parámetros pueden llevar la universidad, el grado, los destinos del comparador o las respuestas de City Match; la política lo cubre al decir «su dirección completa». Lo que registra Web3Forms además no se ve en el código; su DPA (anexo 1) menciona metadatos técnicos como la IP, la fecha y hora y la procedencia.
- **Sin clave configurada:** en vez de enviar, abre `mailto:` con el texto; entonces lo envía el proveedor de correo del usuario.
- **Base legal:** la que declara la política: consentimiento (art. 6.1.a), al enviar.
- **Destinatarios / encargado:** Web3Forms (Web3Creative, India) y el buzón `hola.mabroad@gmail.com`. **Decidido:** Web3Forms es encargado del tratamiento con su [DPA](https://web3forms.com/dpa) (versión 1.0, 13-07-2026), que forma parte de sus [condiciones](https://web3forms.com/terms) y se acepta al usar el servicio. Sus subencargados están en el anexo 3 del DPA; [PENDIENTE] cotejar esa lista con la que da la política (AWS, Cloudflare, Hetzner, CleanTalk, Akismet).
- **Transferencias internacionales:** India (Web3Forms), con las cláusulas contractuales tipo que su DPA incorpora (apdo. 10); EE. UU. (antispam y Google, por Gmail). [PENDIENTE] comprobar que Google sigue certificada en el DPF.
- **Plazo de conservación:** **Decidido:** 12 meses en el buzón y luego se borran (a mano; el código no lo hace). Web3Forms: tres años, el plazo de borrado automático de su DPA (apdo. 8).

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
- **Plazo de conservación:** **Decidido:** 12 meses en el buzón y luego se borran; Web3Forms, tres años (DPA, apdo. 8). Lo publicado, mientras siga publicado o hasta que se retire el consentimiento. `/privacidad` alineada el 02-12-2026 (antes decía un mes para las no publicadas).

## 5. Asistente del Learning Agreement (Web3Forms)

- **Código:** `src/pages/LearningAgreementPage.jsx` (`sendRequest`).
- **Finalidad:** preparar una propuesta orientativa de equivalencias y enviarla por email.
- **Interesados:** estudiantes que la piden.
- **Datos que manda el código:** `nombre`, `email` (obligatorio), `universidad_origen`, `grado`, `ciudad_destino`, `universidad_destino`, `asignaturas`, `creditos_ects`, `idioma`. El asunto lleva el nombre y el destino.
- **Si el envío falla o no hay clave:** `mailto:` con el mismo contenido, o copiarlo para mandarlo desde su correo.
- **Base legal:** la que declara la política: ejecución de la solicitud del interesado (art. 6.1.b).
- **Destinatarios y transferencias:** como el punto 3; con el `mailto:`, también el proveedor de correo del usuario.
- **Plazo de conservación:** **Decidido:** 12 meses en el buzón y luego se borran; Web3Forms, tres años (DPA, apdo. 8). `/privacidad` alineada el 02-12-2026 (antes decía 6 meses después de contestar).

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

1. **Vercel en plan Hobby:** su DPA dice que se aplica a los planes Pro y Enterprise (ver punto 1). Pasar a Pro o pedir confirmación a privacy@vercel.com.
2. Comprobar que Vercel y Google siguen certificadas en el Data Privacy Framework.
3. Cotejar los subencargados del anexo 3 del DPA de Web3Forms con la lista de `/privacidad`.
4. Confirmar cómo se pide a Web3Forms la supresión de un envío concreto (panel o soporte), para atenderla antes de los tres años.
5. Doble factor en Vercel, Web3Forms y el buzón.
6. Plazo de los registros de servidor de Vercel (alojamiento).
7. Encaje del almacenamiento local en el art. 22.2 LSSI, con asesoría.
8. Qué datos añade Vercel por su cuenta en Analytics y Speed Insights (puntos 1 y 2), contrastado con su documentación.
