import Image from "next/image";
import styles from "./Experiences.module.css";

const experiences = [
  {
    id: "thai",
    title: "Thai Massage",
    image: "service-thai.webp",
    points: [
      "Traditional stretching techniques",
      "Pressure-point massage techniques",
      "Helps relieve muscle tension",
      "Supports flexibility and circulation",
      "Promotes relaxation and body balance",
    ],
  },
  {
    id: "arabic",
    title: "Arabic Massage",
    image: "service-arabic.webp",
    points: [
      "Traditional Arabic massage techniques",
      "Smooth, rhythmic movements",
      "Helps ease muscle tension",
      "Supports healthy blood circulation",
      "Encourages deep relaxation",
    ],
  },
  {
    id: "deep-tissue",
    title: "Deep Tissue Massage",
    image: "service-deep-tissue.webp",
    points: [
      "Focused on muscle recovery",
      "Supports relief from muscle tension",
      "Tailored to your individual needs",
      "A choice for stress relief and relaxation",
      "Enjoyed in a calm, hygienic environment",
    ],
  },
  {
    id: "moroccan-bath",
    title: "Moroccan Bath",
    image: "service-moroccan.webp",
    points: [
      "A traditional cleansing ritual",
      "A soothing steam session",
      "Moroccan black soap",
      "Professional exfoliation to remove dead skin",
      "Leaves skin feeling soft, smooth and refreshed",
    ],
  },
  {
    id: "lotion",
    title: "Lotion Massage",
    image: "service-lotion.webp",
    points: [
      "A professional lotion massage treatment",
      "Tailored to your individual needs",
      "Supports muscle recovery and tension relief",
      "A relaxing way to unwind",
      "Enjoyed in a calm, hygienic spa environment",
    ],
  },
  {
    id: "relaxation",
    title: "Relaxation Massage",
    image: "service-relaxation.webp",
    points: [
      "Designed for complete relaxation",
      "A way to unwind after a busy day",
      "Tailored to your individual needs",
      "Professional care from experienced therapists",
      "A calm, elegant and hygienic setting",
    ],
  },
];

export default function Experiences() {
  return (
    <section
      id="services"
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
            Experienced therapists offer professional massage and wellness
            treatments tailored to your individual needs. Choose a service for
            stress relief, muscle recovery or complete relaxation in a calm,
            elegant and hygienic environment.
          </p>

          <ol className={styles.experiences}>
            {experiences.map((experience, index) => (
              <li key={experience.id}>
                <details className={styles.experience}>
                  <summary className={styles.summary}>
                    <span className={styles.serviceThumb}>
                      <Image
                        src={`/images/zentouch/${experience.image}`}
                        alt=""
                        fill
                        sizes="(max-width: 380px) 68px, 112px"
                      />
                    </span>
                    <div className={styles.servicePoint}>
                      <span className={styles.number}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3>{experience.title}</h3>
                    </div>
                    <span className={styles.toggle} aria-hidden="true">
                      <svg viewBox="0 0 20 20" fill="none">
                        <path d="m4 7 6 6 6-6" />
                      </svg>
                    </span>
                  </summary>
                  <ul className={styles.description}>
                    {experience.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ol>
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
            {/* <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M14 2v24M2 14h24M5.5 5.5l17 17m-17 0 17-17" />
            </svg> */}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
