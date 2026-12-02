// Privacidad en la analítica de Vercel (Web Analytics y Speed Insights).
// Los parámetros de la URL pueden llevar lo que el usuario ha escrito o elegido
// (búsquedas, ciudades del comparador, respuestas del quiz, universidad…), así
// que solo se envía la ruta: se quitan la query y el hash antes de mandar el evento.

export function stripUrlParams(url) {
  try {
    const u = new URL(url);
    u.search = "";
    u.hash = "";
    return u.toString();
  } catch {
    return url;
  }
}

// Sirve tal cual como `beforeSend` de <Analytics /> y <SpeedInsights />.
export function redactAnalyticsEvent(event) {
  if (!event || typeof event.url !== "string") return event;
  return { ...event, url: stripUrlParams(event.url) };
}
