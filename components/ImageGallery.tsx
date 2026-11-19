"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./ImageGallery.module.css";

/* ========================================
   TYPES
======================================== */

type Project = {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  src: string;
  href: string;
  alt: string;
};

/* ========================================
   PROJECT DATA
======================================== */

const projects: Project[] = [
  {
    id: "retail-displays",
    number: "01",
    title: "Retail Displays",
    eyebrow: "Products, presented better",
    description:
      "Creative displays that make every product stand out.",
    src: "/retaildisplay/Point of Purchase 05.jpg",
    href: "/retail-displays",
    alt: "Retail display by Planet Dezign",
  },
  {
    id: "retail-projects",
    number: "03",
    title: "Retail Projects",
    eyebrow: "Brand-led environments",
    description:
      "Spaces that transform brands into memorable experiences.",
    src: "/retailproject/Retail Spaces 12.jpg",
    href: "/retail-projects",
    alt: "Retail environment by Planet Dezign",
  },
  {
    id: "commercial-spaces",
    number: "04",
    title: "Commercial Spaces",
    eyebrow: "Designed around people",
    description:
      "Thoughtful environments where people and ideas thrive.",
    src: "/commercialspace/ofc spcae 07.jpg",
    href: "/commercial-spaces",
    alt: "Commercial interior by Planet Dezign",
  },
  {
    id: "signage-facade",
    number: "05",
    title: "Signage & Facade",
    eyebrow: "Built to be noticed",
    description:
      "Bold visual identities that make architecture memorable.",
    src: "/images/oppo-corner-store-signage.jpg",
    href: "/signage-facade",
    alt: "Signage project by Planet Dezign",
  },
  {
    id: "retail-projects-two",
    number: "07",
    title: "Retail Projects",
    eyebrow: "Brand-led environments",
    description:
      "Spaces that transform brands into memorable experiences.",
    src: "/retailproject/retail1.jpeg",
    href: "/retail-projects",
    alt: "Retail project by Planet Dezign",
  },
];

/* ========================================
   COMPONENT
======================================== */

export default function ImageGallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = projects.length;

  /* ========================================
     NAVIGATION
  ======================================== */

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  /* ========================================
     CARD POSITION
  ======================================== */

  const getPosition = (index: number) => {
    const difference =
      (index - activeIndex + total) % total;

    if (difference === 0) return "active";
    if (difference === 1) return "next";
    if (difference === total - 1) return "previous";

    return "hidden";
  };

  /* ========================================
     RENDER
  ======================================== */

  return (
    <section
      className={styles.gallery}
      aria-label="Planet Dezign project gallery"
    >
      <div className={styles.container}>

        {/* ========================================
            SECTION HEADER
        ======================================== */}

        <div className={styles.sectionHeader}>

          <div className={styles.headerLeft}>
           

            <h2 className={styles.heading}>
              Spaces that speak.
              <br />
              <span>Experiences that stay.</span>
            </h2>
          </div>

          <div className={styles.headerRight}>
            <p className={styles.description}>
              From immersive retail environments to distinctive
              brand spaces, explore how we bring ideas to life
              through thoughtful design and execution.
            </p>
          </div>

        </div>

        {/* ========================================
            IMAGE SLIDER
        ======================================== */}

        <div className={styles.slider}>
          {projects.map((project, index) => {
            const position = getPosition(index);

            const isActive = position === "active";
            const isNext = position === "next";
            const isPrevious = position === "previous";
            const isVisible = position !== "hidden";

            return (
              <div
                key={project.id}
                className={`${styles.slide} ${styles[position]}`}
                aria-hidden={!isVisible}
              >
                {isActive ? (

                  /* CENTER IMAGE - OPEN SERVICE PAGE */

                  <Link
                    href={project.href}
                    className={styles.card}
                    aria-label={`Explore ${project.title}`}
                  >
                    <Image
                      src={project.src}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 700px) 80vw, 480px"
                      className={styles.image}
                      priority={index === 0}
                    />
                  </Link>

                ) : (

                  /* SIDE IMAGES - CHANGE SLIDE */

                  <button
                    type="button"
                    className={styles.cardButton}
                    onClick={() => {
                      if (isNext) nextSlide();
                      if (isPrevious) prevSlide();
                    }}
                    disabled={!isVisible}
                    tabIndex={isVisible ? 0 : -1}
                    aria-label={`Show ${project.title}`}
                  >
                    <Image
                      src={project.src}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 700px) 80vw, 480px"
                      className={styles.image}
                    />
                  </button>

                )}
              </div>
            );
          })}
        </div>

        {/* ========================================
            PROGRESS INDICATORS
        ======================================== */}

        <div className={styles.progress}>
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className={`${styles.progressItem} ${
                activeIndex === index
                  ? styles.progressActive
                  : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show ${project.title}`}
              aria-current={
                activeIndex === index ? "true" : undefined
              }
            >
              <span />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}