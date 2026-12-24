import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router";
import Link from "../components/Link";
import { Navbar, Footer, SectionLabel } from "../components/Layout";
import Flag from "../components/Flag";
import UniversityOfficialInfo from "../components/university/UniversityOfficialInfo";
import { useSEO } from "../hooks/useSEO";
import { useUniversity } from "../hooks/useUniversity";
import { useUniversityPage } from "../hooks/useUniversityPage";
import { getUniversityEntry } from "../data/universities/registry";
import { FLAG_CODES } from "../data/flagSprite";
import {
  buildUniversityPageView, getDegreeSummaries, getUniversityFaqs, getUniversityPageMeta, getUniversityPageJsonLd,
  getAgreementLabel, formatAgreementCount, formatTotals, formatExtractedAt, getDegreeShortName, UNIVERSITIES_PATH,
} from "../lib/universities";
import NotFoundPage from "./NotFoundPage";
import styles from "./UniversityPage.module.css";

/* ─────────────────────────────────────────────────────────────────────────
   /universidades/:id — los convenios de intercambio de una universidad del
   registro, prerenderizados: cifras, selector de grado (filtra al momento y
   deja el grado en la URL: /universidades/loyola#ade), un bloque por país con
   una fila por universidad (programa, grados, idioma requerido, ficha de la
   ciudad y casilla para compararla), un resumen con ancla por grado, la
   Oficina (registro → official) y preguntas frecuentes con fuente.
   «Convenios», nunca «plazas». España (SICUE) es un país más; los de otros
   programas (MAGIS…), plegados.
   Primer render = HTML prerenderizado (todos los grados); el grado del
   hash o el elegido en «Mi universidad» se aplican en un efecto.
   ───────────────────────────────────────────────────────────────────────── */

