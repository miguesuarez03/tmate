import { useState, useId, useMemo, useEffect, useRef } from "react";
import Flag from "../components/Flag";
import SearchableInput from "../components/SearchableInput";
import Link from "../components/Link";
import { Navbar, Footer, SectionLabel } from "../components/Layout";
import JourneySteps from "../components/JourneySteps";
import { IconCorazonInclusion, IconAccesibilidad, IconHoja, IconBombilla, IconGrafica, IconPin, IconTarjeta, IconLibros, IconEdificio, IconUniversidad, IconCasa, IconComida, IconTransporte, IconFiesta, IconBeca, IconAlerta, IconCheck, IconViajes } from "../components/icons";
import { useSEO } from "../hooks/useSEO";
import { useCityDetails } from "../hooks/useCityDetail";
import { BECA_JSON_LD } from "../lib/seo";
import { BECA_FAQS } from "../data/faqs";
import { CITY_COORDS, haversineDistanceKm, distanceToRange, geocodeCity } from "../lib/cityCoords";
import { getAllCities, parseMinCost, parseMaxCost, isErasmusEligible, getErasmusTransition, getStateCountry, getOfficialTransport } from "../lib/cities";
import { GROUP1, GROUP2, GROUP3, JOINED_2027, SEPIE_NAMES, SEPIE_MIN_MONTHLY, REGIONAL_AIDS } from "../data/becaGroups";
import { useUniversity } from "../hooks/useUniversity";
import { useSessionState } from "../hooks/useSessionMemory";
import UniversityInvite from "../components/university/UniversityInvite";
import UniversityBanner from "../components/university/UniversityBanner";
import uniStyles from "../components/university/University.module.css";

// Índice ligero de ciudades (ver lib/cities.js).
const ALL_CITIES = getAllCities();

/* ─── CIUDADES DE ORIGEN (España + principales europeas) ─────────────────── */
const ORIGIN_CITIES = [
  { value: "sevilla", label: "Sevilla", sublabel: "España", emoji: "🇪🇸" },
  { value: "madrid", label: "Madrid", sublabel: "España", emoji: "🇪🇸" },
  { value: "barcelona", label: "Barcelona", sublabel: "España", emoji: "🇪🇸" },
  { value: "valencia", label: "Valencia", sublabel: "España", emoji: "🇪🇸" },
  { value: "bilbao", label: "Bilbao", sublabel: "España", emoji: "🇪🇸" },
  { value: "granada", label: "Granada", sublabel: "España", emoji: "🇪🇸" },
  { value: "malaga", label: "Málaga", sublabel: "España", emoji: "🇪🇸" },
  { value: "zaragoza", label: "Zaragoza", sublabel: "España", emoji: "🇪🇸" },
  { value: "murcia", label: "Murcia", sublabel: "España", emoji: "🇪🇸" },
  { value: "alicante", label: "Alicante", sublabel: "España", emoji: "🇪🇸" },
  { value: "cordoba", label: "Córdoba", sublabel: "España", emoji: "🇪🇸" },
  { value: "valladolid", label: "Valladolid", sublabel: "España", emoji: "🇪🇸" },
  { value: "salamanca", label: "Salamanca", sublabel: "España", emoji: "🇪🇸" },
  { value: "santander", label: "Santander", sublabel: "España", emoji: "🇪🇸" },
  { value: "pamplona", label: "Pamplona", sublabel: "España", emoji: "🇪🇸" },
  { value: "cadiz", label: "Cádiz", sublabel: "España", emoji: "🇪🇸" },
  { value: "jerez", label: "Jerez de la Frontera", sublabel: "España", emoji: "🇪🇸" },
  { value: "huelva", label: "Huelva", sublabel: "España", emoji: "🇪🇸" },
  { value: "almeria", label: "Almería", sublabel: "España", emoji: "🇪🇸" },
  { value: "oviedo", label: "Oviedo", sublabel: "España", emoji: "🇪🇸" },
  { value: "gijon", label: "Gijón", sublabel: "España", emoji: "🇪🇸" },
  { value: "coruña", label: "A Coruña", sublabel: "España", emoji: "🇪🇸" },
  { value: "vigo", label: "Vigo", sublabel: "España", emoji: "🇪🇸" },
];

/* ─── DATA ──────────────────────────────────────────────────────────────── */

// Grupos de países, importes base (mínimos del SEPIE) y nombres de sus tablas:
// src/data/becaGroups.js (fuente única; también la usa «Te faltan ~X €/mes
// tras la beca» de la ficha y el comparador).

// Convocatorias que se explican en la página (importes idénticos en las dos).
const SEPIE_2026 = "https://www.sepie.es/doc/convocatoria/2026/infofinanciacioneplus2026.pdf";
const SEPIE_2027 = "https://www.sepie.es/doc/convocatoria/2027/info_financiacion_eplus27_v1.pdf";
const GUIDE_2027_TRAVEL = "https://erasmus-plus.ec.europa.eu/sites/default/files/2026-11/programme-guide-erasmus-27_es.pdf#page=86";

/**
 * El país con el que se busca en las tablas del SEPIE:
 * «Escocia (Reino Unido)» → «Reino Unido», «República Checa» → «Chequia».
 */
function programCountry(country) {
  const state = getStateCountry(country);
  return SEPIE_NAMES[state] ?? state;
}

// Ayuda de viaje (Guía del Programa Erasmus+): la misma tabla en las convocatorias
// 2026 y 2027. Comprobada el 24-12-2026 en la Guía 2027 (GUIDE_2027_TRAVEL).
const TRAVEL_AID = [
  { range: "10 – 99 km",      standard: 28,   eco: 56   },
  { range: "100 – 499 km",    standard: 211,  eco: 285  },
  { range: "500 – 1.999 km",  standard: 309,  eco: 417  },
  { range: "2.000 – 2.999 km",standard: 395,  eco: 535  },
  { range: "3.000 – 3.999 km",standard: 580,  eco: 785  },
  { range: "4.000 – 7.999 km",standard: 1188, eco: 1188 },
  { range: "8.000 km o más",  standard: 1735, eco: 1735 },
];

