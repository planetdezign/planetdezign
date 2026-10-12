// app/(services)/[slug]/ServiceImageGallery.tsx

"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import styles from "./ServicePortfolio.module.css";

type ServiceImageGalleryProps = {
  label: string;
  images: string[];
};

type DayNightPair = {
  day: string;
  night: string;
};

export default function ServiceImageGallery({
  label,
  images,
}: ServiceImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedImage =
    selectedIndex === null ? undefined : images[selectedIndex];

  const imageAlt = (index: number) =>
    `${label} project image ${index + 1}`;

  // Day + Night image pairs for Signage & Facade
  const getDayNightPair = (
    image?: string
  ): DayNightPair | null => {
    if (!image) return null;

    // CB project
    if (
      image === "/signagefacade/CBdv.png" ||
      image === "/signagefacade/CBnv.png"
    ) {
      return {
        day: "/signagefacade/CBdv.png",
        night: "/signagefacade/CBnv.png",
      };
    }

    // ST project
    if (
      image === "/signagefacade/STdv.png" ||
      image === "/signagefacade/STnv.png"
    ) {
      return {
        day: "/signagefacade/STdv.png",
        night: "/signagefacade/STnv.png",
      };
    }

    return null;
  };

  const selectedPair = getDayNightPair(selectedImage);

  useEffect(() => {
    if (selectedIndex === null) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }
    };

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedIndex]);

  if (images.length === 0) {
    return null;
  }

  return (
    <>
      <section
        className={styles.gallerySection}
        aria-label={`${label} gallery`}
      >
        <div className={styles.container}>
          {/* FEATURED IMAGE */}
          <button
            type="button"
            className={styles.featuredImage}
            onClick={() => setSelectedIndex(0)}
            aria-label={`Open ${imageAlt(0)}`}
            aria-haspopup="dialog"
          >
            <Image
              src={images[0]}
              alt={imageAlt(0)}
              fill
              priority
              loading="eager"
              sizes="(max-width: 760px) 92vw, (max-width: 1100px) 90vw, 88vw"
            />
          </button>

          {/* REST OF GALLERY */}
          {images.length > 1 && (
            <div className={styles.galleryGrid}>
              {images.slice(1).map((image, index) => {
                const realIndex = index + 1;

                return (
                  <button
                    key={`${image}-${realIndex}`}
                    type="button"
                    className={styles.galleryImage}
                    onClick={() => setSelectedIndex(realIndex)}
                    aria-label={`Open ${imageAlt(realIndex)}`}
                    aria-haspopup="dialog"
                  >
                    <Image
                      src={image}
                      alt={imageAlt(realIndex)}
                      fill
                      loading="lazy"
                      sizes="(max-width: 600px) 92vw, (max-width: 980px) 44vw, 28vw"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX */}
      {selectedImage && (
        <div
          className={styles.lightbox}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedIndex(null);
            }
          }}
        >
          <div
            className={`${styles.lightboxPanel} ${
              selectedPair ? styles.pairLightboxPanel : ""
            }`}
            role="dialog"
            aria-modal="true"
            aria-label={`${imageAlt(selectedIndex!)} preview`}
          >
            <button
              type="button"
              className={styles.closeButton}
              onClick={() => setSelectedIndex(null)}
              autoFocus
            >
              Close <span aria-hidden="true">×</span>
            </button>

            {/* DAY + NIGHT */}
  {selectedPair ? (
  <>
    <div className={styles.dayNightGrid}>
      {/* DAY */}
      <div className={styles.dayNightItem}>
        <div className={styles.dayNightMedia}>
          <Image
            src={selectedPair.day}
            alt={`${label} day view`}
            fill
            sizes="45vw"
          />
        </div>

        <p className={styles.dayNightLabel}>Day</p>
      </div>

      {/* NIGHT */}
      <div className={styles.dayNightItem}>
        <div className={styles.dayNightMedia}>
          <Image
            src={selectedPair.night}
            alt={`${label} night view`}
            fill
            sizes="45vw"
          />
        </div>

        <p className={styles.dayNightLabel}>Night</p>
      </div>
    </div>


  </>
) : (
  <div className={styles.lightboxMedia}>
    <Image
      src={selectedImage}
      alt={imageAlt(selectedIndex!)}
      fill
      sizes="92vw"
    />
  </div>
)}
          </div>
        </div>
      )}
    </>
  );
}