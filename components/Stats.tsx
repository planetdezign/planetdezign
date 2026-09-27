"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Stats.module.css";

const stats = [
  {
    amount: 25,
    suffix: "+",
    label: "Years of Experience",
  },
  {
    amount: 34,
    suffix: "",
    label: "Awards",
  },
  {
    amount: 3003,
    suffix: "+",
    label: "Projects Completed",
  },
  {
    amount: 108,
    suffix: "",
    label: "Cities Reached",
  },
] as const;

const numberFormatter = new Intl.NumberFormat("en-US");

function formatValue(value: number, suffix: string) {
  return `${numberFormatter.format(value)}${suffix}`;
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<number | null>(null);
  const hasStartedRef = useRef(false);
  // Render the real values on the server so the section remains meaningful
  // without JavaScript; reset to zero only immediately before animating.
  const [values, setValues] = useState<number[]>(() =>
    stats.map((stat) => stat.amount),
  );

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;

    const showFinalValues = () => {
      setValues(stats.map((stat) => stat.amount));
    };

    const startCount = () => {
      if (hasStartedRef.current) return;

      hasStartedRef.current = true;

      if (motionQuery.matches) {
        showFinalValues();
        return;
      }

      setValues(stats.map(() => 0));

      const duration = 1150;
      const startTime = performance.now();

      const tick = (currentTime: number) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress = 1 - (1 - progress) ** 4;

        setValues(
          stats.map((stat) => Math.round(stat.amount * easedProgress)),
        );

        if (progress < 1) {
          frameRef.current = window.requestAnimationFrame(tick);
        } else {
          frameRef.current = null;
          showFinalValues();
        }
      };

      frameRef.current = window.requestAnimationFrame(tick);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }

      hasStartedRef.current = true;
      showFinalValues();
    };

    if (motionQuery.addEventListener) {
      motionQuery.addEventListener("change", handleMotionChange);
    } else {
      motionQuery.addListener(handleMotionChange);
    }

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;

          startCount();
          observer?.disconnect();
        },
        { threshold: 0.3 },
      );

      observer.observe(section);
    } else {
      startCount();
    }

    return () => {
      observer?.disconnect();

      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener("change", handleMotionChange);
      } else {
        motionQuery.removeListener(handleMotionChange);
      }

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <section
      className={styles.stats}
      ref={sectionRef}
      aria-label="Company highlights"
    >
      <div className={styles.container}>
        {stats.map((stat, index) => {
          const finalValue = formatValue(stat.amount, stat.suffix);

          return (
            <div className={styles.stat} key={stat.label}>
              <strong aria-label={finalValue}>
                {formatValue(values[index], stat.suffix)}
              </strong>
              <p>{stat.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
