# AGENTS.md — Normas comunes para Claude y Codex

Este archivo lo leen los dos agentes que trabajan en este repo: **Claude Code** y **Codex**.
El contexto técnico está en dos archivos: `CLAUDE.md` (proyecto, comandos y flujo; **léelo antes de tocar código**) y `docs/arquitectura.md` (SSG, datos y capas, ciudades nuevas, «Mi universidad», rutas, estilos, iconos, despliegue, tests y reglas de coste; **lee la sección del área que vayas a tocar o revisar**).

## Proyecto
MAbroad (repo `tmate`): web en español para elegir ciudad de Erasmus. React + Vite, sin backend, prerenderizada (SSG) y desplegada en Vercel. Dueño: Miguel.

## Reparto de papeles
- **Claude Code hace las tareas**: planifica, decide (producto, diseño, arquitectura, textos), edita el código y los datos, y da el visto bueno final.
- **Codex revisa**: Claude lo llama con `codex exec` en **modo solo lectura** (`-s read-only`) al terminar cada tarea, antes del push de la rama. Codex no edita archivos: informa y Claude corrige. **Solo edita si Miguel lo autoriza explícitamente** para esa tarea concreta (la autorización no vale para las siguientes).

## Flujo de cada tarea
El flujo completo (rama, comprobaciones, ronda de Codex, push y preview, integración) está en `CLAUDE.md`, sección «Flujo de cada tarea (Claude + Codex)». Lo que toca a Codex: **una ronda** en solo lectura sobre el diff de la rama, verificando los datos contra **fuentes oficiales** (con búsqueda web); como mucho una segunda si encontró algo grave.

## Cómo revisa Codex
- Respuestas cortas y accionables: solo lo que hay que cambiar, con archivo/slug, valor actual, valor correcto y **URL de la fuente**.
- Si un dato no aparece en una fuente oficial o fiable, lo dice en vez de inventar una cifra.
- Fuentes válidas: institutos nacionales de estadística, webs oficiales de universidades, ayuntamientos, operadores de transporte, Comisión Europea/SEPIE, servicios meteorológicos nacionales. Blogs y agregadores solo como pista, nunca como fuente final.
- No repite trabajo: parte del diff y del resumen que le pasa Claude.

## Reglas para los dos
1. **Nunca editar a la vez los mismos archivos.** Claude edita y Codex revisa (Codex solo edita con autorización explícita de Miguel).
2. **Git es el punto de encuentro**: commits pequeños, con mensaje en español que diga qué y por qué. Antes de empezar, `git status` para no pisar cambios sin commitear.
3. **Revisión antes del push**: todo cambio no trivial pasa por la revisión de Codex antes de hacer push de la rama (los cambios pequeños, como un texto o un estilo, no la necesitan). **Nada va a `main` sin el OK de Miguel.**
4. Respetar las capas: datos en `src/data/`, lógica en `src/lib/cities.js`, estado en `src/hooks/`, tipos en `src/types/`, UI en `src/components/` y `src/pages/`.
5. **Nunca inventar opiniones ni testimonios** de estudiantes (`cityExperiences.js` solo contiene experiencias reales aprobadas a mano). Las puntuaciones son valoración editorial de MAbroad, nunca datos oficiales.
6. No levantar el servidor ni navegar la web para comprobar cambios visualmente: se revisa el código. Las pruebas visuales las hace Miguel.
7. Build y tests: ver «Commands» en `CLAUDE.md` (`npm run build` desde PowerShell, no desde Git Bash).
8. No tocar `.env.local` ni exponer claves.
9. Idioma: textos de la web, comentarios y commits en español.
10. Notas de trabajo siempre dentro del repo (las de cada tanda de verificación, en su sección de `VERIFICACION.md`), nunca solo en Temp o en un scratchpad.
