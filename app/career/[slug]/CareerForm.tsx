"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import styles from "./CareerForm.module.css";

type CareerFormProps = {
  jobTitle: string;
};

export default function CareerForm({ jobTitle }: CareerFormProps) {
  const [resume, setResume] = useState<File | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      setResume(null);
      return;
    }

    if (file.type !== "application/pdf") {
      alert("Please upload your resume in PDF format.");
      event.target.value = "";
      setResume(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("PDF must be smaller than 5 MB.");
      event.target.value = "";
      setResume(null);
      return;
    }

    setResume(file);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!resume) {
      alert("Please upload your resume.");
      return;
    }

    // Backend will be connected later.
    console.log("Application submitted");

    const formData = new FormData(event.currentTarget);

    console.log({
      jobTitle,
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      portfolio: formData.get("portfolio"),
      message: formData.get("message"),
      resume,
    });
  };

  return (
    <section className={styles.application}>
      <div className={styles.heading}>
        {/* <span>Apply for this position</span> */}

        <h2>
          Join our
          <br />
          <em>team.</em>
        </h2>

        <p>
          Interested in the {jobTitle} position? Tell us a little about
          yourself and attach your resume.
        </p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.jobField}>
          <span>Applying for</span>
          <strong>{jobTitle}</strong>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="name">Full Name *</label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email Address *</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="phone">Phone Number *</label>

            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+91 98765 43210"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="portfolio">
              Portfolio / LinkedIn
            </label>

            <input
              id="portfolio"
              name="portfolio"
              type="url"
              placeholder="https://"
            />
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="message">About You</label>

          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Tell us briefly about your experience..."
          />
        </div>

        <div className={styles.field}>
          <label>Resume / CV *</label>

          <label
            htmlFor="resume"
            className={styles.uploadBox}
          >
            <div className={styles.uploadIcon}>+</div>

            <div className={styles.uploadText}>
              <strong>
                {resume
                  ? resume.name
                  : "Upload your resume"}
              </strong>

              <span>
                {resume
                  ? `${(
                      resume.size /
                      1024 /
                      1024
                    ).toFixed(2)} MB`
                  : "PDF only · Maximum 5 MB"}
              </span>
            </div>

            <div className={styles.choose}>
              {resume ? "Change" : "Choose file"}
            </div>
          </label>

          <input
            id="resume"
            name="resume"
            type="file"
            accept=".pdf,application/pdf"
            className={styles.fileInput}
            onChange={handleFileChange}
          />
        </div>

        <div className={styles.submitRow}>
          <p>
            Please make sure your contact details and resume
            are up to date before submitting.
          </p>

          <button type="submit" className={styles.submitButton}>
            Submit Application
          </button>
        </div>
      </form>
    </section>
  );
}