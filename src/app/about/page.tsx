import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <div className="wrap">
        <div className="crumb">
          <Link href="/">Home</Link> / About
        </div>
        <div className="service-detail">
          <div>
            <div className="eyebrow">Meet the pet pros</div>
            <h1>Professional care with a personal touch.</h1>
            <p>
              Paws Boston brings together professional pet care and
              adventure-based services for pets across Metro Boston.
            </p>
            <p>
              Our focus is dependable service, convenient scheduling and a
              better experience for pets and their families.
            </p>
            <Link className="btn" href="/contact">
              Talk to our team â†’
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=900&q=85"
            alt="Dog outdoors"
          />
        </div>

        <div className="cards">
          <div className="card card-body">
            <h3>1,000+</h3>
            <p>Pets served, according to the website metric.</p>
          </div>
          <div className="card card-body">
            <h3>135</h3>
            <p>Pack members, according to the website metric.</p>
          </div>
          <div className="card card-body">
            <h3>Safety first</h3>
            <p>Licensed, bonded, insured and CPR/First Aid certified.</p>
          </div>
          <div className="card card-body">
            <h3>Convenient</h3>
            <p>Online scheduling and semi-monthly billing.</p>
          </div>
        </div>
      </div>

      <section className="section center">
        <div className="wrap">
          <h2>Find your pet&apos;s perfect service.</h2>
          <Link className="btn" href="/services">
            Explore services â†’
          </Link>
        </div>
      </section>
    </>
  );
}