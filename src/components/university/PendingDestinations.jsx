import Link from "../Link";
import { useUniversity } from "../../hooks/useUniversity";
import { formatAgreementCount, getUniversityPath } from "../../lib/universities";
import styles from "./University.module.css";

/**
 * Lo que la universidad tiene y MAbroad aún no enseña como ficha, en poco
 * espacio debajo de las tarjetas (pronto todos los destinos tendrán ficha):
 *  · Destinos sin ficha: una línea con enlace a la página de
 *    la universidad (/universidades/<id>), que los lista todos por país.
 *  · Programas que no son de estudios (MAGIS…): plegados, al final.
 */
export default function PendingDestinations() {
  const uni = useUniversity();
  if (!uni.filtering) return null;
  const { pending, other } = uni.view;
  if (!pending.length && !other.length) return null;
  return (
    <div className={styles.extraDest}>
      {pending.length > 0 && (
        <p className={styles.extraLine}>
          Y {pending.length === 1 ? "1 destino más" : `${pending.length} destinos más`} de {uni.entry.shortName} que aún no tienen ficha.{" "}
          <Link to={getUniversityPath(uni.entry.id)}>Verlos por país →</Link>
        </p>
      )}
      <OtherPrograms other={other} />
    </div>
  );
}

/**
 * «Otros programas: MAGIS»: plegado y discreto. No son intercambios de
 * estudios de un cuatrimestre o un curso, así que no cuentan en ningún
 * contador ni filtro; solo se listan por ciudad.
 */
function OtherPrograms({ other }) {
  if (!other.length) return null;
  const total = other.reduce((n, o) => n + o.relations.length, 0);
  return (
    <details className={styles.extraFold}>
      <summary>
        Otros programas: {other.map((o) => o.label).join(", ")} ({formatAgreementCount(total)})
      </summary>
      <p className={styles.extraNote}>No son intercambios de estudios de un cuatrimestre o un curso.</p>
      {other.map((o) => (
        <div key={o.type}>
          <p className={styles.otherName}>{o.name}</p>
          <ul className={styles.placeList}>
            {o.groups.map((g) => (
              <li key={g.key} className={styles.placeItem}>
                <span className={styles.placeCity}>{g.city}</span>
                <span className={styles.placeCount}>{g.country} · {formatAgreementCount(g.relations.length)}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </details>
  );
}
