import { FileDown } from "lucide-react";
import Price from "./Price";
import { PRIVATE_TOURS, ALL_BROCHURES_PDF } from "@/lib/privateTours";
import styles from "./PrivateTourList.module.css";

/**
 * The four ready-made private tours, each with its printable brochure.
 * Used on the home page and /private-tours. "Enquire" deep-links to the
 * /private-tours form with the tour preselected (ContactForm reads ?tour=).
 */
export default function PrivateTourList() {
  return (
    <>
      <div className={styles.grid}>
        {PRIVATE_TOURS.map((t) => (
          <article key={t.id} id={t.id} className={styles.card}>
            <div
              className={styles.photo}
              style={{ backgroundImage: `url(${t.image})`, backgroundPosition: t.focus ?? "center" }}
              role="img"
              aria-label={t.title}
            >
              <span>{t.area}</span>
            </div>
            <div className={styles.body}>
              <h3>{t.title}</h3>
              <p className={styles.lead}>{t.lead}</p>
              <ul className={styles.highlights}>
                {t.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <p className={styles.price}>
                <b>
                  <Price aud={t.price} />
                </b>{" "}
                for {t.baseGuests} guests
                <small>
                  + <Price aud={t.extraGuest} /> per extra guest, up to 16. All-inclusive.
                </small>
              </p>
              <div className={styles.actions}>
                <a href={`/private-tours?tour=${t.id}#enquire`} className="btn btn-wine">
                  Enquire
                </a>
                <a href={t.brochure} className="btn btn-outline" target="_blank" rel="noopener">
                  <FileDown size={16} aria-hidden="true" /> Brochure (PDF)
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className={styles.footnote}>
        Every tour is just your group, with pickup and drop-off at your Sydney accommodation.
        Full refund if cancelled more than 72 hours before the tour.{" "}
        <a href={ALL_BROCHURES_PDF} target="_blank" rel="noopener">
          Download all four brochures (PDF)
        </a>
      </p>
    </>
  );
}
