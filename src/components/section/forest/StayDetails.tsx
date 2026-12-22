import Image from "next/image";
import { site } from "@/data/site";
import { Arrow, Botanical, Chapter, TextLink } from "./ForestPrimitives";
import styles from "./Forest.module.css";

const bookingLink = `https://wa.me/${site.phoneLink.replace(/\D/g, "")}`;

export function Benefits() {
  return <section className={styles.benefits} aria-labelledby="benefits-title"><div className={styles.wrap}><div className={styles.benefitsHeading}><span className={styles.eyebrow}>A treatment for your pace</span><h2 id="benefits-title">Make time for <em>yourself.</em></h2></div><ol className={styles.benefitList}>{[
    ["A choice of treatments", "Thai, Arabic, deep tissue and relaxation massage."],
    ["Traditional spa rituals", "Ask about our Moroccan bath and lotion massage."],
    ["Book directly with us", "Call or WhatsApp to discuss a convenient appointment."],
  ].map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}</ol></div></section>;
}

export function Contact() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.wrap}>
        <Chapter>Contact Zen Touch Spa</Chapter>
        <div className={styles.contactGrid}>
          <div>
            <h2 id="contact-title" className={styles.display}>Your moment to unwind<br /><em>starts here.</em></h2>
            <p className={styles.contactIntro}>Get in touch to ask about Thai, Arabic, deep tissue, Moroccan bath, lotion or relaxation treatments.</p>
            <a href={bookingLink} className={styles.solidButton} target="_blank" rel="noopener noreferrer">Book on WhatsApp<Arrow diagonal /></a>
          </div>
          <div className={styles.contactDetails}>
            <Botanical />
            <div>
              <h3>Find us in Ajman</h3>
              <address>{site.address}</address>
              <p><a href={`tel:${site.phoneLink}`}>{site.phone}</a></p>
              <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
              <TextLink href={site.mapsLink} external>View Zen Touch on Google Maps</TextLink>
            </div>
            <div className={styles.contactNote}>
              <span className={styles.eyebrow}>Let&apos;s make it personal</span>
              <p>Contact us directly for treatment details and appointment availability.</p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className={styles.mapSection}>
          <div className={styles.mapHeader}>
            <span className={styles.eyebrow}>Our Location</span>
            <h3 className={styles.mapTitle}>Zen Touch Spa</h3>
            <p className={styles.mapSubtitle}>Ajman · United Arab Emirates</p>
          </div>
          <div className={styles.mapContainer}>
            <iframe
              src={site.mapsEmbed}
              title="Zen Touch Spa location on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className={styles.mapIframe}
            />
          </div>
          <div className={styles.mapActions}>
            <a
              href={site.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapCta}
              aria-label="View Zen Touch Spa location on Google Maps"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              View Zen Touch Location on Google Maps
              <Arrow diagonal />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Invitation() {
  return (
    <section className={styles.invitation} aria-labelledby="invitation-title">
      <Image src="/images/zentouch/invitation-wide.webp" alt="A guest relaxing with herbal tea after a massage" fill sizes="100vw" className={styles.landscape} />
      <div className={styles.invitationShade} />
      <div className={styles.invitationContent}><span className={styles.eyebrow}>Zen Touch Spa · Ajman</span><h2 id="invitation-title">Leave the rush behind.<br /><em>Make room to reset.</em></h2><p>Your next moment of calm is only a message away.</p><a href={bookingLink} className={styles.lightButton} target="_blank" rel="noopener noreferrer">Book your appointment<Arrow diagonal /></a><span className={styles.invitationFoot}>Relax · Refresh · Rejuvenate</span></div>
    </section>
  );
}