// Approximate distance from Spain to typical destinations (for calculator guidance)
const COUNTRY_DISTANCE = {
  "Alemania": "500 – 1.999 km", "Austria": "500 – 1.999 km",
  "Bélgica": "500 – 1.999 km", "Dinamarca": "500 – 1.999 km",
  "Finlandia": "2.000 – 2.999 km", "Francia": "100 – 499 km",
  "Irlanda": "500 – 1.999 km", "Islandia": "2.000 – 2.999 km",
  "Italia": "500 – 1.999 km", "Liechtenstein": "500 – 1.999 km",
  "Luxemburgo": "500 – 1.999 km", "Noruega": "2.000 – 2.999 km",
  "Países Bajos": "500 – 1.999 km", "Suecia": "2.000 – 2.999 km",
  "Chipre": "2.000 – 2.999 km", "Chequia": "500 – 1.999 km",
  "Eslovaquia": "500 – 1.999 km", "Eslovenia": "500 – 1.999 km",
  "España": "100 – 499 km", "Estonia": "2.000 – 2.999 km",
  "Grecia": "500 – 1.999 km", "Letonia": "2.000 – 2.999 km",
  "Malta": "500 – 1.999 km", "Portugal": "100 – 499 km",
  "Bulgaria": "2.000 – 2.999 km", "Croacia": "500 – 1.999 km",
  "Hungría": "500 – 1.999 km", "Lituania": "2.000 – 2.999 km",
  "Macedonia del Norte": "500 – 1.999 km", "Polonia": "500 – 1.999 km",
  "Rumanía": "2.000 – 2.999 km", "Serbia": "500 – 1.999 km",
  "Turquía": "2.000 – 2.999 km",
  "Reino Unido": "500 – 1.999 km", "Suiza": "500 – 1.999 km",
};

// Iconos para las subcategorías de coste de vida (mismas etiquetas que
// usa CityDetailPage/InsightDashboard bajo la categoría "coste").
const EXPENSE_ICONS = {
  "Alojamiento": IconCasa,
  "Comida y supermercados": IconComida,
  "Transporte": IconTransporte,
  "Ocio y gastos diarios": IconFiesta,
};

const COMPAT_BECAS = [
  { Icon: IconLibros, name: "Beca MEC", desc: "Compatible: puedes cobrar ambas. Y si tienes la beca general del Ministerio, cuentas como estudiante con menos oportunidades (+250 €/mes)." },
  { Icon: IconEdificio, name: "Ayudas autonómicas", desc: "Andalucía, Madrid, Cataluña y otras CCAA ofrecen complementos propios." },
  { Icon: IconUniversidad, name: "Becas de tu universidad", desc: "Muchas universidades tienen sus propios fondos de movilidad." },
  { Icon: IconEdificio, name: "Becas privadas", desc: "Ejemplo: Banco Santander u otras entidades privadas." },
];

const CCAA_LIST = [
  "Andalucía", "Comunidad de Madrid", "Cataluña", "Comunidad Valenciana",
  "País Vasco", "Galicia", "Castilla y León", "Aragón",
  "Región de Murcia", "Extremadura", "Castilla-La Mancha", "Canarias", "Baleares",
];

// Las preguntas frecuentes viven en src/data/faqs.js (BECA_FAQS): de ahí
// salen el texto visible y el JSON-LD FAQPage.

/* ─── CALCULATOR ─────────────────────────────────────────────────────────── */

