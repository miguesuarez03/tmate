// Datos de clima por ciudad — Las cuatro estaciones
// Clave: slug de la ciudad (igual que en cities.js)
// temp: media de las mínimas y de las máximas de la estación (normales climatológicas
// 1991–2020 del servicio meteorológico nacional / OMM). Ciudades ya cotejadas: ver VERIFICACION.md.

export const CITY_SEASONS = {
  // Bolonia: Bologna idrografico (ARPAE, estación 14101, normales 1991–2020).
  bolonia: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "11–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Época perfecta. Ciudad en flor, terrazas abiertas y clima ideal para explorar.", tags: ["Ideal para llegar", "Terrazas", "Lluvias puntuales"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "20–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor intenso y húmedo. La ciudad se vacía de universitarios, llega el turismo.", tags: ["Calor extremo", "Festivales", "Ciudad tranquila"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "12–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor temporada. Los Erasmus llegan y la ciudad vuelve a la vida con colores épicos.", tags: ["Mejor época", "Inicio Erasmus", "Colores únicos"], highlight: true },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "3–9°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío y niebla. Los pórticos son refugio. La vida universitaria lo compensa todo.", tags: ["Niebla frecuente", "Muy social", "Ambiente acogedor"] },
  ],
  milan: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Milano florece. Semana de la Moda en febrero-marzo. Terrazas de los Navigli a tope.", tags: ["Semana de la Moda", "Terrazas", "Agradable"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "18–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor húmedo y sofocante. La ciudad se vacía en agosto. Buenas ofertas en alojamiento.", tags: ["Calor húmedo", "Ciudad semi-vacía", "Agosto tranquilo"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "10–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época. Vuelta a la actividad, festivales y aperitivos al aire libre.", tags: ["Mejor época", "Festivales", "Aperitivo"], highlight: true },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "0–8°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío y niebla característica. Mercados de Navidad únicos y ambiente muy acogedor.", tags: ["Niebla planura", "Navidad mágica", "Frío seco"] },
  ],
  roma: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La mejor época del año. Clima perfecto para visitar monumentos y comer en terraza.", tags: ["Clima ideal", "Turismo moderado", "Flores en el Foro"], highlight: true },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "19–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor intenso. Los romanos huyen en agosto. Ciudad llena de turistas.", tags: ["Calor extremo", "Turismo masivo", "Agosto vacío"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "12–22°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Excelente. Temperaturas suaves, menos turistas y vida universitaria muy activa.", tags: ["Muy agradable", "Inicio Erasmus", "Menos turistas"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "4–13°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Suave para ser invierno. Lluvia frecuente pero raramente nieva. Navidad espectacular.", tags: ["Invierno suave", "Lluvia ocasional", "Navidad única"] },
  ],
  cracovia: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La ciudad renace. El casco histórico florece y las terrazas se llenan de estudiantes.", tags: ["Ciudad en flor", "Terrazas", "Muy animado"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "El mejor verano de Europa Central. Calor agradable, festivales y noches largas.", tags: ["Temperatura perfecta", "Festivales", "Noches largas"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "5–14°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Magnífico. Los Erasmus llegan en septiembre con colores de otoño espectaculares.", tags: ["Inicio Erasmus", "Colores únicos", "Agradable"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-4–3°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío intenso con nieve. El mercado navideño de Cracovia es de los más bonitos de Europa.", tags: ["Nieve frecuente", "Navidad top", "Muy frío"] },
  ],
  varsovia: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Bienvenida al calor. La ciudad despierta con fuerza y los parques se llenan de gente.", tags: ["Parques increíbles", "Terrazas", "Ambiente animado"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "14–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano corto pero intenso. Festivales de música y noches que no acaban.", tags: ["Festivales", "Noches largas", "Temperatura ideal"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "5–13°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño vibrante. Arranque del año universitario con energía. Precios muy asequibles.", tags: ["Inicio Erasmus", "Muy barato", "Energético"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-3–2°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Duro pero la ciudad no para. Vodka, sopa caliente y mucha vida interior.", tags: ["Frío extremo", "Vida interior", "Navidad"] },
  ],
  budapest: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Espectacular. Los baños termales al aire libre y el Danubio en primavera son únicos.", tags: ["Baños termales", "Danubio", "Muy agradable"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "16–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Festival Sziget en agosto. Calor con terrazas de ruin bars a reventar.", tags: ["Festival Sziget", "Ruin bars", "Calor agradable"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "8–16°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Ideal para llegar de Erasmus. Clima suave, precios bajos y ambiente de locura.", tags: ["Inicio Erasmus", "Precios bajos", "Muy social"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-2–4°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío pero los baños termales en invierno son una experiencia alucinante.", tags: ["Baños termales", "Nieve posible", "Navidad"] },
  ],
  praga: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Praga en primavera es irreal. El casco histórico sin masas de turistas, clima perfecto.", tags: ["Poco turismo", "Ciudad en flor", "Perfecto"], highlight: true },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "12–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor agradable con turismo máximo. Cerveza en terrazas del río Moldava.", tags: ["Turismo alto", "Cerveza y terrazas", "Noches largas"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "5–13°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Arranque Erasmus con colores de cuento. Mercadillos y ambiente universitario excelente.", tags: ["Inicio Erasmus", "Colores únicos", "Asequible"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-3–3°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío pero el mercado navideño de Praga es uno de los mejores de Europa.", tags: ["Navidad top", "Nieve posible", "Ambiente mágico"] },
  ],
  "la-haya": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–14°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Playa cercana y tulipanes en flor. La ciudad se activa con energía después del gris invernal.", tags: ["Playa cerca", "Tulipanes", "Ciudad activa"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "13–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "El mejor momento. Playas de Scheveningen, festivales y días luminosos muy largos.", tags: ["Playa Scheveningen", "Días largos", "Festivales"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "8–15°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño húmedo. Los Erasmus llegan con impermeables. La ciudad internacional sigue activa.", tags: ["Lluvia frecuente", "Inicio Erasmus", "Muy internacional"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "2–7°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Gris y ventoso. Pero el ambiente interior de bares y cafés compensa enormemente.", tags: ["Viento marino", "Ambiente acogedor", "Poca nieve"] },
  ],
  rotterdam: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–14°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "El puerto y la arquitectura moderna brillan con el sol. Festivales al aire libre.", tags: ["Arquitectura", "Festivales", "Ciudad activa"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "13–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano fresco pero los días son eternos. Terrazas junto al Maas y eventos continuos.", tags: ["Días largos", "Terrazas", "Eventos"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "8–15°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Lluvia y viento marino pero la ciudad no para. Buen inicio de curso universitario.", tags: ["Lluvia frecuente", "Inicio Erasmus", "Muy dinámica"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "1–7°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío húmedo. Los mercados de Navidad y la vida interior holandesa lo hacen llevadero.", tags: ["Frío húmedo", "Navidad", "Vida interior"] },
  ],
  munich: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Despertar espectacular con los Alpes de fondo. Jardines ingleses y terrazas de cervecería.", tags: ["Alpes cerca", "Jardín inglés", "Biergärten"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "14–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Temporada dorada: Biergärten a reventar, baños en el Isar y días largos.", tags: ["Biergärten", "Río Isar", "Días largos"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "6–14°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Oktoberfest arranca en septiembre. Otoño bávaro con colores impresionantes.", tags: ["Oktoberfest", "Inicio Erasmus", "Colores bávaros"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-1–5°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío con mucha nieve. Mercado navideño Christkindlmarkt top en Alemania. Ski cerca.", tags: ["Nieve frecuente", "Navidad top", "Ski en los Alpes"] },
  ],
  berlin: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Berlín vuelve a la vida. Parques abarrotados, terrazas y energía creativa por todas partes.", tags: ["Parques llenos", "Terrazas", "Energía creativa"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "14–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "La temporada de los clubs al aire libre. Días eternos y vida nocturna sin fin.", tags: ["Clubs al aire libre", "Días eternos", "Techno"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "7–14°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Gran época para llegar. Menos turistas, los clubs siguen y la vida cultural explota.", tags: ["Inicio Erasmus", "Clubs", "Cultura"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-1–4°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío y oscuro pero la vida nocturna de Berlín nunca duerme. Clubs más míticos.", tags: ["Clubs nocturnos", "Frío intenso", "Navidad"] },
  ],
  lisboa: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "13–21°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Lisboa explota. Clima perfecto, los miradores llenos y festas populares empezando.", tags: ["Clima perfecto", "Miradores", "Festas populares"], highlight: true },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "18–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor seco y playa a 30 minutos. El Tejo lleno de vida. Noches infinitas.", tags: ["Playa cerca", "Calor seco", "Noches mágicas"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "15–23°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Excelente para el Erasmus. Aún hace calor en septiembre y la ciudad está a pleno rendimiento.", tags: ["Inicio Erasmus", "Aún caluroso", "Muy social"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "9–16°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Inviernos suaves y lluviosos, con máximas en torno a 15°C. Ideal para quien huye del frío.", tags: ["Invierno suave", "Sin nieve", "Lluvia moderada"] },
  ],
  // Oporto: Porto/Pedras Rubras (IPMA, estación 545, aeropuerto, normales 1991–2020); misma serie que el mes más frío y el más cálido.
  oporto: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La ciudad más fotogénica de Europa brilla con el sol de primavera. Azulejos y vida.", tags: ["Muy fotogénico", "Azulejos", "Agradable"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "15–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor moderado con brisa atlántica. Playas a 10 minutos y vino del Duero.", tags: ["Brisa atlántica", "Playas", "Vino Porto"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "12–20°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Magnífico arranque de curso. Aún cálido en septiembre y la comunidad Erasmus es muy activa.", tags: ["Inicio Erasmus", "Cálido", "Muy social"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "7–15°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Lluvia atlántica frecuente pero temperaturas muy suaves.", tags: ["Lluvia atlántica", "Invierno suave", "Sin nieve"] },
  ],
  paris: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "París en primavera es exactamente como en las películas. Los jardines florecen y las terrazas se llenan.", tags: ["París en flor", "Terrazas", "Turismo moderado"], highlight: true },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "15–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor agradable. Las orillas del Sena se convierten en playa y el ambiente es excepcional.", tags: ["Orillas del Sena", "Paris Plages", "Muy animado"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "10–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Arranque de curso muy intenso. Museos, gastronomía y vida universitaria al máximo.", tags: ["Inicio Erasmus", "Cultura", "Gastronomía"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "3–8°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío pero con las luces de Navidad París es otro mundo. Museos perfectos para el invierno.", tags: ["Navidad mágica", "Museos", "Frío moderado"] },
  ],
  // Londres: London St James's Park (OMM 03770), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  londres: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–15°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La ciudad florece literalmente. Hyde Park lleno y el ambiente es increíblemente optimista.", tags: ["Hyde Park", "Mercados", "Energía única"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "14–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "El verano londinense es mágico cuando aparece el sol. Festivales, parques y rooftops.", tags: ["Festivales", "Rooftops", "Sol inesperado"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "9–16°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Gran época de inicio. La ciudad está en su máximo esplendor cultural con teatros y eventos.", tags: ["Inicio Erasmus", "Teatro", "Cultura top"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "4–9°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Lluvioso y gris pero con las luces navideñas Oxford Street es espectacular.", tags: ["Navidad Oxford St", "Lluvia", "Raramente nieva"] },
  ],
  amsterdam: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–14°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Los canales y los tulipanes en flor. La mejor postal de Amsterdam. Keukenhof cerca.", tags: ["Tulipanes", "Canales", "Keukenhof"], highlight: true },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "13–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano fresco y con días eternos. Fiestas en los canales y terrazas a tope.", tags: ["Días largos", "Terrazas", "Canales llenos"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "8–15°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Gran época Erasmus. La ciudad vuelve a su ritmo local con menos turistas y más vida real.", tags: ["Inicio Erasmus", "Menos turistas", "Lluvia frecuente"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "1–7°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío y húmedo; los años en que se hielan los canales son mágicos. Luces de invierno y ambiente muy acogedor.", tags: ["Frío húmedo", "Luces invierno", "Muy acogedor"] },
  ],
  // Viena: Wien Hohe Warte (GeoSphere Austria, estación 105 / OMM 11035), normal oficial 1991–2020.
  // Klimanormalperiode, hoja Temperatur: mtmin FJ145:FJ156 y mtmax FJ214:FJ225; ver docs/fuentes-clima.md.
  viena: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–16°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Viena despierta con conciertos al aire libre y el Prater en flor. Ambiente cultural único.", tags: ["Conciertos", "Prater", "Cultura"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "15–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Caluroso y lleno de festivales. El Danubio se convierte en zona de baño y playa urbana.", tags: ["Playa Danubio", "Festivales", "Calor agradable"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "8–15°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La temporada de la ópera y los conciertos. Arranque Erasmus con agenda cultural brutal.", tags: ["Ópera", "Inicio Erasmus", "Cultura clásica"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-1–5°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Los mercados navideños de Viena son de los más bonitos de Europa. Frío pero mágico.", tags: ["Mercados navideños", "Frío seco", "Ambiente mágico"] },
  ],
  // Rosenheim: DWD Rosenheim (4261), 1991–2020.
  rosenheim: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–15°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Los Alpes bávaros se llenan de color. Excursiones de senderismo y rutas en bici entre lagos.", tags: ["Senderismo", "Lagos", "Alpes"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "13–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano alpino ideal. Lagos cristalinos, actividades outdoor sin fin y, a finales de agosto, el Herbstfest de Rosenheim.", tags: ["Lagos alpinos", "Outdoor", "Herbstfest"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "5–14°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño bávaro espectacular. Colores únicos en los Alpes y el Oktoberfest de Múnich a un trayecto en tren.", tags: ["Oktoberfest", "Colores únicos", "Inicio Erasmus"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-3–5°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Nieve asegurada. Esquí a pocos kilómetros y ambiente bávaro navideño incomparable.", tags: ["Esquí", "Nieve frecuente", "Navidad bávara"] },
  ],
  bruselas: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–15°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La Grand Place más bonita que nunca. Cerveza belga en terraza y chocolate en cada esquina.", tags: ["Grand Place", "Cerveza", "Agradable"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano europeo con eventos y festivales. La ciudad institucional se relaja un poco.", tags: ["Festivales", "Terrazas", "Clima suave"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "8–15°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Buen inicio de curso. Bruselas cosmopolita y muy internacional activa su vida cultural.", tags: ["Inicio Erasmus", "Multicultural", "Lluvia frecuente"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "2–7°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío y gris pero el mercado navideño de la Grand Place compensa todo.", tags: ["Navidad Grand Place", "Chocolate caliente", "Frío húmedo"] },
  ],
  estocolmo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "3–11°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La nieve se derrite y la ciudad revive. Las terrazas abren en cuanto asoma el sol.", tags: ["Deshielo", "Luz creciente", "Terrazas al sol"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "14–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Días interminables (hasta 18-19h de luz) y archipiélago en pleno esplendor. La mejor época sin duda.", tags: ["Días eternos", "Archipiélago", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "6–11°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Arranque de curso con colores nórdicos espectaculares antes de que llegue la oscuridad.", tags: ["Inicio Erasmus", "Colores nórdicos", "Días acortándose"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-2–2°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Apenas 6 horas de luz y mucho frío, pero mercados navideños, saunas y el fenómeno 'mys' (hygge sueco) lo compensan.", tags: ["Días muy cortos", "Nieve posible", "Mys nórdico"] },
  ],
  helsinki: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "1–8°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Deshielo lento y luz que vuelve rápido. Vappu (1 de mayo) es la fiesta estudiantil más importante del año.", tags: ["Vappu", "Deshielo", "Luz creciente"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "13–20°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Días casi eternos (hasta 19h de luz), archipiélago en pleno esplendor y toda la vida se traslada al aire libre.", tags: ["Días eternos", "Archipiélago", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "5–10°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Ruska (el otoño finlandés) tiñe los bosques de rojo antes de que lleguen la oscuridad y el frío.", tags: ["Ruska", "Inicio Erasmus", "Días acortándose"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-5–0°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Apenas 6 horas de luz y nieve frecuente, aunque varía de un invierno a otro. La sauna deja de ser un lujo y se convierte en necesidad semanal.", tags: ["Días muy cortos", "Nieve frecuente", "Sauna semanal"] },
  ],
  // Oslo: Oslo-Blindern (OMM 01492), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  oslo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "2–11°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "El deshielo llega a Nordmarka y la ciudad recupera la vida al aire libre casi de golpe.", tags: ["Deshielo", "Luz creciente", "Bosques reabren"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "12–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Días larguísimos, baño en el fiordo y senderismo constante en Nordmarka. La mejor época para descubrir la naturaleza a las puertas de la ciudad.", tags: ["Días larguísimos", "Baño en el fiordo", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "4–10°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Los bosques que rodean la ciudad se tiñen de colores intensos antes de la llegada del frío.", tags: ["Inicio Erasmus", "Bosques de colores", "Días acortándose"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-4–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Nieve frecuente y esquí de fondo dentro de los límites de la ciudad — Oslo se convierte en una estación de invierno urbana.", tags: ["Esquí urbano", "Nieve segura", "Días muy cortos"] },
  ],
  // Reikiavik: Reykjavík (OMM 04030), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  reikiavik: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "1–7°C",   emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "El hielo se retira y empiezan las primeras excursiones al Círculo Dorado con menos turistas que en verano.", tags: ["Menos turismo", "Luz creciente", "Círculo Dorado"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "8–14°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Sol de medianoche real — casi 24 horas de luz. La mejor época para explorar tierras altas y carreteras que en invierno están cerradas.", tags: ["Sol de medianoche", "Tierras altas abiertas", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "3–8°C",   emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Empiezan a verse las primeras auroras boreales con la vuelta de la oscuridad. Inicio de curso con la ciudad ya menos turística.", tags: ["Primeras auroras", "Inicio Erasmus", "Días acortándose"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-2–3°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Apenas 4-5 horas de luz, pero temporada alta de auroras boreales y piscinas geotermales humeantes bajo la nieve.", tags: ["Auroras boreales", "Días extremos", "Piscinas termales"] },
  ],
  dublin: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–12°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Los famosos 40 tonos de verde irlandés en pleno esplendor. Clima suave e impredecible, como siempre.", tags: ["Verde intenso", "Clima variable", "Agradable"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "11–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos suaves y luminosos, con festivales al aire libre y escapadas a la costa. Lluvia siempre posible, sin excepción.", tags: ["Festivales", "Días largos", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "7–14°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con los pubs llenándose de estudiantes internacionales. Lluvia frecuente, como en cualquier época del año.", tags: ["Inicio Erasmus", "Lluvia frecuente", "Ambiente social"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "2–8°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Suave para ser invierno (rara vez nieva) pero gris y lluvioso, con la vida social trasladándose por completo a los pubs.", tags: ["Invierno suave", "Lluvia constante", "Vida de pub"] },
  ],
  // Edimburgo: Edinburgh Royal Botanic Garden (Met Office, normales 1991–2020).
  edimburgo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–12°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La ciudad de piedra gris se llena de verde. Clima fresco pero agradable para explorar el casco antiguo a pie.", tags: ["Clima fresco", "Casco antiguo", "Agradable"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "11–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Días larguísimos y el Fringe Festival convierte la ciudad entera en un escenario durante todo agosto.", tags: ["Fringe Festival", "Días largos", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "7–13°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con la ciudad recuperando su ritmo académico tras el bullicio festivalero del verano.", tags: ["Inicio Erasmus", "Ritmo académico", "Lluvia frecuente"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "2–8°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío, gris y con días muy cortos, pero el mercado navideño de Princes Street Gardens compensa el ánimo.", tags: ["Mercado navideño", "Días cortos", "Frío húmedo"] },
  ],
  // Atenas: Elliniko (Servicio Meteorológico Nacional de Grecia, EMY, normales 1991–2020; estación en la costa).
  atenas: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "12–21°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Época perfecta para explorar la Acrópolis y el centro histórico sin el calor sofocante del verano.", tags: ["Clima ideal", "Menos turismo", "Terrazas al aire libre"], highlight: true },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "23–32°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor intenso pero las playas del Egeo están a un tranvía. La ciudad se vacía en agosto y el turismo se dispara.", tags: ["Calor extremo", "Playas cerca", "Ciudad de turistas"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "16–24°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Excelente para el inicio de curso: temperaturas suaves, menos turistas y el mar todavía templado.", tags: ["Inicio Erasmus", "Mar templado", "Muy agradable"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "8–14°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Suave para ser invierno, con lluvia ocasional pero sin nieve. Invierno templado.", tags: ["Invierno suave", "Lluvia ocasional", "Sin nieve"] },
  ],
  // Zagreb: Zagreb-Maksimir (OMM 14240), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  zagreb: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–18°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La Ciudad Alta florece y las terrazas de café reabren en cuanto sale el sol. Época ideal para explorar a pie.", tags: ["Terrazas reabren", "Ciudad Alta", "Muy agradable"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "16–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos cálidos. Muchos zagrebienses (y estudiantes) escapan a la costa adriática en pleno agosto.", tags: ["Escapadas a la costa", "Calor", "Ciudad más tranquila"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "8–17°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con clima suave y la vida de café en su máximo esplendor antes del frío.", tags: ["Inicio Erasmus", "Café en terraza", "Colores otoñales"], highlight: true },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-1–6°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío centroeuropeo, con el mercado navideño (Advent u Zagrebu) llenando el centro.", tags: ["Mercado navideño", "Frío", "Ambiente festivo"] },
  ],
  // Liubliana: Ljubljana-Bežigrad (OMM 14015), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  liubliana: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–17°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La Capital Verde Europea 2016 florece. Terrazas junto al río Ljubljanica en pleno esplendor.", tags: ["Ciudad verde", "Terrazas junto al río", "Muy agradable"], highlight: true },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "15–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor agradable y excursiones al lago Bled y los Alpes Julianos.", tags: ["Lago Bled", "Alpes Julianos", "Escapadas cercanas"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "8–16°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con los parques de la ciudad tiñéndose de colores otoñales espectaculares.", tags: ["Inicio Erasmus", "Colores otoñales", "Ciudad tranquila"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-1–5°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío centroeuropeo con nieve ocasional; el castillo iluminado sobre la ciudad crea un ambiente muy navideño.", tags: ["Castillo iluminado", "Frío", "Nieve ocasional"] },
  ],
  // Tallin: Tallinn-Harku (OMM 26038), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  tallin: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "1–9°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Deshielo báltico y el casco medieval recuperando vida tras el invierno.", tags: ["Deshielo báltico", "Luz creciente", "Casco medieval"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "12–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Días larguísimos junto al Báltico y el casco antiguo en su mejor momento del año.", tags: ["Días largos", "Báltico", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "4–10°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con colores otoñales antes de que llegue el frío báltico.", tags: ["Inicio Erasmus", "Colores otoñales", "Días acortándose"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-5–0°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío báltico intenso, con nevadas y días de deshielo; el mercado navideño de la plaza medieval es de los más bonitos de Europa.", tags: ["Mercado navideño", "Posible nieve", "Frío báltico"] },
  ],
  // Vilna: Vilnius (LHMT). La normal oficial 1991–2020 solo da la media: mínimas y máximas calculadas con sus datos diarios 1991–2020.
  vilna: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "2–12°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Deshielo y el casco barroco recobrando vida tras el invierno. Užupis se llena de terrazas.", tags: ["Deshielo", "Terrazas en Užupis", "Luz creciente"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "12–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Días largos y agradables, perfectos para explorar el casco barroco y hacer excursiones a Trakai.", tags: ["Días largos", "Trakai cerca", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "4–11°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con colores otoñales espectaculares en los parques de la ciudad.", tags: ["Inicio Erasmus", "Colores otoñales", "Días acortándose"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-5–-1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío báltico con nieve frecuente; el casco antiguo iluminado por Navidad es de un encanto especial.", tags: ["Nieve frecuente", "Navidad especial", "Frío báltico"] },
  ],
  // Riga: Riga LU (OMM 26422), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  riga: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "3–12°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Deshielo báltico con las fachadas Art Nouveau de Alberta iela recuperando protagonismo bajo el sol.", tags: ["Deshielo báltico", "Art Nouveau", "Luz creciente"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "14–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Días largos y la playa de Jurmala en tren — la mejor época para descubrir la costa báltica.", tags: ["Jurmala cerca", "Días largos", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "5–11°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con colores otoñales espectaculares en los parques que rodean el casco antiguo.", tags: ["Inicio Erasmus", "Colores otoñales", "Días acortándose"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-4–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío báltico intenso, con nevadas y días de deshielo; el Mercado Central y sus luces navideñas compensan el frío.", tags: ["Mercado Central", "Posible nieve", "Frío báltico"] },
  ],
  // Bratislava: Bratislava, aeropuerto (OMM 11816), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  bratislava: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–17°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "El Danubio y el casco antiguo recobran vida. Época ideal para explorar la ciudad y sus alrededores a pie.", tags: ["Clima agradable", "Danubio en flor", "Terrazas"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "15–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor agradable y escapadas constantes a Viena o Budapest, ambas a menos de 3 horas.", tags: ["Escapadas cercanas", "Calor", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "7–16°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con el casco antiguo tiñéndose de colores otoñales junto al Danubio.", tags: ["Inicio Erasmus", "Colores otoñales", "Danubio"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-2–4°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío centroeuropeo con mercado navideño en la plaza principal, uno de los más entrañables de la región.", tags: ["Mercado navideño", "Frío seco", "Ambiente festivo"] },
  ],
  // Bucarest: București-Băneasa (OMM 15420), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  bucarest: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–18°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "El parque Herăstrău y las terrazas del centro recobran vida con un clima muy agradable.", tags: ["Clima ideal", "Parques en flor", "Terrazas"], highlight: true },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "15–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor intenso, típico de un clima continental extremo. La vida nocturna se traslada a terrazas y rooftops.", tags: ["Calor intenso", "Vida nocturna", "Rooftops"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "6–18°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con temperaturas suaves y los parques de la ciudad en pleno esplendor de color.", tags: ["Inicio Erasmus", "Colores otoñales", "Muy agradable"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-4–5°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío continental con nieve frecuente; los mercados navideños compensan las bajas temperaturas.", tags: ["Nieve frecuente", "Mercados navideños", "Frío intenso"] },
  ],
  // Sofia: Sofia (OMM 15614), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  sofia: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–17°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "El monte Vitosha reverdece y la ciudad recobra vida con clima muy agradable.", tags: ["Vitosha en flor", "Clima ideal", "Terrazas"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "15–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor seco y senderismo constante en Vitosha, con la montaña como refugio del calor de la ciudad.", tags: ["Senderismo", "Calor seco", "Montaña cerca"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "6–17°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con colores otoñales espectaculares en las laderas de Vitosha.", tags: ["Inicio Erasmus", "Colores otoñales", "Vitosha en colores"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-3–5°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Nieve habitual en Vitosha, con esquí junto a la ciudad.", tags: ["Esquí urbano", "Nieve en la montaña", "Vitosha nevado"] },
  ],
  // Ginebra: Genève-Cointrin (OMM 06700), normales 1991–2020 de la OMM publicadas por NOAA/NCEI (16-11-2026).
  ginebra: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–16°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "El lago Lemán despierta y las terrazas junto al Jet d'Eau reabren con los primeros días templados.", tags: ["Lago en flor", "Terrazas junto al lago", "Clima variable"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "14–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "La mejor época: baños en el lago, Fêtes de Genève en agosto y los Alpes nevados de fondo todavía en junio.", tags: ["Baño en el lago", "Fêtes de Genève", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "7–15°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con clima suave; las viñas del cantón se tiñen de colores antes de la vendimia.", tags: ["Inicio Erasmus", "Viñedos otoñales", "Clima suave"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "-1–6°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío húmedo con niebla ocasional sobre el lago (la 'bise'), pero ski en los Alpes a menos de una hora.", tags: ["Ski cerca", "Niebla sobre el lago", "Frío húmedo"] },
  ],
  // Florencia: Firenze Peretola (OMM 16170, normales 1991–2020 publicadas por NOAA/NCEI; la que usa el ISPRA).
  florencia: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–20°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Época perfecta para pasear el centro histórico sin las aglomeraciones ni el calor del verano.", tags: ["Clima ideal", "Menos turismo", "Muy agradable"], highlight: true },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "18–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor sofocante en el valle del Arno y turismo al máximo. Muchos florentinos escapan a la costa.", tags: ["Calor extremo", "Turismo masivo", "Escapadas a la costa"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "11–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Vendimia en la Toscana, menos turistas y arranque de curso con clima todavía cálido.", tags: ["Inicio Erasmus", "Vendimia toscana", "Menos turismo"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "2–12°C",  emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío húmedo pero suave, raramente nieva. Mercados navideños y museos sin colas.", tags: ["Invierno suave", "Museos sin colas", "Lluvia ocasional"] },
  ],
  hamburgo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "El Alster y los parques reviven; clima todavía fresco pero con más horas de luz cada semana.", tags: ["Alster en flor", "Días más largos", "Aún fresco"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "12–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos suaves con terrazas junto al puerto y festivales al aire libre. La mejor época para descubrir la ciudad.", tags: ["Terrazas del puerto", "Festivales", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "6–14°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Inicio de curso con lluvia frecuente del norte de Alemania, pero la vida en Sternschanze no para.", tags: ["Inicio Erasmus", "Lluvia frecuente", "Muy social"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "0–5°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío húmedo con viento del Mar del Norte; los mercados navideños junto al Rathaus compensan el gris.", tags: ["Mercados navideños", "Viento marino", "Raramente nieva"] },
  ],
  gante: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C",  emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Los canales de Graslei y Korenlei recuperan las terrazas en cuanto asoma el sol.", tags: ["Terrazas junto al canal", "Clima variable", "Ciudad en flor"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Los Gentse Feesten (10 días de festival callejero gratuito) convierten julio en la mejor época del año.", tags: ["Gentse Feesten", "Días largos", "Mejor época"], highlight: true },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "7–15°C",  emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Arranca el curso en una de las mayores universidades de Bélgica y Overpoort recupera su ritmo habitual.", tags: ["Inicio Erasmus", "Vida estudiantil", "Lluvia frecuente"] },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "1–7°C",   emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío húmedo típico belga, pero el mercado navideño junto al Gravensteen tiene mucho encanto.", tags: ["Mercado navideño", "Frío húmedo", "Raramente nieva"] },
  ],
  lyon: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave y cada vez más soleada. Terrazas en la Presqu'île y paseos por los muelles del Ródano.", tags: ["Terrazas", "Muelles del Ródano", "Agradable"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "16–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos, con olas de calor. La ciudad vive en los muelles y en el Parc de la Tête d'Or.", tags: ["Calor", "Muelles", "Tête d'Or"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "9–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso, temperaturas suaves y el Beaujolais nouveau en noviembre.", tags: ["Inicio Erasmus", "Temperaturas suaves", "Beaujolais"], highlight: true },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "2–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío y gris, con niebla junto a los ríos. En diciembre, la Fête des Lumières ilumina la ciudad.", tags: ["Fête des Lumières", "Niebla", "Frío"] },
  ],
  coimbra: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–21°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave y soleada. En mayo, la Queima das Fitas llena la ciudad de estudiantes.", tags: ["Queima das Fitas", "Terrazas", "Agradable"] },
    { id: "summer", label: "Verano",    months: "Jun–Ago", temp: "15–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos y secos. La ciudad se vacía de estudiantes y las playas de Figueira da Foz quedan cerca.", tags: ["Calor seco", "Ciudad tranquila", "Playas cercanas"] },
    { id: "autumn", label: "Otoño",     months: "Sep–Nov", temp: "11–23°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: temperaturas suaves, arranque de curso y la recepción a los nuevos estudiantes.", tags: ["Inicio Erasmus", "Temperaturas suaves", "Vida universitaria"], highlight: true },
    { id: "winter", label: "Invierno",  months: "Dic–Feb", temp: "6–16°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Inviernos suaves pero lluviosos, y fríos dentro de casa: las viviendas antiguas apenas tienen calefacción.", tags: ["Lluvia", "Suave", "Casas frías"] },
  ],
  lovaina: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave y cambiante; las terrazas del Oude Markt vuelven a llenarse.", tags: ["Terrazas","Oude Markt","Lluvias"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos templados. Muchos estudiantes se van, pero la ciudad sigue viva con festivales.", tags: ["Templado","Festivales","Ciudad tranquila"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso, kots llenos y el Oude Markt a tope.", tags: ["Inicio Erasmus","Oude Markt","Lluvia frecuente"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Gris, húmedo y frío sin extremos. Los bares y la vida universitaria lo compensan.", tags: ["Gris","Húmedo","Vida en los bares"] },
  ],
  utrecht: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave y ventosa; los werven y sus terrazas junto al agua vuelven a abrir.", tags: ["Werven","Terrazas","Viento"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos templados, ideales para la bici y los canales.", tags: ["Templado","Canales","Bici"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y la ciudad llena de estudiantes.", tags: ["Inicio Erasmus","Lluvia frecuente","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Gris, húmedo y ventoso, con heladas puntuales. Vida social en cafés y asociaciones.", tags: ["Gris","Viento","Cafés"] },
  ],
  groningen: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca y ventosa; la Grote Markt recupera sus terrazas.", tags: ["Fresca","Viento","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos templados y días largos, perfectos para la bici y el campo frisón.", tags: ["Templado","Días largos","Bici"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y una ciudad llena de estudiantes.", tags: ["Inicio Erasmus","Lluvia frecuente","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío, húmedo y con mucho viento; heladas habituales. La vida estudiantil no para.", tags: ["Frío húmedo","Viento","Vida estudiantil"] },
  ],
  maastricht: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada; las terrazas del Vrijthof se llenan y las colinas de Limburgo invitan a pedalear.", tags: ["Terrazas","Bici","Templada"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos agradables, algo más cálidos que en la costa neerlandesa, para salir en bici hacia Bélgica.", tags: ["Días largos","Bici","Agradable"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso, Mosa otoñal y lluvia frecuente.", tags: ["Inicio Erasmus","Lluvia frecuente","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío húmedo y días cortos; el centro se ilumina con el mercado navideño.", tags: ["Frío húmedo","Mercado navideño","Días cortos"] },
  ],
  colonia: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave; las orillas del Rin y los Biergärten recuperan el ambiente.", tags: ["Rin","Biergarten","Suave"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos cálidos para Alemania, con tardes largas junto al Rin.", tags: ["Cálido","Días largos","Junto al Rin"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y, el 11 de noviembre, el inicio oficial del Carnaval.", tags: ["Inicio Erasmus","11.11","Lluvia frecuente"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Gris pero suave para Alemania; mercados navideños y, en febrero o marzo, el Carnaval.", tags: ["Mercados navideños","Carnaval","Gris"] },
  ],
  // Heidelberg: normales 1991–2020 de la estación DWD de Mannheim (a unos 18 km, misma llanura del Rin).
  heidelberg: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera temprana y templada; el Philosophenweg y el Neckar se llenan de gente.", tags: ["Templada","Neckar","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos, de los más cálidos de Alemania; iluminación del castillo con fuegos artificiales en verano.", tags: ["Calor","Castillo iluminado","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y colinas del Odenwald con colores de otoño.", tags: ["Inicio Erasmus","Colores de otoño","Senderismo"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Fresco y gris, con heladas algunas noches; mercados navideños en la Altstadt.", tags: ["Fresco","Mercados navideños","Heladas"] },
  ],
  friburgo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera temprana y soleada; las terrazas de la Altstadt se llenan pronto.", tags: ["Soleada","Terrazas","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos cálidos, de los más soleados de Alemania, con la Selva Negra para refrescarse.", tags: ["Calor","Selva Negra","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y vendimia en los viñedos cercanos.", tags: ["Inicio Erasmus","Vendimia","Colores de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Fresco en la ciudad y nieve en las cumbres de la Selva Negra para esquiar.", tags: ["Fresco","Esquí cerca","Mercados navideños"] },
  ],
  leipzig: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo; los parques y canales recuperan vida.", tags: ["Fresca","Parques","Canales"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos cálidos para bañarse en los lagos de la antigua zona minera, como el Cospudener See.", tags: ["Lagos","Cálido","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y una agenda cultural a tope.", tags: ["Inicio Erasmus","Cultura","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío continental, con heladas frecuentes; mercado navideño en el centro.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  dresde: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca; las orillas del Elba se llenan de gente en cuanto sale el sol.", tags: ["Fresca","Elba","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos cálidos, ideales para escalar y hacer senderismo en la Suiza Sajona.", tags: ["Cálido","Suiza Sajona","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y la Äußere Neustadt a pleno rendimiento.", tags: ["Inicio Erasmus","Neustadt","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío continental, con heladas; el Striezelmarkt, uno de los mercados navideños más antiguos de Alemania.", tags: ["Frío","Heladas","Striezelmarkt"] },
  ],
  // Tubinga: normales 1991–2020 de la estación de Stuttgart-Echterdingen (a unos 20 km), la más cercana con serie completa.
  tubinga: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada; el Neckar y el Jardín Botánico vuelven a llenarse de estudiantes.", tags: ["Templada","Neckar","Al aire libre"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos agradables, la temporada de las Stocherkähne sobre el Neckar.", tags: ["Stocherkahn","Agradable","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y colinas del valle del Neckar con colores de otoño.", tags: ["Inicio Erasmus","Colores de otoño","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-2–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Frío, con heladas frecuentes; la Altstadt se vuelve muy acogedora.", tags: ["Frío","Heladas","Ambiente acogedor"] },
  ],
  // Toulouse: Toulouse-Blagnac.
  toulouse: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada; las terrazas de la Place Saint-Pierre se llenan junto al Garona.", tags: ["Templada","Terrazas","Garona"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos; muchos estudiantes se escapan a los Pirineos o a la costa.", tags: ["Calor","Pirineos","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y otoño suave.", tags: ["Inicio Erasmus","Suave","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, con algunas heladas; la ciudad rosa sigue llena de estudiantes.", tags: ["Suave","Heladas puntuales","Vida estudiantil"] },
  ],
  // Burdeos: Bordeaux-Mérignac.
  burdeos: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave; los muelles del Garona y el Miroir d'eau se llenan de gente.", tags: ["Suave","Muelles","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos cálidos, con posibles olas de calor; escapadas a Arcachon y a la Dune du Pilat.", tags: ["Cálido","Playa","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y vendimia en los viñedos cercanos.", tags: ["Inicio Erasmus","Vendimia","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "4–11°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y húmedo, con lluvia frecuente.", tags: ["Suave","Lluvia","Ambiente acogedor"] },
  ],
  // Nantes: Nantes-Bouguenais.
  nantes: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca y cambiante; las orillas del Loira recuperan vida.", tags: ["Fresca","Loira","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos agradables, con olas de calor puntuales; Le Voyage à Nantes llena la ciudad de arte.", tags: ["Agradable","Voyage à Nantes","Costa cerca"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–18°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y una ciudad llena de estudiantes.", tags: ["Inicio Erasmus","Lluvia frecuente","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y lluvioso, aunque con heladas algunas noches.", tags: ["Suave","Lluvia","Heladas"] },
  ],
  // Montpellier: Montpellier-Aéroport.
  montpellier: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera soleada y templada; la Place de la Comédie vive en la calle.", tags: ["Soleada","Terrazas","Templada"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos y secos, con las playas de Palavas y La Grande-Motte a mano.", tags: ["Calor","Playa","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso con días todavía cálidos; ojo a los episodios de lluvia intensa.", tags: ["Inicio Erasmus","Cálido","Lluvias intensas"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "4–13°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y soleado, aunque con algún día de tramontana fría.", tags: ["Suave","Soleado","Viento"] },
  ],
  // Marsella: Marignane, aeropuerto Marseille-Provence (a unos 20 km del centro).
  marsella: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera soleada, buena época para recorrer las Calanques a pie.", tags: ["Soleada","Calanques","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos y secos; en las Calanques hay restricciones por riesgo de incendio.", tags: ["Calor","Playa","Riesgo de incendio"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso con el mar todavía templado.", tags: ["Inicio Erasmus","Mar templado","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "4–12°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y luminoso, con días de mistral fuerte y frío.", tags: ["Suave","Mistral","Luminoso"] },
  ],
  // Lille: Lille-Lesquin (Météo-France).
  lille: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca y cambiante; la Grand Place y las terrazas recuperan vida.", tags: ["Fresca","Terrazas","Lluvia"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos templados y días largos, buenos para escapadas a Bruselas o la costa.", tags: ["Templado","Días largos","Escapadas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y, a principios de septiembre, la Braderie.", tags: ["Inicio Erasmus","Braderie","Lluvia frecuente"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno gris y húmedo, con algunas heladas; mercado navideño en el centro.", tags: ["Gris","Húmedo","Mercado navideño"] },
  ],
  // Estrasburgo: Strasbourg-Entzheim (Météo-France).
  estrasburgo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada; las orillas del Ill y la Petite France se llenan de gente.", tags: ["Templada","Petite France","Paseos en bici"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos cálidos, ideales para pedalear junto al Rin hasta Kehl.", tags: ["Cálido","Bici","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y vendimia en la ruta del vino de Alsacia.", tags: ["Inicio Erasmus","Vendimia","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas frecuentes; el mercado navideño llena la ciudad.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  // Grenoble: Grenoble-Le Versoud (Météo-France), en el valle junto a la ciudad; temperaturas 1999–2020.
  grenoble: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada en el valle y todavía nieve en las cumbres.", tags: ["Templada","Nieve arriba","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos en el valle; las montañas cercanas sirven de refugio.", tags: ["Calor","Montaña","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–18°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y montañas con colores de otoño.", tags: ["Inicio Erasmus","Colores de otoño","Senderismo"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Inviernos fríos con heladas en la ciudad y temporada de esquí en las estaciones cercanas.", tags: ["Frío","Heladas","Esquí"] },
  ],
  // Rennes: Rennes-Saint-Jacques (Météo-France).
  rennes: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave y cambiante; el Thabor y las terrazas recuperan vida.", tags: ["Suave","Parques","Lluvia"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos templados, buenos para escapadas a la costa bretona.", tags: ["Templado","Costa cerca","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y una ciudad llena de estudiantes.", tags: ["Inicio Erasmus","Lluvia frecuente","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y lluvioso; en diciembre, Les Trans Musicales.", tags: ["Suave","Lluvia","Trans Musicales"] },
  ],
  // Venecia: Venezia-Tessera (OMM 1991–2020). La máxima de marzo falta en la serie: la de primavera (18°C)
  // es una estimación a partir de la media mensual, pendiente de fuente (ver VERIFICACION.md).
  venecia: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, la mejor época para recorrer la laguna antes del calor.", tags: ["Templada","Laguna","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos y húmedos; el Lido y sus playas a un vaporetto.", tags: ["Calor","Humedad","Lido"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso; en otoño puede haber acqua alta en las zonas bajas.", tags: ["Inicio Erasmus","Acqua alta","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo, con niebla; al final del invierno, el Carnaval.", tags: ["Frío húmedo","Niebla","Carnaval"] },
  ],
  // Pisa: Pisa-San Giusto (OMM, normales 1991–2020).
  pisa: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, buena para pedalear junto al Arno y escaparse a la costa.", tags: ["Templada","Bici","Costa cerca"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos; a finales de junio, el Gioco del Ponte sobre el Arno.", tags: ["Calor","Gioco del Ponte","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y temperaturas todavía suaves.", tags: ["Inicio Erasmus","Suave","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–12°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y lluvioso, con alguna helada de madrugada.", tags: ["Suave","Lluvia","Fresco"] },
  ],
  // Siena: estación de Siena (Consorzio LaMMA, normales 1991–2020).
  siena: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, perfecta para recorrer las colinas toscanas.", tags: ["Templada","Colinas","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos con los dos Palios: el 2 de julio y el 16 de agosto.", tags: ["Calor","Palio","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–20°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y vendimia en el Chianti.", tags: ["Inicio Erasmus","Vendimia","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco, con algunas heladas y una ciudad muy tranquila.", tags: ["Fresco","Heladas","Tranquilo"] },
  ],
  // Bari: Bari-Palese (OMM, normales 1991–2020).
  bari: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada; en mayo, la Festa di San Nicola llena la ciudad.", tags: ["Templada","San Nicola","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos largos y calurosos, con las playas a un paseo del centro.", tags: ["Calor","Playa","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "13–22°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y el mar todavía templado.", tags: ["Inicio Erasmus","Mar templado","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "5–13°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave junto al Adriático, con días de viento.", tags: ["Suave","Viento","Tranquilo"] },
  ],
  // Trieste: Trieste (OMM 16110, normales 1991–2020).
  trieste: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "11–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada junto al mar; la bora todavía puede soplar con fuerza.", tags: ["Templada","Mar","Bora"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "20–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos cálidos; los triestinos se bañan en el paseo de Barcola.", tags: ["Calor","Baños en Barcola","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "13–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y, en octubre, la Barcolana.", tags: ["Inicio Erasmus","Barcolana","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "5–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave junto al Adriático, con días de bora muy fría.", tags: ["Suave","Bora","Viento"] },
  ],
  // Bérgamo: Bergamo-Orio al Serio (OMM 16076, normales 1991–2020).
  bergamo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, buena para los lagos y los Prealpes.", tags: ["Templada","Lagos","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos en la llanura; los lagos y la montaña refrescan.", tags: ["Calor","Lagos","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–18°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y colores de otoño en los Prealpes.", tags: ["Inicio Erasmus","Colores de otoño","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y niebla en la llanura.", tags: ["Frío","Heladas","Niebla"] },
  ],
  // Parma: Parma urbana (ARPAE, estación 6031, normales 1991–2020).
  parma: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, buena para salir en bici y recorrer la Emilia.", tags: ["Templada","Bici","Escapadas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos y húmedos en plena llanura del Po.", tags: ["Calor","Humedad","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y, en otoño, el Festival Verdi.", tags: ["Inicio Erasmus","Festival Verdi","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y niebla en la llanura.", tags: ["Frío","Heladas","Niebla"] },
  ],
  // Ferrara: Malborghetto di Boara, municipio de Ferrara (ARPAE, estación 3, normales 1991–2020).
  ferrara: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, ideal para recorrer las murallas en bici.", tags: ["Templada","Bici","Murallas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos y húmedos, cerca del delta del Po.", tags: ["Calor","Humedad","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y temperaturas suaves.", tags: ["Inicio Erasmus","Suave","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y niebla en la llanura.", tags: ["Frío","Heladas","Niebla"] },
  ],
  // Lecce: Lecce (OMM 16332, normales 1991–2020).
  lecce: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, ideal para recorrer el barroco y estrenar la costa.", tags: ["Templada","Barroco","Costa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–32°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos y secos: el Salento vive en la playa.", tags: ["Calor","Playas","Notte della Taranta"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "13–23°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y el mar todavía templado.", tags: ["Inicio Erasmus","Mar templado","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "4–14°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, con días frescos y algo de lluvia.", tags: ["Suave","Lluvia","Tranquilo"] },
  ],
  // Cagliari: Cagliari-Elmas (OMM 16560, normales 1991–2020).
  cagliari: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–21°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave, con Sant'Efisio el 1 de mayo.", tags: ["Suave","Sant'Efisio","Aire libre"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos: el Poetto se convierte en el centro de la ciudad.", tags: ["Calor","Poetto","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "14–24°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y todavía tiempo de playa.", tags: ["Inicio Erasmus","Playa","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "6–15°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave junto al mar, con viento algunos días.", tags: ["Suave","Viento","Tranquilo"] },
  ],
  // Verona: Verona-Villafranca (OMM 16090, normales 1991–2020).
  verona: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, buena para el lago de Garda y las colinas.", tags: ["Templada","Lago de Garda","Colinas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos, con la temporada de ópera en la Arena.", tags: ["Calor","Ópera en la Arena","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y vendimia en los alrededores.", tags: ["Inicio Erasmus","Vendimia","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y niebla en la llanura.", tags: ["Frío","Heladas","Niebla"] },
  ],
  // Palermo: Osservatorio Astronomico di Palermo «G.S. Vaiana», Palazzo Reale (INAF, normales 1991–2020).
  palermo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "13–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, buena para recorrer el centro histórico y los mercados.", tags: ["Templada","Mercados","Aire libre"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "22–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Veranos calurosos: la ciudad se va a Mondello y en julio celebra el Festino de Santa Rosalía.", tags: ["Calor","Mondello","Santa Rosalía"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "18–24°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "La mejor época para llegar: arranque de curso y todavía tiempo de playa.", tags: ["Inicio Erasmus","Playa","Muy animada"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "10–16°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave junto al mar, aunque es la época de más lluvia.", tags: ["Suave","Lluvia","Tranquilo"] },
  ],
  // Caserta: Grazzanise (OMM 16253, a unos 22 km, normales 1991–2020 de la OMM).
  caserta: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave, perfecta para el parque de la Reggia.", tags: ["Suave","Reggia","Aire libre"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco.", tags: ["Calor","Costa","Nápoles"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–23°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Nápoles"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "4–14°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, con algo de lluvia.", tags: ["Suave","Lluvia","Tranquilo"] },
  ],
  // Covilhã: Fundão (IPMA, estación 698, a unos 16 km, normales 1991–2020). La parte alta de Covilhã es algo más fría.
  covilha: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca en la sierra.", tags: ["Fresca","Sierra","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco en el valle.", tags: ["Calor","Seco","Serra da Estrela"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Excursiones"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–13°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas; nieve en la sierra.", tags: ["Frío","Heladas","Nieve en la Torre"] },
  ],
  // Módena: Osservatorio Geofisico de UNIMORE (normales 1991–2020, estación urbana).
  modena: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "11–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera agradable para recorrer el centro en bici.", tags: ["Templada","Bici","Aire libre"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "21–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo.", tags: ["Calor","Húmedo","Fiestas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–18°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado: arranque de curso y Welcome Week de ESN.", tags: ["Inicio Erasmus","Templado","ESN"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y con niebla.", tags: ["Frío","Niebla","Tortellini"] },
  ],
  // Pavía: Milano Linate (OMM 16080, a unos 31 km, normales 1991–2020 de la OMM).
  pavia: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada para el Tesino y los colegios.", tags: ["Templada","Tesino","Aire libre"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo en la llanura.", tags: ["Calor","Húmedo","Lagos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Niebla"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con niebla en la llanura.", tags: ["Frío","Niebla","Milán cerca"] },
  ],
  // Braganza: Bragança (IPMA, estación 575, normales 1991–2020).
  braganza: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca en la sierra.", tags: ["Fresca","Montesinho","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco.", tags: ["Calor","Seco","Montesinho"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Castañas"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con muchas heladas.", tags: ["Frío","Heladas","Tranquilo"] },
  ],
  // Newcastle: Tynemouth (Met Office, en la costa, a unos 12 km, normales 1991–2020).
  newcastle: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–11°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca y con días cada vez más largos.", tags: ["Fresca","Días largos","Costa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–18°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, sin calor.", tags: ["Templado","Quayside","Costa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco: arranque de curso y freshers.", tags: ["Inicio Erasmus","Fresco","Freshers"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris, con pocas horas de luz.", tags: ["Frío","Gris","Pubs"] },
  ],
  // Geel: Antwerpen-Deurne (OMM 06450, a unos 37 km; normales OMM 1991–2020 publicadas por NOAA/NCEI). Es la estación con mínimas y máximas más cercana; Uccle (Bruselas) queda a 60 km.
  geel: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave en la Campine.", tags: ["Suave","Bici","Brezales"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Bici","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco y lluvioso para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lluvia"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo.", tags: ["Frío","Húmedo","Tranquilo"] },
  ],
  // Campobasso: Campobasso (OMM 16252, en la ciudad, normales OMM 1991–2020 publicadas por NOAA/NCEI).
  campobasso: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca en los Apeninos.", tags: ["Fresca","Montaña","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con noches más frescas que en la costa.", tags: ["Cálido","Noches frescas","Fiestas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío.", tags: ["Frío","Montaña","Tranquilo"] },
  ],
  // Angers: Angers-Beaucouzé (Météo-France, ficha 49020001, normales 1991–2020).
  angers: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave en el valle del Loira.", tags: ["Suave","Loira","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Río Maine","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave para empezar el curso.", tags: ["Inicio Erasmus","Suave","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y húmedo.", tags: ["Suave","Húmedo","Pocas heladas"] },
  ],
  // Enschede: Twenthe (OMM 06290, KNMI; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  enschede: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, buena para la bici.", tags: ["Fresca","Bici","Días largos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Bici"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco y lluvioso para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo, con heladas.", tags: ["Frío","Húmedo","Heladas"] },
  ],
  // Gotinga: Göttingen (OMM 10444; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  gotinga: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca.", tags: ["Fresca","Terrazas","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Excursiones"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas frecuentes.", tags: ["Frío","Heladas","Días cortos"] },
  ],
  // Santarém: Santarém/Fonte Boa (IPMA, estación 734, a unos 6 km; normales 1991–2020, serie híbrida del IPMA).
  santarem: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–22°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada y soleada.", tags: ["Templada","Soleada","Tajo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco.", tags: ["Calor","Seco","Noches suaves"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "13–24°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño cálido para empezar el curso.", tags: ["Inicio Erasmus","Cálido","Primeras lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "6–16°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y lluvioso.", tags: ["Suave","Lluvias","Sin nieve"] },
  ],
  // Luneburgo: Boizenburg (OMM 10249, a unos 24 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  luneburgo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca.", tags: ["Fresca","Terrazas","Bici"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Río Ilmenau","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris.", tags: ["Frío","Gris","Heladas"] },
  ],
  // Erfurt: Erfurt-Weimar (OMM 10554, en el aeropuerto, a unos 5 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  erfurt: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca.", tags: ["Fresca","Parques","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-2–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas frecuentes.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  // Castellanza: Novara/Cameri (OMM 16064, a unos 20 km al oeste; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  castellanza: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada en la llanura lombarda.", tags: ["Templada","Llanura","Milán cerca"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo.", tags: ["Calor","Húmedo","Lagos cerca"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–18°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Niebla"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con niebla y heladas.", tags: ["Frío","Niebla","Heladas"] },
  ],
  // Bergen: Bergen-Florida (OMM 01317, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  bergen: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–11°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca y lluviosa.", tags: ["Fresca","Lluvia","Días largos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano fresco, con días muy largos.", tags: ["Fresco","Fiordos","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–12°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco y muy lluvioso para empezar el curso.", tags: ["Inicio Erasmus","Lluvia","Fresco"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave para Noruega, pero oscuro y lluvioso.", tags: ["Oscuro","Lluvia","Suave"] },
  ],
  // Arnhem: Deelen (OMM 06275, a unos 8 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  arnhem: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, buena para la bici.", tags: ["Fresca","Bici","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Rin","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco y lluvioso para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo, con heladas.", tags: ["Frío","Húmedo","Heladas"] },
  ],
  // Flesinga: Vlissingen (OMM 06310, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  flesinga: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca junto al mar.", tags: ["Fresca","Viento","Playa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con playa.", tags: ["Templado","Playa","Brisa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado por el mar para empezar el curso.", tags: ["Inicio Erasmus","Templado","Viento"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave para los Países Bajos, con viento.", tags: ["Suave","Viento","Húmedo"] },
  ],
  // Ratisbona: Regensburg (OMM 10776, a unos 3 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  ratisbona: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, la ciudad sale al Danubio.", tags: ["Fresca","Danubio","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Biergarten","Danubio"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-2–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  // Wurzburgo: Würzburg (OMM 10655, a unos 3 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  wurzburgo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada junto al Main.", tags: ["Templada","Río Main","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Viñedos","Río Main"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado, época de vendimia, para empezar el curso.", tags: ["Inicio Erasmus","Templado","Vendimia"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Días cortos"] },
  ],
  // Malinas: Brussels National, Zaventem (OMM 06451, a unos 15 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  malinas: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave.", tags: ["Suave","Bici","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco y lluvioso para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo.", tags: ["Frío","Húmedo","Gris"] },
  ],
  // Belfort: Luxeuil (OMM 07292, a unos 41 km; normales OMM 1991–2020 publicadas por NOAA/NCEI). Es la estación con normal completa más cercana: la de Dorans (Météo-France) solo cubre 2009–2020.
  belfort: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca.", tags: ["Fresca","Vosgos","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Festivales","Lagos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Bosques"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Nieve cerca"] },
  ],
  // Debrecen: Debrecen (OMM 12882, en el aeropuerto, a unos 5 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  debrecen: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada.", tags: ["Templada","Parques","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco.", tags: ["Calor","Festivales","Balnearios"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Aveiro: Aveiro/Universidade (IPMA, estación 702, en la ciudad; normales 1991–2020).
  aveiro: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "11–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave junto a la ría.", tags: ["Suave","Ría","Bici"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado por el mar.", tags: ["Templado","Playas","Brisa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "13–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Primeras lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "7–15°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y lluvioso.", tags: ["Suave","Lluvias","Heladas muy raras"] },
  ],
  // Vila Real: Vila Real (IPMA, estación 567, en la ciudad; normales 1991–2020).
  "vila-real": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada.", tags: ["Templada","Douro","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco.", tags: ["Calor","Seco","Viñedos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado, época de vendimia, para empezar el curso.", tags: ["Inicio Erasmus","Vendimia","Templado"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–11°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío.", tags: ["Frío","Heladas","Tranquilo"] },
  ],
  // Nottingham: Watnall (OMM 03354, a unos 9 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  nottingham: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca.", tags: ["Fresca","Parques","Días largos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco: arranque de curso y freshers.", tags: ["Inicio Erasmus","Fresco","Freshers"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris.", tags: ["Frío","Gris","Pubs"] },
  ],
  // Ostrava: Ostrava/Mošnov (OMM 11782, en el aeropuerto, a unos 21 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  ostrava: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca.", tags: ["Fresca","Parques","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con festivales.", tags: ["Cálido","Festivales","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Zlín: Holešov (OMM 11774, a unos 13 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  zlin: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca.", tags: ["Fresca","Colinas","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Terrazas","Excursiones"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Bosques"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-4–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Umeå: Umeå Flygplats (OMM 02286, a unos 4 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  umea: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "-3–7°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría, con mucha luz.", tags: ["Fría","Días largos","Deshielo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "9–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, con noches casi sin oscuridad.", tags: ["Suave","Días larguísimos","Lagos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "0–8°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño frío para empezar el curso.", tags: ["Inicio Erasmus","Frío","Días cortos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-10–-2°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío, oscuro y nevado.", tags: ["Muy frío","Nieve","Pocas horas de luz"] },
  ],
  // Brugg: Buchs/Aarau (OMM 06633, a unos 15 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  brugg: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada junto al Aar.", tags: ["Templada","Río Aar","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Baños en el río","Alpes"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Niebla"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con niebla y heladas.", tags: ["Frío","Niebla","Esquí cerca"] },
  ],
  // Aquisgrán: Maastricht-Aachen Airport (OMM 06380, a unos 27 km; normales OMM 1991–2020 publicadas por NOAA/NCEI). La estación de Aachen (10501) solo tiene 20–21 años de datos.
  aquisgran: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave.", tags: ["Suave","Terrazas","Bici"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco y lluvioso para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo.", tags: ["Frío","Húmedo","Mercado navideño"] },
  ],
  // Bamberg: Bamberg (OMM 10675, a unos 3 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  bamberg: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "3–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, la ciudad sale al río.", tags: ["Fresca","Río Regnitz","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Biergarten","Río"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-2–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  // Bonn: Köln-Bonn (OMM 10513, en el aeropuerto, a unos 15 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  bonn: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave junto al Rin.", tags: ["Suave","Rin","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Rin","Biergarten"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y húmedo.", tags: ["Suave","Húmedo","Mercado navideño"] },
  ],
  // Bremen: Bremen (OMM 10224, en el aeropuerto, a unos 4 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  bremen: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca junto al Weser.", tags: ["Fresca","Weser","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, sin grandes calores.", tags: ["Templado","Weser","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo.", tags: ["Frío","Húmedo","Mercado navideño"] },
  ],
  // Fráncfort: Frankfurt/Main (OMM 10637, en el aeropuerto, a unos 15 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  francfort: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave junto al Meno.", tags: ["Suave","Meno","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Meno","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  // Jena: Gera-Leumnitz (OMM 10567, a unos 38 km; Weimar, más cerca, no publica máximas ni mínimas). Normales OMM 1991–2020 publicadas por NOAA/NCEI.
  jena: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca en el valle del Saale.", tags: ["Fresca","Saale","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Saale","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-2–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Mannheim: Mannheim (OMM 10729, a unos 7 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  mannheim: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave entre el Rin y el Neckar.", tags: ["Suave","Rin","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Rin","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  // Osnabrück: Münster/Osnabrück (OMM 10315, en el aeropuerto, a unos 29 km): la estación de Osnabrück (10317) solo tiene 17–20 años de datos. Normales OMM 1991–2020 publicadas por NOAA/NCEI.
  osnabruck: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave.", tags: ["Suave","Parques","Bici"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Bici"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo.", tags: ["Frío","Húmedo","Mercado navideño"] },
  ],
  // Passau: Fürstenzell (OMM 10895, a unos 8 km). Normales OMM 1991–2020 publicadas por NOAA/NCEI, con 24 años de datos (23 en enero).
  passau: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca junto a los tres ríos.", tags: ["Fresca","Ríos","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Danubio","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–2°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Stuttgart: Stuttgart-Schnarrenberg (OMM 10739, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  stuttgart: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave entre colinas y viñedos.", tags: ["Suave","Viñedos","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Viñedos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  // Graz: Graz-Flughafen (OMM 11240, a unos 10 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  graz: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera que se templa rápido.", tags: ["Suave","Mur","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Mur","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-5–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Wiener Neustadt: Wien Hohe Warte (OMM 11035, a unos 50 km; es la estación OMM con normales publicadas más cercana). Normales OMM 1991–2020 publicadas por NOAA/NCEI.
  "wiener-neustadt": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave.", tags: ["Suave","Parques","Viena cerca"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Terrazas","Excursiones"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  // Cortrique: Semmerzake (OMM 06428, a unos 31 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  cortrique: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave junto al Lys.", tags: ["Suave","Lys","Bici"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Lys","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y húmedo.", tags: ["Suave","Húmedo","Lluvias"] },
  ],
  // Diepenbeek: Kleine-Brogel (OMM 06479, a unos 29 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  diepenbeek: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave en Limburgo.", tags: ["Suave","Bici","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Bici"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo.", tags: ["Frío","Húmedo","Lluvias"] },
  ],
  // Namur: Charleroi-Gosselies (OMM 06449, a unos 30 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  namur: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave junto al Mosa.", tags: ["Suave","Mosa","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Mosa","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo.", tags: ["Frío","Húmedo","Lluvias"] },
  ],
  // Limasol: aeropuerto de Pafos (OMM 17600, a unos 50 km por la costa; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  limasol: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "12–22°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera cálida junto al mar.", tags: ["Cálida","Mar","Paseo marítimo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "20–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco.", tags: ["Caluroso","Seco","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "17–27°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño cálido para empezar el curso.", tags: ["Inicio Erasmus","Cálido","Playa"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "9–18°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, con las lluvias del año.", tags: ["Suave","Lluvias","Sol"] },
  ],
  // Nitra: Nitra-Veľké Janíkovce (OMM 11855, a unos 5 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  nitra: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada bajo el castillo.", tags: ["Templada","Castillo","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso.", tags: ["Caluroso","Terrazas","Río Nitra"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Prešov: Prešov-Vojsko (OMM 11955, a unos 6 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  presov: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "3–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresca","Casco antiguo","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Montaña"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "4–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-5–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Kuopio: aeropuerto de Kuopio (OMM 02917, en Siilinjärvi, a unos 14 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  kuopio: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "-2–7°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría que se templa en mayo.", tags: ["Fría","Lagos","Días largos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–20°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave y de días largos.", tags: ["Suave","Lagos","Sauna"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "2–7°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lagos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-10–-4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío, oscuro y nevado.", tags: ["Muy frío","Nieve","Esquí de fondo"] },
  ],
  // Rovaniemi: aeropuerto de Rovaniemi (OMM 02845, a unos 8 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  rovaniemi: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "-3–4°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría, con nieve.", tags: ["Fría","Nieve","Días largos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "10–18°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, con sol de medianoche.", tags: ["Suave","Sol de medianoche","Ríos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "-1–4°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño frío para empezar el curso.", tags: ["Inicio Erasmus","Frío","Auroras"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-12–-7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío, oscuro y nevado.", tags: ["Muy frío","Nieve","Auroras"] },
  ],
  // Clermont-Ferrand: Clermont-Ferrand (OMM 07460, en el aeropuerto, a unos 5 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  "clermont-ferrand": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave a los pies de los volcanes.", tags: ["Suave","Volcanes","Senderismo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Volcanes","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Senderismo"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco, con heladas.", tags: ["Fresco","Heladas","Montaña"] },
  ],
  // El Havre: Cap de la Hève (OMM 07028, a unos 4 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  "el-havre": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca junto al mar.", tags: ["Fresca","Mar","Viento"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–20°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave junto al canal de la Mancha.", tags: ["Suave","Playa","Mar"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "4–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y húmedo.", tags: ["Suave","Húmedo","Viento"] },
  ],
  // Ruan: Rouen-Boos (OMM 07037, a unos 8 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  ruan: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave y algo lluviosa.", tags: ["Suave","Sena","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Sena"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave para empezar el curso.", tags: ["Inicio Erasmus","Suave","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco y húmedo.", tags: ["Fresco","Húmedo","Lluvias"] },
  ],
  // Limerick: aeropuerto de Shannon (OMM 03962, a unos 20 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  limerick: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca y verde.", tags: ["Fresca","Verde","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, sin calor.", tags: ["Suave","Shannon","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave y lluvioso para empezar el curso.", tags: ["Inicio Erasmus","Suave","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y lluvioso, sin apenas heladas.", tags: ["Suave","Lluvias","Viento"] },
  ],
  // Waterford: aeropuerto de Cork (OMM 03955, a unos 100 km: no hay estación OMM más cercana con normales 1991–2020 en NOAA/NCEI).
  waterford: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca y verde.", tags: ["Fresca","Verde","Costa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–18°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, sin calor.", tags: ["Suave","Costa","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave y lluvioso para empezar el curso.", tags: ["Inicio Erasmus","Suave","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y lluvioso.", tags: ["Suave","Lluvias","Viento"] },
  ],
  // Eindhoven: aeropuerto de Eindhoven (OMM 06370, a unos 7 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  eindhoven: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave, buena para ir en bici.", tags: ["Suave","Bici","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave para empezar el curso.", tags: ["Inicio Erasmus","Suave","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco y gris.", tags: ["Fresco","Gris","Lluvias"] },
  ],
  // Zwolle: Marknesse (OMM 06273, a unos 25 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  zwolle: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave, buena para ir en bici.", tags: ["Suave","Bici","Canales"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Bici"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave para empezar el curso.", tags: ["Inicio Erasmus","Suave","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco y húmedo.", tags: ["Fresco","Húmedo","Viento"] },
  ],
  // Rzeszów: Rzeszów-Jasionka (OMM 12580; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  rzeszow: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresca","Parques","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Terrazas","Rynek"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-4–2°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Viseu: Viseu (IPMA 560; normal climatológica 1991–2020 del IPMA).
  viseu: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave en el interior.", tags: ["Suave","Casco antiguo","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco.", tags: ["Caluroso","Seco","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Vendimia"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "4–11°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco, con alguna helada.", tags: ["Fresco","Heladas","Lluvias"] },
  ],
  // Olomouc: Holešov (OMM 11774, a unos 40 km, en la llanura de Haná; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  olomouc: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresca","Parques","Casco antiguo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Terrazas","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Ambiente universitario"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-4–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Mercados navideños"] },
  ],
  // Örebro: aeropuerto de Örebro (OMM 02432, a unos 10 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  orebro: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "1–11°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría que se templa en mayo.", tags: ["Fría","Días largos","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave y de días largos.", tags: ["Suave","Días largos","Lagos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "3–11°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Bosques"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-5–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, oscuro y con nieve.", tags: ["Frío","Nieve","Días cortos"] },
  ],
  // Trollhättan: Sätenäs (OMM 02520, a unos 30 km; la estación del aeropuerto de Trollhättan no trae temperaturas en NOAA/NCEI; normales OMM 1991–2020).
  trollhattan: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "2–11°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría que se templa en mayo.", tags: ["Fría","Días largos","Cascadas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave y de días largos.", tags: ["Suave","Días largos","Göta älv"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–11°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Bosques"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–2°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y oscuro.", tags: ["Frío","Días cortos","Nieve"] },
  ],
  // Aberystwyth: Trawsgoed (OMM 03503, a unos 12 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  aberystwyth: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca junto al mar.", tags: ["Fresca","Costa","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave.", tags: ["Suave","Playa","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave y lluvioso para empezar el curso.", tags: ["Inicio Erasmus","Suave","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, húmedo y ventoso.", tags: ["Suave","Lluvias","Viento"] },
  ],
  // Bradford: Bingley (OMM 03344, a unos 8 km y a 262 m; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  bradford: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–11°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca.", tags: ["Fresca","Parques","Páramos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–18°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave.", tags: ["Suave","Festivales","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–12°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo.", tags: ["Frío","Húmedo","Lluvias"] },
  ],
  // Hatfield: Rothamsted (OMM 03680, en Harpenden, a unos 11 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  hatfield: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave.", tags: ["Suave","Parques","Londres cerca"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave para empezar el curso.", tags: ["Inicio Erasmus","Suave","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco y húmedo.", tags: ["Fresco","Húmedo","Lluvias"] },
  ],
  // Leicester: Church Lawford (OMM 03544, a unos 35 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  leicester: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave.", tags: ["Suave","Parques","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Festivales","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave para empezar el curso.", tags: ["Inicio Erasmus","Suave","Diwali"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco y húmedo.", tags: ["Fresco","Húmedo","Lluvias"] },
  ],
  // Portsmouth: Thorney Island (OMM 03872, a unos 12 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  portsmouth: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave junto al mar.", tags: ["Suave","Costa","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado y soleado.", tags: ["Templado","Playa","Vela"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave para empezar el curso.", tags: ["Inicio Erasmus","Suave","Costa"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y ventoso.", tags: ["Suave","Viento","Lluvias"] },
  ],
  // Fortaleza: Fortaleza (OMM 82397, a unos 10 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI). Hemisferio sur, junto al ecuador: etiquetas de estación del sur.
  fortaleza: [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "24–31°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor todo el año, en la temporada de lluvias.", tags: ["Calor","Lluvias","Playa"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "23–31°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Calor y menos lluvia; empieza el semestre de agosto.", tags: ["Inicio de semestre","Calor","Brisa"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "24–32°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor seco y mucho viento.", tags: ["Calor","Seco","Viento"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "25–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor, con el semestre de febrero.", tags: ["Calor","Playa","Carnaval"] },
  ],
  // São Leopoldo: Porto Alegre (OMM 83967, a unos 33 km; normales OMM 1991–2020 publicadas por NOAA/NCEI). Hemisferio sur: etiquetas de estación del sur.
  "sao-leopoldo": [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "17–26°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado.", tags: ["Templado","Parques","Paseos"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "11–21°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco; empieza el semestre de agosto.", tags: ["Inicio de semestre","Fresco","Chimarrão"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "15–25°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada.", tags: ["Templada","Lluvias","Paseos"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "20–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo.", tags: ["Caluroso","Húmedo","Tormentas"] },
  ],
  // León: Guanajuato (OMM 76577, a unos 45 km y a 1.999 m; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  "leon-mexico": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "12–30°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera seca y calurosa de día.", tags: ["Seca","Calor de día","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con lluvias; empieza el semestre de otoño.", tags: ["Inicio de semestre","Lluvias","Templado"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–26°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado y seco.", tags: ["Templado","Seco","Sol"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "8–24°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave de día y fresco de noche.", tags: ["Suave","Noches frescas","Seco"] },
  ],
  // Tijuana: San Diego Lindbergh Field (OMM 72290, en EE. UU., a unos 26 km; normales OMM 1991–2020 publicadas por NOAA/NCEI): no hay estación OMM en Tijuana con normales en NOAA.
  tijuana: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "14–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave, con nubes por la mañana.", tags: ["Suave","Nubes matinales","Playa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado y seco.", tags: ["Templado","Seco","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "16–23°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño cálido y seco.", tags: ["Semestre de otoño","Cálido","Seco"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "10–19°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, con las pocas lluvias del año.", tags: ["Suave","Lluvias","Sol"] },
  ],
  // Torreón: Torreón (OMM 76382, a unos 4 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  torreon: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "17–34°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera muy calurosa y seca.", tags: ["Muy calurosa","Seca","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "22–36°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso.", tags: ["Muy caluroso","Tormentas","Sol"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "16–30°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño caluroso que se suaviza en noviembre.", tags: ["Semestre de otoño","Caluroso","Seco"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "9–25°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave de día y fresco de noche.", tags: ["Suave","Noches frescas","Seco"] },
  ],
  // Búfalo: aeropuerto de Búfalo (OMM 72528, a unos 13 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  bufalo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "3–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría que se templa en mayo.", tags: ["Fría","Lago Erie","Niágara"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido junto al lago Erie.", tags: ["Cálido","Lago Erie","Niágara"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Semestre de otoño","Fresco","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-6–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío y con mucha nieve.", tags: ["Muy frío","Nieve","Hielo"] },
  ],
  // Cincinnati: aeropuerto de Cincinnati/Northern Kentucky (OMM 72421, a unos 15 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  cincinnati: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada.", tags: ["Templada","Parques","Río Ohio"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo.", tags: ["Caluroso","Húmedo","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Semestre de otoño","Templado","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-4–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Erie: aeropuerto de Erie (OMM 72526, a unos 9 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  erie: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría que se templa en mayo.", tags: ["Fría","Lago Erie","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido junto al lago Erie.", tags: ["Cálido","Playas del lago","Presque Isle"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Semestre de otoño","Fresco","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-5–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío y nevado.", tags: ["Muy frío","Nieve","Hielo"] },
  ],
  // Flint: aeropuerto Bishop de Flint (OMM 72637, a unos 6 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  flint: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "2–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría que se templa en mayo.", tags: ["Fría","Parques","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Lagos","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Semestre de otoño","Fresco","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-8–0°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío y nevado.", tags: ["Muy frío","Nieve","Hielo"] },
  ],
  // Jacksonville: aeropuerto Craig (OMM 74782, a unos 14 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  jacksonville: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "15–26°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera cálida y soleada.", tags: ["Cálida","Playa","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "23–32°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso y húmedo, con tormentas.", tags: ["Muy caluroso","Húmedo","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "17–27°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño cálido para empezar el curso.", tags: ["Semestre de otoño","Cálido","Playa"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "8–19°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave.", tags: ["Suave","Sol","Playa"] },
  ],
  // Lock Haven: Williamsport (OMM 72514, a unos 40 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  "lock-haven": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresca","Montes Apalaches","Río"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Río","Montaña"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Semestre de otoño","Fresco","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-5–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con nieve.", tags: ["Frío","Nieve","Heladas"] },
  ],
  // Milwaukee: aeropuerto Mitchell de Milwaukee (OMM 72640, a unos 9 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  milwaukee: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "3–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría junto al lago Míchigan.", tags: ["Fría","Lago Míchigan","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con festivales junto al lago.", tags: ["Cálido","Summerfest","Lago"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Semestre de otoño","Fresco","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-7–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío y nevado.", tags: ["Muy frío","Nieve","Hielo"] },
  ],
  // Newark: aeropuerto de Wilmington/New Castle (OMM 72418, a unos 13 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  newark: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada.", tags: ["Templada","Campus verde","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo.", tags: ["Caluroso","Húmedo","Playas de Delaware"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–20°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Semestre de otoño","Templado","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-2–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con alguna nevada.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Omaha: aeropuerto Eppley de Omaha (OMM 72550, a unos 6 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  omaha: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera variable, con tormentas.", tags: ["Variable","Tormentas","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso.", tags: ["Caluroso","Tormentas","Río Misuri"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–18°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Semestre de otoño","Templado","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-8–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío y seco.", tags: ["Muy frío","Nieve","Viento"] },
  ],
  // Syracuse: aeropuerto Hancock de Syracuse (OMM 72519, a unos 8 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  syracuse: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "2–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría que se templa en mayo.", tags: ["Fría","Lagos","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Lagos Finger","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Semestre de otoño","Fresco","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-7–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío y con mucha nieve.", tags: ["Muy frío","Mucha nieve","Hielo"] },
  ],
  // Utica: aeropuerto Hancock de Syracuse (OMM 72519, a unos 70 km: no hay estación OMM más cercana con normales en NOAA/NCEI).
  utica: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "2–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría que se templa en mayo.", tags: ["Fría","Adirondacks","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido.", tags: ["Cálido","Lagos","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Semestre de otoño","Fresco","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-7–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío y con mucha nieve.", tags: ["Muy frío","Mucha nieve","Hielo"] },
  ],
  // Seúl: Seúl (OMM 47108, en el centro; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  seul: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave, con los cerezos en flor.", tags: ["Suave","Cerezos","Polvo amarillo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "21–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo, con el monzón.", tags: ["Caluroso","Monzón","Humedad"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño seco y soleado para empezar el semestre.", tags: ["Semestre de otoño","Soleado","Hojas de otoño"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-4–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y seco.", tags: ["Frío","Seco","Viento siberiano"] },
  ],
  // Busan: Busan (OMM 47159, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  busan: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave junto al mar.", tags: ["Suave","Playa","Cerezos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "21–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo, con el monzón.", tags: ["Caluroso","Monzón","Playa de Haeundae"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "14–22°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el semestre.", tags: ["Semestre de otoño","Templado","Festival de cine"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco y seco, más suave que en Seúl.", tags: ["Fresco","Seco","Sol"] },
  ],
  // Tokio: Tokio (OMM 47662, en el centro; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  tokio: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave, con los cerezos en flor.", tags: ["Suave","Sakura","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "21–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo, con la estación de lluvias.", tags: ["Caluroso","Lluvias","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "15–22°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el semestre.", tags: ["Semestre de otoño","Templado","Momiji"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–11°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco, seco y soleado.", tags: ["Fresco","Seco","Sol"] },
  ],
  // Taipéi: Taipéi (normales 1991–2020 de la Central Weather Administration de Taiwán; NOAA no trae datos de esta estación).
  taipei: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "19–26°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada y húmeda, con lluvias de mayo.", tags: ["Templada","Lluvias de mayo","Humedad"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "26–34°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso y húmedo, con tifones.", tags: ["Muy caluroso","Tifones","Humedad"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "22–28°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño cálido para empezar el semestre.", tags: ["Semestre de otoño","Cálido","Tifones en septiembre"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "15–20°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, nublado y con llovizna.", tags: ["Suave","Llovizna","Nublado"] },
  ],
  // Manila: Science Garden, Quezon City (OMM 98430, a pocos km del campus de Ateneo; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  manila: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "24–34°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor seco, el más fuerte del año.", tags: ["Muy caluroso","Seco","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "25–32°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor y temporada de lluvias y tifones.", tags: ["Calor","Lluvias","Tifones"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "24–32°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor y lluvias que se van retirando.", tags: ["Semestre de agosto","Lluvias","Calor"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "22–31°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Calor más suave y seco.", tags: ["Cálido","Seco","Navidad filipina"] },
  ],
  // Sídney: Sydney Observatory Hill (OMM 94768, en el centro; normales OMM 1991–2020 publicadas por NOAA/NCEI). Hemisferio sur: etiquetas de estación del sur.
  sidney: [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "15–24°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado y agradable.", tags: ["Templado","Playas","Paseos"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "10–19°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y soleado; empieza el segundo semestre.", tags: ["Inicio de semestre","Suave","Ballenas"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "15–23°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada.", tags: ["Templada","Playas","Jacarandas"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "19–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido; orientación del primer semestre en febrero y clases desde marzo.", tags: ["Cálido","Playa","Bondi"] },
  ],
  // Bhubaneswar: Bhubaneswar (OMM 42971, aeropuerto; normales OMM 1991–2020 publicadas por NOAA/NCEI, con 26–28 años de datos).
  bhubaneswar: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "25–37°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor muy fuerte antes del monzón.", tags: ["Muy caluroso","Antes del monzón","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "26–33°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Monzón: lluvias fuertes y calor húmedo.", tags: ["Monzón","Lluvias","Humedad"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "23–32°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Lluvias que se retiran y riesgo de ciclones.", tags: ["Semestre de julio","Fin del monzón","Ciclones"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "16–30°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno seco y templado; la mejor época.", tags: ["Templado","Seco","Sol"] },
  ],
  // Chennai: Chennai, Nungambakkam (OMM 43278, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  chennai: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "27–35°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor fuerte y húmedo.", tags: ["Caluroso","Húmedo","Playa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "27–36°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor muy fuerte, con lluvias que van a más en julio y agosto.", tags: ["Muy caluroso","Lluvias","Humedad"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "25–32°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Lluvias del monzón del nordeste y riesgo de ciclones.", tags: ["Monzón del nordeste","Lluvias","Ciclones"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "22–30°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "La época más suave del año.", tags: ["Templado","Seco","Sol"] },
  ],
  // Uagadugú: Uagadugú (OMM 65503, aeropuerto; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  uagadugu: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "26–39°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "El calor más fuerte del año, antes de las lluvias.", tags: ["Muy caluroso","Seco","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "24–33°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Temporada de lluvias, con tormentas.", tags: ["Lluvias","Tormentas","Verde"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "22–35°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Fin de las lluvias y calor que vuelve a subir.", tags: ["Caluroso","Fin de lluvias","Sol"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "18–35°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Seco, con el viento harmattan cargado de polvo.", tags: ["Seco","Harmattan","Noches frescas"] },
  ],
  // Fianarantsoa: Fianarantsoa (OMM 67137; normales OMM 1991–2020 publicadas por NOAA/NCEI). Hemisferio sur: etiquetas de estación del sur.
  fianarantsoa: [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "16–25°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado de altura.", tags: ["Templado","Altura","Arrozales"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "11–21°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco y seco, con noches frías.", tags: ["Fresco","Noches frías","Seco"] },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "14–26°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada y seca.", tags: ["Templada","Seca","Sol"], highlight: true },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "18–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado y lluvioso.", tags: ["Templado","Lluvias","Tormentas"] },
  ],
  // Rabat: Rabat-Salé (OMM 60135, aeropuerto; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  rabat: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "11–22°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave junto al Atlántico.", tags: ["Suave","Atlántico","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado por la brisa del mar.", tags: ["Templado","Brisa","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "14–24°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave para empezar el semestre.", tags: ["Semestre de otoño","Suave","Sol"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "8–18°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y algo lluvioso.", tags: ["Suave","Lluvias","Fresco de noche"] },
  ],
  // Caracas: Caracas, La Carlota (OMM 80416, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  caracas: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "20–29°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Templado y todavía seco.", tags: ["Templado","Seco","El Ávila"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "21–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Época de lluvias, con chaparrones por la tarde.", tags: ["Lluvias","Templado","Verde"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "21–29°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Lluvias y temperaturas suaves todo el día.", tags: ["Semestre de septiembre","Lluvias","Templado"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "18–27°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Época seca, con noches frescas.", tags: ["Seco","Noches frescas","Sol"] },
  ],
  // Willemstad: aeropuerto Hato (normales 1991–2020 del Meteorological Department Curaçao).
  willemstad: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "26–31°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor seco con alisios.", tags: ["Calor","Alisios","Playa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "27–32°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor con brisa constante.", tags: ["Calor","Brisa","Buceo"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "26–32°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "El calor más fuerte y las pocas lluvias del año.", tags: ["Semestre de otoño","Calor","Chaparrones"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "25–30°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Calor algo más suave.", tags: ["Calor suave","Brisa","Playa"] },
  ],
  // Perugia: Perugia Santa Giuliana (Servizio Idrografico de la Regione Umbria, en la ciudad). Medias 1991–2020 calculadas por MAbroad con sus datos diarios abiertos (CC BY) y el criterio OMM de días ausentes: 30 años, salvo agosto (29, fuera 1993); es la estación que usa ISPRA para Perugia.
  perugia: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave, buena para recorrer la ciudad a pie.", tags: ["Suave","Paseos","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso de día y más fresco de noche.", tags: ["Calor","Noches frescas","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y húmedo, con alguna helada.", tags: ["Frío","Húmedo","Heladas"] },
  ],
  // Buenos Aires: Buenos Aires Observatorio Central (OMM 87585, a unos 10 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI). Hemisferio sur: etiquetas de estación del sur.
  "buenos-aires": [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "14–23°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado.", tags: ["Templado","Parques","Paseos"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "8–17°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco y húmedo; empieza el segundo cuatrimestre.", tags: ["Inicio de cuatrimestre","Fresco","Húmedo"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "13–23°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada.", tags: ["Templada","Parques","Terrazas"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "19–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo.", tags: ["Caluroso","Húmedo","Tormentas"] },
  ],
  // Estambul: Florya (OMM 17636, a unos 17 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  estambul: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave junto al Bósforo.", tags: ["Suave","Paseos","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "20–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo.", tags: ["Calor","Húmedo","Playas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "13–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "4–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco, lluvioso y con viento.", tags: ["Fresco","Lluvias","Viento"] },
  ],
  // Breslavia: Wrocław-Strachowice (OMM 12424, en el aeropuerto, a unos 10 km; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  wroclaw: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Parques","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado.", tags: ["Templado","Terrazas","Río Óder"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  // Braga: Braga/Merelim (IPMA 622, a unos 3 km; normales 1991–2020 del IPMA, serie híbrida con datos desde 1999).
  braga: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave, con lluvias.", tags: ["Suave","Lluvias","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso de día y fresco de noche.", tags: ["Calor","Noches frescas","Sol"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–22°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio y muy lluvioso después.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–15°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno lluvioso, frío de noche.", tags: ["Lluvias","Noches frías","Heladas"] },
  ],
  // Lima: Campo de Marte (SENAMHI 112171, en Jesús María; medias 1991–2020 del SENAMHI de tipo «MEDIA», que SENAMHI usa para series de 5 a 23 años; no publica cuántos). Hemisferio sur, junto al ecuador: etiquetas de estación del sur.
  lima: [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "19–24°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado; el sol se va retirando.", tags: ["Templado","Sol","Paseos"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "15–18°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno gris y húmedo, casi sin lluvia; empieza el semestre de agosto.", tags: ["Inicio de semestre","Cielo gris","Húmedo"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "16–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, todavía con cielo cubierto.", tags: ["Fresco","Cielo gris","Húmedo"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "20–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y soleado.", tags: ["Cálido","Sol","Playas"] },
  ],
  // Santiago de Chile: Quinta Normal (OMM 85577, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI). Hemisferio sur: etiquetas de estación del sur.
  "santiago-de-chile": [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "9–23°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño seco, con mucha diferencia entre el día y la noche.", tags: ["Seco","Noches frescas","Cordillera"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "4–16°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío de noche, con las lluvias del año; empieza el segundo semestre.", tags: ["Inicio de semestre","Noches frías","Lluvias"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "9–23°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera seca y templada.", tags: ["Seca","Templada","Cerros"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "13–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco.", tags: ["Calor","Seco","Sol"] },
  ],
  // Montreal: aeropuerto Montreal-Trudeau (serie compuesta ECCC 7025250/7025251, a unos 15 km; normales climáticas canadienses 1991–2020 de Environment and Climate Change Canada, con 2 años ausentes y el 94 % de las observaciones).
  montreal: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "1–11°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera corta: nieve en marzo y calor en mayo.", tags: ["Deshielo","Fresco","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y húmedo, con festivales.", tags: ["Calor","Húmedo","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso, con colores.", tags: ["Inicio de curso","Fresco","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-12–-3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío y con nieve.", tags: ["Muy frío","Nieve","Ciudad subterránea"] },
  ],
  // Padua: Legnaro (ARPAV, a unos 9 km). Medias calculadas por MAbroad con los datos mensuales abiertos de ARPAV (CC BY 4.0), con 27 de 30 años (desde 1994): la estación de Padua solo tiene datos desde 2000.
  padua: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave en la llanura.", tags: ["Suave","Bici","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo.", tags: ["Calor","Húmedo","Bochorno"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso, con nieblas.", tags: ["Inicio Erasmus","Templado","Niebla"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y con niebla.", tags: ["Frío","Niebla","Heladas"] },
  ],
  // Bogotá: aeropuerto El Dorado (CATAM, IDEAM 21205791, a unos 8 km; normales OMM 1991–2020 publicadas por NOAA/NCEI). A 2.500 m: fresco todo el año.
  bogota: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Fresco, con la primera temporada de lluvias.", tags: ["Fresco","Lluvias","Altura"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "9–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Fresco y algo más seco; empieza el segundo semestre.", tags: ["Inicio de semestre","Fresco","Viento"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Fresco, con la segunda temporada de lluvias.", tags: ["Fresco","Lluvias","Altura"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "7–20°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Época seca: días soleados y noches frías.", tags: ["Seco","Sol","Noches frías"] },
  ],
  // Ciudad de Guatemala: INSIVUMEH (OMM 78640, en la ciudad, a unos 5 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI). A 1.500 m: templado todo el año.
  "ciudad-de-guatemala": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "17–25°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Templado y seco hasta que llegan las lluvias en mayo.", tags: ["Templado","Seco","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Época de lluvias, con chaparrones por la tarde; empieza el semestre.", tags: ["Inicio de semestre","Lluvias","Templado"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "17–24°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Lluvias hasta octubre y después más seco.", tags: ["Lluvias","Templado","Verde"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "16–24°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Época seca, con noches frescas.", tags: ["Seco","Noches frescas","Sol"] },
  ],
  // Ciudad de México: Tacubaya (OMM 76680, a unos 8 km del Zócalo; normales OMM 1991–2020 publicadas por NOAA/NCEI, con 27 a 30 años de datos según el mes). A 2.300 m.
  "ciudad-de-mexico": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "13–26°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La época más cálida, seca y soleada.", tags: ["Cálido","Seco","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Época de lluvias, con tormentas por la tarde; empieza el semestre de agosto.", tags: ["Inicio de semestre","Lluvias","Tormentas"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–22°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Templado; las lluvias se acaban en octubre.", tags: ["Templado","Lluvias","Día de Muertos"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "9–22°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Seco, con días templados y noches frías.", tags: ["Seco","Noches frías","Sol"] },
  ],
  // Córdoba (Argentina): Córdoba Observatorio (OMM 87345, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI, con 27 a 30 años de datos según el mes). Hemisferio sur: etiquetas de estación del sur.
  "cordoba-argentina": [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "13–25°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado y cada vez más seco.", tags: ["Templado","Seco","Sierras"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "6–20°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno seco, con noches frías; empieza el segundo cuatrimestre.", tags: ["Inicio de cuatrimestre","Seco","Noches frías"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "13–26°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera cálida, con viento.", tags: ["Cálida","Viento","Sierras"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "18–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso, con tormentas.", tags: ["Calor","Tormentas","Sierras"] },
  ],
  // Gdansk: Gdańsk-Świbno (IMGW 12155, en la desembocadura del Vístula, a unos 18 km del centro; normales climáticas 1991–2020 del IMGW-PIB).
  gdansk: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, con brisa del Báltico.", tags: ["Fresco","Brisa","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días largos.", tags: ["Templado","Playas","Días largos"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco y ventoso para empezar el curso.", tags: ["Inicio Erasmus","Fresco","Viento"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, gris y húmedo.", tags: ["Frío","Gris","Mercado navideño"] },
  ],
  // Glasgow: Glasgow Bishopton (Met Office, a unos 18 km del centro; medias 1991–2020 del Met Office).
  glasgow: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca y cambiante.", tags: ["Fresco","Cambiante","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, con días muy largos.", tags: ["Suave","Días largos","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco y lluvioso para empezar el curso.", tags: ["Inicio Erasmus","Lluvias","Fresco"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, húmedo y con pocas horas de luz.", tags: ["Frío","Lluvias","Días cortos"] },
  ],
  // Guadalajara: Guadalajara (DGE) (SMN 14066, en el centro; normal climatológica 1991–2020 del Servicio Meteorológico Nacional, 30 años). A 1.550 m.
  guadalajara: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "15–30°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "La época más calurosa y seca, antes de las lluvias.", tags: ["Calor","Seco","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y lluvioso.", tags: ["Lluvias","Cálido","Verde"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "15–26°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado, con lluvias decrecientes.", tags: ["Templado","Menos lluvias","Paseos"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "11–25°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Seco y soleado, con días templados y noches frescas.", tags: ["Seco","Sol","Noches frescas"], highlight: true },
  ],
  // Jamshedpur: Jamshedpur (OMM 42798, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI y en las tablas climatológicas del IMD, con solo 14 a 16 años de datos según el mes). Ojo: en NOAA los nombres de los CSV de 42798 y 42799 están cruzados.
  jamshedpur: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "23–38°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor muy fuerte antes del monzón.", tags: ["Muy caluroso","Antes del monzón","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "25–34°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Monzón: lluvias fuertes y calor húmedo.", tags: ["Monzón","Lluvias","Humedad"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "21–31°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "El monzón se retira y el calor baja poco a poco.", tags: ["Fin del monzón","Calor","Húmedo"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "12–28°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno seco y templado; la mejor época.", tags: ["Templado","Seco","Sol"], highlight: true },
  ],
  // Montevideo: Prado (OMM 86585, en la ciudad, a unos 5 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, con 29 a 30 años de datos según el mes). Hemisferio sur: etiquetas de estación del sur.
  montevideo: [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "14–22°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado y cada vez más fresco.", tags: ["Templado","Rambla","Paseos"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "8–16°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco, húmedo y ventoso; empieza el segundo semestre.", tags: ["Inicio de semestre","Fresco","Viento"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "12–21°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, con viento.", tags: ["Templada","Viento","Rambla"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "18–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y húmedo.", tags: ["Cálido","Húmedo","Rambla"] },
  ],
  // Nueva Orleans: New Orleans Audubon (NOAA USW00012930, en la ciudad, a unos 7 km del centro; normales 1991–2020 de NOAA/NCEI, con 24 a 28 años de datos según el mes).
  "nueva-orleans": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "17–27°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera cálida y cada vez más húmeda.", tags: ["Cálido","Húmedo","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "25–34°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso y húmedo, con tormentas.", tags: ["Muy caluroso","Húmedo","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "18–28°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor al empezar el curso, más suave en noviembre.", tags: ["Semestre de otoño","Calor","Húmedo"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "9–19°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y húmedo, con alguna noche fría.", tags: ["Suave","Húmedo","Noches frescas"] },
  ],
  // San Salvador: Ilopango (OMM 78663, a unos 8 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI). A unos 600 m: cálido todo el año.
  "san-salvador": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "20–33°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Lo más caluroso del año, antes de las lluvias de mayo.", tags: ["Calor","Seco","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "20–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Época de lluvias.", tags: ["Lluvias","Cálido","Verde"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "20–30°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Lluvias fuertes en septiembre y octubre; más seco después.", tags: ["Lluvias","Cálido","Verde"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "18–32°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Época seca y soleada, con noches algo más frescas.", tags: ["Seco","Sol","Noches frescas"], highlight: true },
  ],
  // Brno: Brno-Tuřany (OMM 11723, aeropuerto, a unos 8 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI).
  brno: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Parques","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con alguna tormenta.", tags: ["Cálido","Terrazas","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio y frío al final.", tags: ["Inicio Erasmus","Templado","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y algo de nieve.", tags: ["Frío","Heladas","Mercado navideño"] },
  ],
  // Chicago: Chicago Midway (NOAA USW00014819 / OMM 72534, aeropuerto, a unos 15 km del Loop; normales 1991–2020 de NOAA/NCEI, con 19 a 23 años de datos según el mes).
  chicago: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría al principio y templada en mayo.", tags: ["Fresco","Viento","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo, con tormentas.", tags: ["Calor","Húmedo","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño agradable en septiembre y frío en noviembre.", tags: ["Semestre de otoño","Templado","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-5–2°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío, con nieve y viento.", tags: ["Muy frío","Nieve","Viento"] },
  ],
  // Innsbruck: Innsbruck-Universität (GeoSphere Austria, en el centro; normales 1991–2020 publicadas por GeoSphere Austria, 30 años). A 578 m, en los Alpes.
  innsbruck: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, con nieve aún en las montañas.", tags: ["Fresco","Montaña","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido de día y fresco de noche.", tags: ["Cálido","Montaña","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio y frío al final.", tags: ["Inicio Erasmus","Montaña","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Katowice: Katowice-Muchowiec (OMM 12560, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI). NOAA trae mal la latitud (50,14 °N): el aeródromo está a 50,24 °N.
  katowice: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Parques","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con alguna tormenta.", tags: ["Templado","Tormentas","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio y frío al final.", tags: ["Inicio Erasmus","Fresco","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-4–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y algo de nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Kaunas: Kaunas (LHMT). Medias 1991–2020 calculadas por MAbroad con los datos diarios de LHMT (el mismo archivo que Vilna) y el criterio OMM de días ausentes: 30 años completos.
  kaunas: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "3–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría al principio y suave en mayo.", tags: ["Fresco","Deshielo","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días muy largos.", tags: ["Templado","Días largos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–11°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco que se enfría rápido.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-5–0°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con nieve y pocas horas de luz.", tags: ["Frío","Nieve","Días cortos"] },
  ],
  // Laredo: Laredo 2 (NOAA USC00415060, a unos 6 km del centro; normales 1991–2020 de NOAA/NCEI, con 24 a 26 años de datos según el mes). La normal del aeropuerto (USW00012907) es estimada, sin datos propios suficientes: no se usa.
  laredo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "18–31°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor que sube rápido hasta mayo.", tags: ["Calor","Seco","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "25–38°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso y soleado.", tags: ["Muy caluroso","Sol","Seco"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "18–30°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor al empezar el curso, más suave en noviembre.", tags: ["Semestre de otoño","Calor","Tormentas"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "9–21°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y seco, con alguna noche fría.", tags: ["Suave","Seco","Sol"] },
  ],
  // Los Ángeles: Los Angeles Downtown/USC (NOAA USW00093134, en el campus de USC, a unos 5 km del centro; normales 1991–2020 de NOAA/NCEI, con 25 a 28 años de datos según el mes).
  "los-angeles": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "13–22°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada y seca.", tags: ["Templado","Sol","Seco"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano seco y soleado.", tags: ["Sol","Seco","Calor"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "15–26°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor seco al empezar el curso, más suave en noviembre.", tags: ["Semestre de otoño","Sol","Seco"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "9–20°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave; casi toda la lluvia del año.", tags: ["Suave","Lluvias","Sol"] },
  ],
  // Miami: aeropuerto Miami International (NOAA USW00012839, a unos 13 km del centro; normales 1991–2020 de NOAA/NCEI, con 25 a 28 años de datos según el mes).
  miami: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "21–29°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera cálida y cada vez más húmeda.", tags: ["Cálido","Sol","Playa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "25–32°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo, con tormentas.", tags: ["Calor","Húmedo","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "23–30°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor húmedo al empezar el curso, algo más suave en noviembre.", tags: ["Semestre de otoño","Calor","Húmedo"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "17–25°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y templado.", tags: ["Suave","Sol","Playa"] },
  ],
  // Nueva York: Central Park (NOAA USW00094728, en Manhattan, a unos 8 km del Ayuntamiento; normales 1991–2020 de NOAA/NCEI, con 28 a 30 años de datos según el mes).
  "nueva-york": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca al principio y templada en mayo.", tags: ["Fresco","Parques","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "20–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo, con tormentas.", tags: ["Calor","Húmedo","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–18°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño agradable en septiembre y fresco en noviembre.", tags: ["Semestre de otoño","Templado","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y algo de nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // San Francisco: San Francisco Downtown (NOAA USW00023272, en la ciudad; normales 1991–2020 de NOAA/NCEI, con 27 a 30 años de datos según el mes). El mes más cálido es septiembre.
  "san-francisco": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada y cada vez más seca.", tags: ["Templado","Viento","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano fresco, con niebla y viento.", tags: ["Fresco","Niebla","Viento"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–20°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado, con los días más cálidos del año.", tags: ["Semestre de otoño","Templado","Sol"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "8–15°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave; la época más lluviosa.", tags: ["Suave","Lluvias","Fresco"] },
  ],
  // Toronto: Toronto City (OMM 71508, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI, con 29 a 30 años de datos según el mes).
  toronto: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría al principio y templada en mayo.", tags: ["Fresco","Deshielo","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y húmedo, con tormentas.", tags: ["Cálido","Húmedo","Lago"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño agradable en septiembre y frío en noviembre.", tags: ["Semestre de otoño","Templado","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-5–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con nieve y viento.", tags: ["Frío","Nieve","Viento"] },
  ],
  // Uppsala: Uppsala Aut (OMM 02462, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años).
  uppsala: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "1–11°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría al principio y suave en mayo.", tags: ["Fresco","Deshielo","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días muy largos.", tags: ["Templado","Días largos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "4–10°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco que se enfría rápido.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-4–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con nieve y pocas horas de luz.", tags: ["Frío","Nieve","Días cortos"] },
  ],
  // Zúrich: Zürich-Fluntern (OMM 06660, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI, sin número de años en el fichero). A 556 m.
  zurich: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Lago","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con tormentas.", tags: ["Cálido","Lago","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio y frío al final.", tags: ["Inicio Erasmus","Templado","Niebla"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y algo de nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Turín: «Torino – Serie Ultracentenaria» de Arpa Piemonte (PIE-001272-100, en el centro; Buon Pastore hasta 2004 y Via della Consolata después). Medias 1991–2020 calculadas por MAbroad con sus datos diarios originales y el criterio OMM de días ausentes: 30 años en todos los meses. La serie OMM de Torino-Bric (a 710 m) no se usa.
  turin: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, con lluvias.", tags: ["Templado","Lluvias","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso, con tormentas.", tags: ["Calor","Tormentas","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–18°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio y fresco al final.", tags: ["Inicio Erasmus","Templado","Niebla"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y niebla.", tags: ["Frío","Heladas","Niebla"] },
  ],
  // Roskilde: Landbohøjskolen (OMM 06186, en Copenhague, a unos 30 km): DMI no publica todavía máximas ni mínimas 1991–2020 de Roskilde Lufthavn (06170). Normales 1991–2020 del informe DMI 21-11 (World Weather Records), 30 años.
  roskilde: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Viento","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días muy largos.", tags: ["Templado","Días largos","Fiordo"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco, ventoso y cada vez más oscuro.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris, con pocas horas de luz.", tags: ["Frío","Gris","Días cortos"] },
  ],
  // Ann Arbor: Ann Arbor University of Michigan (NOAA USC00200230, a unos 7 km del centro; normales 1991–2020 de NOAA/NCEI, con 28 a 30 años de datos según el mes).
  "ann-arbor": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "2–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría al principio y templada en mayo.", tags: ["Fresco","Deshielo","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y húmedo, con tormentas.", tags: ["Cálido","Húmedo","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño agradable en septiembre y frío en noviembre.", tags: ["Semestre de otoño","Templado","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-7–1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío, con nieve.", tags: ["Muy frío","Nieve","Heladas"] },
  ],
  // Asunción: aeropuerto Silvio Pettirossi (OMM 86218, en Luque, a unos 14 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años). Hemisferio sur: etiquetas de estación del sur.
  asuncion: [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "19–29°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño cálido que se va templando.", tags: ["Cálido","Templado","Paseos"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "14–24°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave: lo más fresco del año.", tags: ["Suave","Noches frescas","Paseos"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "19–30°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera calurosa, con tormentas.", tags: ["Calor","Tormentas","Sol"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "23–33°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso y húmedo.", tags: ["Muy caluroso","Húmedo","Tormentas"] },
  ],
  // Austin: Camp Mabry (NOAA USW00013958, a unos 6 km del centro; normales 1991–2020 de NOAA/NCEI, con 29 a 30 años de datos según el mes).
  austin: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "15–27°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera cálida, con tormentas.", tags: ["Cálido","Tormentas","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "24–35°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso y soleado.", tags: ["Muy caluroso","Sol","Húmedo"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "16–28°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor al empezar el curso, más suave en noviembre.", tags: ["Semestre de otoño","Calor","Sol"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "6–18°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, con alguna noche fría.", tags: ["Suave","Noches frescas","Sol"] },
  ],
  // Basilea: Basel-Binningen (OMM 06601, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI, sin número de años en el fichero).
  basilea: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Río","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con tormentas.", tags: ["Cálido","Río","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio y frío al final.", tags: ["Inicio Erasmus","Templado","Niebla"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y niebla.", tags: ["Frío","Heladas","Niebla"] },
  ],
  // Berna: Bern-Zollikofen (OMM 06631, a unos 5 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, sin número de años en el fichero).
  berna: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Río","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con tormentas.", tags: ["Cálido","Río","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio y frío al final.", tags: ["Inicio Erasmus","Templado","Niebla"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y algo de nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Boston: aeropuerto Logan International (NOAA USW00014739, a unos 4 km del centro; normales 1991–2020 de NOAA/NCEI, con 27 a 28 años de datos según el mes).
  boston: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría al principio y templada en mayo.", tags: ["Fresco","Viento","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y húmedo, con tormentas.", tags: ["Cálido","Húmedo","Costa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño agradable en septiembre y frío en noviembre.", tags: ["Semestre de otoño","Templado","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-4–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con nieve y viento.", tags: ["Frío","Nieve","Viento"] },
  ],
  // Bristol: Filton (Met Office, a unos 8 km del centro; medias 1991–2020 del Met Office, que no publica el número de años).
  bristol: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, con chubascos.", tags: ["Fresco","Chubascos","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con algún chubasco.", tags: ["Templado","Días largos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más lluvioso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, gris y lluvioso.", tags: ["Suave","Lluvias","Gris"] },
  ],
  // Cartagena de Indias: aeropuerto Rafael Núñez (IDEAM 14015080, a unos 6 km del punto de la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años).
  "cartagena-de-indias": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "26–32°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor húmedo todo el año.", tags: ["Calor","Húmedo","Playa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "26–32°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor húmedo; empieza el segundo semestre.", tags: ["Inicio de semestre","Calor","Húmedo"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "26–32°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor húmedo, en la época más lluviosa.", tags: ["Calor","Lluvias","Húmedo"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "24–31°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Lo más fresco del año, con brisa y poca lluvia.", tags: ["Calor","Brisa","Seco"] },
  ],
  // Cluj-Napoca: Cluj-Napoca (OMM 15120, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años).
  "cluj-napoca": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca al principio y templada en mayo.", tags: ["Fresco","Deshielo","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con tormentas.", tags: ["Cálido","Tormentas","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño agradable en septiembre y frío al final.", tags: ["Inicio Erasmus","Templado","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-4–2°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Copenhague: Landbohøjskolen (OMM 06186, en Frederiksberg, a unos 2 km del centro). Normales 1991–2020 del informe DMI 21-11 (World Weather Records), 30 años; la misma serie que Roskilde.
  copenhague: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Viento","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días muy largos.", tags: ["Templado","Días largos","Canales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco, ventoso y cada vez más oscuro.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris, con pocas horas de luz.", tags: ["Frío","Gris","Días cortos"] },
  ],
  // Cusco: Granja Kcayra (SENAMHI 34001, en el valle, a unos 11 km del centro y unos 190 m más baja; normales OMM 1991–2020 publicadas por NOAA/NCEI, con 28 a 30 años de datos según el mes). Hemisferio sur: etiquetas de estación del sur.
  cusco: [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "4–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Fin de las lluvias; días templados y noches frías.", tags: ["Templado","Noches frías","Altura"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "-1–21°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Época seca: días soleados y noches con heladas; empieza el semestre de agosto.", tags: ["Inicio de semestre","Seco","Heladas"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "5–22°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Días templados y soleados; vuelven las lluvias en noviembre.", tags: ["Templado","Sol","Altura"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "7–20°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Época de lluvias, con días templados.", tags: ["Lluvias","Templado","Altura"] },
  ],
  // Florianópolis: estación del INMET 83897 (en São José, a unos 7 km del centro; normales 1991–2020 del INMET, sin número de años en el fichero). Hemisferio sur: etiquetas de estación del sur.
  florianopolis: [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "18–27°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño cálido que se va templando.", tags: ["Cálido","Playa","Paseos"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "13–22°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave: lo más fresco del año; empieza el semestre de agosto.", tags: ["Inicio de semestre","Suave","Fresco"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "17–24°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada y cada vez más cálida.", tags: ["Templado","Playa","Sol"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "21–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo, con tormentas.", tags: ["Calor","Húmedo","Playa"] },
  ],
  // Galway: rejilla de 1 km de Met Éireann (medias 1991–2020, Climatological Note 23), celda junto al centro (Irish Grid 129000/225000, la más cercana con dato); no es una estación.
  galway: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca y ventosa, con chubascos.", tags: ["Fresco","Viento","Chubascos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, con días muy largos.", tags: ["Suave","Días largos","Costa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave, cada vez más lluvioso y ventoso.", tags: ["Inicio Erasmus","Lluvias","Viento"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, lluvioso y ventoso.", tags: ["Suave","Lluvias","Viento"] },
  ],
  // Gotemburgo: Göteborg A (OMM 02513, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años).
  gotemburgo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Viento","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días muy largos.", tags: ["Templado","Días largos","Archipiélago"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–12°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco, ventoso y lluvioso.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris, con pocas horas de luz.", tags: ["Frío","Gris","Días cortos"] },
  ],
  // La Valeta: Luqa (OMM 16597, estación del Met Office del aeropuerto, a unos 6 km). Normales 1991–2020 publicadas por la Oficina Nacional de Estadística de Malta (The State of the Climate 2022, tabla 1.1).
  "la-valeta": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "13–21°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada y soleada.", tags: ["Templado","Sol","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "22–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso, seco y soleado.", tags: ["Calor","Sol","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "18–25°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor al empezar el curso; vuelven las lluvias en otoño.", tags: ["Inicio Erasmus","Cálido","Mar"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "10–16°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, con lluvias y viento.", tags: ["Suave","Lluvias","Viento"] },
  ],
  // Lausana: Pully (OMM 06711, a orillas del lago, a unos 3 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, sin número de años en el fichero).
  lausana: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Lago","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con tormentas.", tags: ["Cálido","Lago","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio y frío al final.", tags: ["Inicio Erasmus","Templado","Niebla"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris, con heladas.", tags: ["Frío","Gris","Heladas"] },
  ],
  // Leeds: Church Fenton (Met Office, en la llanura del Vale of York, a unos 24 km; medias 1991–2020 del Met Office, que no publica el número de años). Bingley (OMM 03344), más cerca, está a 262 m y no representa la ciudad.
  leeds: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, con chubascos.", tags: ["Fresco","Chubascos","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días largos.", tags: ["Templado","Días largos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más lluvioso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris, con heladas.", tags: ["Frío","Gris","Heladas"] },
  ],
  // Liverpool: Crosby (OMM 03316, en la costa, a unos 11 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, sin número de años en el fichero; las mismas cifras que las medias del Met Office).
  liverpool: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca y ventosa, con chubascos.", tags: ["Fresco","Viento","Chubascos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, con días largos.", tags: ["Suave","Días largos","Costa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más lluvioso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, gris y lluvioso.", tags: ["Suave","Lluvias","Gris"] },
  ],
  // Lund: Lund (OMM 02631, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años).
  lund: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Viento","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días muy largos.", tags: ["Templado","Días largos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco, ventoso y cada vez más oscuro.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris, con pocas horas de luz.", tags: ["Frío","Gris","Días cortos"] },
  ],
  // Malmö: Malmö A (OMM 02635, en el sur de la ciudad, a unos 6 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años).
  malmo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Viento","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días muy largos.", tags: ["Templado","Días largos","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco, ventoso y cada vez más oscuro.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris, con pocas horas de luz.", tags: ["Frío","Gris","Días cortos"] },
  ],
  // Mánchester: Rochdale (Met Office, a unos 15 km al norte del centro; medias 1991–2020 del Met Office, que no publica el número de años). Woodford, la otra estación cercana de la lista del Met Office, no tiene medias 1991–2020.
  manchester: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–13°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, con chubascos.", tags: ["Fresco","Chubascos","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–19°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días largos.", tags: ["Templado","Días largos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más lluvioso.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–7°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, gris y lluvioso.", tags: ["Frío","Lluvias","Gris"] },
  ],
  // Medellín: aeropuerto Olaya Herrera (IDEAM 27015330, a unos 4 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años). A 1.490 m: templado todo el año.
  medellin: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "18–28°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Templado, con la primera temporada de lluvias.", tags: ["Templado","Lluvias","Verde"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Templado y algo menos lluvioso; empieza el segundo semestre.", tags: ["Inicio de semestre","Templado","Sol"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "17–28°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Templado, con la segunda temporada de lluvias.", tags: ["Templado","Lluvias","Verde"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "18–28°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "La época más seca, con días templados.", tags: ["Seco","Templado","Sol"] },
  ],
  // Monterrey: Monterrey (OMM 76393, a menos de 5 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, con 29 a 30 años de datos según el mes).
  monterrey: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "18–31°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor cada vez más fuerte, con poca lluvia.", tags: ["Calor","Seco","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "23–36°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso; empieza el semestre de agosto.", tags: ["Inicio de semestre","Mucho calor","Sol"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "18–29°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Septiembre es el mes más lluvioso; más templado en noviembre.", tags: ["Lluvias","Cálido","Templado"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "11–23°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y seco.", tags: ["Suave","Seco","Noches frescas"] },
  ],
  // Nicosia: Athalassa (OMM 17607, a unos 4 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años).
  nicosia: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "11–25°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada y soleada, cada vez más cálida.", tags: ["Templado","Sol","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "22–36°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso y seco.", tags: ["Mucho calor","Seco","Sol"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "15–29°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor al empezar el curso, más suave en noviembre.", tags: ["Inicio Erasmus","Calor","Sol"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "6–17°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, con la mayor parte de la lluvia del año.", tags: ["Suave","Lluvias","Noches frescas"] },
  ],
  // Ottawa: Ottawa CDA RCS (OMM 71063, en la Granja Experimental Central, a unos 4 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, con 29 a 30 años de datos según el mes).
  ottawa: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "1–11°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera corta: nieve en marzo y calor en mayo.", tags: ["Deshielo","Fresco","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y húmedo.", tags: ["Cálido","Húmedo","Canal"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "4–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso, con colores.", tags: ["Inicio de curso","Fresco","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-12–-3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío y con nieve.", tags: ["Muy frío","Nieve","Deportes de invierno"] },
  ],
  // Pécs: Pécs-Pogány (OMM 12942, en el aeropuerto, a unos 8 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años).
  pecs: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada que se calienta en mayo.", tags: ["Templado","Parques","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso, con tormentas.", tags: ["Calor","Tormentas","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño agradable en septiembre y frío al final.", tags: ["Inicio Erasmus","Templado","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-2–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Gris"] },
  ],
  // Poznan: Poznań-Ławica (OMM 12330, en el aeropuerto, a unos 7 km del centro; NOAA trae mal las coordenadas; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años).
  poznan: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca al principio y templada en mayo.", tags: ["Fresco","Parques","Deshielo"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con tormentas.", tags: ["Cálido","Tormentas","Parques"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño agradable en septiembre y frío al final.", tags: ["Inicio Erasmus","Templado","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-2–3°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y algo de nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Quebec: aeropuerto Jean Lesage (ECCC 7016294, serie compuesta con 701S001, a unos 13 km del centro; normales canadienses 1991–2020 de ECCC, código A, 28 de 30 años).
  quebec: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "-2–9°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera corta: nieve en marzo y templado en mayo.", tags: ["Deshielo","Fresco","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado y luminoso.", tags: ["Templado","Días largos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "2–11°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco para empezar el curso, con colores.", tags: ["Inicio de curso","Fresco","Colores"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-15–-5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno muy frío y con mucha nieve.", tags: ["Muy frío","Nieve","Deportes de invierno"] },
  ],
  // San Diego: aeropuerto Lindbergh Field (NOAA USW00023188, a unos 3 km del centro; normales 1991–2020 de NOAA/NCEI, con 22 a 28 años de datos según el mes).
  "san-diego": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "14–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave y casi sin lluvia.", tags: ["Suave","Sol","Playa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado y seco.", tags: ["Templado","Seco","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "16–23°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Templado y seco al empezar el curso.", tags: ["Semestre de otoño","Templado","Sol"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "10–19°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave; la época de lluvias.", tags: ["Suave","Lluvias","Sol"] },
  ],
  // San José (Costa Rica): aeropuerto Tobías Bolaños (OMM 78764, en Pavas, a unos 6 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años). A unos 1.000 m.
  "san-jose-costa-rica": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "16–31°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Final de la época seca; vuelven las lluvias en mayo.", tags: ["Cálido","Seco","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Época de lluvias; empieza el segundo semestre.", tags: ["Inicio de semestre","Lluvias","Verde"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "16–29°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Lo más lluvioso del año, sobre todo en septiembre y octubre.", tags: ["Lluvias","Templado","Verde"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "16–30°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Época seca y soleada, con noches frescas.", tags: ["Seco","Sol","Noches frescas"] },
  ],
  // Santo Domingo: Santo Domingo (OMM 78486, a unos 4 km del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años).
  "santo-domingo": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "23–31°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor; las lluvias empiezan en mayo.", tags: ["Calor","Sol","Playa"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "24–32°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor húmedo, con lluvias.", tags: ["Calor","Húmedo","Lluvias"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "24–32°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor húmedo, en la época más lluviosa.", tags: ["Calor","Lluvias","Húmedo"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "21–30°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Lo más fresco y seco del año.", tags: ["Cálido","Seco","Brisa"], highlight: true },
  ],
  // São Paulo: Mirante de Santana (INMET 83781, a unos 6 km al norte del centro; normales 1991–2020 del INMET, sin número de años en el fichero). Hemisferio sur: Dic–Feb es verano.
  "sao-paulo": [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "17–26°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado, cada vez más seco.", tags: ["Templado","Menos lluvia","Paseos"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "13–23°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y seco: lo más fresco del año; empieza el semestre de agosto.", tags: ["Inicio de semestre","Suave","Seco"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "16–26°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada; vuelven las lluvias.", tags: ["Templado","Lluvias","Parques"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "19–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y lluvioso, con tormentas por la tarde.", tags: ["Calor","Lluvias","Tormentas"] },
  ],
  // Seattle: aeropuerto Seattle-Tacoma (NOAA USW00024233, a unos 18 km al sur del centro; normales de EE. UU. 1991–2020 de NOAA/NCEI, con 25 a 30 años según el mes). Boeing Field, a 9 km, tiene solo 17–21 años.
  seattle: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca; la lluvia va a menos.", tags: ["Fresco","Chubascos","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–24°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, seco y soleado.", tags: ["Suave","Seco","Sol"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio; las lluvias vuelven en octubre.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, gris y lluvioso.", tags: ["Suave","Lluvias","Gris"] },
  ],
  // Split: Split-Marjan (OMM 14445, en la ciudad; normales OMM 1991–2020 publicadas por NOAA/NCEI, 30 años; el CSV trae mal la latitud).
  split: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "12–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada y cada vez más soleada.", tags: ["Templado","Sol","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "22–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso, seco y soleado.", tags: ["Calor","Playa","Sol"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "15–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado; el mar sigue cálido en septiembre.", tags: ["Inicio Erasmus","Templado","Playa"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "6–11°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave, con lluvias y viento.", tags: ["Suave","Lluvias","Viento"] },
  ],
  // Turku: aeropuerto (OMM 02972, a unos 7 km al norte del centro; normales OMM 1991–2020 publicadas por NOAA/NCEI, sin número de años en el fichero).
  turku: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "0–9°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría al principio; el deshielo llega en abril.", tags: ["Frío","Deshielo","Días largos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano corto y templado, con días muy largos.", tags: ["Templado","Días largos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "3–9°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco y cada vez más oscuro.", tags: ["Inicio Erasmus","Fresco","Días cortos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-6–-1°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y oscuro, con nieve.", tags: ["Frío","Nieve","Días cortos"] },
  ],
  // Urbino: Frontone (OMM 16179, a unos 25 km al sur y a 574 m, algo más alta que Urbino; normales OMM 1991–2020 publicadas por NOAA/NCEI, con 29 a 30 años según el mes).
  urbino: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Templado","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido, con noches frescas en la colina.", tags: ["Calor","Noches frescas","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más fresco.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con alguna nevada.", tags: ["Frío","Niebla","Nieve"] },
  ],
  // Vancouver: Vancouver Harbour (ECCC 1108446, en el centro; normales canadienses 1991–2020, código A, 2 años ausentes).
  vancouver: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–14°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca; las lluvias van a menos.", tags: ["Fresco","Chubascos","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, seco y soleado.", tags: ["Suave","Seco","Sol"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–14°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio; las lluvias vuelven en octubre.", tags: ["Inicio Erasmus","Templado","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave pero muy lluvioso.", tags: ["Suave","Lluvias","Gris"] },
  ],
  // Washington: aeropuerto Reagan National (NOAA USW00013743, a unos 7 km al sur del centro; normales de EE. UU. 1991–2020 de NOAA/NCEI, con 25 a 28 años según el mes).
  washington: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, con los cerezos en flor.", tags: ["Templado","Cerezos","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "21–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo, con tormentas.", tags: ["Calor","Húmedo","Tormentas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado y agradable.", tags: ["Inicio Erasmus","Templado","Parques"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con alguna nevada.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Kleve: estación Kleve del DWD (02629, a unos 4 km del centro; trasladada en 1992). Medias 1991–2020 calculadas por MAbroad con sus datos diarios abiertos (CDC, CC BY 4.0) y el criterio OMM de días ausentes: 28 a 30 años según el mes.
  kleve: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Chubascos","Bici"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–23°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días largos.", tags: ["Templado","Días largos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más fresco y gris.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–6°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y gris, con alguna helada.", tags: ["Frío","Gris","Heladas"] },
  ],
  // Aarhus: aeropuerto de Aarhus en Tirstrup (DMI 06070, a unos 31 km al noreste; Århus Syd, a 10 km, solo tiene datos desde 2001). Medias 1991–2020 calculadas por MAbroad con las observaciones abiertas del DMI (metObs, CC BY 4.0): máxima y mínima de 12 h y, donde faltan, las horarias; criterio OMM de días ausentes: 25 a 27 años según el mes.
  aarhus: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "3–11°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fría al principio que se templa en mayo.", tags: ["Fresco","Viento","Días largos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días muy largos.", tags: ["Templado","Días largos","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–12°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco, ventoso y cada vez más oscuro.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y oscuro, con pocas horas de luz.", tags: ["Frío","Gris","Días cortos"] },
  ],
  // Odense: aeropuerto H. C. Andersen (DMI 06120, a unos 9 km al noreste). Medias 1991–2020 calculadas por MAbroad con las observaciones abiertas del DMI (metObs, CC BY 4.0), como Aarhus: 24 a 27 años según el mes.
  odense: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–12°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Viento","Parques"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "12–21°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado, con días muy largos.", tags: ["Templado","Días largos","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–13°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco, ventoso y cada vez más oscuro.", tags: ["Inicio Erasmus","Fresco","Lluvias"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–4°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y oscuro, con pocas horas de luz.", tags: ["Frío","Gris","Días cortos"] },
  ],
  // Salónica: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 40.7 / 22.9 (a 7 km del centro, a 136 m; la ciudad, unos 10 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  salonica: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada que se calienta en mayo.", tags: ["Templado","Sol","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "21–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y soleado.", tags: ["Calor","Sol","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–20°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más fresco.", tags: ["Inicio Erasmus","Templado","Paseos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave.", tags: ["Suave","Fresco","Ambiente local"] },
  ],
  // Nápoles: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 40.9 / 14.3 (a 7 km del centro, a 31 m; la ciudad, unos 17 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  napoles: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada que se calienta en mayo.", tags: ["Templado","Sol","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "20–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y soleado.", tags: ["Calor","Sol","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "14–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más fresco.", tags: ["Inicio Erasmus","Templado","Paseos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "6–12°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave.", tags: ["Suave","Fresco","Ambiente local"] },
  ],
  // Catania: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 37.5 / 15.1 (a 1 km del centro, a 7 m; la ciudad, unos 7 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  catania: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "12–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada que se calienta en mayo.", tags: ["Templado","Sol","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "22–31°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y soleado.", tags: ["Calor","Sol","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "17–23°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más fresco.", tags: ["Inicio Erasmus","Templado","Paseos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "8–15°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave.", tags: ["Suave","Fresco","Ambiente local"] },
  ],
  // Cosenza: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 39.5 / 16.2 (a 22 km del centro, a 331 m; la ciudad, unos 238 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  cosenza: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada que se calienta en mayo.", tags: ["Templado","Sol","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso.", tags: ["Calor","Sol","Noches templadas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "13–20°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más fresco.", tags: ["Inicio Erasmus","Templado","Paseos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "4–11°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas algunas noches.", tags: ["Frío","Heladas","Ambiente local"] },
  ],
  // Salerno: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 40.7 / 14.8 (a 3 km del centro, a 235 m; la ciudad, unos 4 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  salerno: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada que se calienta en mayo.", tags: ["Templado","Sol","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y soleado.", tags: ["Calor","Sol","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "14–20°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más fresco.", tags: ["Inicio Erasmus","Templado","Paseos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "6–11°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave.", tags: ["Suave","Fresco","Ambiente local"] },
  ],
  // Tetovo: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 42.0 / 21.1 (a 11 km del centro, a 590 m; la ciudad, unos 468 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  tetovo: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "5–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Templado","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y soleado.", tags: ["Calor","Sol","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "7–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más frío.", tags: ["Inicio Erasmus","Fresco","Paseos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-3–5°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Benevento: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 41.1 / 14.8 (a 4 km del centro, a 318 m; la ciudad, unos 135 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  benevento: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada que se calienta en mayo.", tags: ["Templado","Sol","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso.", tags: ["Calor","Sol","Noches templadas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más fresco.", tags: ["Inicio Erasmus","Templado","Paseos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas algunas noches.", tags: ["Frío","Heladas","Ambiente local"] },
  ],
  // Puebla: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 19.0 / -98.2 (a 4 km del centro, a 2167 m; la ciudad, unos 2135 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  puebla: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "12–25°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Días cálidos y noches templadas; los días más cálidos del año.", tags: ["Cálido","Sol","Altura"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "13–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Días templados y noches templadas.", tags: ["Templado","Altura","Verde"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Días templados y noches templadas.", tags: ["Templado","Altura","Verde"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "8–22°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Días templados y noches frescas.", tags: ["Templado","Noches frescas","Altura"] },
  ],
  // Abiyán: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 5.4 / -4.0 (a 5 km del centro, a 61 m; la ciudad, unos 20 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  abiyan: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "25–30°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor húmedo; los meses más calurosos del año.", tags: ["Calor","Húmedo","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "23–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor húmedo, algo menos intenso.", tags: ["Calor","Húmedo","Verde"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "23–28°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor húmedo.", tags: ["Calor","Húmedo","Verde"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "24–30°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Calor húmedo.", tags: ["Calor","Húmedo","Sol"] },
  ],
  // Tegucigalpa: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 14.1 / -87.2 (a 4 km del centro, a 1310 m; la ciudad, unos 990 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  tegucigalpa: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "17–28°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Días cálidos y noches templadas; los días más cálidos del año.", tags: ["Cálido","Sol","Altura"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Días templados y noches templadas.", tags: ["Templado","Altura","Verde"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "17–24°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Días templados y noches templadas.", tags: ["Templado","Altura","Verde"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "15–24°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Días templados y noches frescas.", tags: ["Templado","Noches frescas","Altura"] },
  ],
  // Ciudad de Panamá: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 9.0 / -79.6 (a 9 km del centro, a 74 m; la ciudad, unos 10 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  "ciudad-de-panama": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "24–30°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Calor húmedo; los meses más calurosos del año.", tags: ["Calor","Húmedo","Sol"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "24–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Calor húmedo, algo menos intenso.", tags: ["Calor","Húmedo","Verde"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "24–28°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Calor húmedo.", tags: ["Calor","Húmedo","Verde"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "24–29°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Calor húmedo.", tags: ["Calor","Húmedo","Sol"] },
  ],
  // Río de Janeiro: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° -22.9 / -43.3 (a 9 km del centro, a 103 m; la ciudad, unos 5 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar). Hemisferio sur: etiquetas de estación del sur.
  "rio-de-janeiro": [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "21–28°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño cálido que se va templando.", tags: ["Cálido","Playa","Paseos"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "17–25°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave: lo más fresco del año; empieza el semestre de agosto.", tags: ["Inicio de semestre","Suave","Playa"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "20–27°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera cálida que se calienta hacia diciembre.", tags: ["Cálido","Playa","Sol"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "23–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo.", tags: ["Calor","Húmedo","Playa"] },
  ],
  // La Paz: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° -16.6 / -68.1 (a 12 km del centro, a 3582 m; la ciudad, unos 3640 m). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar). Hemisferio sur: etiquetas de estación del sur.
  "la-paz": [
    { id: "spring", label: "Otoño", months: "Mar–May", temp: "5–15°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco; las noches se van enfriando.", tags: ["Fresco","Sol","Altura"] },
    { id: "summer", label: "Invierno", months: "Jun–Ago", temp: "2–14°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío de noche y soleado de día; empieza el semestre de agosto.", tags: ["Inicio de semestre","Noches frías","Sol"], highlight: true },
    { id: "autumn", label: "Primavera", months: "Sep–Nov", temp: "4–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, con los días más templados del año.", tags: ["Fresco","Sol","Altura"] },
    { id: "winter", label: "Verano", months: "Dic–Feb", temp: "6–15°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano templado de día y fresco de noche.", tags: ["Templado","Altura","Noches frescas"] },
  ],
  // Trento: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 46.1 / 11.1 (a 4 km del centro, a 864 m; la ciudad, unos 194 m); corregida por altitud (864 m la celda, 194 m la ciudad: −6,5 °C por cada 1.000 m, +4,35 °C). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  trento: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "8–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca que se templa en mayo.", tags: ["Fresco","Templado","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "17–26°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano cálido y soleado.", tags: ["Calor","Sol","Terrazas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más frío.", tags: ["Inicio Erasmus","Fresco","Paseos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y nieve.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // Cali: sin estación en la ciudad. Normal OMM 1991–2020 del IDEAM del aeropuerto Alfonso Bonilla Aragón (Palmira, IDEAM 26075040, 970 m, a unos 20 km; la ciudad, unos 1000 m), 30 años, publicada por NOAA-NCEI; medias de cada estación con los 3 meses de la normal (ver VERIFICACION.md, tarea/clima-cali).
  cali: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "19–30°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Cálido de día y templado de noche, casi igual todo el año.", tags: ["Cálido","Estable","Verde"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Cálido de día y templado de noche.", tags: ["Cálido","Estable","Sol"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "19–30°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Cálido de día y templado de noche.", tags: ["Cálido","Estable","Verde"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "19–30°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Cálido de día y templado de noche.", tags: ["Cálido","Estable","Sol"] },
  ],
  // Génova: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 44.4 / 9.1 (a 14 km del centro, a 230 m; la ciudad, unos 20 m); corregida por altitud (230 m la celda, 20 m la ciudad: −6,5 °C por cada 1.000 m, +1,36 °C). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  genova: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "11–17°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada que se calienta en mayo.", tags: ["Templado","Sol","Terrazas"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "20–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y soleado.", tags: ["Calor","Sol","Playa"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "14–19°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado al principio, cada vez más fresco.", tags: ["Inicio Erasmus","Templado","Paseos"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "6–11°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave.", tags: ["Suave","Fresco","Ambiente local"] },
  ],
  // Quito: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° -0.2 / -78.5 (a 4 km del centro, a 2982 m; la ciudad, unos 2850 m); corregida por altitud (2982 m la celda, 2850 m la ciudad: −6,5 °C por cada 1.000 m, +0,86 °C). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (hora local estándar).
  quito: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Fresco y estable, casi igual todo el año.", tags: ["Fresco","Altura","Estable"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "9–17°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Fresco y estable, casi igual todo el año.", tags: ["Fresco","Altura","Estable"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–16°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Fresco y estable, casi igual todo el año.", tags: ["Fresco","Altura","Estable"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "10–16°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Fresco y estable, casi igual todo el año.", tags: ["Fresco","Altura","Estable"] },
  ],
  // AEMET, Bilbao Aeropuerto (8025), normales 1991–2020 entregadas a la OMM.
  bilbao: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, con chubascos.", tags: ["Templada","Chubascos","Monte"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "15–25°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, buena época para la costa.", tags: ["Suave","Playa","Fiestas"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–21°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio de curso","Templado","Lluvia"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "6–14°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y húmedo.", tags: ["Suave","Húmedo","Museos"] },
  ],
  // AEMET, Salamanca-Matacán (8202), normales 1991–2020 entregadas a la OMM.
  salamanca: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "4–18°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, con noches frías.", tags: ["Fresca","Terrazas","Noches frías"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco, con noches frescas.", tags: ["Calor","Seco","Noches frescas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "5–20°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave de día para empezar el curso.", tags: ["Inicio de curso","Días suaves","Terrazas"], highlight: true },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "-1–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas.", tags: ["Frío","Heladas","Cielos claros"] },
  ],
  // AEMET, Madrid-Retiro (8222), normales 1991–2020 entregadas a la OMM.
  madrid: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera soleada, ideal para la calle.", tags: ["Soleada","Terrazas","Parques"], highlight: true },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–32°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso y seco.", tags: ["Mucho calor","Seco","Piscinas"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "11–20°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave para empezar el curso.", tags: ["Inicio de curso","Suave","Cultura"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "3–11°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío y con sol.", tags: ["Frío","Sol","Museos"] },
  ],
  // AEMET, Barcelona Aeropuerto (08181), normales 1991–2020 entregadas a la OMM.
  barcelona: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "12–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave junto al mar.", tags: ["Suave","Terrazas","Paseo marítimo"], highlight: true },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "21–28°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y húmedo, de playa.", tags: ["Calor","Playa","Húmedo"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "15–22°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio de curso","Templado","Fiestas"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "7–15°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave.", tags: ["Suave","Sin nieve","Cultura"] },
  ],
  // AEMET, Palma-Puerto (8301), normales 1991–2020 entregadas a la OMM.
  palma: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "13–21°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera suave, la mejor época para la isla.", tags: ["Suave","Senderismo","Poca gente"], highlight: true },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "21–29°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y lleno de turismo.", tags: ["Calor","Playa","Mucho turismo"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "16–24°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado, todavía de playa en septiembre.", tags: ["Inicio de curso","Templado","Playa"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "9–17°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave.", tags: ["Suave","Tranquilo","Bici"] },
  ],
  // AEMET, San Sebastián-Igueldo (8027), normales 1991–2020 entregadas a la OMM. La estación está en lo alto del monte Igueldo: a pie de playa hace algo menos de frío y más calor.
  "san-sebastian": [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, con lluvia y días claros.", tags: ["Fresca","Lluvia","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–22°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano suave, de playa sin agobios.", tags: ["Suave","Playa","Surf"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–18°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio de curso","Templado","Olas"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "6–12°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave y muy húmedo.", tags: ["Suave","Húmedo","Pintxos"] },
  ],
  // AEMET, Burgos-Villafría (8075), normales 1991–2020 entregadas a la OMM.
  burgos: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "3–16°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, con heladas tardías.", tags: ["Fresca","Heladas tardías","Paseos"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "11–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano agradable de día y fresco de noche.", tags: ["Agradable","Noches frescas","Terrazas"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "6–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco: lleva abrigo pronto.", tags: ["Inicio de curso","Fresco","Museos"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "0–8°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con heladas y alguna nevada.", tags: ["Frío","Heladas","Nieve"] },
  ],
  // AEMET, Cáceres (8261), normales 1991–2020 entregadas a la OMM.
  caceres: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "9–21°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, la mejor época para el campo.", tags: ["Templada","Dehesa","Terrazas"], highlight: true },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "18–33°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso y seco.", tags: ["Mucho calor","Seco","Noches de terraza"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–23°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio de curso","Templado","Paseos"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "4–13°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno suave de día y frío de noche.", tags: ["Días suaves","Noches frías","Tranquilo"] },
  ],
  // RAIF (Junta de Andalucía), Bedmar-Garcíez (JA004), a 660 m; Úbeda está a unos 750 m. Medias de los datos diarios de 2002 a 2015 (13 o 14 años en cada mes), calculadas por MAbroad (ver VERIFICACION.md, tarea/sicue-resto). Sin normales 1991–2020 en Úbeda.
  ubeda: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "10–20°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, la mejor época para recorrerla.", tags: ["Templada","Paseos","Fiestas"], highlight: true },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "19–32°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano muy caluroso y seco.", tags: ["Mucho calor","Seco","Noches de terraza"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "12–22°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado para empezar el curso.", tags: ["Inicio de curso","Templado","Tapas"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "5–13°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno fresco, con noches frías.", tags: ["Fresco","Noches frías","Aceituna"] },
  ],
  // AEMET, Zamora (8130), normales 1991–2020 entregadas a la OMM.
  zamora: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–19°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, con noches frescas.", tags: ["Templada","Semana Santa","Noches frescas"], highlight: true },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "14–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso y seco.", tags: ["Calor","Seco","Río"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "8–20°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño suave de día para empezar el curso.", tags: ["Inicio de curso","Días suaves","Paseos"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–10°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con nieblas y heladas.", tags: ["Frío","Nieblas","Heladas"] },
  ],
  // AEMET, Girona-Costa Brava (08184), en el aeropuerto, a unos 12 km. Normales 1991–2020 entregadas a la OMM.
  girona: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "7–21°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera templada, la mejor época para la ciudad.", tags: ["Templada","Flores","Bici"], highlight: true },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–30°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano caluroso, con la costa cerca.", tags: ["Calor","Costa Brava","Festivales"] },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "10–22°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño templado, con chubascos fuertes.", tags: ["Inicio de curso","Templado","Chubascos"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "1–15°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno de días suaves y noches frías.", tags: ["Días suaves","Noches frías","Montaña"] },
  ],
  // Béjar: sin estación válida (ver VERIFICACION.md). Estimación por reanálisis: ERA5-Land de Copernicus (CC BY 4.0), celda de 0,1° 40.4 / -5.8 (a 3 km del centro, a 1040 m; la ciudad, unos 959 m); corregida por altitud (−6,5 °C por cada 1.000 m, +0,53 °C). Medias 1991–2020 calculadas por MAbroad con la máxima y la mínima de las 24 temperaturas horarias de cada día (UTC+1).
  bejar: [
    { id: "spring", label: "Primavera", months: "Mar–May", temp: "6–15°C", emoji: "🌸", bg: "#F0FDF4", accent: "#16A34A", light: "#BBF7D0", summary: "Primavera fresca, con la sierra verde.", tags: ["Fresca","Senderismo","Verde"] },
    { id: "summer", label: "Verano", months: "Jun–Ago", temp: "16–27°C", emoji: "☀️", bg: "#FFFBEB", accent: "#D97706", light: "#FDE68A", summary: "Verano agradable, con noches frescas.", tags: ["Agradable","Montaña","Noches frescas"], highlight: true },
    { id: "autumn", label: "Otoño", months: "Sep–Nov", temp: "9–17°C", emoji: "🍂", bg: "#FFF7ED", accent: "#C2410C", light: "#FED7AA", summary: "Otoño fresco y de colores en el monte.", tags: ["Inicio de curso","Fresco","Bosque"] },
    { id: "winter", label: "Invierno", months: "Dic–Feb", temp: "2–9°C", emoji: "❄️", bg: "#EFF6FF", accent: "#1D4ED8", light: "#BFDBFE", summary: "Invierno frío, con nieve en la sierra.", tags: ["Frío","Heladas","Nieve cerca"] },
  ],
};

