import Container from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/data/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.topRow}>
          <Link href="/" className={styles.brand} aria-label="Zen Touch Spa home">
            <Image
              src="/images/zentouch/logo.jpeg"
              alt="Zen Touch Spa logo"
              className={styles.brandLogo}
              width={128}
              height={128}
            />
          </Link>

          <nav className={styles.footerNav} aria-label="Footer navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>{link.label}</Link>
            ))}
          </nav>
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.copyInfo}>
            <p>{site.tagline}</p>
            <p>{site.address}</p>
            <p><a href={`tel:${site.phoneLink}`}>{site.phone}</a> · <a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p>© {new Date().getFullYear()} Zen Touch Spa</p>
          </div>
          <div className={styles.socialLinks}>
            <a href={`tel:${site.phoneLink}`}>Call {site.phone}</a>
            <a href={site.mapsLink} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
