"use client";

import { FormEvent, useState } from "react";
import styles from "./ContactForm.module.css";

const services = [
  "Retail Projects",
  "Retail Displays",
  "Custom Kiosks",
  "Commercial Spaces",
  "Factory Spaces",
  "Signage & Facade",
];

export default function ContactForm() {
  const [selectedService, setSelectedService] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedService) {
      alert("Please select a service.");
      return;
    }

    // EmailJS / Hostinger email integration will go here later.

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.success}>
        <div className={styles.successIcon}>✓</div>

        <span>Message received</span>

        <h2>
          Nice.
          <br />
          Let&apos;s make it happen.
        </h2>

        <p>
          Thanks for reaching out. Our team will get back to you shortly.
        </p>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setSelectedService("");
          }}
        >
          Send another enquiry <i>↗</i>
        </button>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* HEADER */}

      <div className={styles.header}>
        <div>
          <span className={styles.step}>01 — 04</span>

          <h2>Tell us about your project.</h2>
        </div>

        <span className={styles.star}>✦</span>
      </div>

      {/* FORM */}

      <form className={styles.form} onSubmit={handleSubmit}>
        {/* NAME + EMAIL */}

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="name">Your name</label>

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
            <label htmlFor="email">Email address</label>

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

        {/* PHONE + COMPANY */}

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="phone">Phone number</label>

            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+91"
              autoComplete="tel"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="company">Company / Brand</label>

            <input
              id="company"
              name="company"
              type="text"
              placeholder="Your company or brand"
              autoComplete="organization"
            />
          </div>
        </div>

        {/* SERVICES */}

        <div className={styles.serviceSection}>
          <div className={styles.serviceHeading}>
            <label>What can we help you with?</label>

            <span>Select one</span>
          </div>

          <div className={styles.services}>
            {services.map((service) => {
              const active = selectedService === service;

              return (
                <button
                  key={service}
                  type="button"
                  className={active ? styles.activeService : ""}
                  onClick={() => setSelectedService(service)}
                  aria-pressed={active}
                >
                  <span>{service}</span>

                  <i>{active ? "✓" : "+"}</i>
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
            rows={5}
            placeholder="A little context goes a long way..."
            required
          />
        </div>

        {/* SUBMIT */}

        <div className={styles.submitRow}>
          <p>
            Share the basics. We&apos;ll take the conversation from there.
          </p>

          <button type="submit" className={styles.submit}>
            <span>Send enquiry</span>

            <i></i>
          </button>
        </div>
      </form>
    </div>
  );
}