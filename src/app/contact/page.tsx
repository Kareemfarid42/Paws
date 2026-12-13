import InquiryForm from "@/components/InquiryForm";

export default function ContactPage() {
  return (
    <section className="section">
      <div className="wrap split" style={{ alignItems: "start" }}>
        <div>
          <div className="eyebrow">Get in touch</div>
          <h1 style={{ fontSize: 45 }}>Let&apos;s talk about your pet.</h1>
          <p>
            Tell us what you need and we&apos;ll route your enquiry to the
            right team. You can also call us directly.
          </p>
          <h3 style={{ marginTop: 30 }}>Prefer to speak?</h3>
          <a className="btn" href="tel:+16176866805">
            â˜Ž (617) 686-6805
          </a>
          <p style={{ marginTop: 20 }}>
            Email:{" "}
            <a
              href="mailto:hello@fantasticpros.com"
              style={{ color: "#258eb9", fontWeight: 700 }}
            >
              hello@fantasticpros.com
            </a>
          </p>
          <p>Serving Metro Boston, Massachusetts.</p>
        </div>

        <div className="formbox">
          <div className="eyebrow">One simple enquiry form</div>
          <h2 style={{ fontSize: 29 }}>How can we help?</h2>
          <p>
            Choose your reason for contacting us. We&apos;ll collect the
            relevant details.
          </p>
          <InquiryForm kind="general" />
        </div>
      </div>
    </section>
  );
}