"use client";

import {
  ChangeEvent,
  FocusEvent,
  FormEvent,
  useState,
} from "react";
import styles from "./ContactForm.module.css";

const services = [
  "Retail Projects",
  "Retail Displays",
  "Custom Kiosks",
  "Commercial Spaces",
  "Factory Spaces",
  "Signage & Facade",
];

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

export default function ContactForm() {
  const [selectedService, setSelectedService] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleFieldBlur = (
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = event.currentTarget.name as (typeof textFields)[number];

    setErrors((currentErrors) =>
      updateError(
        currentErrors,
        field,
        validateField(field, event.currentTarget.value),
      ),
    );
  };

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = event.currentTarget.name as (typeof textFields)[number];

    setErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      return updateError(
        currentErrors,
        field,
        validateField(field, event.currentTarget.value),
      );
    });
  };

  const chooseService = (service: string) => {
    setSelectedService(service);
    setErrors((currentErrors) =>
      updateError(currentErrors, "service"),
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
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
            setErrors({});
          }}
        >
          Send another enquiry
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

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {Object.keys(errors).length > 0 && (
          <p className={styles.formMessage} role="alert">
            Please correct the highlighted fields and try again.
          </p>
        )}

        {/* NAME + EMAIL */}

        <div className={styles.row}>
          <div
            className={`${styles.field} ${
              errors.name ? styles.fieldError : ""
            }`}
          >
            <label htmlFor="contact-form-name">Your name</label>

            <input
              id="contact-form-name"
              name="name"
              type="text"
              placeholder="What should we call you?"
              autoComplete="name"
              minLength={2}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name ? "contact-form-name-error" : undefined
              }
              onBlur={handleFieldBlur}
              onChange={handleFieldChange}
            />

            {errors.name && (
              <p
                id="contact-form-name-error"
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
            <label htmlFor="contact-form-email">Email address</label>

            <input
              id="contact-form-email"
              name="email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "contact-form-email-error" : undefined
              }
              onBlur={handleFieldBlur}
              onChange={handleFieldChange}
            />

            {errors.email && (
              <p
                id="contact-form-email-error"
                className={styles.errorMessage}
                role="alert"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* PHONE + COMPANY */}

        <div className={styles.row}>
          <div
            className={`${styles.field} ${
              errors.phone ? styles.fieldError : ""
            }`}
          >
            <label htmlFor="contact-form-phone">Phone number</label>

            <input
              id="contact-form-phone"
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              autoComplete="tel"
              inputMode="tel"
              maxLength={24}
              required
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? "contact-form-phone-error" : undefined
              }
              onBlur={handleFieldBlur}
              onChange={handleFieldChange}
            />

            {errors.phone && (
              <p
                id="contact-form-phone-error"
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
            <label htmlFor="contact-form-company">Company / Brand</label>

            <input
              id="contact-form-company"
              name="company"
              type="text"
              placeholder="Your company or brand"
              autoComplete="organization"
              minLength={2}
              required
              aria-invalid={Boolean(errors.company)}
              aria-describedby={
                errors.company ? "contact-form-company-error" : undefined
              }
              onBlur={handleFieldBlur}
              onChange={handleFieldChange}
            />

            {errors.company && (
              <p
                id="contact-form-company-error"
                className={styles.errorMessage}
                role="alert"
              >
                {errors.company}
              </p>
            )}
          </div>
        </div>

        {/* SERVICES */}

        <div
          className={`${styles.serviceSection} ${
            errors.service ? styles.serviceFieldError : ""
          }`}
          role="group"
          aria-labelledby="contact-form-service-label"
          aria-describedby={
            errors.service ? "contact-form-service-error" : undefined
          }
        >
          <div className={styles.serviceHeading}>
            <span
              id="contact-form-service-label"
              className={styles.serviceLabel}
            >
              What can we help you with?
            </span>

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
                  onClick={() => chooseService(service)}
                  aria-pressed={active}
                  data-service-option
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

          {errors.service && (
            <p
              id="contact-form-service-error"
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
          <label htmlFor="contact-form-message">
            Tell us about your project
          </label>

          <textarea
            id="contact-form-message"
            name="message"
            rows={5}
            placeholder="A little context goes a long way..."
            minLength={10}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-form-message-error" : undefined
            }
            onBlur={handleFieldBlur}
            onChange={handleFieldChange}
          />

          {errors.message && (
            <p
              id="contact-form-message-error"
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
            Share the basics. We&apos;ll take the conversation from there.
          </p>

          <button type="submit" className={styles.submit}>
            <span>Send enquiry</span>
          </button>
        </div>
      </form>
    </div>
  );
}
