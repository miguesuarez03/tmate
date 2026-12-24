import styles from "./BentoHighlights.module.css";
import { responsiveImage } from "../../lib/images";
import PhotoCredit from "../PhotoCredit";

// Hueco de la foto de la tarjeta 1 (ver BentoHighlights.module.css). Escritorio:
// rejilla 1.4fr 1fr 1fr de hasta 1320px, ocupa 2 filas (~480×440). Hasta 860px,
// todo el ancho; hasta 540px, media rejilla (tarjeta baja).
const BENTO_PHOTO_SLOTS = [
  ["(max-width: 540px)", "50vw", 1.15],
  ["(max-width: 860px)", "100vw", 1.2],
  ["(min-width: 1320px)", "480px", 1.08],
  [null, "36vw", 1.08],
];

// Los 4 destacados de la ficha: la 1 con la foto de la ciudad y el resto con un
// degradado de marca. Algunos son avisos, no virtudes: el título es neutro.
export default function BentoHighlights({ highlights = [], cityName, cityImg }) {
  const items = highlights.slice(0, 4);
  if (!items.length) return null;

  return (
    <section className={styles.bento}>
      <h2 className={styles.title}>{cityName} en pocas palabras</h2>

      <ul className={styles.grid}>
        {items.map((text, i) => (
          <li key={i} className={`${styles.card} ${i === 0 ? styles.cardLarge : ""}`}>
            {i === 0 && cityImg && (
              <>
                <img {...responsiveImage(cityImg, { slots: BENTO_PHOTO_SLOTS })} alt={cityName} className={styles.cardImg} width={800} height={600} loading="lazy" decoding="async" />
                <div className={styles.cardOverlay} />
                <PhotoCredit src={cityImg} corner="bottom-right" />
              </>
            )}
            <div className={styles.cardContent}>
              <span className={styles.cardNum} aria-hidden="true">{i + 1}</span>
              <p className={styles.cardText}>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
