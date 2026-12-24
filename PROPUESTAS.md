# Propuestas

Cosas detectadas que no se han hecho directamente: datos que faltan (para el agente
`contenido-verificacion`) y mejoras de más calado para que Miguel decida.

## Datos que faltan o conviene verificar (contenido-verificacion)

### Subnota «Nivel de inglés» — 12 ciudades sin dato

El criterio «Se vive en inglés» (chips del comparador, `/ranking/se-vive-en-ingles`) lee la
subcategoría `Nivel de inglés` de `integracion` en `src/data/insights.js`. Estas ciudades no la
tienen, así que en el comparador aparecen al final, «sin dato» y sin puesto. No se ha inventado
ninguna nota. Todas son de fuera de Erasmus+, así que la página de ranking (solo Erasmus+) está
completa.

| Ciudad (slug) | Idioma (`cities.js`) | Lo que hay ahora en Integración |
| --- | --- | --- |
| `lima` | Español | Actitud local, Facilidad para hacer amigos, Choque cultural |
| `montevideo` | Español | Actitud local, Facilidad para hacer amigos, Choque cultural |
| `quito` | Español | Actitud local, Facilidad para hacer amigos, Choque cultural |
| `miami` | Inglés / Español | «Nivel de español/inglés» (mezcla los dos idiomas) |
| `montreal` | Francés / Inglés | «Nivel de francés/inglés» (mezcla los dos idiomas) |
| `ciudad-de-mexico` | Español | «Nivel de español» |
| `quebec` | Francés | «Nivel de francés necesario» |
| `buenos-aires` | Español | «Nivel de español requerido» |
| `cordoba-argentina` | Español | «Nivel de español requerido» |
| `santiago-de-chile` | Español | «Nivel de español requerido» |
| `bogota` | Español | «Nivel de español requerido» |
| `medellin` | Español | «Nivel de español requerido» |

Qué hace falta: añadir `{ label: "Nivel de inglés", score, desc }` a `integracion` en cada una,
con su fuente (si no hay una fuente fiable, mejor dejarla sin dato). En Miami y Montreal, separar la
subnota mixta en una de inglés y otra del otro idioma.

### Subnota «Clima»: revisar coherencia ahora que es un ranking público

`/ranking/mejor-clima` ordena por la subnota `Clima` de `estilo_vida`. Algunos valores llaman la
atención y conviene contrastarlos con los servicios meteorológicos nacionales (DWD, Météo-France,
AEMET, IPMA…): **Friburgo 9.0** queda por delante de Roma, Atenas, Nápoles o Split (8.5), y
**Montpellier 9.5** empata con La Valeta por encima de Lisboa (9.4). No se ha cambiado ninguna nota.

### Reino Unido y Suiza en Erasmus+ — hecho (12/11/2026 y 24/12/2026), con recordatorios

Las dos cuentan como Erasmus+ (`programType: "erasmus"`, `erasmusFrom: "2027-28"` en `src/data/cities.js`) y
están en el grupo 1 del SEPIE:

- **Reino Unido** (14 ciudades): «Erasmus+ desde 2027-28» (acuerdo UE-Reino Unido del 17/12/2025).
- **Suiza** (6 ciudades): «Erasmus+ en 2027-28», con `erasmusUntil`. Su Parlamento solo ha aprobado la
  financiación de 2027 (14/12/2026), así que la web no promete más cursos.

**Recordatorios:**

1. **Programa Erasmus+ 2028-2034.** Cuando se sepa si Suiza y Reino Unido siguen, actualiza `erasmusUntil`
   (o quítalo). Ojo: la etiqueta de Reino Unido dice «desde 2027-28», y su acuerdo también es solo para 2027.
   Si se quiere ser igual de prudente que con Suiza, basta con ponerle `erasmusUntil: "2027-28"`.
2. **Cuando empiece el curso 2027-28**, los textos que explican el curso 2026-27 sobran: `BecaErasmusPage`,
   `TiposDeIntercambioPage` y las guías de la beca y de «Erasmus+ o intercambio fuera de Europa».
3. **Visado del Reino Unido**: el SEPIE confirma (17/09/2026) que la asociación no cambia los visados. La web
   mantiene lo que dice GOV.UK (Standard Visitor/ETA hasta 6 meses, Student visa para más).
4. **Convenios de Loyola con Suiza y Reino Unido**: en su portal casi todos son bilaterales (Ginebra, Zúrich y
   todo Reino Unido salvo Leicester). La web lo dice y no promete beca. Si Loyola los pasa a Erasmus+, se
   arregla solo al volver a sacar los convenios.
