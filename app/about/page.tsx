"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import styles from "./About.module.css";

/* ========================================
   DATA
======================================== */

const stats = [
  {
    number: 25,
    suffix: "+",
    label: "Years of Experience",
  },
  {
    number: 3000,
    suffix: "+",
    label: "Retail Projects",
  },
  {
    number: 100,
    suffix: "+",
    label: "Cities & Towns",
  },
  {
    number: 23,
    suffix: "+",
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

/* ========================================
   ANIMATED COUNTER
======================================== */

type CounterProps = {
  target: number;
  suffix?: string;
  duration?: number;
  start: boolean;
};

function AnimatedCounter({
  target,
  suffix = "",
  duration = 2000,
  start,
}: CounterProps) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!start || hasAnimated.current) return;

    hasAnimated.current = true;

    let animationFrame: number;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      // Smooth ease-out
      const easedProgress =
        1 - Math.pow(1 - progress, 4);

      const currentValue = Math.floor(
        easedProgress * target
      );

      setCount(currentValue);

      if (progress < 1) {
        animationFrame =
          requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrame =
      requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [start, target, duration]);

  return (
    <>
      {count.toLocaleString("en-IN")}
      {suffix}
    </>
  );
}

/* ========================================
   PAGE
======================================== */

export default function AboutPage() {
  const statsRef =
    useRef<HTMLDivElement>(null);

  const [statsVisible, setStatsVisible] =
    useState(false);

  /* ========================================
     WATCH STATS SECTION
  ======================================== */

  useEffect(() => {
    const element = statsRef.current;

    if (!element) return;

    const observer =
      new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setStatsVisible(true);
            observer.disconnect();
          }
        },
        {
          threshold: 0.25,
          rootMargin:
            "0px 0px -60px 0px",
        }
      );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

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
              <div
                className={
                  styles.heroStatement
                }
              >
                <span>
                  We design what
                </span>

                <strong>
                  people remember.
                </strong>
              </div>

              <p>
                Planet Dezign is a
                pioneering retail and
                experiential design company
                transforming commercial
                spaces into powerful,
                meaningful brand
                experiences.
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
          <div
            className={
              styles.sectionIntro
            }
          >
            <h2>
              Built on ideas.
              <br />
              Shaped by{" "}
              <span>experience.</span>
            </h2>
          </div>

          <div
            className={
              styles.storyLayout
            }
          >
            <div
              className={
                styles.storyImage
              }
            >
              <Image
                src="/images/abouthero3.png"
                alt="Planet Dezign design and execution"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
              />

              <span
                className={
                  styles.imageNumber
                }
              >
                25+
              </span>
            </div>

            <div
              className={
                styles.storyContent
              }
            >
              <span
                className={
                  styles.storyStar
                }
              >
                ✦
              </span>

              <p
                className={
                  styles.largeCopy
                }
              >
                For more than two
                decades, we&apos;ve been
                transforming ideas into
                physical spaces that
                connect brands with
                people.
              </p>

              <div
                className={
                  styles.storyText
                }
              >
                <p>
                  Planet Dezign was
                  founded with a vision
                  to bridge the gap
                  between global design
                  innovation and the
                  evolving Indian retail
                  landscape. Since then,
                  we have been shaping
                  how brands engage with
                  consumers in physical
                  environments.
                </p>

                <p>
                  Under the leadership of
                  Directors Sukanya Bose
                  and Amit Kumar Dey,
                  Planet Dezign has grown
                  into a trusted design
                  partner for leading
                  national and
                  international brands.
                </p>

                <p>
                  Our multidisciplinary
                  team of designers,
                  architects and
                  strategists creates
                  bespoke retail
                  environments that bring
                  together creativity,
                  functionality and
                  strategic brand
                  storytelling.
                </p>

                <p>
                  From the first idea to
                  final execution, every
                  project is approached
                  as an opportunity to
                  create something
                  distinctive, relevant
                  and memorable.
                </p>
              </div>

              <Link
                href="/contact"
                className={
                  styles.textLink
                }
              >
                <span>
                  Work with us
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          EXPERIENCE / IMPACT
      ======================================== */}

      <section className={styles.impact}>
        <div
          className={
            styles.impactShape
          }
        />

        <div className={styles.container}>
          <div
            className={
              styles.impactHeader
            }
          >
            <div>
              <h2>
                Experience built
                <br />
                across{" "}
                <span>markets.</span>
              </h2>
            </div>

            <p>
              With more than 3,000
              successfully executed
              retail projects across
              100+ cities and towns in
              India, along with projects
              in Nepal, Bangladesh and
              Dubai, our work has evolved
              across markets, formats and
              brand categories.
            </p>
          </div>

          {/* ========================================
              ANIMATED STATS
          ======================================== */}

          <div
            ref={statsRef}
            className={`${styles.statsGrid} ${
              statsVisible
                ? styles.statsVisible
                : ""
            }`}
          >
            {stats.map(
              (stat, index) => (
                <div
                  className={
                    styles.stat
                  }
                  key={stat.label}
                  style={{
                    transitionDelay: `${
                      index * 110
                    }ms`,
                  }}
                >
                  <strong>
                    <AnimatedCounter
                      target={
                        stat.number
                      }
                      suffix={
                        stat.suffix
                      }
                      duration={2200}
                      start={
                        statsVisible
                      }
                    />
                  </strong>

                  <span>
                    {stat.label}
                  </span>
                </div>
              )
            )}
          </div>

          <div
            className={
              styles.impactBottom
            }
          >
            <p>
              Our commitment to design
              and execution has been
              recognised with more than
              23 POPAI Outstanding
              Merchandising Awards,
              including Gold, Silver and
              Display of the Year
              trophies.
            </p>

            <p>
              Planet Dezign has also
              received multiple Retail
              Excellence Awards and the
              WOW Event & Experiential
              Marketing Trophy,
              reflecting our work across
              retail, merchandising and
              experiential design.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================
          VALUES
      ======================================== */}

      <section className={styles.values}>
        <div className={styles.container}>
          <div
            className={
              styles.valuesTop
            }
          >
            <span />

            <div>
              <h2>
                The way we
                <br />
                <span>
                  think &amp; make.
                </span>
              </h2>

              <p>
                Creativity is only one
                part of good design.
                Curiosity, collaboration,
                craftsmanship and a clear
                understanding of the
                brand shape everything we
                create.
              </p>
            </div>
          </div>

          <div
            className={
              styles.valuesList
            }
          >
            {values.map((value) => (
              <div
                className={
                  styles.value
                }
                key={value.number}
              >
                <div
                  className={
                    styles.valueBackground
                  }
                />

                <span
                  
                >
                 
                </span>

                <h3>
                  {value.title}
                </h3>

                <p>
                  {value.text}
                </p>

                <i>✦</i>
              </div>
            ))}
          </div>

          <div
            className={
              styles.finalStatement
            }
          >
            <span />

            <p>
              To reshape the retail
              landscape by creating
              meaningful brand
              experiences that connect
              with consumers, strengthen
              brand identity and deliver
              lasting business impact.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}