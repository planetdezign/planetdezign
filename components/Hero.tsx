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
  // {
  //   image: "/images/khadims.png",
  //   alt: "Planet Dezign Khadims retail project",
  // },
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
      {/* Background Slider */}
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

      {/* Overlays */}
      <div className={styles.imageShade} />
      <div className={styles.imageTint} />

      {/* Content */}
      <div className={styles.container}>
        <div className={styles.content}>
          <h1>
            Space. Story. <em>Experience.</em>
          </h1>

          <p className={styles.description}>
            From retail environments to signage and facades, we transform
            brands into physical experiences built to be seen, felt and
            remembered.
          </p>

          <div className={styles.actions}>
            <Link href="#services" className={styles.primaryButton}>
              <span>View our work</span>
            </Link>

            <Link href="/about" className={styles.secondaryButton}>
              About us
            </Link>
          </div>
        </div>
      </div>

      {/* Slide Progress */}
      <div className={styles.progress}>
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            className={index === activeSlide ? styles.activeProgress : ""}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>
    </section>
  );
}