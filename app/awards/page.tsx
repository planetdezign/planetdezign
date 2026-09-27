"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./Awards.module.css";

const awards = [
 "/awards/award3.JPG",
 "/awards/award4 (1).JPG",
 "/awards/award6.JPG",
 "/awards/award7.JPG",
 "/awards/award9.JPG",
 "/awards/award10.JPG",
"/awards/award11.JPG",
"/awards/award12.JPG",
"/awards/award13.JPG",
"/awards/Awards_01.jpg",
"/awards/Awards_02.jpg",
"/awards/Awards_03.jpg",
"/awards/Awards_05.jpg",
"/awards/Awards_07.jpg",
"/awards/first-line-pic-2-c.jpg",
"/awards/planet-dezign-office-staff.jpg",
"/awards/planet-dezign-office-staff4.jpg",
"/awards/x2.jpg",
"/awards/x4.jpg",
"/awards/x10.JPG",
"/awards/x12.JPG",
"/awards/x15.jpg",
];

type AwardStory = {
  title: string;
  text: string;
  imageIndexes: [number, number];
};

const awardStories: AwardStory[] = [
  {
    title: "Ideas that earned recognition.",
    text:
      "Our work has been recognised across retail, experiential design and visual merchandising — celebrating the thinking, craft and collaboration behind every project.",
    imageIndexes: [0, 1],
  },
  {
    title: "Designed to make an impact.",
    text:
      "From Gold and Silver honours to Display of the Year trophies, our work continues to be recognised for turning strong ideas into memorable physical experiences.",
    imageIndexes: [2, 3],
  },
  {
    title: "Recognition built over time.",
    text:
      "For more than two decades, Planet Dezign has partnered with brands to create environments that connect with people and strengthen brand presence.",
    imageIndexes: [4, 5],
  },
  {
    title: "The work always comes first.",
    text:
      "Awards are meaningful milestones, but what matters most is creating thoughtful spaces, displays and experiences that perform in the real world.",
    imageIndexes: [6, 7],
  },
  {
    title: "Craft that stands out.",
    text:
      "Every recognition reflects a close attention to detail, from the first idea to the final material, finish and installation.",
    imageIndexes: [8, 9],
  },
  {
    title: "Made to be experienced.",
    text:
      "The strongest work creates a feeling people can see, touch and remember long after they leave the space.",
    imageIndexes: [10, 11],
  },
  {
    title: "Better work, together.",
    text:
      "Recognition is shared with the clients, collaborators and makers who bring every ambitious project to life.",
    imageIndexes: [12, 13],
  },
  {
    title: "Momentum for what comes next.",
    text:
      "Each milestone keeps us focused on the next opportunity to create physical experiences that matter.",
    imageIndexes: [14, 15],
  },
];

export default function AwardsPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <main className={styles.page}>
      {/* =====================================================
          HERO
      ===================================================== */}

      {/* <section className={styles.hero}>
        <div className={styles.heroGrid} />

        <div className={styles.heroShape} aria-hidden="true">
          <span />
          <i />
        </div>

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <div>
              <h1>
                Work that
                <br />
                gets <span>noticed.</span>
              </h1>
            </div>

            <div className={styles.heroCopy}>
              <p>
                Every recognition represents an idea, a collaboration and a
                space brought to life.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* =====================================================
          GALLERY INTRO
      ===================================================== */}

      <section className={styles.gallery}>
        <div className={styles.container}>
          <div className={styles.galleryHeader}>
            <div>
              <h2>
                Moments worth
                <br />
                <em>remembering.</em>
              </h2>
            </div>

            <p>
              We&apos;re proud of the recognition our work has received, but
              the most important part has always been the thinking, people and
              craft behind it.
            </p>
          </div>

          {/* =================================================
              AWARD GRID
          ================================================= */}

          <div className={styles.galleryGrid}>
            {awardStories.map((story) => (
              <article className={styles.galleryRow} key={story.title}>
                {story.imageIndexes.map((imageIndex) => (
                  <button
                    type="button"
                    className={styles.award}
                    key={imageIndex}
                    onClick={() => openLightbox(imageIndex)}
                    aria-label={`View award ${imageIndex + 1}`}
                  >
                    <Image
                      src={awards[imageIndex]}
                      alt={`Planet Dezign award ${imageIndex + 1}`}
                      fill
                      sizes="
                        (max-width: 700px) 100vw,
                        (max-width: 1000px) 50vw,
                        24vw
                      "
                    />

                    <div className={styles.imageShade} />
                  </button>
                ))}

                <div className={styles.textCard}>
                  <div className={styles.textCardContent}>
                    <h3>{story.title}</h3>

                    <p>{story.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          COMPACT CTA
      ===================================================== */}

      {/* <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2>
              Great work is
              <br />
              always the goal.
            </h2>
          </div>

          <Link href="/contact" className={styles.ctaLink}>
            <span>Start a project</span>
          </Link>
        </div>
      </section> */}

      {/* =====================================================
          LIGHTBOX
      ===================================================== */}

      {selectedIndex !== null && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Award image viewer"
          onClick={closeLightbox}
        >
          <div className={styles.lightboxTop}>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close image"
              className={styles.close}
            >
              <span>Close</span>
              <i>×</i>
            </button>
          </div>

          <div
            className={styles.lightboxImage}
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={awards[selectedIndex]}
              alt={`Planet Dezign award ${selectedIndex + 1}`}
              fill
              sizes="90vw"
              priority
            />
          </div>

          <div className={styles.lightboxCaption}>
            <span>Planet Dezign</span>
            <i>✦</i>
            <p>Awards & Recognition</p>
          </div>
        </div>
      )}
    </main>
  );
}
