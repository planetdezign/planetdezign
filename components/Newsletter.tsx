"use client";

import { FormEvent, useState } from "react";
import styles from "./Newsletter.module.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    // Connect this later to your backend / email service.
    console.log("Newsletter email:", email);

    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className={styles.newsletter}>
      <div className={styles.container}>
        <div className={styles.newsletterCard}>
          {/* LEFT */}
          <div className={styles.content}>
            {/* <span className={styles.eyebrow}>
              Stay connected
            </span> */}

            <h2>
              Good ideas are
              <br />
              worth <em>sharing.</em>
            </h2>

            <p>
              Get occasional updates from Planet Dezign — new projects,
              design stories, ideas and what we&apos;ve been creating.
            </p>
          </div>

          {/* RIGHT */}
          <div className={styles.formArea}>
            {!submitted ? (
              <form
                className={styles.form}
                onSubmit={handleSubmit}
              >
                <label htmlFor="newsletter-email">
                  Your email address
                </label>

                <div className={styles.inputRow}>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    placeholder="name@email.com"
                    required
                  />

                  <button type="submit">
                    <span>Subscribe</span>
                  </button>
                </div>

                <p className={styles.note}>
                  No clutter. Just occasional updates from our studio.
                </p>
              </form>
            ) : (
              <div className={styles.success}>
                <span></span>

                <div>
                  <h3>You&apos;re on the list.</h3>

                  <p>
                    Thanks for staying connected with Planet Dezign.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* DECORATION */}
          <div
            className={styles.decorativeCircle}
            aria-hidden="true"
          />

          <span
            className={styles.decorativeDot}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
