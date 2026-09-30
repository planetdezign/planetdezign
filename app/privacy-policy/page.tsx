import Link from "next/link";
import styles from "../Legal.module.css";

export const metadata = {
  title: "Privacy Policy | Planet Dezign",
  description:
    "Learn how Planet Dezign collects, uses and protects information submitted through our website.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <Link href="/" className={styles.back}>
            ← Back to home
          </Link>

          {/* <span className={styles.eyebrow}>Legal</span> */}

          <h1>
            Privacy
            <br />
            <em>Policy.</em>
          </h1>

          {/* <div className={styles.meta}>
            <span>Last updated</span>
            <strong>27 September 2026</strong>
          </div> */}
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.container}>
          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <span>Planet Dezign</span>

              <p>
                This policy explains how information submitted through our
                website may be collected, used and handled.
              </p>

              <a href="mailto:contact@planetdezign.com">
                contact@planetdezign.com
              </a>
            </aside>

            <div className={styles.article}>
              <section>
                <span className={styles.number}>01</span>

                <div>
                  <h2>Introduction</h2>

                  <p>
                    Planet Dezign respects your privacy and is committed to
                    handling personal information responsibly. This Privacy
                    Policy explains what information we may collect when you
                    visit our website, contact us, submit an enquiry or apply
                    by email for a career opportunity.
                  </p>

                  <p>
                    By using this website and voluntarily submitting your
                    information, you acknowledge the practices described in
                    this policy.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>02</span>

                <div>
                  <h2>Information We Collect</h2>

                  <p>
                    We may collect information that you voluntarily provide
                    through website forms, email or other interactions with us.
                  </p>

                  <ul>
                    <li>Name</li>
                    <li>Email address</li>
                    <li>Phone number</li>
                    <li>Company or brand name</li>
                    <li>Project or service requirements</li>
                    <li>Messages and enquiries submitted through our forms</li>
                    <li>
                      Career application information, including your résumé,
                      portfolio and professional information
                    </li>
                  </ul>

                  <p>
                    We may also receive basic technical information associated
                    with website usage, such as browser type, device
                    information and general website activity, where applicable.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>03</span>

                <div>
                  <h2>How We Use Your Information</h2>

                  <p>
                    Information submitted through the Planet Dezign website may
                    be used to:
                  </p>

                  <ul>
                    <li>Respond to enquiries and project requests</li>
                    <li>Communicate with prospective and existing clients</li>
                    <li>Understand your project or service requirements</li>
                    <li>Review employment and career applications</li>
                    <li>Contact candidates regarding relevant opportunities</li>
                    <li>Operate, maintain and improve our website</li>
                    <li>
                      Protect our website and business from misuse or security
                      threats
                    </li>
                    <li>
                      Comply with applicable legal and regulatory obligations
                    </li>
                  </ul>
                </div>
              </section>

              <section>
                <span className={styles.number}>04</span>

                <div>
                  <h2>Career Applications</h2>

                  <p>
                    When you apply by email for a position advertised on our
                    website, we may collect information such as your name,
                    contact details, résumé, portfolio, work experience and
                    any additional
                    information you choose to provide.
                  </p>

                  <p>
                    This information is used for recruitment purposes,
                    including evaluating your application and communicating
                    with you about current or potentially relevant employment
                    opportunities.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>05</span>

                <div>
                  <h2>Data Storage & Security</h2>

                  <p>
                    We take reasonable measures to protect information
                    submitted through our website against unauthorised access,
                    alteration, disclosure or destruction.
                  </p>

                  <p>
                    Information may be stored using third-party hosting,
                    database, email, analytics or infrastructure providers
                    necessary to operate the website and process enquiries.
                  </p>

                  <p>
                    No method of electronic storage or transmission over the
                    internet can be guaranteed to be completely secure.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>06</span>

                <div>
                  <h2>Sharing of Information</h2>

                  <p>
                    Planet Dezign does not sell or rent personal information
                    submitted through this website.
                  </p>

                  <p>
                    Information may be shared with trusted service providers
                    where necessary to operate our website, process
                    communications, manage recruitment or provide related
                    business services.
                  </p>

                  <p>
                    We may also disclose information where required by law,
                    regulation, legal process or a valid governmental request.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>07</span>

                <div>
                  <h2>Data Retention</h2>

                  <p>
                    We retain personal information only for as long as
                    reasonably necessary for the purpose for which it was
                    collected, our legitimate business requirements, or
                    applicable legal obligations.
                  </p>

                  <p>
                    Career application information may be retained for a
                    reasonable period so that we can consider candidates for
                    current or future opportunities.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>08</span>

                <div>
                  <h2>Third-Party Links</h2>

                  <p>
                    Our website may contain links to third-party websites or
                    platforms. Planet Dezign is not responsible for the privacy
                    practices, security or content of external websites.
                  </p>

                  <p>
                    We encourage you to review the privacy policies of any
                    third-party services you choose to visit.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>09</span>

                <div>
                  <h2>Your Choices</h2>

                  <p>
                    You may contact us if you have questions about personal
                    information you have submitted through our website or wish
                    to request an applicable correction or deletion.
                  </p>

                  <p>
                    Requests may be subject to applicable legal requirements
                    and information we are required or permitted to retain.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>10</span>

                <div>
                  <h2>Changes to This Policy</h2>

                  <p>
                    We may update this Privacy Policy from time to time to
                    reflect changes to our website, business practices or legal
                    requirements.
                  </p>

                  <p>
                    The latest version will be published on this page with the
                    updated date.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>11</span>

                <div>
                  <h2>Contact Us</h2>

                  <p>
                    If you have questions regarding this Privacy Policy or the
                    information you have submitted through our website, contact
                    us at:
                  </p>

                  <a
                    className={styles.contactLink}
                    href="mailto:contact@planetdezign.com"
                  >
                    contact@planetdezign.com
                  </a>

                  <p>Mumbai, Maharashtra, India</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
