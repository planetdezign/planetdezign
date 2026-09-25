import Link from "next/link";
import styles from "./Services.module.css";

const services = [
  {
    number: "01",
    title: "Retail Projects",
    kicker: "Brand-led environments",
    description:
      "Immersive retail environments shaped around your brand, customer journey and the way people experience a space.",
    tags: ["Strategy", "Interiors", "Execution"],
    href: "/retail-projects",
    size: "large",
  },
  {
    number: "02",
    title: "Retail Displays",
    kicker: "Products, presented better",
    description:
      "Distinctive displays that turn products into focal points and create stronger moments of interaction.",
    tags: ["Display", "VM", "Fabrication"],
    href: "/retail-displays",
    size: "small",
  },
  {
    number: "03",
    title: "Custom Kiosks",
    kicker: "Small space. Big presence.",
    description:
      "Compact branded experiences designed to attract attention, engage customers and perform efficiently.",
    tags: ["Kiosks", "Experience", "Build"],
    href: "/kiosks",
    size: "small",
  },
  {
    number: "04",
    title: "Commercial Spaces",
    kicker: "Designed around people",
    description:
      "Functional commercial environments where identity, usability and thoughtful spatial planning work together.",
    tags: ["Workspace", "Planning", "Interiors"],
    href: "/commercial-spaces",
    size: "large",
  },
  {
    number: "05",
    title: "Factory Spaces",
    kicker: "Function meets environment",
    description:
      "Thoughtfully planned spaces built around operations, movement, efficiency and the people who use them.",
    tags: ["Planning", "Operations", "Execution"],
    href: "/factory-spaces",
    size: "large",
  },
  {
    number: "06",
    title: "Signage & Facade",
    kicker: "Built to be noticed",
    description:
      "Bold visual identities that transform buildings, strengthen brand presence and make places instantly recognisable.",
    tags: ["Signage", "Facade", "Identity"],
    href: "/signage-facade",
    size: "small",
  },
];

export default function Services() {
  return (
    <section className={styles.services} id="services">
      {/* BACKGROUND */}
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.backgroundText} aria-hidden="true">
        CREATE
      </div>

      <div className={styles.container}>
        {/* TOP LABEL */}
        {/* <div className={styles.topBar}>
          <div className={styles.sectionName}>
            <span />
          </div>

          <p className={styles.discipline}>
            Spaces · Displays · Experiences
          </p>
        </div> */}

        {/* INTRO */}
        <div className={styles.top}>
          <div className={styles.headingWrap}>
            {/* <span className={styles.eyebrow}>From thought to reality</span> */}

            <h2>
              Ideas made
              <br />
              <span>physical.</span>
            </h2>
          </div>

          <div className={styles.intro}>
            <span>Design that exists beyond the screen</span>

            <p>
              We turn brand thinking into environments people can walk into,
              interact with and remember.
            </p>

            <div className={styles.introLine}>
              <i />
              {/* <small>Strategy to final execution</small> */}
            </div>
          </div>
        </div>

        {/* SERVICES GRID */}
        <div className={styles.grid}>
          {services.map((service) => (
            <Link
              href={service.href}
              key={service.title}
              className={`${styles.card} ${
                service.size === "large" ? styles.large : styles.small
              }`}
            >
              {/* PLANET DEZIGN STYLE PAINT SPLASH */}
              <div className={styles.splash} aria-hidden="true">
                <span className={styles.splashCore} />

                <span className={`${styles.drop} ${styles.drop1}`} />
                <span className={`${styles.drop} ${styles.drop2}`} />
                <span className={`${styles.drop} ${styles.drop3}`} />
                <span className={`${styles.drop} ${styles.drop4}`} />
                <span className={`${styles.drop} ${styles.drop5}`} />
                <span className={`${styles.drop} ${styles.drop6}`} />
                <span className={`${styles.drop} ${styles.drop7}`} />
                <span className={`${styles.drop} ${styles.drop8}`} />

                <span className={`${styles.spike} ${styles.spike1}`} />
                <span className={`${styles.spike} ${styles.spike2}`} />
                <span className={`${styles.spike} ${styles.spike3}`} />
                <span className={`${styles.spike} ${styles.spike4}`} />
              </div>

              {/* GHOST NUMBER */}
              {/* <span className={styles.ghostNumber} aria-hidden="true">
                {service.number}
              </span> */}

              {/* TOP */}
              <div className={styles.cardTop}>
                {/* <span className={styles.number}>{service.number}</span> */}

                <div className={styles.status}>
                  {/* <span>Planet Dezign</span> */}
                </div>
              </div>

              {/* CONTENT */}
              <div className={styles.cardContent}>
                {/* <span className={styles.kicker}>{service.kicker}</span> */}

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className={styles.tags}>
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                {/* NO ARROW */}
                <div className={styles.explore}>
                  <span>Explore service</span>

                  <div>
                    <i />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* BOTTOM */}
        <div className={styles.bottom}>
          <div>
            {/* <span>Think.</span>
            <i />
            <span>Design.</span>
            <i />
            <span>Build.</span>
            <i />
            <span>Experience.</span> */}
          </div>

          {/* <p>
            From an idea on paper
            <br />
            to a place people remember.
          </p> */}
        </div>
      </div>
    </section>
  );
}
