import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import AppShell from "./AppShell";
import { redactAnalyticsEvent } from "./lib/analyticsPrivacy";
import { lazyPage } from "./lib/lazyPage";
import { markFirstRenderDone } from "./lib/firstRender";
import "./styles/global.css";

// Code-splitting por ruta: cada página se descarga bajo demanda en vez de
// ir todas en el bundle inicial. También la home: su HTML trae el
// modulepreload de su chunk (scripts/prerender.mjs), que baja en paralelo con
// el bundle principal, así que entrar por ella no espera más; y el resto de
// páginas dejan de descargar y ejecutar su código.
// lazyPage (no React.lazy): main.jsx precarga la página de la URL actual
// antes de hidratar (PAGES[...].preload()). Las claves son los `page` de
// src/routes.js.
export const PAGES = {
  HomePage:               lazyPage(() => import("./pages/HomePage")),
  CityDetailPage:         lazyPage(() => import("./pages/CityDetailPage")),
  ProcesoPage:            lazyPage(() => import("./pages/ProcesoPage")),
  ComparePage:            lazyPage(() => import("./pages/ComparePage")),
  LearningAgreementPage:  lazyPage(() => import("./pages/LearningAgreementPage")),
  BecaErasmusPage:        lazyPage(() => import("./pages/BecaErasmusPage")),
  CityMatchPage:          lazyPage(() => import("./pages/CityMatchPage")),
  TiposDeIntercambioPage: lazyPage(() => import("./pages/TiposDeIntercambioPage")),
  PrivacidadPage:         lazyPage(() => import("./pages/PrivacidadPage")),
  CreditosPage:           lazyPage(() => import("./pages/CreditosPage")),
  GuiasPage:              lazyPage(() => import("./pages/GuiasPage")),
  GuidePage:              lazyPage(() => import("./pages/GuidePage")),
  RankingPage:            lazyPage(() => import("./pages/RankingPage")),
  UniversidadesPage:      lazyPage(() => import("./pages/UniversidadesPage")),
  UniversityPage:         lazyPage(() => import("./pages/UniversityPage")),
  NotFoundPage:           lazyPage(() => import("./pages/NotFoundPage")),
};

// El botón flotante «¿Qué te falta?» no hace falta para pintar la página:
// su código (formulario, envío, estilos) sale del bundle inicial y se pide
// cuando el navegador queda libre tras la carga.
const FeedbackWidget = lazy(() => import("./components/FeedbackWidget"));

function useIdleReady(timeout = 3000) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setReady(true), { timeout });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setReady(true), 1500); // Safari: sin requestIdleCallback
    return () => clearTimeout(id);
  }, [timeout]);
  return ready;
}

// Componente aparte, no un estado de App: al cambiar, App volvería a renderizar
// AppShell con su <Suspense> y, si la página aún se está hidratando (móvil
// lento), React tiraría el HTML y la repintaría entera (React #421).
function IdleFeedback() {
  const idle = useIdleReady();
  return idle ? (
    <Suspense fallback={null}>
      <FeedbackWidget />
    </Suspense>
  ) : null;
}

export default function App() {
  // <html class="js">: activa los estados "oculto hasta entrar en pantalla"
  // (p. ej. .city-card en global.css). Se pone DESPUÉS del primer render: los
  // efectos de los hijos van antes que este, así que las tarjetas que ya
  // estaban a la vista se han marcado y no llegan a ocultarse.
  useEffect(() => {
    document.documentElement.classList.add("js");
    markFirstRenderDone();
  }, []);

  // React Router navega dentro de startTransition: la página anterior se queda
  // a la vista hasta que la nueva (su chunk y, en una ciudad, su ficha) está lista, en
  // vez de cambiarla por un fallback vacío. Mientras, NavigationProgress
  // enseña la barra de carga.
  return (
    <BrowserRouter>
      <AppShell pages={PAGES}>
        <IdleFeedback />
        {/* Vercel Web Analytics + Speed Insights: sin cookies, datos anónimos.
            No pintan nada (inyectan su script en un efecto), así que no
            alteran el árbol que se hidrata; detectan solos los cambios de ruta.
            beforeSend quita los parámetros de la URL (búsquedas, selecciones). */}
        <Analytics beforeSend={redactAnalyticsEvent} />
        <SpeedInsights beforeSend={redactAnalyticsEvent} />
      </AppShell>
    </BrowserRouter>
  );
}
