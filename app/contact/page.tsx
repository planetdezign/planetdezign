"use client";

import Link from "next/link";
import {
  ChangeEvent,
  FocusEvent,
  FormEvent,
  useState,
} from "react";
import styles from "./Contact.module.css";
import emailjs from "@emailjs/browser";

const services = [
  "Retail Projects",
  "Retail Displays",
  "Custom Kiosks",
  "Commercial Spaces",
  "Factory Spaces",
  "Signage & Facade",
];

const contactEmail = "contact@planetdezign.com";

type FormField =
  | "name"
  | "email"
  | "phone"
  | "company"
  | "message"
  | "service";

type FormErrors = Partial<Record<FormField, string>>;

const textFields = [
  "name",
  "email",
  "phone",
  "company",
  "message",
] as const;

const validationOrder: FormField[] = [
  "name",
  "email",
  "phone",
  "company",
  "service",
  "message",
];

function validateField(
  field: (typeof textFields)[number],
  value: string,
) {
  const trimmedValue = value.trim();

  switch (field) {
    case "name":
      return trimmedValue.length >= 2
        ? undefined
        : "Please enter your name (at least 2 characters).";
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)
        ? undefined
        : "Enter a valid email address.";
    case "phone": {
      const digitCount = trimmedValue.replace(/\D/g, "").length;
      const hasSupportedCharacters = /^[+()\d\s.-]+$/.test(trimmedValue);

      return hasSupportedCharacters && digitCount >= 7 && digitCount <= 15
        ? undefined
        : "Enter a valid phone number with 7–15 digits.";
    }
    case "company":
      return trimmedValue.length >= 2
        ? undefined
        : "Please enter your company or brand name.";
    case "message":
      return trimmedValue.length >= 10
        ? undefined
        : "Please share a little about your project (at least 10 characters).";
  }
}

function updateError(
  currentErrors: FormErrors,
  field: FormField,
  error?: string,
) {
  const nextErrors = { ...currentErrors };

  if (error) {
    nextErrors[field] = error;
  } else {
    delete nextErrors[field];
  }

  return nextErrors;
}

// function createEmailDraftUrl(formData: FormData) {
//   const getValue = (field: FormField) =>
//     String(formData.get(field) ?? "").trim();
//   const name = getValue("name");

//   const subject = `Project enquiry from ${name}`;
//   const body = [
//     "Hello Planet Dezign,",
//     "",
//     "I would like to discuss a project.",
//     "",
//     `Name: ${name}`,
//     `Email: ${getValue("email")}`,
//     `Phone: ${getValue("phone")}`,
//     `Company / Brand: ${getValue("company")}`,
//     `Service: ${getValue("service")}`,
//     "",
//     "Project details:",
//     getValue("message"),
//   ].join("\n");

//   return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
// }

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
  // const [emailDraftReady, setEmailDraftReady] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  // const [emailDraftUrl, setEmailDraftUrl] = useState("");
  const [isSending, setIsSending] = useState(false);
const [isSuccess, setIsSuccess] = useState(false);
const [sendError, setSendError] = useState("");

  const handleFieldBlur = (
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.currentTarget;
    const field = name as (typeof textFields)[number];
    const error = validateField(field, value);

    setErrors((currentErrors) =>
      updateError(
        currentErrors,
        field,
        error,
      ),
    );
  };

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.currentTarget;
    const field = name as (typeof textFields)[number];

    setErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      return updateError(
        currentErrors,
        field,
        validateField(field, value),
      );
    });
  };

  const chooseService = (service: string) => {
    setSelectedService(service);
    setErrors((currentErrors) =>
      updateError(currentErrors, "service"),
    );
  };

