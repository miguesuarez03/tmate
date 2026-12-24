import { useUniversity } from "../../hooks/useUniversity";
import styles from "./University.module.css";

/**
 * «Mostrando X destinos para [grado] en Loyola · Ver todos los destinos».
 * Solo con el modo universidad activo; «Ver todos» pausa el filtro sin
 * quitar la universidad (las tarjetas siguen con su distintivo de convenios).
 * @param {{ count: number, lead?: string }} props  destinos que se están
 *   enseñando (o, con `lead="Buscando entre"`, entre los que se busca)
 * `erasmusOnly`: rankings con beca Erasmus+, que dejan fuera los destinos en los
 *   que tu universidad solo tiene convenio bilateral (también con «Ver todos»).
 */
export default function UniversityBanner({ count, lead = "Mostrando", erasmusOnly = false }) {
  const uni = useUniversity();
  if (!uni.active) return null;
  const name = uni.entry.shortName;
  const note = erasmusOnly && uni.view && [...uni.view.slugs].some(uni.bilateralOnly)
    ? `Sin los destinos en los que ${name} solo tiene convenio bilateral.`
    : null;
  const who = uni.degreeName ? `para ${uni.degreeName} en ${name}` : `con convenio de ${name}`;
  return (
    <div className={styles.banner} role="status">
      {uni.showAll ? (
        <span>
          {erasmusOnly ? "Ranking entre todos los destinos" : "Mostrando todos los destinos"} ·{" "}
          <button type="button" className={styles.linkBtn} onClick={() => uni.setShowAll(false)}>
            Ver solo los de {name}
          </button>
        </span>
      ) : (
        <span>
          {lead} <strong>{count}</strong> destino{count === 1 ? "" : "s"} {who} ·{" "}
          <button type="button" className={styles.linkBtn} onClick={() => uni.setShowAll(true)}>
            Ver todos los destinos
          </button>
        </span>
      )}
      {note && <span> {note}</span>}
    </div>
  );
}
