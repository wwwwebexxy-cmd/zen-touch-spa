import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import ForestStory from "./forest/ForestStory";
import styles from "./ResortExperience.module.css";

export default function ResortExperience() {
  return (
    <main>
      <section id="home" className={styles.hero}>
        <div className={styles.gridBackdrop} />
        <div className={styles.gradientBackdrop} />

        <div className={styles.heroContent}>
          <Container>
            <div className={styles.heroGrid}>
              <div className={styles.textContent}>
                <Reveal>
                  <div className={styles.heroEyebrow}>
                    <span className={styles.eyebrowLine} />
                    ZEN TOUCH SPA · AJMAN
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <h1 className={styles.heroTitle}>
                    Take a moment to <em>feel renewed.</em>
                  </h1>
                </Reveal>

                <Reveal delay={160}>
                  <h2 className={styles.heroSubheading}>
                    MASSAGE · WELLNESS · MEN&apos;S SPA
                  </h2>
                </Reveal>

                <Reveal delay={220}>
                  <div className={styles.heroDescription}>
                    <p>Step away from the rush and make room to unwind.</p>
                    <p>
                      Zen Touch Spa offers Thai, Arabic, deep tissue and relaxation treatments in Ajman.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={280}>
                  <div className={styles.heroActions}>
                    <a href="#services" className={styles.primaryButton}>Explore treatments</a>
                    <a href="#contact" className={styles.outlineButton}>Book an appointment</a>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={180} className={styles.heroGallery}>
                <div className={styles.galleryPanels} aria-label="Explore spa treatments">
                  {[
                    { image: "gallery-deep-tissue.webp", label: "Deep tissue", href: "#services" },
                    { image: "gallery-thai.webp", label: "Thai massage", href: "#experiences" },
                    { image: "gallery-moroccan.webp", label: "Moroccan bath", href: "#wellness" },
                    { image: "gallery-lotion.webp", label: "Lotion massage", href: "#experiences" },
                  ].map((panel, index) => (
                    <a key={panel.label} href={panel.href} className={styles.galleryPanel}>
                      <Image src={`/images/zentouch/${panel.image}`} alt="" fill priority={index < 2}
                        sizes="(max-width: 640px) 50vw, (max-width: 1023px) 40vw, 30vw" />
                      <span className={styles.panelLabel}>{panel.label}</span>
                    </a>
                  ))}
                </div>
                <p className={styles.galleryCaption}>Relax. Refresh. Rejuvenate.</p>
              </Reveal>
            </div>
          </Container>
        </div>
      </section>
      <ForestStory />
    </main>
  );
}
