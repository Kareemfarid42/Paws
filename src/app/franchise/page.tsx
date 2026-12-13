import InquiryForm from "@/components/InquiryForm";

export default function FranchisePage() {
  return (
    <>
      <section className="band">
        <div className="wrap band-grid">
          <div>
            <div className="eyebrow">Paws Boston franchise opportunity</div>
            <h1 style={{ color: "white" }}>
              Build a business in the world of pet care.
            </h1>
            <p>
              Explore an adventure-based pet care business concept with training
              and support to help you understand the opportunity.
            </p>
            <a className="btn blue" href="#franchise-inquiry">
              Request franchise information â†’
            </a>
          </div>
          <img
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=85"
            alt="Dogs exploring"
          />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">The opportunity</div>
            <h2>More than a dog walking business.</h2>
            <p>
              The franchise concept brings multiple pet services together under
              an adventure-based model.
            </p>
            <div className="detail-list">
              <div>âœ“ Adventure-based pet care concept</div>
              <div>âœ“ Multiple service categories</div>
              <div>âœ“ Training and operational guidance</div>
              <div>âœ“ Franchise support</div>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?auto=format&fit=crop&w=900&q=85"
            alt="Dog and handler"
          />
        </div>
      </section>

      <div className="wrap section" id="franchise-inquiry">
        <div style={{ maxWidth: 670, margin: "auto" }}>
          <div className="formbox">
            <div className="eyebrow">Franchise enquiry</div>
            <h2 style={{ fontSize: 30 }}>Explore ownership.</h2>
            <p>Complete the enquiry form to express your interest.</p>
            <InquiryForm kind="franchise" />
          </div>
        </div>
      </div>
    </>
  );
}