import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import { SERVICES } from "@/data/services";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">Boston&apos;s #1 Pet Pros</div>
            <h1>
              Great care.
              <br />
              Even greater <span style={{ color: "#45a9d9" }}>adventures.</span>
            </h1>
            <p>
              Professional pet care for every part of your pet&apos;s day. From
              dog walks and outdoor adventures to grooming, boarding and
              training.
            </p>
            <div className="actions">
              <Link className="btn" href="/contact">
                Find the right care â†’
              </Link>
              <a className="btn light" href="tel:+16176866805">
                â˜Ž Call us
              </a>
            </div>
            <p className="small">Proudly serving Metro Boston.</p>
          </div>
          <img
            className="hero-photo"
            src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1100&q=85"
            alt="Happy dog outdoors"
          />
        </div>
      </section>

      <section className="trust">
        <div className="wrap trust-grid">
          <div>
            <strong>Licensed, Bonded &amp; Insured</strong>
            <small>Professional care</small>
          </div>
          <div>
            <strong>CPR &amp; First Aid Certified</strong>
            <small>Safety first</small>
          </div>
          <div>
            <strong>Consistent Walkers</strong>
            <small>Dependable service</small>
          </div>
          <div>
            <strong>Easy Online Scheduling</strong>
            <small>Convenient care</small>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap center">
          <div className="eyebrow">Our services</div>
          <h2>Everything your pet needs.</h2>
          <p>
            One trusted team, multiple ways to make your pet&apos;s life
            happier, healthier and more active.
          </p>
          <div className="cards">
            {SERVICES.slice(0, 4).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <Link className="btn" style={{ marginTop: 27 }} href="/services">
            Explore all services â†’
          </Link>
        </div>
      </section>

      <section className="section" style={{ background: "#f7fafc" }}>
        <div className="wrap split">
          <img
            src="https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=85"
            alt="Dog with owner"
          />
          <div>
            <div className="eyebrow">The Paws Boston difference</div>
            <h2>People you trust. Pets who thrive.</h2>
            <p>
              We combine professional standards with genuine care, making it
              easier for pet parents to find dependable help.
            </p>
            <div className="checks">
              <div className="check">âœ“ Licensed and insured</div>
              <div className="check">âœ“ CPR &amp; First Aid certified</div>
              <div className="check">âœ“ Consistent care</div>
              <div className="check">âœ“ Easy scheduling</div>
              <div className="check">âœ“ Semi-monthly billing</div>
              <div className="check">âœ“ Care built around your pet</div>
            </div>
            <Link className="btn" href="/about">
              Why choose Paws â†’
            </Link>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="wrap stats-grid">
          <div>
            <strong>1,000+</strong>
            <span>PETS SERVED</span>
          </div>
          <div>
            <strong>135</strong>
            <span>PACK MEMBERS</span>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap band-grid">
          <div>
            <div className="eyebrow">Business ownership</div>
            <h2>Love pets? Build a business around them.</h2>
            <p>
              Discover the Paws Boston adventure-based pet care franchise
              opportunity, including its concept, training and support.
            </p>
            <Link className="btn blue" href="/franchise">
              Explore franchise ownership â†’
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1601758123927-196d8f7e4d7b?auto=format&fit=crop&w=900&q=85"
            alt="Pet care professional with dog"
          />
        </div>
      </section>

      <section className="section center">
        <div className="wrap">
          <div className="eyebrow">Ready to get started?</div>
          <h2>Tell us what your pet needs.</h2>
          <p>
            Choose the service that best fits your needs. Our team can help with
            the next step.
          </p>
          <div className="actions" style={{ justifyContent: "center" }}>
            <Link className="btn" href="/contact">
              Request pet care â†’
            </Link>
            <a className="btn light" href="tel:+16176866805">
              Call (617) 686-6805
            </a>
          </div>
        </div>
      </section>
    </>
  );
}