// Mes más frío y mes más cálido de cada ciudad (normales 1991–2020 de la misma fuente oficial que
// los rangos por estación, o de la estación OMM indicada en `source`). month: 0 = enero.
// cold.min: media de las mínimas diarias del mes más frío; hot.max: media de las máximas del más
// cálido. low/high (opcionales): media de la temperatura más baja/alta de ese mes, solo si la fuente
// la publica (los récords absolutos de 30 años no sirven). period: si no es 1991–2020; daysBy: servicio cuyos datos diarios dan «días de hasta». Sin dato oficial, la ciudad no aparece
// aquí y queda pendiente en VERIFICACION.md.
// flat: la media mensual ((máx.+mín.)/2) varía menos de 1,5 °C entre el mes más frío y el más
// cálido; la ficha dice «Temperatura casi igual todo el año» en vez de los meses extremos.
export const CITY_CLIMATE_EXTREMES = {
  bolonia: { cold: { month: 0, min: 2.1 }, hot: { month: 6, max: 31.5 }, source: "ARPAE, Bologna idrografico (14101)" },
  milan: { cold: { month: 0, min: -0.38 }, hot: { month: 6, max: 30.71 }, source: "OMM, Milano Linate (16080)" },
  roma: { cold: { month: 1, min: 3.37 }, hot: { month: 7, max: 31.55 }, source: "OMM, Roma Ciampino (16239)" },
  cracovia: { cold: { month: 0, min: -4.7 }, hot: { month: 6, max: 25.3 }, source: "OMM, Kraków-Balice (12566)" },
  varsovia: { cold: { month: 0, min: -4 }, hot: { month: 6, max: 25.2 }, source: "OMM, Varsovia-Okęcie (12375)" },
  budapest: { cold: { month: 0, min: -2.5 }, hot: { month: 6, max: 28.1 }, source: "OMM, Budapest-Pestszentlőrinc (12843)" },
  praga: { cold: { month: 0, min: -3.5 }, hot: { month: 6, max: 24.5 }, source: "OMM, Praga-Ruzyně (11518)" },
  "la-haya": { cold: { month: 1, min: 1.2 }, hot: { month: 7, max: 21.8 }, source: "OMM, Voorschoten (06215)" },
  rotterdam: { cold: { month: 1, min: 1.1, low: -5.84 }, hot: { month: 6, max: 22.7, high: 30.73 }, source: "OMM, Rotterdam The Hague Airport (06344)", daysBy: "KNMI" },
  munich: { cold: { month: 0, min: -1.8, low: -9.52 }, hot: { month: 6, max: 24.9, high: 32.99 }, source: "OMM, München-Stadt (10865)", daysBy: "DWD" },
  berlin: { cold: { month: 0, min: -1.4, low: -10.5 }, hot: { month: 6, max: 25.2, high: 33.04 }, source: "OMM, Berlin-Tempelhof (10384)", daysBy: "DWD" },
  lisboa: { cold: { month: 0, min: 8.6 }, hot: { month: 7, max: 28.8 }, source: "IPMA, Lisboa/Instituto Geofísico (535)" },
  oporto: { cold: { month: 0, min: 6.4 }, hot: { month: 7, max: 24.8 }, source: "IPMA, Porto/Pedras Rubras (545)" },
  paris: { cold: { month: 0, min: 3.2, low: -3.79 }, hot: { month: 6, max: 25.7, high: 34.33 }, source: "OMM, Paris-Montsouris (07156)", daysBy: "Météo-France" },
  londres: { cold: { month: 0, min: 3.5 }, hot: { month: 6, max: 23.6 }, source: "OMM, London St James's Park (03770)" },
  amsterdam: { cold: { month: 1, min: 1, low: -5.64 }, hot: { month: 6, max: 22.5, high: 30.32 }, source: "OMM, Amsterdam-Schiphol (06240)", daysBy: "KNMI" },
  viena: { cold: { month: 0, min: -1.3, low: -9.32 }, hot: { month: 6, max: 26.4, high: 33.96 }, source: "GeoSphere Austria, Wien Hohe Warte (105 / OMM 11035)", daysBy: "GeoSphere Austria" },
  rosenheim: { cold: { month: 0, min: -3.4, low: -12.2 }, hot: { month: 6, max: 24.9, high: 32.3 }, source: "DWD, Rosenheim (4261): medias calculadas con sus datos mensuales oficiales", daysBy: "DWD" },
  bruselas: { cold: { month: 0, min: 1.4 }, hot: { month: 6, max: 23.2 }, source: "OMM, Uccle (06447)" },
  estocolmo: { cold: { month: 1, min: -3.2, low: -10.94 }, hot: { month: 6, max: 23.6, high: 29.65 }, source: "OMM, Stockholm-Observatoriekullen (02485)", daysBy: "SMHI" },
  helsinki: { cold: { month: 1, min: -6.3, low: -16.91 }, hot: { month: 6, max: 21.9, high: 27.08 }, source: "OMM, Helsinki-Kaisaniemi (02978)", daysBy: "FMI" },
  oslo: { cold: { month: 0, min: -4.7 }, hot: { month: 6, max: 22.7 }, source: "OMM, Oslo-Blindern (01492)" },
  reikiavik: { cold: { month: 1, min: -1.9 }, hot: { month: 6, max: 14.9 }, source: "OMM, Reykjavík (04030)" },
  dublin: { cold: { month: 1, min: 2.2 }, hot: { month: 6, max: 19.5 }, source: "OMM, Dublin Airport (03969)" },
  edimburgo: { cold: { month: 11, min: 1.6 }, hot: { month: 6, max: 19.3 }, source: "Met Office, Edinburgh Royal Botanic Garden" },
  atenas: { cold: { month: 0, min: 6.9 }, hot: { month: 7, max: 33.4 }, source: "Servicio Meteorológico Nacional de Grecia (EMY), Elliniko" },
  zagreb: { cold: { month: 0, min: -2 }, hot: { month: 6, max: 28.1 }, source: "OMM, Zagreb-Maksimir (14240)" },
  liubliana: { cold: { month: 0, min: -1.7 }, hot: { month: 6, max: 27.9 }, source: "OMM, Ljubljana-Bežigrad (14015)" },
  tallin: { cold: { month: 1, min: -6.2 }, hot: { month: 6, max: 22.2 }, source: "OMM, Tallinn-Harku (26038)" },
  vilna: { cold: { month: 0, min: -6, low: -19.4 }, hot: { month: 6, max: 23.9, high: 30.8 }, source: "LHMT, Vilnius: medias calculadas con sus datos diarios oficiales", daysBy: "LHMT" },
  riga: { cold: { month: 1, min: -4.6 }, hot: { month: 6, max: 23.8 }, source: "OMM, Riga LU (26422)" },
  bratislava: { cold: { month: 0, min: -2.8 }, hot: { month: 6, max: 28 }, source: "OMM, Bratislava-Letisko (aeropuerto) (11816)" },
  bucarest: { cold: { month: 0, min: -5 }, hot: { month: 7, max: 30.6 }, source: "OMM, București-Băneasa (15420)" },
  sofia: { cold: { month: 0, min: -3.9 }, hot: { month: 7, max: 28.3 }, source: "OMM, Sofia (15614)" },
  ginebra: { cold: { month: 0, min: -1.1, low: -6.85 }, hot: { month: 6, max: 26.7, high: 33.47 }, source: "OMM, Genève-Cointrin (06700)", daysBy: "MeteoSwiss" },
  florencia: { cold: { month: 0, min: 2.1 }, hot: { month: 7, max: 32.4 }, source: "OMM, Firenze Peretola (16170)" },
  hamburgo: { cold: { month: 0, min: -0.5, low: -9.52 }, hot: { month: 6, max: 23.2, high: 31.14 }, source: "OMM, Hamburg-Fuhlsbüttel (10147)", daysBy: "DWD" },
  gante: { cold: { month: 1, min: 1.3 }, hot: { month: 6, max: 23.6 }, source: "OMM, Semmerzake (a unos 15 km) (06428)" },
  lyon: { cold: { month: 0, min: 1.1, low: -6.31 }, hot: { month: 6, max: 28.2, high: 34.92 }, source: "OMM, Lyon-Bron (07480)", daysBy: "Météo-France" },
  coimbra: { cold: { month: 0, min: 5.2 }, hot: { month: 7, max: 29.1 }, source: "IPMA, Coimbra/Bencanta (707)" },
  lovaina: { cold: { month: 1, min: 1 }, hot: { month: 6, max: 23.7 }, source: "OMM, Brussels Airport (a unos 15 km) (06451)" },
  utrecht: { cold: { month: 1, min: 0.7, low: -6.44 }, hot: { month: 6, max: 23.1, high: 31.05 }, source: "OMM, De Bilt (06260)", daysBy: "KNMI" },
  groningen: { cold: { month: 1, min: -0.1, low: -7.39 }, hot: { month: 6, max: 22.7, high: 30.7 }, source: "OMM, Groningen-Eelde (06280)", daysBy: "KNMI" },
  maastricht: { cold: { month: 0, min: 0.5, low: -7.46 }, hot: { month: 6, max: 23.8, high: 32.53 }, source: "OMM, Maastricht Aachen Airport (06380)", daysBy: "KNMI" },
  colonia: { cold: { month: 0, min: 0, low: -9.12 }, hot: { month: 6, max: 24.9, high: 33.19 }, source: "OMM, Köln/Bonn (10513)", daysBy: "DWD" },
  heidelberg: { cold: { month: 0, min: -0.7, low: -9.12 }, hot: { month: 6, max: 26.7, high: 34.64 }, source: "OMM, Mannheim (10729)", daysBy: "DWD" },
  friburgo: { cold: { month: 0, min: -0.2, low: -8.66 }, hot: { month: 6, max: 26.5, high: 34.33 }, source: "OMM, Freiburg (10803)", daysBy: "DWD" },
  leipzig: { cold: { month: 0, min: -1.4, low: -11.24 }, hot: { month: 6, max: 25.3, high: 33.34 }, source: "OMM, Leipzig-Holzhausen (10471)", daysBy: "DWD" },
  dresde: { cold: { month: 0, min: -2, low: -11.89 }, hot: { month: 6, max: 24.5, high: 32.45 }, source: "OMM, Dresden-Klotzsche (10488)", daysBy: "DWD" },
  tubinga: { cold: { month: 0, min: -2.1, low: -10.38 }, hot: { month: 6, max: 24.7, high: 32.84 }, source: "OMM, Stuttgart-Echterdingen (10738)", daysBy: "DWD" },
  toulouse: { cold: { month: 0, min: 2.9, low: -4 }, hot: { month: 7, max: 28.5, high: 35.66 }, source: "OMM, Toulouse-Blagnac (07630)", daysBy: "Météo-France" },
  burdeos: { cold: { month: 1, min: 3.6, low: -3.14 }, hot: { month: 7, max: 27.6, high: 35.53 }, source: "OMM, Bordeaux-Mérignac (07510)", daysBy: "Météo-France" },
  nantes: { cold: { month: 1, min: 3, low: -3.62 }, hot: { month: 7, max: 25.4, high: 33.04 }, source: "OMM, Nantes-Bouguenais (07222)", daysBy: "Météo-France" },
  montpellier: { cold: { month: 0, min: 3.3, low: -3.32 }, hot: { month: 6, max: 29.5, high: 34.69 }, source: "OMM, Montpellier-Aéroport (07643)", daysBy: "Météo-France" },
  marsella: { cold: { month: 0, min: 3.6, low: -3.13 }, hot: { month: 6, max: 30.7, high: 35.23 }, source: "OMM, Marignane (07650)", daysBy: "Météo-France" },
  lille: { cold: { month: 0, min: 1.7, low: -5.75 }, hot: { month: 6, max: 23.7, high: 32.15 }, source: "OMM, Lille-Lesquin (07015)", daysBy: "Météo-France" },
  estrasburgo: { cold: { month: 0, min: -0.2, low: -8.89 }, hot: { month: 6, max: 26.4, high: 33.89 }, source: "OMM, Strasbourg-Entzheim (07190)", daysBy: "Météo-France" },
  grenoble: { cold: { month: 0, min: -1.3, low: -7.45 }, hot: { month: 6, max: 28.6, high: 34.99 }, source: "Météo-France, Grenoble-Le Versoud", period: "1999–2020", daysBy: "Météo-France" },
  rennes: { cold: { month: 1, min: 2.9, low: -3.71 }, hot: { month: 6, max: 24.8, high: 32.43 }, source: "OMM, Rennes-Saint-Jacques (07130)", daysBy: "Météo-France" },
  venecia: { cold: { month: 0, min: 0.2 }, hot: { month: 6, max: 29 }, source: "OMM, Venezia-Tessera (16105)" },
  pisa: { cold: { month: 0, min: 2.75 }, hot: { month: 7, max: 30.29 }, source: "OMM, Pisa San Giusto (16158)" },
  siena: { cold: { month: 1, min: 3 }, hot: { month: 7, max: 30.7 }, source: "Consorzio LaMMA, Siena" },
  bari: { cold: { month: 0, min: 4.12 }, hot: { month: 6, max: 30.58 }, source: "OMM, Bari-Palese (16270)" },
  trieste: { cold: { month: 0, min: 4.15 }, hot: { month: 6, max: 29.06 }, source: "OMM, Trieste (16110)" },
  bergamo: { cold: { month: 0, min: -0.21 }, hot: { month: 6, max: 29.65 }, source: "OMM, Bergamo-Orio al Serio (16076)" },
  parma: { cold: { month: 0, min: -0.4 }, hot: { month: 6, max: 31.6 }, source: "ARPAE, Parma urbana (6031)" },
  ferrara: { cold: { month: 0, min: -0.3 }, hot: { month: 7, max: 31.1 }, source: "ARPAE, Malborghetto di Boara (3)" },
  lecce: { cold: { month: 0, min: 3.7 }, hot: { month: 7, max: 32.67 }, source: "OMM, Lecce (16332)" },
  cagliari: { cold: { month: 1, min: 5.08 }, hot: { month: 7, max: 32.1 }, source: "OMM, Cagliari-Elmas (16560)" },
  verona: { cold: { month: 0, min: -0.53 }, hot: { month: 6, max: 30.4 }, source: "OMM, Verona-Villafranca (16090)" },
  palermo: { cold: { month: 1, min: 9.1 }, hot: { month: 7, max: 30.6 }, source: "INAF, Osservatorio Astronomico di Palermo (Palazzo Reale)" },
  caserta: { cold: { month: 1, min: 3.22 }, hot: { month: 7, max: 31.46 }, source: "OMM, Grazzanise (16253)" },
  covilha: { cold: { month: 0, min: 2.7 }, hot: { month: 6, max: 31.9 }, source: "IPMA, Fundão (698), a unos 16 km y más bajo que Covilhã" },
  modena: { cold: { month: 0, min: 2 }, hot: { month: 6, max: 30.5 }, source: "Osservatorio Geofisico UNIMORE" },
  pavia: { cold: { month: 0, min: -0.38 }, hot: { month: 6, max: 30.71 }, source: "OMM, Milano Linate (16080)" },
  braganza: { cold: { month: 0, min: 0.4 }, hot: { month: 6, max: 29.8 }, source: "IPMA, Bragança (575)" },
  newcastle: { cold: { month: 0, min: 2.5 }, hot: { month: 6, max: 18.4 }, source: "Met Office, Tynemouth" },
  geel: { cold: { month: 1, min: 1 }, hot: { month: 6, max: 23.6 }, source: "OMM, Antwerpen-Deurne (06450)" },
  campobasso: { cold: { month: 1, min: 1.73 }, hot: { month: 7, max: 28.11 }, source: "OMM, Campobasso (16252)" },
  angers: { cold: { month: 1, min: 2.9 }, hot: { month: 7, max: 25.9 }, source: "Météo-France, Angers-Beaucouzé (49020001)" },
  enschede: { cold: { month: 1, min: -0.2 }, hot: { month: 6, max: 23.6 }, source: "OMM, Twenthe (06290)" },
  gotinga: { cold: { month: 0, min: -1.4 }, hot: { month: 7, max: 24.1 }, source: "OMM, Göttingen (10444)" },
  santarem: { cold: { month: 0, min: 5.8 }, hot: { month: 7, max: 31.5 }, source: "IPMA, Santarém/Fonte Boa (734)" },
  luneburgo: { cold: { month: 0, min: -1 }, hot: { month: 6, max: 23.9 }, source: "OMM, Boizenburg (10249)" },
  erfurt: { cold: { month: 0, min: -2.5 }, hot: { month: 6, max: 23.6 }, source: "OMM, Erfurt-Weimar (10554)" },
  castellanza: { cold: { month: 0, min: -1.88 }, hot: { month: 6, max: 29.12 }, source: "OMM, Novara/Cameri (16064)" },
  bergen: { cold: { month: 1, min: 0.1 }, hot: { month: 6, max: 19.6 }, source: "OMM, Bergen-Florida (01317)" },
  arnhem: { cold: { month: 0, min: 0 }, hot: { month: 6, max: 23.4 }, source: "OMM, Deelen (06275)" },
  flesinga: { cold: { month: 0, min: 2.6 }, hot: { month: 7, max: 22 }, source: "OMM, Vlissingen (06310)" },
  ratisbona: { cold: { month: 0, min: -2.9 }, hot: { month: 6, max: 26.1 }, source: "OMM, Regensburg (10776)" },
  wurzburgo: { cold: { month: 0, min: -1.4 }, hot: { month: 6, max: 25.5 }, source: "OMM, Würzburg (10655)" },
  malinas: { cold: { month: 1, min: 1 }, hot: { month: 6, max: 23.7 }, source: "OMM, Brussels National (06451)" },
  belfort: { cold: { month: 0, min: -1.2 }, hot: { month: 6, max: 26 }, source: "OMM, Luxeuil (07292), a unos 41 km" },
  debrecen: { cold: { month: 0, min: -3.6 }, hot: { month: 7, max: 28.1 }, source: "OMM, Debrecen (12882)" },
  aveiro: { cold: { month: 0, min: 6.8 }, hot: { month: 7, max: 24.5 }, source: "IPMA, Aveiro/Universidade (702)" },
  "vila-real": { cold: { month: 0, min: 2.8 }, hot: { month: 7, max: 29 }, source: "IPMA, Vila Real (567)" },
  nottingham: { cold: { month: 0, min: 1.6 }, hot: { month: 6, max: 21.5 }, source: "OMM, Nottingham Watnall (03354)" },
  ostrava: { cold: { month: 0, min: -3.7 }, hot: { month: 6, max: 25.4 }, source: "OMM, Ostrava/Mošnov (11782)" },
  zlin: { cold: { month: 0, min: -4.5 }, hot: { month: 6, max: 26.1 }, source: "OMM, Holešov (11774)" },
  umea: { cold: { month: 1, min: -11 }, hot: { month: 6, max: 20.9 }, source: "OMM, Umeå Flygplats (02286)" },
  brugg: { cold: { month: 1, min: -1.7 }, hot: { month: 6, max: 25.6 }, source: "OMM, Buchs/Aarau (06633)" },
  aquisgran: { cold: { month: 0, min: 0.5 }, hot: { month: 6, max: 23.8 }, source: "OMM, Maastricht-Aachen Airport (06380), a unos 27 km" },
  bamberg: { cold: { month: 0, min: -2.6 }, hot: { month: 6, max: 25.5 }, source: "OMM, Bamberg (10675)" },
  bonn: { cold: { month: 0, min: 0 }, hot: { month: 6, max: 24.9 }, source: "OMM, Köln-Bonn (10513)" },
  bremen: { cold: { month: 0, min: -0.5 }, hot: { month: 6, max: 23.6 }, source: "OMM, Bremen (10224)" },
  francfort: { cold: { month: 0, min: -0.5 }, hot: { month: 6, max: 26.1 }, source: "OMM, Frankfurt/Main (10637)" },
  jena: { cold: { month: 0, min: -2.4 }, hot: { month: 6, max: 24.2 }, source: "OMM, datos de la estación de Gera-Leumnitz (10567), a unos 38 km" },
  mannheim: { cold: { month: 0, min: -0.7 }, hot: { month: 6, max: 26.7 }, source: "OMM, Mannheim (10729)" },
  osnabruck: { cold: { month: 0, min: 0 }, hot: { month: 6, max: 24.2 }, source: "OMM, Münster/Osnabrück (10315), a unos 29 km" },
  passau: { cold: { month: 0, min: -3.7 }, hot: { month: 6, max: 24 }, source: "OMM, datos de la estación de Fürstenzell (10895), a unos 8 km, con 24 de 30 años de datos" },
  stuttgart: { cold: { month: 0, min: -0.6 }, hot: { month: 6, max: 25.2 }, source: "OMM, Stuttgart-Schnarrenberg (10739)" },
  graz: { cold: { month: 0, min: -5.6 }, hot: { month: 6, max: 25.6 }, source: "OMM, Graz-Flughafen (11240)" },
  "wiener-neustadt": { cold: { month: 0, min: -1.3 }, hot: { month: 6, max: 26.4 }, source: "OMM, datos de la estación de Viena (Hohe Warte, 11035), a unos 50 km" },
  cortrique: { cold: { month: 1, min: 1.3 }, hot: { month: 6, max: 23.6 }, source: "OMM, Semmerzake (06428), a unos 31 km" },
  diepenbeek: { cold: { month: 1, min: 0.1 }, hot: { month: 6, max: 24.9 }, source: "OMM, Kleine-Brogel (06479), a unos 29 km" },
  namur: { cold: { month: 0, min: 0.6 }, hot: { month: 6, max: 23.4 }, source: "OMM, Charleroi-Gosselies (06449), a unos 30 km" },
  limasol: { cold: { month: 1, min: 8.5 }, hot: { month: 7, max: 31 }, source: "OMM, aeropuerto de Pafos (17600), a unos 50 km" },
  nitra: { cold: { month: 0, min: -3.8 }, hot: { month: 6, max: 28 }, source: "OMM, Nitra-Veľké Janíkovce (11855)" },
  presov: { cold: { month: 0, min: -5.5 }, hot: { month: 7, max: 25.8 }, source: "OMM, Prešov-Vojsko (11955)" },
  kuopio: { cold: { month: 1, min: -11.8 }, hot: { month: 6, max: 21.8 }, source: "OMM, aeropuerto de Kuopio (02917), a unos 14 km" },
  rovaniemi: { cold: { month: 0, min: -13.5 }, hot: { month: 6, max: 20.1 }, source: "OMM, aeropuerto de Rovaniemi (02845)" },
  "clermont-ferrand": { cold: { month: 0, min: 0.6 }, hot: { month: 6, max: 26.8 }, source: "OMM, Clermont-Ferrand (07460)" },
  "el-havre": { cold: { month: 0, min: 3.9 }, hot: { month: 7, max: 21.2 }, source: "OMM, Cap de la Hève (07028)" },
  ruan: { cold: { month: 0, min: 1.6 }, hot: { month: 6, max: 23.4 }, source: "OMM, Rouen-Boos (07037), a unos 8 km" },
  limerick: { cold: { month: 0, min: 3.3 }, hot: { month: 6, max: 19.5 }, source: "OMM, aeropuerto de Shannon (03962), a unos 20 km" },
  waterford: { cold: { month: 0, min: 3.2 }, hot: { month: 6, max: 18.6 }, source: "OMM, aeropuerto de Cork (03955), a unos 100 km" },
  eindhoven: { cold: { month: 1, min: 0.3 }, hot: { month: 6, max: 24 }, source: "OMM, aeropuerto de Eindhoven (06370), a unos 7 km" },
  zwolle: { cold: { month: 1, min: 0.7 }, hot: { month: 6, max: 22.4 }, source: "OMM, Marknesse (06273), a unos 25 km" },
  rzeszow: { cold: { month: 0, min: -4.7 }, hot: { month: 6, max: 25.6 }, source: "OMM, Rzeszów-Jasionka (12580)" },
  viseu: { cold: { month: 0, min: 3.9 }, hot: { month: 7, max: 28.3 }, source: "IPMA, Viseu (560)" },
  olomouc: { cold: { month: 0, min: -4.5 }, hot: { month: 6, max: 26.1 }, source: "OMM, Holešov (11774), a unos 40 km" },
  orebro: { cold: { month: 1, min: -5.1 }, hot: { month: 6, max: 23.1 }, source: "OMM, aeropuerto de Örebro (02432), a unos 10 km" },
  trollhattan: { cold: { month: 1, min: -3.6 }, hot: { month: 6, max: 21.7 }, source: "OMM, Sätenäs (02520), a unos 30 km" },
  aberystwyth: { cold: { month: 1, min: 2.1 }, hot: { month: 6, max: 19.9 }, source: "OMM, Trawsgoed (03503), a unos 12 km" },
  bradford: { cold: { month: 1, min: 0.9 }, hot: { month: 6, max: 19.3 }, source: "OMM, Bingley (03344), a unos 8 km" },
  hatfield: { cold: { month: 1, min: 1.5 }, hot: { month: 6, max: 22.1 }, source: "OMM, Rothamsted (03680), a unos 11 km" },
  leicester: { cold: { month: 0, min: 1.5 }, hot: { month: 6, max: 22.2 }, source: "OMM, Church Lawford (03544), a unos 35 km" },
  portsmouth: { cold: { month: 1, min: 2.6 }, hot: { month: 6, max: 21.8 }, source: "OMM, Thorney Island (03872), a unos 12 km" },
  fortaleza: { cold: { month: 6, min: 22.8 }, hot: { month: 10, max: 31.7 }, source: "OMM, Fortaleza (82397), a unos 10 km" },
  "sao-leopoldo": { cold: { month: 6, min: 10.4 }, hot: { month: 0, max: 31 }, source: "OMM, Porto Alegre (83967), a unos 33 km" },
  "leon-mexico": { cold: { month: 0, min: 7.2 }, hot: { month: 4, max: 31.6 }, source: "OMM, Guanajuato (76577), a unos 45 km" },
  tijuana: { cold: { month: 11, min: 9.9 }, hot: { month: 7, max: 25.2 }, source: "OMM, San Diego Lindbergh Field (72290), a unos 26 km" },
  torreon: { cold: { month: 0, min: 7.9 }, hot: { month: 5, max: 37.1 }, source: "OMM, Torreón (76382), a unos 4 km" },
  bufalo: { cold: { month: 0, min: -7.2 }, hot: { month: 6, max: 26.8 }, source: "OMM, aeropuerto de Búfalo (72528), a unos 13 km" },
  cincinnati: { cold: { month: 0, min: -4.9 }, hot: { month: 6, max: 30 }, source: "OMM, aeropuerto de Cincinnati/Northern Kentucky (72421), a unos 15 km" },
  erie: { cold: { month: 0, min: -5.9 }, hot: { month: 6, max: 27.3 }, source: "OMM, aeropuerto de Erie (72526), a unos 9 km" },
  flint: { cold: { month: 0, min: -8.9 }, hot: { month: 6, max: 27.8 }, source: "OMM, aeropuerto Bishop de Flint (72637), a unos 6 km" },
  jacksonville: { cold: { month: 0, min: 7.1 }, hot: { month: 6, max: 32.9 }, source: "OMM, aeropuerto Craig de Jacksonville (74782), a unos 14 km" },
  "lock-haven": { cold: { month: 0, min: -6.6 }, hot: { month: 6, max: 29.4 }, source: "OMM, Williamsport (72514), a unos 40 km" },
  milwaukee: { cold: { month: 0, min: -8.2 }, hot: { month: 6, max: 27.7 }, source: "OMM, aeropuerto Mitchell de Milwaukee (72640), a unos 9 km" },
  newark: { cold: { month: 0, min: -3.6 }, hot: { month: 6, max: 30.5 }, source: "OMM, aeropuerto de Wilmington/New Castle (72418), a unos 13 km" },
  omaha: { cold: { month: 0, min: -9.3 }, hot: { month: 6, max: 31.2 }, source: "OMM, aeropuerto Eppley de Omaha (72550), a unos 6 km" },
  syracuse: { cold: { month: 0, min: -8.6 }, hot: { month: 6, max: 27.6 }, source: "OMM, aeropuerto Hancock de Syracuse (72519), a unos 8 km" },
  utica: { cold: { month: 0, min: -8.6 }, hot: { month: 6, max: 27.6 }, source: "OMM, aeropuerto Hancock de Syracuse (72519), a unos 70 km" },
  seul: { cold: { month: 0, min: -5.5 }, hot: { month: 7, max: 30 }, source: "OMM, Seúl (47108)" },
  busan: { cold: { month: 0, min: -0.1 }, hot: { month: 7, max: 29.5 }, source: "OMM, Busan (47159)" },
  tokio: { cold: { month: 0, min: 1.2 }, hot: { month: 7, max: 31.3 }, source: "OMM, Tokio (47662)" },
  taipei: { cold: { month: 0, min: 14.2 }, hot: { month: 6, max: 34.8 }, source: "CWA (Taiwán), Taipéi" },
  manila: { cold: { month: 0, min: 21.4 }, hot: { month: 3, max: 34.6 }, source: "OMM, Science Garden, Quezon City (98430)" },
  sidney: { cold: { month: 6, min: 8.9 }, hot: { month: 1, max: 27.7 }, source: "OMM, Sydney Observatory Hill (94768)" },
  bhubaneswar: { cold: { month: 11, min: 15.4 }, hot: { month: 3, max: 37.7 }, source: "OMM, Bhubaneswar (42971), con 26 de 30 años de datos" },
  chennai: { cold: { month: 0, min: 21.5 }, hot: { month: 4, max: 37.3 }, source: "OMM, Chennai Nungambakkam (43278)" },
  uagadugu: { cold: { month: 0, min: 17.1 }, hot: { month: 3, max: 40 }, source: "OMM, Uagadugú (65503)" },
  fianarantsoa: { cold: { month: 6, min: 10.7 }, hot: { month: 11, max: 27.7 }, source: "OMM, Fianarantsoa (67137)" },
  rabat: { cold: { month: 0, min: 7.2 }, hot: { month: 7, max: 27.8 }, source: "OMM, Rabat-Salé (60135)" },
  caracas: { cold: { month: 0, min: 17.3 }, hot: { month: 4, max: 29.4 }, source: "OMM, Caracas La Carlota (80416)" },
  willemstad: { cold: { month: 0, min: 24.5 }, hot: { month: 8, max: 33 }, source: "Meteorological Department Curaçao, aeropuerto Hato" },
  perugia: { cold: { month: 0, min: 2.71 }, hot: { month: 7, max: 30.65 }, source: "Regione Umbria, Perugia Santa Giuliana: medias calculadas con sus datos diarios oficiales, con 29 de 30 años de datos" },
  "buenos-aires": { cold: { month: 6, min: 7.5 }, hot: { month: 0, max: 30.1 }, source: "OMM, Buenos Aires Observatorio Central (87585), a unos 10 km" },
  estambul: { cold: { month: 0, min: 3.7 }, hot: { month: 7, max: 29.7 }, source: "OMM, Florya (17636), a unos 17 km" },
  wroclaw: { cold: { month: 0, min: -3.3 }, hot: { month: 6, max: 25.6 }, source: "OMM, Wrocław-Strachowice (12424), a unos 10 km" },
  braga: { cold: { month: 0, min: 3.1 }, hot: { month: 7, max: 28.7 }, source: "IPMA, Braga/Merelim (622): serie híbrida, estación con datos desde 1999" },
  lima: { cold: { month: 7, min: 14.6 }, hot: { month: 1, max: 27.1 }, source: "SENAMHI, Campo de Marte (112171): media de los años disponibles, sin serie completa", period: "1991–2020 incompleta" },
  "santiago-de-chile": { cold: { month: 6, min: 3.8 }, hot: { month: 0, max: 30.4 }, source: "OMM, Santiago Quinta Normal (85577)" },
  montreal: { cold: { month: 0, min: -13.5 }, hot: { month: 6, max: 26.7 }, source: "ECCC, aeropuerto Montreal-Trudeau (7025250/7025251), a unos 15 km, con 28 de 30 años de datos" },
  padua: { cold: { month: 0, min: -0.01 }, hot: { month: 6, max: 29.64 }, source: "ARPAV, Legnaro: medias calculadas con sus datos mensuales oficiales, a unos 9 km, con 27 de 30 años de datos" },
  bogota: { cold: { month: 0, min: 6.41 }, hot: { month: 1, max: 20.18 }, flat: true, source: "OMM, aeropuerto El Dorado (21205791), a unos 8 km" },
  "ciudad-de-guatemala": { cold: { month: 0, min: 15.3 }, hot: { month: 3, max: 25.2 }, source: "OMM, INSIVUMEH (78640), a unos 5 km" },
  "ciudad-de-mexico": { cold: { month: 0, min: 8.1 }, hot: { month: 3, max: 26.6 }, source: "OMM, Tacubaya (76680), a unos 8 km, con 27 de 30 años de datos" },
  "cordoba-argentina": { cold: { month: 6, min: 5.5 }, hot: { month: 0, max: 31.2 }, source: "OMM, Córdoba Observatorio (87345), con 27 de 30 años de datos" },
  gdansk: { cold: { month: 0, min: -3.3 }, hot: { month: 7, max: 22.9 }, source: "IMGW, Gdańsk-Świbno (12155), a unos 18 km" },
  glasgow: { cold: { month: 11, min: 1.4 }, hot: { month: 6, max: 19.3 }, source: "Met Office, Glasgow Bishopton, a unos 18 km" },
  guadalajara: { cold: { month: 0, min: 10.6 }, hot: { month: 4, max: 31.9 }, source: "SMN, Guadalajara (DGE) (14066)" },
  jamshedpur: { cold: { month: 0, min: 10.5 }, hot: { month: 3, max: 39.2 }, source: "OMM, Jamshedpur (42798), con 14 de 30 años de datos" },
  montevideo: { cold: { month: 6, min: 7.3 }, hot: { month: 0, max: 27.8 }, source: "OMM, Prado (86585), a unos 5 km, con 29 de 30 años de datos" },
  "nueva-orleans": { cold: { month: 0, min: 8.1 }, hot: { month: 7, max: 34.4 }, source: "NOAA, New Orleans Audubon (USW00012930), a unos 7 km, con 24 de 30 años de datos" },
  "san-salvador": { cold: { month: 0, min: 17.5 }, hot: { month: 2, max: 33.2 }, source: "OMM, Ilopango (78663), a unos 8 km" },
  brno: { cold: { month: 0, min: -3.5 }, hot: { month: 6, max: 26.5 }, source: "OMM, Brno-Tuřany (11723), a unos 8 km" },
  chicago: { cold: { month: 0, min: -7 }, hot: { month: 6, max: 29.4 }, source: "NOAA, aeropuerto Chicago Midway (USW00014819), a unos 15 km, con 19 de 30 años de datos" },
  innsbruck: { cold: { month: 0, min: -3.1 }, hot: { month: 6, max: 25.7 }, source: "GeoSphere Austria, Innsbruck-Universität" },
  katowice: { cold: { month: 0, min: -4.3 }, hot: { month: 6, max: 24.9 }, source: "OMM, Katowice-Muchowiec (12560)" },
  kaunas: { cold: { month: 0, min: -5.46 }, hot: { month: 6, max: 24.03 }, source: "LHMT, Kaunas: medias calculadas con sus datos diarios oficiales" },
  laredo: { cold: { month: 0, min: 8.2 }, hot: { month: 7, max: 38.2 }, source: "NOAA, Laredo 2 (USC00415060), a unos 6 km, con 24 de 30 años de datos" },
  "los-angeles": { cold: { month: 11, min: 9 }, hot: { month: 7, max: 28.9 }, source: "NOAA, Los Angeles Downtown/USC (USW00093134), a unos 5 km, con 25 de 30 años de datos" },
  miami: { cold: { month: 0, min: 16.1 }, hot: { month: 7, max: 32.6 }, source: "NOAA, aeropuerto Miami International (USW00012839), a unos 13 km, con 25 de 30 años de datos" },
  "nueva-york": { cold: { month: 0, min: -2.3 }, hot: { month: 6, max: 29.4 }, source: "NOAA, Central Park (USW00094728), a unos 8 km, con 28 de 30 años de datos" },
  "san-francisco": { cold: { month: 0, min: 8.1 }, hot: { month: 8, max: 21.2 }, source: "NOAA, San Francisco Downtown (USW00023272), con 27 de 30 años de datos" },
  toronto: { cold: { month: 0, min: -6.7 }, hot: { month: 6, max: 27 }, source: "OMM, Toronto City (71508), con 29 de 30 años de datos" },
  uppsala: { cold: { month: 1, min: -5 }, hot: { month: 6, max: 23.6 }, source: "OMM, Uppsala (02462)" },
  zurich: { cold: { month: 0, min: -1.4 }, hot: { month: 6, max: 24.3 }, source: "OMM, Zürich-Fluntern (06660)" },
  turin: { cold: { month: 0, min: 0.9 }, hot: { month: 6, max: 29.8 }, source: "Arpa Piemonte, Torino (serie urbana Buon Pastore–Consolata): medias calculadas con sus datos diarios oficiales" },
  roskilde: { cold: { month: 1, min: -0.3 }, hot: { month: 6, max: 22.7 }, source: "DMI, Landbohøjskolen (06186), en Copenhague, a unos 30 km" },
  "ann-arbor": { cold: { month: 0, min: -8.8 }, hot: { month: 6, max: 28.7 }, source: "NOAA, Ann Arbor University of Michigan (USC00200230), a unos 7 km, con 28 de 30 años de datos" },
  asuncion: { cold: { month: 6, min: 12.9 }, hot: { month: 0, max: 34 }, source: "OMM, aeropuerto Silvio Pettirossi (86218), a unos 14 km" },
  austin: { cold: { month: 0, min: 5.4 }, hot: { month: 7, max: 36.6 }, source: "NOAA, Camp Mabry (USW00013958), a unos 6 km, con 29 de 30 años de datos" },
  basilea: { cold: { month: 0, min: -0.5 }, hot: { month: 6, max: 25.8 }, source: "OMM, Basel-Binningen (06601)" },
  berna: { cold: { month: 0, min: -2.9 }, hot: { month: 6, max: 24.6 }, source: "OMM, Bern-Zollikofen (06631)" },
  boston: { cold: { month: 0, min: -4.9 }, hot: { month: 6, max: 27.8 }, source: "NOAA, aeropuerto Logan International (USW00014739), con 27 de 30 años de datos" },
  bristol: { cold: { month: 1, min: 2.42 }, hot: { month: 6, max: 21.74 }, source: "Met Office, Filton, a unos 8 km" },
  "cartagena-de-indias": { cold: { month: 0, min: 24.03 }, hot: { month: 5, max: 32.33 }, source: "OMM, aeropuerto Rafael Núñez (14015080), a unos 6 km" },
  "cluj-napoca": { cold: { month: 0, min: -5.2 }, hot: { month: 7, max: 27 }, source: "OMM, Cluj-Napoca (15120)" },
  copenhague: { cold: { month: 1, min: -0.3 }, hot: { month: 6, max: 22.7 }, source: "DMI, Landbohøjskolen (06186)" },
  cusco: { cold: { month: 6, min: -1.3 }, hot: { month: 10, max: 22.2 }, source: "OMM, Granja Kcayra (SENAMHI 34001), a unos 11 km y unos 190 m más baja que la ciudad, con 28 de 30 años de datos" },
  florianopolis: { cold: { month: 6, min: 12.9 }, hot: { month: 1, max: 29.5 }, source: "INMET, Florianópolis (83897), en São José, a unos 7 km" },
  galway: { cold: { month: 0, min: 3.1 }, hot: { month: 6, max: 19.4 }, source: "Met Éireann, rejilla 1991–2020 (celda junto al centro, no una estación)" },
  gotemburgo: { cold: { month: 1, min: -1.6 }, hot: { month: 6, max: 22.4 }, source: "OMM, Göteborg A (02513)" },
  "la-valeta": { cold: { month: 1, min: 9.6 }, hot: { month: 7, max: 32 }, source: "Met Office de Malta, Luqa (16597), a unos 6 km" },
  lausana: { cold: { month: 0, min: 0.7 }, hot: { month: 6, max: 25 }, source: "OMM, Pully (06711)" },
  leeds: { cold: { month: 1, min: 1.24 }, hot: { month: 6, max: 21.45 }, source: "Met Office, Church Fenton, a unos 24 km, con años estimados (la estación cerró en 2013)" },
  liverpool: { cold: { month: 1, min: 2.7 }, hot: { month: 6, max: 20 }, source: "OMM, Crosby (03316), a unos 11 km" },
  lund: { cold: { month: 0, min: -1.2 }, hot: { month: 6, max: 23.2 }, source: "OMM, Lund (02631)" },
  malmo: { cold: { month: 0, min: -1 }, hot: { month: 6, max: 22.7 }, source: "OMM, Malmö A (02635), a unos 6 km" },
  manchester: { cold: { month: 1, min: 1.41 }, hot: { month: 6, max: 20.01 }, source: "Met Office, Rochdale, a unos 15 km" },
  medellin: { cold: { month: 9, min: 17.42 }, hot: { month: 7, max: 28.7 }, flat: true, source: "OMM, aeropuerto Olaya Herrera (27015330)" },
  monterrey: { cold: { month: 0, min: 10 }, hot: { month: 7, max: 36.1 }, source: "OMM, Monterrey (76393), con 29 de 30 años de datos" },
  nicosia: { cold: { month: 0, min: 5.7 }, hot: { month: 6, max: 37.5 }, source: "OMM, Athalassa (17607)" },
  ottawa: { cold: { month: 0, min: -14 }, hot: { month: 6, max: 26.7 }, source: "OMM, Ottawa CDA RCS (71063), con 29 de 30 años de datos" },
  pecs: { cold: { month: 0, min: -2.4 }, hot: { month: 6, max: 27.7 }, source: "OMM, Pécs-Pogány (12942), a unos 8 km" },
  poznan: { cold: { month: 0, min: -2.9 }, hot: { month: 6, max: 25.2 }, source: "OMM, Poznań-Ławica (12330), a unos 7 km" },
  quebec: { cold: { month: 0, min: -16.7 }, hot: { month: 6, max: 25 }, source: "ECCC, aeropuerto Jean Lesage (7016294), a unos 13 km, con 28 de 30 años de datos" },
  "san-diego": { cold: { month: 11, min: 9.9 }, hot: { month: 7, max: 25.2 }, source: "NOAA, aeropuerto Lindbergh Field (USW00023188), con 22 de 30 años de datos" },
  "san-jose-costa-rica": { cold: { month: 0, min: 15.6 }, hot: { month: 3, max: 31.5 }, source: "OMM, aeropuerto Tobías Bolaños (78764), en Pavas, a unos 6 km" },
  "santo-domingo": { cold: { month: 0, min: 21.2 }, hot: { month: 8, max: 32.4 }, source: "OMM, Santo Domingo (78486)" },
  "sao-paulo": { cold: { month: 6, min: 12.8 }, hot: { month: 1, max: 29 }, source: "INMET, Mirante de Santana (83781), a unos 6 km" },
  seattle: { cold: { month: 11, min: 2.8 }, hot: { month: 7, max: 25.3 }, source: "NOAA, aeropuerto Seattle-Tacoma (USW00024233), a unos 18 km, con 25 de 30 años de datos" },
  split: { cold: { month: 0, min: 5.9 }, hot: { month: 6, max: 31 }, source: "OMM, Split-Marjan (14445)" },
  turku: { cold: { month: 1, min: -7.1 }, hot: { month: 6, max: 22.6 }, source: "OMM, aeropuerto de Turku (02972), a unos 7 km" },
  urbino: { cold: { month: 0, min: 2.39 }, hot: { month: 6, max: 29.39 }, source: "OMM, Frontone (16179), a unos 25 km, con 29 de 30 años de datos" },
  vancouver: { cold: { month: 11, min: 3.2 }, hot: { month: 6, max: 23 }, source: "ECCC, Vancouver Harbour (1108446), con 28 de 30 años de datos" },
  washington: { cold: { month: 0, min: -1.1 }, hot: { month: 6, max: 32 }, source: "NOAA, aeropuerto Reagan National (USW00013743), a unos 7 km, con 25 de 30 años de datos" },
  kleve: { cold: { month: 0, min: 0.34, low: -7.44 }, hot: { month: 6, max: 24.1, high: 32.47 }, source: "DWD, Kleve (02629): medias calculadas con sus datos diarios oficiales, con 28 de 30 años de datos", daysBy: "DWD" },
  aarhus: { cold: { month: 1, min: -0.93, low: -9.02 }, hot: { month: 7, max: 21.47, high: 27.28 }, source: "DMI, aeropuerto de Aarhus en Tirstrup (06070), a unos 31 km: medias calculadas con sus observaciones oficiales, con 25 de 30 años de datos", daysBy: "DMI" },
  odense: { cold: { month: 1, min: -0.57, low: -7.33 }, hot: { month: 6, max: 22.07, high: 28.21 }, source: "DMI, aeropuerto H. C. Andersen (06120), a unos 9 km: medias calculadas con sus observaciones oficiales, con 24 de 30 años de datos", daysBy: "DMI" },
  salonica: { cold: { month: 0, min: 0.76 }, hot: { month: 6, max: 30.99 }, source: "Copernicus, reanálisis ERA5-Land (celda a 7 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  napoles: { cold: { month: 1, min: 5.7 }, hot: { month: 7, max: 29.49 }, source: "Copernicus, reanálisis ERA5-Land (celda a 7 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  catania: { cold: { month: 1, min: 7.49 }, hot: { month: 7, max: 32.18 }, source: "Copernicus, reanálisis ERA5-Land (celda a 1 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  cosenza: { cold: { month: 1, min: 3.76 }, hot: { month: 7, max: 29.05 }, source: "Copernicus, reanálisis ERA5-Land (celda a 22 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  salerno: { cold: { month: 1, min: 5.8 }, hot: { month: 7, max: 27.66 }, source: "Copernicus, reanálisis ERA5-Land (celda a 3 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  tetovo: { cold: { month: 0, min: -4.4 }, hot: { month: 7, max: 27.98 }, source: "Copernicus, reanálisis ERA5-Land (celda a 11 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  benevento: { cold: { month: 1, min: 2.58 }, hot: { month: 7, max: 29.81 }, source: "Copernicus, reanálisis ERA5-Land (celda a 4 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  puebla: { cold: { month: 0, min: 7.24 }, hot: { month: 3, max: 25.64 }, source: "Copernicus, reanálisis ERA5-Land (celda a 4 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  abiyan: { cold: { month: 7, min: 22.47 }, hot: { month: 2, max: 30.09 }, source: "Copernicus, reanálisis ERA5-Land (celda a 5 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  tegucigalpa: { cold: { month: 0, min: 14.46 }, hot: { month: 3, max: 29.03 }, source: "Copernicus, reanálisis ERA5-Land (celda a 4 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  "ciudad-de-panama": { cold: { month: 9, min: 23.55 }, hot: { month: 2, max: 30.1 }, source: "Copernicus, reanálisis ERA5-Land (celda a 9 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  "rio-de-janeiro": { cold: { month: 6, min: 16.39 }, hot: { month: 1, max: 30.96 }, source: "Copernicus, reanálisis ERA5-Land (celda a 9 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  "la-paz": { cold: { month: 6, min: 1.11 }, hot: { month: 10, max: 16.16 }, source: "Copernicus, reanálisis ERA5-Land (celda a 12 km del centro): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: true },
  trento: { cold: { month: 0, min: -1.55 }, hot: { month: 6, max: 26.35 }, source: "Copernicus, reanálisis ERA5-Land (celda a 4 km del centro, corregida por altitud): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: "aproximada" },
  cali: { cold: { month: 7, min: 18.46 }, hot: { month: 7, max: 31.12 }, flat: true, source: "OMM, aeropuerto Alfonso Bonilla Aragón (IDEAM 26075040), en Palmira, a unos 20 km" },
  genova: { cold: { month: 1, min: 6.02 }, hot: { month: 7, max: 26.55 }, source: "Copernicus, reanálisis ERA5-Land (celda a 14 km del centro, corregida por altitud): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: "aproximada" },
  quito: { cold: { month: 7, min: 8.92 }, hot: { month: 7, max: 17.51 }, flat: true, source: "Copernicus, reanálisis ERA5-Land (celda a 4 km del centro, corregida por altitud): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: "aproximada" },
  bilbao: { cold: { month: 1, min: 5.1 }, hot: { month: 7, max: 26.4 }, source: "AEMET, Bilbao Aeropuerto (8025), normales 1991–2020 de la OMM" },
  salamanca: { cold: { month: 1, min: -1.3 }, hot: { month: 6, max: 31 }, source: "AEMET, Salamanca-Matacán (8202), normales 1991–2020 de la OMM" },
  madrid: { cold: { month: 0, min: 3 }, hot: { month: 6, max: 33.3 }, source: "AEMET, Madrid-Retiro (8222), normales 1991–2020 de la OMM" },
  barcelona: { cold: { month: 0, min: 6.2 }, hot: { month: 7, max: 29.7 }, source: "AEMET, Barcelona Aeropuerto (08181), normales 1991–2020 de la OMM" },
  palma: { cold: { month: 1, min: 8.7 }, hot: { month: 7, max: 30.4 }, source: "AEMET, Palma-Puerto (8301), normales 1991–2020 de la OMM" },
  "san-sebastian": { cold: { month: 1, min: 5.8 }, hot: { month: 7, max: 22.9 }, source: "AEMET, San Sebastián-Igueldo (8027), normales 1991–2020 de la OMM" },
  burgos: { cold: { month: 1, min: -0.7 }, hot: { month: 7, max: 27.9 }, source: "AEMET, Burgos-Villafría (8075), normales 1991–2020 de la OMM" },
  caceres: { cold: { month: 0, min: 3.8 }, hot: { month: 6, max: 34.1 }, source: "AEMET, Cáceres (8261), normales 1991–2020 de la OMM" },
  ubeda: { cold: { month: 0, min: 4.26 }, hot: { month: 6, max: 33.57 }, source: "RAIF (Junta de Andalucía), Bedmar-Garcíez (JA004), a unos 22 km: medias calculadas por MAbroad con los datos diarios (CC BY 4.0)", period: "2002–2015", shortSeries: true },
  zamora: { cold: { month: 1, min: 1.6 }, hot: { month: 6, max: 31.5 }, source: "AEMET, Zamora (8130), normales 1991–2020 de la OMM" },
  girona: { cold: { month: 0, min: 0.9 }, hot: { month: 7, max: 31.3 }, source: "AEMET, Girona-Costa Brava (08184), a unos 12 km, normales 1991–2020 de la OMM" },
  bejar: { cold: { month: 0, min: 0.98 }, hot: { month: 6, max: 27.87 }, source: "Copernicus, reanálisis ERA5-Land (celda a 3 km del centro, corregida por altitud): medias calculadas por MAbroad. Contains modified Copernicus Climate Change Service information 2026", reanalysis: "aproximada" },
};
