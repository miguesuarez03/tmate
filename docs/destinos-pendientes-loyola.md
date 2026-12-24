# Destinos de Universidad Loyola Andalucía sin ficha en MAbroad

Generado por `scripts/match-university-cities.mjs` a partir de `src/data/universities/loyola.json` (portal de movilidad, extraído el 2026-12-24). No editar a mano: vuelve a lanzar `npm run universities:match`.

Es la cola de trabajo para añadir fichas: 1 ciudades con 1 convenios de estudios (de 465) que todavía no casan con ninguna ciudad de MAbroad (mismo país y nombre/alias, o universidad a ≤ 15 km). Ordenadas por número de convenios. No cuentan los de otros programas (MAGIS (red jesuita)): van aparte, al final. Las coordenadas son las de la primera universidad de cada ciudad en el portal (algunas son aproximadas).

| # | Ciudad | País | Convenios | Coordenadas (lat, lng) | Universidades |
|---|---|---|---|---|---|
| 1 | Chía | Colombia | 1 | 4.8614, -74.0644 | Universidad de La Sabana |

## Otros programas (MAGIS (red jesuita)): no cuentan

No son intercambios de estudios de un cuatrimestre o un curso: en la web van plegados y fuera de los totales, así que no piden ficha. Sin ficha: 10 ciudades con 10 convenios.

| Ciudad | País | Convenios | Universidades |
|---|---|---|---|
| Pekín | China | 1 | The Beijing Center |
| Denver | Estados Unidos | 1 | Regis University |
| Kansas City | Estados Unidos | 1 | Rockhurst University |
| Scranton | Estados Unidos | 1 | University of Scranton |
| Cagayán de Oro | Filipinas | 1 | Xavier University - Ateneo de Cagayan |
| Bangalore | India | 1 | St. Joseph's University, Bengaluru, Karnataka, India |
| Bombay | India | 1 | St. Xavier's College (Autonomous) |
| Yogyakarta | Indonesia | 1 | Sanata Dharma University |
| Nairobi | Kenia | 1 | Hekima University College |
| Harare | Zimbabue | 1 | Arrupe Jesuit University |
