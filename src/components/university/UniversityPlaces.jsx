import { Link } from "react-router-dom";
import { useUniversity } from "../../hooks/useUniversity";
import { getUniversityEntry } from "../../data/universities/registry";
import {
  getAgreementLabel, formatExtractedAt, formatAgreementCount, studentQuoteLabel,
  cleanPortalText, splitPortalCosts, linkifyParts, getDegreeShortName, relationMatchesDegree, getUniversityPath,
  groupByHostUniversity,
} from "../../lib/universities";
import styles from "./University.module.css";

const norm = (s) => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/**
 * Observaciones del portal de un convenio, separadas: lo que dice la
 * universidad y las opiniones de antiguos alumnos (marcadas como tales).
 * Llegan ya separadas en la ficha (`noteParts`, ver scripts/city-data.mjs).
 */
export function RelationNotes({ parts = [], shortName }) {
  if (!parts.length) return null;
  const hasQuotes = parts.some((p) => p.kind === "student");
  return (
    <details className={styles.notes}>
      <summary>{hasQuotes ? "Observaciones y opiniones de alumnos" : "Observaciones"}</summary>
      {parts.map((p, i) =>
        p.kind === "student" ? (
          <figure key={i} className={styles.quote}>
            <blockquote>{p.text}</blockquote>
            <figcaption>{studentQuoteLabel(shortName)}</figcaption>
          </figure>
        ) : (
          <p key={i}>
            <span className={styles.notesSource}>Portal de {shortName}: </span>
            <PortalText text={cleanPortalText(p.text) ?? p.text} />
          </p>
        )
      )}
    </details>
  );
}

/** Texto del portal con sus URL como enlaces. */
function PortalText({ text }) {
  return linkifyParts(text).map((p, i) =>
    p.url ? (
      <a key={i} href={p.url} target="_blank" rel="noopener noreferrer" className={styles.portalInlineLink}>enlace de la universidad ↗</a>
    ) : (
      <span key={i}>{p.text}</span>
    )
  );
}

/** Detalle de un convenio (dentro de la fila plegada de su universidad). */
function Agreement({ rel, cityName, shortName, degreeName }) {
  const otherCity = norm(rel.city) !== norm(cityName) ? rel.city : null;
  // Textos del portal ordenados (sin «||» ni erratas) y coste de vida y
  // alojamiento por separado; las cifras no cambian.
  const { living, housing } = splitPortalCosts(rel);
  const language = cleanPortalText(rel.languageRequirement);
  const major = cleanPortalText(rel.major);
  const degrees = (rel.degreeIds ?? []).map(degreeName).filter(Boolean).join(", ");
  return (
    <li className={styles.agreement}>
      <p className={styles.agreementHead}>
        <span className={styles.agreementTag}>{getAgreementLabel(rel.agreementType)}</span>
        {otherCity && <span>{otherCity}</span>}
        {rel.degreesUnspecified && <span className={styles.rriTag}>Consulta en tu oficina de RRII</span>}
      </p>
      <dl className={styles.placeFacts}>
        {degrees && (<><dt>Grados</dt><dd>{degrees}</dd></>)}
        {language && (<><dt>Idioma requerido</dt><dd><PortalText text={language} /></dd></>)}
        {living && (<><dt>Coste de vida al mes</dt><dd><PortalText text={living} /></dd></>)}
        {housing && (<><dt>Alojamiento</dt><dd><PortalText text={housing} /></dd></>)}
        {major && (<><dt>Mención</dt><dd><PortalText text={major} /></dd></>)}
      </dl>
      {rel.noteParts?.length > 0 && <RelationNotes parts={rel.noteParts} shortName={shortName} />}
    </li>
  );
}

/** Una universidad de destino: una línea a la vista y sus convenios plegados. */
function HostRow({ group, cityName, shortName, degreeName }) {
  const { university, relations, degreeIds, language, languageVaries, mine } = group;
  const names = degreeIds.map(degreeName).filter(Boolean);
  const meta = [
    formatAgreementCount(relations.length),
    names.length > 2 ? `${names.length} grados` : names.join(", "),
    language ?? (languageVaries ? "Idioma según convenio" : null),
  ].filter(Boolean);
  return (
    <li>
      <details className={styles.host}>
        <summary>
          <span className={styles.hostName}>
            {university}
            {mine && <span className={styles.mineTag}>Tu grado</span>}
          </span>
          <span className={styles.hostMeta}>{meta.join(" · ")}</span>
        </summary>
        <ul className={styles.agreements}>
          {relations.map((rel) => (
            <Agreement key={rel.relationId} rel={rel} cityName={cityName} shortName={shortName} degreeName={degreeName} />
          ))}
        </ul>
      </details>
    </li>
  );
}

