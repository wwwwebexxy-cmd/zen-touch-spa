import Image from "next/image";
import { Arrow, Chapter } from "./ForestPrimitives";
import styles from "./Forest.module.css";

const places = ["Thai & Arabic Massage", "Deep Tissue Massage", "Moroccan Bath"];

export default function Munnar() {
  return (
    <section id="munnar" className={styles.munnar} aria-labelledby="munnar-title">
      <Image src="/images/zentouch/spa-landscape.webp" alt="A private men's massage suite prepared for a treatment" fill sizes="100vw" className={styles.landscape} />
      <div className={styles.cinematicShade} />
      <div className={`${styles.wrap} ${styles.munnarContent}`}>
        <Chapter>Your time to reset</Chapter>
        <div className={styles.munnarHeading}><span className={styles.eyebrow}>A men&apos;s spa in Ajman</span><h2 id="munnar-title">Step into<br /><em>a softer pace.</em></h2><p>Settle in for a moment of calm.<br />Choose a treatment and take your time.</p></div>
        <div className={styles.places}>{places.map((place) => <a key={place} href="#services"><span>{place}</span><Arrow diagonal /></a>)}</div>
      </div>
    </section>
  );
}