/** Emoji de bandera de un código ISO («IT» → 🇮🇹), solo si el sprite la tiene. */
function flagFor(code) {
  const cc = String(code ?? "").toLowerCase();
  if (!/^[a-z]{2}$/.test(cc) || !FLAG_CODES.has(cc)) return null;
  return String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

function Stats({ totals }) {
  const items = [
    [totals.agreements, totals.agreements === 1 ? "convenio" : "convenios"],
    [totals.countries, totals.countries === 1 ? "país" : "países"],
    [totals.cities, totals.cities === 1 ? "ciudad" : "ciudades"],
  ];
  return (
    <dl className={styles.stats} aria-live="polite">
      {items.map(([n, label]) => (
        <div key={label} className={styles.stat}>
          <dt>{label}</dt>
          <dd>{n}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Un convenio puede valer para 18 grados: a partir de aquí se pliegan. */
const MAX_INLINE_DEGREES = 6;
/** Tope del comparador. */
const MAX_PICKED = 3;

function DegreeList({ ids, names }) {
  if (!ids.length) return null;
  const text = ids.map((id) => names.get(id) ?? id).join(", ");
  if (ids.length <= MAX_INLINE_DEGREES) return <p className={styles.rowText}><span className={styles.rowLabel}>Grados:</span> {text}</p>;
  return (
    <details className={styles.degreesMore}>
      <summary><span className={styles.rowLabel}>Grados:</span> {ids.length}</summary>
      <p className={styles.rowText}>{text}</p>
    </details>
  );
}

/** Una universidad de destino, con sus grados e idiomas juntos. */
function UniversityRow({ row, names, byDegree, picked, onPick }) {
  const full = !picked.includes(row.slug) && picked.length >= MAX_PICKED;
  return (
    <li className={styles.row}>
      <div className={styles.rowMain}>
        <h4 className={styles.rowUni}>{row.university}</h4>
        <p className={styles.rowCity}>
          {row.slug ? <Link to={`/city/${row.slug}`}>{row.city}</Link> : <>{row.city} <span className={styles.cityPending}>(ficha en preparación)</span></>}
          {row.types.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
          {row.february && <span className={styles.tagFebruary}>Disponible en febrero</span>}
        </p>
      </div>
      <div className={styles.rowInfo}>
        {!byDegree && <DegreeList ids={row.degreeIds} names={names} />}
        {row.unspecified && <p className={styles.rri}>El portal no dice para qué grados: consulta en tu oficina de RRII</p>}
        {row.languages.map((l) => (
          <p key={l.text ?? ""} className={styles.rowText}>
            <span className={styles.rowLabel}>Idioma:</span> {l.text ?? "el portal no lo indica"}
            {!byDegree && row.languages.length > 1 && l.degreeIds.length > 0 && (
              <span className={styles.rowFor}> ({l.degreeIds.map((id) => names.get(id) ?? id).join(", ")})</span>
            )}
          </p>
        ))}
      </div>
      {row.slug && (
        <label className={styles.pick} data-full={full || undefined}>
          <input
            type="checkbox"
            checked={picked.includes(row.slug)}
            disabled={full}
            onChange={() => onPick(row.slug)}
            aria-label={`Comparar ${row.city}`}
          />
          <span aria-hidden="true">Comparar</span>
        </label>
      )}
    </li>
  );
}

/**
 * Un país y sus universidades. `state`: «open» o «closed» si lo has tocado; sin
 * tocar, lo decide el CSS (abierto en pantallas anchas, plegado en el móvil),
 * así el HTML prerenderizado vale para las dos.
 */
function CountrySection({ country, state, wide, onToggle, note, ...row }) {
  const flag = flagFor(country.code);
  const expanded = state ? state === "open" : wide;
  return (
    <section id={country.anchor} className={styles.country} data-state={state} aria-labelledby={`${country.anchor}-t`}>
      <h3 id={`${country.anchor}-t`} className={styles.countryTitle}>
        <button type="button" className={styles.countryBtn} aria-expanded={expanded} aria-controls={`${country.anchor}-l`} onClick={() => onToggle(country.anchor, expanded ? "closed" : "open")}>
          {flag && <Flag emoji={flag} />} {country.name}{" "}
          <span className={styles.countryCount}>{formatAgreementCount(country.count)}</span>
        </button>
      </h3>
      <div id={`${country.anchor}-l`} className={styles.panel}>
        {note && <p className={styles.countryNote}>{note}</p>}
        <ul className={styles.rows}>
          {country.rows.map((r) => <UniversityRow key={r.key} row={r} {...row} />)}
        </ul>
      </div>
    </section>
  );
}

export default function UniversityPage() {
  const { id } = useParams();
  const entry = getUniversityEntry(id);
  const page = useUniversityPage(id);
  const uni = useUniversity();
  const [degreeId, setDegreeId] = useState(null);
  const [februaryOnly, setFebruaryOnly] = useState(false);
  const [picked, setPicked] = useState([]); // slugs para comparar (máx. 3)
  const [countryState, setCountryState] = useState({}); // ancla → «open» | «closed»
  const [wide, setWide] = useState(true); // mismo corte que el CSS de los países

  const meta = entry && page ? getUniversityPageMeta(entry, page) : null;
  const jsonLd = useMemo(() => (entry && page ? getUniversityPageJsonLd(entry, page) : null), [entry, page]);
  const faqs = useMemo(() => getUniversityFaqs(entry, page), [entry, page]);
  const degrees = useMemo(() => getDegreeSummaries(entry, page), [entry, page]);
  const view = useMemo(() => (page ? buildUniversityPageView(page, degreeId, { februaryOnly }) : null), [page, degreeId, februaryOnly]);
  const names = useMemo(() => new Map((entry?.degrees ?? []).map((d) => [d.id, getDegreeShortName(d.name, d.id)])), [entry]);
  const cityNames = useMemo(() => new Map((page?.relations ?? []).filter((r) => r.slug).map((r) => [r.slug, r.city])), [page]);
  useSEO(meta ? { ...meta, jsonLd } : {});

  // Grado de la URL (#ade) o, si no hay, el elegido en «Mi universidad».
  // En un efecto: el primer render tiene que ser el HTML prerenderizado.
  const known = useMemo(() => new Set(degrees.map((d) => d.id)), [degrees]);
  useEffect(() => {
    const fromHash = () => {
      let h = "";
      try {
        h = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return; // hash mal formado (#%): se ignora
      }
      if (known.has(h)) setDegreeId(h);
      // Enlace a un país (#pais-italia): en el móvil está plegado.
      else if (h.startsWith("pais-")) setCountryState((s) => ({ ...s, [h]: "open" }));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [known]);
  useEffect(() => {
    if (uni.uniId === id && uni.degreeId && known.has(uni.degreeId) && !known.has(window.location.hash.slice(1))) {
      setDegreeId(uni.degreeId);
    }
  }, [uni.uniId, uni.degreeId, id, known]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 721px)");
    const update = () => setWide(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (!entry || !page) return <NotFoundPage />;

  const name = entry.shortName;
  const degree = degrees.find((d) => d.id === degreeId) ?? null;
  const isMine = uni.uniId === id && uni.degreeId === degreeId;

  /** Elige grado: filtra y lo deja en la URL sin mover la página. */
  const chooseDegree = (next) => {
    setDegreeId(next || null);
    const url = `${window.location.pathname}${window.location.search}${next ? `#${next}` : ""}`;
    window.history.replaceState(window.history.state, "", url);
  };
  const pick = (slug) =>
    setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : p.length < MAX_PICKED ? [...p, slug] : p));
  const february = entry.official?.february;
  const showCountries = (next) => {
    chooseDegree(next);
    document.getElementById("destinos")?.scrollIntoView({ block: "start" });
  };

  return (
    <div className={`${styles.page}${picked.length > 0 ? ` ${styles.pageWithBar}` : ""}`}>
      <Navbar />

      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <nav aria-label="Migas de pan" className={styles.crumbs}>
            <Link to="/">Inicio</Link> <span aria-hidden="true">›</span>{" "}
            <Link to={UNIVERSITIES_PATH}>Universidades</Link> <span aria-hidden="true">›</span>{" "}
            <span aria-current="page">{name}</span>
          </nav>
          <SectionLabel color="var(--color-primary-text)">Universidades</SectionLabel>
          <h1 className={styles.title}>Destinos de intercambio de la {entry.name}</h1>
          <p className={styles.sub}>
            Todos los convenios de intercambio de {name}, por grado y por país (también en España, con SICUE), con el idioma que pide
            cada universidad de destino y la ficha de la ciudad. Cada convenio es un acuerdo con una universidad, no
            un número de plazas.
          </p>

          <div className={styles.picker}>
            <label htmlFor="grado" className={styles.pickerLabel}>Tu grado</label>
            <select id="grado" className={styles.select} value={degreeId ?? ""} onChange={(e) => chooseDegree(e.target.value)}>
              <option value="">Todos los grados ({formatAgreementCount(page.totals.agreements)})</option>
              {degrees.map((d) => (
                <option key={d.id} value={d.id}>{d.name} ({formatAgreementCount(d.totals.agreements)})</option>
              ))}
            </select>
          </div>
          <Stats totals={view.totals} />
          {degree && (
            <p className={styles.mine}>
              {isMine ? (
                <>Toda la web ya enseña solo tus destinos de {getDegreeShortName(degree.name, degree.id)}. <Link to="/">Ver en el mapa →</Link></>
              ) : (
                <button type="button" className={styles.mineBtn} onClick={() => uni.setUniversity(id, degree.id)}>
                  Ver solo estos destinos en toda la web
                </button>
              )}
            </p>
          )}
        </div>
      </header>

      <main className={styles.main}>
        <section id="destinos" aria-labelledby="destinos-t" className={styles.block}>
          <h2 id="destinos-t" className={styles.h2}>
            {degree ? `Destinos de ${degree.name}` : "Destinos por país"}
          </h2>
          <p className={styles.lead}>
            {degree
              ? `${formatTotals(view.totals)} para ${degree.name}. Incluye los convenios para los que el portal no dice el grado («Consulta en tu oficina de RRII»).`
              : `${formatTotals(view.totals)}. Elige tu grado arriba para ver solo los tuyos.`}{" "}
            Marca hasta {MAX_PICKED} destinos para compararlos.
          </p>
          {february && (
            <div className={styles.february}>
              <p>
                <strong>Convocatoria de febrero.</strong> {february.text}{" "}
                {!page.february && "La lista de esta página no distingue cuáles siguen libres. "}
                <a href={february.source} target="_blank" rel="noopener noreferrer" className={styles.source}>Fuente ↗</a>
              </p>
              {page.february && (
                <label className={styles.februaryFilter}>
                  <input type="checkbox" checked={februaryOnly} onChange={(e) => setFebruaryOnly(e.target.checked)} />
                  Ver solo los disponibles en febrero
                </label>
              )}
            </div>
          )}
          <ul className={styles.chips} aria-label="Países">
            {view.countries.map((c) => (
              <li key={c.code}><a href={`#${c.anchor}`}>{c.name} <span>{c.count}</span></a></li>
            ))}
          </ul>
          {view.countries.map((c) => (
            <CountrySection
              key={c.code}
              country={c}
              state={countryState[c.anchor]}
              wide={wide}
              onToggle={(anchor, next) => setCountryState((s) => ({ ...s, [anchor]: next }))}
              note={february?.secondSemesterOnly.includes(c.code) ? "En la convocatoria de febrero, solo para el segundo semestre." : null}
              names={names}
              byDegree={Boolean(degree)}
              picked={picked}
              onPick={pick}
            />
          ))}

          {view.other.map((o) => (
            <details key={o.type} className={styles.other}>
              <summary>Otros programas: {o.name} ({formatAgreementCount(o.count)})</summary>
              <p className={styles.lead}>No son intercambios de estudios de un cuatrimestre o un curso, así que no cuentan en las cifras de arriba.</p>
              {o.countries.map((c) => (
                <p key={c.code} className={styles.otherRow}>
                  <strong>{c.name}:</strong>{" "}
                  {c.cities.map((x) => `${x.name} (${x.relations.map((r) => r.university).join(", ")})`).join(" · ")}
                </p>
              ))}
            </details>
          ))}
        </section>

        <section id="grados" aria-labelledby="grados-t" className={styles.block}>
          <h2 id="grados-t" className={styles.h2}>Destinos por grado</h2>
          <div className={styles.degrees}>
            {degrees.map((d) => {
              const withFicha = d.cities.filter((c) => c.slug);
              const rest = d.cities.length - withFicha.length;
              return (
                <section key={d.id} id={d.id} className={styles.degree} aria-labelledby={`${d.id}-t`}>
                  <h3 id={`${d.id}-t`} className={styles.degreeTitle}>{d.name}</h3>
                  <p className={styles.degreeTotals}>{formatTotals(d.totals)}</p>
                  {withFicha.length > 0 && (
                    <p className={styles.degreeCities}>
                      {withFicha.map((c, i) => (
                        <span key={c.slug}>{i > 0 && " · "}<Link to={`/city/${c.slug}`}>{c.name}</Link></span>
                      ))}
                      {rest > 0 && <span className={styles.degreeRest}> y {rest} {rest === 1 ? "ciudad" : "ciudades"} más</span>}
                    </p>
                  )}
                  <button type="button" className={styles.degreeBtn} onClick={() => showCountries(d.id)}>
                    Ver por país
                  </button>
                </section>
              );
            })}
          </div>
        </section>

        <UniversityOfficialInfo entry={entry} context="Plazos, requisitos y contacto que publica la propia universidad, cada uno con su fuente." />

        <section id="faq" aria-labelledby="faq-t" className={styles.block}>
          <h2 id="faq-t" className={styles.h2}>Preguntas frecuentes</h2>
          <div className={styles.faqs}>
            {faqs.map((f) => (
              <div key={f.q} className={styles.faq}>
                <h3 className={styles.faqQ}>{f.q}</h3>
                <p className={styles.faqA}>
                  {f.a}{" "}
                  <a href={f.source} target="_blank" rel="noopener noreferrer" className={styles.source}>Fuente ↗</a>
                </p>
              </div>
            ))}
          </div>
        </section>

        <p className={styles.fine}>
          Fuente: {entry.name}, portal de movilidad (datos del {formatExtractedAt(page.extractedAt)}), publicado con
          permiso de la universidad.{" "}
          <a href={page.source} target="_blank" rel="noopener noreferrer">Ver el portal ↗</a>{" "}
          Las plazas, fechas y requisitos de cada convocatoria los fija la universidad: confírmalos siempre con su
          Oficina de Relaciones Internacionales.
        </p>
      </main>

      {picked.length > 0 && (
        <div className={styles.compareBar} data-bottom-bar>
          <div className={styles.compareInner}>
            <p className={styles.compareInfo} role="status">
              {picked.map((s) => cityNames.get(s) ?? s).join(", ")}
              {picked.length === 1 && " · elige otro destino para comparar"}
            </p>
            <button type="button" className={styles.compareClear} aria-label="Quitar los destinos elegidos" onClick={() => setPicked([])}>Quitar</button>
            {picked.length > 1 && (
              <Link to={`/comparar?cities=${picked.join(",")}&view=compare`} className={styles.compareBtn}>Comparar {picked.length}</Link>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
