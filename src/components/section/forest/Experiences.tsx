import Image from "next/image";
import styles from "./Experiences.module.css";

const experiences = [
  {
    id: "thai",
    title: "Thai Massage",
    description:
      "Traditional Thai massage techniques and assisted stretches in a calm, professional setting.",
  },
  {
    id: "arabic",
    title: "Arabic Massage",
    description:
      "Choose an Arabic massage treatment and take a little time to relax and reset.",
  },
  {
    id: "deep-tissue",
    title: "Deep Tissue Massage",
    description:
      "A focused massage option for guests looking to ease muscle tension and unwind.",
  },
  {
    id: "moroccan-bath",
    title: "Moroccan Bath",
    description:
      "Make time for a traditional bath ritual. Ask the Zen Touch team about availability and details.",
  },
  {
    id: "lotion",
    title: "Lotion Massage",
    description:
      "A soothing massage using lotion, with the session paced to your comfort.",
  },
  {
    id: "relaxation",
    title: "Relaxation Massage",
    description:
      "A gentler treatment for slowing down and enjoying a quiet moment of wellbeing.",
  },
];

export default function Experiences() {
  return (
    <section
      id="experiences"
      className={styles.section}
      aria-labelledby="experiences-heading"
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            YOUR TREATMENT MENU
          </p>
          <h2 id="experiences-heading" className={styles.heading}>
            Your time to pause.
            <em>Your way to unwind.</em>
          </h2>
          <p className={styles.intro}>
            Discover our massage and spa treatments. Contact us to find out more or arrange an appointment.
          </p>

          <div className={styles.experiences}>
            {experiences.map((experience) => (
              <details
                key={experience.id}
                name="zen-touch-services"
                className={styles.experience}
                open={experience.id === "thai"}
              >
                <summary className={styles.summary}>
                  <h3>{experience.title}</h3>
                  <span className={styles.toggle} aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                      <path d="M4 7l6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <p className={styles.description}>{experience.description}</p>
              </details>
            ))}
          </div>
          <p className={styles.footnote}>ZEN TOUCH SPA · AJMAN · MEN&apos;S WELLNESS</p>
        </div>

        <figure className={styles.visual}>
          <div className={styles.imageFrame}>
            <Image
              src="/images/zentouch/experience-calm.webp"
              alt="A guest enjoying a gentle relaxation massage in a calm spa room"
              fill
              sizes="(max-width: 760px) 90vw, (max-width: 1600px) 43vw, 640px"
              className={styles.image}
            />
            <span className={styles.imageLabel}>A MOMENT TO RESET</span>
          </div>
          <figcaption className={styles.caption}>
            <span>Take a little time for yourself</span>
            <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M14 2v24M2 14h24M5.5 5.5l17 17m-17 0 17-17" />
            </svg>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
