import styles from "./WeatherTimeline.module.css";
import { CITY_SEASONS, CITY_CLIMATE_EXTREMES } from "../../data/weatherSeasons";
import { climateCaveat } from "../../lib/cityMetrics";
import { IconCopo, IconSolLinea, IconInfo } from "../icons";

// Licencia de los datos diarios con que MAbroad calcula «días de hasta…» (daysBy).
const DAYS_LICENSE = {
  DWD: ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
  KNMI: ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
  "Météo-France": ["Licence Ouverte 2.0", "https://www.etalab.gouv.fr/licence-ouverte-open-licence/"],
  "GeoSphere Austria": ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
  DMI: ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
  SMHI: ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
  FMI: ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
  MeteoSwiss: ["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"],
};

// Servicios cuyas condiciones piden enlazar a su web junto a la cita
// (IPMA: ipma.pt/pt/siteinfo; ver docs/fuentes-clima.md).
const SOURCE_LINKS = {
  "AEMET": "https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos",
  IPMA: "https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/",
  "RAIF (Junta de Andalucía)": "https://www.juntadeandalucia.es/datosabiertos/portal/dataset/raif-clima",
};

function ClimateSource({ source }) {
  const name = Object.keys(SOURCE_LINKS).find((n) => source === n || source.startsWith(`${n},`));
  if (!name) return source;
  return (
    <>
      <a href={SOURCE_LINKS[name]} target="_blank" rel="noopener noreferrer">{name}</a>
      {source.slice(name.length)}
    </>
  );
}

const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
// Grados enteros, como los rangos por estación. Los ,5 se redondean alejándose
// de cero (-2,5 → -3, no -2) y nunca sale «-0».
const deg = (n) => {
  const r = Math.sign(n) * Math.round(Math.abs(n));
  return `${r === 0 ? 0 : r} °C`;
};

export default function WeatherTimeline({ cityName, citySlug }) {
  // Solo ciudades con datos climáticos reales (normales 1991–2020): sin datos,
  // la sección no se muestra (antes caía en unas temperaturas genéricas inventadas).
  const seasons = CITY_SEASONS[citySlug];
  if (!seasons) return null;
  const extremes = CITY_CLIMATE_EXTREMES[citySlug];
  const caveat = climateCaveat(extremes);
  // flat: la media mensual cambia menos de 1,5 °C en el año (ver weatherSeasons.js): sin «mes más frío/cálido».

  return (
    <section className={styles.weather}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>Clima anual</p>
        <h2 className={styles.title}>Las cuatro estaciones en {cityName}</h2>
        {seasons.some(s => s.highlight) && (
          <p className={styles.note}>«Recomendada» es la época que más nos gusta en MAbroad: una opinión, no un dato del clima.</p>
        )}
      </div>
      <div className={styles.grid}>
        {seasons.map(s => (
          <div key={s.id} className={`${styles.card} ${s.highlight ? styles.cardHighlight : ""}`} style={{ "--sbg": s.bg, "--sacc": s.accent, "--slight": s.light }}>
            <div className={styles.cardTop}>
              <div className={styles.cardName}>
                <span className={styles.cardEmoji}>{s.emoji}</span>
                <div>
                  <h3 className={styles.cardLabel} style={{ color: s.accent }}>{s.label}</h3>
                  <p className={styles.cardMonths}>{s.months}</p>
                </div>
              </div>
              {s.highlight && <div className={styles.bestBadge}>✨ Recomendada</div>}
            </div>
            <p className={styles.cardTemp} style={{ color: s.accent }}>{s.temp}</p>
            <p className={styles.cardSummary}>{s.summary}</p>
            <div className={styles.cardTags}>
              {s.tags.map((t, i) => (
                <span key={i} className={styles.cardTag} style={{ background: `${s.light}80` }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {extremes && (
        <div className={styles.extremes}>
          <div className={styles.extremesHead}>
            <h3 className={styles.extremesTitle}>{extremes.flat ? "Temperatura casi igual todo el año" : "Meses extremos"}</h3>
            {caveat && (
              <span className={styles.caveat}>
                <IconInfo size={12} className={styles.caveatIcon} />
                {caveat}
              </span>
            )}
          </div>
          <div className={styles.extremesGrid}>
            <div className={styles.extreme}>
              <span className={`${styles.extremeIcon} ${styles.extremeIconCold}`}><IconCopo size={22} /></span>
              <div className={styles.extremeBody}>
                <p className={styles.extremeLabel}>{extremes.flat ? "Mínimas" : `Mes más frío · ${MONTHS[extremes.cold.month]}`}</p>
                <p className={styles.extremeValue}>
                  <span className={styles.extremeNum}>{deg(extremes.cold.min)}</span> <span className={styles.extremeUnit}>mínima media</span>
                </p>
                {extremes.cold.low != null && (
                  <p className={styles.extremeSub}>Días de hasta {deg(extremes.cold.low)}</p>
                )}
              </div>
            </div>
            <div className={styles.extreme}>
              <span className={`${styles.extremeIcon} ${styles.extremeIconHot}`}><IconSolLinea size={22} /></span>
              <div className={styles.extremeBody}>
                <p className={styles.extremeLabel}>{extremes.flat ? "Máximas" : `Mes más cálido · ${MONTHS[extremes.hot.month]}`}</p>
                <p className={styles.extremeValue}>
                  <span className={styles.extremeNum}>{deg(extremes.hot.max)}</span> <span className={styles.extremeUnit}>máxima media</span>
                </p>
                {extremes.hot.high != null && (
                  <p className={styles.extremeSub}>Días de hasta {deg(extremes.hot.high)}</p>
                )}
              </div>
            </div>
          </div>
          <p className={styles.extremesSource}>
            Son medias: habrá días más fríos y más calurosos. {extremes.reanalysis ? "Estimación" : extremes.shortSeries ? "Medias" : "Normales climatológicas"} {extremes.period ?? "1991–2020"} · <ClimateSource source={extremes.source} />
            {extremes.daysBy && (
              <>
                {" · «Días de hasta»: cálculo de MAbroad (media de la temperatura más baja o más alta de ese mes en cada año) con datos de "}
                {extremes.daysBy}
                {DAYS_LICENSE[extremes.daysBy] && (
                  <> (<a href={DAYS_LICENSE[extremes.daysBy][1]} target="_blank" rel="noopener noreferrer">{DAYS_LICENSE[extremes.daysBy][0]}</a>)</>
                )}
              </>
            )}
          </p>
        </div>
      )}
    </section>
  );
}
