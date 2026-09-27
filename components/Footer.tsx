import Image from "next/image";
import Link from "next/link";

import styles from "./Footer.module.css";
import Newsletter from "./Newsletter";

const services = [
  { label: "Retail Projects", href: "/retail-projects" },
  { label: "Retail Displays", href: "/retail-displays" },
  { label: "Custom Kiosks", href: "/kiosks" },
  { label: "Commercial Spaces", href: "/commercial-spaces" },
  { label: "Factory Spaces", href: "/factory-spaces" },
  { label: "Signage & Facade", href: "/signage-facade" },
];

const company = [
  { label: "About Us", href: "/about" },
  { label: "Awards", href: "/awards" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "YouTube", href: "#" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
    <Newsletter/>
    <footer className={styles.footer}>
      <div className={styles.main}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo} aria-label="Planet Dezign home">
            <Image
              src="/logo/planet-dezign.png"
              alt="Planet Dezign"
              width={415}
              height={171}
            />
          </Link>

          <p className={styles.brandDescription}>
            We create retail spaces, brand environments and physical
            experiences designed to be seen, felt and remembered.
          </p>
        </div>

        <div className={styles.navigation}>
          <div className={styles.column}>
            <h3>What We Do</h3>
            <nav aria-label="Services">
              {services.map((item) => (
                <Link href={item.href} key={item.label}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className={styles.column}>
            <h3>Company</h3>
            <nav aria-label="Company">
              {company.map((item) => (
                <Link href={item.href} key={item.label}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className={styles.column}>
            <h3>Connect</h3>
            <nav aria-label="Social media">
              {socials.map((item) => (
                <a
                  href={item.href}
                  key={item.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* <div className={styles.contact}>
        <div className={styles.contactIntro}>
          <span>Say hello</span>
          <p>Start a conversation.</p>
        </div>

        <a href="mailto:contact@planetdezign.com" className={styles.email}>
          contact@planetdezign.com
        </a>

        <div className={styles.location}>
          <span>Based in</span>
          <p>Mumbai, India</p>
        </div>
      </div> */}

      <div className={styles.bottom}>
        <p>© {year} Planet Dezign. All rights reserved.</p>

        <div className={styles.legal}>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>

        <a href="#top" className={styles.backTop}>
          Back to top
        </a>
      </div>
    </footer>
    </>
  );
}
