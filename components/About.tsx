import Link from "next/link";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.about}>
      {/* BACKGROUND DECORATION */}
      <div className={styles.backgroundWord} aria-hidden="true">
        IMPACT
      </div>

      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.orbit} aria-hidden="true" />

      <div className={styles.container}>
        {/* TOP INTRO */}
        {/* <div className={styles.topLine}>
          <div className={styles.sectionName}>
            <span />
           
          </div>

          <p className={styles.topStatement}>
            Strategy · Creativity · Execution
          </p>
        </div> */}

        {/* MAIN CONTENT */}
        <div className={styles.content}>
          {/* LEFT */}
          <div className={styles.headingWrap}>
            <span className={styles.eyebrow}></span>

            <h2>
              We don&apos;t just
              <br />
              design spaces.
              <br />
              <span>We create impact.</span>
            </h2>

            <div className={styles.headingDecoration} aria-hidden="true">
              <span />
              <i />
            </div>
          </div>

          {/* RIGHT */}
          <div className={styles.right}>
            <div className={styles.number} aria-hidden="true">
            
            </div>

            <div className={styles.copy}>
              <p className={styles.lead}>
                Planet Dezign creates immersive retail and brand environments
                where creativity, strategy and execution come together.
              </p>

              <p>
                From the first idea to the final installation, we create spaces
                designed to be experienced, remembered and talked about.
              </p>

              <Link href="/about" className={styles.aboutLink}>
                <span>Meet Planet Dezign</span>
                <i />
              </Link>
            </div>
          </div>
        </div>

        {/* PROCESS */}
        <div className={styles.process}>
          <div className={styles.processIntro}>
            <span>Our approach</span>

            <p>
              Simple thinking.
              <br />
              Meaningful outcomes.
            </p>
          </div>

          <div className={styles.words}>
            <div className={styles.word}>
              <small></small>
              <span>Think.</span>
            </div>

            <div className={styles.word}>
              <small></small>
              <span>Design.</span>
            </div>

            <div className={styles.word}>
              <small></small>
              <span>Build.</span>
            </div>

            <div className={`${styles.word} ${styles.activeWord}`}>
              <small></small>

              <span>
                Repeat<span className={styles.greenDot}>.</span>
              </span>

              <i />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}