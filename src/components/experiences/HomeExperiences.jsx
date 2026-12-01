import { useEffect, useId, useState } from "react";
import Flag from "../Flag";
import { useSearchParams } from "react-router";
import Link from "../Link";
import { FOUNDER_EXPERIENCE, HOME_EXPERIENCES_REPLACE_FOUNDER_AT } from "../../data/cityExperiences";
import { getAllExperiences, getFounderEntry, getCityBySlug } from "../../lib/cities";
import { SectionLabel, MASymbol } from "../Layout";
import { IconUniversidad, IconPin } from "../icons";
import ExperienceCard from "./ExperienceCard";
import ShareExperienceModal from "./ShareExperienceModal";
import styles from "./Experiences.module.css";

/**
 * Experiencias de la portada, con tres estados automáticos:
 * - Sin ninguna experiencia real aprobada → solo «Mi experiencia»: quién está
 *   detrás de MAbroad y por qué, con el botón «Comparte la tuya».
 * - Con alguna, pero menos de HOME_EXPERIENCES_REPLACE_FOUNDER_AT → «Mi
 *   experiencia» y, debajo, en una sección aparte, las tarjetas de la gente.
 * - Desde ese umbral → solo las tarjetas, y la del fundador queda como una más.
 * Los datos salen de src/data/cityExperiences.js (solo lo aprobado a mano).
 */
export default function HomeExperiences() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [shareOpen, setShareOpen] = useState(false);
  const titleId = useId();
  const founderTitleId = useId();
  const experiences = getAllExperiences();

  // El menú lateral enlaza aquí con ?accion=compartir para abrir el
  // formulario directamente.
  useEffect(() => {
    if (searchParams.get("accion") !== "compartir") return;
    setShareOpen(true);
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.delete("accion");
      return params;
    }, { replace: true });
  }, [searchParams, setSearchParams]);

  const modal = <ShareExperienceModal open={shareOpen} onClose={() => setShareOpen(false)} />;
  // Con pocos testimonios, el bloque del fundador se queda y las tarjetas van
  // debajo; desde el umbral, las tarjetas lo sustituyen.
  const showFounderStory = experiences.length < HOME_EXPERIENCES_REPLACE_FOUNDER_AT;

  return (
    <>
      {showFounderStory && (
        <section className={styles.section} aria-labelledby={founderTitleId}>
          <FounderStory titleId={founderTitleId} onShare={() => setShareOpen(true)} />
        </section>
      )}

      {experiences.length > 0 && (
        <section
          className={`${styles.section} ${styles.sectionCompact}${showFounderStory ? ` ${styles.sectionAfter}` : ""}`}
          aria-labelledby={titleId}
        >
          {/* Compacta: título pequeño, tarjetas estrechas y consejos plegados. */}
          <div className={styles.compactHeader}>
            <h2 id={titleId} className={styles.compactTitle}>Erasmus contados por quien los vive</h2>
            <p className={styles.compactSub}>Experiencias reales de estudiantes, leídas una a una antes de publicarlas.</p>
          </div>

          <div className={styles.cardsRow}>
            {experiences.map((e, i) => (
              <ExperienceCard key={`${e.citySlug}-${e.name}-${i}`} entry={e} showCity />
            ))}
            {/* La del fundador solo como tarjeta cuando ya no está su bloque. */}
            {!showFounderStory && <ExperienceCard entry={getFounderEntry()} showCity />}
          </div>

          {/* Con el bloque del fundador encima, su botón «Comparte la tuya» ya está a la vista. */}
          {!showFounderStory && (
            <div className={styles.ctaBar}>
              <p className={styles.ctaText}>
                <strong>¿Has estado de intercambio?</strong> Tu experiencia es justo lo que le falta al siguiente que se va.
              </p>
              <button type="button" className={styles.primaryBtn} onClick={() => setShareOpen(true)}>
                Comparte la tuya
              </button>
            </div>
          )}
        </section>
      )}
      {modal}
    </>
  );
}

/** «Mi experiencia»: el fundador, su foto (o un hueco de marca) y su porqué. */
function FounderStory({ titleId, onShare }) {
  const f = FOUNDER_EXPERIENCE;
  const city = getCityBySlug(f.citySlug);

  return (
    <div className={styles.founder}>
      <figure className={styles.founderPhoto}>
        {f.photo ? (
          <img src={f.photo} alt={`${f.name}, ${f.role}`} width={800} height={1000} loading="lazy" decoding="async" />
        ) : (
          <div className={styles.founderPlaceholder} aria-hidden="true">
            <span className={styles.founderInitial}>{f.name.charAt(0)}</span>
            <span className={styles.founderMark}><MASymbol size={64} light /></span>
          </div>
        )}
        <figcaption className={styles.founderChip}>
          <Flag emoji={city?.emoji} /> Erasmus en {city?.name || f.hostUniversity}
        </figcaption>
      </figure>

      <div className={styles.founderBody}>
        <SectionLabel color="var(--color-teal)">Mi experiencia</SectionLabel>
        <h2 id={titleId} className={styles.founderTitle}>Hola, soy {f.name}.</h2>
        <div className={styles.founderStory}>
          {f.story.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        <ul className={styles.founderFacts}>
          <li><IconUniversidad size={26} /> <span>{f.studies} · {f.homeUniversity}</span></li>
          <li>
            <IconPin size={26} />
            <span>
              Erasmus en la {f.hostUniversity}
              {city && <> · <Link to={`/city/${city.slug}`}>Ver {city.name}</Link></>}
            </span>
          </li>
        </ul>

        <div className={styles.founderActions}>
          <button type="button" className={styles.primaryBtn} onClick={onShare}>Comparte la tuya</button>
          <span className={styles.founderHint}>La leemos antes de publicarla.</span>
        </div>
      </div>
    </div>
  );
}
