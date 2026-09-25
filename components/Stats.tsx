import styles from "./Stats.module.css";

const stats = [
  {
    value: "25+",
    label: "Years of Experience",
  },

  {
    value: "34",
    label: "Awards",
  },

  {
    value: "3,003+",
    label: "Projects Completed",
  },

  {
    value: "108",
    label: "Cities Reached",
  },
];

export default function Stats() {
  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        {stats.map((stat, index) => (
          <div className={styles.stat} key={stat.label}>
            {/* <span>0{index + 1}</span> */}

            <strong>{stat.value}</strong>

            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}