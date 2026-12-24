import Link from "../components/Link";
import { Navbar, Footer, SectionLabel } from "../components/Layout";
import { useSEO } from "../hooks/useSEO";
import { useNoIndex } from "../hooks/useNoIndex";
import { CITIES } from "../data/cities";
import { cityPhotoCredits } from "../lib/photoCredits";
import base from "./PrivacidadPage.module.css";
import styles from "./CreditosPage.module.css";

// Una fila por foto de Wikimedia Commons de cada ciudad. Sale de la misma
// tabla que los tamaños (src/data/wikimediaPhotos.js, npm run photos:meta):
// al cambiar una foto, esta página se actualiza sola.
const CREDITS = cityPhotoCredits(CITIES);

export default function CreditosPage() {
  useSEO({
    title: "Créditos y licencias | MAbroad",
    description: "Fotos, datos, mapas y software de terceros que usa MAbroad, con su autor o fuente y su licencia.",
  });
  useNoIndex();

  return (
    <div className={base.page}>
      <Navbar />

      <section className={base.hero}>
        <div className={base.heroContent}>
          <SectionLabel>Créditos</SectionLabel>
          <h1 className={base.heroTitle}>Créditos y licencias</h1>
          <p className={base.heroSub}>
            Gracias a quienes comparten sus fotos, sus datos y su código con licencias libres.
          </p>
        </div>
      </section>

      <main className={`${base.content} ${styles.content}`}>
        <h2>Fotos y vídeo</h2>
        <p>
          Las fotos de las ciudades son de{" "}
          <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>{" "}
          y se usan con licencias libres (Creative Commons, Arte Libre o dominio público). Cada foto
          lleva además su crédito en el pequeño icono ⓘ de una de sus esquinas, y abajo está la{" "}
          <a href="#fotos">lista completa</a>.
        </p>
        <p>
          Las fotos genéricas restantes son de Unsplash (Licencia Unsplash) y el vídeo de la portada,
          de Pexels (Licencia Pexels): ninguna de las dos exige atribución.
        </p>

        <h2>Datos</h2>
        <p>
          Cada dato lleva su fuente junto a él: en la ficha de cada ciudad, en el desglose de la nota y en
          las guías. Las cifras que no tienen fuente oficial se marcan como estimación de MAbroad, y las
          puntuaciones son valoración editorial nuestra, no datos oficiales. Las fuentes principales son:
        </p>
        <ul>
          <li>
            <strong>Clima:</strong> normales climatológicas 1991–2020 de los servicios meteorológicos
            nacionales (por ejemplo DWD, KNMI, Météo-France, Met Office o IPMA) y de la Organización
            Meteorológica Mundial, publicadas por NOAA-NCEI (dominio público). Cada ficha indica la estación
            y el servicio; cada uno tiene su licencia, como{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="license noopener noreferrer">CC BY 4.0</a>,
            la Licence Ouverte 2.0 o la Open Government Licence v3.0. Los datos de Irlanda son ©{" "}
            <a href="https://www.met.ie/about-us/specialised-services/open-data" target="_blank" rel="noopener noreferrer">Met Éireann</a>{" "}
            (CC BY 4.0), que no responde de errores ni omisiones; en Galway, MAbroad toma la celda de su
            rejilla 1991–2020 más cercana al centro y redondea los rangos. Los datos del Met Office: «Contains
            public sector information licensed under the{" "}
            <a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" target="_blank" rel="license noopener noreferrer">Open Government Licence v3.0</a>».
            En Kleve, Aarhus y Odense, MAbroad calcula las medias con los datos diarios del DWD y las
            observaciones del{" "}
            <a href="https://www.dmi.dk/friedata/guides-til-frie-data/vilkar-for-brug-af-data/" target="_blank" rel="noopener noreferrer">DMI</a>{" "}
            (CC BY 4.0; datos del DMI descargados el 4 de diciembre de 2026 y procesados por MAbroad); en Úbeda, con los datos diarios de 2002 a 2015 de la{" "}
            <a href="https://www.juntadeandalucia.es/datosabiertos/portal/dataset/raif-clima" target="_blank" rel="noopener noreferrer">RAIF de la Junta de Andalucía</a>{" "}
            (CC BY 4.0). En las ciudades sin una estación válida, las medias son una estimación de MAbroad
            con el reanálisis{" "}
            <a href="https://doi.org/10.24381/ee82e357" target="_blank" rel="noopener noreferrer">ERA5-Land</a>{" "}
            (CC BY 4.0): «Contains modified Copernicus Climate Change Service information 2026». Ni la
            Comisión Europea ni el ECMWF responden del uso que se haga de esta información.
            <span className={styles.sourceLogo}>
              Las normales de Portugal son del{" "}
              <a href="https://www.ipma.pt/pt/oclima/normais.clima/1991-2020/" target="_blank" rel="noopener noreferrer">
                Instituto Português do Mar e da Atmosfera (IPMA)
              </a>
              , que permite usarlas sin fines lucrativos citando la fuente:
              <a
                className={styles.logoLink}
                href="https://www.ipma.pt/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/logos/ipma.svg" alt="IPMA" width="160" height="36" loading="lazy" decoding="async" />
              </a>
            </span>
          </li>
          <li>
            <strong>Beca Erasmus+:</strong> grupos de países e importes de la convocatoria del{" "}
            <a href="https://www.sepie.es/" target="_blank" rel="noopener noreferrer">SEPIE</a> y de la Guía
            del Programa Erasmus+ de la Comisión Europea.
          </li>
          <li>
            <strong>Coste de vida, idioma, alojamiento y convenios:</strong> las webs oficiales de cada
            universidad y, en el modo «Mi universidad», el portal de movilidad de la universidad de origen.
            La ficha enlaza a la página concreta.
          </li>
          <li>
            <strong>Nota MAbroad:</strong>{" "}
            <a href="https://ec.europa.eu/eurostat" target="_blank" rel="noopener noreferrer">Eurostat</a>{" "}
            (jóvenes que ni trabajan ni estudian, reutilización permitida citando la fuente) y el Eurobarómetro
            Especial 540 de la Comisión Europea (idiomas); UNODC (homicidios) y OIT (jóvenes fuera de la UE),
            publicados por el{" "}
            <a href="https://data.worldbank.org/summary-terms-of-use" target="_blank" rel="noopener noreferrer">Banco Mundial</a>{" "}
            con licencia CC BY 4.0; el número de secciones de Erasmus Student Network; y el mejor puesto de
            cada ciudad en el THE World University Rankings de Times Higher Education, que citamos como dato
            sin reproducir sus tablas. El criterio está en el desglose de la nota de cada ficha.
          </li>
          <li>
            <strong>Distancias de la calculadora de la beca:</strong>{" "}
            <a href="https://nominatim.org/" target="_blank" rel="noopener noreferrer">Nominatim</a>, con datos
            © colaboradores de{" "}
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>{" "}
            (licencia ODbL).
          </li>
        </ul>

        <h2>Mapas y banderas</h2>
        <ul>
          <li>
            <strong>Mapa del mundo:</strong> geometrías de{" "}
            <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a>{" "}
            (dominio público), en el formato de world-atlas (licencia ISC), servidas desde nuestro dominio.
          </li>
          <li>
            <strong>Banderas:</strong> country-flag-icons (licencia MIT).
          </li>
        </ul>

        <h2>Tipografías y software</h2>
        <p>
          La web usa las tipografías Bricolage Grotesque y Fraunces (SIL Open Font License 1.1), servidas desde
          nuestro dominio, y librerías de código abierto como React, React Router, react-simple-maps y d3
          (licencias MIT, ISC y BSD), además de Vercel Web Analytics y Speed Insights. La lista completa, con
          la versión, la licencia y el aviso de copyright de cada paquete, está en el archivo de{" "}
          <a href="/licencias-terceros.txt">licencias de terceros</a>.
        </p>

        <h2 id="fotos">Fotos de las ciudades ({CREDITS.length})</h2>
        <table className={styles.table}>
          <caption className="sr-only">Foto de cada ciudad: autor, licencia y enlace a Wikimedia Commons</caption>
          <thead>
            <tr>
              <th scope="col">Ciudad</th>
              <th scope="col">Autor</th>
              <th scope="col">Licencia</th>
              <th scope="col"><span className="sr-only">Original</span></th>
            </tr>
          </thead>
          <tbody>
            {CREDITS.map((c) => (
              <tr key={`${c.slug}-${c.sourceUrl}`}>
                <th scope="row" className={styles.city}>
                  <Link to={`/city/${c.slug}`}>{c.city}</Link>
                  <span className={styles.country}>{c.country}</span>
                </th>
                <td data-label="Autor">{c.author}</td>
                <td data-label="Licencia">
                  {c.licenseUrl
                    ? <a href={c.licenseUrl} target="_blank" rel="license noopener noreferrer">{c.license}</a>
                    : c.license}
                </td>
                <td>
                  <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer">
                    Ver en Commons<span className="sr-only"> (foto de {c.city})</span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>

      <Footer />
    </div>
  );
}
