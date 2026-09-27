"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import styles from "./ServicePortfolio.module.css";

type ServiceImageGalleryProps = {
  label: string;
  images: string[];
};

export default function ServiceImageGallery({
  label,
  images,
}: ServiceImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedImage =
    selectedIndex === null ? undefined : images[selectedIndex];

  const imageAlt = (index: number) => `${label} project image ${index + 1}`;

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

  const imageButton = (src: string, index: number, featured = false) => (
    <button
      type="button"
      className={featured ? styles.featuredImage : styles.galleryImage}
      onClick={() => setSelectedIndex(index)}
      aria-label={`Open ${imageAlt(index)}`}
      aria-haspopup="dialog"
    >
      <Image
        src={src}
        alt={imageAlt(index)}
        fill
        priority={featured}
        sizes={
          featured
            ? "(max-width: 760px) 92vw, (max-width: 1100px) 90vw, 88vw"
            : "(max-width: 600px) 92vw, (max-width: 980px) 44vw, 28vw"
        }
      />
    </button>
  );

  return (
    <>
      <section className={styles.gallerySection} aria-label={`${label} gallery`}>
        <div className={styles.container}>
          {imageButton(images[0], 0, true)}

          {images.length > 1 ? (
            <div className={styles.galleryGrid}>
              {images.slice(1).map((image, index) =>
                imageButton(image, index + 1),
              )}
            </div>
          ) : null}
        </div>
      </section>

      {selectedImage ? (
        <div
          className={styles.lightbox}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedIndex(null);
            }
          }}
        >
          <div
            className={styles.lightboxPanel}
            role="dialog"
            aria-modal="true"
            aria-label={`${imageAlt(selectedIndex as number)} preview`}
          >
            <button
              type="button"
              className={styles.closeButton}
              onClick={() => setSelectedIndex(null)}
              autoFocus
            >
              Close <span aria-hidden="true">×</span>
            </button>
            <div className={styles.lightboxMedia}>
              <Image
                src={selectedImage}
                alt={imageAlt(selectedIndex as number)}
                fill
                sizes="92vw"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
