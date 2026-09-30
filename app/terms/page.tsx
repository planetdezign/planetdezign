import Link from "next/link";
import styles from "../Legal.module.css";

export const metadata = {
  title: "Terms & Conditions | Planet Dezign",
  description:
    "Terms and conditions governing the use of the Planet Dezign website.",
};

export default function TermsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <Link href="/" className={styles.back}>
            ← Back to home
          </Link>

          {/* <span className={styles.eyebrow}>Legal</span> */}

          <h1>
            Terms &
            <br />
            <em>Conditions.</em>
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
                These terms govern your access to and use of the Planet Dezign
                website.
              </p>

              <a href="mailto:contact@planetdezign.com">
                contact@planetdezign.com
              </a>
            </aside>

            <div className={styles.article}>
              <section>
                <span className={styles.number}>01</span>

                <div>
                  <h2>Acceptance of Terms</h2>

                  <p>
                    By accessing or using the Planet Dezign website, you agree
                    to use the website in accordance with these Terms &
                    Conditions and applicable laws.
                  </p>

                  <p>
                    If you do not agree with these terms, you should discontinue
                    use of the website.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>02</span>

                <div>
                  <h2>Website Purpose</h2>

                  <p>
                    This website provides information about Planet Dezign, our
                    capabilities, services, projects, work, career
                    opportunities and ways to contact our team.
                  </p>

                  <p>
                    Information presented on this website is provided for
                    general informational and business communication purposes.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>03</span>

                <div>
                  <h2>Intellectual Property</h2>

                  <p>
                    Unless otherwise stated, the website and its original
                    content, including text, graphics, branding, layouts,
                    designs, photographs, project presentations and other
                    materials, are owned by or used with permission by Planet
                    Dezign.
                  </p>

                  <p>
                    Website content may not be copied, reproduced, republished,
                    distributed or commercially exploited without appropriate
                    permission from the relevant rights holder.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>04</span>

                <div>
                  <h2>Project Images & Client Work</h2>

                  <p>
                    Images, designs, brand identities and other materials shown
                    in project presentations may include intellectual property
                    belonging to Planet Dezign, our clients, partners or other
                    respective rights holders.
                  </p>

                  <p>
                    Their appearance on this website does not grant permission
                    for their reuse, reproduction or commercial exploitation.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>05</span>

                <div>
                  <h2>Enquiries & Project Discussions</h2>

                  <p>
                    Submitting an enquiry through our website does not create a
                    contractual relationship between you and Planet Dezign.
                  </p>

                  <p>
                    Project scope, pricing, timelines, deliverables and other
                    commercial terms will only become binding when separately
                    agreed between the relevant parties.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>06</span>

                <div>
                  <h2>Career Applications</h2>

                  <p>
                    Users may submit employment applications by email for
                    positions advertised through our website.
                  </p>

                  <p>
                    Submission of an application does not guarantee an
                    interview, employment offer or future employment with
                    Planet Dezign.
                  </p>

                  <p>
                    Applicants are responsible for ensuring that information
                    provided in their applications is accurate and that they
                    have the right to submit any documents or portfolio
                    materials included with their application.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>07</span>

                <div>
                  <h2>Acceptable Use</h2>

                  <p>You agree not to misuse this website, including by:</p>

                  <ul>
                    <li>
                      Attempting to gain unauthorised access to the website,
                      server, database or administrative systems
                    </li>

                    <li>
                      Uploading malicious files, software or harmful content
                    </li>

                    <li>
                      Interfering with the normal operation or security of the
                      website
                    </li>

                    <li>
                      Using automated systems in a manner that places
                      unreasonable demand on the website
                    </li>

                    <li>
                      Submitting false, misleading, unlawful or fraudulent
                      information
                    </li>
                  </ul>
                </div>
              </section>

              <section>
                <span className={styles.number}>08</span>

                <div>
                  <h2>External Websites</h2>

                  <p>
                    Our website may contain links to websites or services
                    operated by third parties.
                  </p>

                  <p>
                    Planet Dezign does not control those websites and is not
                    responsible for their content, availability, privacy
                    practices or security.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>09</span>

                <div>
                  <h2>Website Availability</h2>

                  <p>
                    We aim to keep the website available and accurate but do not
                    guarantee uninterrupted availability or that all content
                    will always be complete, current or error-free.
                  </p>

                  <p>
                    We may modify, suspend, remove or update website content or
                    functionality when necessary.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>10</span>

                <div>
                  <h2>Limitation of Liability</h2>

                  <p>
                    To the extent permitted by applicable law, Planet Dezign
                    will not be responsible for indirect or consequential loss
                    arising solely from your use of, or inability to use, this
                    website.
                  </p>

                  <p>
                    Nothing in these terms excludes liability that cannot
                    legally be excluded or limited.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>11</span>

                <div>
                  <h2>Privacy</h2>

                  <p>
                    Information submitted through this website is handled in
                    accordance with our Privacy Policy.
                  </p>

                  <Link
                    href="/privacy-policy"
                    className={styles.contactLink}
                  >
                    Read our Privacy Policy →
                  </Link>
                </div>
              </section>

              <section>
                <span className={styles.number}>12</span>

                <div>
                  <h2>Changes to These Terms</h2>

                  <p>
                    Planet Dezign may update these Terms & Conditions from time
                    to time. Updated terms will be published on this page with
                    the revised date.
                  </p>
                </div>
              </section>

              <section>
                <span className={styles.number}>13</span>

                <div>
                  <h2>Contact</h2>

                  <p>
                    For questions regarding these Terms & Conditions, contact:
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
