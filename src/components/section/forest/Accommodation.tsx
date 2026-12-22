import { Chapter, Photo, TextLink } from "./ForestPrimitives";
import styles from "./Forest.module.css";

const comforts = [
  ["Thai & Arabic Massage", "Traditional techniques for a restorative, unhurried session."],
  ["Deep Tissue Massage", "Focused pressure to help ease everyday muscle tension."],
  ["Lotion & Relaxation Massage", "A soothing treatment shaped around your preferred pace."],
];

export default function Accommodation() {
  return (
    <section id="treatment-intro" className={styles.accommodation} aria-labelledby="stay-title">
      <div id="accommodation" className={styles.wrap}>
      <div className={styles.stayHeader}><Chapter>Find your treatment</Chapter><h2 id="stay-title" className={styles.display}>Choose a calmer <em>kind of care.</em></h2></div>
        <div className={styles.stayComposition}>
          <Photo src="cottage" alt="A guest receiving a shoulder massage in a private treatment room" className={styles.cottagePhoto} sizes="(max-width: 760px) 100vw, 72vw" />
          <div className={styles.stayPanel}>
            <span className={styles.eyebrow}>Zen Touch Spa · Ajman</span>
            <h3>Massage &amp;<br /> <em>wellness</em></h3>
            <p>From traditional massage to a Moroccan bath, find a treatment that suits the way you want to unwind.</p>
            <TextLink href="#services">View treatments</TextLink>
          </div>
          <span className={styles.staySideNote}>Rest comes naturally here</span>
        </div>
        <div id="cottage-details" className={styles.cottageDetails}>
          <Photo src="balcony" alt="A therapist providing a gentle foot reflexology treatment" className={styles.balconyPhoto} sizes="(max-width: 760px) 40vw, 20vw" />
          <div className={styles.comfortList}>
            {comforts.map(([title, body]) => <div className={styles.comfort} key={title}><div><h3>{title}</h3><p>{body}</p></div></div>)}
            <TextLink href="#contact">Ask about an appointment</TextLink>
          </div>
          <p className={styles.stayQuote}>Less tension.<br />More <em>ease.</em></p>
        </div>
      </div>
    </section>
  );
}
