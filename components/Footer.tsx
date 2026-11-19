
import Image from "next/image";
import Link from "next/link";
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa6";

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
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/planetdezign/",
    icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/planetdezign?gwpx=eW1sY2x1aTlrZHhv",
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1DyAYfaCZn/",
    icon: FaFacebookF,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <Newsletter />

      <footer className={styles.footer}>
        <div className={styles.main}>
          {/* BRAND */}

          <div className={styles.brand}>
            <Link
              href="/"
              className={styles.logo}
              aria-label="Planet Dezign home"
            >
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

          {/* NAVIGATION */}

         
<div className={styles.navigation}>
  {/* WHAT WE DO */}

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

  {/* COMPANY */}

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

  {/* CONNECT */}

  <div className={styles.column}>
    <h3>Connect</h3>

    <div className={styles.socialIcons}>
      {socials.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit Planet Dezign on ${item.label}`}
            title={item.label}
            className={styles.socialIcon}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  </div>
</div>

        </div>

        {/* BOTTOM */}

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
