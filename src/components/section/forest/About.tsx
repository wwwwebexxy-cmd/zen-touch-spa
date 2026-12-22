import { Botanical, Chapter, Photo, TextLink } from "./ForestPrimitives";
import styles from "./Forest.module.css";

export default function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.wrap}>
        <div className={styles.chapterHeader}><Chapter>The Zen Touch way</Chapter><span className={styles.place}>Ajman · United Arab Emirates</span></div>
        <div className={styles.aboutGrid}>
          <figure className={styles.aboutFigure}>
            <Photo src="intro" alt="A guest enjoying a calming head and temple massage in a softly lit spa room" className={styles.aboutPhoto} sizes="(max-width: 760px) 90vw, 48vw" />
            <figcaption><span>A little time just for you.</span><span>Zen Touch Spa · Ajman</span></figcaption>
          </figure>
          <div className={styles.aboutCopy}>
            <h2 id="about-title" className={styles.display}>Make space for <em>wellbeing.</em></h2>
            <p className={styles.lead}>A calmer pace.<br />A moment to reset.</p>
            <p>Welcome to Zen Touch Spa, a men&apos;s spa in Ajman for massage and wellness treatments. Choose from Thai, Arabic, deep tissue, Moroccan bath, lotion and relaxation services.</p>
            <div className={styles.natureNote}><Botanical /><p>Relax. Refresh. Rejuvenate.<br /><span>Thoughtful treatments in a calm setting.</span></p></div>
            <TextLink href="#services">Explore our treatments</TextLink>
          </div>
        </div>
        <div className={styles.aboutFoot}><span>Take a breath.</span><span>Find your rhythm.</span><span>Leave feeling refreshed.</span></div>
      </div>
    </section>
  );
}
