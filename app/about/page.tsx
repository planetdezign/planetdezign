import Image from "next/image";
import Link from "next/link";
import styles from "./About.module.css";

const expertise = [
  "Retail Store Design",
  "Shop-in-Shops",
  "Custom Kiosks",
  "POP Displays",
  "Visual Merchandising",
  "Experiential Installations",
  "Brand Activation Spaces",
  "Signage & Facades",
];

const stats = [
  {
    number: "25+",
    label: "Years of Experience",
  },
  {
    number: "3000+",
    label: "Retail Projects",
  },
  {
    number: "100+",
    label: "Cities & Towns",
  },
  {
    number: "23+",
    label: "POPAI Awards",
  },
];

const values = [
  {
    number: "01",
    title: "Curious",
    text: "We question the expected and look for better ways to shape experiences.",
  },
  {
    number: "02",
    title: "Bold",
    text: "We turn strong ideas into distinctive spaces that make brands visible.",
  },
  {
    number: "03",
    title: "Crafted",
    text: "From materials to detailing, we believe every element contributes to the experience.",
  },
  {
    number: "04",
    title: "Collaborative",
    text: "Design works best when strategy, creativity, craftsmanship and people come together.",
  },
];

export default function AboutPage() {
  return (
    <main className={styles.page}>
      {/* ========================================
          HERO
      ======================================== */}

      <section className={styles.hero}>
        <div className={styles.heroGrid} />

        <div className={styles.heroSplash}>
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className={styles.container}>
          <div className={styles.heroContent}>
           

            <h1>
              We don&apos;t just
              <br />
              design <span>spaces.</span>
            </h1>

            <div className={styles.heroBottom}>
              <div className={styles.heroStatement}>
                <span>We design what</span>
                <strong>people remember.</strong>
              </div>

              <p>
                Planet Dezign is a pioneering retail and experiential design
                company transforming commercial spaces into powerful,
                meaningful brand experiences.
              </p>
            </div>
          </div>

          <div className={styles.heroImage}>
            <Image
              src="/images/abouthero1.jpg"
              alt="Planet Dezign retail project"
              fill
              priority
              sizes="(max-width: 700px) 90vw, 1180px"
            />
          </div>
        </div>
      </section>

      {/* ========================================
          COMPANY STORY
      ======================================== */}

      <section className={styles.story}>
        <div className={styles.container}>
          <div className={styles.sectionIntro}>
            

            <h2>
              Built on ideas.
              <br />
              Shaped by <span>experience.</span>
            </h2>
          </div>

          <div className={styles.storyLayout}>
            <div className={styles.storyImage}>
              <Image
                src="/images/abouthero2.jpg"
                alt="Planet Dezign design and execution"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
              />

              <span className={styles.imageNumber}>25+</span>
            </div>

            <div className={styles.storyContent}>
              <span className={styles.storyStar}>✦</span>

              <p className={styles.largeCopy}>
                For more than two decades, we&apos;ve been transforming ideas
                into physical spaces that connect brands with people.
              </p>

              <div className={styles.storyText}>
                <p>
                  Planet Dezign was founded with a vision to bridge the gap
                  between global design innovation and the evolving Indian
                  retail landscape. Since then, we have been shaping how
                  brands engage with consumers in physical environments.
                </p>

                <p>
                  Under the leadership of Directors Sukanya Bose and Amit
                  Kumar Dey, Planet Dezign has grown into a trusted design
                  partner for leading national and international brands.
                </p>

                <p>
                  Our multidisciplinary team of designers, architects and
                  strategists creates bespoke retail environments that bring
                  together creativity, functionality and strategic brand
                  storytelling.
                </p>

                <p>
                  From the first idea to final execution, every project is
                  approached as an opportunity to create something
                  distinctive, relevant and memorable.
                </p>
              </div>

              <Link href="/contact" className={styles.textLink}>
                <span>Work with us</span>
                <i></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          EXPERIENCE / IMPACT
      ======================================== */}

      <section className={styles.impact}>
        <div className={styles.impactShape} />

        <div className={styles.container}>
          <div className={styles.impactHeader}>
            <div>
              

              <h2>
                Experience built
                <br />
                across <span>markets.</span>
              </h2>
            </div>

            <p>
              With more than 3,000 successfully executed retail projects
              across 100+ cities and towns in India, along with projects in
              Nepal, Bangladesh and Dubai, our work has evolved across
              markets, formats and brand categories.
            </p>
          </div>

          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <div className={styles.stat} key={stat.label}>
                <strong>{stat.number}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <div className={styles.impactBottom}>
            <p>
              Our commitment to design and execution has been recognised with
              more than 23 POPAI Outstanding Merchandising Awards, including
              Gold, Silver and Display of the Year trophies.
            </p>

            <p>
              Planet Dezign has also received multiple Retail Excellence
              Awards and the WOW Event & Experiential Marketing Trophy,
              reflecting our work across retail, merchandising and
              experiential design.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================
          EXPERTISE
      ======================================== */}

      <section className={styles.expertise}>
        <div className={styles.container}>
          <div className={styles.expertiseHeader}>
            <span >
             
            </span>

            <div>
              <h2>
                From strategy
                <br />
                to <span>execution.</span>
              </h2>

              <p>
                We work across the complete retail environment — combining
                strategy, design, material understanding and execution to
                build spaces that are functional, distinctive and aligned
                with the brand.
              </p>
            </div>
          </div>

          <div className={styles.expertiseGrid}>
            {expertise.map((item, index) => (
              <div className={styles.expertiseItem} key={item}>
                <span>
                 
                </span>

                <h3>{item}</h3>

                <i></i>
              </div>
            ))}
          </div>

          <div className={styles.expertiseStatement}>
            <span>✦</span>

            <p>
              Driven by a forward-thinking approach, we continuously explore
              emerging design trends, new materials and evolving technologies
              to create retail environments that stay relevant in a changing
              world.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================
          PEOPLE
      ======================================== */}

      <section className={styles.people}>
        <Image
          src="/images/abouthero2.jpg"
          alt="Planet Dezign team and studio"
          fill
          className={styles.peopleBackground}
          sizes="100vw"
        />

        <div className={styles.peopleOverlay} />

        <div className={styles.container}>
          <div className={styles.peopleContent}>
            {/* <span className={styles.peopleKicker}>
              People Behind The Work
            </span> */}

            <h2>
              Good design
              <br />
              starts with
              <br />
              <span>good people.</span>
            </h2>

            <p>
              Different perspectives, shared curiosity and a commitment to
              making ideas better. Our designers, architects, strategists and
              execution teams work together to turn ambitious concepts into
              spaces people can experience.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================
          VALUES
      ======================================== */}

      <section className={styles.values}>
        <div className={styles.container}>
          <div className={styles.valuesTop}>
            <span >
              
            </span>

            <div>
              <h2>
                The way we
                <br />
                <span>think & make.</span>
              </h2>

              <p>
                Creativity is only one part of good design. Curiosity,
                collaboration, craftsmanship and a clear understanding of
                the brand shape everything we create.
              </p>
            </div>
          </div>

          <div className={styles.valuesList}>
            {values.map((value) => (
              <div className={styles.value} key={value.number}>
                <div className={styles.valueBackground} />

                <span className={styles.valueNumber}>
                  
                </span>

                <h3>{value.title}</h3>

                <p>{value.text}</p>

                <i>✦</i>
              </div>
            ))}
          </div>

          <div className={styles.finalStatement}>
            <span></span>

            <p>
              To reshape the retail landscape by creating meaningful brand
              experiences that connect with consumers, strengthen brand
              identity and deliver lasting business impact.
            </p>

           
          </div>
        </div>
      </section>
    </main>
  );
}