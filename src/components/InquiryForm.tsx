"use client";

import { FormEvent, useState } from "react";
import { SERVICES } from "@/data/services";

interface InquiryFormProps {
  kind: "general" | "franchise";
}

export default function InquiryForm({ kind }: InquiryFormProps) {
  const isFranchise = kind === "franchise";
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.currentTarget));
    console.log("Paws Boston lead (demo):", payload);
    setSubmitted(true);
  };

  return (
    <form className="leadForm" onSubmit={handleSubmit}>
      <div className="field">
        <label>WHAT CAN WE HELP YOU WITH? *</label>
        <select
          name="intent"
          required
          defaultValue={isFranchise ? "Franchise opportunity" : ""}
        >
          {isFranchise ? (
            <option value="Franchise opportunity">Franchise opportunity</option>
          ) : (
            <>
              <option value="">Select an enquiry type</option>
              <option value="Pet care services">Pet care services</option>
              <option value="General question">General question</option>
              <option value="Existing customer support">
                Existing customer support
              </option>
              <option value="Franchise opportunity">Franchise opportunity</option>
            </>
          )}
        </select>
      </div>

      {!isFranchise && (
        <div className="field">
          <label>WHICH SERVICE? *</label>
          <select name="service" required defaultValue="">
            <option value="">Choose a service</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Not sure / Need guidance">
              Not sure / Need guidance
            </option>
          </select>
        </div>
      )}

      <div className="fields">
        <div className="field">
          <label>YOUR NAME *</label>
          <input name="name" required placeholder="Full name" />
        </div>
        <div className="field">
          <label>EMAIL ADDRESS *</label>
          <input
            name="email"
            type="email"
            required
            placeholder="you@example.com"
          />
        </div>
        <div className="field">
          <label>PHONE NUMBER *</label>
          <input name="phone" type="tel" required placeholder="Phone number" />
        </div>
        <div className="field">
          <label>
            {isFranchise ? "CITY / STATE OF INTEREST" : "NEIGHBORHOOD"} *
          </label>
          <input
            name="location"
            required
            placeholder={isFranchise ? "City, State" : "Your neighborhood"}
          />
        </div>
      </div>

      {isFranchise ? (
        <div className="field">
          <label>OWNERSHIP EXPERIENCE</label>
          <select name="experience" defaultValue="">
            <option value="">Select one</option>
            <option value="First-time business owner">
              First-time business owner
            </option>
            <option value="Existing business owner">
              Existing business owner
            </option>
            <option value="Franchise operator">Franchise operator</option>
            <option value="Pet care experience">Pet care experience</option>
            <option value="Other">Other</option>
          </select>
        </div>
      ) : (
        <div className="field">
          <label>YOUR PET / OTHER DETAILS</label>
          <textarea
            name="details"
            placeholder="Pet's name, breed, age, preferred schedule or questions..."
          />
        </div>
      )}

      <div className="field">
        <label>HOW SHOULD WE CONTACT YOU?</label>
        <select name="contact_preference" defaultValue="Phone call">
          <option value="Phone call">Phone call</option>
          <option value="Email">Email</option>
          <option value="Text message">Text message</option>
          <option value="No preference">No preference</option>
        </select>
      </div>

      <button
        className="btn"
        type="submit"
        style={{ width: "100%" }}
        disabled={submitted}
      >
        {submitted
          ? "Enquiry prepared âœ“"
          : `Submit ${isFranchise ? "franchise" : "pet care"} enquiry â†’`}
      </button>

      {submitted && (
        <div className="notice">
          Demo submission only: connect this form to your CRM or email service
          to receive real leads.
        </div>
      )}

      <p className="small">
        By submitting, you request contact from the Paws Boston team about this
        enquiry.
      </p>
    </form>
  );
}