5. **`npm run caducidades`** antes de cada tanda: lista los textos con fecha pasada o a menos de 30 días.

### Consejos de estudiantes (Roma, Alemania) — hecho el 12/11/2026, con pendientes

Nueva sección «Lo que dicen los que viven allí» en cada ficha (`src/data/cityExperiences.js`).
Se estrena con Lucía (Roma) y con Miguel (Rosenheim, como fundador: no cuenta como opinión de la
gente). Los datos de sus consejos y de las fichas de Roma y Alemania los ha verificado el agente
`contenido-verificacion` (ATAC, MVG, TH Rosenheim, Bundesregierung, operadores locales).

**Formulario:** las fichas sin testimonios muestran «¿Estás de Erasmus en X? Cuéntanos tus
consejos» con el formulario que ya existía (`ShareExperienceModal.jsx`). No tiene backend
propio: envía con Web3Forms a tu correo (y, sin clave, abre un `mailto:`), así que no hace falta
un Google Form. Ahora pide el curso (2026-27) en vez del año, la universidad de destino (opcional)
y si la persona prefiere salir sin nombre. Mejora futura: campos separados por tema
(transporte, barrios, ocio…) para que llegue ya en forma de `tips`.

**Pendientes:**

1. **Lucía**: sale con su nombre (`anonymous: false`), decidido por Miguel el 22-12-2026. Queda
   confirmar con ella el texto de sus consejos.
   En la portada, su tarjeta sale en una sección aparte debajo de «Hola, soy Miguel»; las
   tarjetas sustituyen a ese bloque solo desde 6 testimonios publicados
   (`HOME_EXPERIENCES_REPLACE_FOUNDER_AT` en `src/data/cityExperiences.js`).
2. **«Blue a bar» (Roma)**: no se ha publicado. El candidato probable es el **Blue Bar San
   Lorenzo** (Largo degli Osci 21), pero solo aparece en un agregador. Si Lucía lo confirma,
   añádelo a su consejo de ocio.
3. **San Lorenzo «más barato»**: no se ha dicho del alquiler (immobiliare.it lo da algo por
   encima de la media de Roma); solo «más barato para salir».
4. **Precios que cambian el 1/1/2027**: Deutschland-Ticket 63 € → 66,80 € (la calculadora ya cambia
   sola por fecha); el rebajado de Baviera (Múnich, Rosenheim) 43 € → 46,80 €; el
   Deutschlandsemesterticket pasa a ~40,08 €/mes, pero muchas universidades solo desde el semestre de
   invierno 2027/28. Las fichas ya dicen los dos precios; en enero de 2027 se pueden dejar solo los
   nuevos (también en `getOfficialTransport`).
5. **Roma, billete sencillo de ATAC**: desde 2025 se habla de subirlo de 1,50 € a 2 €. A
   noviembre de 2026 siguen 35 € (mensual) y 250 € (anual), pero conviene revisarlo.
6. **Heidelberg**: el VRN prevé retirar la app rnv/VRN Handy-Ticket en primavera de 2027; la
   ficha ya recomienda myVRN.
7. **Miguel (Rosenheim)**: añadir más adelante sus consejos de la universidad y el alojamiento
   (`FOUNDER_EXPERIENCE.tips`, temas `universidad` y `alojamiento`).

### Calculadora: Praga y Brno sin grupo (arreglado)

La calculadora buscaba «República Checa» en la tabla del SEPIE, donde figura como «Chequia», así
que Praga y Brno no tenían grupo ni importe. Ahora pasa por `programCountry()`
(`SEPIE_NAMES` en `BecaErasmusPage.jsx`).

### América y Erasmus+

