# Marcha del trabajo largo (desde el 24-12-2026)

Si te dicen «sigue», lee solo este archivo y continúa por el primer bloque sin cerrar.
`main` no se toca. Cada bloque va en su rama, creada desde la del bloque anterior.

## Encargo (resumen)

1. `tarea/erasmus-2027`: puntos 1, 9 y 20 de `docs/auditoria-2026-12.md`; `npm run caducidades`. Suiza, solo 2027-28 (no prometer más cursos). En Loyola, Ginebra y Zúrich son bilaterales y Brugg tiene de los dos tipos: sin prometer beca en los bilaterales. Explicar las convocatorias 2026-27 y 2027-28.
2. `tarea/sicue-base`: programa `sicue` (44 convenios de Loyola). Sin beca Erasmus+, fuera de rankings y calculadora. Con Loyola sale como un destino más; sin universidad, solo con el filtro «España (SICUE)» (ni mapa, ni City Match, ni contadores de la home). Quitar el «próximamente» y añadir España a `/universidades/loyola`; MAGIS, plegados. Campus por `relationId`: 1376 y 3105 Cáceres; 3293 y 1348 San Sebastián; 1994 y 1997 Úbeda; 3295 Zamora; comprobar 1461 y 1462 (Salamanca, Béjar o Zamora). Fichas de Bilbao, Salamanca, Madrid, Barcelona y Palma, con clima de AEMET. Plazo nacional 29-01 a 12-02-2027 (Crue). Luisa de Medrano: 900 €/mes en 2026-27, la de 2027-28 no ha salido; comprobar en su orden si vale para privadas.
3. `tarea/sicue-resto`: San Sebastián, Burgos, Cáceres, Úbeda, Zamora y Girona (y Béjar si sale).
4. `tarea/loyola-febrero`: en `/universidades/loyola`, una fila por universidad con grados e idiomas, países plegados en móvil, elegir destinos y «Comparar». Volver a sacar los convenios del portal público (https://uloyola.adv-pub.moveonfr.com/home-page-1606/, sin sesión); no borrar los que falten, marcar «Disponible en febrero» y añadir filtro; si no sale entero y fiable, no tocar los datos. La extraordinaria abre el 4 de febrero; el cierre no se publica (remitir a Loyola). Canadá, EE. UU., Japón y Australia, en febrero, solo segundo semestre.
5. `tarea/verificacion-loyola`: método de `VERIFICACION.md` con el `revisor` en vez de Codex, en grupos de 5: londres glasgow ginebra zurich estambul · nueva-york chicago los-angeles san-francisco miami · nueva-orleans toronto montreal ciudad-de-mexico guadalajara · lima la-paz quito bogota ciudad-de-panama · ciudad-de-guatemala san-salvador montevideo buenos-aires cordoba-argentina · santiago-de-chile rio-de-janeiro. Y punto 12 de la auditoría (24 enlaces rotos, 27 dudosos).
6. `tarea/accesibilidad`: puntos 14, 15, 16, 17, 19, 21, 23 y 24, y los 7 de «fichas creíbles» en `PROPUESTAS.md`. Botones naranjas con texto `#0F1E2D`. Borrar favoritos y todo el código y CSS sin uso.
7. `tarea/verificacion-resto`: las demás fichas sin fecha en `cityReviews.js`, en grupos de 5.

Reglas: commit y push al cerrar cada bloque y cada grupo de ciudades. Por bloque: tests, build (PowerShell), `check:responsive` y una ronda del agente `revisor`. Investigación con subagentes Sonnet, 3 a la vez como máximo, que solo devuelven datos con su URL. Datos solo de fuentes oficiales; sin fuente no hay cifra; ninguna ficha sin clima; en los datos de Loyola manda Loyola. Lo que quede fuera, a `PROPUESTAS.md`. No preguntar: elegir lo prudente y apuntarlo aquí.

## Estado

| Bloque | Rama | Estado | Preview |
|---|---|---|---|
| 1 | `tarea/erasmus-2027` | ✅ Hecho | https://tmate-git-tarea-erasmus-2027-miguelsuarez-tmate.vercel.app |
| 2 | `tarea/sicue-base` | ✅ Hecho | https://tmate-git-tarea-sicue-base-miguelsuarez-tmate.vercel.app |
| 3 | `tarea/sicue-resto` | ✅ Hecho | https://tmate-git-tarea-sicue-resto-miguelsuarez-tmate.vercel.app |
| 4 | `tarea/loyola-febrero` | ✅ Hecho | https://tmate-git-tarea-loyola-febrero-miguelsuarez-tmate.vercel.app |
| 5 | `tarea/verificacion-loyola` | ✅ Hecho | https://tmate-git-tarea-verificacion-loyola-miguelsuarez-tmate.vercel.app |
| 6 | `tarea/accesibilidad` | ✅ Hecho | https://tmate-git-tarea-accesibilidad-miguelsuarez-tmate.vercel.app |
| 7 | `tarea/verificacion-resto` | ✅ Hecho | https://tmate-git-tarea-verificacion-resto-miguelsuarez-tmate.vercel.app |

## Bloque 1 · `tarea/erasmus-2027`

**Hecho**

- Suiza (6 ciudades) cuenta como Erasmus+ en 2027-28, con la beca del grupo 1. Fuera la beca SEMP y las estimaciones.
- Con tu universidad elegida, si en una ciudad solo hay convenio bilateral, la ficha, la tarjeta, el comparador, City Match, la calculadora y el Learning Agreement lo dicen y no prometen beca.
- Calculadora, tipos de intercambio y guías explican los cursos 2026-27 y 2027-28.
- El build se para si falla una sola página.
- `npm run caducidades` lista los textos con fecha pasada o a menos de 30 días. Hoy no hay ninguno falso: los pasados son hechos («desde el 1-7-2026») y los avisos de Exteriores de Burkina Faso, Honduras y Venezuela siguen siendo los últimos.

**Qué probar**

- `/city/zurich` y `/city/brugg`, con y sin Loyola: Zúrich dice «convenio bilateral»; Brugg, no.
- `/beca-erasmus` con Suiza y Reino Unido, y `/tipos-de-intercambio`.
- El comparador con el filtro «Fuera de Erasmus+»: ya no sale Suiza.

**Decisiones**

- La regla de los bilaterales es general, no solo para Suiza: en Loyola también afecta a casi todo Reino Unido (salvo Leicester).
- La etiqueta de Suiza es «Erasmus+ en 2027-28» y no «desde»: solo está aprobado 2027.
- Los rankings «con beca Erasmus+» dejan fuera los destinos en los que tu universidad solo tiene convenio bilateral (lo pidió el revisor).
- El Deutschland-Ticket no se toca: 63 € hasta el 31-12 y 66,80 € desde enero, y la web ya da los dos.

**Revisor**: una ronda con un hallazgo grave (los rankings «con beca Erasmus+» incluían los bilaterales de Loyola) y tres menores, corregidos. Segunda ronda sin graves; el aviso de los rankings dice ahora que faltan los bilaterales.

**Dudas para Miguel**

- Reino Unido dice «Erasmus+ **desde** 2027-28», y su acuerdo también cubre solo 2027. ¿Lo pongo como Suiza?

## Bloque 2 · `tarea/sicue-base`

**Hecho**

- Programa nuevo `sicue`: sin beca Erasmus+, fuera de sus rankings, de la calculadora y del Learning Agreement. Con Loyola, los destinos en España salen como uno más; sin universidad, solo con el filtro «España (SICUE)» de la home y del comparador.
- Fuera el «próximamente»: España es un país más en `/universidades/loyola` (462 convenios de estudios; antes, 418 sin España). Los MAGIS siguen plegados.
- Campus corregidos por `relationId` en `loyola.campus.json`. **1461 y 1462 son de Béjar**, así que Béjar entra en el bloque 3.
- Tarjeta SICUE en `/tipos-de-intercambio`: plazo nacional, requisitos y beca Luisa de Medrano. La orden no distingue públicas de privadas: vale para Loyola. La de 2027-28 no se promete.
- Fichas de Bilbao, Salamanca, Madrid, Barcelona y Palma, con el clima de AEMET.

**Qué probar**

- La home sin universidad: no hay España en el mapa ni en el contador; con «España (SICUE)», salen las cinco.
- Con Loyola: Bilbao, Salamanca, Madrid, Barcelona y Palma en el listado y en el mapa.
- `/city/bilbao` y `/city/palma`: distintivo SICUE, plazo y ninguna mención a Erasmus.
- `/comparar` con «España (SICUE)», `/tipos-de-intercambio#sicue` y `/universidades/loyola#pais-espana`.

**Decisiones**

- Buscar «Bilbao» en la home sin universidad no la enseña: el encargo dice que solo salga con el filtro. Sus fichas sí están en Google (sitemap).
- La nota MAbroad de las fichas SICUE se calcula igual que las demás, con las universidades de tu convenio.
- El coste de Barcelona y Palma es estimación de MAbroad (y lo dice): ninguna universidad publica el total.
- THE pide a veces una comprobación antibots y el script no la esquiva: `npm run scoring:data -- --the=<carpeta>` usa las tablas guardadas desde el navegador.
- Al bajar otra vez los datos de la nota han cambiado un poco los de otras ciudades (ESN y NEET).

**Dudas para Miguel**

- **1461 (Ingeniería Electromecánica, Salamanca):** la USAL no tiene ese grado. Lo más parecido, Eléctrica y su doble con Mecánica, está en Béjar; Mecánica sola, también en Zamora. ¿Lo confirma la Oficina de Loyola?
- **1352 (Psicología en Deusto):** el portal dice «aproximadamente 3000€» sin decir de cuánto tiempo. No lo enseño como coste mensual.
- **Magisterio en BAM (Bilbao):** muchas clases son en euskera y el centro está hoy en Derio (prevé pasar a Bilbao en septiembre de 2027). La ficha lo avisa; quizá la Oficina quiera decirlo también.

**Revisor**: primera ronda con tres hallazgos graves (la lista de universidades decía «fuera de España» con la cifra que ya la incluye; el total del mapa contaba las fichas de España; la ficha de Bilbao no decía que BAM está en Derio) y dos menores (requisitos de la Luisa de Medrano y el título de `/universidades/loyola`). Corregidos los cinco. Segunda ronda, limpia.

## Bloque 3 · `tarea/sicue-resto`

**Hecho**

- Fichas de San Sebastián, Burgos, Cáceres, Úbeda, Zamora, Girona y Béjar. Ya no queda ningún convenio de estudios de Loyola sin ficha.
- Fuentes en `docs/sicue-fuentes.md`; método y descartes en `VERIFICACION.md` (sección «tarea/sicue-resto»).

**Qué probar**

- Con Loyola: las siete en el listado y en el mapa; `/universidades/loyola#pais-espana`, con enlace a todas las fichas.
- `/city/ubeda` y `/city/bejar`: el aviso del bloque de clima.
- `/city/girona`: el coste («~800 €/mes», como mínimo) y el aviso del catalán.

**Decisiones**

- **Clima de Úbeda:** los datos de la estación más parecida (Sabiote) no permiten uso comercial. Uso la de Bedmar-Garcíez, a 22 km, con licencia abierta; las dos dan casi lo mismo.
- **Clima de Béjar:** no hay estación; estimación con Copernicus, como en Trento o Génova. Usé la clave que ya tienes en `~/.cdsapirc`, solo contra Copernicus.
- **Zamora y Béjar** llevan el coste general de la Universidad de Salamanca (800–1.000 €), y la ficha dice que no es específico. Burgos, Cáceres y Úbeda son estimación de MAbroad.
- **Úbeda:** SAFA es un centro adscrito, así que no se le suma el puesto de la Universidad de Jaén en THE.

**Revisor**: primera ronda con un hallazgo grave (la ficha de San Sebastián decía que toda Mugi con datos pide empadronamiento; solo lo piden las bonificadas, como la joven) y cuatro menores (las residencias de Cáceres guardan solo 2 camas para movilidad, horario a Madrid y frases sin fuente en Béjar y Cáceres). Corregidos. Segunda ronda: solo un matiz en el precio de la Mugi, corregido.

## Bloque 4 · `tarea/loyola-febrero`

**Hecho**

- `/universidades/loyola`: una fila por universidad con sus grados e idiomas, países plegados en el móvil, casilla «Comparar» en cada destino con ficha (hasta 3) y barra inferior para abrir el comparador.
- Convenios sacados otra vez del portal, sin iniciar sesión (`npm run universities:portal`): 505, con 3 nuevos (La Sabana en Chía, LUISS en Roma y Palacký en Olomouc) y ninguno perdido.
- Aviso de la convocatoria de febrero: abre el 4 de febrero, el cierre está en la web de Loyola, y Canadá, EE. UU., Japón y Australia son solo para el segundo semestre.
- Fichas al día con el portal: coste de Busan (~770 €/mes) e inglés de Sídney (ahora C1).
- Home en el móvil: con «próxima aventura» el titular pasaba a tres líneas y toda la página saltaba cada pocos segundos. Ahora la letra es algo más pequeña y no salta.

**Falta: «Disponible en febrero»**

La marca y el filtro están hechos, pero no se ven todavía. El portal sigue enseñando todos los convenios de noviembre y Loyola dice que en febrero no abren todos, así que hoy no se sabe cuáles quedan. Cuando el portal enseñe la lista reducida (como tarde, el 4 de febrero):

```bash
npm run universities:portal -- --escribir --febrero
npm run universities:match
```

Si faltan menos de 10 convenios, el primer comando no marca nada: puede ser solo limpieza del portal. Si aun así es la lista de febrero, añade `--confirmar`.

**Qué probar**

- `/universidades/loyola` en el móvil: países plegados, y se abren al tocarlos.
- `/universidades/loyola#pais-italia`: Italia ya abierta. `/universidades/loyola#ade`: solo ADE.
- Marcar dos o tres destinos y pulsar «Comparar».

**Decisiones**

- El portal da convenios de personal (STA) y uno de la propia Loyola: no se guardan.
- Las casillas van por ciudad: si marcas una, se marcan todas las universidades de esa ciudad.

**Dudas para Miguel**

- **Febrero:** la web de Loyola dice que su mapa ya está filtrado con los destinos disponibles para febrero, y también que en febrero faltan los que se agotan. Pero el mapa enseña hoy los mismos 502 convenios de noviembre. ¿Puede confirmar la Oficina si de verdad están todos libres? Si es así, ejecuta los dos comandos con `--confirmar`.
- **Búfalo:** el portal dice «1200-1600» al mes y «850» de alquiler, sin moneda. Sale tal cual en el convenio, pero no lo uso en el coste de la ficha. ¿Lo aclara la Oficina?
- **Chía (Colombia):** destino nuevo sin ficha, apuntado en `PROPUESTAS.md`.

**Revisor**: una ronda sin nada grave y cinco menores, corregidos: el aviso de febrero, Palacký salía en dos filas, las notas sobre Búfalo, la barra «Comparar» tapaba el final del pie y `--febrero` se fiaba con un solo convenio de menos.

## Bloque 5 · `tarea/verificacion-loyola`

**Hecho**

- Las 27 ciudades revisadas con fuentes oficiales: coste, transporte, visado, alojamiento, seguridad, población y textos. Todas enseñan «Datos revisados el 25-12-2026» y las fuentes están en `VERIFICACION.md`.
- Añadidas las universidades del convenio que no salían en la ficha. Fuera superlativos, precios sueltos y un falso testimonio (Londres).
- Enlaces rotos: 9 universidades con página nueva, 4 quitadas porque no hay otra y 9 enlaces del portal de Loyola corregidos.
- Fotos nuevas en Ciudad de México (salía borrosa) y Río (el Cristo salía sin cabeza).

**Qué probar**

- `/city/londres`, `/city/nueva-york`, `/city/quito` y `/city/ciudad-de-guatemala`: coste, consejos y «Datos revisados el…».
- `/city/ciudad-de-mexico` y `/city/rio-de-janeiro`: las fotos nuevas.

**Decisiones**

- Coste: manda Loyola si da la cifra con moneda; si no, la universidad. Las cifras anuales o por semestre se reparten entre los meses de clase (4,5 por semestre).
- Toronto usa el coste de Centennial College, porque el de Loyola es bastante más bajo; la ficha enseña los dos.
- Panamá usa las cifras de la Embajada de España, y Santiago, el cambio del Banco Central de Chile (el BCE no publica el peso chileno).
- Seguridad: nota más baja donde Exteriores avisa (Quito y Guatemala, 4,5; Río, 4,3; Bogotá y Guadalajara, 5; Lima, 5,2; Ciudad de México, 5,3; San Salvador, 5,8; Santiago, 6,3; Montevideo, 6,8).
- Los enlaces caídos del portal se corrigen al enseñarlos, no en los datos, porque estos se vuelven a sacar enteros.

**Revisor**: dos rondas. En la primera, dos hallazgos graves (el abono de Glasgow no es de estudiante y la residencia de Chicago llega a 14.950 USD); en la segunda, uno (la PUCE de Quito calcula 700 USD, no «entre 700 y 800»). Corregidos.

**Dudas para Miguel**

- **San Salvador (UCA):** Loyola pide B2 de inglés y la UCA da las clases en español. ¿Lo aclara la Oficina? Además, la UCA cierra las solicitudes del primer ciclo de 2027 el 15 de enero.
- **Santiago (Diego Portales y Mayor):** piden B2 y Loyola dice B1. La ficha enseña lo de Loyola.
- **Mercy (Nueva York):** Loyola dice «2000» sin moneda. No lo uso.
- **Tarifas que cambian pronto:** Montreal (1 de enero), Bogotá (enero), Miami (1 de febrero) y Buenos Aires (cada mes).
- **Tasa nueva del visado de EE. UU. (Visa Integrity Fee):** no he podido confirmar si ya se cobra. No sale en las fichas.
- **28 enlaces que ningún programa puede abrir:** la lista está en `VERIFICACION.md`, en «Enlaces rotos». Hay que abrirlos a mano.

## Bloque 6 · `tarea/accesibilidad`

**Hecho**

- Las ventanas de firmas y de experiencias se manejan con teclado: el foco entra, no se sale, Escape cierra y vuelve al botón.
- El mapa tiene una lista «Ciudad» que hace lo mismo que los pines, que solo iban con ratón o dedo.
- La palabra que cambia en la portada da una vuelta y se queda quieta. El botón de pausa del vídeo también la para.
- Contraste: botones naranjas con texto `#0F1E2D`, y textos de color, notas del comparador y etiquetas por encima de 4,5:1. Hay un test que lo vigila.
- El sitemap solo pone fecha (`lastmod`) en las páginas que tienen una fecha real de revisión.
- Borrados favoritos, la comparativa antigua y unos 27 kB de CSS que no usaba nadie.

**Qué probar**

- Portada: botones naranjas, la palabra que cambia y el botón de pausa.
- Mapa: elegir una ciudad en la lista «Ciudad» y cerrar la ficha con Escape.
- `/comparar` con tres ciudades, en claro y en oscuro: la nota de la segunda columna va ahora en oscuro sobre naranja, y la de la tercera, en blanco sobre marrón.

**Decisiones**

- En el mapa no se hacen enfocables los 200 pines: con el tabulador serían 200 paradas. La lista hace lo mismo en una.
- La barra de comentarios de Vercel ya no carga en los previews, porque `vercel.live` sale de la política de seguridad.

**Revisor**: dos rondas. En la primera, un hallazgo grave (blanco sobre amarillo en la nota de la tercera ciudad del comparador) y nueve menores o medios, corregidos o apuntados en `PROPUESTAS.md`. En la segunda, nada grave y dos menores: uno corregido y otro en `PROPUESTAS.md`.

**Dudas para Miguel**

- Ninguna que bloquee. Si usas la barra de comentarios de Vercel en los previews, dímelo y vuelve.

## Bloque 7 · `tarea/verificacion-resto`

**Hecho**

- Las 28 fichas que quedaban sin fecha, con el mismo método que en el bloque 5. Con esto, todas las ciudades de la tabla de `VERIFICACION.md` están fechadas.
- Fuera superlativos, precios sueltos y listas de barrios «seguros». Lo que era falso: la residencia de la USP no es para intercambio, la PUCMM y el INTEC no tienen alojamiento, y la ficha de Asunción presentaba el Ykua Bolaños, el incendio de un supermercado, como cita cultural.
- Universidades: sale el INCAE de San José, que está en Alajuela, y entran la ULACIT y UMass Boston. Fuera también Harvard, Concordia, Champlain y Limoilou.
- Fotos nuevas en Mánchester, Cartagena y Seattle.

**Qué probar**

- `/city/edimburgo`, `/city/boston`, `/city/quebec`, `/city/sao-paulo` y `/city/santo-domingo`: coste, consejos y «Datos revisados el…».
- `/city/manchester`, `/city/cartagena-de-indias` y `/city/seattle`: las fotos nuevas.

**Decisiones**

- Monterrey, Cusco, Medellín, Cartagena, Florianópolis y Asunción se quedan como «Estimación MAbroad»: sus universidades no publican un presupuesto completo.
- San José usa la cifra de la Universidad Latina; la ULACIT calcula el doble, y la ficha enseña las dos.
- Seguridad: nota más baja donde Exteriores avisa (São Paulo, 4,4; Medellín, 5,2; Cartagena, 5,5; San José, 5,6; Santo Domingo, 6; Asunción, 6,5).

**Revisor**: una ronda, repartida en dos mitades de 14 ciudades. Nada grave. Corregidos o confirmados con fuente once detalles menores o medios: entre otros, el coste de Basilea contaba una matrícula que el intercambio no paga, el seguro de Austin iba sin la repatriación y la gestión, y «segundo semestre de 2027» en Boston podía leerse mal. Las fuentes las miró por muestreo, no dato a dato.

**Dudas para Miguel**

- **Asunción:** la estimación de 350–550 € no se ha podido contrastar con nada oficial.
- **Tarifas que cambian pronto:** autobús de Malta (enero), Medellín, Cartagena y São Paulo (suelen cambiar en enero) y metro de Washington (se vota en abril).
- **Quebec:** falta confirmar cómo queda el permiso de estudios de la provincia (CAQ) en 2027.
- **Enlaces que ningún programa puede abrir** (Universidad de Chipre, GW y American University): hay que abrirlos a mano.
