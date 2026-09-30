import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./JobDetails.module.css";

const careerEmail = "contact@planetdezign.com";

function careerEmailHref(jobTitle: string) {
  return `mailto:${careerEmail}?subject=${encodeURIComponent(`Career application: ${jobTitle}`)}`;
}

const jobs = {
  "senior-interior-designer": {
    title: "Senior Interior Designer",
    department: "Design",
    location: "Mumbai",
    type: "Full Time",
    experience: "4–6 Years",

    intro:
      "We’re looking for a Senior Interior Designer who can transform ideas into thoughtful, functional and memorable physical environments.",

    about:
      "You’ll work across retail and commercial projects, taking ideas from initial concepts through design development and execution while collaborating closely with our internal teams, clients and project partners.",

    responsibilities: [
      "Develop creative concepts for retail and commercial environments.",
      "Translate brand requirements into strong spatial design solutions.",
      "Prepare layouts, presentations, material palettes and design documentation.",
      "Coordinate with 3D visualizers, project managers and execution teams.",
      "Review drawings, materials and details throughout project development.",
      "Participate in client presentations and design discussions.",
      "Ensure design intent is maintained through final execution.",
    ],

    requirements: [
      "4–6 years of relevant interior or retail design experience.",
      "Strong understanding of space planning and detailing.",
      "Experience working on retail, commercial or experiential projects.",
      "Strong visual and presentation skills.",
      "Ability to manage multiple projects and timelines.",
      "Good communication and collaboration skills.",
    ],
  },

  "3d-visualizer": {
    title: "3D Visualizer",
    department: "Design",
    location: "Mumbai",
    type: "Full Time",
    experience: "2–4 Years",

    intro:
      "We’re looking for a 3D Visualizer who can turn design concepts into compelling visual experiences.",

    about:
      "You’ll collaborate with our design team to create high-quality visualisations for retail environments, commercial spaces, kiosks, displays and experiential projects.",

    responsibilities: [
      "Create high-quality 3D visualisations for interior and retail projects.",
      "Translate sketches, layouts and concepts into realistic visuals.",
      "Develop materials, lighting, textures and environments.",
      "Work closely with designers during concept development.",
      "Produce multiple visual options where required.",
      "Incorporate design feedback efficiently.",
      "Maintain visual consistency with the intended brand experience.",
    ],

    requirements: [
      "2–4 years of professional 3D visualisation experience.",
      "Strong modelling, rendering and lighting skills.",
      "Good understanding of materials, scale and spatial design.",
      "Experience with interior or retail projects is preferred.",
      "Strong attention to detail.",
      "Ability to work collaboratively and meet deadlines.",
    ],
  },

  "project-manager": {
    title: "Project Manager",
    department: "Execution",
    location: "Mumbai",
    type: "Full Time",
    experience: "5+ Years",

    intro:
      "We’re looking for an experienced Project Manager who can take ambitious design ideas and help turn them into successfully executed spaces.",

    about:
      "You’ll coordinate teams, vendors, timelines and site execution while ensuring that projects are delivered with the quality and attention to detail expected from Planet Dezign.",

    responsibilities: [
      "Manage projects from planning through final execution.",
      "Coordinate designers, vendors, contractors and internal teams.",
      "Prepare and manage project schedules and milestones.",
      "Monitor site progress and execution quality.",
      "Coordinate materials, fabrication and installation.",
      "Identify and resolve project or site challenges.",
      "Maintain clear communication with clients and stakeholders.",
      "Ensure projects meet quality, timeline and execution requirements.",
    ],

    requirements: [
      "5+ years of relevant project management experience.",
      "Experience managing interior, retail or commercial projects.",
      "Strong understanding of execution and site coordination.",
      "Excellent organisational and communication skills.",
      "Ability to manage multiple teams and deadlines.",
      "Strong problem-solving and decision-making skills.",
    ],
  },
};

type JobSlug = keyof typeof jobs;

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const job = jobs[slug as JobSlug];

  if (!job) {
    notFound();
  }

  return (
    <main className={styles.page}>
      {/* ========================================
          HERO
      ======================================== */}

      <section className={styles.hero}>
        <div className={styles.grid} />

        <div className={styles.container}>
          <Link href="/career" className={styles.back}>
            <span>Back to careers</span>
          </Link>

          <div className={styles.heroContent}>
            {/* <span className={styles.department}>
              {job.department}
            </span> */}

            <h1>{job.title}</h1>

            <div className={styles.meta}>
              <div>
                <span>Location</span>
                <strong>{job.location}</strong>
              </div>

              <div>
                <span>Employment</span>
                <strong>{job.type}</strong>
              </div>

              <div>
                <span>Experience</span>
                <strong>{job.experience}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          ROLE DETAILS
      ======================================== */}

      <section className={styles.details}>
        <div className={styles.container}>
          <div className={styles.detailsGrid}>
            <aside className={styles.sidebar}>
              <span>Open Position</span>

              <p>
                Think you&apos;d be a good fit?
              </p>

              <a
                href={careerEmailHref(job.title)}
                className={styles.emailButton}
              >
                <span>Apply by email</span>
              </a>

              <small>
                Email your resume and portfolio to {careerEmail}
              </small>
            </aside>

            <div className={styles.roleContent}>
              <div className={styles.introduction}>
                {/* <span>About the role</span> */}

                <h2>{job.intro}</h2>

                <p>{job.about}</p>
              </div>

              <div className={styles.contentSection}>
                <span className={styles.sectionNumber}></span>

                <div>
                  <h3>What you&apos;ll do</h3>

                  <ul>
                    {job.responsibilities.map((item) => (
                      <li key={item}>
                        <i />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              

              <div className={styles.contentSection}>
                <span className={styles.sectionNumber}></span>

                <div>
                  <h3>What we&apos;re looking for</h3>

                  <ul>
                    {job.requirements.map((item) => (
                      <li key={item}>
                        <i />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <section
                className={styles.emailApplication}
                aria-labelledby="apply-by-email-heading"
              >


                <h2 id="apply-by-email-heading">
                  Send us your details.
                </h2>

                <p>
                  To apply for this role, email your resume, portfolio and a
                  short introduction directly to our team.
                </p>

                <a href={careerEmailHref(job.title)}>
                  {careerEmail}
                </a>
              </section>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          APPLY
      ======================================== */}


    </main>
  );
}
