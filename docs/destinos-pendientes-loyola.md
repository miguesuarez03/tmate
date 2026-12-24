# Destinos de Universidad Loyola Andalucía sin ficha en MAbroad

Generado por `scripts/match-university-cities.mjs` a partir de `src/data/universities/loyola.json` (portal de movilidad, extraído el 2026-11-13). No editar a mano: vuelve a lanzar `npm run universities:match`.

Es la cola de trabajo para añadir fichas: 11 ciudades con 44 convenios de estudios (de 462) que todavía no casan con ninguna ciudad de MAbroad (mismo país y nombre/alias, o universidad a ≤ 15 km). Ordenadas por número de convenios. No cuentan los de otros programas (MAGIS (red jesuita)): van aparte, al final. Las coordenadas son las de la primera universidad de cada ciudad en el portal (algunas son aproximadas).

| # | Ciudad | País | Convenios | Coordenadas (lat, lng) | Universidades |
|---|---|---|---|---|---|
| 1 | Bilbao | España | 10 | 43.2620, -2.9350 | Escuela Universitaria Begoñako Andra Mari BAM - Deusto (2); Universidad de Deusto (8) |
| 2 | Salamanca | España | 10 | 40.9615, -5.6670 | Universidad de Salamanca (8); Universidad Pontificia de Salamanca (2) |
| 3 | Madrid | España | 6 | 40.3336, -3.7664 | Universidad Carlos III de Madrid; Universidad Francisco de Vitoria; Universidad Pontificia Comillas, Madrid (4) |
| 4 | Barcelona | España | 5 | 41.4113, 2.1313 | IQS (Universitat Ramon Llull) (5) |
| 5 | Palma | España | 3 | 39.5900, 2.6460 | Comillas - Centro de Estudios Superiores Alberta Giménez CESAG (Campus Palma de Mallorca) (3) |
| 6 | Burgos | España | 2 | 42.3406, -3.7277 | Universidad de Burgos (2) |
| 7 | Cáceres | España | 2 | 39.4753, -6.3724 | Universidad de Extremadura (2) |
| 8 | San Sebastián | España | 2 | 43.3183, -1.9812 | Universidad de Deusto (2) |
| 9 | Úbeda | España | 2 | 38.0134, -3.3705 | Universidad de Jaén - Centro Universitario Sagrada Familia-Úbeda (2) |
| 10 | Gerona | España | 1 | 41.9858, 2.8273 | Universitat de Girona |
| 11 | Zamora | España | 1 | 41.5033, -5.7446 | Universidad de Salamanca |

## Otros programas (MAGIS (red jesuita)): no cuentan

No son intercambios de estudios de un cuatrimestre o un curso: en la web van plegados y fuera de los totales, así que no piden ficha. Sin ficha: 13 ciudades con 13 convenios.

| Ciudad | País | Convenios | Universidades |
|---|---|---|---|
| Pekín | China | 1 | The Beijing Center |
| Barcelona | España | 1 | IQS (Universitat Ramon Llull) |
| Bilbao | España | 1 | Universidad de Deusto |
| Madrid | España | 1 | Universidad Pontificia Comillas, Madrid |
| Denver | Estados Unidos | 1 | Regis University |
| Kansas City | Estados Unidos | 1 | Rockhurst University |
| Scranton | Estados Unidos | 1 | University of Scranton |
| Cagayán de Oro | Filipinas | 1 | Xavier University - Ateneo de Cagayan |
| Bangalore | India | 1 | St. Joseph's University, Bengaluru, Karnataka, India |
| Bombay | India | 1 | St. Xavier's College (Autonomous) |
| Yogyakarta | Indonesia | 1 | Sanata Dharma University |
| Nairobi | Kenia | 1 | Hekima University College |
| Harare | Zimbabue | 1 | Arrupe Jesuit University |
