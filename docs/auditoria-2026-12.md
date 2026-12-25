# Auditoría de MAbroad — diciembre de 2026

Fecha: 22-12-2026. Código revisado: `353cd79`, el mismo que hay en producción. Auditoría de solo lectura: no se ha cambiado código ni datos.

La web ya está publicada y Google puede indexarla. Por eso «bloquea abrir al público» significa aquí: **arréglalo antes de darle difusión**.

**Resumen**

- No hay fallos de seguridad graves, errores de JavaScript ni páginas rotas.
- Lo que bloquea son **textos falsos o caducados** y **fallos que impiden usar la web a parte de la gente**. Casi todo son arreglos pequeños.
- Hay una fecha límite: el **1 de enero de 2027** cambian precios que usa la calculadora (punto 10).

**Gravedad.** Alta: información falsa, o una función que no sirve a parte de los usuarios. Media: molesta o resta confianza. Baja: conviene, sin prisa.
**Esfuerzo.** S: un cambio pequeño y localizado. M: varios archivos o decisiones de contenido. L: una tanda propia.

| Bloquea abrir al público | Gravedad | Esfuerzo |
|---|---|---|
| 1. Suiza sale como «pendiente» y ya está aprobada ✅ | Alta | M |
| 2. Texto y fotos de relleno en las 260 fichas ✅ | Alta | M |
| 3. Etiquetas falsas en la cabecera de las fichas ✅ | Alta | S |
| 4. Los buscadores fallan con países y con tildes ✅ | Alta | S |
| 5. Datos de ciudades que ya son falsos hoy ✅ | Alta | S |
| 6. Privacidad: dos textos que se contradicen ✅ | Alta | S |
| 7. Texto gris y naranja demasiado claro ✅ | Alta | M |
| 8. Calculadora de beca sin etiquetas ✅ | Media | S |
| 9. Textos de la convocatoria 2026, con la de 2027 ya publicada ✅ | Media | M |

---

## Bloquea abrir al público

### 1. Suiza sale como «pendiente» y ya está aprobada en Erasmus+ 2027 — ✅ hecho el 24-12-2026

- **Gravedad:** alta · **Esfuerzo:** M
- **Dónde:**
  - Datos: `src/data/cities.js:1050, 1682, 1970, 2519, 2549, 5259` (Ginebra, Lausana, Zúrich, Basilea, Berna y Brugg).
  - Lógica: `src/lib/cities.js:92` y `109-121`, `src/lib/scoring.js:242`, `src/data/becaGroups.js:44`.
  - Textos: `TiposDeIntercambioPage.jsx:42-46`, `RankingPage.jsx:123`, `BecaErasmusPage.jsx:779`, `CityMatchPage.jsx:96, 99`, `ComparePage.jsx:61`, `MethodologyNote.jsx:82`, `src/data/guides.js:95, 321, 598`.