function Calculator() {
  const [months, setMonths] = useState(5);
  const monthsText = months === 1 ? "1 mes" : `${months} meses`;
  const [menosOport, setMenosOport] = useState(false);
  const [distanceRange, setDistanceRange] = useState("500 – 1.999 km");
  const [eco, setEco] = useState(false);
  const [mec, setMec] = useState(false);
  const [aut, setAut] = useState(false);
  const [autAmount, setAutAmount] = useState(150);

  // Calculadora de distancia — ahora al principio
  // Origen y destino se mantienen durante la sesión (el campus, con tu universidad).
  const [originCity, setOriginCity] = useSessionState("beca:origen", "");
  const [destinationSlug, setDestinationSlug] = useSessionState("beca:destino", "");
  const [calcStatus, setCalcStatus] = useState("idle");
  const [calcError, setCalcError] = useState("");
  const [calcKm, setCalcKm] = useState(null);
  const calcRequest = useRef(0); // invalida respuestas de geocodificación obsoletas

  // Modo «Mi universidad»: el origen es la ciudad del campus elegido (se
  // guarda; sin elegir, no se marca ninguno) y el destino, entre tus convenios
  // («Ver todos los destinos» en el aviso quita el filtro).
  const uni = useUniversity();
  const destinationOptions = useMemo(
    () => ALL_CITIES.filter((c) => isErasmusEligible(c) && uni.isIncluded(c.slug))
      .map((c) => ({ value: c.slug, label: c.name, sublabel: c.country, emoji: c.emoji })),
    [uni]
  );
  // Ayudas autonómicas de la comunidad de tu universidad (REGIONAL_AIDS).
  const regionalAids = uni.entry
    ? REGIONAL_AIDS.filter((a) => a.region === uni.entry.region).map((a) => ({ ...a, applies: !a.onlyPublic || uni.entry.ownership === "public" }))
    : [];
  // Campus guardado de otra visita: rellena el origen si aún está vacío.
  useEffect(() => {
    // Funcional: si el origen se acaba de recuperar de la sesión, manda ese.
    if (uni.campus) setOriginCity((prev) => prev || uni.campus.origin);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uni.campus]);
  // Si al cambiar de universidad o de grado el destino elegido deja de ser
  // tuyo, se quita (y el resultado de la distancia con él).
  // Destino recuperado de la sesión (respuesta de otra visita): si ya no es
  // un destino de la calculadora, se descarta; si vale, se aplica la banda de
  // distancia de su país, como al elegirlo (antes se quedaba la de por defecto).
  const restoredDestination = useRef(true);
  useEffect(() => {
    if (!destinationSlug || !restoredDestination.current) return;
    restoredDestination.current = false;
    const city = ALL_CITIES.find((c) => c.slug === destinationSlug);
    if (!city || !isErasmusEligible(city)) {
      setDestinationSlug("");
      return;
    }
    const sepie = programCountry(city.country);
    if (COUNTRY_DISTANCE[sepie]) setDistanceRange(COUNTRY_DISTANCE[sepie]);
  }, [destinationSlug, setDestinationSlug]);
  useEffect(() => {
    if (destinationSlug && !uni.isIncluded(destinationSlug)) {
      calcRequest.current += 1;
      setDestinationSlug("");
      setCalcStatus("idle");
      setCalcKm(null);
    }
    // También con destinationSlug: el recuperado de la sesión llega después
    // y puede no ser de tus convenios (cambiaste de universidad en otra página).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uni, destinationSlug]);

  // País se deduce de la ciudad de destino seleccionada
  const destCity = ALL_CITIES.find(c => c.slug === destinationSlug);
  const country = destCity?.country || "";
  // El mismo país, con el nombre de las tablas del SEPIE (grupos y distancias).
  const sepieCountry = country ? programCountry(country) : "";

  const handleDestinationChange = (slug) => {
    calcRequest.current += 1;
    setDestinationSlug(slug);
    setCalcStatus("idle");
    setCalcKm(null);
    const city = ALL_CITIES.find(c => c.slug === slug);
    const sepie = city?.country ? programCountry(city.country) : "";
    if (sepie && COUNTRY_DISTANCE[sepie]) {
      setDistanceRange(COUNTRY_DISTANCE[sepie]);
    }
  };

  const handleCalcDistance = async () => {
    if (!originCity.trim() || !destinationSlug) return;
    // Si mientras se geocodifica cambia el origen, el destino o tu
    // universidad, esta respuesta ya no vale y se descarta.
    const request = ++calcRequest.current;
    setCalcStatus("loading");
    setCalcError("");
    try {
      const destCoords = CITY_COORDS[destinationSlug];
      if (!destCoords) throw new Error("No tenemos coordenadas de esa ciudad de destino todavía.");
      const { coords: originCoords } = await geocodeCity(originCity);
      if (request !== calcRequest.current) return;
      const km = haversineDistanceKm(originCoords, destCoords);
      const range = distanceToRange(km);
      setCalcKm(Math.round(km));
      setDistanceRange(range);
      setCalcStatus("done");
    } catch (err) {
      if (request !== calcRequest.current) return;
      setCalcError(err.message || "Algo ha fallado calculando la distancia. Inténtalo de nuevo.");
      setCalcStatus("error");
    }
  };

  const group = GROUP1.includes(sepieCountry) ? 1 : GROUP2.includes(sepieCountry) ? 2 : GROUP3.includes(sepieCountry) ? 3 : null;
  // Reino Unido y Suiza: Erasmus+ en el curso 2027-28; antes, no asociados.
  const transition = destCity ? getErasmusTransition(destCity) : null;
  // «Mi universidad»: si allí solo hay convenio bilateral, no se calcula beca.
  const bilateral = Boolean(destCity) && isErasmusEligible(destCity) && uni.bilateralOnly(destCity.slug);
  const baseRate = group ? SEPIE_MIN_MONTHLY[group] : null;
  const complemento = menosOport ? 250 : 0;
  const monthly = baseRate !== null ? baseRate + complemento : null;
  const erasmusTotal = monthly !== null ? monthly * months : null;

  const travelRow = TRAVEL_AID.find(r => r.range === distanceRange) || TRAVEL_AID[2];
  const travelBonus = eco ? travelRow.eco : travelRow.standard;

  // Días de viaje: apoyo individual adicional para cubrir los días de
  // desplazamiento (ida y vuelta), fuera de los meses de estancia.
  // No ecológico: hasta 2 días · Ecológico: hasta 6 días.
  // Se calcula dividiendo la ayuda mensual base entre 30 días.
  const travelDays = eco ? 6 : 2;
  const travelDaysAmount = baseRate !== null ? Math.round((baseRate / 30) * travelDays) : 0;

  const mecEstimate = mec ? 600 : 0;
  const autEstimate = aut ? autAmount * months : 0;

  const total = erasmusTotal !== null ? erasmusTotal + travelBonus + travelDaysAmount + mecEstimate + autEstimate : null;

  // ── Coste de vida y aportación del estudiante ──────────────────────────
  // El total (rango) de costDetail es el dato investigado y ya usado en
  // toda la app. El reparto por categoría se calcula a partir del peso
  // relativo de las subcategorías de coste (mismas que en la ficha de
  // ciudad) — es una estimación, no un dato investigado categoría a
  // categoría, y así se explica en el propio texto.
  const costMin = destCity ? parseMinCost(destCity.costDetail) : 0;
  const costMax = destCity ? parseMaxCost(destCity.costDetail) : 0;
  const costMid = destCity ? Math.round((costMin + costMax) / 2) : 0;

  // El desglose está en la ficha completa de la ciudad, que se pide al
  // elegir destino (un chunk pequeño); hasta que llega, no se enseña.
  const destDetail = useCityDetails(destCity ? [destCity.slug] : [])[destCity?.slug];
  const costeSubcats = destDetail?.insights.scores.find((s) => s.id === "coste")?.subcategories || [];

  // Transporte con precio oficial (Alemania: el Deutschland-Ticket): esa
  // partida es fija y el resto del total se reparte entre las demás.
  // El precio depende de la fecha: se lee tras montar, no en el primer render.
  const [today, setToday] = useState(null);
  useEffect(() => setToday(new Date()), []);
  const officialTransport = getOfficialTransport(destCity, today);
  const isTransport = (s) => /transporte/i.test(s.label);
  const expenseBreakdown = costeSubcats.length
    ? (() => {
        const fixed = officialTransport && costeSubcats.some(isTransport) ? officialTransport.amount : 0;
        const rest = costeSubcats.filter((s) => !(fixed && isTransport(s)));
        const weights = rest.map((s) => (10 - s.score) + 1);
        const sumW = weights.reduce((a, b) => a + b, 0);
        return costeSubcats.map((s) => {
          if (fixed && isTransport(s)) {
            return { label: s.label, desc: officialTransport.desc, amount: fixed, source: officialTransport.source, sourceLabel: officialTransport.sourceLabel };
          }
          const i = rest.indexOf(s);
          return { label: s.label, desc: s.desc, amount: Math.round((weights[i] / sumW) * Math.max(0, costMid - fixed)) };
        });
      })()
    : [];

  const mecMonthly = mec ? Math.round(mecEstimate / months) : 0;
  const monthlyIncome = (monthly || 0) + (aut ? autAmount : 0) + mecMonthly;
  const gap = costMid - monthlyIncome;

  return (
    <div className="beca-calc">
      <h2 className="beca-calc__title" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <IconGrafica size={32} /> Calcula cuánto podrías cobrar
      </h2>
      <p className="beca-calc__subtitle">Estimación orientativa — las cuantías exactas las confirma tu universidad</p>

      {/* Modo «Mi universidad»: invitación, o campus (origen) + tus destinos. */}
      <UniversityInvite className="beca-calc__uni-invite" />
      {uni.entry?.campuses?.length > 0 && (
        <div className={uniStyles.campus} role="group" aria-labelledby="beca-campus-label">
          <span id="beca-campus-label" className={uniStyles.campusLabel}>Tu campus de {uni.entry.shortName}:</span>
          {uni.entry.campuses.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`filter-pill${uni.campusId === c.id ? " filter-pill--active" : ""}`}
              aria-pressed={uni.campusId === c.id}
              onClick={() => {
                uni.setCampus(c.id);
                calcRequest.current += 1;
                setOriginCity(c.origin);
                setCalcStatus("idle");
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}
      <UniversityBanner count={destinationOptions.length} />

      <div className="beca-calc__grid">
        {/* Left: inputs */}
        <div className="beca-calc__inputs">

          {/* PRIMERO: selección de ciudades */}
          <div className="beca-calc__field beca-calc__field--highlight">
            <span className="beca-calc__label" style={{ display: "flex", alignItems: "center", gap: 6 }}><IconPin size={18} /> De dónde sales → adónde vas</span>
            <div className="beca-distance-calc">
              <div className="beca-distance-calc__row">
                <SearchableInput
                  value={originCity}
                  onChange={(v) => { calcRequest.current += 1; setOriginCity(v); setCalcStatus("idle"); }}
                  onSelect={(opt) => { calcRequest.current += 1; setOriginCity(opt.label); setCalcStatus("idle"); }}
                  options={ORIGIN_CITIES}
                  placeholder="Ciudad de origen (ej. Sevilla)"
                  inputProps={{ "aria-label": "Ciudad de origen" }}
                />
                <SearchableInput
                  value={destCity?.name || ""}
                  // Si escribes otra cosa, el destino de antes deja de valer:
                  // se quita para que el cálculo no siga con una ciudad que
                  // ya no aparece en el campo.
                  onChange={(text) => { if (destCity && text !== destCity.name) handleDestinationChange(""); }}
                  onSelect={(opt) => handleDestinationChange(opt.value)}
                  options={destinationOptions}
                  placeholder="Ciudad de destino…"
                  inputProps={{ "aria-label": "Ciudad de destino" }}
                />
              </div>

              {/* País detectado automáticamente */}
              {destCity && (
                <div className="beca-country-detected">
                  <span className="beca-country-detected__flag"><Flag emoji={destCity.emoji} /></span>
                  <span>
                    País detectado: <strong>{country}</strong>
                    {group && (
                      <span className="beca-country-group">
                        {" "}· Grupo {group} — desde {baseRate}€/mes{groupIsEstimate && ` (${ESTIMATE_NOTE})`}
                      </span>
                    )}
                  </span>
                </div>
              )}

              <button
                type="button"
                className="beca-distance-calc__btn"
                onClick={handleCalcDistance}
                disabled={!originCity.trim() || !destinationSlug || calcStatus === "loading"}
              >
                {calcStatus === "loading" ? "Calculando…" : (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><IconPin size={16} /> Calcular distancia</span>
                )}
              </button>

              {calcStatus === "done" && calcKm != null && (
                <p className="beca-distance-calc__result" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <IconCheck size={18} /> <strong>{calcKm.toLocaleString("es-ES")} km</strong> → banda <strong>{distanceRange}</strong> aplicada automáticamente.
                </p>
              )}
              {calcStatus === "error" && (
                <p className="beca-distance-calc__error" style={{ display: "flex", alignItems: "center", gap: 6 }}><IconAlerta size={18} /> {calcError}</p>
              )}
              {/* Atribución que piden las condiciones de uso de Nominatim y la licencia ODbL */}
              <p className="beca-distance-calc__attribution">
                Ubicación de tu ciudad de origen: búsqueda con{" "}
                <a href="https://nominatim.org/" target="_blank" rel="noopener noreferrer">Nominatim</a>. Datos ©{" "}
                <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">colaboradores de OpenStreetMap</a>,
                licencia ODbL.
              </p>
            </div>
          </div>

          <div className="beca-calc__field">
            <label className="beca-calc__label" htmlFor="beca-meses">Duración de la estancia</label>
            <div className="beca-calc__slider-row">
              <input
                id="beca-meses" type="range" min={1} max={12} value={months}
                aria-valuetext={monthsText}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="beca-calc__slider"
              />
              <span className="beca-calc__slider-val">{monthsText}</span>
            </div>
          </div>

          <div className="beca-calc__field">
            <label className="beca-calc__label" htmlFor="beca-distancia" style={{ display: "flex", alignItems: "center", gap: 6 }}><IconViajes size={18} /> Ayuda de viaje — banda de distancia</label>
            <select
              id="beca-distancia"
              className="beca-calc__select"
              value={distanceRange}
              onChange={(e) => setDistanceRange(e.target.value)}
            >
              {TRAVEL_AID.map(r => (
                <option key={r.range} value={r.range}>
                  {r.range} — {eco ? r.eco : r.standard}€
                </option>
              ))}
            </select>
            <p className="beca-distance-calc__hint" style={{ marginTop: 4 }}>
              Usa la calculadora de arriba para que se rellene sola, o elige manualmente.
            </p>
            <label className="beca-calc__check" style={{ marginTop: 8 }}>
              <input type="checkbox" checked={eco} onChange={(e) => setEco(e.target.checked)} />
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><IconHoja size={18} /> Viaje ecológico (tren/bus/coche compartido) — importes más altos</span>
            </label>
            <p className="beca-distance-calc__hint" style={{ marginTop: 4 }}>
              El viaje ecológico también da derecho a más días de "apoyo individual" adicional para cubrir el trayecto (6 días en vez de 2).
            </p>
          </div>

          <div className="beca-calc__field">
            <span className="beca-calc__label">Otros complementos</span>
            <div className="beca-calc__checks">
              <label className="beca-calc__check">
                <input type="checkbox" checked={menosOport} onChange={(e) => setMenosOport(e.target.checked)} />
                <span>Complemento de menos oportunidades (+250€/mes)</span>
              </label>
              <label className="beca-calc__check">
                <input type="checkbox" checked={mec} onChange={(e) => setMec(e.target.checked)} />
                <span>Beca del Ministerio (ejemplo: ~600 €/año; la tuya depende de tu renta)</span>
              </label>
              <label className="beca-calc__check">
                <input type="checkbox" checked={aut} onChange={(e) => setAut(e.target.checked)} />
                <span>Ayuda autonómica</span>
              </label>
              {aut && (
                <div className="beca-calc__sub-field">
                  <label className="beca-calc__label" htmlFor="beca-autonomica">¿Cuánto al mes?</label>
                  <div className="beca-calc__slider-row">
                    <input
                      id="beca-autonomica" type="range" min={50} max={500} step={10} value={autAmount}
                      onChange={(e) => setAutAmount(Number(e.target.value))}
                      className="beca-calc__slider"
                    />
                    <span className="beca-calc__slider-val">{autAmount}€</span>
                  </div>
                </div>
              )}
              {/* Modo «Mi universidad»: ayudas de la comunidad de tu universidad.
                  Si no te corresponden (p. ej. solo públicas), en gris y tachadas. */}
              {regionalAids.map((a) => {
                // Grupo de la orden autonómica (no el del SEPIE) según el país de destino.
                const destCountry = country ? getStateCountry(country) : "";
                const aidGroup = Object.keys(a.groups).find((g) => a.groups[g].includes(destCountry)) ?? null;
                const amount = aidGroup ? `${a.base[aidGroup]} €/mes` : `${Math.min(...Object.values(a.base))}–${Math.max(...Object.values(a.base))} €/mes`;
                return (
                  <div key={a.id} className={`beca-regional${a.applies ? "" : " beca-regional--off"}`}>
                    <p className="beca-regional__name">{a.name}</p>
                    <p className="beca-regional__amount">
                      {a.applies ? amount : <s>{amount}</s>}
                      <span> · ayuda base{aidGroup ? `, grupo ${aidGroup} de la Junta` : ""}, hasta {a.maxMonths} meses, curso {a.course}</span>
                    </p>
                    {!a.applies && <p className="beca-regional__why">No aplica a {uni.entry.shortName}: {a.notApplicable}.</p>}
                    <a className="beca-regional__src" href={a.url} target="_blank" rel="noopener noreferrer">Fuente: {a.source} ↗</a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: result */}
        <div className="beca-calc__result">
          <div className="beca-calc__result-card">
            {!destCity ? (
              <p className="beca-calc__result-placeholder">
                Selecciona tu ciudad de destino para ver la estimación.
              </p>
            ) : !isErasmusEligible(destCity) ? (
              <p className="beca-calc__result-placeholder" style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
                <IconAlerta size={18} /> {destCity.name} no es un destino Erasmus+ estándar, así que esta calculadora no aplica. La financiación depende del convenio de tu universidad (algunas usan fondos Erasmus+ para países no asociados) — consulta con tu oficina de relaciones internacionales.
              </p>
            ) : bilateral ? (
              <p className="beca-calc__result-placeholder" style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
                <IconAlerta size={18} /> <span>En {uni.entry.shortName}, {destCity.name} es un convenio bilateral, no una plaza Erasmus+: no cuentes con la beca Erasmus+ y pregunta en tu {uni.entry.official.office} qué ayudas hay.</span>
              </p>
            ) : (
              <>
                <div className="beca-calc__result-group">
                  <span className="beca-calc__result-label">Destino</span>
                  <span className="beca-calc__result-val"><Flag emoji={destCity.emoji} /> {destCity.name} — {country} (Grupo {group})</span>
                </div>
                <div className="beca-calc__result-group">
                  <span className="beca-calc__result-label">Erasmus base ({monthsText})</span>
                  <span className="beca-calc__result-val">{baseRate}€ × {months} = <strong>{baseRate * months}€</strong></span>
                </div>
                {menosOport && (
                  <div className="beca-calc__result-group">
                    <span className="beca-calc__result-label">Complemento menos oportunidades</span>
                    <span className="beca-calc__result-val">+250€ × {months} = <strong>+{250 * months}€</strong></span>
                  </div>
                )}
                <div className="beca-calc__result-group">
                  <span className="beca-calc__result-label">Ayuda de viaje ({distanceRange}){eco ? " 🌿" : ""}</span>
                  <span className="beca-calc__result-val"><strong>+{travelBonus}€</strong> (pago único)</span>
                </div>
                <div className="beca-calc__result-group">
                  <span className="beca-calc__result-label">Días de viaje ({travelDays} días, ida y vuelta){eco ? " 🌿" : ""}</span>
                  <span className="beca-calc__result-val"><strong>+{travelDaysAmount}€</strong> (pago único)</span>
                </div>
                {mec && (
                  <div className="beca-calc__result-group">
                    <span className="beca-calc__result-label">Beca MEC</span>
                    <span className="beca-calc__result-val"><strong>+~600€</strong> (ejemplo anual)</span>
                  </div>
                )}
                {aut && (
                  <div className="beca-calc__result-group">
                    <span className="beca-calc__result-label">Ayuda autonómica</span>
                    <span className="beca-calc__result-val">{autAmount}€ × {months} = <strong>+{autEstimate}€</strong></span>
                  </div>
                )}
                <div className="beca-calc__divider" />
                <div className="beca-calc__total">
                  <span className="beca-calc__total-label">Total estimado</span>
                  <span className="beca-calc__total-val">{total.toLocaleString("es-ES")}€</span>
                  <span className="beca-calc__total-monthly">({Math.round(total / months).toLocaleString("es-ES")}€/mes de media)</span>
                </div>
                <p className="beca-calc__disclaimer" style={{ display: "flex", alignItems: "flex-start", gap: 6 }}>
                  <IconAlerta size={16} /> <span>
                    Estimación orientativa con los importes mínimos del SEPIE. Cada universidad fija su importe dentro del rango de la convocatoria y lo publica en su web: ese es el oficial.
                    {transition && ` ${sepieCountry} es Erasmus+ en el curso ${transition.from}. Si te vas en 2026-27, todavía es un país no asociado: solo hay beca Erasmus+ si tu universidad dedica fondos a esa plaza.`}
                  </span>
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── Coste de vida y cuánto te falta poner ── */}
      {destCity && isErasmusEligible(destCity) && !bilateral && expenseBreakdown.length > 0 && (
        <div className="beca-expenses">
          <h3 className="beca-expenses__title" style={{ display: "flex", alignItems: "center", gap: 10 }}><IconBeca size={28} /> Coste de vida estimado en {destCity.name}</h3>
          <p className="beca-expenses__subtitle">
            Reparto calculado a partir del coste total investigado ({costMin}–{costMax}€/mes) y el peso relativo de cada categoría en esta ciudad.
          </p>

          <div className="beca-expenses__grid">
            {expenseBreakdown.map((e) => (
              <div key={e.label} className="beca-expenses__item">
                <div className="beca-expenses__item-head">
                  <span className="beca-expenses__item-label" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    {(() => { const ExpIcon = EXPENSE_ICONS[e.label] || IconBeca; return <ExpIcon size={20} />; })()} {e.label}
                  </span>
                  <span className="beca-expenses__item-amount">{e.source ? "" : "~"}{e.amount.toLocaleString("es-ES", { minimumFractionDigits: Number.isInteger(e.amount) ? 0 : 2 })}€/mes</span>
                </div>
                <p className="beca-expenses__item-desc">
                  {e.desc}
                  {e.source && <> <a href={e.source} target="_blank" rel="noopener noreferrer">Fuente: {e.sourceLabel} ↗</a></>}
                </p>
              </div>
            ))}
          </div>

          <div className="beca-expenses__summary">
            <div className="beca-expenses__summary-row">
              <span>Coste mensual estimado</span>
              <strong>{costMid}€/mes</strong>
            </div>
            <div className="beca-expenses__summary-row">
              <span>Tu beca + ayudas mensuales</span>
              <strong>{monthlyIncome}€/mes</strong>
            </div>
            <hr className="beca-calc__divider" />
            <div className={`beca-expenses__gap ${gap > 0 ? "beca-expenses__gap--negative" : "beca-expenses__gap--positive"}`}>
              {gap > 0 ? (
                <>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><IconTarjeta size={18} /> Tendrás que aportar de tu bolsillo</span>
                  <strong>~{gap}€/mes</strong>
                </>
              ) : (
                <>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><IconCheck size={18} /> Tu beca cubre el coste de vida estimado</span>
                  <strong>+{Math.abs(gap)}€/mes de margen</strong>
                </>
              )}
            </div>
          </div>

          <p className="beca-calc__disclaimer" style={{ marginTop: 16, display: "flex", alignItems: "flex-start", gap: 6 }}>
            <IconAlerta size={16} /> El total ({costMin}–{costMax}€) es el rango orientativo de MAbroad para {destCity.name}. El reparto entre alojamiento, comida, transporte y ocio es una estimación calculada, no un dato categoría a categoría — usa las descripciones de arriba (con precios orientativos) para ajustarlo a tu caso.
          </p>
        </div>
      )}

      <p className="beca-calc__independence">
        MAbroad es un proyecto independiente, sin relación con la Comisión Europea, el SEPIE ni las universidades.
        Los importes son orientativos: el dato oficial es el de tu universidad y su convocatoria.
      </p>
    </div>
  );
}

/* ─── FAQ ITEM ───────────────────────────────────────────────────────────── */

// Mismo texto que el JSON-LD FAQPage (src/data/faqs.js). La respuesta está
// siempre en el HTML (hidden si está cerrada).
function FaqItem({ item }) {
  const [open, setOpen] = useState(false);
  const answerId = useId();
  return (
    <div className={`beca-faq-item ${open ? "beca-faq-item--open" : ""}`}>
      <h3 className="beca-faq-item__heading">
        <button
          type="button"
          className="beca-faq-item__q"
          aria-expanded={open}
          aria-controls={answerId}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{item.q}</span>
          <span className="beca-faq-item__arrow" aria-hidden="true">{open ? "▲" : "▼"}</span>
        </button>
      </h3>
      <p id={answerId} className="beca-faq-item__a" hidden={!open}>{item.a}</p>
    </div>
  );
}

/* ─── PAGE ───────────────────────────────────────────────────────────────── */

export default function BecaErasmusPage() {

  useSEO({
    title: "Beca Erasmus+: cuánto se cobra y cómo funciona | MAbroad",
    description: "Guía completa de la beca Erasmus+ para estudiantes españoles: importes por país, complementos, compatibilidad con MEC y estimador de cuánto cobrarías.",
    jsonLd: BECA_JSON_LD,
  });

  return (
    <div className="beca-page">
      <Navbar />

      {/* ── HERO ── */}
      <section className="proceso-hero">
        <div className="proceso-hero__bg" />
        <div
          className="proceso-hero__img"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=70')", backgroundPosition: "center 35%" }}
        />
        <div className="proceso-hero__content">
          <Link className="proceso-back link-btn" to="/">
            ← Volver al inicio
          </Link>
          <SectionLabel color="#A6D5DB">Guía de ayudas</SectionLabel>
          <h1 className="proceso-hero__title">
            La beca Erasmus+<br />
            <span className="proceso-hero__title-accent">explicada sin rodeos</span>
          </h1>
          <p className="proceso-hero__subtitle">
            Cuánto cobras, cómo se calcula y cómo exprimir al máximo todas las ayudas disponibles.
          </p>
          <div className="proceso-hero__stats">
            <div className="proceso-hero__stat">
              <span className="proceso-hero__stat-val">250–350€</span>
              <span className="proceso-hero__stat-label">Mínimo mensual</span>
            </div>
            <div className="proceso-hero__stat">
              <span className="proceso-hero__stat-val">+250€</span>
              <span className="proceso-hero__stat-label">Complemento posible</span>
            </div>
            <div className="proceso-hero__stat">
              <span className="proceso-hero__stat-val">Sí</span>
              <span className="proceso-hero__stat-label">Compatible con la beca MEC</span>
            </div>
          </div>
        </div>
      </section>

      <div className="beca-body">

        {/* ── CALCULADORA ── */}
        <section className="beca-section beca-section--light">
          <Calculator />
        </section>

        {/* ── ¿QUÉ ES? ── */}
        <section className="beca-section">
          <SectionLabel>Qué es</SectionLabel>
          <h2 className="beca-section__title">¿Qué es la beca Erasmus+?</h2>
          <div className="beca-intro-grid">
            <div className="beca-intro-text">
              <p>
                La beca Erasmus+ es una <strong>ayuda económica de la Unión Europea</strong> que facilita que estudiantes universitarios realicen parte de sus estudios en otro país europeo.
              </p>
              <p>
                Su objetivo <strong>no es cubrir todos los gastos</strong> de la estancia, sino ayudar a compensar el coste adicional de vivir en el extranjero. Tendrás que aportar dinero propio o de tu familia, pero la beca reduce significativamente la diferencia.
              </p>
              <p>
                La buena noticia es que es <strong>compatible con otras becas</strong> — puedes cobrar la Erasmus junto con la MEC, ayudas autonómicas y becas de tu propia universidad al mismo tiempo.
              </p>
            </div>
            <div className="beca-intro-callout">
              <span className="beca-intro-callout__icon"><IconBombilla size={32} /></span>
              <p>La beca <strong>no tienes que devolverla</strong> si cumples las condiciones. Es una ayuda, no un préstamo.</p>
            </div>
          </div>
        </section>

        {/* ── GRUPOS / IMPORTES ── */}
        <section className="beca-section beca-section--dark">
          <SectionLabel color="var(--color-teal)">Importes base</SectionLabel>
          <h2 className="beca-section__title beca-section__title--light">Ayuda base según el país de destino</h2>
          <p className="beca-section__subtitle beca-section__subtitle--light">
            Los países Erasmus se dividen en tres grupos según el coste de vida. Las cifras son los mínimos que fija el SEPIE, iguales para los cursos 2026-27 y 2027-28: tu universidad decide el importe exacto dentro del rango y lo publica en su web.
          </p>

          <div className="beca-groups">
            {/* Grupo 1 */}
            <div className="beca-group beca-group--1">
              <div className="beca-group__header">
                <span className="beca-group__badge">Grupo 1</span>
                <span className="beca-group__label">Coste de vida alto</span>
                <span className="beca-group__amount">350€<span>/mes</span></span>
              </div>
              <div className="beca-group__countries">
                {GROUP1.map((c) => <span key={c} className="beca-group__country">{c}{JOINED_2027.includes(c) && "*"}</span>)}
              </div>
            </div>

            {/* Grupo 2 */}
            <div className="beca-group beca-group--2">
              <div className="beca-group__header">
                <span className="beca-group__badge">Grupo 2</span>
                <span className="beca-group__label">Coste de vida medio</span>
                <span className="beca-group__amount">300€<span>/mes</span></span>
              </div>
              <div className="beca-group__countries">
                {GROUP2.map((c) => <span key={c} className="beca-group__country">{c}</span>)}
              </div>
            </div>

            {/* Grupo 3 */}
            <div className="beca-group beca-group--3">
              <div className="beca-group__header">
                <span className="beca-group__badge">Grupo 3</span>
                <span className="beca-group__label">Coste de vida bajo</span>
                <span className="beca-group__amount">250€<span>/mes</span></span>
              </div>
              <div className="beca-group__countries">
                {GROUP3.map((c) => <span key={c} className="beca-group__country">{c}</span>)}
              </div>
            </div>
          </div>
          <p className="beca-groups__note">
            * Reino Unido y Suiza son países del programa en la{" "}
            <a href={SEPIE_2027} target="_blank" rel="noopener noreferrer">convocatoria 2027 del SEPIE</a> (curso 2027-28).
            En la <a href={SEPIE_2026} target="_blank" rel="noopener noreferrer">de 2026</a> (curso 2026-27) están en el
            mismo grupo, pero como países no asociados: solo hay beca Erasmus+ si tu universidad dedica fondos a esas
            plazas. Suiza, de momento, solo tiene aprobado 2027.
          </p>
        </section>

        {/* ── COMPLEMENTOS ── */}
        <section className="beca-section">
          <SectionLabel>Extras</SectionLabel>
          <h2 className="beca-section__title">Complementos que pueden aumentar tu beca</h2>

          <div className="beca-extras-grid">
            {/* Menos oportunidades */}
            <div className="beca-extra-card">
              <div className="beca-extra-card__icon"><IconCorazonInclusion size={44} /></div>
              <h3 className="beca-extra-card__title">Complemento de menos oportunidades</h3>
              <div className="beca-extra-card__amount">+250€/mes</div>
              <p className="beca-extra-card__desc">
                Para estudiantes de colectivos con menos oportunidades: beneficiarios de beca MEC por criterios económicos, familias numerosas, personas con discapacidad, personas refugiadas u otros colectivos definidos en cada convocatoria.
              </p>
              <div className="beca-extra-card__examples">
                <strong>Ejemplos con complemento:</strong>
                <ul>
                  <li>🇩🇪 Alemania: 350 + 250 = <strong>600€/mes</strong></li>
                  <li>🇵🇹 Portugal: 300 + 250 = <strong>550€/mes</strong></li>
                  <li>🇵🇱 Polonia: 250 + 250 = <strong>500€/mes</strong></li>
                </ul>
              </div>
            </div>

            {/* Discapacidad */}
            <div className="beca-extra-card">
              <div className="beca-extra-card__icon"><IconAccesibilidad size={44} /></div>
              <h3 className="beca-extra-card__title">Ayudas para estudiantes con discapacidad</h3>
              <div className="beca-extra-card__amount">Según costes reales</div>
              <p className="beca-extra-card__desc">
                Además del complemento anterior, los estudiantes con discapacidad o necesidades especiales pueden solicitar financiación adicional para gastos específicos relacionados con su movilidad:
              </p>
              <ul className="beca-extra-card__list">
                <li>Asistencia personal</li>
                <li>Transporte adaptado</li>
                <li>Alojamiento adaptado</li>
                <li>Material técnico o especializado</li>
                <li>Otros gastos justificados</li>
              </ul>
            </div>

            {/* Green Travel */}
            <div className="beca-extra-card">
              <div className="beca-extra-card__icon"><IconHoja size={44} /></div>
              <h3 className="beca-extra-card__title">Ayuda de viaje + Green Travel</h3>
              <div className="beca-extra-card__amount">28€ – 1.735€</div>
              <p className="beca-extra-card__desc">
                Desde 2024-25, <strong>todos los estudiantes Erasmus</strong> reciben una ayuda única de desplazamiento. La cuantía depende de la distancia entre tu universidad de origen y la de destino, calculada con la herramienta oficial de la Comisión Europea.
              </p>
              <p className="beca-extra-card__desc">
                Si viajas en <strong>tren, autobús o coche compartido</strong> (Green Travel), los importes son más altos. No necesitas aportar facturas.
              </p>
              <p className="beca-extra-card__desc">
                Además, tienes derecho a <strong>días de viaje pagados</strong>: hasta 2 días extra de ayuda individual (o hasta 6 si viajas de forma ecológica) para cubrir la comida y estancia durante el trayecto de ida y vuelta.
              </p>
            </div>
          </div>

          {/* Travel aid full table */}
          <div className="beca-travel-table-wrap">
            <h3 className="beca-travel-table__title">Tabla completa de ayuda de viaje (cursos 2026-27 y 2027-28)</h3>
            <p className="beca-travel-table__subtitle">Pago único al inicio de la estancia. La distancia la calcula tu universidad con la <strong>calculadora oficial de la UE</strong>.</p>
            <div className="beca-travel-table">
              <div className="beca-travel-table__header">
                <span>Distancia</span>
                <span>Viaje estándar</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><IconHoja size={16} /> Viaje ecológico</span>
              </div>
              {TRAVEL_AID.map((row) => (
                <div key={row.range} className="beca-travel-table__row">
                  <span className="beca-travel-table__range">{row.range}</span>
                  <span className="beca-travel-table__val">{row.standard}€</span>
                  <span className="beca-travel-table__val beca-travel-table__val--eco">{row.eco}€</span>
                </div>
              ))}
            </div>
            <p className="beca-travel-table__note">
              🇪🇺 Fuente: tarifas oficiales Erasmus+ KA131, sin cambios en la <a href={GUIDE_2027_TRAVEL} target="_blank" rel="noopener noreferrer">Guía del Programa 2027</a> (Comisión Europea). A partir de 4.000 km el importe es el mismo independientemente del tipo de transporte.
            </p>
          </div>
        </section>

        {/* ── COMPATIBILIDAD ── */}
        <section className="beca-section">
          <SectionLabel>Compatibilidad</SectionLabel>
          <h2 className="beca-section__title">Compatible con otras becas</h2>
          <p className="beca-section__subtitle">
            La beca Erasmus+ se puede cobrar al mismo tiempo que estas ayudas. Puedes acumularlas todas si cumples los requisitos de cada una.
          </p>

          <div className="beca-compat-grid">
            {COMPAT_BECAS.map((b) => (
              <div key={b.name} className="beca-compat-card">
                <span className="beca-compat-card__icon"><b.Icon size={40} /></span>
                <div>
                  <strong className="beca-compat-card__name">{b.name}</strong>
                  <p className="beca-compat-card__desc">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="beca-ccaa-section">
            <h3 className="beca-ccaa-section__title">Comunidades autónomas con ayudas propias</h3>
            <p className="beca-ccaa-section__desc">
              Estas CCAA han ofrecido históricamente ayudas complementarias a la beca Erasmus. Las cuantías y requisitos cambian cada curso — consulta siempre la convocatoria vigente en tu región.
            </p>
            <div className="beca-ccaa-pills">
              {CCAA_LIST.map((c) => (
                <span key={c} className="beca-ccaa-pill">{c}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="beca-section beca-section--light">
          <SectionLabel>Dudas frecuentes</SectionLabel>
          <h2 className="beca-section__title">Preguntas frecuentes</h2>

          <div className="beca-faq">
            {BECA_FAQS.map((item, i) => (
              <FaqItem key={i} item={item} />
            ))}
          </div>
          <p className="guide-link">
            ¿Quieres el detalle con las fuentes oficiales?{" "}
            <Link to="/guias/beca-erasmus-cuanto-se-cobra">Guía: cuánto se cobra de beca Erasmus+ y cuándo llega →</Link>
          </p>
        </section>

      </div>

      <JourneySteps current="beca" />

      <Footer />
    </div>
  );
}
