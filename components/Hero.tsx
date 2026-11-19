"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./Hero.module.css";

const slides = [
  {
    image: "/images/BS.png",
    alt: "Planet Dezign project",
  },
  //  {
  //    image: "/images/hero3.jpeg",
  //   alt: "Planet Dezign Cartisian retail project",
  //  },
  {
    image: "/images/CBnv.png",
    alt: "Planet Dezign signage and facade project",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, []);

 return (
  <section className={styles.hero}>
    {/* HERO IMAGE */}
    <div className={styles.heroVisual}>
      <div className={styles.slides}>
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`${styles.slide} ${
              index === activeSlide ? styles.activeSlide : ""
            }`}
            aria-hidden={index !== activeSlide}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={styles.heroImage}
            />
          </div>
        ))}
      </div>

      {/* SLIDER PROGRESS */}
      <div className={styles.progress}>
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            className={
              index === activeSlide ? styles.activeProgress : ""
            }
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </div>

    {/* CONTENT BAND BELOW IMAGE */}
    <div className={styles.contentBand}>
      <div className={styles.container}>
        <div className={styles.textContent}>
          <h1>
            Space. Story. <em>Experience.</em>
          </h1>

          <p className={styles.description}>
            From retail environments to signage and facades, we transform
            brands into physical experiences built to be seen, felt and
            remembered.
          </p>
        </div>

        <div className={styles.actions}>
          <Link href="#services" className={styles.primaryButton}>
            View our work
          </Link>

          <Link href="/about" className={styles.secondaryButton}>
            About us
          </Link>
        </div>
      </div>
    </div>
  </section>
);
}