const VISIBLE = 3;

/** Los convenios de una universidad de origen en esta ciudad. */
function HomeUniversity({ entry, agreements, cityName, degreeId }) {
  const degreeName = (id) => getDegreeShortName(entry.degrees?.find((d) => d.id === id)?.name, id);
  const { study, other } = agreements;
  const groups = groupByHostUniversity(study, degreeId);
  const noneForDegree = degreeId && study.length > 0 && !study.some((r) => relationMatchesDegree(r, degreeId));
  const row = (g) => (
    <HostRow key={g.university} group={g} cityName={cityName} shortName={entry.shortName} degreeName={degreeName} />
  );
  return (
    <div className={styles.home}>
      <p className={styles.homeLine}>
        {entry.name}: {study.length ? formatAgreementCount(study.length) : "sin convenios de estudios aquí"}
      </p>
      {noneForDegree && <p className={styles.noneForDegree}>Ningún convenio para tu grado en este destino</p>}
      {groups.length > 0 && <ul className={styles.hosts}>{groups.slice(0, VISIBLE).map(row)}</ul>}
      {groups.length > VISIBLE && (
        <details className={styles.more}>
          <summary>Ver todos ({groups.length})</summary>
          <ul className={styles.hosts}>{groups.slice(VISIBLE).map(row)}</ul>
        </details>
      )}
      {other.length > 0 && (
        <details className={styles.otherPrograms}>
          <summary>
            Otros programas: {[...new Set(other.map((r) => getAgreementLabel(r.agreementType)))].join(", ")} ({other.length})
          </summary>
          <p className={styles.pendingSub}>No son intercambios de estudios de un cuatrimestre o un curso.</p>
          <ul className={styles.hosts}>{groupByHostUniversity(other).map(row)}</ul>
        </details>
      )}
      <p className={styles.homeFoot}>
        <Link to={getUniversityPath(entry.id)}>Todos los destinos de {entry.shortName} →</Link>
        <a href={agreements.source} target="_blank" rel="noopener noreferrer">Ver en el portal de {entry.shortName} ↗</a>
        <span>
          Fuente: portal de movilidad de {entry.shortName} ({formatExtractedAt(agreements.extractedAt)}). Confirma
          siempre con la Oficina de Relaciones Internacionales.
        </span>
      </p>
    </div>
  );
}

/**
 * Convenios de intercambio de las universidades del registro en esta ciudad,
 * al final de la ficha. Los datos vienen en la ficha (`universityAgreements`,
 * generado por scripts/city-data.mjs), así que el bloque sale en el HTML
 * prerenderizado. Mismo título y estilo con y sin universidad elegida:
 *  · una línea por universidad de destino (3 a la vista y «Ver todos»), con
 *    el detalle de cada convenio plegado; MAGIS y demás, aparte y plegados;
 *  · sin universidad (también en el prerender), todas las del registro; con
 *    una elegida (al hidratar), solo la tuya, y con grado, las de tu grado
 *    primero con la marca «Tu grado».
 * No enlaza a los factsheets: el portal los sirve desde una sesión.
 * @param {{ cityName: string, agreements?: any[] | null }} props
 */
export default function UniversityPlaces({ cityName, agreements = null }) {
  const uni = useUniversity();
  const shown = (agreements ?? [])
    .filter((a) => !uni.uniId || a.id === uni.uniId)
    .map((a) => ({ a, entry: getUniversityEntry(a.id) }))
    .filter((x) => x.entry);
  if (!shown.length) return null;
  // El ancla cambia con universidad elegida: la usa la tarjeta de la nota.
  const id = uni.uniId ? "tus-convenios" : "convenios";

  return (
    <section id={id} className={styles.places} aria-labelledby="convenios-title">
      <div className={styles.placesInner}>
        <h2 id="convenios-title" className={styles.placesTitle}>Convenios de intercambio en {cityName}</h2>
        {shown.map(({ a, entry }) => (
          <HomeUniversity key={a.id} entry={entry} agreements={a} cityName={cityName} degreeId={uni.uniId ? uni.degreeId : null} />
        ))}
      </div>
    </section>
  );
}