const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const nextErrors: FormErrors = {};

  textFields.forEach((field) => {
    const value = String(formData.get(field) ?? "");
    const error = validateField(field, value);

    if (error) {
      nextErrors[field] = error;
    }
  });

  if (!selectedService) {
    nextErrors.service = "Please select a service.";
  }

  setErrors(nextErrors);

  const firstInvalidField = validationOrder.find(
    (field) => nextErrors[field],
  );

  if (firstInvalidField) {
    if (firstInvalidField === "service") {
      form
        .querySelector<HTMLButtonElement>("[data-service-option]")
        ?.focus();
    } else {
      const field = form.elements.namedItem(firstInvalidField);

      if (field instanceof HTMLElement) {
        field.focus();
      }
    }

    return;
  }

  setIsSending(true);
  setSendError("");

  const templateParams = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    company: String(formData.get("company") ?? "").trim(),
    service: selectedService,
    message: String(formData.get("message") ?? "").trim(),
  };

  try {
    // Send enquiry to Planet Dezign
    await emailjs.send(
      "service_q1imn4k",
      "template_amumk0m",
      templateParams,
      {
        publicKey: "7hLSbAPJ_edyRxQLK",
      },
    );

    // Send confirmation email to customer
    await emailjs.send(
      "service_q1imn4k",
      "template_2dvncz3",
      templateParams,
      {
        publicKey: "7hLSbAPJ_edyRxQLK",
      },
    );

    form.reset();

    setSelectedService("");
    setErrors({});
    setIsSuccess(true);
  } catch (error) {
    console.error("EmailJS error:", error);

    setSendError(
      "We couldn't send your enquiry. Please try again.",
    );
  } finally {
    setIsSending(false);
  }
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

              </div>
              

              <div className={styles.detail}>
                <span className={styles.detailNumber}></span>

                <div>
                  <span className={styles.detailLabel}>Write</span>

                  <a href={`mailto:${contactEmail}`}>
                    {contactEmail}
                  </a>
                </div>

              </div>

              <div className={styles.detail}>
                <span className={styles.detailNumber}></span>

                {/* <div>
                  <span className={styles.detailLabel}>Call</span>

                  <a href="tel:+910000000000">
                    +91 00000 00000
                  </a>
                </div> */}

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

           {!isSuccess ? (
              <form
                className={styles.form}
                onSubmit={handleSubmit}
                noValidate
              >
                {Object.keys(errors).length > 0 && (
                  <p className={styles.formMessage} role="alert">
                    Please correct the highlighted fields and try again.
                  </p>
                )}
                {sendError && (
  <p className={styles.formMessage} role="alert">
    {sendError}
  </p>
)}

                {/* NAME / EMAIL */}

                <div className={styles.twoColumns}>
                  <div
                    className={`${styles.field} ${
                      errors.name ? styles.fieldError : ""
                    }`}
                  >
                    <label htmlFor="contact-name">
                      Your name
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="What should we call you?"
                      autoComplete="name"
                      minLength={2}
                      maxLength={100}
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      onBlur={handleFieldBlur}
                      onChange={handleFieldChange}
                    />

                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className={styles.errorMessage}
                        role="alert"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div
                    className={`${styles.field} ${
                      errors.email ? styles.fieldError : ""
                    }`}
                  >
                    <label htmlFor="contact-email">
                      Email address
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      maxLength={254}
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      onBlur={handleFieldBlur}
                      onChange={handleFieldChange}
                    />

                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className={styles.errorMessage}
                        role="alert"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* PHONE / COMPANY */}

                <div className={styles.twoColumns}>
                  <div
                    className={`${styles.field} ${
                      errors.phone ? styles.fieldError : ""
                    }`}
                  >
                    <label htmlFor="contact-phone">
                      Phone number
                    </label>

                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                      inputMode="tel"
                      maxLength={24}
                      required
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "contact-phone-error" : undefined
                      }
                      onBlur={handleFieldBlur}
                      onChange={handleFieldChange}
                    />

                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        className={styles.errorMessage}
                        role="alert"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div
                    className={`${styles.field} ${
                      errors.company ? styles.fieldError : ""
                    }`}
                  >
                    <label htmlFor="contact-company">
                      Company / Brand
                    </label>

                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      placeholder="Your company or brand name"
                      autoComplete="organization"
                      minLength={2}
                      maxLength={100}
                      required
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={
                        errors.company
                          ? "contact-company-error"
                          : undefined
                      }
                      onBlur={handleFieldBlur}
                      onChange={handleFieldChange}
                    />

                    {errors.company && (
                      <p
                        id="contact-company-error"
                        className={styles.errorMessage}
                        role="alert"
                      >
                        {errors.company}
                      </p>
                    )}
                  </div>
                </div>

                {/* SERVICE */}

                <div
                  className={`${styles.serviceField} ${
                    errors.service ? styles.serviceFieldError : ""
                  }`}
                  role="group"
                  aria-labelledby="contact-service-label"
                  aria-describedby={
                    errors.service ? "contact-service-error" : undefined
                  }
                >
                  <div className={styles.fieldHeading}>
                    <span
                      id="contact-service-label"
                      className={styles.serviceLabel}
                    >
                      What can we help you with?
                    </span>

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
                          onClick={() => chooseService(service)}
                          className={
                            active
                              ? styles.selectedService
                              : ""
                          }
                          aria-pressed={active}
                          data-service-option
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

                  {errors.service && (
                    <p
                      id="contact-service-error"
                      className={styles.errorMessage}
                      role="alert"
                    >
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* MESSAGE */}

                <div
                  className={`${styles.field} ${
                    errors.message ? styles.fieldError : ""
                  }`}
                >
                  <label htmlFor="contact-message">
                    Tell us about your project
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="A little context goes a long way..."
                    minLength={10}
                    maxLength={1000}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    onBlur={handleFieldBlur}
                    onChange={handleFieldChange}
                  />

                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className={styles.errorMessage}
                      role="alert"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* SUBMIT */}

                <div className={styles.submitRow}>
                  <p>
  Complete the form and our team will get back to you soon.
</p>

                 <button
  type="submit"
  className={styles.submit}
  disabled={isSending}
>
  <span>
    {isSending ? "Sending..." : "Send enquiry"}
  </span>
</button>
                </div>
              </form>
            ) : (
              /* EMAIL DRAFT READY */

             <div className={styles.success} aria-live="polite">
  <span className={styles.successIcon}>
    ✓
  </span>

  <span className={styles.successSmall}>
    Enquiry sent
  </span>

  <h2>
    Thank
    <br />
    you.
  </h2>

  <p>
    Your project enquiry has been sent successfully.
    We&apos;ve also sent a confirmation to your email address.
    Our team will get back to you soon.
  </p>

  <button
    type="button"
    onClick={() => {
      setIsSuccess(false);
      setSelectedService("");
      setErrors({});
      setSendError("");
    }}
  >
    Send another enquiry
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
              href="/#services"
              className={styles.bigExplore}
            >
              <span>
                Explore
                <br />
                our work
              </span>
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
