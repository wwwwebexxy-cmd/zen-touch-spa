import { Chapter, Photo } from "./ForestPrimitives";
import styles from "./Forest.module.css";

export default function Dining() {
  return (
    <section id="dining" className={styles.dining} aria-labelledby="dining-title">
      <div className={styles.wrap}>
        <Chapter>Massage &amp; wellness</Chapter>
        <div className={styles.diningHeading}><h2 id="dining-title" className={styles.display}>Find your rhythm.<br /><em>Leave refreshed.</em></h2><p>Traditional techniques.<br />A quieter setting.<br />Time to focus on yourself.</p></div>
        <div className={styles.restaurantGrid}>
          <Photo src="dining" alt="An Arabic shoulder massage in a warm private spa room" className={styles.diningPhoto} />
          <div className={styles.restaurantCopy}><span className={styles.eyebrow}>Thai &amp; Arabic Massage</span><h3>Choose a<br /><em>gentler pace.</em></h3><p>Explore traditional Thai and Arabic massage treatments at Zen Touch Spa. Contact us to discuss the session that suits you.</p><span className={styles.smallRule} /></div>
        </div>
        <div className={styles.coolBarRow}>
          <div className={styles.coolBarCopy}><span className={styles.eyebrow}>Moroccan Bath</span><h3>A cleansing<br /><em>spa ritual.</em></h3><p>Make time for a Moroccan bath treatment. Ask our team about availability and session details.</p></div>
          <figure className={styles.tableFigure}><Photo src="table" alt="Traditional black soap and a bath mitt prepared for a Moroccan bath" className={styles.tablePhoto} sizes="(max-width: 760px) 90vw, 36vw" /><figcaption>A ritual to slow the day down.</figcaption></figure>
          <span className={styles.verticalNote}>Take time to unwind</span>
        </div>
      </div>
    </section>
  );
}
