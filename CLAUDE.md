# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

TMate (published as MAbroad, repo `tmate`; owner: Miguel) — a React SPA (in Spanish) that helps students pick an Erasmus/study-abroad city: city listings, detail pages, a comparator, a "City Match" quiz, a scholarship (beca) calculator, and Learning Agreement guidance. Content and UI copy are in Spanish; code comments are also largely in Spanish.

There is no backend — everything is static data in `src/data/`, and the "build" step prerenders every route to static HTML for SEO (see below). There is no linter; a few tests run with Node's built-in test runner (`npm test`).

## Commands

```bash
npm run dev               # vite dev server
npm run build             # production build: client + SSR + prerender (PowerShell only)
npm run preview           # serve dist/ after a build
npm test                  # node --test, no dependencies
npm run check:responsive  # after a build; prints only failures (-- --capturas saves screenshots)
npm run scoring:data      # regenerates src/data/scoring/*.js — see docs/scoring.md
```

**Run the build from PowerShell, not Git Bash** (from Git Bash `vite build` fails with `[vite:html-inline-proxy]`). `vite dev` does not exercise the prerender: verify with `npm run build`.

## Architecture

Details are in `docs/arquitectura.md`. **Read the matching section before touching that area** (only that section, not the whole file):

- **SSG-over-SPA for SEO**: before changing `entry-server.jsx`, `main.jsx`, the prerender, `useSEO()`, or anything read during the first render (hydration).
- **Data / logic / UI layering**: before adding or editing data, logic, hooks, components or the MAbroad score. Client code never imports `data/cities` or `data/insights` (only exception: `CreditosPage`).
- **Adding a new city**: before adding a city or country, or touching flags, city photos or Erasmus+ transition status.
- **Modo «Mi universidad»**: before touching universities, agreements («convenios», never «plazas») or `/universidades`.
- **Routing**: before adding or changing a page, route, ranking, guide or URL parameter.
- **Styling**: before writing CSS or animations.
- **Icons**: before adding an icon.
- **Deployment**: before touching `vercel.json`, CSP or external hosts, `SITE_URL`, IndexNow or the FAQ.
- **Tests, build and cost data rules**: before editing `costDetail`, `costSource`, `costBy`, the «Asequible» tag or Loyola portal data, or when a test or check fails.

## Reglas de flujo de trabajo

- Nunca pruebes ni navegues la web tras hacer cambios (no levantes el servidor para comprobar visualmente) — solo revisa el código si quieres verificar que está bien. Las pruebas visuales las hace el usuario.
- Nunca pidas permiso antes de avanzar. Actúa siempre según tu propio criterio y hazlo, salvo que el usuario indique explícitamente una excepción para ese caso concreto.
- Notas de trabajo siempre dentro del repo, nunca solo en Temp ni en el scratchpad (se pierden): las de cada tanda de verificación van en `VERIFICACION.md`, en la sección de esa tanda, desde que se empieza.
- Mensajes de commit sin BOM: pásalos con `git commit -m "..."` o, si usas un archivo (`git commit -F`), escríbelo en UTF-8 **sin BOM**. En PowerShell 5.1, `Out-File -Encoding utf8` y `Set-Content -Encoding utf8` añaden BOM y el commit empieza con un carácter invisible; usa `[IO.File]::WriteAllText(ruta, texto, (New-Object Text.UTF8Encoding $false))`.

## Reglas del repo

- Antes de empezar, `git status` para no pisar cambios sin commitear.
- Commits pequeños, con mensaje en español que diga qué y por qué. Textos de la web y comentarios, también en español.
- Capas: datos en `src/data/`, lógica en `src/lib/cities.js`, estado en `src/hooks/`, tipos en `src/types/`, UI en `src/components/` y `src/pages/`.
- **Nunca inventar opiniones ni testimonios** de estudiantes (`cityExperiences.js` solo contiene experiencias reales aprobadas a mano). Las puntuaciones son valoración editorial de MAbroad, nunca datos oficiales.
- No tocar `.env.local` ni exponer claves.

## Flujo de cada tarea

1. **Rama y una sola tanda**: cada tarea va en su rama `tarea/<nombre>`, creada desde `main`, y se hace en una sola tanda.
2. **Comprobaciones**: `npm test`, `npm run build` (desde PowerShell) y `npm run check:responsive` sin errores.
3. **Una ronda del agente `revisor`** (`.claude/agents/revisor.md`, solo lectura) sobre el diff de la rama. Se le pasa el encargo y el diff, nunca el análisis de Claude. Claude corrige lo que encuentre; **solo hay segunda ronda si encontró algo grave**. Si no están de acuerdo, decide Claude y lo apunta en el resumen. Los cambios pequeños, como un texto o un estilo, no la necesitan.
4. **Push de la rama** (nunca de `main`) y preview de Vercel: el resumen final da la URL del preview, una lista corta de qué probar y una línea con lo que encontró el revisor.
5. **Nada va a `main` sin el OK de Miguel.** Con su OK, se integra por fast-forward y se hace push de `main` (que despliega en producción). `vercel --prod` solo si Miguel lo pide.
