"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import styles from "./Contact.module.css";

const services = [
  "Retail Projects",
  "Retail Displays",
  "Custom Kiosks",
  "Commercial Spaces",
  "Factory Spaces",
  "Signage & Facade",
];

const exploreLinks = [
  {
    number: "01",
    title: "Retail",
    subtitle: "Spaces built around brands",
    href: "/retail-projects",
  },
  {
    number: "02",
    title: "Displays",
    subtitle: "Products made impossible to ignore",
    href: "/retail-displays",
  },
  {
    number: "03",
    title: "Signage",
    subtitle: "Brand identity at architectural scale",
    href: "/signage-facade",
  },
];

export default function ContactPage() {
  const [selectedService, setSelectedService] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // EmailJS / Hostinger integration will go here.
    setSubmitted(true);
  };

  return (
    <main className={styles.page}>
      {/* ========================================
          CONTACT
      ======================================== */}

      <section className={styles.contact}>
        {/* BACKGROUND DETAILS */}

        <div className={styles.backgroundWord}>HELLO</div>

        <span className={styles.decorOne}>✦</span>
        <span className={styles.decorTwo}>✦</span>

        <div className={styles.container}>
          {/* ========================================
              LEFT
          ======================================== */}

          <div className={styles.intro}>
            {/* <div className={styles.eyebrow}>
              <span />
              Start a conversation
            </div> */}

            <h1>
              Let&apos;s make
              <br />
              something
              <br />
              people <em>remember.</em>
            </h1>

            <p className={styles.introText}>
              Have a space, brand, store or idea in mind? Tell us what
              you&apos;re thinking. We&apos;d love to turn it into something
              people can experience.
            </p>

            {/* CONTACT DETAILS */}

            <div className={styles.details}>
              <div className={styles.detail}>
                <span className={styles.detailNumber}></span>

                <div>
                  <span className={styles.detailLabel}>Visit</span>

                  <p>
                    Mumbai,
                    <br />
                    Maharashtra, India
                  </p>
                </div>

                <span className={styles.detailArrow}> </span>
              </div>
              

              <div className={styles.detail}>
                <span className={styles.detailNumber}></span>

                <div>
                  <span className={styles.detailLabel}>Write</span>

                  <a href="mailto:i
contact@planetdezign.com">
              
contact@planetdezign.com
                  </a>
                </div>

                <span className={styles.detailArrow}> </span>
              </div>

              <div className={styles.detail}>
                <span className={styles.detailNumber}></span>

                <div>
                  <span className={styles.detailLabel}>Call</span>

                  <a href="tel:+910000000000">
                    +91 00000 00000
                  </a>
                </div>

                <span className={styles.detailArrow}> </span>
              </div>
            </div>
          </div>

          {/* ========================================
              FORM
          ======================================== */}

          <div className={styles.formSide}>
            <div className={styles.formTop}>
              <div>
                {/* <span className={styles.formNumber}>
                  YOUR PROJECT
                </span> */}

                <h2>
                  Tell us what you&apos;re
                  <br />
                  thinking.
                </h2>
              </div>

              <span className={styles.star}>✦</span>
            </div>

            {!submitted ? (
              <form
                className={styles.form}
                onSubmit={handleSubmit}
              >
                {/* NAME / EMAIL */}

                <div className={styles.twoColumns}>
                  <div className={styles.field}>
                    <label htmlFor="name">
                      Your name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="What should we call you?"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="email">
                      Email address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                {/* COMPANY */}

                <div className={styles.field}>
                  <label htmlFor="company">
                    Company / Brand
                  </label>

                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Your company or brand name"
                    autoComplete="organization"
                  />
                </div>

                {/* SERVICE */}

                <div className={styles.serviceField}>
                  <div className={styles.fieldHeading}>
                    <label>
                      What can we help you with?
                    </label>

                    <span>Select one</span>
                  </div>

                  <div className={styles.services}>
                    {services.map((service) => {
                      const active =
                        selectedService === service;

                      return (
                        <button
                          type="button"
                          key={service}
                          onClick={() =>
                            setSelectedService(service)
                          }
                          className={
                            active
                              ? styles.selectedService
                              : ""
                          }
                          aria-pressed={active}
                        >
                          <span>{service}</span>

                          <i>
                            {active ? "✓" : "+"}
                          </i>
                        </button>
                      );
                    })}
                  </div>

                  <input
                    type="hidden"
                    name="service"
                    value={selectedService}
                  />
                </div>

                {/* MESSAGE */}

                <div className={styles.field}>
                  <label htmlFor="message">
                    Tell us about your project
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="A little context goes a long way..."
                    required
                  />
                </div>

                {/* SUBMIT */}

                <div className={styles.submitRow}>
                  <p>
                    Share the basics. We&apos;ll take
                    the conversation from there.
                  </p>

                  <button
                    type="submit"
                    className={styles.submit}
                  >
                    <span>Send enquiry</span>

                    <i> </i>
                  </button>
                </div>
              </form>
            ) : (
              /* SUCCESS */

              <div className={styles.success}>
                <span className={styles.successIcon}>
                  ✓
                </span>

                <span className={styles.successSmall}>
                  Message received
                </span>

                <h2>
                  Nice.
                  <br />
                  Let&apos;s make
                  <br />
                  it happen.
                </h2>

                <p>
                  Thanks for reaching out. Our team
                  will get back to you shortly.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSelectedService("");
                  }}
                >
                  Send another enquiry
                  <i> </i>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ========================================
          EXPLORE SECTION
      ======================================== */}

      <section className={styles.exploreSection}>
        <div className={styles.exploreBackground}>
          CREATE
        </div>

        <div className={styles.exploreContainer}>
          {/* TOP */}

          {/* <div className={styles.exploreTop}>
            <div className={styles.exploreEyebrow}>
              <span />
              Not ready to talk yet?
            </div>

            <span className={styles.exploreIndex}>
              02 / EXPLORE
            </span>
          </div> */}

          {/* BIG CTA */}

          <div className={styles.exploreHero}>
            {/* <p>
              Take a look at what
              <br />
              we&apos;ve been building.
            </p> */}

            <Link
              href="/#work"
              className={styles.bigExplore}
            >
              <span>
                Explore
                <br />
                our work
              </span>

              <i> </i>
            </Link>
          </div>

          {/* PROJECT CATEGORIES */}

          <div className={styles.exploreGrid}>
            {exploreLinks.map((item) => (
              <Link
                href={item.href}
                key={item.number}
                className={styles.exploreItem}
              >
                {/* <span className={styles.itemNumber}>
                  {item.number}
                </span> */}

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>

                <span className={styles.itemArrow}>
                   
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          FINAL STRIP
      ======================================== */}

      <section className={styles.finalStrip}>
        <div className={styles.finalInner}>
          <span>Think.</span>

          <i>✦</i>

          <span>Design.</span>

          <i>✦</i>

          <span>Build.</span>

          <i>✦</i>

          <span>Experience.</span>
        </div>
      </section>
    </main>
  );
}