- **Cómo afecta:** quien se plantea Suiza para 2027-28 lee que no hay beca Erasmus+. Además, esas seis ciudades no salen en los rankings, el filtro Erasmus+ ni la calculadora.
- **Prueba:** el Parlamento suizo aprobó la financiación el 14-12-2026 ([Gobierno suizo](https://www.admin.ch/de/newnsb/QgsBY3QXtZfB), [Comisión Europea](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2851), [Movetia](https://movetia.ch/en/latest/erasmus-a-historical-milestone-for-switzerland-and-for-movetia)).
- **Arreglo:** seguir el recordatorio 1 de `PROPUESTAS.md`. Hay que cambiar `programType` **y** `erasmusStatus`; con uno solo no basta. El recordatorio habla de 5 ciudades y son 6: falta Brugg. Actualizar también `tests/erasmus-transition.test.mjs`.
- **Ojo:** solo está aprobado 2027, el último año del programa actual. El texto no debe prometer más cursos.

### 2. Texto y fotos de relleno en las 260 fichas — ✅ hecho

- **Gravedad:** alta · **Esfuerzo:** M
- **Dónde:** `src/components/city/BentoHighlights.jsx:45-47` (texto) y `34-40, 78` (fotos).
- **Cómo afecta:** al tocar una tarjeta de «Por qué eligen esta ciudad» sale siempre la misma frase: «… Una de las razones clave por las que estudiantes Erasmus eligen X año tras año — algo que difícilmente encontrarás en otra ciudad europea».
  - Sale en 75 ciudades de fuera de Europa.
  - Sale detrás de avisos: «Fiebre amarilla obligatoria para entrar» (Abiyán) o «Exteriores pide extremar la precaución» (Tegucigalpa).
  - Las tarjetas 2, 3 y 4 llevan las mismas tres fotos en todas las fichas: una calle alemana, un plato de restaurante y un gimnasio.
- **Arreglo:** quitar la frase y la ventana emergente, porque no aportan nada más. En las tarjetas 2-4, usar fondo de color con icono, o fotos reales de la ciudad. Si se quita la ventana, desaparece también la mitad del punto 14.

### 3. Etiquetas falsas en la cabecera de las fichas — ✅ hecho

> Hecho el 22-12-2026 (rama `tarea/textos-falsos`). Falta marcar a mano las ciudades con mar (`PROPUESTAS.md`).

- **Gravedad:** alta · **Esfuerzo:** S
- **Dónde:** `src/components/city/HeroSection.jsx:29-41`.
- **Cómo afecta:**
  - **«Cerca del mar»** busca las letras «mar» dentro de cualquier palabra («marzo», «Markt», «Comarca»). Sale en ciudades de interior: Austin, Colonia, Guadalajara, Lovaina, Malinas, Medellín, Módena, Tegucigalpa y Torreón. También en Chicago y Milwaukee, que están junto a un lago.
  - **«Gran vida social»** se pone siempre: sale en 259 de 260 fichas. En 78, la propia web da menos de un 7 en vida social; Fianarantsoa tiene un 4.
- **Arreglo:** buscar palabras completas, o mejor marcar a mano las ciudades con mar. Mostrar «Gran vida social» solo a partir de una nota (por ejemplo, 8). Añadir un test con dos o tres ciudades de interior. «Cultural» tiene el mismo problema con «arte» («Quarter», «cuarta parte»).

### 4. Los buscadores fallan con países y con tildes — ✅ hecho

- **Gravedad:** alta · **Esfuerzo:** S
- **Dónde:** `src/lib/cities.js:998-1025` y `src/components/SearchBar.jsx:34, 47-50` (home); `src/pages/ComparePage.jsx:826-829` (comparador); `src/components/SearchableInput.jsx:46-50` (calculadora de beca y asistente del Learning Agreement).
- **Cómo afecta:**
  - **Home, por país:** «Italia», «Alemania» o «Portugal» no dan nada, y no se avisa. Con otros, «Explorar» abre una ciudad equivocada: Francia → Florencia, Polonia → Bolonia, Malta → Malmö, Austria → Austin.
  - **Comparador, calculadora y asistente:** sin tilde no encuentran nada. «paris», «berlin», «munich» o «milan» fallan, y en el móvil casi nadie pone tildes. Afecta a 49 ciudades en el comparador y el asistente, y a 28 en la calculadora.
- **Arreglo:** exportar `normalizeForSearch` y usarla en los tres sitios. En la home, buscar también por país antes de tolerar erratas, y mostrar «No tenemos esa ciudad» si no hay resultado.

### 5. Datos de ciudades que ya son falsos hoy — ✅ hecho

- **Gravedad:** alta · **Esfuerzo:** S

| Ciudad | Archivo y línea | Dice | Es |
|---|---|---|---|
| Estocolmo | `cities.js:607`, `insights.js:2558` | Abono a mitad de precio hasta diciembre de 2026 | Acabó el 2-12-2026 ([SL](https://sl.se/en/news/half-price)) |
| Campobasso | `cities.js:4582`, `insights.js:17347` | Tren cortado hasta diciembre de 2026 | El tren no vuelve hasta 2028 ([Cámara de Diputados](https://aic.camera.it/aic/scheda.html?leg=19&numero=7-00387&ramo=C)) |
| Seúl y Busan | `cities.js:6833, 6860` | Exención de K-ETA hasta el 31-12-2026 | Prorrogada hasta el 31-12-2027 ([K-ETA](https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=332884&locale=EN&tmpltNm=notice)) |

- **Cómo afecta:** quien va a Estocolmo calcula la mitad de lo que pagará, y quien va a Campobasso cuenta con un tren que no existe.
- **Arreglo:** corregir los datos con esas fuentes.

### 6. Privacidad: dos textos que se contradicen — ✅ hecho

- **Gravedad:** alta · **Esfuerzo:** S
- **Dónde:** `src/pages/LearningAgreementPage.jsx:809` y `src/pages/PrivacidadPage.jsx:202`; `src/pages/PrivacidadPage.jsx:330-334` y el apartado 2 (l. 102).
- **Cómo afecta:**
  - El formulario del Learning Agreement promete borrar los datos «6 meses después», y la política dice «un máximo de 12 meses». Es una promesa sobre datos personales que no se corresponde con lo que se hace.
  - La política dice que las respuestas de City Match «aparecen en la dirección de la página que mide la analítica». No es verdad: el código las quita, como explica el apartado 2. Parece que se recogen más datos de los reales.
- **Arreglo:** poner 12 meses en el formulario, que es lo decidido en `docs/registro-tratamientos.md:79`, y borrar el paréntesis de City Match.

### 7. Texto gris y naranja demasiado claro — ✅ hecho

- **Gravedad:** alta · **Esfuerzo:** M
- **Dónde:** `src/styles/global.css:9, 15, 16` (colores comunes), `101` (tema oscuro), `1024` y `1028` (pie).
- **Cómo afecta:** los textos pequeños (contadores, notas, países, ayudas, fechas, pie) cuestan de leer, sobre todo en el móvil y con sol. El mínimo recomendado (WCAG AA) es 4,5:1.

| Color, sobre blanco | Contraste | Usos como texto |
|---|---|---|
| `--color-muted` `#9AAFC2` | 2,26 | 111 |
| `--color-primary` `#F5963A` | 2,26 | 59 |
| `--color-slate-light` `#7691AC` | 3,27 | 38 |
| Pie (blanco al 28-32 %) | 2,5-2,9 | 2 |
| `--color-muted` en tema oscuro | 3,75 | los mismos 111 |

- **Arreglo:**
  - Oscurecer `--color-muted` y `--color-slate-light` hasta `#56708C` (5,1:1) o similar.
  - Crear un naranja aparte solo para texto, por ejemplo `#B45309` (5,0:1), y dejar el actual para fondos y botones.
  - Subir la opacidad del pie. En oscuro, `#7F98AC` da 5,6:1 sobre el fondo principal.
- **Matiz:** los usos son un recuento de reglas CSS, no una revisión una a una. Medido en 10 páginas, el fallo aparece en todas.

### 8. Calculadora de beca sin etiquetas — ✅ hecho

- **Gravedad:** media · **Esfuerzo:** S
- **Dónde:** `src/pages/BecaErasmusPage.jsx:339-355, 406-413, 418-429, 459-466, 511`.
- **Cómo afecta:** con lector de pantalla, los deslizadores y el desplegable de distancia no dicen qué son, así que la calculadora no se puede usar bien. Además pone «1 meses» (l. 413 y 511).
- **Arreglo:** unir cada `<label>` a su control con `htmlFor` e `id`, dar `aria-label` a los dos campos de ciudad y poner bien el singular.

### 9. Textos de la convocatoria 2026, con la de 2027 ya publicada — ✅ hecho el 24-12-2026

- **Gravedad:** media · **Esfuerzo:** M
- **Dónde:** `src/data/becaGroups.js:6, 28-32`, `src/pages/BecaErasmusPage.jsx:56, 732, 778, 844, 861`, `src/data/guides.js:24-25, 69-119, 170-171, 424-425, 673`, `src/data/faqs.js:102-104`, `src/components/MethodologyNote.jsx:101`.
- **Cómo afecta:** la calculadora dice que el Reino Unido es una «estimación, pendiente de la convocatoria 2027». Ya no lo es: el SEPIE publicó los importes el 16-12-2026 y lo pone en el grupo 1, igual que a Suiza ([documento del SEPIE](https://www.sepie.es/doc/convocatoria/2027/info_financiacion_eplus27_v1.pdf)).
- **Arreglo:** pasar Reino Unido y Suiza a `GROUP1`, quitar la estimación y actualizar textos y enlaces. Es mejor hacerlo junto con el punto 1.
- **Las cifras no cambian:** siguen los mínimos de 350, 300 y 250 € al mes y la misma tabla de viaje. La convocatoria de 2026 sigue sirviendo para quien se va en 2026-27: hay que explicar las dos, no borrar una.

---

## Puede esperar

### Con fecha

**10. Precio del transporte en Alemania** — media · S · **antes del 1-1-2027** — ✅ hecho el 22-12-2026. Odense queda en `PROPUESTAS.md`.
- **Dónde:** `src/data/transportPasses.js:19`; textos en `src/data/cities.js` e `insights.js` (buscar «63 €»).
- **Cómo afecta:** la calculadora seguirá sumando 63 € al mes del Deutschland-Ticket cuando cueste 66,80 €. El texto de al lado ya enseña los dos precios.
- **Arreglo:** elegir el precio por fecha en `getOfficialTransport()` (`src/lib/cities.js:549`) para no depender de acordarse. Ya está anotado en `PROPUESTAS.md`, punto 4. Repasar a la vez Odense (`cities.js:4715`), que avisa de un cambio de tarifas en enero.

### Contenido y confianza

**11. «Próximamente» en las 260 fichas** — media · S — ✅ hecho el 22-12-2026
- **Dónde:** `src/components/city/InsightDashboard.jsx:84-107`.
- **Cómo afecta:** todas las fichas anuncian un grupo de WhatsApp y una búsqueda de alojamiento que no existen, y la web parece a medias. La cabecera ya los oculta. El de alojamiento está fijo: saldría aunque hubiera enlace.
- **Arreglo:** enseñar cada acceso solo si hay enlace, igual que en `HeroSection.jsx`.

**12. 24 enlaces externos rotos** — media · M — ✅ hecho el 25-12-2026 (quedan los que hay que abrir a mano, en `VERIFICACION.md`)
- **Dónde:** 14 en `src/data/universityErasmusLinks.js` (por ejemplo, l. 95-98: King's College, LSE, Imperial y Queen Mary; 117, 187, 188, 197, 249, 279, 295, 535, 554) y el resto en datos de Loyola y consejos. Uno está mal formado: `src/data/universities/loyola.json:2793`.
- **Cómo afecta:** el estudiante pulsa «Info para estudiantes de intercambio» y llega a un error 404. En Londres fallan cuatro de las cinco universidades.
- **Arreglo:** buscar la página nueva o quitar el enlace; la tarjeta ya funciona sin él. Otros 27 enlaces rechazan comprobaciones automáticas: hay que abrirlos a mano.

**13. Frases que no encajan** — baja · S — ✅ hecho el 24-12-2026
- `src/pages/ProcesoPage.jsx:106, 112`: «la beca ronda los 300–500 €/mes». El rango oficial va de 250 a 674 €.
- `src/components/city/WeatherTimeline.jsx:57`: «Primavera y otoño son los momentos estrella» sale en todas las ciudades, también donde la propia ficha destaca otra estación (Sídney, Buenos Aires).
- `src/pages/ComparePage.jsx:50, 1289` y `src/pages/HomePage.jsx:56, 691`: «Destinos con más tirón ahora mismo» y «Trending» son listas hechas a mano. «Nuestra selección» sería exacto.

**55 fichas sin revisar** — media · L
- **Dónde:** `src/data/cityReviews.js`. Faltan, entre otras, Londres, Edimburgo, Zúrich, Ginebra y Nueva York.
- **Cómo afecta:** no enseñan fecha de revisión, y es donde más probable es que haya datos viejos. En total, 138 fichas dan un coste estimado por MAbroad; está indicado en la ficha.
- **Arreglo:** seguir con las tandas de `VERIFICACION.md` (toca la 20), empezando por las más visitadas.

### Accesibilidad

**14. Ventanas emergentes sin cierre por teclado** — media · S — ✅ hecho el 25-12-2026
- **Dónde:** `src/components/city/BentoHighlights.jsx:93-130` y `src/pages/LearningAgreementPage.jsx:161-190`.
- **Cómo afecta:** con teclado o lector de pantalla no se nota que se han abierto, y Escape no las cierra.
- **Arreglo:** copiar lo que ya hacen `FeedbackWidget` y `ShareExperienceModal`.

**15. Mapa sin teclado** — media · M — ✅ hecho el 25-12-2026 (lista de ciudades en los filtros)
- **Dónde:** `src/components/WorldMap.jsx:182-210, 239-247, 296-303, 349-350`.
- **Cómo afecta:** no se puede elegir una ciudad sin ratón o pantalla táctil, y hay que pasar por 177 países que no hacen nada. El cuadro flotante repite dos veces la nota de coste.
- **Arreglo:** `tabIndex={-1}` en los países, etiqueta en el desplegable, `aria-pressed` en los filtros y pines enfocables, o una lista de ciudades equivalente. Quitar la nota repetida.

**16. Titular que cambia sin parar** — media · S — ✅ hecho el 25-12-2026
- **Dónde:** `src/pages/HomePage.jsx:169-192`.
- **Cómo afecta:** la palabra cambia cada 2,4 s, sin pausa y también con «reducir movimiento» activado. Incumple WCAG 2.2.2.
- **Arreglo:** dejarla fija con movimiento reducido y pararla tras una vuelta.

**17. Comparador: controles poco claros** — baja · S — ✅ hecho el 25-12-2026
- **Dónde:** `src/pages/ComparePage.jsx:989, 1197, 1200`.
- **Cómo afecta:** un lector de pantalla lee dos botones solo como «✕», y el buscador depende del texto de ejemplo.
- **Arreglo:** `aria-label` como el que ya tienen los botones de las líneas 544 y 1214.

### Rendimiento en móvil

**18. Carga lenta con mala conexión** — media · L
- **Dónde:** `src/lib/cities.js:13`, que mete el índice de las 260 ciudades (271 kB) en el JS común de todas las páginas.
- **Cómo afecta:** en un móvil medio con red lenta simulada, el contenido principal tarda entre 5,5 y 9 s, y la página queda bloqueada entre 0,5 y 2,3 s. Lo recomendable es 2,5 s. El JS principal pesa 567 kB (147 kB comprimido).
- **Arreglo:** dejar en el índice común solo nombre, país y enlace, y cargar el resto donde haga falta. Antes, mirar los datos reales en Speed Insights de Vercel.
- **Fiabilidad:** es una medición de laboratorio en un solo equipo y el revisor no la repitió. Los pesos sí están comprobados. El índice es menos de un tercio de lo que se descarga: ayuda, pero no lo arregla todo.

**19. Fotos del comparador demasiado grandes** — baja · S — ✅ hecho el 25-12-2026
- **Dónde:** `src/pages/ComparePage.jsx:36-40`.
- **Cómo afecta:** en móvil se descargan a 960 px y se pintan a unos 170. Son unos 0,7 MB de más si se ven las ocho.
- **Arreglo:** declarar `50vw` hasta 900 px y `25vw` después, que es lo que ocupa la rejilla.

### SEO, seguridad y mantenimiento

**20. Una página puede desaparecer sin avisar** — media · S — ✅ hecho el 24-12-2026
- **Dónde:** `scripts/prerender.mjs:450-455`.
- **Cómo afecta:** si falla la generación de una ficha, el despliegue sigue adelante y esa dirección da 404, aunque siga en el sitemap. Hoy no falta ninguna.
- **Arreglo:** parar el build si falla cualquier página.

**21. Fecha del sitemap siempre nueva** — baja · S — ✅ hecho el 25-12-2026
- **Dónde:** `scripts/prerender.mjs:231`.
- **Cómo afecta:** las 285 direcciones llevan la fecha del último despliegue, y Google acaba ignorándola.
- **Arreglo:** usar la fecha de `cityReviews.js` o el hash por página que ya se calcula para IndexNow.

**22. Formularios fáciles de saturar** — baja · M
- **Dónde:** `FeedbackWidget.jsx`, `ShareExperienceModal.jsx` y `LearningAgreementPage.jsx`, con la misma clave de Web3Forms.
- **Cómo afecta:** el plan gratuito admite [250 envíos al mes](https://web3forms.com/pricing) entre los tres. Un bot podría agotarlos; quedaría el envío por correo como respaldo.
- **Arreglo:** vigilar el uso y, si llega spam, añadir hCaptcha, que es gratis pero obliga a tocar la CSP. No urge.

**23. Permisos de más en producción** — baja · S — ✅ hecho el 25-12-2026
- **Dónde:** `vercel.json:22`.
- **Cómo afecta:** la política de seguridad deja cargar código de `vercel.live`, que solo hace falta en las previews. No es un agujero; es superficie de más, y ya se conocía.
- **Arreglo:** quitarlo si no se usa la barra de comentarios de Vercel.

**24. Código sin usar** — baja · S — ✅ hecho el 25-12-2026
- `src/components/ScoreCard.jsx` y `src/hooks/useFavorites.js`, enteros.
- `src/lib/cities.js`: `getRankedCities` (371), `getTopCities` (579), `getCitiesByRegion` (594), favoritos (677-705), `getCompareCities`, `toggleCompare` y `clearCompare` (709-735) y `CITY_COUNT` (954).
- `src/lib/universities.js:375`: `getPendingCardInfo`.
- `src/styles/global.css`: unos 19 kB de reglas de diseños antiguos (`city-hero`, `sticky-score-bar`, `tab-nav`, `exp-card`, `globe-*`…). Este es el único que nota el usuario, porque se descarga en todas las páginas.
- **Arreglo:** borrarlo en una tanda aparte y actualizar `docs/arquitectura.md`, que aún cita `useFavorites`.

---

## Qué se ha comprobado

| Área | Resultado |
|---|---|
| Tests | 106 de 106 pasan |
| `check:responsive` | Limpio de 360 a 1920 px. Un fallo a 360 px (el desplegable «Tu uni y grado») no se repitió; se parece al intermitente del buscador anotado en `PROPUESTAS.md` |
| Errores de JavaScript | Ninguno en 22 rutas de producción a 360 px |
| Dependencias | 0 vulnerabilidades (`npm audit`) |
| Claves | Ninguna en git. La de Web3Forms es pública por diseño |
| Cabeceras de seguridad | Todas presentes en producción |
| SEO básico | 287 páginas: sin títulos ni descripciones repetidos, sin enlaces internos rotos, datos estructurados válidos y 404 reales |
| Datos personales | Sin correos ni teléfonos personales en los datos de Loyola que se publican |

**Cómo se verificó.** Un segundo agente, sin ver este análisis, intentó desmentir los 30 hallazgos iniciales. Ninguno cayó entero, pero corrigió cifras y alcances, ya incorporados. Aquí están agrupados en 24 puntos numerados más el de las fichas sin revisar.

**Descartado:**
- **Fotos de cabecera a 1600 px:** el ahorro real sería de 30-50 kB.
- **Precio de Gotinga:** ya incluye el de 2027.
- **Saltos de la página al cargar (CLS):** desaparecen al bloquear lo que inyecta el antivirus del equipo de pruebas.
- **Botones «✕» «sin nombre»:** sí lo tienen, aunque es poco claro (punto 17).

**No comprobado:** velocidad con usuarios reales, prueba manual con lector de pantalla, iPhone y Safari, envío real de los formularios, 27 enlaces que rechazan comprobaciones automáticas y la exactitud de los datos de cada ciudad, que es trabajo de las tandas de `VERIFICACION.md`.
