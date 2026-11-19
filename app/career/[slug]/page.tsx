
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./JobDetails.module.css";

const careerEmail = "contact@planetdezign.com";

function careerEmailHref(jobTitle: string) {
  return `mailto:${careerEmail}?subject=${encodeURIComponent(
    `Career application: ${jobTitle}`
  )}`;
}

const jobs = {
  "business-development-pop": {
    title: "Business Development Manager – POP, Branding & Signage",
    department: "Business Development",
    location: "Mumbai",
    type: "Full Time",
    experience: "2+ Years",
    compensation: "Fixed salary + performance-linked incentives.",

    intro:
      "We’re looking for an ambitious Business Development Manager who can identify new business opportunities and build strong client relationships across the Point of Purchase (POP), branding, in-store displays and signage industry.",

    about:
      "The ideal candidate will have a strong sales orientation, an understanding of the retail branding ecosystem and the ability to convert business opportunities into successful projects for Planet Dezign.",

    responsibilities: [
      "Identify and develop new business opportunities across POP displays, branding, in-store displays and signage.",
      "Generate leads and build a strong pipeline of prospective clients.",
      "Connect with brands, retailers, advertising agencies and corporate clients.",
      "Understand client requirements and coordinate with internal teams to develop suitable solutions.",
      "Prepare proposals, quotations and presentations.",
      "Follow up on leads, negotiate commercial terms and close business deals.",
      "Build and maintain long-term client relationships.",
    ],

    requirements: [
      "Minimum 2 years of business development or sales experience.",
      "Relevant industry experience in signage, POP displays, retail branding or advertising preferred.",
      "Strong communication, presentation and negotiation skills.",
      "Target-oriented with a strong drive to achieve sales results.",
    ],
  },

  "business-development-retail": {
    title: "Business Development Manager – Retail Turnkey Projects",
    department: "Business Development",
    location: "Mumbai",
    type: "Full Time",
    experience: "2+ Years",
    compensation: "Fixed salary + performance-linked incentives.",

    intro:
      "We’re looking for a proactive Business Development Manager who can develop new business opportunities in the retail and commercial interiors sector.",

    about:
      "The role involves identifying potential clients, building relationships with brands and businesses, and developing opportunities for retail turnkey projects, store interiors, fixtures and execution services at Planet Dezign.",

    responsibilities: [
      "Identify and develop new business opportunities for retail turnkey projects.",
      "Connect with retail brands, franchise operators, architects, consultants and corporate clients.",
      "Generate leads and develop a strong pipeline of prospective projects.",
      "Understand client requirements and identify suitable project opportunities.",
      "Coordinate with design and project teams for proposals, presentations and quotations.",
      "Follow up on enquiries, negotiate commercial terms and convert leads into projects.",
      "Build and maintain long-term relationships with clients and industry stakeholders.",
    ],

    requirements: [
      "Minimum 2 years of business development or sales experience.",
      "Relevant experience in retail interiors, commercial interiors, turnkey projects or store development preferred.",
      "Good understanding of retail project execution and client requirements.",
      "Strong communication, presentation and negotiation skills.",
      "Ability to independently generate leads and develop new client relationships.",
      "Target-oriented with a strong focus on business growth and conversions.",
    ],
  },

  "client-servicing-executive": {
    title: "Client Servicing Executive",
    department: "Client Servicing",
    location: "Mumbai",
    type: "Full Time",
    experience: "2+ Years",
    compensation: "Fixed salary + performance-linked incentives.",

    intro:
      "We’re looking for a dynamic Client Servicing Executive who can act as the key coordination link between our clients and internal execution teams.",

    about:
      "The ideal candidate will ensure smooth communication, timely follow-ups and efficient coordination across projects involving retail branding, signage, POP displays, in-store displays and turnkey retail projects.",

    responsibilities: [
      "Manage day-to-day communication and coordination with clients.",
      "Understand client requirements and ensure they are communicated clearly to internal teams.",
      "Coordinate with design, business development, production and project execution teams.",
      "Follow up on quotations, approvals, artwork, timelines and project deliverables.",
      "Monitor project progress and keep clients updated on developments.",
      "Coordinate with vendors and internal teams to ensure timely execution.",
      "Resolve client queries and address project-related concerns.",
      "Maintain client records, documentation and regular follow-ups.",
      "Support the business development team in maintaining and growing client relationships.",
    ],

    requirements: [
      "Minimum 2 years of experience in client servicing, account management or project coordination.",
      "Relevant industry experience in advertising, signage, branding, retail interiors or POP displays preferred.",
      "Excellent communication and interpersonal skills.",
      "Strong organisational and coordination abilities.",
      "Ability to manage multiple clients and project timelines simultaneously.",
      "Proactive approach to problem-solving and client relationship management.",
    ],
  },

  "graphics-designer": {
    title: "Graphics Designer",
    department: "Design",
    location: "Mumbai",
    type: "Full Time",
    experience: "3+ Years",
    compensation: "",

    intro:
      "We’re looking for a creative and detail-oriented Graphics Designer who can translate brand identities and creative concepts into impactful visual communication.",

    about:
      "The ideal candidate should have a strong design sensibility, technical proficiency and an understanding of artwork preparation for print and production across retail spaces, signage, branding, POP displays and in-store promotions.",

    responsibilities: [
      "Create graphic designs and visual concepts for branding, signage and retail environments.",
      "Develop artwork for Point of Purchase displays, in-store branding and promotional materials.",
      "Design layouts, creatives, presentations and client proposals.",
      "Prepare production-ready artwork for digital printing, signage and fabrication.",
      "Coordinate with the business development, design and production teams.",
      "Adapt creative designs to different formats, sizes and applications.",
      "Ensure accuracy in artwork, dimensions, colours and production specifications.",
      "Manage multiple design assignments while meeting project deadlines.",
    ],

    requirements: [
      "Minimum 3 years of professional graphic design experience.",
      "Relevant experience in signage, retail branding, POP displays, advertising or print production preferred.",
      "Proficiency in relevant design software.",
      "Understanding of print production, colour modes, artwork preparation and fabrication requirements.",
      "Strong creative thinking, visualisation and attention to detail.",
      "Ability to work independently and manage multiple assignments.",
    ],
  },

  "project-manager": {
    title: "Project Manager",
    department: "Execution",
    location: "Mumbai",
    type: "Full Time",
    experience: "5+ Years",
    compensation: "",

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
      "Ensure projects meet quality, timeline, budget and execution requirements.",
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
      {/* HERO */}

      <section className={styles.hero}>
        <div className={styles.grid} />

        <div className={styles.container}>
          <Link href="/career" className={styles.back}>
            <span>Back to careers</span>
          </Link>

          <div className={styles.heroContent}>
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

      {/* ROLE DETAILS */}

      <section className={styles.details}>
        <div className={styles.container}>
          <div className={styles.detailsGrid}>

            {/* SIDEBAR */}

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

            {/* JOB CONTENT */}

            <div className={styles.roleContent}>

              {/* INTRODUCTION */}

              <div className={styles.introduction}>
                <h2>{job.intro}</h2>

                <p>{job.about}</p>
              </div>

              {/* RESPONSIBILITIES */}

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

              {/* REQUIREMENTS */}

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

              {/* COMPENSATION */}

              {job.compensation && (
                <div className={styles.compensation}>
                  <h3>Compensation</h3>
                  <p>{job.compensation}</p>
                </div>
              )}

              {/* EMAIL APPLICATION */}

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
    </main>
  );
}