El filtro del comparador se llama «Fuera de Erasmus+». Existen movilidades Erasmus+ con países no asociados,
también en América ([Comisión Europea](https://erasmus-plus.ec.europa.eu/sites/default/files/2023-07/factsheet-erasmusplus-celac-2023_en.pdf)):
conviene revisar si los textos de las fichas americanas dicen que «no hay Erasmus+».

### Calculadora de la beca: coordenadas que faltaban (arreglado)

`src/lib/cityCoords.js` solo tenía 40 ciudades, así que con otros 66 destinos Erasmus+ (Venecia,
Lyon, Mánchester…) el cálculo de distancia de `/beca-erasmus` daba «No tenemos coordenadas de esa
ciudad». Se han copiado las del mapa (`WorldMap.jsx`), y un test comprueba que no falte ninguna.
Desde el 12/11/2026 `cityCoords.js` es la única fuente: el mapa también lee de ahí, y su bandera
y su país salen del índice (antes el mapa tenía su propia copia y le faltaban los rótulos de 18
países, como Suecia, Grecia o Irlanda).

### check:responsive: fallo intermitente del buscador de la home (21/11/2026)

`npm run check:responsive` falla a veces con «las sugerencias del buscador se despega de su barra al
deslizar» en la home, cada vez a un ancho distinto (360 px con «de 28 a 28px», 1280 px con «de 28 a 8px»),
y la siguiente ejecución sale limpia. Parece cuestión de tiempos (la comprobación mide antes de que el
desplegable termine de recolocarse), no de diseño. Pendiente: esperar a que se asiente antes de medir, o
tolerar 1–2 px, en `scripts/check-responsive.mjs`.

## Mejoras propuestas

1. **Rankings en el menú principal.** `/ranking` está enlazado desde la home, el comparador y cada
   ranking, pero no desde el Navbar. Añadirlo (o meterlo junto a «Comparar») le daría más
   visibilidad; no se ha tocado para no cambiar la navegación.
2. **Imagen para compartir propia en cada ranking.** Ahora usan la imagen de marca por defecto.
   Una OG con la foto de la nº 1 y el título («Las ciudades Erasmus más baratas en 2027») se vería
   mucho mejor en WhatsApp.
3. **Fecha de actualización por ranking** («Actualizado en noviembre de 2026») visible y como
   `dateModified` en el JSON-LD: ayuda a que Google entienda que el «2027» del título es real.
4. **Año de los títulos.** `RANKING_YEAR` (`src/data/rankings.js`) está a mano: hay que pasarlo a
   2028 cuando empiece la convocatoria siguiente (~septiembre de 2027).
5. **Rankings fuera de Erasmus+** (Suiza, América) o por región: más páginas
   indexables con intención de búsqueda propia («ciudades más baratas para estudiar en
   Latinoamérica»).
6. **Buscador del comparador en la URL** (`?q=`): hoy el orden y el programa se comparten por
   enlace, pero el texto buscado no.
7. **City Match: más imprescindibles.** Ahora se pueden marcar presupuesto, clima, idioma, ambiente
   y tamaño. Se podría añadir «lo académico» (empleo ≥ 8) y «calidad de vida». El presupuesto
   imprescindible mira el **mínimo** del rango de coste (permisivo); se podría ofrecer un modo
   estricto con el punto medio.
8. **Clima estructurado.** City Match deduce cálido/templado/frío por palabras clave del campo
   `weather` (≈45 descripciones distintas). Un campo cerrado (`climateType`) por ciudad haría el
   filtro imprescindible de clima más fiable.
9. **Puntuar «Naturaleza» con datos.** Sigue siendo la única señal heurística (cuenta palabras en
   los textos); por eso no se ofrece como imprescindible.

## Mi universidad (Loyola)

### Pendiente tras lanzar la parte A (21/11/2026)

La parte A (filtrar la web por universidad y grado, invitación, chip, beca con campus, «En Loyola»)
está en `main`. Queda:

1. **Destinos sin ficha**: la cola está en `docs/destinos-pendientes-loyola.md` (por número de
   convenios). Tras añadir cada ciudad, `npm run universities:match`.
2. ~~**Destinos en España (SICUE)**~~: hecho (programa `sicue`, 24/12/2026).
3. **Datos que hay que pedir a Loyola** (lista de abajo): plazas, duración, grado por campus,
   calendario, ayudas, contacto y requisitos. Con el grado por campus, la beca dejaría de pedir el campus.
4. **Páginas por grado** (abajo), cuando los destinos tengan ficha casi todos.
5. **Más universidades**: el modo ya es solo datos (registro + `<id>.json`); falta conseguir el
   permiso y los convenios de cada una.

### Parte B (SEO) hecha (21/11/2026)

`/universidades` y `/universidades/loyola` prerenderizadas (cifras, selector de grado con `#<grado>`,
países con ancla, Oficina, FAQ con fuente, ItemList + BreadcrumbList + FAQPage) y el bloque de
convenios de cada ficha en su HTML (plegado sin universidad). Pendiente: los plazos exactos de la
convocatoria. La web de Loyola pone «2027-28» en la cabecera y da fechas (ordinaria del 13/10 al 6/11,
extraordinaria del 4 al 15 de febrero), pero el calendario que enlaza es el «26/27». Hasta que Loyola
lo confirme, la página solo dice «otoño / febrero». Lo mismo con los teléfonos y el horario de la
Oficina, que no se publican hasta que Loyola diga cuáles quiere (punto 6 de abajo).

### Páginas por grado (después de completar los destinos)

Decisión de Miguel (20/11/2026): por ahora, una sola página `/universidades/loyola` con selector de
grado y anclas (`/universidades/loyola#ade`). Cuando los destinos de Loyola tengan ficha casi todos,
valorar `/universidades/loyola/<grado>` solo para los grados con contenido propio suficiente (con los
datos del 13/11/2026, los 17 con al menos 15 ciudades con ficha: ADE, Economía, Derecho, RRII,
Psicología, Comunicación, Periodismo, Publicidad, Primaria, Infantil, GITI, IOI, IEM, Informática,
Software, Matemáticas y Farmacia). Nada de páginas casi iguales.

### Datos que necesito de Loyola (para pedírselos a Relaciones Internacionales)

1. **Número de plazas de cada convenio.** Hasta tenerlo, la web dice «convenios», nunca «plazas».
2. **Duración de cada convenio** (cuatrimestre o curso completo) y en qué cuatrimestre se puede ir.
   Hoy solo aparece en texto libre en algunas observaciones.
3. **Qué grado se imparte en qué campus** (Sevilla/Dos Hermanas, Córdoba). Hasta tenerlo, la
   calculadora de la beca pide el campus al usuario.
4. **Calendario oficial de la convocatoria 2027-28** (solicitud, adjudicación, renuncias), con enlace
   a las bases.
5. **Ayudas propias de Loyola para movilidad**, si las hay, con su normativa. (Las ayudas
   complementarias de la Junta de Andalucía son solo para universidades públicas: BOJA 167/2026.)
6. **Contacto de la Oficina Internacional que quieren que publiquemos** (correo, teléfono, horario,
   sede).
7. **Requisitos generales** (nota media, créditos, nivel de idioma y certificados aceptados) en un
   documento oficial que podamos citar.

### Vistos al volver a sacar el portal (24/12/2026)

1. **Chía (Colombia)**: destino nuevo de Loyola (Universidad de La Sabana, Psicología) sin ficha. Es el
   único convenio de estudios pendiente.
2. **Búfalo (1541)**: el portal da ahora «1200-1600» y «850» sin moneda ni periodo. Sale tal cual en su
   convenio, pero no en el coste de la ficha; preguntar a Loyola.

## Vistos en la tanda «textos falsos» (22/12/2026)

1. **Países con otro nombre**: el buscador de la home no entiende «Holanda», «Inglaterra», «EEUU» ni
   «Corea». Bastaría una lista corta de alias junto a `countryKeys` (`src/lib/cities.js`).
2. **Comparador y calculadora**: con un país escrito no ordenan por popularidad ni avisan si no hay
   resultados en la calculadora (`SearchableInput` no tiene texto de «sin resultados»).
3. **Odense**: la ficha avisa de un cambio de tarifas en enero de 2027; revisar el precio entonces.

## Vistos en la tanda «fichas creíbles» (24/12/2026)

1. **Colores de categoría y de paso como texto**: los naranjas `#F97316` y `#F59E0B`, el verde `#10B981`
   y otros van escritos en los datos de `ProcesoPage`, `LearningAgreementPage`, `TiposDeIntercambioPage`,
   `ScoreCard` y `NeighborhoodSlider`, y se usan también en textos pequeños. No llegan a 4,5:1 sobre blanco.
2. **Turquesa sobre azul oscuro**: las etiquetas `#3F7A7D` de los heroes y los códigos del globo de la
   home se leen mal. `#8FC5C8`, que ya se usa en `ProcesoPage`, serviría.
3. **Blanco sobre naranja**: los botones con `--gradient-brand` o `--color-primary` y texto blanco se
   quedan en 2,3:1 o menos. El menú ya usa texto `#16364D` al pasar el ratón sobre los heroes.
4. **Total de la calculadora** (`.beca-calc__total-val`): el número lleva el degradado naranja-amarillo
   como color de texto, muy claro sobre blanco.
5. **«✨ Mejor época»** en el clima de las fichas: sale de `highlight` en `weatherSeasons.js`, una elección
   editorial; convendría decirlo o revisar el criterio.
6. **`IconFuego`** se ha quedado sin uso: era el icono de la etiqueta «Trending».
7. **Selector de universidad abierto sobre un hero** (`University.module.css`, `.pickerUni`): en tema claro el
   nombre va en azul `#2F5073` sobre fondo casi negro y apenas se lee. Bastaría texto blanco en
   `.inviteDark.inviteExpanded .pickerUni`. Visto en el CSS, sin comprobar en el navegador.
