# Destinos de Universidad Loyola Andalucía sin ficha en MAbroad

Generado por `scripts/match-university-cities.mjs` a partir de `src/data/universities/loyola.json` (portal de movilidad, extraído el 2026-11-13). No editar a mano: vuelve a lanzar `npm run universities:match`.

Es la cola de trabajo para añadir fichas: 7 ciudades con 12 convenios de estudios (de 462) que todavía no casan con ninguna ciudad de MAbroad (mismo país y nombre/alias, o universidad a ≤ 15 km). Ordenadas por número de convenios. No cuentan los de otros programas (MAGIS (red jesuita)): van aparte, al final. Las coordenadas son las de la primera universidad de cada ciudad en el portal (algunas son aproximadas).

| # | Ciudad | País | Convenios | Coordenadas (lat, lng) | Universidades |
|---|---|---|---|---|---|
| 1 | Béjar | España | 2 | 40.3863, -5.7639 | Universidad de Salamanca (2) |
| 2 | Burgos | España | 2 | 42.3406, -3.7277 | Universidad de Burgos (2) |
| 3 | Cáceres | España | 2 | 39.4753, -6.3724 | Universidad de Extremadura (2) |
| 4 | San Sebastián | España | 2 | 43.3183, -1.9812 | Universidad de Deusto (2) |
| 5 | Úbeda | España | 2 | 38.0134, -3.3705 | Universidad de Jaén - Centro Universitario Sagrada Familia-Úbeda (2) |
| 6 | Gerona | España | 1 | 41.9858, 2.8273 | Universitat de Girona |
| 7 | Zamora | España | 1 | 41.5033, -5.7446 | Universidad de Salamanca |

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
