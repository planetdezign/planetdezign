import Image from "next/image";
import Link from "next/link";

import styles from "./Footer.module.css";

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
    <footer className={styles.footer}>
      {/* ==================================================
          PROJECT CTA
      ================================================== */}

      <section className={styles.cta}>
        <div className={styles.ctaGlow} />

        {/* Planet Dezign inspired splash */}
        <div className={styles.paint} aria-hidden="true">
          <span className={styles.paintMain} />
          <span className={styles.paintBlobOne} />
          <span className={styles.paintBlobTwo} />
          <span className={styles.paintDropOne} />
          <span className={styles.paintDropTwo} />
          <span className={styles.paintDropThree} />
        </div>

        <div className={styles.ctaContainer}>
          <div className={styles.ctaMeta}>
             

        

            
          </div>

          <div className={styles.ctaContent}>
            <h2>
              Let&apos;s make
              <br />
              something
              <br />
              <em>unforgettable.</em>
            </h2>

            <div className={styles.ctaRight}>
              <p>
                Have an idea, a space or a brand ready for its next chapter?
                Let&apos;s turn it into an experience people remember.
              </p>

              <Link href="/contact" className={styles.projectButton}>
                <span>Start a project</span>
                <i />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          WORD STRIP
      ================================================== */}

      <div className={styles.wordStrip}>
        <div className={styles.wordTrack}>
          <div>
            <span>Think.</span>
            <i />
            <span>Design.</span>
            <i />
            <span>Build.</span>
            <i />
            <span>Experience.</span>
            <i />
          </div>

          <div aria-hidden="true">
            <span>Think.</span>
            <i />
            <span>Design.</span>
            <i />
            <span>Build.</span>
            <i />
            <span>Experience.</span>
            <i />
          </div>

          <div aria-hidden="true">
            <span>Think.</span>
            <i />
            <span>Design.</span>
            <i />
            <span>Build.</span>
            <i />
            <span>Experience.</span>
            <i />
          </div>
        </div>
      </div>

      {/* ==================================================
          MAIN FOOTER
      ================================================== */}

      <div className={styles.main}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            <Image
              src="/logo/planet-dezign.png"
              alt="Planet Dezign"
              width={230}
              height={100}
            />
          </Link>

          <p className={styles.brandDescription}>
            We create retail spaces, brand environments and physical
            experiences designed to be seen, felt and remembered.
          </p>

         
        </div>

        {/* NAVIGATION */}

        <div className={styles.navigation}>
          <div className={styles.column}>
            <h3>What We Do</h3>

            <nav>
              {services.map((item) => (
                <Link href={item.href} key={item.label}>
                  <span>{item.label}</span>
                  <i />
                </Link>
              ))}
            </nav>
          </div>

          <div className={styles.column}>
            <h3>Company</h3>

            <nav>
              {company.map((item) => (
                <Link href={item.href} key={item.label}>
                  <span>{item.label}</span>
                  <i />
                </Link>
              ))}
            </nav>
          </div>

          <div className={styles.column}>
            <h3>Connect</h3>

            <nav>
              {socials.map((item) => (
                <a
                  href={item.href}
                  key={item.label}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{item.label}</span>
                  <i />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* ==================================================
          CONTACT
      ================================================== */}

      <div className={styles.contact}>
        <div className={styles.contactIntro}>
          <span>Say hello</span>

          <p>Start a conversation.</p>
        </div>

        <a
          href="mailto:contact@planetdezign.com"
          className={styles.email}
        >
          contact@planetdezign.com
        </a>

        <div className={styles.location}>
          <span>Based in</span>
          <p>Mumbai, India</p>
        </div>
      </div>

      {/* ==================================================
          GIANT BRAND
      ================================================== */}

      <div className={styles.brandStatement}>
        <div className={styles.brandTop}>
         
          
        </div>

        <div className={styles.bigBrand}>
          <span>PLANET</span>

          <strong>
            DE<span>Z</span>IGN
          </strong>
        </div>

        <div className={styles.brandSplash} aria-hidden="true">
          <span />
          <i />
          <b />
        </div>
      </div>

      {/* ==================================================
          BOTTOM
      ================================================== */}

      <div className={styles.bottom}>
        <p>© {year} Planet Dezign. All rights reserved.</p>

        <div className={styles.legal}>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>

        <a href="#top" className={styles.backTop}>
          <span>Back to top</span>

          <i>
            <b />
          </i>
        </a>
      </div>
    </footer>
  );
}