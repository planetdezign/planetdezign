import Image from "next/image";
import Link from "next/link";
import styles from "./ProjectShowcase.module.css";

const projects = [
  {
    id: "01",
    title: "Retail Projects",
    category: "Retail Environments",
    image: "/projects/retail.jpg",
    href: "/retail-projects",
    layout: "large",
  },
  {
    id: "02",
    title: "Signage & Facade",
    category: "Brand Visibility",
    image: "/projects/signage.jpg",
    href: "/signage-facade",
    layout: "small",
  },
  {
    id: "03",
    title: "Retail Displays",
    category: "In-store Experiences",
    image: "/projects/displays.jpg",
    href: "/retail-displays",
    layout: "small",
  },
  {
    id: "04",
    title: "Custom Kiosks",
    category: "Interactive Spaces",
    image: "/projects/kiosks.jpg",
    href: "/kiosks",
    layout: "small",
  },
  {
    id: "05",
    title: "Commercial Spaces",
    category: "Spatial Design",
    image: "/projects/commercial.jpg",
    href: "/commercial-spaces",
    layout: "wide",
  },
];

export default function ProjectShowcase() {
  return (
    <section className={styles.showcase}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>
              01 / Selected Work
            </span>

            <h2>
              Spaces that speak
              <br />
              <em>for themselves.</em>
            </h2>
          </div>

          <p className={styles.intro}>
            A glimpse into the environments, experiences and
            brand spaces we&apos;ve brought to life.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <Link
              href={project.href}
              key={project.id}
              className={`${styles.project} ${
                project.layout === "large"
                  ? styles.large
                  : project.layout === "wide"
                    ? styles.wide
                    : ""
              }`}
            >
              <div className={styles.imageWrap}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 700px) 100vw, 60vw"
                  className={styles.image}
                />
              </div>

              <div className={styles.overlay}>
                <div>
                  <span className={styles.category}>
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>
                </div>

                <span className={styles.arrow}>↗</span>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.footer}>
          <span>
            Designed with purpose. Built for impact.
          </span>

          <Link href="/retail-projects" className={styles.viewAll}>
            Explore our work <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}