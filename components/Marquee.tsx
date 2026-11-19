import styles from "./Marquee.module.css";

const text = (
  <>
    <span>Retail Projects</span>
    <b>✦</b>

    <span>Retail Displays</span>
    <b>✦</b>

    <span>Custom Kiosks</span>
    <b>✦</b>

    <span>Commercial Spaces</span>
    <b>✦</b>

    <span>Factory Spaces</span>
    <b>✦</b>

    <span>Signage & Facade</span>
    <b>✦</b>
  </>
);

export default function Marquee() {
  return (
    <section className={styles.marquee}>
      <div className={styles.track}>
        <div>{text}</div>

        <div aria-hidden="true">{text}</div>
      </div>
    </section>
  );
}