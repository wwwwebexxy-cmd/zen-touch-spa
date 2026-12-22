import { Botanical, Chapter, Photo } from "./ForestPrimitives";
import styles from "./Forest.module.css";

export default function Wellness() {
  return (
    <section id="wellness" className={styles.wellness} aria-labelledby="wellness-title">
      <div className={styles.wrap}>
        <Chapter>Treatments for your wellbeing</Chapter>
        <div className={styles.wellnessGrid}>
          <div className={styles.wellnessHeading}><h2 id="wellness-title" className={styles.display}>Make room<br />for <em>recovery.</em></h2><Botanical /><p>Choose the treatment.<br />Take a moment for yourself.</p></div>
          <figure className={styles.poolFigure}><Photo src="pool" alt="A therapist providing a gentle Thai massage on a treatment bed" className={styles.poolPhoto} /><figcaption><span>Thai Massage</span><span>Traditional techniques, at your pace.</span></figcaption></figure>
          <figure className={styles.spaFigure}><Photo src="spa" alt="A guest unwinding in a softly lit hammam room" className={styles.spaPhoto} sizes="(max-width: 760px) 75vw, 34vw" /></figure>
          <div className={styles.spaCopy}><span className={styles.eyebrow}>Deep Tissue &amp; Relaxation</span><h3>A moment to pause.<br /><em>Space to unwind.</em></h3><p>Explore focused deep tissue massage or a gentler relaxation session. Our team can help you choose.</p><span className={styles.smallRule} /></div>
        </div>
      </div>
    </section>
  );
}
