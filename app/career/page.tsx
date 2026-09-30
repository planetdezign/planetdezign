import Link from "next/link";
import styles from "./Career.module.css";

const vacancies = [
  {
    id: 1,
    slug: "senior-interior-designer",
    title: "Senior Interior Designer",
    department: "Design",
    location: "Mumbai",
    type: "Full Time",
    experience: "4–6 Years",
  },
  {
    id: 2,
    slug: "3d-visualizer",
    title: "3D Visualizer",
    department: "Design",
    location: "Mumbai",
    type: "Full Time",
    experience: "2–4 Years",
  },
  {
    id: 3,
    slug: "project-manager",
    title: "Project Manager",
    department: "Execution",
    location: "Mumbai",
    type: "Full Time",
    experience: "5+ Years",
  },
];

const careerEmail = "contact@planetdezign.com";
const generalCareerEmailHref =
  `mailto:${careerEmail}?subject=${encodeURIComponent("Career application")}`;

export default function CareerPage() {
  const vacancyCount = vacancies.length;

  return (
    <main className={styles.page}>
      {/* ========================================
          HERO
      ======================================== */}

      {/* <section className={styles.hero}>
        <div className={styles.heroGrid} />

        <div className={styles.container}>
          <div className={styles.heroContent}>
            <h1>
              Make ideas
              <br />
              <span>real.</span>
            </h1>

            <div className={styles.heroBottom}>
              <p>
                We&apos;re always interested in people who think differently,
                care about details and enjoy turning ambitious ideas into
                physical experiences.
              </p>

              <span className={styles.heroMark}>✦</span>
            </div>
          </div>
        </div>
      </section> */}

      {/* ========================================
          OPEN POSITIONS
      ======================================== */}

      <section className={styles.positions}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>
              {vacancyCount} Open Positions
            </span>

            <h2>
              Find your place
              <br />
              <span>with us.</span>
            </h2>

            <p>
              Explore opportunities to work across design, execution,
              manufacturing and spatial experiences.
            </p>
          </div>

          {vacancyCount > 0 ? (
            <div className={styles.jobList}>
              {vacancies.map((job) => (
                <Link
                  href={`/career/${job.slug}`}
                  className={styles.job}
                  key={job.id}
                >
                  <span className={styles.jobNumber}>
                  
                  </span>

                  <div className={styles.jobTitle}>
                    <span>{job.department}</span>
                    <h3>{job.title}</h3>
                  </div>

                  <div className={styles.jobDetails}>
                    <span>{job.location}</span>
                    <span>{job.type}</span>
                    <span>{job.experience}</span>
                  </div>

                  <div className={styles.applyButton}>
                    <span>View Role</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.noVacancies}>
              <span>✦</span>

              <h3>
                Nothing open
                <br />
                <em>right now.</em>
              </h3>

              <p>
                We don&apos;t have any active positions at the moment, but
                we&apos;re always happy to hear from talented people.
              </p>

              <a
                href={generalCareerEmailHref}
                className={styles.generalApplication}
              >
                <span>Send us your profile</span>
              </a>
            </div>
          )}

          {/* RESUME EMAIL */}
          <div className={styles.resumeNote}>
            <div>
              <span>Interested in joining us?</span>

              <p>
                Send your resume and portfolio to
              </p>
            </div>

            <a href={generalCareerEmailHref}>
              {careerEmail}
            </a>
          </div>
        </div>
      </section>

      {/* ========================================
          CULTURE
      ======================================== */}

      <section className={styles.culture}>
        <div className={styles.container}>
          <div className={styles.cultureTop}>
            

          </div>

          <div className={styles.cultureTitle}>
            <h2>
              Different minds.
              <br />
              One <span>direction.</span>
            </h2>
          </div>

          <div className={styles.principles}>
            <div>
              <span></span>

              <h3>Stay Curious.</h3>

              <p>
                Ask questions, explore possibilities and never settle for the
                obvious answer.
              </p>
            </div>

            <div>
              <span></span>

              <h3>Make Things.</h3>

              <p>
                Ideas matter, but we believe the best thinking becomes real
                through making.
              </p>
            </div>

            <div>
              <span></span>

              <h3>Work Together.</h3>

              <p>
                Great spaces are built through different skills,
                perspectives and people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          BOTTOM CTA
      ======================================== */}

      {/* <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <div>
              <span className={styles.ctaSmall}>Don&apos;t see your role?</span>

              <h2>
                Good people are
                <br />
                always <span>welcome.</span>
              </h2>
            </div>

            <a
              href="mailto:contact@planetdezign.com"
              className={styles.ctaButton}
            >
              <span>Send your resume</span>
              <i> </i>
            </a>
          </div>
        </div>
      </section> */}
    </main>
  );
}
